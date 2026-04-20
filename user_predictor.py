"""
============================================================
  Happy Journey India — User Interest, Mood & Behaviour
           Prediction Algorithm (Python)
============================================================
Author  : Happy Journey Dev Team
Version : 1.0.0
Python  : 3.8+

This algorithm:
  1. Builds a persistent user profile from interactions
  2. Predicts the user's current MOOD using time, history &
     language/sentiment cues
  3. Scores user INTERESTS from selections + behaviour patterns
  4. Analyses BEHAVIOUR (session time, repeat visits, pace)
  5. Recommends Indian travel DESTINATIONS with a weighted
     scoring engine
  6. Saves / loads profiles as JSON so learning persists
     across sessions
============================================================
"""

import json
import os
import math
import random
from datetime import datetime, time as dt_time
from typing import Optional



# ──────────────────────────────────────────────
#  DATA: Indian destinations (mirrors the JSX)
# ──────────────────────────────────────────────

DESTINATIONS = [
    {
        "id": 1, "name": "Goa", "state": "Goa",
        "mood_tags":     ["happy", "romantic", "excited"],
        "interest_tags": ["beach", "food"],
        "budget":        "mid",       # budget | mid | luxury
        "best_months":   [10,11,12,1,2,3],
        "crowd_level":   "high",
        "temp_avg_c":    28,
        "vibe":          ["party", "chill", "beach"],
        "ideal_duration_days": 4,
        "price_inr":     8000,
        "rating":        4.9,
        "emoji":         "🏖️",
        "desc":          "India ka Ibiza! Beaches, seafood, sunsets aur party life.",
        "highlight":     "Baga & Palolem Beach",
    },
    {
        "id": 2, "name": "Kashmir", "state": "J&K",
        "mood_tags":     ["romantic", "peaceful", "excited"],
        "interest_tags": ["mountains", "temple"],
        "budget":        "luxury",
        "best_months":   [3,4,5,6,7,8,9,10],
        "crowd_level":   "medium",
        "temp_avg_c":    12,
        "vibe":          ["romantic", "scenic", "snow"],
        "ideal_duration_days": 6,
        "price_inr":     15000,
        "rating":        5.0,
        "emoji":         "🏔️",
        "desc":          "Dharti ka Swarg! Dal Lake, snow mountains, seb ke baag.",
        "highlight":     "Dal Lake & Gulmarg",
    },
    {
        "id": 3, "name": "Rajasthan", "state": "Rajasthan",
        "mood_tags":     ["adventurous", "excited", "happy"],
        "interest_tags": ["history", "food", "temple"],
        "budget":        "mid",
        "best_months":   [10,11,12,1,2,3],
        "crowd_level":   "high",
        "temp_avg_c":    30,
        "vibe":          ["cultural", "royal", "desert"],
        "ideal_duration_days": 7,
        "price_inr":     12000,
        "rating":        4.8,
        "emoji":         "🏯",
        "desc":          "Maharajas ka desh! Amer Fort, camel safari, rajwada khana.",
        "highlight":     "Jaipur Pink City",
    },
    {
        "id": 4, "name": "Kerala", "state": "Kerala",
        "mood_tags":     ["peaceful", "romantic", "happy"],
        "interest_tags": ["beach", "jungle", "food"],
        "budget":        "mid",
        "best_months":   [9,10,11,12,1,2,3],
        "crowd_level":   "medium",
        "temp_avg_c":    27,
        "vibe":          ["nature", "wellness", "backwaters"],
        "ideal_duration_days": 6,
        "price_inr":     10000,
        "rating":        4.9,
        "emoji":         "🌿",
        "desc":          "God's Own Country! Backwaters, Ayurveda, coconut curry.",
        "highlight":     "Alleppey Backwaters",
    },
    {
        "id": 5, "name": "Manali", "state": "Himachal Pradesh",
        "mood_tags":     ["adventurous", "excited", "tired"],
        "interest_tags": ["mountains", "jungle"],
        "budget":        "budget",
        "best_months":   [10,11,12,1,2,3,4,5,6],
        "crowd_level":   "high",
        "temp_avg_c":    10,
        "vibe":          ["adventure", "snow", "trekking"],
        "ideal_duration_days": 5,
        "price_inr":     9000,
        "rating":        4.8,
        "emoji":         "❄️",
        "desc":          "Pahadi adventure ka baap! Skiing, Rohtang Pass, maggi-chai.",
        "highlight":     "Rohtang Pass",
    },
    {
        "id": 6, "name": "Varanasi", "state": "Uttar Pradesh",
        "mood_tags":     ["peaceful", "happy"],
        "interest_tags": ["temple", "food", "history"],
        "budget":        "budget",
        "best_months":   [10,11,12,1,2,3],
        "crowd_level":   "high",
        "temp_avg_c":    26,
        "vibe":          ["spiritual", "cultural", "heritage"],
        "ideal_duration_days": 3,
        "price_inr":     6000,
        "rating":        4.7,
        "emoji":         "🛕",
        "desc":          "India ki aatma! Ganga ghat, aarti, banarasi lassi.",
        "highlight":     "Ganga Ghat Aarti",
    },
    {
        "id": 7, "name": "Andaman Islands", "state": "Andaman & Nicobar",
        "mood_tags":     ["happy", "romantic", "excited"],
        "interest_tags": ["beach", "jungle"],
        "budget":        "luxury",
        "best_months":   [10,11,12,1,2,3,4,5],
        "crowd_level":   "low",
        "temp_avg_c":    29,
        "vibe":          ["island", "diving", "offbeat"],
        "ideal_duration_days": 6,
        "price_inr":     20000,
        "rating":        4.9,
        "emoji":         "🐠",
        "desc":          "India's hidden paradise! Crystal clear water, corals, scuba.",
        "highlight":     "Radhanagar Beach",
    },
    {
        "id": 8, "name": "Rishikesh", "state": "Uttarakhand",
        "mood_tags":     ["adventurous", "peaceful", "excited"],
        "interest_tags": ["mountains", "temple", "jungle"],
        "budget":        "budget",
        "best_months":   [3,4,5,9,10,11],
        "crowd_level":   "medium",
        "temp_avg_c":    22,
        "vibe":          ["adventure", "spiritual", "yoga"],
        "ideal_duration_days": 4,
        "price_inr":     7000,
        "rating":        4.8,
        "emoji":         "🧘",
        "desc":          "Yoga capital of the world! River rafting, bungee, aarti.",
        "highlight":     "Laxman Jhula & River Rafting",
    },
    {
        "id": 9, "name": "Coorg", "state": "Karnataka",
        "mood_tags":     ["peaceful", "romantic", "tired"],
        "interest_tags": ["jungle", "food"],
        "budget":        "mid",
        "best_months":   [9,10,11,12,1,2,3,4,5],
        "crowd_level":   "low",
        "temp_avg_c":    20,
        "vibe":          ["offbeat", "coffee", "nature"],
        "ideal_duration_days": 3,
        "price_inr":     8500,
        "rating":        4.7,
        "emoji":         "☕",
        "desc":          "Scotland of India! Coffee estates, misty hills, bhatt ki dal.",
        "highlight":     "Abbey Falls & Coffee Estates",
    },
    {
        "id": 10, "name": "Leh-Ladakh", "state": "Ladakh",
        "mood_tags":     ["adventurous", "excited"],
        "interest_tags": ["mountains", "history", "temple"],
        "budget":        "luxury",
        "best_months":   [6,7,8,9],
        "crowd_level":   "low",
        "temp_avg_c":    8,
        "vibe":          ["extreme", "offbeat", "biking"],
        "ideal_duration_days": 8,
        "price_inr":     25000,
        "rating":        5.0,
        "emoji":         "🏍️",
        "desc":          "Ultimate adventure! Pangong Lake, Khardung La, Royal Enfield rides.",
        "highlight":     "Pangong Tso Lake",
    },
]


