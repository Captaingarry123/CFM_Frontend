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
  ChevronLeft, ChevronRight, Search, Bell,
  Anchor, Ship, FileText, ShoppingCart,
  DollarSign, BookOpen, ClipboardCheck, AlertOctagon, Wrench,
  AlertTriangle, Layers, Activity, Package, HardHat, X, Cog, Inbox, ClipboardList, Banknote, Timer,
} from 'lucide-react';
/* PortEngineerPortal.css loaded once via App.js (fixed order) */
import LiveInboxScreen from '../../../features/inbox/LiveInboxScreen';
import { MANAGEMENT_SCREENS } from '../../../features/management';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import UnifiedProfileCard from '../../../components/UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../../../components/buildRankProfileInfoCards';
import { api } from '../../../utils/api';
import { VESSELS, CONTENT_MAP, AccessBanner, CreateJobOrderButton, CreatePurchaseRequisitionButton, CreateNcrButton } from './shared/PortEngineerPortalContent';

const MODULES = [
  { section: 'Technical Management', id: 'to-portal', name: 'Port Engineer Portal', icon: <Wrench size={14} />, access: 'FULL',
    tabs: ['My Tasks', 'Job Orders', 'PO Tracker', 'Document Submissions'] },
  { section: 'Technical Management', id: 'inbox', name: 'Live Inbox', icon: <Inbox size={14} />, access: 'FULL', tabs: [] },
  { section: 'Technical Management', id: 'dept-reports', name: 'Department Reports', icon: <ClipboardList size={14} />, access: 'FULL', tabs: [] },
  { section: 'Technical Management', id: 'spend-requests', name: 'Spending Requests', icon: <Banknote size={14} />, access: 'FULL', tabs: [] },
  { section: 'Technical Management', id: 'off-hire', name: 'Off-hire & Delays', icon: <Timer size={14} />, access: 'FULL', tabs: [] },
  { section: 'Planned Maintenance', id: 'pms', name: 'PMS Dashboard', icon: <Activity size={14} />, access: 'FULL',
    tabs: ['Due Jobs', 'Overdue', 'Completed', 'Class Items'] },
  { section: 'Planned Maintenance', id: 'jobs', name: 'Job Orders', icon: <Wrench size={14} />, access: 'FULL',
    tabs: ['Action History & Audit Trail', 'Active Jobs', 'History', 'Workshop'] },
  { section: 'Planned Maintenance', id: 'defects', name: 'Defect Reports', icon: <AlertTriangle size={14} />, access: 'FULL',
    tabs: ['Open Defects', 'In Progress', 'Closed', 'Statistics'] },
  { section: 'Planned Maintenance', id: 'components', name: 'Component Library', icon: <Package size={14} />, access: 'VIEW',
    tabs: ['Equipment', 'Components', 'Manuals', 'Drawings'] },
  { section: 'Dry Dock & Repair', id: 'repairs', name: 'Repair Orders', icon: <HardHat size={14} />, access: 'FULL',
    tabs: ['Active Repairs', 'Quotations', 'Approval', 'Completion Reports'] },
  { section: 'Dry Dock & Repair', id: 'class', name: 'Class & Surveys', icon: <ClipboardCheck size={14} />, access: 'FULL',
    tabs: ['Survey Schedule', 'Certificates', 'Class Conditions', 'Flag State'] },
  { section: 'Dry Dock & Repair', id: 'drydock', name: 'Dry Dock Planner', icon: <Ship size={14} />, access: 'VIEW',
    tabs: ['Schedule', 'Specification', 'Yard Selection', 'Progress Tracker'] },
  { section: 'Technical Procurement', id: 'pr', name: 'Purchase Requisitions', icon: <ShoppingCart size={14} />, access: 'FULL',
    tabs: ['My Requisitions', 'Pending Approval', 'Approved', 'Rejected'] },
  { section: 'Technical Procurement', id: 'po', name: 'Purchase Orders', icon: <Package size={14} />, access: 'VIEW',
    tabs: ['Active POs', 'Delivery Tracking', 'Invoices', 'Vendor Evaluation'] },
  { section: 'Technical Procurement', id: 'spares', name: 'Spares & Inventory', icon: <Layers size={14} />, access: 'FULL',
    tabs: ['Stock Levels', 'Requisitions', 'Receipts', 'Transfers'] },
  { section: 'Technical Budget', id: 'opex', name: 'OPEX Management', icon: <DollarSign size={14} />, access: 'VIEW',
    tabs: ['Running Costs', 'Repair Costs', 'Spares Costs', 'Lubes'] },
  { section: 'Vessel Technical Files', id: 'tech-docs', name: 'Technical Documents', icon: <BookOpen size={14} />, access: 'FULL',
    tabs: ['ISM Docs', 'SMS Manuals', 'Drawings', 'Circulars'] },
  { section: 'Vessel Technical Files', id: 'env-rec', name: 'Environmental Records', icon: <Layers size={14} />, access: 'FULL',
    tabs: ['ORB', 'GRB', 'CII Records', 'SEEMP', 'MARPOL'] },
  { section: 'Vessel Technical Files', id: 'vsl-part', name: 'Vessel Particulars', icon: <Ship size={14} />, access: 'VIEW',
    tabs: ['General Info', 'Drawings', 'Manuals', 'Class Docs', 'Certificates'] },
  { section: 'Inspections & Audits', id: 'inspections', name: 'Inspections', icon: <Search size={14} />, access: 'FULL',
    tabs: ['PSC', 'Flag State', 'Vetting', 'Internal', 'Condition Survey'] },
  { section: 'Inspections & Audits', id: 'ncr', name: 'Non-Conformities', icon: <AlertOctagon size={14} />, access: 'FULL',
    tabs: ['Open NCRs', 'Closed NCRs', 'Root Cause', 'Corrective Actions'] },
  { section: 'Inspections & Audits', id: 'audits', name: 'Audit Management', icon: <ClipboardCheck size={14} />, access: 'VIEW',
    tabs: ['ISM Audits', 'Findings', 'CAP', 'Close-Out'] },
  { section: 'Technical Reports', id: 'tech-reports', name: 'Technical Reports', icon: <FileText size={14} />, access: 'LIM',
    tabs: ['Fleet Tech Summary', 'PMS Reports', 'Defect Analysis', 'KPI Dashboard'] },
];

