import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { watchDevicePosition } from '../utils/devicePosition';
import { resolveCityName } from '../utils/reverseGeocode';
import { LogOut, User, Anchor, AlertTriangle } from 'lucide-react';
import { isSectionPermitted, getLivePortalConfig } from '../utils/portalConfigHelper';
import './vessel/vessel-portal-theme.css';

// Import all vessel pages
import DailyCrewList from './vessel/DailyCrewList';
import Timesheet from './vessel/Timesheet';
import CrewReports from './vessel/CrewReports';
import ProvisionsList from './vessel/ProvisionsList';
import VesselInboundCrewList from './vessel/VesselInboundCrewList';
import VesselMyFleet from './vessel/VesselMyFleet';
import VesselParticularsPage from './vessel/VesselParticularsPage';
import VesselAccommodations from './vessel/VesselAccommodations';
import RelieversUpdate from './vessel/RelieversUpdate';
import RelieverCrewProfile from './vessel/RelieverCrewProfile';
import OnboardCrewProfile from './vessel/OnboardCrewProfile';
import VesselPayslips from './vessel/VesselPayslips';
import VesselProfile from './vessel/VesselProfile';
import CrewRankPortal from './vessel/crewPortals/CrewRankPortal';

// Maintenance Placeholders
// MOMS & PMS Components
import WorkOrders from './maintenance/WorkOrders';
import EngineLogs from './maintenance/EngineLogs';
import IncidentReports from './maintenance/IncidentReports';
import MaintenanceScheduler from './maintenance/MaintenanceScheduler';
import ComplianceTracker from './maintenance/ComplianceTracker';
const SpareParts = lazy(() => import('./maintenance/SpareParts'));

const VesselEquipmentPMS = lazy(() => import('./vessel/VesselEquipmentPMS'));
const JobManagement = lazy(() => import('./vessel/JobManagement'));

const VESSEL_DISPLAY_NAME = 'MV DexCentral Voyager';

const VesselSectionGuard = ({ sectionId, element }) => {
  const { user } = useAuth();

  if (!isSectionPermitted('vessel', sectionId, user)) {
    return <Navigate to="/vessel/dashboard/daily-crew-list" replace />;
  }

  return element;
};

const VesselDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const locationSyncRef = useRef({ timestamp: 0, latitude: null, longitude: null });
  const [, setTick] = useState(0);

  useEffect(() => {
    getLivePortalConfig();
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener('portal_config_updated', handleUpdate);
    return () => window.removeEventListener('portal_config_updated', handleUpdate);
  }, []);

  // Debug: Log user on mount
  useEffect(() => {
    console.log('[VESSEL DASHBOARD] Component mounted');
    console.log('[VESSEL DASHBOARD] User:', user);
    console.log('[VESSEL DASHBOARD] User vessel:', user?.vessel);
    console.log('[VESSEL DASHBOARD] Current location:', location.pathname);

    // Test API call
    const testApi = async () => {
      try {
        const response = await api.get('/vessel/test');
        console.log('[VESSEL DASHBOARD] Test API response:', response.data);
      } catch (error) {
        console.error('[VESSEL DASHBOARD] Test API error:', error);
      }
    };
    testApi();

    // Redirect to daily-crew-list if on base dashboard path
    if (location.pathname === '/vessel' || location.pathname === '/vessel/' || location.pathname === '/vessel/dashboard') {
      navigate('/vessel/dashboard/daily-crew-list', { replace: true });
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (!user) return undefined;

    const stopWatch = watchDevicePosition(async (fix) => {
      const prev = locationSyncRef.current;
      const moved = prev.latitude == null
        || Math.abs(prev.latitude - fix.latitude) > 0.0001
        || Math.abs(prev.longitude - fix.longitude) > 0.0001;
      const stale = Date.now() - (prev.timestamp || 0) > 20000;
      if (!moved && !stale) return;
      locationSyncRef.current = {
        timestamp: Date.now(),
        latitude: fix.latitude,
        longitude: fix.longitude
      };
      try {
        const place = await resolveCityName(fix.latitude, fix.longitude);
        await api.post('/vessel/location', {
          latitude: fix.latitude,
          longitude: fix.longitude,
          ...(place ? { place } : {})
        });
      } catch (error) {
        // Next GPS tick retries. No fallback coordinates are sent.
      }
    });
    return () => stopWatch();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/vessel/login');
  };

  const goToProfile = () => navigate('/vessel/dashboard/profile');

  // Crew rank portals own the entire viewport (their own topbar + sidebar),
  // so we hide the master Vessel Portal topbar while a crew member is signed in.
  const isCrewPortalRoute = location.pathname.startsWith('/vessel/crew-portal');

  if (isCrewPortalRoute) {
    return (
      <Routes>
        <Route path="crew-portal/:tierId/*" element={<CrewRankPortal />} />
        <Route path="*" element={<Navigate to="/vessel/dashboard/daily-crew-list" replace />} />
      </Routes>
    );
  }

  return (
    <div className="dexcentral-root vessel-portal-root flex h-screen overflow-hidden">
      {/* Main Content */}
      <div
        className="flex min-h-0 flex-1 flex-col"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          minHeight: '100vh',
          overflowX: 'hidden'
        }}
      >
        {/* Top Brand Bar (replaces the old left sidebar) */}
        <header className="vessel-topbar sticky top-0 z-40 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/vessel/dashboard/daily-crew-list')}
            className="flex items-center gap-3 group focus:outline-none"
            title="Vessel Portal"
          >
            <div className="relative">
              <div className="vessel-topbar-logo flex items-center justify-center overflow-hidden">
                <img
                  src="/logo_dex.png?v=2"
                  alt="DexCentral"
                  className="h-7 w-7 object-contain"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            </div>
            <div className="text-left leading-tight">
              <div className="flex items-center gap-2">
                <span className="vessel-topbar-eyebrow">
                  Vessel Portal
                </span>
                <span className="vessel-topbar-online hidden sm:inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  Online
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Anchor className="h-3.5 w-3.5 text-[var(--depth)]" />
                <span className="vessel-topbar-vessel-name">
                  {VESSEL_DISPLAY_NAME}
                </span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={goToProfile}
              className="vessel-topbar-profile flex items-center gap-2.5 transition-all focus:outline-none"
              title="View profile"
            >
              <div className="vessel-topbar-avatar h-8 w-8 rounded-full flex items-center justify-center overflow-hidden">
                {user?.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="h-4 w-4 text-white" />
                )}
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="vessel-topbar-profile-name truncate max-w-[160px]">
                  {user?.loginName || user?.fullName || 'Vessel User'}
                </p>
                <p className="vessel-topbar-profile-role truncate">
                  {user?.role || 'Vessel Master'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="vessel-topbar-logout flex items-center gap-2 transition-all"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <div
          className="flex-1 min-h-0 flex flex-col overflow-y-auto vessel-content-scale"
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
          <Routes>
            <Route path="dashboard/daily-crew-list" element={<VesselSectionGuard sectionId="daily-crew-list" element={<DailyCrewList />} />} />
            <Route path="dashboard/timesheet" element={<VesselSectionGuard sectionId="timesheet" element={<Timesheet />} />} />
            <Route path="dashboard/crew-reports" element={<VesselSectionGuard sectionId="crew-reports" element={<CrewReports />} />} />
            <Route path="dashboard/provisions" element={<VesselSectionGuard sectionId="provisions" element={<ProvisionsList />} />} />
            <Route path="dashboard/my-fleet" element={<VesselSectionGuard sectionId="my-fleet" element={<VesselMyFleet />} />} />
            <Route path="dashboard/vessel-particulars" element={<VesselSectionGuard sectionId="vessel-particulars" element={<VesselParticularsPage />} />} />
            <Route path="dashboard/crew-list" element={<VesselSectionGuard sectionId="crew-list" element={<VesselInboundCrewList />} />} />
            <Route path="dashboard/accommodations" element={<VesselSectionGuard sectionId="accommodations" element={<VesselAccommodations />} />} />
            <Route path="dashboard/relievers" element={<VesselSectionGuard sectionId="relievers" element={<RelieversUpdate />} />} />
            <Route path="dashboard/reliever-profile" element={<VesselSectionGuard sectionId="reliever-profile" element={<RelieverCrewProfile />} />} />
            <Route path="dashboard/reliever-profile/:crewId" element={<VesselSectionGuard sectionId="reliever-profile" element={<RelieverCrewProfile />} />} />
            <Route path="dashboard/onboard-profile" element={<VesselSectionGuard sectionId="onboard-profile" element={<OnboardCrewProfile />} />} />
            <Route path="dashboard/onboard-profile/:crewId" element={<VesselSectionGuard sectionId="onboard-profile" element={<OnboardCrewProfile />} />} />
            <Route path="dashboard/payslips" element={<VesselSectionGuard sectionId="payslips" element={<VesselPayslips />} />} />
            <Route path="dashboard/profile" element={<VesselSectionGuard sectionId="profile" element={<VesselProfile />} />} />

            {/* MOMS Routes */}
            <Route path="moms/work-orders" element={<VesselSectionGuard sectionId="work-orders" element={<WorkOrders />} />} />
            <Route path="moms/engine-logs" element={<VesselSectionGuard sectionId="engine-logs" element={<EngineLogs />} />} />
            <Route path="moms/incident-reports" element={<VesselSectionGuard sectionId="incident-reports" element={<IncidentReports />} />} />

            {/* PMS Routes */}
            <Route path="pms/equipment" element={<Navigate to="/vessel/pms/equipment-tree" replace />} />
            <Route
              path="pms/equipment-tree"
              element={
                <VesselSectionGuard
                  sectionId="equipment-tree"
                  element={
                    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                      <Suspense
                        fallback={
                          <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-slate-600">
                            Loading equipment tree…
                          </div>
                        }
                      >
                        <VesselEquipmentPMS />
                      </Suspense>
                    </div>
                  }
                />
              }
            />
            <Route
              path="pms/job-management"
              element={
                <VesselSectionGuard
                  sectionId="job-management"
                  element={
                    <Suspense
                      fallback={
                        <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-slate-600">
                          Loading Job Management Module…
                        </div>
                      }
                    >
                      <JobManagement />
                    </Suspense>
                  }
                />
              }
            />
            <Route path="pms/maintenance-scheduler" element={<VesselSectionGuard sectionId="maintenance-scheduler" element={<MaintenanceScheduler />} />} />
            <Route 
              path="pms/spare-parts" 
              element={
                <VesselSectionGuard
                  sectionId="spare-parts"
                  element={
                    <Suspense fallback={<div className="p-8 text-slate-500">Loading inventory module...</div>}>
                      <SpareParts />
                    </Suspense>
                  }
                />
              } 
            />
            <Route path="pms/compliance-tracker" element={<VesselSectionGuard sectionId="compliance-tracker" element={<ComplianceTracker />} />} />
            <Route
              path="dashboard"
              element={
                <div className="p-8">
                  <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Vessel Portal</h1>
                  <p className="text-gray-600">Select a tab from the sidebar to get started.</p>
                </div>
              }
            />
            <Route
              path="*"
              element={
                <div className="p-8">
                  <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Vessel Portal</h1>
                  <p className="text-gray-600">Select a tab from the sidebar to get started.</p>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default VesselDashboard;