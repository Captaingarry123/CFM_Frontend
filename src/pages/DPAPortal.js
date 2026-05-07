import React, { useState, useEffect, useMemo, useRef, useCallback, useLayoutEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../utils/api';
import './DPAPortal.css';
import { DPAPortalModalChrome, CollapsibleNotice } from './DPAPortalModals';
import { Menu } from 'lucide-react';

const DPA_PREDEFINED_BANNERS = [
  { id: 1, name: 'Deep Sea', url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80' },
  { id: 2, name: 'Sunset Marine', url: 'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?auto=format&fit=crop&q=80' },
  { id: 3, name: 'Ocean Blueprint', url: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80' },
  { id: 4, name: 'Vessel Night', url: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80' }
];

const SETTINGS_NOTIF_LABELS = [
  'Critical incident alerts (immediate)',
  'New NCR raised',
  'NCR overdue warning',
  'Drill schedule reminders',
  'PSC inspection notification',
  'Certificate expiry alerts (60d/30d/7d)',
  'Inter-portal escalation received',
  'Approval requests pending',
  'Daily safety digest email',
  'Weekly fleet safety summary',
  'Management review reminders',
  'Environmental incident alerts',
];

const RISK_MATRIX_CONSEQUENCE = [
  { n: 1, label: 'Negligible' },
  { n: 2, label: 'Minor' },
  { n: 3, label: 'Moderate' },
  { n: 4, label: 'Major' },
  { n: 5, label: 'Catastrophic' },
];

const RISK_MATRIX_LIKELIHOOD_ROWS = [
  { n: 5, label: 'Almost Certain', scores: [5, 10, 15, 20, 25] },
  { n: 4, label: 'Likely', scores: [4, 8, 12, 16, 20] },
  { n: 3, label: 'Possible', scores: [3, 6, 9, 12, 15] },
  { n: 2, label: 'Unlikely', scores: [2, 4, 6, 8, 10] },
  { n: 1, label: 'Rare', scores: [1, 2, 3, 4, 5] },
];

function riskMatrixScoreBand(score) {
  if (score <= 4) return 'rm-b1';
  if (score <= 8) return 'rm-b2';
  if (score <= 12) return 'rm-b3';
  if (score <= 16) return 'rm-b4';
  return 'rm-b5';
}

const DPA_ALLOWED_SCREENS = new Set([
  'dash', 'ism', 'sms', 'doc-control', 'incidents', 'near-miss', 'safety-obs', 'risk', 'drills', 'emergency',
  'ncr', 'int-audit', 'ext-audit', 'capa', 'psc', 'flag', 'class', 'vessel-board', 'inspections', 'vessel-certs',
  'safety-equip', 'environmental', 'crew-comp', 'mgmt-review', 'kpi-analytics', 'reports', 'budget', 'approvals',
  'escalation', 'settings', 'profile'
]);

const DPA_TABS_DEFAULT = {
  ism: 'tp-ism-doc',
  incidents: 'tp-inc-open',
  risk: 'tp-risk-reg',
  drills: 'tp-drill-sched',
  'vessel-certs': 'tp-cert-stat',
  approvals: 'tp-app-pend',
  settings: 'tp-set-gen'
};

/** Demo header notifications — styled panel (replace with API later). */
const DPA_HEADER_NOTIFICATIONS_SEED = [
  {
    id: 'dpa-n1',
    stripe: 'danger',
    icon: 'fa-triangle-exclamation',
    iconTone: 'danger',
    title: 'New Approval Escalation',
    description: 'Fleet Director escalated Budget Override ($145,000)',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'dpa-n2',
    stripe: 'danger',
    icon: 'fa-shield-halved',
    iconTone: 'danger',
    title: 'Certificate Expiry Alert',
    description: 'MV Crystal Bay — Safety Equipment Certificate expires in 14 days',
    time: '4 hours ago',
    read: false,
  },
  {
    id: 'dpa-n3',
    stripe: 'warning',
    icon: 'fa-circle-info',
    iconTone: 'warning',
    title: 'Manning Gap Warning',
    description: 'MV Oceanic Pride — 2nd Engineer position vacant > 30 days',
    time: 'Yesterday',
    read: false,
  },
  {
    id: 'dpa-n4',
    stripe: 'success',
    icon: 'fa-user-plus',
    iconTone: 'success',
    title: 'New Recruitment Request',
    description: 'Crewing portal submitted request for AB (2) — bulk fleet',
    time: 'Yesterday',
    read: false,
  },
  {
    id: 'dpa-n5',
    stripe: 'success',
    icon: 'fa-circle-check',
    iconTone: 'success',
    title: 'Training Batch Completed',
    description: 'ISM refresher — 18 crew records updated',
    time: '3 days ago',
    read: false,
  },
  {
    id: 'dpa-n6',
    stripe: 'danger',
    icon: 'fa-anchor',
    iconTone: 'danger',
    title: 'PSC Inspection Window',
    description: 'MV Sea Venture — Singapore ETA May 12; prep checklist due',
    time: '5 hours ago',
    read: false,
  },
  {
    id: 'dpa-n7',
    stripe: 'warning',
    icon: 'fa-clipboard-list',
    iconTone: 'warning',
    title: 'Drill Overdue — Fleet',
    description: '3 vessels exceeded MOB drill interval (ISM 12.1)',
    time: '6 hours ago',
    read: false,
  },
  {
    id: 'dpa-n8',
    stripe: 'success',
    icon: 'fa-file-circle-check',
    iconTone: 'success',
    title: 'SMS Document Approved',
    description: 'Rev 4.2 — Enclosed Space Entry Procedure published',
    time: '1 day ago',
    read: false,
  },
  {
    id: 'dpa-n9',
    stripe: 'danger',
    icon: 'fa-fire',
    iconTone: 'danger',
    title: 'Environmental Threshold',
    description: 'MT Pacific Star — OWS log variance flagged for review',
    time: '1 day ago',
    read: false,
  },
  {
    id: 'dpa-n10',
    stripe: 'warning',
    icon: 'fa-life-ring',
    iconTone: 'warning',
    title: 'Safety Equipment Audit',
    description: 'MV Crystal Bay — lifeboat weekly check not signed (7d)',
    time: '2 days ago',
    read: false,
  },
  {
    id: 'dpa-n11',
    stripe: 'success',
    icon: 'fa-user-check',
    iconTone: 'success',
    title: 'Competency Verification',
    description: 'Chief Officer STCW refresher verified — MV Oceanic Pride',
    time: '2 days ago',
    read: false,
  },
  {
    id: 'dpa-n12',
    stripe: 'danger',
    icon: 'fa-triangle-exclamation',
    iconTone: 'danger',
    title: 'NCR Response Due',
    description: 'NCR-2026-118 — corrective action deadline in 48 hours',
    time: '3 days ago',
    read: false,
  },
];

function readInitialDpaScreen() {
  if (typeof window === 'undefined') return 'dash';
  try {
    const q = new URLSearchParams(window.location.search).get('screen');
    if (q && DPA_ALLOWED_SCREENS.has(q)) return q;
  } catch (_) { /* ignore */ }
  try {
    const s = sessionStorage.getItem('crewdex_dpa_screen');
    if (s && DPA_ALLOWED_SCREENS.has(s)) return s;
  } catch (_) { /* ignore */ }
  return 'dash';
}

function readInitialDpaTabs() {
  try {
    const raw = sessionStorage.getItem('crewdex_dpa_tabs');
    if (!raw) return { ...DPA_TABS_DEFAULT };
    const parsed = JSON.parse(raw);
    return { ...DPA_TABS_DEFAULT, ...parsed };
  } catch (_) {
    return { ...DPA_TABS_DEFAULT };
  }
}

function readInitialDpaSidebarOpen() {
  try {
    const v = sessionStorage.getItem('crewdex_dpa_sidebar_open');
    if (v === '0') return false;
    if (v === '1') return true;
  } catch (_) { /* ignore */ }
  return true;
}

function readInitialDpaTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem('crewdex_dpa_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) { /* ignore */ }
  try {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch (_) {
    return 'dark';
  }
}

const DPAPortal = () => {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeScreen, setActiveScreen] = useState(readInitialDpaScreen);
  const [profileImageUrl, setProfileImageUrl] = useState(user?.profileImageUrl || '');
  const [profileBannerUrl, setProfileBannerUrl] = useState(user?.profileBannerUrl || '');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [activeTabs, setActiveTabs] = useState(readInitialDpaTabs);
  const [activeModal, setActiveModal] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(readInitialDpaSidebarOpen);
  const [theme, setTheme] = useState(readInitialDpaTheme);
  const [notifToggles, setNotifToggles] = useState([true, true, true, true, true, true, true, true, false, true, true, true]);
  const [headerNotifs, setHeaderNotifs] = useState(() => DPA_HEADER_NOTIFICATIONS_SEED.map((n) => ({ ...n })));
  const [notifPanelOpen, setNotifPanelOpen] = useState(false);
  const [notifPanelPos, setNotifPanelPos] = useState({ top: 0, right: 16 });
  const notifBellRef = useRef(null);
  const [vesselMenuOpen, setVesselMenuOpen] = useState(false);
  const vesselMenuRef = useRef(null);
  const [escBannerVisible, setEscBannerVisible] = useState(false);
  const flipNotif = (i) => setNotifToggles((prev) => {
    const n = [...prev];
    n[i] = !n[i];
    return n;
  });

  useEffect(() => {
    try {
      localStorage.setItem('crewdex_dpa_theme', theme);
    } catch (_) { /* ignore */ }
  }, [theme]);

  const [certViewMode, setCertViewMode] = useState('month'); // 'month' | 'year'
  const [certViewYear, setCertViewYear] = useState(2026);

  const CERT_CAL_MONTH = { y: 2026, m: 4 }; // May 2026 (0-based month)
  const certCalendarEvents = useMemo(() => ([
    { type: 'drill', date: new Date(CERT_CAL_MONTH.y, CERT_CAL_MONTH.m, 1), label: 'CB: MOB Drill' },
    { type: 'drill', date: new Date(CERT_CAL_MONTH.y, CERT_CAL_MONTH.m, 5), label: 'SV: ISPS Drill' },
    { type: 'expiring', date: new Date(CERT_CAL_MONTH.y, CERT_CAL_MONTH.m, 15), label: 'CB: Safety Equip Cert Exp' },
  ]), []);

  const eventsForDay = useCallback((date) => {
    const list = certCalendarEvents.filter((ev) => (
      ev.date.getFullYear() === date.getFullYear()
      && ev.date.getMonth() === date.getMonth()
      && ev.date.getDate() === date.getDate()
    ));
    if (list.length === 0) return [];
    return list;
  }, [certCalendarEvents]);

  const eventsForMonth = useCallback((year, month) => {
    const list = certCalendarEvents.filter((ev) => (
      ev.date.getFullYear() === year
      && ev.date.getMonth() === month
    ));
    if (list.length === 0) return [];
    return list;
  }, [certCalendarEvents]);

  const cellDate = useCallback((day) => {
    // Grid includes Apr 27-30 then May 1-17
    if (day >= 27) return new Date(2026, 3, day); // Apr 2026
    return new Date(2026, 4, day); // May 2026
  }, []);

  const displayName = useMemo(
    () => user?.contactPerson || user?.staffName || user?.fullName || 'DPA User',
    [user?.contactPerson, user?.staffName, user?.fullName]
  );

  const displayInitials = useMemo(() => {
    const source = String(displayName).trim();
    const initials = source
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
    return initials || 'D';
  }, [displayName]);

  const roleLabel = user?.staffDesignation || user?.designation || 'Designated Person Ashore';

  const departmentLabel = user?.designation
    ? `${user?.companyName || 'CFM Group'} / ${user.designation}`
    : `${user?.companyName || 'CFM Group'} / Safety & ISM`;

  const assignedVesselCount =
    Array.isArray(user?.assignedVessels) && user.assignedVessels.length > 0 ? user.assignedVessels.length : 12;
  const statusActive = user?.isActive !== false;

  const topbarVessels = useMemo(() => {
    const demo = [
      { id: 'v1', name: 'MV Oceanic Pride' },
      { id: 'v2', name: 'MT Pacific Star' },
      { id: 'v3', name: 'MV Crystal Bay' },
      { id: 'v4', name: 'MV Sea Venture' },
    ];
    const raw = user?.assignedVessels;
    if (!Array.isArray(raw) || raw.length === 0) return demo;
    const normalized = raw
      .map((v, idx) => {
        if (!v) return null;
        if (typeof v === 'string') return { id: `as-${idx}`, name: v };
        if (typeof v === 'object') {
          return {
            id: v._id || v.id || `as-${idx}`,
            name: v.name || v.vesselName || v.title || `Vessel ${idx + 1}`,
          };
        }
        return null;
      })
      .filter(Boolean);
    return normalized.length > 0 ? normalized : demo;
  }, [user?.assignedVessels]);

  useEffect(() => {
    if (!user) return;
    setProfileImageUrl(user.profileImageUrl || '');
    setProfileBannerUrl(user.profileBannerUrl || '');
  }, [user]);

  const urlScreenHydrated = useRef(false);

  // If the URL has no ?screen=, add it once so refresh/bookmarks keep the current module
  useEffect(() => {
    if (urlScreenHydrated.current) return;
    if (searchParams.get('screen')) {
      urlScreenHydrated.current = true;
      return;
    }
    urlScreenHydrated.current = true;
    setSearchParams(
      (prev) => {
        const n = new URLSearchParams(prev);
        n.set('screen', activeScreen);
        return n;
      },
      { replace: true }
    );
  }, [activeScreen, searchParams, setSearchParams]);

  // Keep sidebar in sync when ?screen= changes (browser back/forward or manual URL edit)
  useEffect(() => {
    const q = searchParams.get('screen');
    if (q && DPA_ALLOWED_SCREENS.has(q) && q !== activeScreen) setActiveScreen(q);
  }, [searchParams, activeScreen]);

  useEffect(() => {
    try {
      sessionStorage.setItem('crewdex_dpa_screen', activeScreen);
    } catch (_) { /* ignore */ }
  }, [activeScreen]);

  useEffect(() => {
    try {
      sessionStorage.setItem('crewdex_dpa_tabs', JSON.stringify(activeTabs));
    } catch (_) { /* ignore */ }
  }, [activeTabs]);

  useEffect(() => {
    try {
      sessionStorage.setItem('crewdex_dpa_sidebar_open', sidebarOpen ? '1' : '0');
    } catch (_) { /* ignore */ }
  }, [sidebarOpen]);

  /** Replace native selects with custom dropdown UI (HR Director style), single-select only. */
  useEffect(() => {
    const root = document.querySelector('.dpa-portal-root');
    if (!root) return undefined;

    const nativeSelects = Array
      .from(root.querySelectorAll('select.fc, select.fsel'))
      .filter((el) => !el.multiple);
    const createdShells = [];

    const closeAllSelectMenus = () => {
      root.querySelectorAll('.portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
      });
    };

    nativeSelects.forEach((select) => {
      select.classList.add('native-select-hidden');

      const existingShell = select.nextElementSibling;
      if (existingShell && existingShell.classList.contains('portal-select-shell')) {
        existingShell.remove();
      }

      const shell = document.createElement('div');
      shell.className = `portal-select-shell ${select.classList.contains('fsel') ? 'compact' : 'field'}`;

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

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `portal-select-option ${option.selected ? 'selected' : ''}`;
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
        if (!isOpen) shell.classList.add('open');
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
  }, [activeScreen, activeTabs, activeModal, theme]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const resp = await api.post('/client/profile/avatar', formData);
      const data = resp.data;
      if (data.profileImageUrl) {
        setProfileImageUrl(data.profileImageUrl);
        setUser((prev) => ({ ...(prev || {}), profileImageUrl: data.profileImageUrl }));
        toast.success('Profile photo updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading image');
    }
    e.target.value = '';
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('banner', file);
    try {
      const resp = await api.post('/client/profile/banner', formData);
      const data = resp.data;
      if (data.profileBannerUrl) {
        setProfileBannerUrl(data.profileBannerUrl);
        setUser((prev) => ({ ...(prev || {}), profileBannerUrl: data.profileBannerUrl }));
        setIsBannerPickerOpen(false);
        toast.success('Profile banner updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading banner');
    }
    e.target.value = '';
  };

  const selectPredefinedBanner = async (url) => {
    try {
      await api.post('/client/profile/banner-predefined', { bannerUrl: url });
      setProfileBannerUrl(url);
      setUser((prev) => ({ ...(prev || {}), profileBannerUrl: url }));
      setIsBannerPickerOpen(false);
      toast.success('Profile banner updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update banner');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const nav = useCallback(
    (screenId) => {
      if (!DPA_ALLOWED_SCREENS.has(screenId)) return;
      setActiveScreen(screenId);
      setSearchParams(
        (prev) => {
          const n = new URLSearchParams(prev);
          n.set('screen', screenId);
          return n;
        },
        { replace: true }
      );
      const content = document.getElementById('content');
      if (content) content.scrollTop = 0;
    },
    [setSearchParams]
  );

  const switchTab = (group, tabId) => {
    setActiveTabs((prev) => ({ ...prev, [group]: tabId }));
  };

  const openModal = (modalId) => {
    setActiveModal(modalId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const notifUnreadCount = useMemo(
    () => headerNotifs.filter((n) => !n.read).length,
    [headerNotifs]
  );

  const placeNotifPanel = useCallback(() => {
    if (!notifBellRef.current) return;
    const r = notifBellRef.current.getBoundingClientRect();
    setNotifPanelPos({ top: r.bottom + 8, right: Math.max(12, window.innerWidth - r.right) });
  }, []);

  useLayoutEffect(() => {
    if (!notifPanelOpen) return undefined;
    placeNotifPanel();
    const onResize = () => placeNotifPanel();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [notifPanelOpen, placeNotifPanel]);

  useEffect(() => {
    if (!notifPanelOpen) return undefined;
    const handleMouseDown = (e) => {
      if (notifBellRef.current?.contains(e.target)) return;
      setNotifPanelOpen(false);
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [notifPanelOpen]);

  useEffect(() => {
    if (!vesselMenuOpen) return undefined;
    const handleMouseDown = (e) => {
      if (vesselMenuRef.current?.contains(e.target)) return;
      setVesselMenuOpen(false);
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [vesselMenuOpen]);

  const markDpaNotifRead = (id) => {
    setHeaderNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllDpaNotifsRead = () => {
    setHeaderNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSidebarToggle = useCallback((e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    setSidebarOpen((prev) => !prev);
  }, []);

  // Close notification panel first, then modals, on Escape
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key !== 'Escape' && event.keyCode !== 27) return;
      if (notifPanelOpen) setNotifPanelOpen(false);
      else if (vesselMenuOpen) setVesselMenuOpen(false);
      else closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [notifPanelOpen, vesselMenuOpen]);

  return (
    <div
      className={`dpa-portal-root${sidebarOpen ? '' : ' dpa-portal-root--sidebar-collapsed'}`}
      data-theme={theme}
    >
      {/* Font Awesome for the icons as requested */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />

      {/* ========== SIDEBAR ========== */}
      <nav id="sb" aria-label="DPA navigation">
        <button
          type="button"
          className="sb-toggle"
          onClick={handleSidebarToggle}
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={sidebarOpen}
        >
          <i className={`fa-solid ${sidebarOpen ? 'fa-chevron-left' : 'fa-chevron-right'}`}></i>
        </button>

        <div className={`sb-logo${sidebarOpen ? '' : ' sb-logo--rail-only'}`}>
          <div className="sb-logo-inner">
            <div className="li sb-logo-mark">
              <img src="/Crewdex.png?v=1" alt="CrewDex" />
            </div>
            <div className="lt">Crew<span>Dex</span><small>DPA Portal</small></div>
          </div>
        </div>
        <div className="sb-content">
          <div className="sbl">Core</div>
          <div className={`ni ${activeScreen === 'dash' ? 'active' : ''}`} onClick={() => nav('dash')}><i className="fa-solid fa-chart-line"></i> Dashboard</div>
          <div className={`ni ${activeScreen === 'ism' ? 'active' : ''}`} onClick={() => nav('ism')}><i className="fa-solid fa-certificate"></i> ISM Compliance <span className="nb bl">3</span></div>
          <div className={`ni ${activeScreen === 'sms' ? 'active' : ''}`} onClick={() => nav('sms')}><i className="fa-solid fa-book-open"></i> SMS Management</div>
          <div
            className={`ni ${activeScreen === 'doc-control' ? 'active' : ''}`}
            onClick={() => nav('doc-control')}
            onKeyDown={(e) => e.key === 'Enter' && nav('doc-control')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-file-shield"></i> Document Control
          </div>

          <div className="sbl">Safety</div>
          <div
            className={`ni ${activeScreen === 'incidents' ? 'active' : ''}`}
            onClick={() => nav('incidents')}
            onKeyDown={(e) => e.key === 'Enter' && nav('incidents')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-triangle-exclamation"></i> Incidents <span className="nb">5</span>
          </div>
          <div
            className={`ni ${activeScreen === 'near-miss' ? 'active' : ''}`}
            onClick={() => nav('near-miss')}
            onKeyDown={(e) => e.key === 'Enter' && nav('near-miss')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-eye"></i> Near Misses
          </div>
          <div
            className={`ni ${activeScreen === 'safety-obs' ? 'active' : ''}`}
            onClick={() => nav('safety-obs')}
            onKeyDown={(e) => e.key === 'Enter' && nav('safety-obs')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-clipboard-check"></i> Safety Observations
          </div>
          <div
            className={`ni ${activeScreen === 'risk' ? 'active' : ''}`}
            onClick={() => nav('risk')}
            onKeyDown={(e) => e.key === 'Enter' && nav('risk')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-scale-balanced"></i> Risk Assessment
          </div>
          <div
            className={`ni ${activeScreen === 'drills' ? 'active' : ''}`}
            onClick={() => nav('drills')}
            onKeyDown={(e) => e.key === 'Enter' && nav('drills')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-person-running"></i> Drill Management
          </div>
          <div
            className={`ni ${activeScreen === 'emergency' ? 'active' : ''}`}
            onClick={() => nav('emergency')}
            onKeyDown={(e) => e.key === 'Enter' && nav('emergency')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-truck-medical"></i> Emergency Response
          </div>

          <div className="sbl">Audit & Compliance</div>
          <div
            className={`ni ${activeScreen === 'ncr' ? 'active' : ''}`}
            onClick={() => nav('ncr')}
            onKeyDown={(e) => e.key === 'Enter' && nav('ncr')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-circle-exclamation"></i> NCR Register <span className="nb w">8</span>
          </div>
          <div
            className={`ni ${activeScreen === 'int-audit' ? 'active' : ''}`}
            onClick={() => nav('int-audit')}
            onKeyDown={(e) => e.key === 'Enter' && nav('int-audit')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-magnifying-glass"></i> Internal Audits
          </div>
          <div
            className={`ni ${activeScreen === 'ext-audit' ? 'active' : ''}`}
            onClick={() => nav('ext-audit')}
            onKeyDown={(e) => e.key === 'Enter' && nav('ext-audit')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-building-shield"></i> External Audits
          </div>
          <div
            className={`ni ${activeScreen === 'capa' ? 'active' : ''}`}
            onClick={() => nav('capa')}
            onKeyDown={(e) => e.key === 'Enter' && nav('capa')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-wrench"></i> CAPA Tracker
          </div>
          <div
            className={`ni ${activeScreen === 'psc' ? 'active' : ''}`}
            onClick={() => nav('psc')}
            onKeyDown={(e) => e.key === 'Enter' && nav('psc')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-anchor"></i> Port State Control
          </div>
          <div
            className={`ni ${activeScreen === 'flag' ? 'active' : ''}`}
            onClick={() => nav('flag')}
            onKeyDown={(e) => e.key === 'Enter' && nav('flag')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-flag"></i> Flag State
          </div>
          <div
            className={`ni ${activeScreen === 'class' ? 'active' : ''}`}
            onClick={() => nav('class')}
            onKeyDown={(e) => e.key === 'Enter' && nav('class')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-building-columns"></i> Class Society
          </div>

          <div className="sbl">Vessel</div>
          <div
            className={`ni ${activeScreen === 'vessel-board' ? 'active' : ''}`}
            onClick={() => nav('vessel-board')}
            onKeyDown={(e) => e.key === 'Enter' && nav('vessel-board')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-ship"></i> Vessel Status Board
          </div>
          <div
            className={`ni ${activeScreen === 'inspections' ? 'active' : ''}`}
            onClick={() => nav('inspections')}
            onKeyDown={(e) => e.key === 'Enter' && nav('inspections')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-search"></i> Vessel Inspections
          </div>
          <div
            className={`ni ${activeScreen === 'vessel-certs' ? 'active' : ''}`}
            onClick={() => nav('vessel-certs')}
            onKeyDown={(e) => e.key === 'Enter' && nav('vessel-certs')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-scroll"></i> Vessel Certificates
          </div>
          <div
            className={`ni ${activeScreen === 'safety-equip' ? 'active' : ''}`}
            onClick={() => nav('safety-equip')}
            onKeyDown={(e) => e.key === 'Enter' && nav('safety-equip')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-fire-extinguisher"></i> Safety Equipment
          </div>
          <div
            className={`ni ${activeScreen === 'environmental' ? 'active' : ''}`}
            onClick={() => nav('environmental')}
            onKeyDown={(e) => e.key === 'Enter' && nav('environmental')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-leaf"></i> Environmental
          </div>

          <div className="sbl">Management</div>
        <div
          className={`ni ${activeScreen === 'crew-comp' ? 'active' : ''}`}
          onClick={() => nav('crew-comp')}
          onKeyDown={(e) => e.key === 'Enter' && nav('crew-comp')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-user-shield"></i> Crew Competency
        </div>
        <div
          className={`ni ${activeScreen === 'mgmt-review' ? 'active' : ''}`}
          onClick={() => nav('mgmt-review')}
          onKeyDown={(e) => e.key === 'Enter' && nav('mgmt-review')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-users-rectangle"></i> Management Review
        </div>
        <div
          className={`ni ${activeScreen === 'kpi-analytics' ? 'active' : ''}`}
          onClick={() => nav('kpi-analytics')}
          onKeyDown={(e) => e.key === 'Enter' && nav('kpi-analytics')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-chart-pie"></i> KPI & Analytics
        </div>
        <div
          className={`ni ${activeScreen === 'reports' ? 'active' : ''}`}
          onClick={() => nav('reports')}
          onKeyDown={(e) => e.key === 'Enter' && nav('reports')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-file-lines"></i> Reports Center
        </div>
        <div
          className={`ni ${activeScreen === 'budget' ? 'active' : ''}`}
          onClick={() => nav('budget')}
          onKeyDown={(e) => e.key === 'Enter' && nav('budget')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-sack-dollar"></i> Budget & Costs
        </div>
        <div
          className={`ni ${activeScreen === 'approvals' ? 'active' : ''}`}
          onClick={() => nav('approvals')}
          onKeyDown={(e) => e.key === 'Enter' && nav('approvals')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-stamp"></i> Approvals <span className="nb g">4</span>
        </div>
        <button type="button" className={`ni ni-nav ${activeScreen === 'escalation' ? 'active' : ''}`} onClick={() => nav('escalation')} title="Escalation Hub">
          <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalation Hub <span className="nb w">3</span>
        </button>
        <div
          className={`ni ${activeScreen === 'settings' ? 'active' : ''}`}
          onClick={() => nav('settings')}
          onKeyDown={(e) => e.key === 'Enter' && nav('settings')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-gear"></i> Settings
        </div>

        </div>

        <div className="user-block">
          <button type="button" className="user-profile-trigger" onClick={() => nav('profile')} title="Open profile">
            <div className="user-ava">
              {profileImageUrl ? (
                <img src={profileImageUrl} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                displayInitials
              )}
            </div>
            <div className="user-info">
              <div className="un">{displayName}</div>
              <div className="ur">Designated Person Ashore</div>
            </div>
          </button>
          <button type="button" className="tbtn danger logout-btn" onClick={handleLogout} title="Logout">
            <i className="fa-solid fa-power-off"></i>
          </button>
        </div>
      </nav>

      {/* ========== MAIN ========== */}
      <div id="main">
        <header id="topbar">
          <div id="pg-title">
            <i className={`fa-solid ${activeScreen === 'profile' ? 'fa-user-circle' :
              activeScreen === 'dash' ? 'fa-chart-line' :
                activeScreen === 'ism' ? 'fa-certificate' :
                  activeScreen === 'sms' ? 'fa-book-open' :
                    activeScreen === 'doc-control' ? 'fa-file-shield' :
                      activeScreen === 'incidents' ? 'fa-triangle-exclamation' :
                        activeScreen === 'near-miss' ? 'fa-eye' :
                          activeScreen === 'safety-obs' ? 'fa-clipboard-check' :
                            activeScreen === 'risk' ? 'fa-scale-balanced' :
                              activeScreen === 'drills' ? 'fa-person-running' :
                                activeScreen === 'emergency' ? 'fa-truck-medical' :
                                  activeScreen === 'ncr' ? 'fa-circle-exclamation' :
                                    activeScreen === 'int-audit' ? 'fa-magnifying-glass' :
                                      activeScreen === 'ext-audit' ? 'fa-building-shield' :
                                        activeScreen === 'capa' ? 'fa-wrench' :
                                          activeScreen === 'psc' ? 'fa-anchor' :
                                            activeScreen === 'flag' ? 'fa-flag' :
                                              activeScreen === 'class' ? 'fa-building-columns' :
                                                activeScreen === 'vessel-board' ? 'fa-ship' :
                                                  activeScreen === 'inspections' ? 'fa-search' :
                                                    activeScreen === 'vessel-certs' ? 'fa-scroll' :
                                                      activeScreen === 'safety-equip' ? 'fa-fire-extinguisher' :
                                                        activeScreen === 'environmental' ? 'fa-leaf' :
                                                          activeScreen === 'crew-comp' ? 'fa-user-shield' :
                                                            activeScreen === 'mgmt-review' ? 'fa-users-rectangle' :
                                                              activeScreen === 'kpi-analytics' ? 'fa-chart-pie' :
                                                                activeScreen === 'reports' ? 'fa-file-lines' :
                                                                  activeScreen === 'budget' ? 'fa-sack-dollar' :
                                                                    activeScreen === 'approvals' ? 'fa-stamp' :
                                                                      activeScreen === 'escalation' ? 'fa-arrow-up-right-from-square' :
                                                                        activeScreen === 'settings' ? 'fa-gear' : 'fa-chart-line'
              } ic`}></i>
            <span>
              {activeScreen === 'profile'
                ? 'My Profile'
                : activeScreen === 'dash'
                  ? 'Dashboard'
                  : activeScreen === 'ism'
                    ? 'ISM Compliance'
                  : activeScreen === 'sms'
                    ? 'SMS Management'
                  : activeScreen === 'doc-control'
                    ? 'Document Control'
                  : activeScreen === 'incidents'
                    ? 'Incident Management'
                  : activeScreen === 'near-miss'
                    ? 'Near Miss Reports'
                  : activeScreen === 'safety-obs'
                    ? 'Safety Observations'
                  : activeScreen === 'risk'
                    ? 'Risk Assessment'
                  : activeScreen === 'drills'
                    ? 'Drill Management'
                  : activeScreen === 'emergency'
                    ? 'Emergency Response'
                  : activeScreen === 'ncr'
                    ? 'NCR Register'
                  : activeScreen === 'int-audit'
                    ? 'Internal Audits'
                  : activeScreen === 'ext-audit'
                    ? 'External Audits'
                  : activeScreen === 'capa'
                    ? 'CAPA Tracker'
                  : activeScreen === 'psc'
                    ? 'Port State Control'
                  : activeScreen === 'flag'
                    ? 'Flag State Compliance'
                  : activeScreen === 'class'
                    ? 'Classification Society'
                  : activeScreen === 'vessel-board'
                    ? 'Vessel Status Board'
                  : activeScreen === 'inspections'
                    ? 'Vessel Inspections'
                  : activeScreen === 'vessel-certs'
                    ? 'Vessel Certificates'
                  : activeScreen === 'safety-equip'
                    ? 'Safety Equipment'
                  : activeScreen === 'environmental'
                    ? 'Environmental Compliance'
                  : activeScreen === 'crew-comp'
                    ? 'Crew Competency'
                  : activeScreen.charAt(0).toUpperCase() + activeScreen.slice(1).replace(/-/g, ' ')}
            </span>
          </div>
          <button
            type="button"
            className="tbtn"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true"></i>
            {sidebarOpen ? (theme === 'dark' ? 'Light' : 'Dark') : null}
          </button>
          <button type="button" className="tbtn orange" onClick={() => nav('escalation')} title="Open Escalation Hub">
            <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalations <span className="nb" style={{ marginLeft: '4px' }}>3</span>
          </button>
          <button type="button" className="tbtn green" onClick={() => { nav('approvals'); switchTab('approvals', 'tp-app-pend'); }} title="Pending approvals">
            <i className="fa-solid fa-stamp"></i> Pending <span className="nb" style={{ marginLeft: '4px' }}>4</span>
          </button>
          <div className="dpa-topbar-menu-wrap" ref={vesselMenuRef}>
            <button
              type="button"
              className={`tbtn dpa-vessels-btn${vesselMenuOpen ? ' dpa-vessels-btn--open' : ''}`}
              onClick={() => setVesselMenuOpen((v) => !v)}
              title="Vessels"
              aria-expanded={vesselMenuOpen}
              aria-haspopup="menu"
            >
              <i className="fa-solid fa-ship" aria-hidden="true"></i>
              Vessel
              <span className="nb" style={{ marginLeft: '6px' }}>{topbarVessels.length}</span>
              <i
                className={`fa-solid ${vesselMenuOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                aria-hidden="true"
                style={{ marginLeft: '8px', fontSize: '11px', opacity: 0.9 }}
              ></i>
            </button>
            {vesselMenuOpen ? (
              <div className="dpa-topbar-dropdown" role="menu" aria-label="Vessels">
                <div className="dpa-topbar-dropdown__head">
                  <span>Vessels (view only)</span>
                  <button
                    type="button"
                    className="tbtn"
                    style={{ padding: '4px 8px', fontSize: '10px' }}
                    onClick={() => { setVesselMenuOpen(false); nav('vessel-board'); }}
                  >
                    Open Board
                  </button>
                </div>
                <div className="dpa-topbar-dropdown__body">
                  {topbarVessels.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      className="dpa-topbar-dropdown__item"
                      role="menuitem"
                      onClick={() => {
                        setVesselMenuOpen(false);
                        nav('vessel-board');
                        toast.success(`${v.name}`);
                      }}
                    >
                      <i className="fa-solid fa-ship" style={{ color: 'var(--brand)' }} aria-hidden="true"></i>
                      <span style={{ flex: 1, textAlign: 'left' }}>{v.name}</span>
                      <span className="dpa-topbar-dropdown__badge">View</span>
                    </button>
                  ))}
                </div>
                <div className="dpa-topbar-dropdown__foot">
                  <button type="button" className="dpa-topbar-dropdown__link" onClick={() => { setVesselMenuOpen(false); nav('inspections'); }}>
                    <i className="fa-solid fa-search" aria-hidden="true"></i> Inspections
                  </button>
                  <button type="button" className="dpa-topbar-dropdown__link" onClick={() => { setVesselMenuOpen(false); nav('vessel-certs'); }}>
                    <i className="fa-solid fa-scroll" aria-hidden="true"></i> Certificates
                  </button>
                </div>
              </div>
            ) : null}
          </div>
          <div className="dpa-notif-wrap" ref={notifBellRef}>
            <button
              type="button"
              className={`tbtn dpa-notif-trigger${notifPanelOpen ? ' dpa-notif-trigger--open' : ''}`}
              onClick={() => setNotifPanelOpen((v) => !v)}
              title="Notifications"
              aria-expanded={notifPanelOpen}
              aria-haspopup="dialog"
            >
              <i className="fa-solid fa-bell" aria-hidden="true"></i>
              {notifUnreadCount > 0 ? (
                <span className="dpa-notif-trigger-badge">{notifUnreadCount > 99 ? '99+' : notifUnreadCount}</span>
              ) : null}
            </button>
            {notifPanelOpen ? (
              <div
                className="dpa-notif-panel"
                role="dialog"
                aria-label="Notifications"
                style={{ top: notifPanelPos.top, right: notifPanelPos.right }}
              >
                <div className="dpa-notif-panel__head">
                  <div className="dpa-notif-panel__head-title">
                    <i className="fa-solid fa-bell dpa-notif-panel__head-bell" aria-hidden="true"></i>
                    <span>Notifications</span>
                  </div>
                  <button
                    type="button"
                    className="dpa-notif-panel__head-close"
                    onClick={() => setNotifPanelOpen(false)}
                    aria-label="Close notifications"
                  >
                    <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                  </button>
                </div>
                <div className="dpa-notif-panel__body">
                  {headerNotifs.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`dpa-notif-item dpa-notif-item--${n.stripe}${n.read ? ' dpa-notif-item--read' : ''}`}
                      onClick={() => markDpaNotifRead(n.id)}
                    >
                      <span className={`dpa-notif-item__stripe dpa-notif-item__stripe--${n.stripe}`} aria-hidden="true" />
                      <span className={`dpa-notif-item__icon dpa-notif-item__icon--${n.iconTone}`} aria-hidden="true">
                        <i className={`fa-solid ${n.icon}`}></i>
                      </span>
                      <span className="dpa-notif-item__text">
                        <span className="dpa-notif-item__title">{n.title}</span>
                        <span className="dpa-notif-item__desc">{n.description}</span>
                        <span className="dpa-notif-item__time">{n.time}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="dpa-notif-panel__foot">
                  <button type="button" className="dpa-notif-panel__btn dpa-notif-panel__btn--secondary" onClick={markAllDpaNotifsRead}>
                    Mark all as read
                  </button>
                  <button type="button" className="dpa-notif-panel__btn dpa-notif-panel__btn--primary" onClick={() => setNotifPanelOpen(false)}>
                    Close
                  </button>
                </div>
              </div>
            ) : null}
          </div>
          <button type="button" className="tbtn" onClick={() => openModal('m-report')} title="Help">
            <i className="fa-solid fa-circle-question"></i>
          </button>
        </header>

        <div id="content">
          {/* ==================== SCREEN 1: DASHBOARD ==================== */}
          {activeScreen === 'dash' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>DPA Dashboard</h2><div className="sub">ISM Safety Management Overview — April 2026</div></div>
                <div className="sh-actions">
                  <button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-plus"></i> Report Incident</button>
                  <button className="tbtn orange"><i className="fa-solid fa-download"></i> Export</button>
                </div>
              </div>
              <div className="ai-panel">
                <div className="ai-label"><i className="fa-solid fa-robot"></i> CrewDex AI Safety Insight</div>
                <p>3 vessels have overdue drill schedules. 8 open NCRs require closure within 14 days — 2 are PSC-related. MV Oceanic Pride has 2 critical safety observations pending review. Environmental compliance score dropped 3% this month — recommend MARPOL refresher training.</p>
              </div>
              <div 
                className={`esc-banner ${escBannerVisible ? '' : 'esc-banner--collapsed'}`} 
                onClick={() => nav('escalation')}
              >
                <div className="ei"><i className="fa-solid fa-triangle-exclamation"></i></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="et">3 Escalations Pending — 1 from Safety Portal, 1 from QHSE, 1 from Technical</div>
                  <div className="es">PSC detention risk MV Crystal Bay, NCR escalation from QHSE audit, Main engine safety system alert from Technical</div>
                </div>
                <button
                  type="button"
                  className="esc-banner-collapse-btn"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent navigation to escalation screen
                    setEscBannerVisible(false);
                  }}
                  title="Collapse Banner"
                  aria-label="Collapse Banner"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">Fleet Safety Score</div><div className="kv" style={{ color: 'var(--brand)' }}>87.4%</div><div className="pb"><div className="pf brand" style={{ width: '87.4%' }}></div></div></div>
                <div className="kpi"><div className="kl">Open Incidents</div><div className="kv" style={{ color: 'var(--danger)' }}>5</div><div className="kd" style={{ color: 'var(--danger)' }}><i className="fa-solid fa-arrow-up"></i> +2 this week</div></div>
                <div className="kpi"><div className="kl">Open NCRs</div><div className="kv" style={{ color: 'var(--gold)' }}>8</div><div className="kd" style={{ color: 'var(--text2)' }}>2 overdue</div></div>
                <div className="kpi"><div className="kl">Drills Completed (MTD)</div><div className="kv" style={{ color: 'var(--success)' }}>34</div><div className="kd" style={{ color: 'var(--success)' }}><i className="fa-solid fa-check"></i> 92% on schedule</div></div>
                <div className="kpi"><div className="kl">PSC Detentions (YTD)</div><div className="kv" style={{ color: 'var(--success)' }}>0</div><div className="kd" style={{ color: 'var(--success)' }}>Zero detention record</div></div>
                <div className="kpi"><div className="kl">ISM DOC Validity</div><div className="kv" style={{ color: 'var(--success)' }}>Valid</div><div className="kd" style={{ color: 'var(--text2)' }}>Exp: Dec 2027</div></div>
              </div>
              <div className="row">
                <div className="c2 card">
                  <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Vessel Safety Status</h3><button className="tbtn" type="button" onClick={() => nav('vessel-board')}>View All</button></div>
                  <table>
                    <thead><tr><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Safety Score</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Open NCRs</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Drill</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                    <tbody>
                      <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>82%</td><td style={{ color: 'var(--gold)' }}>3</td><td>Apr 22</td><td><span className="b b-gold"><i className="fa-solid fa-exclamation-triangle"></i> Attention</span></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>94%</td><td>0</td><td>Apr 25</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Compliant</span></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>78%</td><td style={{ color: 'var(--danger)' }}>4</td><td>Apr 18</td><td><span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>91%</td><td>1</td><td>Apr 26</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Compliant</span></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>88%</td><td>0</td><td>Apr 24</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Compliant</span></td></tr>
                    </tbody>
                  </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                </div>
                <div className="c2 card">
                  <div className="ch"><h3><i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> Recent Incidents</h3><button className="tbtn danger" type="button" onClick={() => { nav('incidents'); switchTab('incidents', 'tp-inc-open'); }}>View All (5)</button></div>
                  <div className="tl-item tl-item--clickable" role="button" tabIndex={0} onClick={() => openModal('m-incident')} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal('m-incident'); } }}><div className="tl-dot" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'rgba(232,69,69,.1)' }}><i className="fa-solid fa-fire"></i></div><div className="tl-body"><div className="tt">Near collision during maneuvering — MV Crystal Bay</div><div className="tm">INC-2026-042 | Serious | 8h ago | Reported by Master</div></div></div>
                  <div className="tl-item tl-item--clickable" role="button" tabIndex={0} onClick={() => openModal('m-incident')} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal('m-incident'); } }}><div className="tl-dot" style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background: 'rgba(244,185,66,.1)' }}><i className="fa-solid fa-user-injured"></i></div><div className="tl-body"><div className="tt">Crew injury during mooring — MV Oceanic Pride</div><div className="tm">INC-2026-041 | Medium | 1d ago | Reported by C. Officer</div></div></div>
                  <div className="tl-item tl-item--clickable" role="button" tabIndex={0} onClick={() => openModal('m-incident')} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal('m-incident'); } }}><div className="tl-dot" style={{ borderColor: 'var(--brand)', color: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-oil-can"></i></div><div className="tl-body"><div className="tt">Minor oil spill during bunkering — MT Pacific Star</div><div className="tm">INC-2026-040 | Low | 2d ago | Contained</div></div></div>
                </div>
              </div>
              <div className="row row-dash-bottom-row">
                <div className="c3 card card-dash-chart"><div className="ch"><h3>Incidents by Type (YTD)</h3></div>
                  <div className="chart-bars">
                    <div className="bar-col"><div className="bar-val">12</div><div className="bar" style={{ height: '80%', background: 'var(--danger)' }}></div><div className="bar-lbl">Injury</div></div>
                    <div className="bar-col"><div className="bar-val">8</div><div className="bar" style={{ height: '55%', background: 'var(--brand)' }}></div><div className="bar-lbl">Nav</div></div>
                    <div className="bar-col"><div className="bar-val">5</div><div className="bar" style={{ height: '35%', background: 'var(--gold)' }}></div><div className="bar-lbl">Env</div></div>
                    <div className="bar-col"><div className="bar-val">3</div><div className="bar" style={{ height: '22%', background: '#1a8fe3' }}></div><div className="bar-lbl">Fire</div></div>
                    <div className="bar-col"><div className="bar-val">2</div><div className="bar" style={{ height: '15%', background: 'var(--purple)' }}></div><div className="bar-lbl">Equip</div></div>
                  </div>
                </div>
                <div className="c3 card card-dash-chart"><div className="ch"><h3>NCR Status</h3></div>
                  <div className="donut-wrap"><div className="donut" style={{ background: 'conic-gradient(var(--danger) 0% 25%,var(--gold) 25% 50%,var(--success) 50% 85%,var(--text2) 85% 100%)' }}><div className="donut-center">48</div></div>
                    <div className="donut-legend"><div className="dl"><div className="dot" style={{ background: 'var(--danger)' }}></div> Overdue — 2</div><div className="dl"><div className="dot" style={{ background: 'var(--gold)' }}></div> Open — 6</div><div className="dl"><div className="dot" style={{ background: 'var(--success)' }}></div> Closed — 34</div><div className="dl"><div className="dot" style={{ background: 'var(--text2)' }}></div> Verified — 6</div></div></div>
                </div>
                <div className="c3 card"><div className="ch"><h3>Quick Actions</h3></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button className="tbtn pri" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-vessel-notify')}><i className="fa-solid fa-bullhorn"></i> Issue Safety Alert</button>
                    <button className="tbtn orange" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation"></i> Raise NCR</button>
                    <button className="tbtn blue" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-drill')}><i className="fa-solid fa-clipboard-list"></i> Issue Drill Directive</button>
                    <button className="tbtn gold" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-audit')}><i className="fa-solid fa-magnifying-glass"></i> Plan Audit</button>
                    <button className="tbtn green" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-inspection')}><i className="fa-solid fa-clipboard-check"></i> Plan Inspection</button>
                    <button className="tbtn" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate to MD</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SCREEN 2: ISM COMPLIANCE ==================== */}
          {activeScreen === 'ism' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>ISM Compliance</h2><div className="sub">International Safety Management System — DOC & SMC Tracking</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-audit')}><i className="fa-solid fa-plus"></i> Schedule ISM Audit</button></div>
              </div>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">DOC Status</div><div className="kv" style={{ color: 'var(--success)' }}>Valid</div><div className="kd">Expires: Dec 15, 2027</div></div>
                <div className="kpi"><div className="kl">SMC Vessels</div><div className="kv">5/5</div><div className="kd" style={{ color: 'var(--success)' }}>All valid</div></div>
                <div className="kpi"><div className="kl">ISM Audits (YTD)</div><div className="kv">7</div><div className="kd">3 internal, 4 external</div></div>
                <div className="kpi"><div className="kl">ISM NCRs Open</div><div className="kv" style={{ color: 'var(--gold)' }}>3</div><div className="kd">Due within 30d</div></div>
              </div>
              <div className="tabs">
                <button className={`tb ${activeTabs.ism === 'tp-ism-doc' ? 'active' : ''}`} onClick={() => switchTab('ism', 'tp-ism-doc')}>DOC & SMC</button>
                <button className={`tb ${activeTabs.ism === 'tp-ism-elements' ? 'active' : ''}`} onClick={() => switchTab('ism', 'tp-ism-elements')}>ISM Elements</button>
                <button className={`tb ${activeTabs.ism === 'tp-ism-history' ? 'active' : ''}`} onClick={() => switchTab('ism', 'tp-ism-history')}>Audit History</button>
              </div>
              <div className="tab-panels">
                {activeTabs.ism === 'tp-ism-doc' && (
                  <div className="tp active">
                    <table>
                      <thead><tr><th><div className="th-content"><span>Document</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel / Company</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Issue Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Expiry</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Interim Audit</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td style={{ fontWeight: 600 }}>Document of Compliance (DOC)</td><td>CrewDex Maritime Ltd</td><td>Dec 15, 2022</td><td>Dec 15, 2027</td><td>Dec 2024 <i className="fa-solid fa-check" aria-label="Completed"></i></td><td><span className="b b-green">Valid</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>SMC — MV Oceanic Pride</td><td>MV Oceanic Pride</td><td>Mar 10, 2023</td><td>Mar 10, 2028</td><td>Mar 2025 <i className="fa-solid fa-check" aria-label="Completed"></i></td><td><span className="b b-green">Valid</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>SMC — MT Pacific Star</td><td>MT Pacific Star</td><td>Jun 05, 2023</td><td>Jun 05, 2028</td><td>Jun 2025 (due)</td><td><span className="b b-gold">Interim Due</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>SMC — MV Crystal Bay</td><td>MV Crystal Bay</td><td>Sep 20, 2022</td><td>Sep 20, 2027</td><td>Sep 2024 <i className="fa-solid fa-check" aria-label="Completed"></i></td><td><span className="b b-green">Valid</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>SMC — MT Global Horizon</td><td>MT Global Horizon</td><td>Jan 15, 2024</td><td>Jan 15, 2029</td><td>N/A (new)</td><td><span className="b b-green">Valid</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>SMC — MV Sea Venture</td><td>MV Sea Venture</td><td>Aug 08, 2023</td><td>Aug 08, 2028</td><td>Aug 2025 (due)</td><td><span className="b b-gold">Interim Due</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                      </tbody>
                    </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.ism === 'tp-ism-elements' && (
                  <div className="tp active">
                    <table>
                      <thead><tr><th><div className="th-content"><span>#</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>ISM Code Element</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Company Score</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Fleet Average</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Reviewed</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>1</td><td>General (Safety & Environment Policy)</td><td>95%</td><td>93%</td><td>Mar 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>2</td><td>Safety & Environmental Protection Policy</td><td>92%</td><td>90%</td><td>Mar 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>3</td><td>Company Responsibilities & Authority</td><td>88%</td><td>86%</td><td>Feb 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>4</td><td>Designated Person(s) Ashore</td><td>97%</td><td>95%</td><td>Apr 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>5</td><td>Master's Responsibility & Authority</td><td>90%</td><td>88%</td><td>Mar 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>6</td><td>Resources & Personnel</td><td>84%</td><td>82%</td><td>Feb 2026</td><td><span className="b b-gold">Review</span></td></tr>
                        <tr><td>7</td><td>Shipboard Operations</td><td>86%</td><td>85%</td><td>Mar 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>8</td><td>Emergency Preparedness</td><td>91%</td><td>89%</td><td>Apr 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>9</td><td>Reports & Analysis (NC, Accidents, Hazards)</td><td>82%</td><td>80%</td><td>Apr 2026</td><td><span className="b b-gold">Review</span></td></tr>
                        <tr><td>10</td><td>Maintenance of Ship & Equipment</td><td>79%</td><td>78%</td><td>Feb 2026</td><td><span className="b b-gold">Review</span></td></tr>
                        <tr><td>11</td><td>Documentation</td><td>93%</td><td>91%</td><td>Mar 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>12</td><td>Company Verification, Review & Evaluation</td><td>87%</td><td>85%</td><td>Apr 2026</td><td><span className="b b-green">Compliant</span></td></tr>
                      </tbody>
                    </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.ism === 'tp-ism-history' && (
                  <div className="tp active">
                    <table>
                      <thead><tr><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel / Company</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Auditor</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Findings</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>NCRs</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Result</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>Apr 10, 2026</td><td><span className="b b-blue">Internal</span></td><td>MV Oceanic Pride</td><td>DPA Team</td><td>4</td><td>1</td><td><span className="b b-green">Satisfactory</span></td></tr>
                        <tr><td>Mar 18, 2026</td><td><span className="b b-brand">External (Flag)</span></td><td>MT Pacific Star</td><td>Panama Maritime</td><td>2</td><td>0</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>Feb 22, 2026</td><td><span className="b b-blue">Internal</span></td><td>MV Crystal Bay</td><td>DPA Team</td><td>6</td><td>3</td><td><span className="b b-gold">Conditional</span></td></tr>
                        <tr><td>Jan 15, 2026</td><td><span className="b b-purple">Class (DNV)</span></td><td>MT Global Horizon</td><td>DNV GL</td><td>1</td><td>0</td><td><span className="b b-green">Compliant</span></td></tr>
                      </tbody>
                    </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 3: SMS MANAGEMENT ==================== */}
          {activeScreen === 'sms' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>SMS Management</h2><div className="sub">SMS Policy, Procedures & Operational Controls</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-sms-doc')}><i className="fa-solid fa-plus"></i> New SMS Document</button><button className="tbtn orange"><i className="fa-solid fa-sync"></i> Review Cycle</button></div>
              </div>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">SMS Documents</div><div className="kv">142</div><div className="kd">12 under review</div></div>
                <div className="kpi"><div className="kl">Last Management Review</div><div className="kv" style={{ fontSize: '18px' }}>Mar 15, 2026</div><div className="kd" style={{ color: 'var(--success)' }}>On schedule</div></div>
                <div className="kpi"><div className="kl">Policy Version</div><div className="kv" style={{ fontSize: '18px' }}>v4.2</div><div className="kd">Updated Feb 2026</div></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Doc ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Title</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Category</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Rev</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Updated</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Next Review</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>SMS-001</td><td style={{ fontWeight: 600 }}>Safety & Environmental Protection Policy</td><td>Policy</td><td>4.2</td><td>Feb 10, 2026</td><td>Feb 2027</td><td><span className="b b-green">Current</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                  <tr><td>SMS-010</td><td style={{ fontWeight: 600 }}>Emergency Muster & Abandon Ship Procedure</td><td>Procedure</td><td>3.1</td><td>Jan 18, 2026</td><td>Jan 2027</td><td><span className="b b-green">Current</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                  <tr><td>SMS-024</td><td style={{ fontWeight: 600 }}>Enclosed Space Entry Procedure</td><td>Procedure</td><td>2.5</td><td>Mar 22, 2026</td><td>Mar 2027</td><td><span className="b b-green">Current</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                  <tr><td>SMS-035</td><td style={{ fontWeight: 600 }}>Hot Work Permit Procedure</td><td>Procedure</td><td>2.0</td><td>Nov 05, 2025</td><td>May 2026</td><td><span className="b b-gold">Review Due</span></td><td><button className="tbtn"><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                  <tr><td>SMS-042</td><td style={{ fontWeight: 600 }}>Navigation in Restricted Waters</td><td>Work Instruction</td><td>1.8</td><td>Dec 14, 2025</td><td>Jun 2026</td><td><span className="b b-green">Current</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 4: DOCUMENT CONTROL ==================== */}
          {activeScreen === 'doc-control' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Document Control</h2><div className="sub">Controlled document registry — ISM Code Section 11</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-upload-doc')}><i className="fa-solid fa-upload"></i> Upload Document</button><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export Registry</button></div>
              </div>
              <div className="fbar">
                <div className="sb2"><i className="fa-solid fa-search"></i><input placeholder="Search documents..." /></div>
                <select className="fsel"><option>All Types</option><option>Policy</option><option>Procedure</option><option>Form</option><option>Checklist</option><option>Certificate</option><option>Report</option></select>
                <select className="fsel"><option>All Vessels</option><option>Company-wide</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option></select>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Doc ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Title</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Rev</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Controlled</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>DOC-001</td><td style={{ fontWeight: 600 }}>Company Safety Policy</td><td>Policy</td><td>All</td><td>4.2</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Current</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></td></tr>
                  <tr><td>DOC-015</td><td style={{ fontWeight: 600 }}>Risk Assessment Template</td><td>Form</td><td>All</td><td>3.0</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Current</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></td></tr>
                  <tr><td>DOC-028</td><td style={{ fontWeight: 600 }}>Bridge Checklist — Departure</td><td>Checklist</td><td>All</td><td>2.1</td><td><span className="b b-green">Yes</span></td><td><span className="b b-gold">Review Due</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                  <tr><td>DOC-042</td><td style={{ fontWeight: 600 }}>PSC Inspection Report — MV Crystal Bay</td><td>Report</td><td>MV Crystal Bay</td><td>1.0</td><td><span className="b b-gray">No</span></td><td><span className="b b-blue">Filed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 5: INCIDENTS ==================== */}
          {activeScreen === 'incidents' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Incident Management</h2><div className="sub">Monitor & investigate vessel-reported safety incidents — ISM Code Section 9</div></div>
                <div className="sh-actions">
                  <button className="tbtn pri" onClick={() => openModal('m-vessel-notify')}><i className="fa-solid fa-bullhorn"></i> Issue Safety Alert</button>
                  <button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button>
                </div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> Incidents are reported by vessel Masters and Officers. DPA reviews, investigates, raises NCRs, and escalates as needed.</CollapsibleNotice>
              <div className="tabs">
                <button className={`tb ${activeTabs.incidents === 'tp-inc-open' ? 'active' : ''}`} onClick={() => switchTab('incidents', 'tp-inc-open')}>Open (5)</button>
                <button className={`tb ${activeTabs.incidents === 'tp-inc-inv' ? 'active' : ''}`} onClick={() => switchTab('incidents', 'tp-inc-inv')}>Under Investigation (3)</button>
                <button className={`tb ${activeTabs.incidents === 'tp-inc-closed' ? 'active' : ''}`} onClick={() => switchTab('incidents', 'tp-inc-closed')}>Closed (42)</button>
              </div>
              <div className="tab-panels" id="inc-panels">
                {activeTabs.incidents === 'tp-inc-open' && (
                  <div className="tp active" id="tp-inc-open">
                    <table><thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Severity</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Reported By</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td><span className="incident-id">INC-2026-042</span></td><td>Apr 27</td><td>MV Crystal Bay</td><td><span className="b b-red">Navigation</span></td><td><span className="b b-red">Serious</span></td><td>Master</td><td>Near collision during maneuvering in port</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Investigate</button> <button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button> <button className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Escalate</button></td></tr>
                        <tr><td><span className="incident-id">INC-2026-041</span></td><td>Apr 26</td><td>MV Oceanic Pride</td><td><span className="b b-gold">Injury</span></td><td><span className="b b-gold">Medium</span></td><td>C. Officer</td><td>Crew member hand injury during mooring</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Investigate</button> <button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button></td></tr>
                        <tr><td><span className="incident-id">INC-2026-040</span></td><td>Apr 25</td><td>MT Pacific Star</td><td><span className="b b-teal">Environmental</span></td><td><span className="b b-blue">Low</span></td><td>C. Engineer</td><td>Minor oil spill during bunkering — contained</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Investigate</button> <button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button></td></tr>
                        <tr><td><span className="incident-id">INC-2026-039</span></td><td>Apr 23</td><td>MT Global Horizon</td><td><span className="b b-purple">Equipment</span></td><td><span className="b b-blue">Low</span></td><td>2nd Engineer</td><td>Lifeboat davit winch motor failure</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn" onClick={() => openModal('m-incident')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button> <button className="tbtn" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i> Escalate to Tech</button></td></tr>
                        <tr><td><span className="incident-id">INC-2026-038</span></td><td>Apr 20</td><td>MV Sea Venture</td><td><span className="b b-gold">Injury</span></td><td><span className="b b-blue">Low</span></td><td>Bosun</td><td>Slip on wet deck — minor bruising</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn" onClick={() => openModal('m-incident')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button> <button className="tbtn success"><i className="fa-solid fa-check" aria-hidden="true"></i> Acknowledge</button></td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.incidents === 'tp-inc-inv' && (
                  <div className="tp active" id="tp-inc-inv">
                    <table><thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Investigator</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Started</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Due</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Progress</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td><span className="incident-id">INC-2026-037</span></td><td>MV Crystal Bay</td><td>Fire alarm false activation</td><td>Safety Supt.</td><td>Apr 15</td><td>May 15</td><td><div className="pb" style={{ width: '120px' }}><div className="pf a" style={{ width: '60%' }}></div></div></td></tr>
                        <tr><td><span className="incident-id">INC-2026-035</span></td><td>MV Oceanic Pride</td><td>Cargo securing failure</td><td>DPA</td><td>Apr 08</td><td>May 08</td><td><div className="pb" style={{ width: '120px' }}><div className="pf a" style={{ width: '80%' }}></div></div></td></tr>
                        <tr><td><span className="incident-id">INC-2026-033</span></td><td>MT Pacific Star</td><td>Engine room flooding (minor)</td><td>Safety Mgr.</td><td>Apr 02</td><td>May 02</td><td><div className="pb" style={{ width: '120px' }}><div className="pf g" style={{ width: '95%' }}></div></div></td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.incidents === 'tp-inc-closed' && (
                  <div className="tp active" id="tp-inc-closed">
                    <table><thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Severity</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Root Cause</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>CAPA</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Closed Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td><span className="incident-id">INC-2026-030</span></td><td>MV Sea Venture</td><td>Injury</td><td>Low</td><td>Inadequate PPE usage</td><td>CAPA-2026-018</td><td>Apr 12</td></tr>
                        <tr><td><span className="incident-id">INC-2026-028</span></td><td>MT Global Horizon</td><td>Navigation</td><td>Medium</td><td>Bridge team fatigue</td><td>CAPA-2026-016</td><td>Apr 05</td></tr>
                        <tr><td><span className="incident-id">INC-2026-025</span></td><td>MV Crystal Bay</td><td>Equipment</td><td>Low</td><td>Maintenance overdue</td><td>CAPA-2026-014</td><td>Mar 28</td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 6: NEAR MISSES ==================== */}
          {activeScreen === 'near-miss' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Near Miss Reports</h2><div className="sub">Monitor vessel-reported near-misses — ISM Code continuous improvement</div></div>
                <div className="sh-actions"><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button></div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> Near-misses are reported by crew on board. DPA monitors trends, acknowledges reports, and flags items requiring follow-up or NCR.</CollapsibleNotice>
              <CollapsibleNotice className="al al-w"><i className="fa-solid fa-chart-line"></i> <strong>Target:</strong> 10+ near-miss reports per vessel per month. Current fleet average: <strong>7.2</strong> — below target. Issue directive via Safety Portal to encourage reporting culture.</CollapsibleNotice>
              <table>
                <thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Category</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Potential Severity</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Reported By</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>DPA Action</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>NM-2026-089</td><td>Apr 27</td><td>MV Oceanic Pride</td><td><span className="b b-red">Fall from Height</span></td><td><span className="b b-red">High</span></td><td>AB Seaman</td><td>Unsecured scaffolding during painting</td><td><span className="b b-brand">Under Review</span></td><td><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button> <button className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Escalate</button></td></tr>
                  <tr><td>NM-2026-088</td><td>Apr 26</td><td>MT Pacific Star</td><td><span className="b b-gold">Enclosed Space</span></td><td><span className="b b-red">High</span></td><td>3rd Officer</td><td>Entry without atmosphere testing</td><td><span className="b b-brand">Under Review</span></td><td><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button> <button className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Escalate</button></td></tr>
                  <tr><td>NM-2026-087</td><td>Apr 25</td><td>MV Crystal Bay</td><td><span className="b b-blue">Lifting Ops</span></td><td><span className="b b-gold">Medium</span></td><td>Bosun</td><td>Crane wire showing signs of wear — near snap</td><td><span className="b b-green">Addressed</span></td><td><button className="tbtn success"><i className="fa-solid fa-check-double" aria-hidden="true"></i> Acknowledged</button></td></tr>
                  <tr><td>NM-2026-086</td><td>Apr 24</td><td>MV Sea Venture</td><td><span className="b b-teal">Mooring</span></td><td><span className="b b-gold">Medium</span></td><td>C. Officer</td><td>Snap-back zone violation during mooring</td><td><span className="b b-green">Addressed</span></td><td><button className="tbtn success"><i className="fa-solid fa-check-double" aria-hidden="true"></i> Acknowledged</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 7: SAFETY OBSERVATIONS ==================== */}
          {activeScreen === 'safety-obs' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Safety Observations</h2><div className="sub">Monitor vessel-reported behavioral safety observations — received from Safety Portal</div></div>
                <div className="sh-actions"><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button><button className="tbtn" onClick={() => openModal('m-vessel-notify')}><i className="fa-solid fa-bullhorn"></i> Issue Directive</button></div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> Observations are logged by vessel crew and Safety Officers. DPA monitors trends, flags unsafe patterns, and issues fleet-wide directives.</CollapsibleNotice>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">Total Observations (YTD)</div><div className="kv">312</div><div className="kd" style={{ color: 'var(--success)' }}>+18% vs target</div></div>
                <div className="kpi"><div className="kl">Safe Behaviors</div><div className="kv" style={{ color: 'var(--success)' }}>78%</div><div className="kd">vs 72% last quarter</div></div>
                <div className="kpi"><div className="kl">Unsafe Corrected</div><div className="kv" style={{ color: 'var(--brand)' }}>92%</div><div className="kd">On-the-spot corrections</div></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Category</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Observer</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Action Taken</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>OBS-312</td><td>Apr 27</td><td>MV Oceanic Pride</td><td>PPE</td><td><span className="b b-red">Unsafe</span></td><td>Safety Officer</td><td>No hard hat in cargo area</td><td>Corrected on spot, toolbox talk scheduled</td></tr>
                  <tr><td>OBS-311</td><td>Apr 26</td><td>MT Pacific Star</td><td>Housekeeping</td><td><span className="b b-green">Safe</span></td><td>C. Officer</td><td>Excellent engine room cleanliness</td><td>Positive feedback given</td></tr>
                  <tr><td>OBS-310</td><td>Apr 25</td><td>MV Crystal Bay</td><td>Lifting</td><td><span className="b b-red">Unsafe</span></td><td>Bosun</td><td>Sling not inspected before use</td><td>Corrected, crew briefed</td></tr>
                  <tr><td>OBS-309</td><td>Apr 24</td><td>MV Sea Venture</td><td>Navigation</td><td><span className="b b-green">Safe</span></td><td>Master</td><td>Bridge team communication excellent during arrival</td><td>Commendation logged</td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 8: RISK ASSESSMENT ==================== */}
          {activeScreen === 'risk' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Risk Assessment</h2><div className="sub">Review vessel risk registers & job safety analyses — approve or request revision</div></div>
                <div className="sh-actions">
                  <button type="button" className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button>
                  <button type="button" className="tbtn pri" onClick={() => openModal('m-vessel-notify')}><i className="fa-solid fa-bullhorn"></i> Issue Risk Directive</button>
                </div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> Risk assessments are prepared by vessel Safety Officers. DPA reviews, approves, or requests revision. Fleet-level risks are managed here.</CollapsibleNotice>
              <div className="tabs">
                <button className={`tb ${activeTabs.risk === 'tp-risk-reg' ? 'active' : ''}`} onClick={() => switchTab('risk', 'tp-risk-reg')}>Risk Register</button>
                <button className={`tb ${activeTabs.risk === 'tp-risk-matrix' ? 'active' : ''}`} onClick={() => switchTab('risk', 'tp-risk-matrix')}>Risk Matrix</button>
                <button className={`tb ${activeTabs.risk === 'tp-risk-jsa' ? 'active' : ''}`} onClick={() => switchTab('risk', 'tp-risk-jsa')}>JSA Templates</button>
              </div>
              <div className="tab-panels" id="risk-panels">
                {activeTabs.risk === 'tp-risk-reg' && (
                  <div className="tp active" id="tp-risk-reg">
                    <table>
                      <thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Hazard</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Category</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Likelihood</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Severity</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Risk Level</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Controls</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Review Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>RA-001</td><td>Enclosed space entry</td><td>Operational</td><td>3</td><td>5</td><td><span className="b b-red">High (15)</span></td><td>Permit system, atmosphere testing, standby man</td><td>All</td><td>Jun 2026</td><td><button className="tbtn" onClick={() => openModal('m-risk')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                        <tr><td>RA-002</td><td>Mooring operations</td><td>Operational</td><td>3</td><td>4</td><td><span className="b b-red">High (12)</span></td><td>Snap-back zones, PPE, team briefing</td><td>All</td><td>Jun 2026</td><td><button className="tbtn" onClick={() => openModal('m-risk')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                        <tr><td>RA-003</td><td>Hot work on deck</td><td>Fire</td><td>2</td><td>5</td><td><span className="b b-gold">Medium (10)</span></td><td>Hot work permit, fire watch, extinguishers</td><td>All</td><td>Jul 2026</td><td><button className="tbtn" onClick={() => openModal('m-risk')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                        <tr><td>RA-004</td><td>Heavy weather navigation</td><td>Navigation</td><td>3</td><td>3</td><td><span className="b b-gold">Medium (9)</span></td><td>Weather routing, speed reduction, securing cargo</td><td>All</td><td>May 2026</td><td><button className="tbtn" onClick={() => openModal('m-risk')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                        <tr><td>RA-005</td><td>Cargo handling crane ops</td><td>Lifting</td><td>2</td><td>4</td><td><span className="b b-gold">Medium (8)</span></td><td>Certified operators, SWL checks, exclusion zone</td><td>Bulk carriers</td><td>Jun 2026</td><td><button className="tbtn" onClick={() => openModal('m-risk')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                      </tbody>
                    </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.risk === 'tp-risk-matrix' && (
                  <div className="tp active" id="tp-risk-matrix">
                    <div className="card risk-matrix-card">
                      <div className="risk-matrix-head">
                        <div className="risk-matrix-head-text">
                          <h3>5×5 risk matrix</h3>
                          <p className="risk-matrix-desc">Each cell is likelihood × consequence. Higher scores toward the top-right need stronger controls.</p>
                        </div>
                        <div className="risk-matrix-legend" aria-hidden="true">
                          <span className="rm-leg"><span className="rm-swatch rm-b1" /> Low 1–4</span>
                          <span className="rm-leg"><span className="rm-swatch rm-b2" /> Med 5–8</span>
                          <span className="rm-leg"><span className="rm-swatch rm-b3" /> Elevated 9–12</span>
                          <span className="rm-leg"><span className="rm-swatch rm-b4" /> High 13–16</span>
                          <span className="rm-leg"><span className="rm-swatch rm-b5" /> Critical 17–25</span>
                        </div>
                      </div>
                      <div className="risk-matrix-scroll">
                        <table className="risk-matrix-table" aria-label="Five by five risk matrix; cell values are likelihood times consequence">
                          <thead>
                            <tr>
                              <th className="risk-matrix-corner" scope="col">
                                <span className="rm-axis-muted">L</span>
                                <span className="rm-axis-div">/</span>
                                <span className="rm-axis-muted">C</span>
                              </th>
                              {RISK_MATRIX_CONSEQUENCE.map((c) => (
                                <th key={c.n} scope="col" className="risk-matrix-col-h">
                                  <span className="rm-h-num">{c.n}</span>
                                  <span className="rm-h-lab">{c.label}</span>
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {RISK_MATRIX_LIKELIHOOD_ROWS.map((row) => (
                              <tr key={row.n}>
                                <th scope="row" className="risk-matrix-row-h">
                                  <span className="rm-r-num">{row.n}</span>
                                  <span className="rm-r-lab">{row.label}</span>
                                </th>
                                {row.scores.map((score) => (
                                  <td
                                    key={`${row.n}-${score}`}
                                    className={`rm-cell ${riskMatrixScoreBand(score)}${score === 25 ? ' rm-apex' : ''}`}
                                  >
                                    {score}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabs.risk === 'tp-risk-jsa' && (
                  <div className="tp active" id="tp-risk-jsa">
                    <div className="fg">
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-anchor" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Mooring Operations JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 3.1 | All vessels | 12 hazards identified</div><div style={{ marginTop: 8 }}><button type="button" className="tbtn" onClick={() => openModal('m-jsa-mooring')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-door-open" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Enclosed Space Entry JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 2.4 | All vessels | 8 hazards identified</div><div style={{ marginTop: 8 }}><button type="button" className="tbtn" onClick={() => openModal('m-jsa-enclosed')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-fire" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Hot Work JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 2.0 | All vessels | 10 hazards identified</div><div style={{ marginTop: 8 }}><button type="button" className="tbtn" onClick={() => openModal('m-jsa-hotwork')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-helicopter" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Helicopter Operations JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 1.2 | Offshore vessels | 6 hazards identified</div><div style={{ marginTop: 8 }}><button type="button" className="tbtn" onClick={() => openModal('m-jsa-heli')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button> <button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 9: DRILL MANAGEMENT ==================== */}
          {activeScreen === 'drills' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Drill Management</h2><div className="sub">Monitor vessel drill compliance — SOLAS & ISM requirements</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-drill')}><i className="fa-solid fa-clipboard-list"></i> Issue Drill Directive</button><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button></div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> Drills are scheduled and executed by vessel Masters. DPA monitors completion rates, flags non-compliance, and issues drill directives when additional drills are needed.</CollapsibleNotice>
              <div className="tabs">
                <button className={`tb ${activeTabs.drills === 'tp-drill-sched' ? 'active' : ''}`} onClick={() => switchTab('drills', 'tp-drill-sched')}>Schedule</button>
                <button className={`tb ${activeTabs.drills === 'tp-drill-log' ? 'active' : ''}`} onClick={() => switchTab('drills', 'tp-drill-log')}>Completed Log</button>
                <button className={`tb ${activeTabs.drills === 'tp-drill-reqs' ? 'active' : ''}`} onClick={() => switchTab('drills', 'tp-drill-reqs')}>SOLAS Requirements</button>
              </div>
              <div className="tab-panels" id="drill-panels">
                {activeTabs.drills === 'tp-drill-sched' && (
                  <div className="tp active" id="tp-drill-sched">
                    <table>
                      <thead><tr><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Drill Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Scheduled</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Frequency</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Done</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>MV Oceanic Pride</td><td>Fire &amp; Abandon Ship</td><td>May 01, 2026</td><td>Monthly</td><td>Apr 01</td><td><span className="b b-green">Scheduled</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                        <tr><td>MT Pacific Star</td><td>Oil Spill Response</td><td>May 03, 2026</td><td>Monthly</td><td>Apr 03</td><td><span className="b b-green">Scheduled</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                        <tr><td>MV Crystal Bay</td><td>Man Overboard</td><td>Apr 28, 2026</td><td>Monthly</td><td>Mar 28</td><td><span className="b b-gold">Due Today</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                        <tr><td>MT Global Horizon</td><td>Enclosed Space Rescue</td><td>Apr 22, 2026</td><td>Bi-monthly</td><td>Feb 22</td><td><span className="b b-red">Overdue</span></td><td><button className="tbtn danger"><i className="fa-solid fa-calendar-day" aria-hidden="true"></i> Reschedule</button></td></tr>
                        <tr><td>MV Sea Venture</td><td>Security (ISPS)</td><td>May 05, 2026</td><td>Quarterly</td><td>Feb 05</td><td><span className="b b-green">Scheduled</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                      </tbody>
                    </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.drills === 'tp-drill-log' && (
                  <div className="tp active" id="tp-drill-log">
                    <table><thead><tr><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Drill Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Duration</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Participants</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Rating</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Deficiencies</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>Apr 25</td><td>MT Pacific Star</td><td>Fire &amp; Abandon Ship</td><td>45 min</td><td>28/28</td><td><span className="b b-green">Good</span></td><td>0</td></tr>
                        <tr><td>Apr 22</td><td>MV Oceanic Pride</td><td>Man Overboard</td><td>30 min</td><td>24/24</td><td><span className="b b-gold">Fair</span></td><td>2 — Slow response, MOB marker not deployed</td></tr>
                        <tr><td>Apr 18</td><td>MV Crystal Bay</td><td>Fire</td><td>40 min</td><td>22/22</td><td><span className="b b-green">Good</span></td><td>0</td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.drills === 'tp-drill-reqs' && (
                  <div className="tp active" id="tp-drill-reqs">
                    <table><thead><tr><th><div className="th-content"><span>Drill Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Regulation</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Frequency</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Requirement</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td style={{ fontWeight: 600 }}>Abandon Ship</td><td>SOLAS III/19.3</td><td>Monthly</td><td>Within 24h of leaving port if &gt;25% crew change</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Fire</td><td>SOLAS III/19.3</td><td>Monthly</td><td>Each crew member participates in at least one fire drill per month</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Man Overboard</td><td>SOLAS III/19.3</td><td>Monthly</td><td>Rescue boat launched at least once every 3 months</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Oil Spill Response</td><td>MARPOL / SOPEP</td><td>Monthly</td><td>All vessels carrying oil in bulk</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Security (ISPS)</td><td>ISPS Code</td><td>Quarterly</td><td>With changes in security level or threat assessment</td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Enclosed Space Rescue</td><td>MSC.1/Circ.1401</td><td>Bi-monthly</td><td>With entry equipment and breathing apparatus</td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 10: EMERGENCY RESPONSE ==================== */}
          {activeScreen === 'emergency' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Emergency Response</h2><div className="sub">Emergency response plans, contacts & activation protocols — ISM Code Section 8</div></div>
                <div className="sh-actions"><button className="tbtn danger" onClick={() => openModal('m-emergency')}><i className="fa-solid fa-bell"></i> Activate Emergency</button><button className="tbtn pri"><i className="fa-solid fa-phone"></i> Emergency Contacts</button></div>
              </div>
              <CollapsibleNotice className="al al-d"><i className="fa-solid fa-triangle-exclamation"></i> <strong>No active emergencies.</strong> All vessels reporting normal operations. Last emergency drill: Apr 22, 2026.</CollapsibleNotice>
              <div className="row">
                <div className="c2 card">
                  <div className="ch"><h3><i className="fa-solid fa-phone" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> Emergency Contact Tree</h3></div>
                  <table>
                    <thead><tr><th><div className="th-content"><span>Role</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Name</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Phone</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Available</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                    <tbody>
                      <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>DPA</td><td>Suresh Menon</td><td>+65 9123 4567</td><td><span className="b b-green">24/7</span></td></tr>
                      <tr><td>Alternate DPA</td><td>Priya Sharma</td><td>+65 9234 5678</td><td><span className="b b-green">24/7</span></td></tr>
                      <tr><td>Safety Manager</td><td>James Wilson</td><td>+65 9345 6789</td><td><span className="b b-green">On Call</span></td></tr>
                      <tr><td>MD Director</td><td>Antonio Russo</td><td>+65 9456 7890</td><td><span className="b b-gold">Office Hours</span></td></tr>
                      <tr><td>P&amp;I Club</td><td>UK P&amp;I Club</td><td>+44 207 283 4646</td><td><span className="b b-green">24/7</span></td></tr>
                      <tr><td>Class Society</td><td>DNV GL</td><td>+47 67 57 99 00</td><td><span className="b b-green">24/7</span></td></tr>
                      <tr><td>MRCC</td><td>Regional MRCC</td><td>VHF Ch.16 / DSC</td><td><span className="b b-green">24/7</span></td></tr>
                    </tbody>
                  </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                </div>
                <div className="c2 card">
                  <div className="ch"><h3><i className="fa-solid fa-file-shield" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Emergency Plans</h3></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className="req-card"><div style={{ fontWeight: 600, color: '#fff' }}><i className="fa-solid fa-fire" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> Shipboard Oil Pollution Emergency Plan (SOPEP)</div><div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '4px' }}>MARPOL Annex I | Rev 3.0 | All tankers</div></div>
                    <div className="req-card"><div style={{ fontWeight: 600, color: '#fff' }}><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Vessel Response Plan (VRP)</div><div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '4px' }}>ISM Code | Rev 2.1 | All vessels</div></div>
                    <div className="req-card"><div style={{ fontWeight: 600, color: '#fff' }}><i className="fa-solid fa-biohazard" style={{ color: 'var(--gold)', marginRight: '6px' }}></i> Shipboard Marine Pollution Emergency Plan (SMPEP)</div><div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '4px' }}>MARPOL Annex II | Rev 1.5 | Chemical tankers</div></div>
                    <div className="req-card"><div style={{ fontWeight: 600, color: '#fff' }}><i className="fa-solid fa-shield-halved" style={{ color: '#1a8fe3', marginRight: '6px' }}></i> Ship Security Plan (SSP)</div><div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '4px' }}>ISPS Code | Rev 2.0 | All vessels</div></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SCREEN 11: NCR REGISTER ==================== */}
          {activeScreen === 'ncr' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>NCR Register</h2><div className="sub">NCR tracking & corrective action management — ISM Code Section 9</div></div>
                <div className="sh-actions">
                  <button className="tbtn pri" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-plus"></i> Raise NCR</button>
                </div>
              </div>
              <div className="fbar">
                <div className="sb2"><i className="fa-solid fa-search"></i><input type="text" placeholder="Search NCRs..." style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: '12px', width: '100%' }} /></div>
                <select className="fsel" defaultValue=""><option>All Status</option><option>Open</option><option>In Progress</option><option>Closed</option><option>Overdue</option></select>
                <select className="fsel" defaultValue=""><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select>
                <select className="fsel" defaultValue=""><option>All Sources</option><option>Internal Audit</option><option>External Audit</option><option>PSC</option><option>Incident</option><option>QHSE Portal</option></select>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>NCR ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>ISM Element</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Source</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Severity</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Due Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>NCR-2026-048</td><td>Apr 25</td><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>Sec 10</td><td><span className="b b-blue">Internal</span></td><td>PMS overdue items &gt;30d on main engine</td><td><span className="b b-red">Major</span></td><td>May 25</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                  <tr><td>NCR-2026-047</td><td>Apr 22</td><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>Sec 6</td><td><span className="b b-purple">QHSE</span></td><td>Safety training records incomplete for 3 crew</td><td><span className="b b-gold">Minor</span></td><td>May 22</td><td><span className="b b-brand">Open</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                  <tr><td>NCR-2026-046</td><td>Apr 18</td><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>Sec 8</td><td><span className="b b-red">PSC</span></td><td>Fire extinguisher in galley expired</td><td><span className="b b-red">Major</span></td><td>Apr 28</td><td><span className="b b-red">Overdue</span></td><td><button className="tbtn danger"><i className="fa-solid fa-bolt" aria-hidden="true"></i> Urgent</button></td></tr>
                  <tr><td>NCR-2026-045</td><td>Apr 15</td><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>Sec 7</td><td><span className="b b-blue">Internal</span></td><td>Bridge checklist not completed for 2 departures</td><td><span className="b b-gold">Minor</span></td><td>May 15</td><td><span className="b b-teal">In Progress</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                  <tr><td>NCR-2026-044</td><td>Apr 10</td><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>Sec 11</td><td><span className="b b-brand">External</span></td><td>SMS document revision out of date onboard</td><td><span className="b b-gold">Minor</span></td><td>May 10</td><td><span className="b b-teal">In Progress</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 12: INTERNAL AUDITS ==================== */}
          {activeScreen === 'int-audit' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Internal Audits</h2><div className="sub">ISM Code Section 12 — Company verification, review & evaluation</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-audit')}><i className="fa-solid fa-plus"></i> Plan Audit</button></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Audit ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Scope</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Lead Auditor</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Scheduled</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Findings</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>NCRs</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>AUD-INT-024</td><td>MV Crystal Bay</td><td>Full ISM</td><td>Suresh Menon (DPA)</td><td>May 15, 2026</td><td>—</td><td>—</td><td><span className="b b-blue">Planned</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                  <tr><td>AUD-INT-023</td><td>MV Oceanic Pride</td><td>ISM Sec 6-8</td><td>James Wilson</td><td>Apr 10, 2026</td><td>4</td><td>1</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn"><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Report</button></td></tr>
                  <tr><td>AUD-INT-022</td><td>MV Crystal Bay</td><td>Full ISM</td><td>Suresh Menon (DPA)</td><td>Feb 22, 2026</td><td>6</td><td>3</td><td><span className="b b-gold">Follow-up Due</span></td><td><button className="tbtn"><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Report</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 13: EXTERNAL AUDITS ==================== */}
          {activeScreen === 'ext-audit' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>External Audits</h2><div className="sub">Track Flag State, Classification Society & third-party audits — DPA coordinates and logs results</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-ext-audit')}><i className="fa-solid fa-plus"></i> Log External Audit</button><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Audit ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Body</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Findings</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>NCRs</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Result</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Next Due</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>AUD-EXT-018</td><td><span className="b b-brand">Flag State</span></td><td>Panama Maritime</td><td>MT Pacific Star</td><td>Mar 18, 2026</td><td>2</td><td>0</td><td><span className="b b-green">Satisfactory</span></td><td>Mar 2027</td><td><button className="tbtn"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i> View Report</button></td></tr>
                  <tr><td>AUD-EXT-017</td><td><span className="b b-purple">Class</span></td><td>DNV GL</td><td>MT Global Horizon</td><td>Jan 15, 2026</td><td>1</td><td>0</td><td><span className="b b-green">Compliant</span></td><td>Jan 2027</td><td><button className="tbtn"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i> View Report</button></td></tr>
                  <tr><td>AUD-EXT-016</td><td><span className="b b-blue">OCIMF SIRE</span></td><td>OCIMF</td><td>MT Pacific Star</td><td>Dec 10, 2025</td><td>5</td><td>0</td><td><span className="b b-green">Acceptable</span></td><td>Dec 2026</td><td><button className="tbtn"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i> View Report</button></td></tr>
                  <tr><td>AUD-EXT-015</td><td><span className="b b-brand">Flag State</span></td><td>Panama Maritime</td><td>MV Crystal Bay</td><td>Nov 20, 2025</td><td>3</td><td>1</td><td><span className="b b-gold">Conditional</span></td><td>May 2026</td><td><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button> <button className="tbtn gold" onClick={() => openModal('m-capa')}>CAPA</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 14: CAPA TRACKER ==================== */}
          {activeScreen === 'capa' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>CAPA Tracker</h2><div className="sub">Corrective & Preventive Actions Management</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-capa')}><i className="fa-solid fa-plus"></i> New CAPA</button></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>CAPA ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Source</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Related To</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Root Cause</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Action Required</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Owner</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Due</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>CAPA-2026-022</td><td>NCR-048</td><td>PMS overdue</td><td>MV Crystal Bay</td><td>Resource shortage</td><td>Additional engineer for dry dock prep</td><td>Technical Supt.</td><td>May 25</td><td><span className="b b-brand">Open</span></td></tr>
                  <tr><td>CAPA-2026-021</td><td>INC-042</td><td>Near collision</td><td>MV Crystal Bay</td><td>Bridge team fatigue</td><td>Rest hour review, additional watch officer</td><td>Safety Mgr.</td><td>May 20</td><td><span className="b b-teal">In Progress</span></td></tr>
                  <tr><td>CAPA-2026-020</td><td>NCR-046</td><td>Fire extinguisher expired</td><td>MV Crystal Bay</td><td>Inspection schedule gap</td><td>Monthly safety equipment checklist enforcement</td><td>C. Officer</td><td>Apr 28</td><td><span className="b b-red">Overdue</span></td></tr>
                  <tr><td>CAPA-2026-018</td><td>INC-030</td><td>PPE violation</td><td>MV Sea Venture</td><td>Training gap</td><td>PPE awareness training for all deck crew</td><td>Safety Officer</td><td>Apr 15</td><td><span className="b b-green">Closed</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 15: PORT STATE CONTROL ==================== */}
          {activeScreen === 'psc' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Port State Control</h2><div className="sub">Monitor PSC inspections received from vessels — track deficiencies & assign corrective actions</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-capa')}><i className="fa-solid fa-rotate"></i> Assign CAPA</button><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button></div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> PSC inspections are reported by vessel Masters after port inspections. DPA reviews findings, assigns corrective actions, and tracks deficiency closure.</CollapsibleNotice>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">Inspections (YTD)</div><div className="kv">8</div><div className="kd">Across all vessels</div></div>
                <div className="kpi"><div className="kl">Deficiencies</div><div className="kv" style={{ color: 'var(--gold)' }}>6</div><div className="kd">0.75 per inspection</div></div>
                <div className="kpi"><div className="kl">Detentions</div><div className="kv" style={{ color: 'var(--success)' }}>0</div><div className="kd" style={{ color: 'var(--success)' }}>Zero detention record</div></div>
                <div className="kpi"><div className="kl">Deficiency Rate</div><div className="kv">1.2</div><div className="kd" style={{ color: 'var(--success)' }}>Below industry avg (2.8)</div></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Port</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>MOU</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Inspector</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Deficiencies</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Detainable</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Result</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>Apr 18</td><td>MV Crystal Bay</td><td>Singapore</td><td>Tokyo MOU</td><td>MPA Singapore</td><td style={{ color: 'var(--gold)' }}>3</td><td>0</td><td><span className="b b-gold">Deficiencies</span></td></tr>
                  <tr><td>Mar 25</td><td>MT Pacific Star</td><td>Rotterdam</td><td>Paris MOU</td><td>Dutch ILENT</td><td>1</td><td>0</td><td><span className="b b-green">Clear</span></td></tr>
                  <tr><td>Feb 12</td><td>MV Oceanic Pride</td><td>Shanghai</td><td>Tokyo MOU</td><td>China MSA</td><td>0</td><td>0</td><td><span className="b b-green">No Deficiency</span></td></tr>
                  <tr><td>Jan 08</td><td>MT Global Horizon</td><td>Houston</td><td>USCG</td><td>USCG Sector</td><td>2</td><td>0</td><td><span className="b b-gold">Deficiencies</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 16: FLAG STATE ==================== */}
          {activeScreen === 'flag' && (
            <div className="screen active">
              <div className="sh"><div><h2>Flag State Compliance</h2><div className="sub">Flag administration requirements, endorsements & inspections</div></div></div>
              <table>
                <thead><tr><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Flag</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Registry No.</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Annual Inspection</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Inspection</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Endorsements</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>Panama</td><td>PMI-42891</td><td>Aug 2026</td><td>Aug 2025</td><td><span className="b b-green">All Current</span></td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>Panama</td><td>PMI-51034</td><td>Jun 2026</td><td>Jun 2025</td><td><span className="b b-green">All Current</span></td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>Liberia</td><td>LR-78201</td><td>May 2026</td><td>May 2025</td><td><span className="b b-gold">1 Pending</span></td><td><span className="b b-gold">Review</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>Marshall Islands</td><td>MI-33905</td><td>Sep 2026</td><td>Sep 2025</td><td><span className="b b-green">All Current</span></td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>Panama</td><td>PMI-60147</td><td>Oct 2026</td><td>Oct 2025</td><td><span className="b b-green">All Current</span></td><td><span className="b b-green">Compliant</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 17: CLASS SOCIETY ==================== */}
          {activeScreen === 'class' && (
            <div className="screen active">
              <div className="sh"><div><h2>Classification Society</h2><div className="sub">Class surveys, conditions of class & statutory certificates</div></div></div>
              <table>
                <thead><tr><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Class Society</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Class Notation</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Next Annual Survey</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Next Special Survey</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Conditions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>DNV GL</td><td>+1A1 General Cargo</td><td>Aug 2026</td><td>Mar 2028</td><td>0</td><td><span className="b b-green">In Class</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>Lloyd&apos;s Register</td><td>+100A1 Oil Tanker</td><td>Jun 2026</td><td>Dec 2027</td><td>0</td><td><span className="b b-green">In Class</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>Bureau Veritas</td><td>I ✦ HULL General Cargo</td><td>May 2026</td><td>Sep 2027</td><td style={{ color: 'var(--gold)' }}>2</td><td><span className="b b-gold">Conditions</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>DNV GL</td><td>+1A1 Chemical Tanker</td><td>Sep 2026</td><td>Jan 2029</td><td>0</td><td><span className="b b-green">In Class</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>ClassNK</td><td>NS* General Cargo</td><td>Oct 2026</td><td>Aug 2028</td><td>0</td><td><span className="b b-green">In Class</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 18: VESSEL STATUS BOARD ==================== */}
          {activeScreen === 'vessel-board' && (
            <div className="screen active">
              <div className="sh"><div><h2>Vessel Status Board</h2><div className="sub">Real-time safety status overview for all managed vessels</div></div></div>
              <div className="row" style={{ flexWrap: 'wrap', gap: '14px' }}>
                <div className="c2 vessel-card" style={{ borderLeft: '3px solid var(--gold)' }}>
                  <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> MV Oceanic Pride</div>
                  <div className="vc-type">General Cargo | Panama | DNV GL</div>
                  <div className="vc-status" style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="b b-gold">Safety: 82%</span><span className="b b-gold">NCRs: 3</span><span className="b b-green">Drills: OK</span><span className="b b-green">Certs: Valid</span>
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>Position: South China Sea | ETA Shanghai: May 02</div>
                  </div>
                </div>
                <div className="c2 vessel-card" style={{ borderLeft: '3px solid var(--success)' }}>
                  <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> MT Pacific Star</div>
                  <div className="vc-type">Oil Tanker | Panama | Lloyd&apos;s Register</div>
                  <div className="vc-status" style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="b b-green">Safety: 94%</span><span className="b b-green">NCRs: 0</span><span className="b b-green">Drills: OK</span><span className="b b-green">Certs: Valid</span>
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>Position: Strait of Malacca | ETA Singapore: Apr 30</div>
                  </div>
                </div>
                <div className="c2 vessel-card" style={{ borderLeft: '3px solid var(--danger)' }}>
                  <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> MV Crystal Bay</div>
                  <div className="vc-type">General Cargo | Liberia | Bureau Veritas</div>
                  <div className="vc-status" style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="b b-red">Safety: 78%</span><span className="b b-red">NCRs: 4</span><span className="b b-gold">Drills: Overdue</span><span className="b b-gold">Certs: 1 Expiring</span>
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>Position: Singapore Anchorage | Awaiting berth</div>
                  </div>
                </div>
                <div className="c2 vessel-card" style={{ borderLeft: '3px solid var(--success)' }}>
                  <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> MT Global Horizon</div>
                  <div className="vc-type">Chemical Tanker | Marshall Islands | DNV GL</div>
                  <div className="vc-status" style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="b b-green">Safety: 91%</span><span className="b b-green">NCRs: 1</span><span className="b b-green">Drills: OK</span><span className="b b-green">Certs: Valid</span>
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>Position: Persian Gulf | Loading at Jebel Ali</div>
                  </div>
                </div>
                <div className="c2 vessel-card" style={{ borderLeft: '3px solid var(--success)' }}>
                  <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> MV Sea Venture</div>
                  <div className="vc-type">General Cargo | Panama | ClassNK</div>
                  <div className="vc-status" style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="b b-green">Safety: 88%</span><span className="b b-green">NCRs: 0</span><span className="b b-green">Drills: OK</span><span className="b b-green">Certs: Valid</span>
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>Position: Indian Ocean | ETA Mumbai: May 05</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SCREEN 19: VESSEL INSPECTIONS ==================== */}
          {activeScreen === 'inspections' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Vessel Inspections</h2><div className="sub">Onboard safety inspections, pre-arrival & condition monitoring</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-inspection')}><i className="fa-solid fa-plus"></i> Schedule Inspection</button></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Inspector</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Findings</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Critical</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>INSP-089</td><td>MV Crystal Bay</td><td>Pre-PSC Readiness</td><td>Safety Supt.</td><td>May 01, 2026</td><td>—</td><td>—</td><td><span className="b b-blue">Planned</span></td><td><button className="tbtn"><i className="fa-solid fa-pen" aria-hidden="true"></i> Edit</button></td></tr>
                  <tr><td>INSP-088</td><td>MV Oceanic Pride</td><td>DPA Visit</td><td>DPA</td><td>Apr 20, 2026</td><td>6</td><td>1</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn"><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Report</button></td></tr>
                  <tr><td>INSP-087</td><td>MT Pacific Star</td><td>Pre-Vetting (SIRE)</td><td>Safety Mgr.</td><td>Apr 12, 2026</td><td>4</td><td>0</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn"><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Report</button></td></tr>
                  <tr><td>INSP-086</td><td>MT Global Horizon</td><td>Quarterly Safety</td><td>Safety Officer</td><td>Mar 30, 2026</td><td>2</td><td>0</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn"><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Report</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 20: VESSEL CERTIFICATES ==================== */}
          {activeScreen === 'vessel-certs' && (
            <div className="screen active">
              <div className="sh"><div><h2>Vessel Certificates</h2><div className="sub">Statutory &amp; class certificate tracking for all managed vessels</div></div></div>
              <div className="tabs">
                <button type="button" className={`tb ${activeTabs['vessel-certs'] === 'tp-cert-stat' ? 'active' : ''}`} onClick={() => switchTab('vessel-certs', 'tp-cert-stat')}>Statutory Certs</button>
                <button type="button" className={`tb ${activeTabs['vessel-certs'] === 'tp-cert-class' ? 'active' : ''}`} onClick={() => switchTab('vessel-certs', 'tp-cert-class')}>Class Certs</button>
                <button type="button" className={`tb ${activeTabs['vessel-certs'] === 'tp-cert-expiry' ? 'active' : ''}`} onClick={() => switchTab('vessel-certs', 'tp-cert-expiry')}>Expiry Calendar</button>
              </div>
              <div className="tab-panels" id="cert-panels">
                {activeTabs['vessel-certs'] === 'tp-cert-stat' && (
                  <div className="tp active" id="tp-cert-stat">
                    <table className="cert-table"><thead><tr><th><div className="th-content"><span>Certificate</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Issued</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Expiry</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Issuing Auth.</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td style={{ fontWeight: 600 }}>Safety Management Certificate</td><td>MV Oceanic Pride</td><td>Mar 2023</td><td>Mar 2028</td><td>Panama Maritime</td><td><span className="b b-green">Valid</span></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Safety Equipment Certificate</td><td>MV Crystal Bay</td><td>May 2024</td><td>May 2026</td><td>Bureau Veritas</td><td><span className="b b-gold">Expiring Soon</span></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Int&apos;l Oil Pollution Prevention (IOPP)</td><td>MT Pacific Star</td><td>Jun 2023</td><td>Jun 2028</td><td>Lloyd&apos;s Register</td><td><span className="b b-green">Valid</span></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Safety Radio Certificate</td><td>MT Global Horizon</td><td>Jan 2024</td><td>Jan 2029</td><td>DNV GL</td><td><span className="b b-green">Valid</span></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Int&apos;l Load Line Certificate</td><td>MV Sea Venture</td><td>Oct 2023</td><td>Oct 2028</td><td>ClassNK</td><td><span className="b b-green">Valid</span></td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs['vessel-certs'] === 'tp-cert-class' && (
                  <div className="tp active" id="tp-cert-class">
                    <table className="cert-table"><thead><tr><th><div className="th-content"><span>Certificate</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Class Society</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Survey Window</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td style={{ fontWeight: 600 }}>Hull Survey</td><td>MV Crystal Bay</td><td>Bureau Veritas</td><td>May–Aug 2026</td><td><span className="b b-gold">Due</span></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Machinery Survey</td><td>MV Crystal Bay</td><td>Bureau Veritas</td><td>May–Aug 2026</td><td><span className="b b-gold">Due</span></td></tr>
                        <tr><td style={{ fontWeight: 600 }}>Tailshaft Survey</td><td>MV Oceanic Pride</td><td>DNV GL</td><td>Aug–Nov 2026</td><td><span className="b b-blue">Upcoming</span></td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs['vessel-certs'] === 'tp-cert-expiry' && (
                  <div className="tp active" id="tp-cert-expiry">
                    <CollapsibleNotice className="al al-w"><i className="fa-solid fa-triangle-exclamation"></i> <strong>2 certificates expiring within 60 days:</strong> MV Crystal Bay — Safety Equipment Certificate (May 2026), MV Crystal Bay — Hull Survey (May–Aug 2026 window)</CollapsibleNotice>
                    <div className="cert-expiry-wrap">
                      <div className="cert-expiry-top">
                        <div className="cert-expiry-title">
                          <strong>{certViewMode === 'year' ? `${certViewYear}` : 'May 2026'}</strong>{' '}
                          <span className="cert-expiry-muted">
                            {certViewMode === 'year' ? 'Yearly overview (month-wise)' : 'Upcoming drills & certificate expiries'}
                          </span>
                        </div>
                        <div className="cert-expiry-view-toggle" role="group" aria-label="Calendar view">
                          <button type="button" className={`tbtn ${certViewMode === 'month' ? 'pri' : ''}`} onClick={() => setCertViewMode('month')} title="Monthly view">Month</button>
                          <button type="button" className={`tbtn ${certViewMode === 'year' ? 'pri' : ''}`} onClick={() => setCertViewMode('year')} title="Yearly view">Year</button>
                        </div>
                        <div className="cert-expiry-range" aria-hidden="true" style={{ display: 'none' }} />
                      </div>
                      {certViewMode === 'month' ? (
                      <div className="sched-grid">
                      <div className="sg-h">Mon</div><div className="sg-h">Tue</div><div className="sg-h">Wed</div><div className="sg-h">Thu</div><div className="sg-h">Fri</div><div className="sg-h">Sat</div><div className="sg-h">Sun</div>
                      <div className="sg-d">27{eventsForDay(cellDate(27)).map((ev) => (<div key={`${ev.type}-27`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">28{eventsForDay(cellDate(28)).map((ev) => (<div key={`${ev.type}-28`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">29{eventsForDay(cellDate(29)).map((ev) => (<div key={`${ev.type}-29`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">30{eventsForDay(cellDate(30)).map((ev) => (<div key={`${ev.type}-30`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">1{eventsForDay(cellDate(1)).map((ev) => (<div key={`${ev.type}-1`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">2{eventsForDay(cellDate(2)).map((ev) => (<div key={`${ev.type}-2`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">3{eventsForDay(cellDate(3)).map((ev) => (<div key={`${ev.type}-3`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>

                      <div className="sg-d">4{eventsForDay(cellDate(4)).map((ev) => (<div key={`${ev.type}-4`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">5{eventsForDay(cellDate(5)).map((ev) => (<div key={`${ev.type}-5`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">6{eventsForDay(cellDate(6)).map((ev) => (<div key={`${ev.type}-6`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">7{eventsForDay(cellDate(7)).map((ev) => (<div key={`${ev.type}-7`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">8{eventsForDay(cellDate(8)).map((ev) => (<div key={`${ev.type}-8`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">9{eventsForDay(cellDate(9)).map((ev) => (<div key={`${ev.type}-9`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">10{eventsForDay(cellDate(10)).map((ev) => (<div key={`${ev.type}-10`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>

                      <div className="sg-d">11{eventsForDay(cellDate(11)).map((ev) => (<div key={`${ev.type}-11`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">12{eventsForDay(cellDate(12)).map((ev) => (<div key={`${ev.type}-12`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">13{eventsForDay(cellDate(13)).map((ev) => (<div key={`${ev.type}-13`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">14{eventsForDay(cellDate(14)).map((ev) => (<div key={`${ev.type}-14`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">15{eventsForDay(cellDate(15)).map((ev) => (<div key={`${ev.type}-15`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">16{eventsForDay(cellDate(16)).map((ev) => (<div key={`${ev.type}-16`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                      <div className="sg-d">17{eventsForDay(cellDate(17)).map((ev) => (<div key={`${ev.type}-17`} className={`sg-ev sg-ev--${ev.type}`}>{ev.label}</div>))}</div>
                    </div>
                    ) : (
                      <div className="cert-year-grid" aria-label="Yearly calendar overview">
                        <div className="cert-year-toolbar">
                          <button type="button" className="tbtn" onClick={() => setCertViewYear((y) => y - 1)} title="Previous year"><i className="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
                          <div className="cert-year-toolbar__title">{certViewYear}</div>
                          <button type="button" className="tbtn" onClick={() => setCertViewYear((y) => y + 1)} title="Next year"><i className="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
                        </div>
                        <div className="cert-year-cards">
                          {Array.from({ length: 12 }).map((_, m) => {
                            const monthName = new Date(certViewYear, m, 1).toLocaleString('en-US', { month: 'short' });
                            const evs = eventsForMonth(certViewYear, m);
                            return (
                              <div key={`ym-${m}`} className="cert-year-card">
                                <div className="cert-year-card__head">
                                  <div className="cert-year-card__month">{monthName}</div>
                                  <span className={`nb ${evs.length ? '' : 'g'}`}>{evs.length}</span>
                                </div>
                                <div className="cert-year-card__body">
                                  {evs.length ? evs.map((ev, idx) => (
                                    <div key={`${ev.type}-${m}-${idx}`} className={`cert-year-ev cert-year-ev--${ev.type}`}>{ev.label}</div>
                                  )) : (
                                    <div className="cert-year-empty">No items</div>
                                  )}
                                </div>
                                <button type="button" className="tbtn" style={{ marginTop: '8px', width: '100%' }} onClick={() => { setCertViewMode('month'); toast.success(`${monthName} ${certViewYear}`); }} title="Open monthly view">Open Month</button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 21: SAFETY EQUIPMENT ==================== */}
          {activeScreen === 'safety-equip' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Safety Equipment Register</h2><div className="sub">Monitor vessel LSA, FFA, and safety equipment status — received from vessels</div></div>
                <div className="sh-actions"><button className="tbtn danger" onClick={() => openModal('m-vessel-notify')}><i className="fa-solid fa-triangle-exclamation"></i> Flag Overdue</button><button className="tbtn orange"><i className="fa-solid fa-file-export"></i> Export</button></div>
              </div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-ship"></i> <strong>Vessel-Originated Data:</strong> Equipment records are maintained by vessel crew. DPA monitors service dates, flags overdue items, and issues directives for urgent replacements.</CollapsibleNotice>
              <div className="fbar">
                <div className="sb2"><i className="fa-solid fa-search"></i><input type="text" placeholder="Search equipment..." style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: '12px', width: '100%' }} /></div>
                <select className="fsel" defaultValue=""><option>All Types</option><option>Life Saving Appliance</option><option>Fire Fighting</option><option>Navigation Safety</option><option>Communication</option></select>
                <select className="fsel" defaultValue=""><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option></select>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Equipment</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Qty</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Service</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Next Service</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>Lifeboat (Enclosed)</td><td>LSA</td><td>MV Oceanic Pride</td><td>2</td><td>Jan 2026</td><td>Jan 2027</td><td><span className="b b-green">Serviceable</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Life Raft (25-person)</td><td>LSA</td><td>MV Crystal Bay</td><td>4</td><td>Nov 2025</td><td>Nov 2026</td><td><span className="b b-green">Serviceable</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>CO2 Fixed System</td><td>FFA</td><td>MT Pacific Star</td><td>1</td><td>Mar 2026</td><td>Mar 2028</td><td><span className="b b-green">Serviceable</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Fire Extinguisher (Galley)</td><td>FFA</td><td>MV Crystal Bay</td><td>2</td><td>Apr 2025</td><td>Apr 2026</td><td><span className="b b-red">Service Overdue</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>EPIRB</td><td>Communication</td><td>All</td><td>5</td><td>Feb 2026</td><td>Feb 2028</td><td><span className="b b-green">Serviceable</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 22: ENVIRONMENTAL ==================== */}
          {activeScreen === 'environmental' && (
            <div className="screen active">
              <div className="sh"><div><h2>Environmental Compliance</h2><div className="sub">MARPOL, ballast water, emissions & waste management tracking</div></div></div>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">MARPOL Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>98%</div><div className="pb"><div className="pf g" style={{ width: '98%' }}></div></div></div>
                <div className="kpi"><div className="kl">Oil Record Book</div><div className="kv" style={{ color: 'var(--success)' }}>Current</div><div className="kd">All vessels up to date</div></div>
                <div className="kpi"><div className="kl">BWM Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>100%</div><div className="kd">All BWMS operational</div></div>
                <div className="kpi"><div className="kl">CII Rating (Fleet Avg)</div><div className="kv" style={{ color: 'var(--success)' }}>B</div><div className="kd">Target: B or above</div></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>MARPOL Score</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>EEXI</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>CII Rating</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>BWM System</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>SOx Compliance</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Garbage Plan</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>97%</td><td>Compliant</td><td><span className="b b-green">B</span></td><td>Operational</td><td>VLSFO 0.5%</td><td>Current</td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>99%</td><td>Compliant</td><td><span className="b b-green">A</span></td><td>Operational</td><td>Scrubber</td><td>Current</td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>94%</td><td>Compliant</td><td><span className="b b-gold">C</span></td><td>Operational</td><td>VLSFO 0.5%</td><td>Current</td><td><span className="b b-gold">Review CII</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>98%</td><td>Compliant</td><td><span className="b b-green">B</span></td><td>Operational</td><td>Scrubber</td><td>Current</td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>96%</td><td>Compliant</td><td><span className="b b-green">B</span></td><td>Operational</td><td>VLSFO 0.5%</td><td>Current</td><td><span className="b b-green">Compliant</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 23: CREW COMPETENCY ==================== */}
          {activeScreen === 'crew-comp' && (
            <div className="screen active">
              <div className="sh"><div><h2>Crew Competency & Safety Training</h2><div className="sub">Safety-related crew competency tracking — linked to HR Director Portal</div></div></div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-link"></i> <strong>Inter-Portal:</strong> Full crew training data synced from <strong>HR Director Portal</strong>. DPA view shows safety-specific competencies only.</CollapsibleNotice>
              <table>
                <thead><tr><th><div className="th-content"><span>Crew</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Rank</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>STCW Safety</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Fire Fighting</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Survival Craft</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Medical First Aid</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>SSO Cert</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>Capt. Rodriguez</td><td>Master</td><td>MV Crystal Bay</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Compliant</span></td></tr>
                  <tr><td>John Santos</td><td>C. Officer</td><td>MV Oceanic Pride</td><td><span className="b b-red">Expiring</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-gray">N/A</span></td><td><span className="b b-gold">Attention</span></td></tr>
                  <tr><td>Wei Zhang</td><td>C. Engineer</td><td>MT Pacific Star</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-red">Expiring</span></td><td><span className="b b-gray">N/A</span></td><td><span className="b b-gold">Attention</span></td></tr>
                  <tr><td>Alexei Petrov</td><td>2nd Officer</td><td>MT Global Horizon</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-gray">N/A</span></td><td><span className="b b-green">Compliant</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 24: MANAGEMENT REVIEW ==================== */}
          {activeScreen === 'mgmt-review' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Management Review</h2><div className="sub">ISM Code Section 12.1 — Periodic review of the safety management system</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-mgmt-review')}><i className="fa-solid fa-plus"></i> Schedule Review</button></div>
              </div>
              <CollapsibleNotice className="al al-s"><i className="fa-solid fa-check-circle"></i> <strong>Next Management Review:</strong> May 20, 2026 — Agenda items: Q1 safety performance, NCR trends, drill effectiveness, QHSE audit results.</CollapsibleNotice>
              <table>
                <thead><tr><th><div className="th-content"><span>Review ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Attendees</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Key Topics</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Action Items</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Minutes</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>MR-2026-Q2</td><td>May 20, 2026</td><td>DPA, MD, Safety Mgr, Fleet Dir</td><td>Q1 Performance, NCR trends, PSC results</td><td>—</td><td><span className="b b-blue">Scheduled</span></td><td><button className="tbtn"><i className="fa-solid fa-list-check" aria-hidden="true"></i> Agenda</button></td></tr>
                  <tr><td>MR-2026-Q1</td><td>Mar 15, 2026</td><td>DPA, MD, Safety Mgr, HR Dir, Fleet Dir</td><td>Annual review, ISM audit findings, KPIs</td><td>8</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                  <tr><td>MR-2025-Q4</td><td>Dec 12, 2025</td><td>DPA, MD, Safety Mgr</td><td>Year-end safety review, budget planning</td><td>5</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 25: KPI & ANALYTICS ==================== */}
          {activeScreen === 'kpi-analytics' && (
            <div className="screen active">
              <div className="sh"><div><h2>Safety KPI & Analytics</h2><div className="sub">Leading & lagging safety performance indicators</div></div></div>
              <div className="row">
                <div className="c2 card">
                  <div className="ch"><h3>Leading Indicators</h3></div>
                  <table>
                    <thead><tr><th><div className="th-content"><span>KPI</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Target</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actual</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Trend</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                    <tbody>
                      <tr><td>Near-miss reports/vessel/month</td><td>≥10</td><td style={{ color: 'var(--gold)' }}>7.2</td><td><span className="b b-gold">Below</span></td></tr>
                      <tr><td>Safety observations/month</td><td>≥50</td><td style={{ color: 'var(--success)' }}>78</td><td><span className="b b-green">Above</span></td></tr>
                      <tr><td>Drill completion rate</td><td>100%</td><td style={{ color: 'var(--success)' }}>92%</td><td><span className="b b-green">On Track</span></td></tr>
                      <tr><td>Safety training hours/crew/month</td><td>≥4h</td><td style={{ color: 'var(--success)' }}>4.8h</td><td><span className="b b-green">Above</span></td></tr>
                      <tr><td>JSA completion rate</td><td>100%</td><td style={{ color: 'var(--success)' }}>98%</td><td><span className="b b-green">On Track</span></td></tr>
                    </tbody>
                  </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                </div>
                <div className="c2 card">
                  <div className="ch"><h3>Lagging Indicators</h3></div>
                  <table>
                    <thead><tr><th><div className="th-content"><span>KPI</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Target</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>YTD</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Trend</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                    <tbody>
                      <tr><td>Lost Time Injury Freq. (LTIF)</td><td>&lt;0.5</td><td style={{ color: 'var(--success)' }}>0.32</td><td><span className="b b-green">Good</span></td></tr>
                      <tr><td>Total Recordable Case Freq.</td><td>&lt;1.0</td><td style={{ color: 'var(--success)' }}>0.78</td><td><span className="b b-green">Good</span></td></tr>
                      <tr><td>PSC Deficiency Rate</td><td>&lt;2.0</td><td style={{ color: 'var(--success)' }}>1.2</td><td><span className="b b-green">Good</span></td></tr>
                      <tr><td>PSC Detentions</td><td>0</td><td style={{ color: 'var(--success)' }}>0</td><td><span className="b b-green">Zero</span></td></tr>
                      <tr><td>Environmental Incidents</td><td>0</td><td style={{ color: 'var(--gold)' }}>1</td><td><span className="b b-gold">Monitor</span></td></tr>
                    </tbody>
                  </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                </div>
              </div>
              <div className="row">
                <div className="card" style={{ flex: 1 }}>
                  <div className="ch"><h3>Incident Trend (12 Months)</h3></div>
                  <div className="chart-bars">
                    <div className="bar-col"><div className="bar-val">4</div><div className="bar" style={{ height: '40%', background: 'var(--brand)' }}></div><div className="bar-lbl">May</div></div>
                    <div className="bar-col"><div className="bar-val">3</div><div className="bar" style={{ height: '30%', background: 'var(--brand)' }}></div><div className="bar-lbl">Jun</div></div>
                    <div className="bar-col"><div className="bar-val">5</div><div className="bar" style={{ height: '50%', background: 'var(--gold)' }}></div><div className="bar-lbl">Jul</div></div>
                    <div className="bar-col"><div className="bar-val">2</div><div className="bar" style={{ height: '20%', background: 'var(--success)' }}></div><div className="bar-lbl">Aug</div></div>
                    <div className="bar-col"><div className="bar-val">3</div><div className="bar" style={{ height: '30%', background: 'var(--brand)' }}></div><div className="bar-lbl">Sep</div></div>
                    <div className="bar-col"><div className="bar-val">6</div><div className="bar" style={{ height: '60%', background: 'var(--danger)' }}></div><div className="bar-lbl">Oct</div></div>
                    <div className="bar-col"><div className="bar-val">4</div><div className="bar" style={{ height: '40%', background: 'var(--brand)' }}></div><div className="bar-lbl">Nov</div></div>
                    <div className="bar-col"><div className="bar-val">2</div><div className="bar" style={{ height: '20%', background: 'var(--success)' }}></div><div className="bar-lbl">Dec</div></div>
                    <div className="bar-col"><div className="bar-val">3</div><div className="bar" style={{ height: '30%', background: 'var(--brand)' }}></div><div className="bar-lbl">Jan</div></div>
                    <div className="bar-col"><div className="bar-val">4</div><div className="bar" style={{ height: '40%', background: 'var(--brand)' }}></div><div className="bar-lbl">Feb</div></div>
                    <div className="bar-col"><div className="bar-val">3</div><div className="bar" style={{ height: '30%', background: 'var(--brand)' }}></div><div className="bar-lbl">Mar</div></div>
                    <div className="bar-col"><div className="bar-val">5</div><div className="bar" style={{ height: '50%', background: 'var(--gold)' }}></div><div className="bar-lbl">Apr</div></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SCREEN 26: REPORTS CENTER ==================== */}
          {activeScreen === 'reports' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Reports Center</h2><div className="sub">Generate safety reports, analytics exports & regulatory submissions</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-report')}><i className="fa-solid fa-plus"></i> New Report</button></div>
              </div>
              <div className="fg">
                <div className="sc" onClick={() => openModal('m-report')}><div className="si" style={{ background: 'rgba(230,81,0,.15)', color: 'var(--brand)' }}><i className="fa-solid fa-chart-line"></i></div><div className="sl">Monthly</div><div className="sv" style={{ fontSize: '16px' }}>Fleet Safety Report</div><div className="ss">Incident summary, NCR status, drill completion, KPIs</div></div>
                <div className="sc" onClick={() => openModal('m-report')}><div className="si" style={{ background: 'rgba(232,69,69,.15)', color: 'var(--danger)' }}><i className="fa-solid fa-triangle-exclamation"></i></div><div className="sl">As Needed</div><div className="sv" style={{ fontSize: '16px' }}>Incident Investigation</div><div className="ss">Root cause analysis, CAPA, lessons learned</div></div>
                <div className="sc" onClick={() => openModal('m-report')}><div className="si" style={{ background: 'rgba(46,204,113,.15)', color: 'var(--success)' }}><i className="fa-solid fa-certificate"></i></div><div className="sl">Quarterly</div><div className="sv" style={{ fontSize: '16px' }}>ISM Compliance Report</div><div className="ss">Element scores, audit findings, DOC/SMC status</div></div>
                <div className="sc" onClick={() => openModal('m-report')}><div className="si" style={{ background: 'rgba(26,143,227,.15)', color: '#1a8fe3' }}><i className="fa-solid fa-anchor"></i></div><div className="sl">After Inspection</div><div className="sv" style={{ fontSize: '16px' }}>PSC Inspection Report</div><div className="ss">Deficiency details, corrective actions, follow-up</div></div>
                <div className="sc" onClick={() => openModal('m-report')}><div className="si" style={{ background: 'rgba(142,68,173,.15)', color: 'var(--purple)' }}><i className="fa-solid fa-leaf"></i></div><div className="sl">Annual</div><div className="sv" style={{ fontSize: '16px' }}>Environmental Report</div><div className="ss">MARPOL compliance, emissions, CII ratings</div></div>
                <div className="sc" onClick={() => openModal('m-report')}><div className="si" style={{ background: 'rgba(244,185,66,.15)', color: 'var(--gold)' }}><i className="fa-solid fa-users-rectangle"></i></div><div className="sl">Quarterly</div><div className="sv" style={{ fontSize: '16px' }}>Management Review</div><div className="ss">MR minutes, action items, performance review</div></div>
              </div>
            </div>
          )}

          {/* ==================== SCREEN 27: BUDGET & COSTS ==================== */}
          {activeScreen === 'budget' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Safety Budget & Costs</h2><div className="sub">DPA budget allocation, expenditure tracking & cost analysis</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-budget')}><i className="fa-solid fa-plus"></i> Budget Request</button></div>
              </div>
              <div className="kpi-row">
                <div className="kpi"><div className="kl">Annual Safety Budget</div><div className="kv">$850K</div><div className="kd">FY 2026</div></div>
                <div className="kpi"><div className="kl">Spent YTD</div><div className="kv" style={{ color: 'var(--brand)' }}>$312K</div><div className="pb"><div className="pf brand" style={{ width: '36.7%' }}></div></div></div>
                <div className="kpi"><div className="kl">Remaining</div><div className="kv" style={{ color: 'var(--success)' }}>$538K</div><div className="kd">63.3% available</div></div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>Category</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Budget</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Spent</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Utilization</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>Safety Equipment & LSA</td><td>$180,000</td><td>$62,400</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '34.7%' }}></div></div></td><td><span className="b b-green">On Track</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Safety Training & Drills</td><td>$150,000</td><td>$68,500</td><td><div className="pb" style={{ width: '120px' }}><div className="pf a" style={{ width: '45.7%' }}></div></div></td><td><span className="b b-green">On Track</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Audit & Inspection Costs</td><td>$120,000</td><td>$54,200</td><td><div className="pb" style={{ width: '120px' }}><div className="pf a" style={{ width: '45.2%' }}></div></div></td><td><span className="b b-green">On Track</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Environmental Compliance</td><td>$200,000</td><td>$82,000</td><td><div className="pb" style={{ width: '120px' }}><div className="pf a" style={{ width: '41%' }}></div></div></td><td><span className="b b-green">On Track</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>PPE & Consumables</td><td>$80,000</td><td>$28,600</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '35.8%' }}></div></div></td><td><span className="b b-green">On Track</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Contingency</td><td>$120,000</td><td>$16,300</td><td><div className="pb" style={{ width: '120px' }}><div className="pf t" style={{ width: '13.6%' }}></div></div></td><td><span className="b b-green">Reserve</span></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 28: APPROVALS CENTER ==================== */}
          {activeScreen === 'approvals' && (
            <div className="screen active">
              <div className="sh"><div><h2>Approvals Center</h2><div className="sub">Review and approve safety-critical items requiring DPA authorization</div></div></div>
              <div className="tabs">
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-pend' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-pend')}>Pending (4)</button>
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-done' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-done')}>Approved</button>
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-rej' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-rej')}>Rejected</button>
              </div>
              <div className="tab-panels" id="app-panels">
                {activeTabs.approvals === 'tp-app-pend' && (
                  <div className="tp active" id="tp-app-pend">
                    <table>
                      <thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Vessel</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Requestor</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Amount</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>DPA-2026-034</td><td><span className="b b-brand">Budget</span></td><td>Emergency liferaft replacement — MV Crystal Bay</td><td>MV Crystal Bay</td><td>Safety Mgr.</td><td>$28,000</td><td>Apr 26</td><td><button className="tbtn success"><i className="fa-solid fa-check" aria-hidden="true"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark" aria-hidden="true"></i> Reject</button></td></tr>
                        <tr><td>DPA-2026-033</td><td><span className="b b-blue">Drill</span></td><td>Additional security drill (ISPS Level 2)</td><td>MT Pacific Star</td><td>SSO</td><td>—</td><td>Apr 25</td><td><button className="tbtn success"><i className="fa-solid fa-check" aria-hidden="true"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark" aria-hidden="true"></i> Reject</button></td></tr>
                        <tr><td>DPA-2026-032</td><td><span className="b b-gold">NCR</span></td><td>NCR closure verification — bridge checklist</td><td>MT Pacific Star</td><td>Safety Officer</td><td>—</td><td>Apr 24</td><td><button className="tbtn success"><i className="fa-solid fa-check" aria-hidden="true"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark" aria-hidden="true"></i> Reject</button></td></tr>
                        <tr><td>DPA-2026-031</td><td><span className="b b-purple">Training</span></td><td>Enclosed space rescue refresher — 8 crew</td><td>MV Oceanic Pride</td><td>HR Portal</td><td>$12,400</td><td>Apr 22</td><td><button className="tbtn success"><i className="fa-solid fa-check" aria-hidden="true"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark" aria-hidden="true"></i> Reject</button></td></tr>
                      </tbody>
                    </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.approvals === 'tp-app-done' && (
                  <div className="tp active" id="tp-app-done">
                    <table><thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Approved Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>By</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>DPA-2026-030</td><td>Budget</td><td>Fire detection system upgrade — MT Global Horizon</td><td>Apr 18</td><td>DPA</td></tr>
                        <tr><td>DPA-2026-028</td><td>CAPA</td><td>CAPA-2026-018 closure — PPE training</td><td>Apr 15</td><td>DPA</td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
                {activeTabs.approvals === 'tp-app-rej' && (
                  <div className="tp active" id="tp-app-rej">
                    <table><thead><tr><th><div className="th-content"><span>ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Description</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Rejected Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Reason</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                      <tbody>
                        <tr><td>DPA-2026-029</td><td>Budget</td><td>Premium navigation software upgrade</td><td>Apr 16</td><td>Deferred to Q3 — budget constraint</td></tr>
                      </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 29: ESCALATION HUB ==================== */}
          {activeScreen === 'escalation' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Inter-Portal Escalation Hub</h2><div className="sub">DPA ↔ Safety Portal ↔ QHSE Portal ↔ Technical Dept ↔ MD/HR/Fleet Director</div></div>
                <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square"></i> New Escalation</button></div>
              </div>
              <div className="row" style={{ marginBottom: '18px' }}>
                <div className="c3 portal-link" onClick={() => nav('escalation')} role="presentation"><div className="pl-icon" style={{ background: 'rgba(232,69,69,.15)', color: 'var(--danger)' }}><i className="fa-solid fa-hard-hat"></i></div><div><div className="pl-name">Safety Portal</div><div className="pl-sub">Incidents, near-misses, observations</div></div><div className="pl-status" style={{ color: 'var(--success)' }}><i className="fa-solid fa-link"></i> Connected</div></div>
                <div className="c3 portal-link"><div className="pl-icon" style={{ background: 'rgba(142,68,173,.15)', color: 'var(--purple)' }}><i className="fa-solid fa-clipboard-list"></i></div><div><div className="pl-name">QHSE Portal</div><div className="pl-sub">Quality audits, NCRs, management reviews</div></div><div className="pl-status" style={{ color: 'var(--success)' }}><i className="fa-solid fa-link"></i> Connected</div></div>
                <div className="c3 portal-link"><div className="pl-icon" style={{ background: 'rgba(26,143,227,.15)', color: '#1a8fe3' }}><i className="fa-solid fa-gears"></i></div><div><div className="pl-name">Technical Dept Portal</div><div className="pl-sub">PMS, class surveys, dry dock, equipment</div></div><div className="pl-status" style={{ color: 'var(--success)' }}><i className="fa-solid fa-link"></i> Connected</div></div>
              </div>
              <div className="row" style={{ marginBottom: '18px' }}>
                <div className="c3 portal-link"><div className="pl-icon" style={{ background: 'rgba(244,185,66,.15)', color: 'var(--gold)' }}><i className="fa-solid fa-crown"></i></div><div><div className="pl-name">MD Director Portal</div><div className="pl-sub">Strategic safety decisions, policy, budget &gt;$50K</div></div><div className="pl-status" style={{ color: 'var(--success)' }}><i className="fa-solid fa-link"></i> Connected</div></div>
                <div className="c3 portal-link"><div className="pl-icon" style={{ background: 'rgba(46,125,50,.15)', color: '#2E7D32' }}><i className="fa-solid fa-users"></i></div><div><div className="pl-name">HR Director Portal</div><div className="pl-sub">Crew competency, training requests, medical fitness</div></div><div className="pl-status" style={{ color: 'var(--success)' }}><i className="fa-solid fa-link"></i> Connected</div></div>
                <div className="c3 portal-link"><div className="pl-icon" style={{ background: 'rgba(26,143,227,.15)', color: '#1a8fe3' }}><i className="fa-solid fa-ship"></i></div><div><div className="pl-name">Fleet Director Portal</div><div className="pl-sub">Vessel operations, manning, voyage planning</div></div><div className="pl-status" style={{ color: 'var(--success)' }}><i className="fa-solid fa-link"></i> Connected</div></div>
              </div>
              <div className="card" style={{ marginBottom: '18px' }}>
                <div className="ch"><h3><i className="fa-solid fa-diagram-project" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> DPA Authority Hierarchy</h3></div>
                <div className="hierarchy-flow">
                  <div className="h-row"><div className="h-node" style={{ borderColor: 'var(--gold)' }}><div className="hn" style={{ color: 'var(--gold)' }}>MD Director</div><div className="hr">L6 — Unlimited</div></div></div>
                  <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="h-row"><div className="h-node" style={{ borderColor: 'var(--brand)' }}><div className="hn" style={{ color: 'var(--brand)' }}>DPA (Designated Person Ashore)</div><div className="hr">L5 — ≤$50,000</div></div></div>
                  <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="h-row">
                    <div className="h-node"><div className="hn">Safety Manager</div><div className="hr">L4 — ≤$15,000</div></div>
                    <div className="h-node"><div className="hn">QHSE Manager</div><div className="hr">L4 — ≤$15,000</div></div>
                  </div>
                  <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="h-row">
                    <div className="h-node"><div className="hn">Safety Superintendent</div><div className="hr">L3 — ≤$5,000</div></div>
                    <div className="h-node"><div className="hn">Technical Superintendent</div><div className="hr">L3 — ≤$5,000</div></div>
                  </div>
                  <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="h-row">
                    <div className="h-node"><div className="hn">Safety Officer</div><div className="hr">L2 — ≤$1,000</div></div>
                    <div className="h-node"><div className="hn">Vessel Master</div><div className="hr">L2 — Safety authority</div></div>
                  </div>
                  <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="h-row"><div className="h-node"><div className="hn">Safety Assistant</div><div className="hr">L1 — View only</div></div></div>
                </div>
              </div>
              <table>
                <thead><tr><th><div className="th-content"><span>ESC ID</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Direction</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>From</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>To</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Subject</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Priority</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Date</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                <tbody>
                  <tr><td>ESC-SAF→DPA-012</td><td><span className="b b-red">← Incoming</span></td><td>Safety Portal</td><td>DPA</td><td>PSC detention risk — MV Crystal Bay fire extinguisher</td><td><span className="b b-red">Critical</span></td><td>Apr 26</td><td><span className="b b-brand">Pending</span></td><td><button className="tbtn pri"><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                  <tr><td>ESC-QHSE→DPA-008</td><td><span className="b b-purple">← Incoming</span></td><td>QHSE Portal</td><td>DPA</td><td>QHSE audit NCR escalation — PMS compliance</td><td><span className="b b-gold">High</span></td><td>Apr 24</td><td><span className="b b-brand">Pending</span></td><td><button className="tbtn pri"><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                  <tr><td>ESC-TECH→DPA-015</td><td><span className="b b-blue">← Incoming</span></td><td>Technical Dept</td><td>DPA</td><td>Main engine safety system alarm — MT Global Horizon</td><td><span className="b b-gold">High</span></td><td>Apr 22</td><td><span className="b b-brand">Pending</span></td><td><button className="tbtn pri"><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></td></tr>
                  <tr><td>ESC-DPA→MD-005</td><td><span className="b b-brand">→ Outgoing</span></td><td>DPA</td><td>MD Director</td><td>Budget override — safety equipment fleet upgrade $85K</td><td><span className="b b-red">Critical</span></td><td>Apr 20</td><td><span className="b b-green">Approved</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                  <tr><td>ESC-DPA→HR-003</td><td><span className="b b-teal">→ Outgoing</span></td><td>DPA</td><td>HR Director</td><td>Safety training gap — 3 crew STCW expired</td><td><span className="b b-gold">High</span></td><td>Apr 18</td><td><span className="b b-teal">In Progress</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
                </tbody>
              </table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

            </div>
          )}

          {/* ==================== SCREEN 30: SETTINGS ==================== */}
          {activeScreen === 'profile' && (
            <div className="screen active" id="sc-profile">
              <div className="sh">
                <div>
                  <h2>My Profile</h2>
                  <div className="sub">Manage your account details and profile settings</div>
                </div>
              </div>
              <div className="card profile-card">
                <div
                  className="profile-banner"
                  style={{
                    backgroundImage: profileBannerUrl ? `url(${profileBannerUrl})` : 'none',
                    backgroundColor: 'var(--navy2)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="banner-actions">
                    <button type="button" className="banner-edit-btn" onClick={() => setIsBannerPickerOpen((o) => !o)}>
                      <i className="fa-solid fa-pen"></i> Select Background
                    </button>
                    <button type="button" className="banner-edit-btn" onClick={() => bannerInputRef.current?.click()}>
                      <i className="fa-solid fa-camera"></i> Upload
                    </button>
                    <input type="file" ref={bannerInputRef} hidden accept="image/*" onChange={handleBannerUpload} />
                  </div>

                  {isBannerPickerOpen && (
                    <div className="banner-picker-popover">
                      <div className="picker-header">
                        <span>Maritime Themes</span>
                        <button type="button" onClick={() => setIsBannerPickerOpen(false)} aria-label="Close">
                          <i className="fa-solid fa-times"></i>
                        </button>
                      </div>
                      <div className="picker-grid">
                        {DPA_PREDEFINED_BANNERS.map((b) => (
                          <button
                            type="button"
                            key={b.id}
                            className="picker-item"
                            onClick={() => selectPredefinedBanner(b.url)}
                          >
                            <img src={b.url.includes('unsplash.com') ? `${b.url}&w=400` : b.url} alt="" />
                            <div className="picker-item-label">{b.name}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="profile-hero">
                  <div className="profile-avatar-container" onClick={() => avatarInputRef.current?.click()} role="presentation">
                    <div className="profile-avatar-button">
                      {profileImageUrl ? (
                        <img src={profileImageUrl} alt="" className="profile-img-preview" />
                      ) : (
                        <span className="profile-avatar-fallback">{displayInitials}</span>
                      )}
                      <div className="avatar-overlay">
                        <i className="fa-solid fa-camera"></i>
                      </div>
                    </div>
                    <input type="file" ref={avatarInputRef} hidden accept="image/*" onChange={handleAvatarUpload} />
                  </div>

                  <div className="profile-summary">
                    <div className="profile-summary-head">
                      <div>
                        <h3>{displayName}</h3>
                        <div className="profile-role-tag">{roleLabel}</div>
                      </div>
                      <span className={`profile-status-chip${statusActive ? ' active' : ''}`}>
                        <i className="fa-solid fa-circle-check"></i> {statusActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="profile-action-row">
                      <button type="button" className="tbtn pri" onClick={() => avatarInputRef.current?.click()}>
                        <i className="fa-solid fa-camera"></i> Change Photo
                      </button>
                      <button type="button" className="tbtn" onClick={() => nav('settings')}>
                        <i className="fa-solid fa-gear"></i> Settings
                      </button>
                    </div>
                  </div>
                </div>

                <div className="profile-stats-row">
                  <div className="profile-stat-tile">
                    <div className="st-val">8</div>
                    <div className="st-lbl"><i className="fa-solid fa-circle-exclamation"></i> Open NCRs</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">4</div>
                    <div className="st-lbl"><i className="fa-solid fa-stamp"></i> Pending Approvals</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">{assignedVesselCount}</div>
                    <div className="st-lbl"><i className="fa-solid fa-ship"></i> Vessels Under Oversight</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">3</div>
                    <div className="st-lbl"><i className="fa-solid fa-triangle-exclamation"></i> Active Escalations</div>
                  </div>
                </div>

                <div className="profile-grid">
                  <div className="profile-info-card">
                    <i className="fa-solid fa-user"></i>
                    <div><span>Full Name</span><strong>{displayName}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-at"></i>
                    <div>
                      <span>Username / Staff ID</span>
                      <strong>{user?.username || user?.staffId || user?.employeeId || '—'}</strong>
                    </div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-envelope"></i>
                    <div><span>Email</span><strong>{user?.email || 'N/A'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-phone"></i>
                    <div><span>Phone</span><strong>{user?.phoneNumber || user?.phone || 'N/A'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-building"></i>
                    <div><span>Company / Department</span><strong>{departmentLabel}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-crown"></i>
                    <div><span>Designation</span><strong>{roleLabel}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-calendar"></i>
                    <div>
                      <span>Member Since</span>
                      <strong>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</strong>
                    </div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                    <div>
                      <span>Last Login</span>
                      <strong>
                        {user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : new Date().toLocaleString()}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'settings' && (
            <div className="screen active">
              <div className="sh">
                <div><h2>Settings & Configuration</h2><div className="sub">DPA Portal configuration, roles, notifications & integrations</div></div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb ${activeTabs.settings === 'tp-set-gen' ? 'active' : ''}`} onClick={() => switchTab('settings', 'tp-set-gen')}>General</button>
                <button type="button" className={`tb ${activeTabs.settings === 'tp-set-roles' ? 'active' : ''}`} onClick={() => switchTab('settings', 'tp-set-roles')}>Roles & Access</button>
                <button type="button" className={`tb ${activeTabs.settings === 'tp-set-notif' ? 'active' : ''}`} onClick={() => switchTab('settings', 'tp-set-notif')}>Notifications</button>
                <button type="button" className={`tb ${activeTabs.settings === 'tp-set-integ' ? 'active' : ''}`} onClick={() => switchTab('settings', 'tp-set-integ')}>Integrations</button>
              </div>
              <div className="tab-panels" id="set-panels">
                {activeTabs.settings === 'tp-set-gen' && (
                  <div className="tp active" id="tp-set-gen">
                    <div className="card">
                      <h3 style={{ marginBottom: 14 }}>DPA Portal Settings</h3>
                      <div className="fg">
                        <div className="fgroup"><label>Company Name</label><input className="fc" defaultValue="CrewDex Maritime Services Ltd" /></div>
                        <div className="fgroup"><label>DPA Name</label><input className="fc" defaultValue={user?.contactPerson || 'Suresh Menon'} /></div>
                        <div className="fgroup"><label>DPA Email</label><input className="fc" defaultValue={user?.email || 'dpa@crewdex-maritime.com'} /></div>
                        <div className="fgroup"><label>DPA Phone (24/7)</label><input className="fc" defaultValue="+65 9123 4567" /></div>
                        <div className="fgroup"><label>Alternate DPA</label><input className="fc" defaultValue="Priya Sharma" /></div>
                        <div className="fgroup"><label>ISM DOC Number</label><input className="fc" defaultValue="DOC-PMI-2022-4589" /></div>
                        <div className="fgroup"><label>Default Language</label><select className="fc" defaultValue="en"><option value="en">English</option><option>Spanish</option><option>Chinese</option></select></div>
                        <div className="fgroup"><label>Timezone</label><select className="fc" defaultValue="sg"><option value="sg">UTC+8 (Singapore)</option><option>UTC+0 (London)</option><option>UTC-5 (Houston)</option></select></div>
                      </div>
                      <div style={{ marginTop: 16 }}><button type="button" className="tbtn pri"><i className="fa-solid fa-save"></i> Save Settings</button></div>
                    </div>
                  </div>
                )}
                {activeTabs.settings === 'tp-set-roles' && (
                  <div className="tp active" id="tp-set-roles">
                    <div className="card">
                      <div className="ch"><h3>Role-Based Access Control (RBAC)</h3><button type="button" className="tbtn pri"><i className="fa-solid fa-plus"></i> Add User</button></div>
                      <table><thead><tr><th><div className="th-content"><span>Level</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Role</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Budget Auth.</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>User</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Email</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                        <tbody>
                          <tr><td>L6</td><td style={{ fontWeight: 600, color: 'var(--gold)' }}>MD Director</td><td>Unlimited</td><td>Antonio Russo</td><td>md@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L5</td><td style={{ fontWeight: 600, color: 'var(--brand)' }}>DPA</td><td>≤$50,000</td><td>Suresh Menon</td><td>dpa@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L4</td><td style={{ fontWeight: 600 }}>Safety Manager</td><td>≤$15,000</td><td>James Wilson</td><td>safety.mgr@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L4</td><td style={{ fontWeight: 600 }}>QHSE Manager</td><td>≤$15,000</td><td>Priya Sharma</td><td>qhse@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L3</td><td>Safety Superintendent</td><td>≤$5,000</td><td>David Chen</td><td>safety.supt@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L3</td><td>Technical Superintendent</td><td>≤$5,000</td><td>Mark Johnson</td><td>tech.supt@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L2</td><td>Safety Officer</td><td>≤$1,000</td><td>Ahmad Hassan</td><td>safety.off@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L1</td><td>Safety Assistant</td><td>$0 (view)</td><td>Maria Santos</td><td>safety.asst@crewdex-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                        </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                    </div>
                  </div>
                )}
                {activeTabs.settings === 'tp-set-notif' && (
                  <div className="tp active" id="tp-set-notif">
                    <div className="card">
                      <h3 style={{ marginBottom: 14 }}>Notification Preferences</h3>
                      {SETTINGS_NOTIF_LABELS.map((label, i) => (
                        <div key={label} className="toggle-row">
                          <span>{label}</span>
                          <div className={`toggle${notifToggles[i] ? ' on' : ''}`} onClick={() => flipNotif(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipNotif(i); } }} role="switch" aria-checked={notifToggles[i]} tabIndex={0} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeTabs.settings === 'tp-set-integ' && (
                  <div className="tp active" id="tp-set-integ">
                    <div className="card" style={{ marginBottom: 14 }}>
                      <h3 style={{ marginBottom: 14 }}>Connected Portals & Systems</h3>
                      <table><thead><tr><th><div className="th-content"><span>System</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Type</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Status</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Last Sync</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th><th><div className="th-content"><span>Actions</span><div className="sort-arrows"><i className="fa-solid fa-caret-up"></i><i className="fa-solid fa-caret-down"></i></div></div></th></tr></thead>
                        <tbody>
                          <tr><td style={{ fontWeight: 600 }}>Safety Portal</td><td>CrewDex Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>QHSE Portal</td><td>CrewDex Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>Technical Dept Portal</td><td>CrewDex Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>MD Director Portal</td><td>CrewDex Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>HR Director Portal</td><td>CrewDex Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>Fleet Director Portal</td><td>CrewDex Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>Vessel PMS (Planned Maintenance)</td><td>External API</td><td><span className="b b-green">Connected</span></td><td>Apr 27, 09:15</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>AIS / Vessel Tracking</td><td>External API</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>DNV ShipManager</td><td>Class API</td><td><span className="b b-gold">Partial</span></td><td>Apr 25</td><td><button type="button" className="tbtn">Reconnect</button></td></tr>
                        </tbody></table>
<div className="table-pagination">
  <span className="tp-info">Showing 1 to 5 of 24 entries</span>
  <div className="tp-pages">
    <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
    <button className="tbtn pri">1</button>
    <button className="tbtn">2</button>
    <button className="tbtn">3</button>
    <button className="tbtn"><i className="fa-solid fa-chevron-right"></i></button>
  </div>
</div>

                    </div>
                    <div className="card">
                      <h3 style={{ marginBottom: 14 }}>API Configuration</h3>
                      <div className="fg">
                        <div className="fgroup"><label>API Base URL</label><input className="fc" defaultValue="https://api.crewdex-maritime.com/dpa/v2" /></div>
                        <div className="fgroup"><label>API Key</label><input className="fc" type="password" defaultValue="cdx-dpa-key-xxxx-xxxx" /></div>
                        <div className="fgroup"><label>Webhook URL</label><input className="fc" defaultValue="https://hooks.crewdex-maritime.com/dpa/events" /></div>
                        <div className="fgroup"><label>Rate Limit</label><select className="fc" defaultValue="1000"><option value="1000">1000 req/min</option><option>500 req/min</option><option>2000 req/min</option></select></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Placeholder for unimplemented screens */}
          {!['dash', 'ism', 'sms', 'doc-control', 'incidents', 'near-miss', 'safety-obs', 'risk', 'drills', 'emergency', 'ncr', 'int-audit', 'ext-audit', 'capa', 'psc', 'flag', 'class', 'vessel-board', 'inspections', 'vessel-certs', 'safety-equip', 'environmental', 'crew-comp', 'settings', 'profile'].includes(activeScreen) && (
            <div className="screen active">
              <div className="sh">
                <div><h2>{activeScreen.toUpperCase().replace('-', ' ')}</h2><div className="sub">Module content for {activeScreen}</div></div>
              </div>
              <div className="card">
                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text2)' }}>
                  <i className="fa-solid fa-tools" style={{ fontSize: '48px', marginBottom: '20px', display: 'block' }}></i>
                  <p>This module is currently being integrated with live data from the safety portal.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <DPAPortalModalChrome activeModal={activeModal} closeModal={closeModal} openModal={openModal} />

      {activeScreen === 'dash' && !escBannerVisible && (
        <button
          type="button"
          className="esc-banner-restore-btn"
          onClick={() => setEscBannerVisible(true)}
          title="Show Pending Escalations"
          aria-label="Show Pending Escalations"
        >
          <i className="fa-solid fa-chevron-left"></i>
          <i className="fa-solid fa-triangle-exclamation"></i>
          <span className="restore-badge">3</span>
        </button>
      )}
    </div>
  );
};

export default DPAPortal;
