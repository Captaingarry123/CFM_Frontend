import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePmsLaunch } from './usePmsLaunch';
import { openForm } from '../../../../features/forms/formDialogs';
import { isShown } from './shipRecords';
import { answerUnsavedClick, MODAL_FORMS, warnBeforeTyping } from './unsavedForms';

export function normalizeScreenTitles(screenTitles) {
  const normalized = {};
  Object.entries(screenTitles || {}).forEach(([id, val]) => {
    normalized[id] = typeof val === 'string' ? val : val?.label || id;
  });
  return normalized;
}

/**
 * Shared navigation / tab / modal state for crew rank vessel portals.
 */
export function useCrewPortalShell({
  portal,
  prefix,
  screenTitles,
  defaultScreen = 's-dash',
  navLockScreen = null,
  navUnlockScreens = [],
  onSignOut,
  session = null
}) {
  const contentRef = useRef(null);
  // Only screens this login may open: an old bookmark or a remembered screen falls back to the dashboard.
  const titles = useMemo(
    () => Object.fromEntries(Object.entries(normalizeScreenTitles(screenTitles)).filter(([id]) => isShown(portal, id, session))),
    [screenTitles, portal, session]
  );
  const canOpen = useCallback((id) => Boolean(titles[id]), [titles]);
  const navigate = useNavigate();
  const { tierId, screenId } = useParams();
  const vesselBasePath = `/vessel/crew-portal/${tierId || '1'}`;

  const [activeScreenState, setActiveScreenState] = useState(() => {
    if (navLockScreen) return navLockScreen;
    if (screenId && titles[screenId]) return screenId;
    try {
      const saved = window.localStorage.getItem(`${prefix}:activeScreen`);
      if (saved && titles[saved]) return saved;
    } catch (_) {
      /* ignore */
    }
    return defaultScreen;
  });
  const activeScreen = (screenId && titles[screenId]) ? screenId : (titles[activeScreenState] ? activeScreenState : defaultScreen);

  const [activeTabs, setActiveTabsState] = useState(() => {
    try {
      const raw = window.localStorage.getItem(`${prefix}:activeTabs`);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  });

  const [activeModal, setActiveModal] = useState(null);
  const { handleLaunchClick, pmsLaunchOverlay } = usePmsLaunch(session);

  const setActiveScreen = useCallback(
    (id, { persist = true } = {}) => {
      if (!titles[id]) return;
      const locked = navLockScreen && id !== navLockScreen;
      const unlocked = navUnlockScreens.includes(id);
      if (locked && !unlocked) return;
      setActiveScreenState(id);
      if (contentRef.current) contentRef.current.scrollTop = 0;
      if (persist) {
        try {
          window.localStorage.setItem(`${prefix}:activeScreen`, id);
        } catch (_) {
          /* ignore */
        }
      }
      if (tierId) {
        navigate(`${vesselBasePath}/${id}`);
      }
    },
    [prefix, titles, navLockScreen, navUnlockScreens, navigate, vesselBasePath, tierId]
  );

  const onNav = useCallback(
    (target) => {
      if (target) setActiveScreen(target);
    },
    [setActiveScreen]
  );

  useEffect(() => {
    if (!tierId) return;
    if (screenId && titles[screenId]) return;
    const next = navLockScreen || defaultScreen;
    if (`${vesselBasePath}/${next}` !== window.location.pathname) {
      navigate(`${vesselBasePath}/${next}`, { replace: true });
    }
  }, [tierId, screenId, titles, navLockScreen, defaultScreen, vesselBasePath, navigate]);

  useEffect(() => {
    if (!navLockScreen) return;
    setActiveScreenState(navLockScreen);
    try {
      window.localStorage.setItem(`${prefix}:activeScreen`, navLockScreen);
    } catch (_) {
      /* ignore */
    }
  }, [navLockScreen, prefix]);

  const onTab = useCallback(
    (group, idx) => {
      setActiveTabsState((prev) => {
        const next = { ...prev, [group]: idx };
        try {
          window.localStorage.setItem(`${prefix}:activeTabs`, JSON.stringify(next));
        } catch (_) {
          /* ignore */
        }
        return next;
      });
    },
    [prefix]
  );

  const onOpenModal = useCallback((id) => {
    if (MODAL_FORMS[id]) openForm(MODAL_FORMS[id]);
    else if (id) setActiveModal(id);
  }, []);

  useEffect(() => warnBeforeTyping(activeScreen), [activeScreen]);

  const onCloseModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const handleSignOut = useCallback(() => {
    if (typeof onSignOut === 'function') onSignOut();
  }, [onSignOut]);

  const handleRootClick = useCallback(
    (e) => {
      if (handleLaunchClick(e)) return;

      answerUnsavedClick(e.target, activeScreen);
    },
    [handleLaunchClick, activeScreen]
  );

  const portalHandlers = {
    canOpen,
    activeScreen,
    activeTabs,
    activeModal,
    onNav,
    onTab,
    onOpenModal,
    onCloseModal,
    onSignOut: handleSignOut
  };

  const pageTitle = titles[activeScreen] || 'Dashboard';

  return {
    contentRef,
    activeScreen,
    activeTabs,
    activeModal,
    pageTitle,
    portalHandlers,
    onNav,
    onTab,
    onOpenModal,
    onCloseModal,
    handleSignOut,
    handleRootClick,
    pmsLaunchOverlay
  };
}

export function useFontAwesomeCdn() {
  // Icons ship with the app via @fortawesome/fontawesome-free in src/index.js.
}

export function buildSessionInfo(session, defaultRank, defaultVessel, portalName) {
  const rank = (session && session.rank) || defaultRank;
  const name =
    (session &&
      (session.crewMember || session.fullName || session.loginName)) ||
    '';
  const initials = (() => {
    const src = name || rank;
    const parts = src.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return defaultRank.slice(0, 2).toUpperCase();
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  })();
  const vessel = (session && session.vessel) || defaultVessel;
  const portalTitle =
    portalName && name
      ? `${portalName} — ${name}`
      : portalName || `${defaultRank} Portal`;
  return { rank, name, initials, vessel, portalTitle };
}
