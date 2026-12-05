import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { bindCustomSelectMenuScroll } from '../../../utils/customSelectMenuScroll';
import { useAuth } from '../../../contexts/AuthContext';
import { isSectionPermitted } from '../../../utils/portalConfigHelper';
import { RankScreenRoutes, useRankScreenNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID, SCREEN_IDS } from './portals/routes';
import { api } from '../../../utils/api';
import SCREEN_REGISTRY from './shared/screenRegistry';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalGlobalSearch from '../../../components/shared/PortalGlobalSearch';
import RankProfileView from '../../../components/profile/RankProfileView';
import { CmFleetVesselsDatabaseScreen } from '../../CmFleetVesselsDatabaseScreen';
import { resolvePortalVesselCount } from '../../../utils/staffVesselAccess';
import { fetchFleetVesselsStats } from '../../../services/fleetVesselsApi';
import { setClientVessels } from '../../../constants/clientFleet';
import { useStaffVesselLiveSync } from '../../../hooks/useStaffVesselLiveSync';
import { getPortalCrewProfile } from '../../../components/portal/portalCrewProfiles';
import LiveCrewProfileDirectory from '../../../components/portal/LiveCrewProfileDirectory';
import CrewingOfficerPortalScreen from '../crewing-officer/pages/CrewingOfficerPortalScreen';
import CrewingOfficerProfileDetail from '../crewing-officer/pages/CrewingOfficerProfileDetail';
import coPortalScreensStructured from '../crewing-officer/shared/portalScreensStructured.json';
import { enhanceCoModalSelects } from '../crewing-officer/shared/coModalSelects';
import { enhanceTables } from '../crewing-officer/shared/coTableEnhance';
/* CrewingOfficerPortal CSS loaded once via App.js (fixed order) */
import './CrewingAssistantPortal.css';
import '../../../components/shared/hrPortalSpacing.css';
// Side-effect imports populate SCREEN_REGISTRY with the remaining screens.
import './pages/CrewingAssistantPortalScreens';
import './pages/CrewingAssistantPortalScreens2';
import EscalationNotificationsScreen from '../../../components/notifications/EscalationNotificationsScreen';
import TasksDelegationScreen from '../../../components/tasks/TasksDelegationScreen';
import AuditActivityHistoryScreen from '../../../components/audit/AuditActivityHistoryScreen';
import { fetchCrewingKpis } from '../../../services/crewingPhase1Api';
import { loadAssignedToMe, priorityTone, statusLabel, formatDue, submitUpdateProgress } from '../../../services/tasksWiring';
import toast from 'react-hot-toast';
import CrewChangePlanningScreen from '../../../components/crewchanges/CrewChangePlanningScreen';
import LiveVesselsRegisterSync from '../../../components/vessels/LiveVesselsRegisterSync';

// Profile tile values are placeholders until the profile stats API exists.
const PROFILE_STATS = [
  { value: 12, label: 'Pending Tasks', icon: 'fa-solid fa-list-check' },
  { value: 22, label: 'Docs Expiring (30d)', icon: 'fa-solid fa-clock' },
  { value: 5, label: 'Active Crew Changes', icon: 'fa-solid fa-right-left' },
  { value: '94%', label: 'Compliance Score', icon: 'fa-solid fa-clipboard-check' },
];
const PROFILE_CHIPS = ['HR / Crewing', 'L9'];


const CREW_PROFILE_DETAIL_SCREEN_ID = 's-crewprofile-detail';
// Screens that should reuse the Crewing Officer portal's exact React component
// instead of having a duplicate JSX implementation here. This keeps a single
// source of truth so changes to e.g. the Crew Database only need to be made
// once in the Officer portal's structured JSON.
const CO_HOSTED_SCREEN_IDS = new Set([
  's-crewdb',
  's-crewprofile',
  CREW_PROFILE_DETAIL_SCREEN_ID,
  's-uplinks',
  's-downlinks',
  's-vessellinks',
]);

const FLEET_VESSELS_SCREEN_ID = 's-fleet-vessels';

/* ============================================================================
 * Crewing Assistant Portal (Level 9 — Crewing Coordinator & Doc Controller)
 * Faithful React port of DexCentral_Crewing_Coordinator_Portal.html
 * ============================================================================ */

const SCREEN_TITLES = {
  's-dashboard': 'Dashboard',
  's-mytasks': 'My Tasks',
  's-crewdb': 'Crew Database',
  's-crewprofile': 'Crew Profile',
  's-crewchange': 'Crew Change Support',
  's-accommodation': 'Shore Accommodation & Transit',
  's-joining': 'Joining Formalities',
  's-leaving': 'Leaving Formalities',
  's-docregistry': 'Document Registry',
  's-certificates': 'Certificate Tracker',
  's-flagstate': 'Flag State Endorsements',
  's-medical': 'Medical Certificates',
  's-expiry': 'Expiry Tracker',
  's-upload': 'Scan & Upload',
  's-archive': 'Archive & Filing',
  's-travel': 'Travel Coordination',
  's-training': 'Training Records',
  's-compliance': 'STCW / MLC / Flag / PSC Compliance',
  's-audit': 'Audit Support',
  's-comms': 'Communication Hub',
  's-masters': 'Master Requests',
  's-reports': 'Reports & Analytics',
  's-uplinks': 'Upward Links',
  's-downlinks': 'Downward Links',
  's-vessellinks': 'Vessel & Department Links',
  's-hierarchy': 'RBAC Hierarchy',
  's-aialerts': 'Smart Expiry Alerts',
  's-aiassist': 'AI Assistant',
  's-settings': 'Settings',
  's-auditlog': 'Activity Log',
  [FLEET_VESSELS_SCREEN_ID]: 'Fleet Vessels Database',
  [CREW_PROFILE_DETAIL_SCREEN_ID]: 'Crew Profile',
};

const NAV_SECTIONS = [
  {
    label: 'Core',
    items: [
      { id: 's-dashboard', icon: 'fa-gauge-high', label: 'Dashboard' },
      { id: 's-mytasks', icon: 'fa-list-check', label: 'My Tasks', liveBadgeKey: 's-mytasks' },
    ],
  },
  {
    label: 'Crew Management',
    items: [
      { id: 's-crewdb', icon: 'fa-users', label: 'Crew Database' },
      { id: 's-crewprofile', icon: 'fa-id-card', label: 'Crew Profile' },
      { id: 's-crewchange', icon: 'fa-right-left', label: 'Crew Change Support' },
      { id: 's-joining', icon: 'fa-plane-arrival', label: 'Joining Formalities' },
      { id: 's-leaving', icon: 'fa-plane-departure', label: 'Leaving Formalities' },
      { id: 's-accommodation', icon: 'fa-building', label: 'Shore Accommodation' },
    ],
  },
  {
    label: 'Document Control',
    items: [
      { id: 's-docregistry', icon: 'fa-folder-open', label: 'Document Registry' },
      { id: 's-certificates', icon: 'fa-certificate', label: 'Certificate Tracker' },
      { id: 's-flagstate', icon: 'fa-flag', label: 'Flag State Endorsements' },
      { id: 's-medical', icon: 'fa-heart-pulse', label: 'Medical Certificates' },
      { id: 's-expiry', icon: 'fa-clock', label: 'Expiry Tracker' },
      { id: 's-upload', icon: 'fa-cloud-arrow-up', label: 'Scan & Upload' },
      { id: 's-archive', icon: 'fa-box-archive', label: 'Archive & Filing' },
    ],
  },
  {
    label: 'Travel & Logistics',
    items: [
      { id: 's-travel', icon: 'fa-plane', label: 'Travel Coordination' },
      { id: 's-training', icon: 'fa-graduation-cap', label: 'Training Records' },
    ],
  },
  {
    label: 'Compliance & Audit',
    items: [
      { id: 's-compliance', icon: 'fa-clipboard-check', label: 'STCW / MLC / Flag / PSC', badge: { text: 'Live', tone: 'gn' } },
      { id: 's-audit', icon: 'fa-magnifying-glass', label: 'Audit Support' },
    ],
  },
  {
    label: 'Communication',
    items: [
      { id: 's-comms', icon: 'fa-comments', label: 'Communication Hub' },
      { id: 's-masters', icon: 'fa-anchor', label: 'Master Requests' },
    ],
  },
  {
    label: 'Reports & Links',
    items: [
      { id: 's-uplinks', icon: 'fa-arrow-up', label: 'Upward Links' },
      { id: 's-downlinks', icon: 'fa-arrow-down', label: 'Downward Links' },
      { id: 's-vessellinks', icon: 'fa-ship', label: 'Vessel & Dept Links' },
      { id: 's-hierarchy', icon: 'fa-sitemap', label: 'RBAC Hierarchy' },
    ],
  },
  {
    label: 'AI Features',
    items: [
      { id: 's-aialerts', icon: 'fa-bell', label: 'Smart Expiry Alerts' },
      { id: 's-aiassist', icon: 'fa-wand-magic-sparkles', label: 'AI Assistant' },
    ],
  },
  {
    label: 'System',
    items: [
      { id: 's-auditlog', icon: 'fa-clock-rotate-left', label: 'Activity Log' },
    ],
  },
];

/* --------------------------- Reusable atoms --------------------------- */

const Card = ({ children, style, className = '' }) => (
  <div className={`ca-card${className ? ` ${className}` : ''}`} style={style}>{children}</div>
);

const CardHeader = ({ title, icon, iconColor, actions }) => (
  <div className="ca-ch">
    <h3>
      {icon && <i className={`fa-solid ${icon}`} style={iconColor ? { color: iconColor } : undefined}></i>}
      {' '}
      {title}
    </h3>
    {actions && <div className="ca-ca">{actions}</div>}
  </div>
);

