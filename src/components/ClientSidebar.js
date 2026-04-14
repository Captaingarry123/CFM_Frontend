import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import { useNotifications } from '../contexts/NotificationContext';
import { getPortalLabel } from '../constants/clientLoginPortals';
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
  X,
  DollarSign,
  ChevronDown,
  Monitor,
  Unlock,
  MapPin,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';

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
    ...(hasAssignmentView ? [{
      id: 'my-fleet',
      label: 'My Fleet',
      icon: Ship,
      path: '/client/my-fleet',
      submenu: [
        { id: 'fleet-overview', label: 'Fleet Overview', path: '/client/my-fleet' },
        { id: 'crew-planner', label: 'Crew Visual Planner', path: '/client/my-fleet/planner' },
        { id: 'crew-schedule', label: 'My Schedule', path: '/client/crew/schedule' },
        { id: 'fleet-notifications', label: 'Activity & Updates', path: '/client/my-fleet/notifications' }
      ]
    }] : []),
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
      id: 'inbound',
      label: 'Inbound Crew',
      icon: Users,
      path: '/client/my-fleet',
      submenu: [
        { id: 'fleet-overview', label: 'Vessel Crew List', path: '/client/my-fleet' },
        { id: 'crew-planner', label: 'Crew Visual Planner', path: '/client/my-fleet/planner' },
        { id: 'crew-schedule', label: 'Crew Schedule', path: '/client/crew/schedule' }
      ]
    },
    { id: 'browse-crew', label: 'Browse Crew', icon: Search, path: '/client/portal' },
    { id: 'my-requests', label: 'My Requests', icon: FileText, path: '/client/requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/client/flight-requests' },
    { id: '_divider_maintenance', type: 'divider' },
    {
      id: 'maintenance-moms',
      label: 'MOMS',
      icon: ShieldCheck,
      path: '/client/maintenance/engine-logs',
      submenu: [
        { id: 'moms-engine-logs', label: 'Engine & Deck Logs', path: '/client/maintenance/engine-logs' },
        { id: 'moms-incidents', label: 'Incident Reports', path: '/client/maintenance/incidents' },
        { id: 'moms-work-orders', label: 'Work Orders', path: '/client/maintenance/work-orders' }
      ]
    },
    {
      id: 'maintenance-pms',
      label: 'PMS',
      icon: LayoutDashboard,
      path: '/client/maintenance/equipment',
      submenu: [
        { id: 'pms-equipment', label: 'Equipment Tree', path: '/client/maintenance/equipment' },
        { id: 'pms-scheduler', label: 'Maintenance Scheduler', path: '/client/maintenance/scheduler' },
        { id: 'pms-spares', label: 'Spare Parts', path: '/client/maintenance/inventory' },
        { id: 'pms-compliance', label: 'Compliance Tracker', path: '/client/maintenance/compliance' }
      ]
    },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/client/notifications', badge: unreadCount },
    { id: 'profile', label: 'My Profile', icon: User, path: '/client/profile' }
  ];

  const menuItems = isStaffPortal ? staffVesselMenuItems : clientMenuItems;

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
    if (itemId === 'my-fleet') {
      return location.pathname.startsWith('/client/my-fleet') ||
        location.pathname === '/client/crew/schedule';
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

    if (itemId === 'payroll') {
      return location.pathname.startsWith('/client/payroll');
    }
    // For my-fleet, check if current path matches exactly or is a sub-path
    if (path === '/client/my-fleet') {
      return location.pathname === '/client/my-fleet' ||
        location.pathname.startsWith('/client/my-fleet/') ||
        location.pathname === '/client/crew/schedule';
    }

    return false;
  };

  // Stable navigation handler
  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();

    // Close sidebar ONLY on real mobile devices or tablets
    if (isMobile || window.innerWidth < 1024) {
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
                  src="/logo-main1.png"
                  alt="CFM Logo"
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

            return (
              <div key={item.id} className="space-y-1">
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

                {hasSubmenu && isExpanded && sidebarOpen && (
                  <div className="ml-6 space-y-1">
                    {item.submenu.map((subItem) => {
                      const subActive = isActive(subItem.path, subItem.id);
                      return (
                        <button
                          key={subItem.id}
                          onClick={(e) => handleNavigation(subItem.path, e)}
                          className="w-full flex items-center px-3 py-2 rounded-lg transition-colors text-sm"
                          style={subActive ? {
                            backgroundColor: 'rgba(59,130,246,0.25)',
                            color: '#60a5fa',
                            borderLeft: '3px solid #3b82f6',
                            transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out'
                          } : {
                            backgroundColor: 'transparent',
                            color: '#94a3b8',
                            borderLeft: '3px solid transparent',
                            transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out'
                          }}
                          onMouseEnter={(e) => {
                            if (!subActive) {
                              e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.25)';
                              e.currentTarget.style.color = '#60a5fa';
                              e.currentTarget.style.borderLeft = '3px solid #3b82f6';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!subActive) {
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