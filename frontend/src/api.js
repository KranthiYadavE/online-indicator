// The only file that talks to the backend.
// If your API shape changes, you only edit this file.
import { API_BASE_URL } from "./config";

// GET /api/online  →  ["u1", "u3"]
export async function fetchOnlineUserIds() {
  const res = await fetch(`${API_BASE_URL}/api/online`);
  if (!res.ok) throw new Error(`Server returned ${res.status}`);
  return res.json();
}

// POST /api/heartbeat  body: { "userId": "u1" }  →  204
export async function sendHeartbeat(userId) {
  const res = await fetch(`${API_BASE_URL}/api/heartbeat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId }),
  });
  if (!res.ok) throw new Error(`Heartbeat failed: ${res.status}`);
}
