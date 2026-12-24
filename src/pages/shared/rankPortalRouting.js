import { useCallback, useEffect, useMemo } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';

export function RankScreenRoutes({ defaultScreen, Shell }) {
  return (
    <Routes>
      <Route index element={<Navigate to={defaultScreen} replace />} />
      <Route path=":screenId" element={<Shell />} />
      <Route path="*" element={<Navigate to={defaultScreen} replace />} />
    </Routes>
  );
}

/**
 * `aliases` maps retired screen ids to the screen that replaced them
 * (e.g. { 's-uplinks': 's-escalations' }), so old bookmarks, notification
 * links and saved "last screen" values still land on the right page after
 * duplicate menu items are merged.
 */
const NO_ALIASES = {};

export function useRankScreenNav({ screens, defaultScreen, basePath, persistKey, aliases = NO_ALIASES }) {
  const { screenId: rawScreenId } = useParams();
  const navigate = useNavigate();
  const allowed = useMemo(() => new Set(screens || []), [screens]);
  const screenId = aliases[rawScreenId] || rawScreenId;

  const activeScreen = allowed.size === 0 || allowed.has(screenId) ? screenId || defaultScreen : defaultScreen;

  const nav = useCallback(
    (rawId) => {
      const id = aliases[rawId] || rawId;
      const next = !id ? defaultScreen : allowed.size === 0 || allowed.has(id) ? id : defaultScreen;
      if (`${basePath}/${next}` === `${window.location.pathname}`) {
        window.scrollTo(0, 0);
        return;
      }
      navigate(`${basePath}/${next}`);
      window.scrollTo(0, 0);
      if (persistKey) {
        try {
          window.localStorage.setItem(persistKey, next);
        } catch {
          /* ignore */
        }
      }
    },
    [aliases, allowed, defaultScreen, basePath, navigate, persistKey]
  );

  useEffect(() => {
    if (rawScreenId && screenId !== rawScreenId && allowed.has(screenId)) {
      navigate(`${basePath}/${screenId}`, { replace: true }); // old id: show the new URL
      return;
    }
    if (!screenId || (allowed.size > 0 && !allowed.has(screenId))) {
      navigate(`${basePath}/${defaultScreen}`, { replace: true });
    }
  }, [rawScreenId, screenId, allowed, basePath, defaultScreen, navigate]);

  return { activeScreen, nav, screenId, navigate };
}

export function useRankModuleNav({ modules, defaultScreen, basePath, profileId = 'profile' }) {
  const screens = useMemo(
    () => [...(modules || []).map((m) => m.id), profileId],
    [modules, profileId]
  );
  const { activeScreen, nav } = useRankScreenNav({ screens, defaultScreen, basePath });
  const showProfile = activeScreen === profileId;
  const moduleIdx = Math.max(
    0,
    (modules || []).findIndex((m) => m.id === activeScreen)
  );
  const handleNavigate = useCallback(
    (idx) => {
      if (modules && modules[idx]) nav(modules[idx].id);
    },
    [modules, nav]
  );
  const openProfile = useCallback(() => nav(profileId), [nav, profileId]);
  return { activeScreen, nav, showProfile, moduleIdx, handleNavigate, openProfile };
}

export function RankPortalClientRoutes({ slug, defaultScreen, Portal, ChangePassword }) {
  return (
    <Routes>
      <Route path="change-password" element={<ChangePassword />} />
      <Route path={`${slug}/*`} element={<Portal />} />
      <Route path="dashboard" element={<Navigate to={`/client/${slug}/${defaultScreen}`} replace />} />
      <Route path="*" element={<Navigate to={`/client/${slug}/${defaultScreen}`} replace />} />
    </Routes>
  );
}
