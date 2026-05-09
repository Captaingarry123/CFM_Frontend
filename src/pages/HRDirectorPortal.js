import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import {
  Bell,
  X,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Info,
  Calendar,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import './HRDirectorPortal.css';
import { CollapsibleNotice } from './DPAPortalModals';

/** Demo pending leave queue — pagination on Leave Management screen. */
const PENDING_LEAVE_REQUESTS_DEMO = [
  { id: 'PL-001', name: 'Capt. Rodriguez', rank: 'Master', vessel: 'MV Crystal Bay', type: 'Annual Leave', dur: '28 days', from: 'Dec 15', ava: 'CR' },
  { id: 'PL-002', name: 'Andrei Kovalev', rank: '2nd Engineer', vessel: 'MT Global Horizon', type: 'Compassionate', dur: '14 days', from: 'May 05', ava: 'AK' },
  { id: 'PL-003', name: 'Li Wei', rank: '3rd Officer', vessel: 'MV Oceanic Pride', type: 'Shore Leave', dur: '3 days', from: 'May 01', ava: 'LW' },
  { id: 'PL-004', name: 'Maria Chen', rank: '3rd Officer', vessel: 'MT Pacific Star', type: 'Vacation', dur: '14 days', from: 'May 20', ava: 'MC' },
  { id: 'PL-005', name: 'Alexei Petrov', rank: 'Chief Engineer', vessel: 'MV Crystal Bay', type: 'Annual Leave', dur: '21 days', from: 'Jun 01', ava: 'AP' },
  { id: 'PL-006', name: 'John Santos', rank: 'AB Seaman', vessel: 'MV Oceanic Pride', type: 'Sick Leave', dur: '7 days', from: 'Apr 28', ava: 'JS' },
  { id: 'PL-007', name: 'Wei Zhang', rank: '3rd Engineer', vessel: 'MV Sea Venture', type: 'Annual Leave', dur: '18 days', from: 'Jul 10', ava: 'WZ' },
  { id: 'PL-008', name: 'Rajiv Patel', rank: 'Bosun', vessel: 'MV Sea Venture', type: 'Shore Leave', dur: '5 days', from: 'May 14', ava: 'RP' },
  { id: 'PL-009', name: 'David Okonkwo', rank: 'Oiler', vessel: 'MT Pacific Star', type: 'Compassionate', dur: '10 days', from: 'May 08', ava: 'DO' },
  { id: 'PL-010', name: 'Carlos Reyes', rank: 'AB Seaman', vessel: 'MV Oceanic Pride', type: 'Annual Leave', dur: '30 days', from: 'Aug 01', ava: 'CR' },
  { id: 'PL-011', name: 'Sergei Volkov', rank: 'Chief Officer', vessel: 'MT Global Horizon', type: 'Training Leave', dur: '12 days', from: 'Jun 18', ava: 'SV' },
  { id: 'PL-012', name: 'Hassan Ahmed', rank: 'Cook', vessel: 'MV Crystal Bay', type: 'Annual Leave', dur: '14 days', from: 'Sep 05', ava: 'HA' },
  { id: 'PL-013', name: 'Yuki Tanaka', rank: '2nd Officer', vessel: 'MV Oceanic Pride', type: 'Shore Leave', dur: '4 days', from: 'May 22', ava: 'YT' },
  { id: 'PL-014', name: 'Oleg Smirnov', rank: 'Engine Cadet', vessel: 'MV Sea Venture', type: 'Study Leave', dur: '45 days', from: 'Jun 01', ava: 'OS' },
  { id: 'PL-015', name: 'Nguyen Van Hai', rank: 'Oiler', vessel: 'MT Pacific Star', type: 'Annual Leave', dur: '30 days', from: 'Nov 01', ava: 'NH' },
  { id: 'PL-016', name: 'Emma Larsen', rank: 'Chief Stew', vessel: 'MV Crystal Bay', type: 'Maternity', dur: '120 days', from: 'Jul 01', ava: 'EL' },
  { id: 'PL-017', name: 'Kumar Selvam', rank: 'Fitter', vessel: 'MT Global Horizon', type: 'Sick Leave', dur: '14 days', from: 'May 18', ava: 'KS' },
  { id: 'PL-018', name: 'Bruno Costa', rank: '2nd Engineer', vessel: 'MV Oceanic Pride', type: 'Annual Leave', dur: '22 days', from: 'Oct 15', ava: 'BC' },
  { id: 'PL-019', name: 'Fatima Noor', rank: 'Purser', vessel: 'MT Pacific Star', type: 'Special Leave', dur: '6 days', from: 'May 25', ava: 'FN' },
  { id: 'PL-020', name: 'Henrik Nilsen', rank: 'Electrician', vessel: 'MV Sea Venture', type: 'Annual Leave', dur: '21 days', from: 'Dec 10', ava: 'HN' },
  { id: 'PL-021', name: 'Luis Garcia', rank: '3rd Officer', vessel: 'MV Crystal Bay', type: 'Shore Leave', dur: '3 days', from: 'Jun 08', ava: 'LG' },
  { id: 'PL-022', name: 'Tom Williams', rank: 'Master', vessel: 'MV Sea Venture', type: 'Annual Leave', dur: '35 days', from: 'Jan 05', ava: 'TW' },
  { id: 'PL-023', name: 'Priya Sharma', rank: '2nd Engineer', vessel: 'MT Pacific Star', type: 'Vacation', dur: '14 days', from: 'Jun 28', ava: 'PS' },
  { id: 'PL-024', name: 'Viktor Kozlov', rank: 'Pumpman', vessel: 'MT Global Horizon', type: 'Annual Leave', dur: '28 days', from: 'Jul 22', ava: 'VK' },
];

/** Leave / rotation markers on the overview calendar (YYYY-MM-DD). */
const LEAVE_CALENDAR_EVENTS = [
  { date: '2026-04-28', label: 'HR Review Window', variant: 'purple' },
  { date: '2026-05-01', label: 'Li Wei — Shore Leave', variant: 'brand' },
  { date: '2026-05-05', label: 'Kovalev Starts', variant: 'blue' },
  { date: '2026-05-12', label: 'Patel Returns', variant: 'purple' },
  { date: '2026-05-18', label: 'Crew Change — Singapore', variant: 'gold' },
  { date: '2026-06-03', label: 'Rotation Window A', variant: 'blue' },
  { date: '2026-06-15', label: 'Fleet Standby Drill', variant: 'brand' },
  { date: '2026-07-01', label: 'Peak Leave Blackout Start', variant: 'gold' },
  { date: '2026-08-12', label: 'Manning Audit', variant: 'purple' },
  { date: '2026-12-20', label: 'Year-end Coverage', variant: 'brand' },
];

const LEAVE_EVENTS_BY_DATE = (() => {
  const m = {};
  LEAVE_CALENDAR_EVENTS.forEach((e) => {
    if (!m[e.date]) m[e.date] = [];
    m[e.date].push(e);
  });
  return m;
})();

/** Planning / rotation markers on the overview calendar (YYYY-MM-DD). */
const PLANNING_CALENDAR_EVENTS = [
  { date: '2026-05-02', label: 'Reyes sign-off (Oceanic Pride)', variant: 'danger' },
  { date: '2026-05-02', label: 'Martinez sign-on (Oceanic Pride)', variant: 'success' },
  { date: '2026-05-05', label: 'Okonkwo sign-off (Pacific Star)', variant: 'danger' },
  { date: '2026-05-10', label: 'Patel sign-off (Sea Venture)', variant: 'danger' },
  { date: '2026-05-10', label: 'Kumar sign-on (Sea Venture)', variant: 'success' },
  { date: '2026-05-15', label: 'Major Crew Change — MV Crystal Bay', variant: 'brand' },
  { date: '2026-05-22', label: 'Reliever Window MT Global Horizon', variant: 'blue' },
];

const PLAN_EVENTS_BY_DATE = (() => {
  const m = {};
  PLANNING_CALENDAR_EVENTS.forEach((e) => {
    if (!m[e.date]) m[e.date] = [];
    m[e.date].push(e);
  });
  return m;
})();

const LEAVE_CARDS_PAGE_SIZE = 6;
const CREW_ALL_PAGE_SIZE = 5;

/** All Crew tab — paginated table (replace with API). */
const CREW_ALL_CREW_DEMO = [
  { crewId: 'CDX-2847', initials: 'JS', initBg: 'var(--brand)', name: 'John Santos', rank: 'AB Seaman', dept: 'Deck', vessel: 'MV Oceanic Pride', nat: 'Filipino', contractEnd: 'Jul 15, 2026', certs: { label: 'Valid', tone: 'green' }, status: 'On Board' },
  { crewId: 'CDX-2846', initials: 'MC', initBg: '#f59e0b', name: 'Maria Chen', rank: '3rd Officer', dept: 'Deck', vessel: 'MT Pacific Star', nat: 'Chinese', contractEnd: 'Aug 22, 2026', certs: { label: '2 Expiring', tone: 'gold' }, status: 'On Board' },
  { crewId: 'CDX-2845', initials: 'AP', initBg: 'var(--gold)', name: 'Alexei Petrov', rank: 'Chief Engineer', dept: 'Engine', vessel: 'MV Crystal Bay', nat: 'Ukrainian', contractEnd: 'Sep 10, 2026', certs: { label: '1 Critical', tone: 'red' }, status: 'On Board' },
  { crewId: 'CDX-2844', initials: 'WZ', initBg: '#0fc4b5', name: 'Wei Zhang', rank: '3rd Engineer', dept: 'Engine', vessel: 'MV Sea Venture', nat: 'Chinese', contractEnd: 'Nov 02, 2026', certs: { label: 'Valid', tone: 'green' }, status: 'On Board' },
  { crewId: 'CDX-2843', initials: 'RP', initBg: 'var(--purple)', name: 'Rajiv Patel', rank: 'Bosun', dept: 'Deck', vessel: 'MV Sea Venture', nat: 'Indian', contractEnd: 'Jan 08, 2027', certs: { label: 'Pending', tone: 'gray' }, status: 'On Board' },
  { crewId: 'CDX-2842', initials: 'AK', initBg: '#e67e22', name: 'Andrei Kovalev', rank: '2nd Engineer', dept: 'Engine', vessel: 'MT Global Horizon', nat: 'Russian', contractEnd: 'Mar 14, 2027', certs: { label: 'Valid', tone: 'green' }, status: 'On Board' },
  { crewId: 'CDX-2841', initials: 'DO', initBg: '#f59e0b', name: 'David Okonkwo', rank: 'Oiler', dept: 'Engine', vessel: 'MT Pacific Star', nat: 'Nigerian', contractEnd: 'Oct 01, 2026', certs: { label: 'Expiring', tone: 'gold' }, status: 'On Board' },
  { crewId: 'CDX-2840', initials: 'NH', initBg: 'var(--accent)', name: 'Nguyen Van Hai', rank: 'Oiler', dept: 'Engine', vessel: 'MT Pacific Star', nat: 'Vietnamese', contractEnd: 'Dec 20, 2026', certs: { label: 'Valid', tone: 'green' }, status: 'On Board' },
  { crewId: 'CDX-2839', initials: 'CR', initBg: '#95a5a6', name: 'Carlos Reyes', rank: 'AB Seaman', dept: 'Deck', vessel: 'MV Oceanic Pride', nat: 'Filipino', contractEnd: 'Feb 28, 2027', certs: { label: 'Valid', tone: 'green' }, status: 'On Board' },
  { crewId: 'CDX-2838', initials: 'HA', initBg: '#e74c3c', name: 'Hassan Ahmed', rank: 'Cook', dept: 'Catering', vessel: 'MV Crystal Bay', nat: 'Egyptian', contractEnd: 'Jul 30, 2026', certs: { label: 'Pending', tone: 'gray' }, status: 'On Board' },
];

const MONTH_LABELS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function dateKeyYMD(y, monthIdx, day) {
  return `${y}-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function buildMonthGridCells(viewYear, viewMonthIdx) {
  const dim = new Date(viewYear, viewMonthIdx + 1, 0).getDate();
  const lead = new Date(viewYear, viewMonthIdx, 1).getDay();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push({ kind: 'lead' });
  for (let d = 1; d <= dim; d++) cells.push({ kind: 'day', day: d });
  while (cells.length % 7 !== 0) cells.push({ kind: 'trail' });
  while (cells.length < 42) cells.push({ kind: 'trail' });
  return cells;
}

/** Single source for sidebar badges & matching KPIs (replace with API counts later). */
const HR_METRICS = {
  activeCrew: 2847,
  openRequisitions: 12,
  onboardingInProgress: 18,
  contractsAttention: 23,
  onboardingPendingDocs: 23,
  leavePendingRequests: PENDING_LEAVE_REQUESTS_DEMO.length,
  trainingCertActions: 15,
  complianceOpenFindings: 5,
  grievancesOpen: 3,
  approvalsPending: 7,
  escalationsActive: 4,
  certExpiring60d: 47,
  certCritical30d: 8,
  vesselsBelowMin: 3,
};
const HR_TOPBAR_VESSELS = [
  { id: 'v1', name: 'MV Oceanic Pride', isLive: true },
  { id: 'v2', name: 'MT Pacific Star', isLive: true },
  { id: 'v3', name: 'MV Crystal Bay', isLive: true },
  { id: 'v4', name: 'MT Global Horizon', isLive: false },
  { id: 'v5', name: 'MV Sea Venture', isLive: true }
];
const fmtHr = (n) => (typeof n === 'number' ? n.toLocaleString('en-US') : String(n));

const HRDirectorPortal = () => {
  const { user, logout, setUser } = useAuth();
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [activeModal, setActiveModal] = useState(null);
  const [activeTabs, setActiveTabs] = useState({
    crew: 'All Crew',
    rec: 'Active Requisitions',
    con: 'Active',
    pay: 'Payroll Summary',
    tr: 'Certificate Tracker',
    perf: 'Pending Reviews',
    app: `Pending (${HR_METRICS.approvalsPending})`,
    esc: `Active (${HR_METRICS.escalationsActive})`,
    set: 'General',
    leaveUi: 'pending',
    plan: 'Manning Board',
    vessels: 'All Fleet'
  });
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);

  // Profile States
  const [profileImageUrl, setProfileImageUrl] = useState(user?.profileImageUrl || '');
  const [profileBannerUrl, setProfileBannerUrl] = useState(user?.profileBannerUrl || '');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedLeaveRequest, setSelectedLeaveRequest] = useState(null);
  const [leavePendingPage, setLeavePendingPage] = useState(1);
  const [leaveCalYM, setLeaveCalYM] = useState({ y: 2026, m: 4 });
  const [leaveCalMode, setLeaveCalMode] = useState('month');
  const [planCalYM, setPlanCalYM] = useState({ y: 2026, m: 4 });
  const [planCalMode, setPlanCalMode] = useState('month');
  const [crewDbAllPage, setCrewDbAllPage] = useState(1);
  const [theme, setTheme] = useState(localStorage.getItem('hr-portal-theme') || 'dark');
  const [crewAddStep, setCrewAddStep] = useState(1);
  const [crewDocuments, setCrewDocuments] = useState([]);
  const [crewDocDraft, setCrewDocDraft] = useState({ documentName: '', file: null });
  const [crewDocInputKey, setCrewDocInputKey] = useState(0);
  const [crewDocError, setCrewDocError] = useState('');
  const [crewDocEditId, setCrewDocEditId] = useState(null);
  const [crewDocEditName, setCrewDocEditName] = useState('');
  const [crewDocEditFile, setCrewDocEditFile] = useState(null);
  const [crewDocEditInputKey, setCrewDocEditInputKey] = useState(0);
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('hr-portal-theme', newTheme);
  };
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [openTopbarMenu, setOpenTopbarMenu] = useState(null);

  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const topbarDropdownRef = useRef(null);

  // Vessels state
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);

  const fetchVesselStats = async () => {
    try {
      setVesselStatsLoading(true);
      const res = await api.get('/client/crewing/fleet-vessels-stats');
      setVesselStats(res.data.vessels || []);
    } catch (err) {
      console.error('Fetch vessel stats error:', err);
      showToast('Failed to load fleet vessels stats.', 'error');
    } finally {
      setVesselStatsLoading(false);
    }
  };

  useEffect(() => {
    if (activeScreen === 'vessels' || activeScreen === 'dashboard') {
      fetchVesselStats();
    }
  }, [activeScreen]);

  const displayName = user?.staffName || user?.fullName || 'HR Director';
  const displayInitials = displayName.split(' ').map(n => n[0]).join('').toUpperCase();

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (!user) return;
    setProfileImageUrl(user.profileImageUrl || '');
    setProfileBannerUrl(user.profileBannerUrl || '');
  }, [user]);

  /** Match Fleet Director Portal: replace native selects with custom dropdown UI (single-select only). */
  useEffect(() => {
    const root = document.querySelector('.hr-portal-wrapper');
    if (!root) return undefined;

    const nativeSelects = Array.from(root.querySelectorAll('select.fc, select.fsel')).filter((el) => !el.multiple);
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
  }, [activeScreen, activeTabs, activeModal]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const resp = await api.post('/client/profile/avatar', formData);
      const data = resp.data;
      if (data.profileImageUrl) {
        setProfileImageUrl(data.profileImageUrl);
        setUser(prev => ({ ...(prev || {}), profileImageUrl: data.profileImageUrl }));
        showToast('Profile photo updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error uploading image', 'error');
    }
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('banner', file);

    try {
      const resp = await api.post('/client/profile/banner', formData);
      const data = resp.data;
      if (data.profileBannerUrl) {
        setProfileBannerUrl(data.profileBannerUrl);
        setUser(prev => ({ ...(prev || {}), profileBannerUrl: data.profileBannerUrl }));
        setIsBannerPickerOpen(false);
        showToast('Profile banner updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error uploading banner', 'error');
    }
  };

  const selectPredefinedBanner = async (url) => {
    try {
      const resp = await api.post('/client/profile/banner-predefined', { bannerUrl: url });
      if (resp.status === 200) {
        setProfileBannerUrl(url);
        setUser(prev => ({ ...(prev || {}), profileBannerUrl: url }));
        setIsBannerPickerOpen(false);
        showToast('Profile banner updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to update banner', 'error');
    }
  };

  const predefinedBanners = [
    { id: 1, name: 'Deep Sea', url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80' },
    { id: 2, name: 'Sunset Marine', url: 'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?auto=format&fit=crop&q=80' },
    { id: 3, name: 'Ocean Blueprint', url: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80' },
    { id: 4, name: 'Vessel Night', url: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80' }
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const nav = (screen) => {
    setActiveScreen(screen);
    window.scrollTo(0, 0);
  };

  const openModal = (id) => setActiveModal(id);
  const closeModal = () => setActiveModal(null);
  const openAddCrewModal = () => {
    setCrewAddStep(1);
    setCrewDocuments([]);
    setCrewDocDraft({ documentName: '', file: null });
    setCrewDocError('');
    setCrewDocEditId(null);
    setCrewDocEditName('');
    setCrewDocEditFile(null);
    setCrewDocEditInputKey(0);
    openModal('m-add-crew');
  };
  const openCrewDocModal = () => openModal('m-add-crew-doc');
  const closeCrewDocModal = () => openModal('m-add-crew');
  const handleCrewDocFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setCrewDocError('');
    setCrewDocDraft((prev) => ({
      ...prev,
      file,
      documentName: prev.documentName || (file ? file.name.replace(/\.[^/.]+$/, '') : '')
    }));
  };
  const addCrewDocumentEntry = () => {
    const docName = crewDocDraft.documentName.trim();
    if (!docName || !crewDocDraft.file) {
      setCrewDocError('Document name and file are required.');
      return;
    }
    setCrewDocError('');
    setCrewDocuments((prev) => ([
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        documentName: docName,
        fileName: crewDocDraft.file.name,
        file: crewDocDraft.file
      }
    ]));
    setCrewDocDraft({ documentName: '', file: null });
    setCrewDocInputKey((k) => k + 1);
    showToast('Document added to crew profile.');
  };
  const removeCrewDocumentEntry = (id) => {
    setCrewDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };
  const openCrewDocView = (doc) => previewCrewDocument(doc);
  const openCrewDocEdit = (doc) => {
    setCrewDocEditId(doc.id);
    setCrewDocEditName(doc.documentName);
    setCrewDocEditFile(null);
    setCrewDocEditInputKey((k) => k + 1);
  };
  const saveCrewDocEdit = () => {
    if (!crewDocEditId) return;
    const cleanName = crewDocEditName.trim();
    if (!cleanName) {
      showToast('Document name is required.', 'error');
      return;
    }
    setCrewDocuments((prev) => prev.map((doc) => {
      if (doc.id !== crewDocEditId) return doc;
      if (crewDocEditFile) {
        return { ...doc, documentName: cleanName, fileName: crewDocEditFile.name, file: crewDocEditFile };
      }
      return { ...doc, documentName: cleanName };
    }));
    setCrewDocEditId(null);
    setCrewDocEditName('');
    setCrewDocEditFile(null);
    showToast('Document updated.');
  };
  const previewCrewDocument = (doc) => {
    if (!doc?.file) {
      showToast('Preview not available for this document.', 'error');
      return;
    }
    const fileUrl = URL.createObjectURL(doc.file);
    window.open(fileUrl, '_blank', 'noopener,noreferrer');
    setTimeout(() => URL.revokeObjectURL(fileUrl), 60000);
  };

  const switchTab = (cat, tab) => {
    setActiveTabs(prev => ({ ...prev, [cat]: tab }));
  };

  const toggleSidebar = () => setIsSidebarMinimized(!isSidebarMinimized);

  const leaveRequests = [
    { id: 'LV-2026-041', crew: 'Capt. Rodriguez', rank: 'Master', type: 'Annual', from: 'Dec 15', to: 'Jan 12', replacement: 'Arranged', vessel: 'MV Crystal Bay', leaveType: 'Annual Leave', fromFull: 'Dec 15, 2026', toFull: 'Jan 12, 2027', duration: '28 days', entitlement: '30 days' },
    { id: 'LV-2026-040', crew: 'Maria Chen', rank: '3rd Officer', type: 'Vacation', from: 'Apr 28', to: 'May 12', replacement: 'Not Required', vessel: 'MT Pacific Star', leaveType: 'Vacation', fromFull: 'Apr 28, 2026', toFull: 'May 12, 2026', duration: '14 days', entitlement: '18 days' },
    { id: 'LV-2026-039', crew: 'John Santos', rank: 'AB Seaman', type: 'Sick', from: 'Apr 22', to: 'Apr 29', replacement: 'Searching', vessel: 'MV Oceanic Pride', leaveType: 'Sick Leave', fromFull: 'Apr 22, 2026', toFull: 'Apr 29, 2026', duration: '7 days', entitlement: 'N/A' }
  ];

  const openLeaveQueue = () => {
    setSelectedLeaveRequest(null);
    openModal('m-leave-queue');
  };

  const openLeaveReview = (req) => {
    setSelectedLeaveRequest(req || null);
    openModal('m-leave-review');
  };
  const handleTopbarVesselSelect = (vessel) => {
    setOpenTopbarMenu(null);
    switchTab('vessels', 'All Fleet');
    nav('vessels');
    showToast(`${vessel.name} opened in fleet vessels.`);
  };

  useEffect(() => {
    const onDocClick = (event) => {
      if (!topbarDropdownRef.current?.contains(event.target)) {
        setOpenTopbarMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const screenTitles = {
    'dashboard': { icon: 'fa-gauge-high', title: 'Dashboard' },
    'profile': { icon: 'fa-user-circle', title: 'My Profile' },
    'crew-db': { icon: 'fa-users', title: 'Crew Database' },
    'recruitment': { icon: 'fa-user-plus', title: 'Recruitment' },
    'onboarding': { icon: 'fa-clipboard-check', title: 'Onboarding' },
    'contracts': { icon: 'fa-file-signature', title: 'Contracts' },
    'payroll': { icon: 'fa-money-check-dollar', title: 'Payroll & Benefits' },
    'crew-planning': { icon: 'fa-calendar-days', title: 'Crew Planning' },
    'leave': { icon: 'fa-plane-departure', title: 'Leave Management' },
    'training': { icon: 'fa-graduation-cap', title: 'Training & Certs' },
    'performance': { icon: 'fa-chart-line', title: 'Performance' },
    'compliance': { icon: 'fa-shield-halved', title: 'Compliance & Audit' },
    'grievances': { icon: 'fa-gavel', title: 'Grievances' },
    'medical': { icon: 'fa-heart-pulse', title: 'Medical & Welfare' },
    'analytics': { icon: 'fa-chart-pie', title: 'Workforce Analytics' },
    'reports': { icon: 'fa-file-chart-line', title: 'Reports Center' },
    'budget': { icon: 'fa-sack-dollar', title: 'HR Budget' },
    'approvals': { icon: 'fa-stamp', title: 'Approvals Center' },
    'escalation': { icon: 'fa-arrow-up-right-from-square', title: 'Escalation Hub' },
    'documents': { icon: 'fa-folder-open', title: 'Documents' },
    'settings': { icon: 'fa-gear', title: 'Settings' },
    'vessels': { icon: 'fa-ship', title: 'Fleet Vessels' }
  };

  const notificationsList = [
    { title: "New Approval Escalation", desc: "Fleet Director escalated Budget Override ($145,000)", time: "2 hours ago", icon: <AlertTriangle size={14} />, color: "var(--danger)", bg: "rgba(232,69,69,.12)" },
    { title: "Certificate Expiry Alert", desc: "47 certificates expiring within 60 days", time: "4 hours ago", icon: <ShieldCheck size={14} />, color: "var(--danger)", bg: "rgba(232,69,69,.12)" },
    { title: "Manning Gap Warning", desc: "3 vessels below minimum manning levels", time: "6 hours ago", icon: <Info size={14} />, color: "var(--gold)", bg: "rgba(244,185,66,.12)" },
    { title: "New Recruitment Request", desc: "Chief Engineer requisition for MT Pacific Star", time: "1 day ago", icon: <UserPlus size={14} />, color: "var(--accent)", bg: "rgba(33,163,102,.12)" },
    { title: "Training Batch Completed", desc: "STCW Refresher batch for 12 crew finished", time: "2 days ago", icon: <CheckCircle2 size={14} />, color: "var(--success)", bg: "rgba(16,185,129,.12)" }
  ];

  const leavePaginated = useMemo(() => {
    const total = PENDING_LEAVE_REQUESTS_DEMO.length;
    const pages = Math.max(1, Math.ceil(total / LEAVE_CARDS_PAGE_SIZE));
    const safePage = Math.min(leavePendingPage, pages);
    const start = (safePage - 1) * LEAVE_CARDS_PAGE_SIZE;
    return {
      slice: PENDING_LEAVE_REQUESTS_DEMO.slice(start, start + LEAVE_CARDS_PAGE_SIZE),
      safePage,
      pages,
      total,
      showFrom: total === 0 ? 0 : start + 1,
      showTo: Math.min(start + LEAVE_CARDS_PAGE_SIZE, total),
    };
  }, [leavePendingPage]);

  const crewAllPaginated = useMemo(() => {
    const total = CREW_ALL_CREW_DEMO.length;
    const pages = Math.max(1, Math.ceil(total / CREW_ALL_PAGE_SIZE));
    const safePage = Math.min(crewDbAllPage, pages);
    const start = (safePage - 1) * CREW_ALL_PAGE_SIZE;
    return {
      slice: CREW_ALL_CREW_DEMO.slice(start, start + CREW_ALL_PAGE_SIZE),
      safePage,
      pages,
      total,
      showFrom: total === 0 ? 0 : start + 1,
      showTo: Math.min(start + CREW_ALL_PAGE_SIZE, total),
    };
  }, [crewDbAllPage]);

  const leaveMonthCells = useMemo(
    () => buildMonthGridCells(leaveCalYM.y, leaveCalYM.m),
    [leaveCalYM.y, leaveCalYM.m]
  );

  const planMonthCells = useMemo(
    () => buildMonthGridCells(planCalYM.y, planCalYM.m),
    [planCalYM.y, planCalYM.m]
  );

  const todayCalendarKey = useMemo(() => {
    const t = new Date();
    return dateKeyYMD(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);

  const shiftLeaveMonth = (delta) => {
    setLeaveCalYM(({ y, m }) => {
      let nm = m + delta;
      let ny = y;
      while (nm < 0) {
        nm += 12;
        ny -= 1;
      }
      while (nm > 11) {
        nm -= 12;
        ny += 1;
      }
      return { y: ny, m: nm };
    });
  };

  const shiftLeaveYearNav = (delta) => setLeaveCalYM(({ y, m }) => ({ y: y + delta, m }));

  const shiftPlanMonth = (delta) => {
    setPlanCalYM(({ y, m }) => {
      let nm = m + delta;
      let ny = y;
      while (nm < 0) { nm += 12; ny -= 1; }
      while (nm > 11) { nm -= 12; ny += 1; }
      return { y: ny, m: nm };
    });
  };

  const shiftPlanYearNav = (delta) => setPlanCalYM(({ y, m }) => ({ y: y + delta, m }));

  const renderVessels = () => {
    const vesselTab = activeTabs.vessels || 'All Fleet';

    const fallbackVessels = HR_TOPBAR_VESSELS.filter((v) => v.isLive).map((v, idx) => {
      const onBoardCount = 20 + (idx % 5);
      const onLeaveCount = idx % 3;
      return {
        _id: v.id,
        name: v.name,
        imo: `IMO-93${(1200 + idx).toString()}`,
        mmsi: `563${(800000 + idx).toString()}`,
        vesselType: ['Container', 'Tanker', 'Bulk Carrier', 'Gas Carrier'][idx % 4],
        flagState: ['Panama', 'Liberia', 'Marshall Is.', 'Singapore'][idx % 4],
        yearBuilt: 2010 + (idx % 11),
        callSign: `V7${String.fromCharCode(65 + idx)}${String.fromCharCode(75 + idx)}`,
        crewingManager: ['Rajesh Kumar', 'Ayesha Khan', 'Naveen Singh'][idx % 3],
        registeredOwner: 'Charter Fleet Marine',
        stats: { onBoardCount, onLeaveCount },
        status: 'Active',
        crewOnBoard: [
          { _id: `${v.id}-c1`, rank: 'Master', name: 'Capt. Santos' },
          { _id: `${v.id}-c2`, rank: 'C/E', name: 'A. Petrov' }
        ],
        crewOnLeave: onLeaveCount
          ? [{ _id: `${v.id}-l1`, rank: 'AB', name: 'J. Reyes' }]
          : []
      };
    });

    const effectiveVesselStats = (Array.isArray(vesselStats) && vesselStats.length > 0) ? vesselStats : fallbackVessels;

    const renderVesselRow = (v) => (
      <React.Fragment key={v._id}>
        <tr>
          <td>
            <div style={{ fontWeight: 600, color: 'var(--brand)', fontSize: '14px' }}>{v.name}</div>
            <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '2px', display: 'flex', gap: '8px' }}>
              <span>IMO: {v.imo}</span>
              <span>MMSI: {v.mmsi}</span>
            </div>
          </td>
          <td>
            <div style={{ fontSize: '11px' }}>
              <div style={{ fontWeight: 600 }}>{v.vesselType}</div>
              <div style={{ color: 'var(--text2)', marginTop: '2px', display: 'flex', gap: '8px' }}>
                <span title="Flag State"><i className="fa-solid fa-flag" style={{ fontSize: '10px' }}></i> {v.flagState}</span>
                <span title="Year Built"><i className="fa-solid fa-calendar" style={{ fontSize: '10px' }}></i> {v.yearBuilt}</span>
                <span title="Call Sign"><i className="fa-solid fa-signal" style={{ fontSize: '10px' }}></i> {v.callSign}</span>
              </div>
            </div>
          </td>
          <td>
            <div style={{ fontSize: '11px' }}>
              <div><i className="fa-solid fa-user-tie" style={{ width: '16px', color: 'var(--brand)' }}></i> {v.crewingManager}</div>
              <div style={{ color: 'var(--text2)', marginTop: '2px' }}><i className="fa-solid fa-building" style={{ width: '16px' }}></i> {v.registeredOwner}</div>
            </div>
          </td>
          <td>
            <div style={{ width: '120px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text2)' }}>Utilization</span>
                <span style={{ fontWeight: 600 }}>{Math.round((v.stats.onBoardCount / 24) * 100)}%</span>
              </div>
              <div className="pb" style={{ height: '6px' }}>
                <div className={`pf ${v.stats.onBoardCount < 22 ? 'y' : 'g'}`} style={{ width: `${(v.stats.onBoardCount / 24) * 100}%` }}></div>
              </div>
              <div style={{ fontSize: '9px', marginTop: '2px', textAlign: 'right', color: 'var(--text2)' }}>{v.stats.onBoardCount} / 24 Assigned</div>
            </div>
          </td>
          <td><span className="b b-green" style={{ minWidth: '35px', textAlign: 'center', fontWeight: 700 }}>{v.stats.onBoardCount}</span></td>
          <td><span className="b b-gold" style={{ minWidth: '35px', textAlign: 'center', fontWeight: 700 }}>{v.stats.onLeaveCount}</span></td>
          <td>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span className={`b b-${v.status === 'Active' ? 'green' : 'gold'}`} style={{ textAlign: 'center' }}>{v.status}</span>
            </div>
          </td>
          <td>
            <div className="ca">
              <button className="tbtn" onClick={() => setExpandedVesselId(expandedVesselId === v._id ? null : v._id)} title="View Detailed Crew List">
                <i className={`fa-solid ${expandedVesselId === v._id ? 'fa-chevron-up' : 'fa-users-viewfinder'}`} style={{ color: 'var(--brand)' }}></i>
              </button>
              <button className="tbtn pri" onClick={() => nav('crew-planning')} title="Planning Board"><i className="fa-solid fa-calendar-days"></i></button>
            </div>
          </td>
        </tr>
        {expandedVesselId === v._id && (
          <tr style={{ background: 'var(--card2)' }}>
            <td colSpan="8" style={{ padding: '15px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '8px', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <i className="fa-solid fa-anchor"></i> ACTIVE ON BOARD
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {v.crewOnBoard.map(c => (
                      <div key={c._id} className="b" style={{ background: 'var(--navy)', borderColor: 'var(--border)', color: 'var(--text)', fontWeight: 400, fontSize: '10px' }}>
                        <span style={{ fontWeight: 600, marginRight: '4px' }}>{c.rank}:</span> {c.name}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '8px', color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <i className="fa-solid fa-plane-departure"></i> ON VACATION / LEAVE
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {v.crewOnLeave.map(c => (
                      <div key={c._id} className="b" style={{ background: 'var(--navy)', borderColor: 'var(--border)', color: 'var(--text)', fontWeight: 400, fontSize: '10px' }}>
                        <span style={{ fontWeight: 600, marginRight: '4px' }}>{c.rank}:</span> {c.name}
                      </div>
                    ))}
                    {v.crewOnLeave.length === 0 && <span style={{ fontSize: '10px', color: 'var(--text2)' }}>No crew on leave.</span>}
                  </div>
                </div>
              </div>
            </td>
          </tr>
        )}
      </React.Fragment>
    );

    const renderVesselTable = (list, title = '') => (
      <div className="card" style={{ marginTop: '14px' }}>
        {title && <div className="ch"><h3>{title}</h3><span className="nb bl" style={{ marginLeft: '8px' }}>{list.length} Vessels</span></div>}
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Vessel Name / Identifiers</th>
                <th>Technical Specs</th>
                <th>Management / Owner</th>
                <th>Manning Status</th>
                <th>On Board</th>
                <th>On Leave</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map(v => renderVesselRow(v))}
            </tbody>
          </table>
        </div>
      </div>
    );

    const activeVessels = effectiveVesselStats.filter(v => v.status === 'Active');
    const maintenanceVessels = effectiveVesselStats.filter(v => v.status !== 'Active');

    // Grouping by Manager
    const groupedByManager = effectiveVesselStats.reduce((acc, v) => {
      const manager = v.crewingManager || 'Unassigned';
      if (!acc[manager]) acc[manager] = [];
      acc[manager].push(v);
      return acc;
    }, {});

    return (
      <div className="screen active">
        <div className="sh">
          <div>
            <h2>Fleet Vessels Database</h2>
            <div className="sub">Consolidated fleet intelligence and management distribution</div>
          </div>
          <div className="sh-actions">
            <button className="tbtn pri" onClick={fetchVesselStats} disabled={vesselStatsLoading}>
              <i className={`fa-solid ${vesselStatsLoading ? 'fa-spinner fa-spin' : 'fa-rotate'}`}></i> Refresh Data
            </button>
            <button className="tbtn green"><i className="fa-solid fa-file-export"></i> Fleet Report</button>
          </div>
        </div>

        <div className="kpi-row">
          <div className="kpi">
            <div className="kl">Active Fleet</div>
            <div className="kv" style={{ color: 'var(--brand)' }}>{activeVessels.length}</div>
            <div className="kd" style={{ color: 'var(--success)' }}>Operational</div>
          </div>
          <div className="kpi">
            <div className="kl">In Maintenance</div>
            <div className="kv" style={{ color: 'var(--gold)' }}>{maintenanceVessels.length}</div>
            <div className="kd">"Vacation" status</div>
          </div>
          <div className="kpi">
            <div className="kl">Managers</div>
            <div className="kv">{Object.keys(groupedByManager).length}</div>
            <div className="kd">Fleet supervisors</div>
          </div>
          <div className="kpi">
            <div className="kl">Manning Gap</div>
            <div className="kv" style={{ color: 'var(--danger)' }}>14</div>
            <div className="kd">Open requisitions</div>
          </div>
        </div>

        <div className="tabs">
          {['All Fleet', 'Operational Status', 'Management View'].map(tab => (
            <button key={tab} className={`tb ${vesselTab === tab ? 'active' : ''}`} onClick={() => switchTab('vessels', tab)}>{tab}</button>
          ))}
        </div>

        {vesselStatsLoading ? (
          <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
            <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '32px', color: 'var(--brand)' }}></i>
            <h3 style={{ marginTop: '16px' }}>Loading fleet data...</h3>
          </div>
        ) : (
          <div className="vessel-list-container">
            {vesselTab === 'All Fleet' && renderVesselTable(effectiveVesselStats)}

            {vesselTab === 'Operational Status' && (
              <div className="card" style={{ marginTop: '14px' }}>
                <div className="ch"><h3>Operational Fleet Distribution</h3></div>
                <div className="tw">
                  <table>
                    <thead>
                      <tr>
                        <th>Vessel Name / Identifiers</th>
                        <th>Technical Specs</th>
                        <th>Management / Owner</th>
                        <th>Manning Status</th>
                        <th>On Board</th>
                        <th>On Leave</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="table-group-divider"><td colSpan="8" style={{ background: 'rgba(33,163,102,.08)', color: 'var(--success)', fontWeight: 700, padding: '10px 15px', fontSize: '12px' }}><i className="fa-solid fa-check-circle"></i> ACTIVE OPERATIONAL FLEET ({activeVessels.length})</td></tr>
                      {activeVessels.map(v => renderVesselRow(v))}

                      <tr className="table-group-divider"><td colSpan="8" style={{ background: 'rgba(244,185,66,.08)', color: 'var(--gold)', fontWeight: 700, padding: '10px 15px', fontSize: '12px', borderTop: '2px solid var(--border)' }}><i className="fa-solid fa-clock"></i> MAINTENANCE & IDLE (VACATION) ({maintenanceVessels.length})</td></tr>
                      {maintenanceVessels.map(v => renderVesselRow(v))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {vesselTab === 'Management View' && (
              <div className="card" style={{ marginTop: '14px' }}>
                <div className="ch"><h3>Fleet Management Distribution</h3></div>
                <div className="tw">
                  <table>
                    <thead>
                      <tr>
                        <th>Vessel Name / Identifiers</th>
                        <th>Technical Specs</th>
                        <th>Management / Owner</th>
                        <th>Manning Status</th>
                        <th>On Board</th>
                        <th>On Leave</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(groupedByManager).map(([manager, list]) => (
                        <React.Fragment key={manager}>
                          <tr className="table-group-divider"><td colSpan="8" style={{ background: 'var(--brand-glow)', color: 'var(--brand)', fontWeight: 700, padding: '10px 15px', fontSize: '12px', borderTop: '2px solid var(--border)' }}><i className="fa-solid fa-user-tie"></i> MANAGED BY: {manager.toUpperCase()} ({list.length})</td></tr>
                          {list.map(v => renderVesselRow(v))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>HR Director Dashboard</h2><div className="sub">Maritime Crew Management Overview — April 2026</div></div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={openAddCrewModal}><i className="fa-solid fa-plus"></i> Add Crew</button>
          <button className="tbtn green"><i className="fa-solid fa-download"></i> Export</button>
        </div>
      </div>

      <div className="ai-panel">
        <div className="ai-label"><i className="fa-solid fa-robot"></i> CrewDex AI Insight</div>
        <p>{fmtHr(HR_METRICS.certExpiring60d)} crew certificates expiring within 60 days require immediate attention. {HR_METRICS.vesselsBelowMin} vessels are below minimum manning levels. Recruitment pipeline has {HR_METRICS.openRequisitions} active requisitions with average time-to-fill at 28 days. Recommend prioritizing STCW refresher training batch for Q2.</p>
      </div>

      <button type="button" className="esc-banner" onClick={() => nav('escalation')} title="Open Escalation Hub">
        <div className="ei"><i className="fa-solid fa-triangle-exclamation"></i></div>
        <div className="esc-banner-text">
          <div className="et">{HR_METRICS.escalationsActive} Escalations Pending — 2 from Fleet Director, 2 from MD Portal</div>
          <div className="es">Budget override request $145K, Manning exemption MV Oceanic Pride, Policy update approval, Union negotiation directive</div>
        </div>
        <i className="fa-solid fa-chevron-right esc-banner-chevron" aria-hidden />
      </button>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">Total Active Crew</div><div className="kv" style={{ color: 'var(--brand)' }}>{fmtHr(HR_METRICS.activeCrew)}</div><div className="kd" style={{ color: 'var(--success)' }}><i className="fa-solid fa-arrow-up"></i> +34 this month</div></div>
        <div className="kpi"><div className="kl">Manning Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>96.2%</div><div className="pb"><div className="pf g" style={{ width: '96.2%' }}></div></div></div>
        <div className="kpi"><div className="kl">Open Requisitions</div><div className="kv" style={{ color: 'var(--gold)' }}>{HR_METRICS.openRequisitions}</div><div className="kd" style={{ color: 'var(--text2)' }}>Avg time-to-fill: 28 days</div></div>
        <div className="kpi"><div className="kl">Cert Expiring (60d)</div><div className="kv" style={{ color: 'var(--danger)' }}>{HR_METRICS.certExpiring60d}</div><div className="kd" style={{ color: 'var(--danger)' }}><i className="fa-solid fa-exclamation-triangle"></i> {HR_METRICS.certCritical30d} critical</div></div>
        <div className="kpi"><div className="kl">Monthly Payroll</div><div className="kv">$3.2M</div><div className="kd" style={{ color: 'var(--success)' }}><i className="fa-solid fa-arrow-down"></i> -2.1% vs budget</div></div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Fleet Manning Status</h3><button className="tbtn" type="button" onClick={() => nav('vessels')}>Manage All</button></div>
          <div className="tw">
            <table>
              <thead><tr><th>Vessel</th><th>Manager</th><th>Manning</th><th>Onboard</th><th>Status</th></tr></thead>
              <tbody>
                {(() => {
                  const fallbackFleet = HR_TOPBAR_VESSELS.filter((x) => x.isLive).map((x, idx) => ({
                    _id: x.id,
                    name: x.name,
                    imo: `IMO-93${(1200 + idx).toString()}`,
                    crewingManager: ['Rajesh Kumar', 'Ayesha Khan', 'Naveen Singh'][idx % 3],
                    stats: { onBoardCount: 20 + (idx % 5) },
                    status: 'Active'
                  }));
                  const list = vesselStats.length > 0 ? vesselStats : fallbackFleet;

                  if (vesselStatsLoading && vesselStats.length === 0) {
                    return <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}><i className="fa-solid fa-spinner fa-spin" style={{ marginRight: '8px', color: 'var(--brand)' }}></i> Loading fleet status...</td></tr>;
                  }

                  return list.slice(0, 5).map((v) => (
                    <tr key={v._id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{v.name}</div>
                        <div style={{ fontSize: '9px', color: 'var(--text2)' }}>IMO: {v.imo}</div>
                      </td>
                      <td><div style={{ fontSize: '11px' }}>{v.crewingManager}</div></td>
                      <td>
                        <div className="pb" style={{ height: '4px', width: '60px' }}>
                          <div className={`pf ${v.stats.onBoardCount < 22 ? 'y' : 'g'}`} style={{ width: `${(v.stats.onBoardCount / 24) * 100}%` }}></div>
                        </div>
                      </td>
                      <td><span style={{ fontWeight: 600 }}>{v.stats.onBoardCount}</span> <small style={{ color: 'var(--text2)' }}>/ 24</small></td>
                      <td><span className={`b b-${v.status === 'Active' ? 'green' : 'gold'}`} style={{ fontSize: '9px', padding: '2px 6px' }}>{v.status}</span></td>
                    </tr>
                  ));
                })()}
              </tbody>
            </table>
          </div>
        </div>

        <div className="c2 card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="ch"><h3><i className="fa-solid fa-funnel-dollar" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Recruitment Pipeline</h3><button className="tbtn" type="button" onClick={() => nav('recruitment')}>View All</button></div>
          <div className="chart-bars" style={{ marginTop: 'auto' }}>
            <div className="bar-col"><div className="bar-val">42</div><div className="bar" style={{ height: '80%', background: 'var(--brand)' }}></div><div className="bar-lbl">Applied</div></div>
            <div className="bar-col"><div className="bar-val">28</div><div className="bar" style={{ height: '55%', background: 'var(--accent2)' }}></div><div className="bar-lbl">Screened</div></div>
            <div className="bar-col"><div className="bar-val">15</div><div className="bar" style={{ height: '32%', background: '#f59e0b' }}></div><div className="bar-lbl">Interview</div></div>
            <div className="bar-col"><div className="bar-val">8</div><div className="bar" style={{ height: '18%', background: 'var(--gold)' }}></div><div className="bar-lbl">Offer</div></div>
            <div className="bar-col"><div className="bar-val">5</div><div className="bar" style={{ height: '12%', background: 'var(--success)' }}></div><div className="bar-lbl">Hired</div></div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '8px' }}>Conversion Rate: <strong style={{ color: 'var(--brand)' }}>11.9%</strong> | Avg Time-to-Hire: <strong style={{ color: 'var(--text)' }}>28 days</strong></div>
        </div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-certificate" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> Certificate Expiry Alerts</h3><button className="tbtn danger" type="button" onClick={() => nav('training')}>View All</button></div>
          <div className="tw">
            <table>
              <thead><tr><th>Crew Member</th><th>Certificate</th><th>Expiry</th><th>Urgency</th></tr></thead>
              <tbody>
                <tr><td>John Santos</td><td>STCW Basic Safety</td><td>May 12, 2026</td><td><span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span></td></tr>
                <tr><td>Maria Chen</td><td>GMDSS Operator</td><td>May 18, 2026</td><td><span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span></td></tr>
                <tr><td>Alexei Petrov</td><td>COC Deck Officer</td><td>Jun 05, 2026</td><td><span className="b b-gold"><i className="fa-solid fa-clock"></i> 39 days</span></td></tr>
                <tr><td>Wei Zhang</td><td>Medical Fitness</td><td>Jun 14, 2026</td><td><span className="b b-gold"><i className="fa-solid fa-clock"></i> 48 days</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-stamp" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Pending Approvals</h3><button className="tbtn green" type="button" onClick={() => nav('approvals')}>View All ({HR_METRICS.approvalsPending})</button></div>
          <button type="button" className="tl-item" onClick={() => nav('payroll')} title="Review in Payroll">
            <div className="tl-dot" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'rgba(232,69,69,.1)' }}><i className="fa-solid fa-dollar-sign"></i></div>
            <div className="tl-body"><div className="tt">Overtime Budget Override — MV Oceanic Pride</div><div className="tm">$28,500 | Submitted by Fleet Director | 2 hours ago</div></div>
          </button>
          <button type="button" className="tl-item" onClick={() => nav('recruitment')} title="Open Recruitment">
            <div className="tl-dot" style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background: 'rgba(244,185,66,.1)' }}><i className="fa-solid fa-user-plus"></i></div>
            <div className="tl-body"><div className="tt">Recruitment Requisition — Chief Engineer</div><div className="tm">MT Pacific Star | Priority: High | 6 hours ago</div></div>
          </button>
          <button type="button" className="tl-item" onClick={() => nav('leave')} title="Open Leave Management">
            <div className="tl-dot" style={{ borderColor: 'var(--brand)', color: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-plane"></i></div>
            <div className="tl-body"><div className="tt">Annual Leave — Capt. Rodriguez (28 days)</div><div className="tm">MV Crystal Bay | Dec 15-Jan 12 | Replacement arranged</div></div>
          </button>
          <button type="button" className="tl-item" onClick={() => nav('training')} title="Open Training and Certs">
            <div className="tl-dot" style={{ borderColor: '#f59e0b', color: '#f59e0b', background: 'rgba(245,158,11,.1)' }}><i className="fa-solid fa-graduation-cap"></i></div>
            <div className="tl-body"><div className="tt">Training Budget — STCW Refresher Batch (12 crew)</div><div className="tm">$18,200 | Manila Training Center | 1 day ago</div></div>
          </button>
        </div>
      </div>

      <div className="row">
        <div className="c3 card">
          <div className="ch"><h3>Crew by Department</h3></div>
          <div className="donut-wrap">
            <div className="donut" style={{ background: 'conic-gradient(var(--brand) 0% 35%, #f59e0b 35% 55%, var(--gold) 55% 72%, #0fc4b5 72% 85%, var(--purple) 85% 100%)' }}><div className="donut-center">{fmtHr(HR_METRICS.activeCrew)}</div></div>
            <div className="donut-legend">
              <div className="dl"><div className="dot" style={{ background: 'var(--brand)' }}></div> Deck — 997 (35%)</div>
              <div className="dl"><div className="dot" style={{ background: '#f59e0b' }}></div> Engine — 569 (20%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--gold)' }}></div> Catering — 484 (17%)</div>
              <div className="dl"><div className="dot" style={{ background: '#0fc4b5' }}></div> Officers — 370 (13%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--purple)' }}></div> Other — 427 (15%)</div>
            </div>
          </div>
        </div>

        <div className="c3 card">
          <div className="ch"><h3>Monthly Attrition Trend</h3></div>
          <div className="chart-bars" style={{ height: '140px' }}>
            <div className="bar-col"><div className="bar-val">2.1%</div><div className="bar" style={{ height: '42%', background: 'var(--brand)' }}></div><div className="bar-lbl">Nov</div></div>
            <div className="bar-col"><div className="bar-val">1.8%</div><div className="bar" style={{ height: '36%', background: 'var(--brand)' }}></div><div className="bar-lbl">Dec</div></div>
            <div className="bar-col"><div className="bar-val">2.4%</div><div className="bar" style={{ height: '48%', background: 'var(--gold)' }}></div><div className="bar-lbl">Jan</div></div>
            <div className="bar-col"><div className="bar-val">1.9%</div><div className="bar" style={{ height: '38%', background: 'var(--brand)' }}></div><div className="bar-lbl">Feb</div></div>
            <div className="bar-col"><div className="bar-val">1.6%</div><div className="bar" style={{ height: '32%', background: 'var(--success)' }}></div><div className="bar-lbl">Mar</div></div>
            <div className="bar-col"><div className="bar-val">1.7%</div><div className="bar" style={{ height: '34%', background: 'var(--success)' }}></div><div className="bar-lbl">Apr</div></div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>Industry avg: <strong style={{ color: 'var(--gold)' }}>2.5%</strong> | Our avg: <strong style={{ color: 'var(--success)' }}>1.92%</strong></div>
        </div>

        <div className="c3 card">
          <div className="ch"><h3>Quick Actions</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button className="tbtn pri" style={{ width: '100%', justifyContent: 'center' }} onClick={openAddCrewModal}><i className="fa-solid fa-user-plus"></i> Add New Crew Member</button>
            <button className="tbtn green" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-recruitment')}><i className="fa-solid fa-briefcase"></i> Create Requisition</button>
            <button className="tbtn blue" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-training')}><i className="fa-solid fa-graduation-cap"></i> Schedule Training</button>
            <button className="tbtn gold" style={{ width: '100%', justifyContent: 'center' }} onClick={openLeaveQueue}><i className="fa-solid fa-calendar-check"></i> Review Leave Requests</button>
            <button className="tbtn indigo" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate to MD / Fleet Dir</button>
            <button className="tbtn danger" style={{ width: '100%', justifyContent: 'center' }} onClick={() => nav('compliance')}><i className="fa-solid fa-shield-halved"></i> Compliance Dashboard</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCrewDB = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Crew Database</h2><div className="sub">Complete maritime workforce directory — {fmtHr(HR_METRICS.activeCrew)} active seafarers</div></div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={openAddCrewModal}><i className="fa-solid fa-plus"></i> Add Crew</button>
          <button className="tbtn green"><i className="fa-solid fa-file-export"></i> Export CSV</button>
          <button className="tbtn"><i className="fa-solid fa-upload"></i> Bulk Import</button>
        </div>
      </div>

      <div className="fbar">
        <div className="sb2"><i className="fa-solid fa-search"></i><input placeholder="Search by name, rank, CDC number, vessel..." /></div>
        <select className="fsel"><option>All Departments</option><option>Deck</option><option>Engine</option><option>Catering</option><option>Officers</option></select>
        <select className="fsel"><option>All Ranks</option><option>Captain/Master</option><option>Chief Officer</option><option>Chief Engineer</option><option>2nd Officer</option><option>3rd Officer</option><option>AB Seaman</option><option>Oiler</option><option>Cook</option></select>
        <select className="fsel"><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select>
      </div>

      <div className="tabs">
        {['All Crew', 'On Board', 'On Leave', 'Available', 'Training'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.crew === tab ? 'active' : ''}`} onClick={() => switchTab('crew', tab)}>{tab}</button>
        ))}
      </div>

      <div className="card">
        <div className="tw">
          {(activeTabs.crew === 'All Crew' || !activeTabs.crew) && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Department</th><th>Vessel</th><th>Nationality</th><th>Contract End</th><th>Certs</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {crewAllPaginated.slice.map((row) => (
                  <tr key={row.crewId}>
                    <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{row.crewId}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="ava" style={{ width: '24px', height: '24px', fontSize: '9px', background: row.initBg, color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{row.initials}</div>
                        {row.name}
                      </div>
                    </td>
                    <td>{row.rank}</td>
                    <td>{row.dept}</td>
                    <td>{row.vessel}</td>
                    <td>{row.nat}</td>
                    <td>{row.contractEnd}</td>
                    <td>
                      <span className={`b b-${row.certs?.tone || 'gray'}`}>{row.certs?.label || '—'}</span>
                    </td>
                    <td><span className="b b-green">{row.status}</span></td>
                    <td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'On Board' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Vessel</th><th>Embark Date</th><th>Months on Board</th><th>Contract End</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2847</td><td>John Santos</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Jan 12, 2026</td><td>3.5m</td><td>Oct 12, 2026</td><td><button className="tbtn">Details</button></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2845</td><td>Alexei Petrov</td><td>Chief Engineer</td><td>MV Crystal Bay</td><td>Feb 05, 2026</td><td>2.7m</td><td>Feb 05, 2027</td><td><button className="tbtn">Details</button></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'On Leave' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Last Vessel</th><th>Leave Start</th><th>Expected Return</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2846</td><td>Maria Chen</td><td>3rd Officer</td><td>MT Pacific Star</td><td>Mar 20, 2026</td><td>May 15, 2026</td><td><span className="b b-blue">Vacation</span></td><td><button className="tbtn">Details</button></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'Available' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Readiness</th><th>Last Vessel</th><th>Cert Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2901</td><td>Rajesh Kumar</td><td>Oiler</td><td>Indian</td><td><span className="b b-green">Immediate</span></td><td>MV Pride</td><td><span className="b b-green">Valid</span></td><td><button type="button" className="tbtn pri" onClick={() => openModal('m-new-assign')}>Assign</button></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2905</td><td>Yuki Tanaka</td><td>2nd Officer</td><td>Japanese</td><td><span className="b b-gold">14 Days</span></td><td>MT Horizon</td><td><span className="b b-green">Valid</span></td><td><button type="button" className="tbtn pri" onClick={() => openModal('m-new-assign')}>Assign</button></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'Training' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Course Name</th><th>Center</th><th>Dates</th><th>Status</th><th>Progress</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2910</td><td>Wei Zhang</td><td>3rd Engineer</td><td>ECDIS Type Specific</td><td>Manila Center</td><td>Apr 25 - Apr 30</td><td><span className="b b-gold">In Progress</span></td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '65%' }}></div></div></td></tr>
              </tbody>
            </table>
          )}
        </div>
        {(activeTabs.crew === 'All Crew' || !activeTabs.crew) ? (
          <div className="hr-pagination hr-pagination--crew">
            <span className="hr-pagination-meta">
              Showing {crewAllPaginated.showFrom}–{crewAllPaginated.showTo} of {crewAllPaginated.total} · All Crew
            </span>
            <div className="hr-pagination-btns">
              <button type="button" className="tbtn" disabled={crewAllPaginated.safePage <= 1} onClick={() => setCrewDbAllPage((p) => Math.max(1, p - 1))}>
                <i className="fa-solid fa-chevron-left"></i> Prev
              </button>
              {Array.from({ length: crewAllPaginated.pages }, (_, i) => i + 1).map((p) => (
                <button key={p} type="button" className={`tbtn ${p === crewAllPaginated.safePage ? 'pri' : ''}`} onClick={() => setCrewDbAllPage(p)}>{p}</button>
              ))}
              <button type="button" className="tbtn" disabled={crewAllPaginated.safePage >= crewAllPaginated.pages} onClick={() => setCrewDbAllPage((p) => Math.min(crewAllPaginated.pages, p + 1))}>
                Next <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>
        ) : (
          <div style={{ paddingTop: '14px', borderTop: '1px solid var(--border)', marginTop: '14px', fontSize: '11px', color: 'var(--text2)' }}>
            Showing records for {activeTabs.crew}
          </div>
        )}
      </div>

    </div>
  );

  const REC_TAB_IDS = ['Active Requisitions', 'Candidate Pool', 'Interview Schedule', 'Offers & Hires'];
  const CON_TAB_IDS = ['Active', 'Expiring Soon', 'Pending Renewal', 'Terminated'];

  const renderRecruitment = () => {
    const recTab = REC_TAB_IDS.includes(activeTabs.rec) ? activeTabs.rec : 'Active Requisitions';

    return (
      <div className="screen active">
        <div className="sh">
          <div><h2>Recruitment Management</h2><div className="sub">Active requisitions, candidate pipeline, and hiring workflow</div></div>
          <div className="sh-actions">
            <button type="button" className="tbtn pri" onClick={() => openModal('m-recruitment')}><i className="fa-solid fa-plus"></i> New Requisition</button>
            <button type="button" className="tbtn green"><i className="fa-solid fa-download"></i> Export Report</button>
          </div>
        </div>

        <div className="kpi-row">
          <div className="kpi"><div className="kl">Open Requisitions</div><div className="kv" style={{ color: 'var(--brand)' }}>{HR_METRICS.openRequisitions}</div></div>
          <div className="kpi"><div className="kl">Total Candidates</div><div className="kv">93</div></div>
          <div className="kpi"><div className="kl">Avg Time-to-Fill</div><div className="kv" style={{ color: 'var(--gold)' }}>28d</div></div>
          <div className="kpi"><div className="kl">Offer Acceptance</div><div className="kv" style={{ color: 'var(--success)' }}>87%</div></div>
          <div className="kpi"><div className="kl">Monthly Hires</div><div className="kv" style={{ color: 'var(--brand)' }}>5</div></div>
        </div>

        <div className="tabs">
          {REC_TAB_IDS.map((tab) => (
            <button key={tab} type="button" className={`tb ${recTab === tab ? 'active' : ''}`} onClick={() => switchTab('rec', tab)}>{tab}</button>
          ))}
        </div>

        {recTab === 'Active Requisitions' && (
          <div className="card">
            <div className="tw">
              <table>
                <thead><tr><th>Req ID</th><th>Position</th><th>Vessel</th><th>Priority</th><th>Candidates</th><th>Stage</th><th>Created</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-042</td><td>Chief Engineer</td><td>MT Pacific Star</td><td><span className="b b-red">Critical</span></td><td>8</td><td>Interview</td><td>Apr 10</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button type="button" className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-041</td><td>AB Seaman (x3)</td><td>MV Oceanic Pride</td><td><span className="b b-gold">High</span></td><td>15</td><td>Screening</td><td>Apr 08</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button type="button" className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-040</td><td>2nd Officer</td><td>MV Sea Venture</td><td><span className="b b-blue">Medium</span></td><td>6</td><td>Offer Stage</td><td>Apr 02</td><td><span className="b b-gold">Pending Approval</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button type="button" className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-039</td><td>Chief Cook</td><td>MT Global Horizon</td><td><span className="b b-gray">Normal</span></td><td>4</td><td>Sourcing</td><td>Mar 28</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button type="button" className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-038</td><td>Electrician</td><td>MV Crystal Bay</td><td><span className="b b-blue">Medium</span></td><td>3</td><td>Interview</td><td>Mar 25</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button type="button" className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {recTab === 'Candidate Pool' && (
          <div className="card">
            <div className="ch"><h3>Candidate Pool</h3><span style={{ fontSize: '11px', color: 'var(--text2)' }}>Screened applicants ready for interview or assignment</span></div>
            <div className="tw">
              <table>
                <thead><tr><th>Candidate</th><th>Rank</th><th>Target Vessel</th><th>Stage</th><th>Score</th><th>Nationality</th><th>Updated</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>James Okoro</td><td>Chief Engineer</td><td>MT Pacific Star</td><td><span className="b b-green">Ready</span></td><td style={{ fontWeight: 700, color: 'var(--brand)' }}>8.4</td><td>Nigerian</td><td>Apr 28</td><td><div className="ca"><button type="button" className="tbtn pri">Schedule</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Siti Rahman</td><td>2nd Officer</td><td>MV Oceanic Pride</td><td><span className="b b-gold">Interview</span></td><td>7.9</td><td>Indonesian</td><td>Apr 27</td><td><div className="ca"><button type="button" className="tbtn">Profile</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Viktor Menshov</td><td>Electrician</td><td>MV Crystal Bay</td><td><span className="b b-blue">Screening</span></td><td>7.2</td><td>Russian</td><td>Apr 26</td><td><div className="ca"><button type="button" className="tbtn">Profile</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Anil Sharma</td><td>AB Seaman</td><td>MV Sea Venture</td><td><span className="b b-green">Ready</span></td><td>8.1</td><td>Indian</td><td>Apr 25</td><td><div className="ca"><button type="button" className="tbtn pri">Schedule</button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {recTab === 'Interview Schedule' && (
          <div className="card">
            <div className="ch"><h3>Interview Schedule</h3><span style={{ fontSize: '11px', color: 'var(--text2)' }}>Upcoming panels &amp; video slots</span></div>
            <div className="tw">
              <table>
                <thead><tr><th>Date</th><th>Time</th><th>Candidate</th><th>Role</th><th>Vessel</th><th>Format</th><th>Panel</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>Apr 30, 2026</td><td>10:00</td><td>James Okoro</td><td>Chief Engineer</td><td>MT Pacific Star</td><td>Video</td><td>HR + CE</td><td><span className="b b-green">Confirmed</span></td></tr>
                  <tr><td>May 02, 2026</td><td>14:30</td><td>Siti Rahman</td><td>2nd Officer</td><td>MV Oceanic Pride</td><td>On-site</td><td>HR + Master</td><td><span className="b b-gold">Pending</span></td></tr>
                  <tr><td>May 03, 2026</td><td>09:00</td><td>Viktor Menshov</td><td>Electrician</td><td>MV Crystal Bay</td><td>Video</td><td>HR only</td><td><span className="b b-green">Confirmed</span></td></tr>
                  <tr><td>May 05, 2026</td><td>11:15</td><td>Anil Sharma</td><td>AB Seaman</td><td>MV Sea Venture</td><td>Video</td><td>HR + Bosun</td><td><span className="b b-blue">Tentative</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {recTab === 'Offers & Hires' && (
          <div className="card">
            <div className="ch"><h3>Offers &amp; Hires</h3><span style={{ fontSize: '11px', color: 'var(--text2)' }}>Outstanding offers and recent joiners</span></div>
            <div className="tw">
              <table>
                <thead><tr><th>Candidate</th><th>Position</th><th>Vessel</th><th>Offer Date</th><th>Start</th><th>Package</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>Marcus Webb</td><td>3rd Engineer</td><td>MT Global Horizon</td><td>Apr 22</td><td>May 15</td><td>$4,200/mo</td><td><span className="b b-gold">Offer Sent</span></td><td><div className="ca"><button type="button" className="tbtn">Follow up</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Chen Wei</td><td>Oiler</td><td>MT Pacific Star</td><td>Apr 18</td><td>May 01</td><td>$1,850/mo</td><td><span className="b b-green">Accepted</span></td><td><div className="ca"><button type="button" className="tbtn">Onboarding</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>Olga Petrenko</td><td>Chief Cook</td><td>MV Oceanic Pride</td><td>Apr 12</td><td>Apr 28</td><td>$2,400/mo</td><td><span className="b b-green">Joined</span></td><td><div className="ca"><button type="button" className="tbtn">Contract</button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderOnboarding = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Onboarding Pipeline</h2><div className="sub">New crew member processing and vessel assignment workflow</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-onboarding')}><i className="fa-solid fa-plus"></i> New Onboarding</button></div>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">In Progress</div><div className="kv" style={{ color: 'var(--brand)' }}>{HR_METRICS.onboardingInProgress}</div></div>
        <div className="kpi"><div className="kl">Completed (MTD)</div><div className="kv" style={{ color: 'var(--success)' }}>7</div></div>
        <div className="kpi"><div className="kl">Avg Processing Time</div><div className="kv" style={{ color: 'var(--gold)' }}>12d</div></div>
        <div className="kpi"><div className="kl">Pending Documents</div><div className="kv" style={{ color: 'var(--danger)' }}>{HR_METRICS.onboardingPendingDocs}</div></div>
      </div>

      <div className="card" style={{ marginBottom: '14px' }}>
        <div className="ch"><h3>Active Onboarding — Pedro Martinez (AB Seaman → MV Oceanic Pride)</h3></div>
        <div className="stepper">
          <div className="step done"><div className="sn"><i className="fa-solid fa-check"></i></div> Application</div>
          <div className="step done"><div className="sn"><i className="fa-solid fa-check"></i></div> Documents</div>
          <div className="step done"><div className="sn"><i className="fa-solid fa-check"></i></div> Medical Exam</div>
          <div className="step current"><div className="sn">4</div> Training</div>
          <div className="step"><div className="sn">5</div> Contract</div>
          <div className="step"><div className="sn">6</div> Visa/Travel</div>
          <div className="step"><div className="sn">7</div> Embarkation</div>
        </div>
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Name</th><th>Rank</th><th>Target Vessel</th><th>Stage</th><th>Progress</th><th>Start Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600 }}>Pedro Martinez</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Training</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '57%' }}></div></div></td><td>May 05</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Nguyen Van Hai</td><td>Oiler</td><td>MT Pacific Star</td><td>Documents</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '28%' }}></div></div></td><td>May 12</td><td><span className="b b-gold">Pending Docs</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Igor Volkov</td><td>3rd Engineer</td><td>MV Crystal Bay</td><td>Medical</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '42%' }}></div></div></td><td>May 08</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Kumar Singh</td><td>Cook</td><td>MT Global Horizon</td><td>Contract</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '71%' }}></div></div></td><td>May 01</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderContracts = () => {
    const conTab = CON_TAB_IDS.includes(activeTabs.con) ? activeTabs.con : 'Active';

    return (
      <div className="screen active">
        <div className="sh">
          <div><h2>Contract Management</h2><div className="sub">Seafarer employment agreements, renewals, and MLC compliance</div></div>
          <div className="sh-actions">
            <button type="button" className="tbtn pri" onClick={() => openModal('m-contract')}><i className="fa-solid fa-plus"></i> New Contract</button>
            <button type="button" className="tbtn blue" onClick={() => openModal('m-upload-contract')}><i className="fa-solid fa-upload"></i> Upload Contract</button>
            <button type="button" className="tbtn green"><i className="fa-solid fa-download"></i> Export</button>
          </div>
        </div>
        <CollapsibleNotice className="al al-w" style={{ marginBottom: '14px' }}><i className="fa-solid fa-exclamation-triangle"></i> <strong>{HR_METRICS.contractsAttention} contracts</strong> expiring within 60 days — review and initiate renewal process.</CollapsibleNotice>
        <div className="kpi-row">
          <div className="kpi"><div className="kl">Active Contracts</div><div className="kv" style={{ color: 'var(--brand)' }}>2,104</div></div>
          <div className="kpi"><div className="kl">Expiring (60d)</div><div className="kv" style={{ color: 'var(--danger)' }}>{HR_METRICS.contractsAttention}</div></div>
          <div className="kpi"><div className="kl">Pending Renewal</div><div className="kv" style={{ color: 'var(--gold)' }}>15</div></div>
          <div className="kpi"><div className="kl">Avg Duration</div><div className="kv">9.2m</div></div>
        </div>
        <div className="tabs">
          {CON_TAB_IDS.map((tab) => (
            <button key={tab} type="button" className={`tb ${conTab === tab ? 'active' : ''}`} onClick={() => switchTab('con', tab)}>{tab}</button>
          ))}
        </div>

        {conTab === 'Active' && (
          <div className="card">
            <div className="tw">
              <table>
                <thead><tr><th>Contract ID</th><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Start</th><th>End</th><th>MLC Compliant</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2026-1042</td><td>John Santos</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Fixed Term</td><td>Jan 15</td><td>Jul 15</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Yes</span></td><td><span className="b b-green">Active</span></td><td><div className="contract-actions-stack"><button type="button" className="contract-act-btn contract-act-view" title="View contract"><i className="fa-solid fa-eye"></i></button><button type="button" className="contract-act-btn contract-act-renew" title="Renew"><i className="fa-solid fa-arrows-rotate"></i></button><button type="button" className="contract-act-btn contract-act-download" title="Download PDF"><i className="fa-solid fa-download"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2026-1038</td><td>Maria Chen</td><td>3rd Officer</td><td>MT Pacific Star</td><td>Fixed Term</td><td>Feb 22</td><td>Aug 22</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Yes</span></td><td><span className="b b-green">Active</span></td><td><div className="contract-actions-stack"><button type="button" className="contract-act-btn contract-act-view" title="View contract"><i className="fa-solid fa-eye"></i></button><button type="button" className="contract-act-btn contract-act-renew" title="Renew"><i className="fa-solid fa-arrows-rotate"></i></button><button type="button" className="contract-act-btn contract-act-download" title="Download PDF"><i className="fa-solid fa-download"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2025-0987</td><td>Rajiv Patel</td><td>Bosun</td><td>MV Sea Venture</td><td>Fixed Term</td><td>Nov 05</td><td>May 05</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Yes</span></td><td><span className="b b-red">Expiring</span></td><td><div className="contract-actions-stack contract-actions-stack--expiring"><button type="button" className="contract-act-btn contract-act-view" title="View contract"><i className="fa-solid fa-eye"></i></button><button type="button" className="contract-act-btn contract-act-renew contract-act-renew--pill" title="Renew now"><i className="fa-solid fa-arrows-rotate"></i> Renew</button><button type="button" className="contract-act-btn contract-act-download" title="Download PDF"><i className="fa-solid fa-download"></i></button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {conTab === 'Expiring Soon' && (
          <div className="card">
            <div className="ch"><h3>Expiring Soon (≤60 days)</h3></div>
            <div className="tw">
              <table>
                <thead><tr><th>Contract ID</th><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>End Date</th><th>Days Left</th><th>MLC</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2025-0987</td><td>Rajiv Patel</td><td>Bosun</td><td>MV Sea Venture</td><td>May 05, 2026</td><td style={{ color: 'var(--danger)', fontWeight: 700 }}>6</td><td><span className="b b-green">Yes</span></td><td><div className="ca"><button type="button" className="tbtn pri">Renew</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2025-0912</td><td>David Okonkwo</td><td>Oiler</td><td>MT Pacific Star</td><td>Jun 12, 2026</td><td style={{ color: 'var(--gold)', fontWeight: 700 }}>44</td><td><span className="b b-green">Yes</span></td><td><div className="ca"><button type="button" className="tbtn">Plan</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2025-0888</td><td>Hassan Ahmed</td><td>Cook</td><td>MV Crystal Bay</td><td>Jun 22, 2026</td><td style={{ color: 'var(--gold)', fontWeight: 700 }}>54</td><td><span className="b b-gold">Review</span></td><td><div className="ca"><button type="button" className="tbtn">Plan</button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {conTab === 'Pending Renewal' && (
          <div className="card">
            <div className="ch"><h3>Pending Renewal</h3><span style={{ fontSize: '11px', color: 'var(--text2)' }}>Renewal initiated — awaiting sign-off or crew reply</span></div>
            <div className="tw">
              <table>
                <thead><tr><th>Contract ID</th><th>Crew Member</th><th>Vessel</th><th>Current End</th><th>Proposed End</th><th>Stage</th><th>Owner</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2024-0601</td><td>Alexei Petrov</td><td>MV Crystal Bay</td><td>Sep 10, 2026</td><td>Sep 10, 2027</td><td><span className="b b-gold">Crew review</span></td><td>HR</td><td><div className="ca"><button type="button" className="tbtn">Nudge</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2024-0588</td><td>Wei Zhang</td><td>MV Sea Venture</td><td>Nov 02, 2026</td><td>Nov 02, 2027</td><td><span className="b b-blue">Legal check</span></td><td>Legal</td><td><div className="ca"><button type="button" className="tbtn">View</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2025-0104</td><td>Carlos Reyes</td><td>MV Oceanic Pride</td><td>Feb 28, 2027</td><td>Feb 28, 2028</td><td><span className="b b-green">MD sign-off</span></td><td>HR</td><td><div className="ca"><button type="button" className="tbtn pri">Approve</button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {conTab === 'Terminated' && (
          <div className="card">
            <div className="ch"><h3>Terminated Contracts</h3><span style={{ fontSize: '11px', color: 'var(--text2)' }}>Historical — last 12 months (demo)</span></div>
            <div className="tw">
              <table>
                <thead><tr><th>Contract ID</th><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Ended</th><th>Reason</th><th>Settlement</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2023-0441</td><td>Pavel Ivanov</td><td>2nd Engineer</td><td>MT Global Horizon</td><td>Mar 14, 2026</td><td>Resignation</td><td><span className="b b-green">Closed</span></td><td><div className="ca"><button type="button" className="tbtn">PDF</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2022-0199</td><td>Sergey Kozlov</td><td>AB</td><td>MV Oceanic Pride</td><td>Feb 02, 2026</td><td>End of contract</td><td><span className="b b-green">Closed</span></td><td><div className="ca"><button type="button" className="tbtn">PDF</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2023-0518</td><td>Lee Min Ho</td><td>Messman</td><td>MV Sea Venture</td><td>Jan 18, 2026</td><td>Medical</td><td><span className="b b-gold">Partial</span></td><td><div className="ca"><button type="button" className="tbtn">View</button></div></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPayroll = () => {
    const payrollTabs = ['Payroll Summary', 'Overtime Report'];
    const payTab = payrollTabs.includes(activeTabs.pay) ? activeTabs.pay : 'Payroll Summary';

    return (
      <div className="screen active">
        <div className="sh">
          <div><h2>Payroll & Benefits</h2><div className="sub">Crew compensation, allotments, overtime, and benefits administration</div></div>
          <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-payroll')}><i className="fa-solid fa-play"></i> Run Payroll</button><button className="tbtn green"><i className="fa-solid fa-file-invoice-dollar"></i> Payslips</button></div>
        </div>
        <div className="kpi-row">
          <div className="kpi"><div className="kl">Monthly Payroll</div><div className="kv" style={{ color: 'var(--brand)' }}>$3.2M</div><div className="kd" style={{ color: 'var(--success)' }}>-2.1% vs budget</div></div>
          <div className="kpi"><div className="kl">Overtime Cost</div><div className="kv" style={{ color: 'var(--gold)' }}>$142K</div><div className="kd" style={{ color: 'var(--danger)' }}>+8.3% vs last month</div></div>
          <div className="kpi"><div className="kl">Allotments</div><div className="kv">1,847</div></div>
          <div className="kpi"><div className="kl">Pending</div><div className="kv" style={{ color: 'var(--danger)' }}>34</div></div>
        </div>
        <div className="tabs">
          {payrollTabs.map((tab) => (
            <button key={tab} type="button" className={`tb ${payTab === tab ? 'active' : ''}`} onClick={() => switchTab('pay', tab)}>{tab}</button>
          ))}
        </div>
        {payTab === 'Payroll Summary' && (
          <div className="row">
            <div className="c2 card">
              <div className="ch"><h3>Payroll by Vessel</h3></div>
              <div className="tw">
                <table>
                  <thead><tr><th>Vessel</th><th>Crew Count</th><th>Base Pay</th><th>Overtime</th><th>Allowances</th><th>Total</th></tr></thead>
                  <tbody>
                    <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>22</td><td>$185K</td><td>$28.5K</td><td>$12K</td><td style={{ fontWeight: 700 }}>$225.5K</td></tr>
                    <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>28</td><td>$248K</td><td>$31K</td><td>$15K</td><td style={{ fontWeight: 700 }}>$294K</td></tr>
                    <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>22</td><td>$192K</td><td>$18K</td><td>$11K</td><td style={{ fontWeight: 700 }}>$221K</td></tr>
                    <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>29</td><td>$265K</td><td>$35K</td><td>$16.5K</td><td style={{ fontWeight: 700 }}>$316.5K</td></tr>
                    <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>25</td><td>$210K</td><td>$22K</td><td>$13K</td><td style={{ fontWeight: 700 }}>$245K</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="c2 card">
              <div className="ch"><h3>Payroll Cost Trend</h3></div>
              <div className="chart-bars">
                <div className="bar-col"><div className="bar-val">$3.0M</div><div className="bar" style={{ height: '75%', background: 'var(--brand)' }}></div><div className="bar-lbl">Nov</div></div>
                <div className="bar-col"><div className="bar-val">$3.1M</div><div className="bar" style={{ height: '78%', background: 'var(--brand)' }}></div><div className="bar-lbl">Dec</div></div>
                <div className="bar-col"><div className="bar-val">$3.3M</div><div className="bar" style={{ height: '83%', background: 'var(--gold)' }}></div><div className="bar-lbl">Jan</div></div>
                <div className="bar-col"><div className="bar-val">$3.1M</div><div className="bar" style={{ height: '78%', background: 'var(--brand)' }}></div><div className="bar-lbl">Feb</div></div>
                <div className="bar-col"><div className="bar-val">$3.0M</div><div className="bar" style={{ height: '75%', background: 'var(--brand)' }}></div><div className="bar-lbl">Mar</div></div>
                <div className="bar-col"><div className="bar-val">$3.2M</div><div className="bar" style={{ height: '80%', background: 'var(--brand)' }}></div><div className="bar-lbl">Apr</div></div>
              </div>
            </div>
          </div>
        )}
        {payTab === 'Overtime Report' && (
          <div className="card">
            <div className="ch"><h3>Overtime Report — April 2026</h3></div>
            <div className="tw">
              <table>
                <thead><tr><th>Vessel</th><th>Rank / Role</th><th>Crew</th><th>OT Hours</th><th>Rate</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>Deck</td><td>Multiple</td><td>412</td><td>1.25×</td><td style={{ fontWeight: 700 }}>$28,500</td><td><span className="b b-green">Posted</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>Engine</td><td>Multiple</td><td>356</td><td>1.25×</td><td style={{ fontWeight: 700 }}>$31,000</td><td><span className="b b-green">Posted</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>Mixed</td><td>Multiple</td><td>241</td><td>1.25×</td><td style={{ fontWeight: 700 }}>$18,000</td><td><span className="b b-gold">Review</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>Engine</td><td>Multiple</td><td>398</td><td>1.25×</td><td style={{ fontWeight: 700 }}>$35,000</td><td><span className="b b-green">Posted</span></td></tr>
                  <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>Deck</td><td>Multiple</td><td>289</td><td>1.25×</td><td style={{ fontWeight: 700 }}>$22,000</td><td><span className="b b-green">Posted</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderCrewPlanning = () => (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Crew Planning & Scheduling</h2>
          <div className="sub">Manning schedules, rotation planning, and vessel assignments</div>
        </div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-new-assign')}>
            <i className="fa-solid fa-plus"></i> New Assignment
          </button>
          <button className="tbtn green" onClick={() => switchTab('plan', 'Planning Calendar')}>
            <i className="fa-solid fa-calendar"></i> Planning Calendar
          </button>
        </div>
      </div>

      <div className="tabs">
        {['Manning Board', 'Planning Calendar'].map(tab => (
          <button
            key={tab}
            className={`tb ${activeTabs.plan === tab ? 'active' : ''}`}
            onClick={() => switchTab('plan', tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {(!activeTabs.plan || activeTabs.plan === 'Manning Board') && (
        <div className="tp active">
          <div className="kpi-row">
            <div className="kpi">
              <div className="kl">Fleet Manning</div>
              <div className="kv" style={{ color: 'var(--brand)' }}>96.2%</div>
              <div className="pb"><div className="pf brand" style={{ width: '96.2%' }}></div></div>
            </div>
            <div className="kpi"><div className="kl">Crew Changes (30d)</div><div className="kv" style={{ color: 'var(--gold)' }}>24</div></div>
            <div className="kpi"><div className="kl">Pending Rotations</div><div className="kv">18</div></div>
            <div className="kpi"><div className="kl">Vessels Below Min</div><div className="kv" style={{ color: 'var(--danger)' }}>3</div></div>
          </div>
          <div className="row">
            <div className="col card">
              <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Vessel Manning Board</h3></div>
              <div className="row" style={{ marginBottom: 0 }}>
                <div className="c3 crew-card" style={{ borderLeft: '3px solid var(--danger)' }}>
                  <div className="cn">MV Oceanic Pride</div><div className="cr">Bulk Carrier — Pacific Route</div>
                  <div className="cm"><span>Required: <strong>24</strong></span><span>Onboard: <strong style={{ color: 'var(--danger)' }}>22</strong></span><span>Gap: <strong style={{ color: 'var(--danger)' }}>-2</strong></span></div>
                  <div className="pb" style={{ marginTop: '8px' }}><div className="pf r" style={{ width: '92%' }}></div></div>
                </div>
                <div className="c3 crew-card" style={{ borderLeft: '3px solid var(--success)' }}>
                  <div className="cn">MT Pacific Star</div><div className="cr">Tanker — Asia-Europe</div>
                  <div className="cm"><span>Required: <strong>28</strong></span><span>Onboard: <strong>28</strong></span><span>Gap: <strong style={{ color: 'var(--success)' }}>0</strong></span></div>
                  <div className="pb" style={{ marginTop: '8px' }}><div className="pf g" style={{ width: '100%' }}></div></div>
                </div>
                <div className="c3 crew-card" style={{ borderLeft: '3px solid var(--success)' }}>
                  <div className="cn">MV Crystal Bay</div><div className="cr">Container — Trans-Pacific</div>
                  <div className="cm"><span>Required: <strong>22</strong></span><span>Onboard: <strong>22</strong></span><span>Gap: <strong style={{ color: 'var(--success)' }}>0</strong></span></div>
                  <div className="pb" style={{ marginTop: '8px' }}><div className="pf g" style={{ width: '100%' }}></div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="ch"><h3>Upcoming Crew Changes</h3></div>
            <div className="tw">
              <table>
                <thead><tr><th>Date</th><th>Vessel</th><th>Sign-Off</th><th>Replacement</th><th>Rank</th><th>Port</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>May 02</td><td>MV Oceanic Pride</td><td>Carlos Reyes</td><td>Pedro Martinez</td><td>AB Seaman</td><td>Manila</td><td><span className="b b-green">Confirmed</span></td></tr>
                  <tr><td>May 05</td><td>MT Pacific Star</td><td>David Okonkwo</td><td>TBD</td><td>Oiler</td><td>Singapore</td><td><span className="b b-gold">Pending</span></td></tr>
                  <tr><td>May 10</td><td>MV Sea Venture</td><td>Rajiv Patel</td><td>Anil Kumar</td><td>Bosun</td><td>Mumbai</td><td><span className="b b-green">Confirmed</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTabs.plan === 'Planning Calendar' && (
        <div className="tp active">
          <div className="card hr-leave-cal-card">
            <div className="ch hr-leave-cal-ch">
              <h3><Calendar size={18} strokeWidth={2} style={{ marginRight: '8px', verticalAlign: 'middle', opacity: 0.9 }} /> Fleet Planning Calendar</h3>
              <span className="hr-leave-cal-sub">Sign-on / Sign-off schedules & rotations</span>
            </div>
            <div className="hr-leave-cal-inner">
              <div className="hr-leave-cal-toolbar">
                <div className="hr-leave-view-toggle" role="tablist">
                  <button type="button" className={`hr-view-toggle-btn ${planCalMode === 'month' ? 'active' : ''}`} onClick={() => setPlanCalMode('month')}>Month</button>
                  <button type="button" className={`hr-view-toggle-btn ${planCalMode === 'year' ? 'active' : ''}`} onClick={() => setPlanCalMode('year')}>Year</button>
                </div>
                <div className="hr-leave-cal-nav">
                  {planCalMode === 'month' ? (
                    <>
                      <button type="button" className="tbtn" onClick={() => shiftPlanMonth(-1)}><i className="fa-solid fa-chevron-left"></i></button>
                      <span className="hr-leave-cal-title">{MONTH_LABELS[planCalYM.m]} {planCalYM.y}</span>
                      <button type="button" className="tbtn" onClick={() => shiftPlanMonth(1)}><i className="fa-solid fa-chevron-right"></i></button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="tbtn" onClick={() => shiftPlanYearNav(-1)}><i className="fa-solid fa-chevron-left"></i></button>
                      <span className="hr-leave-cal-title">{planCalYM.y}</span>
                      <button type="button" className="tbtn" onClick={() => shiftPlanYearNav(1)}><i className="fa-solid fa-chevron-right"></i></button>
                    </>
                  )}
                  <button type="button" className="tbtn green" onClick={() => { const t = new Date(); setPlanCalYM({ y: t.getFullYear(), m: t.getMonth() }); setPlanCalMode('month'); }}>Today</button>
                </div>
              </div>

              {planCalMode === 'month' ? (
                <div className="hr-leave-cal-month-wrap">
                  <div className="hr-leave-cal-weekdays">
                    {WEEKDAYS.map(w => <div key={w} className="hr-leave-cal-wd">{w}</div>)}
                  </div>
                  <div className="hr-leave-cal-cells">
                    {planMonthCells.map((cell, idx) => {
                      if (cell.kind !== 'day') return <div key={`pad-${idx}`} className="hr-leave-cal-cell hr-leave-cal-cell--muted" />;
                      const key = dateKeyYMD(planCalYM.y, planCalYM.m, cell.day);
                      const evs = PLAN_EVENTS_BY_DATE[key] || [];
                      const isToday = key === todayCalendarKey;
                      return (
                        <div key={key} className={`hr-leave-cal-cell ${isToday ? 'hr-leave-cal-cell--today' : ''}`}>
                          <span className="hr-leave-cal-daynum">{cell.day}</span>
                          <div className="hr-leave-cal-events">
                            {evs.map((ev, ei) => (
                              <div key={ei} className={`sched-event ${ev.variant}`} title={ev.label}>{ev.label}</div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="hr-leave-cal-year-grid">
                  {MONTH_LABELS.map((mn, mi) => {
                    const monthEvents = PLANNING_CALENDAR_EVENTS.filter(ev => {
                      const [yy, mm] = ev.date.split('-').map(Number);
                      return yy === planCalYM.y && mm === mi + 1;
                    });
                    return (
                      <button key={mn} type="button" className="hr-leave-year-card" onClick={() => { setPlanCalYM({ y: planCalYM.y, m: mi }); setPlanCalMode('month'); }}>
                        <div className="hr-leave-year-card-title">{mn}</div>
                        <div className="hr-leave-year-card-events">
                          {monthEvents.length === 0 ? <span className="hr-leave-year-muted">No events</span> : (
                            <>
                              {monthEvents.slice(0, 3).map((ev, ei) => <span key={ei} className={`hr-leave-year-chip sched-event ${ev.variant}`}>{ev.label}</span>)}
                              {monthEvents.length > 3 && <span className="hr-leave-year-more">+{monthEvents.length - 3} more</span>}
                            </>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderLeave = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Leave Management</h2><div className="sub">Shore leave, annual leave, and compassionate leave administration</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={openLeaveQueue}><i className="fa-solid fa-calendar-check"></i> Bulk Review</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Pending Requests</div><div className="kv" style={{ color: 'var(--gold)' }}>{HR_METRICS.leavePendingRequests}</div></div>
        <div className="kpi"><div className="kl">On Leave Now</div><div className="kv" style={{ color: 'var(--brand)' }}>398</div></div>
        <div className="kpi"><div className="kl">Returning (7d)</div><div className="kv" style={{ color: 'var(--success)' }}>12</div></div>
        <div className="kpi"><div className="kl">Rest Violations</div><div className="kv" style={{ color: 'var(--danger)' }}>2</div></div>
      </div>

      <div className="tabs hr-leave-main-tabs" style={{ marginTop: '18px' }}>
        <button type="button" className={`tb ${activeTabs.leaveUi === 'pending' ? 'active' : ''}`} onClick={() => switchTab('leaveUi', 'pending')}>
          <i className="fa-solid fa-hourglass-half" style={{ marginRight: '8px', opacity: 0.85 }}></i>
          Pending Leave Requests
        </button>
        <button type="button" className={`tb ${activeTabs.leaveUi === 'calendar' ? 'active' : ''}`} onClick={() => switchTab('leaveUi', 'calendar')}>
          <i className="fa-solid fa-calendar-days" style={{ marginRight: '8px', opacity: 0.85 }}></i>
          Leave Calendar & Rotation Overview
        </button>
      </div>

      {(activeTabs.leaveUi === 'pending' || !activeTabs.leaveUi) && (
        <>
          <div className="sh hr-leave-pending-head" style={{ marginTop: '18px', marginBottom: '12px' }}>
            <h3>Pending Leave Requests</h3>
            <span className="hr-pagination-meta">{leavePaginated.total} total</span>
          </div>

          <div className="card" style={{ marginTop: '8px' }}>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Crew</th>
                    <th>Rank</th>
                    <th>Vessel</th>
                    <th>Type</th>
                    <th>Duration</th>
                    <th>Start</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leavePaginated.slice.map((req) => (
                    <tr key={req.id}>
                      <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{req.id}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div className="req-ava" style={{ width: '36px', height: '36px', fontSize: '11px' }}>{req.ava}</div>
                          <span style={{ fontWeight: 600 }}>{req.name}</span>
                        </div>
                      </td>
                      <td>{req.rank}</td>
                      <td>{req.vessel}</td>
                      <td>{req.type}</td>
                      <td>{req.dur}</td>
                      <td>{req.from} — 2026</td>
                      <td>
                        <div className="ca" style={{ flexWrap: 'wrap' }}>
                          <button type="button" className="tbtn success">Approve</button>
                          <button type="button" className="tbtn danger">Reject</button>
                          <button type="button" className="tbtn req-foot-more" aria-label="More actions"><i className="fa-solid fa-ellipsis"></i></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="hr-pagination hr-pagination--leave">
            <span className="hr-pagination-meta">
              Showing {leavePaginated.showFrom}–{leavePaginated.showTo} of {leavePaginated.total}
            </span>
            <div className="hr-pagination-btns">
              <button
                type="button"
                className="tbtn"
                disabled={leavePaginated.safePage <= 1}
                onClick={() => setLeavePendingPage((p) => Math.max(1, p - 1))}
              >
                <i className="fa-solid fa-chevron-left"></i> Prev
              </button>
              {Array.from({ length: leavePaginated.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`tbtn ${p === leavePaginated.safePage ? 'pri' : ''}`}
                  onClick={() => setLeavePendingPage(p)}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                className="tbtn"
                disabled={leavePaginated.safePage >= leavePaginated.pages}
                onClick={() => setLeavePendingPage((p) => Math.min(leavePaginated.pages, p + 1))}
              >
                Next <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </>
      )}

      {activeTabs.leaveUi === 'calendar' && (
        <div className="card hr-leave-cal-card" style={{ marginTop: '18px' }}>
          <div className="ch hr-leave-cal-ch">
            <h3><Calendar size={18} strokeWidth={2} style={{ marginRight: '8px', verticalAlign: 'middle', opacity: 0.9 }} /> Leave Calendar & Rotation Overview</h3>
            <span className="hr-leave-cal-sub">Fleet leave, rotations & key dates</span>
          </div>
          <div className="hr-leave-cal-inner">
            <div className="hr-leave-cal-toolbar">
              <div className="hr-leave-view-toggle" role="tablist" aria-label="Calendar view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={leaveCalMode === 'month'}
                  className={`hr-view-toggle-btn ${leaveCalMode === 'month' ? 'active' : ''}`}
                  onClick={() => setLeaveCalMode('month')}
                >
                  Month
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={leaveCalMode === 'year'}
                  className={`hr-view-toggle-btn ${leaveCalMode === 'year' ? 'active' : ''}`}
                  onClick={() => setLeaveCalMode('year')}
                >
                  Year
                </button>
              </div>
              <div className="hr-leave-cal-nav">
                {leaveCalMode === 'month' ? (
                  <>
                    <button type="button" className="tbtn" onClick={() => shiftLeaveMonth(-1)} aria-label="Previous month">
                      <i className="fa-solid fa-chevron-left"></i>
                    </button>
                    <span className="hr-leave-cal-title">{MONTH_LABELS[leaveCalYM.m]} {leaveCalYM.y}</span>
                    <button type="button" className="tbtn" onClick={() => shiftLeaveMonth(1)} aria-label="Next month">
                      <i className="fa-solid fa-chevron-right"></i>
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" className="tbtn" onClick={() => shiftLeaveYearNav(-1)} aria-label="Previous year">
                      <i className="fa-solid fa-chevron-left"></i>
                    </button>
                    <span className="hr-leave-cal-title">{leaveCalYM.y}</span>
                    <button type="button" className="tbtn" onClick={() => shiftLeaveYearNav(1)} aria-label="Next year">
                      <i className="fa-solid fa-chevron-right"></i>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="tbtn green"
                  onClick={() => {
                    const t = new Date();
                    setLeaveCalYM({ y: t.getFullYear(), m: t.getMonth() });
                    setLeaveCalMode('month');
                  }}
                >
                  Today
                </button>
              </div>
            </div>

            {leaveCalMode === 'month' ? (
              <div className="hr-leave-cal-month-wrap">
                <div className="hr-leave-cal-weekdays">
                  {WEEKDAYS.map((w) => (
                    <div key={w} className="hr-leave-cal-wd">{w}</div>
                  ))}
                </div>
                <div className="hr-leave-cal-cells">
                  {leaveMonthCells.map((cell, idx) => {
                    if (cell.kind !== 'day') {
                      return <div key={`pad-${leaveCalYM.y}-${leaveCalYM.m}-${idx}`} className="hr-leave-cal-cell hr-leave-cal-cell--muted" />;
                    }
                    const key = dateKeyYMD(leaveCalYM.y, leaveCalYM.m, cell.day);
                    const evs = LEAVE_EVENTS_BY_DATE[key] || [];
                    const isToday = key === todayCalendarKey;
                    return (
                      <div key={key} className={`hr-leave-cal-cell ${isToday ? 'hr-leave-cal-cell--today' : ''}`}>
                        <span className="hr-leave-cal-daynum">{cell.day}</span>
                        <div className="hr-leave-cal-events">
                          {evs.map((ev) => (
                            <div key={`${ev.date}-${ev.label}`} className={`sched-event ${ev.variant}`}>{ev.label}</div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="hr-leave-cal-year-grid">
                {MONTH_LABELS.map((mn, mi) => {
                  const monthEvents = LEAVE_CALENDAR_EVENTS.filter((ev) => {
                    const [yy, mm] = ev.date.split('-').map(Number);
                    return yy === leaveCalYM.y && mm === mi + 1;
                  });
                  return (
                    <button
                      type="button"
                      key={mn}
                      className="hr-leave-year-card"
                      onClick={() => {
                        setLeaveCalYM({ y: leaveCalYM.y, m: mi });
                        setLeaveCalMode('month');
                      }}
                    >
                      <div className="hr-leave-year-card-title">{mn}</div>
                      <div className="hr-leave-year-card-events">
                        {monthEvents.length === 0 ? (
                          <span className="hr-leave-year-muted">No markers</span>
                        ) : (
                          <>
                            {monthEvents.slice(0, 4).map((ev) => (
                              <span key={`${ev.date}-${ev.label}`} className={`hr-leave-year-chip sched-event ${ev.variant}`}>{ev.label}</span>
                            ))}
                            {monthEvents.length > 4 && (
                              <span className="hr-leave-year-more">+{monthEvents.length - 4} more</span>
                            )}
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );


  const renderTraining = () => (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Training & Certifications</h2>
          <div className="sub">STCW, MLC, COC, training schedules, compliance tracking</div>
        </div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-training')}>
            <i className="fa-solid fa-plus"></i> Schedule Training
          </button>
          <button className="tbtn green">
            <i className="fa-solid fa-certificate"></i> Cert Report
          </button>
        </div>
      </div>

      <CollapsibleNotice className="al al-d" style={{ marginBottom: '14px' }}>
        <i className="fa-solid fa-fire"></i> <strong>8 critical certificates</strong> expiring within 30 days — immediate STCW refresher required.
      </CollapsibleNotice>

      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">Valid Certs</div>
          <div className="kv" style={{ color: 'var(--success)' }}>12,458</div>
        </div>
        <div className="kpi">
          <div className="kl">Expiring (30d)</div>
          <div className="kv" style={{ color: 'var(--danger)' }}>8</div>
        </div>
        <div className="kpi">
          <div className="kl">Expiring (60d)</div>
          <div className="kv" style={{ color: 'var(--gold)' }}>47</div>
        </div>
        <div className="kpi">
          <div className="kl">In Training</div>
          <div className="kv" style={{ color: 'var(--brand)' }}>130</div>
        </div>
        <div className="kpi">
          <div className="kl">STCW Rate</div>
          <div className="kv" style={{ color: 'var(--success)' }}>98.1%</div>
        </div>
      </div>

      <div className="tabs">
        {['Certificate Tracker', 'Training Calendar', 'STCW Matrix', 'Training Centers'].map(tab => (
          <button
            key={tab}
            className={`tb ${activeTabs.tr === tab ? 'active' : ''}`}
            onClick={() => switchTab('tr', tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tab-panels">
        {(activeTabs.tr === 'Certificate Tracker' || !activeTabs.tr) && (
          <div className="tp active">
            <div className="card">
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Crew</th>
                      <th>Certificate</th>
                      <th>Issue</th>
                      <th>Expiry</th>
                      <th>Authority</th>
                      <th>Days</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>John Santos</td>
                      <td>STCW Basic Safety</td>
                      <td>May '21</td>
                      <td>May 12, '26</td>
                      <td>MARINA (PH)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>15</td>
                      <td>
                        <span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span>
                      </td>
                      <td>
                        <button className="tbtn gold" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-training')}>
                          <i className="fa-solid fa-graduation-cap"></i>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Maria Chen</td>
                      <td>GMDSS Operator</td>
                      <td>May '21</td>
                      <td>May 18, '26</td>
                      <td>MSA (CN)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>21</td>
                      <td>
                        <span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span>
                      </td>
                      <td>
                        <button className="tbtn gold" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-training')}>
                          <i className="fa-solid fa-graduation-cap"></i>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Alexei Petrov</td>
                      <td>COC Deck</td>
                      <td>Jun '21</td>
                      <td>Jun 05, '26</td>
                      <td>INSP (UA)</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 700 }}>39</td>
                      <td>
                        <span className="b b-gold"><i className="fa-solid fa-clock"></i> Expiring</span>
                      </td>
                      <td>
                        <button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-training')}>
                          <i className="fa-solid fa-graduation-cap"></i>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Ricardo Diaz</td>
                      <td>Master COC</td>
                      <td>Mar '22</td>
                      <td>Mar 20, '27</td>
                      <td>MARINA (PH)</td>
                      <td style={{ color: 'var(--success)', fontWeight: 700 }}>327</td>
                      <td>
                        <span className="b b-green"><i className="fa-solid fa-check"></i> Valid</span>
                      </td>
                      <td>
                        <button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}>
                          <i className="fa-solid fa-eye"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTabs.tr === 'Training Calendar' && (
          <div className="tp active">
            <div className="card">
              <div className="ch">
                <h3><i className="fa-solid fa-calendar-alt" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Training Calendar — May 2026</h3>
              </div>
              <div className="sched-grid">
                <div className="sh-cell">Time</div>
                <div className="sh-cell">Mon 4</div>
                <div className="sh-cell">Tue 5</div>
                <div className="sh-cell">Wed 6</div>
                <div className="sh-cell">Thu 7</div>
                <div className="sh-cell">Fri 8</div>
                <div className="sh-cell">Sat 9</div>
                <div className="sh-cell">Sun 10</div>

                <div className="sh-cell">AM</div>
                <div className="sd-cell has-event">STCW Batch<br />Manila TC</div>
                <div className="sd-cell has-event">STCW Batch<br />Manila TC</div>
                <div className="sd-cell has-event">STCW Batch<br />Manila TC</div>
                <div className="sd-cell has-event">STCW Batch<br />Manila TC</div>
                <div className="sd-cell has-event">STCW Batch<br />Manila TC</div>
                <div className="sd-cell"></div>
                <div className="sd-cell"></div>

                <div className="sh-cell">PM</div>
                <div className="sd-cell has-event">GMDSS<br />Shanghai</div>
                <div className="sd-cell has-event">GMDSS<br />Shanghai</div>
                <div className="sd-cell"></div>
                <div className="sd-cell has-event">BRM<br />Singapore</div>
                <div className="sd-cell has-event">BRM<br />Singapore</div>
                <div className="sd-cell"></div>
                <div className="sd-cell"></div>

                <div className="sh-cell">Full Day</div>
                <div className="sd-cell"></div>
                <div className="sd-cell"></div>
                <div className="sd-cell has-event">COC Renew<br />Odessa</div>
                <div className="sd-cell has-event">COC Renew<br />Odessa</div>
                <div className="sd-cell has-event">COC Renew<br />Odessa</div>
                <div className="sd-cell has-event">COC Renew<br />Odessa</div>
                <div className="sd-cell"></div>
              </div>
              <div style={{ marginTop: '14px' }}>
                <button className="tbtn pri" onClick={() => openModal('m-training')}>
                  <i className="fa-solid fa-plus"></i> Schedule New Training
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTabs.tr === 'STCW Matrix' && (
          <div className="tp active">
            <div className="card">
              <div className="ch">
                <h3><i className="fa-solid fa-table" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> STCW Competency Matrix by Rank</h3>
              </div>
              <div className="tw">
                <table className="matrix-table">
                  <thead>
                    <tr>
                      <th>Certificate</th>
                      <th>Captain</th>
                      <th>C/Officer</th>
                      <th>2/Officer</th>
                      <th>3/Officer</th>
                      <th>C/Engineer</th>
                      <th>2/Engineer</th>
                      <th>AB</th>
                      <th>Oiler</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Basic Safety (VI/1)</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Adv Firefighting (VI/3)</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-blue">Opt</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-blue">Opt</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Medical First Aid (VI/4)</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-blue">Opt</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-blue">Opt</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>GMDSS (IV/2)</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>SSO (VI/5)</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-blue">Opt</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-blue">Opt</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>ECDIS</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                      <td><span className="b b-gray">—</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Tanker Fam (V/1)</td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                      <td><span className="b b-green">✓ Req</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTabs.tr === 'Training Centers' && (
          <div className="tp active">
            <div className="row">
              <div className="c2 crew-card">
                <div className="cn">Manila Maritime Training Center</div>
                <div className="cr">Manila, Philippines</div>
                <div className="cm">
                  <span>Courses: <strong>12</strong></span>
                  <span>Active Crew: <strong>45</strong></span>
                  <span>Rating: <strong style={{ color: 'var(--success)' }}>4.7/5</strong></span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '8px' }}>
                  STCW, COC Deck/Engine, GMDSS, BRM, Tanker Fam, SSO, ECDIS
                </div>
              </div>
              <div className="c2 crew-card">
                <div className="cn">Mumbai Maritime Academy</div>
                <div className="cr">Mumbai, India</div>
                <div className="cm">
                  <span>Courses: <strong>10</strong></span>
                  <span>Active Crew: <strong>28</strong></span>
                  <span>Rating: <strong style={{ color: 'var(--success)' }}>4.5/5</strong></span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '8px' }}>
                  STCW, COC, Medical First Aid, Adv Firefighting, ERM
                </div>
              </div>
            </div>
            <div className="row">
              <div className="c2 crew-card">
                <div className="cn">Singapore MPA Training</div>
                <div className="cr">Singapore</div>
                <div className="cm">
                  <span>Courses: <strong>8</strong></span>
                  <span>Active Crew: <strong>22</strong></span>
                  <span>Rating: <strong style={{ color: 'var(--success)' }}>4.8/5</strong></span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '8px' }}>
                  BRM, ECDIS, SSO, Tanker Operations, LNG Fam
                </div>
              </div>
              <div className="c2 crew-card">
                <div className="cn">Odessa Maritime Institute</div>
                <div className="cr">Odessa, Ukraine</div>
                <div className="cm">
                  <span>Courses: <strong>9</strong></span>
                  <span>Active Crew: <strong>18</strong></span>
                  <span>Rating: <strong style={{ color: 'var(--brand)' }}>4.3/5</strong></span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '8px' }}>
                  STCW, COC Renewal, GMDSS, Adv Firefighting
                </div>
              </div>
            </div>
            <div className="row">
              <div className="c2 crew-card">
                <div className="cn">Shanghai Maritime University</div>
                <div className="cr">Shanghai, China</div>
                <div className="cm">
                  <span>Courses: <strong>11</strong></span>
                  <span>Active Crew: <strong>17</strong></span>
                  <span>Rating: <strong style={{ color: 'var(--success)' }}>4.6/5</strong></span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '8px' }}>
                  COC, GMDSS, ECDIS, BRM, ERM, Tanker Fam
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Performance Management</h2>
          <div className="sub">Appraisals, KPIs, competency, promotions</div>
        </div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-performance')}>
            <i className="fa-solid fa-plus"></i> New Appraisal
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">Due</div>
          <div className="kv" style={{ color: 'var(--gold)' }}>45</div>
        </div>
        <div className="kpi">
          <div className="kl">Completed (Q2)</div>
          <div className="kv" style={{ color: 'var(--success)' }}>312</div>
        </div>
        <div className="kpi">
          <div className="kl">Avg Rating</div>
          <div className="kv" style={{ color: 'var(--brand)' }}>4.2/5</div>
        </div>
        <div className="kpi">
          <div className="kl">Promotion Eligible</div>
          <div className="kv" style={{ color: 'var(--brand)' }}>28</div>
        </div>
      </div>
      <div className="tabs">
        {['Pending Reviews', 'Completed', 'Promotions', 'Competency Matrix'].map(tab => {
          let label = tab;
          if (tab === 'Pending Reviews') label = 'Pending (45)';
          if (tab === 'Completed') label = 'Completed (312)';
          if (tab === 'Promotions') label = 'Promotions (28)';
          return (
            <button
              key={tab}
              className={`tb ${activeTabs.perf === tab ? 'active' : ''}`}
              onClick={() => switchTab('perf', tab)}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="tab-panels">
        {(!activeTabs.perf || activeTabs.perf === 'Pending Reviews') && (
          <div className="tp active">
            <div className="card">
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Crew</th>
                      <th>Rank</th>
                      <th>Vessel</th>
                      <th>Period</th>
                      <th>Reviewer</th>
                      <th>Score</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Alexei Petrov</td>
                      <td>Chief Engineer</td>
                      <td>MV Crystal Bay</td>
                      <td>Q2 2026</td>
                      <td>—</td>
                      <td>—</td>
                      <td><span className="b b-gold">Pending</span></td>
                      <td>
                        <button className="tbtn pri" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-performance')}>
                          <i className="fa-solid fa-pen"></i> Start
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Ricardo Diaz</td>
                      <td>Captain</td>
                      <td>Available</td>
                      <td>Q2 2026</td>
                      <td>—</td>
                      <td>—</td>
                      <td><span className="b b-gold">Pending</span></td>
                      <td>
                        <button className="tbtn pri" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-performance')}>
                          <i className="fa-solid fa-pen"></i> Start
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>David Okonkwo</td>
                      <td>Oiler</td>
                      <td>MT Pacific Star</td>
                      <td>Q2 2026</td>
                      <td>—</td>
                      <td>—</td>
                      <td><span className="b b-gold">Pending</span></td>
                      <td>
                        <button className="tbtn pri" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-performance')}>
                          <i className="fa-solid fa-pen"></i> Start
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTabs.perf === 'Completed' && (
          <div className="tp active">
            <div className="card">
              <div className="ch">
                <h3><i className="fa-solid fa-check-circle" style={{ color: 'var(--success)', marginRight: '6px' }}></i> Completed Appraisals — Q1 & Q2 2026</h3>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Crew</th>
                      <th>Rank</th>
                      <th>Vessel</th>
                      <th>Period</th>
                      <th>Reviewer</th>
                      <th>Score</th>
                      <th>Recommendation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>John Santos</td>
                      <td>AB Seaman</td>
                      <td>MV Oceanic Pride</td>
                      <td>Q1 2026</td>
                      <td>Chief Officer</td>
                      <td><span style={{ color: 'var(--success)', fontWeight: 700 }}>4.5/5</span></td>
                      <td><span className="b b-green">Ready for Promotion</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Maria Chen</td>
                      <td>3rd Officer</td>
                      <td>MT Pacific Star</td>
                      <td>Q1 2026</td>
                      <td>Master</td>
                      <td><span style={{ color: 'var(--brand)', fontWeight: 700 }}>4.2/5</span></td>
                      <td><span className="b b-blue">Consider Next Cycle</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Carlos Reyes</td>
                      <td>Bosun</td>
                      <td>MV Oceanic Pride</td>
                      <td>Q1 2026</td>
                      <td>Chief Officer</td>
                      <td><span style={{ color: 'var(--brand)', fontWeight: 700 }}>3.8/5</span></td>
                      <td><span className="b b-gray">Not at this time</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Ahmed Hassan</td>
                      <td>Oiler</td>
                      <td>MT Pacific Star</td>
                      <td>Q1 2026</td>
                      <td>2nd Engineer</td>
                      <td><span style={{ color: 'var(--success)', fontWeight: 700 }}>4.6/5</span></td>
                      <td><span className="b b-green">Ready for Promotion</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTabs.perf === 'Promotions' && (
          <div className="tp active">
            <div className="card">
              <div className="ch">
                <h3><i className="fa-solid fa-arrow-up" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Promotion-Eligible Crew — 28 candidates</h3>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Crew</th>
                      <th>Current Rank</th>
                      <th>Proposed Rank</th>
                      <th>Score</th>
                      <th>Sea Service</th>
                      <th>Certs</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>John Santos</td>
                      <td>AB Seaman</td>
                      <td><strong style={{ color: 'var(--brand)' }}>Bosun</strong></td>
                      <td>4.5/5</td>
                      <td>8y</td>
                      <td><span className="b b-green">Valid</span></td>
                      <td><span className="b b-gold">Pending Approval</span></td>
                      <td><button className="tbtn success" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-check"></i> Promote</button></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Ahmed Hassan</td>
                      <td>Oiler</td>
                      <td><strong style={{ color: 'var(--brand)' }}>Motorman</strong></td>
                      <td>4.6/5</td>
                      <td>5y</td>
                      <td><span className="b b-green">Valid</span></td>
                      <td><span className="b b-gold">Pending Approval</span></td>
                      <td><button className="tbtn success" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-check"></i> Promote</button></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Maria Chen</td>
                      <td>3rd Officer</td>
                      <td><strong style={{ color: 'var(--brand)' }}>2nd Officer</strong></td>
                      <td>4.2/5</td>
                      <td>6y</td>
                      <td><span className="b b-gold">Renewing</span></td>
                      <td><span className="b b-blue">Next Cycle</span></td>
                      <td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-eye"></i></button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTabs.perf === 'Competency Matrix' && (
          <div className="tp active">
            <div className="card">
              <div className="ch">
                <h3><i className="fa-solid fa-table-cells" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Competency Assessment Matrix</h3>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Competency</th>
                      <th>Capt/Master</th>
                      <th>C/Officer</th>
                      <th>C/Engineer</th>
                      <th>2/Officer</th>
                      <th>AB Seaman</th>
                      <th>Oiler</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Technical Knowledge</td>
                      <td><span className="b b-green">4.6</span></td>
                      <td><span className="b b-green">4.3</span></td>
                      <td><span className="b b-green">4.5</span></td>
                      <td><span className="b b-brand">3.9</span></td>
                      <td><span className="b b-brand">3.7</span></td>
                      <td><span className="b b-brand">3.5</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Safety Awareness</td>
                      <td><span className="b b-green">4.8</span></td>
                      <td><span className="b b-green">4.5</span></td>
                      <td><span className="b b-green">4.4</span></td>
                      <td><span className="b b-green">4.2</span></td>
                      <td><span className="b b-brand">4.0</span></td>
                      <td><span className="b b-brand">3.8</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Leadership</td>
                      <td><span className="b b-green">4.7</span></td>
                      <td><span className="b b-green">4.2</span></td>
                      <td><span className="b b-green">4.3</span></td>
                      <td><span className="b b-brand">3.6</span></td>
                      <td><span className="b b-gray">N/A</span></td>
                      <td><span className="b b-gray">N/A</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Teamwork</td>
                      <td><span className="b b-green">4.4</span></td>
                      <td><span className="b b-green">4.3</span></td>
                      <td><span className="b b-green">4.1</span></td>
                      <td><span className="b b-green">4.2</span></td>
                      <td><span className="b b-green">4.3</span></td>
                      <td><span className="b b-green">4.1</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Discipline</td>
                      <td><span className="b b-green">4.9</span></td>
                      <td><span className="b b-green">4.6</span></td>
                      <td><span className="b b-green">4.5</span></td>
                      <td><span className="b b-green">4.3</span></td>
                      <td><span className="b b-green">4.1</span></td>
                      <td><span className="b b-brand">3.9</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderCompliance = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Compliance & Audit</h2><div className="sub">STCW, MLC, ISM Code, ISPS compliance tracking</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-audit')}><i className="fa-solid fa-plus"></i> New Audit</button><button className="tbtn green"><i className="fa-solid fa-file-pdf"></i> Compliance Report</button></div>
      </div>
      <CollapsibleNotice className="al al-i" style={{ marginBottom: '14px' }}><i className="fa-solid fa-shield-halved"></i> Next PSC inspection: <strong>MV Oceanic Pride — May 15, 2026</strong>.</CollapsibleNotice>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Overall Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>97.3%</div><div className="pb"><div className="pf g" style={{ width: '97.3%' }}></div></div></div>
        <div className="kpi"><div className="kl">Open Findings</div><div className="kv" style={{ color: 'var(--gold)' }}>{HR_METRICS.complianceOpenFindings}</div></div>
        <div className="kpi"><div className="kl">Audit Score</div><div className="kv" style={{ color: 'var(--success)' }}>94/100</div></div>
        <div className="kpi"><div className="kl">PSC Deficiencies</div><div className="kv" style={{ color: 'var(--brand)' }}>0</div></div>
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Compliance by Framework</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Framework</th><th>Score</th><th>Status</th><th>Last Audit</th><th>Next Due</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>STCW 2010</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '98.1%' }}></div></div></td><td><span className="b b-green">98.1%</span></td><td>Mar 2026</td><td>Sep 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MLC 2006</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '96.5%' }}></div></div></td><td><span className="b b-green">96.5%</span></td><td>Feb 2026</td><td>Aug 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>ISM Code</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '97.8%' }}></div></div></td><td><span className="b b-green">97.8%</span></td><td>Jan 2026</td><td>Jul 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>ISPS Code</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '99%' }}></div></div></td><td><span className="b b-green">99.0%</span></td><td>Apr 2026</td><td>Oct 2026</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3>Open Audit Findings</h3></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'rgba(232,69,69,.1)' }}><i className="fa-solid fa-exclamation"></i></div><div className="tl-body"><div className="tt">MLC Rest Hour Non-Compliance — MV Sea Venture</div><div className="tm">#AUD-2026-018 | Due: May 10 | Severity: High</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background: 'rgba(244,185,66,.1)' }}><i className="fa-solid fa-file"></i></div><div className="tl-body"><div className="tt">Incomplete Crew Records — MT Global Horizon</div><div className="tm">#AUD-2026-016 | Due: May 20 | Severity: Medium</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--brand)', color: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-graduation-cap"></i></div><div className="tl-body"><div className="tt">Overdue STCW Refresher — 3 crew members</div><div className="tm">#AUD-2026-014 | Due: May 30 | Severity: Medium</div></div></div>
        </div>
      </div>
    </div>
  );

  const renderGrievances = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Grievances & Disciplinary</h2><div className="sub">Crew complaints, disciplinary actions, investigations</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-grievance')}><i className="fa-solid fa-plus"></i> File Grievance</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Open Grievances</div><div className="kv" style={{ color: 'var(--danger)' }}>{HR_METRICS.grievancesOpen}</div></div>
        <div className="kpi"><div className="kl">Under Investigation</div><div className="kv" style={{ color: 'var(--gold)' }}>2</div></div>
        <div className="kpi"><div className="kl">Resolved (Q2)</div><div className="kv" style={{ color: 'var(--success)' }}>8</div></div>
        <div className="kpi"><div className="kl">Avg Resolution</div><div className="kv">14d</div></div>
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Case ID</th><th>Filed By</th><th>Category</th><th>Vessel</th><th>Date</th><th>Severity</th><th>Stage</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>GRV-2026-028</td><td>Anonymous</td><td><span className="b b-red">Harassment</span></td><td>MT Global Horizon</td><td>Apr 22</td><td><span className="b b-red">High</span></td><td>Investigation</td><td><span className="b b-gold">Open</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>GRV-2026-027</td><td>Crew Rep</td><td><span className="b b-gold">Conditions</span></td><td>MV Oceanic Pride</td><td>Apr 18</td><td><span className="b b-gold">Medium</span></td><td>Review</td><td><span className="b b-gold">Open</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>GRV-2026-026</td><td>Igor Volkov</td><td><span className="b b-blue">Wage Dispute</span></td><td>MV Crystal Bay</td><td>Apr 10</td><td><span className="b b-blue">Low</span></td><td>Mediation</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderMedical = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Medical & Welfare</h2><div className="sub">Crew health records, fitness certificates, welfare programs</div></div>
        <div className="sh-actions"><button className="tbtn pri"><i className="fa-solid fa-plus"></i> New Case</button><button className="tbtn green"><i className="fa-solid fa-download"></i> Report</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Medical Fit</div><div className="kv" style={{ color: 'var(--success)' }}>2,798</div></div>
        <div className="kpi"><div className="kl">Temp Unfit</div><div className="kv" style={{ color: 'var(--gold)' }}>38</div></div>
        <div className="kpi"><div className="kl">Active P&I Cases</div><div className="kv" style={{ color: 'var(--gold)' }}>7</div></div>
        <div className="kpi"><div className="kl">Certs Expiring</div><div className="kv" style={{ color: 'var(--danger)' }}>14</div></div>
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Active Medical Cases</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Case ID</th><th>Crew Member</th><th>Condition</th><th>Vessel</th><th>P&I Status</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>MED-2026-041</td><td>Chen Wei Lin</td><td>Knee Injury</td><td>MV Sea Venture</td><td><span className="b b-green">Covered</span></td><td><span className="b b-gold">Treatment</span></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>MED-2026-039</td><td>Ahmed Hassan</td><td>Appendicitis</td><td>MT Pacific Star</td><td><span className="b b-green">Covered</span></td><td><span className="b b-brand">Recovery</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3>Welfare Programs</h3></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-heart"></i></div><div className="tl-body"><div className="tt">Mental Health Support Program</div><div className="tm">24/7 helpline | 145 sessions this quarter | Satisfaction: 4.6/5</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: '#f59e0b', background: 'rgba(245,158,11,.1)' }}><i className="fa-solid fa-wifi"></i></div><div className="tl-body"><div className="tt">Crew Connectivity Initiative</div><div className="tm">Free Wi-Fi on all vessels | 98% uptime | Budget: $45K/qtr</div></div></div>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Workforce Intelligence Center</h2>
          <div className="sub">Strategic workforce analysis and performance trends — April 2026</div>
        </div>
        <div className="sh-actions">
          <button className="tbtn green"><i className="fa-solid fa-file-excel"></i> Export Raw Data</button>
          <button className="tbtn pri"><i className="fa-solid fa-plus"></i> Generate Insight</button>
        </div>
      </div>

      <div className="kpi-row" style={{ marginTop: '0' }}>
        <div className="kpi">
          <div className="kl">Retention Rate</div>
          <div className="kv" style={{ color: 'var(--success)' }}>87.4%</div>
          <div className="kd" style={{ color: 'var(--success)' }}><i className="fa-solid fa-arrow-up"></i> +2.1% YoY</div>
        </div>
        <div className="kpi">
          <div className="kl">Avg Sea Service</div>
          <div className="kv" style={{ color: 'var(--brand)' }}>8.5y</div>
          <div className="kd" style={{ color: 'var(--text2)' }}>Avg tenure on board</div>
        </div>
        <div className="kpi">
          <div className="kl">Talent Density</div>
          <div className="kv" style={{ color: 'var(--gold)' }}>High</div>
          <div className="kd" style={{ color: 'var(--success)' }}>68% Top Tier</div>
        </div>
        <div className="kpi">
          <div className="kl">Recruitment Velocity</div>
          <div className="kv">18d</div>
          <div className="kd" style={{ color: 'var(--brand)' }}>Target: 21d</div>
        </div>
        <div className="kpi">
          <div className="kl">Cost Efficiency</div>
          <div className="kv" style={{ color: 'var(--success)' }}>94%</div>
          <div className="kd" style={{ color: 'var(--text2)' }}>Budget vs Spend</div>
        </div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-chart-pie" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Global Nationality & Pool Mix</h3></div>
          <div className="donut-wrap">
            <div className="donut" style={{ background: 'conic-gradient(var(--brand) 0% 38%, #f59e0b 38% 58%, var(--gold) 58% 72%, #0fc4b5 72% 84%, var(--purple) 84% 100%)' }}>
              <div className="donut-center">
                <span style={{ fontSize: '10px', color: 'var(--text2)', fontWeight: 400 }}>Total Active</span>
                <br />{fmtHr(HR_METRICS.activeCrew)}
              </div>
            </div>
            <div className="donut-legend">
              <div className="dl"><div className="dot" style={{ background: 'var(--brand)' }}></div> Filipino — 1,082 (38%)</div>
              <div className="dl"><div className="dot" style={{ background: '#f59e0b' }}></div> Indian — 569 (20%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--gold)' }}></div> Ukrainian — 399 (14%)</div>
              <div className="dl"><div className="dot" style={{ background: '#0fc4b5' }}></div> Chinese — 341 (12%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--purple)' }}></div> Others — 456 (16%)</div>
            </div>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-chart-column" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Attrition Reasons (Top 5)</h3></div>
          <div className="tw" style={{ marginTop: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}><span>Better Pay Opportunity</span><span>42%</span></div><div className="pb"><div className="pf d" style={{ width: '42%', background: 'var(--danger)' }}></div></div></div>
              <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}><span>Family / Personal Reasons</span><span>28%</span></div><div className="pb"><div className="pf o" style={{ width: '28%', background: 'var(--gold)' }}></div></div></div>
              <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}><span>Shore-based Job Offer</span><span>15%</span></div><div className="pb"><div className="pf b" style={{ width: '15%', background: '#f59e0b' }}></div></div></div>
              <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}><span>Rotation Schedule Issues</span><span>10%</span></div><div className="pb"><div className="pf p" style={{ width: '10%', background: 'var(--purple)' }}></div></div></div>
              <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}><span>Health / Age</span><span>5%</span></div><div className="pb"><div className="pf g" style={{ width: '5%', background: 'var(--success)' }}></div></div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="c3 card">
          <div className="ch"><h3><i className="fa-solid fa-anchor" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Sea Service Experience</h3></div>
          <div className="chart-bars" style={{ height: '140px' }}>
            <div className="bar-col"><div className="bar-val">15%</div><div className="bar" style={{ height: '30%', background: 'var(--brand-glow)', border: '1px solid var(--brand)' }}></div><div className="bar-lbl">{'<'}2y</div></div>
            <div className="bar-col"><div className="bar-val">32%</div><div className="bar" style={{ height: '65%', background: 'var(--brand-glow)', border: '1px solid var(--brand)' }}></div><div className="bar-lbl">2-5y</div></div>
            <div className="bar-col"><div className="bar-val">28%</div><div className="bar" style={{ height: '55%', background: 'var(--brand-glow)', border: '1px solid var(--brand)' }}></div><div className="bar-lbl">5-10y</div></div>
            <div className="bar-col"><div className="bar-val">18%</div><div className="bar" style={{ height: '40%', background: 'var(--brand-glow)', border: '1px solid var(--brand)' }}></div><div className="bar-lbl">10-15y</div></div>
            <div className="bar-col"><div className="bar-val">7%</div><div className="bar" style={{ height: '15%', background: 'var(--brand-glow)', border: '1px solid var(--brand)' }}></div><div className="bar-lbl">15y+</div></div>
          </div>
        </div>
        <div className="c3 card">
          <div className="ch"><h3><i className="fa-solid fa-magnifying-glass-chart" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Talent Sourcing Efficiency</h3></div>
          <div className="tw">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', fontSize: '10px', color: 'var(--text2)' }}>Direct</div>
                <div className="pb" style={{ flex: 1 }}><div className="pf g" style={{ width: '55%' }}></div></div>
                <div style={{ width: '30px', fontSize: '10px', textAlign: 'right' }}>55%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', fontSize: '10px', color: 'var(--text2)' }}>Referral</div>
                <div className="pb" style={{ flex: 1 }}><div className="pf b" style={{ width: '25%' }}></div></div>
                <div style={{ width: '30px', fontSize: '10px', textAlign: 'right' }}>25%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', fontSize: '10px', color: 'var(--text2)' }}>Agency</div>
                <div className="pb" style={{ flex: 1 }}><div className="pf o" style={{ width: '15%' }}></div></div>
                <div style={{ width: '30px', fontSize: '10px', textAlign: 'right' }}>15%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', fontSize: '10px', color: 'var(--text2)' }}>Social</div>
                <div className="pb" style={{ flex: 1 }}><div className="pf p" style={{ width: '5%' }}></div></div>
                <div style={{ width: '30px', fontSize: '10px', textAlign: 'right' }}>5%</div>
              </div>
            </div>
            <div style={{ marginTop: '12px', fontSize: '10px', color: 'var(--text2)', textAlign: 'center' }}>
              <i className="fa-solid fa-bolt" style={{ color: 'var(--success)' }}></i> Direct hiring is <strong>22% more cost-effective</strong>.
            </div>
          </div>
        </div>
        <div className="c3 card">
          <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Manning Utilization</h3></div>
          <div className="donut-wrap" style={{ height: '140px' }}>
            <div className="donut" style={{ width: '100px', height: '100px', background: 'conic-gradient(var(--brand) 0% 92%, var(--navy3) 92% 100%)' }}>
              <div className="donut-center" style={{ width: '80px', height: '80px', fontSize: '18px' }}>92%</div>
            </div>
            <div style={{ flex: 1, paddingLeft: '10px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--success)' }}>Optimized</div>
              <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '4px' }}>Current fleet manning is within 5% of target efficiency.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Reports Center</h2><div className="sub">Generate, schedule, and download reports</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-new-report')}><i className="fa-solid fa-plus"></i> New Report</button></div>
      </div>
      <div className="row">
        <div className="c3 sc" onClick={() => nav('crew-db')}><div className="si" style={{ background: 'var(--brand-glow)', color: 'var(--brand)' }}><i className="fa-solid fa-users"></i></div><div className="sl">Crew Report</div><div className="sv" style={{ fontSize: '16px' }}>Crew Roster & Status</div><div className="ss">Full crew list with contract and cert details</div></div>
        <div className="c3 sc" onClick={() => nav('payroll')}><div className="si" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}><i className="fa-solid fa-money-check"></i></div><div className="sl">Financial</div><div className="sv" style={{ fontSize: '16px' }}>Payroll Summary</div><div className="ss">Breakdown by vessel, rank, and cost center</div></div>
        <div className="c3 sc" onClick={() => nav('compliance')}><div className="si" style={{ background: 'rgba(46,204,113,.12)', color: 'var(--success)' }}><i className="fa-solid fa-shield-halved"></i></div><div className="sl">Compliance</div><div className="sv" style={{ fontSize: '16px' }}>STCW/MLC Audit</div><div className="ss">Certificate validity and compliance gaps</div></div>
      </div>
      <div className="row">
        <div className="c3 sc" onClick={() => nav('training')}><div className="si" style={{ background: 'rgba(245,158,11,.12)', color: '#f59e0b' }}><i className="fa-solid fa-graduation-cap"></i></div><div className="sl">Training</div><div className="sv" style={{ fontSize: '16px' }}>Training Matrix</div><div className="ss">Certification expiry timeline and schedule</div></div>
        <div className="c3 sc" onClick={() => nav('analytics')}><div className="si" style={{ background: 'rgba(142,68,173,.12)', color: 'var(--purple)' }}><i className="fa-solid fa-chart-pie"></i></div><div className="sl">Analytics</div><div className="sv" style={{ fontSize: '16px' }}>Workforce Demographics</div><div className="ss">Nationality, rank, age distribution analysis</div></div>
        <div className="c3 sc" onClick={() => nav('grievances')}><div className="si" style={{ background: 'rgba(232,69,69,.12)', color: 'var(--danger)' }}><i className="fa-solid fa-gavel"></i></div><div className="sl">Relations</div><div className="sv" style={{ fontSize: '16px' }}>Grievance & Disciplinary</div><div className="ss">Open cases and resolution trends</div></div>
      </div>
    </div>
  );

  const renderBudget = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>HR Budget & Cost Center</h2><div className="sub">Annual allocation and spend tracking</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-budget-req')}><i className="fa-solid fa-plus"></i> Budget Request</button><button className="tbtn green"><i className="fa-solid fa-download"></i> Export</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Annual Budget</div><div className="kv" style={{ color: 'var(--brand)' }}>$42.5M</div></div>
        <div className="kpi"><div className="kl">YTD Spend</div><div className="kv">$14.2M</div><div className="kd" style={{ color: 'var(--success)' }}>33.4% utilized</div></div>
        <div className="kpi"><div className="kl">Variance</div><div className="kv" style={{ color: 'var(--success)' }}>-$280K</div><div className="kd" style={{ color: 'var(--success)' }}>Under budget</div></div>
        <div className="kpi"><div className="kl">Forecast EOY</div><div className="kv" style={{ color: 'var(--gold)' }}>$41.8M</div></div>
      </div>
      <div className="card">
        <div className="ch"><h3>Budget Allocation by Category</h3></div>
        <div className="tw">
          <table>
            <thead><tr><th>Category</th><th>Annual Budget</th><th>YTD Spend</th><th>Variance</th><th>Utilization</th><th>Trend</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600 }}>Crew Payroll</td><td>$38.4M</td><td>$12.8M</td><td style={{ color: 'var(--success)' }}>-$200K</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '33.3%' }}></div></div></td><td><i className="fa-solid fa-arrow-down" style={{ color: 'var(--success)' }}></i> On track</td></tr>
              <tr><td style={{ fontWeight: 600 }}>Training & Dev</td><td>$1.8M</td><td>$620K</td><td style={{ color: 'var(--danger)' }}>+$40K</td><td><div className="pb" style={{ width: '100px' }}><div className="pf o" style={{ width: '34.4%' }}></div></div></td><td><i className="fa-solid fa-arrow-up" style={{ color: 'var(--gold)' }}></i> Slightly over</td></tr>
              <tr><td style={{ fontWeight: 600 }}>Recruitment</td><td>$850K</td><td>$310K</td><td style={{ color: 'var(--success)' }}>-$50K</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '36.5%' }}></div></div></td><td><i className="fa-solid fa-arrow-down" style={{ color: 'var(--success)' }}></i> On track</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderApprovals = () => {
    const pendingTabLabel = `Pending (${HR_METRICS.approvalsPending})`;
    const appTab = activeTabs.app || pendingTabLabel;
    const approvalSub =
      appTab === pendingTabLabel ? 'Pending HR approvals — review and action requests'
        : appTab === 'Approved' ? 'Approved decisions with approver and timestamp'
          : appTab === 'Rejected' ? 'Rejected requests with reason and reviewer'
            : appTab === 'Escalated to MD' ? 'Items sent to Managing Director for policy or high-value decisions'
              : 'Approval workflow';

    return (
      <div className="screen active">
        <div className="sh">
          <div><h2>Approvals Center</h2><div className="sub">{approvalSub}</div></div>
        </div>
        <div className="tabs">
          {[pendingTabLabel, 'Approved', 'Rejected', 'Escalated to MD'].map((tab) => (
            <button key={tab} type="button" className={`tb ${activeTabs.app === tab ? 'active' : ''}`} onClick={() => switchTab('app', tab)}>{tab}</button>
          ))}
        </div>
        <div className="card">
          <div className="tw">
            {(appTab === pendingTabLabel || appTab.startsWith('Pending')) && (
              <table>
                <thead><tr><th>ID</th><th>Type</th><th>Description</th><th>Requester</th><th>Amount</th><th>Priority</th><th>Time</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-087</td><td><span className="b b-gold">Budget</span></td><td>Overtime Override — MV Oceanic</td><td>Fleet Dir</td><td>$28,500</td><td><span className="b b-red">High</span></td><td>2h ago</td><td><div className="ca"><button type="button" className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button><button type="button" className="tbtn gold" title="Escalate"><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-086</td><td><span className="b b-blue">Recruitment</span></td><td>Req — Chief Eng, Pacific Star</td><td>Crewing Mgr</td><td>—</td><td><span className="b b-red">Critical</span></td><td>6h ago</td><td><div className="ca"><button type="button" className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-085</td><td><span className="b b-teal">Leave</span></td><td>Annual Leave 28d — Rodriguez</td><td>Rodriguez</td><td>—</td><td><span className="b b-blue">Medium</span></td><td>1d ago</td><td><div className="ca"><button type="button" className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-084</td><td><span className="b b-gold">Budget</span></td><td>Port call allowance — MV Crystal Bay</td><td>Masters Union Rep</td><td>$4,200</td><td><span className="b b-gold">Medium</span></td><td>2d ago</td><td><div className="ca"><button type="button" className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button><button type="button" className="tbtn gold" title="Escalate"><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate</button></div></td></tr>
                </tbody>
              </table>
            )}
            {appTab === 'Approved' && (
              <table>
                <thead><tr><th>ID</th><th>Type</th><th>Description</th><th>Requester</th><th>Amount</th><th>Priority</th><th>Approved By</th><th>Approved</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-082</td><td><span className="b b-teal">Training</span></td><td>STCW Refresher batch — Manila Center</td><td>Training Mgr</td><td>$18,200</td><td><span className="b b-blue">Medium</span></td><td>You (HR Dir)</td><td>Apr 26, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-078</td><td><span className="b b-blue">Recruitment</span></td><td>AB pool expansion (x6) — Pacific route</td><td>Crewing Mgr</td><td>—</td><td><span className="b b-gold">Normal</span></td><td>You (HR Dir)</td><td>Apr 24, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-071</td><td><span className="b b-gold">Budget</span></td><td>Crew welfare Wi-Fi upgrade — fleet-wide</td><td>Fleet Dir</td><td>$62,000</td><td><span className="b b-red">High</span></td><td>MD Office</td><td>Apr 18, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-065</td><td><span className="b b-teal">Leave</span></td><td>Compassionate leave — Santos (AB)</td><td>John Santos</td><td>—</td><td><span className="b b-blue">Medium</span></td><td>You (HR Dir)</td><td>Apr 12, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                </tbody>
              </table>
            )}
            {appTab === 'Rejected' && (
              <table>
                <thead><tr><th>ID</th><th>Type</th><th>Description</th><th>Requester</th><th>Amount</th><th>Priority</th><th>Rejected By</th><th>Reason</th><th>Rejected</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-081</td><td><span className="b b-gold">Budget</span></td><td>Discretionary bonus pool — Q1 repeat</td><td>Fleet Dir</td><td>$210,000</td><td><span className="b b-red">High</span></td><td>You (HR Dir)</td><td>Outside FY26 envelope; resubmit with CFO sign-off</td><td>Apr 27, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-076</td><td><span className="b b-purple">Medical</span></td><td>Premium clinic upgrade — elective</td><td>P&amp;I Coord</td><td>$9,800</td><td><span className="b b-blue">Medium</span></td><td>You (HR Dir)</td><td>Policy covers standard tier only</td><td>Apr 22, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-069</td><td><span className="b b-blue">Recruitment</span></td><td>Rapid hire — no STCW proof on file</td><td>Crewing Mgr</td><td>—</td><td><span className="b b-red">Critical</span></td><td>You (HR Dir)</td><td>Certs validation failed — hold until verified</td><td>Apr 15, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-058</td><td><span className="b b-teal">Leave</span></td><td>Open-ended shore leave extension</td><td>Wei Zhang</td><td>—</td><td><span className="b b-gold">Low</span></td><td>You (HR Dir)</td><td>Replacement not secured — revise dates</td><td>Apr 08, 2026</td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                </tbody>
              </table>
            )}
            {appTab === 'Escalated to MD' && (
              <table>
                <thead><tr><th>ID</th><th>Type</th><th>Description</th><th>Requester</th><th>Amount</th><th>Priority</th><th>Escalated</th><th>MD Status</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-088</td><td><span className="b b-gold">Budget</span></td><td>Fleet-wide wage increment pilot (5%)</td><td>HR Dir → MD</td><td>$1.2M est.</td><td><span className="b b-red">Critical</span></td><td>Apr 27, 2026</td><td><span className="b b-gold">Awaiting MD</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button type="button" className="tbtn gold" title="Open in MD Portal"><i className="fa-solid fa-arrow-up-right-from-square"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-074</td><td><span className="b b-gold">Policy</span></td><td>Union CBA deviation — overtime caps</td><td>Fleet Dir → MD</td><td>—</td><td><span className="b b-red">High</span></td><td>Apr 20, 2026</td><td><span className="b b-blue">Under review</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-063</td><td><span className="b b-gold">Budget</span></td><td>Newbuilding crew pre-mobilization budget</td><td>CFO Office → MD</td><td>$340,000</td><td><span className="b b-red">High</span></td><td>Apr 09, 2026</td><td><span className="b b-green">MD approved</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                  <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-055</td><td><span className="b b-purple">Legal</span></td><td>Cross-border tax restructuring — crew pay</td><td>Legal Counsel → MD</td><td>—</td><td><span className="b b-red">Critical</span></td><td>Mar 28, 2026</td><td><span className="b b-gold">Awaiting MD</span></td><td><div className="ca"><button type="button" className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderEscalation = () => (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Inter-Portal Escalation Hub</h2>
          <div className="sub">HR ↔ Fleet Director ↔ MD Director cross-portal escalations</div>
        </div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-escalate')}>
            <i className="fa-solid fa-arrow-up-right-from-square"></i> New Escalation
          </button>
        </div>
      </div>

      <CollapsibleNotice className="al al-w" style={{ marginBottom: '14px' }}>
        <i className="fa-solid fa-link"></i>
        <span>This hub manages all cross-portal communications. Items here are visible in connected MD and Fleet Director Portals.</span>
      </CollapsibleNotice>

      <div className="row" style={{ marginBottom: '14px' }}>
        <div className="c3 portal-link" onClick={() => nav('escalation')}>
          <div className="pl-icon" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}>
            <i className="fa-solid fa-crown"></i>
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>MD Director</div>
            <div style={{ fontSize: '10px', color: 'var(--text2)' }}>2 sent | 1 pending</div>
          </div>
          <span className="b b-green" style={{ marginLeft: 'auto' }}>
            <i className="fa-solid fa-circle" style={{ fontSize: '6px', marginRight: '4px' }}></i> Connected
          </span>
        </div>

        <div className="c3 portal-link" onClick={() => nav('escalation')}>
          <div className="pl-icon" style={{ background: 'rgba(245,158,11,.12)', color: '#f59e0b' }}>
            <i className="fa-solid fa-ship"></i>
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>Fleet Director</div>
            <div style={{ fontSize: '10px', color: 'var(--text2)' }}>2 received | 1 escalated</div>
          </div>
          <span className="b b-green" style={{ marginLeft: 'auto' }}>
            <i className="fa-solid fa-circle" style={{ fontSize: '6px', marginRight: '4px' }}></i> Connected
          </span>
        </div>

        <div className="c3 portal-link" onClick={() => nav('escalation')}>
          <div className="pl-icon" style={{ background: 'var(--brand-glow)', color: 'var(--brand)' }}>
            <i className="fa-solid fa-users-gear"></i>
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>HR Director (You)</div>
            <div style={{ fontSize: '10px', color: 'var(--text2)' }}>4 active | 2 awaiting</div>
          </div>
          <span className="b b-brand" style={{ marginLeft: 'auto' }}>
            <i className="fa-solid fa-circle" style={{ fontSize: '6px', marginRight: '4px' }}></i> Active
          </span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '14px' }}>
        <div className="ch">
          <h3><i className="fa-solid fa-sitemap" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Authority Hierarchy</h3>
        </div>
        <div className="hierarchy-flow">
          <div className="h-node" style={{ background: 'rgba(244,185,66,.15)', border: '1px solid rgba(244,185,66,.3)', color: 'var(--gold)' }}>
            MD Director<small>Policy / Budget {'>'}$50K / Strategic</small>
          </div>
          <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i> <i className="fa-solid fa-arrow-up"></i></div>
          <div className="h-node" style={{ background: 'var(--brand-glow)', border: '1px solid rgba(46,125,50,.3)', color: 'var(--brand)' }}>
            HR Director (You)<small>Budget ≤$50K / Crew / Compliance</small>
          </div>
          <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i> <i className="fa-solid fa-arrow-up"></i></div>
          <div className="h-row">
            <div className="h-node" style={{ background: 'rgba(245,158,11,.12)', border: '1px solid rgba(245,158,11,.3)', color: '#f59e0b' }}>
              Fleet Director<small>Vessel ops / Manning</small>
            </div>
            <div className="h-node" style={{ background: 'rgba(142,68,173,.12)', border: '1px solid rgba(142,68,173,.3)', color: 'var(--purple)' }}>
              Crewing Manager<small>Day-to-day crew</small>
            </div>
            <div className="h-node" style={{ background: 'rgba(15,196,181,.12)', border: '1px solid rgba(15,196,181,.3)', color: '#0fc4b5' }}>
              Training Manager<small>Certs / scheduling</small>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Esc ID</th>
                <th>Direction</th>
                <th>Subject</th>
                <th>From</th>
                <th>To</th>
                <th>Amount</th>
                <th>Priority</th>
                <th>Age</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600, color: 'var(--gold)' }}>ESC-HR→MD-001</td>
                <td><span className="b b-gold"><i className="fa-solid fa-arrow-up"></i> To MD</span></td>
                <td>Training Budget $145K</td>
                <td>HR Dir</td>
                <td>MD Dir</td>
                <td>$145K</td>
                <td><span className="b b-red">Critical</span></td>
                <td>2d</td>
                <td><span className="b b-gold">Awaiting</span></td>
                <td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-eye"></i></button></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: 'var(--gold)' }}>ESC-HR→MD-002</td>
                <td><span className="b b-gold"><i className="fa-solid fa-arrow-up"></i> To MD</span></td>
                <td>CBA Renewal Terms</td>
                <td>HR Dir</td>
                <td>MD Dir</td>
                <td>—</td>
                <td><span className="b b-gold">High</span></td>
                <td>5d</td>
                <td><span className="b b-gold">Awaiting</span></td>
                <td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-eye"></i></button></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#f59e0b' }}>ESC-FD→HR-003</td>
                <td><span className="b b-blue"><i className="fa-solid fa-arrow-down"></i> From FD</span></td>
                <td>Manning Exemption — Oceanic Pride</td>
                <td>Fleet Dir</td>
                <td>HR Dir</td>
                <td>—</td>
                <td><span className="b b-red">Critical</span></td>
                <td>1d</td>
                <td><span className="b b-brand">Review</span></td>
                <td>
                  <div className="ca">
                    <button className="tbtn success" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-check"></i></button>
                    <button className="tbtn danger" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-times"></i></button>
                    <button className="tbtn gold" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up"></i> →MD</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#f59e0b' }}>ESC-FD→HR-004</td>
                <td><span className="b b-blue"><i className="fa-solid fa-arrow-down"></i> From FD</span></td>
                <td>Emergency Crew Change — Pacific Star</td>
                <td>Fleet Dir</td>
                <td>HR Dir</td>
                <td>$8.2K</td>
                <td><span className="b b-gold">High</span></td>
                <td>4h</td>
                <td><span className="b b-brand">Review</span></td>
                <td>
                  <div className="ca">
                    <button className="tbtn success" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-check"></i></button>
                    <button className="tbtn danger" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-times"></i></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginTop: '14px' }}>
        <div className="ch">
          <h3><i className="fa-solid fa-crown" style={{ color: 'var(--gold)', marginRight: '6px' }}></i> MD Responses</h3>
        </div>
        <div className="tl-item">
          <div className="tl-dot" style={{ borderColor: 'var(--success)', color: 'var(--success)', background: 'rgba(46,204,113,.1)' }}><i className="fa-solid fa-check"></i></div>
          <div className="tl-body">
            <div className="tt">APPROVED — Fleet Expansion Recruitment ($320K)</div>
            <div className="tm">MD-2026-045 | Phased Q3-Q4 | 3d ago</div>
          </div>
        </div>
        <div className="tl-item">
          <div className="tl-dot" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'rgba(232,69,69,.1)' }}><i className="fa-solid fa-times"></i></div>
          <div className="tl-body">
            <div className="tt">REJECTED — HR System Upgrade ($85K)</div>
            <div className="tm">MD-2026-042 | Defer to FY2027 | 1w ago</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Documents & Records</h2><div className="sub">Central repository for crew records and policies</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-upload-doc')}><i className="fa-solid fa-upload"></i> Upload Document</button></div>
      </div>
      <div className="fbar">
        <div className="sb2"><i className="fa-solid fa-search"></i><input placeholder="Search documents..." /></div>
        <select className="fsel"><option>All Types</option><option>Contracts</option><option>Certificates</option><option>Medical</option><option>Policies</option><option>Audit</option></select>
        <select className="fsel"><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option></select>
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Document</th><th>Type</th><th>Related</th><th>Uploaded</th><th>Size</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600 }}><i className="fa-solid fa-file-pdf" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> CBA_2026_Final.pdf</td><td><span className="b b-purple">Policy</span></td><td>All Fleet</td><td>Apr 15</td><td>2.4 MB</td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Download</button></td></tr>
              <tr><td style={{ fontWeight: 600 }}><i className="fa-solid fa-file-word" style={{ color: '#f59e0b', marginRight: '6px' }}></i> STCW_Report_Q1.docx</td><td><span className="b b-blue">Audit</span></td><td>All Fleet</td><td>Apr 02</td><td>1.8 MB</td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Download</button></td></tr>
              <tr><td style={{ fontWeight: 600 }}><i className="fa-solid fa-file-excel" style={{ color: 'var(--success)', marginRight: '6px' }}></i> Payroll_April_2026.xlsx</td><td><span className="b b-gold">Financial</span></td><td>All Fleet</td><td>Apr 25</td><td>890 KB</td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Download</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => {
    const activeTab = activeTabs.set || 'General';

    return (
      <div className="screen active">
        <div className="sh">
          <div>
            <h2>Settings & Configuration</h2>
            <div className="sub">Portal preferences, roles, notifications, integrations</div>
          </div>
        </div>
        <div className="tabs">
          {['General', 'Roles & Access', 'Notifications', 'Integrations'].map(tab => (
            <button
              key={tab}
              className={`tb ${activeTab === tab ? 'active' : ''}`}
              onClick={() => switchTab('set', tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="tab-panels">
          {activeTab === 'General' && (
            <div className="tp active">
              <div className="card">
                <div className="ch"><h3>General Settings</h3></div>
                <div className="fg">
                  <div className="fgroup"><label>Company Name</label><input className="fc" defaultValue="CrewDex Maritime Services" /></div>
                  <div className="fgroup"><label>Currency</label><select className="fc"><option>USD ($)</option><option>EUR</option><option>GBP</option></select></div>
                  <div className="fgroup"><label>Time Zone</label><select className="fc"><option>UTC+0 (GMT)</option><option>UTC+5:30 (IST)</option><option>UTC+8 (SGT)</option></select></div>
                  <div className="fgroup"><label>Date Format</label><select className="fc"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
                  <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6m</option><option>9m</option><option selected>12m</option></select></div>
                  <div className="fgroup"><label>Leave Year Start</label><select className="fc"><option selected>January</option><option>April</option></select></div>
                </div>
                <div style={{ marginTop: '16px' }}><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div>
              </div>
            </div>
          )}

          {activeTab === 'Roles & Access' && (
            <div className="tp active">
              <div className="card">
                <div className="ch">
                  <h3><i className="fa-solid fa-user-shield" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Role-Based Access Control (RBAC)</h3>
                  <button className="tbtn pri" style={{ padding: '4px 10px', fontSize: '10px' }}><i className="fa-solid fa-plus"></i> Add Role</button>
                </div>
                <div className="tw">
                  <table>
                    <thead><tr><th>Role</th><th>Level</th><th>Budget Limit</th><th>Users</th><th>Permissions</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td style={{ fontWeight: 600 }}>HR Director</td><td>L5</td><td>$50,000</td><td>1</td><td>Full access, escalation, payroll</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>Crewing Manager</td><td>L4</td><td>$10,000</td><td>3</td><td>Contracts, leave, recruitment</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>Crewing Superintendent</td><td>L3</td><td>$5,000</td><td>5</td><td>Training, onboarding, compliance</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>Crewing Officer</td><td>L2</td><td>$1,000</td><td>12</td><td>Crew records, assignments, docs</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>HR Assistant</td><td>L1</td><td>$0</td><td>8</td><td>View only, document upload</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card" style={{ marginTop: '14px' }}>
                <div className="ch"><h3>Active Users</h3></div>
                <div className="tw">
                  <table>
                    <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td style={{ fontWeight: 600 }}>Rajesh Kumar</td><td>r.kumar@crewdex.com</td><td><span className="b b-brand">HR Director</span></td><td>Today</td><td><span className="b b-green">Online</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>Sarah Johnson</td><td>s.johnson@crewdex.com</td><td><span className="b b-blue">Crewing Manager</span></td><td>Today</td><td><span className="b b-green">Online</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                      <tr><td style={{ fontWeight: 600 }}>Michael Torres</td><td>m.torres@crewdex.com</td><td><span className="b b-teal">Crewing Officer</span></td><td>Yesterday</td><td><span className="b b-gray">Offline</span></td><td><button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }}><i className="fa-solid fa-pen"></i></button></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="tp active">
              <div className="card">
                <div className="ch"><h3><i className="fa-solid fa-bell" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Notification Preferences</h3></div>
                <div className="toggle-row">
                  <div><div className="tl">Certificate Expiry Alerts</div><div className="ts">Notify when crew certificates are expiring within 60/30/7 days</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Manning Alerts</div><div className="ts">Notify when vessels fall below minimum safe manning</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Approval Requests</div><div className="ts">Notify for new pending approvals requiring HR Director action</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Escalation Alerts</div><div className="ts">Notify for cross-portal escalations from Fleet Dir / MD</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Contract Expiry Alerts</div><div className="ts">Notify when seafarer contracts are nearing end date</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Grievance Filed</div><div className="ts">Notify when a new grievance or complaint is filed</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Medical Cases (Vessel)</div><div className="ts">Notify when vessel master reports a medical case</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Payroll Run Confirmation</div><div className="ts">Notify after payroll processing completes</div></div>
                  <div className="toggle" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
                <div className="toggle-row">
                  <div><div className="tl">Weekly Digest Email</div><div className="ts">Receive weekly HR summary via email</div></div>
                  <div className="toggle on" onClick={(e) => e.currentTarget.classList.toggle('on')}></div>
                </div>
              </div>
              <div className="card" style={{ marginTop: '14px' }}>
                <div className="ch"><h3>Notification Channels</h3></div>
                <div className="fg">
                  <div className="fgroup"><label>Email</label><input className="fc" defaultValue="r.kumar@crewdex.com" /></div>
                  <div className="fgroup"><label>SMS</label><input className="fc" defaultValue="+91 98765 43210" /></div>
                  <div className="fgroup"><label>Webhook URL</label><input className="fc" placeholder="https://hooks.slack.com/..." /></div>
                </div>
                <div style={{ marginTop: '14px' }}><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save Preferences</button></div>
              </div>
            </div>
          )}

          {activeTab === 'Integrations' && (
            <div className="tp active">
              <div className="card">
                <div className="ch"><h3><i className="fa-solid fa-plug" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Portal Integrations</h3></div>
                <div className="row" style={{ marginBottom: '14px' }}>
                  <div className="c2 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}><i className="fa-solid fa-crown"></i></div>
                    <div><div className="pl-title">MD Director Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Escalation & policy sync</div></div>
                    <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
                  </div>
                  <div className="c2 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(245,158,11,.12)', color: '#f59e0b' }}><i className="fa-solid fa-ship"></i></div>
                    <div><div className="pl-title">Fleet Director Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Manning & crew change</div></div>
                    <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
                  </div>
                </div>
              </div>
              <div className="card" style={{ marginTop: '14px' }}>
                <div className="ch"><h3>External Systems</h3></div>
                <div className="row" style={{ marginBottom: '14px' }}>
                  <div className="c3 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(46,204,113,.12)', color: 'var(--success)' }}><i className="fa-solid fa-building-columns"></i></div>
                    <div><div className="pl-title">Payroll Gateway</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Bank transfers</div></div>
                    <span className="b b-green" style={{ marginLeft: 'auto' }}>Active</span>
                  </div>
                  <div className="c3 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(142,68,173,.12)', color: 'var(--purple)' }}><i className="fa-solid fa-id-card"></i></div>
                    <div><div className="pl-title">MARINA API</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>PH cert verification</div></div>
                    <span className="b b-green" style={{ marginLeft: 'auto' }}>Active</span>
                  </div>
                  <div className="c3 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(232,69,69,.12)', color: 'var(--danger)' }}><i className="fa-solid fa-shield"></i></div>
                    <div><div className="pl-title">P&I Club Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Medical claims</div></div>
                    <span className="b b-green" style={{ marginLeft: 'auto' }}>Active</span>
                  </div>
                </div>
                <div className="row" style={{ marginBottom: 0 }}>
                  <div className="c3 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}><i className="fa-solid fa-plane"></i></div>
                    <div><div className="pl-title">Travel Booking</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Crew flights</div></div>
                    <span className="b b-gold" style={{ marginLeft: 'auto' }}>Config</span>
                  </div>
                  <div className="c3 portal-link">
                    <div className="pl-icon" style={{ background: 'rgba(245,158,11,.12)', color: '#f59e0b' }}><i className="fa-solid fa-envelope"></i></div>
                    <div><div className="pl-title">Email (SMTP)</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Notifications</div></div>
                    <span className="b b-green" style={{ marginLeft: 'auto' }}>Active</span>
                  </div>
                  <div className="c3 portal-link">
                    <div className="pl-icon" style={{ background: 'var(--brand-glow)', color: 'var(--brand)' }}><i className="fa-solid fa-database"></i></div>
                    <div><div className="pl-title">ERP System</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Finance sync</div></div>
                    <span className="b b-gray" style={{ marginLeft: 'auto' }}>Disabled</span>
                  </div>
                </div>
              </div>

              <div className="card" style={{ marginTop: '14px' }}>
                <div className="ch"><h3>API Configuration</h3></div>
                <div className="fg">
                  <div className="fgroup"><label>API Base URL</label><input className="fc" defaultValue="https://api.crewdex.com/v1" /></div>
                  <div className="fgroup"><label>API Key</label><input className="fc" type="password" defaultValue="••••••••••••••••" /></div>
                  <div className="fgroup"><label>Webhook Secret</label><input className="fc" type="password" defaultValue="••••••••••••" /></div>
                  <div className="fgroup">
                    <label>Rate Limit</label>
                    <select className="fc">
                      <option>100 req/min</option>
                      <option>500 req/min</option>
                      <option selected>1000 req/min</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
                  <button className="tbtn green"><i className="fa-solid fa-save"></i> Save API Config</button>
                  <button className="tbtn blue"><i className="fa-solid fa-plug"></i> Test Connection</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard': return renderDashboard();
      case 'crew-db': return renderCrewDB();
      case 'recruitment': return renderRecruitment();
      case 'onboarding': return renderOnboarding();
      case 'contracts': return renderContracts();
      case 'payroll': return renderPayroll();
      case 'crew-planning': return renderCrewPlanning();
      case 'leave': return renderLeave();
      case 'training': return renderTraining();
      case 'performance': return renderPerformance();
      case 'compliance': return renderCompliance();
      case 'grievances': return renderGrievances();
      case 'medical': return renderMedical();
      case 'analytics': return renderAnalytics();
      case 'reports': return renderReports();
      case 'budget': return renderBudget();
      case 'approvals': return renderApprovals();
      case 'escalation': return renderEscalation();
      case 'documents': return renderDocuments();
      case 'settings': return renderSettings();
      case 'vessels': return renderVessels();
      default: return renderDashboard();
    }
  };

  return (
    <div className={`hr-portal-wrapper ${isSidebarMinimized ? 'minimized' : ''} ${theme}-mode`}>
      <nav id="sb">
        <button className="sb-toggle" onClick={toggleSidebar} title={isSidebarMinimized ? "Expand Sidebar" : "Collapse Sidebar"}>
          <i className={`fa-solid ${isSidebarMinimized ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
        </button>

        <div className="sb-logo">
          <div className="li">
            <img
              src={theme === 'dark' ? '/DarkML.jpeg' : '/images/Logo.png'}
              alt="CrewDex Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 'inherit' }}
            />
          </div>
          {!isSidebarMinimized && <div className="lt">Crew<span>Dex</span><small>HR Director Portal</small></div>}
        </div>

        <div className="sb-content">
          <div className="sbl">Overview</div>
          <div className={`ni ${activeScreen === 'dashboard' ? 'active' : ''}`} onClick={() => nav('dashboard')}><i className="fa-solid fa-gauge-high"></i> <span>Dashboard</span> <span className="nb bl">Live</span></div>
          <div className={`ni ${activeScreen === 'crew-db' ? 'active' : ''}`} onClick={() => nav('crew-db')}><i className="fa-solid fa-users"></i> <span>Crew Database</span> <span className="nb bl">{fmtHr(HR_METRICS.activeCrew)}</span></div>

          <div className="sbl">Talent Acquisition</div>
          <div className={`ni ${activeScreen === 'recruitment' ? 'active' : ''}`} onClick={() => nav('recruitment')}><i className="fa-solid fa-user-plus"></i> <span>Recruitment</span> <span className="nb">{HR_METRICS.openRequisitions}</span></div>
          <div className={`ni ${activeScreen === 'onboarding' ? 'active' : ''}`} onClick={() => nav('onboarding')}><i className="fa-solid fa-clipboard-check"></i> <span>Onboarding</span> <span className="nb g">{HR_METRICS.onboardingInProgress}</span></div>

          <div className="sbl">Workforce Management</div>
          <div className={`ni ${activeScreen === 'contracts' ? 'active' : ''}`} onClick={() => nav('contracts')}><i className="fa-solid fa-file-signature"></i> <span>Contracts</span> <span className="nb w">{HR_METRICS.contractsAttention}</span></div>
          <div className={`ni ${activeScreen === 'payroll' ? 'active' : ''}`} onClick={() => nav('payroll')}><i className="fa-solid fa-money-check-dollar"></i> <span>Payroll & Benefits</span></div>
          <div className={`ni ${activeScreen === 'crew-planning' ? 'active' : ''}`} onClick={() => nav('crew-planning')}><i className="fa-solid fa-calendar-days"></i> <span>Crew Planning</span></div>
          <div className={`ni ${activeScreen === 'leave' ? 'active' : ''}`} onClick={() => nav('leave')}><i className="fa-solid fa-plane-departure"></i> <span>Leave Management</span> <span className="nb">{HR_METRICS.leavePendingRequests}</span></div>

          <div className="sbl">Development & Compliance</div>
          <div className={`ni ${activeScreen === 'training' ? 'active' : ''}`} onClick={() => nav('training')}><i className="fa-solid fa-graduation-cap"></i> <span>Training & Certs</span> <span className="nb">{HR_METRICS.trainingCertActions}</span></div>
          <div className={`ni ${activeScreen === 'performance' ? 'active' : ''}`} onClick={() => nav('performance')}><i className="fa-solid fa-chart-line"></i> <span>Performance</span></div>
          <div className={`ni ${activeScreen === 'compliance' ? 'active' : ''}`} onClick={() => nav('compliance')}><i className="fa-solid fa-shield-halved"></i> <span>Compliance & Audit</span> <span className="nb">{HR_METRICS.complianceOpenFindings}</span></div>

          <div className="sbl">Employee Relations</div>
          <div className={`ni ${activeScreen === 'grievances' ? 'active' : ''}`} onClick={() => nav('grievances')}><i className="fa-solid fa-gavel"></i> <span>Grievances</span> <span className="nb">{HR_METRICS.grievancesOpen}</span></div>
          <div className={`ni ${activeScreen === 'medical' ? 'active' : ''}`} onClick={() => nav('medical')}><i className="fa-solid fa-heart-pulse"></i> <span>Medical & Welfare</span></div>

          <div className="sbl">Analytics & Reports</div>
          <div className={`ni ${activeScreen === 'analytics' ? 'active' : ''}`} onClick={() => nav('analytics')}><i className="fa-solid fa-chart-pie"></i> <span>Workforce Analytics</span></div>
          <div className={`ni ${activeScreen === 'reports' ? 'active' : ''}`} onClick={() => nav('reports')}><i className="fa-solid fa-file-chart-line"></i> <span>Reports Center</span></div>
          <div className={`ni ${activeScreen === 'budget' ? 'active' : ''}`} onClick={() => nav('budget')}><i className="fa-solid fa-sack-dollar"></i> <span>HR Budget</span></div>

          <div className="sbl">Administration</div>
          <div className={`ni ${activeScreen === 'approvals' ? 'active' : ''}`} onClick={() => nav('approvals')}><i className="fa-solid fa-stamp"></i> <span>Approvals Center</span> <span className="nb">{HR_METRICS.approvalsPending}</span></div>
          <div className={`ni ${activeScreen === 'escalation' ? 'active' : ''}`} onClick={() => nav('escalation')}><i className="fa-solid fa-arrow-up-right-from-square"></i> <span>Escalation Hub</span> <span className="nb">{HR_METRICS.escalationsActive}</span></div>
          <div className={`ni ${activeScreen === 'documents' ? 'active' : ''}`} onClick={() => nav('documents')}><i className="fa-solid fa-folder-open"></i> <span>Documents</span></div>
          <div className={`ni ${activeScreen === 'settings' ? 'active' : ''}`} onClick={() => nav('settings')}><i className="fa-solid fa-gear"></i> <span>Settings</span></div>
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" onClick={() => nav('profile')} title="Open profile">
            <div className="user-ava">
              {profileImageUrl ? (
                <img src={profileImageUrl} alt="Ava" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                displayInitials
              )}
            </div>
            {!isSidebarMinimized && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur">{user?.staffDesignation || 'HR Director'}</div>
              </div>
            )}
          </button>
          <button className="tbtn danger logout-btn" style={{ marginLeft: 'auto', padding: '5px' }} onClick={handleLogout} title="Logout">
            <i className="fa-solid fa-power-off"></i>
          </button>
        </div>
      </nav>

      <div id="main">
        <header id="topbar">
          <div id="pg-title">
            <i className={`fa-solid ${screenTitles[activeScreen]?.icon} ic`}></i>
            <span>{screenTitles[activeScreen]?.title}</span>
          </div>
          <div className="topbar-search">
            <i className="fa-solid fa-search"></i>
            <input
              type="text"
              placeholder="Search crew, vessels, documents..."
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
            />
          </div>
          <button className="tbtn pri" onClick={() => openModal('m-quick-actions')} style={{ fontWeight: 600 }}>
            <i className="fa-solid fa-bolt"></i> Quick Actions
          </button>
          <button className="tbtn gold" onClick={() => nav('escalation')}>
            <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalations <span className="nb" style={{ marginLeft: '4px' }}>{HR_METRICS.escalationsActive}</span>
          </button>
          <button className="tbtn green" type="button" disabled style={{ opacity: 0.65, cursor: 'not-allowed' }}>
            <i className="fa-solid fa-stamp"></i> Pending Approvals <span className="nb" style={{ marginLeft: '4px' }}>{HR_METRICS.approvalsPending}</span>
          </button>
          <div className="topbar-menu-wrap" ref={topbarDropdownRef}>
            <button
              type="button"
              className={`tbtn fleet-vessels-btn ${activeScreen === 'vessels' ? 'active' : ''}`}
              onClick={() => nav('vessels')}
            >
              <i className="fa-solid fa-ship"></i>
              Vessels
              <span className="fleet-vessels-count">{vesselStats.length || HR_TOPBAR_VESSELS.filter((v) => v.isLive).length}</span>
            </button>
            {openTopbarMenu === 'fleet-vessels' && (
              <div className="topbar-dropdown-menu fleet-vessels-menu">
                <div className="fleet-vessels-menu-head">
                  <span>Live Vessels</span>
                  <button className="tbtn" type="button" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => { nav('crew-planning'); setOpenTopbarMenu(null); }}>
                    Crew Planning
                  </button>
                </div>
                <div className="fleet-vessels-menu-body">
                  {HR_TOPBAR_VESSELS.filter((vessel) => vessel.isLive).map((vessel) => (
                    <button
                      type="button"
                      key={vessel.id}
                      className="topbar-dropdown-item"
                      onClick={() => handleTopbarVesselSelect(vessel)}
                    >
                      <i className="fa-solid fa-ship" style={{ color: 'var(--brand)' }}></i>
                      <span>{vessel.name}</span>
                      <span className="fleet-live-badge">Live</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button className="tbtn" onClick={() => openModal('notifications')}><Bell size={15} strokeWidth={2.2} /> <span className="nb">{notificationsList.length}</span></button>
          <button className="tbtn" onClick={toggleTheme} title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
        </header>

        <div id="content">
          {activeScreen === 'profile' ? (
            <div className="screen active" id="sc-profile">
              <div className="sh"><div><h2>My Profile</h2><div className="sub">Manage your account details and profile settings</div></div></div>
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
                    <button type="button" className="banner-edit-btn" onClick={() => setIsBannerPickerOpen(!isBannerPickerOpen)}>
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
                        <button onClick={() => setIsBannerPickerOpen(false)}><i className="fa-solid fa-times"></i></button>
                      </div>
                      <div className="picker-grid">
                        {predefinedBanners.map(b => (
                          <div key={b.id} className="picker-item" onClick={() => selectPredefinedBanner(b.url)}>
                            <img src={b.url.includes('unsplash.com') ? `${b.url}&w=400` : b.url} alt={b.name} />
                            <div className="picker-item-label">{b.name}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="profile-hero">
                  <div className="profile-avatar-container" onClick={() => avatarInputRef.current?.click()}>
                    <div className="profile-avatar-button">
                      {profileImageUrl ? (
                        <img src={profileImageUrl} alt="Profile" className="profile-img-preview" />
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
                        <div className="profile-role-tag">{user?.staffDesignation || 'HR Director'}</div>
                      </div>
                      <span className="profile-status-chip active">
                        <i className="fa-solid fa-circle-check"></i> Active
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
                    <div className="st-val">12</div>
                    <div className="st-lbl"><i className="fa-solid fa-vial-circle-check"></i> Active Tasks</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">7</div>
                    <div className="st-lbl"><i className="fa-solid fa-stamp"></i> Pending Approvals</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">2.8k</div>
                    <div className="st-lbl"><i className="fa-solid fa-users"></i> Total Crew Managed</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">4</div>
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
                    <div><span>Username / Staff ID</span><strong>{user?.username || user?.staffId || user?.employeeId || 'HR-10001'}</strong></div>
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
                    <div><span>Company / Department</span><strong>CFM Group / Human Resources</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-crown"></i>
                    <div><span>Designation</span><strong>{user?.staffDesignation || user?.designation || 'HR Director'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-calendar"></i>
                    <div><span>Member Since</span><strong>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '12 Jan 2024'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                    <div><span>Last Login</span><strong>{user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : new Date().toLocaleString()}</strong></div>
                  </div>
                </div>
              </div>
            </div>
          ) : renderScreen()}
        </div>
      </div>

      {/* ========== MODALS ========== */}
      <div className={`hr-modal-overlay ${activeModal ? 'open' : ''} ${activeModal === 'm-add-crew-doc' ? 'crew-doc-overlay' : ''}`} onClick={closeModal}>
        {activeModal === 'm-add-crew' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-user-plus" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Add New Crew Member</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                <div className={`b ${crewAddStep === 1 ? 'b-brand' : 'b-gray'}`} style={{ padding: '6px 10px' }}>Step 1: Basic + Documents</div>
                <div className={`b ${crewAddStep === 2 ? 'b-brand' : 'b-gray'}`} style={{ padding: '6px 10px' }}>Step 2: Assignment + Details</div>
              </div>

              {crewAddStep === 1 && (
                <>
                  <div className="fg">
                    <div className="fgroup"><label>First Name *</label><input className="fc" placeholder="Enter first name" /></div>
                    <div className="fgroup"><label>Last Name *</label><input className="fc" placeholder="Enter last name" /></div>
                    <div className="fgroup"><label>Date of Birth *</label><input className="fc" type="date" /></div>
                    <div className="fgroup"><label>Nationality *</label><select className="fc"><option value="">Select nationality</option><option>Filipino</option><option>Indian</option><option>Ukrainian</option><option>Russian</option><option>Chinese</option><option>Indonesian</option><option>Myanmar</option><option>Vietnamese</option></select></div>
                    <div className="fgroup"><label>Passport Number *</label><input className="fc" placeholder="e.g., P1234567" /></div>
                    <div className="fgroup"><label>Passport Expiry *</label><input className="fc" type="date" /></div>
                    <div className="fgroup"><label>CDC / Seaman's Book No. *</label><input className="fc" placeholder="e.g., CDC-2026-XXX" /></div>
                  </div>

                  <div className="card crew-doc-card">
                    <div className="ch">
                      <h3><i className="fa-solid fa-folder-plus" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Crew Documents</h3>
                      <div className="crew-doc-actions">
                        {crewDocuments.length > 0 && (
                          <button
                            type="button"
                            className="tbtn pri crew-doc-count-btn"
                            onClick={openCrewDocModal}
                            title="Open uploaded documents"
                          >
                            {crewDocuments.length}
                          </button>
                        )}
                        <button type="button" className="tbtn success crew-doc-add-btn" onClick={openCrewDocModal}>
                          <i className="fa-solid fa-plus"></i> Add Here Document
                        </button>
                      </div>
                    </div>
                    {crewDocuments.length === 0 ? (
                      <div className="crew-doc-empty">No documents added yet. Click <strong>Add Here Document</strong>.</div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                        {crewDocuments.map((doc) => (
                          <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '9px 10px', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--navy3)' }}>
                            <div>
                              <div style={{ fontSize: '12px', fontWeight: 600 }}>{doc.documentName}</div>
                              <div style={{ fontSize: '10px', color: 'var(--text2)' }}>{doc.fileName}</div>
                            </div>
                            <button type="button" className="tbtn danger" onClick={() => removeCrewDocumentEntry(doc.id)}>
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {crewAddStep === 2 && (
                <>
                  <div className="fg">
                    <div className="fgroup"><label>Department *</label><select className="fc"><option value="">Select</option><option>Deck</option><option>Engine</option><option>Catering</option><option>Officers</option></select></div>
                    <div className="fgroup"><label>Rank *</label><select className="fc"><option value="">Select rank</option><option>Captain/Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>Electrician</option><option>Bosun</option><option>AB Seaman</option><option>OS</option><option>Oiler</option><option>Wiper</option><option>Chief Cook</option><option>Messman</option></select></div>
                    <div className="fgroup"><label>Assigned Vessel</label><select className="fc"><option value="">Unassigned</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                    <div className="fgroup"><label>Contact Phone</label><input className="fc" placeholder="+63 XXX XXX XXXX" /></div>
                    <div className="fgroup"><label>Email</label><input className="fc" type="email" placeholder="crew@email.com" /></div>
                    <div className="fgroup"><label>Emergency Contact Name</label><input className="fc" placeholder="Full name" /></div>
                    <div className="fgroup"><label>Emergency Contact Phone</label><input className="fc" placeholder="+63 XXX XXX XXXX" /></div>
                    <div className="fgroup"><label>Blood Type</label><select className="fc"><option value="">Select</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option></select></div>
                    <div className="fgroup"><label>Previous Employer</label><input className="fc" placeholder="Company name" /></div>
                    <div className="fgroup"><label>Years of Sea Service</label><input className="fc" type="number" placeholder="e.g., 8" /></div>
                    <div className="fgroup"><label>STCW Status</label><select className="fc"><option>Valid</option><option>Expired</option><option>Not Obtained</option></select></div>
                  </div>
                  <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Additional notes..." /></div>
                </>
              )}
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Cancel</button>
              {crewAddStep === 2 && (
                <button type="button" className="tbtn" onClick={() => setCrewAddStep(1)}>
                  <i className="fa-solid fa-arrow-left"></i> Back
                </button>
              )}
              <button className="tbtn success"><i className="fa-solid fa-save"></i> Draft</button>
              {crewAddStep === 1 ? (
                <button
                  type="button"
                  className="tbtn pri"
                  disabled={crewDocuments.length === 0}
                  onClick={() => setCrewAddStep(2)}
                  title={crewDocuments.length === 0 ? 'Add at least one document first' : 'Go to next step'}
                >
                  Next <i className="fa-solid fa-arrow-right"></i>
                </button>
              ) : (
                <button className="tbtn pri"><i className="fa-solid fa-check"></i> Add Crew</button>
              )}
            </div>
          </div>
        )}
        {activeModal === 'm-add-crew-doc' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '980px', width: '94vw', background: 'var(--card2)', border: '1px solid var(--border)', boxShadow: '0 16px 48px rgba(0, 0, 0, 0.45)', opacity: 1 }}>
            <div className="mhdr"><h3><i className="fa-solid fa-file-circle-plus" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Add Crew Document</h3><button className="tbtn" onClick={closeCrewDocModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '16px' }}>
                <div>
                  <div className="fgroup">
                    <label>Document Name *</label>
                    <input
                      className="fc"
                      value={crewDocDraft.documentName}
                      onChange={(e) => {
                        setCrewDocError('');
                        setCrewDocDraft((prev) => ({ ...prev, documentName: e.target.value }));
                      }}
                      placeholder="e.g., STCW Basic Safety Certificate"
                    />
                  </div>
                  <div className="fgroup" style={{ marginTop: '12px' }}>
                    <label>Upload File *</label>
                    <input key={crewDocInputKey} className="fc" type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={handleCrewDocFileChange} />
                    {crewDocDraft.file && (
                      <div style={{ marginTop: '6px', fontSize: '11px', color: 'var(--text2)' }}>Selected: {crewDocDraft.file.name}</div>
                    )}
                  </div>
                  {crewDocError && (
                    <div className="al al-d" style={{ marginTop: '10px' }}>
                      <i className="fa-solid fa-circle-exclamation"></i> {crewDocError}
                    </div>
                  )}
                  <CollapsibleNotice className="al al-i" style={{ marginTop: '12px' }}>
                    <i className="fa-solid fa-circle-info"></i> You can keep adding documents one-by-one using <strong>Add More</strong>.
                  </CollapsibleNotice>
                </div>

                <div className="card" style={{ marginTop: 0 }}>
                  <div className="ch"><h3>Already Added ({crewDocuments.length})</h3></div>
                  {crewDocuments.length === 0 ? (
                    <div style={{ fontSize: '12px', color: 'var(--text2)' }}>No documents added yet.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '340px', overflowY: 'auto', paddingRight: '4px' }}>
                      {crewDocuments.map((doc, idx) => (
                        <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '8px 10px', border: '1px solid var(--border)', borderRadius: '8px' }}>
                          <div>
                            <div style={{ fontSize: '10px', color: 'var(--text2)' }}>#{idx + 1}</div>
                            <div style={{ fontSize: '12px', fontWeight: 600 }}>{doc.documentName}</div>
                            <div style={{ fontSize: '10px', color: 'var(--text2)' }}>{doc.fileName}</div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <button type="button" className="tbtn" title="View" onClick={() => openCrewDocView(doc)}>
                              <i className="fa-solid fa-eye"></i>
                            </button>
                            <button type="button" className="tbtn blue" title="Reupload" onClick={() => openCrewDocEdit(doc)}>
                              <i className="fa-solid fa-rotate"></i>
                            </button>
                            <button type="button" className="tbtn danger" title="Delete" onClick={() => removeCrewDocumentEntry(doc.id)}>
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={closeCrewDocModal}>Done</button>
              <button className="tbtn success" type="button" onClick={addCrewDocumentEntry}><i className="fa-solid fa-plus"></i> Add More</button>
            </div>

            {crewDocEditId && (
              <div style={{ position: 'fixed', inset: 0, zIndex: 25020, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', background: 'rgba(9, 18, 32, 0.55)', paddingTop: '74px' }}>
                <div style={{ width: 'min(640px, 92vw)', background: 'var(--card2)', border: '1px solid var(--border)', borderRadius: '12px', boxShadow: '0 16px 48px rgba(0,0,0,.45)' }}>
                  <div className="mhdr" style={{ borderRadius: '12px 12px 0 0' }}>
                    <h3><i className="fa-solid fa-rotate" style={{ marginRight: '8px', color: 'var(--brand)' }}></i> Reupload Document</h3>
                    <button type="button" className="tbtn" onClick={() => setCrewDocEditId(null)}><i className="fa-solid fa-times"></i></button>
                  </div>
                  <div className="mbody">
                    <div className="fgroup">
                      <label>Document Name *</label>
                      <input className="fc" value={crewDocEditName} onChange={(e) => setCrewDocEditName(e.target.value)} />
                    </div>
                    <div className="fgroup" style={{ marginTop: '10px' }}>
                      <label>Reupload File (optional)</label>
                      <input key={crewDocEditInputKey} className="fc" type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={(e) => setCrewDocEditFile(e.target.files?.[0] || null)} />
                      {crewDocEditFile && <div style={{ marginTop: '6px', fontSize: '11px', color: 'var(--text2)' }}>Selected: {crewDocEditFile.name}</div>}
                    </div>
                  </div>
                  <div className="mfoot">
                    <button type="button" className="tbtn" onClick={() => setCrewDocEditId(null)}>Cancel</button>
                    <button type="button" className="tbtn pri" onClick={saveCrewDocEdit}><i className="fa-solid fa-check"></i> Save</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {activeModal === 'm-recruitment' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-briefcase" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Recruitment Requisition</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Position *</label><select className="fc"><option value="">Select</option><option>Captain</option><option>Chief Officer</option><option>Chief Engineer</option><option>2nd Officer</option><option>3rd Officer</option><option>AB Seaman</option><option>Oiler</option><option>Cook</option></select></div>
                <div className="fgroup"><label>Qty *</label><input className="fc" type="number" defaultValue="1" min="1" /></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc"><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>Pool</option></select></div>
                <div className="fgroup"><label>Department *</label><select className="fc"><option value="">Select</option><option>Deck</option><option>Engine</option><option>Catering</option></select></div>
                <div className="fgroup"><label>Priority *</label><select className="fc"><option>Normal</option><option>Medium</option><option selected>High</option><option>Critical</option></select></div>
                <div className="fgroup"><label>Required By *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6m</option><option selected>9m</option><option>12m</option></select></div>
                <div className="fgroup"><label>Min Sea Service (years)</label><input className="fc" type="number" placeholder="e.g., 3" /></div>
                <div className="fgroup"><label>Required Certs</label><select className="fc" defaultValue=""><option value="" disabled>Select certification</option><option>STCW Basic</option><option>COC Deck</option><option>COC Engine</option><option>GMDSS</option><option>Adv Fire</option><option>Tanker Fam</option><option>SSO</option></select></div>
                <div className="fgroup"><label>Pref. Nationality</label><select className="fc"><option>No Pref</option><option>Filipino</option><option>Indian</option><option>Ukrainian</option><option>Chinese</option></select></div>
                <div className="fgroup"><label>Salary Range</label><input className="fc" placeholder="$2,500 - $3,200/mo" /></div>
                <div className="fgroup"><label>Reason</label><select className="fc"><option>Contract End</option><option>Resignation</option><option>Promotion</option><option>New Position</option><option>Dismissal</option><option>Medical</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Requirements..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Draft</button><button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> Submit</button></div>
          </div>
        )}
        {activeModal === 'm-onboarding' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-clipboard-check" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Onboarding</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select crew member</option><option>Pedro Martinez (CDX-NEW)</option><option>Nguyen Van Hai (CDX-NEW)</option></select></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc"><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option></select></div>
                <div className="fgroup"><label>Rank *</label><select className="fc"><option value="">Select</option><option>AB Seaman</option><option>Oiler</option><option>3rd Engineer</option><option>Cook</option></select></div>
                <div className="fgroup"><label>Embarkation Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Port</label><select className="fc"><option>Manila</option><option>Mumbai</option><option>Singapore</option><option>Shanghai</option><option>Odessa</option></select></div>
                <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6m</option><option selected>9m</option><option>12m</option></select></div>
              </div>
              <div style={{ marginTop: '18px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '10px', color: 'var(--brand)' }}>Checklist</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Document Verification (Passport, CDC, Certificates)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Pre-Employment Medical Examination (PEME)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> STCW Certificates Validated</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Drug & Alcohol Test</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Flag State Endorsement</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Contract Signed (MLC)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Visa & Travel Arrangements</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Allotment Setup</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Safety Briefing</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> P&I Coverage Confirmed</label>
                </div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Special instructions..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-play"></i> Start Onboarding</button></div>
          </div>
        )}
        {activeModal === 'm-contract' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-file-signature" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Contract</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select</option><option>CDX-2847 John Santos</option><option>CDX-2846 Maria Chen</option><option>CDX-2845 Alexei Petrov</option></select></div>
                <div className="fgroup"><label>Contract Type *</label><select className="fc"><option>Fixed Term (SEA)</option><option>Indefinite</option><option>Temporary</option></select></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc"><option value="">Select vessel</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Rank *</label><select className="fc"><option value="">Select</option><option>Captain</option><option>Chief Officer</option><option>Chief Engineer</option><option>AB Seaman</option><option>Oiler</option></select></div>
                <div className="fgroup"><label>Start Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>End Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Base Salary ($/mo) *</label><input className="fc" type="number" placeholder="2800" /></div>
                <div className="fgroup"><label>OT Rate ($/hr)</label><input className="fc" type="number" placeholder="12.50" /></div>
                <div className="fgroup"><label>Leave Pay ($/mo)</label><input className="fc" type="number" placeholder="350" /></div>
                <div className="fgroup"><label>Subsistence Allowance</label><input className="fc" type="number" placeholder="e.g., 200" /></div>
                <div className="fgroup"><label>CBA Reference</label><select className="fc"><option>ITF TCC</option><option>IBF JSU</option><option>Company CBA</option><option>None</option></select></div>
                <div className="fgroup"><label>MLC Compliance *</label><select className="fc"><option selected>Compliant</option><option>Pending Review</option></select></div>
                <div className="fgroup"><label>Probation Period</label><select className="fc"><option>None</option><option selected>30 days</option><option>60 days</option><option>90 days</option></select></div>
                <div className="fgroup"><label>Repatriation</label><select className="fc"><option selected>Standard (MLC II.5)</option><option>Extended</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Special clauses..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Draft</button><button className="tbtn pri"><i className="fa-solid fa-file-signature"></i> Generate</button></div>
          </div>
        )}
        {activeModal === 'm-payroll' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-money-check-dollar" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Run Payroll</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Period *</label><select className="fc"><option>April 2026</option><option>May 2026</option></select></div>
                <div className="fgroup"><label>Scope *</label><select className="fc"><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Payment Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Currency</label><select className="fc"><option selected>USD</option><option>EUR</option><option>GBP</option></select></div>
                <div className="fgroup"><label>Include OT</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
                <div className="fgroup"><label>Include Allotments</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
                <div className="fgroup"><label>Include Leave Pay</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1 / -1', maxWidth: '100%' }}><label>Deductions</label><select className="fc"><option value="">Select deduction profile</option><option>Standard (Tax + Union + Insurance)</option><option>Tax only</option><option>Union Dues only</option><option>Insurance only</option><option>Advance Recovery only</option><option>Full (all applicable)</option></select></div>
              </div>
              <CollapsibleNotice className="al al-i" style={{ marginTop: '14px' }}><i className="fa-solid fa-info-circle"></i> Payroll will process <strong>2,104 active crew</strong> across 5 vessels. Estimated total: <strong>$3.2M</strong>. Review before confirming.</CollapsibleNotice>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-calculator"></i> Preview</button><button className="tbtn pri"><i className="fa-solid fa-play"></i> Run</button></div>
          </div>
        )}
        {activeModal === 'm-training' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-graduation-cap" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Schedule Training</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Type *</label><select className="fc"><option value="">Select</option><option>STCW Basic Safety</option><option>STCW Adv Fire</option><option>GMDSS</option><option>COC Renewal</option><option>Tanker Fam</option><option>SSO</option><option>Medical First Aid</option><option>BRM</option><option>ERM</option><option>ECDIS</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1 / -1', maxWidth: '100%' }}><label>Crew *</label><select className="fc"><option value="">Select crew member</option><option>John Santos</option><option>Maria Chen</option><option>Alexei Petrov</option><option>Wei Zhang</option></select></div>
                <div className="fgroup"><label>Center *</label><select className="fc"><option value="">Select</option><option>Manila Maritime TC</option><option>Mumbai Maritime Academy</option><option>Singapore MPA</option><option>Odessa Maritime Inst</option><option>Shanghai Maritime Univ</option></select></div>
                <div className="fgroup"><label>Start *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>End *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Days</label><input className="fc" type="number" placeholder="5" /></div>
                <div className="fgroup"><label>Cost/Person ($)</label><input className="fc" type="number" placeholder="1500" /></div>
                <div className="fgroup"><label>Total Budget</label><input className="fc" readOnly value="$0" style={{ background: 'var(--navy3)' }} /></div>
                <div className="fgroup"><label>Cert Validity</label><select className="fc"><option>5y</option><option>3y</option><option>2y</option><option>1y</option></select></div>
                <div className="fgroup"><label>Funding</label><select className="fc"><option>Training Budget</option><option>Vessel OPEX</option><option>Special</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Instructions</label><textarea className="fc" placeholder="Travel, accommodation notes..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Draft</button><button className="tbtn pri"><i className="fa-solid fa-calendar-check"></i> Schedule</button></div>
          </div>
        )}
        {activeModal === 'm-performance' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-chart-line" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Performance Appraisal</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select</option><option>Alexei Petrov — Chief Engineer</option><option>Ricardo Diaz — Captain</option></select></div>
                <div className="fgroup"><label>Period *</label><select className="fc"><option>Q2 2026</option><option>Q1 2026</option></select></div>
                <div className="fgroup"><label>Reviewer *</label><select className="fc"><option value="">Select</option><option>Master</option><option>Chief Officer</option><option>Chief Engineer</option><option>HR Director</option></select></div>
                <div className="fgroup"><label>Vessel</label><select className="fc"><option>MV Crystal Bay</option><option>MV Oceanic Pride</option></select></div>
              </div>
              <div style={{ marginTop: '18px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '10px', color: 'var(--brand)' }}>Ratings (1-5)</h4>
                <div className="fg">
                  <div className="fgroup"><label>Technical</label><select className="fc"><option>5 — Exceptional</option><option selected>4 — Above Avg</option><option>3 — Satisfactory</option><option>2 — Below Avg</option><option>1 — Unsatisfactory</option></select></div>
                  <div className="fgroup"><label>Safety</label><select className="fc"><option>5</option><option selected>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Teamwork</label><select className="fc"><option>5</option><option>4</option><option selected>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Leadership</label><select className="fc"><option>N/A</option><option>5</option><option selected>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Discipline</label><select className="fc"><option selected>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Promotion</label><select className="fc"><option>Not now</option><option selected>Ready</option><option>Next cycle</option></select></div>
                </div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Comments</label><textarea className="fc" placeholder="Notes, development plan..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Draft</button><button className="tbtn pri"><i className="fa-solid fa-check"></i> Submit Appraisal</button></div>
          </div>
        )}
        {activeModal === 'm-escalate' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '920px' }}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-arrow-up-right-from-square" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Escalate to MD / Fleet Director</h3>
              <button className="tbtn" onClick={closeModal} title="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup">
                  <label>Escalate To *</label>
                  <select className="fc" defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>MD Director</option>
                    <option>Fleet Director</option>
                    <option>Both</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Type *</label>
                  <select className="fc" defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Budget &gt;$50K</option>
                    <option>Policy Decision</option>
                    <option>Manning Exemption</option>
                    <option>Union/CBA</option>
                    <option>Dismissal</option>
                    <option>Compliance Critical</option>
                    <option>Emergency Crew Change</option>
                    <option>Strategic HR</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Priority *</label>
                  <select className="fc" defaultValue="Critical">
                    <option>Normal</option>
                    <option>High</option>
                    <option>Critical</option>
                    <option>Emergency</option>
                  </select>
                </div>

                <div className="fgroup">
                  <label>Related ID</label>
                  <input className="fc" placeholder="HR-2026-087" />
                </div>
                <div className="fgroup">
                  <label>Amount ($)</label>
                  <input className="fc" type="number" placeholder="145000" />
                </div>
                <div className="fgroup">
                  <label>Vessel (if applicable)</label>
                  <select className="fc" defaultValue="N/A">
                    <option>N/A</option>
                    <option>MV Oceanic Pride</option>
                    <option>MT Pacific Star</option>
                    <option>MV Crystal Bay</option>
                    <option>MT Global Horizon</option>
                    <option>MV Sea Venture</option>
                  </select>
                </div>

                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Subject *</label>
                  <input className="fc" placeholder="Brief escalation subject line" />
                </div>

                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Justification & Details *</label>
                  <textarea className="fc" placeholder="Explain why this requires escalation, background context, recommended action..." />
                </div>

                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Attachments</label>
                  <input className="fc" type="file" multiple />
                </div>
              </div>

              <CollapsibleNotice className="al al-w" style={{ marginTop: '14px' }}>
                <i className="fa-solid fa-triangle-exclamation"></i>
                <div style={{ lineHeight: 1.4 }}>
                  <strong>This escalation will be visible</strong> in the MD Director Portal and/or Fleet Director Portal immediately upon submission.
                  <div style={{ marginTop: '6px', fontSize: '11px', color: 'var(--text2)' }}>
                    Approval ID format: <strong style={{ color: 'var(--gold)' }}>ESC-HR→MD-XXX</strong> or <strong style={{ color: 'var(--gold)' }}>ESC-HR→FD-XXX</strong>
                  </div>
                </div>
              </CollapsibleNotice>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Cancel</button>
              <button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> Submit Escalation</button>
            </div>
          </div>
        )}
        {activeModal === 'm-leave-queue' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '980px' }}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-calendar-check" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Review Leave Requests</h3>
              <button className="tbtn" onClick={closeModal} title="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: '14px' }}>
                <i className="fa-solid fa-info-circle"></i> Reviewing {leaveRequests.length} pending leave requests for April/May 2026.
              </CollapsibleNotice>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Crew</th>
                      <th>Rank</th>
                      <th>Type</th>
                      <th>From</th>
                      <th>To</th>
                      <th>Replacement</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveRequests.map((r) => (
                      <tr key={r.id} style={{ cursor: 'pointer' }} onClick={() => openLeaveReview(r)}>
                        <td style={{ fontWeight: 600 }}>{r.crew}</td>
                        <td>{r.rank}</td>
                        <td><span className="b b-blue">{r.type}</span></td>
                        <td>{r.from}</td>
                        <td>{r.to}</td>
                        <td>
                          {r.replacement === 'Arranged' && <span className="b b-green">Arranged</span>}
                          {r.replacement === 'Searching' && <span className="b b-gold">Searching</span>}
                          {r.replacement === 'Not Required' && <span className="b b-gray">Not Required</span>}
                        </td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <button className="tbtn" style={{ padding: '4px 10px', fontSize: '10px' }} title="View" onClick={() => openLeaveReview(r)}>
                            <i className="fa-solid fa-eye"></i> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Close</button>
              <button className="tbtn pri" type="button" disabled>Approve Selected</button>
            </div>
          </div>
        )}
        {activeModal === 'm-leave-review' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '920px' }}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-calendar-check" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Review Leave Request</h3>
              <button className="tbtn" onClick={closeModal} title="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="card" style={{ background: 'var(--card2)', borderColor: 'var(--border)' }}>
                <div className="ch" style={{ marginBottom: '10px' }}>
                  <h3 style={{ color: 'var(--brand)' }}>Request Details</h3>
                </div>
                <div className="fg" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                  <div className="fgroup"><label>Crew Member</label><input className="fc" value={selectedLeaveRequest?.crew || ''} readOnly /></div>
                  <div className="fgroup"><label>Rank</label><input className="fc" value={selectedLeaveRequest?.rank || ''} readOnly /></div>
                  <div className="fgroup"><label>Vessel</label><input className="fc" value={selectedLeaveRequest?.vessel || ''} readOnly /></div>
                  <div className="fgroup"><label>Leave Type</label><input className="fc" value={selectedLeaveRequest?.leaveType || ''} readOnly /></div>
                  <div className="fgroup"><label>From</label><input className="fc" value={selectedLeaveRequest?.fromFull || ''} readOnly /></div>
                  <div className="fgroup"><label>To</label><input className="fc" value={selectedLeaveRequest?.toFull || ''} readOnly /></div>
                  <div className="fgroup"><label>Duration</label><input className="fc" value={selectedLeaveRequest?.duration || ''} readOnly /></div>
                  <div className="fgroup"><label>Remaining Entitlement</label><input className="fc" value={selectedLeaveRequest?.entitlement || ''} readOnly /></div>
                </div>
              </div>

              <div className="fg" style={{ marginTop: '16px', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="fgroup">
                  <label>Decision *</label>
                  <select className="fc" defaultValue="Approve">
                    <option>Approve</option>
                    <option>Approve with Conditions</option>
                    <option>Reject</option>
                    <option>Defer</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Replacement</label>
                  <select className="fc" defaultValue="Yes — Capt. Fernandez">
                    <option>Yes — Capt. Fernandez</option>
                    <option>No — Searching</option>
                    <option>Not Required</option>
                  </select>
                </div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Reviewer Comments</label>
                  <textarea className="fc" placeholder="Approval conditions, rejection reason, or notes..." />
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Cancel</button>
              <button className="tbtn danger"><i className="fa-solid fa-times"></i> Reject</button>
              <button className="tbtn pri"><i className="fa-solid fa-check"></i> Approve</button>
            </div>
          </div>
        )}
        {activeModal === 'm-grievance' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-gavel" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> File Grievance</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Type *</label><select className="fc"><option>Grievance</option><option>Disciplinary</option><option>Complaint</option><option>Investigation</option></select></div>
                <div className="fgroup"><label>Category *</label><select className="fc"><option value="">Select</option><option>Harassment</option><option>Working Conditions</option><option>Wage Dispute</option><option>Discrimination</option><option>Safety Violation</option><option>Insubordination</option><option>Substance Abuse</option><option>Other</option></select></div>
                <div className="fgroup"><label>Severity *</label><select className="fc"><option>Low</option><option selected>Medium</option><option>High</option><option>Critical</option></select></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc"><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>Shore Office</option></select></div>
                <div className="fgroup"><label>Filed By *</label><select className="fc"><option>Named Crew</option><option>Anonymous</option><option>Crew Rep</option><option>Master</option><option>Shore Mgmt</option></select></div>
                <div className="fgroup"><label>Filed Against</label><input className="fc" placeholder="Name or role" /></div>
                <div className="fgroup"><label>Date of Incident</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Investigator</label><select className="fc"><option value="">Select</option><option>Crewing Supt</option><option>HR Manager</option><option>External</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Description *</label><textarea className="fc" placeholder="Detailed description..." style={{ minHeight: '120px' }}></textarea></div>
              <div className="fgroup" style={{ marginTop: '10px' }}><label>Evidence</label><input className="fc" type="file" multiple /></div>
              <CollapsibleNotice className="al al-i" style={{ marginTop: '14px' }}><i className="fa-solid fa-shield-halved"></i> Handled per <strong>MLC 2006 Reg 5.1.5</strong> — Onboard Complaint Procedures.</CollapsibleNotice>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-gavel"></i> File Case</button></div>
          </div>
        )}
        {/*  Notification Modal (MD Director Style)  */}
        {activeModal === 'notifications' && (
          <div className="hr-modal-overlay open notif-overlay" onClick={closeModal}>
            <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
              <div className="mhdr">
                <h3><Bell size={18} strokeWidth={2.2} style={{ marginRight: '8px', color: 'var(--brand)' }} /> Notifications</h3>
                <button className="modal-close-btn" onClick={closeModal} aria-label="Close modal">
                  <X size={16} strokeWidth={2.4} />
                </button>
              </div>
              <div className="mbody">
                <div className="tl">
                  {notificationsList.map((n, i) => (
                    <div className="tl-item" key={i}>
                      <div className="tl-dot" style={{ background: n.bg, borderColor: n.color, color: n.color }}>
                        {n.icon}
                      </div>
                      <div className="tl-body">
                        <div className="tt">{n.title}</div>
                        <div className="tm">{n.desc}</div>
                        <div className="tm" style={{ marginTop: '4px', opacity: 0.6 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}>Mark all as read</button>
                <button className="tbtn pri" onClick={closeModal}>Close</button>
              </div>
            </div>
          </div>
        )}
        {activeModal === 'm-budget-req' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-sack-dollar" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Budget Request</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Category *</label><select className="fc"><option value="">Select</option><option>Crew Payroll (additional)</option><option>Training & Development</option><option>Recruitment</option><option>Medical & Welfare</option><option>Travel & Logistics</option><option>IT & Systems</option><option>Other</option></select></div>
                <div className="fgroup"><label>Requested Amount (USD) *</label><input className="fc" type="number" placeholder="45000" /></div>
                <div className="fgroup"><label>Period *</label><select className="fc"><option>Q2 2026</option><option>Q3 2026</option><option>Q4 2026</option><option>FY 2027</option></select></div>
                <div className="fgroup"><label>Priority *</label><select className="fc"><option>Normal</option><option selected>High</option><option>Critical</option></select></div>
                <div className="fgroup"><label>Vessel (if applicable)</label><select className="fc"><option>All Fleet</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Approval Required From</label><select className="fc"><option>HR Director (≤$50K)</option><option>MD Director (&gt;$50K)</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Justification *</label><textarea className="fc" placeholder="Explain why this budget is needed, expected ROI, alternatives considered..." style={{ minHeight: '100px' }}></textarea></div>
              <div className="fgroup" style={{ marginTop: '10px' }}><label>Supporting Documents</label><input className="fc" type="file" multiple accept=".pdf,.xlsx,.docx" /></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Draft</button><button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> Submit Request</button></div>
          </div>
        )}
        {activeModal === 'm-new-report' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Generate New Report</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Report Type *</label><select className="fc"><option value="">Select</option><option>Crew Roster & Status</option><option>Payroll Summary</option><option>STCW/MLC Compliance</option><option>Training Matrix</option><option>Workforce Demographics</option><option>Grievance & Disciplinary</option><option>Contract Expiry Report</option><option>Budget Variance</option><option>Manning Status</option><option>Medical & Welfare</option></select></div>
                <div className="fgroup"><label>Period *</label><select className="fc"><option>Current Month</option><option>Last Month</option><option>Current Quarter</option><option>Last Quarter</option><option>Year to Date</option><option>Custom Range</option></select></div>
                <div className="fgroup"><label>Vessel Scope</label><select className="fc"><option selected>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Department</label><select className="fc"><option selected>All Departments</option><option>Deck</option><option>Engine</option><option>Catering</option><option>Officers</option></select></div>
                <div className="fgroup"><label>Format *</label><select className="fc"><option>PDF</option><option>Excel (.xlsx)</option><option>CSV</option><option>Word (.docx)</option></select></div>
                <div className="fgroup"><label>Schedule</label><select className="fc"><option selected>One-time (generate now)</option><option>Weekly (Monday)</option><option>Monthly (1st)</option><option>Quarterly</option></select></div>
                <div className="fgroup"><label>Recipients (email)</label><input className="fc" placeholder="email@crewdex.com, ..." /></div>
                <div className="fgroup"><label>Include Charts</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes / Filters</label><textarea className="fc" placeholder="Additional filters or notes for this report..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-eye"></i> Preview</button><button className="tbtn pri"><i className="fa-solid fa-file-export"></i> Generate Report</button></div>
          </div>
        )}
        {activeModal === 'm-upload-contract' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-upload" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Upload Signed Contract</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select crew member</option><option>CDX-2847 John Santos</option><option>CDX-2846 Maria Chen</option><option>CDX-2845 Alexei Petrov</option></select></div>
                <div className="fgroup"><label>Contract ID *</label><input className="fc" placeholder="SEA-2026-XXXX" /></div>
                <div className="fgroup"><label>Document Type *</label><select className="fc"><option>Signed SEA (Original)</option><option>Amendment</option><option>Extension</option><option>Termination Agreement</option></select></div>
                <div className="fgroup"><label>Signed Date *</label><input className="fc" type="date" /></div>
              </div>
              <div style={{ marginTop: '18px' }}>
                <div className="file-upload" role="button" tabIndex={0} onClick={(e) => { const inp = e.currentTarget.querySelector('input[type=file]'); if (inp) inp.click(); }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const inp = e.currentTarget.querySelector('input[type=file]'); if (inp) inp.click(); } }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i>
                  <p>Click to upload or drag & drop<br /><strong>PDF, DOCX, JPG</strong> — Max 10MB</p>
                  <input type="file" accept=".pdf,.docx,.jpg,.png" style={{ display: 'none' }} aria-hidden />
                </div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Additional notes about this contract upload..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-upload"></i> Upload Contract</button></div>
          </div>
        )}
        {activeModal === 'm-new-assign' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Vessel Assignment</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-info-circle"></i> Crew assignments are prepared by Crewing Officers and approved by HR Director. This form creates the assignment for approval.</CollapsibleNotice>
              <div className="fg" style={{ marginTop: '14px' }}>
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select from available pool</option><option>CDX-2844 Ricardo Diaz — Captain</option><option>CDX-2840 Pedro Martinez — AB Seaman</option><option>CDX-2836 Anil Kumar — Bosun</option></select></div>
                <div className="fgroup"><label>Assign to Vessel *</label><select className="fc"><option value="">Select vessel</option><option>MV Oceanic Pride (Gap: -2)</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon (Gap: -1)</option><option>MV Sea Venture (Gap: -1)</option></select></div>
                <div className="fgroup"><label>Rank / Position *</label><select className="fc"><option value="">Select</option><option>Captain</option><option>Chief Officer</option><option>Chief Engineer</option><option>AB Seaman</option><option>Bosun</option><option>Oiler</option></select></div>
                <div className="fgroup"><label>Assignment Type *</label><select className="fc"><option>New Assignment</option><option>Rotation / Replacement</option><option>Emergency</option><option>Transfer</option></select></div>
                <div className="fgroup"><label>Replacing Crew</label><select className="fc"><option value="">N/A (new position)</option><option>Carlos Reyes — AB Seaman</option><option>David Okonkwo — Oiler</option><option>Rajiv Patel — Bosun</option></select></div>
                <div className="fgroup"><label>Embarkation Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Embarkation Port *</label><select className="fc"><option>Manila</option><option>Mumbai</option><option>Singapore</option><option>Shanghai</option><option>Odessa</option></select></div>
                <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6m</option><option selected>9m</option><option>12m</option></select></div>
                <div className="fgroup"><label>Assigned By</label><select className="fc"><option>Crewing Officer</option><option>Crewing Superintendent</option><option>Crewing Manager</option><option>HR Director</option></select></div>
                <div className="fgroup"><label>Travel Required</label><select className="fc"><option selected>Yes — Arrange flights</option><option>No — Local port</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Special arrangements, travel requirements, handover notes..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Draft</button><button className="tbtn pri"><i className="fa-solid fa-check"></i> Submit Assignment</button></div>
          </div>
        )}
        {activeModal === 'm-upload-doc' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-upload" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Upload Document</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Document Type *</label><select className="fc"><option value="">Select</option><option>Contract</option><option>Certificate</option><option>Medical Record</option><option>Policy Document</option><option>Audit Report</option><option>Payroll Record</option><option>Training Record</option><option>Compliance Document</option><option>Legal / CBA</option><option>Other</option></select></div>
                <div className="fgroup"><label>Related To *</label><select className="fc"><option>All Fleet</option><option>Specific Crew Member</option><option>Specific Vessel</option><option>Department</option></select></div>
                <div className="fgroup"><label>Crew / Vessel Name</label><input className="fc" placeholder="Name or vessel (if specific)" /></div>
                <div className="fgroup"><label>Document Date</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Expiry Date (if any)</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Confidentiality</label><select className="fc"><option>Standard</option><option>Confidential</option><option>Restricted — HR Director Only</option></select></div>
              </div>
              <div style={{ marginTop: '18px' }}>
                <div className="file-upload" role="button" tabIndex={0} onClick={(e) => { const inp = e.currentTarget.querySelector('input[type=file]'); if (inp) inp.click(); }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const inp = e.currentTarget.querySelector('input[type=file]'); if (inp) inp.click(); } }}>
                  <i className="fa-solid fa-cloud-arrow-up"></i>
                  <p>Click to upload or drag & drop<br /><strong>PDF, DOCX, XLSX, JPG, PNG</strong> — Max 25MB</p>
                  <input type="file" accept=".pdf,.docx,.xlsx,.jpg,.png" multiple style={{ display: 'none' }} aria-hidden />
                </div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Description / Tags</label><textarea className="fc" placeholder="Brief description, keywords for search..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-upload"></i> Upload</button></div>
          </div>
        )}
        {activeModal === 'm-audit' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-shield-halved" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Compliance Audit</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Audit Framework *</label><select className="fc"><option>MLC 2006 Compliance</option><option>STCW 2010 Certification</option><option>ISM Code Safety Management</option><option>ISPS Port Security</option></select></div>
                <div className="fgroup"><label>Target Vessel *</label><select className="fc"><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Lead Auditor *</label><input className="fc" defaultValue={displayName} /></div>
                <div className="fgroup"><label>Audit Date *</label><input className="fc" type="date" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Scope & Objectives</label><textarea className="fc" placeholder="Define the scope of this audit..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-clipboard-check"></i> Initiate Audit</button></div>
          </div>
        )}
        {activeModal === 'm-quick-actions' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-bolt" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Quick Actions</h3>
              <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <button className="tbtn pri" style={{ height: '80px', flexDirection: 'column', gap: '8px', justifyContent: 'center' }} onClick={() => { closeModal(); openAddCrewModal(); }}>
                  <i className="fa-solid fa-user-plus" style={{ fontSize: '18px' }}></i>
                  <span>Add New Crew</span>
                </button>
                <button className="tbtn green" style={{ height: '80px', flexDirection: 'column', gap: '8px', justifyContent: 'center' }} onClick={() => { closeModal(); openModal('m-recruitment'); }}>
                  <i className="fa-solid fa-briefcase" style={{ fontSize: '18px' }}></i>
                  <span>New Requisition</span>
                </button>
                <button className="tbtn blue" style={{ height: '80px', flexDirection: 'column', gap: '8px', justifyContent: 'center' }} onClick={() => { closeModal(); openModal('m-training'); }}>
                  <i className="fa-solid fa-graduation-cap" style={{ fontSize: '18px' }}></i>
                  <span>Schedule Training</span>
                </button>
                <button className="tbtn gold" style={{ height: '80px', flexDirection: 'column', gap: '8px', justifyContent: 'center' }} onClick={() => { closeModal(); openLeaveQueue(); }}>
                  <i className="fa-solid fa-calendar-check" style={{ fontSize: '18px' }}></i>
                  <span>Review Leave</span>
                </button>
                <button className="tbtn indigo" style={{ height: '80px', flexDirection: 'column', gap: '8px', justifyContent: 'center' }} onClick={() => { closeModal(); openModal('m-escalate'); }}>
                  <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '18px' }}></i>
                  <span>Escalate Hub</span>
                </button>
                <button className="tbtn danger" style={{ height: '80px', flexDirection: 'column', gap: '8px', justifyContent: 'center' }} onClick={() => { closeModal(); nav('compliance'); }}>
                  <i className="fa-solid fa-shield-halved" style={{ fontSize: '18px' }}></i>
                  <span>Compliance</span>
                </button>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Close</button>
            </div>
          </div>
        )}
        {/* Generic Fallback Modal */}
        {activeModal && !['notifications', 'm-quick-actions', 'm-add-crew', 'm-add-crew-doc', 'm-recruitment', 'm-payroll', 'm-onboarding', 'm-contract', 'm-training', 'm-performance', 'm-escalate', 'm-leave-queue', 'm-leave-review', 'm-grievance', 'm-budget-req', 'm-new-report', 'm-upload-contract', 'm-new-assign', 'm-upload-doc', 'm-audit'].includes(activeModal) && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3>Modal: {activeModal}</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody"><p>This module is ready for backend integration.</p></div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Close</button></div>
          </div>
        )}
      </div>
      {/* ========== TOAST ========== */}
      {toast && (
        <div className={`toast-popup ${toast.type}`}>
          <i className={`fa-solid ${toast.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default HRDirectorPortal;
