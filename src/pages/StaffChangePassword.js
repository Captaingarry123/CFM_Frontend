import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { setAuthToken, writeAuthSession } from '../utils/authStorage';
import { isPasswordCompliant, PASSWORD_POLICY_DESCRIPTION } from '../utils/passwordPolicy';

/**
 * Forced password change after login when admin enabled "password reset on first login".
 */
export default function StaffChangePassword() {
  const navigate = useNavigate();
  const { userType, setUser, setUserType } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showCur, setShowCur] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);

  const homePath = userType === 'operation' ? '/operation/dashboard' : '/client/portal';

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isPasswordCompliant(newPassword)) {
      toast.error(PASSWORD_POLICY_DESCRIPTION);
      return;
    }
    if (newPassword !== confirm) {
      toast.error('New password and confirmation do not match.');
      return;
    }
    if (currentPassword === newPassword) {
      toast.error('New password must be different from your current password.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/staff/change-password', {
        currentPassword,
        newPassword,
      });
      const { token, user: userData, userType: ut } = data;
      setAuthToken(token);
      writeAuthSession(userData, ut || userType);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      setUser(userData);
      if (ut) setUserType(ut);
      toast.success('Password updated. You can continue to the portal.');
      navigate(homePath, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
        <div className="flex justify-center mb-4">
          <div className="rounded-full bg-primary/10 p-3">
            <Lock className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="text-xl font-bold text-center text-slate-900 mb-1">Set a new password</h1>
        <p className="text-sm text-center text-slate-600 mb-6">
          Your administrator requires a new password before you can use DexCentral. Use a strong password that you have
          not used elsewhere.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Current password</label>
            <div className="relative">
              <input
                type={showCur ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2.5 pr-10 border border-slate-300 rounded-lg text-slate-900"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
                onClick={() => setShowCur(!showCur)}
              >
                {showCur ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">New password</label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2.5 pr-10 border border-slate-300 rounded-lg text-slate-900"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
                onClick={() => setShowNew(!showNew)}
              >
                {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">{PASSWORD_POLICY_DESCRIPTION}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Confirm new password</label>
            <input
              type="password"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? 'Saving…' : 'Update password & continue'}
          </button>
        </form>
      </div>
    </div>
  );
}
