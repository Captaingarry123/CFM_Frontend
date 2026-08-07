import { useCallback, useEffect, useState } from 'react';
import { fetchNotificationsUnread } from '../services/crewingPhase1Api';

/** Poll unread notification count for portal bell badges. */
export default function useUnreadNotifications(pollMs = 60000) {
  const [unread, setUnread] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetchNotificationsUnread();
      const count = res?.unreadCount ?? res?.total ?? (res?.notifications || []).length;
      setUnread(typeof count === 'number' ? count : 0);
    } catch {
      // keep previous
    }
  }, []);

  useEffect(() => {
    refresh();
    if (!pollMs) return undefined;
    const id = setInterval(refresh, pollMs);
    return () => clearInterval(id);
  }, [refresh, pollMs]);

  return { unread, refreshUnread: refresh };
}
