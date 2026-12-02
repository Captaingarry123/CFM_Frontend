import React, { useEffect, useState } from 'react';
import { getStaffValue, setStaffValue } from '../utils/authStorage';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calculator, Menu, User } from 'lucide-react';
import RoiCalculatorModal from './RoiCalculatorModal';
import ProfileAvatarImage from './common/ProfileAvatarImage';
import './PageLayout.css';
import { useAuth } from '../contexts/AuthContext';
import DemoLoginToggle from './admin/DemoLoginToggle';

/**
 * Common PageLayout component for all pages
 * Handles responsive sidebar layout with proper spacing
 * Matches the AdminNotifications page layout structure
 * 
 * @param {React.Component} sidebarComponent - The sidebar component (FixedSidebar or ClientSidebar)
 * @param {Object} sidebarProps - Props to pass to the sidebar component
 * @param {boolean} sidebarOpen - Whether the sidebar is open
 * @param {React.ReactNode} children - Page content
 * @param {React.ReactNode} header - Optional header content (rendered without max-width constraint)
 * @param {string} className - Additional classes for the main container
 */
const PageLayout = ({ 
  sidebarComponent: SidebarComponent, 
  sidebarProps = {},
  sidebarOpen,
  children,
  header,
  className = '',
  showStaffVesselPicker = true
}) => {
  const { setSidebarOpen } = sidebarProps;
  const [isMobile, setIsMobile] = useState(false);
  const [roiCalculatorOpen, setRoiCalculatorOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname || '';
  const isAdminRoute = (location.pathname || '').startsWith('/admin');
  const isClientOrOperationRoute = (location.pathname || '').startsWith('/client') || (location.pathname || '').startsWith('/operation');
  const isDashboardRoute = pathname.includes('/dashboard');
  const assignedVessels = Array.isArray(user?.assignedVessels) ? user.assignedVessels : [];
  const shouldShowStaffVesselPicker = Boolean(user?.isStaff) && isClientOrOperationRoute && isDashboardRoute && assignedVessels.length > 0;
  const [selectedStaffVesselId, setSelectedStaffVesselId] = useState('');

  const getProfilePath = () => {
    const path = location.pathname || '';
    if (path.startsWith('/client')) return '/client/profile';
    if (path.startsWith('/operation')) return '/operation/profile';
    if (path.startsWith('/admin')) return '/admin/profile';
    if (path.startsWith('/vessel')) return '/vessel/profile';
    return null;
  };

  const handleProfileClick = () => {
    const profilePath = getProfilePath();
    if (profilePath) navigate(profilePath);
    if (isMobile && setSidebarOpen) setSidebarOpen(false);
  };
  
  const handleMenuClick = () => {
    if (setSidebarOpen) {
      setSidebarOpen(prev => !prev);
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!shouldShowStaffVesselPicker) return;
    const savedId = getStaffValue('staffActiveVesselId');
    const hasSaved = assignedVessels.some((v) => String(v?._id) === savedId);
    const defaultId = hasSaved ? savedId : String(assignedVessels[0]?._id || '');
    setSelectedStaffVesselId(defaultId);
    if (defaultId) {
      setStaffValue('staffActiveVesselId', defaultId);
    }
  }, [shouldShowStaffVesselPicker, assignedVessels]);

  return (
    <div className={`flex h-screen bg-gray-50 overflow-hidden ${className}`}>
      {/* Sidebar */}
      {SidebarComponent && (
        <SidebarComponent 
          sidebarOpen={sidebarOpen}
          {...sidebarProps}
        />
      )}

      {/* Main Content */}
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'
        }`}
        style={{
          position: 'relative',
          zIndex: isMobile ? 10 : 1, // Higher z-index on mobile to ensure content is visible
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          minHeight: '100vh',
          backgroundColor: '#f9fafb', // Ensure background is visible
          overflowX: 'hidden'
        }}
      >
        {/* Optional Header - Full width, no max-width constraint */}
        {header && (
          <div className="bg-white shadow relative z-10">
            <div className="px-3 sm:px-4 lg:px-6">
              <div className="flex items-center justify-between gap-3">
                {/* Left side - Logo and Title */}
                <div className="flex-1 min-w-0">
                  {header}
                </div>
                {/* Right side - ROI (admin) + Profile + Menu (mobile) */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {isAdminRoute && header && <DemoLoginToggle />}
                  {isAdminRoute && header && (
                    <button
                      type="button"
                      onClick={() => setRoiCalculatorOpen(true)}
                      className="flex w-11 h-11 sm:w-12 sm:h-12 items-center justify-center rounded-full border-2 border-gray-200 bg-white text-emerald-800 flex-shrink-0 shadow-sm ring-2 ring-white hover:border-emerald-600/40 hover:bg-emerald-50/80 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      title="DexCentral Client ROI Calculator"
                      aria-label="Open ROI calculator"
                    >
                      <Calculator className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2} />
                    </button>
                  )}
                  {sidebarProps?.user && (
                    <button
                      type="button"
                      onClick={handleProfileClick}
                      className="flex w-12 h-12 rounded-full overflow-hidden bg-gray-200 border-2 border-gray-200 flex-shrink-0 ring-2 ring-white shadow hover:ring-sky-300 hover:border-sky-300 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
                      title="My Profile"
                      aria-label="My Profile"
                    >
                      {sidebarProps.user.profileImageUrl ? (
                        <ProfileAvatarImage
                          profileImageUrl={sidebarProps.user.profileImageUrl}
                          alt="Profile"
                          className="w-full h-full object-cover"
                          fallback={(
                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                              <User className="h-6 w-6" />
                            </div>
                          )}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <User className="h-6 w-6" />
                        </div>
                      )}
                    </button>
                  )}
                  {setSidebarOpen && isMobile && (
                    <button
                      onClick={handleMenuClick}
                      className="p-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center lg:hidden"
                      title="Toggle Sidebar"
                      aria-label="Toggle Sidebar"
                      style={{ color: '#000000' }}
                    >
                      <Menu className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        <RoiCalculatorModal
          open={isAdminRoute && roiCalculatorOpen}
          onClose={() => setRoiCalculatorOpen(false)}
          sidebarOpen={sidebarOpen}
        />

        {/* Main Content Area - Full width, responsive padding */}
        <div 
          className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6"
          style={{
            width: '100%',
            maxWidth: '100%',
            position: 'relative',
            zIndex: 1,
            overflowX: 'hidden',
            boxSizing: 'border-box',
            minWidth: 0
          }}
        >
          {showStaffVesselPicker && shouldShowStaffVesselPicker && (
            <div className="mb-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
              {assignedVessels.length === 1 ? (
                <p className="text-sm font-semibold text-blue-900">
                  Assigned Vessel: {assignedVessels[0]?.name || 'Vessel'}
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor="staff-vessel-selector" className="text-sm font-semibold text-blue-900">
                    Select Vessel
                  </label>
                  <select
                    id="staff-vessel-selector"
                    value={selectedStaffVesselId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setSelectedStaffVesselId(nextId);
                      setStaffValue('staffActiveVesselId', nextId);
                    }}
                    className="min-w-[240px] rounded-lg border border-blue-300 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {assignedVessels.map((v) => (
                      <option key={String(v?._id)} value={String(v?._id)}>
                        {v?.name || 'Unnamed Vessel'}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};

export default PageLayout;

