import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ShieldAlert,
  ShieldCheck,
  Compass,
  AlertTriangle,
  ClipboardList,
  Award,
  FileCheck,
  Anchor,
  Leaf,
  Plus,
  Search,
  Filter,
  Download,
  Printer,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X,
  RefreshCw,
  Sliders,
  Calendar,
  FileText,
  Clock,
  Activity,
  Layers,
  Ship,
  Sun,
  Moon,
  LogOut,
  User,
  Inbox
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { isSectionPermitted } from '../../utils/portalConfigHelper';
import { QHSE_ROLES_LIST, QHSE_ROLE_SPECS } from './qhseConfig';
import LiveInboxScreen from '../../features/inbox/LiveInboxScreen';
import { DepartmentReportsScreen } from '../../features/management';
import QhseRankProfilePage from './shared/components/QhseRankProfilePage';
import './QhsePortal.css';
import { VesselOptionList } from '../../hooks/useLiveOptions';

const PROFILE_MODULE = { id: 'my-profile', name: 'My Profile', icon: 'User', tabs: [] };
const INBOX_MODULE = { id: 'inbox', name: 'Live Inbox', icon: 'Inbox', tabs: [] };
/** Only the QHSE manager reports to the management; the coordinators report to the QHSE manager in their own screens. */
const REPORTS_MODULE = { id: 'dept-reports', name: 'Department Reports', icon: 'FileText', tabs: [] };

const PLACEHOLDER_PROFILE = {
  'qhse-manager': {
    portalName: 'QHSE Manager',
    loginRole: 'qhse-manager',
    accessLevel: 'L4 · QHSE Division',
    chips: ['QHSE', 'L4']
  },
  'vetting-coordinator': {
    portalName: 'Vetting Coordinator',
    loginRole: 'vetting-coordinator',
    accessLevel: 'L3 · QHSE Division',
    chips: ['QHSE', 'L3']
  },
  'psc-coordinator': {
    portalName: 'PSC Coordinator',
    loginRole: 'psc-coordinator',
    accessLevel: 'L3 · QHSE Division',
    chips: ['QHSE', 'L3']
  },
  'env-compliance-officer': {
    portalName: 'Environment Compliance Officer',
    loginRole: 'env-compliance-officer',
    accessLevel: 'L3 · QHSE Division',
    chips: ['QHSE', 'L3']
  }
};

// Icon resolver helper
const renderIcon = (name, className = 'w-4 h-4') => {
  switch (name) {
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'AlertTriangle':
      return <AlertTriangle className={className} />;
    case 'ClipboardList':
      return <ClipboardList className={className} />;
    case 'Award':
      return <Award className={className} />;
    case 'FileCheck':
      return <FileCheck className={className} />;
    case 'Anchor':
      return <Anchor className={className} />;
    case 'Leaf':
      return <Leaf className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Ship':
      return <Ship className={className} />;
    case 'Calendar':
      return <Calendar className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Inbox':
      return <Inbox className={className} />;
    case 'User':
      return <User className={className} />;
    default:
      return <FileText className={className} />;
  }
};

const normalizeRoleKey = (rawRole = '') => {
  const clean = String(rawRole)
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, '-');
  if (clean.includes('dpa') || clean.includes('designated-person')) return 'dpa';
  if (clean.includes('safety-manager')) return 'safety-manager';
  if (clean.includes('safety-supt') || clean.includes('safety-superintendent')) return 'safety-supt';
  if (clean.includes('fleet-safety') || clean.includes('safety-officer')) return 'fleet-safety-officer';
  if (clean.includes('safety-asst') || clean.includes('safety-assistant')) return 'safety-asst';
  if (clean.includes('qhse-manager') || clean.includes('quality-health')) return 'qhse-manager';
  if (clean.includes('vetting')) return 'vetting-coordinator';
  if (clean.includes('psc')) return 'psc-coordinator';
  if (clean.includes('env') || clean.includes('compliance') || clean.includes('marpol')) return 'env-compliance-officer';
  return 'safety-manager';
};

const QHSE_PLACEHOLDER_SLUGS = {
  'qhse-manager': 'qhse-manager',
  'vetting-coordinator': 'vetting-coordinator',
  'psc-coordinator': 'psc-coordinator',
  'env-compliance-officer': 'env-compliance-officer'
};

