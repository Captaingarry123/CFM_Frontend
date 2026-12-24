/**
 * Loads the inbox and keeps it up to date while the screen is open.
 *
 * WHY polling: the new backend has no push channel yet. It asks again every 30
 * seconds, stops while the browser tab is hidden, and asks at once when the
 * person comes back to the tab.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { getInbox } from '../../services/v2/inboxApi';

export const REFRESH_MS = 30000;

export default function useLiveInbox() {
  const [state, setState] = useState({ inbox: null, error: '', updatedAt: null });
  const latest = useRef(0);

  const refresh = useCallback(async () => {
    latest.current += 1;
    const request = latest.current;
    try {
      const inbox = await getInbox();
      if (request === latest.current) setState({ inbox, error: '', updatedAt: new Date() });
    } catch (e) {
      // Keep the last list on screen; the message says it may be out of date.
      if (request === latest.current) setState((s) => ({ ...s, error: v2ErrorMessage(e, 'Could not load the inbox') }));
    }
  }, []);

  useEffect(() => {
    refresh();
    const refreshIfVisible = () => {
      if (!document.hidden) refresh();
    };
    const timer = setInterval(refreshIfVisible, REFRESH_MS);
    document.addEventListener('visibilitychange', refreshIfVisible);
    return () => {
      latest.current += 1; // drop an answer that arrives after the screen has closed
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
    };
  }, [refresh]);

  return { ...state, refresh };
}
