import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import { useNotifications } from '../contexts/NotificationContext';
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

  // Staff Monitor should only show for regular client accounts (not staff accounts)
  const hasStaffMonitorAccess = () => {
    if (!user) return false;
    // Show for regular client users (not staff acting as client)
    // Regular clients have isStaff as false or undefined
    // Staff users have isStaff as true
    return !user.isStaff;
  };

  const menuItems = [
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
        className={`client-sidebar-stable bg-white shadow-lg transition-all duration-300 flex flex-col h-screen ${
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
        <div className="p-4 border-b border-gray-200">
          <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {sidebarOpen && (
              <div className="flex items-center">
                <img
                  src="/logo-main1.png"
                  alt="CFM Logo"
                  className="h-8 w-auto"
                />
                <div className="ml-3">
                  <h2 className="text-lg font-bold text-gray-900">Client Portal</h2>
                  <p className="text-xs text-gray-500">CFM Services</p>
                </div>
              </div>
            )}
            {!sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center w-10 h-10"
                title="Open Sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            {sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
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
              return <div key={item.id} className="border-t border-gray-200 my-3" aria-hidden />;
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
                  className={`${sidebarOpen ? 'w-full' : 'w-10'} flex items-center ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} py-2 rounded-lg transition-colors ${active
                    ? sidebarOpen
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                      : 'bg-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  style={active && !sidebarOpen ? {
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
                    outline: 'none'
                  } : active ? {
                    backgroundColor: '#dbeafe',
                    color: '#1e40af',
                    borderRight: '2px solid #2563eb',
                    transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
                    outline: 'none'
                  } : {
                    transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out, border-color 0.2s ease-in-out',
                    outline: 'none'
                  }}
                >
                  <Icon
                    className="h-5 w-5 flex-shrink-0"
                    style={{
                      color: active
                        ? (sidebarOpen ? '#1e40af' : '#ffffff')
                        : '#4b5563'
                    }}
                  />
                  {sidebarOpen && (
                    <>
                      <span className="ml-3 font-medium flex-1 text-left">{item.label}</span>
                      {item.badge !== undefined && item.badge !== null && item.badge > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center mr-2">
                          {item.badge}
                        </span>
                      )}
                      {hasSubmenu && (
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          style={{ color: active ? (sidebarOpen ? '#1e40af' : '#ffffff') : '#4b5563' }}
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
                          className="w-full flex items-center px-3 py-1.5 rounded-lg transition-colors text-sm"
                          style={subActive ? {
                            backgroundColor: '#2563eb',
                            color: '#ffffff'
                          } : {
                            backgroundColor: 'transparent',
                            color: '#94a3b8'
                          }}
                          onMouseEnter={(e) => {
                            if (!subActive) {
                              e.currentTarget.style.backgroundColor = '#334155';
                              e.currentTarget.style.color = '#ffffff';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!subActive) {
                              e.currentTarget.style.backgroundColor = 'transparent';
                              e.currentTarget.style.color = '#94a3b8';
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

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className={`flex items-center ${sidebarOpen ? '' : 'justify-center'}`}>
            <div className="flex-shrink-0">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
            </div>
            {sidebarOpen && (
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">{user?.companyName || 'Client'}</p>
                <p className="text-xs text-gray-500">Client Account</p>
              </div>
            )}
            <button
              onClick={logout}
              className="ml-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientSidebar;
