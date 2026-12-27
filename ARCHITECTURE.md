# Architecture

```mermaid
flowchart LR
  UI[React web client] -- REST --> API[Express API]
  UI <-- WebSocket --> HUB[ws hub]
  SIM[Ball simulator, every 2.5 s] --> DB[(SQLite)]
  SIM --> HUB
  API --> DB
  API --> LLM[Gemini]
  SIM --> LLM
```
All server parts run in one Node process.

## Data model
| Table | Columns | Rule |
|---|---|---|
| users | id, email, name, pw (salted scrypt), role | email unique |
| balls | match, seq, innings, over, batter, bowler, batruns, runs, wicket, data (JSON) | primary key (match, seq) |
| preds | match, innings, over, user, bucket, points | one per user per over |
| chat | id, match, name, text, ts | |

## Key flows
- **Ball:** commentary is filled from a pool of AI-written lines using that ball's facts, then the ball is saved and broadcast. The pool is refreshed every 30 minutes, so a ball never waits for the LLM and free quota is enough.
- **Reconnect:** the client sends `since=<last seq>`. Replay and room join happen in one synchronous block, so no ball slips between.
- **Predictions:** only the next over is open. Scored when the over ends: 10 exact, 3 adjacent.
- **Ask:** the LLM picks an intent from a fixed list, SQL computes the number, code writes the sentence.
- **Chat:** 5 per 10 s per user, word list plus LLM moderation (HTTP 422).

## Trade-offs
- MongoDB keeps the durable copy and in-process SQLite serves reads, so it still runs as one instance. Balls expire after 48 hours. Writes are asynchronous, so a crash can lose the last few.
- Rate limits are in memory.
- If the LLM fails, commentary uses a template, Ask uses keywords and moderation uses only the word list.
- A restart starts a new innings.
- React is compiled in the browser (no build step), which slows the first load.

## At 100,000 fans
The single process fails first. Next step: several WebSocket instances with Redis pub/sub, one simulator, Postgres or MongoDB, and a cached leaderboard.
