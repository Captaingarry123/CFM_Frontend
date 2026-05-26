import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../../contexts/AuthContext';
import portalNav from './portalNav.json';
import portalScreensStructured from './portalScreensStructured.json';
import portalModals from './portalModals.json';
import CrewingOfficerPortalScreen from './CrewingOfficerPortalScreen';
import CrewingOfficerProfileDetail from './CrewingOfficerProfileDetail';
import { getCoCrewProfile } from './coCrewProfiles';
import './CrewingOfficerPortal.css';
import '../../components/PortalSidebar.css';
import PortalLogoutButton from '../../components/PortalLogoutButton';
import { enhanceCoModalSelects } from './coModalSelects';

const ACTIVE_SCREEN_STORAGE_KEY = 'co-portal-active-screen';
const SELECTED_CREW_STORAGE_KEY = 'co-portal-selected-crew';

const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getUserInitials = (name) => {
  const parts = String(name || 'CO').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || 'CO').toUpperCase();
};

const getNavLabel = (item) => decodeHtml(item.label || portalNav.titles?.[item.id] || '');

const OVERVIEW_SECTION = 'Overview';
const EXTRA_CLICKABLE_NAV_IDS = ['s-crewprofile'];
const INTERNAL_SCREEN_IDS = new Set(['s-crewprofile-detail']);

const CLICKABLE_NAV_IDS = new Set([
  ...((portalNav.sections || [])
    .find((section) => section.category === OVERVIEW_SECTION)
    ?.items?.map((item) => item.id) || ['s-dash', 's-notifications', 's-mytasks']),
  ...EXTRA_CLICKABLE_NAV_IDS,
]);

const isNavClickable = (screenId) => CLICKABLE_NAV_IDS.has(screenId);

const isScreenAccessible = (screenId) =>
  isNavClickable(screenId) || INTERNAL_SCREEN_IDS.has(screenId);

const isSidebarScreenActive = (navId, activeScreen) =>
  activeScreen === navId ||
  (navId === 's-crewprofile' && activeScreen === 's-crewprofile-detail');

