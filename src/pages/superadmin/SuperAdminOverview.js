import React from 'react';
import {
  Globe,
  CheckCircle2,
  XCircle,
  Users,
  Shield,
  Layers,
  Activity,
  ArrowRight,
  Settings,
  FileText,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import GlobalWebsiteControl from './GlobalWebsiteControl';

export default function SuperAdminOverview({ stats, portals = [], onNavigateTab, onReload }) {
  const portalStats = stats?.portals || { total: 0, active: 0, disabled: 0 };
  const userStats = stats?.users || { total: 0, admins: 0, clients: 0, staff: 0, vesselUsers: 0 };
  const sectionStats = stats?.sections || { total: 0, active: 0, disabled: 0 };
  const recentAudits = stats?.audits?.recent || [];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/50 p-6 md:p-8 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Root Website Administration
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Centralized Super Admin Command
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Complete centralized control over all {portalStats.total} portals, {sectionStats.total} sections, and registered users. Dynamically configure, hide, disable, or restore modules without source code modification.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('website-control')}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-amber-400/20 flex items-center gap-2"
            >
              <span>Website Control</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigateTab('portals')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all flex items-center gap-2"
            >
              <span>Manage Portals</span>
            </button>
          </div>
        </div>
      </div>

      {/* GLOBAL WEBSITE CONTROL SECTION */}
      <GlobalWebsiteControl onStatusChange={onReload} />

      {/* Primary KPI Cards (Expected Result items) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Portals */}
        <div
          onClick={() => onNavigateTab('portals')}
          className="cursor-pointer rounded-2xl bg-slate-900/90 border border-slate-800 p-6 hover:border-indigo-500/50 hover:shadow-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Portals</span>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
              <Globe className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">{portalStats.total}</div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>Across all departments</span>
            <span className="text-indigo-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 font-medium">
              View <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Active Portals */}
        <div
          onClick={() => onNavigateTab('portals')}
          className="cursor-pointer rounded-2xl bg-slate-900/90 border border-slate-800 p-6 hover:border-emerald-500/50 hover:shadow-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Portals</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 tracking-tight">{portalStats.active}</div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>Operational & online</span>
            <span className="text-emerald-400 font-medium">
              {portalStats.total > 0 ? `${Math.round((portalStats.active / portalStats.total) * 100)}% online` : '100%'}
            </span>
          </div>
        </div>

        {/* Disabled Portals */}
        <div
          onClick={() => onNavigateTab('portals')}
          className="cursor-pointer rounded-2xl bg-slate-900/90 border border-slate-800 p-6 hover:border-red-500/50 hover:shadow-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Disabled Portals</span>
            <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400 group-hover:bg-red-500/20 transition-colors">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-red-400 tracking-tight">{portalStats.disabled}</div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>Offline or restricted</span>
            <span className="text-red-400 font-medium">
              {portalStats.disabled > 0 ? 'Action needed' : 'None disabled'}
            </span>
          </div>
        </div>

        {/* Total Users */}
        <div
          onClick={() => onNavigateTab('users')}
          className="cursor-pointer rounded-2xl bg-slate-900/90 border border-slate-800 p-6 hover:border-amber-500/50 hover:shadow-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Users</span>
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition-colors">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">{userStats.total}</div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>{userStats.staff} staff &bull; {userStats.vesselUsers} vessel</span>
            <span className="text-amber-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 font-medium">
              Manage <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/50 border border-slate-800 text-slate-300 text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-800 text-indigo-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">{sectionStats.total}</div>
            <div className="text-slate-400">Total Sections</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-800 text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">{sectionStats.active}</div>
            <div className="text-slate-400">Active Sections</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-800 text-amber-400">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">{stats?.audits?.total || 0}</div>
            <div className="text-slate-400">Audit Trail Events</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-800 text-purple-400">
            <Settings className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">
              {stats?.settings?.maintenanceMode ? 'Maintenance Mode' : 'Live Platform'}
            </div>
            <div className="text-slate-400">Website Status</div>
          </div>
        </div>
      </div>

      {/* Grid: Quick Access Portals & Recent Audit Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Portals Overview (2 columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-amber-400" />
              Core Website Portals
            </h2>
            <button
              onClick={() => onNavigateTab('portals')}
              className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
            >
              View all ({portals.length}) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {portals.slice(0, 6).map((portal) => (
              <div
                key={portal.portalId}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                        {portal.category}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-1.5">{portal.name}</h3>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        portal.isEnabled
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}
                    >
                      {portal.isEnabled ? 'ACTIVE' : 'DISABLED'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4">{portal.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    {(portal.sections || []).length} sections configured
                  </span>
                  <a
                    href={portal.path}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                  >
                    Open <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Recent Audit Log Feed (1 column) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" />
              Recent Audit Activity
            </h2>
            <button
              onClick={() => onNavigateTab('audits')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              Full Trail <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 divide-y divide-slate-800/60 max-h-[440px] overflow-y-auto">
            {recentAudits.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No recent audit events recorded.
              </div>
            ) : (
              recentAudits.map((audit) => (
                <div key={audit._id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                    <span className="font-semibold text-slate-300">{audit.actorName}</span>
                    <span>{new Date(audit.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="text-xs font-medium text-slate-200">
                    {audit.details || audit.action}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 uppercase">
                      {audit.entityType}
                    </span>
                    <span>{audit.entityName}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

