import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import SCREEN_REGISTRY from './screenRegistry';
import PortalLogoutButton from '../../components/PortalLogoutButton';
import CrewingAssistantProfileView from './CrewingAssistantProfileView';
import { CmFleetVesselsDatabaseScreen, CM_TOPBAR_VESSELS } from '../CmFleetVesselsDatabaseScreen';
import '../crewingOfficer/CrewingOfficerPortal.css';
import './CrewingAssistantPortal.css';
// Side-effect imports populate SCREEN_REGISTRY with the remaining screens.
import './CrewingAssistantPortalScreens';
import './CrewingAssistantPortalScreens2';

const FLEET_VESSELS_SCREEN_ID = 's-fleet-vessels';

/* Only these sidebar items are clickable. All other items render normally
 * (no disabled styling) but clicks are silently ignored. The top-bar
 * "Vessels" button remains clickable and is handled separately. */
const CLICKABLE_NAV_IDS = new Set([
  's-dashboard',
  's-mytasks',
  's-inbox',
  's-crewchange',
  's-joining',
  's-leaving',
  's-accommodation',
]);

/* ============================================================================
 * Crewing Assistant Portal (Level 9 — Crewing Coordinator & Doc Controller)
 * Faithful React port of CrewDex_Crewing_Coordinator_Portal.html
 * ============================================================================ */

const SCREEN_TITLES = {
  's-dashboard': 'Dashboard',
  's-mytasks': 'My Tasks',
  's-inbox': 'Inbox & Messages',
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
  's-visa': 'Visa & Immigration',
  's-training': 'Training Records',
  's-compliance': 'Compliance Checklist',
  's-audit': 'Audit Support',
  's-sire': 'SIRE / CDI / PSC Preparation',
  's-comms': 'Communication Hub',
  's-masters': 'Master Requests',
  's-reports': 'Reports & Analytics',
  's-uplinks': 'Upward Links',
  's-downlinks': 'Downward Links',
  's-vessellinks': 'Vessel & Department Links',
  's-hierarchy': 'RBAC Hierarchy',
  's-aiocr': 'AI Document OCR',
  's-aialerts': 'Smart Expiry Alerts',
  's-aiassist': 'AI Assistant',
  's-settings': 'Settings',
  's-auditlog': 'Activity Log',
  [FLEET_VESSELS_SCREEN_ID]: 'Fleet Vessels Database',
};

