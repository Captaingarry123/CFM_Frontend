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
  X
} from 'lucide-react';

const ClientSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  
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

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/client/dashboard' },
    { id: 'portal', label: 'Browse Crew', icon: Users, path: '/client/portal' },
    { id: 'my-fleet', label: 'My Fleet', icon: Ship, path: '/client/my-fleet' },
    { id: 'requests', label: 'My Requests', icon: FileText, path: '/client/requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/client/flight-requests' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/client/notifications', badge: unreadCount }
  ];

  const isActive = (path) => {
    if (path.includes('?tab=')) {
      const urlParams = new URLSearchParams(location.search);
      const tab = urlParams.get('tab');
      const basePath = path.split('?')[0];
      return location.pathname === basePath && tab === path.split('tab=')[1];
    }
    return location.pathname === path;
  };

  // Stable navigation handler
  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();
    // Close sidebar on mobile after navigation
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
    // Navigate without changing sidebar state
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
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={(e) => handleNavigation(item.path, e)}
              title={item.label}
              className={`${sidebarOpen ? 'w-full' : 'w-10'} flex items-center ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} py-2 rounded-lg transition-colors ${
                isActive(item.path)
                  ? sidebarOpen 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                    : 'bg-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              style={isActive(item.path) && !sidebarOpen ? {
                backgroundColor: '#2563eb',
                color: '#ffffff',
                transition: 'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
                outline: 'none'
              } : isActive(item.path) ? {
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
                  color: isActive(item.path) 
                    ? (sidebarOpen ? '#1e40af' : '#ffffff')
                    : '#4b5563'
                }} 
              />
              {sidebarOpen && (
                <>
                  <span className="ml-3 font-medium">{item.label}</span>
                  {item.badge !== undefined && item.badge !== null && item.badge > 0 && (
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
