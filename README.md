# Krikbuzz Live
Real-time cricket match centre: live ball-by-ball feed, predictions, leaderboard, fan chat and "Ask the match".

**Live demo:** https://krikbuzz-live-6r2y.onrender.com

## Setup (Node 22.13+)
    npm install
    cp .env.example .env     # fill in the values
    node --env-file=.env server.js
Open http://localhost:3000. With the server running, `npm test` runs the live tests. On a host, set the variables in its dashboard and use `npm start`.

## Test logins
Seeded at startup from `ADMIN_*` and `FAN_*`.

| Role | Email | Password |
|---|---|---|
| Fan | fan@test.com | CricketFan@2026 |
| Admin | admin@test.com | (shared privately) |

## Feature status
| Item | Status |
|---|---|
| M1 auth and roles | Done |
| M2 live feed | Done |
| M3 realtime and replay | Done; the 1 s limit is not yet measured on the live link |
| M4 predictions | Done |
| M5 chat | Rate limit done; AI moderation needs an LLM key |
| M6 AI commentary and Ask | Built; commentary for every ball lines are AI-written in batches and filled per ball; template if the LLM is unavailable |
| M7 product quality | Responsive UI; accessibility basics only |
| Tests | Health and 50-client live tests; no unit tests |
| G1, G2, bonus | Not done |

Set `MONGO_URL` to keep data across restarts.

## AI usage log
- Claude (AI assistant) wrote the server, web client, tests and these documents from the problem statement.
- My part: requirements, UI direction and feedback, local setup and running.
- At runtime, Gemini is used for commentary, Ask intent and chat moderation.