const NAV_SECTIONS = [
  {
    label: 'Core',
    items: [
      { id: 's-dashboard', icon: 'fa-gauge-high', label: 'Dashboard' },
      { id: 's-mytasks', icon: 'fa-list-check', label: 'My Tasks', badge: { text: '12', tone: 'r' } },
      { id: 's-inbox', icon: 'fa-envelope', label: 'Inbox & Messages', badge: { text: '8', tone: 'bl' } },
    ],
  },
  {
    label: 'Crew Management',
    items: [
      { id: 's-crewdb', icon: 'fa-users', label: 'Crew Database' },
      { id: 's-crewprofile', icon: 'fa-id-card', label: 'Crew Profile' },
      { id: 's-crewchange', icon: 'fa-right-left', label: 'Crew Change Support', badge: { text: '5', tone: 'yl' } },
      { id: 's-joining', icon: 'fa-plane-arrival', label: 'Joining Formalities', badge: { text: '3', tone: 'gn' } },
      { id: 's-leaving', icon: 'fa-plane-departure', label: 'Leaving Formalities' },
      { id: 's-accommodation', icon: 'fa-building', label: 'Shore Accommodation', badge: { text: '8', tone: 'yl' } },
    ],
  },
  {
    label: 'Document Control',
    items: [
      { id: 's-docregistry', icon: 'fa-folder-open', label: 'Document Registry', badge: { text: '2', tone: 'bl' } },
      { id: 's-certificates', icon: 'fa-certificate', label: 'Certificate Tracker', badge: { text: '14', tone: 'r' } },
      { id: 's-flagstate', icon: 'fa-flag', label: 'Flag State Endorsements', badge: { text: '6', tone: 'yl' } },
      { id: 's-medical', icon: 'fa-heart-pulse', label: 'Medical Certificates', badge: { text: '4', tone: 'r' } },
      { id: 's-expiry', icon: 'fa-clock', label: 'Expiry Tracker', badge: { text: '22', tone: 'r' } },
      { id: 's-upload', icon: 'fa-cloud-arrow-up', label: 'Scan & Upload' },
      { id: 's-archive', icon: 'fa-box-archive', label: 'Archive & Filing' },
    ],
  },
  {
    label: 'Travel & Logistics',
    items: [
      { id: 's-travel', icon: 'fa-plane', label: 'Travel Coordination', badge: { text: '7', tone: 'yl' } },
      { id: 's-visa', icon: 'fa-passport', label: 'Visa & Immigration', badge: { text: '3', tone: 'yl' } },
      { id: 's-training', icon: 'fa-graduation-cap', label: 'Training Records' },
    ],
  },
  {
    label: 'Compliance & Audit',
    items: [
      { id: 's-compliance', icon: 'fa-clipboard-check', label: 'Compliance Checklist', badge: { text: '94%', tone: 'gn' } },
      { id: 's-audit', icon: 'fa-magnifying-glass', label: 'Audit Support', badge: { text: '2', tone: 'bl' } },
      { id: 's-sire', icon: 'fa-ship', label: 'SIRE / CDI / PSC Prep' },
    ],
  },
  {
    label: 'Communication',
    items: [
      { id: 's-comms', icon: 'fa-comments', label: 'Communication Hub' },
      { id: 's-masters', icon: 'fa-anchor', label: 'Master Requests', badge: { text: '4', tone: 'yl' } },
    ],
  },
  {
    label: 'Reports & Links',
    items: [
      { id: 's-reports', icon: 'fa-chart-bar', label: 'Reports & Analytics' },
      { id: 's-uplinks', icon: 'fa-arrow-up', label: 'Upward Links' },
      { id: 's-downlinks', icon: 'fa-arrow-down', label: 'Downward Links' },
      { id: 's-vessellinks', icon: 'fa-ship', label: 'Vessel & Dept Links' },
      { id: 's-hierarchy', icon: 'fa-sitemap', label: 'RBAC Hierarchy' },
    ],
  },
  {
    label: 'AI Features',
    items: [
      { id: 's-aiocr', icon: 'fa-robot', label: 'AI Document OCR' },
      { id: 's-aialerts', icon: 'fa-bell', label: 'Smart Expiry Alerts' },
      { id: 's-aiassist', icon: 'fa-wand-magic-sparkles', label: 'AI Assistant' },
    ],
  },
  {
    label: 'System',
    items: [
      { id: 's-settings', icon: 'fa-gear', label: 'Settings' },
      { id: 's-auditlog', icon: 'fa-clock-rotate-left', label: 'Activity Log' },
    ],
  },
];

/* --------------------------- Reusable atoms --------------------------- */

const Card = ({ children, style }) => (
  <div className="ca-card" style={style}>{children}</div>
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
    yl: { background: '#FFF3E0', borderColor: '#FF9800' },
    bl: { background: '#E3F2FD', borderColor: '#1976D2' },
    rd: { background: 'var(--ca-rd-bg)', borderColor: 'var(--ca-rd)' },
  };
  const iconColorMap = { yl: '#E65100', bl: '#1976D2', rd: 'var(--ca-rd)' };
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

