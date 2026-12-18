// All settings in one place. Change these to match your FastAPI backend.

export const API_BASE_URL = "http://localhost:8000";

// How often we ask the backend who is online (pull).
export const POLL_INTERVAL_MS = 30_000;

// How often "you" tell the backend you're alive. Must be SHORTER than the Redis TTL (60s).
export const HEARTBEAT_INTERVAL_MS = 20_000;

// Full user list (hardcoded for now). Later this can come from GET /api/users.
// Anyone NOT returned by /api/online shows grey.
export const ALL_USERS = [
  { userId: "u1", name: "Alice" },
  { userId: "u2", name: "Bob" },
  { userId: "u3", name: "Charlie" },
  { userId: "u4", name: "Diana" },
  { userId: "u5", name: "Ethan" },
];
