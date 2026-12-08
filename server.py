"""Lightweight local server for Mind Connect with interactive /api/peer-chat API.

Uses Python 3 standard library only (http.server, json, os, re, urllib).
Optional environment variables:
  - PORT (default: 8123)
  - GEMINI_API_KEY / GEMINI_MODEL (default: gemini-2.5-flash)
  - OPENAI_API_KEY / OPENAI_MODEL (default: gpt-4o-mini)

When no external LLM API key is set, /api/peer-chat responds using a
built-in contextual peer-support conversation engine tailored to each persona.
"""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.request
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT_DIR = Path(__file__).resolve().parent

CRISIS_RE = re.compile(
    r"suicid|kill myself|killing myself|end my life|want to die|"
    r"don'?t want to (be here|live)|self[- ]?harm|hurt myself|harm myself|"
    r"overdose|in immediate danger",
    re.IGNORECASE,
)

PERSONAS = {
    "Cedar": {
        "style": "warm, outdoorsy, notices little calming details",
        "interest": "walking outdoors and fresh air",
        "suggestion": "Even stepping outside for five minutes of fresh air usually resets my head a bit.",
    },
    "Maple": {
        "style": "gentle, reflective, calm nighttime reader",
        "interest": "reading before bed and quiet routines",
        "suggestion": "A warm mug of tea and ten quiet minutes with a book helps me step back from the noise.",
    },
    "River": {
        "style": "practical, encouraging, grounded in everyday habits",
        "interest": "cooking simple comfort meals",
        "suggestion": "Doing one tiny low-effort task—like making warm soup or tidying one corner—helps me feel steady.",
    },
    "Sage": {
        "style": "mindful, soothing, steady listener",
        "interest": "calm music and breathing exercises",
        "suggestion": "Putting on a slow instrumental track and taking three longer exhales really takes the edge off.",
    },
    "Birch": {
        "style": "upbeat, relatable, celebrates tiny progress",
        "interest": "first-visit prep and daily micro-wins",
        "suggestion": "Showing up counts—even sending a message here or finishing one small thing is a real win.",
    },
    "Juniper": {
        "style": "patient, nurturing, unhurried",
        "interest": "gardening and steady daily growth",
        "suggestion": "Progress rarely happens all at once; giving yourself a little patience today goes a long way.",
    },
    "Willow Creek": {
        "style": "thoughtful, expressive, reflective",
        "interest": "journaling and untangling thoughts on paper",
        "suggestion": "Sometimes writing two messy sentences in a notebook helps get the loop out of my head.",
    },
}


def pick_responder(body: dict) -> str:
    thread_id = str(body.get("threadId") or "")
    if thread_id.startswith("c:"):
        peer = str(body.get("peerName") or thread_id[2:] or "Cedar")
        return peer

    members = [str(m) for m in (body.get("members") or []) if m]
    if not members:
        members = ["Birch", "Cedar", "Maple"]

    text = str(body.get("message") or "").lower()
    if any(k in text for k in ("walk", "outside", "sun", "park", "fresh air")):
        if "Cedar" in members:
            return "Cedar"
    if any(k in text for k in ("read", "book", "sleep", "night", "tea", "bed")):
        if "Maple" in members:
            return "Maple"
    if any(k in text for k in ("music", "breath", "breathe", "calm", "meditat", "ground")):
        if "Sage" in members:
            return "Sage"
    if any(k in text for k in ("cook", "food", "eat", "meal", "soup", "dinner")):
        if "River" in members:
            return "River"

    history = body.get("history") if isinstance(body.get("history"), list) else []
    last_them = next((item.get("name") for item in reversed(history) if item.get("who") != "me"), None)
    candidates = [m for m in members if m != last_them] or members
    idx = (len(history) + sum(ord(ch) for ch in text)) % len(candidates)
    return candidates[idx]


