import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { bindCustomSelectMenuScroll } from '../../../utils/customSelectMenuScroll';
import { createPortal } from 'react-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { RankScreenRoutes, useRankModuleNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID } from './portals/routes';
import toast from 'react-hot-toast';
import { useTypingWarning } from '../shared/unsavedForms';
import {
  ChevronLeft, ChevronRight, Search, Bell, Settings,
  Anchor, Ship, Fuel, BarChart2, FileText, Eye, ShoppingCart,
  DollarSign, BookOpen, ClipboardCheck, AlertOctagon, Wrench,
  AlertTriangle, Layers, Activity, Package, HardHat, X, Cog, Inbox, ClipboardList, Banknote, Timer,
} from 'lucide-react';
import './TechDirectorPortal.css';
import LiveInboxScreen from '../../../features/inbox/LiveInboxScreen';
import { MANAGEMENT_SCREENS } from '../../../features/management';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import UnifiedProfileCard from '../../../components/UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../../../components/buildRankProfileInfoCards';
import { api } from '../../../utils/api';
import {
  VESSELS,
  CONTENT_MAP,
  ComingSoon,
  ViewBanner,
  ApproveBanner,
} from './shared/TechDirectorPortalContent';
import { CreateJobOrderButton, ReportNewDefectButton } from '../tech-superintendent/shared/TechSuperintendentPortalContent';

