import React, { memo, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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
  Anchor,
  Plane
} from 'lucide-react';

const FixedSidebar = memo(({ sidebarOpen, setSidebarOpen, user, logout, reminders = [] }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { urgentCrew } = useUrgentCrew();
  let unreadCount = 0;
  try {
    const notifications = useNotifications();
    unreadCount = notifications.unreadCount || 0;
  } catch (e) {
    // Notifications context not available
  }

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

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/admin/dashboard' },
    { id: 'crew', label: 'Crew Management', icon: Users, path: '/admin/crew' },
    { id: 'clients', label: 'Client Management', icon: Building, path: '/admin/clients' },
    { id: 'requests', label: 'Client Requests', icon: MessageSquare, path: '/admin/requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/admin/flight-requests', requiresPermission: 'flightView' },
    { id: 'fleet-vessel', label: 'Fleet & Vessel Setup', icon: Anchor, path: '/admin/fleet-vessel' },
    { id: 'assignments', label: 'Crew Assignments', icon: Users, path: '/admin/assignments' },
    { id: 'admin-management', label: 'Admin Management', icon: Shield, path: '/admin/admin-management' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/admin/notifications', badge: unreadCount },
    { id: 'urgent-crew', label: 'Urgent Crew', icon: AlertTriangle, path: '/admin/dashboard?tab=urgent-crew', badge: urgentCrew.length },
    { id: 'screening', label: 'Screening Analytics', icon: TrendingUp, path: '/admin/dashboard?tab=screening' },
    { id: 'reminders', label: 'Reminders', icon: Bell, path: '/admin/reminders', badge: reminders.filter(r => r.status === 'pending').length },
    { id: 'reports', label: 'Reports', icon: BarChart3, path: '/admin/reports' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' }
  ];

  // Filter menu items based on permissions
  const filteredMenuItems = menuItems.filter(item => {
    // Filter out items that require permissions the user doesn't have
    if (item.requiresPermission === 'flightView') {
      return hasFlightPermission();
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
    return location.pathname === path;
  }, [location.pathname, location.search]);

  const handleNavigation = useCallback((path) => {
    navigate(path);
  }, [navigate]);

  const handleSidebarToggle = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, [setSidebarOpen]);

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
    <div 
      className={`fixed left-0 top-0 h-full ${sidebarOpen ? 'w-64' : 'w-16'} shadow-lg transition-all duration-300 flex flex-col z-50`}
      style={{ 
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        zIndex: 1000,
        backgroundColor: '#1e293b',
        color: '#ffffff'
      }}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200" style={{ backgroundColor: '#ffffff' }}>
        <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
          {sidebarOpen && (
            <div className="flex items-center">
              <img 
                src="/logo-main1.png" 
                alt="CFM Logo" 
                className="h-8 w-auto"
              />
              <div className="ml-3">
                <h2 className="text-lg font-bold text-gray-900">Admin Panel</h2>
                <p className="text-xs text-gray-500">CFM Management</p>
              </div>
            </div>
          )}
          <button
            onClick={handleSidebarToggle}
            className={`p-2 rounded-lg hover:bg-gray-200 transition-colors ${!sidebarOpen ? 'w-10 h-10 flex items-center justify-center' : ''}`}
            style={{ color: '#000000' }}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.path)}
              className={`${sidebarOpen ? 'w-full' : 'w-10'} flex items-center ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} py-2 rounded-lg transition-colors ${
                active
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
                  <span className="ml-3 font-medium whitespace-nowrap" style={{ color: active ? '#1e293b' : '#cbd5e1' }}>{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t" style={{ borderColor: '#334155', backgroundColor: '#1e293b' }}>
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
          </div>
          {sidebarOpen && (
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium" style={{ color: '#ffffff' }}>{user?.fullName || 'Admin'}</p>
              <p className="text-xs" style={{ color: '#cbd5e1' }}>Administrator</p>
            </div>
          )}
          <button
            onClick={logout}
            className="ml-2 p-1 rounded-lg hover:bg-gray-700 transition-colors"
            title="Logout"
            style={{ color: '#ffffff' }}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
});

FixedSidebar.displayName = 'FixedSidebar';

export default FixedSidebar;
