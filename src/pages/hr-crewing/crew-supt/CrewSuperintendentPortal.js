import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { isSectionPermitted } from '../../../utils/portalConfigHelper';
import { RankScreenRoutes, useRankScreenNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID, SCREEN_IDS } from './portals/routes';
import { api } from '../../../utils/api';
import portalNav from './shared/portalNav.json';
import portalScreensStructured from './shared/portalScreensStructured.json';
import PortalScreen from './pages/PortalScreen';
import PortalCrewProfileDetail from '../../../components/portal/PortalCrewProfileDetail';
import { getPortalCrewProfile } from '../../../components/portal/portalCrewProfiles';
import RankProfileView from '../../../components/profile/RankProfileView';
import SuperintendentWorldMapScreen from './pages/SuperintendentWorldMapScreen';
import SuperintendentAgentsScreen from './pages/SuperintendentAgentsScreen';
import AgentDirectoryScreen from '../../../components/agents/AgentDirectoryScreen';
import JoiningFormalitiesScreen from '../../../components/onboarding/JoiningFormalitiesScreen';
import ComplianceReadinessScreen from '../../../components/compliance/ComplianceReadinessScreen';
import ManningPlanScreen, { POOL_SECTIONS } from '../../../components/manning/ManningPlanScreen';
import ReportsAnalyticsScreen from '../../../components/reports/ReportsAnalyticsScreen';
import TravelLogisticsScreen from '../../../components/travel/TravelLogisticsScreen';
import ShoreAccommodationScreen from '../../../components/accommodation/ShoreAccommodationScreen';
import BudgetCostExpensesScreen from '../../../components/budget/BudgetCostExpensesScreen';
import GrievancesHubScreen from '../../../components/grievances/GrievancesHubScreen';
import MeetingsHubScreen from '../../../components/meetings/MeetingsHubScreen';
import TrainingCompetencyScreen from '../../../components/training/TrainingCompetencyScreen';
import WagePayrollScreen from '../../../components/payroll/WagePayrollScreen';
import { CmFleetVesselsDatabaseScreen } from '../../CmFleetVesselsDatabaseScreen';
import { resolvePortalVesselCount } from '../../../utils/staffVesselAccess';
import { fetchFleetVesselsStats } from '../../../services/fleetVesselsApi';
import { useStaffVesselLiveSync } from '../../../hooks/useStaffVesselLiveSync';
import { CmGanttPlannerScreen } from '../../CmGanttPlannerScreen';
import CoDashboardScreen from '../crewing-officer/pages/CoDashboardScreen';
import KpiDashboardScreen from '../crewing-officer/pages/KpiDashboardScreen';
import TasksDelegationScreen from '../../../components/tasks/TasksDelegationScreen';
import { fetchCrewingKpis } from '../../../services/crewingPhase1Api';
import RetentionAttritionScreen from '../../../components/kpi/RetentionAttritionScreen';
import RbacHierarchyScreen from '../../../components/hierarchy/RbacHierarchyScreen';
import CommunicationsInboxScreen from '../../../components/messages/CommunicationsInboxScreen';
import AssignmentsContractsScreen from '../../../components/assignments/AssignmentsContractsScreen';
import CrewChangePlanningScreen from '../../../components/crewchanges/CrewChangePlanningScreen';
import EscalationNotificationsScreen, { useNotificationUnread } from '../../../components/notifications/EscalationNotificationsScreen';
import './CrewSuperintendentPortal.css';
import '../../../components/shared/hrPortalSpacing.css';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalGlobalSearch from '../../../components/shared/PortalGlobalSearch';
import LiveCrewProfileDirectory from '../../../components/portal/LiveCrewProfileDirectory';
import { setClientVessels } from '../../../constants/clientFleet';
import LiveVesselsRegisterSync from '../../../components/vessels/LiveVesselsRegisterSync';

// Profile tile values are placeholders until the profile stats API exists.
const PROFILE_STATS = (user) => [
  { value: Array.isArray(user?.assignedVessels) ? user.assignedVessels.length : 0, label: 'Assigned Vessels', icon: 'fa-solid fa-ship' },
  { value: 18, label: 'Pending Approvals', icon: 'fa-solid fa-clipboard-check' },
  { value: 9, label: 'Crew Changes', icon: 'fa-solid fa-right-left' },
  { value: 24, label: 'Fleet Vessels', icon: 'fa-solid fa-anchor' },
];
const PROFILE_CHIPS = ['HR / Crewing', 'Superintendent'];


