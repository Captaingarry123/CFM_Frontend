import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isSectionPermitted } from '../../../utils/portalConfigHelper';
import { useAuth } from '../../../contexts/AuthContext';
import { RankScreenRoutes, useRankScreenNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID, SCREEN_IDS } from './portals/routes';
import { api } from '../../../utils/api';
import portalNav from './shared/portalNav.json';
import portalScreensStructured from './shared/portalScreensStructured.json';
import portalModals from './shared/portalModals.json';
import CrewingOfficerPortalScreen from './pages/CrewingOfficerPortalScreen';
import CrewingOfficerProfileDetail from './pages/CrewingOfficerProfileDetail';
import RankProfileView from '../../../components/profile/RankProfileView';
import { getCoCrewProfile } from './shared/coCrewProfiles';
import { CmFleetVesselsDatabaseScreen } from '../../CmFleetVesselsDatabaseScreen';
import { resolvePortalVesselCount } from '../../../utils/staffVesselAccess';
import { fetchFleetVesselsStats } from '../../../services/fleetVesselsApi';
import { useStaffVesselLiveSync } from '../../../hooks/useStaffVesselLiveSync';
import { CmGanttPlannerScreen } from '../../CmGanttPlannerScreen';
import SignOnOffPortalScreen from './pages/SignOnOffPortalScreen';
import CoDashboardScreen from './pages/CoDashboardScreen';
import KpiDashboardScreen from './pages/KpiDashboardScreen';
import { fetchCrewingKpis } from '../../../services/crewingPhase1Api';
import CoCrewActionRequestForm from './components/CoCrewActionRequestForm';
import AgentDirectoryScreen from '../../../components/agents/AgentDirectoryScreen';
import JoiningFormalitiesScreen from '../../../components/onboarding/JoiningFormalitiesScreen';
import ComplianceReadinessScreen from '../../../components/compliance/ComplianceReadinessScreen';
import ManningPlanScreen, { MANNING_SCALE_SECTIONS } from '../../../components/manning/ManningPlanScreen';
import ManningPoolScreen from '../../../components/manning/ManningPoolScreen';
import ReportsAnalyticsScreen from '../../../components/reports/ReportsAnalyticsScreen';
import TravelLogisticsScreen from '../../../components/travel/TravelLogisticsScreen';
import ShoreAccommodationScreen from '../../../components/accommodation/ShoreAccommodationScreen';
import BudgetCostExpensesScreen from '../../../components/budget/BudgetCostExpensesScreen';
import GrievancesHubScreen from '../../../components/grievances/GrievancesHubScreen';
import { SkyNavScreen, VisaImmigrationScreen, HotelTransferScreen } from '../../../components/travel/OfficerTravelOpsScreens';
import TrainingCompetencyScreen from '../../../components/training/TrainingCompetencyScreen';
import CertificatesExpiryScreen from '../../../components/certificates/CertificatesExpiryScreen';
import RecruitmentTalentScreen from '../../../components/recruitment/RecruitmentTalentScreen';
import WagePayrollScreen from '../../../components/payroll/WagePayrollScreen';
import TasksDelegationScreen from '../../../components/tasks/TasksDelegationScreen';
import CommunicationsInboxScreen from '../../../components/messages/CommunicationsInboxScreen';
import AssignmentsContractsScreen from '../../../components/assignments/AssignmentsContractsScreen';
import CrewChangePlanningScreen from '../../../components/crewchanges/CrewChangePlanningScreen';
import EmergencyResponseScreen from '../../../components/emergency/EmergencyResponseScreen';
import TechnicalDeptLinkScreen from '../../../components/technical/TechnicalDeptLinkScreen';
import MedicalProvisionsScreen from '../../../components/medical/MedicalProvisionsScreen';
/* CrewingOfficerPortal + PortalSidebar CSS loaded once via App.js (fixed order) */
import '../../../components/shared/hrPortalSpacing.css';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalGlobalSearch from '../../../components/shared/PortalGlobalSearch';
import { enhanceCoModalSelects } from './shared/coModalSelects';
import { enhanceTables } from './shared/coTableEnhance';
import { populateRankSelects } from '../../../constants/crewRanks';
import { populateVesselSelects, setClientVessels, ensureClientVessels, getClientVessels } from '../../../constants/clientFleet';
import HandoverNotesModal from '../../../components/HandoverNotesModal';
import { buttonText, createFromForm } from '../../../services/crewChangeWiring';
import { createApprovalFromForm, submitApprovalById } from '../../../services/approvalWiring';
import { createQuickAddCrewFromForm } from '../../../services/crewingPhase1Api';
import { loadClientCrewList } from '../../../services/clientCrewWiring';
import LiveCrewProfileDirectory from '../../../components/portal/LiveCrewProfileDirectory';
import toast from 'react-hot-toast';
import EscalationNotificationsScreen, { useNotificationUnread } from '../../../components/notifications/EscalationNotificationsScreen';
import NotificationQuickPanel from '../../../components/notifications/NotificationQuickPanel';
import { subscribeToNotificationUpdates } from '../../../services/socket';
import RbacHierarchyScreen from '../../../components/hierarchy/RbacHierarchyScreen';
import LiveVesselsRegisterSync from '../../../components/vessels/LiveVesselsRegisterSync';