const Btn = ({ tone = 'p', sm, icon, onClick, children, type = 'button', style }) => (
  <button
    type={type}
    className={`ca-tbtn ca-tbtn-${tone}${sm ? ' ca-tbtn-sm' : ''}`}
    onClick={onClick}
    style={style}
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

const Sidebar = ({ active, onSelect, user, onLogout, collapsed, onToggle, onOpenProfile, profileActive }) => {
  const displayName = user?.staffName || user?.fullName || 'Rajesh Kumar';
  const initials = useMemo(() => {
    const parts = String(displayName).trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return (parts[0]?.slice(0, 2) || 'CA').toUpperCase();
  }, [displayName]);
  const profileImageUrl = user?.profileImageUrl || user?.photoUrl || '';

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
            <img src="/DarkML.jpeg" alt="CrewDex Logo" />
          </div>
          {!collapsed && (
            <div className="ca-sb-logo-text">
              <div className="ca-sb-app-name">
                Crew<span>Dex</span>
              </div>
              <div className="ca-sb-app-sub">Crewing Assistant Portal</div>
              <div className="ca-sb-app-rbac">RBAC Level 9</div>
            </div>
          )}
        </div>
      </div>

      <div className="ca-sb-content">
        {NAV_SECTIONS.map((section) => (
          <React.Fragment key={section.label}>
            <div className="ca-sbl">{section.label}</div>
            {section.items.map((item) => {
              const isClickable = CLICKABLE_NAV_IDS.has(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`ca-ni ${!profileActive && active === item.id ? 'active' : ''}`}
                  onClick={() => {
                    if (isClickable) onSelect(item.id);
                  }}
                  title={collapsed ? item.label : undefined}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`ca-nb ${item.badge.tone}`}>{item.badge.text}</span>
                  )}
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
}) => (
  <div className="ca-top-bar">
    <div className="ca-tb-title">{title}</div>
    <div className="ca-tb-actions">
      <input className="ca-tb-search" type="text" placeholder="Search crew, docs, tasks..." />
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
    </div>
  </div>
);

/* ============================================================================
 *                                SCREENS
 * ============================================================================ */

/* ----------- 1. Dashboard ----------- */
const DashboardScreen = ({ goto, openModal }) => (
  <>
    <div className="ca-sg">
      <Stat name="My Pending Tasks" value="12" sub="From CO & Superintendent" color="var(--ca-rd)" />
      <Stat name="Docs Expiring (30d)" value="22" sub="Certificates + Medicals" color="var(--ca-rd)" />
      <Stat name="Active Crew Changes" value="5" sub="Joining & Leaving" color="var(--ca-yl)" />
      <Stat name="Flag Endorsements Due" value="6" sub="Awaiting applications" color="var(--ca-yl)" />
      <Stat name="Documents Uploaded (MTD)" value="87" sub="Scans + Certificates" color="var(--ca-bl)" />
      <Stat name="Compliance Score" value="94%" sub="All vessels combined" color="var(--ca-gn)" />
      <Stat name="Pending Visa Apps" value="3" sub="In progress" color="var(--ca-pp)" />
      <Stat name="Audit Readiness" value="89%" sub="SIRE/CDI prep status" color="var(--ca-gn)" />
    </div>

    <Card>
      <CardHeader title="Quick Actions" icon="fa-bolt" iconColor="var(--ca-yl)" />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Btn tone="p" icon="fa-cloud-arrow-up" onClick={() => openModal('quickupload')}>Upload Document</Btn>
        <Btn tone="s" icon="fa-clock" onClick={() => goto('s-expiry')}>Check Expiry Alerts</Btn>
        <Btn tone="w" icon="fa-right-left" onClick={() => goto('s-crewchange')}>Process Crew Change</Btn>
        <Btn tone="s" icon="fa-certificate" onClick={() => goto('s-certificates')}>Verify Certificate</Btn>
        <Btn tone="s" icon="fa-flag" onClick={() => goto('s-flagstate')}>Flag Endorsement</Btn>
        <Btn tone="s" icon="fa-plane" onClick={() => goto('s-travel')}>Book Travel</Btn>
      </div>
    </Card>

    <Card>
      <CardHeader
        title="Today's Priority Tasks"
        icon="fa-fire"
        iconColor="var(--ca-rd)"
        actions={
          <Btn tone="p" sm icon="fa-plus" onClick={() => openModal('quicktask')}>
            Quick Task Entry
          </Btn>
        }
      />
      <Table>
        <tbody>
          <tr><th>Task</th><th>Source</th><th>Priority</th><th>Due</th><th>Status</th><th>Action</th></tr>
          <tr>
            <td>Upload renewed COC for Capt. Mehta — MV Horizon</td>
            <td>CO — Priya Sharma (L7)</td>
            <td><Badge tone="rd">Urgent</Badge></td>
            <td>Today</td>
            <td><Badge tone="yl">In Progress</Badge></td>
            <td><Btn tone="p" sm>Complete</Btn></td>
          </tr>
          <tr>
            <td>Verify 3/O medical fitness — MV Oceanic Star</td>
            <td>CO — Priya Sharma (L7)</td>
            <td><Badge tone="rd">High</Badge></td>
            <td>Today</td>
            <td><Badge tone="yl">Pending</Badge></td>
            <td><Btn tone="s" sm>Start</Btn></td>
          </tr>
          <tr>
            <td>Process joining kit for 2/E Ramesh — MV Neptune</td>
            <td>Superintendent — Capt. Nair (L6)</td>
            <td><Badge tone="yl">Medium</Badge></td>
            <td>Tomorrow</td>
            <td><Badge tone="bl">Assigned</Badge></td>
            <td><Btn tone="s" sm>Start</Btn></td>
          </tr>
          <tr>
            <td>Prepare SIRE documentation bundle — MV Horizon</td>
            <td>CO — Priya Sharma (L7)</td>
            <td><Badge tone="yl">Medium</Badge></td>
            <td>May 30</td>
            <td><Badge tone="gy">Not Started</Badge></td>
            <td><Btn tone="s" sm>Start</Btn></td>
          </tr>
          <tr>
            <td>Archive expired medicals from Q1 batch</td>
            <td>System Auto-Task</td>
            <td><Badge tone="bl">Low</Badge></td>
            <td>May 31</td>
            <td><Badge tone="gy">Not Started</Badge></td>
            <td><Btn tone="s" sm>Start</Btn></td>
          </tr>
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
      <Tabs tabs={['Active Tasks', 'Complete / Update', 'History']} current={t} onChange={(i) => setTab('mt', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-info-circle">Tasks assigned by CO (Priya Sharma, L7) and Superintendent (Capt. Nair, L6). Complete tasks and add notes below.</InfoBar>
        <Table>
          <tbody>
            <tr><th>ID</th><th>Task</th><th>Assigned By</th><th>Category</th><th>Priority</th><th>Due</th><th>Status</th><th>Action</th></tr>
            <tr><td>CC-001</td><td>Upload renewed COC — Capt. Mehta, MV Horizon</td><td>CO — Priya (L7)</td><td><Badge tone="bl">Document</Badge></td><td><Badge tone="rd">Urgent</Badge></td><td>May 28</td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="p" sm>Complete</Btn></td></tr>
            <tr><td>CC-002</td><td>Verify 3/O medical — MV Oceanic Star</td><td>CO — Priya (L7)</td><td><Badge tone="gn">Medical</Badge></td><td><Badge tone="rd">High</Badge></td><td>May 28</td><td><Badge tone="yl">Pending</Badge></td><td><Btn tone="s" sm>Start</Btn></td></tr>
            <tr><td>CC-003</td><td>Process joining kit — 2/E Ramesh, MV Neptune</td><td>Supt — Capt. Nair (L6)</td><td><Badge tone="pp">Crew Change</Badge></td><td><Badge tone="yl">Medium</Badge></td><td>May 29</td><td><Badge tone="bl">Assigned</Badge></td><td><Btn tone="s" sm>Start</Btn></td></tr>
            <tr><td>CC-004</td><td>Prepare SIRE docs — MV Horizon</td><td>CO — Priya (L7)</td><td><Badge tone="yl">Audit</Badge></td><td><Badge tone="yl">Medium</Badge></td><td>May 30</td><td><Badge tone="gy">Not Started</Badge></td><td><Btn tone="s" sm>Start</Btn></td></tr>
            <tr><td>CC-005</td><td>Renew Panama endorsement — C/E Das</td><td>CO — Priya (L7)</td><td><Badge tone="bl">Flag State</Badge></td><td><Badge tone="bl">Normal</Badge></td><td>Jun 05</td><td><Badge tone="gy">Not Started</Badge></td><td><Btn tone="s" sm>Start</Btn></td></tr>
            <tr><td>CC-006</td><td>Archive Q1 expired medicals batch</td><td>System</td><td><Badge tone="gy">Archive</Badge></td><td><Badge tone="bl">Low</Badge></td><td>May 31</td><td><Badge tone="gy">Not Started</Badge></td><td><Btn tone="s" sm>Start</Btn></td></tr>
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
        <h4>Complete Task</h4>
        <FormRow>
          <Field label="Task ID"><select><option>CC-001 — Upload renewed COC</option><option>CC-002 — Verify 3/O medical</option><option>CC-003 — Process joining kit</option><option>CC-004 — Prepare SIRE docs</option><option>CC-005 — Renew Panama endorsement</option><option>CC-006 — Archive Q1 medicals</option></select></Field>
          <Field label="Status"><select><option>In Progress</option><option>Completed</option><option>Blocked</option><option>Returned for Revision</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Completion Notes"><textarea placeholder="Describe what was done, any issues encountered..." /></Field>
        </FormRow>
        <FormRow>
          <Field label="Attach Supporting Document"><input type="file" accept=".pdf,.jpg,.png,.doc,.docx" /></Field>
          <Field label="Time Spent (hours)"><input type="number" min="0" step="0.5" placeholder="e.g. 2.5" /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-check">Submit Completion</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>
        </div>

        <h4 style={{ marginTop: 20 }}>Request Extension</h4>
        <FormRow>
          <Field label="Task"><select><option>CC-001 — Upload renewed COC</option><option>CC-002 — Verify 3/O medical</option><option>CC-003 — Process joining kit</option></select></Field>
          <Field label="Requested New Deadline"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Reason for Extension"><textarea placeholder="Explain why extension is needed..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="w" icon="fa-clock">Request Extension</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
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

/* ----------- 3. Inbox & Messages ----------- */
const InboxScreen = ({ getTab, setTab }) => {
  const t = getTab('inb');
  return (
    <Card>
      <CardHeader title="Inbox & Messages" icon="fa-envelope" iconColor="var(--ca-bl)" />
      <Tabs tabs={['Inbox', 'Compose', 'Sent']} current={t} onChange={(i) => setTab('inb', i)} />
      <TabPanel active={t === 0}>
        <Table>
          <tbody>
            <tr><th>From</th><th>Subject</th><th>Date</th><th>Priority</th><th>Status</th><th>Action</th></tr>
            <tr><td>CO — Priya Sharma (L7)</td><td>Urgent: Upload Capt. Mehta COC before EOD</td><td>May 28, 09:15</td><td><Badge tone="rd">Urgent</Badge></td><td><Badge tone="rd">Unread</Badge></td><td><Btn tone="s" sm>Reply</Btn></td></tr>
            <tr><td>Supt — Capt. Nair (L6)</td><td>SIRE inspection scheduled — MV Horizon, Jun 3</td><td>May 27, 16:30</td><td><Badge tone="yl">High</Badge></td><td><Badge tone="rd">Unread</Badge></td><td><Btn tone="s" sm>Reply</Btn></td></tr>
            <tr><td>Master — Capt. Singh (MV Neptune)</td><td>Request: New crew joining — need cabin assignment docs</td><td>May 27, 14:00</td><td><Badge tone="bl">Normal</Badge></td><td><Badge tone="bl">Read</Badge></td><td><Btn tone="s" sm>Reply</Btn></td></tr>
            <tr><td>Manning Agent — SeaLink Crew</td><td>Candidate docs ready for 2/E position</td><td>May 27, 11:00</td><td><Badge tone="bl">Normal</Badge></td><td><Badge tone="bl">Read</Badge></td><td><Btn tone="s" sm>Reply</Btn></td></tr>
            <tr><td>Panama Maritime Authority</td><td>Endorsement approved — Ref PMA-2026-4521</td><td>May 26, 09:00</td><td><Badge tone="gn">Info</Badge></td><td><Badge tone="gn">Read</Badge></td><td><Btn tone="s" sm>File</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Reply</h4>
        <FormRow>
          <Field label="Reply To"><select><option>CO — Priya Sharma: COC upload urgent</option><option>Supt — Capt. Nair: SIRE inspection</option><option>Master — Capt. Singh: Cabin docs</option><option>Manning Agent: Candidate docs</option></select></Field>
          <Field label="Reply"><input type="text" placeholder="Type quick reply..." /></Field>
        </FormRow>
        <FormRow>
          <Field label="Attach File"><input type="file" accept=".pdf,.jpg,.png" /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-reply">Send Reply</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Compose Message</h4>
        <FormRow>
          <Field label="To"><select><option>CO — Priya Sharma (L7)</option><option>Superintendent — Capt. Nair (L6)</option><option>Master — Capt. Singh (MV Neptune)</option><option>Master — Capt. Mehta (MV Horizon)</option><option>Manning Agent — SeaLink Crew</option><option>Flag State Authority</option><option>Training Institute</option></select></Field>
          <Field label="Category"><select><option>Document Request</option><option>Task Update</option><option>Query</option><option>Escalation</option><option>General</option></select></Field>
        </FormRow>
        <FormRow><Field label="Subject"><input type="text" placeholder="Message subject..." /></Field></FormRow>
        <FormRow><Field label="Message"><textarea placeholder="Type your message..." style={{ minHeight: 100 }} /></Field></FormRow>
        <FormRow><Field label="Attach File"><input type="file" accept=".pdf,.jpg,.png,.doc,.xlsx" /></Field></FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-paper-plane">Send</Btn>{' '}<Btn tone="s">Save Draft</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <Table>
          <tbody>
            <tr><th>To</th><th>Subject</th><th>Sent</th><th>Status</th></tr>
            <tr><td>CO — Priya Sharma</td><td>Re: COC upload status — Capt. Mehta</td><td>May 28, 10:00</td><td><Badge tone="gn">Delivered</Badge></td></tr>
            <tr><td>Panama Maritime Authority</td><td>Endorsement application — C/E Das</td><td>May 27, 15:30</td><td><Badge tone="bl">Sent</Badge></td></tr>
            <tr><td>Master — Capt. Singh</td><td>Joining docs for 2/E Ramesh — attached</td><td>May 26, 11:00</td><td><Badge tone="gn">Read</Badge></td></tr>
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

const isKnownScreen = (id) =>
  Boolean(id) && (Object.prototype.hasOwnProperty.call(SCREEN_TITLES, id) || Boolean(SCREEN_REGISTRY[id]));

const CrewingAssistantPortal = () => {
  const { user, logout } = useAuth();
  const [active, setActive] = useState(() => {
    if (typeof window === 'undefined') return 's-dashboard';
    try {
      const saved = localStorage.getItem(ACTIVE_SCREEN_STORAGE_KEY);
      return saved && isKnownScreen(saved) ? saved : 's-dashboard';
    } catch {
      return 's-dashboard';
    }
  });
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
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);
  const [activeTabs, setActiveTabs] = useState({ fleetVessels: 'All Fleet' });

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

  const topbarVesselsCount =
    vesselStats.length || CM_TOPBAR_VESSELS.filter((v) => v.isLive).length;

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
    if (active === FLEET_VESSELS_SCREEN_ID && !showProfile) {
      fetchVesselStats();
    } else {
      setExpandedVesselId(null);
    }
  }, [active, showProfile, fetchVesselStats]);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((v) => !v), []);

  const goto = useCallback((id) => {
    setShowProfile(false);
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

  const screenProps = { goto, openModal, closeModal, getTab, setTab };

  const renderScreen = () => {
    if (showProfile) {
      return <CrewingAssistantProfileView onOpenSettings={() => goto('s-settings')} />;
    }
    if (active === FLEET_VESSELS_SCREEN_ID) {
      return (
        <div className="ca-fleet-vessels-host crewing-co-portal">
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
    switch (active) {
      case 's-dashboard':
        return <DashboardScreen {...screenProps} />;
      case 's-mytasks':
        return <MyTasksScreen {...screenProps} />;
      case 's-inbox':
        return <InboxScreen {...screenProps} />;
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

  const topBarTitle = showProfile ? 'My Profile' : (SCREEN_TITLES[active] || 'Dashboard');

  return (
    <div className={`ca-portal${sidebarCollapsed ? ' ca-portal-collapsed' : ''}`}>
      <Sidebar
        active={active}
        onSelect={goto}
        user={user}
        onLogout={logout}
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        onOpenProfile={openProfile}
        profileActive={showProfile}
      />
      <main className="ca-main">
        <TopBar
          title={topBarTitle}
          onQuickUpload={() => openModal('quickupload')}
          onNotifications={() => openModal('notify')}
          onOpenVessels={openVessels}
          vesselsActive={!showProfile && active === FLEET_VESSELS_SCREEN_ID}
          vesselsCount={topbarVesselsCount}
        />
        {renderScreen()}
      </main>

      <Modals modal={modal} closeModal={closeModal} />
    </div>
  );
};

const Modals = ({ modal, closeModal }) => {
  if (!modal) return null;
  return (
    <div className="ca-modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
      <div className="ca-modal">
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
                  <option>Auto-detect (AI OCR)</option>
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
                  <option>Auto-detect (AI OCR)</option>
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
      </div>
    </div>
  );
};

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

export default CrewingAssistantPortal;
