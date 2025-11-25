import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SidebarProvider } from './contexts/SidebarContext';
import { UrgentCrewProvider } from './contexts/UrgentCrewContext';
import { NotificationProvider } from './contexts/NotificationContext';

// Pages
import HomePage from './pages/HomePage';
import CrewRegistration from './pages/CrewRegistration';
import AdminLogin from './pages/AdminLogin';
import ClientLogin from './pages/ClientLogin';
import AdminDashboard from './pages/AdminDashboard';
import ClientPortal from './pages/ClientPortal';
import ClientDashboard from './pages/ClientDashboard';
import CrewManagement from './pages/CrewManagement';
import ClientManagement from './pages/ClientManagement';
import ClientRequests from './pages/ClientRequests';
import AdminRequests from './pages/AdminRequests';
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
import VesselCrewList from './pages/VesselCrewList';

// Admin Routes Component
const AdminRoutes = () => {
  return (
        <TestCICD />
    <Routes>
      <Route path="/dashboard" element={<AdminDashboard />} />
      <Route path="/crew" element={<CrewManagement />} />
      <Route path="/clients" element={<ClientManagement />} />
      <Route path="/fleet-vessel" element={<FleetVesselManagement />} />
      <Route path="/assignments" element={<AdminAssignments />} />
      <Route path="/requests" element={<AdminRequests />} />
      <Route path="/flight-requests" element={<FlightRequestsList />} />
      <Route path="/flight-request" element={<CrewFlightRequest />} />
      <Route path="/notifications" element={<AdminNotifications />} />
      <Route path="/reminders" element={<RemindersManagement />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/admin-management" element={<AdminManagement />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<Navigate to="/admin/dashboard" />} />
    </Routes>
  );
};

// Client Routes Component
const ClientRoutes = () => {
  return (
        <TestCICD />
    <Routes>
      <Route path="/portal" element={<ClientPortal />} />
      <Route path="/dashboard" element={<ClientDashboard />} />
      <Route path="/my-fleet" element={<MyFleet />} />
      <Route path="/my-fleet/vessel/:vesselId" element={<VesselCrewList />} />
      <Route path="/requests" element={<ClientRequests />} />
      <Route path="/flight-requests" element={<FlightRequestsList />} />
      <Route path="/flight-request" element={<CrewFlightRequest />} />
      <Route path="/notifications" element={<ClientNotifications />} />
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
        <TestCICD />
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
    return <Navigate to="/admin/login" />;
  }
  
  if (userType && currentUserType !== userType) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  return (
        <TestCICD />
    <AuthProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <div className="min-h-screen bg-gray-50">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
          
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<Navigate to="/" replace />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/client/login" element={<ClientLogin />} />
            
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
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </Router>
    </AuthProvider>
  );
}

export default App;
// CI/CD test Tue Nov 25 08:53:48 UTC 2025
// CI/CD TEST - Pipeline Verification - Tue Nov 25 09:35:01 UTC 2025

// CI/CD TEST COMPONENT - REMOVE AFTER VERIFICATION
export function TestCICD() {
  return (
        <TestCICD />
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'green',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      zIndex: 9999
    }}>
      ✅ CI/CD Working!<br/>{new Date().toLocaleString()}
    </div>
  );
}