const QhsePortal = ({ defaultRole }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { screenId } = useParams();

  // Determine active role from prop, loginRole, designation or fallback
  const initialRole = useMemo(() => {
    if (defaultRole) return normalizeRoleKey(defaultRole);
    if (user?.loginRole) return normalizeRoleKey(user.loginRole);
    if (user?.staffDesignation) return normalizeRoleKey(user.staffDesignation);
    return 'safety-manager';
  }, [defaultRole, user]);

  const [activeRole, setActiveRole] = useState(initialRole);
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('dexcentral-qhse-theme') || 'dark');
  const [selectedVessel, setSelectedVessel] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('');
  const [activeModal, setActiveModal] = useState(null); // 'incident' | 'drill' | 'inspection' | 'marpol' | 'bulletin' | 'view-row'
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Synchronize initial role when user changes
  useEffect(() => {
    setActiveRole(initialRole);
  }, [initialRole]);

  // Current Role Specification
  const currentSpec = useMemo(() => {
    return QHSE_ROLE_SPECS[activeRole] || QHSE_ROLE_SPECS['safety-manager'];
  }, [activeRole]);

  const portalSlug = QHSE_PLACEHOLDER_SLUGS[activeRole] || activeRole;
  const portalBasePath = `/client/${portalSlug}`;

  const [portalConfigVersion, setPortalConfigVersion] = useState(0);

  useEffect(() => {
    const handleConfigUpdate = () => {
      setPortalConfigVersion((v) => v + 1);
    };
    window.addEventListener('portal_config_updated', handleConfigUpdate);
    return () => window.removeEventListener('portal_config_updated', handleConfigUpdate);
  }, []);

  const isPermitted = useCallback(
    (secId) => isSectionPermitted(portalSlug, secId, user),
    [portalSlug, user, portalConfigVersion]
  );

  const modulesWithProfile = useMemo(() => {
    const [first, ...others] = currentSpec?.modules || [];
    return [...(first ? [first] : []), INBOX_MODULE, ...(activeRole === 'qhse-manager' ? [REPORTS_MODULE] : []), ...others, PROFILE_MODULE];
  }, [currentSpec, activeRole]);

  const permittedModules = useMemo(() => {
    return modulesWithProfile.filter((m) => isPermitted(m.id));
  }, [modulesWithProfile, isPermitted]);

  const setActiveModuleId = useCallback(
    (id) => {
      if (!id) return;
      navigate(`${portalBasePath}/${id}`);
    },
    [navigate, portalBasePath]
  );

  const activeModuleId = useMemo(() => {
    const ids = permittedModules.map((m) => m.id);
    if (screenId && ids.includes(screenId)) return screenId;
    return ids[0] || '';
  }, [permittedModules, screenId]);

  useEffect(() => {
    if (screenId && !isPermitted(screenId)) {
      const fallback = permittedModules[0]?.id;
      if (fallback) {
        navigate(`${portalBasePath}/${fallback}`, { replace: true });
      }
    }
  }, [screenId, isPermitted, permittedModules, navigate, portalBasePath]);

  // Set default tab whenever the active module changes
  useEffect(() => {
    const current = permittedModules.find((m) => m.id === activeModuleId) || permittedModules[0];
    setActiveTab(current?.tabs && current.tabs.length > 0 ? current.tabs[0] : '');
  }, [activeModuleId, permittedModules]);

  // Toggle Theme
  const toggleTheme = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    localStorage.setItem('dexcentral-qhse-theme', next);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const profileMeta = PLACEHOLDER_PROFILE[activeRole] || {
    portalName: (currentSpec?.title || 'QHSE').replace(/ Portal$/i, ''),
    loginRole: activeRole,
    accessLevel: 'QHSE Division',
    chips: ['QHSE']
  };

  const profileStats = useMemo(
    () =>
      (currentSpec?.kpis || []).slice(0, 4).map((kpi) => ({
        value: kpi.value,
        label: kpi.label,
        icon: 'fa-solid fa-chart-line'
      })),
    [currentSpec]
  );

  // Find active module
  const currentModule = useMemo(() => {
    if (!permittedModules.length) return null;
    return permittedModules.find((m) => m.id === activeModuleId) || permittedModules[0];
  }, [permittedModules, activeModuleId]);

  // Filter Table Data based on Vessel and Search Query
  const filteredTableData = useMemo(() => {
    if (!currentModule?.tableData) return [];
    return currentModule.tableData.filter((row) => {
      const matchesVessel =
        selectedVessel === 'ALL' ||
        Object.values(row).some((val) => String(val).toLowerCase().includes(selectedVessel.toLowerCase()));
      if (!matchesVessel) return false;

      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase().trim();
      return Object.values(row).some((val) => String(val).toLowerCase().includes(query));
    });
  }, [currentModule, selectedVessel, searchQuery]);

  // Row Action Click handler
  const handleRowAction = (row, actionName) => {
    setSelectedRowData({ row, actionName, module: currentModule?.name });
    setActiveModal('view-row');
  };

  const isModulePage = ![INBOX_MODULE.id, PROFILE_MODULE.id].includes(currentModule?.id);

  return (
    <div className={`qhse-portal-wrapper theme-${themeMode}`} data-theme={themeMode}>
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed right-6 top-6 z-[100001] flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-3 text-sm text-white shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Module Sidebar / Selector */}
      <aside className="qhse-sidebar">
        <div className="qhse-sidebar-header">
          <div>
            <strong className="text-white">DexCentral</strong>
            <div className="qhse-dept-pill">QHSE Department</div>
          </div>
        </div>
        <div className="qhse-role-banner-box">
          <div className="qhse-role-banner-title">{currentSpec.badge}</div>
          <div className="qhse-role-banner-sub">{currentSpec.title}</div>
        </div>
        <ul className="qhse-nav-content m-0 list-none">
          {permittedModules.map((mod) => {
            const isModActive = mod.id === activeModuleId;
            return (
              <li key={mod.id}>
                <button
                  type="button"
                  className={`qhse-nav-item ${isModActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveModuleId(mod.id);
                    if (mod.tabs && mod.tabs.length > 0) {
                      setActiveTab(mod.tabs[0]);
                    }
                  }}
                >
                  <span className="qhse-nav-icon">{renderIcon(mod.icon, 'w-4 h-4')}</span>
                  <span>{mod.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Quick Fleet Safety Snapshot Box */}
        <div className="qhse-sidebar-footer text-xs text-slate-300">
          <div className="flex items-center gap-2 font-semibold">
            <Anchor className="w-4 h-4 text-sky-400" />
            <span>Fleet Safety Index</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between gap-2">
              <span>Vessels in Port</span>
              <strong>7 Ships</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span>At Sea / Underway</span>
              <strong>17 Ships</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span>Open NCRs (Fleet)</span>
              <span className="text-emerald-400 font-bold">0 Overdue</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>PSC Detention (2026)</span>
              <span className="text-emerald-400 font-bold">Zero (0)</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="qhse-main-wrap">
        {/* Top Navigation Bar */}
        <header className="qhse-top-header">
          <div className="qhse-header-left">
            <div className="qhse-breadcrumb">
              {renderIcon(currentModule?.icon, 'w-4 h-4')}
              <span className="qhse-breadcrumb-highlight">{currentModule?.name}</span>
            </div>
          </div>

          {/* Global Controls & User Info */}
          <div className="qhse-header-right">
            {/* Quick Role Switcher Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="qhse-active-role-select" className="whitespace-nowrap text-xs">
                Active Role:
              </label>
              <div className="flex items-center">
                <select
                  id="qhse-active-role-select"
                  value={activeRole}
                  onChange={(e) => setActiveRole(e.target.value)}
                  className="qhse-role-switcher-select"
                >
                  {QHSE_ROLES_LIST.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Vessel Fleet Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="qhse-vessel-filter" className="whitespace-nowrap text-xs">
                Fleet Scope:
              </label>
              <select
                id="qhse-vessel-filter"
                value={selectedVessel}
                onChange={(e) => setSelectedVessel(e.target.value)}
                className="qhse-vessel-filter-select"
              >
                <option value="ALL">All fleet vessels</option>
                <VesselOptionList />
              </select>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              className="qhse-btn-icon"
              onClick={toggleTheme}
              title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {themeMode === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Print / Export Report */}
            <button type="button" className="qhse-btn-icon" onClick={() => window.print()} title="Print or Export PDF Report">
              <Printer className="w-4 h-4" />
            </button>

            {/* Staff Profile Avatar */}
            <div
              className="qhse-user-pill"
              role="button"
              tabIndex={0}
              title="My Profile"
              onClick={() => setActiveModuleId(PROFILE_MODULE.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveModuleId(PROFILE_MODULE.id);
                }
              }}
            >
              <div className="qhse-user-avatar" style={{ backgroundColor: currentSpec.colorTone }}>
                {user?.staffName ? user.staffName.substring(0, 2).toUpperCase() : 'QH'}
              </div>
              <div className="qhse-user-text whitespace-nowrap">
                <div>{user?.staffName || user?.fullName || 'QHSE Officer'}</div>
                <div className="qhse-user-role">{currentSpec.title.replace(' Portal', '')}</div>
              </div>
              {logout && (
                <button
                  type="button"
                  className="p-1"
                  onClick={(event) => {
                    event.stopPropagation();
                    logout();
                  }}
                  title="Log Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="qhse-content-area">
          {/* The inbox and the profile are pages of their own, as in the other QHSE portals. */}
          {isModulePage ? (
            <>
              {/* Main Banner Header */}
              <section className="qhse-hero-card shrink-0" style={{ background: currentSpec.gradient }}>
                <div className="qhse-hero-info">
                  <div className="qhse-hero-badge">
                    {renderIcon(QHSE_ROLES_LIST.find((r) => r.id === activeRole)?.icon, 'w-4 h-4 inline-block mr-1')}
                    <span>{currentSpec.badge}</span>
                  </div>
                  <h1>{currentSpec.title}</h1>
                  <p>{currentSpec.subTitle}</p>
                </div>

                {/* Action Buttons */}
                <div className="qhse-hero-actions">
                  <button type="button" className="qhse-action-btn-primary" onClick={() => setActiveModal('incident')}>
                    <ShieldAlert className="w-4 h-4" />
                    <span>Report Incident / Near Miss</span>
                  </button>

                  <button type="button" className="qhse-action-btn-secondary" onClick={() => setActiveModal('drill')}>
                    <Activity className="w-4 h-4" />
                    <span>Log Emergency Drill</span>
                  </button>

                  <button type="button" className="qhse-action-btn-secondary" onClick={() => setActiveModal('inspection')}>
                    <FileCheck className="w-4 h-4" />
                    <span>Record PSC / Audit</span>
                  </button>

                  <button type="button" className="qhse-action-btn-secondary" onClick={() => setActiveModal('bulletin')}>
                    <FileText className="w-4 h-4" />
                    <span>Issue Circular</span>
                  </button>
                </div>
              </section>

              {/* Role Navigation Bar (Quick switcher between all 9 QHSE roles) */}
              <nav className="shrink-0" aria-label="QHSE Role Portals">
                <div className="qhse-tabs-wrap">
                  {QHSE_ROLES_LIST.map((role) => {
                    const isActive = role.id === activeRole;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        className={`qhse-tab-btn flex items-center gap-2 ${isActive ? 'active' : ''}`}
                        onClick={() => setActiveRole(role.id)}
                      >
                        {renderIcon(role.icon, 'w-4 h-4')}
                        <span>{role.label}</span>
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* Role KPIs Grid */}
              <section className="qhse-kpi-grid shrink-0">
                {currentSpec.kpis.map((kpi) => (
                  <div key={kpi.id} className={`qhse-kpi-card status-${kpi.status}`}>
                    <div className="qhse-kpi-top">
                      <span className="qhse-kpi-label">{kpi.label}</span>
                      <span className={`qhse-kpi-pill ${kpi.status}`}>{kpi.status.toUpperCase()}</span>
                    </div>
                    <div className="qhse-kpi-val">{kpi.value}</div>
                    <div className="flex justify-between gap-2">
                      <span className="qhse-kpi-sub">{kpi.sub}</span>
                      <span className="qhse-kpi-change">{kpi.change}</span>
                    </div>
                  </div>
                ))}
              </section>
            </>
          ) : null}

          {/* Main Content Area: Module Navigation + Active Module Tables */}
          <main className="min-w-0 shrink-0">
            {/* Module Workspace Content */}
            <section>
              {currentModule?.id === INBOX_MODULE.id ? (
                <LiveInboxScreen />
              ) : currentModule?.id === REPORTS_MODULE.id ? (
                <DepartmentReportsScreen />
              ) : currentModule?.id === PROFILE_MODULE.id ? (
                <div className="qhse-profile-host">
                  <QhseRankProfilePage
                    portalName={profileMeta.portalName}
                    loginRole={profileMeta.loginRole}
                    accessLevel={profileMeta.accessLevel}
                    chips={profileMeta.chips}
                    stats={profileStats}
                  />
                </div>
              ) : currentModule ? (
                <div className="qhse-module-section">
                  {/* Module Header Bar */}
                  <div className="qhse-module-header">
                    <div className="qhse-module-title-box">
                      <div
                        className="rounded-lg p-2"
                        style={{ backgroundColor: `${currentSpec.colorTone}22`, color: currentSpec.colorTone }}
                      >
                        {renderIcon(currentModule.icon, 'w-5 h-5')}
                      </div>
                      <div>
                        <h2>{currentModule.name}</h2>
                        <p className="qhse-kpi-sub">
                          Authorized view for {currentSpec.title} &middot; Real-time fleet synchronization
                        </p>
                      </div>
                    </div>

                    {/* Search & Actions */}
                    <div className="qhse-toolbar-filters">
                      <div className="qhse-search-box">
                        <Search className="w-4 h-4 shrink-0" />
                        <input
                          type="text"
                          placeholder={`Search ${currentModule.name.toLowerCase()}...`}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="qhse-search-input"
                        />
                        {searchQuery && (
                          <button onClick={() => setSearchQuery('')}>
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Sub-Tabs Row */}
                  {currentModule.tabs && currentModule.tabs.length > 0 && (
                    <div className="qhse-tabs-wrap">
                      {currentModule.tabs.map((tab) => {
                        const isTabActive = tab === activeTab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            className={`qhse-tab-btn ${isTabActive ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                          >
                            {tab}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Data Table */}
                  <div className="qhse-table-responsive">
                    <table className="qhse-data-table">
                      <thead>
                        <tr>
                          {currentModule.tableColumns.map((col, idx) => (
                            <th key={idx}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTableData.length > 0 ? (
                          filteredTableData.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="font-semibold text-sky-400">{row.col1}</td>
                              <td className="font-medium">{row.col2}</td>
                              <td>{row.col3}</td>
                              <td>
                                <span
                                  className={`qhse-status-tag info tag-${String(row.col4 || '')
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]/g, '-')}`}
                                >
                                  {row.col4}
                                </span>
                              </td>
                              <td>{row.col5}</td>
                              <td className="text-slate-400 text-xs">{row.col6}</td>
                              <td>
                                <button
                                  type="button"
                                  className="qhse-table-action-btn whitespace-nowrap"
                                  onClick={() => handleRowAction(row, row.col7 || 'View')}
                                >
                                  <span>{row.col7 || 'View'}</span>
                                  <ChevronRight className="w-3.5 h-3.5 inline ml-1" />
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={currentModule.tableColumns.length} className="text-center">
                              <AlertCircle className="w-8 h-8 mx-auto text-slate-500 mb-2" />
                              <p>No records found matching "{searchQuery || selectedVessel}"</p>
                              <span className="text-xs text-slate-400">
                                Try adjusting your search criteria or fleet scope filter
                              </span>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Table Footer */}
                  <div className="qhse-table-toolbar">
                    <div className="text-xs text-slate-400">
                      Showing <strong>{filteredTableData.length}</strong> of <strong>{currentModule.tableData.length}</strong>{' '}
                      entries &middot; Synchronized with DexCentral Cloud
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="qhse-table-action-btn inline-flex items-center gap-1"
                        onClick={() => showToast('Report data refreshed with latest vessel logs')}
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Refresh</span>
                      </button>
                      <button
                        type="button"
                        className="qhse-table-action-btn inline-flex items-center gap-1"
                        onClick={() => showToast('Exported CSV record to your downloads folder')}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="qhse-module-section p-8 text-center text-slate-400">No module selected.</div>
              )}
            </section>
          </main>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: REPORT INCIDENT / NEAR MISS                                      */}
      {/* ========================================================================= */}
      {activeModal === 'incident' && (
        <div className="qhse-modal-overlay">
          <div className="qhse-modal-box">
            <div className="qhse-modal-header">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <h3>Log Safety Incident / Near-Miss Report</h3>
              </div>
              <button className="qhse-modal-close-btn" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setActiveModal(null);
                showToast('Incident logged successfully and dispatched to DPA & Safety Manager.');
              }}
              className="qhse-modal-body"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="qhse-form-group">
                  <label>Vessel Affected</label>
                  <select className="qhse-form-input" required defaultValue="MV Pacific Star">
                    <VesselOptionList />
                  </select>
                </div>
                <div className="qhse-form-group">
                  <label>Event Date & Time (UTC)</label>
                  <input
                    className="qhse-form-input"
                    type="datetime-local"
                    required
                    defaultValue={new Date().toISOString().slice(0, 16)}
                  />
                </div>
                <div className="qhse-form-group">
                  <label>Severity Category</label>
                  <select className="qhse-form-input" required defaultValue="Medium">
                    <option value="Low">Low (First Aid / Minor Property)</option>
                    <option value="Medium">Medium (Near Miss / Restricted Work)</option>
                    <option value="High">High (Lost Time Injury / Hull Damage)</option>
                    <option value="Critical">Critical (Pollution / Major Equipment Failure)</option>
                  </select>
                </div>
                <div className="qhse-form-group">
                  <label>Location on Vessel</label>
                  <input
                    className="qhse-form-input"
                    type="text"
                    placeholder="e.g. Engine Room 2nd Deck, Mooring Station Aft"
                    required
                    defaultValue="Main Deck Mooring Winch #2"
                  />
                </div>
              </div>

              <div className="qhse-form-group">
                <label>Incident Summary & Title</label>
                <input
                  className="qhse-form-input"
                  type="text"
                  placeholder="Brief descriptive summary"
                  required
                  defaultValue="Hydraulic line pressure drop during mooring operation"
                />
              </div>

              <div className="qhse-form-group">
                <label>Detailed Description of Event & Immediate Actions Taken</label>
                <textarea
                  className="qhse-form-input"
                  rows="4"
                  placeholder="Describe exact sequence of events, personnel involved, and containment actions..."
                  required
                  defaultValue="During unmooring operations, an unexpected pressure drop occurred on winch #2. The operation was immediately halted and area cordoned off. No personnel were injured. Hydraulic isolation valves shut."
                />
              </div>

              <div className="qhse-form-group">
                <label>Designated Investigator / Coordinator</label>
                <input className="qhse-form-input" type="text" defaultValue="Safety Superintendent / Master" />
              </div>

              <div className="qhse-modal-footer">
                <button type="button" className="qhse-btn-cancel" onClick={() => setActiveModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="qhse-btn-submit">
                  Submit & Notify Safety Team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: LOG EMERGENCY DRILL                                              */}
      {/* ========================================================================= */}
      {activeModal === 'drill' && (
        <div className="qhse-modal-overlay">
          <div className="qhse-modal-box">
            <div className="qhse-modal-header">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-400" />
                <h3>Record Fleet Emergency Drill</h3>
              </div>
              <button className="qhse-modal-close-btn" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setActiveModal(null);
                showToast('Drill recorded and added to Fleet Drill Matrix compliance tracker.');
              }}
              className="qhse-modal-body"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="qhse-form-group">
                  <label>Vessel</label>
                  <select className="qhse-form-input" required defaultValue="MT Oceanic Pride">
                    <VesselOptionList />
                  </select>
                </div>
                <div className="qhse-form-group">
                  <label>Drill Category</label>
                  <select className="qhse-form-input" required defaultValue="Abandon Ship">
                    <option value="Abandon Ship">Abandon Ship Drill</option>
                    <option value="Fire Drill">Fire in Engine Room / Cargo Area</option>
                    <option value="Enclosed Space">Enclosed Space Entry & Rescue</option>
                    <option value="SOPEP">SOPEP / Oil Spill Response</option>
                    <option value="Steering Gear">Emergency Steering Gear Failure</option>
                    <option value="Man Overboard">Man Overboard (MOB) Rescue</option>
                    <option value="ISPS Security">ISPS Code Security Drill</option>
                  </select>
                </div>
                <div className="qhse-form-group">
                  <label>Muster & Evacuation Time</label>
                  <input
                    className="qhse-form-input"
                    type="text"
                    placeholder="e.g. 7 minutes 30 seconds"
                    required
                    defaultValue="8 minutes"
                  />
                </div>
                <div className="qhse-form-group">
                  <label>Master's Overall Score (Out of 100)</label>
                  <input className="qhse-form-input" type="number" min="50" max="100" required defaultValue="96" />
                </div>
              </div>

              <div className="qhse-form-group">
                <label>Equipment Tested</label>
                <input
                  className="qhse-form-input"
                  type="text"
                  placeholder="e.g. Lifeboat engine started, emergency fire pump tested"
                  required
                  defaultValue="Port lifeboat lowered to water level, engine run forward and reverse, VHF sets tested."
                />
              </div>

              <div className="qhse-form-group">
                <label>Debriefing Notes & Improvements Identified</label>
                <textarea
                  className="qhse-form-input"
                  rows="3"
                  defaultValue="All 21 crew mustered with lifejackets and immersion suits within 6 minutes. Headcount verified. Drill concluded with satisfactory debrief on thermal protection."
                />
              </div>

              <div className="qhse-modal-footer">
                <button type="button" className="qhse-btn-cancel" onClick={() => setActiveModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="qhse-btn-submit">
                  Confirm & Archive Drill Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: RECORD PSC / VETTING AUDIT                                       */}
      {/* ========================================================================= */}
      {activeModal === 'inspection' && (
        <div className="qhse-modal-overlay">
          <div className="qhse-modal-box">
            <div className="qhse-modal-header">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-400" />
                <h3>Record Port State Control (PSC) or Vetting Audit</h3>
              </div>
              <button className="qhse-modal-close-btn" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setActiveModal(null);
                showToast('Inspection report filed. PSC coordinator and Vetting team notified.');
              }}
              className="qhse-modal-body"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="qhse-form-group">
                  <label>Vessel</label>
                  <select className="qhse-form-input" required defaultValue="MV Crystal Bay">
                    <VesselOptionList />
                  </select>
                </div>
                <div className="qhse-form-group">
                  <label>Inspection Regime</label>
                  <select className="qhse-form-input" required defaultValue="Paris MoU">
                    <option value="Paris MoU">Paris MoU (Europe)</option>
                    <option value="Tokyo MoU">Tokyo MoU (Asia Pacific)</option>
                    <option value="USCG">United States Coast Guard (USCG)</option>
                    <option value="AMSA">AMSA (Australia)</option>
                    <option value="SIRE 2.0">OCIMF SIRE 2.0 Vetting</option>
                    <option value="RightShip RISQ">RightShip RISQ Audit</option>
                    <option value="Flag State">Flag State Annual Safety Inspection</option>
                  </select>
                </div>
                <div className="qhse-form-group">
                  <label>Inspection Port</label>
                  <input
                    className="qhse-form-input"
                    type="text"
                    placeholder="e.g. Rotterdam, Singapore, Houston"
                    required
                    defaultValue="Port of Rotterdam"
                  />
                </div>
                <div className="qhse-form-group">
                  <label>Deficiencies Count</label>
                  <input className="qhse-form-input" type="number" min="0" max="20" required defaultValue="0" />
                </div>
              </div>

              <div className="qhse-form-group">
                <label>Inspection Outcome</label>
                <select className="qhse-form-input" required defaultValue="Clean Inspection (Nil Deficiency)">
                  <option value="Clean Inspection (Nil Deficiency)">Clean Inspection (Nil Deficiency) — Zero Code</option>
                  <option value="Code 17">Action Code 17 (Rectified Prior Departure)</option>
                  <option value="Code 16">Action Code 16 (Rectify within 14 Days)</option>
                  <option value="Detention">Action Code 30 (Detention - High Risk)</option>
                </select>
              </div>

              <div className="qhse-form-group">
                <label>Inspector Findings / Auditor Remarks</label>
                <textarea
                  className="qhse-form-input"
                  rows="3"
                  defaultValue="Full verification of certificates, LSA/FFA equipment, ECDIS backup arrangements and oily water separator test performed with satisfactory result."
                />
              </div>

              <div className="qhse-modal-footer">
                <button type="button" className="qhse-btn-cancel" onClick={() => setActiveModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="qhse-btn-submit">
                  Save Inspection Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: ISSUE SAFETY CIRCULAR / BULLETIN                                */}
      {/* ========================================================================= */}
      {activeModal === 'bulletin' && (
        <div className="qhse-modal-overlay">
          <div className="qhse-modal-box">
            <div className="qhse-modal-header">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                <h3>Broadcast Fleet Safety Circular</h3>
              </div>
              <button className="qhse-modal-close-btn" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setActiveModal(null);
                showToast('Safety Circular broadcasted to all 24 fleet vessels. Sign-off tracking active.');
              }}
              className="qhse-modal-body"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="qhse-form-group">
                  <label>Circular Reference #</label>
                  <input className="qhse-form-input" type="text" required defaultValue="SB-2026-06" />
                </div>
                <div className="qhse-form-group">
                  <label>Priority Level</label>
                  <select className="qhse-form-input" required defaultValue="Urgent">
                    <option value="Normal">Normal Advisory</option>
                    <option value="Urgent">Urgent - Mandatory Drill / Check</option>
                    <option value="Critical">Immediate Fleet Action Required</option>
                  </select>
                </div>
              </div>

              <div className="qhse-form-group">
                <label>Circular Topic / Subject</label>
                <input
                  className="qhse-form-input"
                  type="text"
                  placeholder="Title"
                  required
                  defaultValue="Enclosed Space Atmosphere Verification & Multi-Gas Meter Testing"
                />
              </div>

              <div className="qhse-form-group">
                <label>Mandatory Instructions for Masters & Chief Engineers</label>
                <textarea
                  className="qhse-form-input"
                  rows="4"
                  required
                  defaultValue="Effective immediately, all gas detector bump tests must be recorded with serial number verification. Entry permits must include 30-minute interval logging. Master countersignature mandatory."
                />
              </div>

              <div className="qhse-modal-footer">
                <button type="button" className="qhse-btn-cancel" onClick={() => setActiveModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="qhse-btn-submit">
                  Dispatch Broadcast to Fleet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 5: VIEW ROW DETAILS                                                */}
      {/* ========================================================================= */}
      {activeModal === 'view-row' && selectedRowData && (
        <div className="qhse-modal-overlay">
          <div className="qhse-modal-box">
            <div className="qhse-modal-header">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-sky-400" />
                <h3>Record Details: {selectedRowData.row.col1}</h3>
              </div>
              <button className="qhse-modal-close-btn" onClick={() => setActiveModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="qhse-modal-body">
              <div className="grid gap-4 sm:grid-cols-2">
                {Object.entries(selectedRowData.row).map(([key, value], idx) => {
                  const colName = currentModule?.tableColumns[idx] || key;
                  return (
                    <div key={key} className="flex flex-col">
                      <span className="qhse-form-label">{colName}</span>
                      <span className="text-sm">{value}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 p-4 rounded bg-slate-800/50 border border-slate-700/60 text-xs text-slate-300">
                <div className="font-semibold text-slate-200 mb-1">Audit Trail & Compliance Verification:</div>
                <div>Status: Verified by QHSE Department Shore Management. Logged in DexCentral Electronic Record System.</div>
              </div>
            </div>
            <div className="qhse-modal-footer">
              <button type="button" className="qhse-btn-cancel" onClick={() => setActiveModal(null)}>
                Close
              </button>
              <button
                type="button"
                className="qhse-btn-submit"
                onClick={() => {
                  setActiveModal(null);
                  showToast(`Action "${selectedRowData.actionName}" executed successfully.`);
                }}
              >
                Execute Action ({selectedRowData.actionName})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QhsePortal;
