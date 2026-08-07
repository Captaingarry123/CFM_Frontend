import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import portalNav from './portalNav.json';
import portalScreensStructured from './portalScreensStructured.json';
import portalModals from './portalModals.json';
import CrewingOfficerPortalScreen from './CrewingOfficerPortalScreen';
import CrewingOfficerProfileDetail from './CrewingOfficerProfileDetail';
import CrewingOfficerProfileView from './CrewingOfficerProfileView';
import { getCoCrewProfile, CO_CREW_PROFILES } from './coCrewProfiles';
import { CmFleetVesselsDatabaseScreen, CM_TOPBAR_VESSELS } from '../CmFleetVesselsDatabaseScreen';
import { CmGanttPlannerScreen } from '../CmGanttPlannerScreen';
import CoCrewActionRequestForm from './CoCrewActionRequestForm';
import CoGanttLegendPanel from './CoGanttLegendPanel';
import CrewContractsScreen from './CrewContractsScreen';
import CoCrewChangeLiveScreen from './CoCrewChangeLiveScreen';
import CoCrewChangeCreateModal from './CoCrewChangeCreateModal';
import Phase1CertificatesPanel from '../../components/phase1/Phase1CertificatesPanel';
import Phase1NotificationsPanel from '../../components/phase1/Phase1NotificationsPanel';
import Phase1TasksPanel from '../../components/phase1/Phase1TasksPanel';
import Phase1CrewDirectory from '../../components/phase1/Phase1CrewDirectory';
import Phase1TravelPanel from '../../components/phase1/Phase1TravelPanel';
import useUnreadNotifications from '../../hooks/useUnreadNotifications';
import {
  fetchCrewChanges,
  fetchApprovalsInbox,
  fetchCrewingDashboard,
  fetchPhase1Vessels,
} from '../../services/crewingPhase1Api';
/* CrewingOfficerPortal CSS loaded once via App.js (fixed order) */
import '../../components/PortalSidebar.css';
import PortalLogoutButton from '../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../components/PortalSidebarLogo';
import { enhanceCoModalSelects } from './coModalSelects';
import { enhanceTables } from './coTableEnhance';
import { populateRankSelects } from '../../constants/crewRanks';
import { populateVesselSelects, setClientVessels } from '../../constants/clientFleet';

const ACTIVE_SCREEN_STORAGE_KEY = 'co-portal-active-screen';
const TAB_STATE_STORAGE_KEY = 'co-portal-tab-state';
const SELECTED_CREW_STORAGE_KEY = 'co-portal-selected-crew';
const THEME_STORAGE_KEY = 'co-portal-theme';
const FLEET_VESSELS_SCREEN_ID = 's-fleet-vessels';
const GANTT_SCREEN_ID = 's-gantt';
const CONTRACTS_SCREEN_ID = 's-contracts';
const CREW_CHANGE_SCREEN_ID = 's-crewchange';
const EXPIRY_SCREEN_ID = 's-expiry';
const NOTIFICATIONS_SCREEN_ID = 's-notifications';
const MY_TASKS_SCREEN_ID = 's-mytasks';
const CREW_DB_SCREEN_ID = 's-crewdb';
const TRAVEL_SCREEN_ID = 's-travel';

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

const isSidebarScreenActive = (navId, activeScreen) =>
  activeScreen === navId ||
  (navId === 's-crewprofile' && activeScreen === 's-crewprofile-detail');

