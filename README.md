# KrikBuzz Live

A real-time cricket scoring and fan engagement platform.

## 🚀 Live Demo
https://krikbuzz-live-6r2y.onrender.com

## Installation

```bash
npm install
```

Configure your environment variables:
`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SECRET`

```bash
npm start
```

AI (any OpenAI-compatible API, e.g. Groq or OpenRouter): set `LLM_URL` (full chat completions URL), `LLM_KEY`, `LLM_MODEL`. Without them, commentary uses a template, Ask uses keywords and moderation uses a word list.

Deploy on a host that supports WebSockets. Put `DB_PATH` on a persistent disk, or data is lost on redeploy.

## Walkthrough answers

**How does a reconnecting fan get missed balls?** The client remembers its last `seq` and reconnects with `since=seq`. The server reads newer balls from SQLite, sends them, and adds the socket to the room in one synchronous block, so no live ball can slip between. The client also ignores any `seq` it has seen.

**How do you stop the AI inventing stats?** For Ask, the model only picks a label from a fixed list. SQL computes the numbers and code writes the sentence; anything else is refused. Commentary receives one ball's facts, and output containing digits is discarded. Limit: spelled-out numbers or made-up description could still pass.

**What breaks first at 100,000 fans?** The single Node process: fan-out CPU, memory and bandwidth, then reconnect storms replaying from SQLite. Fix: several WebSocket instances behind a load balancer with Redis pub/sub, one separate simulator, recent balls cached in memory, Postgres, and a cached leaderboard. Rate limits would move to Redis.

## Not done yet

Redis scaling, innings summary, PWA, push and voice. No target chase in the second innings. The client keeps the login only until reload. Login has no rate limit.