const InfoBar = ({ children, tone, icon }) => {
  const styleMap = {
    yl: { background: 'var(--ca-info-yl-bg)', borderColor: 'var(--ca-info-yl-border)' },
    bl: { background: 'var(--ca-info-bl-bg)', borderColor: 'var(--ca-info-bl-border)' },
    rd: { background: 'var(--ca-rd-bg)', borderColor: 'var(--ca-rd)' },
    gn: { background: 'var(--ca-gn-bg)', borderColor: 'var(--ca-gn)' },
  };
  const iconColorMap = {
    yl: 'var(--ca-info-yl-icon)',
    bl: 'var(--ca-info-bl-icon)',
    rd: 'var(--ca-rd)',
    gn: 'var(--ca-gn)',
  };
  return (
    <div className="ca-info-bar" style={tone ? styleMap[tone] : undefined}>
      {icon && (
        <i className={`fa-solid ${icon}`} style={tone ? { color: iconColorMap[tone] } : undefined}></i>
      )}
      {icon ? ' ' : null}
      {children}
    </div>
  );
};

const Badge = ({ tone = 'gy', children }) => (
  <span className={`ca-b ${tone}`}>{children}</span>
);

const Stat = ({ name, value, sub, color }) => (
  <div className="ca-sc">
    <div className="ca-sn">{name}</div>
    <div className="ca-sv" style={color ? { color } : undefined}>{value}</div>
    {sub && <div className="ca-sv-sub">{sub}</div>}
  </div>
);

const Tabs = ({ tabs, current, onChange }) => (
  <div className="ca-tabs">
    {tabs.map((t, idx) => (
      <button
        key={idx}
        type="button"
        className={`ca-tb ${current === idx ? 'active' : ''}`}
        onClick={() => onChange(idx)}
      >
        {t}
      </button>
    ))}
  </div>
);

const TabPanel = ({ active, children }) => (active ? <div className="ca-tp active">{children}</div> : null);

const Field = ({ label, children }) => (
  <div className="ca-fi">
    <label>{label}</label>
    {children}
  </div>
);

const FormRow = ({ children }) => <div className="ca-form-row">{children}</div>;

const Btn = ({ tone = 'p', sm, icon, onClick, children, type = 'button', style, disabled }) => (
  <button
    type={type}
    className={`ca-tbtn ca-tbtn-${tone}${sm ? ' ca-tbtn-sm' : ''}`}
    onClick={onClick}
    style={style}
    disabled={disabled}
  >
    {icon && <i className={`fa-solid ${icon}`}></i>}
    {icon ? ' ' : null}
    {children}
  </button>
);

const Table = ({ children }) => (
  <div className="ca-tbl-wrap">
    <table className="ca-tbl">{children}</table>
  </div>
);

const Check = ({ checked, label, status }) => {
  const [c, setC] = useState(Boolean(checked));
  return (
    <div className="ca-chk-item">
      <input type="checkbox" checked={c} onChange={(e) => setC(e.target.checked)} />
      <span className="ca-chk-label">{label}</span>
      {status && <span className="ca-chk-status">{status}</span>}
    </div>
  );
};

const UploadZone = ({ multiple = false, accept = '.pdf,.jpg,.png,.tiff', title = 'Drop files here or click to browse', sub = 'Supports: PDF, JPG, PNG, TIFF' }) => (
  <div className="ca-upload-zone">
    <i className="fa-solid fa-cloud-arrow-up"></i>
    <div style={{ fontSize: 14, fontWeight: 600, marginTop: 8 }}>{title}</div>
    <div style={{ fontSize: 12, color: 'var(--ca-text2)' }}>{sub}</div>
    <input type="file" accept={accept} multiple={multiple} style={{ marginTop: 10 }} />
  </div>
);

/* --------------------------- Sidebar --------------------------- */