const CrewingOfficerPortal = () => {
  const { user, logout } = useAuth();
  const contentRef = useRef(null);
  const [activeScreen, setActiveScreen] = useState(() => {
    try {
      const savedScreen = localStorage.getItem(ACTIVE_SCREEN_STORAGE_KEY);
      return savedScreen && isScreenAccessible(savedScreen) ? savedScreen : 's-dash';
    } catch {
      return 's-dash';
    }
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState('');
  const [selectedCrewId, setSelectedCrewId] = useState(() => {
    try {
      return localStorage.getItem(SELECTED_CREW_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const displayName = user?.staffName || user?.fullName || user?.contactPerson || 'Crewing Officer';
  const userInitials = getUserInitials(displayName);
  const userRole = user?.staffDesignation || user?.designation || 'Crewing Officer';
  const profileImageUrl = user?.profileImageUrl || user?.photoUrl || '';

  const screenTitle = useMemo(() => {
    if (activeScreen === 's-crewprofile-detail' && selectedCrewId) {
      const crew = getCoCrewProfile(selectedCrewId);
      return `Crew Profile — ${crew.displayName}`;
    }
    if (portalNav.titles?.[activeScreen]) {
      return decodeHtml(portalNav.titles[activeScreen]);
    }
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item ? getNavLabel(item) : 'Dashboard';
  }, [activeScreen, selectedCrewId]);

  const activeIcon = useMemo(() => {
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item?.icon || 'fa-solid fa-gauge-high';
  }, [activeScreen]);

  const screenStructure =
    activeScreen === 's-crewprofile-detail'
      ? null
      : portalScreensStructured[activeScreen] || portalScreensStructured['s-dash'];

  const hasScreenHeader =
    activeScreen === 's-crewprofile-detail' || Boolean(screenStructure?.header);

  useEffect(() => {
    if (!isScreenAccessible(activeScreen)) {
      setActiveScreen('s-dash');
    }
  }, [activeScreen]);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_SCREEN_STORAGE_KEY, activeScreen);
    } catch {
      // ignore
    }
  }, [activeScreen]);

  useEffect(() => {
    try {
      if (selectedCrewId) localStorage.setItem(SELECTED_CREW_STORAGE_KEY, selectedCrewId);
      else localStorage.removeItem(SELECTED_CREW_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, [selectedCrewId]);

  const scrollContentTop = () => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  const handleNavigate = (screenId, crewId = '') => {
    if (!isScreenAccessible(screenId)) return;
    if (crewId) setSelectedCrewId(crewId);
    if (screenId === 's-crewprofile') setSelectedCrewId('');
    setActiveScreen(screenId);
    setActiveModal('');
    setIsMobileSidebarOpen(false);
    scrollContentTop();
  };

  const handleOpenModal = (modalId) => {
    if (modalId && portalModals[modalId]) {
      setActiveModal(modalId);
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen((prev) => !prev);
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  const closeModal = () => setActiveModal('');

  useEffect(() => {
    if (!activeModal) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') closeModal();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return undefined;

    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      const overlay = document.getElementById(activeModal);
      const panel = overlay?.querySelector('.co-modal-panel');
      if (panel) cleanup = enhanceCoModalSelects(panel);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [activeModal]);

  const handleModalPanelClick = (event) => {
    if (event.target.closest('.co-modal-close, .co-modal-cancel')) {
      event.preventDefault();
      closeModal();
      return;
    }
    event.stopPropagation();
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsMobileSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      className={`crewing-co-portal portal-shell${isMobileSidebarOpen ? ' sidebar-open' : ''}${hasScreenHeader ? ' co-screen-header-active' : ''}`}
    >
      {isMobileSidebarOpen ? (
        <button
          type="button"
          className="co-sidebar-backdrop"
          onClick={closeMobileSidebar}
          aria-label="Close navigation menu"
        />
      ) : null}

      <aside id="sb" className={isSidebarCollapsed ? 'collapsed' : ''}>
        <button
          type="button"
          className="sb-toggle"
          onClick={toggleSidebar}
          title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isSidebarCollapsed}
        >
          <i
            className={`fa-solid ${isSidebarCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}
            aria-hidden="true"
          />
        </button>

        <div className="sb-logo">
          <div className="li">
            <img src="/DarkML.jpeg" alt="CrewDex" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
          </div>
          <div className="lt">
            Crew<span>Dex</span>
            <small>Crewing Officer</small>
          </div>
        </div>

        <div className="sb-nav">
          {portalNav.sections?.map((section) => (
            <React.Fragment key={section.category}>
              <div
                className="sbl"
                dangerouslySetInnerHTML={{ __html: decodeHtml(section.category) }}
              />
              {section.items.map((item) => {
                const navLocked = !isNavClickable(item.id);
                return (
                <button
                  key={item.id}
                  type="button"
                  className={`ni${navLocked ? ' ni-locked' : ''}${!navLocked && isSidebarScreenActive(item.id, activeScreen) ? ' active' : ''}`}
                  onClick={() => {
                    if (!navLocked) handleNavigate(item.id);
                  }}
                  title={navLocked ? `${getNavLabel(item)} (coming soon)` : getNavLabel(item)}
                  disabled={navLocked}
                  aria-disabled={navLocked}
                >
                  <span className="ni-icon" aria-hidden="true">
                    <i className={item.icon} />
                  </span>
                  <span className="ni-label">{getNavLabel(item)}</span>
                  {item.badge ? (
                    <span className={`nb ${item.badgeClass || ''}`.trim()}>{item.badge}</span>
                  ) : null}
                </button>
              );
              })}
            </React.Fragment>
          ))}
        </div>

        <div className="user-block">
          <div className="user-ava">
            {profileImageUrl ? (
              <img src={profileImageUrl} alt={displayName} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              userInitials
            )}
          </div>
          <div className="user-info">
            <div className="un">{displayName}</div>
            <div className="ur">{decodeHtml(userRole)}</div>
          </div>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </aside>

      <main id="main">
        <div id="topbar">
          <button
            type="button"
            className="co-mobile-menu-btn"
            onClick={toggleMobileSidebar}
            aria-label={isMobileSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileSidebarOpen}
          >
            <i className={`fa-solid ${isMobileSidebarOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>
          <div id="pg-title">
            <span className="ic">
              <i className={activeIcon} aria-hidden="true" />
            </span>
            <span className="pg-title-text">{screenTitle}</span>
          </div>
        </div>

        <div className="co-topbar-actions co-topbar-actions-fixed">
          <button type="button" className="tbtn" onClick={() => handleOpenModal('modal-quickadd')} title="Quick Add">
            <i className="fa-solid fa-plus" aria-hidden="true" />
            <span className="tbtn-label">Quick Add</span>
          </button>
          <button
            type="button"
            className="tbtn green"
            onClick={() => handleOpenModal('modal-crewchange')}
            title="New Crew Change"
          >
            <i className="fa-solid fa-right-left" aria-hidden="true" />
            <span className="tbtn-label">New Crew Change</span>
          </button>
          <button
            type="button"
            className="tbtn blue"
            onClick={() => handleNavigate('s-notifications')}
            title="Notifications"
          >
            <i className="fa-solid fa-bell" aria-hidden="true" />
            <span className="tbtn-label">14</span>
          </button>
        </div>

        <div
          id="content"
          ref={contentRef}
          className={hasScreenHeader ? 'co-content-has-screen-header' : ''}
        >
          {activeScreen === 's-crewprofile-detail' ? (
            <CrewingOfficerProfileDetail
              crewId={selectedCrewId}
              onNavigate={handleNavigate}
              onOpenModal={handleOpenModal}
            />
          ) : (
            <CrewingOfficerPortalScreen
              screenId={activeScreen}
              structure={screenStructure}
              onNavigate={handleNavigate}
              onOpenModal={handleOpenModal}
            />
          )}
        </div>
      </main>

      {activeModal && portalModals[activeModal]
        ? createPortal(
            <div
              className="co-modal-overlay open"
              id={activeModal}
              role="dialog"
              aria-modal="true"
              onClick={(event) => {
                if (event.target === event.currentTarget) closeModal();
              }}
            >
              <div
                className="co-modal-panel"
                onClick={handleModalPanelClick}
                dangerouslySetInnerHTML={{ __html: portalModals[activeModal] }}
              />
            </div>,
            document.body
          )
        : null}
    </div>
  );
};

export default CrewingOfficerPortal;
