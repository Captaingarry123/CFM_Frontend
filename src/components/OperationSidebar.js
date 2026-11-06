import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import { isSectionPermitted, getLivePortalConfig } from '../utils/portalConfigHelper';
import {
  Home,
  Users,
  FileText,
  User,
  LogOut,
  Menu,
  Ship,
  Plane,
  X,
  ChevronDown,
  MapPin,
  ShieldCheck
} from 'lucide-react';

const BASE = '/operation';

const OperationSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleProfileClick = () => {
    if (isMobile || window.innerWidth < 1024) setSidebarOpen(false);
    navigate(`${BASE}/profile`);
  };

  const handleSidebarToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSidebarOpen(prev => !prev);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: `${BASE}/dashboard` },
    { id: 'vessel-locations', label: 'Vessel Locations', icon: MapPin, path: `${BASE}/vessel-locations` },
    { id: 'portal', label: 'Browse Crew', icon: Users, path: `${BASE}/portal` },
    {
      id: 'my-fleet',
      label: 'My Fleet',
      icon: Ship,
      path: `${BASE}/my-fleet`,
      submenu: [
        { id: 'fleet-overview', label: 'Fleet Overview', path: `${BASE}/my-fleet` },
        { id: 'crew-planner', label: 'Crew Visual Planner', path: `${BASE}/my-fleet/planner` },
        { id: 'crew-schedule', label: 'My Schedule', path: `${BASE}/crew/schedule` }
      ]
    },
    { id: 'requests', label: 'My Request', icon: FileText, path: `${BASE}/requests` },
    { id: 'flight-requests', label: 'Flight Request', icon: Plane, path: `${BASE}/flight-requests` },
    {
      id: 'maintenance',
      label: 'Maintenance',
      icon: ShieldCheck,
      path: `${BASE}/maintenance/dashboard`,
      submenu: [
        { id: 'maint-dashboard', label: 'Maintenance Dashboard', path: `${BASE}/maintenance/dashboard` },
        { id: 'compliance-score', label: 'Compliance Score', path: `${BASE}/maintenance/compliance-detail` },
        { id: 'safety-score', label: 'Safety Score', path: `${BASE}/maintenance/safety-detail` },
        { id: 'work-orders', label: 'Work Orders', path: `${BASE}/maintenance/work-orders` },
        { id: 'engine-logs', label: 'Engine Logs', path: `${BASE}/maintenance/engine-logs` },
        { id: 'incidents', label: 'Incident Reports', path: `${BASE}/maintenance/incidents` },
        { id: 'equipment', label: 'Equipment Tree', path: `${BASE}/maintenance/equipment` },
        { id: 'scheduler', label: 'Maintenance Scheduler', path: `${BASE}/maintenance/scheduler` },
        { id: 'inventory', label: 'Spare Parts', path: `${BASE}/maintenance/inventory` },
        { id: 'compliance', label: 'Compliance Tracker', path: `${BASE}/maintenance/compliance` }
      ]
    },
    { id: 'profile', label: 'My Profile', icon: User, path: `${BASE}/profile` }
  ];

  React.useEffect(() => {
    getLivePortalConfig();
  }, []);

  const filteredMenuItems = menuItems.filter((item) => isSectionPermitted('operation', item.id, user));

  const isActive = (path, itemId) => {
    if (location.pathname === path) return true;
    if (path.includes('?tab=')) {
      const [basePath, query] = path.split('?');
      const tab = new URLSearchParams(query).get('tab');
      const currentTab = new URLSearchParams(location.search).get('tab');
      return location.pathname === basePath && currentTab === tab;
    }
    if (itemId === 'my-fleet') {
      return location.pathname.startsWith(`${BASE}/my-fleet`) || location.pathname === `${BASE}/crew/schedule`;
    }
    if (itemId === 'maintenance') return location.pathname.startsWith(`${BASE}/maintenance`);
    return false;
  };

  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isMobile || window.innerWidth < 1024) setSidebarOpen(false);
    navigate(path);
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={handleSidebarToggle}
          style={{ zIndex: 999 }}
        />
      )}
      <div
        id="operation-sidebar"
        className={`client-sidebar-stable shadow-lg transition-all duration-300 flex flex-col h-screen right-0 ${sidebarOpen ? 'w-64 translate-x-0' : 'w-0 translate-x-full'
          } lg:left-0 lg:right-auto lg:translate-x-0 ${sidebarOpen ? 'lg:w-64' : 'lg:w-16'}`}
        style={{
          position: 'fixed',
          top: 0,
          backgroundColor: '#0f1e3c',
          left: 0,
          right: 'auto',
          zIndex: 1000,
          height: '100vh',
          overflow: 'hidden'
        }}
      >
        <div className="p-4" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
          <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {sidebarOpen && (
              <div className="flex items-center">
                <img src="/logo_dex.png?v=2" alt="DexCentral Logo" className="h-8 w-auto" />
                <div className="ml-3">
                  <h2 className="text-lg font-bold" style={{ color: '#1e293b' }}>Operation Portal</h2>
                  <p className="text-xs" style={{ color: '#64748b' }}>View only</p>
                </div>
              </div>
            )}
            {!sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg transition-colors flex items-center justify-center w-10 h-10"
                style={{ color: '#64748b' }}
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
                title="Toggle Sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {filteredMenuItems.map((item) => {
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
                      setExpandedMenus(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                      if (expandedMenus[item.id]) handleNavigation(item.path, e);
                    } else {
                      handleNavigation(item.path, e);
                    }
                  }}
                  title={item.label}
                  className={`${sidebarOpen ? 'w-full' : 'w-10'} flex items-center ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} py-2 rounded-lg transition-colors`}
                  style={
                    active
                      ? {
                        backgroundColor: 'rgba(59,130,246,0.25)',
                        color: '#60a5fa',
                        borderLeft: '3px solid #3b82f6'
                      }
                      : { color: '#94b4d4' }
                  }
                >
                  <Icon className="h-5 w-5 flex-shrink-0" style={{ color: 'inherit' }} />
                  {sidebarOpen && (
                    <>
                      <span className="ml-3 font-medium flex-1 text-left" style={{ color: 'inherit' }}>{item.label}</span>
                      {hasSubmenu && <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} style={{ color: 'inherit' }} />}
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
                          style={
                            subActive
                              ? { backgroundColor: 'rgba(59,130,246,0.25)', color: '#60a5fa', borderLeft: '3px solid #3b82f6' }
                              : { backgroundColor: 'transparent', color: '#94a3b8', borderLeft: '3px solid transparent' }
                          }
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

        <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className={`flex items-center ${sidebarOpen ? '' : 'justify-center'}`}>
            <button type="button" onClick={handleProfileClick} className="flex-shrink-0 rounded-full overflow-hidden border-2 border-transparent" title="Open profile">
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
                <button type="button" onClick={handleProfileClick} className="text-left block w-full truncate rounded-lg py-1 pr-2" style={{ background: 'transparent' }}>
                  <p className="text-sm font-medium truncate" style={{ color: '#ffffff' }}>{user?.fullName || user?.companyName || 'Operation'}</p>
                  <p className="text-xs truncate" style={{ color: '#94b4d4' }}>Operation Account</p>
                </button>
              </div>
            )}
            <button
              onClick={logout}
              className="ml-2 p-1 rounded-lg transition-colors"
              style={{ color: '#94b4d4' }}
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

export default OperationSidebar;
