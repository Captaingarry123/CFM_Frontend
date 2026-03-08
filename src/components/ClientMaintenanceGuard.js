import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * Guards client maintenance routes using Edit Client permissions:
 * - maintenanceDashboardView: required for any /client/maintenance/* route
 * - downloadReports: required for /client/maintenance/reports-download
 */
const ClientMaintenanceGuard = ({ children, requireDownloadReports = false }) => {
  const { user, userType } = useAuth();
  const location = useLocation();

  if (userType !== 'client') return children;

  const hasDashboard = user?.permissions?.maintenanceDashboardView !== undefined
    ? user.permissions.maintenanceDashboardView
    : true;
  const hasDownloadReports = user?.permissions?.downloadReports !== undefined
    ? user.permissions.downloadReports
    : true;

  if (!hasDashboard) {
    return <Navigate to="/client/dashboard" replace state={{ from: location.pathname }} />;
  }
  if (requireDownloadReports && !hasDownloadReports) {
    return <Navigate to="/client/maintenance/dashboard" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default ClientMaintenanceGuard;