// Profile tile values are placeholders until the profile stats API exists.
const PROFILE_STATS = [
  { value: 340, label: 'Managed Crew', icon: 'fa-solid fa-users' },
  { value: 8, label: 'Crew Changes Due', icon: 'fa-solid fa-right-left' },
  { value: 28, label: 'Certs Expiring', icon: 'fa-solid fa-certificate' },
  { value: 6, label: 'Active Tasks', icon: 'fa-solid fa-list-check' },
];
const PROFILE_CHIPS = ['HR / Crewing', 'Crewing Officer'];

const ACTIVE_SCREEN_STORAGE_KEY = 'co-portal-active-screen';
const TAB_STATE_STORAGE_KEY = 'co-portal-tab-state';
const SELECTED_CREW_STORAGE_KEY = 'co-portal-selected-crew';
const THEME_STORAGE_KEY = 'co-portal-theme';
const FLEET_VESSELS_SCREEN_ID = 's-fleet-vessels';
const DASH_SCREEN_ID = 's-dash';
const GANTT_SCREEN_ID = 's-gantt';
const SIGNONOFF_SCREEN_ID = 's-signonoff';
const KPI_SCREEN_ID = 's-kpi';
const CONTRACTS_SCREEN_ID = 's-contracts';
const ROTATION_SCREEN_ID = 's-rotation';
const CREWCHANGE_SCREEN_ID = 's-crewchange';
const EMERGENCY_SCREEN_ID = 's-emergency';
const JOINING_SCREEN_ID = 's-joining';
const COMPLIANCE_SCREEN_ID = 's-mlc';
const REPORTS_SCREEN_ID = 's-reports';
const MANNING_SCREEN_ID = 's-manning';
const MANNING_POOL_SCREEN_ID = 's-manningpool';
const TRAVEL_SCREEN_ID = 's-travel';
const SKYNAV_SCREEN_ID = 's-skynav';
const IMMIGRATION_SCREEN_ID = 's-immigration';
const LOGISTICS_SCREEN_ID = 's-logistics';
const ACCOMMODATION_SCREEN_ID = 's-accommodation';
const BUDGET_SCREEN_ID = 's-budget';
const COMPLAINTS_SCREEN_ID = 's-complaints';
const GRIEVANCE_SCREEN_ID = 's-grievance';
const TRAINING_SCREEN_ID = 's-training';
const EVALUATION_SCREEN_ID = 's-evaluation';
const CERTIFICATES_SCREEN_ID = 's-expiry';
const TALENT_SCREEN_ID = 's-talent';
const PAYROLL_SCREEN_ID = 's-payroll';
const TASKS_SCREEN_ID = 's-mytasks';
const COMMS_SCREEN_ID = 's-comms';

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

