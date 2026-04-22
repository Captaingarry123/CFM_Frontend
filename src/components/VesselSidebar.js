import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import {
  Ship,
  Users,
  FileText,
  ClipboardList,
  Package,
  Download,
  Upload,
  LogOut,
  Menu,
  User,
  Wrench,
  Activity,
  AlertTriangle,
  GanttChartSquare as GanttChart,
  Calendar,
  ShieldCheck,
  ChevronDown,
  Building2,
  Info
} from 'lucide-react';

/**
 * When false, "Vessel Crew List" and "Accommodations" are visible but not clickable.
 * Set to true when you want to activate those entries again.
 */
const VESSEL_CREW_LIST_AND_ACCOMMODATIONS_ENABLED = false;

const VesselSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({ moms: true, pms: true });
  const [isMobile, setIsMobile] = useState(false);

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
    { id: 'daily-crew-list', label: 'Daily Crew List', icon: ClipboardList, path: '/vessel/dashboard/daily-crew-list' },
    { id: 'timesheet', label: 'Timesheet', icon: FileText, path: '/vessel/dashboard/timesheet' },
    { id: 'crew-reports', label: 'Crew Reports', icon: FileText, path: '/vessel/dashboard/crew-reports' },
    { id: 'provisions', label: 'Provisions List', icon: Package, path: '/vessel/dashboard/provisions' }
  ];

  const inboundTabs = [
    { id: 'my-fleet', label: 'My Fleet', icon: Ship, path: '/vessel/dashboard/my-fleet' },
    { id: 'vessel-particulars', label: 'Vessel Particulars', icon: Info, path: '/vessel/dashboard/vessel-particulars' },
    { id: 'crew-list', label: 'Vessel Crew List', icon: Users, path: '/vessel/dashboard/crew-list' },
    { id: 'accommodations', label: 'Accommodations', icon: Building2, path: '/vessel/dashboard/accommodations' }
  ];

  const payslipTab = { id: 'payslips', label: 'Payslips', icon: Download, path: '/vessel/dashboard/payslips' };
  const PayslipIcon = payslipTab.icon;

  const momsTabs = [
    { id: 'engine-logs', label: 'Engine & Deck Logs', icon: Activity, path: '/vessel/moms/engine-logs' },
    { id: 'incident-reports', label: 'Incident Reports', icon: AlertTriangle, path: '/vessel/moms/incident-reports' }
  ];

  const pmsTabs = [
    { id: 'equipment-tree', label: 'Equipment Tree', icon: GanttChart, path: '/vessel/pms/equipment-tree' },
    { id: 'maintenance-scheduler', label: 'Maintenance Scheduler', icon: Calendar, path: '/vessel/pms/maintenance-scheduler' },
    { id: 'spare-parts', label: 'Spare Parts', icon: Package, path: '/vessel/pms/spare-parts' },
    { id: 'compliance-tracker', label: 'Compliance Tracker', icon: ShieldCheck, path: '/vessel/pms/compliance-tracker' }
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const isInboundNavDisabled = (item) =>
    !VESSEL_CREW_LIST_AND_ACCOMMODATIONS_ENABLED && (item.id === 'crew-list' || item.id === 'accommodations');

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
                  src="/Crewdex.png?v=1"
                  alt="Crewdex Logo"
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
        {/* Outbound Section */}
        <div className="mb-6">
          {sidebarOpen && (
            <div className="flex items-center space-x-2 mb-3 px-2">
              <Upload className="h-4 w-4" style={{ color: '#94b4d4' }} />
              <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94b4d4' }}>Outbound</h3>
            </div>
          )}
          {outboundTabs.map((item, index) => {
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

        {/* Inbound Section */}
        <div className="pb-4 border-b border-gray-700/60">
          {sidebarOpen && (
            <div className="flex items-center space-x-2 mb-3 px-2">
              <Download className="h-4 w-4" style={{ color: '#94b4d4' }} />
              <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94b4d4' }}>Inbound</h3>
            </div>
          )}
          {inboundTabs.map((item) => {
            const Icon = item.icon;
            const disabled = isInboundNavDisabled(item);
            const active = !disabled && isActive(item.path);
            return (
              <button
                key={item.id}
                type="button"
                disabled={disabled}
                title={disabled ? 'Temporarily unavailable' : undefined}
                onClick={(e) => {
                  if (disabled) {
                    e.preventDefault();
                    return;
                  }
                  handleNavigation(item.path, e);
                }}
                className={`group flex items-center rounded-xl transition-all ${
                  sidebarOpen
                    ? 'w-full px-3 py-2 justify-start'
                    : 'w-10 h-10 justify-center'
                } ${!sidebarOpen && 'relative'} ${disabled ? 'cursor-not-allowed opacity-45' : ''}`}
                style={
                  disabled
                    ? {
                        color: '#64748b',
                        backgroundColor: 'transparent',
                        boxShadow: 'none'
                      }
                    : active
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
                  className={`h-5 w-5 flex-shrink-0 ${disabled ? '' : 'transition-transform group-hover:scale-110'}`}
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

        {/* Payslips (outside Inbound) */}
        <div className="pb-4 border-b border-gray-700/60">
          <button
            key={payslipTab.id}
            onClick={(e) => handleNavigation(payslipTab.path, e)}
            className={`group flex items-center rounded-xl transition-all ${
              sidebarOpen ? 'w-full px-3 py-2 justify-start' : 'w-10 h-10 justify-center'
            }`}
            style={
              isActive(payslipTab.path)
                ? {
                    backgroundColor: 'rgba(59,130,246,0.18)',
                    color: '#60a5fa',
                    boxShadow: sidebarOpen ? '0 0 0 1px rgba(59,130,246,0.4)' : '0 0 0 2px rgba(59,130,246,1)'
                  }
                : { color: '#94b4d4' }
            }
          >
            <PayslipIcon className="h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-110" style={{ color: 'inherit' }} />
            {sidebarOpen && (
              <span className="ml-3 font-medium flex-1 text-left" style={{ color: 'inherit' }}>
                {payslipTab.label}
              </span>
            )}
          </button>
        </div>

        {/* MOMS Section */}
        <div className="pt-4">
          <button
            onClick={() => sidebarOpen && setExpandedMenus(prev => ({ ...prev, moms: !prev.moms }))}
            className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${sidebarOpen ? 'justify-between' : 'justify-center'}`}
            style={{ color: '#94b4d4' }}
          >
            <div className="flex items-center">
              <Wrench className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && (
                <span className="ml-3 font-semibold text-xs uppercase tracking-wider">
                  MOMS (Maintenance)
                </span>
              )}
            </div>
            {sidebarOpen && (
              <ChevronDown className={`h-4 w-4 transition-transform ${expandedMenus.moms ? 'rotate-180' : ''}`} />
            )}
          </button>

          {(expandedMenus.moms || !sidebarOpen) && (
            <div className={`${sidebarOpen ? 'ml-4 mt-2 space-y-1' : 'hidden'}`}>
              {momsTabs.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.id}
                    onClick={(e) => handleNavigation(item.path, e)}
                    className="w-full flex items-center px-3 py-2 rounded-lg transition-colors"
                    style={active ? {
                      backgroundColor: 'rgba(248,113,113,0.25)',
                      color: '#fecaca',
                      borderLeft: '3px solid #f87171'
                    } : {
                      color: '#94b4d4'
                    }}
                    onMouseEnter={e => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = 'rgba(248,113,113,0.25)';
                        e.currentTarget.style.color = '#fecaca';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#94b4d4';
                      }
                    }}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" style={{ color: 'inherit' }} />
                    {sidebarOpen && (
                      <span className="ml-3 text-sm" style={{ color: 'inherit' }}>
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* PMS Section */}
        <div className="pt-2">
          <button
            onClick={() => sidebarOpen && setExpandedMenus(prev => ({ ...prev, pms: !prev.pms }))}
            className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${sidebarOpen ? 'justify-between' : 'justify-center'}`}
            style={{ color: '#94b4d4' }}
          >
            <div className="flex items-center">
              <Package className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3 font-semibold text-xs uppercase tracking-wider">PMS (Planned Maintenance)</span>}
            </div>
            {sidebarOpen && (
              <ChevronDown className={`h-4 w-4 transition-transform ${expandedMenus.pms ? 'rotate-180' : ''}`} />
            )}
          </button>

          {(expandedMenus.pms || !sidebarOpen) && (
            <div className={`${sidebarOpen ? 'ml-4 mt-2 space-y-1' : 'hidden'}`}>
              {pmsTabs.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.id}
                    onClick={(e) => {
                      handleNavigation(item.path, e);
                      if (item.id === 'equipment-tree') {
                        setSidebarOpen(false);
                      }
                    }}
                    className="w-full flex items-center px-3 py-2 rounded-lg transition-colors"
                    style={active ? {
                      backgroundColor: 'rgba(59,130,246,0.25)',
                      color: '#60a5fa',
                      borderLeft: '3px solid #3b82f6'
                    } : {
                      color: '#94b4d4'
                    }}
                    onMouseEnter={e => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.25)';
                        e.currentTarget.style.color = '#60a5fa';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#94b4d4';
                      }
                    }}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" style={{ color: 'inherit' }} />
                    {sidebarOpen && (
                      <span className="ml-3 text-sm" style={{ color: 'inherit' }}>
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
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