# ──────────────────────────────────────────────
#  MOOD ENGINE
# ──────────────────────────────────────────────

# Time-of-day → mood tendency weights
TIME_MOOD_MAP = {
    # hour range  →  {mood: weight}
    (5, 9):   {"peaceful": 0.8, "happy": 0.6, "adventurous": 0.4},
    (9, 12):  {"excited": 0.7, "happy": 0.8, "adventurous": 0.5},
    (12, 15): {"happy": 0.7, "tired": 0.3, "excited": 0.5},
    (15, 18): {"adventurous": 0.6, "excited": 0.5, "happy": 0.6},
    (18, 21): {"romantic": 0.8, "happy": 0.6, "peaceful": 0.5},
    (21, 24): {"peaceful": 0.9, "romantic": 0.7, "tired": 0.4},
    (0, 5):   {"tired": 0.9, "peaceful": 0.7},
}

# Keyword → mood mapping for text sentiment
TEXT_MOOD_CUES = {
    "happy":       ["khush", "happy", "mast", "mazaa", "shukr", "great", "awesome", "excited", "amazing"],
    "adventurous": ["adventure", "trek", "khatra", "biking", "climb", "thrill", "jump", "wild", "daring"],
    "romantic":    ["love", "pyaar", "romantic", "date", "couple", "honeymoon", "valentine", "ishq"],
    "peaceful":    ["shanti", "peace", "calm", "relax", "quiet", "rest", "meditation", "yoga", "silent"],
    "tired":       ["thaka", "tired", "exhausted", "bore", "dull", "stress", "tension", "rest chahiye"],
    "excited":     ["excited", "wow", "amazing", "can't wait", "yaar", "fire", "yaas", "lit", "hype"],
}

