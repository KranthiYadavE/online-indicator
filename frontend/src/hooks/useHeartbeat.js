import { useEffect, useState } from "react";
import { sendHeartbeat } from "../api";
import { HEARTBEAT_INTERVAL_MS } from "../config";

// While userId is set, tell the backend "I'm alive" every HEARTBEAT_INTERVAL_MS.
// When userId becomes null (or the tab closes) the heartbeats stop,
// the Redis key expires, and this user turns grey for everyone.
export function useHeartbeat(userId, onBeat) {
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const beat = async () => {
      try {
        await sendHeartbeat(userId);
        setError(null);
        onBeat?.(); // e.g. refresh the list so you see yourself turn green right away
      } catch (err) {
        setError(err.message);
      }
    };

    beat(); // first heartbeat right away
    const id = setInterval(beat, HEARTBEAT_INTERVAL_MS);
    return () => clearInterval(id);
  }, [userId, onBeat]);

  return { error };
}
