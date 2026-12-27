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
| M3 realtime and replay | Done; 50 clients measured 28 ms apart on the live link |
| M4 predictions | Done |
| M5 chat | Done: rate limit, AI moderation and word list |
| M6 AI commentary and Ask | Done: AI-written commentary lines filled per ball (template if the LLM is unavailable); grounded Ask |
| M7 product quality | Responsive UI; accessibility basics only |
| Tests | Unit tests, plus live health, replay-order and 50-client tests |
| G1, G2, bonus | Not done |

Set `MONGO_URL` to keep data across restarts.

## AI usage log
- Claude (AI assistant) wrote the server, web client, tests and these documents from the problem statement.
- My part: requirements, UI direction and feedback, local setup and running.
- At runtime, Gemini is used for commentary, Ask intent and chat moderation.

