/**
 * F03 — Audit Trail & Activity Log (live)
 *
 * Used by: MD Director, Directors, DPA, Crewing Manager, Crewing Coordinator
 * GET /api/audit — shared HttpAudit collection (read-only; system writes via middleware)
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import {
  loadAuditLog,
  filterAuditRows,
  describeAuditActivity,
  roleLabel,
  buildAuditQueryParams,
  AUDIT_PAGE_SIZE,
  AUDIT_MODULE_FILTERS,
  AUDIT_RESULT_FILTERS,
  AUDIT_ROLE_FILTERS,
} from '../../services/auditWiring';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { AUDIT_REFRESH_EVENTS } from '../../services/socket';
import './AuditActivityHistoryScreen.css';

function ResultBadge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(100,116,139,.15)', color: '#64748b' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span className="audit-result-badge" style={{ background: c.bg, color: c.color }}>
      {children}
    </span>
  );
}

function buildPageButtons(current, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  if (current > 3) pages.push('…');
  for (let p = Math.max(2, current - 1); p <= Math.min(totalPages - 1, current + 1); p += 1) {
    pages.push(p);
  }
  if (current < totalPages - 2) pages.push('…');
  pages.push(totalPages);
  return pages;
}

const DEFAULT_TABS = [
  { id: 'activity', label: 'Activity History' },
  { id: 'all', label: 'Full Log' },
];

/** Stable default — never use `queryParams = {}` in props (new object every render → refresh loop). */
const EMPTY_QUERY_PARAMS = Object.freeze({});

