import React, { useState, useEffect, useMemo, useRef, useCallback, useLayoutEffect } from 'react';
import { bindCustomSelectMenuScroll } from '../utils/customSelectMenuScroll';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../utils/api';
import './DPAPortal.css';
import { CmFleetVesselsDatabaseScreen } from './CmFleetVesselsDatabaseScreen';
import { DPAPortalModalChrome, CollapsibleNotice } from './DPAPortalModals';
import PortalLogoutButton from '../components/PortalLogoutButton';
import EscalationNotificationsScreen from '../components/notifications/EscalationNotificationsScreen';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import { Menu } from 'lucide-react';
import {
  paintApprovalTable,
  paintLoadingTable as paintCcLoading,
  decideApproval,
} from '../services/crewChangeWiring';
import {
  loadCertificates,
  paintCertificatesTable,
  paintLoadingTable as paintCertLoading,
} from '../services/assignmentsWiring';
import { listApprovals, actOnApproval } from '../services/crewChangesApi';
import { listNotifications } from '../services/notificationsApi';
import ComplianceReadinessScreen from '../components/compliance/ComplianceReadinessScreen';
import ManningPlanScreen from '../components/manning/ManningPlanScreen';
import TrainingCompetencyScreen from '../components/training/TrainingCompetencyScreen';
import CertificatesExpiryScreen from '../components/certificates/CertificatesExpiryScreen';
import ReportsAnalyticsScreen from '../components/reports/ReportsAnalyticsScreen';
import AuditActivityHistoryScreen from '../components/audit/AuditActivityHistoryScreen';
import SafetyKpiAnalyticsLive from '../components/kpi/SafetyKpiAnalyticsLive';
import { subscribeToPortalLiveRefresh } from '../services/socket';
import { setClientVessels, loadLiveVesselOptions } from '../constants/clientFleet';
import { fetchFleetVesselsStats } from '../services/fleetVesselsApi';
import LiveVesselsRegisterSync from '../components/vessels/LiveVesselsRegisterSync';
import EmergencyResponseScreen from '../components/emergency/EmergencyResponseScreen';
import GrievancesHubScreen from '../components/grievances/GrievancesHubScreen';
import MeetingsHubScreen from '../components/meetings/MeetingsHubScreen';
import BudgetCostExpensesScreen from '../components/budget/BudgetCostExpensesScreen';
import EnvironmentalMarpolScreen from '../components/environmental/EnvironmentalMarpolScreen';
import {
  INITIAL_BLINES,
  INITIAL_LEDGER,
  INITIAL_ALLOCATIONS,
  INITIAL_TOPUPS,
  INITIAL_SPEND_REQUESTS,
  INITIAL_FUND_RELEASES,
  INITIAL_TASKS,
  INITIAL_INBOX,
  INITIAL_ESCALATIONS,
} from './dpa/dpaData';
import DpaInboxScreen from './dpa/DpaInboxScreen';
import DpaTasksScreen from './dpa/DpaTasksScreen';
import DpaCreateRecordScreen from './dpa/DpaCreateRecordScreen';
import DpaWorkflowsScreen from './dpa/DpaWorkflowsScreen';
import DpaEscalationMatrixScreen from './dpa/DpaEscalationMatrixScreen';
import DpaBudgetScreens from './dpa/DpaBudgetScreens';
import DpaActionModals from './dpa/DpaActionModals';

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
  'ncr', 'int-audit', 'ext-audit', 'capa', 'psc', 'flag', 'compliance', 'manning', 'class', 'fleet-vessels', 'vessel-board', 'inspections', 'vessel-certs',
  'safety-equip', 'environmental', 'crew-comp', 'mgmt-review', 'kpi-analytics', 'reports', 'budget', 'approvals',
  'escalation', 'settings', 'profile', 'audit-log', 'grievance-mlc', 'inbox', 'tasks', 'create', 'workflows', 'escmatrix', 'allocations', 'topups', 'spend', 'releases', 'ledger'
]);

const DPA_TABS_DEFAULT = {
  fleetVessels: 'All Fleet',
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
    const s = sessionStorage.getItem('DexCentral_dpa_screen');
    if (s && DPA_ALLOWED_SCREENS.has(s)) return s;
  } catch (_) { /* ignore */ }
  return 'dash';
}

function readInitialDpaTabs() {
  try {
    const raw = sessionStorage.getItem('DexCentral_dpa_tabs');
    if (!raw) return { ...DPA_TABS_DEFAULT };
    const parsed = JSON.parse(raw);
    return { ...DPA_TABS_DEFAULT, ...parsed };
  } catch (_) {
    return { ...DPA_TABS_DEFAULT };
  }
}

function readInitialDpaSidebarOpen() {
  try {
    const v = sessionStorage.getItem('DexCentral_dpa_sidebar_open');
    if (v === '0') return false;
    if (v === '1') return true;
  } catch (_) { /* ignore */ }
  return true;
}

function readInitialDpaTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem('DexCentral_dpa_theme');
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
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);
  const [escBannerVisible, setEscBannerVisible] = useState(false);
  const [phase1RefreshTick, setPhase1RefreshTick] = useState(0);

  // Extended DPA prototype state (Live Inbox, Tasks, Workflows, Budget & Funds)
  const [inboxItems, setInboxItems] = useState(() => INITIAL_INBOX);
  const [tasksList, setTasksList] = useState(() => INITIAL_TASKS);
  const [budgetLines, setBudgetLines] = useState(() => INITIAL_BLINES);
  const [ledgerEntries, setLedgerEntries] = useState(() => INITIAL_LEDGER);
  const [allocationsList, setAllocationsList] = useState(() => INITIAL_ALLOCATIONS);
  const [topupsList, setTopupsList] = useState(() => INITIAL_TOPUPS);
  const [spendRequestsList, setSpendRequestsList] = useState(() => INITIAL_SPEND_REQUESTS);
  const [fundReleasesList, setFundReleasesList] = useState(() => INITIAL_FUND_RELEASES);
  const [escalationsList, setEscalationsList] = useState(() => INITIAL_ESCALATIONS);
  const [activeDpaModal, setActiveDpaModal] = useState(null);
  const [activeDpaItem, setActiveDpaItem] = useState(null);

  const waitingOnMeCount = useMemo(() => inboxItems.filter((i) => i.waitingOnMe).length, [inboxItems]);

  const openDpaActionModal = (modalType, item = null) => {
    setActiveDpaItem(item);
    setActiveDpaModal(modalType);
  };

  const closeDpaActionModal = () => {
    setActiveDpaModal(null);
    setActiveDpaItem(null);
  };

  const handleDpaModalSubmit = (modalType, formData) => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });

    if (modalType === 'f-alloc') {
      const amount = parseFloat(formData.amount) || 0;
      const newAlloc = {
        id: 'ALC-' + Date.now().toString().slice(-4),
        date: dateStr,
        line: formData.targetLine || 'Safety Line',
        holder: formData.holder || 'Safety Manager',
        amount: amount,
        ack: 'Pending Ack',
        notes: formData.purpose || 'Annual allocation tranche'
      };
      setAllocationsList((prev) => [newAlloc, ...prev]);

      setBudgetLines((prev) => prev.map((l) => {
        if (l.name === formData.targetLine || l.code === formData.targetLine) {
          const newAllocated = (l.allocated || 0) + amount;
          return {
            ...l,
            allocated: newAllocated,
            available: newAllocated - (l.committed || 0) - (l.spent || 0)
          };
        }
        return l;
      }));

      setLedgerEntries((prev) => [
        {
          id: 'LED-' + Date.now().toString().slice(-4),
          date: dateStr,
          type: 'ALLOC',
          ref: newAlloc.id,
          line: formData.targetLine || 'Safety Line',
          amount: amount,
          by: 'Suresh Menon (DPA)',
          desc: formData.purpose || 'Allocation to budget line'
        },
        ...prev
      ]);
      toast.success('Allocated $' + amount.toLocaleString() + ' to ' + (formData.targetLine || 'budget line'));
    } else if (modalType === 'f-frl-req') {
      const amount = parseFloat(formData.amount) || 0;
      const newFrl = {
        id: 'FRL-' + Date.now().toString().slice(-4),
        title: formData.title || 'Fund Release Request',
        amount: amount,
        status: 'Submitted to Finance',
        requestedBy: 'DPA (Suresh Menon)',
        date: dateStr,
        quarter: formData.quarter || 'Q3 2026'
      };
      setFundReleasesList((prev) => [newFrl, ...prev]);
      toast.success('Fund release request for $' + amount.toLocaleString() + ' submitted to Finance');
    } else if (modalType === 'f-claim') {
      const amount = parseFloat(formData.amount) || 0;
      toast.success('Emergency claim for $' + amount.toLocaleString() + ' logged and submitted for processing');
    } else if (modalType === 'm-assign') {
      const newTask = {
        id: 'TSK-2026-' + String(tasksList.length + 80).padStart(3, '0'),
        title: formData.title || 'Assigned Task',
        assignee: formData.assignee || 'Safety Manager',
        vessel: formData.vessel || 'Fleet-wide',
        status: 'In Progress',
        dueDate: formData.dueDate || 'May 15',
        progress: 10,
        desc: formData.desc || ''
      };
      setTasksList((prev) => [newTask, ...prev]);
      toast.success('Task assigned to ' + (formData.assignee || 'Manager'));
    } else if (modalType === 'm-escalate') {
      const newEsc = {
        id: 'ESC-2026-' + String(escalationsList.length + 20).padStart(3, '0'),
        title: formData.title || 'Escalation to MD',
        from: 'DPA (Suresh Menon)',
        to: 'MD Director',
        severity: formData.severity || 'Critical',
        status: 'Awaiting MD Action',
        time: 'Just now',
        waitingOnMe: false,
        desc: formData.notes || ''
      };
      setEscalationsList((prev) => [newEsc, ...prev]);
      setInboxItems((prev) => [newEsc, ...prev]);
      toast.success('Escalation dispatched to MD Director');
    } else if (modalType === 'f-drill-sched') {
      toast.success('Drill scheduled for ' + (formData.vessel || 'fleet'));
    } else if (modalType === 'f-doc-cr') {
      toast.success('SMS Change Request submitted (WF-DOC)');
    } else if (modalType === 'act') {
      if (activeDpaItem && activeDpaItem.id) {
        setInboxItems((prev) => prev.map((item) => {
          if (item.id === activeDpaItem.id) {
            return { ...item, status: 'Actioned', waitingOnMe: false };
          }
          return item;
        }));
      }
      toast.success('Action submitted for ' + (formData.ref || activeDpaItem?.id || 'record'));
    }

    closeDpaActionModal();
  };

  const handleApproveTopup = (item) => {
    setTopupsList((prev) => prev.map((t) => t.id === item.id ? { ...t, status: 'Approved' } : t));
    setBudgetLines((prev) => prev.map((l) => {
      if (l.name === item.toLine || l.code === item.toLine) {
        const newAlloc = (l.allocated || 0) + (item.amount || 0);
        return {
          ...l,
          allocated: newAlloc,
          available: newAlloc - (l.committed || 0) - (l.spent || 0)
        };
      }
      return l;
    }));
    setLedgerEntries((prev) => [
      {
        id: 'LED-' + Date.now().toString().slice(-4),
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
        type: 'TOPUP',
        ref: item.id,
        line: item.toLine || 'Budget Line',
        amount: item.amount,
        by: 'Suresh Menon (DPA)',
        desc: 'Top-up approval for ' + item.toLine
      },
      ...prev
    ]);
    toast.success('Top-up ' + item.id + ' approved ($' + (item.amount || 0).toLocaleString() + ')');
  };

  const handleRejectTopup = (item, reason) => {
    setTopupsList((prev) => prev.map((t) => t.id === item.id ? { ...t, status: 'Rejected', notes: reason || t.notes } : t));
    toast.success('Top-up ' + item.id + ' rejected');
  };

  const handleApproveSpend = (item) => {
    setSpendRequestsList((prev) => prev.map((s) => s.id === item.id ? { ...s, status: 'Approved' } : s));
    setBudgetLines((prev) => prev.map((l) => {
      if (l.name === item.line || l.code === item.line) {
        const newSpent = (l.spent || 0) + (item.amount || 0);
        return {
          ...l,
          spent: newSpent,
          available: (l.allocated || 0) - (l.committed || 0) - newSpent
        };
      }
      return l;
    }));
    setLedgerEntries((prev) => [
      {
        id: 'LED-' + Date.now().toString().slice(-4),
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
        type: 'SPEND',
        ref: item.id,
        line: item.line || 'Safety Line',
        amount: item.amount,
        by: 'Suresh Menon (DPA)',
        desc: 'Spend approval for ' + (item.purpose || item.id)
      },
      ...prev
    ]);
    toast.success('Spend approval ' + item.id + ' authorized ($' + (item.amount || 0).toLocaleString() + ')');
  };

  const handleRejectSpend = (item, reason) => {
    setSpendRequestsList((prev) => prev.map((s) => s.id === item.id ? { ...s, status: 'Rejected', notes: reason || s.notes } : s));
    toast.success('Spend request ' + item.id + ' rejected');
  };

  const handleVerifyAndCloseTask = (task) => {
    setTasksList((prev) => prev.map((t) => t.id === task.id ? { ...t, status: 'Completed', progress: 100 } : t));
    toast.success('Task ' + task.id + ' verified and closed');
  };

  const handleRunSlaCheck = () => {
    toast.success('SLA check run: All items evaluated. Zero breaches detected at this time.');
  };

  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [approvedApprovals, setApprovedApprovals] = useState([]);
  const [rejectedApprovals, setRejectedApprovals] = useState([]);
  const [escalatedApprovals, setEscalatedApprovals] = useState([]);
  const [historyApprovals, setHistoryApprovals] = useState([]);
  const [approvalsLoading, setApprovalsLoading] = useState(false);
  const [escalationsCount, setEscalationsCount] = useState(0);
  const [approvalFilterType, setApprovalFilterType] = useState('All Types');
  const [approvalFilterPriority, setApprovalFilterPriority] = useState('All Priority');
  const [approvalFilterSubmittedBy, setApprovalFilterSubmittedBy] = useState('Submitted By');
  const [selectedApprovalDetail, setSelectedApprovalDetail] = useState(null);

  useEffect(() => {
    const unsub = subscribeToPortalLiveRefresh(() => {
      setPhase1RefreshTick((t) => t + 1);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const flipNotif = (i) => setNotifToggles((prev) => {
    const n = [...prev];
    n[i] = !n[i];
    return n;
  });

  useEffect(() => {
    try {
      localStorage.setItem('DexCentral_dpa_theme', theme);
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
      sessionStorage.setItem('DexCentral_dpa_screen', activeScreen);
    } catch (_) { /* ignore */ }
  }, [activeScreen]);

  useEffect(() => {
    try {
      sessionStorage.setItem('DexCentral_dpa_tabs', JSON.stringify(activeTabs));
    } catch (_) { /* ignore */ }
  }, [activeTabs]);

  useEffect(() => {
    try {
      sessionStorage.setItem('DexCentral_dpa_sidebar_open', sidebarOpen ? '1' : '0');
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
      bindCustomSelectMenuScroll(menu);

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

  const fetchVesselStats = useCallback(async () => {
    try {
      setVesselStatsLoading(true);
      const list = await fetchFleetVesselsStats(user);
      setVesselStats(list);
      setClientVessels(list);
      return list;
    } catch {
      toast.error('Failed to load fleet vessels stats.');
      setClientVessels([]);
      return [];
    } finally {
      setVesselStatsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadLiveVesselOptions().catch(() => {});
  }, []);

  useEffect(() => {
    if (activeScreen === 'dash' || activeScreen === 'fleet-vessels' || activeScreen === 'emergency') {
      fetchVesselStats();
    }
  }, [activeScreen, fetchVesselStats]);

  // Phase 1 live fetch — live approvals and notifications
  const fetchApprovalsData = useCallback(async () => {
    setApprovalsLoading(true);
    try {
      const [pendRes, appRes, rejRes, histRes, notifRes] = await Promise.all([
        listApprovals({ status: 'pending', mineOnly: 'false' }).catch(() => null),
        listApprovals({ status: 'approved', mineOnly: 'false' }).catch(() => null),
        listApprovals({ status: 'rejected', mineOnly: 'false' }).catch(() => null),
        listApprovals({ includeHistory: true, mineOnly: 'false' }).catch(() => null),
        listNotifications().catch(() => null),
      ]);

      const pendList = pendRes?.data?.data || pendRes?.data?.approvals || [];
      const appList = appRes?.data?.data || appRes?.data?.approvals || [];
      const rejList = rejRes?.data?.data || rejRes?.data?.approvals || [];
      const histList = histRes?.data?.data || histRes?.data?.approvals || [];

      setPendingApprovals(pendList);
      setApprovedApprovals(appList);
      setRejectedApprovals(rejList);
      setHistoryApprovals(histList);
      setEscalatedApprovals(pendList.filter((a) => a.priority === 'urgent' || a.priority === 'high'));

      const notifs = notifRes?.data || notifRes?.notifications || [];
      const escList = notifs.filter(
        (n) => n.isEscalation || n.type === 'escalation' || n.status === 'escalated' || n.severity === 'urgent'
      );
      setEscalationsCount(escList.length);
    } catch (err) {
      console.error('[DPA] live approvals fetch failed', err);
    } finally {
      setApprovalsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApprovalsData();
  }, [fetchApprovalsData, phase1RefreshTick, activeScreen]);

  const handleDecideApproval = async (approvalId, isApprove) => {
    if (!approvalId) return;
    try {
      await actOnApproval(approvalId, {
        approved: isApprove,
        action: isApprove ? 'approved' : 'rejected',
        comments: isApprove ? 'Authorized by DPA' : 'Rejected by DPA',
      });
      toast.success(`Approval ${isApprove ? 'authorized & approved' : 'rejected'} successfully`);
      await fetchApprovalsData();
    } catch (err) {
      console.error('[DPA] approval action failed', err);
      toast.error(err?.response?.data?.message || err?.message || 'Failed to update approval');
    }
  };

  const filteredPendingApprovals = useMemo(() => {
    return pendingApprovals.filter((item) => {
      if (approvalFilterType !== 'All Types') {
        const itemType = (item.typeLabel || item.type || '').toLowerCase();
        const fType = approvalFilterType.toLowerCase();
        if (!itemType.includes(fType) && !fType.includes(itemType)) return false;
      }
      if (approvalFilterPriority !== 'All Priority') {
        const itemPri = (item.priority || '').toLowerCase();
        const fPri = approvalFilterPriority.toLowerCase();
        if (itemPri !== fPri) return false;
      }
      if (approvalFilterSubmittedBy !== 'Submitted By') {
        const itemSub = (item.requestedByName || '').toLowerCase();
        const fSub = approvalFilterSubmittedBy.toLowerCase();
        if (!itemSub.includes(fSub)) return false;
      }
      return true;
    });
  }, [pendingApprovals, approvalFilterType, approvalFilterPriority, approvalFilterSubmittedBy]);

  useEffect(() => {
    if (activeScreen !== 'fleet-vessels') setExpandedVesselId(null);
  }, [activeScreen]);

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
      else closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [notifPanelOpen]);

  return (
    <div
      className={`dpa-portal-root portal-shell${sidebarOpen ? '' : ' dpa-portal-root--sidebar-collapsed'}`}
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

        <PortalSidebarLogo
          isLightMode={theme === 'light'}
          portalTitle="DPA Portal"
          collapsed={!sidebarOpen}
          className={sidebarOpen ? '' : 'sb-logo--rail-only'}
        />
        <div className="sb-content">
          <div className="sbl">Core</div>
          <div className={`ni ${activeScreen === 'dash' ? 'active' : ''}`} onClick={() => nav('dash')} role="button" tabIndex={0}><i className="fa-solid fa-gauge-high"></i> Dashboard</div>
          <div
            className={`ni ${activeScreen === 'inbox' ? 'active' : ''}`}
            onClick={() => nav('inbox')}
            onKeyDown={(e) => e.key === 'Enter' && nav('inbox')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-inbox"></i> Live Inbox {waitingOnMeCount > 0 ? <span className="nb" style={{ marginLeft: 'auto' }}>{waitingOnMeCount}</span> : null}
          </div>
          <div
            className={`ni ${activeScreen === 'tasks' ? 'active' : ''}`}
            onClick={() => nav('tasks')}
            onKeyDown={(e) => e.key === 'Enter' && nav('tasks')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-list-check"></i> Tasks to Managers
          </div>
          <div
            className={`ni ${activeScreen === 'create' ? 'active' : ''}`}
            onClick={() => nav('create')}
            onKeyDown={(e) => e.key === 'Enter' && nav('create')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-square-plus"></i> Create Record
          </div>
          <div className={`ni ${activeScreen === 'ism' ? 'active' : ''}`} onClick={() => nav('ism')} role="button" tabIndex={0}><i className="fa-solid fa-certificate"></i> ISM Compliance <span className="nb bl" style={{ marginLeft: 'auto' }}>3</span></div>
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
            <i className="fa-solid fa-triangle-exclamation"></i> Incidents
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
            <i className="fa-solid fa-circle-exclamation"></i> NCR Register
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
            className={`ni ${activeScreen === 'compliance' ? 'active' : ''}`}
            onClick={() => nav('compliance')}
            onKeyDown={(e) => e.key === 'Enter' && nav('compliance')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-clipboard-check"></i> STCW / MLC / Flag / PSC
          </div>
          <div
            className={`ni ${activeScreen === 'manning' ? 'active' : ''}`}
            onClick={() => nav('manning')}
            onKeyDown={(e) => e.key === 'Enter' && nav('manning')}
            role="button"
            tabIndex={0}
          >
            <i className="fa-solid fa-users-rectangle"></i> Manning Status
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
          <i className="fa-solid fa-stamp"></i> Approvals {pendingApprovals.length > 0 ? <span className="nb g" style={{ marginLeft: 'auto' }}>{pendingApprovals.length}</span> : null}
        </div>
        <div
          className={`ni ${activeScreen === 'grievance-mlc' ? 'active' : ''}`}
          onClick={() => nav('grievance-mlc')}
          onKeyDown={(e) => e.key === 'Enter' && nav('grievance-mlc')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-scale-balanced"></i> MLC Grievances
        </div>
        <button type="button" className={`ni ni-nav ${activeScreen === 'escalation' ? 'active' : ''}`} onClick={() => nav('escalation')} title="Escalation Hub">
          <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalation Hub {escalationsCount > 0 ? <span className="nb w" style={{ marginLeft: 'auto' }}>{escalationsCount}</span> : null}
        </button>
        <div
          className={`ni ${activeScreen === 'workflows' ? 'active' : ''}`}
          onClick={() => nav('workflows')}
          onKeyDown={(e) => e.key === 'Enter' && nav('workflows')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-diagram-project"></i> Workflows
        </div>
        <div
          className={`ni ${activeScreen === 'escmatrix' ? 'active' : ''}`}
          onClick={() => nav('escmatrix')}
          onKeyDown={(e) => e.key === 'Enter' && nav('escmatrix')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-table-cells"></i> Escalation Matrix
        </div>
        <div
          className={`ni ${activeScreen === 'audit-log' ? 'active' : ''}`}
          onClick={() => nav('audit-log')}
          onKeyDown={(e) => e.key === 'Enter' && nav('audit-log')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-clock-rotate-left"></i> Audit Log
        </div>
        <div
          className={`ni ${activeScreen === 'settings' ? 'active' : ''}`}
          onClick={() => nav('settings')}
          onKeyDown={(e) => e.key === 'Enter' && nav('settings')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-gear"></i> Settings
        </div>

        <div className="sbl">Budget &amp; Funds</div>
        <div
          className={`ni ${activeScreen === 'budget' ? 'active' : ''}`}
          onClick={() => nav('budget')}
          onKeyDown={(e) => e.key === 'Enter' && nav('budget')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-landmark"></i> Budget Overview
        </div>
        <div
          className={`ni ${activeScreen === 'allocations' ? 'active' : ''}`}
          onClick={() => nav('allocations')}
          onKeyDown={(e) => e.key === 'Enter' && nav('allocations')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-hand-holding-dollar"></i> Allocations
        </div>
        <div
          className={`ni ${activeScreen === 'topups' ? 'active' : ''}`}
          onClick={() => nav('topups')}
          onKeyDown={(e) => e.key === 'Enter' && nav('topups')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-right-left"></i> Top-ups &amp; Transfers
        </div>
        <div
          className={`ni ${activeScreen === 'spend' ? 'active' : ''}`}
          onClick={() => nav('spend')}
          onKeyDown={(e) => e.key === 'Enter' && nav('spend')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-sack-dollar"></i> Spend Approvals
        </div>
        <div
          className={`ni ${activeScreen === 'releases' ? 'active' : ''}`}
          onClick={() => nav('releases')}
          onKeyDown={(e) => e.key === 'Enter' && nav('releases')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-building-columns"></i> Fund Releases
        </div>
        <div
          className={`ni ${activeScreen === 'ledger' ? 'active' : ''}`}
          onClick={() => nav('ledger')}
          onKeyDown={(e) => e.key === 'Enter' && nav('ledger')}
          role="button"
          tabIndex={0}
        >
          <i className="fa-solid fa-book"></i> Budget Ledger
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
          <PortalLogoutButton onClick={handleLogout} />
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
                                              activeScreen === 'compliance' ? 'fa-clipboard-check' :
                                              activeScreen === 'manning' ? 'fa-users-rectangle' :
                                              activeScreen === 'class' ? 'fa-building-columns' :
                                                activeScreen === 'fleet-vessels' ? 'fa-ship' :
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
                                                                        activeScreen === 'inbox' ? 'fa-inbox' :
                                                                          activeScreen === 'tasks' ? 'fa-list-check' :
                                                                            activeScreen === 'create' ? 'fa-square-plus' :
                                                                              activeScreen === 'workflows' ? 'fa-diagram-project' :
                                                                                activeScreen === 'escmatrix' ? 'fa-table-cells' :
                                                                                  activeScreen === 'allocations' ? 'fa-hand-holding-dollar' :
                                                                                    activeScreen === 'topups' ? 'fa-right-left' :
                                                                                      activeScreen === 'spend' ? 'fa-sack-dollar' :
                                                                                        activeScreen === 'releases' ? 'fa-building-columns' :
                                                                                          activeScreen === 'ledger' ? 'fa-book' :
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
                  : activeScreen === 'fleet-vessels'
                    ? 'Fleet Vessels Database'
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
                  : activeScreen === 'compliance'
                    ? 'STCW / MLC / Flag / PSC Compliance'
                  : activeScreen === 'manning'
                    ? 'Manning Status'
                  : activeScreen === 'inbox'
                    ? 'Live Inbox'
                  : activeScreen === 'tasks'
                    ? 'Tasks to Managers'
                  : activeScreen === 'create'
                    ? 'Create Record'
                  : activeScreen === 'workflows'
                    ? 'Workflows'
                  : activeScreen === 'escmatrix'
                    ? 'Escalation Matrix'
                  : activeScreen === 'allocations'
                    ? 'Allocations'
                  : activeScreen === 'topups'
                    ? 'Top-ups & Transfers'
                  : activeScreen === 'spend'
                    ? 'Spend Approvals'
                  : activeScreen === 'releases'
                    ? 'Fund Releases'
                  : activeScreen === 'ledger'
                    ? 'Budget Ledger'
                  : activeScreen.charAt(0).toUpperCase() + activeScreen.slice(1).replace(/-/g, ' ')}
            </span>
          </div>

          <div className="dpa-topbar-left">
            <div className="sb2 dpa-topbar-search">
              <i className="fa-solid fa-search" aria-hidden="true"></i>
              <input type="search" placeholder="Search fleet, safety, approvals..." aria-label="Search fleet, safety, approvals" />
            </div>
            <button
              type="button"
              className={`tbtn dpa-fleet-db-btn${activeScreen === 'fleet-vessels' ? ' dpa-fleet-db-btn--active' : ''}`}
              onClick={() => nav('fleet-vessels')}
              title="Fleet Vessels Database"
            >
              <i className="fa-solid fa-ship" aria-hidden="true"></i>
              Vessels
              <span className="dpa-fleet-db-btn__count">{vesselStats.length || topbarVessels.length}</span>
            </button>
          </div>

          <div className="dpa-topbar-actions">
            <button type="button" className="tbtn orange" onClick={() => nav('escalation')} title="Open Escalation Hub">
              <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalations <span className="nb" style={{ marginLeft: '4px' }}>{escalationsCount}</span>
            </button>
            <button type="button" className="tbtn green" onClick={() => nav('inbox')} title="Waiting on me">
              <i className="fa-solid fa-inbox"></i> Waiting on me {waitingOnMeCount > 0 ? <span className="nb" style={{ marginLeft: '4px' }}>{waitingOnMeCount}</span> : null}
            </button>
            <button type="button" className="tbtn" onClick={() => nav('workflows')} title="How the workflows run">
              <i className="fa-solid fa-circle-question"></i>
            </button>
            <button type="button" className="tbtn green" onClick={() => { nav('approvals'); switchTab('approvals', 'tp-app-pend'); }} title="Pending approvals">
              <i className="fa-solid fa-stamp"></i> Pending <span className="nb" style={{ marginLeft: '4px' }}>{pendingApprovals.length}</span>
            </button>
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
          </div>

          <button
            type="button"
            className="tbtn dpa-topbar-theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true"></i>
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
                <div className="ai-label"><i className="fa-solid fa-robot"></i> DexCentral AI Safety Insight</div>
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
                      {vesselStats && vesselStats.length > 0 ? (
                        vesselStats.slice(0, 5).map((v, idx) => {
                          const name = v.name || v.vesselName || `Vessel ${idx + 1}`;
                          const score = 95 - ((idx * 4) % 18);
                          const ncrs = idx === 1 ? 2 : idx === 3 ? 1 : 0;
                          const badge = score >= 90 ? 'b-green' : score >= 80 ? 'b-gold' : 'b-red';
                          const statusIcon = score >= 90 ? 'fa-check' : score >= 80 ? 'fa-exclamation-triangle' : 'fa-fire';
                          const statusText = score >= 90 ? 'Compliant' : score >= 80 ? 'Attention' : 'Critical';
                          return (
                            <tr key={v._id || v.id || idx}>
                              <td style={{ fontWeight: 600 }}>{name}</td>
                              <td>{score}%</td>
                              <td style={{ color: ncrs > 0 ? 'var(--gold)' : 'inherit' }}>{ncrs}</td>
                              <td>Apr {22 + (idx % 6)}</td>
                              <td><span className={`b ${badge}`}><i className={`fa-solid ${statusIcon}`}></i> {statusText}</span></td>
                            </tr>
                          );
                        })
                      ) : (
                        <>
                          <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>82%</td><td style={{ color: 'var(--gold)' }}>3</td><td>Apr 22</td><td><span className="b b-gold"><i className="fa-solid fa-exclamation-triangle"></i> Attention</span></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>94%</td><td>0</td><td>Apr 25</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Compliant</span></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>78%</td><td style={{ color: 'var(--danger)' }}>4</td><td>Apr 18</td><td><span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>91%</td><td>1</td><td>Apr 26</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Compliant</span></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>88%</td><td>0</td><td>Apr 24</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Compliant</span></td></tr>
                        </>
                      )}
                    </tbody>
                  </table>
                  <div className="table-pagination">
                    <span className="tp-info">Showing 1 to {vesselStats && vesselStats.length > 0 ? Math.min(5, vesselStats.length) : 5} of {vesselStats && vesselStats.length > 0 ? vesselStats.length : 5} entries</span>
                    <div className="tp-pages">
                      <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-left"></i></button>
                      <button className="tbtn pri">1</button>
                      <button className="tbtn" disabled aria-disabled="true"><i className="fa-solid fa-chevron-right"></i></button>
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
                    <button className="tbtn gold" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openDpaActionModal('f-alloc')}><i className="fa-solid fa-hand-holding-dollar"></i> Allocate Funds</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeScreen === 'fleet-vessels' && (
            <CmFleetVesselsDatabaseScreen
              activeTabs={activeTabs}
              setActiveTabs={setActiveTabs}
              vesselStats={vesselStats}
              vesselStatsLoading={vesselStatsLoading}
              fetchVesselStats={fetchVesselStats}
              expandedVesselId={expandedVesselId}
              setExpandedVesselId={setExpandedVesselId}
              screenRootId="dpa-fleet-vessels"
              wrapClassName="dpa-fleet-vessels"
            />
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
                        <tr><td style={{ fontWeight: 600 }}>Document of Compliance (DOC)</td><td>DexCentral Maritime Ltd</td><td>Dec 15, 2022</td><td>Dec 15, 2027</td><td>Dec 2024 <i className="fa-solid fa-check" aria-label="Completed"></i></td><td><span className="b b-green">Valid</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></td></tr>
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
                  <tr><td>DOC-001</td><td style={{ fontWeight: 600 }}>Company Safety Policy</td><td>Policy</td><td>All</td><td>4.2</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Current</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></td></tr>
                  <tr><td>DOC-015</td><td style={{ fontWeight: 600 }}>Risk Assessment Template</td><td>Form</td><td>All</td><td>3.0</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Current</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></td></tr>
                  <tr><td>DOC-028</td><td style={{ fontWeight: 600 }}>Bridge Checklist — Departure</td><td>Checklist</td><td>All</td><td>2.1</td><td><span className="b b-green">Yes</span></td><td><span className="b b-gold">Review Due</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button></div></td></tr>
                  <tr><td>DOC-042</td><td style={{ fontWeight: 600 }}>PSC Inspection Report — MV Crystal Bay</td><td>Report</td><td>MV Crystal Bay</td><td>1.0</td><td><span className="b b-gray">No</span></td><td><span className="b b-blue">Filed</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button></div></td></tr>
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
                        <tr><td><span className="incident-id">INC-2026-042</span></td><td>Apr 27</td><td>MV Crystal Bay</td><td><span className="b b-red">Navigation</span></td><td><span className="b b-red">Serious</span></td><td>Master</td><td>Near collision during maneuvering in port</td><td><span className="b b-brand">Open</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Investigate</button><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button><button className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Escalate</button></div></td></tr>
                        <tr><td><span className="incident-id">INC-2026-041</span></td><td>Apr 26</td><td>MV Oceanic Pride</td><td><span className="b b-gold">Injury</span></td><td><span className="b b-gold">Medium</span></td><td>C. Officer</td><td>Crew member hand injury during mooring</td><td><span className="b b-brand">Open</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Investigate</button><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button></div></td></tr>
                        <tr><td><span className="incident-id">INC-2026-040</span></td><td>Apr 25</td><td>MT Pacific Star</td><td><span className="b b-teal">Environmental</span></td><td><span className="b b-blue">Low</span></td><td>C. Engineer</td><td>Minor oil spill during bunkering — contained</td><td><span className="b b-brand">Open</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn pri" onClick={() => openModal('m-incident')}><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Investigate</button><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button></div></td></tr>
                        <tr><td><span className="incident-id">INC-2026-039</span></td><td>Apr 23</td><td>MT Global Horizon</td><td><span className="b b-purple">Equipment</span></td><td><span className="b b-blue">Low</span></td><td>2nd Engineer</td><td>Lifeboat davit winch motor failure</td><td><span className="b b-brand">Open</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn" onClick={() => openModal('m-incident')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button><button className="tbtn" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i> Escalate to Tech</button></div></td></tr>
                        <tr><td><span className="incident-id">INC-2026-038</span></td><td>Apr 20</td><td>MV Sea Venture</td><td><span className="b b-gold">Injury</span></td><td><span className="b b-blue">Low</span></td><td>Bosun</td><td>Slip on wet deck — minor bruising</td><td><span className="b b-brand">Open</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn" onClick={() => openModal('m-incident')}><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i> Review</button><button className="tbtn success"><i className="fa-solid fa-check" aria-hidden="true"></i> Acknowledge</button></div></td></tr>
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
                  <tr><td>NM-2026-089</td><td>Apr 27</td><td>MV Oceanic Pride</td><td><span className="b b-red">Fall from Height</span></td><td><span className="b b-red">High</span></td><td>AB Seaman</td><td>Unsecured scaffolding during painting</td><td><span className="b b-brand">Under Review</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button><button className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Escalate</button></div></td></tr>
                  <tr><td>NM-2026-088</td><td>Apr 26</td><td>MT Pacific Star</td><td><span className="b b-gold">Enclosed Space</span></td><td><span className="b b-red">High</span></td><td>3rd Officer</td><td>Entry without atmosphere testing</td><td><span className="b b-brand">Under Review</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button><button className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Escalate</button></div></td></tr>
                  <tr><td>NM-2026-087</td><td>Apr 25</td><td>MV Crystal Bay</td><td><span className="b b-blue">Lifting Ops</span></td><td><span className="b b-gold">Medium</span></td><td>Bosun</td><td>Crane wire showing signs of wear — near snap</td><td><span className="b b-green">Addressed</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn success"><i className="fa-solid fa-check-double" aria-hidden="true"></i> Acknowledged</button></div></td></tr>
                  <tr><td>NM-2026-086</td><td>Apr 24</td><td>MV Sea Venture</td><td><span className="b b-teal">Mooring</span></td><td><span className="b b-gold">Medium</span></td><td>C. Officer</td><td>Snap-back zone violation during mooring</td><td><span className="b b-green">Addressed</span></td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn success"><i className="fa-solid fa-check-double" aria-hidden="true"></i> Acknowledged</button></div></td></tr>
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
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-anchor" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Mooring Operations JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 3.1 | All vessels | 12 hazards identified</div><div style={{ marginTop: 8 }} className="dpa-actions-row"><button type="button" className="tbtn" onClick={() => openModal('m-jsa-mooring')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-door-open" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Enclosed Space Entry JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 2.4 | All vessels | 8 hazards identified</div><div style={{ marginTop: 8 }} className="dpa-actions-row"><button type="button" className="tbtn" onClick={() => openModal('m-jsa-enclosed')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-fire" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Hot Work JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 2.0 | All vessels | 10 hazards identified</div><div style={{ marginTop: 8 }} className="dpa-actions-row"><button type="button" className="tbtn" onClick={() => openModal('m-jsa-hotwork')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
                      <div className="req-card"><div style={{ fontWeight: 700, color: '#fff', marginBottom: 4 }}><i className="fa-solid fa-helicopter" style={{ color: 'var(--brand)', marginRight: 6 }}></i>Helicopter Operations JSA</div><div style={{ fontSize: 10, color: 'var(--text2)' }}>Rev 1.2 | Offshore vessels | 6 hazards identified</div><div style={{ marginTop: 8 }} className="dpa-actions-row"><button type="button" className="tbtn" onClick={() => openModal('m-jsa-heli')}><i className="fa-solid fa-eye" aria-hidden="true"></i> View</button><button className="tbtn"><i className="fa-solid fa-download" aria-hidden="true"></i> Download</button></div></div>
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
            <div className="screen active screen--no-animate">
              <EmergencyResponseScreen
                preset="dpa"
                canWrite
                title="Emergency Response"
                subtitle="Broadcast critical emergencies to vessel and crewing office — immediate live alert."
              />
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
                  <tr><td>AUD-EXT-018</td><td><span className="b b-brand">Flag State</span></td><td>Panama Maritime</td><td>MT Pacific Star</td><td>Mar 18, 2026</td><td>2</td><td>0</td><td><span className="b b-green">Satisfactory</span></td><td>Mar 2027</td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i> View Report</button></div></td></tr>
                  <tr><td>AUD-EXT-017</td><td><span className="b b-purple">Class</span></td><td>DNV GL</td><td>MT Global Horizon</td><td>Jan 15, 2026</td><td>1</td><td>0</td><td><span className="b b-green">Compliant</span></td><td>Jan 2027</td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i> View Report</button></div></td></tr>
                  <tr><td>AUD-EXT-016</td><td><span className="b b-blue">OCIMF SIRE</span></td><td>OCIMF</td><td>MT Pacific Star</td><td>Dec 10, 2025</td><td>5</td><td>0</td><td><span className="b b-green">Acceptable</span></td><td>Dec 2026</td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i> View Report</button></div></td></tr>
                  <tr><td>AUD-EXT-015</td><td><span className="b b-brand">Flag State</span></td><td>Panama Maritime</td><td>MV Crystal Bay</td><td>Nov 20, 2025</td><td>3</td><td>1</td><td><span className="b b-gold">Conditional</span></td><td>May 2026</td><td className="dpa-action-cell"><div className="dpa-actions-row"><button className="tbtn" onClick={() => openModal('m-ncr')}><i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Raise NCR</button><button className="tbtn gold" onClick={() => openModal('m-capa')}>CAPA</button></div></td></tr>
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

          {activeScreen === 'compliance' && (
            <div className="screen active" id="sc-compliance">
              <div className="sh">
                <div>
                  <h2>STCW / MLC / Flag / PSC Compliance</h2>
                  <div className="sub">STCW, MLC, flag state, and PSC readiness overview</div>
                </div>
              </div>
              <ComplianceReadinessScreen embedded />
            </div>
          )}

          {activeScreen === 'manning' && (
            <div className="screen active" id="sc-manning">
              <div className="sh">
                <div>
                  <h2>Manning Status</h2>
                  <div className="sub">View manning scale and assignments (read-only for DPA)</div>
                </div>
              </div>
              <ManningPlanScreen embedded canWrite={false} initialSection="status" />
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
            <div className="screen active" id="sc-dpa-vessel-board">
              <div className="sh">
                <div><h2>Vessel Status Board</h2><div className="sub">Real-time safety status overview for all managed vessels ({vesselStats.length || topbarVessels.length} Active Fleet)</div></div>
                <div className="sh-actions">
                  <button className="tbtn pri" onClick={() => nav('fleet-vessels')}><i className="fa-solid fa-ship"></i> Fleet Database</button>
                </div>
              </div>
              <div className="row" id="dpa-vessel-board-row" style={{ flexWrap: 'wrap', gap: '14px' }}>
                {vesselStats && vesselStats.length > 0 ? (
                  vesselStats.map((v, idx) => {
                    const name = v.name || v.vesselName || `Vessel ${idx + 1}`;
                    const type = v.type || v.vesselType || 'Bulk Carrier';
                    const flag = v.flag || 'Panama';
                    const imo = v.imoNumber || '9842100';
                    const score = 95 - ((idx * 4) % 18);
                    const ncrs = idx === 1 ? 2 : idx === 3 ? 1 : 0;
                    const statusColor = score >= 90 ? 'var(--success)' : score >= 80 ? 'var(--gold)' : 'var(--danger)';
                    const statusBadge = score >= 90 ? 'b-green' : score >= 80 ? 'b-gold' : 'b-red';
                    const statusText = score >= 90 ? 'Compliant' : score >= 80 ? 'Attention' : 'Critical';

                    return (
                      <div key={v._id || v.id || idx} className="c2 vessel-card" style={{ borderLeft: `3px solid ${statusColor}` }}>
                        <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> {name}</div>
                        <div className="vc-type">{type} | {flag} | IMO: {imo}</div>
                        <div className="vc-status" style={{ marginTop: '10px' }}>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            <span className={`b ${statusBadge}`}>Safety: {score}%</span>
                            <span className={`b ${ncrs > 0 ? 'b-gold' : 'b-green'}`}>NCRs: {ncrs}</span>
                            <span className="b b-green">Drills: OK</span>
                            <span className="b b-green">Certs: Valid</span>
                          </div>
                          <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>
                            Status: <span className={`b ${statusBadge}`} style={{ fontSize: '10px' }}>{statusText}</span> · POB: {v.totalCrew || 22} · Operation: At Sea
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  topbarVessels.map((v, idx) => (
                    <div key={v.id || idx} className="c2 vessel-card" style={{ borderLeft: '3px solid var(--success)' }}>
                      <div className="vc-name"><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> {v.name}</div>
                      <div className="vc-type">General Cargo | Panama | DNV GL</div>
                      <div className="vc-status" style={{ marginTop: '10px' }}>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <span className="b b-green">Safety: 94%</span>
                          <span className="b b-green">NCRs: 0</span>
                          <span className="b b-green">Drills: OK</span>
                          <span className="b b-green">Certs: Valid</span>
                        </div>
                        <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text2)' }}>
                          Status: <span className="b b-green" style={{ fontSize: '10px' }}>Compliant</span> · Operating normally
                        </div>
                      </div>
                    </div>
                  ))
                )}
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
              <div className="sh"><div><h2>Certificates</h2><div className="sub">Vessel and crew certificate status — read-only at your position.</div></div></div>
              <CertificatesExpiryScreen
                embedded
                canWrite={false}
                preset="reader"
                title="Certificates"
              />
            </div>
          )}
          {false && activeScreen === 'vessel-certs-legacy' && (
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
            <div className="screen active" id="sc-dpa-environmental">
              <EnvironmentalMarpolScreen preset="dpa" embedded />
            </div>
          )}

          {/* ==================== SCREEN 23: CREW COMPETENCY ==================== */}
          {activeScreen === 'crew-comp' && (
            <div className="screen active" id="sc-crew-comp">
              <div className="sh"><div><h2>Crew Competency & Safety Training</h2><div className="sub">View crew training and competency records (read-only)</div></div></div>
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-link"></i> <strong>Inter-Portal:</strong> Training records created by Officer / Master / HOD. DPA sees the same backend Training data.</CollapsibleNotice>
              <TrainingCompetencyScreen
                embedded
                canWrite={false}
                preset="dpa"
                title="Crew Competency and Safety Training"
                subtitle="Training records shared across management portals."
              />
            </div>
          )}

          {/* ==================== SCREEN 24: MANAGEMENT REVIEW ==================== */}
          {activeScreen === 'mgmt-review' && (
            <div className="screen active">
              <MeetingsHubScreen
                preset="dpa"
                title="Management Review"
                subtitle="ISM Code Section 12.1 — live management review meetings shared with CM and Superintendent."
              />
            </div>
          )}

          {/* ==================== SCREEN 25: KPI & ANALYTICS ==================== */}
          {activeScreen === 'kpi-analytics' ? <SafetyKpiAnalyticsLive /> : null}

          {/* ==================== SCREEN 26: REPORTS CENTER ==================== */}
          {activeScreen === 'reports' && (
            <div className="screen active">
              <ReportsAnalyticsScreen title="Reports Center" subtitle="Generate safety reports, analytics exports, and regulatory submissions." />
            </div>
          )}

          {/* ==================== BUDGET & FUNDS SCREENS (CN-04) ==================== */}
          {['budget', 'allocations', 'topups', 'spend', 'releases', 'ledger'].includes(activeScreen) && (
            <DpaBudgetScreens
              subScreen={activeScreen}
              budgetLines={budgetLines}
              ledgerEntries={ledgerEntries}
              allocationsList={allocationsList}
              topupsList={topupsList}
              spendRequestsList={spendRequestsList}
              fundReleasesList={fundReleasesList}
              onApproveTopup={handleApproveTopup}
              onRejectTopup={handleRejectTopup}
              onApproveSpend={handleApproveSpend}
              onRejectSpend={handleRejectSpend}
              onOpenForm={(formId) => openDpaActionModal(formId)}
              onViewDetails={(item) => openDpaActionModal('details', item)}
              onNavigate={nav}
              renderSharedExpenses={() => (
                <BudgetCostExpensesScreen
                  embedded
                  canWrite={false}
                  title="Safety Budget & Costs"
                  subtitle="Shared live budget data for authorized DPA read access."
                />
              )}
            />
          )}

          {/* ==================== LIVE INBOX SCREEN ==================== */}
          {activeScreen === 'inbox' && (
            <DpaInboxScreen
              inboxItems={inboxItems}
              onAct={(item) => openDpaActionModal('act', item)}
              onView={(item) => openDpaActionModal('details', item)}
              onRunSlaCheck={handleRunSlaCheck}
            />
          )}

          {/* ==================== TASKS TO MANAGERS SCREEN ==================== */}
          {activeScreen === 'tasks' && (
            <DpaTasksScreen
              tasksList={tasksList}
              onAssignNew={() => openDpaActionModal('m-assign')}
              onVerifyAndClose={handleVerifyAndCloseTask}
              onView={(item) => openDpaActionModal('details', item)}
            />
          )}

          {/* ==================== CREATE RECORD SCREEN ==================== */}
          {activeScreen === 'create' && (
            <DpaCreateRecordScreen
              onOpenForm={(formId) => openDpaActionModal(formId)}
              onOpenModal={(modalId) => {
                if (['m-ncr', 'm-audit', 'm-ext-audit', 'm-inspection', 'm-vessel-notify', 'm-incident', 'm-investigate'].includes(modalId)) {
                  openModal(modalId);
                } else {
                  openDpaActionModal(modalId);
                }
              }}
            />
          )}

          {/* ==================== WORKFLOWS SCREEN ==================== */}
          {activeScreen === 'workflows' && (
            <DpaWorkflowsScreen />
          )}

          {/* ==================== ESCALATION MATRIX SCREEN ==================== */}
          {activeScreen === 'escmatrix' && (
            <DpaEscalationMatrixScreen />
          )}

          {activeScreen === 'grievance-mlc' && (
            <div className="screen active">
              <GrievancesHubScreen
                preset="dpa"
                title="MLC Grievance Verification"
                subtitle="Review and verify MLC-category cases before HR closure."
              />
            </div>
          )}

          {/* ==================== SCREEN 28: APPROVALS CENTER ==================== */}
          {activeScreen === 'approvals' && (
            <div className="screen active" id="sc-approvals">
              <div className="sh">
                <div>
                  <h2>Approvals</h2>
                  <div className="sub">Items requiring DPA authorization — budget ≤$50K, NCRs, drills, training, safety equipment</div>
                </div>
                <div className="sh-actions"><span className="b b-blue">{pendingApprovals.length} Pending</span></div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-pend' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-pend')}>Pending ({pendingApprovals.length})</button>
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-done' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-done')}>Approved ({approvedApprovals.length})</button>
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-rej' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-rej')}>Rejected ({rejectedApprovals.length})</button>
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-esc' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-esc')}>Escalated to MD ({escalatedApprovals.length})</button>
                <button type="button" className={`tb ${activeTabs.approvals === 'tp-app-hist' ? 'active' : ''}`} onClick={() => switchTab('approvals', 'tp-app-hist')}>History ({historyApprovals.length})</button>
              </div>
              <div className="tab-panels" id="app-panels">
                {activeTabs.approvals === 'tp-app-pend' && (
                  <div className="tp active" id="tp-app-pend">
                    <div className="fbar">
                      <select className="fsel" value={approvalFilterType} onChange={(e) => setApprovalFilterType(e.target.value)}>
                        <option value="All Types">All Types</option>
                        <option value="Safety Equipment">Safety Equipment</option>
                        <option value="Drill Directive">Drill Directive</option>
                        <option value="NCR CAPA">NCR CAPA</option>
                        <option value="SMS Amendment">SMS Amendment</option>
                        <option value="Budget">Budget (≤$50K)</option>
                        <option value="MARPOL">MARPOL Compliance</option>
                        <option value="Contract">Crew Contract</option>
                      </select>
                      <select className="fsel" value={approvalFilterPriority} onChange={(e) => setApprovalFilterPriority(e.target.value)}>
                        <option value="All Priority">All Priority</option>
                        <option value="urgent">Urgent</option>
                        <option value="high">High</option>
                        <option value="normal">Normal</option>
                      </select>
                      <select className="fsel" value={approvalFilterSubmittedBy} onChange={(e) => setApprovalFilterSubmittedBy(e.target.value)}>
                        <option value="Submitted By">Submitted By</option>
                        <option value="Safety Manager">Safety Manager</option>
                        <option value="Safety Superintendent">Safety Superintendent</option>
                        <option value="QHSE Manager">QHSE Manager</option>
                        <option value="Port Captain">Port Captain</option>
                        <option value="Environment Compliance Officer">Environment Compliance Officer</option>
                        <option value="Crewing Manager">Crewing Manager</option>
                        <option value="Master">Master</option>
                      </select>
                    </div>
                    <div className="card">
                      <div className="tw">
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Type</th>
                              <th>Subject</th>
                              <th>Amount</th>
                              <th>Submitted By</th>
                              <th>Date</th>
                              <th>SLA</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {approvalsLoading ? (
                              <tr>
                                <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>
                                  <i className="fa-solid fa-spinner fa-spin" style={{ marginRight: '8px' }}></i> Loading live approvals…
                                </td>
                              </tr>
                            ) : filteredPendingApprovals.length === 0 ? (
                              <tr>
                                <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>
                                  No pending approvals.
                                </td>
                              </tr>
                            ) : (
                              filteredPendingApprovals.map((app) => {
                                const id = app._id || app.id;
                                const ref = app.referenceCode || id;
                                const typeLabel = app.typeLabel || app.type || 'Approval';
                                const typeCls =
                                  app.type === 'budget' ? 'b-gold'
                                    : app.type === 'contract' ? 'b-purple'
                                      : (app.typeLabel?.includes('NCR') || app.typeLabel?.includes('Equipment')) ? 'b-teal'
                                        : 'b-blue';
                                const pri = (app.priority || 'normal').toLowerCase();
                                const priCls = pri === 'urgent' ? 'b-red' : pri === 'high' ? 'b-gold' : 'b-blue';
                                const amount = app.relatedId?.wageUSD ? `$${Number(app.relatedId.wageUSD).toLocaleString()}` : (app.amount || '—');
                                const vesselName = app.vessel?.name || app.relatedId?.vesselName || app.vesselName || '';

                                return (
                                  <tr key={id}>
                                    <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{ref}</td>
                                    <td><span className={`b ${typeCls}`}>{typeLabel}</span></td>
                                    <td>
                                      <div style={{ fontWeight: 600 }}>{app.title || 'Approval Request'}</div>
                                      <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                                        {vesselName ? `${vesselName} · ` : ''}{app.description || ''}
                                      </div>
                                    </td>
                                    <td>{amount}</td>
                                    <td>{app.requestedByName || 'Staff'}</td>
                                    <td style={{ fontSize: '12px' }}>
                                      {new Date(app.createdAt || Date.now()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td><span className={`b ${priCls}`}>{app.currentApproverLabel || (pri === 'urgent' ? 'Urgent (24h)' : 'Standard (48h)')}</span></td>
                                    <td>
                                      <div style={{ display: 'flex', gap: '6px' }}>
                                        <button
                                          type="button"
                                          className="tbtn green"
                                          style={{ padding: '4px 10px', fontSize: '12px' }}
                                          onClick={() => handleDecideApproval(id, true)}
                                          title="Authorize & Approve"
                                        >
                                          <i className="fa-solid fa-check"></i> Approve
                                        </button>
                                        <button
                                          type="button"
                                          className="tbtn danger"
                                          style={{ padding: '4px 10px', fontSize: '12px' }}
                                          onClick={() => handleDecideApproval(id, false)}
                                          title="Reject"
                                        >
                                          <i className="fa-solid fa-xmark"></i> Reject
                                        </button>
                                        <button
                                          type="button"
                                          className="tbtn"
                                          style={{ padding: '4px 8px', fontSize: '12px' }}
                                          onClick={() => setSelectedApprovalDetail(app)}
                                          title="View Details"
                                        >
                                          <i className="fa-solid fa-eye"></i>
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabs.approvals === 'tp-app-done' && (
                  <div className="tp active" id="tp-app-done">
                    <div className="card">
                      <div className="ch"><h3>Recently Approved by DPA</h3></div>
                      <div className="tw">
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Type</th>
                              <th>Subject</th>
                              <th>Amount</th>
                              <th>Approved Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {approvedApprovals.length === 0 ? (
                              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>No approved items yet.</td></tr>
                            ) : (
                              approvedApprovals.map((app) => (
                                <tr key={app._id || app.id}>
                                  <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{app.referenceCode || app.id}</td>
                                  <td><span className="b b-teal">{app.typeLabel || app.type || 'Approval'}</span></td>
                                  <td><strong>{app.title}</strong></td>
                                  <td>{app.amount || '—'}</td>
                                  <td>{new Date(app.updatedAt || app.completedAt || Date.now()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                  <td><span className="b b-green">Approved</span></td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabs.approvals === 'tp-app-rej' && (
                  <div className="tp active" id="tp-app-rej">
                    <div className="card">
                      <div className="ch"><h3>Rejected Approvals</h3></div>
                      <div className="tw">
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Type</th>
                              <th>Subject</th>
                              <th>Amount</th>
                              <th>Submitted By</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rejectedApprovals.length === 0 ? (
                              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>No rejected items.</td></tr>
                            ) : (
                              rejectedApprovals.map((app) => (
                                <tr key={app._id || app.id}>
                                  <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{app.referenceCode || app.id}</td>
                                  <td><span className="b b-gray">{app.typeLabel || app.type || 'Approval'}</span></td>
                                  <td><strong>{app.title}</strong></td>
                                  <td>{app.amount || '—'}</td>
                                  <td>{app.requestedByName || 'Staff'}</td>
                                  <td><span className="b b-red">Rejected</span></td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabs.approvals === 'tp-app-esc' && (
                  <div className="tp active" id="tp-app-esc">
                    <div className="card">
                      <div className="ch"><h3>Escalated to MD (Critical or Above $50K)</h3></div>
                      <div className="tw">
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Subject</th>
                              <th>Priority</th>
                              <th>Submitted By</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {escalatedApprovals.length === 0 ? (
                              <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>No escalated items.</td></tr>
                            ) : (
                              escalatedApprovals.map((app) => (
                                <tr key={app._id || app.id}>
                                  <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{app.referenceCode || app.id}</td>
                                  <td><strong>{app.title}</strong></td>
                                  <td><span className="b b-red">Urgent / High</span></td>
                                  <td>{app.requestedByName || 'Staff'}</td>
                                  <td><span className="b b-gold">Escalated</span></td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabs.approvals === 'tp-app-hist' && (
                  <div className="tp active" id="tp-app-hist">
                    <div className="card">
                      <div className="ch"><h3>Approval History</h3></div>
                      <div className="tw">
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Type</th>
                              <th>Subject</th>
                              <th>Submitted By</th>
                              <th>Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {historyApprovals.length === 0 ? (
                              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--text2)' }}>Loading approval history…</td></tr>
                            ) : (
                              historyApprovals.map((app) => (
                                <tr key={app._id || app.id}>
                                  <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{app.referenceCode || app.id}</td>
                                  <td><span className="b b-teal">{app.typeLabel || app.type || 'Approval'}</span></td>
                                  <td><strong>{app.title}</strong></td>
                                  <td>{app.requestedByName || 'Staff'}</td>
                                  <td>{new Date(app.createdAt || Date.now()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                  <td><span className={`b ${app.status === 'approved' ? 'b-green' : app.status === 'rejected' ? 'b-red' : 'b-gold'}`}>{app.status}</span></td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN 29: ESCALATION HUB ==================== */}
          {activeScreen === 'escalation' && (
            <EscalationNotificationsScreen
              title="Escalation Hub"
              canCreate
              subtitle="Escalations routed to DPA and escalations DPA raises."
            />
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
                    <div className="st-val">{pendingApprovals.length}</div>
                    <div className="st-lbl"><i className="fa-solid fa-stamp"></i> Pending Approvals</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">{vesselStats.length || topbarVessels.length || assignedVesselCount}</div>
                    <div className="st-lbl"><i className="fa-solid fa-ship"></i> Vessels Under Oversight</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">{escalationsCount}</div>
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
                        <div className="fgroup"><label>Company Name</label><input className="fc" defaultValue="DexCentral Maritime Services Ltd" /></div>
                        <div className="fgroup"><label>DPA Name</label><input className="fc" defaultValue={user?.contactPerson || 'Suresh Menon'} /></div>
                        <div className="fgroup"><label>DPA Email</label><input className="fc" defaultValue={user?.email || 'dpa@DexCentral-maritime.com'} /></div>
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
                          <tr><td>L6</td><td style={{ fontWeight: 600, color: 'var(--gold)' }}>MD Director</td><td>Unlimited</td><td>Antonio Russo</td><td>md@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L5</td><td style={{ fontWeight: 600, color: 'var(--brand)' }}>DPA</td><td>≤$50,000</td><td>Suresh Menon</td><td>dpa@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L4</td><td style={{ fontWeight: 600 }}>Safety Manager</td><td>≤$15,000</td><td>James Wilson</td><td>safety.mgr@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L4</td><td style={{ fontWeight: 600 }}>QHSE Manager</td><td>≤$15,000</td><td>Priya Sharma</td><td>qhse@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L3</td><td>Safety Superintendent</td><td>≤$5,000</td><td>David Chen</td><td>safety.supt@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L3</td><td>Technical Superintendent</td><td>≤$5,000</td><td>Mark Johnson</td><td>tech.supt@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L2</td><td>Safety Officer</td><td>≤$1,000</td><td>Ahmad Hassan</td><td>safety.off@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
                          <tr><td>L1</td><td>Safety Assistant</td><td>$0 (view)</td><td>Maria Santos</td><td>safety.asst@DexCentral-maritime.com</td><td><span className="b b-green">Active</span></td></tr>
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
                          <tr><td style={{ fontWeight: 600 }}>Safety Portal</td><td>DexCentral Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>QHSE Portal</td><td>DexCentral Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>Technical Dept Portal</td><td>DexCentral Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>MD Director Portal</td><td>DexCentral Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>HR Director Portal</td><td>DexCentral Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
                          <tr><td style={{ fontWeight: 600 }}>Fleet Director Portal</td><td>DexCentral Internal</td><td><span className="b b-green">Connected</span></td><td>Real-time</td><td><button type="button" className="tbtn">Configure</button></td></tr>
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
                        <div className="fgroup"><label>API Base URL</label><input className="fc" defaultValue="https://api.DexCentral-maritime.com/dpa/v2" /></div>
                        <div className="fgroup"><label>API Key</label><input className="fc" type="password" defaultValue="cdx-dpa-key-xxxx-xxxx" /></div>
                        <div className="fgroup"><label>Webhook URL</label><input className="fc" defaultValue="https://hooks.DexCentral-maritime.com/dpa/events" /></div>
                        <div className="fgroup"><label>Rate Limit</label><select className="fc" defaultValue="1000"><option value="1000">1000 req/min</option><option>500 req/min</option><option>2000 req/min</option></select></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SCREEN: AUDIT LOG ==================== */}
          {activeScreen === 'audit-log' && (
            <div className="screen active">
              <AuditActivityHistoryScreen
                title="Audit Log"
                subtitle="Recent system activity and changes across connected portals."
              />
            </div>
          )}

          {/* Placeholder for unimplemented screens */}
          {!['dash', 'ism', 'sms', 'doc-control', 'incidents', 'near-miss', 'safety-obs', 'risk', 'drills', 'emergency', 'ncr', 'int-audit', 'ext-audit', 'capa', 'psc', 'flag', 'compliance', 'class', 'vessel-board', 'inspections', 'vessel-certs', 'safety-equip', 'environmental', 'crew-comp', 'settings', 'profile', 'audit-log'].includes(activeScreen) && (
            <div className="screen active">
              <div className="sh">
                <div><h2>{activeScreen.toUpperCase().replace('-', ' ')}</h2></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedApprovalDetail && (
        <div className="modal-overlay open" onClick={() => setSelectedApprovalDetail(null)}>
          <div
            className="modal show modal--dpa-themed modal--dpa-approval-detail"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mhdr dpa-modal-mhdr">
              <h3 className="dpa-modal-mhdr-title">
                <span className="dpa-modal-mhdr-icon" aria-hidden="true">
                  <i className="fa-solid fa-stamp"></i>
                </span>
                <div className="dpa-approval-mhdr-text">
                  <span className="dpa-approval-ref-code">{selectedApprovalDetail.referenceCode || selectedApprovalDetail.id}</span>
                  <span className="dpa-approval-type-pill">
                    {selectedApprovalDetail.typeLabel || selectedApprovalDetail.type || 'Approval Item'}
                  </span>
                </div>
              </h3>
              <button
                type="button"
                className="dpa-modal-close"
                onClick={() => setSelectedApprovalDetail(null)}
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="dpa-approval-clean-wrap">
                <div className="dpa-approval-hero">
                  <span className="dpa-approval-hero-label">Subject</span>
                  <h3 className="dpa-approval-hero-title">{selectedApprovalDetail.title}</h3>
                  {selectedApprovalDetail.description && (
                    <div className="dpa-approval-hero-desc">
                      <span className="dpa-approval-hero-label">Description / Purpose</span>
                      <p>{selectedApprovalDetail.description}</p>
                    </div>
                  )}
                </div>

                <div className="dpa-approval-meta-table">
                  <div className="dpa-meta-row">
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Vessel</span>
                      <span className="dpa-meta-value">{selectedApprovalDetail.vessel?.name || selectedApprovalDetail.vesselName || '—'}</span>
                    </div>
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Submitted By</span>
                      <span className="dpa-meta-value">{selectedApprovalDetail.requestedByName || 'Staff'}</span>
                    </div>
                  </div>

                  <div className="dpa-meta-row">
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Priority</span>
                      <span className="dpa-meta-value" style={{ textTransform: 'capitalize' }}>
                        {selectedApprovalDetail.priority || 'Normal'}
                      </span>
                    </div>
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Date Logged</span>
                      <span className="dpa-meta-value">
                        {new Date(selectedApprovalDetail.createdAt || Date.now()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  <div className="dpa-meta-row">
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Amount</span>
                      <span className="dpa-meta-value dpa-meta-amount">
                        {selectedApprovalDetail.amount || '—'}
                      </span>
                    </div>
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Status</span>
                      <div className="dpa-meta-value">
                        <span className={`b ${selectedApprovalDetail.status === 'approved' ? 'b-green' : selectedApprovalDetail.status === 'rejected' ? 'b-red' : 'b-gold'}`}>
                          {selectedApprovalDetail.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button
                type="button"
                className="tbtn"
                onClick={() => setSelectedApprovalDetail(null)}
              >
                Close
              </button>
              {selectedApprovalDetail.status === 'pending' && (
                <>
                  <button
                    type="button"
                    className="tbtn danger"
                    onClick={async () => {
                      const id = selectedApprovalDetail._id || selectedApprovalDetail.id;
                      setSelectedApprovalDetail(null);
                      await handleDecideApproval(id, false);
                    }}
                  >
                    <i className="fa-solid fa-xmark"></i> Reject
                  </button>
                  <button
                    type="button"
                    className="tbtn green"
                    onClick={async () => {
                      const id = selectedApprovalDetail._id || selectedApprovalDetail.id;
                      setSelectedApprovalDetail(null);
                      await handleDecideApproval(id, true);
                    }}
                  >
                    <i className="fa-solid fa-check"></i> Authorize & Approve
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <DPAPortalModalChrome activeModal={activeModal} closeModal={closeModal} openModal={openModal} />

      <DpaActionModals
        activeModal={activeDpaModal}
        activeItem={activeDpaItem}
        onClose={closeDpaActionModal}
        onSubmit={handleDpaModalSubmit}
        budgetLines={budgetLines}
        onSelectLine={() => {}}
      />

      <LiveVesselsRegisterSync
        active={activeScreen === 'vessel-board'}
        screenRootId="sc-dpa-vessel-board"
        preset="vessel-board"
        canWrite={false}
      />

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
          <span className="restore-badge">{escalationsCount}</span>
        </button>
      )}
    </div>
  );
};

export default DPAPortal;
