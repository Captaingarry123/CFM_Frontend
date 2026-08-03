import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Anchor, Ship, Fuel, Search, Bell, ChevronLeft, ChevronRight,
  X, Cog, FileText, Activity, Layers,
} from 'lucide-react';
import './PortCaptainPortal.css';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import UnifiedProfileCard from '../components/UnifiedProfileCard';
import { api } from '../utils/api';
import {
  VESSELS,
  CONTENT_MAP,
} from './PortCaptainPortalContent';

// ────────────────────────────────────────────────
// MODULES — Port Captain
// ────────────────────────────────────────────────
const MODULES = [
  { section: 'Port Management', id: 'pc-portal', name: 'Port Captain Portal', icon: <Anchor size={14} />, access: 'FULL',
    tabs: ['Port Operations', 'Pre-Arrival Checklist', 'Inspection Status', 'Agent Coordination', 'Escalation Matrix'] },
  { section: 'Fleet Operations', id: 'voyage', name: 'Voyage Management', icon: <Ship size={14} />, access: 'FULL',
    tabs: ['Voyage Orders', 'Charter Party', 'Port Schedule', 'Stowage Plan'] },
  { section: 'Fleet Operations', id: 'bunker', name: 'Bunker Management', icon: <Fuel size={14} />, access: 'FULL',
    tabs: ['ROB', 'Bunker Orders', 'Quality Reports', 'Consumption'] },
  { section: 'Fleet Operations', id: 'port-ops', name: 'Port Operations', icon: <Anchor size={14} />, access: 'FULL',
    tabs: ['Pre-Arrival', 'Agent Instructions', 'Cargo Operations', 'Departure'] },
  { section: 'Vessel Reports', id: 'noon', name: 'Noon Reports', icon: <Activity size={14} />, access: 'VIEW',
    tabs: ['Daily Noon', 'Weather', 'ETA Tracking', 'Cargo Status'] },
  { section: 'Vessel Reports', id: 'vsl-part', name: 'Vessel Particulars', icon: <Ship size={14} />, access: 'VIEW',
    tabs: ['General Info', 'Drawings', 'Manuals', 'Class Docs', 'Certificates'] },
  { section: 'Vessel Reports', id: 'env-rec', name: 'Environmental Records', icon: <Layers size={14} />, access: 'VIEW',
    tabs: ['ORB', 'GRB', 'CII Records', 'SEEMP', 'MARPOL'] },
  { section: 'Inspections & Reports', id: 'inspections', name: 'Inspections', icon: <Search size={14} />, access: 'VIEW',
    tabs: ['PSC', 'Flag State', 'Vetting', 'Internal', 'Condition Survey'] },
  { section: 'Inspections & Reports', id: 'tech-reports', name: 'Technical Reports', icon: <FileText size={14} />, access: 'VIEW',
    tabs: ['Fleet Tech Summary', 'PMS Reports', 'Defect Analysis', 'KPI Dashboard'] },
];

const PC_VIEW_STORAGE_KEY = 'DexCentral_pc_portal_view';