export default function AuditActivityHistoryScreen({
  title = 'Activity History',
  subtitle = 'See who did what across certificates, approvals, crew changes, and communications.',
  embedded = false,
  readOnly = true,
  showTabs = true,
  tabs = DEFAULT_TABS,
  defaultTab = 'activity',
  queryParams,
  rowFilter = null,
  emptyMessage = 'No activity yet. Changes will appear here automatically as users work in the system.',
  tableTitle,
}) {
  const [tab, setTab] = useState(defaultTab);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(AUDIT_PAGE_SIZE);
  const [expanded, setExpanded] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [resultFilter, setResultFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');

  const queryParamsKey = JSON.stringify(queryParams ?? EMPTY_QUERY_PARAMS);
  const rowFilterKey = JSON.stringify(rowFilter ?? null);

  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput.trim()), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    setPage(1);
    setExpanded(null);
  }, [search, moduleFilter, resultFilter, roleFilter, tab, queryParamsKey, rowFilterKey]);

  const serverPathFilter = useMemo(() => {
    const parsed = rowFilter && typeof rowFilter === 'object' ? rowFilter : null;
    if (!parsed?.pathIncludes) return null;
    const needles = Array.isArray(parsed.pathIncludes) ? parsed.pathIncludes : [parsed.pathIncludes];
    return needles[0] ? String(needles[0]) : null;
  }, [rowFilterKey]);

  const serverMethodFilter = useMemo(() => {
    const parsed = rowFilter && typeof rowFilter === 'object' ? rowFilter : null;
    const methods = parsed?.methods || parsed?.method;
    if (!methods) return null;
    const list = Array.isArray(methods) ? methods : [methods];
    return list[0] ? String(list[0]).toUpperCase() : null;
  }, [rowFilterKey]);

  const fetchKey = JSON.stringify({
    page,
    limit,
    search,
    moduleFilter,
    resultFilter,
    roleFilter,
    queryParamsKey,
    serverPathFilter,
    serverMethodFilter,
  });

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      const baseParams = JSON.parse(queryParamsKey);
      const apiParams = buildAuditQueryParams({
        ...baseParams,
        page,
        limit,
        q: search,
        module: moduleFilter,
        result: resultFilter,
        role: roleFilter,
        path: serverPathFilter || undefined,
        method: serverMethodFilter || undefined,
        includeHistory: true,
      });
      const result = await loadAuditLog(apiParams);
      setRows(Array.isArray(result.items) ? result.items : []);
      setTotal(result.meta?.total || 0);
    } catch (err) {
      const status = err?.response?.status;
      const message = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to load activity history';
      if (!silent) {
        toast.error(status === 403 ? 'Not authorized to view activity history' : message);
      }
      setRows([]);
      setTotal(0);
    } finally {
      if (!silent) setLoading(false);
    }
  }, [fetchKey]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const silentRefresh = useCallback(() => refresh({ silent: true }), [refresh]);
  useLiveSocketRefresh(silentRefresh, AUDIT_REFRESH_EVENTS);

  const filteredRows = useMemo(() => {
    let items = rows;
    if (typeof rowFilter === 'function') {
      items = rowFilter(items);
    } else if (rowFilter && typeof rowFilter === 'object') {
      items = filterAuditRows(items, rowFilter);
    }
    return items;
  }, [rows, rowFilter, rowFilterKey]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  const safePage = Math.min(page, totalPages);
  const showFrom = total === 0 ? 0 : (safePage - 1) * limit + 1;
  const showTo = total === 0 ? 0 : Math.min(safePage * limit, total);
  const pageButtons = buildPageButtons(safePage, totalPages);
  const hasActiveFilters = Boolean(
    search || moduleFilter !== 'all' || resultFilter !== 'all' || roleFilter !== 'all'
  );

  const panelTitle = tableTitle
    || (tab === 'activity' && showTabs ? 'Recent Activity' : 'Complete Activity Log');

  const clearFilters = () => {
    setSearchInput('');
    setSearch('');
    setModuleFilter('all');
    setResultFilter('all');
    setRoleFilter('all');
  };

  return (
    <div className={`audit-activity-screen${embedded ? ' audit-activity-screen--embedded' : ''}`}>
      {!embedded && (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
          <div className="sh-actions">
            <button type="button" className="tbtn" onClick={() => refresh()} disabled={loading}>
              <i className="fa-solid fa-rotate" /> Refresh
            </button>
          </div>
        </div>
      )}

      {readOnly && (
        <div className="audit-readonly-notice">
          <i className="fa-solid fa-clock-rotate-left" /> Activity is recorded automatically. Click any row to see technical details.
        </div>
      )}

      {showTabs ? (
        <ScreenTabs
          tabs={tabs}
          current={tab}
          onChange={setTab}
          actions={embedded ? (
            <button type="button" className="tbtn" onClick={() => refresh()} disabled={loading}>
              <i className="fa-solid fa-rotate" /> Refresh
            </button>
          ) : null}
        />
      ) : null}

      <div className="card audit-activity-card">
        <div className="ch">
          <h3>{panelTitle}</h3>
          <div className="ca audit-activity-count">
            {loading ? 'Loading…' : `Showing ${showFrom}–${showTo} of ${total}`}
          </div>
        </div>

        <div className="audit-activity-toolbar">
          <div className="audit-activity-search-wrap">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <input
              type="search"
              className="audit-activity-search"
              placeholder="Search ID, action, user, module, or details…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label="Search activity history"
            />
          </div>
          <select
            className="audit-activity-filter"
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            aria-label="Filter by module"
          >
            {AUDIT_MODULE_FILTERS.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
          <select
            className="audit-activity-filter"
            value={resultFilter}
            onChange={(e) => setResultFilter(e.target.value)}
            aria-label="Filter by result"
          >
            {AUDIT_RESULT_FILTERS.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
          <select
            className="audit-activity-filter"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            aria-label="Filter by user role"
          >
            {AUDIT_ROLE_FILTERS.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
          {hasActiveFilters ? (
            <button type="button" className="tbtn audit-activity-clear-btn" onClick={clearFilters}>
              Clear filters
            </button>
          ) : null}
        </div>

        <div className="tw audit-activity-table-wrap">
          <table className="audit-activity-table">
            <thead>
              <tr>
                <th className="audit-activity-id-col">#</th>
                <th>When</th>
                <th>User</th>
                <th>Action</th>
                <th>Module</th>
                <th>Details</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="audit-activity-empty">
                    Loading activity…
                  </td>
                </tr>
              )}
              {!loading && filteredRows.length === 0 && (
                <tr>
                  <td colSpan={7} className="audit-activity-empty">
                    {hasActiveFilters ? 'No activity matches your search or filters.' : emptyMessage}
                  </td>
                </tr>
              )}
              {!loading && filteredRows.map((row) => {
                const open = expanded === row.id;
                const activity = describeAuditActivity(row);
                return (
                  <React.Fragment key={row.id}>
                    <tr
                      className={`audit-activity-row${open ? ' is-open' : ''}`}
                      onClick={() => setExpanded(open ? null : row.id)}
                    >
                      <td className="audit-activity-id">{activity.activityId}</td>
                      <td className="audit-activity-when">{activity.when}</td>
                      <td className="audit-activity-user">{activity.actor}</td>
                      <td className="audit-activity-action">{activity.action}</td>
                      <td>
                        <span className="audit-module-badge">{activity.module}</span>
                      </td>
                      <td className="audit-activity-details" title={activity.details}>
                        {activity.details}
                      </td>
                      <td>
                        <ResultBadge tone={activity.resultTone}>{activity.result}</ResultBadge>
                      </td>
                    </tr>
                    {open && (
                      <tr className="audit-body-detail-row">
                        <td colSpan={7}>
                          <div className="audit-body-detail">
                            <div className="audit-body-detail-title">Technical details</div>
                            <div className="audit-body-detail-grid">
                              <div><span>Activity ID</span><strong>{activity.activityId}</strong></div>
                              <div><span>Audit ID</span><strong>{row.id}</strong></div>
                              <div><span>User ID</span><strong>{row.userId || '—'}</strong></div>
                              <div><span>Role</span><strong>{roleLabel(row.role)}</strong></div>
                              <div><span>Method</span><strong>{row.method || '—'}</strong></div>
                              <div><span>API path</span><strong>{row.path || '—'}</strong></div>
                              <div><span>Status code</span><strong>{row.statusCode ?? '—'}</strong></div>
                              <div><span>Duration</span><strong>{row.durationMs != null ? `${row.durationMs} ms` : '—'}</strong></div>
                              <div><span>Timestamp</span><strong>{activity.when}</strong></div>
                            </div>
                            <div className="audit-body-detail-label">Request data</div>
                            <pre className="audit-body-detail-json">
                              {JSON.stringify(row.body || {}, null, 2)}
                            </pre>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {!loading && total > 0 && (
          <div className="audit-activity-pagination">
            <span className="audit-activity-pagination-meta">
              Page {safePage} of {totalPages}
            </span>
            <div className="audit-activity-pagination-btns">
              <button
                type="button"
                className="tbtn"
                disabled={safePage <= 1}
                onClick={() => {
                  setExpanded(null);
                  setPage((p) => Math.max(1, p - 1));
                }}
              >
                <i className="fa-solid fa-angle-left" /> Prev
              </button>
              {pageButtons.map((p, idx) => (
                p === '…' ? (
                  <span key={`audit-page-gap-${idx}`} className="audit-activity-page-ellipsis">…</span>
                ) : (
                  <button
                    key={`audit-page-${p}`}
                    type="button"
                    className={`tbtn${p === safePage ? ' pri' : ''}`}
                    onClick={() => {
                      setExpanded(null);
                      setPage(p);
                    }}
                  >
                    {p}
                  </button>
                )
              ))}
              <button
                type="button"
                className="tbtn"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setExpanded(null);
                  setPage((p) => Math.min(totalPages, p + 1));
                }}
              >
                Next <i className="fa-solid fa-angle-right" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
