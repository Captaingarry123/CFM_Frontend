import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SidebarProvider } from './contexts/SidebarContext';
import { UrgentCrewProvider } from './contexts/UrgentCrewContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ScrollToTop from './components/common/ScrollToTop';
import ClientMaintenanceGuard from './components/ClientMaintenanceGuard';

// Lazy-loaded pages (code splitting for smaller initial bundle)
const HomePage = lazy(() => import('./pages/HomePage'));
const LandingHome = lazy(() => import('./landing_page/pages/Home'));
const LandingAbout = lazy(() => import('./landing_page/pages/About'));
const LandingFinance = lazy(() => import('./landing_page/pages/Finance'));
const LandingTraining = lazy(() => import('./landing_page/pages/Training'));
const LandingContact = lazy(() => import('./landing_page/pages/Contact'));
const LandingScheduleConsultation = lazy(() => import('./landing_page/pages/ScheduleConsultation'));
const LandingTrackConsultation = lazy(() => import('./landing_page/pages/TrackConsultation'));
const CareerConsultationForm = lazy(() => import('./landing_page/pages/CareerConsultationForm'));
const LandingBookConsultation = lazy(() => import('./landing_page/pages/BookConsultation'));
const LandingITSolutions = lazy(() => import('./landing_page/pages/ITSolutions'));
const LandingCareers = lazy(() => import('./landing_page/pages/Careers'));
const LandingPricing = lazy(() => import('./landing_page/pages/Pricing'));
const LandingCrewManagement = lazy(() => import('./landing_page/pages/CrewManagementPage'));
const LandingLayout = lazy(() => import('./landing_page/components/LandingLayout'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const ClientLogin = lazy(() => import('./pages/ClientLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ClientPortal = lazy(() => import('./pages/ClientPortal'));
const ClientDashboard = lazy(() => import('./pages/ClientDashboard'));
const CrewManagement = lazy(() => import('./pages/CrewManagement'));
const ClientManagement = lazy(() => import('./pages/ClientManagement'));
const ClientRequests = lazy(() => import('./pages/ClientRequests'));
const ClientUnlockRequests = lazy(() => import('./pages/ClientUnlockRequests'));
const AdminRequests = lazy(() => import('./pages/AdminRequests'));
const AdminUnlockRequests = lazy(() => import('./pages/AdminUnlockRequests'));
const RemindersManagement = lazy(() => import('./pages/RemindersManagement'));
const Reports = lazy(() => import('./pages/Reports'));
const AdminManagement = lazy(() => import('./pages/AdminManagement'));
const Settings = lazy(() => import('./pages/Settings'));
const FleetVesselManagement = lazy(() => import('./pages/FleetVesselManagement'));
const AdminAssignments = lazy(() => import('./pages/AdminAssignments'));
const AdminNotifications = lazy(() => import('./pages/AdminNotifications'));
const AdminConsultations = lazy(() => import('./pages/AdminConsultations'));
const ClientNotifications = lazy(() => import('./pages/ClientNotifications'));
const CrewFlightRequest = lazy(() => import('./pages/CrewFlightRequest'));
const FlightRequestsList = lazy(() => import('./pages/FlightRequestsList'));
const MyFleet = lazy(() => import('./pages/MyFleet'));
const CrewVisualPlanner = lazy(() => import('./pages/CrewVisualPlanner'));
const CrewSchedule = lazy(() => import('./pages/CrewSchedule'));
const VesselCrewList = lazy(() => import('./pages/VesselCrewList'));
const ClientCrewRegistration = lazy(() => import('./pages/ClientCrewRegistration'));
const TrackApplication = lazy(() => import('./pages/TrackApplication'));
const StaffMonitor = lazy(() => import('./pages/StaffMonitor'));
const StaffVesselOutboundData = lazy(() => import('./pages/StaffVesselOutboundData'));
const VesselLogin = lazy(() => import('./pages/VesselLogin'));
const VesselDashboard = lazy(() => import('./pages/VesselDashboard'));
const VesselLocations = lazy(() => import('./pages/VesselLocations'));
const PayrollDashboard = lazy(() => import('./modules/payroll/pages/PayrollDashboard'));
const EmployeePayrollProfiles = lazy(() => import('./modules/payroll/pages/EmployeePayrollProfiles'));
const PayrollRuns = lazy(() => import('./modules/payroll/pages/PayrollRuns'));
const PayrollRunDetail = lazy(() => import('./modules/payroll/pages/PayrollRunDetail'));
const Payslips = lazy(() => import('./modules/payroll/pages/Payslips'));
const PayrollReports = lazy(() => import('./modules/payroll/pages/PayrollReports'));
const PayrollSettings = lazy(() => import('./modules/payroll/pages/PayrollSettings'));
const PayrollCountryManagement = lazy(() => import('./modules/payroll/pages/PayrollCountryManagement'));
const SalaryStructures = lazy(() => import('./modules/payroll/pages/SalaryStructures'));
const PayrollAdvancedAnalysis = lazy(() => import('./modules/payroll/pages/PayrollAdvancedAnalysis'));
const EmployeeSelfService = lazy(() => import('./modules/payroll/pages/EmployeeSelfService'));

// Maintenance Placeholders
// Maintenance Components
const WorkOrders = lazy(() => import('./pages/maintenance/WorkOrders'));
const EngineLogs = lazy(() => import('./pages/maintenance/EngineLogs'));
const IncidentReports = lazy(() => import('./pages/maintenance/IncidentReports'));
const EquipmentTree = lazy(() => import('./pages/maintenance/EquipmentTree'));
const MaintenanceScheduler = lazy(() => import('./pages/maintenance/MaintenanceScheduler'));
const SpareParts = lazy(() => import('./pages/maintenance/SpareParts'));
const ComplianceTracker = lazy(() => import('./pages/maintenance/ComplianceTracker'));
const ClientMaintenanceDashboard = lazy(() => import('./pages/maintenance/ClientMaintenanceDashboard'));
const ComplianceScoreDetail = lazy(() => import('./pages/maintenance/ComplianceScoreDetail'));
const SafetyScoreDetail = lazy(() => import('./pages/maintenance/SafetyScoreDetail'));
const ReportsDownload = lazy(() => import('./pages/maintenance/ReportsDownload'));
const AdminMaintenanceOverview = lazy(() => import('./pages/maintenance/AdminMaintenanceOverview'));
const AdminComplianceCenter = lazy(() => import('./pages/maintenance/AdminComplianceCenter'));

// Admin Routes Component
const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<AdminDashboard />} />
      <Route path="/crew" element={<CrewManagement />} />
      <Route path="/clients" element={<ClientManagement />} />
      <Route path="/vessel-locations" element={<VesselLocations />} />
      <Route path="/fleet-vessel" element={<FleetVesselManagement />} />
      <Route path="/assignments" element={<AdminAssignments />} />
      <Route path="/requests" element={<AdminRequests />} />
      <Route path="/unlock-requests" element={<AdminUnlockRequests />} />
      <Route path="/flight-requests" element={<FlightRequestsList />} />
      <Route path="/flight-request" element={<CrewFlightRequest />} />
      <Route path="/consultations" element={<AdminConsultations />} />
      <Route path="/notifications" element={<AdminNotifications />} />
      <Route path="/reminders" element={<RemindersManagement />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/admin-management" element={<AdminManagement />} />
      <Route path="/settings" element={<Settings />} />
      {/* Maintenance Routes */}
      <Route path="/maintenance" element={<AdminMaintenanceOverview />} />
      <Route path="/compliance" element={<AdminComplianceCenter />} />
      {/* MOMS detail routes for admin */}
      <Route path="/moms/work-orders" element={<WorkOrders />} />
      <Route path="/moms/engine-logs" element={<EngineLogs />} />
      <Route path="/moms/incident-reports" element={<IncidentReports />} />
      {/* PMS detail routes for admin */}
      <Route path="/pms/equipment-tree" element={<EquipmentTree />} />
      <Route path="/pms/maintenance-scheduler" element={<MaintenanceScheduler />} />
      <Route path="/pms/spare-parts" element={<SpareParts />} />
      <Route path="/pms/compliance-tracker" element={<ComplianceTracker />} />
      {/* Payroll Routes */}
      <Route path="/payroll" element={<PayrollDashboard />} />
      <Route path="/payroll/dashboard" element={<PayrollDashboard />} />
      <Route path="/payroll/profiles" element={<EmployeePayrollProfiles />} />
      <Route path="/payroll/runs" element={<PayrollRuns />} />
      <Route path="/payroll/runs/:id" element={<PayrollRunDetail />} />
      <Route path="/payroll/payslips" element={<Payslips />} />
      <Route path="/payroll/reports" element={<PayrollReports />} />
      <Route path="/payroll/countries" element={<PayrollCountryManagement />} />
      <Route path="/payroll/salary-structures" element={<SalaryStructures />} />
      <Route path="/payroll/analysis" element={<PayrollAdvancedAnalysis />} />
      <Route path="/payroll/employee" element={<EmployeeSelfService />} />
      <Route path="*" element={<Navigate to="/admin/dashboard" />} />
    </Routes>
  );
};

// Client Routes Component — paths must include /client so they match location.pathname when under path="/client/*"
const ClientRoutes = () => {
  return (
    <Routes>
      <Route path="/client/portal" element={<ClientPortal />} />
      <Route path="/client/dashboard" element={<ClientDashboard />} />
      <Route path="/client/staff-monitor" element={<StaffMonitor />} />
      <Route path="/client/vessel-outbound-data" element={<StaffVesselOutboundData />} />
      <Route path="/client/vessel-locations" element={<VesselLocations />} />
      <Route path="/client/my-fleet" element={<MyFleet />} />
      <Route path="/client/my-fleet/planner" element={<CrewVisualPlanner />} />
      <Route path="/client/my-fleet/notifications" element={<ClientNotifications />} />
      <Route path="/client/my-fleet/vessel/:vesselId" element={<VesselCrewList />} />
      <Route path="/client/crew/schedule" element={<CrewSchedule />} />
      <Route path="/client/crew/register" element={<ClientCrewRegistration />} />
      <Route path="/client/requests" element={<ClientRequests />} />
      <Route path="/client/unlock-requests" element={<ClientUnlockRequests />} />
      <Route path="/client/flight-requests" element={<FlightRequestsList />} />
      <Route path="/client/flight-request" element={<CrewFlightRequest />} />
      <Route path="/client/notifications" element={<ClientNotifications />} />
      <Route path="/client/maintenance" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
      {/* Client Payroll Routes */}
      <Route path="/client/payroll" element={<PayrollDashboard />} />
      <Route path="/client/payroll/dashboard" element={<PayrollDashboard />} />
      <Route path="/client/payroll/profiles" element={<EmployeePayrollProfiles />} />
      <Route path="/client/payroll/runs" element={<PayrollRuns />} />
      <Route path="/client/payroll/runs/:id" element={<PayrollRunDetail />} />
      <Route path="/client/payroll/payslips" element={<Payslips />} />
      <Route path="/client/payroll/reports" element={<PayrollReports />} />
      <Route path="/client/payroll/settings" element={<PayrollSettings />} />
      <Route path="/client/payroll/salary-structures" element={<SalaryStructures />} />
      <Route path="/client/payroll/employee" element={<EmployeeSelfService />} />
      {/* Maintenance Routes - guarded by Maintenance (MOMS & PMS) permissions */}
      <Route path="/client/maintenance/dashboard" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/work-orders" element={<ClientMaintenanceGuard><WorkOrders /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/engine-logs" element={<ClientMaintenanceGuard><EngineLogs /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/incidents" element={<ClientMaintenanceGuard><IncidentReports /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/equipment" element={<ClientMaintenanceGuard><EquipmentTree /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/scheduler" element={<ClientMaintenanceGuard><MaintenanceScheduler /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/inventory" element={<ClientMaintenanceGuard><SpareParts /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/compliance" element={<ClientMaintenanceGuard><ComplianceTracker /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/compliance-detail" element={<ClientMaintenanceGuard><ComplianceScoreDetail /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/safety-detail" element={<ClientMaintenanceGuard><SafetyScoreDetail /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/reports" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
      <Route path="/client/maintenance/reports-download" element={<ClientMaintenanceGuard requireDownloadReports><ReportsDownload /></ClientMaintenanceGuard>} />
      <Route path="/client/*" element={<Navigate to="/client/portal" replace />} />
    </Routes>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children, userType }) => {
  const { user, userType: currentUserType, loading } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (

      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to appropriate login based on userType
    if (userType === 'client') {
      return <Navigate to="/client/login" />;
    }
    if (userType === 'vessel') {
      return <Navigate to="/vessel/login" />;
    }
    return <Navigate to="/admin/login" />;
  }

  if (userType && currentUserType !== userType) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <ScrollToTop />
        <div className="min-h-screen bg-gray-50">
          <Toaster
            position="top-right"
            containerStyle={{
              zIndex: 10001,
              position: 'fixed',
            }}
            toastOptions={{
              duration: 5000,
              style: {
                background: '#363636',
                color: '#fff',
                zIndex: 10001,
                position: 'relative',
              },
              error: {
                duration: 6000,
                style: {
                  background: '#dc2626',
                  color: '#fff',
                  zIndex: 10001,
                  position: 'relative',
                },
              },
              success: {
                duration: 4000,
                style: {
                  background: '#10b981',
                  color: '#fff',
                  zIndex: 10001,
                  position: 'relative',
                },
              },
            }}
          />

          <Suspense fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading...</p>
              </div>
            </div>
          }>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingLayout transparentNavbar={false}><LandingHome /></LandingLayout>} />
              <Route path="/login" element={<HomePage />} />
              <Route path="/about" element={<LandingLayout><LandingAbout /></LandingLayout>} />
              <Route path="/finance" element={<LandingLayout><LandingFinance /></LandingLayout>} />
              <Route path="/advisory" element={<LandingLayout><LandingTraining /></LandingLayout>} />
              <Route path="/training" element={<Navigate to="/advisory" replace />} />
              <Route path="/contact" element={<LandingLayout><LandingContact /></LandingLayout>} />
              <Route path="/book-consultation" element={<LandingLayout><LandingBookConsultation /></LandingLayout>} />
              <Route path="/schedule-consultation" element={<LandingLayout><LandingScheduleConsultation /></LandingLayout>} />
              <Route path="/track-consultation" element={<LandingLayout><LandingTrackConsultation /></LandingLayout>} />
              <Route path="/career-consultation-form" element={<LandingLayout><CareerConsultationForm /></LandingLayout>} />
              <Route path="/it-solutions" element={<LandingLayout><LandingITSolutions /></LandingLayout>} />
              <Route path="/careers" element={<LandingLayout><LandingCareers /></LandingLayout>} />
              <Route path="/pricing" element={<LandingLayout><LandingPricing /></LandingLayout>} />
              <Route path="/home-old" element={<HomePage />} />
              <Route path="/register" element={<HomePage />} />
              <Route path="/track-application" element={<TrackApplication />} />
              <Route path="/crew-management" element={<LandingLayout><LandingCrewManagement /></LandingLayout>} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/client/login" element={<ClientLogin />} />
              <Route path="/vessel/login" element={<VesselLogin />} />

              {/* Admin Routes */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute userType="admin">
                    <NotificationProvider>
                      <SidebarProvider type="admin">
                        <UrgentCrewProvider>
                          <AdminRoutes />
                        </UrgentCrewProvider>
                      </SidebarProvider>
                    </NotificationProvider>
                  </ProtectedRoute>
                }
              />

              {/* Client Routes */}
              <Route
                path="/client/*"
                element={
                  <ProtectedRoute userType="client">
                    <NotificationProvider>
                      <SidebarProvider type="client">
                        <ClientRoutes />
                      </SidebarProvider>
                    </NotificationProvider>
                  </ProtectedRoute>
                }
              />

              {/* Vessel Routes - provide SidebarProvider so vessel pages using useSidebar work */}
              <Route
                path="/vessel/*"
                element={
                  <ProtectedRoute userType="vessel">
                    <SidebarProvider type="vessel">
                      <VesselDashboard />
                    </SidebarProvider>
                  </ProtectedRoute>
                }
              />

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;


