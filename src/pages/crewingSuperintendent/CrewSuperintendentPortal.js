import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import portalNav from './portalNav.json';
import portalScreensStructured from './portalScreensStructured.json';
import PortalScreen from './PortalScreen';
import PortalCrewProfileDetail from '../../components/portal/PortalCrewProfileDetail';
import { getPortalCrewProfile } from '../../components/portal/portalCrewProfiles';
import SuperintendentProfileView from './SuperintendentProfileView';
import SuperintendentWorldMapScreen from './SuperintendentWorldMapScreen';
import { CmFleetVesselsDatabaseScreen, CM_TOPBAR_VESSELS } from '../CmFleetVesselsDatabaseScreen';
import Phase1ApprovalsInbox from '../../components/phase1/Phase1ApprovalsInbox';
import Phase1CrewChangesList from '../../components/phase1/Phase1CrewChangesList';
import Phase1NotificationsPanel from '../../components/phase1/Phase1NotificationsPanel';
import Phase1TasksPanel from '../../components/phase1/Phase1TasksPanel';
import Phase1CrewDirectory from '../../components/phase1/Phase1CrewDirectory';
import Phase1ManningPanel from '../../components/phase1/Phase1ManningPanel';
import Phase1TravelPanel from '../../components/phase1/Phase1TravelPanel';
import Phase1CompliancePanel from '../../components/phase1/Phase1CompliancePanel';
import Phase1MessagesPanel from '../../components/phase1/Phase1MessagesPanel';
import { Phase1AuditPanel, Phase1PositionsPanel } from '../../components/phase1/Phase1RemainingPanels';
import useUnreadNotifications from '../../hooks/useUnreadNotifications';
import './CrewSuperintendentPortal.css';
import './CrewSuperintendentPortal.light.css';
import PortalLogoutButton from '../../components/PortalLogoutButton';

const THEME_STORAGE_KEY = 'supt-portal-theme';
const ACTIVE_SCREEN_STORAGE_KEY = 'supt-portal-active-screen';
const CREW_PROFILE_DETAIL_SCREEN_ID = 's-crew-profile-detail';
const FLEET_VESSELS_SCREEN_ID = 's-fleet-vessels';
const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getUserInitials = (name) => {
  const parts = String(name || 'CS').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || 'CS').toUpperCase();
};

const SCREEN_ICONS = {
  's-dash': 'fa-solid fa-gauge-high',
  's-hierarchy': 'fa-solid fa-sitemap',
  's-approvals': 'fa-solid fa-clipboard-check',
  's-worldmap': 'fa-solid fa-earth-americas',
  's-crew-profiles': 'fa-solid fa-id-card',
  [CREW_PROFILE_DETAIL_SCREEN_ID]: 'fa-solid fa-address-card',
  's-onboard': 'fa-solid fa-users-rectangle',
  's-vessel-ops': 'fa-solid fa-anchor',
  [FLEET_VESSELS_SCREEN_ID]: 'fa-solid fa-ship',
  's-fleet': 'fa-solid fa-ship',
  's-manning': 'fa-solid fa-bars-staggered',
  's-crewchange': 'fa-solid fa-right-left',
  's-crew-calendar': 'fa-solid fa-calendar-days',
  's-pool': 'fa-solid fa-database',
  's-crew-pool': 'fa-solid fa-users-between-lines',
  's-rotation': 'fa-solid fa-rotate',
  's-gantt': 'fa-solid fa-chart-gantt',
  's-budget': 'fa-solid fa-wallet',
  's-contracts': 'fa-solid fa-file-signature',
  's-wages': 'fa-solid fa-money-bill-wave',
  's-mlc': 'fa-solid fa-scale-balanced',
  's-stcw': 'fa-solid fa-certificate',
  's-flagpsc': 'fa-solid fa-flag',
  's-safety': 'fa-solid fa-shield-halved',
  's-dpa': 'fa-solid fa-user-shield',
  's-kpi': 'fa-solid fa-chart-line',
  's-perf': 'fa-solid fa-star-half-stroke',
  's-vessel-perf': 'fa-solid fa-ship',
  's-retention': 'fa-solid fa-person-walking-arrow-loop-left',
  's-recruit': 'fa-solid fa-user-plus',
  's-training': 'fa-solid fa-graduation-cap',
  's-competency': 'fa-solid fa-puzzle-piece',
  's-travel': 'fa-solid fa-plane',
  's-travel-approvals': 'fa-solid fa-plane-circle-check',
  's-skynav': 'fa-solid fa-plane-departure',
  's-expenses': 'fa-solid fa-receipt',
  's-tasks': 'fa-solid fa-clipboard-list',
  's-agent-monitor': 'fa-solid fa-tower-broadcast',
  's-co-interviews': 'fa-solid fa-user-check',
  's-rejection-reports': 'fa-solid fa-user-xmark',
  's-comms': 'fa-solid fa-envelope',
  's-escalation': 'fa-solid fa-arrows-up-down',
  's-meetings': 'fa-solid fa-video',
  's-ai-crew': 'fa-solid fa-brain',
  's-ai-schedule': 'fa-solid fa-calendar-check',
  's-ai-chat': 'fa-solid fa-comments',
  's-ai-compliance': 'fa-solid fa-shield-halved',
  's-audit': 'fa-solid fa-list-check',
};