const getNavLabel = (item, isSenior = false) => {
  if (item.id === 's-incidents') {
    return isSenior ? 'Accident & Incidents' : 'Incident Reports';
  }
  if (item.id === 's-provisions') {
    return isSenior ? 'Provisions & Medical' : 'Provisions & Medicine';
  }
  return decodeHtml(item.label || portalNav.titles?.[item.id] || '');
};

const isSidebarScreenActive = (navId, activeScreen) =>
  activeScreen === navId ||
  (navId === 's-crewprofile' && activeScreen === 's-crewprofile-detail');

function CrewingOfficerPortalShell() {
  const { user, logout } = useAuth();
  const notificationUnread = useNotificationUnread();
  const isSeniorOfficer = /senior\s*crewing|sr\.?\s*crewing|senior\s*officer/i.test(
    String(user?.staffDesignation || user?.designation || user?.role || '')
  );
  const contentRef = useRef(null);
  const notificationBellRef = useRef(null);
  const [notificationPanelOpen, setNotificationPanelOpen] = useState(false);
  const { activeScreen, nav } = useRankScreenNav({
    screens: SCREEN_IDS,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
    persistKey: ACTIVE_SCREEN_STORAGE_KEY,
  });
  const setActiveScreen = nav;
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState('');
  const [handoverModalOpen, setHandoverModalOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [selectedCrewId, setSelectedCrewId] = useState(() => {
    try {
      return localStorage.getItem(SELECTED_CREW_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [selectedCrewRow, setSelectedCrewRow] = useState(null);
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
  const [crewRefreshKey, setCrewRefreshKey] = useState(0);
  const [liveCrewCount, setLiveCrewCount] = useState(0);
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
          isSectionPermitted('crewing-officer', item.id, user)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [user, portalConfigVersion]);

  useEffect(() => {
    if (activeScreen && !isSectionPermitted('crewing-officer', activeScreen, user)) {
      setActiveScreen(DEFAULT_PAGE_ID);
    }
  }, [activeScreen, user, portalConfigVersion, setActiveScreen]);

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

  const refreshLiveCrewCount = useCallback(async () => {
    try {
      const { total } = await loadClientCrewList();
      setLiveCrewCount(total || 0);
    } catch {
      setLiveCrewCount(0);
    }
  }, []);

  const refreshKpiSidebar = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      if (kpis?.sidebar) setKpiSidebarBadges(kpis.sidebar);
    } catch {
      setKpiSidebarBadges({});
    }
  }, []);

  const handleKpisLoaded = useCallback((sidebar) => {
    if (sidebar) setKpiSidebarBadges(sidebar);
  }, []);

  useEffect(() => {
    fetchVesselStats();
    refreshLiveCrewCount();
    refreshKpiSidebar();
  }, [fetchVesselStats, refreshLiveCrewCount, refreshKpiSidebar]);

  useStaffVesselLiveSync(fetchVesselStats);

  useEffect(() => {
    if (crewRefreshKey > 0) refreshKpiSidebar();
  }, [crewRefreshKey, refreshKpiSidebar]);

  useEffect(() => {
    if (activeScreen === 's-crewdb' || crewRefreshKey > 0) {
      refreshLiveCrewCount();
    }
  }, [activeScreen, crewRefreshKey, refreshLiveCrewCount]);

  const topbarVesselsCount = resolvePortalVesselCount(user, vesselStats.length);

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
      const crew = getCoCrewProfile(selectedCrewId, selectedCrewRow);
      const name = String(crew.displayName || crew.fullName || selectedCrewRow?.fullName || selectedCrewRow?.name || '').trim();
      return name ? `Crew Profile — ${name}` : 'Crew Profile';
    }
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) return 'Fleet Vessels Database';
    if (activeScreen === 's-technical') {
      return isSeniorOfficer ? 'Technical Department' : 'Technical Dept Link';
    }
    if (portalNav.titles?.[activeScreen]) {
      return decodeHtml(portalNav.titles[activeScreen]);
    }
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item ? getNavLabel(item, isSeniorOfficer) : 'Dashboard';
  }, [activeScreen, selectedCrewId, selectedCrewRow, showProfile, expandedVesselId, vesselStats, isSeniorOfficer]);

  const activeIcon = useMemo(() => {
    if (showProfile) return 'fa-solid fa-user';
    if (activeScreen === FLEET_VESSELS_SCREEN_ID) return 'fa-solid fa-ship';
    const item = portalNav.sections?.flatMap((s) => s.items).find((i) => i.id === activeScreen);
    return item?.icon || 'fa-solid fa-gauge-high';
  }, [activeScreen, showProfile]);

  const screenStructure =
    activeScreen === 's-crewprofile-detail' ||
    activeScreen === FLEET_VESSELS_SCREEN_ID ||
    activeScreen === DASH_SCREEN_ID ||
    activeScreen === GANTT_SCREEN_ID ||
    activeScreen === SIGNONOFF_SCREEN_ID ||
    activeScreen === KPI_SCREEN_ID ||
    activeScreen === CONTRACTS_SCREEN_ID ||
    activeScreen === JOINING_SCREEN_ID ||
    activeScreen === MANNING_SCREEN_ID ||
    activeScreen === MANNING_POOL_SCREEN_ID ||
    activeScreen === ACCOMMODATION_SCREEN_ID ||
    activeScreen === BUDGET_SCREEN_ID ||
    activeScreen === COMPLAINTS_SCREEN_ID ||
    activeScreen === GRIEVANCE_SCREEN_ID
      ? null
      : portalScreensStructured[activeScreen] || portalScreensStructured['s-dash'];

  const hasScreenHeader =
    activeScreen === 's-crewprofile-detail' ||
    activeScreen === CONTRACTS_SCREEN_ID ||
    activeScreen === JOINING_SCREEN_ID ||
    Boolean(screenStructure?.header);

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
    if (activeScreen === 's-vessellist') {
      setActiveScreen(FLEET_VESSELS_SCREEN_ID);
    }
    if (activeScreen === 's-notifications') {
      setActiveScreen(DASH_SCREEN_ID);
    }
  }, [activeScreen]);

  useEffect(() => {
    return subscribeToNotificationUpdates((payload) => {
      if (payload?.action === 'reconcile') return;
      if (payload?.event !== 'notification:created') return;
      const rec = payload?.record;
      if (!rec) return;
      const title = rec.title || 'New update';
      const detail = rec.body || rec.message;
      toast(detail ? `${title}\n${detail}` : title, { duration: 5000 });
    });
  }, []);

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

  const handleNavigate = (screenId, crewId = '', crewRow = null) => {
    if (screenId === 's-vacation') {
      setScreenTabIndex('s-signonoff', 4);
      screenId = 's-signonoff';
    }

    setShowProfile(false);
    if (crewId) {
      setSelectedCrewId(crewId);
      setSelectedCrewRow(crewRow || null);
    }
    if (screenId === 's-crewprofile') {
      setSelectedCrewId('');
      setSelectedCrewRow(null);
    }
    setActiveScreen(screenId);
    setActiveModal('');
    setIsMobileSidebarOpen(false);
    scrollContentTop();
  };

  const handleOpenModal = (modalId) => {
    if (modalId === 'modal-handover-notes') {
      setHandoverModalOpen(true);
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

  const closeModal = () => {
    setActiveModal('');
    setHandoverModalOpen(false);
  };

  useEffect(() => {
    if (!activeModal && !handoverModalOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') closeModal();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [activeModal, handoverModalOpen]);

  useEffect(() => {
    if (!activeModal) return undefined;

    let cleanup = () => {};
    let cancelled = false;

    const frame = window.requestAnimationFrame(async () => {
      try {
        // Always ensure live vessels before painting form dropdowns
        if (getClientVessels().length === 0) {
          await ensureClientVessels(fetchVesselStats);
        }
        if (cancelled) return;

        const overlay = document.getElementById(activeModal);
        const panel = overlay?.querySelector('.co-modal-panel');
        if (panel) {
          populateRankSelects(panel);
          populateVesselSelects(panel, { force: true });
          cleanup = enhanceCoModalSelects(panel);
        }
      } catch (err) {
        console.error('[CO] modal vessel hydrate failed', err);
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [activeModal, fetchVesselStats]);

  useEffect(() => {
    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      const root = contentRef.current;
      if (root) {
        populateRankSelects(root);
        populateVesselSelects(root, { force: true });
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
      if (!root) return;
      // Live-painted screens must force re-enhance so old static rows never linger.
      const force = ['s-crewdb', 's-crewchange', 's-approvals', 's-rotation', 's-stcw', 's-expiry'].includes(activeScreen);
      cleanup = enhanceTables(root, { force });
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

  const handleModalPanelClick = async (event) => {
    if (event.target.closest('.co-modal-close, .co-modal-cancel')) {
      event.preventDefault();
      closeModal();
      return;
    }

    const actionBtn = event.target.closest('button.tbtn, button');
    if (actionBtn && activeModal === 'modal-quickadd') {
      const text = buttonText(actionBtn);
      if (text.includes('save crew')) {
        event.preventDefault();
        event.stopPropagation();
        const panel = actionBtn.closest('.co-modal-panel') || actionBtn.closest('.co-modal-content');
        try {
          actionBtn.disabled = true;
          const saved = await createQuickAddCrewFromForm(panel);
          if (saved) {
            closeModal();
            setCrewRefreshKey((n) => n + 1);
            setScreenTabIndex('s-crewdb', 0);
            setActiveScreen('s-crewdb');
            refreshLiveCrewCount();
          }
        } catch (err) {
          console.error('[CO] quick add crew failed', err);
        } finally {
          actionBtn.disabled = false;
        }
        return;
      }
    }

    if (actionBtn && activeModal === 'modal-crewchange') {
      const text = buttonText(actionBtn);
      if (
        text.includes('create crew change') ||
        text.includes('create & submit') ||
        text.includes('save draft')
      ) {
        event.preventDefault();
        event.stopPropagation();
        const panel = actionBtn.closest('.co-modal-panel') || actionBtn.closest('.co-modal-content');
        const shouldSubmit = text.includes('submit');
        try {
          actionBtn.disabled = true;
          const created = await createFromForm(panel, { submit: shouldSubmit });
          if (created) {
            closeModal();
            setCrewRefreshKey((n) => n + 1);
            setScreenTabIndex('s-crewchange', 0);
            setActiveScreen('s-crewchange');
          }
        } catch (err) {
          console.error('[CO] create crew change failed', err);
        } finally {
          actionBtn.disabled = false;
        }
        return;
      }
    }

    if (actionBtn && activeModal === 'modal-approval') {
      const text = buttonText(actionBtn);
      if (text.includes('save as draft') || text.includes('submit for approval')) {
        event.preventDefault();
        event.stopPropagation();
        const panel = actionBtn.closest('.co-modal-panel') || actionBtn.closest('.co-modal-content');
        try {
          actionBtn.disabled = true;
          const created = await createApprovalFromForm(panel);
          if (created) {
            const id = created._id || created.id;
            if (text.includes('submit for approval') && id) {
              await submitApprovalById(id);
            }
            closeModal();
            setCrewRefreshKey((n) => n + 1);
            setScreenTabIndex('s-approvals', text.includes('save as draft') ? 1 : 0);
            setActiveScreen('s-approvals');
          }
        } catch (err) {
          console.error('[CO] create approval failed', err);
        } finally {
          actionBtn.disabled = false;
        }
        return;
      }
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
          {visibleNavSections.map((section) => (
            <React.Fragment key={section.category}>
              <div
                className="sbl"
                dangerouslySetInnerHTML={{ __html: decodeHtml(section.category) }}
              />
              {section.items.map((item) => {
                const navText =
                  item.id === 's-technical'
                    ? isSeniorOfficer
                      ? 'Technical Department'
                      : 'Technical Dept Link'
                    : getNavLabel(item, isSeniorOfficer);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ni${!showProfile && isSidebarScreenActive(item.id, activeScreen) ? ' active' : ''}`}
                    onClick={() => handleNavigate(item.id)}
                    title={navText}
                  >
                    <span className="ni-icon" aria-hidden="true">
                      <i className={item.icon} />
                    </span>
                    <span className="ni-label">{navText}</span>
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
          <PortalGlobalSearch
            className="topbar-search co-topbar-search"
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
                  handleNavigate('s-crewprofile-detail', crewKey, item.raw);
                } else {
                  handleNavigate('s-crewprofile');
                }
                return;
              }
              if (item.screenTarget === 'approvals') {
                handleNavigate('s-approvals');
                return;
              }
              if (item.screenTarget === 'tasks') {
                handleNavigate('s-mytasks');
                return;
              }
              if (item.screenId) handleNavigate(item.screenId);
            }}
          />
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
          {activeScreen !== 's-signonoff' && activeScreen !== 's-crewchange' && (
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
            ref={notificationBellRef}
            type="button"
            className="tbtn blue"
            onClick={() => setNotificationPanelOpen((open) => !open)}
            title="Notifications"
            aria-expanded={notificationPanelOpen}
          >
            <i className="fa-solid fa-bell" aria-hidden="true" />
            <span className="tbtn-label">{notificationUnread ?? '—'}</span>
          </button>
          <NotificationQuickPanel
            open={notificationPanelOpen}
            onClose={() => setNotificationPanelOpen(false)}
            anchorRef={notificationBellRef}
          />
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
            <RankProfileView portalName="Crewing Officer" loginRole="crewing-officer" chips={PROFILE_CHIPS} stats={PROFILE_STATS} />
          ) : activeScreen === 's-crewprofile-detail' ? (
            <CrewingOfficerProfileDetail
              crewId={selectedCrewId}
              profileRow={selectedCrewRow}
              onNavigate={handleNavigate}
              onOpenModal={handleOpenModal}
            />
          ) : activeScreen === 's-crewprofile' ? (
            <LiveCrewProfileDirectory
              screenId="s-crewprofile"
              title="Crew Profile"
              subtitle="Browse crew directory — live CRW IDs from shared crew database"
              detailScreenId="s-crewprofile-detail"
              showAddCrew={false}
              onViewProfile={(crewId, row) => handleNavigate('s-crewprofile-detail', crewId, row)}
            />
          ) : activeScreen === DASH_SCREEN_ID ? (
            <CoDashboardScreen screenRootId={DASH_SCREEN_ID} onKpisLoaded={handleKpisLoaded} />
          ) : activeScreen === KPI_SCREEN_ID ? (
            <KpiDashboardScreen screenRootId={KPI_SCREEN_ID} onKpisLoaded={handleKpisLoaded} />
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
            />
          ) : activeScreen === SIGNONOFF_SCREEN_ID ? (
            <SignOnOffPortalScreen screenRootId={SIGNONOFF_SCREEN_ID} />
          ) : activeScreen === CREWCHANGE_SCREEN_ID ? (
            <CrewChangePlanningScreen
              preset={isSeniorOfficer ? 'senior' : 'officer'}
              canWrite
              screenRootId={CREWCHANGE_SCREEN_ID}
              defaultSection="records"
              title={isSeniorOfficer ? 'Sign On/Off Records' : 'Crew Change Plan'}
              subtitle="Create, submit, and track crew changes — shared live across all portals."
            />
          ) : activeScreen === EMERGENCY_SCREEN_ID ? (
            <EmergencyResponseScreen
              preset={isSeniorOfficer ? 'senior' : 'officer'}
              canWrite={false}
              title={isSeniorOfficer ? 'Emergency Support' : 'Emergency Response'}
              subtitle="View active and acknowledged emergencies broadcast by DPA — read only."
            />
          ) : activeScreen === ROTATION_SCREEN_ID ? (
            <AssignmentsContractsScreen
              preset="rotation"
              canWrite
              screenRootId={ROTATION_SCREEN_ID}
              defaultSection="rotation"
            />
          ) : activeScreen === CONTRACTS_SCREEN_ID ? (
            <AssignmentsContractsScreen
              preset="rotation"
              canWrite
              screenRootId={CONTRACTS_SCREEN_ID}
              defaultSection="contracts"
            />
          ) : activeScreen === JOINING_SCREEN_ID ? (
            <JoiningFormalitiesScreen title="Joining Formalities" canVerify lockDirection={false} />
          ) : activeScreen === COMPLIANCE_SCREEN_ID ? (
            <ComplianceReadinessScreen title="STCW / MLC / Flag / PSC Compliance" />
          ) : activeScreen === MANNING_SCREEN_ID ? (
            <ManningPlanScreen
              canWrite={false}
              preset="scale"
              sections={MANNING_SCALE_SECTIONS}
              initialSection="requirements"
              title="Manning Scale (Safe Manning)"
              subtitle=""
            />
          ) : activeScreen === MANNING_POOL_SCREEN_ID ? (
            <ManningPoolScreen />
          ) : activeScreen === CERTIFICATES_SCREEN_ID ? (
            <CertificatesExpiryScreen
              canWrite
              preset="writer"
              title="Certificates"
            />
          ) : activeScreen === TALENT_SCREEN_ID ? (
            <RecruitmentTalentScreen
              canWrite
              preset="writer"
              title="Recruitment & Talent"
              subtitle="Candidate pipeline, open positions, and hiring status."
            />
          ) : activeScreen === PAYROLL_SCREEN_ID ? (
            <WagePayrollScreen
              canWrite={!isSeniorOfficer}
              preset={isSeniorOfficer ? 'senior' : 'officer'}
              title="Payroll & Wages"
              subtitle={
                isSeniorOfficer
                  ? 'View payroll records and wage overview (read-only).'
                  : 'Payroll entries, wage overview, and payment history.'
              }
            />
          ) : activeScreen === TRAINING_SCREEN_ID ? (
            <TrainingCompetencyScreen
              canWrite
              preset="officer-schedule"
              title="Training Schedule"
              subtitle="Training records, schedules, and competency tracking."
            />
          ) : activeScreen === EVALUATION_SCREEN_ID ? (
            <TrainingCompetencyScreen
              canWrite
              preset="officer-eval"
              title="Familiarization & Eval"
              subtitle="Current and historical training records."
            />
          ) : activeScreen === TRAVEL_SCREEN_ID ? (
            <TravelLogisticsScreen
              canWrite
              preset="assistant"
              initialSection="active"
              title="Travel Management"
              subtitle=""
            />
          ) : activeScreen === SKYNAV_SCREEN_ID ? (
            <SkyNavScreen />
          ) : activeScreen === IMMIGRATION_SCREEN_ID ? (
            <VisaImmigrationScreen />
          ) : activeScreen === LOGISTICS_SCREEN_ID ? (
            <HotelTransferScreen />
          ) : activeScreen === ACCOMMODATION_SCREEN_ID ? (
            <ShoreAccommodationScreen title="Shore Accommodation" />
          ) : activeScreen === BUDGET_SCREEN_ID ? (
            <BudgetCostExpensesScreen
              embedded
              canWrite={false}
              title={isSeniorOfficer ? 'Budget Tracking' : 'Budget & Expenses'}
              subtitle="Shared live budget data (read-only)."
            />
          ) : activeScreen === COMPLAINTS_SCREEN_ID ? (
            <GrievancesHubScreen
              preset="officer-complaints"
              title="Complaints"
              subtitle="Received complaints from vessel — Save Review and Escalate to Superintendent."
            />
          ) : activeScreen === GRIEVANCE_SCREEN_ID ? (
            <GrievancesHubScreen
              preset="officer-grievance"
              title="Grievance Procedure"
              subtitle="File on behalf of crew (MLC 5.1.5). Review & escalate vessel cases under Complaints."
            />
          ) : activeScreen === REPORTS_SCREEN_ID ? (
            <ReportsAnalyticsScreen title="Reports" subtitle="Quick reports, custom report builder, and download history." />
          ) : activeScreen === TASKS_SCREEN_ID ? (
            <TasksDelegationScreen
              title={isSeniorOfficer ? 'Tasks & Delegation' : 'My Tasks'}
              subtitle="Create, assign, and track tasks across your team."
              defaultTab={isSeniorOfficer ? 'board' : 'mine'}
              hiddenTabs={isSeniorOfficer ? [] : ['delegated', 'active', 'workload']}
            />
          ) : activeScreen === COMMS_SCREEN_ID ? (
            <CommunicationsInboxScreen
              preset="coordinator"
              embedded
              canWrite
              title="Communication Hub"
              subtitle="Shared inbox — compose, pending items, and history."
            />
          ) : activeScreen === 's-escalations' ? (
            <EscalationNotificationsScreen
              title="Escalations"
              canCreate
              direction="outgoing"
              subtitle="Escalations you raise follow the server escalation path."
            />
          ) : activeScreen === 's-hierarchy' ? (
            <RbacHierarchyScreen
              actorRoleKey={isSeniorOfficer ? 'senior_crewing_officer' : 'crewing_officer'}
              showTitle={false}
            />
          ) : activeScreen === 's-uplinks' ? (
            <EscalationNotificationsScreen
              title="Upward Links"
              canCreate
              direction="outgoing"
              initialTab="outgoing"
              subtitle="Escalations routed to the next role."
            />
          ) : activeScreen === 's-downlinks' ? (
            <EscalationNotificationsScreen
              title="Downward Links"
              canCreate={false}
              direction="incoming"
              initialTab="incoming"
              subtitle="Escalations routed to you."
            />
          ) : activeScreen === 's-portagents' || activeScreen === 's-manningagents' ? (
            <AgentDirectoryScreen
              title={activeScreen === 's-manningagents' ? 'Manning Agents' : 'Port Agents'}
              agentType={activeScreen === 's-manningagents' ? 'manning' : 'port'}
              canWrite={false}
              tabLabel={isSeniorOfficer ? 'All Port Agents' : 'Agent Directory'}
            />
          ) : activeScreen === 's-vendors' ? (
            <AgentDirectoryScreen title="Vendors" mode="vendors" canWrite={false} tabLabel="Vendor Directory" />
          ) : activeScreen === 's-technical' ? (
            <TechnicalDeptLinkScreen isSeniorOfficer={isSeniorOfficer} />
          ) : activeScreen === 's-provisions' || activeScreen === 's-premedical' ? (
            <MedicalProvisionsScreen
              canWrite={false}
              portalRole={isSeniorOfficer ? 'senior-crewing-officer' : 'crewing-officer'}
              title={
                isSeniorOfficer
                  ? 'Provisions & Medical'
                  : activeScreen === 's-premedical'
                  ? 'Pre-Employment Medical'
                  : 'Provisions & Medicine'
              }
              subtitle={
                isSeniorOfficer
                  ? 'Provisions & Medical shared cases (View Only)'
                  : activeScreen === 's-premedical'
                  ? 'Pre-employment medical clearance records'
                  : 'Vessel Overview & medicine inventory — View Only'
              }
              defaultTab="overview"
              isSeniorOfficer={isSeniorOfficer}
            />
          ) : (
            <CrewingOfficerPortalScreen
              screenId={activeScreen}
              structure={screenStructure}
              onNavigate={handleNavigate}
              onOpenModal={handleOpenModal}
              refreshKey={crewRefreshKey}
              user={user}
            />
          )}
        </div>
      </main>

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

      <HandoverNotesModal
        open={handoverModalOpen}
        onClose={() => setHandoverModalOpen(false)}
        onSaved={() => setCrewRefreshKey((n) => n + 1)}
      />

      <LiveVesselsRegisterSync
        active={activeScreen === 's-vessellinks'}
        screenRootId="s-vessellinks"
        preset="vessel-comms"
        canWrite={false}
      />
    </div>
  );
}

export default function CrewingOfficerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={CrewingOfficerPortalShell} />;
}
