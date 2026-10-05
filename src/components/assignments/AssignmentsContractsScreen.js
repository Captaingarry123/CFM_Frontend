/**
 * F06 — Shared Contracts, Rotation & Planner screen
 * GET/POST /api/assignments — same Assignment records across all portals
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import {
  ASSIGNMENT_REFRESH_EVENTS,
  mergeAssignmentRecord,
  subscribeToAssignmentUpdates,
} from '../../services/socket';
import {
  listAssignments,
  createAssignment,
  submitAssignment,
} from '../../services/assignmentsApi';
import {
  formatDateShort,
  contractStatusBadge,
  userFacingAssignmentError,
} from '../../services/assignmentsWiring';
import { ALL_CREW_RANKS } from '../../constants/crewRanks';
import { crewIdOf } from '../../services/onboardingWiring';
import { crewCdcNo, loadClientCrewList } from '../../services/clientCrewWiring';
import { getClientVessels, loadLiveVesselOptions, subscribeClientVessels } from '../../constants/clientFleet';
import { vesselSelectLabel } from '../../utils/entityReferenceIds';
import usePortalModalTheme from '../../hooks/usePortalModalTheme';
import { enhanceCoModalSelects, resetCoCustomSelectEnhancement } from '../../pages/crewingOfficer/coModalSelects';
import { enhanceDateInputs } from '../../utils/enhanceDateInputs';
import './AssignmentsContractsScreen.css';
import '../shared/portalModalLight.css';

/** Same text as the Crew Database Name column. */
function crewDatabaseName(crew) {
  return String(crew?.fullName || '').trim();
}

/** Crew Database CDC No. plus name, so the contract picker matches that column. */
function crewMemberOptionLabel(crew) {
  const name = crewDatabaseName(crew);
  const cdc = String(crewCdcNo(crew) || '').trim();
  if (!cdc || cdc === '—') return name;
  return `${cdc} — ${name}`;
}

function compareCdcSequence(a, b) {
  const cdcA = String(crewCdcNo(a) || '').trim();
  const cdcB = String(crewCdcNo(b) || '').trim();
  const missingA = !cdcA || cdcA === '—';
  const missingB = !cdcB || cdcB === '—';
  if (missingA || missingB) {
    if (missingA && missingB) {
      return crewDatabaseName(a).localeCompare(crewDatabaseName(b), undefined, { sensitivity: 'base' });
    }
    return missingA ? 1 : -1;
  }
  const byCdc = cdcA.localeCompare(cdcB, undefined, { numeric: true, sensitivity: 'base' });
  if (byCdc !== 0) return byCdc;
  return crewDatabaseName(a).localeCompare(crewDatabaseName(b), undefined, { sensitivity: 'base' });
}

/** Shared across every portal — same tabs, labels, and live data. */
export const ROTATION_PLANNING_TITLE = 'Crew Rotation Planning';
export const ROTATION_PLANNING_SUBTITLE =
  'Live rotation overview and contract assignments — shared across all portals.';

const SHARED_ROTATION_SECTIONS = [
  { id: 'rotation', label: 'Rotation Overview', query: {} },
  { id: 'contracts', label: 'Active Contracts', query: { status: 'active' } },
  { id: 'pending', label: 'Pending', query: { status: 'pending' } },
  { id: 'history', label: 'History', query: { status: 'completed', includeHistory: true } },
  { id: 'compose', label: 'New Contract', compose: true },
];

const PRESET_SECTIONS = {
  rotation: SHARED_ROTATION_SECTIONS,
  officer: SHARED_ROTATION_SECTIONS,
  senior: SHARED_ROTATION_SECTIONS,
  manager: SHARED_ROTATION_SECTIONS,
  superintendent: SHARED_ROTATION_SECTIONS,
  fleet: SHARED_ROTATION_SECTIONS,
  hr: SHARED_ROTATION_SECTIONS,
};

const CONTRACT_MONTHS = ['4', '6', '8', '9', '12'];
const SIGN_ON_PORTS = ['Singapore', 'Fujairah', 'Mumbai', 'Chennai', 'Jebel Ali', 'Rotterdam', 'Other'];

