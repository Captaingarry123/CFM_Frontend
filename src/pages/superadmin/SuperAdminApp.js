import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import SuperAdminDashboard from './SuperAdminDashboard';
import SuperAdminLogin from './SuperAdminLogin';

export default function SuperAdminApp() {
  const { user, loading, checkAuthStatus } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-400">Verifying Super Admin clearance...</p>
        </div>
      </div>
    );
  }

  const isSuperAdmin =
    user &&
    (user.role === 'super_admin' ||
      user.role === 'Super Admin' ||
      user.email === 'superadmin@gmail.com');

  if (!isSuperAdmin) {
    return <SuperAdminLogin onLoginSuccess={() => checkAuthStatus()} />;
  }

  return <SuperAdminDashboard />;
}

