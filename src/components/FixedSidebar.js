import React, { memo, useCallback, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProfileAvatarImage from './common/ProfileAvatarImage';
import { useUrgentCrew } from '../contexts/UrgentCrewContext';
import { useNotifications } from '../contexts/NotificationContext';
import {
  Home,
  Users,
  Building,
  MessageSquare,
  Bell,
  BarChart3,
  Settings,
  Shield,
  User,
  LogOut,
  Menu,
  TrendingUp,
  AlertTriangle,
  Plane,
  X,
  DollarSign,
  Unlock,
  MapPin,
  Calendar,
  FileText,
  Users2,
  Eye
} from 'lucide-react';

const FixedSidebar = memo(({ sidebarOpen, setSidebarOpen, user, logout, reminders = [] }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { urgentCrew } = useUrgentCrew();
  const [isMobile, setIsMobile] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  let unreadCount = 0;
  try {
    const notifications = useNotifications();
    unreadCount = notifications.unreadCount || 0;
  } catch (e) {
    // Notifications context not available
  }

  const handleProfileClick = () => {
    if (isMobile || window.innerWidth < 1024) setSidebarOpen(false);
    navigate('/admin/profile');
  };

  // Check if user has permission to view flight requests
  const hasFlightPermission = () => {
    // Super Admin has all permissions
    if (user?.role === 'super_admin') {
      return true;
    }
    // If permissions object doesn't exist or flightView is not explicitly false, show it
    if (!user?.permissions || user.permissions.flightView === undefined) {
      return true;
    }
    // Only hide if explicitly set to false
    return user.permissions.flightView !== false;
  };

  // Check if user has payroll permission
  const hasPayrollPermission = () => {
    // Super Admin has all permissions
    if (user?.role === 'super_admin') {
      return true;
    }
    // If permissions object doesn't exist or payrollView is not explicitly false, show it
    if (!user?.permissions || user.permissions.payrollView === undefined) {
      return true;
    }
    // Only hide if explicitly set to false
    return user.permissions.payrollView !== false;
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/admin/dashboard' },
    { id: 'crew', label: 'Browse Crew', icon: Users, path: '/admin/crew' },
    { id: 'clients', label: 'Client Management', icon: Building, path: '/admin/clients' },
    { id: 'consultations', label: 'Consultations', icon: Calendar, path: '/admin/consultations' },

    { id: 'vessel-locations', label: 'Vessel Locations', icon: MapPin, path: '/admin/vessel-locations' },
    { id: 'requests', label: 'Client Requests', icon: MessageSquare, path: '/admin/requests' },
    { id: 'unlock-requests', label: 'Unlock Requests', icon: Unlock, path: '/admin/unlock-requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/admin/flight-requests', requiresPermission: 'flightView' },
    {
      id: 'payroll',
      label: 'Payroll',
      icon: DollarSign,
      path: '/admin/payroll',
      requiresPermission: 'payrollView',
      submenu: [
        { id: 'payroll-dashboard', label: 'Dashboard', path: '/admin/payroll' },
        { id: 'payroll-profiles', label: 'Employee Profiles', path: '/admin/payroll/profiles' },
        { id: 'payroll-salary-structures', label: 'Salary Structures', path: '/admin/payroll/salary-structures' },
        { id: 'payroll-analysis', label: 'Advanced Analysis', path: '/admin/payroll/analysis' },
        { id: 'payroll-countries', label: 'Payroll Countries', path: '/admin/payroll/countries' }
      ]
    },
    { id: 'assignments', label: 'Crew Assignments', icon: Users, path: '/admin/assignments' },
    { id: 'admin-management', label: 'Admin Management', icon: Shield, path: '/admin/admin-management' },
    { id: 'team-management', label: 'Team Management', icon: Users2, path: '/admin/team-management' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/admin/notifications', badge: unreadCount },
    { id: 'urgent-crew', label: 'Urgent Crew', icon: AlertTriangle, path: '/admin/dashboard?tab=urgent-crew', badge: urgentCrew.length },
    { id: 'screening', label: 'Screening Analytics', icon: TrendingUp, path: '/admin/dashboard?tab=screening' },
    { id: 'reminders', label: 'Reminders', icon: Bell, path: '/admin/reminders', badge: reminders.filter(r => r.status === 'pending').length },
    { id: 'documents', label: 'Documents', icon: FileText, path: '/admin/documents' },
    { id: 'product-preview', label: 'Product Preview', icon: Eye, path: '/admin/product-preview' },
    { id: 'reports', label: 'Reports', icon: BarChart3, path: '/admin/reports' },

    // MOMS/PMS tabs only for Client & Vessel login; admin manages permissions via Edit Client
    { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' },
    { id: 'profile', label: 'My Profile', icon: User, path: '/admin/profile' }
  ];

  // Filter menu items based on permissions
  const filteredMenuItems = menuItems.filter(item => {
    // Filter out items that require permissions the user doesn't have
    if (item.requiresPermission === 'flightView') {
      return hasFlightPermission();
    }
    if (item.requiresPermission === 'payrollView') {
      return hasPayrollPermission();
    }
    return true;
  });

  const isActive = useCallback((path) => {
    if (path.includes('?tab=')) {
      const urlParams = new URLSearchParams(location.search);
      const tab = urlParams.get('tab');
      const basePath = path.split('?')[0];
      return location.pathname === basePath && tab === path.split('tab=')[1];
    }
    // For payroll, check if current path starts with payroll path
    if (path === '/admin/payroll') {
      return location.pathname.startsWith('/admin/payroll');
    }
    return location.pathname === path;
  }, [location.pathname, location.search]);

  const handleNavigation = useCallback((path) => {
    // Close sidebar on mobile after navigation
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
    navigate(path);
  }, [navigate, setSidebarOpen]);

  const handleSidebarToggle = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, [setSidebarOpen]);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Hide scrollbar but keep scrolling functionality
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      nav.overflow-y-auto::-webkit-scrollbar {
        display: none;
      }
      nav.overflow-y-auto {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `;
    style.setAttribute('data-sidebar-scrollbar', 'true');

    // Check if style already exists
    if (!document.head.querySelector('style[data-sidebar-scrollbar]')) {
      document.head.appendChild(style);
    }

    return () => {
      const existingStyle = document.head.querySelector('style[data-sidebar-scrollbar]');
      if (existingStyle && existingStyle.parentNode) {
        existingStyle.remove();
      }
    };
  }, []);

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
        className={`fixed top-0 h-full shadow-lg transition-all duration-300 flex flex-col ${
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
          height: '100vh',
          zIndex: 1000, // Higher than content to appear on top
          backgroundColor: '#1e293b',
          color: '#ffffff',
          overflow: 'hidden'
        }}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200" style={{ backgroundColor: '#ffffff' }}>
          <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {sidebarOpen && (
              <div className="flex items-center">
                <img
                  src="/logo_dex.png?v=2"
                  alt="DexCentral Logo"
                  className="h-8 w-auto"
                />
                <div className="ml-3">
                  <h2 className="text-lg font-bold text-gray-900">Admin Panel</h2>
                  <p className="text-xs text-gray-500">CFM Management</p>
                </div>
              </div>
            )}
            {!sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center w-10 h-10"
                title="Open Sidebar"
                style={{ color: '#000000' }}
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            {sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                style={{ color: '#000000' }}
                title="Toggle Sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            const hasSubmenu = item.submenu && sidebarOpen;
            const isExpanded = expandedMenus[item.id] || (active && hasSubmenu);

            return (
              <div key={item.id} className="space-y-1">
                <button
                  onClick={() => {
                    if (item.disabled) return;
                    if (hasSubmenu) {
                      setExpandedMenus(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                    } else {
                      handleNavigation(item.path);
                    }
                  }}
                  className={`${sidebarOpen ? 'w-full' : 'w-10'} flex items-center ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} py-2 rounded-lg transition-colors ${active
                    ? sidebarOpen ? 'border-r-2 border-blue-600' : ''
                    : ''
                    }`}
                  style={active ? {
                    backgroundColor: sidebarOpen ? '#3b82f6' : '#2563eb',
                    color: '#ffffff',
                    borderRight: sidebarOpen ? '2px solid #60a5fa' : 'none'
                  } : {
                    backgroundColor: 'transparent',
                    color: '#cbd5e1'
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.backgroundColor = '#334155';
                      e.currentTarget.style.color = '#ffffff';
                      const icon = e.currentTarget.querySelector('svg');
                      const text = e.currentTarget.querySelector('span');
                      if (icon) icon.style.color = '#ffffff';
                      if (text) text.style.color = '#ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#cbd5e1';
                      const icon = e.currentTarget.querySelector('svg');
                      const text = e.currentTarget.querySelector('span');
                      if (icon) icon.style.color = '#cbd5e1';
                      if (text) text.style.color = '#cbd5e1';
                    }
                  }}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" style={{ color: active ? '#ffffff' : '#cbd5e1' }} />
                  {sidebarOpen && (
                    <>
                      <span className="ml-3 font-medium whitespace-nowrap flex-1 text-left" style={{ color: active ? '#ffffff' : '#cbd5e1' }}>{item.label}</span>
                      {hasSubmenu && (
                        <span className="text-xs" style={{ color: active ? '#ffffff' : '#cbd5e1' }}>
                          {isExpanded ? '▼' : '▶'}
                        </span>
                      )}
                      {item.badge && item.badge > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>

                {/* Submenu */}
                {hasSubmenu && isExpanded && (
                  <div className="ml-8 space-y-1">
                    {item.submenu.map((subItem) => {
                      const subActive = isActive(subItem.path);
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleNavigation(subItem.path)}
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
                          <span style={{ color: subActive ? '#ffffff' : '#94a3b8' }}>{subItem.label}</span>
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
                  <ProfileAvatarImage
                    profileImageUrl={user.profileImageUrl}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    fallback={<User className="h-5 w-5 text-white" />}
                  />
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
                  <p className="text-sm font-medium truncate" style={{ color: '#ffffff' }}>{user?.fullName || 'Admin'}</p>
                  <p className="text-xs truncate" style={{ color: '#94b4d4' }}>Administrator</p>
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
});

FixedSidebar.displayName = 'FixedSidebar';

export default FixedSidebar;
