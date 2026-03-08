import React from 'react';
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
  ChevronDown
} from 'lucide-react';

const VesselSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = React.useState({ moms: true, pms: true });

  // Prevent automatic sidebar state changes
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
    { id: 'crew-list', label: 'Vessel Crew List', icon: Users, path: '/vessel/dashboard/crew-list' },
    { id: 'relievers', label: 'Relievers Update', icon: Users, path: '/vessel/dashboard/relievers' },
    { id: 'reliever-profile', label: 'Reliever Crew Profile', icon: Users, path: '/vessel/dashboard/reliever-profile' },
    { id: 'onboard-profile', label: 'Onboard Crew Profile', icon: Users, path: '/vessel/dashboard/onboard-profile' },
    { id: 'payslips', label: 'Payslips', icon: Download, path: '/vessel/dashboard/payslips' }
  ];

  const momsTabs = [
    { id: 'work-orders', label: 'Work Orders', icon: ClipboardList, path: '/vessel/moms/work-orders' },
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

  // Stable navigation handler
  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(path);
  };

  return (
    <div
      id="vessel-sidebar-unique"
      className={`vessel-sidebar-stable ${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col h-screen`}
      style={{ position: 'relative', zIndex: 1000 }}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center">
              <img
                src="/logo-main1.png"
                alt="CFM Logo"
                className="h-8 w-auto"
              />
              <div className="ml-3">
                <h2 className="text-lg font-bold text-gray-900">Vessel Portal</h2>
                <p className="text-xs text-gray-500">{user?.vessel?.name || 'Vessel'}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleSidebarToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {/* Outbound Section */}
        <div className="mb-6">
          {sidebarOpen && (
            <div className="flex items-center space-x-2 mb-3 px-2">
              <Upload className="h-4 w-4 text-gray-500" />
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Outbound</h3>
            </div>
          )}
          {outboundTabs.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.id}
                onClick={(e) => handleNavigation(item.path, e)}
                className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${active
                  ? 'bg-blue-600 text-white border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                <Icon
                  className="h-5 w-5 flex-shrink-0"
                  style={{
                    color: active
                      ? '#ffffff'
                      : '#4b5563'
                  }}
                />
                {sidebarOpen && (
                  <span className={`ml-3 font-medium ${active ? 'text-white' : 'text-gray-600'}`}>{item.label}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Inbound Section */}
        <div className="pb-4 border-b border-gray-100">
          {sidebarOpen && (
            <div className="flex items-center space-x-2 mb-3 px-2">
              <Download className="h-4 w-4 text-gray-500" />
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Inbound</h3>
            </div>
          )}
          {inboundTabs.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.id}
                onClick={(e) => handleNavigation(item.path, e)}
                className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${active
                  ? 'bg-blue-600 text-white border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                <Icon
                  className="h-5 w-5 flex-shrink-0"
                  style={{
                    color: active
                      ? '#ffffff'
                      : '#4b5563'
                  }}
                />
                {sidebarOpen && (
                  <span className={`ml-3 font-medium ${active ? 'text-white' : 'text-gray-600'}`}>{item.label}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* MOMS Section */}
        <div className="pt-4">
          <button
            onClick={() => sidebarOpen && setExpandedMenus(prev => ({ ...prev, moms: !prev.moms }))}
            className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors text-gray-600 hover:bg-gray-100 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}
          >
            <div className="flex items-center">
              <Wrench className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3 font-semibold text-xs uppercase tracking-wider">MOMS (Maintenance)</span>}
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
                    className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${active
                      ? 'bg-red-600 text-white border-r-2 border-red-700'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {sidebarOpen && (
                      <span className={`ml-3 text-sm ${active ? 'text-white' : 'text-gray-600'}`}>{item.label}</span>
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
            className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors text-gray-600 hover:bg-gray-100 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}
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
                    onClick={(e) => handleNavigation(item.path, e)}
                    className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${active
                      ? 'bg-blue-600 text-white border-r-2 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {sidebarOpen && (
                      <span className={`ml-3 text-sm ${active ? 'text-white' : 'text-gray-600'}`}>{item.label}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
          </div>
          {sidebarOpen && (
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-900">{user?.fullName || 'Vessel User'}</p>
              <p className="text-xs text-gray-500">{user?.role || 'Vessel Master'}</p>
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
  );
};

export default VesselSidebar;
