# Who's Online: React frontend

Shows users green (online) or grey (offline) by polling your FastAPI backend.

## Run

```bash
npm install
npm run dev
```
Open http://localhost:5173. Your FastAPI should run on http://localhost:8000, with CORS allowing `http://localhost:5173`.

## API contract (what your backend must provide)

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/api/online` | none | `["u1", "u3"]` (ids whose Redis key `online:<id>` exists) |
| POST | `/api/heartbeat` | `{"userId": "u1"}` | `204` (does `SET online:u1 1 EX 60`) |

## How to test
- **Manual:** in `redis-cli`, run `SET online:u2 1 EX 600` and Bob turns green within 30s (or click **Refresh now**). `DEL online:u2` turns him grey.
- **Heartbeat:** pick a user in "Be online as". That tab sends a heartbeat every 20s. Switch to "Nobody" or close the tab: after the 60s TTL the user turns grey.
- **Two tabs:** be Alice in one tab and Bob in another, then watch both update.

## Files: where to look when learning

| File | What it does |
|---|---|
| `src/config.js` | API URL, intervals, hardcoded user list. **Start here.** |
| `src/api.js` | The only file that calls the backend (`fetch`). |
| `src/hooks/useOnlineUsers.js` | Polling: asks `/api/online` every 30s and keeps the set of online ids. |
| `src/hooks/useHeartbeat.js` | Sends "I'm alive" every 20s while a user is selected. |
| `src/components/UserRow.jsx` | One row: avatar, dot, name, status. |
| `src/App.jsx` | Puts it together: sorting, count, picker, errors. |
| `src/styles.css` | Colors at the top (`--color-online`, `--color-offline`). |

## Design decisions in the code
- **Replace, don't update:** each poll replaces the whole online set, so users who left turn grey.
- **Errors keep the last state:** if the backend is down, colors stay as they were and a banner appears, instead of everyone falsely turning grey.
- **Heartbeat (20s) < TTL (60s):** one missed heartbeat doesn't make a user flicker grey.
- **Switching to SSE later:** only `useOnlineUsers.js` changes.