// ────────────────────────────────────────────────
// MODULES — Tech Director (Level 1)
// ────────────────────────────────────────────────
const MODULES = [
  { section: 'Management Hierarchy', id: 'td-portal', name: 'Tech Director Portal', icon: <Anchor size={14} />, access: 'FULL',
    tabs: ['Fleet Technical Overview', 'CAPEX Dashboard', 'Class Calendar', 'KPI Reports'] },
  { section: 'Management Hierarchy', id: 'inbox', name: 'Live Inbox', icon: <Inbox size={14} />, access: 'FULL', tabs: [] },
  { section: 'Management Hierarchy', id: 'dept-reports', name: 'Department Reports', icon: <ClipboardList size={14} />, access: 'FULL', tabs: [] },
  { section: 'Management Hierarchy', id: 'spend-requests', name: 'Spending Requests', icon: <Banknote size={14} />, access: 'FULL', tabs: [] },
  { section: 'Management Hierarchy', id: 'off-hire', name: 'Off-hire & Delays', icon: <Timer size={14} />, access: 'FULL', tabs: [] },
  { section: 'Management Hierarchy', id: 'ce-portal', name: 'Chief Engineer Portal', icon: <Eye size={14} />, access: 'VIEW',
    tabs: ['Engine Room PMS', 'Lube Oil Records', 'Bunker ROB', 'Machinery Defects'] },

  { section: 'Planned Maintenance (PMS)', id: 'pms-dash', name: 'PMS Dashboard', icon: <Activity size={14} />, access: 'FULL',
    tabs: ['Due Jobs', 'Overdue', 'Completed', 'Class Items'] },
  { section: 'Planned Maintenance (PMS)', id: 'job-orders', name: 'Job Orders', icon: <Wrench size={14} />, access: 'FULL',
    tabs: ['Active Jobs', 'History', 'Workshop'] },
  { section: 'Planned Maintenance (PMS)', id: 'defect-reports', name: 'Defect Reports', icon: <AlertTriangle size={14} />, access: 'FULL',
    tabs: ['Open Defects', 'In Progress', 'Closed', 'Statistics'] },
  { section: 'Planned Maintenance (PMS)', id: 'comp-lib', name: 'Component Library', icon: <Package size={14} />, access: 'FULL',
    tabs: ['Equipment', 'Components', 'Manuals', 'Drawings'] },

  { section: 'Dry Dock & Repairs', id: 'drydock', name: 'Dry Dock Planner', icon: <Ship size={14} />, access: 'FULL',
    tabs: ['Schedule', 'Specification', 'Yard Selection', 'Progress Tracker'] },
  { section: 'Dry Dock & Repairs', id: 'repair-orders', name: 'Repair Orders', icon: <HardHat size={14} />, access: 'FULL',
    tabs: ['Active Repairs', 'Quotations', 'Approval', 'Completion Reports'] },
  { section: 'Dry Dock & Repairs', id: 'class-surveys', name: 'Class & Surveys', icon: <ClipboardCheck size={14} />, access: 'FULL',
    tabs: ['Survey Schedule', 'Certificates', 'Class Conditions', 'Flag State'] },

  { section: 'Fleet Operations', id: 'voyage', name: 'Voyage Management', icon: <Ship size={14} />, access: 'VIEW',
    tabs: ['Voyage Orders', 'Charter Party', 'Port Schedule', 'Stowage Plan'] },
  { section: 'Fleet Operations', id: 'bunker', name: 'Bunker Management', icon: <Fuel size={14} />, access: 'VIEW',
    tabs: ['ROB', 'Bunker Orders', 'Quality Reports', 'Consumption'] },
  { section: 'Fleet Operations', id: 'port-ops', name: 'Port Operations', icon: <Anchor size={14} />, access: 'VIEW',
    tabs: ['Pre-Arrival', 'Agent Instructions', 'Cargo Operations', 'Departure'] },
  { section: 'Fleet Operations', id: 'noon', name: 'Noon Reports', icon: <Activity size={14} />, access: 'VIEW',
    tabs: ['Daily Noon', 'Weather', 'ETA Tracking', 'Cargo Status'] },

  { section: 'Technical Procurement', id: 'purch-req', name: 'Purchase Requisitions', icon: <ShoppingCart size={14} />, access: 'APPROVE',
    tabs: ['My Requisitions', 'Pending Approval', 'Approved', 'Rejected'] },
  { section: 'Technical Procurement', id: 'purch-ord', name: 'Purchase Orders', icon: <Package size={14} />, access: 'FULL',
    tabs: ['Active POs', 'Delivery Tracking', 'Invoices', 'Vendor Evaluation'] },
  { section: 'Technical Procurement', id: 'spares', name: 'Spares & Inventory', icon: <Layers size={14} />, access: 'VIEW',
    tabs: ['Stock Levels', 'Requisitions', 'Receipts', 'Transfers'] },

  { section: 'Technical Budget', id: 'budget-ov', name: 'Budget Overview', icon: <DollarSign size={14} />, access: 'FULL',
    tabs: ['OPEX', 'CAPEX', 'Actuals vs Budget', 'Variance Analysis'] },
  { section: 'Technical Budget', id: 'opex', name: 'OPEX Management', icon: <BarChart2 size={14} />, access: 'FULL',
    tabs: ['Running Costs', 'Repair Costs', 'Spares Costs', 'Lubes'] },
  { section: 'Technical Budget', id: 'capex', name: 'CAPEX Management', icon: <DollarSign size={14} />, access: 'FULL',
    tabs: ['Projects', 'Major Repairs', 'Dry Dock Budget', 'Approvals'] },

  { section: 'Vessel Technical Files', id: 'vsl-part', name: 'Vessel Particulars', icon: <Ship size={14} />, access: 'FULL',
    tabs: ['General Info', 'Drawings', 'Manuals', 'Class Docs', 'Certificates'] },
  { section: 'Vessel Technical Files', id: 'tech-docs', name: 'Technical Documents', icon: <BookOpen size={14} />, access: 'FULL',
    tabs: ['ISM Docs', 'SMS Manuals', 'Drawings', 'Circulars'] },
  { section: 'Vessel Technical Files', id: 'env-rec', name: 'Environmental Records', icon: <Layers size={14} />, access: 'FULL',
    tabs: ['ORB', 'GRB', 'CII Records', 'SEEMP', 'MARPOL'] },

  { section: 'Inspections & Audits', id: 'inspections', name: 'Inspections', icon: <Search size={14} />, access: 'FULL',
    tabs: ['PSC', 'Flag State', 'Vetting', 'Internal', 'Condition Survey'] },
  { section: 'Inspections & Audits', id: 'audit-mgmt', name: 'Audit Management', icon: <ClipboardCheck size={14} />, access: 'FULL',
    tabs: ['ISM Audits', 'Findings', 'CAP', 'Close-Out'] },
  { section: 'Inspections & Audits', id: 'ncrs', name: 'Non-Conformities', icon: <AlertOctagon size={14} />, access: 'FULL',
    tabs: ['Open NCRs', 'Closed NCRs', 'Root Cause', 'Corrective Actions'] },

  { section: 'Reports & Analytics', id: 'tech-reports', name: 'Technical Reports', icon: <FileText size={14} />, access: 'FULL',
    tabs: ['Fleet Tech Summary', 'PMS Reports', 'Defect Analysis', 'KPI Dashboard'] },
  { section: 'Reports & Analytics', id: 'analytics', name: 'Analytics', icon: <BarChart2 size={14} />, access: 'FULL',
    tabs: ['Fleet Performance', 'OPEX Trends', 'Downtime Analysis', 'CII Analytics'] },
];

