import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { isSectionPermitted, getLivePortalConfig } from '../utils/portalConfigHelper';
import './Sidebar.css';
import {
  ClipboardList,
  LogOut,
  Menu,
  User
} from 'lucide-react';

const VesselSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    getLivePortalConfig();
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener('portal_config_updated', handleUpdate);
    return () => window.removeEventListener('portal_config_updated', handleUpdate);
  }, []);

  // Detect mobile like client sidebar
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Stable sidebar toggle handler (mirrors client sidebar)
  const handleSidebarToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSidebarOpen(prev => !prev);
  };

  const outboundTabs = [
    { id: 'daily-crew-list', label: 'Daily Crew List', icon: ClipboardList, path: '/vessel/dashboard/daily-crew-list' }
  ];

  const visibleTabs = useMemo(() => {
    return outboundTabs.filter((tab) => isSectionPermitted('vessel', tab.id, user));
  }, [outboundTabs, user]);

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  // Stable navigation handler
  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();

    // Close sidebar on mobile after navigation
    if (isMobile || window.innerWidth < 1024) {
      setSidebarOpen(false);
    }

    navigate(path);
  };

  const handleProfileClick = () => {
    if (isMobile || window.innerWidth < 1024) setSidebarOpen(false);
    navigate('/vessel/dashboard/profile');
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={handleSidebarToggle}
          style={{ zIndex: 999 }}
        />
      )}
      <div
        id="vessel-sidebar-unique"
        className={`vessel-sidebar-stable fixed top-0 h-full shadow-lg transition-all duration-300 flex flex-col
          right-0
          ${sidebarOpen ? 'w-64 translate-x-0' : 'w-14 translate-x-0'}
          lg:left-0 lg:right-auto lg:translate-x-0
          ${sidebarOpen ? 'lg:w-64' : 'lg:w-16'}
        `}
        style={{
          position: 'fixed',
          top: 0,
          ...(isMobile
            ? { right: 0, left: 'auto' }
            : { left: 0, right: 'auto' }),
          height: '100vh',
          zIndex: 1000,
          backgroundColor: '#0f1e3c',
          color: '#ffffff',
          overflow: 'hidden'
        }}
      >
        {/* Sidebar Header */}
        <div className="p-4" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
          <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {sidebarOpen && (
              <div className="flex items-center">
                <img
                  src="/logo_dex.png?v=2"
                  alt="DexCentral Logo"
                  className="h-8 w-auto"
                />
                <div className="ml-3">
                  <h2 className="text-lg font-bold" style={{ color: '#1e293b' }}>Vessel Portal</h2>
                  <p className="text-xs" style={{ color: '#64748b' }}>{user?.vessel?.name || 'Vessel'}</p>
                </div>
              </div>
            )}
            {!sidebarOpen && (
              <button
                onClick={handleSidebarToggle}
                className="p-2 rounded-lg transition-colors flex items-center justify-center w-10 h-10"
                style={{ color: '#64748b' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}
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
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                title="Toggle Sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className={`flex-1 overflow-y-auto text-slate-200 ${sidebarOpen ? 'p-4 space-y-2' : 'py-6 px-2 flex flex-col items-center space-y-4'}`}>
        <div>
          {visibleTabs.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.id}
                onClick={(e) => handleNavigation(item.path, e)}
                className={`group flex items-center rounded-xl transition-all ${
                  sidebarOpen
                    ? 'w-full px-3 py-2 justify-start'
                    : 'w-10 h-10 justify-center'
                } ${!sidebarOpen && 'relative'}`}
                style={
                  active
                    ? {
                        backgroundColor: 'rgba(59,130,246,0.18)',
                        color: '#60a5fa',
                        boxShadow: sidebarOpen ? '0 0 0 1px rgba(59,130,246,0.4)' : '0 0 0 2px rgba(59,130,246,1)'
                      }
                    : {
                        color: '#94b4d4'
                      }
                }
              >
                <Icon
                  className="h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ color: 'inherit' }}
                />
                {sidebarOpen && (
                  <span className="ml-3 font-medium flex-1 text-left" style={{ color: 'inherit' }}>
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        </nav>

        {/* Sidebar Footer */}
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
                >
                  <p className="text-sm font-medium truncate" style={{ color: '#ffffff' }}>
                    {user?.vessel?.name || user?.loginName || user?.fullName || 'Vessel User'}
                  </p>
                  <p className="text-xs truncate" style={{ color: '#94b4d4' }}>{user?.role || 'Vessel Master'}</p>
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

export default VesselSidebar;