ALL_MOODS = ["happy", "adventurous", "romantic", "peaceful", "tired", "excited"]


def predict_mood_from_time(hour: Optional[int] = None) -> dict:
    """
    Returns a mood-score dict based on the current (or given) hour.
    Scores are in [0, 1].
    """
    if hour is None:
        hour = datetime.now().hour
    weights = {}
    for (start, end), mood_map in TIME_MOOD_MAP.items():
        if start <= hour < end:
            weights = mood_map
            break
    # Normalise
    total = sum(weights.values()) or 1
    return {m: round(weights.get(m, 0) / total, 3) for m in ALL_MOODS}


def predict_mood_from_text(text: str) -> dict:
    """
    Naive keyword-based sentiment → mood scorer.
    Returns mood scores in [0, 1].
    """
    text_lower = text.lower()
    raw = {m: 0 for m in ALL_MOODS}
    for mood, keywords in TEXT_MOOD_CUES.items():
        for kw in keywords:
            if kw in text_lower:
                raw[mood] += 1
    total = sum(raw.values()) or 1
    return {m: round(raw[m] / total, 3) for m in ALL_MOODS}


def blend_moods(*mood_dicts: dict, weights: list = None) -> dict:
    """
    Blends multiple mood-score dicts (e.g., time-based + text-based +
    historical) using optional blend weights.
    """
    n = len(mood_dicts)
    if weights is None:
        weights = [1 / n] * n
    blended = {m: 0.0 for m in ALL_MOODS}
    for w, md in zip(weights, mood_dicts):
        for m in ALL_MOODS:
            blended[m] += w * md.get(m, 0)
    total = sum(blended.values()) or 1
    return {m: round(blended[m] / total, 3) for m in ALL_MOODS}


def top_mood(mood_dict: dict, n: int = 2) -> list:
    """Returns the top-n moods sorted by score."""
    return sorted(mood_dict, key=lambda m: mood_dict[m], reverse=True)[:n]


# ──────────────────────────────────────────────
#  INTEREST SCORER
# ──────────────────────────────────────────────

ALL_INTERESTS = ["beach", "mountains", "temple", "food", "history", "jungle"]

# Mood → interest affinity matrix (how likely a mood leads to an interest)
MOOD_INTEREST_AFFINITY = {
    "happy":       {"beach": 0.8, "food": 0.7, "temple": 0.4, "mountains": 0.4, "history": 0.3, "jungle": 0.3},
    "adventurous": {"mountains": 0.9, "jungle": 0.8, "beach": 0.4, "history": 0.3, "food": 0.3, "temple": 0.2},
    "romantic":    {"beach": 0.9, "mountains": 0.7, "food": 0.6, "temple": 0.4, "jungle": 0.3, "history": 0.2},
    "peaceful":    {"mountains": 0.8, "temple": 0.8, "jungle": 0.6, "beach": 0.5, "history": 0.4, "food": 0.3},
    "tired":       {"beach": 0.7, "mountains": 0.6, "jungle": 0.5, "food": 0.6, "temple": 0.4, "history": 0.2},
    "excited":     {"mountains": 0.7, "beach": 0.6, "jungle": 0.6, "history": 0.5, "food": 0.5, "temple": 0.3},
}