const isModuleClickable = (idx) => Number.isInteger(idx) && idx >= 0 && idx < MODULES.length;

const PE_VIEW_STORAGE_KEY = 'DexCentral_pe_portal_view';

const readStoredPeView = () => {
  try {
    const raw = sessionStorage.getItem(PE_VIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const moduleIdx = Number(parsed?.moduleIdx);
    const tabIdx = Number(parsed?.tabIdx);
    if (!Number.isInteger(moduleIdx) || moduleIdx < 0 || moduleIdx >= MODULES.length) return null;
    if (!isModuleClickable(moduleIdx)) return null;
    const maxTab = Math.max(0, (MODULES[moduleIdx].tabs?.length || 1) - 1);
    const scrollTop = Number(parsed?.sidebarScrollTop);
    return {
      moduleIdx,
      tabIdx: Number.isInteger(tabIdx) ? Math.min(Math.max(0, tabIdx), maxTab) : 0,
      showProfile: Boolean(parsed?.showProfile),
      sidebarCollapsed: Boolean(parsed?.sidebarCollapsed),
      sidebarScrollTop: Number.isFinite(scrollTop) && scrollTop > 0 ? scrollTop : 0,
    };
  } catch {
    return null;
  }
};

const PE_NOTIFICATIONS_SEED = [
  { id: 1, title: 'Overdue task — MV Pacific Dawn', desc: 'TSK-2601 ME Cylinder Liner Inspection overdue by 3 days.', time: '20 min ago', tone: 'err', read: false },
  { id: 2, title: 'PR pending TS approval', desc: 'PR-4521 Turbocharger spares submitted for review.', time: '1 hr ago', tone: 'warn', read: false },
  { id: 3, title: 'Defect DEF-892 open', desc: 'Bilge alarm sensor malfunction on MV Gulf Pioneer.', time: '3 hrs ago', tone: 'err', read: false },
  { id: 4, title: 'Job JO-3342 delayed', desc: 'Specialist tooling unavailable onboard Pacific Dawn.', time: '5 hrs ago', tone: 'warn', read: false },
  { id: 5, title: 'Class survey due', desc: 'MV Atlantic Star intermediate survey window opens next week.', time: 'Yesterday', tone: 'info', read: true },
  { id: 6, title: 'PMS compliance 90.9%', desc: 'Fleet PMS slightly below 95% target.', time: '2 days ago', tone: 'ok', read: true },
];

function PortEngineerPortalShell() {
  useTypingWarning();
  const { user, logout, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const initialView = useMemo(() => readStoredPeView(), []);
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
  const [notifications, setNotifications] = useState(PE_NOTIFICATIONS_SEED);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const notifWrapRef = useRef(null);
  const searchInputRef = useRef(null);
  const sbContentRef = useRef(null);
  const sidebarScrollTopRef = useRef(initialView?.sidebarScrollTop ?? 0);

  const displayName = user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Port Engineer';
  const displayRole = user?.staffDesignation || user?.designation || 'Port Engineer';
  const displayInitials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('') || 'PE';
  const statusActive = user?.isActive !== false;
  const profileImageUrl = user?.profileImageUrl || '';
  const profileBannerUrl = user?.profileBannerUrl || '';
  const notifUnread = notifications.filter((n) => !n.read).length;

  const handleNavigate = useCallback((idx) => {
    if (!MODULES[idx] || !isModuleClickable(idx)) return;
    setSearchOpen(false);
    setNotifOpen(false);
    setTabIdx(0);
    goModule(idx);
  }, [goModule]);

  const persistPeView = useCallback((scrollTop) => {
    try {
      sessionStorage.setItem(
        PE_VIEW_STORAGE_KEY,
        JSON.stringify({
          moduleIdx,
          tabIdx,
          showProfile,
          sidebarCollapsed,
          sidebarScrollTop: typeof scrollTop === 'number' ? scrollTop : sidebarScrollTopRef.current,
        })
      );
    } catch {
      /* ignore */
    }
  }, [moduleIdx, tabIdx, showProfile, sidebarCollapsed]);

  useEffect(() => {
    persistPeView();
  }, [persistPeView]);

  useEffect(() => {
    const el = sbContentRef.current;
    if (!el) return undefined;
    const saved = sidebarScrollTopRef.current;
    const restore = () => {
      if (saved > 0) {
        el.scrollTop = saved;
      } else {
        const active = el.querySelector('.ni.active');
        active?.scrollIntoView?.({ block: 'nearest' });
      }
    };
    restore();
    const raf = requestAnimationFrame(restore);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleSidebarScroll = useCallback(() => {
    const el = sbContentRef.current;
    if (!el) return;
    sidebarScrollTopRef.current = el.scrollTop;
    persistPeView(el.scrollTop);
  }, [persistPeView]);

  const handleLogout = async () => {
    try {
      sessionStorage.removeItem(PE_VIEW_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    try {
      await logout();
    } catch {
      /* still leave */
    }
    toast.success('Logged out');
    navigate('/technical/hub', { replace: true });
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
        document.querySelector('.pe-portal-wrapper'),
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
        '.pe-portal-wrapper select.native-select-hidden, .om-form-modal select.native-select-hidden, .rv-panel select.native-select-hidden'
      ).forEach((select) => {
        select.classList.remove('native-select-hidden');
        delete select.dataset.omSelectEnhanced;
      });
    };
  }, [moduleIdx, tabIdx]);

  const searchResults = useMemo(() => {
    const clickable = MODULES
      .map((m, idx) => ({ ...m, idx }))
      .filter((m) => isModuleClickable(m.idx));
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
        v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q) || String(v.imo).includes(q)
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
    if (access === 'LIM' || access === 'LIMITED') return 'badge-lim';
    return 'badge-view';
  };
  const badgeLabel = (access) => {
    if (access === 'FULL') return 'FULL';
    if (access === 'APPROVE') return 'APPR';
    if (access === 'LIM' || access === 'LIMITED') return 'LTD';
    return 'VIEW';
  };

  const accessLabel = mod.access === 'FULL'
    ? 'Full Access — Create, Edit, Review, Escalate'
    : mod.access === 'LIM' || mod.access === 'LIMITED'
    ? 'Limited Access — Summary-level data only'
    : 'View Only — Read access for coordination';

  const profileStats = [
    { label: 'Open Tasks', value: '23', icon: 'fa-solid fa-list-check' },
    { label: 'Open Defects', value: '14', icon: 'fa-solid fa-triangle-exclamation' },
    { label: 'PMS Compliance', value: '90.9%', icon: 'fa-solid fa-clipboard-check' },
  ];
  const profileInfoCards = buildRankProfileInfoCards({
    user,
    displayName,
    displayRole,
    portalName: 'Port Engineer',
    loginRole: 'port-engineer',
    accessLevel: 'Technical',
    departmentDefault: 'Technical',
  });

  return (
    <div className="pe-portal-wrapper portal-shell">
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
          portalTitle="Port Engineer Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content" ref={sbContentRef} onScroll={handleSidebarScroll}>
          {sections.map((sec) => (
            <React.Fragment key={sec.section}>
              {!sidebarCollapsed && <div className="sbl">{sec.section}</div>}
              {sec.items.map((item) => {
                const locked = !isModuleClickable(item.idx);
                return (
                  <div
                    key={item.idx}
                    className={`ni${item.idx === moduleIdx ? ' active' : ''}${locked ? ' disabled' : ''}`}
                    onClick={() => { if (!locked) handleNavigate(item.idx); }}
                    title={sidebarCollapsed ? item.name : ''}
                    aria-disabled={locked || undefined}
                  >
                    <span className="ni-icon">{item.icon}</span>
                    <span className="ni-label">{item.name}</span>
                    {!sidebarCollapsed && (
                      <span className={`ni-badge ${badgeCls(item.access)}`}>{badgeLabel(item.access)}</span>
                    )}
                  </div>
                );
              })}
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
            <span>DexCentral — Port Engineer Portal</span>
          </div>
          <span className="topbar-badge">PORT ENGINEER</span>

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
                <a onClick={() => handleNavigate(0)}>Port Engineer</a>
                <span>›</span>
                My Profile
              </div>
              <UnifiedProfileCard
                displayName={displayName}
                roleLabel={displayRole}
                subtitle={rankProfileSubtitle('Port Engineer', 'Technical')}
                statusActive={statusActive}
                chips={['Technical', 'Port Engineer']}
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
                <a onClick={() => handleNavigate(0)}>Port Engineer</a>
                <span>›</span>
                {mod.name}
              </div>

              <div className="ph">
                <div>
                  <h1>{mod.name}</h1>
                  <p>{accessLabel}</p>
                </div>
              </div>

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
                {mod.id === 'jobs' && mod.access === 'FULL' && <CreateJobOrderButton />}
                {mod.id === 'pr' && mod.access === 'FULL' && <CreatePurchaseRequisitionButton />}
                {/* No "New ORB Entry": oil record book entries are made on board, never by the office. */}
                {mod.id === 'ncr' && mod.access === 'FULL' && <CreateNcrButton />}
              </div>

              <AccessBanner mod={mod} />

              <div>
                {TabContent ? <TabContent /> : (
                  <div className="card">
                    <p style={{ color: 'var(--txt-m)', textAlign: 'center', padding: 20 }}>
                      Content coming soon: {activeTab}
                    </p>
                  </div>
                )}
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

export default function PortEngineerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={PortEngineerPortalShell} />;
}