const readStoredPcView = () => {
  try {
    const raw = sessionStorage.getItem(PC_VIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const moduleIdx = Number(parsed?.moduleIdx);
    const tabIdx = Number(parsed?.tabIdx);
    if (!Number.isInteger(moduleIdx) || moduleIdx < 0 || moduleIdx >= MODULES.length) return null;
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

const PC_NOTIFICATIONS_SEED = [
  { id: 1, title: 'Berth delay — MV Nordic Spirit', desc: 'Berth 4 occupied; ETA slipped 6 hrs. Agent coordinating alternate slot.', time: '12 min ago', tone: 'warn', read: false },
  { id: 2, title: 'Health declaration pending — MV Gulf Pioneer', desc: 'Maritime Declaration of Health not yet received for Singapore call.', time: '45 min ago', tone: 'err', read: false },
  { id: 3, title: 'PSC inspection scheduled — MV Pacific Dawn', desc: 'Port State Control boarding tomorrow 0800 LT at Rotterdam.', time: '2 hrs ago', tone: 'info', read: false },
  { id: 4, title: 'Shore crane breakdown', desc: 'Crane #2 offline at Terminal B — cargo ops delayed for MV Atlantic Star.', time: '4 hrs ago', tone: 'err', read: false },
  { id: 5, title: 'Agent SLA breach', desc: 'Pre-arrival docs overdue by 3 hrs — Fujairah agent ABC Maritime.', time: 'Yesterday', tone: 'warn', read: true },
  { id: 6, title: 'Port call completed', desc: 'MV Ocean Pride departed Antwerp — turnaround 34h within target.', time: '2 days ago', tone: 'ok', read: true },
];

// ────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────
const PortCaptainPortal = () => {
  const { user, logout, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const initialView = useMemo(() => readStoredPcView(), []);
  const [moduleIdx, setModuleIdx] = useState(() => initialView?.moduleIdx ?? 0);
  const [tabIdx, setTabIdx] = useState(() => initialView?.tabIdx ?? 0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => initialView?.sidebarCollapsed ?? false);
  const [showProfile, setShowProfile] = useState(() => initialView?.showProfile ?? false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(PC_NOTIFICATIONS_SEED);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const notifWrapRef = useRef(null);
  const searchInputRef = useRef(null);
  const sbContentRef = useRef(null);
  const sidebarScrollTopRef = useRef(initialView?.sidebarScrollTop ?? 0);

  const displayName = user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Port Captain';
  const displayRole = user?.staffDesignation || user?.designation || 'Port Captain';
  const displayInitials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('') || 'PC';
  const statusActive = user?.isActive !== false;
  const profileImageUrl = user?.profileImageUrl || '';
  const profileBannerUrl = user?.profileBannerUrl || '';
  const notifUnread = notifications.filter((n) => !n.read).length;

  const handleNavigate = useCallback((idx) => {
    if (!MODULES[idx]) return;
    setShowProfile(false);
    setSearchOpen(false);
    setNotifOpen(false);
    setModuleIdx(idx);
    setTabIdx(0);
  }, []);

  const openProfile = useCallback(() => {
    setShowProfile(true);
    setSearchOpen(false);
    setNotifOpen(false);
  }, []);

  const persistPcView = useCallback((scrollTop) => {
    try {
      sessionStorage.setItem(
        PC_VIEW_STORAGE_KEY,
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
    persistPcView();
  }, [persistPcView]);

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
    persistPcView(el.scrollTop);
  }, [persistPcView]);

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(PC_VIEW_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    logout();
    navigate('/client/login?portal=technical&role=port-captain', { replace: true });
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

  // Custom dropdowns — same pattern as Ops Manager portal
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
        document.querySelector('.pc-portal-wrapper'),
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
        '.pc-portal-wrapper select.native-select-hidden, .om-form-modal select.native-select-hidden, .rv-panel select.native-select-hidden'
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
    if (access === 'LIM') return 'badge-lim';
    return 'badge-view';
  };
  const badgeLabel = (access) => {
    if (access === 'FULL') return 'FULL';
    if (access === 'APPROVE') return 'APPR';
    if (access === 'LIM') return 'LTD';
    return 'VIEW';
  };

  const accessLabel = mod.access === 'FULL'
    ? 'Full Access — Create, Edit, Review, Approve, Close/Escalate'
    : mod.access === 'APPROVE'
    ? 'Approve Access — View, Approve/Reject, Escalate'
    : mod.access === 'LIM'
    ? 'Limited Access — Notifications & Appearance only'
    : 'View Only — Read access for coordination';

  const profileStats = [
    { label: 'Active Port Calls', value: '3', icon: 'fa-solid fa-anchor' },
    { label: 'Pending Arrivals', value: '2', icon: 'fa-solid fa-ship' },
    { label: 'Avg Turnaround', value: '36h', icon: 'fa-solid fa-clock' },
  ];
  const profileInfoCards = [
    { label: 'Email', value: user?.email || '—', icon: 'fa-solid fa-envelope' },
    { label: 'Role', value: displayRole, icon: 'fa-solid fa-user-tie' },
    { label: 'Login Role', value: user?.loginRole || 'port-captain', icon: 'fa-solid fa-id-badge' },
    { label: 'Last Login', value: formatDate(user?.lastLogin), icon: 'fa-solid fa-clock-rotate-left' },
  ];

  return (
    <div className="pc-portal-wrapper portal-shell">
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
          portalTitle="Port Captain Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content" ref={sbContentRef} onScroll={handleSidebarScroll}>
          {sections.map((sec) => (
            <React.Fragment key={sec.section}>
              {!sidebarCollapsed && <div className="sbl">{sec.section}</div>}
              {sec.items.map((item) => {
                return (
                  <div
                    key={item.idx}
                    className={`ni${item.idx === moduleIdx ? ' active' : ''}`}
                    onClick={() => handleNavigate(item.idx)}
                    title={sidebarCollapsed ? item.name : ''}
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
            <span>DexCentral — Port Captain Portal</span>
          </div>
          <span className="topbar-badge">PORT CAPTAIN</span>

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
                <a onClick={() => handleNavigate(0)}>Port Captain</a>
                <span>›</span>
                My Profile
              </div>
              <UnifiedProfileCard
                displayName={displayName}
                roleLabel={displayRole}
                subtitle="Manage your account details and profile settings"
                statusActive={statusActive}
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
          ) : (
            <>
              <div className="bc">
                <a onClick={() => handleNavigate(0)}>Port Captain</a>
                <span>›</span>
                {mod.name}
              </div>

              <div className="ph">
                <div>
                  <h1>{mod.name}</h1>
                  <p>{accessLabel}</p>
                </div>
                <div id="pc-ph-actions" className="ph-actions" />
              </div>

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
};

export default PortCaptainPortal;
