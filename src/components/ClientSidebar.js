import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import { useNotifications } from '../contexts/NotificationContext';
import { getPortalLabel } from '../constants/clientLoginPortals';
import toast from 'react-hot-toast';
import {
  Home,
  Users,
  Search,
  FileText,
  Bell,
  Settings,
  User,
  LogOut,
  Menu,
  Ship,
  Eye,
  Download,
  Filter,
  Calendar,
  MessageSquare,
  Plane,
  Upload,
  X,
  DollarSign,
  ChevronDown,
  Monitor,
  Unlock,
  MapPin,
  ShieldCheck,
  LayoutDashboard,
  Package
} from 'lucide-react';

const MAIL_INBOX_PLACEHOLDER_PATH = '__coming_soon_mail__';

const ClientSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});

  let unreadCount = 0;
  try {
    const notifications = useNotifications();
    unreadCount = notifications.unreadCount || 0;
  } catch (e) {
    // Notifications context not available
  }

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleProfileClick = () => {
    if (isMobile || window.innerWidth < 1024) setSidebarOpen(false);
    navigate('/client/profile');
  };

  // Stable sidebar toggle handler
  const handleSidebarToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSidebarOpen(prev => !prev);
  };

  // Client permissions (from Edit Client). Default true if undefined for backward compatibility.
  const hasPayrollView = user?.permissions?.payrollView !== undefined ? user.permissions.payrollView : true;
  const hasAssignmentView = user?.permissions?.assignmentView !== undefined ? user.permissions.assignmentView : true;
  const hasMaintenanceDashboardView = user?.permissions?.maintenanceDashboardView !== undefined ? user.permissions.maintenanceDashboardView : true;
  const hasDownloadReports = user?.permissions?.downloadReports !== undefined ? user.permissions.downloadReports : true;
  const persistedStaffMode = typeof window !== 'undefined' && localStorage.getItem('staffPortalMode') === '1';
  const isStaffPortal = Boolean(user?.isStaff) || persistedStaffMode;
  const assignedVessels = Array.isArray(user?.assignedVessels) ? user.assignedVessels : [];
  const activeStaffVesselId = typeof window !== 'undefined' ? (localStorage.getItem('staffActiveVesselId') || '') : '';
  const activeStaffVessel = assignedVessels.find((v) => String(v?._id || '') === String(activeStaffVesselId || ''));
  const primaryAssignedVessel = activeStaffVessel || assignedVessels[0] || null;
  const persistedStaffVesselName = typeof window !== 'undefined' ? (localStorage.getItem('staffPrimaryVesselName') || '') : '';
  const effectiveAssignedVesselName = primaryAssignedVessel?.name || persistedStaffVesselName || '';
  const sidebarTitle = isStaffPortal
    ? (effectiveAssignedVesselName || 'Assigned Vessel')
    : 'Client Portal';
  const sidebarSubtitle = isStaffPortal
    ? 'Assigned Vessel Access'
    : 'CFM Services';
  const displayName = user?.staffName || user?.fullName || user?.companyName || 'Client';
  const displayRole = user?.loginPortal
    ? `${getPortalLabel(user.loginPortal)} Login`
    : (user?.staffDesignation || user?.designation || (user?.isStaff ? 'Staff Account' : 'Client Account'));

  const normalizeDesignation = (text) =>
    String(text || '')
      .toLowerCase()
      .trim()
      .replace(/[_-]/g, ' ')
      .replace(/\s+/g, ' ');

  const staffMenuByDesignation = () => {
    const d = normalizeDesignation(user?.staffDesignation || user?.designation);
    const dept = normalizeDesignation(user?.departmentCategory || user?.staffDepartmentCategory || user?.department || '');
    const perms = user?.permissions || {};

    const can = (key, fallback = false) =>
      perms?.[key] !== undefined ? Boolean(perms[key]) : fallback;
    const emailInboxMenuItem = { id: 'email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH };
    const withEmailInbox = (items) => ([...items, emailInboxMenuItem]);
    const withCommonTail = (items) => ([
      ...items,
      { id: 'notifications', label: 'Notifications', icon: Bell, path: '/client/notifications', badge: unreadCount },
      { id: 'profile', label: 'My Profile', icon: User, path: '/client/profile' }
    ]);

    const isPayrollOfficer = d.includes('payroll officer');
    const isCrewManagerOrHrStaff =
      d.includes('crew manager') ||
      d.includes('hr staff') ||
      d.includes('hr manager') ||
      d.includes('hr crewing') ||
      d.includes('hr (crewing)');
    const isCrewingOfficer =
      d.includes('crewing officer') ||
      d.includes('crew officer');
    const isManningAgent = d.includes('manning agent');
    const isHrOfficer =
      (d.includes('hr') && d.includes('officer')) ||
      d.includes('hr (crewing)') ||
      d.includes('hr crewing') ||
      d.includes('crewing hr officer');
    const isQhseRole = d.includes('qhse') || d.includes('auditor') || dept === 'administration';
    const isWarehouseRole =
      d.includes('warehouse') ||
      d.includes('store keeper') ||
      d.includes('procurement officer') ||
      d.includes('logistics coordinator') ||
      dept === 'warehouse' ||
      dept === 'purchasing';
    const isTechnicalRole =
      d.includes('marine superintendent') ||
      d.includes('marine manager') ||
      d.includes('shore engineer') ||
      d.includes('fleet inspector') ||
      d.includes('shore captain') ||
      dept === 'technical';

    // QHSE department
    if (isQhseRole && (d.includes('manager') || d.includes('qhse manager'))) {
      return withCommonTail([
        { id: 'qhse-incident-reporting', label: 'Incident Reporting', icon: ShieldCheck, path: '/client/maintenance/incidents' },
        { id: 'qhse-risk-assessment', label: 'Risk Assessment', icon: ShieldCheck, path: '/client/maintenance/compliance-detail' },
        { id: 'qhse-audit', label: 'Audit', icon: ShieldCheck, path: '/client/maintenance/dashboard?tab=surveys' },
        { id: 'qhse-marpol', label: 'MARPOL', icon: ShieldCheck, path: '/client/maintenance/compliance' },
        { id: 'qhse-kpi-dashboard', label: 'KPI Dashboard', icon: LayoutDashboard, path: '/client/maintenance/dashboard' }
      ]);
    }
    if (isQhseRole && d.includes('qhse officer')) {
      return withCommonTail([
        { id: 'qhse-officer-incident', label: 'Incident', icon: ShieldCheck, path: '/client/maintenance/incidents' },
        { id: 'qhse-officer-near-miss', label: 'Near Miss', icon: ShieldCheck, path: '/client/maintenance/incidents' },
        { id: 'qhse-officer-risk', label: 'Risk', icon: ShieldCheck, path: '/client/maintenance/compliance-detail' },
        { id: 'qhse-officer-drill-records', label: 'Drill Records', icon: ShieldCheck, path: '/client/maintenance/engine-logs' }
      ]);
    }
    if (isQhseRole && (d.includes('internal auditor') || d.includes('lead auditor') || d === 'auditor')) {
      return withCommonTail([
        { id: 'audit-planning', label: 'Audit Planning', icon: ShieldCheck, path: '/client/maintenance/dashboard?tab=surveys' },
        { id: 'audit-findings', label: 'Audit Findings', icon: ShieldCheck, path: '/client/maintenance/compliance' }
      ]);
    }

    // Warehouse department
    if (isWarehouseRole && d.includes('warehouse manager')) {
      return withCommonTail([
        { id: 'wh-purchase-orders', label: 'Purchase Orders', icon: FileText, path: '/client/requests' },
        { id: 'wh-goods-receipt', label: 'Goods Receipt', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'wh-inventory-stock', label: 'Inventory / Stock', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'wh-spare-parts', label: 'Spare Parts', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'wh-stores-transfer', label: 'Stores Issue / Transfer', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'wh-delivery-dispatch', label: 'Delivery / Dispatch', icon: Ship, path: '/client/notifications' },
        { id: 'wh-vendor-management', label: 'Vendor Management', icon: Users, path: '/client/portal' },
        ...(can('downloadReports', true) ? [{ id: 'wh-reports', label: 'Reports', icon: Download, path: '/client/maintenance/reports-download' }] : [])
      ]);
    }
    if (isWarehouseRole && d.includes('store keeper')) {
      return withCommonTail([
        { id: 'sk-goods-receipt', label: 'Goods Receipt', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'sk-inventory-stock', label: 'Inventory / Stock', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'sk-stores-transfer', label: 'Stores Issue / Transfer', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'sk-spare-parts', label: 'Spare Parts', icon: Package, path: '/client/maintenance/inventory' }
      ]);
    }
    if (isWarehouseRole && d.includes('procurement officer')) {
      return withCommonTail([
        { id: 'po-purchase-orders', label: 'Purchase Orders', icon: FileText, path: '/client/requests' },
        { id: 'po-vendor-management', label: 'Vendor Management', icon: Users, path: '/client/portal' }
      ]);
    }
    if (isWarehouseRole && d.includes('logistics coordinator')) {
      return withCommonTail([
        { id: 'lc-delivery-dispatch', label: 'Delivery / Dispatch', icon: Ship, path: '/client/notifications' }
      ]);
    }

    // Technical department
    if (isTechnicalRole && (d.includes('marine superintendent') || d.includes('marine manager'))) {
      return withCommonTail([
        { id: 'tech-pms', label: 'PMS', icon: LayoutDashboard, path: '/client/maintenance/equipment' },
        { id: 'tech-defects', label: 'Defects', icon: ShieldCheck, path: '/client/maintenance/work-orders' },
        { id: 'tech-dry-dock', label: 'Dry Dock', icon: Ship, path: '/client/maintenance/dashboard?tab=surveys' },
        { id: 'tech-budget', label: 'Budget', icon: DollarSign, path: '/client/maintenance/dashboard?tab=downtime' },
        ...(can('downloadReports', true) ? [{ id: 'tech-reports', label: 'Reports', icon: Download, path: '/client/maintenance/reports-download' }] : [])
      ]);
    }
    if (isTechnicalRole && d.includes('shore engineer')) {
      return withCommonTail([
        { id: 'se-pms', label: 'PMS', icon: LayoutDashboard, path: '/client/maintenance/equipment' },
        { id: 'se-defects', label: 'Defects', icon: ShieldCheck, path: '/client/maintenance/work-orders' },
        { id: 'se-spare-parts', label: 'Spare Parts', icon: Package, path: '/client/maintenance/inventory' },
        { id: 'se-fuel', label: 'Fuel', icon: ShieldCheck, path: '/client/maintenance/engine-logs' }
      ]);
    }
    if (isTechnicalRole && d.includes('fleet inspector')) {
      return withCommonTail([
        { id: 'fi-inspection', label: 'Inspection', icon: ShieldCheck, path: '/client/maintenance/dashboard?tab=surveys' },
        ...(can('downloadReports', true) ? [{ id: 'fi-reports', label: 'Reports', icon: Download, path: '/client/maintenance/reports-download' }] : []),
        { id: 'fi-condition-monitoring', label: 'Condition Monitoring', icon: Monitor, path: '/client/maintenance/compliance-detail' }
      ]);
    }
    if (isTechnicalRole && d.includes('shore captain')) {
      return withCommonTail([
        { id: 'sc-crew-competency', label: 'Crew Competency (Technical)', icon: Users, path: '/client/crew/register' },
        { id: 'sc-vessel-performance', label: 'Vessel Performance', icon: LayoutDashboard, path: '/client/maintenance/dashboard' }
      ]);
    }

    // Crew Manager / HR Staff
    if (isCrewManagerOrHrStaff) {
      return withCommonTail(withEmailInbox([
        {
          id: 'crew-management-dropdown',
          label: 'Crew Management',
          icon: Users,
          path: '/client/portal',
          submenu: [
            { id: 'crew-profile', label: 'Crew Profile', path: '/client/crew/profile' },
            { id: 'crew-crewing', label: 'Crewing', path: '/client/crew/crewing' },
            { id: 'crew-visual-planner', label: 'Visual Planner', path: '/client/my-fleet/planner', disabled: true },
            { id: 'crew-schedule', label: 'Crew Schedule', path: '/client/crew/schedule', disabled: true },
            { id: 'rest-hours', label: 'Rest Hours', path: '/client/crew/rest-hours', disabled: true },
            { id: 'crew-portal', label: 'Crew Portal', path: '/client/crew/portal', disabled: true }
          ]
        },
        ...(can('requestView', true) ? [{
          id: 'crew-contracts',
          label: 'Crew Contracts',
          icon: FileText,
          path: '/client/requests'
        }] : []),

        ...(can('payrollView', true) ? [{
          id: 'payroll-allotments',
          label: 'Payroll',
          icon: DollarSign,
          path: '/client/payroll'
        }] : []),
        ...(can('flightRequestView', true) ? [{
          id: 'travel-visa',
          label: 'Travel & Visa',
          icon: Plane,
          path: '/client/flight-requests'
        }] : []),
        {
          id: 'certifications',
          label: 'Certifications',
          icon: ShieldCheck,
          path: '/client/crew/register'
        },
        {
          id: 'medical',
          label: 'Medical',
          icon: ShieldCheck,
          path: '/client/crew/register'
        },
        ...(can('payrollView', true) ? [{
          id: 'reports',
          label: 'Reports',
          icon: Download,
          path: '/client/payroll/reports'
        }] : [])
      ]));
    }

    // Crewing Officer
    if (isCrewingOfficer || isHrOfficer) {
      return withCommonTail(withEmailInbox([
        ...(can('assignmentView', true) ? [{
          id: 'crew-planning',
          label: 'Crew Planning',
          icon: Calendar,
          path: '/client/crew/schedule'
        }] : []),
        ...(can('requestView', true) ? [{
          id: 'contracts',
          label: 'Contracts',
          icon: FileText,
          path: '/client/requests'
        }] : []),
        ...(can('flightRequestView', true) ? [{
          id: 'travel-visa',
          label: 'Travel & Visa',
          icon: Plane,
          path: '/client/flight-requests'
        }] : []),
        {
          id: 'certification',
          label: 'Certification',
          icon: ShieldCheck,
          path: '/client/crew/register'
        }
      ]));
    }

    // Payroll Officer
    if (isPayrollOfficer) {
      return withCommonTail([
        ...(can('payrollView', true) ? [{
          id: 'payroll',
          label: 'Payroll & Allotments',
          icon: DollarSign,
          path: '/client/payroll'
        }] : []),
        ...(can('payrollView', true) ? [{
          id: 'payroll-reports',
          label: 'Reports',
          icon: Download,
          path: '/client/payroll/reports'
        }] : [])
      ]);
    }

    // Manning Agent
    if (isManningAgent) {
      return withCommonTail([
        {
          id: 'crew-documents-upload',
          label: 'Crew Documents Upload',
          icon: Upload,
          path: '/client/crew/register'
        },
        ...(can('requestView', true) ? [{
          id: 'crew-change-notices',
          label: 'Crew Change Notices',
          icon: MessageSquare,
          path: '/client/notifications'
        }] : [])
      ]);
    }

    return staffVesselMenuItems;
  };

  // Staff Monitor should only show for regular client accounts (not staff accounts)
  const hasStaffMonitorAccess = () => {
    if (!user) return false;
    // Show for regular client users (not staff acting as client)
    // Regular clients have isStaff as false or undefined
    // Staff users have isStaff as true
    return !user.isStaff;
  };

  const clientMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
    ...(hasStaffMonitorAccess() ? [{
      id: 'staff-monitor',
      label: 'Staff Monitor',
      icon: Monitor,
      path: '/client/staff-monitor'
    }] : []),
    ...(user?.isStaff ? [{
      id: 'vessel-outbound-data',
      label: 'Vessel Outbound Data',
      icon: Ship,
      path: '/client/vessel-outbound-data'
    }] : []),
    { id: 'vessel-locations', label: 'Vessel Locations', icon: MapPin, path: '/client/vessel-locations' },
    { id: 'portal', label: 'Browse Crew', icon: Users, path: '/client/portal' },
    { id: 'requests', label: 'My Requests', icon: FileText, path: '/client/requests' },
    { id: 'unlock-requests', label: 'Unlock Requests', icon: Unlock, path: '/client/unlock-requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/client/flight-requests' },
    ...(hasPayrollView ? [{
      id: 'payroll',
      label: 'Payroll',
      icon: DollarSign,
      path: '/client/payroll'
    }] : []),
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/client/notifications', badge: unreadCount },
    { id: 'profile', label: 'My Profile', icon: User, path: '/client/profile' },
    ...(hasMaintenanceDashboardView ? [
      { id: '_divider_maintenance', type: 'divider' },
      {
        id: 'maintenance',
        label: 'Maintenance',
        icon: ShieldCheck,
        path: '/client/maintenance/dashboard',
        submenu: [
          { id: 'maint-dashboard', label: 'Maintenance Dashboard', path: '/client/maintenance/dashboard' },
          { id: 'compliance-score', label: 'Compliance Score', path: '/client/maintenance/compliance-detail' },
          { id: 'upcoming-surveys', label: 'Upcoming Surveys', path: '/client/maintenance/dashboard?tab=surveys' },
          { id: 'active-incidents', label: 'Active Incidents', path: '/client/maintenance/dashboard?tab=incidents' },
          { id: 'downtime-reports', label: 'Downtime Reports', path: '/client/maintenance/dashboard?tab=downtime' },
          { id: 'safety-score', label: 'Safety Score', path: '/client/maintenance/safety-detail' },
          ...(hasDownloadReports ? [{ id: 'maint-reports', label: 'Download Reports', path: '/client/maintenance/reports-download' }] : [])
        ]
      }
    ] : [])
  ];

  const staffVesselMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
    { id: 'vessel-outbound-data', label: 'Outbound Data', icon: Ship, path: '/client/vessel-outbound-data' },
    { id: 'vessel-locations', label: 'Vessel Locations', icon: MapPin, path: '/client/vessel-locations' },
    {
      id: 'crew-management-dropdown',
      label: 'Crew Management',
      icon: Users,
      path: '/client/portal',
      submenu: [
        { id: 'crew-profile', label: 'Crew Profile', path: '/client/crew/profile' },
        { id: 'crew-crewing', label: 'Crewing', path: '/client/crew/crewing' },
        { id: 'crew-visual-planner', label: 'Visual Planner', path: '/client/my-fleet/planner', disabled: true },
        { id: 'crew-schedule', label: 'Crew Schedule', path: '/client/crew/schedule', disabled: true },
        { id: 'rest-hours', label: 'Rest Hours', path: '/client/crew/rest-hours', disabled: true },
        { id: 'crew-portal', label: 'Crew Portal', path: '/client/crew/portal', disabled: true }
      ]
    },
    { id: 'browse-crew', label: 'Browse Crew', icon: Search, path: '/client/portal' },
    { id: 'my-requests', label: 'My Requests', icon: FileText, path: '/client/requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/client/flight-requests' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/client/notifications', badge: unreadCount },
    { id: 'profile', label: 'My Profile', icon: User, path: '/client/profile' }
  ];

  const currentRole = normalizeDesignation(user?.staffDesignation || user?.designation);
  const currentUserName = normalizeDesignation(user?.staffName || user?.fullName || '');
  const isCrewingAssistantRole = currentRole === 'crewing assistant' || currentRole.includes('crewing assistant') || currentRole.includes('crew assistant') || currentRole === 'assist' || currentRole === 'assistant' || currentRole.includes('crewing assist') || currentUserName === 'assist' || currentUserName === 'crewing assistant' || currentUserName === 'ca';
  const isCrewingOfficerCustomRole = !isCrewingAssistantRole && (currentRole === 'crewing officer' || currentRole.includes('crewing officer') || currentRole.includes('crew officer'));
  const isCrewingManagerRole = !isCrewingAssistantRole && !isCrewingOfficerCustomRole && (currentRole === 'crewing manager' || currentRole.includes('crewing manager'));
  const isCrewSuperintendentRole = !isCrewingAssistantRole && !isCrewingOfficerCustomRole && !isCrewingManagerRole && (currentRole === 'crew superintendent' || currentRole.includes('crew superintendent') || currentRole.includes('crew supt'));
  const isDpaRole = !isCrewingAssistantRole && !isCrewingOfficerCustomRole && !isCrewingManagerRole && !isCrewSuperintendentRole && (currentRole === 'dpa' || currentRole.includes('designated person ashore') || currentRole.includes('dpa'));
  const isHrDirectorRole = !isCrewingAssistantRole && !isCrewingOfficerCustomRole && !isCrewingManagerRole && !isCrewSuperintendentRole && !isDpaRole && (currentRole === 'hr director' || currentRole.includes('hr director'));
  const isFleetDirectorRole = !isCrewingAssistantRole && !isCrewingOfficerCustomRole && !isCrewingManagerRole && !isCrewSuperintendentRole && !isDpaRole && !isHrDirectorRole && (currentRole === 'fleet director' || currentRole.includes('fleet director'));
  const isMdOrDirectorRole = !isCrewingAssistantRole && !isCrewingOfficerCustomRole && !isCrewingManagerRole && !isCrewSuperintendentRole && !isDpaRole && !isHrDirectorRole && !isFleetDirectorRole && (currentRole === 'md' || currentRole.includes('managing director') || currentRole.includes('director') || currentRole === 'ceo');

  let menuItems = isStaffPortal ? staffMenuByDesignation() : clientMenuItems;

  if (isCrewingAssistantRole) {
    menuItems = [
      { id: 'ca-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'ca-data-entry', label: 'Data Entry Queue', icon: FileText, path: '#' },
      { id: 'ca-doc-scanning', label: 'Document Scanning', icon: LayoutDashboard, path: '#' },
      { id: 'ca-correspondence', label: 'Correspondence', icon: Bell, path: '#' },
      { id: 'ca-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isCrewingOfficerCustomRole) {
    menuItems = [
      { id: 'cod-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'cod-daily-tasks', label: 'Daily Tasks', icon: LayoutDashboard, path: '#' },
      { id: 'cod-doc-processing', label: 'Doc Processing', icon: FileText, path: '#' },
      { id: 'cod-travel', label: 'Travel', icon: Plane, path: '#' },
      { id: 'cod-crew-pool', label: 'Crew Pool', icon: Users, path: '#' },
      { id: 'cod-submit-approval', label: 'Submit Approval', icon: ShieldCheck, path: '#' },
      { id: 'cod-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isCrewingManagerRole) {
    menuItems = [
      { id: 'cm-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'cm-manning-plan', label: 'Manning Plan', icon: FileText, path: '#' },
      { id: 'cm-relief', label: 'Relief', icon: Users, path: '#' },
      { id: 'cm-rotation-matrix', label: 'Rotation Matrix', icon: LayoutDashboard, path: '#' },
      { id: 'cm-budget', label: 'Budget', icon: DollarSign, path: '#' },
      { id: 'cm-agents', label: 'Agents', icon: MapPin, path: '#' },
      { id: 'cm-approvals', label: 'Approvals', icon: ShieldCheck, path: '#' },
      { id: 'cm-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isCrewSuperintendentRole) {
    menuItems = [
      { id: 'cs-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'cs-my-vessels', label: 'My Vessels', icon: Ship, path: '#' },
      { id: 'cs-performance', label: 'Performance', icon: Monitor, path: '#' },
      { id: 'cs-sign-on-off', label: 'Sign-On/Off', icon: Users, path: '#' },
      { id: 'cs-visits', label: 'Visits', icon: MapPin, path: '#' },
      { id: 'cs-duty-roster', label: 'Duty Roster', icon: Calendar, path: '#' },
      { id: 'cs-escalate', label: 'Escalate', icon: ShieldCheck, path: '#' },
      { id: 'cs-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isDpaRole) {
    menuItems = [
      { id: 'dpa-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'dpa-safety-dashboard', label: 'Safety Dashboard', icon: ShieldCheck, path: '#' },
      { id: 'dpa-competency', label: 'Competency', icon: Users, path: '#' },
      { id: 'dpa-audit-findings', label: 'Audit Findings', icon: FileText, path: '#' },
      { id: 'dpa-emergency', label: 'Emergency', icon: Bell, path: '#' },
      { id: 'dpa-da', label: 'D&A', icon: Monitor, path: '#' },
      { id: 'dpa-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isHrDirectorRole) {
    menuItems = [
      { id: 'hr-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'hr-workforce', label: 'Workforce', icon: Users, path: '#' },
      { id: 'hr-compensation', label: 'Compensation', icon: DollarSign, path: '#' },
      { id: 'hr-contracts', label: 'Contracts', icon: FileText, path: '#' },
      { id: 'hr-disciplinary', label: 'Disciplinary', icon: ShieldCheck, path: '#' },
      { id: 'hr-mlc', label: 'MLC', icon: ShieldCheck, path: '#' },
      { id: 'hr-training-budget', label: 'Training Budget', icon: DollarSign, path: '#' },
      { id: 'hr-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isFleetDirectorRole) {
    menuItems = [
      { id: 'fd-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'fd-vessel-allocation', label: 'Vessel Allocation', icon: Ship, path: '#' },
      { id: 'fd-crew-deployment', label: 'Crew Deployment', icon: Users, path: '#' },
      { id: 'fd-performance', label: 'Performance', icon: Monitor, path: '#' },
      { id: 'fd-escalations', label: 'Escalations', icon: ShieldCheck, path: '#' },
      { id: 'fd-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  } else if (isMdOrDirectorRole) {
    menuItems = [
      { id: 'md-dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
      { id: 'md-executive-summary', label: 'Executive Summary', icon: LayoutDashboard, path: '#' },
      { id: 'md-budget-approvals', label: 'Budget Approvals', icon: DollarSign, path: '#' },
      { id: 'md-fleet-kpis', label: 'Fleet KPIs', icon: Monitor, path: '#' },
      { id: 'md-board-reports', label: 'Board Reports', icon: FileText, path: '#' },
      { id: 'md-email-inbox', label: 'Email Inbox', icon: MessageSquare, path: MAIL_INBOX_PLACEHOLDER_PATH }
    ];
  }

  const getApprovalWorkflow = (isViewOnly) => ({
    id: 'approval-workflow-group',
    label: isViewOnly ? 'Approval Workflow (View)' : 'Approval Workflow',
    icon: ShieldCheck,
    path: '#',
    submenu: [
      { id: 'aw-overview', label: 'Workflow Overview', path: '#' },
      { id: 'aw-active', label: 'Active Approvals', path: '#' },
      { id: 'aw-rules', label: 'Rules', path: '#' },
      { id: 'aw-matrix', label: 'Matrix', path: '#' },
      { id: 'aw-escalation', label: 'Escalation', path: '#' }
    ]
  });

  if (isMdOrDirectorRole || isCrewingManagerRole) {
    menuItems.push(getApprovalWorkflow(false));
  } else if (isFleetDirectorRole || isHrDirectorRole || isDpaRole || isCrewSuperintendentRole || isCrewingOfficerCustomRole) {
    menuItems.push(getApprovalWorkflow(true));
  }

  const isActive = (path, itemId) => {
    // Exact match for most paths
    if (location.pathname === path) return true;

    // Handle tab parameters (e.g., /client/maintenance/dashboard?tab=compliance)
    if (path.includes('?tab=')) {
      const [basePath, query] = path.split('?');
      const tab = new URLSearchParams(query).get('tab');
      const currentTab = new URLSearchParams(location.search).get('tab');
      return location.pathname === basePath && currentTab === tab;
    }

    // Module-specific activation logic for parent items
    if (itemId === 'crew-management-dropdown') {
      return (
        location.pathname === '/client/portal' ||
        location.pathname.startsWith('/client/crew/')
      );
    }

    if (itemId === 'maintenance') {
      return location.pathname.startsWith('/client/maintenance');
    }

    if (itemId === 'maintenance-moms') {
      return (
        location.pathname.startsWith('/client/maintenance/engine-logs') ||
        location.pathname.startsWith('/client/maintenance/incidents') ||
        location.pathname.startsWith('/client/maintenance/work-orders')
      );
    }

    if (itemId === 'maintenance-pms') {
      return (
        location.pathname.startsWith('/client/maintenance/equipment') ||
        location.pathname.startsWith('/client/maintenance/scheduler') ||
        location.pathname.startsWith('/client/maintenance/inventory') ||
        location.pathname.startsWith('/client/maintenance/compliance')
      );
    }

    if (itemId === 'pms-planned-maintenance') {
      return (
        location.pathname.startsWith('/client/maintenance/equipment') ||
        location.pathname.startsWith('/client/maintenance/scheduler')
      );
    }

    if (itemId === 'payroll') {
      return location.pathname.startsWith('/client/payroll');
    }
    return false;
  };

  // Stable navigation handler
  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();

    if (path === MAIL_INBOX_PLACEHOLDER_PATH) {
      toast('Mail system coming soon');
      return;
    }

    if (!path || path === '#') return;

    const shouldKeepSidebarOpen = path === '/client/crew/profile';

    // Close sidebar ONLY on real mobile devices or tablets
    if (!shouldKeepSidebarOpen && (isMobile || window.innerWidth < 1024)) {
      setSidebarOpen(false);
    }

    navigate(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={handleSidebarToggle}
          style={{ zIndex: 999 }}
        />
      )}
      <div
        id="client-sidebar-unique"
        className={`client-sidebar-stable shadow-lg transition-all duration-300 flex flex-col h-screen ${
          // Mobile: right side, completely hidden when closed
          'right-0'
          } ${
          // Mobile: toggleable - hidden when closed, visible when open
          sidebarOpen ? 'w-64 translate-x-0' : 'w-0 translate-x-full'
          } ${
          // Desktop: left side, collapsed (icons only) when closed, expanded when open
          'lg:left-0 lg:right-auto lg:translate-x-0'
          } ${
          // Desktop width: collapsed (w-16) or expanded (w-64)
          sidebarOpen ? 'lg:w-64' : 'lg:w-16'
          }`}
        style={{
          position: 'fixed',
          top: 0,
          backgroundColor: '#0f1e3c',
          // Mobile: always right side
          ...(isMobile ? {
            right: 0,
            left: 'auto'
          } : {
            // Desktop: left side
            left: 0,
            right: 'auto'
          }),
          zIndex: 1000,
          height: '100vh',
          overflow: 'hidden'
        }}
      >
        {/* Sidebar Header */}
        <div className="p-4" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
          <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {sidebarOpen && (
              <div className="flex items-center">
                <img
                  src="/Crewdex.png?v=1"
                  alt="Crewdex Logo"
                  className="h-8 w-auto"
                />
                <div className="ml-3">
                  <h2 className="text-lg font-bold" style={{ color: '#1e293b' }}>{sidebarTitle}</h2>
                  <p className="text-xs" style={{ color: '#64748b' }}>{sidebarSubtitle}</p>
                </div>
              </div>
            )}
            {!sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg transition-colors flex items-center justify-center w-10 h-10"
                style={{ color: '#64748b' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                title="Open Sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            {sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg transition-colors"
                style={{ color: '#64748b' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                title="Toggle Sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            if (item.type === 'divider') {
              return <div key={item.id} className="my-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }} aria-hidden />;
            }
            const Icon = item.icon;
            const active = isActive(item.path, item.id);
            const hasSubmenu = item.submenu && sidebarOpen;
            const isExpanded = expandedMenus[item.id] || (active && hasSubmenu);
            const isVesselStylePms = item.sectionStyle === 'vessel-pms';

            return (
              <div key={item.id} className="space-y-1">
                {isVesselStylePms && sidebarOpen ? (
                  <>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setExpandedMenus((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      }}
                      className="w-full flex items-center px-3 py-2 rounded-lg transition-colors justify-between"
                      style={{ color: '#94b4d4' }}
                    >
                      <div className="flex items-center">
                        <Icon className="h-5 w-5 flex-shrink-0" />
                        <span className="ml-3 font-semibold text-xs uppercase tracking-wider">
                          {item.label}
                        </span>
                      </div>
                      <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="ml-4 mt-2 space-y-1">
                        {item.submenu.map((subItem) => {
                          const subActive = !subItem.disabled && isActive(subItem.path, subItem.id);
                          return (
                            <button
                              key={subItem.id}
                              onClick={(e) => {
                                if (subItem.disabled || !subItem.path) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  return;
                                }
                                handleNavigation(subItem.path, e);
                              }}
                              className="w-full flex items-center px-3 py-2 rounded-lg transition-colors text-sm"
                              style={subActive ? {
                                backgroundColor: 'rgba(59,130,246,0.25)',
                                color: '#60a5fa',
                                borderLeft: '3px solid #3b82f6'
                              } : {
                                color: subItem.disabled ? '#64748b' : '#94b4d4',
                                opacity: subItem.disabled ? 0.8 : 1,
                                cursor: subItem.disabled ? 'default' : 'pointer'
                              }}
                              onMouseEnter={e => {
                                if (!subActive && !subItem.disabled) {
                                  e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.25)';
                                  e.currentTarget.style.color = '#60a5fa';
                                }
                              }}
                              onMouseLeave={e => {
                                if (!subActive && !subItem.disabled) {
                                  e.currentTarget.style.backgroundColor = 'transparent';
                                  e.currentTarget.style.color = '#94b4d4';
                                }
                              }}
                            >
                              <span style={{ color: 'inherit' }}>{subItem.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (hasSubmenu) {
                        // Toggle submenu expansion
                        setExpandedMenus(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                        // If collapsing, navigate to main path; if expanding, just expand
                        if (expandedMenus[item.id]) {
                          handleNavigation(item.path, e);
                        }
                      } else {
                        handleNavigation(item.path, e);
                      }
                    }}
                    title={item.label}
                    className={`${sidebarOpen ? 'w-full' : 'w-10'} flex items-center ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} py-2 rounded-lg transition-colors`}
                    style={active ? {
                      backgroundColor: 'rgba(59,130,246,0.25)',
                      color: '#60a5fa',
                      borderLeft: '3px solid #3b82f6',
                      transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
                      outline: 'none'
                    } : {
                      color: '#94b4d4',
                      transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
                      outline: 'none'
                    }}
                    onMouseEnter={e => { if (!active) { e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.25)'; e.currentTarget.style.color = '#60a5fa'; } }}
                    onMouseLeave={e => { if (!active) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#94b4d4'; } }}
                  >
                    <Icon
                      className="h-5 w-5 flex-shrink-0"
                      style={{ color: 'inherit' }}
                    />
                    {sidebarOpen && (
                      <>
                        <span className="ml-3 font-medium flex-1 text-left" style={{ color: 'inherit' }}>{item.label}</span>
                        {item.badge !== undefined && item.badge !== null && item.badge > 0 && (
                          <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center mr-2">
                            {item.badge}
                          </span>
                        )}
                        {hasSubmenu && (
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            style={{ color: 'inherit' }}
                          />
                        )}
                      </>
                    )}
                  </button>
                )}

                {!isVesselStylePms && hasSubmenu && isExpanded && sidebarOpen && (
                  <div className="ml-6 space-y-1">
                    {item.submenu.map((subItem) => {
                      const subActive = !subItem.disabled && isActive(subItem.path, subItem.id);
                      return (
                        <button
                          key={subItem.id}
                          onClick={(e) => {
                            if (subItem.disabled || !subItem.path) {
                              e.preventDefault();
                              e.stopPropagation();
                              return;
                            }
                            handleNavigation(subItem.path, e);
                          }}
                          className="w-full flex items-center px-3 py-2 rounded-lg transition-colors text-sm"
                          style={subActive ? {
                            backgroundColor: 'rgba(59,130,246,0.25)',
                            color: '#60a5fa',
                            borderLeft: '3px solid #3b82f6',
                            transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out'
                          } : {
                            backgroundColor: 'transparent',
                            color: subItem.disabled ? '#64748b' : '#94a3b8',
                            borderLeft: '3px solid transparent',
                            transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
                            cursor: subItem.disabled ? 'default' : 'pointer',
                            opacity: subItem.disabled ? 0.8 : 1
                          }}
                          onMouseEnter={(e) => {
                            if (!subActive && !subItem.disabled) {
                              e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.25)';
                              e.currentTarget.style.color = '#60a5fa';
                              e.currentTarget.style.borderLeft = '3px solid #3b82f6';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!subActive && !subItem.disabled) {
                              e.currentTarget.style.backgroundColor = 'transparent';
                              e.currentTarget.style.color = '#94a3b8';
                              e.currentTarget.style.borderLeft = '3px solid transparent';
                            }
                          }}
                        >
                          <span className="font-medium">{subItem.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer - same as Vessel profile block */}
        <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className={`flex items-center ${sidebarOpen ? '' : 'justify-center'}`}>
            <button
              type="button"
              onClick={handleProfileClick}
              className="flex-shrink-0 rounded-full overflow-hidden border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-white/50"
              title="Open profile"
            >
              <div className="h-8 w-8 rounded-full flex items-center justify-center bg-blue-600 overflow-hidden">
                {user?.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="h-5 w-5 text-white" />
                )}
              </div>
            </button>
            {sidebarOpen && (
              <div className="ml-3 flex-1 min-w-0">
                <button
                  type="button"
                  onClick={handleProfileClick}
                  className="vessel-sidebar-profile-btn text-left block w-full truncate focus:outline-none active:bg-transparent cursor-pointer rounded-lg py-1 pr-2"
                  style={{ background: 'transparent' }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <p className="text-sm font-medium truncate" style={{ color: '#ffffff' }}>{displayName}</p>
                  <p className="text-xs truncate" style={{ color: '#94b4d4' }}>{displayRole}</p>
                </button>
              </div>
            )}
            <button
              onClick={logout}
              className="ml-2 p-1 rounded-lg transition-colors"
              style={{ color: '#94b4d4' }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = '#ef4444';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#94b4d4';
              }}
              title="Logout"
            >
              <LogOut className="h-4 w-4" style={{ color: 'inherit' }} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientSidebar;
