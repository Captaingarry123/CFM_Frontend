/** What every screen of the PMS with real records shares: the ship, the person, the figures, and which window is open. */
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { v2ErrorMessage } from '../../../../services/v2/apiV2Client';

const LivePms = createContext(null);
export const LivePmsProvider = LivePms.Provider;
/** { user, vessel, summary, equipment, version, changed(), open(window), selected } */
export const useLivePms = () => useContext(LivePms);

/** Loads once, and again when `deps` change. A failed load is never shown as empty. */
export function useLoaded(load, deps) {
  const [state, setState] = useState({ data: null, error: '' });
  useEffect(() => {
    let left = false;
    load()
      .then((data) => !left && setState({ data, error: '' }))
      .catch((e) => !left && setState({ data: null, error: v2ErrorMessage(e, 'Could not load this') }));
    return () => {
      left = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

/** Sends a form: one at a time, says what went wrong, and closes the window when it is saved. */
export function useSend(onSaved) {
  const { changed, open } = useLivePms();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const send = useCallback(async (request, message) => {
    setBusy(true);
    setError('');
    try {
      const saved = await request();
      toast.success(message);
      changed();
      if (onSaved) onSaved(saved);
      else open(null);
    } catch (e) {
      setError(v2ErrorMessage(e, 'Could not save'));
    }
    setBusy(false);
  }, [changed, open, onSaved]);
  return { busy, error, send };
}
