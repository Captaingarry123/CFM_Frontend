/**
 * The data source for a crew login: the server, or sample data for the demo login.
 *
 * WHY sample data here: with the demo login switched on by the super-admin, people
 * open every rank to see what it does. Those sessions get the sample data, marked
 * as such on every screen. A real crew login never does; until the server has
 * on-board data it is told that the portal is not connected yet.
 */
import { useEffect, useState } from 'react';
import onboardApi from '../../services/onboardApi';

const loadSampleApi = () => import('../../services/onboard/sampleApi');

/** `api` is null while the sample data is being loaded. */
export function useOnboardApi(session, role) {
  const isSample = Boolean(session?.demoLogin);
  const [sampleApi, setSampleApi] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!isSample) return undefined;
    let left = false;
    loadSampleApi()
      .then(({ createSampleApi }) => !left && setSampleApi(createSampleApi()(role)))
      .catch(() => !left && setFailed(true));
    return () => {
      left = true;
    };
  }, [isSample, role]);

  return { api: isSample ? sampleApi : onboardApi, isSample, failed };
}