def score_interests(user_selected: list, mood_scores: dict, history: dict = None) -> dict:
    """
    Returns interest scores in [0, 1] combining:
      • Direct user selections  (weight 0.5)
      • Mood-driven affinity    (weight 0.3)
      • Historical preference   (weight 0.2)
    """
    # 1. Direct selection score (binary → normalised)
    selection_score = {}
    for i in ALL_INTERESTS:
        selection_score[i] = 1.0 if i in user_selected else 0.0

    # 2. Mood affinity score (weighted sum across moods)
    affinity_score = {i: 0.0 for i in ALL_INTERESTS}
    for mood, mood_w in mood_scores.items():
        affinity = MOOD_INTEREST_AFFINITY.get(mood, {})
        for i in ALL_INTERESTS:
            affinity_score[i] += mood_w * affinity.get(i, 0)
    # Normalise
    max_aff = max(affinity_score.values()) or 1
    affinity_score = {i: round(v / max_aff, 3) for i, v in affinity_score.items()}

    # 3. Historical score (how many times interest appeared in past trips)
    hist_score = {i: 0.0 for i in ALL_INTERESTS}
    if history:
        total_hist = sum(history.values()) or 1
        for i in ALL_INTERESTS:
            hist_score[i] = round(history.get(i, 0) / total_hist, 3)

    # Blend
    combined = {}
    for i in ALL_INTERESTS:
        combined[i] = round(
            0.5 * selection_score[i] +
            0.3 * affinity_score[i] +
            0.2 * hist_score[i],
            4
        )
    return combined


# ──────────────────────────────────────────────
#  BEHAVIOUR ANALYSER
# ──────────────────────────────────────────────

def analyse_behaviour(profile: dict) -> dict:
    """
    Derives behavioural signals from the user profile:
      - trip_frequency  → how often they travel
      - budget_tendency → budget | mid | luxury
      - planning_style  → spontaneous | planned
      - group_type      → solo | duo | family | group
      - season_preference → summer | winter | monsoon | any
    """
    trips = profile.get("past_trips", [])
    sessions = profile.get("sessions", [])
    prefs = profile.get("explicit_prefs", {})

    # ── Trip frequency ──
    if len(trips) >= 6:
        trip_frequency = "frequent"
    elif len(trips) >= 2:
        trip_frequency = "occasional"
    else:
        trip_frequency = "rare"

    # ── Budget tendency ──
    budgets = [t.get("budget", "mid") for t in trips]
    if not budgets:
        budget_tendency = prefs.get("budget", "mid")
    else:
        cnt = {"budget": budgets.count("budget"), "mid": budgets.count("mid"), "luxury": budgets.count("luxury")}
        budget_tendency = max(cnt, key=cnt.get)

    # ── Planning style ──
    # If most bookings were last-minute (< 7 days before trip) → spontaneous
    lead_times = [t.get("booking_lead_days", 30) for t in trips]
    avg_lead = sum(lead_times) / len(lead_times) if lead_times else 30
    planning_style = "spontaneous" if avg_lead < 10 else "planned"

    # ── Group type ──
    group_type = prefs.get("group_type", "solo")

    # ── Season preference ──
    visit_months = [t.get("month", 0) for t in trips]
    if not visit_months:
        season_preference = "any"
    else:
        season_counts = {"summer": 0, "winter": 0, "monsoon": 0}
        for m in visit_months:
            if m in [3, 4, 5]:     season_counts["summer"] += 1
            elif m in [6, 7, 8]:   season_counts["monsoon"] += 1
            elif m in [11, 12, 1, 2]: season_counts["winter"] += 1
        peak = max(season_counts, key=season_counts.get)
        season_preference = peak if season_counts[peak] > 0 else "any"

    # ── Session behaviour ──
    avg_session_mins = 0
    if sessions:
        avg_session_mins = sum(s.get("duration_mins", 5) for s in sessions) / len(sessions)
    engagement_level = "high" if avg_session_mins > 10 else ("medium" if avg_session_mins > 3 else "low")

    return {
        "trip_frequency":   trip_frequency,
        "budget_tendency":  budget_tendency,
        "planning_style":   planning_style,
        "group_type":       group_type,
        "season_preference": season_preference,
        "engagement_level": engagement_level,
    }


