import { useEffect } from 'react';
import { subscribeToLiveRefresh } from '../services/socket';

/**
 * Socket.io live sync — debounced data reload on domain events (~500ms). No polling, no manual Refresh.
 */
export default function useLiveSocketRefresh(refreshFn, events, debounceMs = 800) {
  const eventsKey = Array.isArray(events) ? events.join('|') : '';

  useEffect(() => {
    if (typeof refreshFn !== 'function' || !Array.isArray(events) || !events.length) {
      return undefined;
    }
    return subscribeToLiveRefresh(events, refreshFn, debounceMs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshFn, eventsKey, debounceMs]);
}
