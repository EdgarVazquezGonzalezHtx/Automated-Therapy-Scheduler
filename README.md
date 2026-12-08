# Mind Connect — Automated Therapy Scheduler

Prototype web application for discovering DFW mental health clinics and clinicians, filtering by insurance and location, scheduling single or recurring therapy sessions, managing appointments and visit history, and participating in anonymous peer support groups.

## Tech Stack
* HTML, CSS, Vanilla JavaScript (static frontend compatible with GitHub Pages)
* Optional Python 3 standard-library API server (`server.py`) providing `POST /api/peer-chat` for interactive peer-group and 1-on-1 DM replies

## Running Locally

### Option 1: Static + Interactive Peer Chat API Server (Recommended)
```bash
python server.py
```
Then open `http://127.0.0.1:8123/`.

* By default, `POST /api/peer-chat` uses the built-in contextual peer-support responder tailored to each group member persona (`Cedar`, `Maple`, `River`, `Sage`, `Birch`, etc.) and includes crisis safety detection (`988` / `741741`).
* Optionally set `GEMINI_API_KEY` or `OPENAI_API_KEY` before running `python server.py` to power peer-group replies via Gemini or OpenAI models.

### Option 2: Static Hosting (e.g. GitHub Pages)
Open `index.html` directly or host the static files anywhere. Peer chats automatically fall back to contextual peer replies in the browser (or can optionally use a session-only Gemini key via **API settings** inside **Peer groups**).
