import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { LogOut, User, Anchor } from 'lucide-react';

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
const SpareParts = lazy(() => import('./maintenance/SpareParts'));
import ComplianceTracker from './maintenance/ComplianceTracker';

const VesselEquipmentPMS = lazy(() => import('./vessel/VesselEquipmentPMS'));
const JobManagement = lazy(() => import('./vessel/JobManagement'));

const VESSEL_DISPLAY_NAME = 'MV Crewdex Voyager';

const VesselDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const locationSyncRef = useRef({ timestamp: 0, latitude: null, longitude: null });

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
    if (!user || typeof navigator === 'undefined' || !navigator.geolocation) return undefined;

    const minSyncIntervalMs = 30000;
    const minCoordinateDelta = 0.0001;

    const syncLocationToServer = async (latitude, longitude) => {
      const last = locationSyncRef.current;
      const now = Date.now();
      const hasRecentSync = now - last.timestamp < minSyncIntervalMs;
      const latDelta = Math.abs((last.latitude ?? latitude) - latitude);
      const lngDelta = Math.abs((last.longitude ?? longitude) - longitude);
      const hasMeaningfulChange = latDelta > minCoordinateDelta || lngDelta > minCoordinateDelta;

      if (hasRecentSync && !hasMeaningfulChange) return;

      try {
        await api.post('/vessel/location', { latitude, longitude });
        locationSyncRef.current = { timestamp: now, latitude, longitude };
      } catch (error) {
        // Keep silent to avoid noisy UX; maps will refresh on next successful sync.
      }
    };

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords || {};
        if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
          syncLocationToServer(latitude, longitude);
        }
      },
      () => {},
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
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
        <Route path="crew-portal/:tierId" element={<CrewRankPortal />} />
        <Route path="*" element={<Navigate to="/vessel/dashboard/daily-crew-list" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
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
          backgroundColor: '#f9fafb',
          overflowX: 'hidden'
        }}
      >
        {/* Top Brand Bar (replaces the old left sidebar) */}
        <header
          className="vessel-topbar sticky top-0 z-40 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3 border-b border-slate-200/70 backdrop-blur-md"
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f1e3c 100%)',
            color: '#ffffff',
            boxShadow: '0 6px 20px -10px rgba(15, 23, 42, 0.45)'
          }}
        >
          <button
            type="button"
            onClick={() => navigate('/vessel/dashboard/daily-crew-list')}
            className="flex items-center gap-3 group focus:outline-none"
            title="Vessel Portal"
          >
            <div className="relative">
              <div
                className="h-11 w-11 rounded-2xl flex items-center justify-center overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(59,130,246,0.18))',
                  border: '1px solid rgba(148, 197, 255, 0.25)',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)'
                }}
              >
                <img
                  src="/Crewdex.png?v=1"
                  alt="Crewdex"
                  className="h-8 w-8 object-contain"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            </div>
            <div className="text-left leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-sky-300/90">
                  Vessel Portal
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Anchor className="h-3.5 w-3.5 text-sky-400" />
                <span className="text-base sm:text-lg font-black tracking-tight text-white">
                  {VESSEL_DISPLAY_NAME}
                </span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={goToProfile}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full transition-all border border-white/10 hover:border-sky-400/40 hover:bg-white/5 focus:outline-none"
              title="View profile"
            >
              <div className="h-8 w-8 rounded-full flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-600 overflow-hidden ring-2 ring-white/10">
                {user?.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="h-4 w-4 text-white" />
                )}
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-[12px] font-bold text-white truncate max-w-[160px]">
                  {user?.loginName || user?.fullName || 'Vessel User'}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 truncate">
                  {user?.role || 'Vessel Master'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-[12px] font-bold uppercase tracking-wider text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/20 hover:border-rose-400/40 transition-all"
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
            <Route path="dashboard/daily-crew-list" element={<DailyCrewList />} />
            <Route path="dashboard/timesheet" element={<Timesheet />} />
            <Route path="dashboard/crew-reports" element={<CrewReports />} />
            <Route path="dashboard/provisions" element={<ProvisionsList />} />
            <Route path="dashboard/my-fleet" element={<VesselMyFleet />} />
            <Route path="dashboard/vessel-particulars" element={<VesselParticularsPage />} />
            <Route path="dashboard/crew-list" element={<VesselInboundCrewList />} />
            <Route path="dashboard/accommodations" element={<VesselAccommodations />} />
            <Route path="dashboard/relievers" element={<RelieversUpdate />} />
            <Route path="dashboard/reliever-profile" element={<RelieverCrewProfile />} />
            <Route path="dashboard/reliever-profile/:crewId" element={<RelieverCrewProfile />} />
            <Route path="dashboard/onboard-profile" element={<OnboardCrewProfile />} />
            <Route path="dashboard/onboard-profile/:crewId" element={<OnboardCrewProfile />} />
            <Route path="dashboard/payslips" element={<VesselPayslips />} />
            <Route path="dashboard/profile" element={<VesselProfile />} />

            {/* MOMS Routes */}
            <Route path="moms/work-orders" element={<WorkOrders />} />
            <Route path="moms/engine-logs" element={<EngineLogs />} />
            <Route path="moms/incident-reports" element={<IncidentReports />} />

            {/* PMS Routes */}
            <Route path="pms/equipment" element={<Navigate to="/vessel/pms/equipment-tree" replace />} />
            <Route
              path="pms/equipment-tree"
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
            <Route
              path="pms/job-management"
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
            <Route path="pms/maintenance-scheduler" element={<MaintenanceScheduler />} />
            <Route 
              path="pms/spare-parts" 
              element={
                <Suspense fallback={<div className="p-8 text-slate-500">Loading inventory module...</div>}>
                  <SpareParts />
                </Suspense>
              } 
            />
            <Route path="pms/compliance-tracker" element={<ComplianceTracker />} />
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