const Sidebar = ({ active, onSelect, user, onLogout, collapsed, onToggle, onOpenProfile, profileActive, badges = {} }) => {
  const displayName = user?.staffName || user?.fullName || 'Rajesh Kumar';
  const initials = useMemo(() => {
    const parts = String(displayName).trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return (parts[0]?.slice(0, 2) || 'CA').toUpperCase();
  }, [displayName]);
  const profileImageUrl = user?.profileImageUrl || user?.photoUrl || '';
  const [configVersion, setConfigVersion] = useState(0);

  useEffect(() => {
    const onUp = () => setConfigVersion((v) => v + 1);
    window.addEventListener('portal_config_updated', onUp);
    return () => window.removeEventListener('portal_config_updated', onUp);
  }, []);

  const visibleNavSections = useMemo(() => {
    return NAV_SECTIONS
      .map((sec) => ({
        ...sec,
        items: (sec.items || []).filter((item) =>
          isSectionPermitted('crewing-asst', item.id, user)
        ),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [user, configVersion]);

  return (
    <aside className={`ca-sidebar${collapsed ? ' collapsed' : ''}`}>
      <button
        type="button"
        className="ca-sb-toggle"
        onClick={onToggle}
        title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        aria-label={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
      >
        <i className={`fa-solid ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
      </button>

      <div className="ca-sb-hdr">
        <div className="ca-sb-logo-block">
          <div className="ca-sb-logo-img">
            <img src="/logo_dex.png?v=2" alt="DexCentral Logo" />
          </div>
          {!collapsed && (
            <div className="ca-sb-logo-text">
              <div className="ca-sb-app-name">
                Dex<span>Central</span>
              </div>
              <div className="ca-sb-app-sub">Crewing Assistant Portal</div>
              <div className="ca-sb-app-rbac">RBAC Level 9</div>
            </div>
          )}
        </div>
      </div>

      <div className="ca-sb-content">
        {visibleNavSections.map((section) => (
          <React.Fragment key={section.label}>
            <div className="ca-sbl">{section.label}</div>
            {section.items.map((item) => {
              const isActiveItem =
                !profileActive &&
                (active === item.id ||
                  (item.id === 's-crewprofile' && active === CREW_PROFILE_DETAIL_SCREEN_ID));
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`ca-ni ${isActiveItem ? 'active' : ''}`}
                  onClick={() => onSelect(item.id)}
                  title={collapsed ? item.label : undefined}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                  <span>{item.label}</span>
                  {!collapsed && item.liveBadgeKey && badges[item.liveBadgeKey] != null ? (
                    <span className="ca-nb r" style={{ marginLeft: 'auto' }}>{badges[item.liveBadgeKey]}</span>
                  ) : !collapsed && item.badge ? (
                    <span className={`ca-nb ${item.badge.tone || 'bl'}`} style={{ marginLeft: 'auto' }}>{item.badge.text}</span>
                  ) : null}
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      <div className="ca-sb-footer">
        <button
          type="button"
          className={`ca-sb-profile-trigger${profileActive ? ' active' : ''}`}
          onClick={onOpenProfile}
          title="Open my profile"
          aria-label="Open my profile"
        >
          <div className="ca-sb-avatar" title={displayName}>
            {profileImageUrl ? (
              <img src={profileImageUrl} alt={displayName} />
            ) : (
              initials
            )}
          </div>
          {!collapsed && (
            <div className="ca-sb-footer-user">
              <div className="ca-sb-user-name">{displayName}</div>
              <div className="ca-sb-user-role">Crewing Coordinator — L9</div>
            </div>
          )}
        </button>
        {onLogout && <PortalLogoutButton onClick={onLogout} />}
      </div>
    </aside>
  );
};

/* --------------------------- Top Bar --------------------------- */

const TopBar = ({
  title,
  onQuickUpload,
  onNotifications,
  onOpenVessels,
  vesselsActive,
  vesselsCount,
  theme,
  onToggleTheme,
  screens,
  onSelectSearch,
}) => {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <div className="ca-top-bar">
      <div className="ca-tb-title">{title}</div>
      <div className="ca-tb-actions">
        <PortalGlobalSearch
          className="ca-tb-search"
          placeholder="Search crew, docs, tasks..."
          ariaLabel="Search crew, docs, tasks"
          screens={screens}
          onSelectResult={onSelectSearch}
        />
        <button
          type="button"
          className={`ca-tb-btn ca-vessels-btn${vesselsActive ? ' active' : ''}`}
          onClick={onOpenVessels}
          title="Fleet Vessels Database"
        >
          <i className="fa-solid fa-ship"></i>
          <span>Vessels</span>
          <span className="ca-vessels-count">{vesselsCount}</span>
        </button>
        <button type="button" className="ca-tb-btn" onClick={onQuickUpload}>
          <i className="fa-solid fa-cloud-arrow-up"></i> Quick Upload
        </button>
        <button type="button" className="ca-tb-btn" onClick={onNotifications}>
          <i className="fa-solid fa-bell"></i>
          <span className="ca-nb r" style={{ marginLeft: 4 }}>5</span>
        </button>
        <button
          type="button"
          className={`ca-tb-btn ca-theme-toggle${theme === 'dark' ? ' is-dark' : ''}`}
          onClick={onToggleTheme}
          title={`Switch to ${nextTheme} mode`}
          aria-label={`Switch to ${nextTheme} mode`}
        >
          <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 *                                SCREENS
 * ============================================================================ */

/* ----------- 1. Dashboard ----------- */
const DashboardScreen = ({ goto, openModal, onKpisLoaded }) => {
  const [data, setData] = useState(null);
  const [assignedTasks, setAssignedTasks] = useState([]);
  const [assignedLoaded, setAssignedLoaded] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [kpisRes, tasksRes] = await Promise.allSettled([
        fetchCrewingKpis(),
        loadAssignedToMe(),
      ]);
      const kpis = kpisRes.status === 'fulfilled' ? kpisRes.value : null;
      const myTasks = tasksRes.status === 'fulfilled' && Array.isArray(tasksRes.value)
        ? tasksRes.value
        : [];
      setData(kpis);
      setAssignedTasks(myTasks);
      setAssignedLoaded(tasksRes.status === 'fulfilled');
      if (onKpisLoaded) {
        onKpisLoaded({
          ...(kpis?.sidebar || {}),
          's-mytasks': myTasks.length,
        });
      }
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  const overview = data?.overview;
  const fmt = (value) => (value == null ? '—' : String(value));
  const fmtPct = (value) => (value == null ? '—' : `${value}%`);
  const myPendingCount = assignedLoaded ? assignedTasks.length : (overview?.myTasksActive ?? overview?.tasksActive);

  return (
  <>
    {loading && !overview ? (
      <InfoBar icon="fa-spinner fa-spin">Loading live dashboard…</InfoBar>
    ) : null}
    <div className="ca-sg">
      <Stat name="My Pending Tasks" value={fmt(myPendingCount)} sub="Assigned to you · open" color="var(--ca-rd)" />
      <Stat name="Docs Expiring (30d)" value={fmt(overview?.certsExpiringSoon)} sub={`${fmt(overview?.certsExpired)} already expired`} color="var(--ca-rd)" />
      <Stat name="Active Crew Changes" value={fmt(overview?.openCrewChanges)} sub={`${fmt(overview?.crewChangesDue30)} due in 30 days`} color="var(--ca-yl)" />
      <Stat name="Managed Crew" value={fmt(overview?.managedCrew)} sub={`Across ${fmt(overview?.vesselCount)} vessels`} color="var(--ca-yl)" />
      <Stat name="Travel Pending" value={fmt(overview?.travelBookingsPending)} sub="Awaiting confirmation" color="var(--ca-bl)" />
      <Stat name="Compliance Score" value={fmtPct(overview?.certCompliancePct)} sub="Certificate compliance" color="var(--ca-gn)" />
      <Stat name="Pending Approvals" value={fmt(overview?.pendingApprovals)} sub="Escalated to manager" color="var(--ca-pp)" />
      <Stat name="Task Completion" value={fmtPct(overview?.taskCompletionPct)} sub="Department KPI" color="var(--ca-gn)" />
    </div>

    <Card>
      <CardHeader title="Quick Actions" icon="fa-bolt" iconColor="var(--ca-yl)" />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Btn tone="p" icon="fa-cloud-arrow-up">Upload Document</Btn>
        <Btn tone="s" icon="fa-clock">Check Expiry Alerts</Btn>
        <Btn tone="w" icon="fa-right-left">Process Crew Change</Btn>
        <Btn tone="s" icon="fa-certificate">Verify Certificate</Btn>
        <Btn tone="s" icon="fa-flag">Flag Endorsement</Btn>
        <Btn tone="s" icon="fa-plane">Book Travel</Btn>
      </div>
    </Card>

    <Card>
      <CardHeader
        title="Today's Priority Tasks"
        icon="fa-fire"
        iconColor="var(--ca-rd)"
        actions={
          <Btn tone="s" sm icon="fa-list-check" onClick={() => goto('s-mytasks')}>
            My Tasks ({assignedTasks.length})
          </Btn>
        }
      />
      <Table>
        <tbody>
          <tr><th>Task</th><th>Source</th><th>Priority</th><th>Due</th><th>Status</th><th>Action</th></tr>
          {assignedTasks.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--ca-text2)' }}>
                No assigned tasks.
              </td>
            </tr>
          ) : (
            assignedTasks.slice(0, 5).map((task) => {
              const id = task._id || task.id;
              const pTone = priorityTone(task.priority);
              const dueLabel = formatDue ? formatDue(task.dueDate) : (task.dueDate ? String(task.dueDate).slice(0, 10) : '—');
              const progress = task.progressStatus || task.status || 'not_started';
              return (
                <tr key={id}>
                  <td>{task.title}{task.vessel?.name ? ` — ${task.vessel.name}` : ''}</td>
                  <td>{task.createdByName || 'Assigned'}</td>
                  <td><Badge tone={pTone}>{task.priority || 'Normal'}</Badge></td>
                  <td>{dueLabel}</td>
                  <td><Badge tone={progress === 'in_progress' ? 'yl' : 'bl'}>{statusLabel ? statusLabel(progress) : progress}</Badge></td>
                  <td>
                    <Btn
                      tone="p"
                      sm
                      onClick={async () => {
                        try {
                          await submitUpdateProgress(id, progress === 'in_progress' ? 'completed' : 'in_progress');
                          toast.success(progress === 'in_progress' ? 'Task completed' : 'Task started');
                          await load();
                        } catch (err) {
                          toast.error(err?.response?.data?.message || 'Unable to update task');
                        }
                      }}
                    >
                      {progress === 'in_progress' ? 'Complete' : 'Start'}
                    </Btn>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </Table>
    </Card>

    <Card>
      <CardHeader title="Recent Activity" icon="fa-clock-rotate-left" iconColor="var(--ca-bl)" />
      <div className="ca-tl-item">
        <div className="ca-tl-icon" style={{ background: 'var(--ca-gn-bg)', color: 'var(--ca-gn)' }}>
          <i className="fa-solid fa-check"></i>
        </div>
        <div className="ca-tl-content">
          <div className="ca-tl-title">Uploaded renewed GMDSS certificate — C/O Desai (MV Neptune)</div>
          <div className="ca-tl-sub">15 min ago</div>
        </div>
      </div>
      <div className="ca-tl-item">
        <div className="ca-tl-icon" style={{ background: 'var(--ca-bl-bg)', color: 'var(--ca-bl)' }}>
          <i className="fa-solid fa-plane"></i>
        </div>
        <div className="ca-tl-content">
          <div className="ca-tl-title">Travel booking confirmed — 2/E Ramesh, Mumbai → Singapore, May 30</div>
          <div className="ca-tl-sub">1 hour ago</div>
        </div>
      </div>
      <div className="ca-tl-item">
        <div className="ca-tl-icon" style={{ background: 'var(--ca-yl-bg)', color: 'var(--ca-yl)' }}>
          <i className="fa-solid fa-flag"></i>
        </div>
        <div className="ca-tl-content">
          <div className="ca-tl-title">Flag endorsement application submitted — Panama, 3/E Gupta</div>
          <div className="ca-tl-sub">2 hours ago</div>
        </div>
      </div>
      <div className="ca-tl-item">
        <div className="ca-tl-icon" style={{ background: 'var(--ca-rd-bg)', color: 'var(--ca-rd)' }}>
          <i className="fa-solid fa-bell"></i>
        </div>
        <div className="ca-tl-content">
          <div className="ca-tl-title">ALERT: Medical certificate expires in 7 days — Bosun Fernandes (MV Horizon)</div>
          <div className="ca-tl-sub">3 hours ago</div>
        </div>
      </div>
      <div className="ca-tl-item">
        <div className="ca-tl-icon" style={{ background: 'var(--ca-pp-bg)', color: 'var(--ca-pp)' }}>
          <i className="fa-solid fa-passport"></i>
        </div>
        <div className="ca-tl-content">
          <div className="ca-tl-title">Visa approved — Schengen, A/B Patel (MV Oceanic Star)</div>
          <div className="ca-tl-sub">Yesterday 4:30 PM</div>
        </div>
      </div>
    </Card>
  </>
  );
};

/* ----------- 2. My Tasks ----------- */
const MyTasksScreen = ({ openModal, getTab, setTab }) => {
  const t = getTab('mt');
  return (
    <Card>
      <CardHeader
        title="My Tasks"
        icon="fa-list-check"
        iconColor="var(--ca-brand)"
        actions={<Btn tone="p" sm icon="fa-plus" onClick={() => openModal('quickupload')}>Quick Upload</Btn>}
      />
      <Tabs tabs={['Active Tasks', 'History']} current={t} onChange={(i) => setTab('mt', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-info-circle">Tasks assigned by CO (Priya Sharma, L7) and Superintendent (Capt. Nair, L6). Complete tasks and add notes below.</InfoBar>
        <Table>
          <tbody>
            <tr><th>ID</th><th>Task</th><th>Assigned By</th><th>Category</th><th>Priority</th><th>Due</th><th>Status</th><th>Action</th></tr>
            <tr><td>CC-001</td><td>Upload renewed COC — Capt. Mehta, MV Horizon</td><td>CO — Priya (L7)</td><td><Badge tone="bl">Document</Badge></td><td><Badge tone="rd">Urgent</Badge></td><td>May 28</td><td><Badge tone="yl">In Progress</Badge></td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Btn tone="p" sm onClick={() => openModal('completetask')}>Complete</Btn><Btn tone="w" sm onClick={() => openModal('requestextension')}>Request</Btn></div></td></tr>
            <tr><td>CC-002</td><td>Verify 3/O medical — MV Oceanic Star</td><td>CO — Priya (L7)</td><td><Badge tone="gn">Medical</Badge></td><td><Badge tone="rd">High</Badge></td><td>May 28</td><td><Badge tone="yl">Pending</Badge></td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Btn tone="s" sm>Start</Btn><Btn tone="w" sm onClick={() => openModal('requestextension')}>Request</Btn></div></td></tr>
            <tr><td>CC-003</td><td>Process joining kit — 2/E Ramesh, MV Neptune</td><td>Supt — Capt. Nair (L6)</td><td><Badge tone="pp">Crew Change</Badge></td><td><Badge tone="yl">Medium</Badge></td><td>May 29</td><td><Badge tone="bl">Assigned</Badge></td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Btn tone="s" sm>Start</Btn><Btn tone="w" sm onClick={() => openModal('requestextension')}>Request</Btn></div></td></tr>
            <tr><td>CC-004</td><td>Prepare SIRE docs — MV Horizon</td><td>CO — Priya (L7)</td><td><Badge tone="yl">Audit</Badge></td><td><Badge tone="yl">Medium</Badge></td><td>May 30</td><td><Badge tone="gy">Not Started</Badge></td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Btn tone="s" sm>Start</Btn><Btn tone="w" sm onClick={() => openModal('requestextension')}>Request</Btn></div></td></tr>
            <tr><td>CC-005</td><td>Renew Panama endorsement — C/E Das</td><td>CO — Priya (L7)</td><td><Badge tone="bl">Flag State</Badge></td><td><Badge tone="bl">Normal</Badge></td><td>Jun 05</td><td><Badge tone="gy">Not Started</Badge></td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Btn tone="s" sm>Start</Btn><Btn tone="w" sm onClick={() => openModal('requestextension')}>Request</Btn></div></td></tr>
            <tr><td>CC-006</td><td>Archive Q1 expired medicals batch</td><td>System</td><td><Badge tone="gy">Archive</Badge></td><td><Badge tone="bl">Low</Badge></td><td>May 31</td><td><Badge tone="gy">Not Started</Badge></td><td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Btn tone="s" sm>Start</Btn><Btn tone="w" sm onClick={() => openModal('requestextension')}>Request</Btn></div></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Status Update</h4>
        <FormRow>
          <Field label="Select Task"><select><option>CC-001 — Upload COC Capt. Mehta</option><option>CC-002 — Verify 3/O medical</option><option>CC-003 — Process joining kit</option><option>CC-004 — Prepare SIRE docs</option><option>CC-005 — Renew Panama endorsement</option><option>CC-006 — Archive Q1 medicals</option></select></Field>
          <Field label="New Status"><select><option>In Progress</option><option>Completed</option><option>Blocked</option><option>Need Extension</option></select></Field>
          <Field label="Quick Note"><input type="text" placeholder="Brief update..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-check">Update Status</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <Table>
          <tbody>
            <tr><th>ID</th><th>Task</th><th>Completed</th><th>Notes</th><th>Rating</th></tr>
            <tr><td>CC-098</td><td>Upload medical renewal — Bosun Patel</td><td>May 25</td><td>Verified and filed in archive</td><td><Badge tone="gn">Good</Badge></td></tr>
            <tr><td>CC-097</td><td>Process leaving formalities — 3/E Shah</td><td>May 24</td><td>All docs returned, EOS settled</td><td><Badge tone="gn">Excellent</Badge></td></tr>
            <tr><td>CC-096</td><td>SIRE document pack — MV Neptune</td><td>May 23</td><td>Passed audit with no findings</td><td><Badge tone="gn">Excellent</Badge></td></tr>
            <tr><td>CC-095</td><td>Flag endorsement — Liberia, C/O Desai</td><td>May 22</td><td>Approved in 5 working days</td><td><Badge tone="gn">Good</Badge></td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ============================================================================
 *                                MAIN COMPONENT
 * ============================================================================ */

const ACTIVE_SCREEN_STORAGE_KEY = 'crewing-asst-portal-active';
const PROFILE_VIEW_STORAGE_KEY = 'crewing-asst-portal-profile';
const TABS_STORAGE_KEY = 'crewing-asst-portal-tabs';
const SIDEBAR_STORAGE_KEY = 'crewing-asst-sidebar-collapsed';
const THEME_STORAGE_KEY = 'crewing-asst-portal-theme';

const isKnownScreen = (id) =>
  Boolean(id) && (Object.prototype.hasOwnProperty.call(SCREEN_TITLES, id) || Boolean(SCREEN_REGISTRY[id]));

function CrewingAssistantPortalShell() {
  const { user, logout } = useAuth();
  const { activeScreen, nav } = useRankScreenNav({
    screens: SCREEN_IDS,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
    persistKey: ACTIVE_SCREEN_STORAGE_KEY,
  });
  const active = activeScreen;
  const setActive = nav;

  useEffect(() => {
    if (active && !isSectionPermitted('crewing-asst', active, user)) {
      setActive(DEFAULT_PAGE_ID);
    }
  }, [active, user, setActive]);
  const [showProfile, setShowProfile] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(PROFILE_VIEW_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [tabs, setTabs] = useState(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(TABS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });
  const [modal, setModal] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
  });
  // 'light' | 'dark'. Defaults to whatever the user picked last, otherwise the
  // light theme (existing look) so unchanged users see no surprises.
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);
  const [activeTabs, setActiveTabs] = useState({ fleetVessels: 'All Fleet' });
  const [selectedCrewId, setSelectedCrewId] = useState('');
  const [selectedCrewRow, setSelectedCrewRow] = useState(null);
  const [kpiSidebarBadges, setKpiSidebarBadges] = useState({});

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

  const fetchVesselStats = useCallback(async (options = {}) => {
    const silent = Boolean(options?.silent);
    try {
      if (!silent) setVesselStatsLoading(true);
      const list = await fetchFleetVesselsStats(user);
      setVesselStats(list);
      setClientVessels(list);
    } catch {
      if (!silent) setVesselStats([]);
    } finally {
      if (!silent) setVesselStatsLoading(false);
    }
  }, [user]);

  useStaffVesselLiveSync(fetchVesselStats);

  const topbarVesselsCount = resolvePortalVesselCount(user, vesselStats.length);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try { localStorage.setItem(ACTIVE_SCREEN_STORAGE_KEY, active); } catch { /* ignore */ }
    }
  }, [active]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try { localStorage.setItem(PROFILE_VIEW_STORAGE_KEY, showProfile ? '1' : '0'); } catch { /* ignore */ }
    }
  }, [showProfile]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try { localStorage.setItem(TABS_STORAGE_KEY, JSON.stringify(tabs)); } catch { /* ignore */ }
    }
  }, [tabs]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, sidebarCollapsed ? '1' : '0');
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch { /* ignore */ }
    }
  }, [theme]);

  useEffect(() => {
    refreshKpiSidebar();
  }, [refreshKpiSidebar]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    []
  );

  useEffect(() => {
    if (active === FLEET_VESSELS_SCREEN_ID && !showProfile) {
      fetchVesselStats();
    } else {
      setExpandedVesselId(null);
    }
  }, [active, showProfile, fetchVesselStats]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const root = document.querySelector('.ca-portal');
    if (!root) return undefined;

    const nativeSelects = Array.from(root.querySelectorAll('select')).filter(
      (select) =>
        !select.multiple &&
        !select.closest('.ca-co-embedded-host') &&
        !select.closest('.f25-screen') &&
        !select.closest('.f25-modal-backdrop') &&
        select.dataset.coSkip !== 'true',
    );
    const createdShells = [];

    const closeAllSelectMenus = () => {
      root.querySelectorAll('.portal-select-shell.open').forEach((shell) => shell.classList.remove('open'));
    };

    nativeSelects.forEach((select) => {
      select.classList.add('native-select-hidden');

      const existingShell = select.nextElementSibling;
      if (existingShell && existingShell.classList.contains('portal-select-shell')) {
        existingShell.remove();
      }

      const shell = document.createElement('div');
      shell.className = 'portal-select-shell field';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'portal-select-trigger-label';
      triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'portal-select-trigger-icon';
      triggerIcon.textContent = '▾';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'portal-select-menu';
      bindCustomSelectMenuScroll(menu);

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `portal-select-option${option.selected ? ' selected' : ''}`;
        optionButton.textContent = option.text;

        optionButton.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((nativeOption) => {
            nativeOption.selected = nativeOption.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionButton.classList.add('selected');
          shell.classList.remove('open');
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionButton);
      });

      shell.appendChild(menu);
      trigger.addEventListener('click', () => {
        const isOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!isOpen) {
          shell.classList.add('open');
        }
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    });

    const handleDocumentClick = (event) => {
      if (!event.target.closest('.portal-select-shell')) {
        closeAllSelectMenus();
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
      createdShells.forEach((shell) => shell.remove());
      nativeSelects.forEach((select) => select.classList.remove('native-select-hidden'));
    };
  }, [active, showProfile, modal]);

  /* For CO-hosted screens embedded in this portal, run the Crewing Officer
   * portal's own select + table enhancements so the embed looks identical to
   * the native CO portal (proper select shell styling, sortable headers,
   * pagination). The CA portal's select-shell wrapper above intentionally
   * skips selects inside `.ca-co-embedded-host` so we don't double-enhance. */
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (showProfile) return undefined;
    if (!CO_HOSTED_SCREEN_IDS.has(active) && active !== FLEET_VESSELS_SCREEN_ID) {
      return undefined;
    }

    let cleanupSelects = () => {};
    let cleanupTables = () => {};
    const frame = window.requestAnimationFrame(() => {
      const host = document.querySelector('.ca-portal .ca-co-embedded-host');
      if (!host) return;
      cleanupSelects = enhanceCoModalSelects(host) || (() => {});
      cleanupTables = enhanceTables(host) || (() => {});
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanupSelects();
      cleanupTables();
    };
  }, [active, showProfile, selectedCrewId]);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((v) => !v), []);

  const goto = useCallback((id, crewId) => {
    setShowProfile(false);
    if (id === CREW_PROFILE_DETAIL_SCREEN_ID && crewId) {
      setSelectedCrewId(crewId);
      setSelectedCrewRow(null);
    }
    if (id === 's-crewprofile') {
      setSelectedCrewId('');
      setSelectedCrewRow(null);
    }
    setActive(id);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openVessels = useCallback(() => {
    setShowProfile(false);
    setActive(FLEET_VESSELS_SCREEN_ID);
    setModal(null);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  const openProfile = useCallback(() => {
    setShowProfile(true);
    setModal(null);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  const openModal = useCallback((id) => setModal(id), []);
  const closeModal = useCallback(() => setModal(null), []);
  const getTab = useCallback((prefix) => tabs[prefix] || 0, [tabs]);
  const setTab = useCallback((prefix, idx) => setTabs((p) => ({ ...p, [prefix]: idx })), []);

  const openCrewProfileDetail = useCallback((crewId, row) => {
    setSelectedCrewId(crewId);
    setSelectedCrewRow(row || null);
    setShowProfile(false);
    setActive(CREW_PROFILE_DETAIL_SCREEN_ID);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openCrewProfileList = useCallback(() => {
    setSelectedCrewId('');
    setSelectedCrewRow(null);
    setShowProfile(false);
    setActive('s-crewprofile');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const screenProps = {
    goto,
    openModal,
    closeModal,
    getTab,
    setTab,
    selectedCrewId,
    selectedCrewRow,
    openCrewProfileDetail,
    openCrewProfileList,
    onKpisLoaded: handleKpisLoaded,
  };

  const handleCoNavigate = useCallback((nextScreen, crewId, crewRow = null) => {
    if (nextScreen === CREW_PROFILE_DETAIL_SCREEN_ID && crewId) {
      openCrewProfileDetail(crewId, crewRow);
      return;
    }
    if (nextScreen === 's-crewprofile') {
      openCrewProfileList();
      return;
    }
    if (nextScreen) goto(nextScreen);
  }, [goto, openCrewProfileDetail, openCrewProfileList]);

  const handleCoOpenModal = useCallback(() => {
    // CO-portal modals (Add Crew, Bulk Import, etc.) are out of scope for the
    // Crewing Assistant portal. Silently no-op so the embedded screens still
    // render their CTA buttons without crashing.
  }, []);

  const renderScreen = () => {
    if (showProfile) {
      return <RankProfileView portalName="Crewing Assistant" loginRole="crewing-assistant" defaultRole="Crewing Coordinator — L9" chips={PROFILE_CHIPS} stats={PROFILE_STATS} onOpenSettings={() => goto('s-settings')} />;
    }
    if (active === FLEET_VESSELS_SCREEN_ID) {
      return (
        <div className="ca-co-embedded-host crewing-co-portal">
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
        </div>
      );
    }
    if (CO_HOSTED_SCREEN_IDS.has(active)) {
      const embeddedHostClass = `ca-co-embedded-host crewing-co-portal${theme === 'dark' ? '' : ' co-theme-light'}`;
      return (
        <div className={embeddedHostClass}>
          {active === CREW_PROFILE_DETAIL_SCREEN_ID ? (
            <CrewingOfficerProfileDetail
              crewId={selectedCrewId}
              profileRow={selectedCrewRow}
              onNavigate={handleCoNavigate}
              onOpenModal={handleCoOpenModal}
            />
          ) : active === 's-crewprofile' ? (
            <LiveCrewProfileDirectory
              screenId="s-crewprofile"
              title="Crew Profile"
              subtitle="Browse crew directory — live CRW IDs"
              detailScreenId={CREW_PROFILE_DETAIL_SCREEN_ID}
              showAddCrew={false}
              onViewProfile={openCrewProfileDetail}
            />
          ) : (
            <CrewingOfficerPortalScreen
              screenId={active}
              structure={coPortalScreensStructured[active]}
              onNavigate={handleCoNavigate}
              onOpenModal={handleCoOpenModal}
            />
          )}
        </div>
      );
    }
    switch (active) {
      case 's-dashboard':
        return <DashboardScreen {...screenProps} />;
      case 's-mytasks':
        return (
          <TasksDelegationScreen
            embedded
            title="My Tasks"
            subtitle="Active tasks assigned to you — updated in real time across all portals."
            defaultTab="mine"
            hiddenTabs={['delegated', 'active', 'workload']}
          />
        );
      case 's-auditlog':
        return (
          <AuditActivityHistoryScreen
            embedded
            showTabs={false}
            title="Activity Log"
            subtitle="View system activity and change history (read-only)."
            tableTitle="Activity Log"
          />
        );
      case 's-uplinks':
        return (
          <EscalationNotificationsScreen
            title="Upward Links"
            canCreate
            direction="outgoing"
            initialTab="outgoing"
            subtitle="Escalations routed to the next role."
          />
        );
      case 's-downlinks':
        return (
          <EscalationNotificationsScreen
            title="Downward Links"
            canCreate={false}
            direction="incoming"
            initialTab="incoming"
            subtitle="Incoming tasks routed to you."
          />
        );
      case 's-crewchange':
        return (
          <CrewChangePlanningScreen
            preset="coordinator"
            canWrite={false}
            defaultSection="records"
            title="Crew Change Support"
            subtitle="Checklist and live crew change records (view only)."
          />
        );
      default: {
        const Comp = SCREEN_REGISTRY[active];
        if (Comp) return <Comp {...screenProps} />;
        return (
          <Card>
            <CardHeader title={SCREEN_TITLES[active] || 'Coming Soon'} icon="fa-screwdriver-wrench" iconColor="var(--ca-text2)" />
            <InfoBar icon="fa-info-circle">This module is being prepared. Please check back soon.</InfoBar>
          </Card>
        );
      }
    }
  };

  const topBarTitle = useMemo(() => {
    if (showProfile) return 'My Profile';
    if (active === CREW_PROFILE_DETAIL_SCREEN_ID && selectedCrewId) {
      return `Crew Profile — ${getPortalCrewProfile(selectedCrewId, selectedCrewRow).displayName}`;
    }
    return SCREEN_TITLES[active] || 'Dashboard';
  }, [showProfile, active, selectedCrewId, selectedCrewRow]);

  return (
    <div
      className={`ca-portal ca-theme-${theme}${sidebarCollapsed ? ' ca-portal-collapsed' : ''}`}
      data-theme={theme}
    >
      <Sidebar
        active={active}
        onSelect={goto}
        user={user}
        onLogout={logout}
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        onOpenProfile={openProfile}
        profileActive={showProfile}
        badges={kpiSidebarBadges}
      />
      <main className="ca-main">
        <TopBar
          title={topBarTitle}
          onQuickUpload={() => openModal('quickupload')}
          onNotifications={() => openModal('notify')}
          onOpenVessels={openVessels}
          vesselsActive={!showProfile && active === FLEET_VESSELS_SCREEN_ID}
          vesselsCount={topbarVesselsCount}
          theme={theme}
          onToggleTheme={toggleTheme}
          screens={Object.entries(SCREEN_TITLES).map(([id, label]) => ({ id, label }))}
          onSelectSearch={(item) => {
            if (item.screenTarget === 'vessels') {
              openVessels();
              return;
            }
            if (item.screenTarget === 'crew') {
              const crewKey = item.raw?.crewCode || item.raw?._id || item.raw?.id;
              if (crewKey) openCrewProfileDetail(crewKey, item.raw);
              else goto('s-crewprofile');
              return;
            }
            if (item.screenTarget === 'tasks') {
              goto('s-mytasks');
              return;
            }
            if (item.screenTarget === 'approvals') {
              goto('s-crewchange');
              return;
            }
            if (item.screenId) goto(item.screenId);
          }}
        />
        {renderScreen()}
      </main>

      <Modals modal={modal} closeModal={closeModal} />

      <LiveVesselsRegisterSync
        active={!showProfile && active === 's-vessellinks'}
        screenRootId="s-vessellinks"
        preset="vessel-comms"
        canWrite={false}
      />
    </div>
  );
};

const Modals = ({ modal, closeModal }) => {
  if (!modal) return null;
  return (
    <div className="ca-modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
      <div className="ca-modal">
        {modal === 'registernewdoc' && (
          <>
            <h3>
              <i className="fa-solid fa-folder-plus" style={{ color: 'var(--ca-bl)' }}></i>
              {' '}Register New Document
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Add a new document to the central registry. Required for MLC 2006 / ISM Code document control.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>Capt. A. Mehta — MV Horizon</option>
                  <option>C/O R. Desai — MV Neptune</option>
                  <option>2/O S. Patel — MV Oceanic Star</option>
                  <option>C/E M. Das — MV Horizon</option>
                  <option>2/E Ramesh K. — MV Neptune</option>
                  <option>3/E V. Gupta — MV Pacific Voyager</option>
                  <option>Bosun Fernandes — MV Horizon</option>
                  <option>AB Thomas — MV Atlantic Pride</option>
                </select>
              </Field>
              <Field label="Document Type">
                <select>
                  <option>COC</option>
                  <option>GMDSS</option>
                  <option>Flag Endorsement</option>
                  <option>Medical Fitness</option>
                  <option>Passport</option>
                  <option>CDC</option>
                  <option>STCW Certificate</option>
                  <option>Contract of Employment</option>
                  <option>Allotment Form</option>
                  <option>P&amp;I Letter</option>
                  <option>Visa</option>
                  <option>Drug &amp; Alcohol Test</option>
                  <option>Yellow Fever</option>
                  <option>Other</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Document Number"><input type="text" placeholder="Enter document number" /></Field>
              <Field label="Issuing Authority"><input type="text" placeholder="e.g. DG Shipping, Panama Maritime Authority" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Issue Date"><input type="date" /></Field>
              <Field label="Expiry Date"><input type="date" /></Field>
              <Field label="Place of Issue"><input type="text" placeholder="City, Country" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Upload Scan (PDF/Image)"><input type="file" accept=".pdf,.jpg,.png" /></Field>
              <Field label="Verification Status">
                <select>
                  <option>Pending Verification</option>
                  <option>Verified — Original Seen</option>
                  <option>Verified — Authenticated Copy</option>
                  <option>Needs Re-verification</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Notes"><textarea placeholder="Any remarks about this document..." style={{ minHeight: 60 }} /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-plus" onClick={closeModal}>Register Document</Btn>
              <Btn tone="s" onClick={closeModal}>Save Draft</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'quickupload' && (
          <>
            <h3>
              <i className="fa-solid fa-cloud-arrow-up" style={{ color: 'var(--ca-brand)' }}></i>
              {' '}Quick Upload Document
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>Capt. A. Mehta</option>
                  <option>C/O R. Desai</option>
                  <option>2/O S. Patel</option>
                  <option>C/E M. Das</option>
                  <option>2/E Ramesh K.</option>
                  <option>Bosun Fernandes</option>
                  <option>AB R. Thomas</option>
                </select>
              </Field>
              <Field label="Document Type">
                <select>
                  <option>COC</option>
                  <option>GMDSS</option>
                  <option>Medical Fitness</option>
                  <option>Flag Endorsement</option>
                  <option>Passport</option>
                  <option>CDC</option>
                  <option>STCW Certificate</option>
                  <option>Contract</option>
                  <option>Visa</option>
                  <option>Other</option>
                </select>
              </Field>
            </FormRow>
            <div style={{ margin: '12px 0' }}>
              <UploadZone title="Drop file or click to browse" />
            </div>
            <FormRow><Field label="Notes"><input type="text" placeholder="Optional notes..." /></Field></FormRow>
            <div style={{ marginTop: 10 }}>
              <Btn tone="p" icon="fa-cloud-arrow-up" onClick={closeModal}>Upload &amp; Process</Btn>{' '}
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'notify' && (
          <>
            <h3>
              <i className="fa-solid fa-bell" style={{ color: 'var(--ca-yl)' }}></i>
              {' '}Notifications
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <div className="ca-tl-item">
              <div className="ca-tl-icon" style={{ background: 'var(--ca-rd-bg)', color: 'var(--ca-rd)' }}>
                <i className="fa-solid fa-exclamation"></i>
              </div>
              <div className="ca-tl-content">
                <div className="ca-tl-title">CRITICAL: Bosun Fernandes medical expires in 7 days</div>
                <div className="ca-tl-sub">3 hours ago</div>
              </div>
            </div>
            <div className="ca-tl-item">
              <div className="ca-tl-icon" style={{ background: 'var(--ca-rd-bg)', color: 'var(--ca-rd)' }}>
                <i className="fa-solid fa-flag"></i>
              </div>
              <div className="ca-tl-content">
                <div className="ca-tl-title">3/E Gupta Panama endorsement EXPIRED</div>
                <div className="ca-tl-sub">Yesterday</div>
              </div>
            </div>
            <div className="ca-tl-item">
              <div className="ca-tl-icon" style={{ background: 'var(--ca-yl-bg)', color: 'var(--ca-yl)' }}>
                <i className="fa-solid fa-list-check"></i>
              </div>
              <div className="ca-tl-content">
                <div className="ca-tl-title">New task from CO: Upload Capt. Mehta COC before EOD</div>
                <div className="ca-tl-sub">Today 09:15</div>
              </div>
            </div>
            <div className="ca-tl-item">
              <div className="ca-tl-icon" style={{ background: 'var(--ca-bl-bg)', color: 'var(--ca-bl)' }}>
                <i className="fa-solid fa-ship"></i>
              </div>
              <div className="ca-tl-content">
                <div className="ca-tl-title">SIRE inspection scheduled — MV Horizon, Jun 03</div>
                <div className="ca-tl-sub">Yesterday</div>
              </div>
            </div>
            <div className="ca-tl-item">
              <div className="ca-tl-icon" style={{ background: 'var(--ca-gn-bg)', color: 'var(--ca-gn)' }}>
                <i className="fa-solid fa-check"></i>
              </div>
              <div className="ca-tl-content">
                <div className="ca-tl-title">Visa approved: 2/E Ramesh — Singapore seaman visa</div>
                <div className="ca-tl-sub">Yesterday</div>
              </div>
            </div>
            <div style={{ marginTop: 12, textAlign: 'center' }}>
              <Btn tone="s" onClick={closeModal}>Close</Btn>
            </div>
          </>
        )}

        {modal === 'confirm' && (
          <>
            <h3>
              <i className="fa-solid fa-question-circle" style={{ color: 'var(--ca-yl)' }}></i>
              {' '}Confirm Action
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 13, marginBottom: 14 }}>
              Are you sure you want to perform this action? This will notify relevant parties.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <Btn tone="p" icon="fa-check" onClick={closeModal}>Confirm</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'escalate' && (
          <>
            <h3>
              <i className="fa-solid fa-arrow-up" style={{ color: 'var(--ca-yl)' }}></i>
              {' '}Escalate to CO (L7)
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <FormRow>
              <Field label="Escalation Reason">
                <select>
                  <option>Document issue — beyond coordinator authority</option>
                  <option>Crew change complication</option>
                  <option>Urgent medical/safety concern</option>
                  <option>Flag state application issue</option>
                  <option>Budget approval needed</option>
                  <option>Master complaint / request</option>
                  <option>Other</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Details">
                <textarea placeholder="Describe the issue and what you need from CO..." style={{ minHeight: 80 }} />
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Attach Supporting Doc"><input type="file" accept=".pdf,.jpg,.png" /></Field>
            </FormRow>
            <div style={{ marginTop: 10 }}>
              <Btn tone="p" icon="fa-arrow-up" onClick={closeModal}>Send Escalation</Btn>{' '}
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'checkin' && (
          <>
            <h3>
              <i className="fa-solid fa-right-to-bracket" style={{ color: 'var(--ca-gn)' }}></i>
              {' '}Quick Check-In
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>Select from expected arrivals...</option>
                  <option>Cook R. D&apos;Souza — Expected May 30</option>
                  <option>New crew — Enter manually</option>
                </select>
              </Field>
              <Field label="Arrival Time"><input type="time" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Arrived From"><input type="text" placeholder="Airport, vessel, platform..." /></Field>
              <Field label="Room"><select><option>Room 6</option><option>Room 9</option><option>Room 10</option></select></Field>
            </FormRow>
            <FormRow>
              <Field label="Waiting For">
                <select><option>Offshore ID</option><option>Port Clearance</option><option>Vessel Berthing</option><option>Return Flight</option></select>
              </Field>
              <Field label="Notes"><input type="text" placeholder="Midnight arrival, flight delay..." /></Field>
            </FormRow>
            <div style={{ marginTop: 10 }}>
              <Btn tone="p" icon="fa-right-to-bracket" onClick={closeModal}>Check In</Btn>{' '}
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'newtransit' && (
          <>
            <h3>
              <i className="fa-solid fa-route" style={{ color: 'var(--ca-bl)' }}></i>
              {' '}Log New Transit Movement
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Record a crew movement: Airport → Accommodation → Port / Heliport / Vessel. Used for safety headcount, transport coordination &amp; billing.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>2/E Ramesh K.</option>
                  <option>AB D. Nair</option>
                  <option>Fitter S. Rao</option>
                  <option>3/E P. Joshi</option>
                  <option>C/O V. Menon</option>
                  <option>OS M. Khan</option>
                  <option>3/O K. Iyer</option>
                  <option>Cook R. D&apos;Souza</option>
                </select>
              </Field>
              <Field label="Movement Type">
                <select>
                  <option>Airport → Accommodation (Arrival)</option>
                  <option>Accommodation → Port (Joining vessel)</option>
                  <option>Accommodation → Heliport (Offshore)</option>
                  <option>Accommodation → Airport (Return home)</option>
                  <option>Vessel → Accommodation (Sign-off arrival)</option>
                  <option>Platform → Accommodation (Offshore return)</option>
                  <option>Accommodation → Medical Center</option>
                  <option>Accommodation → Badge Office</option>
                  <option>Other Movement</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Date"><input type="date" /></Field>
              <Field label="Time"><input type="time" /></Field>
            </FormRow>
            <FormRow>
              <Field label="From"><input type="text" placeholder="Origin location..." /></Field>
              <Field label="To"><input type="text" placeholder="Destination..." /></Field>
            </FormRow>
            <FormRow>
              <Field label="Transport">
                <select>
                  <option>Company Vehicle</option>
                  <option>Agent Vehicle</option>
                  <option>Taxi</option>
                  <option>Company Bus</option>
                  <option>Self-arrange</option>
                  <option>Helicopter</option>
                  <option>Launch Boat</option>
                </select>
              </Field>
              <Field label="Driver / Vehicle No."><input type="text" placeholder="Driver name, vehicle plate..." /></Field>
            </FormRow>
            <FormRow>
              <Field label="Notes"><input type="text" placeholder="Flight delay, midnight arrival, special instructions..." /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-plus" onClick={closeModal}>Log Movement</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'quickoccupant' && (
          <>
            <h3>
              <i className="fa-solid fa-pen-to-square" style={{ color: 'var(--ca-bl)' }}></i>
              {' '}Quick Occupant Update
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Update an in-house occupant's status — badge received, port clearance, room change, checkout, etc.
            </p>
            <FormRow>
              <Field label="Select Crew">
                <select>
                  <option>2/E Ramesh K. — Room 3</option>
                  <option>AB D. Nair — Room 5</option>
                  <option>Fitter S. Rao — Room 7</option>
                  <option>3/E P. Joshi — Room 2</option>
                  <option>C/O V. Menon — Room 1</option>
                  <option>OS M. Khan — Room 8</option>
                  <option>3/O K. Iyer — Room 4</option>
                  <option>Cook R. D&apos;Souza — Room 6 (Expected)</option>
                </select>
              </Field>
              <Field label="Update Type">
                <select>
                  <option>Offshore ID Received</option>
                  <option>Port Clearance Obtained</option>
                  <option>Badge Collected</option>
                  <option>Helicopter Scheduled</option>
                  <option>Vessel Boarding Confirmed</option>
                  <option>Return Flight Booked</option>
                  <option>Checked Out</option>
                  <option>Room Change</option>
                  <option>Extended Stay</option>
                  <option>Pre-assigned (Expected Arrival)</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Notes"><textarea placeholder="Update details, reference numbers, follow-up actions..." style={{ minHeight: 70 }} /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-save" onClick={closeModal}>Save Update</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'fullcheckin' && (
          <>
            <h3>
              <i className="fa-solid fa-right-to-bracket" style={{ color: 'var(--ca-gn)' }}></i>
              {' '}Check-In — New Arrival
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Crew may arrive at any hour — record exact arrival time including late night / midnight arrivals. Required for accommodation billing, meal planning &amp; safety headcount.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>Select from joining list...</option>
                  <option>2/E Ramesh K. (MV Neptune)</option>
                  <option>AB D. Nair (MV Horizon)</option>
                  <option>Fitter S. Rao (MV Oceanic Star)</option>
                  <option>3/E P. Joshi (Platform Alpha)</option>
                  <option>C/O V. Menon (Platform Alpha)</option>
                  <option>New — Enter manually</option>
                </select>
              </Field>
              <Field label="Direction">
                <select>
                  <option>Joining — Airport to Accommodation</option>
                  <option>Joining — Self-arrived to Accommodation</option>
                  <option>Returning — Sea/Platform to Accommodation</option>
                  <option>Transfer — From another accommodation</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Arrival Date"><input type="date" /></Field>
              <Field label="Arrival Time"><input type="time" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Arrived From"><input type="text" placeholder="Airport, vessel, platform..." /></Field>
              <Field label="Flight / Transport Details"><input type="text" placeholder="Flight no, PNR, train, taxi..." /></Field>
            </FormRow>
            <FormRow>
              <Field label="Picked Up By"><input type="text" placeholder="Driver name / transport arranged by" /></Field>
              <Field label="Accommodation">
                <select>
                  <option>Company Shore House — Fujairah</option>
                  <option>Company Shore House — Mumbai</option>
                  <option>Company Shore House — Abu Dhabi</option>
                  <option>Hotel Transit — Airport</option>
                  <option>Agent Accommodation</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Room Assigned">
                <select>{Array.from({ length: 10 }, (_, i) => <option key={i}>{`Room ${i + 1}`}</option>)}</select>
              </Field>
              <Field label="Bed / Bunk">
                <select>
                  <option>Single Room</option>
                  <option>Shared — Bunk A</option>
                  <option>Shared — Bunk B</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Vessel / Platform">
                <select>
                  <option>MV Horizon</option>
                  <option>MV Neptune</option>
                  <option>MV Oceanic Star</option>
                  <option>MV Pacific Voyager</option>
                  <option>MV Atlantic Pride</option>
                  <option>Platform Alpha (Offshore)</option>
                  <option>Platform Bravo (Offshore)</option>
                </select>
              </Field>
              <Field label="Waiting For">
                <select>
                  <option>Offshore ID Card / Badge</option>
                  <option>Port Clearance</option>
                  <option>ADNOC Badge Processing</option>
                  <option>Aramco Badge Processing</option>
                  <option>Shell Badge Processing</option>
                  <option>Helicopter Slot</option>
                  <option>Vessel Berthing</option>
                  <option>Launch / Boat Transfer</option>
                  <option>Return Flight Booking</option>
                  <option>Medical Clearance</option>
                  <option>Other</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Estimated Stay (days)"><input type="number" min="1" placeholder="Expected days" /></Field>
              <Field label="Meal Preference">
                <select>
                  <option>Veg</option>
                  <option>Non-Veg</option>
                  <option>Vegan</option>
                  <option>No Preference</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Special Requirements"><input type="text" placeholder="Medical diet, prayer room, etc." /></Field>
              <Field label="ID Documents Collected">
                <select>
                  <option>Passport held by company</option>
                  <option>Passport with crew</option>
                  <option>CDC submitted for badge</option>
                  <option>All docs with crew</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Check-In Notes"><textarea placeholder="Late arrival notes, condition on arrival, any issues..." style={{ minHeight: 60 }} /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-right-to-bracket" onClick={closeModal}>Check In</Btn>
              <Btn tone="s" onClick={closeModal}>Save Draft</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'fullcheckout' && (
          <>
            <h3>
              <i className="fa-solid fa-right-from-bracket" style={{ color: 'var(--ca-bl)' }}></i>
              {' '}Check-Out — Departure
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Crew departing accommodation — to vessel, heliport, airport, or transfer. Record transport, document return &amp; room condition.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>C/O V. Menon — Room 1 (Ready for deployment)</option>
                  <option>3/O K. Iyer — Room 4 (Returning home)</option>
                  <option>2/E Ramesh K. — Room 3</option>
                  <option>AB D. Nair — Room 5</option>
                </select>
              </Field>
              <Field label="Departure Type">
                <select>
                  <option>Departing to Vessel / Port</option>
                  <option>Departing to Offshore Platform (Heli)</option>
                  <option>Departing to Airport (Return Home)</option>
                  <option>Transfer to Another Accommodation</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Check-Out Date"><input type="date" /></Field>
              <Field label="Check-Out Time"><input type="time" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Transport Arranged">
                <select>
                  <option>Company Vehicle to Port</option>
                  <option>Company Vehicle to Airport</option>
                  <option>Company Vehicle to Heliport</option>
                  <option>Taxi</option>
                  <option>Agent Vehicle</option>
                  <option>Self-arrange</option>
                </select>
              </Field>
              <Field label="Destination"><input type="text" placeholder="Port, airport, heliport..." /></Field>
            </FormRow>
            <FormRow>
              <Field label="Documents Returned">
                <select>
                  <option>All docs returned to crew</option>
                  <option>Passport returned</option>
                  <option>CDC returned</option>
                  <option>Badge issued — originals returned</option>
                  <option>Documents sent to vessel</option>
                </select>
              </Field>
              <Field label="Room Condition">
                <select>
                  <option>Good — Clean</option>
                  <option>Needs cleaning</option>
                  <option>Damage reported</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Checkout Notes"><textarea placeholder="Any issues, items left behind, feedback..." style={{ minHeight: 60 }} /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-right-from-bracket" onClick={closeModal}>Check Out</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'newapplication' && (
          <>
            <h3>
              <i className="fa-solid fa-id-card" style={{ color: 'var(--ca-yl)' }}></i>
              {' '}Submit New Application
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Offshore ID / badge / port clearance application. Crew remains in shore accommodation until processed.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>Select crew in accommodation...</option>
                  <option>2/E Ramesh K.</option>
                  <option>AB D. Nair</option>
                  <option>Fitter S. Rao</option>
                  <option>3/E P. Joshi</option>
                  <option>OS M. Khan</option>
                </select>
              </Field>
              <Field label="Application Type">
                <select>
                  <option>ADNOC Offshore ID / Badge</option>
                  <option>Saudi Aramco Badge</option>
                  <option>Shell Offshore Badge</option>
                  <option>BP Offshore Badge</option>
                  <option>ONGC Offshore Pass</option>
                  <option>Port Clearance</option>
                  <option>Immigration Shore Pass</option>
                  <option>Customs Clearance</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Client / Authority"><input type="text" placeholder="e.g. ADNOC, Singapore MPA" /></Field>
              <Field label="Application Date"><input type="date" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Expected Processing (days)"><input type="number" min="1" placeholder="e.g. 3" /></Field>
              <Field label="Agent / Facilitator"><input type="text" placeholder="PRO / agent handling application" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Documents Submitted">
                <select>
                  <option>All documents submitted</option>
                  <option>Passport submitted</option>
                  <option>CDC + Passport submitted</option>
                  <option>Medical pending</option>
                  <option>Photo pending</option>
                  <option>Partial — see notes</option>
                </select>
              </Field>
              <Field label="Upload Supporting Docs"><input type="file" accept=".pdf,.jpg,.png" multiple /></Field>
            </FormRow>
            <FormRow>
              <Field label="Notes"><textarea placeholder="Any special requirements, delays, issues..." style={{ minHeight: 60 }} /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-paper-plane" onClick={closeModal}>Submit Application</Btn>
              <Btn tone="s" onClick={closeModal}>Save Draft</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'quicktask' && (
          <>
            <h3>
              <i className="fa-solid fa-plus" style={{ color: 'var(--ca-brand)' }}></i>
              {' '}Quick Task Entry
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Add a new task to your queue. CO &amp; Superintendent will see it in the shared task list.
            </p>
            <FormRow>
              <Field label="Task Description">
                <input type="text" placeholder="Enter a quick task..." autoFocus />
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Category">
                <select>
                  <option>Document Upload</option>
                  <option>Certificate Renewal</option>
                  <option>Crew Change</option>
                  <option>Travel</option>
                  <option>Audit Prep</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Priority">
                <select>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Assign To">
                <select>
                  <option>Self (Crewing Coordinator)</option>
                  <option>CO — Priya Sharma (L7)</option>
                  <option>Superintendent — Capt. Nair (L6)</option>
                  <option>Doc Controller</option>
                </select>
              </Field>
              <Field label="Vessel">
                <select>
                  <option>— None —</option>
                  <option>MV Horizon</option>
                  <option>MV Oceanic Star</option>
                  <option>MV Neptune</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Due Date"><input type="date" /></Field>
              <Field label="Notes"><input type="text" placeholder="Optional notes..." /></Field>
            </FormRow>
            <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
              <Btn tone="p" icon="fa-plus" onClick={closeModal}>Add Task</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'completetask' && (
          <>
            <h3>
              <i className="fa-solid fa-circle-check" style={{ color: 'var(--ca-gn)' }}></i>
              {' '}Complete Task
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Submit completion details for the selected task. CO &amp; Superintendent will be notified.
            </p>
            <FormRow>
              <Field label="Task ID">
                <select defaultValue="CC-001 — Upload renewed COC">
                  <option>CC-001 — Upload renewed COC</option>
                  <option>CC-002 — Verify 3/O medical</option>
                  <option>CC-003 — Process joining kit</option>
                  <option>CC-004 — Prepare SIRE docs</option>
                  <option>CC-005 — Renew Panama endorsement</option>
                  <option>CC-006 — Archive Q1 medicals</option>
                </select>
              </Field>
              <Field label="Status">
                <select defaultValue="Completed">
                  <option>Completed</option>
                  <option>In Progress</option>
                  <option>Blocked</option>
                  <option>Returned for Revision</option>
                </select>
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Completion Notes">
                <textarea placeholder="Describe what was done, any issues encountered..." style={{ minHeight: 80 }} />
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Attach Supporting Document"><input type="file" accept=".pdf,.jpg,.png,.doc,.docx" /></Field>
              <Field label="Time Spent (hours)"><input type="number" min="0" step="0.5" placeholder="e.g. 2.5" /></Field>
            </FormRow>
            <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
              <Btn tone="p" icon="fa-check" onClick={closeModal}>Submit Completion</Btn>
              <Btn tone="s" onClick={closeModal}>Save Draft</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'requestextension' && (
          <>
            <h3>
              <i className="fa-solid fa-clock" style={{ color: 'var(--ca-yl)' }}></i>
              {' '}Request Extension
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Request a deadline extension for the selected task. CO will review and approve.
            </p>
            <FormRow>
              <Field label="Task">
                <select>
                  <option>CC-001 — Upload renewed COC</option>
                  <option>CC-002 — Verify 3/O medical</option>
                  <option>CC-003 — Process joining kit</option>
                  <option>CC-004 — Prepare SIRE docs</option>
                  <option>CC-005 — Renew Panama endorsement</option>
                  <option>CC-006 — Archive Q1 medicals</option>
                </select>
              </Field>
              <Field label="Requested New Deadline"><input type="date" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Reason for Extension">
                <textarea placeholder="Explain why extension is needed..." style={{ minHeight: 80 }} />
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Priority">
                <select>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </Field>
              <Field label="Attach Supporting Doc"><input type="file" accept=".pdf,.jpg,.png" /></Field>
            </FormRow>
            <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
              <Btn tone="w" icon="fa-clock" onClick={closeModal}>Request Extension</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'processjoining' && (
          <>
            <h3>
              <i className="fa-solid fa-plane-arrival" style={{ color: 'var(--ca-gn)' }}></i>
              {' '}Process Joining
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Document verification, kit preparation, sign-on procedures &amp; P&amp;I club notification.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>2/E Ramesh K.</option>
                  <option>AB D. Nair</option>
                  <option>Fitter S. Rao</option>
                </select>
              </Field>
              <Field label="Vessel">
                <select>
                  <option>MV Neptune</option>
                  <option>MV Horizon</option>
                  <option>MV Oceanic Star</option>
                </select>
              </Field>
              <Field label="Join Date"><input type="date" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Port of Joining">
                <select>
                  <option>Singapore</option>
                  <option>Fujairah</option>
                  <option>Mumbai</option>
                  <option>Chennai</option>
                  <option>Jebel Ali</option>
                  <option>Rotterdam</option>
                </select>
              </Field>
              <Field label="Contract Duration">
                <select>
                  <option>4 months</option>
                  <option>6 months</option>
                  <option>8 months</option>
                  <option>9 months</option>
                  <option>12 months</option>
                </select>
              </Field>
              <Field label="Replacement For"><input type="text" placeholder="Name of crew being relieved..." /></Field>
            </FormRow>
            <h4 style={{ marginTop: 12 }}>Document Verification</h4>
            <div style={{ maxHeight: 220, overflowY: 'auto', paddingRight: 4 }}>
              {[
                'CDC (Continuous Discharge Certificate)',
                'COC (Certificate of Competency)',
                'Medical Fitness Certificate',
                'Flag State Endorsement(s)',
                'STCW Certificates (BST, PST, PSCRB, AFF, MFA, SSO)',
                'Passport (validity > 6 months)',
                'Yellow Fever Vaccination',
                'Drug & Alcohol Test Certificate',
                'Pre-joining Medical',
                'Contract of Employment (signed)',
                'Allotment Form',
                'P&I Club Letter',
              ].map((label) => <Check key={label} label={label} />)}
            </div>
            <FormRow style={{ marginTop: 14 }}>
              <Field label="Joining Notes">
                <textarea placeholder="Any special instructions, cabin assignment, handover notes..." style={{ minHeight: 70 }} />
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Upload Additional Docs"><input type="file" accept=".pdf,.jpg,.png" multiple /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-check" onClick={closeModal}>Complete Joining Formalities</Btn>
              <Btn tone="s" onClick={closeModal}>Save Progress</Btn>
              <Btn tone="w" icon="fa-arrow-up" onClick={closeModal}>Escalate to CO</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}

        {modal === 'processleaving' && (
          <>
            <h3>
              <i className="fa-solid fa-plane-departure" style={{ color: 'var(--ca-bl)' }}></i>
              {' '}Process Leaving
              <button type="button" className="ca-modal-close" onClick={closeModal}>×</button>
            </h3>
            <p style={{ fontSize: 12, color: 'var(--ca-text2)', marginTop: -4, marginBottom: 12 }}>
              Sign-off procedures, document return, EOS settlement &amp; repatriation coordination.
            </p>
            <FormRow>
              <Field label="Crew Member">
                <select>
                  <option>3/O K. Iyer — MV Pacific Voyager</option>
                  <option>Cook R. D&apos;Souza — MV Neptune</option>
                </select>
              </Field>
              <Field label="Reason for Leaving">
                <select>
                  <option>Contract completion</option>
                  <option>Mutual consent</option>
                  <option>Medical sign-off</option>
                  <option>Compassionate</option>
                  <option>Disciplinary</option>
                  <option>Company request</option>
                </select>
              </Field>
              <Field label="Sign-Off Date"><input type="date" /></Field>
            </FormRow>
            <FormRow>
              <Field label="Port of Sign-Off">
                <select>
                  <option>Jebel Ali</option>
                  <option>Singapore</option>
                  <option>Mumbai</option>
                  <option>Chennai</option>
                  <option>Fujairah</option>
                </select>
              </Field>
              <Field label="Repatriation To"><input type="text" placeholder="Home airport..." /></Field>
              <Field label="Return Flight Date"><input type="date" /></Field>
            </FormRow>
            <h4 style={{ marginTop: 12 }}>Leaving Checklist</h4>
            <div style={{ maxHeight: 200, overflowY: 'auto', paddingRight: 4 }}>
              {[
                'Sign-off completed by Master',
                'CDC stamped with service record',
                'Original documents returned to crew',
                'Discharge book updated',
                'Final wages calculated',
                'Leave pay settlement',
                'Travel allowance processed',
                'P&I notification sent',
                'Repatriation travel booked',
                'Experience / feedback letter issued',
                'Company property returned',
              ].map((label) => <Check key={label} label={label} />)}
            </div>
            <FormRow style={{ marginTop: 14 }}>
              <Field label="Leaving Notes / Remarks">
                <textarea placeholder="Any issues, disputes, feedback..." style={{ minHeight: 70 }} />
              </Field>
            </FormRow>
            <FormRow>
              <Field label="Master's Assessment">
                <select>
                  <option>Excellent — Recommend re-hire</option>
                  <option>Good — Re-hire</option>
                  <option>Satisfactory</option>
                  <option>Below Average</option>
                  <option>Do Not Re-hire</option>
                </select>
              </Field>
              <Field label="Upload Sign-Off Letter"><input type="file" accept=".pdf,.jpg" /></Field>
            </FormRow>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-check" onClick={closeModal}>Complete Leaving Formalities</Btn>
              <Btn tone="s" onClick={closeModal}>Save Progress</Btn>
              <Btn tone="s" onClick={closeModal}>Cancel</Btn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 *  Helper exports shared with screens defined in CrewingAssistantPortalScreens
 * ============================================================================ */
export {
  Card,
  CardHeader,
  InfoBar,
  Badge,
  Stat,
  Tabs,
  TabPanel,
  Field,
  FormRow,
  Btn,
  Table,
  Check,
  UploadZone,
};

export default function CrewingAssistantPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={CrewingAssistantPortalShell} />;
}