# ──────────────────────────────────────────────
#  DESTINATION SCORING ENGINE
# ──────────────────────────────────────────────

CURRENT_MONTH = datetime.now().month


def score_destination(dest: dict, mood_scores: dict,
                      interest_scores: dict, behaviour: dict,
                      budget_pref: str) -> float:
    """
    Scores a single destination on a 0-100 scale by combining:
      1. Mood match            (30 pts)
      2. Interest match        (30 pts)
      3. Budget match          (15 pts)
      4. Seasonal match        (10 pts)
      5. Behaviour alignment   (10 pts)
      6. Rating bonus          (5 pts)
    """
    score = 0.0

    # 1. Mood match (max 30)
    mood_tags = dest.get("mood_tags", [])
    for tag in mood_tags:
        score += mood_scores.get(tag, 0) * 10  # up to 10 per tag, capped by 3 tags → 30

    # 2. Interest match (max 30)
    interest_tags = dest.get("interest_tags", [])
    for tag in interest_tags:
        score += interest_scores.get(tag, 0) * 15  # up to 15 per tag, 2 tags → 30

    # 3. Budget match (max 15)
    dest_budget = dest.get("budget", "mid")
    if dest_budget == budget_pref:
        score += 15
    elif abs(["budget", "mid", "luxury"].index(dest_budget) -
             ["budget", "mid", "luxury"].index(budget_pref)) == 1:
        score += 7  # adjacent tier

    # 4. Seasonal match (max 10)
    best_months = dest.get("best_months", [])
    if CURRENT_MONTH in best_months:
        score += 10
    elif (CURRENT_MONTH - 1) % 12 in best_months or (CURRENT_MONTH + 1) % 12 in best_months:
        score += 5  # near-season

    # 5. Behaviour alignment (max 10)
    beh_score = 0
    vibe = dest.get("vibe", [])
    b_planning = behaviour.get("planning_style", "planned")
    b_group    = behaviour.get("group_type", "solo")
    b_season   = behaviour.get("season_preference", "any")
    b_freq     = behaviour.get("trip_frequency", "occasional")
    b_eng      = behaviour.get("engagement_level", "medium")

    # Spontaneous travellers prefer less-touristy spots
    if b_planning == "spontaneous" and dest.get("crowd_level", "medium") == "low":
        beh_score += 3
    # Solo → prefer adventure/offbeat, couple → romantic
    if b_group == "solo" and any(v in vibe for v in ["adventure", "offbeat", "trekking"]):
        beh_score += 2
    if b_group == "duo" and any(v in vibe for v in ["romantic", "beach", "scenic"]):
        beh_score += 2
    if b_group == "family" and any(v in vibe for v in ["cultural", "heritage", "beach", "nature"]):
        beh_score += 2
    # Frequent travellers prefer offbeat
    if b_freq == "frequent" and dest.get("crowd_level") == "low":
        beh_score += 2
    # High engagement → luxury
    if b_eng == "high" and dest.get("budget") == "luxury":
        beh_score += 1
    score += min(beh_score, 10)

    # 6. Rating bonus (max 5)
    rating = dest.get("rating", 4.5)
    score += (rating - 4.5) * 10  # 4.5→0, 5.0→5

    return round(min(score, 100), 2)


