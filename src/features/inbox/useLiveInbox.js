/**
 * Loads the inbox and keeps it up to date while the screen is open.
 *
 * WHY polling: the new backend has no push channel yet. It asks again every 30
 * seconds, stops while the browser tab is hidden, and asks at once when the
 * person comes back to the tab. Finished records hardly change, so they are only
 * loaded when the screen opens and when the person asks for or does something.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { getInbox, listInvolvedForms, listWorkflowRecords } from '../../services/v2/inboxApi';

export const REFRESH_MS = 30000;

const CLOSED = ['done', 'rejected', 'cancelled'];
/** The lists below the inbox are extra: when one fails, the inbox itself still shows. */
const orNull = (promise) => promise.catch(() => null);
const loadClosed = async () => {
  const lists = await Promise.all(CLOSED.map((status) => orNull(listWorkflowRecords(status, 50))));
  return lists.includes(null) ? null : lists.flat();
};

export default function useLiveInbox() {
  const [state, setState] = useState({ inbox: null, open: null, closed: null, openForms: null, closedForms: null, error: '', updatedAt: null });
  const latest = useRef(0);
  const mounted = useRef(false);

  const load = useCallback(async (withClosed) => {
    latest.current += 1;
    const request = latest.current;
    const isLatest = () => mounted.current && request === latest.current;
    if (withClosed) {
      // On its own, so that a poll that starts meanwhile does not throw the answer away.
      loadClosed().then((closed) => closed && mounted.current && setState((s) => ({ ...s, closed })));
      orNull(listInvolvedForms(false, 50)).then((closedForms) => closedForms && mounted.current && setState((s) => ({ ...s, closedForms })));
    }
    try {
      const [inbox, open, openForms] = await Promise.all([getInbox(), orNull(listWorkflowRecords('open')), orNull(listInvolvedForms(true))]);
      if (isLatest()) setState((s) => ({ ...s, inbox, open, openForms, error: '', updatedAt: new Date() }));
    } catch (e) {
      // Keep the last list on screen; the message says it may be out of date.
      if (isLatest()) setState((s) => ({ ...s, error: v2ErrorMessage(e, 'Could not load the inbox') }));
    }
  }, []);
  const refresh = useCallback(() => load(true), [load]);

  useEffect(() => {
    mounted.current = true;
    refresh();
    const refreshIfVisible = () => {
      if (!document.hidden) load(false);
    };
    const timer = setInterval(refreshIfVisible, REFRESH_MS);
    document.addEventListener('visibilitychange', refreshIfVisible);
    return () => {
      mounted.current = false; // drop an answer that arrives after the screen has closed
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
    };
  }, [load, refresh]);

  return { ...state, refresh };
}
