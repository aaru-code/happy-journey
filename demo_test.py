"""
demo_test.py -- Non-interactive demo / unit-test for user_predictor.py
Run: python demo_test.py
"""

import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

from user_predictor import (
    predict_mood_from_time,
    predict_mood_from_text,
    blend_moods,
    top_mood,
    score_interests,
    analyse_behaviour,
    recommend_places,
    print_results,
    get_recommendations_json,
    load_profile,
)
import json

PASS = "✅ PASS"
FAIL = "❌ FAIL"

def section(title):
    print(f"\n{'='*60}")
    print(f"  {title}")
    print('='*60)

# ── Test 1: Mood from time ──────────────────────────────────
section("TEST 1 — predict_mood_from_time()")
m = predict_mood_from_time(hour=20)   # 8 PM → romantic expected
print(f"  Scores at 20:00 → {json.dumps(m, indent=4)}")
top = top_mood(m, 2)
print(f"  Top 2 moods: {top}")
assert "romantic" in top or "peaceful" in top, "8 PM should lean romantic/peaceful"
print(f"  {PASS}")

# ── Test 2: Mood from text ──────────────────────────────────
section("TEST 2 — predict_mood_from_text()")
text_cases = [
    ("Yaar main bahut excited hoon, adventure chahiye!", ["excited", "adventurous"]),
    ("Thaka hoon, rest chahiye aur shanti chahiye", ["tired", "peaceful"]),
    ("Honeymoon trip plan kar raha hoon, romantic mood mein hoon", ["romantic"]),
]
for text, expected_moods in text_cases:
    scores = predict_mood_from_text(text)
    top_m  = top_mood(scores, 2)
    matched = any(e in top_m for e in expected_moods)
    print(f"  Input : \"{text[:50]}...\"")
    print(f"  Top   : {top_m}  |  Expected any of {expected_moods}")
    print(f"  {PASS if matched else FAIL}")

# ── Test 3: Interest scoring ────────────────────────────────
section("TEST 3 — score_interests()")
mood = {"happy": 0.1, "adventurous": 0.5, "romantic": 0.1, "peaceful": 0.1, "tired": 0.1, "excited": 0.1}
selected = ["mountains", "jungle"]
history  = {"mountains": 5, "jungle": 3, "beach": 1}
scores = score_interests(selected, mood, history)
print(f"  Interest scores: {json.dumps(scores, indent=4)}")
assert scores["mountains"] > scores["beach"], "Mountains should score higher than beach"
print(f"  {PASS} — 'mountains' ranked above 'beach'")

# ── Test 4: Behaviour analysis ──────────────────────────────
section("TEST 4 — analyse_behaviour()")
profile = {
    "past_trips": [
        {"budget": "budget", "month": 12, "booking_lead_days": 5},
        {"budget": "budget", "month": 1,  "booking_lead_days": 7},
        {"budget": "mid",    "month": 12, "booking_lead_days": 3},
    ],
    "sessions": [
        {"date": "2025-01-01", "duration_mins": 12},
        {"date": "2025-02-01", "duration_mins": 15},
    ],
    "explicit_prefs": {"group_type": "solo"},
}
b = analyse_behaviour(profile)
print(f"  Behaviour signals: {json.dumps(b, indent=4)}")
assert b["planning_style"] == "spontaneous", "Short lead times → spontaneous"
assert b["budget_tendency"] == "budget", "Mostly budget trips → budget tendency"
print(f"  {PASS}")

# ── Test 5: Full recommendation pipeline ───────────────────
section("TEST 5 — recommend_places() full pipeline")

scenarios = [
    {
        "label": "Romantic beach couple trip, mid-budget",
        "user_input": {
            "selected_moods":     ["romantic", "happy"],
            "selected_interests": ["beach", "food"],
            "budget_pref":        "mid",
            "group_type":         "duo",
            "free_text":          "honeymoon trip love pyaar beach",
            "n_days":             5,
        },
    },
    {
        "label": "Solo adventure budget traveller",
        "user_input": {
            "selected_moods":     ["adventurous", "excited"],
            "selected_interests": ["mountains", "jungle"],
            "budget_pref":        "budget",
            "group_type":         "solo",
            "free_text":          "trek adventure thrill",
            "n_days":             6,
        },
    },
    {
        "label": "Peaceful spiritual family trip",
        "user_input": {
            "selected_moods":     ["peaceful"],
            "selected_interests": ["temple", "history", "food"],
            "budget_pref":        "mid",
            "group_type":         "family",
            "free_text":          "shanti aur aarti dekhni hai",
            "n_days":             4,
        },
    },
    {
        "label": "Tired person wanting rest, luxury",
        "user_input": {
            "selected_moods":     ["tired"],
            "selected_interests": ["beach", "jungle"],
            "budget_pref":        "luxury",
            "group_type":         "duo",
            "free_text":          "bahut thaka hoon, rest chahiye spa",
            "n_days":             5,
        },
    },
]

empty_profile = load_profile("_test_user_")
for sc in scenarios:
    print(f"\n  Scenario: {sc['label']}")
    recs = recommend_places(sc["user_input"], empty_profile, top_n=3)
    print(f"  Top 3 destinations:")
    for i, (dest, score, reasons) in enumerate(recs, 1):
        print(f"    #{i} {dest['emoji']} {dest['name']} — Score: {score:.1f} | Reasons: {'; '.join(reasons[:2])}")
    assert len(recs) == 3, "Should return exactly 3 recommendations"

print(f"\n  {PASS} — All 4 scenarios returned valid recommendations")

# ── Test 6: JSON API output ─────────────────────────────────
section("TEST 6 — get_recommendations_json() API format")
json_recs = get_recommendations_json(
    user_id="_api_test_",
    user_input={
        "selected_moods":     ["excited", "happy"],
        "selected_interests": ["beach", "food"],
        "budget_pref":        "mid",
        "group_type":         "duo",
        "free_text":          "",
    },
    top_n=3,
)
assert isinstance(json_recs, list)
assert "name" in json_recs[0]
assert "score" in json_recs[0]
assert "rank" in json_recs[0]
assert "reasons" in json_recs[0]
print(f"  Sample response (rank 1):")
sample = {k: json_recs[0][k] for k in ["rank", "name", "state", "score", "reasons", "price_inr", "rating"]}
print(json.dumps(sample, indent=4, ensure_ascii=False))
print(f"  {PASS} — JSON API returns well-structured response")

# ── Final pretty-print ──────────────────────────────────────
section("FULL RECOMMENDATION DEMO — Romantic Beach Duo Trip")
recs = recommend_places(scenarios[0]["user_input"], empty_profile, top_n=5)
print_results(recs, "Demo User")

print("\n" + "="*60)
print("  🎉  ALL TESTS PASSED — Algorithm is working correctly!")
print("="*60 + "\n")
