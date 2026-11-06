import React, { useState, useEffect } from 'react';
import {
  Shield,
  Globe,
  Layers,
  Users,
  Settings,
  LogOut,
  RefreshCw,
  Sparkles,
  Power,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { superAdminService } from '../../services/superAdminService';
import { getLivePortalConfig } from '../../utils/portalConfigHelper';

import SuperAdminPortalManagement from './SuperAdminPortalManagement';
import SuperAdminSectionManagement from './SuperAdminSectionManagement';
import SuperAdminUserManagement from './SuperAdminUserManagement';
import SuperAdminSystemSettings from './SuperAdminSystemSettings';
import DirectPortalSwitcher from './DirectPortalSwitcher';
import GlobalWebsiteControl from './GlobalWebsiteControl';

export default function SuperAdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('website-control');
  const [selectedPortalForSections, setSelectedPortalForSections] = useState('');
  const [stats, setStats] = useState(null);
  const [portals, setPortals] = useState([]);
  const [websiteOnline, setWebsiteOnline] = useState(true);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      // 1. Fetch portals independently with fallback to live public config
      try {
        const portalsData = await superAdminService.getPortals();
        if (portalsData && Array.isArray(portalsData) && portalsData.length > 0) {
          setPortals(portalsData);
        } else {
          const cfg = await getLivePortalConfig(true);
          if (cfg?.portals) {
            const list = Object.entries(cfg.portals).map(([id, p]) => ({
              portalId: p.portalId || id,
              name: p.name,
              category: p.category || (p.name?.includes('Crew') ? 'HR & Crewing' : 'Core'),
              path: p.path,
              isEnabled: p.isEnabled !== false,
              description: p.description,
              icon: p.icon,
              allowedRoles: p.allowedRoles || [],
              sections: p.sections || [],
            }));
            setPortals(list);
          }
        }
      } catch (pErr) {
        console.warn('Direct portals fetch error, attempting fallback:', pErr);
        try {
          const cfg = await getLivePortalConfig(true);
          if (cfg?.portals) {
            const list = Object.entries(cfg.portals).map(([id, p]) => ({
              portalId: p.portalId || id,
              name: p.name,
              category: p.category || (p.name?.includes('Crew') ? 'HR & Crewing' : 'Core'),
              path: p.path,
              isEnabled: p.isEnabled !== false,
              description: p.description,
              icon: p.icon,
              allowedRoles: p.allowedRoles || [],
              sections: p.sections || [],
            }));
            setPortals(list);
          }
        } catch (_) {}
      }

      // 2. Fetch stats and website status
      const [statsData, statusData] = await Promise.all([
        superAdminService.getStats().catch((err) => {
          console.warn('Stats fetch non-blocking error:', err);
          return null;
        }),
        superAdminService.getWebsiteStatus().catch(() => null),
      ]);
      if (statsData) setStats(statsData);
      if (statusData) setWebsiteOnline(Boolean(statusData.isOnline));
    } catch (err) {
      console.error('Failed to load Super Admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if ((activeTab === 'portals' || activeTab === 'sections') && portals.length === 0) {
      loadDashboardData();
    }
  }, [activeTab, portals.length]);

  const handleManagePortalSections = (portalId) => {
    setSelectedPortalForSections(portalId);
    setActiveTab('sections');
  };

  const navTabs = [
    { id: 'website-control', label: 'Global Website Control', icon: Power },
    { id: 'portals', label: 'Portal Management', icon: Globe },
    { id: 'sections', label: 'Section Management', icon: Layers },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand & Badge */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 shadow-md shadow-amber-500/20 ring-2 ring-amber-400/30">
              <Shield className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base tracking-tight">DexCentral</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 uppercase tracking-wider">
                  Super Admin
                </span>
              </div>
              <div className="text-[11px] text-slate-400 hidden sm:block">
                Root Centralized Control Dashboard
              </div>
            </div>

            {/* Quick Live Status Pill in Header */}
            <button
              onClick={() => setActiveTab('website-control')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase border transition-all ml-2 ${
                websiteOnline
                  ? 'bg-emerald-950/70 text-emerald-300 border-emerald-800/80 hover:bg-emerald-900/80'
                  : 'bg-red-950/80 text-red-300 border-red-800/80 hover:bg-red-900/80 animate-pulse'
              }`}
              title="Click to toggle Global Website Control"
            >
              <span className={`w-2 h-2 rounded-full ${websiteOnline ? 'bg-emerald-400' : 'bg-red-400'}`} />
              <span>{websiteOnline ? 'WEBSITE: ONLINE' : 'WEBSITE: OFFLINE'}</span>
            </button>
          </div>

          {/* Quick Actions & Profile */}
          <div className="flex items-center gap-3">
            {/* Quick Launch Portal Switcher */}
            <DirectPortalSwitcher portals={portals} />

            {/* Refresh Button */}
            <button
              onClick={loadDashboardData}
              title="Refresh Data"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            {/* Super Admin User info & Logout */}
            <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
              <div className="text-right hidden md:block">
                <div className="text-xs font-bold text-white">{user?.fullName || 'Super Administrator'}</div>
                <div className="text-[10px] text-amber-400 font-mono">{user?.email || 'superadmin@gmail.com'}</div>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-900/50 transition-colors"
                title="Sign Out of Super Admin"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 overflow-x-auto scrollbar-none">
          <nav className="flex items-center gap-1 py-1.5 min-w-max">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {loading && !stats ? (
          <div className="py-24 text-center">
            <div className="w-12 h-12 border-3 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-slate-400">Loading Centralized Super Admin Systems...</p>
          </div>
        ) : (
          <>
            {activeTab === 'website-control' && (
              <GlobalWebsiteControl
                onStatusChange={(online) => {
                  setWebsiteOnline(online);
                  loadDashboardData();
                }}
              />
            )}

            {activeTab === 'portals' && (
              <SuperAdminPortalManagement
                portals={portals}
                onReload={loadDashboardData}
                onManagePortalSections={handleManagePortalSections}
              />
            )}

            {activeTab === 'sections' && (
              <SuperAdminSectionManagement
                portals={portals}
                selectedPortalId={selectedPortalForSections}
                onReload={loadDashboardData}
              />
            )}

            {activeTab === 'users' && (
              <SuperAdminUserManagement onReload={loadDashboardData} />
            )}

            {activeTab === 'settings' && (
              <SuperAdminSystemSettings onReload={loadDashboardData} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-4 text-center text-[11px] text-slate-500">
        Super Admin Control System &bull; DexCentral Platform Architecture &bull; All Portals, Sections &amp; Users Centralized
      </footer>
    </div>
  );
}
