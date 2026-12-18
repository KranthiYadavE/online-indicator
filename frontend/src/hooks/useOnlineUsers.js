import { useCallback, useEffect, useState } from "react";
import { fetchOnlineUserIds } from "../api";
import { POLL_INTERVAL_MS } from "../config";

// Polls GET /api/online and returns the set of online user ids.
// Later, to switch to SSE or WebSockets, only this hook changes.
export function useOnlineUsers() {
  const [onlineIds, setOnlineIds] = useState(new Set());
  const [loading, setLoading] = useState(true); // true until the first answer
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const ids = await fetchOnlineUserIds();
      // REPLACE the whole set every time, so users who went offline turn grey.
      setOnlineIds(new Set(ids));
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      // Keep the LAST KNOWN colors; don't turn everyone grey on a network error.
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh(); // ask immediately, don't wait 30s for the first answer
    const id = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(id); // stop polling when the component goes away
  }, [refresh]);

  return { onlineIds, loading, error, lastUpdated, refresh };
}