const TD_VIEW_STORAGE_KEY = 'DexCentral_td_portal_view';

const readStoredTdView = () => {
  try {
    const raw = sessionStorage.getItem(TD_VIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const moduleIdx = Number(parsed?.moduleIdx);
    const tabIdx = Number(parsed?.tabIdx);
    if (!Number.isInteger(moduleIdx) || moduleIdx < 0 || moduleIdx >= MODULES.length) return null;
    const maxTab = Math.max(0, (MODULES[moduleIdx].tabs?.length || 1) - 1);
    return {
      moduleIdx,
      tabIdx: Number.isInteger(tabIdx) ? Math.min(Math.max(0, tabIdx), maxTab) : 0,
      showProfile: Boolean(parsed?.showProfile),
      sidebarCollapsed: Boolean(parsed?.sidebarCollapsed),
    };
  } catch {
    return null;
  }
};

const TD_NOTIFICATIONS_SEED = [
  { id: 1, title: 'PR-2026-0847 pending approval', desc: 'ME Cylinder Liner $28,500 — within TD authority.', time: '20 min ago', tone: 'warn', read: false },
  { id: 2, title: 'CAPEX-0034 needs recommendation', desc: 'BWTS $420K — requires MD approval path.', time: '1 hr ago', tone: 'info', read: false },
  { id: 3, title: 'Overdue PMS fleet-wide', desc: '37 overdue jobs across fleet (+8 MoM).', time: '3 hrs ago', tone: 'err', read: false },
  { id: 4, title: 'Open NCRs escalate risk', desc: '6 open NCRs — 2 overdue close-out.', time: '5 hrs ago', tone: 'err', read: false },
  { id: 5, title: 'Class survey Jun 18', desc: 'Annual Survey — MV Pacific Dawn (DNV GL).', time: 'Yesterday', tone: 'ok', read: true },
  { id: 6, title: 'PMS compliance 94.2%', desc: '+1.8% from Q1 across fleet.', time: '2 days ago', tone: 'ok', read: true },
];

// ────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────
function TechDirectorPortalShell() {
  useTypingWarning();
  const { user, logout, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const initialView = useMemo(() => readStoredTdView(), []);
  const [tabIdx, setTabIdx] = useState(() => initialView?.tabIdx ?? 0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => initialView?.sidebarCollapsed ?? false);
  const { showProfile, moduleIdx, handleNavigate: goModule, openProfile } = useRankModuleNav({
    modules: MODULES,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(TD_NOTIFICATIONS_SEED);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const notifWrapRef = useRef(null);
  const searchInputRef = useRef(null);

  const displayName = user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Tech Director';
  const displayRole = user?.staffDesignation || user?.designation || 'Tech Director';
  const displayInitials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('') || 'TD';
  const statusActive = user?.isActive !== false;
  const profileImageUrl = user?.profileImageUrl || '';
  const profileBannerUrl = user?.profileBannerUrl || '';
  const notifUnread = notifications.filter((n) => !n.read).length;

  const handleNavigate = useCallback((idx) => {
    if (!MODULES[idx]) return;
    setSearchOpen(false);
    setNotifOpen(false);
    setTabIdx(0);
    goModule(idx);
  }, [goModule]);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        TD_VIEW_STORAGE_KEY,
        JSON.stringify({ moduleIdx, tabIdx, showProfile, sidebarCollapsed })
      );
    } catch {
      /* ignore */
    }
  }, [moduleIdx, tabIdx, showProfile, sidebarCollapsed]);

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(TD_VIEW_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    logout();
    navigate('/client/login?portal=technical&role=tech-director', { replace: true });
  };

  const formatDate = (value) => {
    if (!value) return '—';
    try {
      return new Date(value).toLocaleString();
    } catch {
      return '—';
    }
  };

  const validateImageFile = (file) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return false;
    }
    return true;
  };

  const uploadAsset = async (endpoint, fieldName, file, successMessage, setUploading) => {
    if (!file || !validateImageFile(file)) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append(fieldName, file);
      const res = await api.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const updated = res.data?.user || res.data;
      if (updated) {
        setUser?.((prev) => ({ ...(prev || {}), ...updated }));
      }
      toast.success(successMessage);
      if (typeof checkAuthStatus === 'function') await checkAuthStatus();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (!notifOpen) return undefined;
    const onDown = (e) => {
      if (notifWrapRef.current && !notifWrapRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [notifOpen]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    const t = setTimeout(() => searchInputRef.current?.focus(), 50);
    const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [searchOpen]);

  // Custom dropdowns — same pattern as Tech Superintendent / Ops Manager portal
  useEffect(() => {
    const createdShells = [];

    const closeAllSelectMenus = () => {
      document.querySelectorAll('.om-portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
      });
    };

    const enhanceSelect = (select) => {
      if (!select || select.multiple || select.dataset.omSelectEnhanced === 'true') return;

      const existingShell = select.nextElementSibling;
      if (existingShell?.classList?.contains('om-portal-select-shell')) {
        existingShell.remove();
      }

      select.dataset.omSelectEnhanced = 'true';
      select.classList.add('native-select-hidden');

      const inFilterBar = !!select.closest('.filter-bar');
      const shell = document.createElement('div');
      shell.className = `om-portal-select-shell ${inFilterBar ? 'compact' : 'field'}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'om-portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'om-portal-select-trigger-label';
      triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'om-portal-select-trigger-icon';
      triggerIcon.textContent = '▾';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'om-portal-select-menu';
      bindCustomSelectMenuScroll(menu);

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `om-portal-select-option${option.selected ? ' selected' : ''}`;
        optionButton.textContent = option.text;
        optionButton.disabled = option.disabled;

        optionButton.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((nativeOption) => {
            nativeOption.selected = nativeOption.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.om-portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionButton.classList.add('selected');
          shell.classList.remove('open');
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionButton);
      });

      shell.appendChild(menu);
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!isOpen) shell.classList.add('open');
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    };

    const enhanceAll = () => {
      const scopes = [
        document.querySelector('.td-portal-wrapper'),
        ...document.querySelectorAll('.om-form-modal, .rv-panel'),
      ].filter(Boolean);
      scopes.forEach((root) => {
        root.querySelectorAll('select').forEach(enhanceSelect);
      });
    };

    enhanceAll();

    let enhanceTimer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(enhanceTimer);
      enhanceTimer = setTimeout(enhanceAll, 40);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const handleDocumentClick = (event) => {
      if (!event.target.closest('.om-portal-select-shell')) closeAllSelectMenus();
    };
    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      clearTimeout(enhanceTimer);
      observer.disconnect();
      document.removeEventListener('mousedown', handleDocumentClick);
      createdShells.forEach((shell) => shell.remove());
      document.querySelectorAll(
        '.td-portal-wrapper select.native-select-hidden, .om-form-modal select.native-select-hidden, .rv-panel select.native-select-hidden'
      ).forEach((select) => {
        select.classList.remove('native-select-hidden');
        delete select.dataset.omSelectEnhanced;
      });
    };
  }, [moduleIdx, tabIdx]);

  const searchResults = useMemo(() => {
    const clickable = MODULES.map((m, idx) => ({ ...m, idx }));
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        modules: clickable.slice(0, 8),
        vessels: VESSELS.slice(0, 4),
      };
    }
    return {
      modules: clickable
        .filter((m) => m.name.toLowerCase().includes(q) || m.section.toLowerCase().includes(q) || m.tabs.some((t) => t.toLowerCase().includes(q)))
        .slice(0, 12),
      vessels: VESSELS.filter((v) =>
        v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q) || v.imo.includes(q)
      ).slice(0, 8),
    };
  }, [searchQuery]);

  const mod = MODULES[moduleIdx];
  const ManagementScreen = MANAGEMENT_SCREENS[mod.id];
  const activeTab = mod.tabs[tabIdx];
  const TabContent = CONTENT_MAP[mod.id]?.[activeTab];

  const sections = [];
  let lastSec = null;
  MODULES.forEach((m, i) => {
    if (m.section !== lastSec) {
      sections.push({ section: m.section, items: [] });
      lastSec = m.section;
    }
    sections[sections.length - 1].items.push({ ...m, idx: i });
  });

  const badgeCls = (access) => {
    if (access === 'FULL') return 'badge-full';
    if (access === 'APPROVE') return 'badge-appr';
    return 'badge-view';
  };
  const badgeLabel = (access) => {
    if (access === 'FULL') return 'FULL';
    if (access === 'APPROVE') return 'APPR';
    return 'VIEW';
  };

  const accessLabel = mod.access === 'FULL'
    ? 'Full Access — Create, Edit, Review, Approve, Close/Escalate'
    : mod.access === 'APPROVE'
    ? 'Approve Access — View, Approve/Reject, Escalate'
    : 'View Only — Read access for coordination';

  const profileStats = [
    { label: 'Fleet Size', value: '24', icon: 'fa-solid fa-ship' },
    { label: 'Open Defects', value: '52', icon: 'fa-solid fa-triangle-exclamation' },
    { label: 'PMS Compliance', value: '94.2%', icon: 'fa-solid fa-clipboard-check' },
  ];
  const profileInfoCards = buildRankProfileInfoCards({
    user,
    displayName,
    displayRole,
    portalName: 'Tech Director',
    loginRole: 'tech-director',
    accessLevel: 'Technical',
    departmentDefault: 'Technical',
  });

  return (
    <div className="td-portal-wrapper portal-shell">
      <nav id="sb" className={sidebarCollapsed ? 'collapsed' : ''}>
        <button
          type="button"
          className="sb-toggle"
          onClick={() => setSidebarCollapsed((p) => !p)}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          {sidebarCollapsed ? <ChevronRight size={10} strokeWidth={2.2} /> : <ChevronLeft size={10} strokeWidth={2.2} />}
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle="Tech Director Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content">
          {sections.map((sec) => (
            <React.Fragment key={sec.section}>
              {!sidebarCollapsed && <div className="sbl">{sec.section}</div>}
              {sec.items.map((item) => (
                <div
                  key={item.idx}
                  className={`ni${item.idx === moduleIdx ? ' active' : ''}`}
                  onClick={() => handleNavigate(item.idx)}
                  title={sidebarCollapsed ? item.name : ''}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleNavigate(item.idx);
                    }
                  }}
                >
                  <span className="ni-icon">{item.icon}</span>
                  <span className="ni-label">{item.name}</span>
                  {!sidebarCollapsed && (
                    <span className={`ni-badge ${badgeCls(item.access)}`}>{badgeLabel(item.access)}</span>
                  )}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" title="Open profile" onClick={openProfile}>
            <div className="user-ava">
              {profileImageUrl
                ? <img src={profileImageUrl} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                : displayInitials}
            </div>
            {!sidebarCollapsed && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur"><Cog size={11} /> {displayRole}</div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </nav>

      <div id="main">
        <div id="topbar">
          <div id="pg-title">
            <Anchor size={16} style={{ color: 'var(--brand-light)' }} />
            <span>DexCentral — Tech Director Portal</span>
          </div>
          <span className="topbar-badge">TECHNICAL DIRECTOR</span>

          <button
            type="button"
            className={`topbar-ic${searchOpen ? ' active' : ''}`}
            title="Search"
            aria-label="Search"
            onClick={() => { setNotifOpen(false); setSearchOpen(true); }}
          >
            <Search size={15} />
          </button>

          <div className="om-notif-wrap" ref={notifWrapRef}>
            <button
              type="button"
              className={`topbar-ic${notifOpen ? ' active' : ''}`}
              title="Notifications"
              aria-label="Notifications"
              aria-expanded={notifOpen}
              onClick={() => { setSearchOpen(false); setNotifOpen((p) => !p); }}
            >
              <Bell size={15} />
              {notifUnread > 0 && (
                <span className="om-notif-badge">{notifUnread > 99 ? '99+' : notifUnread}</span>
              )}
            </button>
            {notifOpen && (
              <div className="om-notif-panel" role="dialog" aria-label="Notifications">
                <div className="om-notif-panel__head">
                  <div className="om-notif-panel__head-title">
                    <Bell size={14} />
                    <span>Notifications</span>
                    {notifUnread > 0 && <span className="om-notif-panel__count">{notifUnread} new</span>}
                  </div>
                  <button type="button" className="om-notif-panel__close" aria-label="Close" onClick={() => setNotifOpen(false)}>×</button>
                </div>
                <div className="om-notif-panel__body">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`om-notif-item om-notif-item--${n.tone}${n.read ? ' is-read' : ''}`}
                      onClick={() => setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                    >
                      <span className={`om-notif-item__dot om-notif-item__dot--${n.tone}`} />
                      <span className="om-notif-item__text">
                        <span className="om-notif-item__title">{n.title}</span>
                        <span className="om-notif-item__desc">{n.desc}</span>
                        <span className="om-notif-item__time">{n.time}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="om-notif-panel__foot">
                  <button
                    type="button"
                    className="om-notif-panel__btn om-notif-panel__btn--secondary"
                    onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                  >
                    Mark all read
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="topbar-ic"
            title="Settings"
            aria-label="Settings"
            onClick={() => handleNavigate(MODULES.findIndex((m) => m.id === 'settings'))}
          >
            <Settings size={15} />
          </button>

          <button
            type="button"
            className="topbar-avatar"
            title="Open profile"
            aria-label="Open profile"
            onClick={openProfile}
          >
            {profileImageUrl
              ? <img src={profileImageUrl} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              : displayInitials}
          </button>
        </div>

        <div id="content">
          {showProfile ? (
            <div className="om-profile-view">
              <div className="bc">
                <a onClick={() => handleNavigate(0)}>Tech Director</a>
                <span>›</span>
                My Profile
              </div>
              <UnifiedProfileCard
                displayName={displayName}
                roleLabel={displayRole}
                subtitle={rankProfileSubtitle('Tech Director', 'Technical')}
                statusActive={statusActive}
                chips={['Technical', 'Tech Director']}
                profileImageUrl={profileImageUrl}
                profileBannerUrl={profileBannerUrl}
                stats={profileStats}
                infoCards={profileInfoCards}
                avatarUploading={avatarUploading}
                bannerUploading={bannerUploading}
                onAvatarFileSelect={(file) => uploadAsset('/client/profile/avatar', 'avatar', file, 'Profile image updated', setAvatarUploading)}
                onBannerFileSelect={(file) => uploadAsset('/client/profile/banner', 'banner', file, 'Profile banner updated', setBannerUploading)}
                onPredefinedBannerSelect={async (bannerUrl) => {
                  try {
                    setBannerUploading(true);
                    await api.post('/client/profile/banner-predefined', { bannerUrl });
                    setUser?.((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }));
                    toast.success('Profile banner updated');
                    if (typeof checkAuthStatus === 'function') await checkAuthStatus();
                  } catch (err) {
                    toast.error(err.response?.data?.message || 'Failed to update banner');
                  } finally {
                    setBannerUploading(false);
                  }
                }}
                secondaryActionLabel="Back to Portal"
                onSecondaryAction={() => handleNavigate(0)}
              />
            </div>
          ) : mod.id === 'inbox' ? (
            <LiveInboxScreen />
          ) : ManagementScreen ? (
            <ManagementScreen />
          ) : (
            <>
              <div className="bc">
                <a onClick={() => handleNavigate(0)}>Tech Director</a>
                <span>›</span>
                {mod.section}
                <span>›</span>
                {mod.name}
              </div>

              <div className="ph">
                <div>
                  <h1>{mod.name}</h1>
                  <p>{accessLabel}</p>
                </div>
                {mod.access === 'FULL' && (
                  <div className="ph-act">
                    <button type="button" className="btn btn-o">Export</button>
                  </div>
                )}
              </div>

              {mod.access === 'VIEW' && !CONTENT_MAP[mod.id]?.[activeTab] && <ViewBanner name={mod.name} />}
              {mod.access === 'APPROVE' && !CONTENT_MAP[mod.id]?.[activeTab] && <ApproveBanner name={mod.name} />}

              <div className="tabs-row">
                <div className="tabs">
                  {mod.tabs.map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      className={`tab ${i === tabIdx ? 'active' : ''}`}
                      onClick={() => setTabIdx(i)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {mod.id === 'job-orders' && mod.access === 'FULL' && <CreateJobOrderButton />}
                {mod.id === 'defect-reports' && mod.access === 'FULL' && <ReportNewDefectButton />}
              </div>

              <div>
                {TabContent ? <TabContent /> : <ComingSoon tab={activeTab} />}
              </div>
            </>
          )}
        </div>
      </div>

      {searchOpen && createPortal(
        <div className="om-search-overlay" role="presentation" onClick={() => setSearchOpen(false)}>
          <div
            className="om-search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Search portal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="om-search-modal__head">
              <Search size={18} className="om-search-modal__icon" />
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search modules, vessels, tabs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search modules and vessels"
              />
              <button type="button" className="om-search-modal__close" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="om-search-modal__body">
              <div className="om-search-group">
                <div className="om-search-group__label">Modules</div>
                {searchResults.modules.length === 0 ? (
                  <div className="om-search-empty">No modules match</div>
                ) : searchResults.modules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="om-search-item"
                    onClick={() => { setSearchQuery(''); handleNavigate(m.idx); }}
                  >
                    <span className="om-search-item__icon">{m.icon}</span>
                    <span className="om-search-item__text">
                      <span className="om-search-item__title">{m.name}</span>
                      <span className="om-search-item__meta">{m.section} · {m.access}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="om-search-group">
                <div className="om-search-group__label">Vessels</div>
                {searchResults.vessels.length === 0 ? (
                  <div className="om-search-empty">No vessels match</div>
                ) : searchResults.vessels.map((v) => (
                  <button
                    key={v.imo}
                    type="button"
                    className="om-search-item"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                      handleNavigate(0);
                      setTabIdx(0);
                    }}
                  >
                    <span className="om-search-item__icon"><Ship size={14} /></span>
                    <span className="om-search-item__text">
                      <span className="om-search-item__title">{v.name}</span>
                      <span className="om-search-item__meta">{v.type} · IMO {v.imo}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="om-search-modal__foot">Tip: search by module name, tab, or vessel IMO</div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default function TechDirectorPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={TechDirectorPortalShell} />;
}
