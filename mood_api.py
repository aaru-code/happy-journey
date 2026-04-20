"""
============================================================
  Happy Journey India — Mood Analysis FastAPI Server
============================================================
Wraps the user_predictor.py ML algorithm as a REST API.
Run: python mood_api.py
     → starts on http://localhost:8000
============================================================
"""

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn, asyncio, random, json
from datetime import datetime

from user_predictor import (
    predict_mood_from_text,
    predict_mood_from_time,
    blend_moods,
    top_mood,
    recommend_places,
    load_profile,
    ALL_MOODS,
)

app = FastAPI(title="Happy Journey Mood API", version="1.0.0")

# Allow requests from React dev server (localhost:5173) and any origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Emoji map for moods ──
MOOD_EMOJI = {
    "happy":       "😄",
    "adventurous": "🏔️",
    "romantic":    "💕",
    "peaceful":    "🧘",
    "tired":       "😴",
    "excited":     "🔥",
}

MOOD_LABEL = {
    "happy":       "Happy",
    "adventurous": "Adventurous",
    "romantic":    "Romantic",
    "peaceful":    "Peaceful",
    "tired":       "Tired / Need Rest",
    "excited":     "Excited",
}

# ── Request / Response models ──

class MoodRequest(BaseModel):
    messages: List[str]            # all chat messages from user so far
    user_id: Optional[str] = "guest"

class DestinationResult(BaseModel):
    name: str
    state: str
    emoji: str
    score: float
    price_inr: int
    reasons: List[str]

class MoodResponse(BaseModel):
    primary_mood: str              # e.g. "happy"
    primary_mood_emoji: str        # e.g. "😄"
    primary_mood_label: str        # e.g. "Happy"
    confidence: float              # 0.0 – 1.0
    all_scores: dict               # {mood: score} for all 6 moods
    suggested_destinations: List[DestinationResult]
    analysis_summary: str          # human-readable one-liner


# ── Main endpoint ──

@app.post("/analyze-mood", response_model=MoodResponse)
def analyze_mood(req: MoodRequest):
    """
    Accepts a list of user chat messages, analyses the emotion/mood
    using keyword-based ML + time-of-day signals, and returns:
      - primary mood + confidence
      - all mood scores
      - top 3 destination recommendations
    """
    combined_text = " ".join(req.messages)

    # Predict mood from message text
    text_mood  = predict_mood_from_text(combined_text)
    time_mood  = predict_mood_from_time()

    # Load persistent profile if user has one
    profile = load_profile(req.user_id)
    hist_raw   = profile.get("mood_history", {})
    total_hist = sum(hist_raw.values()) or 1
    hist_mood  = {m: hist_raw.get(m, 0) / total_hist for m in ALL_MOODS}

    # Blend: text 55%, time 30%, history 15%
    blended = blend_moods(text_mood, time_mood, hist_mood, weights=[0.55, 0.30, 0.15])

    primary = top_mood(blended, 1)[0]
    confidence = round(blended[primary], 3)

    # Get top-3 destination recommendations based on detected mood
    user_input = {
        "selected_moods":     [primary],
        "selected_interests": [],
        "budget_pref":        "mid",
        "group_type":         "solo",
        "free_text":          combined_text,
    }
    recs = recommend_places(user_input, profile, top_n=3)

    dest_results = []
    for dest, score, reasons in recs:
        dest_results.append(DestinationResult(
            name=dest["name"],
            state=dest["state"],
            emoji=dest["emoji"],
            score=round(score, 1),
            price_inr=dest["price_inr"],
            reasons=reasons[:3],
        ))

    # Build human-readable summary
    mood_label  = MOOD_LABEL.get(primary, primary.capitalize())
    mood_emoji  = MOOD_EMOJI.get(primary, "😊")
    pct         = int(confidence * 100)
    summary     = f"Detected {mood_emoji} {mood_label} mood ({pct}% confidence) — top pick: {recs[0][0]['name']} {recs[0][0]['emoji']}"

    return MoodResponse(
        primary_mood=primary,
        primary_mood_emoji=mood_emoji,
        primary_mood_label=mood_label,
        confidence=confidence,
        all_scores=blended,
        suggested_destinations=dest_results,
        analysis_summary=summary,
    )


