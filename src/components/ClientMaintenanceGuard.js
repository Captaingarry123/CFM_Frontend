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

  if (userType !== 'client' && userType !== 'operation') return children;

  const basePath = userType === 'operation' ? '/operation' : '/client';

  const hasDashboard = user?.permissions?.maintenanceDashboardView !== undefined
    ? user.permissions.maintenanceDashboardView
    : true;
  const hasDownloadReports = user?.permissions?.downloadReports !== undefined
    ? user.permissions.downloadReports
    : true;

  if (!hasDashboard) {
    return <Navigate to={`${basePath}/dashboard`} replace state={{ from: location.pathname }} />;
  }
  if (requireDownloadReports && !hasDownloadReports) {
    return <Navigate to={`${basePath}/maintenance/dashboard`} replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default ClientMaintenanceGuard;
