/**
 * F06 — Shared Contracts, Rotation & Planner screen
 * GET/POST /api/assignments — same Assignment records across all portals
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { ASSIGNMENT_REFRESH_EVENTS } from '../../services/socket';
import {
  listAssignments,
  createAssignment,
  submitAssignment,
} from '../../services/assignmentsApi';
import {
  formatDateShort,
  contractStatusBadge,
} from '../../services/assignmentsWiring';

const PRESET_SECTIONS = {
  officer: [
    { id: 'rotation', label: 'Rotation Overview', query: {} },
    { id: 'contracts', label: 'Active Contracts', query: { status: 'active' } },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'compose', label: 'New Contract', compose: true },
  ],
  senior: [
    { id: 'rotation', label: 'Rotation Matrix', query: {} },
    { id: 'contracts', label: 'SEA Contracts', query: { status: 'active' } },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'compose', label: 'New Contract', compose: true },
  ],
  manager: [
    { id: 'rotation', label: 'Rotation Overview', query: {} },
    { id: 'contracts', label: 'Contracts (Review)', query: { status: 'active' } },
    { id: 'pending', label: 'Pending Approval', query: { status: 'pending' } },
    { id: 'history', label: 'Completed', query: { status: 'completed', includeHistory: true } },
    { id: 'compose', label: 'New Assignment', compose: true },
  ],
  superintendent: [
    { id: 'rotation', label: 'Rotation Overview', query: {} },
    { id: 'contracts', label: 'Contracts & Agreements', query: { status: 'active' } },
    { id: 'history', label: 'Completed', query: { status: 'completed', includeHistory: true } },
  ],
  fleet: [
    { id: 'rotation', label: 'Rotation Planning', query: {} },
    { id: 'contracts', label: 'Active Contracts', query: { status: 'active' } },
  ],
  hr: [
    { id: 'contracts', label: 'Active Contracts', query: { status: 'active' } },
    { id: 'history', label: 'Contract History', query: { status: 'completed', includeHistory: true } },
  ],
};

const emptyForm = {
  crewMemberId: '',
  crewMember: '',
  vesselId: '',
  vesselName: '',
  rank: '',
  plannedSignOn: '',
  plannedSignOff: '',
  contractMonths: '',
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

export default function AssignmentsContractsScreen({
  preset = 'officer',
  embedded = false,
  canWrite = true,
  title = 'Contracts & Rotation',
  subtitle = '',
  defaultSection = '',
}) {
  const { user } = useAuth();
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.officer;
  const initialSection = defaultSection && sections.some((s) => s.id === defaultSection)
    ? defaultSection
    : (sections[0]?.id || 'rotation');
  const [section, setSection] = useState(initialSection);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [submittingId, setSubmittingId] = useState(null);
  const [search, setSearch] = useState('');

  const activeSection = useMemo(
    () => sections.find((s) => s.id === section) || sections[0],
    [sections, section]
  );
  const isCompose = Boolean(activeSection?.compose);

  const refresh = useCallback(async () => {
    if (isCompose) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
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
      setRows(items);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load assignments');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [activeSection, isCompose, search]);

  useEffect(() => { refresh(); }, [refresh]);
  useLiveSocketRefresh(refresh, ASSIGNMENT_REFRESH_EVENTS);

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
      toast.success(res?.data?.duplicate ? 'Assignment already saved' : 'Contract saved — status proposed');
      setForm(emptyForm);
      setSection(sections.find((s) => s.id === 'rotation')?.id || sections[0].id);
      if (saved?.id) {
        sessionStorage.setItem('lastAssignmentId', saved.id);
      }
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to save assignment');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (row) => {
    const id = row?.id || row?._id;
    if (!id) return;
    setSubmittingId(id);
    try {
      await submitAssignment(id);
      toast.success('Submitted for approval');
      refresh();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Submit failed');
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

  return (
    <div className={embedded ? '' : 'card'} style={embedded ? undefined : { padding: 16 }}>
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
        tabs={sections.map((s) => ({ id: s.id, label: s.label }))}
        current={section}
        onChange={setSection}
        actions={!isCompose && (
          <>
            <input
              type="search"
              placeholder="Search crew, vessel, ref…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', minWidth: 180 }}
            />
            <Btn icon="fa-rotate" onClick={refresh}>Refresh</Btn>
          </>
        )}
      />

      {isCompose ? (
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Generate New Contract</h3>
          <div className="form-row" style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <label>
              <span className="fl">Crew Member ID *</span>
              <input className="fi" value={form.crewMemberId} onChange={(e) => setForm((p) => ({ ...p, crewMemberId: e.target.value }))} placeholder="MongoDB crew id" />
            </label>
            <label>
              <span className="fl">Crew Name</span>
              <input className="fi" value={form.crewMember} onChange={(e) => setForm((p) => ({ ...p, crewMember: e.target.value }))} placeholder="Display name" />
            </label>
            <label>
              <span className="fl">Vessel ID *</span>
              <input className="fi" value={form.vesselId} onChange={(e) => setForm((p) => ({ ...p, vesselId: e.target.value }))} placeholder="MongoDB vessel id" />
            </label>
            <label>
              <span className="fl">Vessel Name</span>
              <input className="fi" value={form.vesselName} onChange={(e) => setForm((p) => ({ ...p, vesselName: e.target.value }))} />
            </label>
            <label>
              <span className="fl">Rank *</span>
              <input className="fi" value={form.rank} onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))} placeholder="e.g. 2/O" />
            </label>
            <label>
              <span className="fl">Contract Months</span>
              <input className="fi" type="number" min="1" value={form.contractMonths} onChange={(e) => setForm((p) => ({ ...p, contractMonths: e.target.value }))} />
            </label>
            <label>
              <span className="fl">Wage USD</span>
              <input className="fi" type="number" min="0" value={form.wageUSD} onChange={(e) => setForm((p) => ({ ...p, wageUSD: e.target.value }))} />
            </label>
            <label>
              <span className="fl">Sign-On Port</span>
              <input className="fi" value={form.signOnPort} onChange={(e) => setForm((p) => ({ ...p, signOnPort: e.target.value }))} />
            </label>
            <label>
              <span className="fl">Planned Sign-On *</span>
              <input className="fi" type="date" value={form.plannedSignOn} onChange={(e) => setForm((p) => ({ ...p, plannedSignOn: e.target.value }))} />
            </label>
            <label>
              <span className="fl">Planned Sign-Off *</span>
              <input className="fi" type="date" value={form.plannedSignOff} onChange={(e) => setForm((p) => ({ ...p, plannedSignOff: e.target.value }))} />
            </label>
          </div>
          <div style={{ marginTop: 16 }}>
            <Btn tone="p" icon="fa-floppy-disk" disabled={saving || !canWrite} onClick={handleSave}>
              {saving ? 'Saving…' : 'Save Contract'}
            </Btn>
          </div>
        </div>
      ) : loading ? (
        <div className="card" style={{ padding: 20 }}>Loading assignments…</div>
      ) : (
        <div className="tw" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {tableColumns.map((col) => <th key={col}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {!rows.length ? (
                <tr>
                  <td colSpan={tableColumns.length} style={{ textAlign: 'center', padding: 16 }}>
                    No assignment records yet. {canWrite ? 'Use New Contract to create one.' : 'Records appear here when crewing office creates them.'}
                  </td>
                </tr>
              ) : rows.map((row) => {
                const id = row.id || row._id;
                const vf = verificationBadge(row.verificationStatus);
                const canSubmit = canWrite
                  && ['proposed', 'draft', 'rejected'].includes(String(row.verificationStatus || 'proposed').toLowerCase());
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
                    <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {canSubmit ? (
                        <Btn
                          tone="p"
                          icon="fa-paper-plane"
                          disabled={submittingId === id}
                          onClick={() => handleSubmit(row)}
                        >
                          Submit
                        </Btn>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