@app.get("/health")
def health():
    return {"status": "ok", "service": "Happy Journey Mood API"}


# ── WebSocket Live Feed ──

LIVE_NAMES   = ["Rahul","Priya","Amit","Sneha","Vikram","Anjali","Rohit","Meera","Karan","Divya","Aryan","Nisha","Aditya","Fatima","Ravi"]
LIVE_CITIES  = ["Mumbai","Delhi","Bengaluru","Pune","Chennai","Hyderabad","Jaipur","Ahmedabad","Kolkata","Surat","Indore","Bhopal"]
LIVE_DESTS   = ["Goa 🏖️","Kashmir 🏔️","Kerala 🌿","Manali ❄️","Rajasthan 🏯","Leh-Ladakh 🏍️","Andaman 🌊","Rishikesh 🧘","Coorg ☕","Meghalaya 🌧️","Spiti 🏕️","Hampi 🛕","Agra 🕌","Jim Corbett 🐯","Darjeeling 🍵"]
LIVE_WEATHER = ["☀️ Goa 32°C — Perfect beach weather!","❄️ Manali -2°C — Fresh snowfall today!","🌤️ Kashmir 18°C — Dal Lake is beautiful!","🌿 Kerala 28°C — Backwaters in full bloom!","⛅ Rajasthan 25°C — Ideal for sightseeing!","🌥️ Leh 8°C — Clear skies at Pangong!"]
LIVE_ALERTS  = ["🔥 Flash deal: Goa package ₹5,999 only for 2 hrs!","⭐ New review: 5★ for Kerala houseboat tour!","🎉 50th booking today — Lucky traveller wins free night!","💡 Tip: Book Manali for March — 30% cheaper!","🏆 Happy Journey #1 rated travel app this week!"]

active_connections: list[WebSocket] = []

def generate_live_event() -> dict:
    kind = random.choice(["booking","viewing","weather","alert","stats"])
    if kind == "booking":
        return {"type":"booking","icon":"🎉","msg":f"{random.choice(LIVE_NAMES)} from {random.choice(LIVE_CITIES)} just booked {random.choice(LIVE_DESTS)}!","color":"#FF6B35"}
    elif kind == "viewing":
        count = random.randint(12, 340)
        dest  = random.choice(LIVE_DESTS)
        return {"type":"viewing","icon":"👀","msg":f"{count} people viewing {dest} right now","color":"#48CAE4"}
    elif kind == "weather":
        return {"type":"weather","icon":"🌡️","msg":random.choice(LIVE_WEATHER),"color":"#FFD166"}
    elif kind == "alert":
        return {"type":"alert","icon":"⚡","msg":random.choice(LIVE_ALERTS),"color":"#F72585"}
    else:
        bookings = random.randint(40, 120)
        return {"type":"stats","icon":"📊","msg":f"Live: {bookings} bookings today · {random.randint(800,2500)} users online · {random.choice(LIVE_DESTS)} trending 🔥","color":"#9B5DE5"}

@app.websocket("/ws/live")
async def websocket_live(ws: WebSocket):
    await ws.accept()
    active_connections.append(ws)
    try:
        while True:
            event = generate_live_event()
            await ws.send_text(json.dumps(event))
            await asyncio.sleep(random.uniform(2.5, 4.5))
    except WebSocketDisconnect:
        active_connections.remove(ws)
    except Exception:
        if ws in active_connections:
            active_connections.remove(ws)

@app.get("/live-stats")
def live_stats():
    """REST fallback for browsers that don't support WebSockets."""
    return generate_live_event()


if __name__ == "__main__":
    uvicorn.run("mood_api:app", host="0.0.0.0", port=8000, reload=True)
