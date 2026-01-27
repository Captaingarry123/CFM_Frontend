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
  User
} from 'lucide-react';

const VesselSidebar = ({ sidebarOpen, setSidebarOpen, user, logout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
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
                className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${
                  active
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
        <div>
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
                className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${
                  active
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