const emptyForm = {
  crewMemberId: '',
  crewMember: '',
  vesselId: '',
  vesselName: '',
  rank: '',
  plannedSignOn: '',
  plannedSignOff: '',
  contractMonths: '6',
  wageUSD: '',
  signOnPort: '',
  assignmentType: 'contract',
};

function Badge({ cls, children }) {
  return <span className={cls || 'b b-blue'}>{children}</span>;
}

function Btn({ tone, icon, disabled, onClick, children }) {
  const cls = tone === 'p' ? 'tbtn pri' : 'tbtn';
  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} /> : null} {children}
    </button>
  );
}

function FormField({ label, required, children }) {
  return (
    <div className="fg">
      <label className="fl">
        {label}
        {required ? ' *' : ''}
      </label>
      {children}
    </div>
  );
}

function unwrapRows(res) {
  const body = res?.data;
  if (Array.isArray(body?.data?.assignments)) return body.data.assignments;
  if (Array.isArray(body?.data?.records)) return body.data.records;
  if (Array.isArray(body?.data)) return body.data;
  return [];
}

function verificationBadge(status) {
  const s = String(status || 'proposed').toLowerCase();
  if (s === 'approved') return { cls: 'b b-green', label: 'Approved' };
  if (s === 'pending_approval') return { cls: 'b b-gold', label: 'Pending Approval' };
  if (s === 'rejected') return { cls: 'b b-red', label: 'Rejected' };
  if (s === 'completed') return { cls: 'b b-green', label: 'Completed' };
  return { cls: 'b b-blue', label: 'Proposed' };
}

function recordMatchesSection(row, section) {
  const q = section?.query || {};
  const vs = String(row?.verificationStatus || '').toLowerCase();
  const status = String(row?.status || '').toLowerCase();

  if (q.status === 'active') {
    return vs === 'approved' && status !== 'completed';
  }
  if (q.status === 'pending') {
    return ['proposed', 'pending_approval', 'draft'].includes(vs);
  }
  if (q.status === 'completed') {
    return vs === 'approved' || vs === 'completed' || status === 'completed';
  }
  return true;
}

function rowMatchesSearch(row, term) {
  if (!term.trim()) return true;
  const q = term.trim().toLowerCase();
  return (
    String(row.crewMember || '').toLowerCase().includes(q)
    || String(row.vesselName || row.vessel || '').toLowerCase().includes(q)
    || String(row.contractReference || row.id || '').toLowerCase().includes(q)
  );
}

