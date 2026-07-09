import { useEffect } from 'react';
import {
  clearActivePmsSession,
  endPmsSession,
  notifyPmsSessionUpdated,
  readActivePmsSession,
} from '../../../../utils/pmsSessionService';

export function usePmsSessionTracker() {
  useEffect(() => {
    const active = readActivePmsSession();
    if (!active?.sessionToken || active.status === 'offline') return undefined;

    let ended = false;

    const finishSession = () => {
      if (ended) return;
      ended = true;
      const token = active.sessionToken;
      clearActivePmsSession();
      endPmsSession(token)
        .then(() => {
          notifyPmsSessionUpdated();
        })
        .catch(() => {
          notifyPmsSessionUpdated();
        });
    };

    const handlePageHide = (event) => {
      if (event.persisted) return;
      finishSession();
    };

    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', finishSession);

    return () => {
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', finishSession);
    };
  }, []);
}
