import { useCallback, useEffect } from 'react';
import useUsersLiveSync from '../../hooks/useUsersLiveSync';
import { wireHierarchyScreen } from '../../services/hierarchyScreenWiring';
import {
  invalidateUsersCache,
  refreshUsersIntoRoot,
  wireUserFormSubmit,
} from '../../services/usersWiring';

/**
 * Invisible live sync — paints GET /api/users data into existing portal DOM (no UI layout changes).
 */
export default function LiveUsersHierarchySync({
  active = false,
  screenRootId = '',
  preset = 'hierarchy',
  actorRoleKey = '',
  canWrite = false,
  superintendents = false,
  query = {},
}) {
  const refresh = useCallback(async () => {
    if (!active) return;
    const root = screenRootId
      ? document.getElementById(screenRootId)
      : document.querySelector('.screen.active');
    if (!root) return;
    try {
      invalidateUsersCache();
      await refreshUsersIntoRoot(root, {
        preset,
        actorRoleKey,
        canWrite,
        superintendents,
        paintHierarchy: preset === 'hierarchy',
        query: { ...query, force: true },
      });
    } catch (err) {
      console.warn('[LiveUsersHierarchySync]', err?.message || err);
    }
  }, [active, screenRootId, preset, actorRoleKey, canWrite, superintendents, query]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useUsersLiveSync(refresh, active);

  useEffect(() => {
    if (!active || preset !== 'hierarchy') return undefined;
    const root = screenRootId
      ? document.getElementById(screenRootId)
      : document.querySelector('.screen.active');
    if (!root) return undefined;
    return wireHierarchyScreen(root);
  }, [active, preset, screenRootId]);

  useEffect(() => {
    if (!active || !canWrite) return undefined;
    const root = screenRootId
      ? document.getElementById(screenRootId)
      : document.querySelector('.screen.active');
    if (!root) return undefined;
    return wireUserFormSubmit(root, { canWrite: true, onSaved: refresh });
  }, [active, canWrite, screenRootId, refresh]);

  return null;
}
