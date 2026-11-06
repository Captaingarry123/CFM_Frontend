import React, { useState, useEffect } from 'react';
import { Settings, Save, AlertTriangle, Shield, Bell, HelpCircle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';

export default function SuperAdminSystemSettings({ onReload }) {
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    maintenanceMessage: 'The system is undergoing scheduled maintenance. Please check back shortly.',
    allowUserRegistration: true,
    demoLoginEnabled: true,
    sessionTimeoutHours: 24,
    announcementBanner: {
      active: false,
      message: '',
      level: 'info',
    },
    security: {
      requireStrongPassword: true,
      maxLoginAttempts: 5,
      lockoutDurationMinutes: 15,
    },
    supportEmail: 'support@dexcentral.net',
    supportPhone: '+1 (555) 019-2834',
  });

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await superAdminService.getSettings();
        if (res) {
          setSettings((prev) => ({
            ...prev,
            ...res,
            announcementBanner: { ...prev.announcementBanner, ...(res.announcementBanner || {}) },
            security: { ...prev.security, ...(res.security || {}) },
          }));
        }
      } catch (err) {
        toast.error('Failed to load system settings');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await superAdminService.updateSettings(settings);
      toast.success(res.message || 'System settings saved successfully');
      if (onReload) onReload();
    } catch (err) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            Global Website Settings
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure platform maintenance, security policies, announcement banners, and support information
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-amber-400/20 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving Settings...' : 'Save All Settings'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Maintenance Mode Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Website Maintenance Mode
            </div>
            <button
              type="button"
              onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                settings.maintenanceMode
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {settings.maintenanceMode ? 'ENABLED (OFFLINE)' : 'DISABLED (LIVE)'}
            </button>
          </div>
          <p className="text-xs text-slate-400">
            When enabled, regular users accessing any portal are shown the maintenance notification screen. Super Admins retain full access.
          </p>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Maintenance Notification Message</label>
            <textarea
              rows={3}
              value={settings.maintenanceMessage}
              onChange={(e) => setSettings({ ...settings, maintenanceMessage: e.target.value })}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* 2. Platform Authentication & Demo Logins */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Shield className="w-4 h-4 text-indigo-400" />
            Authentication & Security Policies
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="text-xs font-semibold text-white">Demo Logins (1-Click Fill)</div>
                <div className="text-[10px] text-slate-400">Allow instant demo role credentials on login pages</div>
              </div>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, demoLoginEnabled: !settings.demoLoginEnabled })}
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                  settings.demoLoginEnabled
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {settings.demoLoginEnabled ? 'Active' : 'Off'}
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="text-xs font-semibold text-white">Allow Seafarer Registration</div>
                <div className="text-[10px] text-slate-400">Public seafarer and candidate portal registration</div>
              </div>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, allowUserRegistration: !settings.allowUserRegistration })}
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                  settings.allowUserRegistration
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {settings.allowUserRegistration ? 'Open' : 'Closed'}
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="text-xs font-semibold text-white">Session Timeout</div>
                <div className="text-[10px] text-slate-400">Automatic token expiry period</div>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={1}
                  max={72}
                  value={settings.sessionTimeoutHours}
                  onChange={(e) => setSettings({ ...settings, sessionTimeoutHours: Number(e.target.value) })}
                  className="w-16 px-2 py-1 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white text-center"
                />
                <span className="text-xs text-slate-400">hrs</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Global Announcement Banner */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Bell className="w-4 h-4 text-purple-400" />
              Global Announcement Banner
            </div>
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  announcementBanner: {
                    ...settings.announcementBanner,
                    active: !settings.announcementBanner.active,
                  },
                })
              }
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                settings.announcementBanner?.active
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {settings.announcementBanner?.active ? 'BANNER ACTIVE' : 'BANNER OFF'}
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Banner Message</label>
            <input
              type="text"
              value={settings.announcementBanner?.message || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  announcementBanner: {
                    ...settings.announcementBanner,
                    message: e.target.value,
                  },
                })
              }
              placeholder="e.g. System upgrade scheduled this Saturday at 02:00 UTC."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Banner Severity</label>
            <select
              value={settings.announcementBanner?.level || 'info'}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  announcementBanner: {
                    ...settings.announcementBanner,
                    level: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="info">Informational (Blue)</option>
              <option value="warning">Warning / Advisory (Amber)</option>
              <option value="critical">Critical Urgent Notice (Red)</option>
            </select>
          </div>
        </div>

        {/* 4. Support & Platform Contacts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            Support & Emergency Contacts
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">System Support Email</label>
            <input
              type="email"
              value={settings.supportEmail || ''}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">24/7 Operations Duty Phone</label>
            <input
              type="text"
              value={settings.supportPhone || ''}
              onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>
    </form>
  );
}