def recommend_places(user_input: dict, profile: dict, top_n: int = 5) -> list:
    """
    Master recommendation function.

    user_input keys:
      selected_moods    : list[str]  — from dropdown/click
      selected_interests: list[str]
      budget_pref       : str        — 'budget' | 'mid' | 'luxury'
      free_text         : str        — any typed text (optional)
      group_type        : str
      n_days            : int        — available trip days (optional)

    profile keys:
      mood_history      : dict {mood: count}
      interest_history  : dict {interest: count}
      past_trips        : list[dict]
      sessions          : list[dict]
      explicit_prefs    : dict

    Returns a sorted list of (destination_dict, score, reasons) tuples.
    """
    # ── Step 1: Predict mood ──
    time_mood   = predict_mood_from_time()
    text_mood   = predict_mood_from_text(user_input.get("free_text", ""))

    # Historical mood bias
    hist_mood_raw = profile.get("mood_history", {})
    total_hist = sum(hist_mood_raw.values()) or 1
    hist_mood   = {m: hist_mood_raw.get(m, 0) / total_hist for m in ALL_MOODS}

    # Selected moods get a strong direct signal
    selection_mood = {m: 0.0 for m in ALL_MOODS}
    for m in user_input.get("selected_moods", []):
        if m in ALL_MOODS:
            selection_mood[m] = 1.0

    # Blend: selection 40%, text 25%, time 20%, history 15%
    mood_scores = blend_moods(
        selection_mood, text_mood, time_mood, hist_mood,
        weights=[0.40, 0.25, 0.20, 0.15]
    )

    # ── Step 2: Score interests ──
    interest_scores = score_interests(
        user_input.get("selected_interests", []),
        mood_scores,
        profile.get("interest_history", {})
    )

    # ── Step 3: Analyse behaviour ──
    partial_profile = dict(profile)
    partial_profile["explicit_prefs"] = {
        "budget":     user_input.get("budget_pref", "mid"),
        "group_type": user_input.get("group_type", profile.get("explicit_prefs", {}).get("group_type", "solo")),
    }
    behaviour = analyse_behaviour(partial_profile)

    budget_pref = user_input.get("budget_pref", behaviour.get("budget_tendency", "mid"))

    # ── Step 4: Score destinations ──
    scored = []
    for dest in DESTINATIONS:
        s = score_destination(dest, mood_scores, interest_scores, behaviour, budget_pref)

        # Optional duration filter
        n_days = user_input.get("n_days")
        if n_days and abs(dest["ideal_duration_days"] - n_days) > 3:
            s *= 0.7  # Penalise mismatch in duration

        # Collect human-readable reasons
        reasons = _build_reasons(dest, mood_scores, interest_scores, behaviour, budget_pref)
        scored.append((dest, s, reasons))

    scored.sort(key=lambda x: x[1], reverse=True)
    return scored[:top_n]


def _build_reasons(dest, mood_scores, interest_scores, behaviour, budget_pref) -> list:
    """Generates brief plain-English reasons for the recommendation."""
    reasons = []
    top_m = top_mood(mood_scores, 1)[0]
    if top_m in dest.get("mood_tags", []):
        reasons.append(f"Matches your '{top_m}' mood perfectly 🎯")

    top_i = sorted(interest_scores, key=interest_scores.get, reverse=True)[:2]
    matched_i = [i for i in top_i if i in dest.get("interest_tags", [])]
    if matched_i:
        reasons.append(f"Covers your interests: {', '.join(matched_i)} ✅")

    if dest.get("budget") == budget_pref:
        reasons.append(f"Fits your {budget_pref} budget 💰")

    if CURRENT_MONTH in dest.get("best_months", []):
        reasons.append("Best time to visit right now 📅")

    if behaviour.get("group_type") == "duo" and "romantic" in dest.get("vibe", []):
        reasons.append("Perfect for couples 💕")
    if behaviour.get("group_type") == "solo" and "offbeat" in dest.get("vibe", []):
        reasons.append("Great solo adventure spot 🎒")
    if behaviour.get("group_type") == "family" and any(v in dest.get("vibe", []) for v in ["cultural", "beach"]):
        reasons.append("Family-friendly destination 👨‍👩‍👧‍👦")

    if dest.get("rating", 0) >= 4.9:
        reasons.append(f"Top-rated: ⭐ {dest['rating']}")
    return reasons


# ──────────────────────────────────────────────
#  USER PROFILE (persistent JSON)
# ──────────────────────────────────────────────

PROFILES_DIR = os.path.join(os.path.dirname(__file__), "user_profiles")


def _profile_path(user_id: str) -> str:
    os.makedirs(PROFILES_DIR, exist_ok=True)
    return os.path.join(PROFILES_DIR, f"{user_id}.json")