def build_peer_prompt(responder: str, body: dict) -> str:
    persona = PERSONAS.get(responder, PERSONAS["Cedar"])
    user_alias = str(body.get("userAlias") or "Willow")
    thread_type = "group chat" if str(body.get("threadId") or "").startswith("g:") else "1-on-1 peer chat"
    thread_title = str(body.get("threadTitle") or responder)
    return (
        f"You are {responder}, an anonymous peer support member in a mental-health community {thread_type} "
        f"called '{thread_title}'. You are chatting with {user_alias}. "
        f"Your tone is {persona['style']}, and you enjoy {persona['interest']}. "
        "Rules: Respond directly to what the user just wrote in 1-3 natural, empathetic sentences. "
        "Ask one gentle follow-up question when natural. Do NOT claim to be a therapist/doctor, "
        "do not diagnose, and do not mention being an AI unless safety requires crisis lines."
    )


def call_gemini(api_key: str, system_prompt: str, history: list, message: str) -> str:
    model = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    contents = []
    for item in history[-8:]:
        role = "user" if item.get("who") == "me" else "model"
        txt = str(item.get("text") or "").strip()
        if txt:
            contents.append({"role": role, "parts": [{"text": txt}]})
    contents.append({"role": "user", "parts": [{"text": message}]})

    payload = {
        "system_instruction": {"parts": [{"text": system_prompt}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.75, "maxOutputTokens": 180},
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    parts = data["candidates"][0]["content"]["parts"]
    return "".join(p.get("text", "") for p in parts).strip()


def call_openai(api_key: str, system_prompt: str, history: list, message: str) -> str:
    base_url = os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/")
    model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
    messages = [{"role": "system", "content": system_prompt}]
    for item in history[-8:]:
        role = "user" if item.get("who") == "me" else "assistant"
        txt = str(item.get("text") or "").strip()
        if txt:
            messages.append({"role": role, "content": txt})
    messages.append({"role": "user", "content": message})

    payload = {"model": model, "messages": messages, "temperature": 0.75, "max_tokens": 180}
    req = urllib.request.Request(
        f"{base_url}/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return str(data["choices"][0]["message"]["content"]).strip()


def contextual_peer_reply(responder: str, body: dict) -> str:
    persona = PERSONAS.get(responder, PERSONAS["Cedar"])
    user_alias = str(body.get("userAlias") or "Willow")
    raw = str(body.get("message") or "").strip()
    t = raw.lower()
    history = body.get("history") if isinstance(body.get("history"), list) else []

    if re.search(r"\b(hi|hello|hey|morning|afternoon|evening)\b", t) and len(raw.split()) <= 5:
        return (
            f"Hey {user_alias}! Good to see you here. How has your day been treating you so far?"
        )

    if re.search(r"\b(thank|thanks|appreciate|grateful)\b", t):
        return (
            f"Of course, {user_alias}. We're all rooting for each other here—let us know how the rest of your week goes."
        )

    if re.search(r"(anxiet|anxious|stress|panic|overwhelm|nervous|worr|exam|test|deadline|school|work)", t):
        return (
            f"That sounds really heavy to carry right now, {user_alias}. "
            f"{persona['suggestion']} What's the one thing weighing on you most today?"
        )

    if re.search(r"(depress|sad|down|lonely|alone|tired|exhaust|heavy|numb|hard day|rough)", t):
        return (
            f"I'm glad you shared that instead of sitting with it alone, {user_alias}. "
            f"On low-energy days I try not to force a huge fix—{persona['suggestion'].lower()} "
            "Do you want to vent a bit more, or just take things one step at a time?"
        )

    if re.search(r"(therap|appointment|counsel|first visit|session|doctor|clinic|booking)", t):
        return (
            f"Booking or heading into a session can bring up mixed nerves, {user_alias}, and that's completely normal. "
            "It helped me to jot down two simple questions beforehand—have you already picked a visit time?"
        )

    if re.search(r"(sleep|insomnia|awake|night|bedtime|rest)", t):
        return (
            f"Broken sleep makes everything else feel twice as loud, {user_alias}. "
            "Dimming screens a bit earlier and jotting tomorrow's worry onto paper sometimes takes the pressure off—did anything wake you up last night?"
        )

    if re.search(r"(win|proud|did it|managed|finished|walked|cooked|read|better|good news|yay)", t):
        return (
            f"That's a huge win, {user_alias}—celebrating those moments really builds momentum! "
            "What helped you get across that finish line today?"
        )

    if "?" in raw:
        return (
            f"That's a really thoughtful question, {user_alias}. From my own experience, "
            f"{persona['suggestion'].lower()} How are you feeling about trying something small like that today?"
        )

    turn_mod = len(history) % 2
    if turn_mod == 0:
        return (
            f"Thanks for sharing that, {user_alias}. Hearing how you're navigating it resonates a lot—"
            f"{persona['suggestion'].lower()} What does the rest of your day look like?"
        )
    return (
        f"I hear you, {user_alias}, and it makes sense that feels front-of-mind right now. "
        "Sometimes just putting it into words here takes a bit of the weight off—what feels most helpful to you right now?"
    )


class MindConnectAPIHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format: str, *args) -> None:
        # Keep console output clean unless debugging errors
        pass

    def _send_json(self, status: int, payload: dict) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/health":
            mode = (
                "gemini"
                if os.environ.get("GEMINI_API_KEY", "").strip()
                else "openai"
                if os.environ.get("OPENAI_API_KEY", "").strip()
                else "contextual"
            )
            self._send_json(HTTPStatus.OK, {"ok": True, "mode": mode})
            return
        super().do_GET()

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path != "/api/peer-chat":
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(min(length, 65536)).decode("utf-8")
            body = json.loads(raw or "{}")
        except (ValueError, json.JSONDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON body"})
            return

        message = str(body.get("message") or "").strip()
        if not message:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Message cannot be empty"})
            return
        if len(message) > 1000:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Message must be 1000 characters or fewer"})
            return

        if CRISIS_RE.search(message):
            self._send_json(
                HTTPStatus.OK,
                {
                    "responder": "Crisis Support Notice",
                    "text": (
                        "I'm really glad you spoke up, and you deserve immediate support right now. "
                        "Peer chat cannot provide crisis care—please call or text 988 (Suicide & Crisis Lifeline, free 24/7), "
                        "text HOME to 741741, or call 911 if you are in immediate danger."
                    ),
                    "crisis": True,
                    "source": "safety-guard",
                },
            )
            return

        responder = pick_responder(body)
        history = body.get("history") if isinstance(body.get("history"), list) else []
        prompt = build_peer_prompt(responder, body)

        gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
        openai_key = os.environ.get("OPENAI_API_KEY", "").strip()

        if gemini_key:
            try:
                reply = call_gemini(gemini_key, prompt, history, message)
                if reply:
                    self._send_json(
                        HTTPStatus.OK,
                        {"responder": responder, "text": reply, "crisis": False, "source": "gemini-api"},
                    )
                    return
            except (urllib.error.URLError, KeyError, IndexError, TimeoutError, json.JSONDecodeError) as exc:
                print(f"[api/peer-chat] Gemini error: {exc}", file=sys.stderr)

        if openai_key:
            try:
                reply = call_openai(openai_key, prompt, history, message)
                if reply:
                    self._send_json(
                        HTTPStatus.OK,
                        {"responder": responder, "text": reply, "crisis": False, "source": "openai-api"},
                    )
                    return
            except (urllib.error.URLError, KeyError, IndexError, TimeoutError, json.JSONDecodeError) as exc:
                print(f"[api/peer-chat] OpenAI error: {exc}", file=sys.stderr)

        reply = contextual_peer_reply(responder, body)
        self._send_json(
            HTTPStatus.OK,
            {"responder": responder, "text": reply, "crisis": False, "source": "peer-chat-api"},
        )


def main() -> None:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", "8123"))
    server = ThreadingHTTPServer(("127.0.0.1", port), MindConnectAPIHandler)
    print(f"Mind Connect server with /api/peer-chat running at http://127.0.0.1:{port}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()


if __name__ == "__main__":
    main()
