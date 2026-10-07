import { useEffect } from 'react';
import { subscribeToLiveRefresh, USER_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../services/socket';

/**
 * F22 — refresh users/hierarchy tables ~1s after socket events.
 */
export default function useUsersLiveSync(refreshFn, enabled = true, debounceMs = LIVE_REFRESH_DEBOUNCE_MS) {
  useEffect(() => {
    if (!enabled || typeof refreshFn !== 'function') return undefined;
    const unsub = subscribeToLiveRefresh(USER_REFRESH_EVENTS, refreshFn, debounceMs);
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [refreshFn, enabled, debounceMs]);
}