def load_profile(user_id: str) -> dict:
    """Loads a user profile from disk, or returns a blank one."""
    path = _profile_path(user_id)
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {
        "user_id":         user_id,
        "name":            "",
        "created_at":      datetime.now().isoformat(),
        "mood_history":    {},           # {mood: count}
        "interest_history": {},          # {interest: count}
        "past_trips":      [],           # [{name, budget, month, booking_lead_days}]
        "sessions":        [],           # [{date, duration_mins}]
        "explicit_prefs":  {},           # stored preferences
        "last_updated":    datetime.now().isoformat(),
    }


def save_profile(profile: dict) -> None:
    """Persists a user profile to disk."""
    profile["last_updated"] = datetime.now().isoformat()
    path = _profile_path(profile["user_id"])
    with open(path, "w", encoding="utf-8") as f:
        json.dump(profile, f, indent=2, ensure_ascii=False)


def update_profile_after_session(profile: dict, user_input: dict,
                                 session_mins: float = 5.0) -> dict:
    """
    Updates mood_history, interest_history, and sessions
    based on a completed interaction. Call this after each
    recommendation session.
    """
    # Update mood history
    for m in user_input.get("selected_moods", []):
        if m in ALL_MOODS:
            profile["mood_history"][m] = profile["mood_history"].get(m, 0) + 1

    # Update interest history
    for i in user_input.get("selected_interests", []):
        if i in ALL_INTERESTS:
            profile["interest_history"][i] = profile["interest_history"].get(i, 0) + 1

    # Log session
    profile["sessions"].append({
        "date":          datetime.now().isoformat(),
        "duration_mins": round(session_mins, 1),
    })
    # Keep only last 50 sessions
    profile["sessions"] = profile["sessions"][-50:]

    return profile


# ──────────────────────────────────────────────
#  PRETTY PRINT HELPERS
# ──────────────────────────────────────────────

def print_separator(char="─", width=60):
    print(char * width)


def print_results(recommendations: list, user_name: str = "Yaar"):
    print_separator("═")
    print(f"  🇮🇳  Happy Journey — Recommendations for {user_name}!")
    print_separator("═")
    for rank, (dest, score, reasons) in enumerate(recommendations, 1):
        print(f"\n  #{rank}  {dest['emoji']}  {dest['name']}, {dest['state']}")
        print(f"       Match Score : {score:.1f} / 100")
        print(f"       Rating      : ⭐ {dest['rating']}")
        print(f"       Budget      : ₹{dest['price_inr']:,} approx | Tier: {dest['budget'].capitalize()}")
        print(f"       Best Time   : {_months_label(dest['best_months'])}")
        print(f"       Duration    : {dest['ideal_duration_days']} days ideal")
        print(f"       Highlight   : {dest['highlight']}")
        print(f"       Why for you : {'; '.join(reasons) if reasons else 'Great all-rounder!'}")
        print(f"       📝  {dest['desc']}")
        print_separator()


def _months_label(months: list) -> str:
    names = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
             "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return ", ".join(names[m] for m in months if 1 <= m <= 12)


# ──────────────────────────────────────────────
#  INTERACTIVE CLI (driver / demo)
# ──────────────────────────────────────────────

def _choose(prompt: str, options: list, multi: bool = False) -> list | str:
    """Simple numbered menu for CLI interaction."""
    print(f"\n  {prompt}")
    for idx, opt in enumerate(options, 1):
        print(f"    {idx}. {opt}")
    while True:
        raw = input("  → ").strip()
        if not raw:
            return [] if multi else options[0]
        try:
            if multi:
                chosen = [int(x) - 1 for x in raw.replace(",", " ").split() if x.strip().isdigit()]
                valid = [options[i] for i in chosen if 0 <= i < len(options)]
                if valid:
                    return valid
                print("  Please enter valid numbers (e.g. 1 3 5)")
            else:
                idx = int(raw) - 1
                if 0 <= idx < len(options):
                    return options[idx]
                print(f"  Please enter 1-{len(options)}")
        except ValueError:
            print("  Please enter a number")


