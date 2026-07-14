import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { usePmsLaunch } from './usePmsLaunch';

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
  prefix,
  screenTitles,
  defaultScreen = 's-dash',
  navLockScreen = null,
  navUnlockScreens = [],
  onSignOut,
  session = null
}) {
  const contentRef = useRef(null);
  const titles = useMemo(() => normalizeScreenTitles(screenTitles), [screenTitles]);

  const [activeScreen, setActiveScreenState] = useState(() => {
    if (navLockScreen) return navLockScreen;
    try {
      const saved = window.localStorage.getItem(`${prefix}:activeScreen`);
      if (saved && titles[saved]) return saved;
    } catch (_) {
      /* ignore */
    }
    return defaultScreen;
  });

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
    },
    [prefix, titles, navLockScreen, navUnlockScreens]
  );

  const onNav = useCallback(
    (target) => {
      if (target) setActiveScreen(target);
    },
    [setActiveScreen]
  );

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
    if (id) setActiveModal(id);
  }, []);

  const onCloseModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const handleSignOut = useCallback(() => {
    if (typeof onSignOut === 'function') onSignOut();
  }, [onSignOut]);

  const handleRootClick = useCallback(
    (e) => {
      if (handleLaunchClick(e)) return;

      const saveBtn =
        e.target.closest &&
        e.target.closest('.form-actions .btn-primary, .form-actions .btn-danger');
      if (
        saveBtn &&
        !saveBtn.hasAttribute('data-action') &&
        !saveBtn.closest('.modal')
      ) {
        const label = (saveBtn.textContent || '').trim();
        toast.success(label ? `${label} — saved successfully` : 'Saved successfully');
      }
    },
    [handleLaunchClick]
  );

  const portalHandlers = {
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

export function useFontAwesomeCdn(id) {
  useEffect(() => {
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
      document.head.appendChild(link);
    }
  }, [id]);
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