const THEME_STORAGE_KEY = 'supt-portal-theme';
const ACTIVE_SCREEN_STORAGE_KEY = 'supt-portal-active-screen';
const CREW_PROFILE_DETAIL_SCREEN_ID = 's-crew-profile-detail';
const FLEET_VESSELS_SCREEN_ID = 's-fleet-vessels';
const DASH_SCREEN_ID = 's-dash';
const KPI_SCREEN_ID = 's-kpi';
const RETENTION_SCREEN_ID = 's-retention';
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
  's-manningagent': 'fa-solid fa-building',
  's-portagent': 'fa-solid fa-anchor',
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
  's-reports': 'fa-solid fa-file-export',
  's-retention': 'fa-solid fa-person-walking-arrow-loop-left',
  's-recruit': 'fa-solid fa-user-plus',
  's-training': 'fa-solid fa-graduation-cap',
  's-competency': 'fa-solid fa-puzzle-piece',
  's-travel': 'fa-solid fa-plane',
  's-accommodation': 'fa-solid fa-building',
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

function CrewSuperintendentPortalShell() {
  const { user, logout } = useAuth();
  const unreadAlerts = useNotificationUnread();
  const contentRef = useRef(null);
  const { activeScreen, nav } = useRankScreenNav({
    screens: SCREEN_IDS,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
    persistKey: ACTIVE_SCREEN_STORAGE_KEY,
  });
  const setActiveScreen = nav;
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
  const [kpiSidebarBadges, setKpiSidebarBadges] = useState({});
  const [portalConfigVersion, setPortalConfigVersion] = useState(0);

  useEffect(() => {
    const handleConfigUpdate = () => {
      setPortalConfigVersion((v) => v + 1);
    };
    window.addEventListener('portal_config_updated', handleConfigUpdate);
    return () => window.removeEventListener('portal_config_updated', handleConfigUpdate);
  }, []);

  const visibleNavSections = useMemo(() => {
    return (portalNav.sections || [])
      .map((section) => ({
        ...section,
        items: (section.items || []).filter((item) =>
          isSectionPermitted('crew-supt', item.id, user)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [user, portalConfigVersion]);

  useEffect(() => {
    if (activeScreen && !isSectionPermitted('crew-supt', activeScreen, user)) {
      setActiveScreen(DEFAULT_PAGE_ID);
    }
  }, [activeScreen, user, portalConfigVersion, setActiveScreen]);

  const handleKpisLoaded = useCallback((sidebar) => {
    if (sidebar) setKpiSidebarBadges(sidebar);
  }, []);

  const refreshKpiSidebar = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      if (kpis?.sidebar) setKpiSidebarBadges(kpis.sidebar);
    } catch {
      setKpiSidebarBadges({});
    }
  }, []);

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
  const screenStructure =
    activeScreen === DASH_SCREEN_ID ||
    activeScreen === KPI_SCREEN_ID ||
    activeScreen === RETENTION_SCREEN_ID ||
    activeScreen === FLEET_VESSELS_SCREEN_ID ||
    activeScreen === 's-gantt' ||
    activeScreen === 's-hierarchy' ||
    activeScreen === 's-accommodation' ||
    activeScreen === 's-budget' ||
    activeScreen === 's-expenses' ||
    activeScreen === 's-grievance-esc' ||
    activeScreen === 's-meetings'
      ? null
      : portalScreensStructured[activeScreen] || portalScreensStructured['s-dash'];

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_SCREEN_STORAGE_KEY, activeScreen);
    } catch {
      // ignore
    }
  }, [activeScreen]);

  useEffect(() => {
    refreshKpiSidebar();
  }, [refreshKpiSidebar]);

  const fetchVesselStats = useCallback(async (options = {}) => {
    const silent = Boolean(options?.silent);
    try {
      if (!silent) setVesselStatsLoading(true);
      const list = await fetchFleetVesselsStats(user);
      setVesselStats(list);
      setClientVessels(list);
    } catch {
      if (!silent) {
        setVesselStats([]);
        setClientVessels([]);
      }
    } finally {
      if (!silent) setVesselStatsLoading(false);
    }
  }, [user]);

  useStaffVesselLiveSync(fetchVesselStats);

  useEffect(() => {
    fetchVesselStats();
  }, [fetchVesselStats]);

  useEffect(() => {
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) {
      fetchVesselStats();
    }
  }, [activeScreen, fetchVesselStats]);

  useEffect(() => {
    if (activeScreen !== FLEET_VESSELS_SCREEN_ID) setExpandedVesselId(null);
  }, [activeScreen]);

  const topbarVesselsCount = resolvePortalVesselCount(user, vesselStats.length);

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
        {visibleNavSections.map((section) => (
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

          <PortalGlobalSearch
            className="topbar-search"
            placeholder="Search fleet, crew, approvals..."
            ariaLabel="Search fleet, crew, approvals"
            icon={<i className="fa-solid fa-magnifying-glass" aria-hidden="true" />}
            screens={(portalNav.sections || []).flatMap((sec) =>
              (sec.items || []).map((item) => ({ id: item.id, label: getNavLabel(item) }))
            )}
            onSelectResult={(item) => {
              if (item.screenTarget === 'vessels') {
                handleNavigate(FLEET_VESSELS_SCREEN_ID);
                return;
              }
              if (item.screenTarget === 'crew') {
                const crewKey = item.raw?.crewCode || item.raw?._id || item.raw?.id;
                if (crewKey) {
                  handleNavigate(CREW_PROFILE_DETAIL_SCREEN_ID, { crewId: crewKey });
                } else {
                  handleNavigate('s-crew-profiles');
                }
                return;
              }
              if (item.screenTarget === 'approvals') {
                handleNavigate('s-approvals');
                return;
              }
              if (item.screenTarget === 'tasks') {
                handleNavigate('s-tasks');
                return;
              }
              if (item.screenId) handleNavigate(item.screenId);
            }}
          />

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
              <span className="nb">{unreadAlerts ?? 0}</span>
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
              <RankProfileView portalName="Crewing Superintendent" loginRole="crewing-superintendent" chips={PROFILE_CHIPS} stats={PROFILE_STATS} onOpenSettings={() => handleNavigate('s-audit')} />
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
              <SuperintendentWorldMapScreen
                structure={screenStructure}
                onNavigate={handleNavigate}
              />
            ) : activeScreen === 's-manningagent' ? (
              <SuperintendentAgentsScreen agentType="manning" />
            ) : activeScreen === 's-portagent' ? (
              <SuperintendentAgentsScreen agentType="port" />
            ) : activeScreen === 's-agent-monitor' ? (
              <AgentDirectoryScreen
                title="Agent Monitoring"
                mode="monitoring"
                canWrite
                tabLabel="Manning Agent Updates"
              />
            ) : activeScreen === 's-joining' ? (
              <JoiningFormalitiesScreen title="Onboarding / Joining Formalities" readOnly />
            ) : activeScreen === 's-mlc' || activeScreen === 's-flagpsc' ? (
              <ComplianceReadinessScreen title="STCW / MLC / Flag / PSC Compliance" />
            ) : activeScreen === 's-manning' || activeScreen === 's-pool' ? (
              <ManningPlanScreen
                canWrite
                sections={activeScreen === 's-pool' ? POOL_SECTIONS : undefined}
                initialSection={activeScreen === 's-pool' ? 'availability' : 'status'}
                title={activeScreen === 's-pool' ? 'Crew Pool & Availability' : 'Manning Planning & Forecast'}
                subtitle="Manning scale, assignments, and vessel crew levels."
              />
            ) : activeScreen === 's-training' ? (
              <TrainingCompetencyScreen
                canWrite={false}
                preset="manager"
                title="Training and Development"
                subtitle="View training records and schedules (read-only)."
              />
            ) : activeScreen === 's-competency' ? (
              <TrainingCompetencyScreen
                canWrite={false}
                preset="competency"
                title="Competency Management"
                subtitle="Training framework, assessments, and competency records."
              />
            ) : activeScreen === 's-wages' ? (
              <WagePayrollScreen
                canWrite={false}
                preset="superintendent"
                title="Wages & Payroll"
                subtitle="View payroll records and wage overview (read-only)."
              />
            ) : activeScreen === 's-accommodation' ? (
              <ShoreAccommodationScreen title="Shore Accommodation" />
            ) : activeScreen === 's-grievance-esc' ? (
              <GrievancesHubScreen
                preset="supt-escalated"
                title="Escalated Grievances & Complaints"
                subtitle="Cases escalated to Superintendent — live shared data."
              />
            ) : activeScreen === 's-meetings' ? (
              <MeetingsHubScreen
                preset="supt"
                title="Meetings & Reviews"
                subtitle="Read-only calendar, minutes and action items — live shared meetings."
              />
            ) : activeScreen === 's-budget' ? (
              <BudgetCostExpensesScreen
                embedded
                canWrite={false}
                title="Budget & Cost Control"
                subtitle="Shared live budget data (read-only)."
              />
            ) : activeScreen === 's-expenses' ? (
              <BudgetCostExpensesScreen
                embedded
                canWrite={false}
                initialSection="pending"
                title="Expense & Invoice Oversight"
                subtitle="Pending and approved expenses from the shared budget module."
              />
            ) : activeScreen === 's-travel' || activeScreen === 's-travel-approvals' || activeScreen === 's-skynav' ? (
              <TravelLogisticsScreen
                canWrite={false}
                initialSection={
                  activeScreen === 's-travel-approvals'
                    ? 'approvals'
                    : activeScreen === 's-skynav'
                      ? 'skynav'
                      : 'overview'
                }
                title={
                  activeScreen === 's-travel-approvals'
                    ? 'Travel Approvals'
                    : activeScreen === 's-skynav'
                      ? 'SkyNav Book Flight'
                      : 'Travel & Logistics'
                }
                subtitle="View travel bookings and logistics (read-only)."
              />
            ) : activeScreen === RETENTION_SCREEN_ID ? (
              <RetentionAttritionScreen screenRootId={RETENTION_SCREEN_ID} onKpisLoaded={handleKpisLoaded} />
            ) : activeScreen === DASH_SCREEN_ID ? (
              <CoDashboardScreen screenRootId={DASH_SCREEN_ID} onKpisLoaded={handleKpisLoaded} />
            ) : activeScreen === KPI_SCREEN_ID ? (
              <KpiDashboardScreen screenRootId={KPI_SCREEN_ID} onKpisLoaded={handleKpisLoaded} />
            ) : activeScreen === 's-vessel-perf' || activeScreen === 's-reports' ? (
              <ReportsAnalyticsScreen
                title={activeScreen === 's-vessel-perf' ? 'Vessel Performance' : 'Reports & Analytics'}
                subtitle="Dashboard, monthly trends, and vessel performance reports."
              />
            ) : activeScreen === 's-tasks' ? (
              <TasksDelegationScreen
                title="Task Management"
                subtitle="Create, assign, and track tasks across your team."
              />
            ) : activeScreen === 's-comms' ? (
              <CommunicationsInboxScreen
                preset="superintendent"
                canWrite
                title="Communication Hub"
                subtitle="Inbox, circulars, and announcements across all portals."
              />
            ) : activeScreen === 's-crew-profiles' ? (
              <LiveCrewProfileDirectory
                screenId="s-crew-profiles"
                title="Crew Profiles"
                subtitle="Company / tenant crew directory — live records"
                totalSubtitle="Company / tenant crew directory"
                detailScreenId={CREW_PROFILE_DETAIL_SCREEN_ID}
                showAddCrew={false}
                onViewProfile={(crewId) => handleNavigate(CREW_PROFILE_DETAIL_SCREEN_ID, { crewId })}
              />
            ) : activeScreen === CREW_PROFILE_DETAIL_SCREEN_ID ? (
              <PortalCrewProfileDetail
                crewId={selectedCrewId}
                backScreenId="s-crew-profiles"
                screenId={CREW_PROFILE_DETAIL_SCREEN_ID}
                tabStorageKey="supt-portal-tab-state"
                onNavigate={handleNavigate}
              />
            ) : activeScreen === 's-crewchange' ? (
              <CrewChangePlanningScreen
                preset="superintendent"
                canWrite
                defaultSection="records"
                title="Crew Change Calendar"
                subtitle="Plan and track crew changes — live shared records."
              />
            ) : activeScreen === 's-escalation' ? (
              <EscalationNotificationsScreen
                title="Escalation Management"
                canCreate
                initialTab="pending"
                subtitle="Active escalations routed to you, and escalations you raise."
              />
            ) : activeScreen === 's-gantt' ? (
              <CmGanttPlannerScreen
                activeTabs={activeTabs}
                setActiveTabs={setActiveTabs}
                screenRootId="s-gantt"
              />
            ) : activeScreen === 's-rotation' ? (
              <AssignmentsContractsScreen
                preset="rotation"
                canWrite={false}
                defaultSection="rotation"
                screenRootId="s-rotation"
              />
            ) : activeScreen === 's-contracts' ? (
              <AssignmentsContractsScreen
                preset="rotation"
                canWrite={false}
                defaultSection="contracts"
                screenRootId="s-contracts"
              />
            ) : activeScreen === 's-hierarchy' ? (
              <RbacHierarchyScreen
                actorRoleKey="crewing_superintendent"
                showTitle={false}
              />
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
      <LiveVesselsRegisterSync
        active={activeScreen === 's-onboard'}
        screenRootId="s-onboard"
        preset="fleet-overview"
        canWrite
      />

    </div>
  );
}

export default function CrewSuperintendentPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={CrewSuperintendentPortalShell} />;
}