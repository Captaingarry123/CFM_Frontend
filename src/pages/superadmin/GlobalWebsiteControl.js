import React, { useState, useEffect } from 'react';
import {
  Power,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
  Clock,
  Radio,
  Server,
  Users,
  Database,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';

export default function GlobalWebsiteControl({ onStatusChange }) {
  const [isOnline, setIsOnline] = useState(true);
  const [maintenanceMessage, setMaintenanceMessage] = useState(
    'The system is undergoing scheduled maintenance. Please check back shortly.'
  );
  const [updatedAt, setUpdatedAt] = useState(null);
  const [updatedBy, setUpdatedBy] = useState('super_admin');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Modals state
  const [showTurnOffModal, setShowTurnOffModal] = useState(false);
  const [showTurnOnModal, setShowTurnOnModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [customMsgInput, setCustomMsgInput] = useState('');

  const fetchStatus = async () => {
    try {
      const data = await superAdminService.getWebsiteStatus();
      if (data) {
        setIsOnline(Boolean(data.isOnline));
        if (data.message) {
          setMaintenanceMessage(data.message);
          setCustomMsgInput(data.message);
        }
        setUpdatedAt(data.updatedAt);
        setUpdatedBy(data.updatedBy || 'super_admin');
      }
    } catch (err) {
      console.error('Failed to fetch website status:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleToggleClick = () => {
    if (isOnline) {
      // Switching OFF requires confirmation modal
      setCustomMsgInput(maintenanceMessage);
      setShowTurnOffModal(true);
    } else {
      // Switching ON requires Super Admin password verification modal
      setPasswordInput('');
      setShowTurnOnModal(true);
    }
  };

  // Turn website OFFLINE
  const handleConfirmTurnOff = async () => {
    setActionLoading(true);
    try {
      const res = await superAdminService.setWebsiteStatus({
        isOnline: false,
        maintenanceMessage: customMsgInput.trim() || maintenanceMessage,
      });

      if (res && res.success) {
        setIsOnline(false);
        setMaintenanceMessage(res.maintenanceMessage || customMsgInput);
        setUpdatedAt(res.updatedAt || new Date());
        setShowTurnOffModal(false);
        toast.error('Global Website is now OFFLINE (HTTP 503 Maintenance Mode Active)', {
          duration: 6000,
          icon: '🔴',
        });
        if (onStatusChange) onStatusChange(false);
      } else {
        toast.error(res?.message || 'Failed to switch website offline');
      }
    } catch (err) {
      console.error('Turn off error:', err);
      toast.error(err.response?.data?.message || 'Failed to switch website offline');
    } finally {
      setActionLoading(false);
    }
  };

  // Turn website ONLINE (Reactivation with Password Verification)
  const handleConfirmTurnOn = async (e) => {
    if (e) e.preventDefault();
    if (!passwordInput.trim()) {
      toast.error('Super Admin password is required to reactivate the website');
      return;
    }

    setActionLoading(true);
    try {
      const res = await superAdminService.setWebsiteStatus({
        isOnline: true,
        password: passwordInput.trim(),
      });

      if (res && res.success) {
        setIsOnline(true);
        setUpdatedAt(res.updatedAt || new Date());
        setShowTurnOnModal(false);
        setPasswordInput('');
        toast.success('Website Successfully Reactivated ONLINE! All portals restored.', {
          duration: 6000,
          icon: '🟢',
        });
        if (onStatusChange) onStatusChange(true);
      } else {
        toast.error(res?.message || 'Failed to reactivate website');
      }
    } catch (err) {
      console.error('Turn on error:', err);
      const msg = err.response?.data?.message || 'Invalid Super Admin password. Reactivation unauthorized.';
      toast.error(msg);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* SECTION CONTAINER */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 shadow-2xl backdrop-blur-xl">
        {/* Ambient Top Glow */}
        <div
          className={`absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
            isOnline ? 'bg-emerald-500/10' : 'bg-red-500/15'
          }`}
        />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-2">
              <Power className="w-3.5 h-3.5 text-amber-400" />
              <span>Root Infrastructure Switch</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
              GLOBAL WEBSITE CONTROL
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Master operational switch for the entire DexCentral ecosystem. Switch between fully operational public &amp; client access or global authorized maintenance mode (HTTP 503). Super Admin recovery gateway remains accessible 24/7.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={fetchStatus}
              disabled={loading}
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/60"
              title="Refresh Current Status"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <div className="text-right hidden sm:block">
              <div className="text-[11px] text-slate-400 font-medium">Last Modified</div>
              <div className="text-xs text-slate-200 font-mono">
                {updatedAt ? new Date(updatedAt).toLocaleTimeString() : 'Current Session'}
              </div>
            </div>
          </div>
        </div>

        {/* LARGE TOGGLE BUTTON AREA */}
        <div className="py-8 flex flex-col items-center justify-center text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
            <Radio className={`w-4 h-4 ${isOnline ? 'text-emerald-400 animate-pulse' : 'text-red-400'}`} />
            <span>Master Platform Switch</span>
          </div>

          {/* THE LARGE TOGGLE BUTTON */}
          <button
            onClick={handleToggleClick}
            disabled={actionLoading}
            className={`group relative overflow-hidden w-full max-w-2xl py-6 px-8 rounded-3xl font-black tracking-wider uppercase text-base sm:text-lg md:text-xl transition-all duration-300 transform active:scale-[0.98] shadow-2xl border ${
              isOnline
                ? 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border-emerald-400/50 shadow-emerald-500/25 ring-4 ring-emerald-500/20'
                : 'bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white border-red-400/50 shadow-red-500/25 ring-4 ring-red-500/20'
            }`}
          >
            {/* Shimmer sweep animation */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10 flex flex-col items-center justify-center gap-2">
              <div className="flex items-center gap-3.5">
                <span
                  className={`inline-block w-4 h-4 rounded-full ${
                    isOnline
                      ? 'bg-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-pulse'
                      : 'bg-red-200 shadow-[0_0_12px_rgba(248,113,113,0.9)] animate-ping'
                  }`}
                />
                <span className="font-extrabold tracking-widest drop-shadow-md">
                  {isOnline ? '🟢 WEBSITE STATUS: ONLINE' : '🔴 WEBSITE STATUS: OFFLINE'}
                </span>
              </div>

              <div className="text-xs font-semibold tracking-normal normal-case opacity-90 flex items-center gap-2">
                {isOnline ? (
                  <span>All portals &amp; APIs live &bull; Click to switch OFFLINE (Maintenance Mode)</span>
                ) : (
                  <span>Maintenance Mode Active (HTTP 503) &bull; Click to Verify &amp; Reactivate ONLINE</span>
                )}
              </div>
            </div>
          </button>

          {/* Subtext info pill */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-red-400'}`} />
              Current State: <strong className={isOnline ? 'text-emerald-400' : 'text-red-400'}>{isOnline ? 'LIVE ONLINE' : 'OFFLINE (MAINTENANCE)'}</strong>
            </span>
            <span>&bull;</span>
            <span>Controlled by: <strong className="text-amber-300 font-mono">{updatedBy}</strong></span>
          </div>
        </div>

        {/* SYSTEM STATUS BREAKDOWN MATRIX */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
          {/* 1. Public Traffic */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-medium">Public &amp; Portals</span>
              <Users className="w-4 h-4 text-slate-500" />
            </div>
            <div className={`text-sm font-bold flex items-center gap-2 ${isOnline ? 'text-emerald-400' : 'text-red-400'}`}>
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-red-500'}`} />
              {isOnline ? 'Permitted (200 OK)' : 'Blocked (HTTP 503)'}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              {isOnline ? 'All client dashboards active' : 'Maintenance screen displayed'}
            </div>
          </div>

          {/* 2. Super Admin Access */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-medium">Super Admin Access</span>
              <Shield className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Always Operational
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              /superadmin gateway unhindered
            </div>
          </div>

          {/* 3. API & Auth Recovery */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-medium">Auth &amp; Recovery</span>
              <Lock className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-sm font-bold text-indigo-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              Online 24/7
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Super Admin login &amp; verify ready
            </div>
          </div>

          {/* 4. Platform Data Integrity */}
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-medium">Database Records</span>
              <Database className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              100% Intact
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              No records deleted or modified
            </div>
          </div>
        </div>

        {/* Maintenance Message Display (if OFFLINE) */}
        {!isOnline && (
          <div className="mt-6 rounded-2xl bg-red-950/30 border border-red-900/40 p-4 text-xs text-red-200 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-red-300 uppercase tracking-wider mb-0.5">
                Active Maintenance Notice Displayed to Users:
              </div>
              <p className="text-slate-300 font-sans">{maintenanceMessage}</p>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================== */}
      {/* MODAL 1: CONFIRM TURN OFFLINE                        */}
      {/* ==================================================== */}
      {showTurnOffModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-red-900/60 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-red-950 border border-red-800 text-red-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Turn Website OFFLINE?</h3>
                <div className="text-xs text-red-400 font-medium">Activate Global Maintenance Mode (HTTP 503)</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Switching the website status to <strong>OFFLINE</strong> will immediately prevent all normal users, staff, and external partners from accessing portal dashboards. All regular API requests will return <strong>HTTP 503 Service Unavailable</strong>.
            </p>

            <div className="bg-slate-950/80 rounded-xl border border-slate-800 p-3.5 mb-5 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Super Admin gateway (/superadmin) remains fully functional</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero data loss: All database records remain 100% intact</span>
              </div>
            </div>

            {/* Custom Maintenance Message Input */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                Public Maintenance Notice
              </label>
              <textarea
                rows={3}
                value={customMsgInput}
                onChange={(e) => setCustomMsgInput(e.target.value)}
                placeholder="Enter maintenance notice displayed to regular users..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowTurnOffModal(false)}
                disabled={actionLoading}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmTurnOff}
                disabled={actionLoading}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-600/30 disabled:opacity-50 flex items-center gap-2"
              >
                <Power className="w-4 h-4" />
                <span>{actionLoading ? 'Switching Offline...' : 'Confirm & Switch OFFLINE'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL 2: CONFIRM TURN ONLINE (PASSWORD VERIFICATION) */}
      {/* ==================================================== */}
      {showTurnOnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <form
            onSubmit={handleConfirmTurnOn}
            className="bg-slate-900 border border-emerald-900/60 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-emerald-950 border border-emerald-800 text-emerald-400">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Reactivate Global Website</h3>
                <div className="text-xs text-emerald-400 font-medium">Super Admin Credential Verification Required</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Restoring the website to <strong>ONLINE</strong> status restores full access across all portals, user accounts, and public modules. Please verify your Super Admin credentials to proceed.
            </p>

            <div className="bg-slate-950/80 rounded-xl border border-slate-800 p-3.5 mb-5 text-xs">
              <div className="text-slate-400 font-medium mb-1">Authenticating Super Admin:</div>
              <div className="text-amber-400 font-mono font-bold">superadmin@gmail.com</div>
            </div>

            {/* Password input */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                Super Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="sa_website_turnon_pass"
                  autoComplete="new-password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter Super Admin password..."
                  autoFocus
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 pr-10 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowTurnOnModal(false)}
                disabled={actionLoading}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading || !passwordInput.trim()}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/30 disabled:opacity-50 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{actionLoading ? 'Verifying Credentials...' : 'Verify & Restore ONLINE'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