const getNavLabel = (item) => decodeHtml(item.label || portalNav.titles?.[item.id] || '');

/** All sidebar screen ids present in nav config (used to validate the saved screen). */
const NAV_SCREEN_IDS = new Set(
  (portalNav.sections || []).flatMap((section) => (section.items || []).map((item) => item.id))
);

const isKnownNavScreen = (screenId) => NAV_SCREEN_IDS.has(screenId);

const CrewSuperintendentPortal = () => {
  const { user, logout } = useAuth();
  const { unread: unreadNotifications } = useUnreadNotifications();
  const contentRef = useRef(null);
  const [activeScreen, setActiveScreen] = useState(() => {
    try {
      const savedScreen = localStorage.getItem(ACTIVE_SCREEN_STORAGE_KEY);
      return savedScreen && isKnownNavScreen(savedScreen) ? savedScreen : 's-dash';
    } catch {
      return 's-dash';
    }
  });
  const [showProfile, setShowProfile] = useState(false);
  const [colorMode, setColorMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedCrewId, setSelectedCrewId] = useState('');
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);
  const [activeTabs, setActiveTabs] = useState({ fleetVessels: 'All Fleet' });
  const [approvalsBadge, setApprovalsBadge] = useState(null);

  const displayName = user?.staffName || user?.fullName || user?.contactPerson || 'Crewing Superintendent';
  const userInitials = getUserInitials(displayName);
  const userRole = user?.staffDesignation || user?.designation || 'Crewing Superintendent';
  const profileImageUrl = user?.profileImageUrl || user?.photoUrl || '';

  const screenTitle = useMemo(() => {
    if (showProfile) return 'My Profile';
    if (activeScreen === CREW_PROFILE_DETAIL_SCREEN_ID && selectedCrewId) {
      const crew = getPortalCrewProfile(selectedCrewId);
      return `Crew Profile — ${crew.displayName}`;
    }
    if (activeScreen === CREW_PROFILE_DETAIL_SCREEN_ID) return 'Crew Profile Details';
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) return 'Fleet Vessels Database';
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item ? getNavLabel(item) : 'Dashboard';
  }, [activeScreen, showProfile, selectedCrewId]);

  const activeIcon = showProfile ? 'fa-solid fa-user' : SCREEN_ICONS[activeScreen] || 'fa-solid fa-gauge-high';
  const screenStructure = portalScreensStructured[activeScreen] || portalScreensStructured['s-dash'];

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_SCREEN_STORAGE_KEY, activeScreen);
    } catch {
      // ignore
    }
  }, [activeScreen]);

  const fetchVesselStats = useCallback(async () => {
    try {
      setVesselStatsLoading(true);
      const res = await api.get('/client/crewing/fleet-vessels-stats');
      setVesselStats(res.data?.vessels || []);
    } catch {
      setVesselStats([]);
    } finally {
      setVesselStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) {
      fetchVesselStats();
    }
  }, [activeScreen, fetchVesselStats]);

  useEffect(() => {
    if (activeScreen !== FLEET_VESSELS_SCREEN_ID) setExpandedVesselId(null);
  }, [activeScreen]);

  const topbarVesselsCount = vesselStats.length || CM_TOPBAR_VESSELS.filter((v) => v.isLive).length;

  const scrollContentTop = () => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  const openProfile = () => {
    setShowProfile(true);
    scrollContentTop();
  };

  const handleNavigate = (screenId, payload) => {
    if (screenId === CREW_PROFILE_DETAIL_SCREEN_ID) {
      if (payload?.crewId) {
        setSelectedCrewId(payload.crewId);
      }
      setShowProfile(false);
      setActiveScreen(CREW_PROFILE_DETAIL_SCREEN_ID);
      scrollContentTop();
      return;
    }
    if (screenId === 's-crew-profiles') {
      setSelectedCrewId('');
    }
    setShowProfile(false);
    setActiveScreen(screenId);
    scrollContentTop();
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  const toggleColorMode = () => {
    setColorMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  return (
    <div
      className={`crewing-supt-portal portal-shell${colorMode === 'light' ? ' supt-theme-light' : ''}`}
    >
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
            <img
              src="/logo_dex.png?v=2"
              alt="DexCentral"
            />
          </div>
          <div className="lt">
            Dex<span>Central</span>
            <small>Crewing Superintendent Portal</small>
            <span className="sb-portal-tag">Fleet Command</span>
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
              return (
              <button
                key={item.id}
                type="button"
                className={`ni${!showProfile && (activeScreen === item.id || (item.id === 's-crew-profiles' && activeScreen === CREW_PROFILE_DETAIL_SCREEN_ID)) ? ' active' : ''}`}
                onClick={() => handleNavigate(item.id)}
                title={getNavLabel(item)}
              >
                <span className="ni-icon" aria-hidden="true">
                  <i className={item.icon} />
                </span>
                <span className="ni-label">{getNavLabel(item)}</span>
                {item.id === 's-approvals' && approvalsBadge != null && approvalsBadge > 0 ? (
                  <span className="nb w">{approvalsBadge > 99 ? '99+' : approvalsBadge}</span>
                ) : item.badge ? (
                  <span className={`nb ${item.badgeClass || ''}`.trim()}>{item.badge}</span>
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
          <div id="pg-title">
            <span className="ic">
              <i className={activeIcon} aria-hidden="true" />
            </span>
            <span className="pg-title-text">{screenTitle}</span>
          </div>

          <div className="topbar-search">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search fleet, crew, approvals..."
              aria-label="Search"
            />
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className={`tbtn fleet-vessels-btn${!showProfile && activeScreen === FLEET_VESSELS_SCREEN_ID ? ' active' : ''}`}
              onClick={() => {
                setShowProfile(false);
                setActiveScreen(FLEET_VESSELS_SCREEN_ID);
                scrollContentTop();
              }}
              title="Vessel Operations"
            >
              <i className="fa-solid fa-ship" aria-hidden="true" />
              <span className="tbtn-label">Vessels</span>
              <span className="fleet-vessels-count">{topbarVesselsCount}</span>
            </button>
            <button type="button" className="tbtn tbtn-alert">
              <i className="fa-solid fa-bell" aria-hidden="true" />
              <span className="tbtn-label">Alerts</span>
              <span className="nb">
                {unreadNotifications != null && unreadNotifications > 0
                  ? unreadNotifications > 99
                    ? '99+'
                    : unreadNotifications
                  : 0}
              </span>
            </button>
            <button
              type="button"
              className="tbtn tbtn-ghost"
              onClick={toggleColorMode}
              title={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <i
                className={`fa-solid ${colorMode === 'dark' ? 'fa-sun' : 'fa-moon'}`}
                aria-hidden="true"
              />
              <span className="tbtn-label">{colorMode === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button type="button" className="tbtn tbtn-icon" aria-label="Fullscreen">
              <i className="fa-solid fa-expand" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div id="content" ref={contentRef}>
          <div key={showProfile ? 'profile' : activeScreen} className="supt-content-pane">
            {showProfile ? (
              <SuperintendentProfileView onOpenSettings={() => handleNavigate('s-audit')} />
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
              />
            ) : activeScreen === 's-worldmap' ? (
              <>
                <SuperintendentWorldMapScreen
                  structure={screenStructure}
                  onNavigate={handleNavigate}
                />
                <div style={{ marginTop: 16 }}>
                  <Phase1PositionsPanel title="Vessel Positions API — Live" />
                </div>
              </>
            ) : activeScreen === 's-audit' ? (
              <Phase1AuditPanel title="Audit Trail — Live" />
            ) : activeScreen === CREW_PROFILE_DETAIL_SCREEN_ID ? (
              <PortalCrewProfileDetail
                crewId={selectedCrewId}
                backScreenId="s-crew-profiles"
                screenId={CREW_PROFILE_DETAIL_SCREEN_ID}
                tabStorageKey="supt-portal-tab-state"
                onNavigate={handleNavigate}
              />
            ) : activeScreen === 's-approvals' ? (
              <Phase1ApprovalsInbox
                title="Approvals Queue — Superintendent"
                subtitle="Step 1 of crew-change approvals. After you approve, Crewing Manager gets step 2."
                onCountChange={setApprovalsBadge}
              />
            ) : activeScreen === 's-crewchange' ? (
              <Phase1CrewChangesList
                title="Crew Changes — Superintendent View"
                mode="office"
              />
            ) : activeScreen === 's-escalation' ? (
              <Phase1NotificationsPanel
                title="Escalation Management — Live"
                subtitle="Incoming escalations for your role, plus escalate up to Crewing Manager."
                mode="escalation"
                canEscalate
              />
            ) : activeScreen === 's-tasks' ? (
              <>
                <Phase1TasksPanel
                  title="Tasks I Delegated"
                  subtitle="Assign work to Officers / Coordinators. They see it in My Tasks."
                  mode="manager"
                  canCreate
                  defaultAssigneeRole="crewing_officer"
                />
                <div style={{ marginTop: 16 }}>
                  <Phase1TasksPanel
                    title="My Tasks"
                    subtitle="Tasks assigned to Superintendent."
                    mode="assignee"
                  />
                </div>
              </>
            ) : activeScreen === 's-crew-profiles' || activeScreen === 's-pool' ? (
              <Phase1CrewDirectory
                title={
                  activeScreen === 's-pool'
                    ? 'Crew Pool & Availability — Live'
                    : 'Crew Profiles — Live'
                }
                subtitle="Same shared Crew collection as Officer / Manager portals."
                defaultAssignmentStatus={activeScreen === 's-pool' ? 'Unassigned' : ''}
              />
            ) : activeScreen === 's-manning' ? (
              <Phase1ManningPanel title="Manning Planning — Live" />
            ) : activeScreen === 's-travel' || activeScreen === 's-travel-approvals' ? (
              <Phase1TravelPanel
                title="Travel & Logistics — Live"
                canCreate={false}
                canBook
              />
            ) : activeScreen === 's-flagpsc' ? (
              <Phase1CompliancePanel title="Flag / PSC Compliance — Live" />
            ) : activeScreen === 's-comms' ? (
              <Phase1MessagesPanel title="Communications — Live" canCompose />
            ) : (
              <PortalScreen
                screenId={activeScreen}
                structure={screenStructure}
                onNavigate={handleNavigate}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CrewSuperintendentPortal;