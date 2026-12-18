import { useState } from "react";
import { ALL_USERS, POLL_INTERVAL_MS } from "./config";
import { useOnlineUsers } from "./hooks/useOnlineUsers";
import { useHeartbeat } from "./hooks/useHeartbeat";
import UserRow from "./components/UserRow";

export default function App() {
  const { onlineIds, loading, error, lastUpdated, refresh } = useOnlineUsers();

  // Optional: pick a user to "be". This tab then sends heartbeats for that user.
  const [myUserId, setMyUserId] = useState("");
  const { error: heartbeatError } = useHeartbeat(myUserId || null, refresh);

  // Online users first, then alphabetical.
  const users = [...ALL_USERS].sort((a, b) => {
    const diff = onlineIds.has(b.userId) - onlineIds.has(a.userId);
    return diff || a.name.localeCompare(b.name);
  });
  const onlineCount = ALL_USERS.filter((u) => onlineIds.has(u.userId)).length;

  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <h1>Who's Online</h1>
          {!loading && (
            <span className="count">
              {onlineCount} of {ALL_USERS.length} online
            </span>
          )}
        </header>

        <label className="me-picker">
          <span>Be online as</span>
          <select value={myUserId} onChange={(e) => setMyUserId(e.target.value)}>
            <option value="">Nobody (just watch)</option>
            {ALL_USERS.map((u) => (
              <option key={u.userId} value={u.userId}>
                {u.name} ({u.userId})
              </option>
            ))}
          </select>
        </label>

        {error && (
          <div className="banner banner--error">
            Can't reach the server ({error}). Showing last known status.
          </div>
        )}
        {heartbeatError && (
          <div className="banner banner--error">Heartbeat failed: {heartbeatError}</div>
        )}

        {loading ? (
          <p className="muted">Loading…</p>
        ) : (
          <ul className="user-list">
            {users.map((u) => (
              <UserRow
                key={u.userId}
                user={u}
                isOnline={onlineIds.has(u.userId)}
                isMe={u.userId === myUserId}
              />
            ))}
          </ul>
        )}

        <footer className="card-footer">
          <span className="muted">
            {lastUpdated
              ? `Updated ${lastUpdated.toLocaleTimeString()} · refreshes every ${POLL_INTERVAL_MS / 1000}s`
              : " "}
          </span>
          <button className="btn" onClick={refresh}>Refresh now</button>
        </footer>
      </section>
    </main>
  );
}