def run_cli():
    """Interactive command-line demo of the prediction algorithm."""
    print_separator("═")
    print("  🇮🇳  Happy Journey — AI Travel Predictor  ✈️")
    print("  Predict your mood · Score your interests · Find your perfect trip")
    print_separator("═")

    # ── Get user ID ──
    user_id = input("\n  User ID (press Enter for 'guest'): ").strip() or "guest"
    profile  = load_profile(user_id)

    name = profile.get("name") or input("  Aapka naam kya hai? (Your name): ").strip() or "Yaar"
    profile["name"] = name
    print(f"\n  Swagat hai, {name}! 🙏 Let's find your perfect Indian destination!\n")

    # ── Collect inputs ──
    mood_options = ["happy", "adventurous", "romantic", "peaceful", "tired", "excited"]
    selected_moods = _choose(
        "Aapka mood kaisa hai? (Select 1-2, e.g. '1 3'):",
        mood_options, multi=True
    )

    interest_options = ["beach", "mountains", "temple", "food", "history", "jungle"]
    selected_interests = _choose(
        "Kya enjoy karte ho? (Select any, comma/space-separated):",
        interest_options, multi=True
    )

    budget_options = ["budget (₹5k–10k)", "mid (₹10k–25k)", "luxury (₹25k+)"]
    raw_budget = _choose("Budget kitna hai?", budget_options)
    budget_pref = raw_budget.split()[0]   # 'budget' | 'mid' | 'luxury'

    group_options = ["solo", "duo (couple)", "family", "group of friends"]
    raw_group = _choose("Kaun kaun jaayega?", group_options)
    group_type = raw_group.split()[0]

    n_days_raw = input("\n  Kitne din ki trip? (Leave blank to skip): ").strip()
    n_days = int(n_days_raw) if n_days_raw.isdigit() else None

    free_text = input("  Kuch aur batao apne trip ke baare mein (optional): ").strip()

    # ── Build input dict ──
    user_input = {
        "selected_moods":     selected_moods,
        "selected_interests": selected_interests,
        "budget_pref":        budget_pref,
        "group_type":         group_type,
        "n_days":             n_days,
        "free_text":          free_text,
    }

    # ── Run the algorithm ──
    print("\n  🔍 Analysing your mood, interests & behaviour...\n")
    recs = recommend_places(user_input, profile, top_n=5)

    # ── Show results ──
    print_results(recs, name)

    # ── Save updated profile ──
    profile = update_profile_after_session(profile, user_input)
    save_profile(profile)
    print(f"\n  ✅ Profile saved for next time (ID: {user_id})")
    print("  Bahut shukriya! Safe yatra hogi! 🙏🇮🇳\n")


# ──────────────────────────────────────────────
#  PROGRAMMATIC API (use from other scripts)
# ──────────────────────────────────────────────

def get_recommendations(user_id: str, user_input: dict, top_n: int = 5,
                         auto_save: bool = True) -> list:
    """
    Convenience API for calling from Flask / FastAPI / the JSX backend.

    Example:
        from user_predictor import get_recommendations

        results = get_recommendations(
            user_id="u_123",
            user_input={
                "selected_moods":     ["happy", "excited"],
                "selected_interests": ["beach", "food"],
                "budget_pref":        "mid",
                "group_type":         "duo",
                "free_text":          "honeymoon trip planned",
                "n_days":             5,
            },
        )
        for dest, score, reasons in results:
            print(dest["name"], score, reasons)
    """
    profile = load_profile(user_id)
    recs    = recommend_places(user_input, profile, top_n=top_n)
    if auto_save:
        profile = update_profile_after_session(profile, user_input)
        save_profile(profile)
    return recs


def get_recommendations_json(user_id: str, user_input: dict, top_n: int = 5) -> list:
    """
    Same as get_recommendations but returns JSON-serialisable dicts.
    Ideal for REST API responses.
    """
    recs = get_recommendations(user_id, user_input, top_n=top_n)
    return [
        {
            "rank":    rank,
            "score":   score,
            "reasons": reasons,
            **dest,
        }
        for rank, (dest, score, reasons) in enumerate(recs, 1)
    ]


# ──────────────────────────────────────────────
#  ENTRY POINT
# ──────────────────────────────────────────────

if __name__ == "__main__":
    run_cli()
