import { useEffect } from 'react';
import {
  subscribeToLiveRefresh,
  VESSEL_REGISTER_REFRESH_EVENTS,
  LIVE_REFRESH_DEBOUNCE_MS,
} from '../services/socket';

/**
 * F23 — refresh vessel register tables ~1s after socket events.
 */
export default function useVesselsLiveSync(refreshFn, enabled = true, debounceMs = LIVE_REFRESH_DEBOUNCE_MS) {
  useEffect(() => {
    if (!enabled || typeof refreshFn !== 'function') return undefined;
    const unsub = subscribeToLiveRefresh(VESSEL_REGISTER_REFRESH_EVENTS, refreshFn, debounceMs);
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [refreshFn, enabled, debounceMs]);
}
