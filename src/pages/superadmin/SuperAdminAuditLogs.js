import React, { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  Filter,
  Download,
  Clock,
  User,
  Shield,
  Layers,
  Settings,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';

export default function SuperAdminAuditLogs() {
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [entityFilter, setEntityFilter] = useState('');
  const [loading, setLoading] = useState(false);

  // Diff inspection modal
  const [diffModal, setDiffModal] = useState({
    open: false,
    log: null,
  });

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await superAdminService.getAuditLogs({
        page,
        limit: 30,
        search,
        action: actionFilter,
        entityType: entityFilter,
      });
      setLogs(res.logs || []);
      setTotal(res.total || 0);
      setTotalPages(res.totalPages || 1);
    } catch (err) {
      toast.error('Failed to load audit logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [page, actionFilter, entityFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    loadLogs();
  };

  const getActionBadge = (action) => {
    if (action.includes('ENABLE') || action.includes('CREATED') || action.includes('RESTORED') || action.includes('ACTIVATED')) {
      return (
        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          {action}
        </span>
      );
    }
    if (action.includes('DISABLE') || action.includes('DELETED') || action.includes('REMOVED') || action.includes('DEACTIVATED')) {
      return (
        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-500/10 text-red-400 border border-red-500/30">
          {action}
        </span>
      );
    }
    if (action.includes('HIDDEN')) {
      return (
        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
          {action}
        </span>
      );
    }
    return (
      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
        {action}
      </span>
    );
  };

  const exportCSV = () => {
    if (logs.length === 0) return toast.error('No logs to export');
    const headers = ['Timestamp', 'Actor Name', 'Actor Email', 'Action', 'Entity Type', 'Entity Name', 'Details'];
    const rows = logs.map((l) => [
      `"${new Date(l.timestamp).toISOString()}"`,
      `"${l.actorName || ''}"`,
      `"${l.actorEmail || ''}"`,
      `"${l.action || ''}"`,
      `"${l.entityType || ''}"`,
      `"${l.entityName || ''}"`,
      `"${(l.details || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `superadmin_audit_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Audit trail exported as CSV');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-400" />
            Centralized System Audit Trail
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Immutable log recording every portal toggle, section modification, permission alteration, and user change
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-amber-400" />
          <span>Export CSV Trail</span>
        </button>
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center gap-4 justify-between"
      >
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by actor, entity, or action details..."
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={entityFilter}
            onChange={(e) => {
              setEntityFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">All Entities</option>
            <option value="portal">Portals Only</option>
            <option value="section">Sections Only</option>
            <option value="user">Users Only</option>
            <option value="setting">Settings Only</option>
            <option value="feature">Features Only</option>
          </select>

          <select
            value={actionFilter}
            onChange={(e) => {
              setActionFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">All Actions</option>
            <option value="PORTAL_ENABLED">Portal Enabled</option>
            <option value="PORTAL_DISABLED">Portal Disabled</option>
            <option value="SECTION_ENABLED">Section Enabled</option>
            <option value="SECTION_DISABLED">Section Disabled</option>
            <option value="SECTION_HIDDEN">Section Hidden</option>
            <option value="SECTION_REMOVED">Section Removed</option>
            <option value="SECTION_RESTORED">Section Restored</option>
            <option value="USER_CREATED">User Created</option>
            <option value="USER_DEACTIVATED">User Deactivated</option>
            <option value="USER_PASSWORD_RESET">Password Reset</option>
          </select>
        </div>
      </form>

      {/* Audit Log Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Entity</th>
                <th className="py-3 px-4">Details</th>
                <th className="py-3 px-4 text-right">State Diff</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No audit records found matching your filters.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log._id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 whitespace-nowrap text-slate-400 text-[11px]">
                      <div className="text-white font-medium">
                        {new Date(log.timestamp).toLocaleDateString()}
                      </div>
                      <div>{new Date(log.timestamp).toLocaleTimeString()}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-white">{log.actorName}</div>
                      <div className="text-[10px] text-slate-500">{log.actorEmail}</div>
                    </td>

                    <td className="py-3 px-4">{getActionBadge(log.action)}</td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 uppercase font-mono">
                          {log.entityType}
                        </span>
                        <span className="font-medium text-slate-200">{log.entityName}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 max-w-md">
                      <span className="line-clamp-2 text-slate-300 text-xs">{log.details}</span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      {log.previousState || log.newState ? (
                        <button
                          onClick={() => setDiffModal({ open: true, log })}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-medium transition-colors inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Diff</span>
                        </button>
                      ) : (
                        <span className="text-slate-600 text-[10px]">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div>
            Showing <strong className="text-white">{logs.length}</strong> of{' '}
            <strong className="text-white">{total}</strong> total audit records
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-medium text-white">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* State Diff Modal */}
      {diffModal.open && diffModal.log && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  State Change Inspection
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Action: {diffModal.log.action} &bull; Entity: {diffModal.log.entityName}
                </p>
              </div>
              <button
                onClick={() => setDiffModal({ open: false, log: null })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-2 gap-4 max-h-[460px] overflow-y-auto">
              <div>
                <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">Previous State</h4>
                <pre className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-slate-300 overflow-x-auto whitespace-pre-wrap">
                  {diffModal.log.previousState
                    ? JSON.stringify(diffModal.log.previousState, null, 2)
                    : '(Initial state / None)'}
                </pre>
              </div>
              <div>
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">New State</h4>
                <pre className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-slate-300 overflow-x-auto whitespace-pre-wrap">
                  {diffModal.log.newState
                    ? JSON.stringify(diffModal.log.newState, null, 2)
                    : '(Deleted / None)'}
                </pre>
              </div>
            </div>

            <div className="p-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setDiffModal({ open: false, log: null })}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

