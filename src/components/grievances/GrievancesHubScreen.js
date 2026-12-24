/**
 * F27 — Shared Grievances / Complaints / Discipline (live API + Socket.IO)
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  subscribeToGrievanceLiveRefresh,
  GRIEVANCE_LIVE_DEBOUNCE_MS,
  grievanceSocketPatchFields,
} from '../../services/socket';
import LiveSocketBadge from '../common/LiveSocketBadge';
import ScreenTabs from '../shared/ScreenTabs';
import PortalStyledSelect from '../shared/PortalStyledSelect';
import PortalCrewCombobox from '../shared/PortalCrewCombobox';
import PortalKpiCard from '../shared/PortalKpiCard';
import '../shared/sharedPortalForm.css';
import '../shared/sharedLiveScreens.css';
import './GrievancesHubScreen.css';
import {
  loadGrievances,
  loadGrievanceDetail,
  saveNewGrievance,
  loadGrievanceVessels,
  GRIEVANCE_CATEGORIES,
  GRIEVANCE_STATUSES,
  SEVERITIES,
  statusLabel,
  statusTone,
  severityTone,
  severityLabel,
  reviewGrievance,
  escalateGrievance,
  resolveGrievance,
  closeGrievance,
  verifyGrievance,
  disciplinaryDecision,
  patchGrievance,
  recordVesselResponse,
  tabsForPreset,
  applyClientTabFilter,
  detailActionFlags,
  rowWorkflowFlags,
} from '../../services/grievanceWiring';

function Badge({ tone = 'gy', children }) {
  return (
    <span className={`grievance-f27-badge grievance-f27-badge--${tone}`}>
      {children}
    </span>
  );
}

function Stat({ name, value, hint, valueTone = 'default', rail = 'default' }) {
  const railClass = rail && rail !== 'default' ? `grievance-f27-kpi--rail-${rail}` : '';
  return (
    <PortalKpiCard
      className={`grievance-f27-kpi ${railClass}`.trim()}
      name={name}
      value={value}
      hint={hint}
      tone={valueTone}
    />
  );
}

const SEVERITY_FILTERS = [
  { value: 'all', label: 'All severities' },
  ...SEVERITIES,
];

const CO_ACTION_OPTIONS = [
  { value: 'Escalate to Superintendent', label: 'Escalate to Superintendent' },
  { value: 'Request More Info from Vessel', label: 'Request More Info from Vessel' },
  { value: 'Forward to Master for Response', label: 'Forward to Master for Response' },
];

const RECORD_TYPE_OPTIONS = [
  { value: 'grievance', label: 'Grievance' },
  { value: 'complaint', label: 'Complaint' },
  { value: 'disciplinary', label: 'Disciplinary (CM decision required)' },
];

const CM_DECISION_OPTIONS = [
  { value: '', label: 'Select decision' },
  { value: 'Written Warning', label: 'Written Warning' },
  { value: 'Verbal Warning', label: 'Verbal Warning' },
  { value: 'Final Warning', label: 'Final Warning' },
  { value: 'Dismissal', label: 'Dismissal' },
  { value: 'No Action', label: 'No Action' },
];

const emptyForm = () => ({
  category: '',
  severity: 'medium',
  description: '',
  vesselId: '',
  crewName: '',
  crewId: '',
  anonymous: false,
  incidentDate: '',
  receivedDate: new Date().toISOString().slice(0, 10),
  initialResponse: '',
  escalationTargetRole: 'crewing_superintendent',
  targetResolutionDate: '',
  recordType: 'grievance',
});

export default function GrievancesHubScreen({
  preset = 'hr',
  embedded = true,
  title = 'Grievances & Disciplinary',
  subtitle = 'Live shared case management',
}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [vessels, setVessels] = useState([]);
  const [filters, setFilters] = useState({ status: 'all', severity: 'all', category: 'all', vesselId: '', search: '' });
  const [fileModalOpen, setFileModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [detail, setDetail] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [reviewForm, setReviewForm] = useState({ coPriority: 'medium', coAction: 'Escalate to Superintendent', coReviewNotes: '' });
  const [hrNotes, setHrNotes] = useState({ resolutionNotes: '', closureNotes: '', investigator: '' });
  const [cmDecision, setCmDecision] = useState({ cmDecision: '', warningType: '', blacklistPermanent: false });
  const [vesselResponseNotes, setVesselResponseNotes] = useState('');
  const [workflowKind, setWorkflowKind] = useState(null);
  const [workflowLoading, setWorkflowLoading] = useState(false);
  const fileIdempotencyKeyRef = useRef(null);

  const screenTabs = useMemo(() => tabsForPreset(preset), [preset]);
  const [tabId, setTabId] = useState(() => screenTabs[0]?.id || 'list');

  useEffect(() => {
    setTabId(screenTabs[0]?.id || 'list');
    setFileModalOpen(false);
  }, [preset, screenTabs]);

  const activeTab = useMemo(
    () => screenTabs.find((t) => t.id === tabId) || screenTabs[0],
    [screenTabs, tabId],
  );

  const caps = useMemo(() => {
    const p = preset;
    return {
      canFile: ['hr', 'vessel', 'officer-grievance'].includes(p),
      canReview: p === 'officer-complaints' || p === 'officer-grievance',
      readOnlyDetail: p === 'supt-escalated' || p === 'cm-complaints',
      canHrManage: p === 'hr',
      canCmDiscipline: p === 'cm-discipline',
      canDpaVerify: p === 'dpa',
      canVesselRespond: p === 'vessel',
      canVesselEscalate: false,
      showDisciplinaryOnly: p === 'cm-discipline',
      showComplaintsOnly: p === 'cm-complaints' || p === 'officer-complaints',
      mlcOnly: p === 'dpa',
      canPickRecordType: p === 'hr',
    };
  }, [preset]);

  const detailActions = useMemo(
    () => detailActionFlags(detail, caps),
    [detail, caps],
  );

  const listParams = useMemo(() => {
    const params = {};
    const tabStatus = activeTab?.status;
    const useToolbarStatus = filters.status !== 'all';
    if (preset === 'supt-escalated') {
      params.status = 'escalated';
    } else if (tabStatus && tabStatus !== 'all') {
      params.status = tabStatus;
    } else if (useToolbarStatus) {
      params.status = filters.status;
    }
    if (filters.severity !== 'all') params.severity = filters.severity;
    if (filters.category !== 'all') params.category = filters.category;
    if (filters.vesselId) params.vesselId = filters.vesselId;
    if (filters.search?.trim()) params.search = filters.search.trim();
    if (caps.mlcOnly) params.mlcOnly = 'true';
    if (caps.showDisciplinaryOnly && preset === 'cm-discipline') {
      params.recordType = 'disciplinary';
    }
    if (activeTab?.pendingCm) params.pendingCm = 'true';
    return params;
  }, [filters, caps, preset, activeTab, tabId]);

  const fetchSeqRef = useRef(0);

  const fetchList = useCallback(async ({ silent = false } = {}) => {
    const seq = ++fetchSeqRef.current;
    if (!silent) setLoading(true);
    try {
      const data = await loadGrievances(listParams);
      if (seq !== fetchSeqRef.current) return;
      setRows(data);
    } catch (err) {
      if (seq !== fetchSeqRef.current) return;
      toast.error(err.response?.data?.error || err.message || 'Failed to load cases');
    } finally {
      if (seq === fetchSeqRef.current && !silent) setLoading(false);
    }
  }, [listParams]);

  const refresh = fetchList;

  useEffect(() => { fetchList(); }, [fetchList]);

  const applyGrievanceSocketPatch = useCallback((payload) => {
    const patch = grievanceSocketPatchFields(payload);
    if (!patch) return;
    const { id, ...fields } = patch;
    const matchesId = (row) => {
      const rid = String(row?.id || row?.grievanceId || '');
      return rid === id;
    };
    setRows((prev) => prev.map((row) => (matchesId(row) ? { ...row, ...fields } : row)));
    setDetail((prev) => (prev && matchesId(prev) ? { ...prev, ...fields } : prev));
  }, []);

  useEffect(() => {
    loadGrievanceVessels().then(setVessels).catch(() => setVessels([]));
  }, []);

  const syncFormsFromDetail = useCallback((d) => {
    if (!d) return;
    if (preset === 'officer-complaints' || preset === 'officer-grievance') {
      setReviewForm({
        coPriority: d.coPriority || d.severity || 'medium',
        coAction: d.coAction || 'Escalate to Superintendent',
        coReviewNotes: d.coReviewNotes || '',
      });
    }
    if (preset === 'hr') {
      setHrNotes({
        investigator: d.assignedInvestigatorName || '',
        resolutionNotes: d.resolutionNotes || '',
        closureNotes: '',
      });
    }
  }, [preset]);

  const closeWorkflow = useCallback(() => {
    setWorkflowKind(null);
    setWorkflowLoading(false);
    if (!detailOpen) {
      setDetail(null);
      setSelectedId('');
    }
  }, [detailOpen]);

  const closeDetail = useCallback(() => {
    setDetailOpen(false);
    if (!workflowKind) {
      setDetail(null);
      setSelectedId('');
    }
    setDetailLoading(false);
  }, [workflowKind]);

  const closeFileModal = useCallback(() => {
    setFileModalOpen(false);
    fileIdempotencyKeyRef.current = null;
  }, []);

  const openFileForm = useCallback(() => {
    fileIdempotencyKeyRef.current = `grv-${typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()}`;
    setForm(emptyForm());
    setFileModalOpen(true);
  }, []);

  const reloadDetail = useCallback(async (id) => {
    const targetId = id || selectedId;
    if (!targetId) return;
    try {
      const d = await loadGrievanceDetail(targetId);
      setDetail(d);
      syncFormsFromDetail(d);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Cannot refresh case');
    }
  }, [selectedId, syncFormsFromDetail]);

  const liveSocketRefresh = useCallback(() => {
    fetchList({ silent: true });
    if ((detailOpen || workflowKind) && selectedId) {
      reloadDetail(selectedId);
    }
  }, [fetchList, detailOpen, workflowKind, selectedId, reloadDetail]);

  useEffect(() => {
    const onSocketPayload = (payload) => {
      applyGrievanceSocketPatch(payload);
    };
    return subscribeToGrievanceLiveRefresh(
      liveSocketRefresh,
      GRIEVANCE_LIVE_DEBOUNCE_MS,
      onSocketPayload,
    );
  }, [liveSocketRefresh, applyGrievanceSocketPatch]);

  const openDetail = async (id) => {
    setSelectedId(id);
    setDetail(null);
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const d = await loadGrievanceDetail(id);
      setDetail(d);
      syncFormsFromDetail(d);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Cannot open case');
      closeDetail();
    } finally {
      setDetailLoading(false);
    }
  };

  const openWorkflow = async (id, kind) => {
    setSelectedId(id);
    setWorkflowKind(kind);
    setWorkflowLoading(true);
    if (!detailOpen) {
      setDetail(null);
    }
    try {
      const d = await loadGrievanceDetail(id);
      setDetail(d);
      syncFormsFromDetail(d);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Cannot open case');
      closeWorkflow();
    } finally {
      setWorkflowLoading(false);
    }
  };

  useEffect(() => {
    if (!detailOpen && !workflowKind) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (workflowKind) closeWorkflow();
      else closeDetail();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detailOpen, workflowKind, closeDetail, closeWorkflow]);

  useEffect(() => {
    if (!fileModalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && !submitting) closeFileModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fileModalOpen, submitting, closeFileModal]);

  const onSaveNew = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.category || !form.description.trim()) {
      toast.error('Category and description are required');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        category: form.category,
        severity: form.severity,
        description: form.description.trim(),
        vesselId: form.vesselId || undefined,
        crewId: form.crewId || undefined,
        crewName: form.crewName || undefined,
        anonymous: form.anonymous,
        incidentDate: form.incidentDate || undefined,
        receivedDate: form.receivedDate || undefined,
        initialResponse: form.initialResponse || undefined,
        escalationTargetRole: form.escalationTargetRole,
        targetResolutionDate: form.targetResolutionDate || undefined,
        recordType: preset === 'officer-grievance' ? 'grievance' : form.recordType,
      };
      const idemKey = fileIdempotencyKeyRef.current
        || `grv-${typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()}`;
      const result = await saveNewGrievance(payload, idemKey);
      fileIdempotencyKeyRef.current = null;
      toast.success(`Case created · ${result?.grievance?.grievanceCode || result?.grievanceId || ''}`);
      setForm(emptyForm());
      setFileModalOpen(false);
      await refresh();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to create case');
    } finally {
      setSubmitting(false);
    }
  };

  const displayRows = useMemo(
    () => applyClientTabFilter(rows, activeTab?.clientFilter),
    [rows, activeTab],
  );

  const kpis = useMemo(() => ({
    open: displayRows.filter((r) => r.status === 'open').length,
    investigating: displayRows.filter((r) => r.status === 'under_investigation').length,
    escalated: displayRows.filter((r) => r.status === 'escalated').length,
    resolved: displayRows.filter((r) => r.status === 'resolved' || r.status === 'closed').length,
  }), [displayRows]);

  const statusFilterOptions = useMemo(() => GRIEVANCE_STATUSES, []);
  const categoryFilterOptions = useMemo(
    () => [{ value: 'all', label: 'All categories' }, ...GRIEVANCE_CATEGORIES],
    [],
  );
  const severityFilterOptions = useMemo(() => SEVERITY_FILTERS, []);
  const vesselFilterOptions = useMemo(
    () => [
      { value: '', label: 'All vessels' },
      ...vessels.map((v) => ({ value: String(v.id || v._id), label: v.name || 'Vessel' })),
    ],
    [vessels],
  );

  const categoryFormOptions = useMemo(
    () => [{ value: '', label: 'Select category' }, ...GRIEVANCE_CATEGORIES],
    [],
  );

  const vesselFormOptions = useMemo(
    () => [
      { value: '', label: 'Select vessel' },
      ...vessels.map((v) => ({ value: String(v.id || v._id), label: v.name || 'Vessel' })),
    ],
    [vessels],
  );

  const clearFilters = () => {
    setFilters({ status: 'all', severity: 'all', category: 'all', vesselId: '', search: '' });
  };

  const recordsTable = (
    <div className="grievance-f27-panel grievance-f27-records">
      <h3 className="grievance-f27-panel-title">Case records</h3>
      <div className="grievance-f27-records-toolbar">
        <div className="grievance-f27-records-filters">
          <input
            className="grievance-f27-search"
            type="search"
            placeholder="Search code, category…"
            value={filters.search}
            onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
            aria-label="Search grievances"
          />
          <PortalStyledSelect
            className="pss--filter"
            ariaLabel="Status filter"
            value={preset === 'supt-escalated' ? 'escalated' : filters.status}
            onChange={(status) => setFilters((p) => ({ ...p, status }))}
            options={statusFilterOptions}
            disabled={preset === 'supt-escalated'}
          />
          <PortalStyledSelect
            className="pss--filter"
            ariaLabel="Severity filter"
            value={filters.severity}
            onChange={(severity) => setFilters((p) => ({ ...p, severity }))}
            options={severityFilterOptions}
          />
          <PortalStyledSelect
            className="pss--filter"
            ariaLabel="Category filter"
            value={filters.category}
            onChange={(category) => setFilters((p) => ({ ...p, category }))}
            options={categoryFilterOptions}
          />
          <PortalStyledSelect
            className="pss--filter pss--vessel-filter"
            ariaLabel="Vessel filter"
            value={filters.vesselId}
            onChange={(vesselId) => setFilters((p) => ({ ...p, vesselId }))}
            options={vesselFilterOptions}
            emptyMessage="No vessels loaded"
          />
        </div>
        <div className="grievance-f27-records-toolbar-end">
          <span className="grievance-f27-meta">
            {displayRows.length} case{displayRows.length === 1 ? '' : 's'} shown
            {loading ? ' · Updating…' : ''}
          </span>
          <button type="button" className="tbtn grievance-f27-clear-filters" onClick={clearFilters}>Clear filters</button>
        </div>
      </div>
      <div className="grievance-f27-table-wrap">
        <table className="grievance-f27-table">
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Filed By</th>
              <th>Category</th>
              <th>Vessel</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayRows.map((row) => (
              <tr key={row.id}>
                <td>{row.grievanceCode}</td>
                <td>{row.filedBy}</td>
                <td style={{ textTransform: 'capitalize' }}>{row.category?.replace(/_/g, ' ')}</td>
                <td>{row.vesselName || '—'}</td>
                <td><Badge tone={severityTone(row.severity)}>{severityLabel(row.severity)}</Badge></td>
                <td><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                <td className="grievance-f27-actions-cell">
                  {(() => {
                    const rowActions = rowWorkflowFlags(row, caps);
                    return (
                      <div className="grievance-f27-row-actions">
                        <button
                          type="button"
                          className="tbtn tbtn-sm grievance-f27-view-btn"
                          onClick={() => openDetail(row.id)}
                        >
                          <i className="fa-solid fa-eye" aria-hidden="true" />
                          View
                        </button>
                        {rowActions.coReview ? (
                          <button
                            type="button"
                            className="tbtn tbtn-sm pri grievance-f27-workflow-btn grievance-f27-workflow-btn--co"
                            onClick={() => openWorkflow(row.id, 'co')}
                          >
                            <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
                            Review
                          </button>
                        ) : null}
                        {rowActions.hrInvestigate ? (
                          <button
                            type="button"
                            className="tbtn tbtn-sm pri grievance-f27-workflow-btn grievance-f27-workflow-btn--hr"
                            onClick={() => openWorkflow(row.id, 'hr')}
                          >
                            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                            Investigate
                          </button>
                        ) : null}
                      </div>
                    );
                  })()}
                </td>
              </tr>
            ))}
            {!displayRows.length && !loading && (
              <tr className="grievance-f27-empty-row">
                <td colSpan={7}>No cases for current filters</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const onScreenTabChange = (id) => {
    setTabId(id);
    const tab = screenTabs.find((t) => t.id === id);
    closeFileModal();
    if (tab?.status && tab.status !== 'all') {
      setFilters((p) => ({ ...p, status: tab.status }));
    } else if (tab?.status === 'all') {
      setFilters((p) => ({ ...p, status: 'all' }));
    }
  };

  const filePanelTitle = preset === 'vessel'
    ? 'Record grievance'
    : preset === 'officer-grievance'
      ? 'File on behalf of crew'
      : 'File grievance';

  const showFileHeaderBtn = caps.canFile && !fileModalOpen && !detailOpen && !workflowKind;
  const fileButtonLabel = preset === 'vessel' ? 'Record Grievance' : 'File Grievance';

  return (
    <div className={`grievance-f27-screen${embedded ? '' : ' screen active'}`}>
      <div className="grievance-f27-head">
        <h2 className="grievance-f27-title">{title}</h2>
        <p className="grievance-f27-subtitle">{subtitle}</p>
        {preset === 'officer-complaints' && (
          <p className="grievance-f27-workflow-hint">
            Open cases from the vessel: <strong>Received Complaints</strong> → <strong>Review</strong> → Save Review, then Escalate to Superintendent.
          </p>
        )}
        {preset === 'officer-grievance' && (
          <p className="grievance-f27-workflow-hint">
            Complaints from vessels arrive under <strong>Received</strong>: Review, Save Review, then Escalate to Superintendent. Use <strong>File Grievance</strong> to file on behalf of crew (MLC 5.1.5).
          </p>
        )}
      </div>

      <div className="portal-kpi-row portal-kpi-grid grievance-f27-kpi-grid grievance-f27-kpi-grid--4">
        <Stat name="Open" value={kpis.open} valueTone="danger" rail="danger" />
        <Stat name="Investigating" value={kpis.investigating} valueTone="warn" rail="warn" />
        <Stat name="Escalated" value={kpis.escalated} valueTone="brand" rail="brand" />
        <Stat name="Resolved / closed" value={kpis.resolved} valueTone="success" rail="success" />
      </div>
      <p className="grievance-f27-kpi-scope">Counts reflect the current tab and filters — not client-wide totals.</p>

      <ScreenTabs
        tabs={screenTabs.map((t) => ({ id: t.id, label: t.label }))}
        current={tabId}
        onChange={onScreenTabChange}
        actions={(
          <>
            <LiveSocketBadge compact />
            {showFileHeaderBtn && (
              <button
                type="button"
                className="tbtn pri grievance-f27-new-btn"
                onClick={openFileForm}
              >
                <i className="fa-solid fa-plus" aria-hidden="true" /> {fileButtonLabel}
              </button>
            )}
          </>
        )}
      />

      {loading && <p className="grievance-f27-loading">Loading cases…</p>}

      {recordsTable}

      {fileModalOpen && caps.canFile && typeof document !== 'undefined' && createPortal(
        <div
          className="grievance-f27-modal-backdrop grievance-f27-modal-backdrop--light"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) closeFileModal();
          }}
        >
          <div
            className="grievance-f27-modal grievance-f27-modal--file portal-shared-form"
            role="dialog"
            aria-modal="true"
            aria-labelledby="grievance-f27-file-modal-title"
          >
            <header className="grievance-f27-modal-header">
              <div className="grievance-f27-modal-header-text">
                <p className="grievance-f27-modal-eyebrow">New case</p>
                <h3 id="grievance-f27-file-modal-title">{filePanelTitle}</h3>
              </div>
              <button
                type="button"
                className="tbtn grievance-f27-modal-close"
                aria-label="Close file form"
                disabled={submitting}
                onClick={closeFileModal}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </header>
            <div className="grievance-f27-modal-body">
          <form className="spf-form" onSubmit={onSaveNew}>
            {caps.canPickRecordType && (
              <div className="spf-field">
                <span className="spf-label">Record type</span>
                <PortalStyledSelect
                  compact={false}
                  ariaLabel="Record type"
                  value={form.recordType}
                  onChange={(recordType) => setForm((p) => ({ ...p, recordType }))}
                  options={RECORD_TYPE_OPTIONS}
                />
              </div>
            )}
            <div className="spf-grid spf-grid--2">
              <div className="spf-field">
                <span className="spf-label" id="grievance-file-category-label">Category *</span>
                <PortalStyledSelect
                  compact={false}
                  ariaLabel="Grievance category"
                  value={form.category}
                  onChange={(category) => setForm((p) => ({ ...p, category }))}
                  options={categoryFormOptions}
                  placeholder="Select category"
                />
              </div>
              <div className="spf-field">
                <span className="spf-label">Severity *</span>
                <PortalStyledSelect
                  compact={false}
                  ariaLabel="Severity"
                  value={form.severity}
                  onChange={(severity) => setForm((p) => ({ ...p, severity }))}
                  options={SEVERITIES}
                />
              </div>
            </div>
            <div className="spf-grid spf-grid--2">
              <div className="spf-field">
                <span className="spf-label">Vessel</span>
                <PortalStyledSelect
                  compact={false}
                  ariaLabel="Vessel"
                  value={form.vesselId}
                  onChange={(vesselId) => setForm((p) => ({ ...p, vesselId, crewId: '', crewName: '' }))}
                  options={vesselFormOptions}
                  emptyMessage="No vessels loaded"
                />
              </div>
              <div className="spf-field">
                <label className="spf-label" htmlFor="grievance-file-crew">Crew member (if named)</label>
                <PortalCrewCombobox
                  inputId="grievance-file-crew"
                  value={form.crewName}
                  crewId={form.crewId}
                  vesselId={form.vesselId}
                  placeholder="Search crew or type a name"
                  onChange={({ crewId, crewName }) => setForm((p) => ({ ...p, crewId, crewName }))}
                />
              </div>
            </div>
            <div className="spf-grid spf-grid--2">
              <div className="spf-field">
                <label className="spf-label">Incident date</label>
                <input className="spf-input" type="date" value={form.incidentDate} onChange={(e) => setForm((p) => ({ ...p, incidentDate: e.target.value }))} />
              </div>
              <div className="spf-field">
                <label className="spf-label">Date received</label>
                <input className="spf-input" type="date" value={form.receivedDate} onChange={(e) => setForm((p) => ({ ...p, receivedDate: e.target.value }))} />
              </div>
            </div>
            {preset === 'vessel' && (
              <div className="spf-field">
                <label className="spf-label">Initial Master response</label>
                <textarea className="spf-textarea grievance-f27-textarea-sm" rows={3} value={form.initialResponse} onChange={(e) => setForm((p) => ({ ...p, initialResponse: e.target.value }))} placeholder="Optional initial acknowledgment to the crew member" />
              </div>
            )}
            <div className="spf-field">
              <label className="spf-label">Description *</label>
              <textarea className="spf-textarea" required rows={4} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
            </div>
            <div className="spf-field spf-field--checkbox grievance-f27-anon-field">
              <label className="spf-label spf-label--checkbox">
                <input
                  type="checkbox"
                  checked={form.anonymous}
                  onChange={(e) => setForm((p) => ({ ...p, anonymous: e.target.checked }))}
                />
                <span>Anonymous / confidential identity</span>
              </label>
            </div>
            <div className="spf-actions">
              <button type="button" className="tbtn" disabled={submitting} onClick={closeFileModal}>Cancel</button>
              <button type="submit" className="tbtn pri" disabled={submitting}>{submitting ? 'Saving…' : 'Save case'}</button>
            </div>
          </form>
            </div>
          </div>
        </div>,
        document.body,
      )}

      {detailOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="grievance-f27-modal-backdrop grievance-f27-modal-backdrop--light"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDetail();
          }}
        >
          <div
            className="grievance-f27-modal portal-shared-form"
            role="dialog"
            aria-modal="true"
            aria-labelledby="grievance-f27-modal-title"
          >
            <header className="grievance-f27-modal-header">
              <div className="grievance-f27-modal-header-text">
                <p className="grievance-f27-modal-eyebrow">Case detail</p>
                <h3 id="grievance-f27-modal-title">
                  {detail?.grievanceCode || 'Loading…'}
                </h3>
                {detail && (
                  <p className="grievance-f27-modal-meta">
                    <Badge tone={statusTone(detail.status)}>{statusLabel(detail.status)}</Badge>
                    {' '}
                    <Badge tone={severityTone(detail.severity)}>{severityLabel(detail.severity)}</Badge>
                    {detail.mlcCategory ? <span className="grievance-f27-modal-mlc">MLC</span> : null}
                    <span className="grievance-f27-modal-stage">Stage: {detail.stage?.replace(/_/g, ' ')}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                className="tbtn grievance-f27-modal-close"
                aria-label="Close case detail"
                onClick={closeDetail}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </header>
            <div className="grievance-f27-modal-body">
              {detailLoading && (
                <p className="grievance-f27-modal-loading">Loading case…</p>
              )}
              {!detailLoading && detail && (
                <>
                  <dl className="grievance-f27-detail-grid">
                    <div><dt>Filed by</dt><dd>{detail.filedBy || '—'}</dd></div>
                    <div><dt>Vessel</dt><dd>{detail.vesselName || '—'}</dd></div>
                    <div><dt>Category</dt><dd style={{ textTransform: 'capitalize' }}>{detail.category?.replace(/_/g, ' ') || '—'}</dd></div>
                    <div><dt>Crew</dt><dd>{detail.crewName || '—'}</dd></div>
                  </dl>
                  <div className="grievance-f27-detail-desc">
                    <h4>Description</h4>
                    <p>{detail.description}</p>
                  </div>
                  {detail.initialResponse ? (
                    <div className="grievance-f27-detail-desc">
                      <h4>Initial response</h4>
                      <p>{detail.initialResponse}</p>
                    </div>
                  ) : null}
                  {(detail.coAction || detail.coReviewNotes) ? (
                    <div className="grievance-f27-detail-desc">
                      <h4>Shore review (CO)</h4>
                      {detail.coAction ? <p><strong>Action:</strong> {detail.coAction}</p> : null}
                      {detail.coPriority ? <p><strong>Priority:</strong> {severityLabel(detail.coPriority)}</p> : null}
                      {detail.coReviewNotes ? <p>{detail.coReviewNotes}</p> : null}
                    </div>
                  ) : null}
                  {detail.recordType === 'disciplinary' && (detail.disciplinary?.cmDecision || detail.disciplinary?.pendingCmDecision) ? (
                    <div className="grievance-f27-detail-desc">
                      <h4>Disciplinary</h4>
                      {detail.disciplinary.pendingCmDecision ? (
                        <p>Pending CM decision</p>
                      ) : (
                        <>
                          <p><strong>Decision:</strong> {detail.disciplinary.cmDecision || '—'}</p>
                          {detail.disciplinary.warningType ? <p><strong>Warning detail:</strong> {detail.disciplinary.warningType}</p> : null}
                          {detail.disciplinary.blacklistPermanent ? <p><strong>Blacklist:</strong> Permanent</p> : null}
                        </>
                      )}
                    </div>
                  ) : null}
                </>
              )}
              {!detailLoading && detail && detailActions.viewOnly && caps.readOnlyDetail && (
                <p className="grievance-f27-modal-readonly">Read-only access — no workflow actions on this portal.</p>
              )}
              {!detailLoading && detail && detailActions.vesselRespond && (
            <div className="grievance-f27-detail-block">
              <h4>Respond to shore request</h4>
              <p className="grievance-f27-detail-hint">
                Crewing Officer requested: {detail.coAction || 'vessel response'}. Submit your onboard response below.
              </p>
              <textarea
                className="spf-textarea"
                rows={3}
                placeholder="Master / CO response to the crewing office"
                value={vesselResponseNotes}
                onChange={(e) => setVesselResponseNotes(e.target.value)}
              />
              <div className="spf-actions">
                <button type="button" className="tbtn pri" disabled={submitting} onClick={async () => {
                  if (!vesselResponseNotes.trim()) {
                    toast.error('Enter a response before submitting');
                    return;
                  }
                  setSubmitting(true);
                  try {
                    await recordVesselResponse(selectedId, { responseNotes: vesselResponseNotes.trim() });
                    toast.success('Response sent to shore');
                    setVesselResponseNotes('');
                    await reloadDetail(selectedId);
                    await refresh();
                  } catch (err) { toast.error(err.response?.data?.error || 'Failed to save response'); }
                  finally { setSubmitting(false); }
                }}>Submit response</button>
              </div>
            </div>
              )}
              {!detailLoading && detail && detailActions.vesselEscalate && (
            <div className="grievance-f27-detail-block">
              <h4>Onboard escalation</h4>
              <p className="grievance-f27-detail-hint">Escalate to shore HR for investigation when onboard steps are insufficient.</p>
              <div className="spf-actions">
                <button type="button" className="tbtn pri" disabled={submitting} onClick={async () => {
                  setSubmitting(true);
                  try {
                    await escalateGrievance(selectedId, {
                      escalationTargetRole: 'hr_director',
                      notes: 'Escalated to shore by vessel',
                    });
                    toast.success('Escalated to shore');
                    await reloadDetail(selectedId);
                    await refresh();
                  } catch (err) { toast.error(err.response?.data?.error || 'Escalation failed'); }
                  finally { setSubmitting(false); }
                }}>Escalate to Shore</button>
              </div>
            </div>
              )}
              {!detailLoading && detail && (
                <>
          {detailActions.dpaVerify && (
            <div className="grievance-f27-detail-block">
              <button type="button" className="tbtn pri" disabled={submitting} onClick={async () => {
                setSubmitting(true);
                try {
                  await verifyGrievance(selectedId, { notes: 'DPA MLC verification' });
                  toast.success('MLC verified');
                  await reloadDetail(selectedId);
                  await refresh();
                } catch (err) { toast.error(err.response?.data?.error || 'Verify failed'); }
                finally { setSubmitting(false); }
              }}>DPA Verify (MLC)</button>
            </div>
          )}
          {detailActions.cmDecide && (
            <div className="grievance-f27-detail-block">
              <h4>CM disciplinary decision</h4>
              <PortalStyledSelect
                compact={false}
                ariaLabel="CM decision"
                value={cmDecision.cmDecision}
                onChange={(cmDecisionVal) => setCmDecision((p) => ({
                  ...p,
                  cmDecision: cmDecisionVal,
                  warningType: cmDecisionVal === 'Written Warning' ? 'Written' : p.warningType,
                }))}
                options={CM_DECISION_OPTIONS}
              />
              <input className="spf-input" placeholder="Warning type (optional detail)" value={cmDecision.warningType} onChange={(e) => setCmDecision((p) => ({ ...p, warningType: e.target.value }))} />
              <label><input type="checkbox" checked={cmDecision.blacklistPermanent} onChange={(e) => setCmDecision((p) => ({ ...p, blacklistPermanent: e.target.checked }))} /> Permanent blacklist</label>
              <div className="spf-actions">
                <button type="button" className="tbtn pri" disabled={submitting} onClick={async () => {
                  if (!cmDecision.cmDecision?.trim()) {
                    toast.error('Select a decision before submitting');
                    return;
                  }
                  setSubmitting(true);
                  try {
                    await disciplinaryDecision(selectedId, cmDecision);
                    toast.success('Decision recorded');
                    await refresh();
                    await reloadDetail(selectedId);
                  } catch (err) { toast.error(err.response?.data?.error || 'Decision failed'); }
                  finally { setSubmitting(false); }
                }}>Decide</button>
              </div>
            </div>
          )}
          {!detailLoading && detail && (detail.history || []).length > 0 && (
            <div className="grievance-f27-detail-block grievance-f27-history">
              <h4>History</h4>
              <ul className="grievance-f27-history-list">
                {detail.history.map((h, i) => (
                  <li key={i}>
                    <span className="grievance-f27-history-action">{h.action}</span>
                    <span className="grievance-f27-history-who">{h.actedByName || 'System'}</span>
                    {h.notes ? <span className="grievance-f27-history-notes">{h.notes}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          )}
                </>
              )}
            </div>
            <footer className="grievance-f27-modal-footer">
              <div className="grievance-f27-modal-footer-workflow">
                {!detailLoading && detail && (detailActions.coSaveReview || detailActions.coEscalate) ? (
                  <button
                    type="button"
                    className="tbtn pri grievance-f27-open-workflow-btn"
                    onClick={() => openWorkflow(selectedId, 'co')}
                  >
                    <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
                    CO review
                  </button>
                ) : null}
                {!detailLoading && detail && (detailActions.hrAssign || detailActions.hrResolve || detailActions.hrClose) ? (
                  <button
                    type="button"
                    className="tbtn pri grievance-f27-open-workflow-btn"
                    onClick={() => openWorkflow(selectedId, 'hr')}
                  >
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    HR investigation
                  </button>
                ) : null}
              </div>
              <button type="button" className="tbtn grievance-f27-modal-footer-close" onClick={closeDetail}>
                <i className="fa-solid fa-xmark" aria-hidden="true" />
                Close
              </button>
            </footer>
          </div>
        </div>,
        document.body,
      )}

      {workflowKind && typeof document !== 'undefined' && createPortal(
        <div
          className="grievance-f27-modal-backdrop grievance-f27-modal-backdrop--light grievance-f27-modal-backdrop--workflow"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) closeWorkflow();
          }}
        >
          <div
            className={`grievance-f27-modal grievance-f27-modal--workflow portal-shared-form grievance-f27-modal--workflow-${workflowKind}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="grievance-f27-workflow-title"
          >
            <header className="grievance-f27-modal-header">
              <div className="grievance-f27-modal-header-text">
                <p className="grievance-f27-modal-eyebrow">
                  {workflowKind === 'hr' ? 'HR investigation' : 'CO initial review'}
                </p>
                <h3 id="grievance-f27-workflow-title">
                  {detail?.grievanceCode || 'Loading…'}
                </h3>
                {detail && (
                  <p className="grievance-f27-modal-meta">
                    <Badge tone={statusTone(detail.status)}>{statusLabel(detail.status)}</Badge>
                    {' '}
                    <Badge tone={severityTone(detail.severity)}>{severityLabel(detail.severity)}</Badge>
                  </p>
                )}
              </div>
              <button
                type="button"
                className="tbtn grievance-f27-modal-close"
                aria-label="Close workflow"
                disabled={submitting}
                onClick={closeWorkflow}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </header>
            <div className="grievance-f27-modal-body">
              {workflowLoading && (
                <p className="grievance-f27-modal-loading">Loading case…</p>
              )}
              {!workflowLoading && detail && workflowKind === 'co' && (
                <>
                  <p className="grievance-f27-detail-hint">
                    Request info / forward to Master keeps the case open for vessel response.
                    Use Escalate to Superintendent when shore escalation is required.
                  </p>
                  <div className="grievance-f27-co-review-fields">
                    <div className="spf-grid spf-grid--2 grievance-f27-co-review-grid">
                      <div className="spf-field">
                        <span className="spf-label">Priority</span>
                        <PortalStyledSelect
                          compact={false}
                          ariaLabel="Priority assessment"
                          value={reviewForm.coPriority}
                          onChange={(coPriority) => setReviewForm((p) => ({ ...p, coPriority }))}
                          options={SEVERITIES}
                        />
                      </div>
                      <div className="spf-field">
                        <span className="spf-label">CO action</span>
                        <PortalStyledSelect
                          compact={false}
                          ariaLabel="CO action"
                          value={reviewForm.coAction}
                          onChange={(coAction) => setReviewForm((p) => ({ ...p, coAction }))}
                          options={CO_ACTION_OPTIONS}
                        />
                      </div>
                    </div>
                    <div className="spf-field">
                      <span className="spf-label">CO notes</span>
                      <textarea
                        className="spf-textarea"
                        rows={3}
                        placeholder="Notes for vessel or shore…"
                        value={reviewForm.coReviewNotes}
                        onChange={(e) => setReviewForm((p) => ({ ...p, coReviewNotes: e.target.value }))}
                      />
                    </div>
                  </div>
                </>
              )}
              {!workflowLoading && detail && workflowKind === 'hr' && (
                <>
                  <div className="grievance-f27-co-review-fields">
                    <div className="spf-field">
                      <span className="spf-label">Investigator</span>
                      <input
                        className="spf-input"
                        placeholder="Name to assign"
                        value={hrNotes.investigator}
                        onChange={(e) => setHrNotes((p) => ({ ...p, investigator: e.target.value }))}
                        disabled={!detailActions.hrAssign}
                      />
                    </div>
                    <div className="spf-field">
                      <span className="spf-label">Resolution notes</span>
                      <textarea
                        className="spf-textarea"
                        rows={3}
                        placeholder="Notes when resolving the case"
                        value={hrNotes.resolutionNotes}
                        onChange={(e) => setHrNotes((p) => ({ ...p, resolutionNotes: e.target.value }))}
                        disabled={!detailActions.hrResolve}
                      />
                    </div>
                    <div className="spf-field">
                      <span className="spf-label">Closure notes</span>
                      <textarea
                        className="spf-textarea"
                        rows={3}
                        placeholder="Final closure notes"
                        value={hrNotes.closureNotes}
                        onChange={(e) => setHrNotes((p) => ({ ...p, closureNotes: e.target.value }))}
                        disabled={!detailActions.hrClose}
                      />
                    </div>
                  </div>
                  {detail.mlcCategory && !detail.dpaVerified && detailActions.hrClose && (
                    <p className="grievance-f27-detail-hint">MLC case — DPA verification required before close.</p>
                  )}
                </>
              )}
            </div>
            <footer className="grievance-f27-modal-footer">
              <div className="grievance-f27-modal-footer-workflow">
                {!workflowLoading && detail && workflowKind === 'co' && detailActions.coSaveReview ? (
                  <button
                    type="button"
                    className="tbtn pri grievance-f27-btn-save-review"
                    disabled={submitting}
                    onClick={async () => {
                      setSubmitting(true);
                      try {
                        await reviewGrievance(selectedId, reviewForm);
                        toast.success('Review saved');
                        await reloadDetail(selectedId);
                        await refresh();
                      } catch (err) { toast.error(err.response?.data?.error || 'Review failed'); }
                      finally { setSubmitting(false); }
                    }}
                  >
                    <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
                    {submitting ? 'Saving…' : 'Save review'}
                  </button>
                ) : null}
                {!workflowLoading && detail && workflowKind === 'co' && detailActions.coEscalate ? (
                  <button
                    type="button"
                    className="tbtn grievance-f27-btn-escalate"
                    title="Escalate to Superintendent"
                    disabled={submitting}
                    onClick={async () => {
                      setSubmitting(true);
                      try {
                        await escalateGrievance(selectedId, {
                          escalationTargetRole: 'crewing_superintendent',
                          notes: reviewForm.coReviewNotes,
                        });
                        toast.success('Escalated');
                        await reloadDetail(selectedId);
                        await refresh();
                      } catch (err) { toast.error(err.response?.data?.error || 'Escalation failed'); }
                      finally { setSubmitting(false); }
                    }}
                  >
                    <i className="fa-solid fa-arrow-up-right-dots" aria-hidden="true" />
                    Escalate
                  </button>
                ) : null}
                {!workflowLoading && detail && workflowKind === 'hr' && detailActions.hrAssign ? (
                  <button
                    type="button"
                    className="tbtn pri grievance-f27-btn-hr-assign"
                    disabled={submitting}
                    onClick={async () => {
                      if (!hrNotes.investigator?.trim()) {
                        toast.error('Enter an investigator name to assign');
                        return;
                      }
                      setSubmitting(true);
                      try {
                        await patchGrievance(selectedId, {
                          assignedInvestigatorName: hrNotes.investigator.trim(),
                          status: 'under_investigation',
                        });
                        toast.success('Investigator assigned');
                        await reloadDetail(selectedId);
                        await refresh();
                      } catch (err) { toast.error(err.response?.data?.error || 'Update failed'); }
                      finally { setSubmitting(false); }
                    }}
                  >
                    <i className="fa-solid fa-user-plus" aria-hidden="true" />
                    Assign
                  </button>
                ) : null}
                {!workflowLoading && detail && workflowKind === 'hr' && detailActions.hrResolve ? (
                  <button
                    type="button"
                    className="tbtn pri grievance-f27-btn-hr-resolve"
                    disabled={submitting}
                    onClick={async () => {
                      if (!hrNotes.resolutionNotes?.trim()) {
                        toast.error('Resolution notes are required to resolve');
                        return;
                      }
                      setSubmitting(true);
                      try {
                        await resolveGrievance(selectedId, { resolutionNotes: hrNotes.resolutionNotes.trim() });
                        toast.success('Resolved');
                        await refresh();
                        await reloadDetail(selectedId);
                      } catch (err) { toast.error(err.response?.data?.error || 'Resolve failed'); }
                      finally { setSubmitting(false); }
                    }}
                  >
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    Resolve
                  </button>
                ) : null}
                {!workflowLoading && detail && workflowKind === 'hr' && detailActions.hrClose ? (
                  <button
                    type="button"
                    className="tbtn pri grievance-f27-btn-hr-close"
                    disabled={submitting || (detail.mlcCategory && !detail.dpaVerified)}
                    title={detail.mlcCategory && !detail.dpaVerified ? 'DPA MLC verification required before close' : undefined}
                    onClick={async () => {
                      setSubmitting(true);
                      try {
                        await closeGrievance(selectedId, { closureNotes: hrNotes.closureNotes });
                        toast.success('Closed');
                        await refresh();
                        await reloadDetail(selectedId);
                      } catch (err) { toast.error(err.response?.data?.error || err.response?.data?.message || 'Close failed'); }
                      finally { setSubmitting(false); }
                    }}
                  >
                    <i className="fa-solid fa-folder-closed" aria-hidden="true" />
                    Close case
                  </button>
                ) : null}
              </div>
              <button type="button" className="tbtn grievance-f27-modal-footer-close" disabled={submitting} onClick={closeWorkflow}>
                <i className="fa-solid fa-xmark" aria-hidden="true" />
                Cancel
              </button>
            </footer>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
