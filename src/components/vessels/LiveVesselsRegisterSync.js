import { useCallback, useEffect } from 'react';
import useVesselsLiveSync from '../../hooks/useVesselsLiveSync';
import {
  invalidateVesselsCache,
  refreshVesselsIntoRoot,
  wireVesselFormSubmit,
} from '../../services/vesselsWiring';

/**
 * Invisible live sync — paints GET /api/vessels data into existing portal DOM.
 */
export default function LiveVesselsRegisterSync({
  active = false,
  screenRootId = '',
  preset = 'fleet-overview',
  canWrite = false,
  query = {},
}) {
  const refresh = useCallback(async () => {
    if (!active) return;
    const root = screenRootId
      ? document.getElementById(screenRootId)
      : document.querySelector('.screen.active');
    if (!root) return;
    try {
      invalidateVesselsCache();
      await refreshVesselsIntoRoot(root, {
        preset,
        canWrite,
        query: { ...query, force: true },
        paintFleetOverview: preset === 'fleet-overview',
        paintVesselOverview: preset === 'vessel-overview',
        paintVesselList: preset === 'vessel-list',
        paintVesselComms: preset === 'vessel-comms',
        paintVesselBoard: preset === 'vessel-board',
      });
    } catch (err) {
      console.warn('[LiveVesselsRegisterSync]', err?.message || err);
    }
  }, [active, screenRootId, preset, canWrite, query]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useVesselsLiveSync(refresh, active);

  useEffect(() => {
    if (!active || !canWrite) return undefined;
    const root = screenRootId
      ? document.getElementById(screenRootId)
      : document.querySelector('.screen.active');
    if (!root) return undefined;
    return wireVesselFormSubmit(root, { canWrite: true, onSaved: refresh });
  }, [active, canWrite, screenRootId, refresh]);

  return null;
}
