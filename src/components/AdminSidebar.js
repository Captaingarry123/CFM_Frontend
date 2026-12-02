import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';
import { isSectionPermitted, getLivePortalConfig } from '../utils/portalConfigHelper';
import {
  Home,
  Users,
  Building,
  MessageSquare,
  Bell,
  BarChart3,
  Settings,
  User,
  LogOut,
  Menu,
  Plane,
  DollarSign,
  Calendar,
  ShieldCheck,
  FileCheck,
  Activity,
  AlertTriangle,
  ClipboardList,
  Package,
  Ship
} from 'lucide-react';
/////////////////

const AdminSidebar = ({ sidebarOpen, setSidebarOpen, user, logout, reminders = [] }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Prevent automatic sidebar state changes
  const handleSidebarToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSidebarOpen(prev => !prev);
  };

  // Check if user has permission to view flight requests
  const hasFlightPermission = () => {
    // Super Admin has all permissions
    if (user?.role === 'super_admin') {
      return true;
    }
    // If permissions object doesn't exist or flightView is not explicitly false, show it
    // (since flightView defaults to true in the model)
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
    // (similar to flightView - show by default)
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
    { id: 'requests', label: 'Client Requests', icon: MessageSquare, path: '/admin/requests' },
    { id: 'flight-requests', label: 'Flight Requests', icon: Plane, path: '/admin/flight-requests', requiresPermission: 'flightView' },
    { id: 'payroll', label: 'Payroll', icon: DollarSign, path: '/admin/payroll', requiresPermission: 'payrollView' },
    { id: 'reminders', label: 'Reminders', icon: Bell, path: '/admin/reminders', badge: reminders.filter(r => r.status === 'pending').length },
    { id: 'documents', label: 'Documents', icon: FileCheck, path: '/admin/documents' },
    { id: 'compliance', label: 'Compliance Center', icon: FileCheck, path: '/admin/compliance' },

    // MOMS Section
    // { id: 'work-orders', label: 'Work Orders', icon: ClipboardList, path: '/admin/moms/work-orders' },
    // { id: 'engine-logs', label: 'Engine & Deck Logs', icon: Activity, path: '/admin/moms/engine-logs' },
    // { id: 'incident-reports', label: 'Incident Reports', icon: AlertTriangle, path: '/admin/moms/incident-reports' },

    // // PMS Section
    // { id: 'equipment-tree', label: 'Equipment Tree', icon: Ship, path: '/admin/pms/equipment-tree' }, // Reusing Ship icon or similar
    // { id: 'maintenance-scheduler', label: 'Maintenance Scheduler', icon: Calendar, path: '/admin/pms/maintenance-scheduler' },
    // { id: 'spare-parts', label: 'Spare Parts', icon: Package, path: '/admin/pms/spare-parts' },
    // { id: 'compliance-tracker', label: 'Compliance Tracker', icon: ShieldCheck, path: '/admin/pms/compliance-tracker' },

    { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' }
  ];

  const [, setConfigRev] = React.useState(0);

  // Fetch live portal configuration on mount and subscribe to updates
  React.useEffect(() => {
    getLivePortalConfig();
    const handleUpdate = () => setConfigRev((prev) => prev + 1);
    window.addEventListener('portal_config_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('portal_config_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Filter menu items based on permissions and Super Admin portal configuration
  const filteredMenuItems = menuItems.filter(item => {
    if (!isSectionPermitted('admin', item.id, user)) {
      return false;
    }
    // Filter out items that require permissions the user doesn't have
    if (item.requiresPermission === 'flightView') {
      return hasFlightPermission();
    }
    if (item.requiresPermission === 'payrollView') {
      return hasPayrollPermission();
    }
    return true;
  });

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Stable navigation handler
  const handleNavigation = (path, e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(path);
  };

  return (
    <div
      id="admin-sidebar-unique"
      className={`admin-sidebar-stable ${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col h-screen`}
      style={{ position: 'relative', zIndex: 1000 }}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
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
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={(e) => {
                if (item.disabled) {
                  e.preventDefault();
                  e.stopPropagation();
                  return;
                }
                handleNavigation(item.path, e);
              }}
              className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${isActive(item.path)
                ? 'bg-blue-600 text-white border-r-2 border-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <Icon
                className="h-5 w-5 flex-shrink-0"
                style={{
                  color: isActive(item.path)
                    ? '#ffffff'
                    : '#4b5563'
                }}
              />
              {sidebarOpen && (
                <>
                  <span className={`ml-3 font-medium ${isActive(item.path) ? 'text-white' : 'text-gray-600'}`}>{item.label}</span>
                </>
              )}
            </button>
          );
        })}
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
              <p className="text-sm font-medium text-gray-900">{user?.fullName || 'Admin'}</p>
              <p className="text-xs text-gray-500">Administrator</p>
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

export default AdminSidebar;