export default function AssignmentsContractsScreen({
  preset = 'rotation',
  embedded = false,
  canWrite = true,
  title = ROTATION_PLANNING_TITLE,
  subtitle = ROTATION_PLANNING_SUBTITLE,
  defaultSection = '',
  screenRootId = '',
}) {
  const { user } = useAuth();
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.rotation;
  const tabSections = useMemo(() => sections.filter((s) => !s.compose), [sections]);
  const composeSection = useMemo(() => sections.find((s) => s.compose), [sections]);
  const composeLabel = composeSection?.label || 'New Contract';

  const initialSection = defaultSection && tabSections.some((s) => s.id === defaultSection)
    ? defaultSection
    : (tabSections[0]?.id || 'rotation');

  const [section, setSection] = useState(initialSection);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [submittingId, setSubmittingId] = useState(null);
  const [search, setSearch] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [crewOptions, setCrewOptions] = useState([]);
  const [vesselOptions, setVesselOptions] = useState(() => (
    getClientVessels().map((v) => ({ _id: v.id, id: v.id, name: v.name }))
  ));
  const [crewLoading, setCrewLoading] = useState(false);
  const [vesselsLoading, setVesselsLoading] = useState(() => getClientVessels().length === 0);
  const modalBodyRef = useRef(null);
  const { portalHost, themeClass: modalThemeClass } = usePortalModalTheme(composeOpen);

  const activeSection = useMemo(
    () => tabSections.find((s) => s.id === section) || tabSections[0],
    [tabSections, section]
  );

  const fetchRows = useCallback(async () => {
    const params = { limit: 200, ...(activeSection?.query || {}) };
    const res = await listAssignments(params);
    let items = unwrapRows(res);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter((row) => (
        String(row.crewMember || '').toLowerCase().includes(q)
        || String(row.vesselName || row.vessel || '').toLowerCase().includes(q)
        || String(row.contractReference || row.id || '').toLowerCase().includes(q)
      ));
    }
    return items;
  }, [activeSection, search]);

  const applyRowPatch = useCallback((record) => {
    if (!record) return;
    const id = String(record.id || record._id || record.assignmentId || '').trim();
    if (!id) return;
    setRows((prev) => {
      const without = prev.filter(
        (row) => String(row.id || row._id || row.assignmentId || '') !== id
      );
      if (!recordMatchesSection(record, activeSection)) return without;
      if (!rowMatchesSearch(record, search)) return without;
      return mergeAssignmentRecord(without, record);
    });
  }, [activeSection, search]);

  const silentRefresh = useCallback(async () => {
    try {
      const items = await fetchRows();
      setRows(items);
    } catch (err) {
      console.warn('[assignments] live refresh failed', err);
    }
  }, [fetchRows]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchRows();
      setRows(items);
    } catch (err) {
      toast.error(userFacingAssignmentError(err, 'Could not load rotation records. Please refresh.'));
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [fetchRows]);

  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => {
    const unsub = subscribeToAssignmentUpdates(({ record }) => {
      if (record) applyRowPatch(record);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [applyRowPatch]);

  useLiveSocketRefresh(silentRefresh, ASSIGNMENT_REFRESH_EVENTS, 500);

  useEffect(() => {
    if (defaultSection && tabSections.some((s) => s.id === defaultSection)) {
      setSection(defaultSection);
    }
  }, [defaultSection, tabSections]);

  useEffect(() => {
    let cancelled = false;
    const applyVessels = (vessels) => {
      if (cancelled) return;
      const list = Array.isArray(vessels) ? vessels : [];
      if (list.length) setVesselOptions(list);
      setVesselsLoading(false);
    };

    if (getClientVessels().length) {
      applyVessels(getClientVessels().map((v) => ({ _id: v.id, id: v.id, name: v.name })));
    }

    loadLiveVesselOptions({ force: true })
      .then(applyVessels)
      .catch(() => {
        if (!cancelled) {
          setVesselsLoading(false);
          toast.error('Could not load vessel list');
        }
      });

    const unsub = subscribeClientVessels((cached) => {
      if (cached.length) {
        applyVessels(cached.map((v) => ({ _id: v.id, id: v.id, name: v.name })));
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!composeOpen || crewOptions.length) return undefined;
    let cancelled = false;
    setCrewLoading(true);
    loadClientCrewList()
      .then(({ crews }) => {
        const list = (Array.isArray(crews) ? crews : [])
          .filter((crew) => crewDatabaseName(crew))
          .sort(compareCdcSequence);
        if (!cancelled) setCrewOptions(list);
      })
      .catch(() => {
        if (!cancelled) toast.error('Could not load crew list');
      })
      .finally(() => {
        if (!cancelled) setCrewLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [composeOpen, crewOptions.length]);

  useEffect(() => {
    if (!composeOpen || vesselsLoading || crewLoading) return undefined;
    const panel = modalBodyRef.current;
    if (!panel) return undefined;

    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      resetCoCustomSelectEnhancement(panel);
      enhanceDateInputs(panel);
      cleanup = enhanceCoModalSelects(panel) || (() => {});
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
      resetCoCustomSelectEnhancement(panel);
    };
  }, [
    composeOpen,
    vesselsLoading,
    crewLoading,
    crewOptions.length,
    vesselOptions.length,
    form.crewMemberId,
    form.vesselId,
    form.rank,
    form.plannedSignOn,
    form.plannedSignOff,
  ]);

  const closeCompose = useCallback(() => {
    if (saving) return;
    setComposeOpen(false);
    setForm(emptyForm);
  }, [saving]);

  const openCompose = useCallback(() => {
    if (!canWrite) {
      toast.error('Your position cannot create assignments from this screen');
      return;
    }
    setForm(emptyForm);
    setComposeOpen(true);
  }, [canWrite]);

  const handleCrewChange = (crewId) => {
    const crew = crewOptions.find((c) => crewIdOf(c) === crewId);
    const name = crew
      ? String(crew.fullName || crew.name || [crew.firstName, crew.lastName].filter(Boolean).join(' ') || '').trim()
      : '';
    setForm((prev) => ({
      ...prev,
      crewMemberId: crewId,
      crewMember: name,
      rank: crew?.rank || prev.rank,
    }));
  };

  const handleVesselChange = (vesselId) => {
    const vessel = vesselOptions.find((v) => String(v._id || v.id || '') === vesselId);
    setForm((prev) => ({
      ...prev,
      vesselId,
      vesselName: vessel?.name || vessel?.vesselName || '',
    }));
  };

  const handleSave = async () => {
    if (!canWrite) {
      toast.error('Your position cannot create assignments from this screen');
      return;
    }
    if (!form.crewMemberId && !form.crewMember.trim()) {
      toast.error('Crew member is required');
      return;
    }
    if (!form.vesselId && !form.vesselName.trim()) {
      toast.error('Vessel is required');
      return;
    }
    if (!form.rank.trim()) {
      toast.error('Rank is required');
      return;
    }
    if (!form.plannedSignOn || !form.plannedSignOff) {
      toast.error('Planned sign-on and sign-off dates are required');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        crewMemberId: form.crewMemberId || undefined,
        crewMember: form.crewMember.trim() || undefined,
        vesselId: form.vesselId || undefined,
        vesselName: form.vesselName.trim() || undefined,
        rank: form.rank.trim(),
        plannedSignOn: form.plannedSignOn,
        joiningDate: form.plannedSignOn,
        plannedSignOff: form.plannedSignOff,
        expectedSignOffDate: form.plannedSignOff,
        contractMonths: form.contractMonths || undefined,
        wageUSD: form.wageUSD || undefined,
        signOnPort: form.signOnPort.trim() || undefined,
        assignmentType: 'contract',
      };
      const res = await createAssignment(payload);
      const saved = res?.data?.data?.assignment || res?.data?.assignment;
      toast.success(
        res?.data?.duplicate
          ? 'This contract is already saved — same assignment ID returned.'
          : 'Contract saved — status: proposed. Submit when ready for approval.'
      );
      setForm(emptyForm);
      setComposeOpen(false);
      if (saved?.id) {
        sessionStorage.setItem('lastAssignmentId', saved.id);
      }
      setSection('rotation');
      if (saved) applyRowPatch(saved);
    } catch (err) {
      toast.error(userFacingAssignmentError(err, 'Could not save the contract. Check all fields and try again.'));
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (row) => {
    const id = row?.id || row?._id;
    if (!id) return;
    setSubmittingId(id);
    try {
      const res = await submitAssignment(id);
      const updated = res?.data?.data?.assignment || res?.data?.assignment;
      if (updated) applyRowPatch(updated);
      else applyRowPatch({ ...row, verificationStatus: 'pending_approval' });
      if (res?.data?.alreadySubmitted) {
        toast.success('This contract is already in the approval queue.');
      } else {
        toast.success(
          'Submitted for approval — Step 1: Crewing Officer, then Crew Superintendent will approve in Approval Queue.'
        );
      }
    } catch (err) {
      toast.error(userFacingAssignmentError(err, 'Could not submit for approval. Please try again.'));
    } finally {
      setSubmittingId(null);
    }
  };

  const tableColumns = useMemo(() => [
    'Ref / ID',
    'Crew',
    'Rank',
    'Vessel',
    'Sign-On',
    'Sign-Off',
    'Status',
    'Verification',
    'Actions',
  ], []);

  const renderComposeForm = () => (
    <div className="acs-contract-form">
      <div className="form-row">
        <FormField label="Crew Member" required>
          <select
            className="fi"
            value={form.crewMemberId}
            onChange={(e) => handleCrewChange(e.target.value)}
            disabled={crewLoading || saving}
          >
            <option value="">{crewLoading ? 'Loading crew…' : 'Select crew member'}</option>
            {crewOptions.length === 0 && !crewLoading ? (
              <option value="" disabled>No crew in Crew Database</option>
            ) : (
              crewOptions.map((crew) => {
                const id = crewIdOf(crew);
                if (!id) return null;
                return (
                  <option key={id} value={id}>{crewMemberOptionLabel(crew)}</option>
                );
              })
            )}
          </select>
        </FormField>
        <FormField label="Vessel" required>
          <select
            className="fi"
            value={form.vesselId}
            onChange={(e) => handleVesselChange(e.target.value)}
            disabled={vesselsLoading || saving}
          >
            <option value="">{vesselsLoading ? 'Loading vessels…' : 'Select vessel'}</option>
            {vesselOptions.map((vessel) => {
              const id = String(vessel._id || vessel.id || vessel.name || '');
              return (
                <option key={id} value={id}>{vesselSelectLabel(vessel)}</option>
              );
            })}
          </select>
        </FormField>
        <FormField label="Rank" required>
          <select
            className="fi"
            value={form.rank}
            onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))}
            disabled={saving}
          >
            <option value="">Select rank</option>
            {ALL_CREW_RANKS.map((rank) => (
              <option key={rank} value={rank}>{rank}</option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Contract Months">
          <select
            className="fi"
            value={form.contractMonths}
            onChange={(e) => setForm((p) => ({ ...p, contractMonths: e.target.value }))}
            disabled={saving}
          >
            {CONTRACT_MONTHS.map((months) => (
              <option key={months} value={months}>{months} months</option>
            ))}
          </select>
        </FormField>
        <FormField label="Wage USD">
          <input
            className="fi"
            type="number"
            min="0"
            step="1"
            placeholder="e.g. 3500"
            value={form.wageUSD}
            onChange={(e) => setForm((p) => ({ ...p, wageUSD: e.target.value }))}
            disabled={saving}
          />
        </FormField>
        <FormField label="Sign-On Port">
          <select
            className="fi"
            value={form.signOnPort}
            onChange={(e) => setForm((p) => ({ ...p, signOnPort: e.target.value }))}
            disabled={saving}
          >
            <option value="">Select port</option>
            {SIGN_ON_PORTS.map((port) => (
              <option key={port} value={port}>{port}</option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="form-row acs-form-row-2">
        <FormField label="Planned Sign-On" required>
          <input
            className="fi"
            type="date"
            value={form.plannedSignOn}
            onChange={(e) => setForm((p) => ({ ...p, plannedSignOn: e.target.value }))}
            disabled={saving}
          />
        </FormField>
        <FormField label="Planned Sign-Off" required>
          <input
            className="fi"
            type="date"
            value={form.plannedSignOff}
            onChange={(e) => setForm((p) => ({ ...p, plannedSignOff: e.target.value }))}
            disabled={saving}
          />
        </FormField>
      </div>
    </div>
  );

  const composeModal = composeOpen && portalHost ? createPortal(
    <div
      className={`co-modal-overlay open${modalThemeClass}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="acs-compose-title"
      onClick={closeCompose}
    >
      <div className="co-modal-panel" style={{ maxWidth: 820 }} onClick={(e) => e.stopPropagation()}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3 id="acs-compose-title">
              <i className="fa-solid fa-file-signature" style={{ color: 'var(--brand)' }} />
              Generate New Contract
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={closeCompose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body" ref={modalBodyRef}>
            {vesselsLoading && vesselOptions.length === 0 ? (
              <div style={{ padding: '12px 0', color: 'var(--text2)', fontSize: 13 }}>
                <i className="fa-solid fa-spinner fa-spin" /> Loading vessels…
              </div>
            ) : null}
            {renderComposeForm()}
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={closeCompose} disabled={saving}>
              Cancel
            </button>
            <button
              type="button"
              className="tbtn pri tbtn-primary"
              onClick={handleSave}
              disabled={saving || !canWrite || vesselsLoading || crewLoading}
            >
              <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-floppy-disk'}`} />
              {saving ? 'Saving…' : 'Save Contract'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  ) : null;

  const rootProps = screenRootId ? { id: screenRootId } : {};

  return (
    <div {...rootProps} className={`acs-root${embedded ? '' : ' card'}`} style={embedded ? undefined : { padding: 16 }}>
      {!embedded && (
        <div className="sh" style={{ marginBottom: 12 }}>
          <div>
            <h2>{title}</h2>
            {subtitle ? <div className="sub">{subtitle}</div> : null}
          </div>
        </div>
      )}
      {embedded && title && (
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          {subtitle ? <p style={{ color: 'var(--text2)', fontSize: 13, marginTop: 4 }}>{subtitle}</p> : null}
        </div>
      )}

      <div className="cert-action-notice" data-state="info" style={{ marginBottom: 12 }}>
        <i className="fa-solid fa-file-contract" />
        <span>
          Live shared assignments — changes appear across all portals within ~1 second.
          {user?.staffDesignation ? ` Signed in as ${user.staffDesignation}.` : ''}
        </span>
      </div>

      <ScreenTabs
        tabs={tabSections.map((s) => ({ id: s.id, label: s.label }))}
        current={section}
        onChange={setSection}
        actions={(
          <>
            <input
              type="search"
              placeholder="Search crew, vessel, ref…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', minWidth: 180 }}
            />
            <Btn icon="fa-rotate" onClick={refresh}>Refresh</Btn>
            {canWrite && composeSection ? (
              <Btn tone="p" icon="fa-plus" onClick={openCompose}>{composeLabel}</Btn>
            ) : null}
          </>
        )}
      />

      {loading ? (
        <div className="card" style={{ padding: 20 }}>Loading assignments…</div>
      ) : (
        <div className="tw acs-table-wrap">
          <table>
            <thead>
              <tr>
                {tableColumns.map((col) => <th key={col}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {!rows.length ? (
                <tr>
                  <td colSpan={tableColumns.length} className="acs-table-empty">
                    No assignment records yet.
                    {canWrite && composeSection ? ` Click "${composeLabel}" to create one.` : ' Records appear here when crewing office creates them.'}
                  </td>
                </tr>
              ) : rows.map((row) => {
                const id = row.id || row._id;
                const vf = verificationBadge(row.verificationStatus);
                const vsNorm = String(row.verificationStatus || 'proposed').toLowerCase();
                const canSubmit = canWrite && ['proposed', 'draft', 'rejected'].includes(vsNorm);
                const inApprovalQueue = vsNorm === 'pending_approval';
                return (
                  <tr key={id}>
                    <td>{row.contractReference || String(id).slice(-8).toUpperCase()}</td>
                    <td>{row.crewMember || '—'}</td>
                    <td>{row.rank || '—'}</td>
                    <td>{row.vesselName || row.vessel || '—'}</td>
                    <td>{formatDateShort(row.startDate || row.joiningDate)}</td>
                    <td>{formatDateShort(row.endDate || row.expectedSignOffDate)}</td>
                    <td><Badge cls={contractStatusBadge(row.status)}>{row.status || '—'}</Badge></td>
                    <td><Badge cls={vf.cls}>{vf.label}</Badge></td>
                    <td>
                      <div className="acs-row-actions">
                        {canSubmit ? (
                          <Btn
                            tone="p"
                            icon="fa-paper-plane"
                            disabled={submittingId === id}
                            onClick={() => handleSubmit(row)}
                          >
                            Submit
                          </Btn>
                        ) : inApprovalQueue ? (
                          <span className="acs-awaiting-approval" title="Approve in Approval Queue">
                            In Approval Queue
                          </span>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {composeModal}
    </div>
  );
}
