import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import toast from 'react-hot-toast';
import { loadUsersList, invalidateUsersCache } from '../../services/usersWiring';
import { fetchFleetVesselsStats } from '../../services/fleetVesselsApi';
import { fetchLiveCrewChangesForPlanning } from '../../services/crewChangeWiring';
import { loadActiveTasks } from '../../services/tasksWiring';
import { reassignSuperintendentVessel } from '../../services/usersApi';
import { subscribeToLiveRefresh, SUPERINTENDENTS_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import {
  buildSuperintendentRows,
  findSuperintendentForVessel,
} from './superintendentMetrics';
import AddSuperintendentModal from './AddSuperintendentModal';
import SuperintendentModalPortal from './superintendentModalPortal';
import { wireFdPortalSelects } from '../../utils/wireFdPortalSelects';
import { FD_PORTAL_MODAL_ROOT_ID } from './superintendentModalPortal';
import './superintendents-screen.css';

const PAGE_SIZE = 8;

function dedupeSuperintendents(users = []) {
  const seen = new Map();
  (users || []).forEach((user) => {
    const id = String(user?.userId || user?.id || user?._id || '').trim();
    if (!id) return;
    if (!seen.has(id)) seen.set(id, user);
  });
  return [...seen.values()];
}

function formatMetric(value, suffix = '') {
  if (value == null || Number.isNaN(value)) return '0';
  return `${value}${suffix}`;
}

const SuperintendentsScreen = forwardRef(function SuperintendentsScreen(
  { active = true, user },
  ref
) {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [fleetVessels, setFleetVessels] = useState([]);
  const [page, setPage] = useState(1);
  const [detailRow, setDetailRow] = useState(null);
  const [vesselsRow, setVesselsRow] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [reassignOpen, setReassignOpen] = useState(false);
  const [reassignSaving, setReassignSaving] = useState(false);
  const [reassignForm, setReassignForm] = useState({
    vesselId: '',
    toStaffId: '',
    reason: 'Workload rebalancing',
    notes: '',
    effectiveDate: new Date().toISOString().slice(0, 10),
  });

  const fetchSeqRef = useRef(0);
  const socketReadyRef = useRef(false);

  const applyPayload = useCallback((users, vesselsPayload, crewPayload, taskPayload) => {
    const superintendents = dedupeSuperintendents(users).filter(
      (u) => (u.roleKey || u.role) === 'crewing_superintendent'
    );
    const vessels = Array.isArray(vesselsPayload)
      ? vesselsPayload
      : Array.isArray(vesselsPayload?.vessels)
        ? vesselsPayload.vessels
        : [];
    const crewChanges = crewPayload?.upcoming || crewPayload?.calendar || [];
    const tasks = taskPayload?.items || [];
    setFleetVessels(vessels);
    setRows(buildSuperintendentRows(superintendents, vessels, crewChanges, tasks));
  }, []);

  const fetchSuperintendentData = useCallback(async () => {
    const seq = ++fetchSeqRef.current;
    invalidateUsersCache();
    const [{ users }, vesselsPayload, crewPayload, taskPayload] = await Promise.all([
      loadUsersList({ superintendents: 'true', force: true }),
      fetchFleetVesselsStats(user).catch(() => ({ vessels: [] })),
      fetchLiveCrewChangesForPlanning().catch(() => ({ upcoming: [], calendar: [] })),
      loadActiveTasks().catch(() => ({ items: [] })),
    ]);
    if (seq !== fetchSeqRef.current) return null;
    applyPayload(users, vesselsPayload, crewPayload, taskPayload);
    return { users, vesselsPayload, crewPayload, taskPayload };
  }, [user, applyPayload]);

  const refreshLive = useCallback(async () => {
    if (!active) return;
    try {
      await fetchSuperintendentData();
    } catch (err) {
      console.error('[SuperintendentsScreen] live refresh failed', err);
    }
  }, [active, fetchSuperintendentData]);

  const loadData = useCallback(async () => {
    if (!active) return;
    setLoading(true);
    socketReadyRef.current = false;
    try {
      await fetchSuperintendentData();
    } catch (err) {
      console.error('[SuperintendentsScreen] load failed', err);
      toast.error('Could not load superintendents');
      setRows([]);
    } finally {
      setLoading(false);
      socketReadyRef.current = true;
    }
  }, [active, fetchSuperintendentData]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!active) return undefined;
    return subscribeToLiveRefresh(
      SUPERINTENDENTS_REFRESH_EVENTS,
      () => {
        if (!socketReadyRef.current) return;
        refreshLive();
      },
      LIVE_REFRESH_DEBOUNCE_MS
    );
  }, [active, refreshLive]);

  useEffect(() => {
    setPage(1);
  }, [rows.length]);

  useImperativeHandle(ref, () => ({
    openReassign: (prefill = {}) => {
      setReassignForm((prev) => ({
        ...prev,
        vesselId: prefill.vesselId || '',
        toStaffId: prefill.toStaffId || '',
      }));
      setReassignOpen(true);
    },
    refresh: refreshLive,
  }));

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE) || 1);
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const visibleRows = rows.slice(start, start + PAGE_SIZE);
  const showPager = rows.length > PAGE_SIZE;

  const reassignVesselOptions = useMemo(
    () =>
      fleetVessels.map((v) => ({
        id: String(v._id || v.id || ''),
        label: `${v.name || 'Vessel'}${v.vesselType ? ` — ${v.vesselType}` : ''}`,
      })),
    [fleetVessels]
  );

  const currentSuperintendent = useMemo(
    () => findSuperintendentForVessel(reassignForm.vesselId, rows, fleetVessels),
    [reassignForm.vesselId, rows, fleetVessels]
  );

  const currentSuperintendentName = currentSuperintendent?.name
    || (reassignForm.vesselId ? 'Unassigned' : 'Select a vessel first');

  const reassignStaffOptions = useMemo(() => {
    const currentId = currentSuperintendent?.id ? String(currentSuperintendent.id) : '';
    return rows
      .filter((r) => !currentId || String(r.id) !== currentId)
      .map((r) => ({ id: r.id, label: r.name }));
  }, [rows, currentSuperintendent?.id]);

  useEffect(() => {
    if (!reassignOpen || !currentSuperintendent?.id) return;
    setReassignForm((prev) => {
      if (String(prev.toStaffId) !== String(currentSuperintendent.id)) return prev;
      return { ...prev, toStaffId: '' };
    });
  }, [reassignOpen, reassignForm.vesselId, currentSuperintendent?.id]);

  const anyModalOpen = Boolean(detailRow || vesselsRow || addOpen || reassignOpen);

  useEffect(() => {
    if (!anyModalOpen) return undefined;
    let cleanup = () => {};
    const frame = requestAnimationFrame(() => {
      const root = document.getElementById(FD_PORTAL_MODAL_ROOT_ID);
      if (root) cleanup = wireFdPortalSelects(root);
    });
    return () => {
      cancelAnimationFrame(frame);
      cleanup();
    };
  }, [
    anyModalOpen,
    addOpen,
    reassignOpen,
    reassignForm.vesselId,
    reassignForm.toStaffId,
    reassignVesselOptions.length,
    reassignStaffOptions.length,
    fleetVessels.length,
  ]);

  const handleReassignSubmit = async () => {
    if (!reassignForm.vesselId) {
      toast.error('Select a vessel');
      return;
    }
    if (!reassignForm.toStaffId) {
      toast.error('Select the superintendent to reassign to');
      return;
    }
    const fromStaffId = currentSuperintendent?.id ? String(currentSuperintendent.id) : '';
    const toStaffId = String(reassignForm.toStaffId);
    const movedVesselId = String(reassignForm.vesselId);

    setReassignSaving(true);
    try {
      await reassignSuperintendentVessel({
        vesselId: reassignForm.vesselId,
        toStaffId: reassignForm.toStaffId,
        reason: reassignForm.reason,
        notes: reassignForm.notes,
        effectiveDate: reassignForm.effectiveDate,
      });

      setRows((prev) => prev.map((row) => {
        const id = String(row.id);
        if (fromStaffId && id === fromStaffId) {
          return { ...row, vesselCount: Math.max(0, (row.vesselCount || 0) - 1) };
        }
        if (id === toStaffId) {
          return { ...row, vesselCount: (row.vesselCount || 0) + 1 };
        }
        return row;
      }));

      toast.success('Vessel reassigned successfully');
      setReassignOpen(false);
      setReassignForm((prev) => ({ ...prev, vesselId: '', toStaffId: '', notes: '' }));
      invalidateUsersCache();
      await refreshLive();

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('staff_assigned_vessels_changed', {
          detail: { vesselId: movedVesselId, fromStaffId, toStaffId, action: 'vessel_reassigned' },
        }));
      }
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.message || 'Reassignment failed');
    } finally {
      setReassignSaving(false);
    }
  };

  const overloadedRow = useMemo(() => {
    const overloaded = rows.find((r) => r.workload === 'Overloaded');
    if (overloaded) return overloaded;
    return [...rows].sort((a, b) => b.vesselCount - a.vesselCount)[0];
  }, [rows]);

  return (
    <>
      <div className="sh">
        <div>
          <h2>Superintendents</h2>
          <div className="sub">Vessel group oversight — performance, workload, and vessel assignments</div>
        </div>
        <div className="sh-actions">
          <button type="button" className="tbtn pri" onClick={() => setAddOpen(true)}>
            <i className="fa-solid fa-user-plus" aria-hidden /> Add / New
          </button>
          <button type="button" className="tbtn blue" onClick={() => setReassignOpen(true)}>
            <i className="fa-solid fa-plus" aria-hidden /> Reassign Vessel
          </button>
        </div>
      </div>

      <div className="card fd-superintendents-card">
        {loading ? (
          <div className="fd-supt-loading">
            <i className="fa-solid fa-spinner fa-spin" aria-hidden /> Loading superintendents…
          </div>
        ) : (
          <>
            <div className="fd-supt-table-wrap">
              <table className="fd-supt-table">
                <thead>
                  <tr>
                    <th className="fd-supt-col-name">Name</th>
                    <th className="fd-supt-col-segment">Segment</th>
                    <th className="fd-supt-col-num">Vessels</th>
                    <th className="fd-supt-col-num">Total Crew</th>
                    <th className="fd-supt-col-num">Avg Manning</th>
                    <th className="fd-supt-col-num">Open NCRs</th>
                    <th className="fd-supt-col-num">PSC Def.</th>
                    <th className="fd-supt-col-num">Overdue CC</th>
                    <th className="fd-supt-col-workload">Workload</th>
                    <th className="fd-supt-col-kpi">KPI</th>
                    <th className="fd-supt-col-actions">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.length ? (
                    visibleRows.map((row) => (
                      <tr key={row.id}>
                        <td className="fd-supt-col-name">
                          <strong>{row.name}</strong>
                        </td>
                        <td className="fd-supt-col-segment">{row.segment}</td>
                        <td className="fd-supt-col-num fd-supt-num">{row.vesselCount}</td>
                        <td className="fd-supt-col-num fd-supt-num">{row.totalCrew}</td>
                        <td className="fd-supt-col-num">
                          {row.avgManning != null ? (
                            <span className={row.avgManning < 93 ? 'fd-supt-manning-low' : 'fd-supt-manning-ok'}>
                              {row.avgManning}%
                            </span>
                          ) : (
                            <span className="fd-supt-num">—</span>
                          )}
                        </td>
                        <td className="fd-supt-col-num fd-supt-num">{formatMetric(row.openNcrs)}</td>
                        <td className="fd-supt-col-num fd-supt-num">{formatMetric(row.pscDeficiencies)}</td>
                        <td className="fd-supt-col-num fd-supt-num">{formatMetric(row.overdueChanges)}</td>
                        <td className="fd-supt-col-workload">
                          <span className={`b ${row.workloadCls}`}>{row.workload}</span>
                        </td>
                        <td className="fd-supt-col-kpi">
                          <span className={`b ${row.kpiCls}`}>{row.kpiStatus}</span>
                        </td>
                        <td className="fd-supt-col-actions">
                          <div className="fd-supt-actions">
                            <button type="button" className="tbtn" onClick={() => setDetailRow(row)}>
                              Details
                            </button>
                            <button type="button" className="tbtn blue" onClick={() => setVesselsRow(row)}>
                              Vessels
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={11} style={{ textAlign: 'center', padding: 20, color: 'var(--text2)' }}>
                        No superintendents in live directory yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {showPager ? (
              <div className="fd-supt-pager">
                <div>
                  Showing <strong>{start + 1}-{Math.min(start + PAGE_SIZE, rows.length)}</strong> of{' '}
                  <strong>{rows.length}</strong>
                </div>
                <div className="fd-supt-pager-controls">
                  <button type="button" className="fd-supt-pager-btn" disabled={safePage <= 1} onClick={() => setPage(1)} aria-label="First page">
                    <i className="fa-solid fa-angles-left" aria-hidden />
                  </button>
                  <button type="button" className="fd-supt-pager-btn" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} aria-label="Previous page">
                    <i className="fa-solid fa-chevron-left" aria-hidden />
                  </button>
                  <span>
                    Page <strong>{safePage}</strong> / {totalPages}
                  </span>
                  <button type="button" className="fd-supt-pager-btn" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} aria-label="Next page">
                    <i className="fa-solid fa-chevron-right" aria-hidden />
                  </button>
                  <button type="button" className="fd-supt-pager-btn" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)} aria-label="Last page">
                    <i className="fa-solid fa-angles-right" aria-hidden />
                  </button>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>

      {overloadedRow ? (
        <div className="ai-panel" style={{ marginTop: 14 }}>
          <div className="ai-label">
            <i className="fa-solid fa-robot" aria-hidden /> AI WORKLOAD ANALYSIS
          </div>
          <p>
            <strong>{overloadedRow.name} is {overloadedRow.workload === 'Overloaded' ? 'overloaded' : 'approaching capacity'}</strong>
            {' '}— {overloadedRow.vesselCount} vessel{overloadedRow.vesselCount === 1 ? '' : 's'} ({overloadedRow.segment})
            with {overloadedRow.openNcrs} open NCR{overloadedRow.openNcrs === 1 ? '' : 's'} and {overloadedRow.pscDeficiencies} PSC-related task{overloadedRow.pscDeficiencies === 1 ? '' : 's'}.
            {overloadedRow.overdueChanges > 0
              ? ` ${overloadedRow.overdueChanges} overdue crew change${overloadedRow.overdueChanges === 1 ? '' : 's'} need attention.`
              : ''}
            {' '}Consider reassigning vessels to balance workload across the team.
          </p>
        </div>
      ) : null}

      {(detailRow || vesselsRow || addOpen || reassignOpen) ? (
      <SuperintendentModalPortal>
      {detailRow ? (
        <div className="modal-overlay open fd-supt-modal-overlay" onClick={(e) => e.target.classList.contains('modal-overlay') && setDetailRow(null)}>
          <div className="modal show fd-supt-dialog fd-supt-dialog--wide" role="dialog" aria-modal="true">
            <div className="mhdr fd-supt-mhdr">
              <h3><i className="fa-solid fa-user-tie fd-supt-mhdr-icon" aria-hidden /> Superintendent Details</h3>
              <button type="button" className="fd-supt-icon-btn" onClick={() => setDetailRow(null)} aria-label="Close">
                <i className="fa-solid fa-times" aria-hidden />
              </button>
            </div>
            <div className="mbody fd-supt-modal-body">
              <div className="fd-supt-detail-grid">
                <div className="fd-supt-detail-cell">
                  <label>Name</label>
                  <div className="fd-supt-detail-value">{detailRow.name}</div>
                </div>
                <div className="fd-supt-detail-cell">
                  <label>Segment</label>
                  <div className="fd-supt-detail-value">{detailRow.segment}</div>
                </div>
                <div className="fd-supt-detail-cell">
                  <label>Email</label>
                  <div className="fd-supt-detail-value fd-supt-detail-email">{detailRow.user?.email || '—'}</div>
                </div>
                <div className="fd-supt-detail-cell">
                  <label>Status</label>
                  <div><span className={`b ${detailRow.kpiCls}`}>{detailRow.kpiStatus}</span></div>
                </div>
                <div className="fd-supt-detail-cell fd-supt-detail-cell--metric">
                  <label>Vessels Assigned</label>
                  <div className="fd-supt-detail-value fd-supt-detail-num">{detailRow.vesselCount}</div>
                </div>
                <div className="fd-supt-detail-cell fd-supt-detail-cell--metric">
                  <label>Total Crew (POB)</label>
                  <div className="fd-supt-detail-value fd-supt-detail-num">{detailRow.totalCrew}</div>
                </div>
                <div className="fd-supt-detail-cell fd-supt-detail-cell--metric">
                  <label>Avg Manning</label>
                  <div className={`fd-supt-detail-value fd-supt-detail-num ${detailRow.avgManning != null && detailRow.avgManning < 90 ? 'fd-supt-detail-warn' : ''}`}>
                    {detailRow.avgManning != null ? `${detailRow.avgManning}%` : '—'}
                  </div>
                </div>
                <div className="fd-supt-detail-cell">
                  <label>Workload</label>
                  <div><span className={`b ${detailRow.workloadCls}`}>{detailRow.workload}</span></div>
                </div>
                <div className="fd-supt-detail-cell fd-supt-detail-cell--metric">
                  <label>Open NCRs</label>
                  <div className={`fd-supt-detail-value fd-supt-detail-num ${detailRow.openNcrs > 0 ? 'fd-supt-detail-warn' : ''}`}>
                    {detailRow.openNcrs}
                  </div>
                </div>
                <div className="fd-supt-detail-cell fd-supt-detail-cell--metric">
                  <label>PSC Tasks</label>
                  <div className={`fd-supt-detail-value fd-supt-detail-num ${detailRow.pscDeficiencies > 0 ? 'fd-supt-detail-warn' : ''}`}>
                    {detailRow.pscDeficiencies}
                  </div>
                </div>
                <div className="fd-supt-detail-cell fd-supt-detail-full fd-supt-detail-vessels">
                  <label>Assigned Vessels</label>
                  {detailRow.vessels.length ? (
                    <div className="fd-supt-detail-vessel-tags">
                      {detailRow.vessels.map((v) => (
                        <span key={v._id || v.id || v.name} className="fd-supt-vessel-tag">
                          <i className="fa-solid fa-ship" aria-hidden />
                          {v.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="fd-supt-detail-empty">No vessels assigned yet</div>
                  )}
                </div>
              </div>
            </div>
            <div className="mfoot fd-supt-mfoot">
              <button type="button" className="fd-supt-btn fd-supt-btn-ghost" onClick={() => setDetailRow(null)}>
                Close
              </button>
              <button
                type="button"
                className="fd-supt-btn fd-supt-btn-primary"
                onClick={() => {
                  setReassignForm((prev) => ({ ...prev, toStaffId: detailRow.id }));
                  setDetailRow(null);
                  setReassignOpen(true);
                }}
              >
                <i className="fa-solid fa-sitemap" aria-hidden />
                Reassign Vessel
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {vesselsRow ? (
        <div className="modal-overlay open fd-supt-modal-overlay" onClick={(e) => e.target.classList.contains('modal-overlay') && setVesselsRow(null)}>
          <div className="modal show fd-supt-dialog" role="dialog" aria-modal="true">
            <div className="mhdr fd-supt-mhdr">
              <h3><i className="fa-solid fa-ship fd-supt-mhdr-icon fd-supt-mhdr-icon--teal" aria-hidden /> Vessels — {vesselsRow.name}</h3>
              <button type="button" className="fd-supt-icon-btn" onClick={() => setVesselsRow(null)} aria-label="Close">
                <i className="fa-solid fa-times" aria-hidden />
              </button>
            </div>
            <div className="mbody fd-supt-modal-body">
              {vesselsRow.vessels.length ? (
                <div className="fd-supt-vessel-list">
                  {vesselsRow.vessels.map((v) => (
                    <div key={v._id || v.id || v.name} className="fd-supt-vessel-item">
                      <div className="fd-supt-vessel-item-main">
                        <div className="fd-supt-vessel-icon" aria-hidden>
                          <i className="fa-solid fa-ship" />
                        </div>
                        <div>
                          <strong>{v.name}</strong>
                          <div className="fd-supt-vessel-meta">
                            {v.vesselType || v.crewMatrix?.vesselType || 'Vessel'}
                            {' · '}
                            POB {v.stats?.onBoardCount ?? 0}
                            {v.crewMatrix?.totalRequired ? ` / ${v.crewMatrix.totalRequired} planned` : ''}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="fd-supt-btn fd-supt-btn-outline-sm"
                        onClick={() => {
                          setReassignForm((prev) => ({
                            ...prev,
                            vesselId: String(v._id || v.id || ''),
                          }));
                          setVesselsRow(null);
                          setReassignOpen(true);
                        }}
                      >
                        <i className="fa-solid fa-arrow-right-arrow-left" aria-hidden />
                        Reassign
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="fd-supt-empty-state">
                  <i className="fa-solid fa-ship" aria-hidden />
                  <p>No vessels assigned to this superintendent yet.</p>
                  <button
                    type="button"
                    className="fd-supt-btn fd-supt-btn-primary fd-supt-btn-sm"
                    onClick={() => {
                      setReassignForm((prev) => ({ ...prev, toStaffId: vesselsRow.id }));
                      setVesselsRow(null);
                      setReassignOpen(true);
                    }}
                  >
                    <i className="fa-solid fa-plus" aria-hidden />
                    Assign Vessel
                  </button>
                </div>
              )}
            </div>
            <div className="mfoot fd-supt-mfoot">
              <button type="button" className="fd-supt-btn fd-supt-btn-ghost" onClick={() => setVesselsRow(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {reassignOpen ? (
        <div className="modal-overlay open fd-supt-modal-overlay" onClick={(e) => e.target.classList.contains('modal-overlay') && !reassignSaving && setReassignOpen(false)}>
          <div id="modal-assign-vessel" className="modal show fd-supt-dialog fd-supt-dialog--wide" role="dialog" aria-modal="true">
            <div className="mhdr fd-supt-mhdr">
              <h3><i className="fa-solid fa-sitemap fd-supt-mhdr-icon fd-supt-mhdr-icon--teal" aria-hidden /> Reassign Vessel to Superintendent</h3>
              <button type="button" className="fd-supt-icon-btn" onClick={() => setReassignOpen(false)} disabled={reassignSaving} aria-label="Close">
                <i className="fa-solid fa-times" aria-hidden />
              </button>
            </div>
            <div className="mbody fd-supt-modal-body">
              <div className="fg fd-supt-reassign-grid">
                <div className="fgroup">
                  <label>Vessel *</label>
                  <select
                    className="fc"
                    value={reassignForm.vesselId}
                    onChange={(e) => setReassignForm((prev) => ({ ...prev, vesselId: e.target.value }))}
                  >
                    <option value="">Select vessel…</option>
                    {reassignVesselOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Current Superintendent</label>
                  <input
                    className={`fc fd-supt-readonly-field${currentSuperintendent ? ' fd-supt-readonly-detected' : ''}`}
                    value={currentSuperintendentName}
                    readOnly
                    aria-live="polite"
                  />
                </div>
                <div className="fgroup">
                  <label>Reassign To *</label>
                  <select
                    className="fc"
                    value={reassignForm.toStaffId}
                    onChange={(e) => setReassignForm((prev) => ({ ...prev, toStaffId: e.target.value }))}
                  >
                    <option value="">Select new superintendent…</option>
                    {reassignStaffOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Effective Date</label>
                  <input
                    className="fc"
                    type="date"
                    value={reassignForm.effectiveDate}
                    onChange={(e) => setReassignForm((prev) => ({ ...prev, effectiveDate: e.target.value }))}
                  />
                </div>
                <div className="fgroup">
                  <label>Reason</label>
                  <select
                    className="fc"
                    value={reassignForm.reason}
                    onChange={(e) => setReassignForm((prev) => ({ ...prev, reason: e.target.value }))}
                  >
                    <option>Workload rebalancing</option>
                    <option>Specialization change</option>
                    <option>Performance issue</option>
                    <option>Superintendent request</option>
                  </select>
                </div>
                <div className="fgroup" style={{ gridColumn: '1 / -1' }}>
                  <label>Notes</label>
                  <textarea
                    className="fc"
                    rows={2}
                    placeholder="Reason for reassignment…"
                    value={reassignForm.notes}
                    onChange={(e) => setReassignForm((prev) => ({ ...prev, notes: e.target.value }))}
                  />
                </div>
              </div>
            </div>
            <div className="mfoot fd-supt-mfoot">
              <button type="button" className="fd-supt-btn fd-supt-btn-ghost" onClick={() => setReassignOpen(false)} disabled={reassignSaving}>
                Cancel
              </button>
              <button type="button" className="fd-supt-btn fd-supt-btn-primary" onClick={handleReassignSubmit} disabled={reassignSaving}>
                <i className="fa-solid fa-check" aria-hidden />
                {reassignSaving ? 'Saving…' : 'Confirm Reassign'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <AddSuperintendentModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSaved={refreshLive}
        fleetVessels={fleetVessels}
      />
      </SuperintendentModalPortal>
      ) : null}
    </>
  );
});

export default SuperintendentsScreen;
