import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SidebarProvider } from './contexts/SidebarContext';
import { UrgentCrewProvider } from './contexts/UrgentCrewContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ScrollToTop from './components/common/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
// Landing Page
import LandingHome from './landing_page/pages/Home';
import LandingAdminLogin from './landing_page/pages/AdminLogin';
import LandingAbout from './landing_page/pages/About';
import LandingFinance from './landing_page/pages/Finance';
import LandingTraining from './landing_page/pages/Training';
import LandingContact from './landing_page/pages/Contact';
import LandingScheduleConsultation from './landing_page/pages/ScheduleConsultation';
import LandingITSolutions from './landing_page/pages/ITSolutions';
import LandingCareers from './landing_page/pages/Careers';
import LandingCrewManagement from './landing_page/pages/CrewManagementPage';
import LandingLayout from './landing_page/components/LandingLayout';
// import CrewRegistration from './pages/CrewRegistration';
import AdminLogin from './pages/AdminLogin';
import ClientLogin from './pages/ClientLogin';
import AdminDashboard from './pages/AdminDashboard';
import ClientPortal from './pages/ClientPortal';
import ClientDashboard from './pages/ClientDashboard';
import CrewManagement from './pages/CrewManagement';
import ClientManagement from './pages/ClientManagement';
import ClientRequests from './pages/ClientRequests';
import ClientUnlockRequests from './pages/ClientUnlockRequests';
import AdminRequests from './pages/AdminRequests';
import AdminUnlockRequests from './pages/AdminUnlockRequests';
import RemindersManagement from './pages/RemindersManagement';
import Reports from './pages/Reports';
import AdminManagement from './pages/AdminManagement';
import Settings from './pages/Settings';
import FleetVesselManagement from './pages/FleetVesselManagement';
import AdminAssignments from './pages/AdminAssignments';
import AdminNotifications from './pages/AdminNotifications';
import ClientNotifications from './pages/ClientNotifications';
import CrewFlightRequest from './pages/CrewFlightRequest';
import FlightRequestsList from './pages/FlightRequestsList';
import MyFleet from './pages/MyFleet';
import CrewVisualPlanner from './pages/CrewVisualPlanner';
import CrewSchedule from './pages/CrewSchedule';
import VesselCrewList from './pages/VesselCrewList';
import ClientCrewRegistration from './pages/ClientCrewRegistration';
import TrackApplication from './pages/TrackApplication';
import StaffMonitor from './pages/StaffMonitor';
import StaffVesselOutboundData from './pages/StaffVesselOutboundData';
import VesselLogin from './pages/VesselLogin';
import VesselDashboard from './pages/VesselDashboard';
import VesselLocations from './pages/VesselLocations';

// Payroll Module Pages
import PayrollDashboard from './modules/payroll/pages/PayrollDashboard';
import EmployeePayrollProfiles from './modules/payroll/pages/EmployeePayrollProfiles';
import PayrollRuns from './modules/payroll/pages/PayrollRuns';
import PayrollRunDetail from './modules/payroll/pages/PayrollRunDetail';
import Payslips from './modules/payroll/pages/Payslips';
import PayrollReports from './modules/payroll/pages/PayrollReports';
import PayrollSettings from './modules/payroll/pages/PayrollSettings';
import PayrollCountryManagement from './modules/payroll/pages/PayrollCountryManagement';
import SalaryStructures from './modules/payroll/pages/SalaryStructures';
import PayrollAdvancedAnalysis from './modules/payroll/pages/PayrollAdvancedAnalysis';
import EmployeeSelfService from './modules/payroll/pages/EmployeeSelfService';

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
      <Route path="/notifications" element={<AdminNotifications />} />
      <Route path="/reminders" element={<RemindersManagement />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/admin-management" element={<AdminManagement />} />
      <Route path="/settings" element={<Settings />} />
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

// Client Routes Component
const ClientRoutes = () => {
  return (
    <Routes>

      <Route path="/portal" element={<ClientPortal />} />
      <Route path="/dashboard" element={<ClientDashboard />} />
      <Route path="/staff-monitor" element={<StaffMonitor />} />
      <Route path="/vessel-outbound-data" element={<StaffVesselOutboundData />} />
      <Route path="/vessel-locations" element={<VesselLocations />} />
      <Route path="/my-fleet" element={<MyFleet />} />
      <Route path="/my-fleet/planner" element={<CrewVisualPlanner />} />
      <Route path="/my-fleet/notifications" element={<ClientNotifications />} />
      <Route path="/my-fleet/vessel/:vesselId" element={<VesselCrewList />} />
      <Route path="/crew/schedule" element={<CrewSchedule />} />
      <Route path="/crew/register" element={<ClientCrewRegistration />} />
      <Route path="/requests" element={<ClientRequests />} />
      <Route path="/unlock-requests" element={<ClientUnlockRequests />} />
      <Route path="/flight-requests" element={<FlightRequestsList />} />
      <Route path="/flight-request" element={<CrewFlightRequest />} />
      <Route path="/notifications" element={<ClientNotifications />} />
      {/* Client Payroll Routes */}
      <Route path="/payroll" element={<PayrollDashboard />} />
      <Route path="/payroll/dashboard" element={<PayrollDashboard />} />
      <Route path="/payroll/profiles" element={<EmployeePayrollProfiles />} />
      <Route path="/payroll/runs" element={<PayrollRuns />} />
      <Route path="/payroll/runs/:id" element={<PayrollRunDetail />} />
      <Route path="/payroll/payslips" element={<Payslips />} />
      <Route path="/payroll/reports" element={<PayrollReports />} />
      <Route path="/payroll/settings" element={<PayrollSettings />} />
      <Route path="/payroll/salary-structures" element={<SalaryStructures />} />
      <Route path="/payroll/employee" element={<EmployeeSelfService />} />
      <Route path="*" element={<Navigate to="/client/portal" />} />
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

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingLayout transparentNavbar={false}><LandingHome /></LandingLayout>} />
            <Route path="/login" element={<HomePage />} />
            <Route path="/about" element={<LandingLayout><LandingAbout /></LandingLayout>} />
            <Route path="/finance" element={<LandingLayout><LandingFinance /></LandingLayout>} />
            <Route path="/training" element={<LandingLayout><LandingTraining /></LandingLayout>} />
            <Route path="/contact" element={<LandingLayout><LandingContact /></LandingLayout>} />
            <Route path="/schedule-consultation" element={<LandingLayout><LandingScheduleConsultation /></LandingLayout>} />
            <Route path="/it-solutions" element={<LandingLayout><LandingITSolutions /></LandingLayout>} />
            <Route path="/careers" element={<LandingLayout><LandingCareers /></LandingLayout>} />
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

            {/* Vessel Routes */}
            <Route
              path="/vessel/*"
              element={
                <ProtectedRoute userType="vessel">
                  <VesselDashboard />
                </ProtectedRoute>
              }
            />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;