const CrewingOfficerPortal = () => {
  const { user, logout } = useAuth();
  const contentRef = useRef(null);
  const [activeScreen, setActiveScreen] = useState(() => {
    try {
      const savedScreen = localStorage.getItem(ACTIVE_SCREEN_STORAGE_KEY);
      if (savedScreen === 's-vacation') {
        try {
          const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : {};
          parsed['s-signonoff'] = 4;
          localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
        } catch {
          // ignore
        }
        return 's-signonoff';
      }
      return savedScreen || 's-dash';
    } catch {
      return 's-dash';
    }
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [selectedCrewId, setSelectedCrewId] = useState(() => {
    try {
      return localStorage.getItem(SELECTED_CREW_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [colorMode, setColorMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);
  const [activeTabs, setActiveTabs] = useState({ fleetVessels: 'All Fleet', gantt: 'vessel' });
  const [phase1Kpis, setPhase1Kpis] = useState({
    activeCrewChanges: 0,
    pendingApprovals: 0,
    totalCrew: 0,
    certificatesExpiring90d: 0,
  });
  const [crewChangeRefreshKey, setCrewChangeRefreshKey] = useState(0);
  const [showLiveCrewChangeModal, setShowLiveCrewChangeModal] = useState(false);
  const { unread: unreadNotifications } = useUnreadNotifications();

  const fetchVesselStats = useCallback(async () => {
    try {
      setVesselStatsLoading(true);
      try {
        const res = await api.get('/client/crewing/fleet-vessels-stats');
        const list = res.data?.vessels || [];
        if (list.length) {
          setVesselStats(list);
          setClientVessels(list);
          return;
        }
      } catch {
        // fall through to Phase 1 vessels
      }
      const phase1 = await fetchPhase1Vessels();
      const list = phase1?.data || [];
      setVesselStats(list);
      setClientVessels(list);
    } catch {
      setVesselStats([]);
      setClientVessels([]);
    } finally {
      setVesselStatsLoading(false);
    }
  }, []);

  const fetchPhase1Live = useCallback(async () => {
    try {
      const [dash, changes, inbox] = await Promise.allSettled([
        fetchCrewingDashboard(),
        fetchCrewChanges({ limit: 100 }),
        fetchApprovalsInbox(),
      ]);
      const dashData = dash.status === 'fulfilled' ? dash.value?.data || {} : {};
      const changeRows =
        changes.status === 'fulfilled' ? changes.value?.data || [] : [];
      const inboxTotal =
        inbox.status === 'fulfilled' ? inbox.value?.total ?? (inbox.value?.data || []).length : 0;
      const activeChanges = changeRows.filter(
        (r) => !['completed', 'cancelled'].includes(r.status)
      ).length;
      setPhase1Kpis({
        activeCrewChanges: dashData.activeCrewChanges ?? activeChanges,
        pendingApprovals: dashData.pendingApprovals ?? inboxTotal,
        totalCrew: dashData.totalCrew || 0,
        certificatesExpiring90d: dashData.certificatesExpiring90d || 0,
      });
    } catch {
      // keep previous KPIs
    }
  }, []);

  useEffect(() => {
    fetchVesselStats();
    fetchPhase1Live();
  }, [fetchVesselStats, fetchPhase1Live]);

  const topbarVesselsCount =
    vesselStats.length || CM_TOPBAR_VESSELS.filter((v) => v.isLive).length;

  const displayName = user?.staffName || user?.fullName || user?.contactPerson || 'Crewing Officer';
  const userInitials = getUserInitials(displayName);
  const userRole = user?.staffDesignation || user?.designation || 'Crewing Officer';
  const profileImageUrl = user?.profileImageUrl || user?.photoUrl || '';

  const screenTitle = useMemo(() => {
    if (showProfile) return 'My Profile';
    if (activeScreen === FLEET_VESSELS_SCREEN_ID && expandedVesselId) {
      const vessel = vesselStats.find((v) => v._id === expandedVesselId);
      if (vessel?.name) return `Vessel Crew — ${vessel.name}`;
    }
    if (activeScreen === 's-crewprofile-detail' && selectedCrewId) {
      const crew = getCoCrewProfile(selectedCrewId);
      return `Crew Profile — ${crew.displayName}`;
    }
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) return 'Fleet Vessels Database';
    if (portalNav.titles?.[activeScreen]) {
      return decodeHtml(portalNav.titles[activeScreen]);
    }
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item ? getNavLabel(item) : 'Dashboard';
  }, [activeScreen, selectedCrewId, showProfile, expandedVesselId, vesselStats]);

  const activeIcon = useMemo(() => {
    if (showProfile) return 'fa-solid fa-user';
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) return 'fa-solid fa-ship';
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item?.icon || 'fa-solid fa-gauge-high';
  }, [activeScreen, showProfile]);

  const screenStructure =
    activeScreen === 's-crewprofile-detail' ||
    activeScreen === FLEET_VESSELS_SCREEN_ID ||
    activeScreen === GANTT_SCREEN_ID ||
    activeScreen === CONTRACTS_SCREEN_ID ||
    activeScreen === CREW_CHANGE_SCREEN_ID ||
    activeScreen === EXPIRY_SCREEN_ID ||
    activeScreen === NOTIFICATIONS_SCREEN_ID ||
    activeScreen === MY_TASKS_SCREEN_ID ||
    activeScreen === CREW_DB_SCREEN_ID ||
    activeScreen === TRAVEL_SCREEN_ID
      ? null
      : portalScreensStructured[activeScreen] || portalScreensStructured['s-dash'];

  const hasScreenHeader =
    activeScreen === 's-crewprofile-detail' ||
    activeScreen === CONTRACTS_SCREEN_ID ||
    activeScreen === CREW_CHANGE_SCREEN_ID ||
    activeScreen === EXPIRY_SCREEN_ID ||
    activeScreen === NOTIFICATIONS_SCREEN_ID ||
    activeScreen === MY_TASKS_SCREEN_ID ||
    activeScreen === CREW_DB_SCREEN_ID ||
    activeScreen === TRAVEL_SCREEN_ID ||
    Boolean(screenStructure?.header);

  const liveBadges = useMemo(() => {
    const profiles = Object.values(CO_CREW_PROFILES || {});
    const total = profiles.length;
    const onboardCount = profiles.filter((p) => /on\s*board/i.test(p.status || '')).length;
    const vacationCount = profiles.filter((p) => /vacation/i.test(p.status || '')).length;
    const poolCount = profiles.filter((p) => /pool|available/i.test(p.status || '')).length;

    const countTaskRows = (panelId) => {
      const myt = portalScreensStructured['s-mytasks'];
      const panel = myt?.panels?.find((pn) => pn.id === panelId);
      if (!panel?.html) return 0;
      const tbodyMatch = panel.html.match(/<tbody[\s\S]*?<\/tbody>/i);
      const scope = tbodyMatch ? tbodyMatch[0] : panel.html;
      return (scope.match(/<tr\b/g) || []).length;
    };

    const activeTasks = countTaskRows('myt-0');

    return {
      's-crewdb': phase1Kpis.totalCrew || total,
      's-onboard': onboardCount,
      's-vacation': vacationCount,
      's-manningpool': poolCount,
      's-mytasks': phase1Kpis.openTasks ?? activeTasks,
      [CREW_CHANGE_SCREEN_ID]: phase1Kpis.activeCrewChanges || null,
      's-approvals': phase1Kpis.pendingApprovals || null,
      's-expiry': phase1Kpis.certificatesExpiring90d || null,
      's-notifications': unreadNotifications || null,
      [FLEET_VESSELS_SCREEN_ID]: topbarVesselsCount,
    };
  }, [topbarVesselsCount, phase1Kpis, unreadNotifications]);

  const formatBadge = (value) => {
    if (value == null) return null;
    if (typeof value === 'number') {
      if (value <= 0) return null;
      return value > 99 ? '99+' : String(value);
    }
    return value;
  };

  const setScreenTabIndex = (screenId, tabIndex) => {
    try {
      const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      parsed[screenId] = tabIndex;
      localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (activeScreen === 's-vacation') {
      setScreenTabIndex('s-signonoff', 4);
      setActiveScreen('s-signonoff');
    }
  }, [activeScreen]);

  useEffect(() => {
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) {
      fetchVesselStats();
    } else {
      setExpandedVesselId(null);
    }
  }, [activeScreen, fetchVesselStats]);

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

  const openProfile = () => {
    setShowProfile(true);
    setActiveModal('');
    setIsMobileSidebarOpen(false);
    scrollContentTop();
  };

  const handleNavigate = (screenId, crewId = '') => {
    if (screenId === 's-vacation') {
      setScreenTabIndex('s-signonoff', 4);
      screenId = 's-signonoff';
    }

    setShowProfile(false);
    if (crewId) setSelectedCrewId(crewId);
    if (screenId === 's-crewprofile') setSelectedCrewId('');
    setActiveScreen(screenId);
    setActiveModal('');
    setIsMobileSidebarOpen(false);
    scrollContentTop();
  };

  const handleOpenModal = (modalId) => {
    if (modalId === 'modal-crewchange') {
      setShowLiveCrewChangeModal(true);
      return;
    }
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
      if (panel) {
        populateRankSelects(panel);
        populateVesselSelects(panel);
        cleanup = enhanceCoModalSelects(panel);
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [activeModal]);

  useEffect(() => {
    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      const root = contentRef.current;
      if (root) {
        populateRankSelects(root);
        populateVesselSelects(root);
        cleanup = enhanceCoModalSelects(root);
      }
    });
    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [activeScreen, selectedCrewId, showProfile, vesselStats]);

  useEffect(() => {
    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      const root = contentRef.current;
      if (root) cleanup = enhanceTables(root);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [activeScreen, selectedCrewId, showProfile]);

  useEffect(() => {
    if (!activeModal) return undefined;

    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      const overlay = document.getElementById(activeModal);
      const panel = overlay?.querySelector('.co-modal-panel');
      if (panel) cleanup = enhanceTables(panel);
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
      className={`crewing-co-portal portal-shell${colorMode === 'light' ? ' co-theme-light' : ''}${isMobileSidebarOpen ? ' sidebar-open' : ''}${hasScreenHeader ? ' co-screen-header-active' : ''}`}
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

        <PortalSidebarLogo
          isLightMode={colorMode === 'light'}
          portalTitle="Crewing Officer Portal"
          collapsed={isSidebarCollapsed}
        />

        <div className="sb-nav">
          {portalNav.sections?.map((section) => (
            <React.Fragment key={section.category}>
              <div
                className="sbl"
                dangerouslySetInnerHTML={{ __html: decodeHtml(section.category) }}
              />
              {section.items.map((item) => {
                const liveValue = Object.prototype.hasOwnProperty.call(liveBadges, item.id)
                  ? liveBadges[item.id]
                  : undefined;
                const rawBadge = liveValue !== undefined ? liveValue : item.badge;
                const badgeText = formatBadge(rawBadge);
                return (
                <button
                  key={item.id}
                  type="button"
                  className={`ni${!showProfile && isSidebarScreenActive(item.id, activeScreen) ? ' active' : ''}`}
                  onClick={() => handleNavigate(item.id)}
                  title={getNavLabel(item)}
                >
                  <span className="ni-icon" aria-hidden="true">
                    <i className={item.icon} />
                  </span>
                  <span className="ni-label">{getNavLabel(item)}</span>
                  {badgeText ? (
                    <span className={`nb ${item.badgeClass || ''}`.trim()}>{badgeText}</span>
                  ) : null}
                </button>
              );
              })}
            </React.Fragment>
          ))}
        </div>

        <div className="user-block">
          <button
            type="button"
            className="user-profile-trigger"
            onClick={openProfile}
            title="Open profile"
          >
            <div className="user-ava">
              {profileImageUrl ? (
                <img src={profileImageUrl} alt={displayName} />
              ) : (
                userInitials
              )}
            </div>
            <div className="user-info">
              <div className="un">{displayName}</div>
              <div className="ur">{decodeHtml(userRole)}</div>
            </div>
          </button>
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
          <button
            type="button"
            className={`tbtn fleet-vessels-btn${!showProfile && activeScreen === FLEET_VESSELS_SCREEN_ID ? ' active' : ''}`}
            onClick={() => handleNavigate(FLEET_VESSELS_SCREEN_ID)}
            title="Fleet Vessels Database"
          >
            <i className="fa-solid fa-ship" aria-hidden="true" />
            <span className="tbtn-label">Vessels</span>
            <span className="fleet-vessels-count">{topbarVesselsCount}</span>
          </button>
          <button type="button" className="tbtn" onClick={() => handleOpenModal('modal-quickadd')} title="Quick Add">
            <i className="fa-solid fa-plus" aria-hidden="true" />
            <span className="tbtn-label">Quick Add</span>
          </button>
          {activeScreen !== 's-signonoff' && (
            <button
              type="button"
              className="tbtn green"
              onClick={() => handleOpenModal('modal-crewchange')}
              title="New Crew Change"
            >
              <i className="fa-solid fa-right-left" aria-hidden="true" />
              <span className="tbtn-label">New Crew Change</span>
            </button>
          )}
          <button
            type="button"
            className="tbtn blue"
            onClick={() => handleNavigate('s-notifications')}
            title="Notifications"
          >
            <i className="fa-solid fa-bell" aria-hidden="true" />
            <span className="tbtn-label">
              {unreadNotifications != null && unreadNotifications > 0
                ? unreadNotifications > 99
                  ? '99+'
                  : String(unreadNotifications)
                : 'Alerts'}
            </span>
          </button>
          <button
            type="button"
            className="tbtn co-theme-toggle-btn"
            onClick={() =>
              setColorMode((prev) => {
                const next = prev === 'dark' ? 'light' : 'dark';
                try {
                  localStorage.setItem(THEME_STORAGE_KEY, next);
                } catch {
                  // ignore
                }
                return next;
              })
            }
            title={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i
              className={`fa-solid ${colorMode === 'dark' ? 'fa-sun' : 'fa-moon'}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          id="content"
          ref={contentRef}
          className={hasScreenHeader ? 'co-content-has-screen-header' : ''}
        >
          {showProfile ? (
            <CrewingOfficerProfileView />
          ) : activeScreen === 's-crewprofile-detail' ? (
            <CrewingOfficerProfileDetail
              crewId={selectedCrewId}
              onNavigate={handleNavigate}
              onOpenModal={handleOpenModal}
            />
          ) : activeScreen === FLEET_VESSELS_SCREEN_ID ? (
            <CmFleetVesselsDatabaseScreen
              activeTabs={activeTabs}
              setActiveTabs={setActiveTabs}
              vesselStats={vesselStats}
              vesselStatsLoading={vesselStatsLoading}
              fetchVesselStats={fetchVesselStats}
              expandedVesselId={expandedVesselId}
              setExpandedVesselId={setExpandedVesselId}
              screenRootId={FLEET_VESSELS_SCREEN_ID}
              extraTabs={[
                {
                  key: 'crew-action-request',
                  label: 'Crew Action Request',
                  render: () => <CoCrewActionRequestForm />,
                },
              ]}
            />
          ) : activeScreen === GANTT_SCREEN_ID ? (
            <CmGanttPlannerScreen
              activeTabs={activeTabs}
              setActiveTabs={setActiveTabs}
              screenRootId={GANTT_SCREEN_ID}
              onOpenModal={handleOpenModal}
              extraTabs={[
                {
                  key: 'legend',
                  label: 'Legend & Filters',
                  render: () => <CoGanttLegendPanel />,
                },
              ]}
            />
          ) : activeScreen === CONTRACTS_SCREEN_ID ? (
            <CrewContractsScreen screenId={CONTRACTS_SCREEN_ID} />
          ) : activeScreen === CREW_CHANGE_SCREEN_ID ? (
            <CoCrewChangeLiveScreen
              key={crewChangeRefreshKey}
              vessels={vesselStats}
              onOpenCreate={() => setShowLiveCrewChangeModal(true)}
            />
          ) : activeScreen === EXPIRY_SCREEN_ID ? (
            <Phase1CertificatesPanel title="Certificate Expiry Tracker — Live" />
          ) : activeScreen === NOTIFICATIONS_SCREEN_ID ? (
            <Phase1NotificationsPanel
              title="Notifications — Live"
              subtitle="Approvals, crew changes, certificate alerts, and escalations for your role."
              canEscalate
            />
          ) : activeScreen === MY_TASKS_SCREEN_ID ? (
            <Phase1TasksPanel
              title="My Tasks — from Superintendent / Manager"
              subtitle="Start and complete tasks assigned to Crewing Officer."
              mode="assignee"
            />
          ) : activeScreen === CREW_DB_SCREEN_ID ? (
            <Phase1CrewDirectory
              title="Crew Database — Live"
              subtitle="Shared Crew collection scoped to your client."
            />
          ) : activeScreen === TRAVEL_SCREEN_ID ? (
            <Phase1TravelPanel title="Travel & Logistics — Live" canCreate canBook={false} />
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

      <CoCrewChangeCreateModal
        open={showLiveCrewChangeModal}
        vessels={vesselStats}
        onClose={() => setShowLiveCrewChangeModal(false)}
        onCreated={() => {
          setCrewChangeRefreshKey((k) => k + 1);
          fetchPhase1Live();
          if (activeScreen !== CREW_CHANGE_SCREEN_ID) {
            setActiveScreen(CREW_CHANGE_SCREEN_ID);
          }
        }}
      />

      {activeModal && portalModals[activeModal]
        ? createPortal(
            <div
              className={`co-modal-overlay open${colorMode === 'light' ? ' co-theme-light' : ''}`}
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
