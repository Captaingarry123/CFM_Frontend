/**
 * STEP 9 — Shared Onboarding / Joining Formalities screen
 * Used by: Crewing Assistant, Officer, HR Director, Superintendent (read-only)
 *
 * On open: GET /api/onboarding
 * Add / Process → popup with full Process Joining form
 * Writers can save / complete. No separate approval chain.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import {
  loadOnboardingList,
  loadOnboardingDetail,
  saveOnboarding,
  startOnboarding,
  loadCrewOptions,
  formatJoinDate,
  statusTone,
  statusLabel,
  docsSummary,
  checklistSummary,
  crewOptionLabel,
  crewIdOf,
  verifyOnboardingRecord,
} from '../../services/onboardingWiring';
import { listCrewChanges } from '../../services/crewChangesApi';
import { subscribeToOnboardingUpdates } from '../../services/socket';
import { loadLiveVesselOptions } from '../../constants/clientFleet';
import { findPortalHost, isDarkPortal } from '../../utils/portalTheme';
import './joiningFormalities.css';

const PORTS = ['Singapore', 'Fujairah', 'Mumbai', 'Chennai', 'Jebel Ali', 'Rotterdam', 'Other'];
const DURATIONS = ['4 months', '6 months', '8 months', '9 months', '12 months'];

function vesselLabel(record) {
  if (!record) return '';
  if (record.vessel && typeof record.vessel === 'object') {
    return record.vessel.name || record.vessel.vesselName || '';
  }
  return record.vesselName || record.name || '';
}

const JOINING_DOCS = [
  { key: 'cdc', label: 'CDC (Continuous Discharge Certificate)' },
  { key: 'coc', label: 'COC (Certificate of Competency)' },
  { key: 'medical', label: 'Medical Fitness Certificate' },
  { key: 'flag_endorsements', label: 'Flag State Endorsement(s)' },
  { key: 'stcw', label: 'STCW Certificates (BST, PST, PSCRB, AFF, MFA, SSO)' },
  { key: 'passport', label: 'Passport (validity > 6 months)' },
  { key: 'yellow_fever', label: 'Yellow Fever Vaccination' },
  { key: 'drug_alcohol', label: 'Drug & Alcohol Test Certificate' },
  { key: 'pre_joining_medical', label: 'Pre-joining Medical' },
  { key: 'employment_contract', label: 'Contract of Employment (signed)' },
  { key: 'allotment_form', label: 'Allotment Form' },
  { key: 'pi_club_letter', label: 'P&I Club Letter' },
];

const DEFAULT_CHECKLIST = [
  { key: 'document_verification', label: 'Document verification', requiresDocument: true },
  { key: 'kit_preparation', label: 'Kit preparation' },
  { key: 'sign_on_procedures', label: 'Sign-on procedures' },
  { key: 'pi_club_notification', label: 'P&I club notification' },
  { key: 'joining_pack_complete', label: 'Joining pack complete' },
];

const LEAVING_CHECKLIST = [
  { key: 'sign_off_procedures', label: 'Sign-off procedures' },
  { key: 'document_return', label: 'Document return', requiresDocument: true },
  { key: 'eos_settlement', label: 'EOS settlement' },
  { key: 'repatriation', label: 'Repatriation coordination' },
];

function checklistTemplate(dir) {
  return dir === 'LEAVING' ? LEAVING_CHECKLIST : DEFAULT_CHECKLIST;
}

const CLOSED_CREW_CHANGE = new Set(['completed', 'cancelled', 'rejected']);

function personKey(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function signerCrewId(signer) {
  const crew = signer?.crew;
  if (!crew) return '';
  if (typeof crew === 'object') return String(crew._id || crew.id || '');
  return String(crew);
}

function crewPlainName(crew) {
  return crew?.fullName || crew?.name || [crew?.firstName, crew?.lastName].filter(Boolean).join(' ') || '';
}

function changeSigners(change, direction) {
  const primary = direction === 'LEAVING' ? change?.offSigners : change?.onSigners;
  const other = direction === 'LEAVING' ? change?.onSigners : change?.offSigners;
  if (Array.isArray(primary) && primary.length) return primary;
  return Array.isArray(other) ? other : [];
}

function crewMatchesSigner(crew, signer) {
  const id = signerCrewId(signer);
  if (id && id === crewIdOf(crew)) return true;
  const signerName = personKey(signer?.name || signer?.crewName);
  const full = personKey(crewPlainName(crew));
  if (!signerName || !full || signerName.length < 4 || full.length < 4) return false;
  return signerName === full || signerName.includes(full) || full.includes(signerName);
}

function crewOnChange(crew, change, direction) {
  return changeSigners(change, direction).some((signer) => crewMatchesSigner(crew, signer));
}

function directionLabel(value) {
  return String(value || 'JOINING').toUpperCase() === 'LEAVING' ? 'Leaving' : 'Joining';
}

const emptyForm = () => ({
  crewId: '',
  crewChangeId: '',
  vesselName: '',
  joinDate: '',
  port: 'Singapore',
  contractDuration: '4 months',
  replacementFor: '',
  notes: '',
  files: [],
});

function toDateInput(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

function parseNotes(raw) {
  const text = String(raw || '');
  const duration = (text.match(/Contract duration:\s*(.+)/i) || [])[1]?.trim() || '4 months';
  const replacement = (text.match(/Replacement for:\s*(.+)/i) || [])[1]?.trim() || '';
  const notes = text
    .replace(/Contract duration:\s*.+\n?/i, '')
    .replace(/Replacement for:\s*.+\n?/i, '')
    .trim();
  return { duration, replacement, notes };
}

function composeNotes(form) {
  const lines = [];
  if (form.contractDuration) lines.push(`Contract duration: ${form.contractDuration}`);
  if (form.replacementFor) lines.push(`Replacement for: ${form.replacementFor}`);
  if (form.notes) lines.push(form.notes);
  return lines.join('\n');
}

function Badge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(148,163,184,.2)', color: '#64748b' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 600,
        background: c.bg,
        color: c.color,
      }}
    >
      {children}
    </span>
  );
}

function Btn({ tone = 's', sm, icon, disabled, onClick, children, type = 'button' }) {
  const styles = {
    p: { background: 'var(--brand, #2563eb)', color: '#fff', border: 'none' },
    s: { background: 'transparent', color: 'inherit', border: '1px solid var(--border, #cbd5e1)' },
    w: { background: 'rgba(234,179,8,.15)', color: '#ca8a04', border: '1px solid rgba(234,179,8,.4)' },
  };
  const s = styles[tone] || styles.s;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        ...s,
        padding: sm ? '4px 10px' : '8px 14px',
        borderRadius: 6,
        fontSize: sm ? 12 : 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {icon ? <i className={`fa-solid ${icon}`} /> : null}
      {children}
    </button>
  );
}

/**
 * @param {{ readOnly?: boolean, title?: string, embedded?: boolean }} props
 */
export default function JoiningFormalitiesScreen({
  readOnly = false,
  title = 'Joining Formalities',
  embedded = false,
  direction = 'JOINING',
  lockDirection = true,
  canVerify = false,
}) {
  const [activeDirection, setActiveDirection] = useState(direction === 'LEAVING' ? 'LEAVING' : 'JOINING');
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (lockDirection) setActiveDirection(direction === 'LEAVING' ? 'LEAVING' : 'JOINING');
  }, [direction, lockDirection]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [rows, setRows] = useState([]);
  const [crewOptions, setCrewOptions] = useState([]);
  const [crewChanges, setCrewChanges] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedId, setSelectedId] = useState('');
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [docChecks, setDocChecks] = useState({});
  const [docStatus, setDocStatus] = useState({});
  const [checklistItems, setChecklistItems] = useState(() => checklistTemplate(direction));
  const [checklistChecks, setChecklistChecks] = useState({});
  const [portalHost, setPortalHost] = useState(null);
  const [modalDark, setModalDark] = useState(false);

  const patchForm = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadOnboardingList({ direction: activeDirection, status: tab === 0 ? 'pending' : 'completed' });
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('[JoiningFormalities] load failed', err);
      toast.error(err?.response?.data?.message || 'Failed to load onboarding records');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [activeDirection, tab]);

  useEffect(() => subscribeToOnboardingUpdates(() => { reload(); }), [reload]);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    if (readOnly) return undefined;
    let cancelled = false;
    (async () => {
      const opts = await loadCrewOptions();
      if (!cancelled) setCrewOptions(opts);
      try {
        const liveVessels = await loadLiveVesselOptions();
        if (!cancelled) setVessels(Array.isArray(liveVessels) ? liveVessels : []);
      } catch (err) {
        if (!cancelled) setVessels([]);
      }
      try {
        const res = await listCrewChanges({ limit: 100 });
        const items = res.data?.data || res.data?.crewChanges || res.data || [];
        if (!cancelled) setCrewChanges(Array.isArray(items) ? items : []);
      } catch (err) {
        if (!cancelled) setCrewChanges([]);
      }
    })();
    return () => { cancelled = true; };
  }, [readOnly]);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const host = findPortalHost();
    setPortalHost(host);
    setModalDark(isDarkPortal(host));
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);

  const pendingRows = useMemo(
    () => rows.filter((r) => ['not_started', 'pending', 'in_progress', 'pending_verification'].includes(r.status)),
    [rows]
  );
  const historyRows = useMemo(
    () => rows.filter((r) => r.status === 'completed' || r.status === 'cancelled'),
    [rows]
  );

  const vesselOptions = useMemo(() => {
    const names = vessels.map((v) => v.name).filter(Boolean);
    if (form.vesselName && !names.includes(form.vesselName)) names.unshift(form.vesselName);
    return names;
  }, [vessels, form.vesselName]);

  const openCrewChanges = useMemo(
    () => crewChanges.filter((cc) => !CLOSED_CREW_CHANGE.has(String(cc.status || '').toLowerCase())),
    [crewChanges]
  );

  const selectedChange = openCrewChanges.find((cc) => String(cc.id || cc._id) === form.crewChangeId);
  const listedSigners = selectedChange ? changeSigners(selectedChange, activeDirection) : [];

  const visibleCrew = useMemo(() => {
    if (!selectedChange) return crewOptions;
    return crewOptions.filter((crew) => crewOnChange(crew, selectedChange, activeDirection));
  }, [crewOptions, selectedChange, activeDirection]);

  const visibleChanges = openCrewChanges;

  const closeModal = () => {
    setModalOpen(false);
    setSelectedId('');
    setDetail(null);
    setForm(emptyForm());
    setDocChecks({});
    setDocStatus({});
    setChecklistItems(checklistTemplate(activeDirection));
    setChecklistChecks({});
  };

  const openCreate = () => {
    if (readOnly) return;
    setModalMode('create');
    setSelectedId('');
    setDetail(null);
    setForm(emptyForm());
    setDocChecks({});
    setDocStatus({});
    setChecklistItems(checklistTemplate(activeDirection));
    setChecklistChecks({});
    setModalOpen(true);
  };

  const fillFromDetail = (d) => {
    const parsed = parseNotes(d?.notes);
    const docs = {};
    const statuses = {};
    (d?.documents || []).forEach((doc) => {
      statuses[doc.key] = doc.status === 'verified' ? 'verified' : 'missing';
      docs[doc.key] = statuses[doc.key] === 'verified';
    });
    JOINING_DOCS.forEach((doc) => {
      if (docs[doc.key] == null) docs[doc.key] = false;
      if (!statuses[doc.key]) statuses[doc.key] = 'missing';
    });
    const items = Array.isArray(d?.checklist?.items) && d.checklist.items.length
      ? d.checklist.items
      : checklistTemplate(d?.direction || activeDirection);
    setChecklistItems(items);
    setChecklistChecks(Object.fromEntries(items.map((item) => [item.key, !!item.completed])));
    setDocStatus(statuses);
    setForm({
      crewId: String(d?.crewMemberId || d?.crew?._id || d?.crew || d?.crewId || ''),
      crewChangeId: String(d?.crewChangeId || d?.crewChange || ''),
      vesselName: d?.vesselName || '',
      joinDate: toDateInput(d?.joinDate),
      port: d?.port || 'Singapore',
      contractDuration: DURATIONS.includes(parsed.duration) ? parsed.duration : '4 months',
      replacementFor: parsed.replacement,
      notes: parsed.notes,
      files: [],
    });
    setDocChecks(docs);
  };

  const openDetail = async (id) => {
    if (!id) return;
    setSelectedId(id);
    setModalMode('detail');
    setModalOpen(true);
    try {
      const d = await loadOnboardingDetail(id);
      setDetail(d);
      fillFromDetail(d);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load joining details');
      closeModal();
    }
  };

  const buildDocuments = () => JOINING_DOCS.map((d) => ({
    key: d.key,
    label: d.label,
    required: true,
    status: 'missing',
  }));

  const checklistPayload = (markReady) => checklistItems.map((item) => {
    const blocked = !!item.requiresDocument && !item.documentVerified;
    const completed = blocked ? false : (markReady || !!checklistChecks[item.key]);
    return {
      key: item.key,
      label: item.label,
      required: item.required !== false,
      completed,
    };
  });

  const selectedCrew = crewOptions.find((c) => crewIdOf(c) === form.crewId);

  const persist = async (complete = false) => {
    if (readOnly) return;
    if (modalMode === 'create' && (!form.crewId || !form.crewChangeId)) {
      toast.error('Select a crew member and crew change');
      return;
    }
    setSaving(true);
    try {
      const extraFiles = form.files.length
        ? `\nUploaded files: ${form.files.map((f) => f.name).join(', ')}`
        : '';
      const payload = {
        crewMemberId: form.crewId,
        crewId: form.crewId,
        crewChangeId: form.crewChangeId,
        crewName: selectedCrew ? crewOptionLabel(selectedCrew) : undefined,
        port: form.port,
        joinDate: form.joinDate || undefined,
        notes: `${composeNotes(form)}${extraFiles}`.trim(),
        direction: activeDirection,
        checklist: checklistTemplate(activeDirection).map((c) => ({
          key: c.key,
          label: c.label,
          required: true,
          requiresDocument: !!c.requiresDocument,
        })),
      };

      let id = selectedId;
      if (modalMode === 'create') {
        const res = await startOnboarding(payload);
        id = res?.data?.onboardingId || res?.data?.id || res?.data?._id || '';
        toast.success(res?.message || 'Joining formalities created');
        if (complete && id) {
          await saveOnboarding(id, {
            notes: payload.notes,
            checklistItems: checklistPayload(true),
          });
        }
      } else if (id) {
        const res = await saveOnboarding(id, {
          port: form.port,
          joinDate: form.joinDate || undefined,
          notes: payload.notes,
          checklistItems: checklistPayload(complete),
        });
        const savedStatus = res?.data?.status;
        toast.success(
          savedStatus
            ? `Progress saved — ${statusLabel(savedStatus)}`
            : 'Progress saved'
        );
      }
      await reload();
      closeModal();
    } catch (err) {
      toast.error(err?.response?.data?.message || (complete ? 'Complete failed' : 'Save failed'));
    } finally {
      setSaving(false);
    }
  };

  const handleEscalate = async () => {
    if (readOnly) return;
    if (modalMode === 'create' && !form.crewId) {
      toast.error('Select a crew member first');
      return;
    }
    setSaving(true);
    try {
      patchForm({ notes: form.notes ? `${form.notes}\nEscalated to Crewing Officer` : 'Escalated to Crewing Officer' });
      const notes = composeNotes({
        ...form,
        notes: form.notes ? `${form.notes}\nEscalated to Crewing Officer` : 'Escalated to Crewing Officer',
      });
      if (modalMode === 'create') {
        await startOnboarding({
          crewId: form.crewId,
          vesselName: form.vesselName,
          port: form.port,
          joinDate: form.joinDate || undefined,
          notes,
          documents: buildDocuments(),
        });
      } else if (selectedId) {
        await saveOnboarding(selectedId, {
          notes,
          documents: buildDocuments(),
        });
      }
      toast.success('Escalated to Crewing Officer');
      await reload();
      closeModal();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Escalate failed');
    } finally {
      setSaving(false);
    }
  };

  const handleVerify = async () => {
    if (!canVerify || !selectedId) return;
    setSaving(true);
    try {
      const res = await verifyOnboardingRecord(selectedId);
      toast.success(`Verified — ${statusLabel(res?.data?.status || 'pending_verification')}`);
      await reload();
      const d = await loadOnboardingDetail(selectedId);
      setDetail(d);
      fillFromDetail(d);
    } catch (err) {
      const status = err?.response?.status;
      const message = err?.response?.data?.message || err?.response?.data?.error || 'Verification failed';
      toast.error(status ? `${status}: ${message}` : message);
    } finally {
      setSaving(false);
    }
  };

  const locked = readOnly || detail?.status === 'completed';
  const leaving = activeDirection === 'LEAVING';

  const renderTable = (list) => (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
            <th style={{ padding: 8 }}>Crew</th>
            <th style={{ padding: 8 }}>Rank</th>
            <th style={{ padding: 8 }}>Vessel</th>
            <th style={{ padding: 8 }}>Direction</th>
            <th style={{ padding: 8 }}>Join Date</th>
            <th style={{ padding: 8 }}>Port</th>
            <th style={{ padding: 8 }}>Docs</th>
            <th style={{ padding: 8 }}>Checklist</th>
            <th style={{ padding: 8 }}>Status</th>
            <th style={{ padding: 8 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={10} style={{ padding: 16, textAlign: 'center' }}>Loading…</td></tr>
          ) : list.length === 0 ? (
            <tr><td colSpan={10} style={{ padding: 16, textAlign: 'center' }}>No records found</td></tr>
          ) : list.map((r) => {
            const docs = docsSummary(r.documents);
            const cl = checklistSummary(r.checklist);
            return (
              <tr key={r.id || r._id} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                <td style={{ padding: 8, fontWeight: 600 }}>{r.crewName || '—'}</td>
                <td style={{ padding: 8 }}>{r.crewRank || '—'}</td>
                <td style={{ padding: 8 }}>{r.vesselName || '—'}</td>
                <td style={{ padding: 8 }}>{directionLabel(r.direction)}</td>
                <td style={{ padding: 8 }}>{formatJoinDate(r.joinDate)}</td>
                <td style={{ padding: 8 }}>{r.port || '—'}</td>
                <td style={{ padding: 8 }}><Badge tone={docs.tone}>{docs.label}</Badge></td>
                <td style={{ padding: 8 }}><Badge tone={cl.tone}>{cl.label}{cl.total ? ` (${cl.completed}/${cl.total})` : ''}</Badge></td>
                <td style={{ padding: 8 }}><Badge tone={statusTone(r.status)}>{statusLabel(r.status)}</Badge></td>
                <td style={{ padding: 8 }}>
                  <Btn tone="s" sm onClick={() => openDetail(r.id || r._id)}>
                    {readOnly ? 'View' : 'Process'}
                  </Btn>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const wrapStyle = embedded
    ? {}
    : {
        background: 'var(--card, #fff)',
        border: '1px solid var(--border, #e2e8f0)',
        borderRadius: 10,
        padding: 16,
      };

  const modalHost = portalHost || (typeof document !== 'undefined' ? document.body : null);
  const modal = modalOpen && modalHost ? createPortal(
    <div
      className={`jf-modal-root${modalDark ? ' jf-theme-dark' : ''}`}
    >
      <div
        className="jf-modal-overlay"
        onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      >
      <div className="jf-modal" role="dialog" aria-modal="true" aria-labelledby="jf-modal-title">
        <div className="jf-modal-head">
          <h3 id="jf-modal-title">
            <i className={`fa-solid ${leaving ? 'fa-plane-departure' : 'fa-plane-arrival'}`} />
            {leaving ? 'Process Leaving' : 'Process Joining'}
          </h3>
          <button type="button" className="jf-modal-close" onClick={closeModal} aria-label="Close">×</button>
        </div>
        <p className="jf-modal-sub">
          {detail?.onboardingId ? `onboardingId ${detail.onboardingId} · ` : ''}
          {detail?.status ? `${statusLabel(detail.status)} · ` : ''}
          {leaving ? 'Sign-off, document return, and repatriation.' : 'Document verification, kit preparation, sign-on procedures & P&I club notification.'}
          {detail?.officerVerified ? ' Officer verified.' : ''}
          {detail?.arrivalConfirmed ? ' Arrival confirmed.' : ''}
          {detail?.departureConfirmed ? ' Departure confirmed.' : ''}
        </p>

        <div className="jf-grid">
          <div className="jf-field">
            <label>Crew Member</label>
            <select
              value={form.crewId}
              disabled={locked || modalMode === 'detail'}
              onChange={(e) => {
                const id = e.target.value;
                const crew = crewOptions.find((c) => crewIdOf(c) === id);
                const stillValid = !form.crewChangeId
                  || !crew
                  || openCrewChanges.some((change) => String(change.id || change._id) === form.crewChangeId && crewOnChange(crew, change, activeDirection));
                patchForm({
                  crewId: id,
                  crewChangeId: stillValid ? form.crewChangeId : '',
                  vesselName: form.vesselName || crew?.vesselName || crew?.currentVesselName || '',
                });
              }}
            >
              <option value="">Select crew…</option>
              {visibleCrew.map((c) => (
                <option key={crewIdOf(c)} value={crewIdOf(c)}>{crewOptionLabel(c)}</option>
              ))}
              {modalMode === 'detail' && detail?.crewName && !crewOptions.some((c) => crewIdOf(c) === form.crewId) ? (
                <option value={form.crewId}>{detail.crewName}{detail.crewRank ? ` — ${detail.crewRank}` : ''}</option>
              ) : null}
            </select>
            {modalMode === 'create' && selectedChange ? (
              <p style={{ margin: '6px 0 0', fontSize: 12, color: '#64748b' }}>
                {listedSigners.length
                  ? `${leaving ? 'Sign-off' : 'Sign-on'} on this crew change: ${listedSigners.map((s) => s.name || 'Unnamed').join(', ')}. Only that crew can be saved.`
                  : 'This crew change has no crew listed. Add the crew member on the crew change first.'}
              </p>
            ) : null}
          </div>
          <div className="jf-field">
            <label>Crew Change</label>
            <select
              value={form.crewChangeId}
              disabled={locked || modalMode === 'detail'}
              onChange={(e) => {
                const crewChangeId = e.target.value;
                const change = openCrewChanges.find((cc) => String(cc.id || cc._id) === crewChangeId);
                const matches = change
                  ? crewOptions.filter((crew) => crewOnChange(crew, change, activeDirection))
                  : [];
                const keepCrew = matches.some((crew) => crewIdOf(crew) === form.crewId);
                const only = matches.length === 1 ? crewIdOf(matches[0]) : '';
                patchForm({
                  crewChangeId,
                  crewId: keepCrew ? form.crewId : only,
                  vesselName: vesselLabel(change) || form.vesselName,
                  port: change?.port || form.port,
                  joinDate: form.joinDate || toDateInput(change?.targetDate),
                });
              }}
            >
              <option value="">{visibleChanges.length ? 'Select crew change…' : 'No open crew changes'}</option>
              {visibleChanges.map((cc) => {
                const id = String(cc.id || cc._id || '');
                const ship = vesselLabel(cc);
                return (
                  <option key={id} value={id}>
                    {cc.referenceCode || id}{ship ? ` — ${ship}` : ''}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="jf-field">
            <label>Vessel</label>
            <select
              value={form.vesselName}
              disabled={locked}
              onChange={(e) => patchForm({ vesselName: e.target.value })}
            >
              <option value="">Select vessel…</option>
              {vesselOptions.map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="jf-field">
            <label>Join Date</label>
            <input
              type="date"
              value={form.joinDate}
              disabled={locked}
              onChange={(e) => patchForm({ joinDate: e.target.value })}
            />
          </div>
          <div className="jf-field">
            <label>Port of Joining</label>
            <select
              value={form.port}
              disabled={locked}
              onChange={(e) => patchForm({ port: e.target.value })}
            >
              {PORTS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="jf-field">
            <label>Contract Duration</label>
            <select
              value={form.contractDuration}
              disabled={locked}
              onChange={(e) => patchForm({ contractDuration: e.target.value })}
            >
              {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="jf-field">
            <label>Replacement For</label>
            <input
              type="text"
              placeholder="Name of crew being relieved..."
              value={form.replacementFor}
              disabled={locked}
              onChange={(e) => patchForm({ replacementFor: e.target.value })}
            />
          </div>
        </div>

        <h4 className="jf-section-title">Document Verification</h4>
        <div className="jf-checks">
          {JOINING_DOCS.map((doc) => (
            <label key={doc.key} className="jf-check">
              <input
                type="checkbox"
                disabled={locked}
                checked={!!docChecks[doc.key]}
                onChange={(e) => setDocChecks((prev) => ({ ...prev, [doc.key]: e.target.checked }))}
              />
              <span>{doc.label}</span>
              <Badge tone={(docStatus[doc.key] || 'missing') === 'verified' ? 'gn' : 'rd'}>
                {(docStatus[doc.key] || 'missing') === 'verified' ? 'Verified' : 'Missing'}
              </Badge>
            </label>
          ))}
        </div>

        <h4 className="jf-section-title">Checklist</h4>
        <div className="jf-checks">
          {checklistItems.map((item) => {
            const blocked = !!item.requiresDocument && !item.documentVerified;
            return (
              <label key={item.key} className="jf-check">
                <input
                  type="checkbox"
                  disabled={locked || blocked}
                  checked={blocked ? false : !!checklistChecks[item.key]}
                  onChange={(e) => setChecklistChecks((prev) => ({ ...prev, [item.key]: e.target.checked }))}
                />
                <span>
                  {item.label}
                  {blocked ? ' — needs a verified registry document' : ''}
                </span>
              </label>
            );
          })}
        </div>

        <div className="jf-field jf-field-full">
          <label>Joining Notes</label>
          <textarea
            placeholder="Any special instructions, cabin assignment, handover notes..."
            value={form.notes}
            disabled={locked}
            onChange={(e) => patchForm({ notes: e.target.value })}
          />
        </div>

        <div className="jf-field jf-field-full" style={{ marginTop: 12 }}>
          <label>Upload Additional Docs</label>
          <input
            type="file"
            accept=".pdf,.jpg,.png"
            multiple
            disabled={locked}
            onChange={(e) => patchForm({ files: Array.from(e.target.files || []) })}
          />
        </div>

        {!locked && (
          <div className="jf-actions">
            <button type="button" className="jf-btn jf-btn-primary" disabled={saving} onClick={() => persist(true)}>
              <i className="fa-solid fa-check" /> {saving ? 'Saving…' : (leaving ? 'Complete Leaving Formalities' : 'Complete Joining Formalities')}
            </button>
            {canVerify && modalMode === 'detail' && selectedId && !detail?.officerVerified ? (
              <button type="button" className="jf-btn jf-btn-secondary" disabled={saving} onClick={handleVerify}>
                Officer Verify
              </button>
            ) : null}
            <button type="button" className="jf-btn jf-btn-secondary" disabled={saving} onClick={() => persist(false)}>
              {saving ? 'Saving…' : 'Save Progress'}
            </button>
            <button type="button" className="jf-btn jf-btn-warn" disabled={saving} onClick={handleEscalate}>
              <i className="fa-solid fa-arrow-up" /> Escalate to CO
            </button>
            <button type="button" className="jf-btn jf-btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        )}
        {locked && (
          <div className="jf-actions">
            <button type="button" className="jf-btn jf-btn-ghost" onClick={closeModal}>Close</button>
          </div>
        )}
      </div>
      </div>
    </div>,
    modalHost
  ) : null;

  return (
    <div style={wrapStyle} data-testid="joining-formalities">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="fa-solid fa-plane-arrival" style={{ color: 'var(--brand, #2563eb)' }} />
          {title}
        </h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {!lockDirection && (
            <>
              <Btn tone={activeDirection === 'JOINING' ? 'p' : 's'} sm onClick={() => setActiveDirection('JOINING')}>Joining</Btn>
              <Btn tone={activeDirection === 'LEAVING' ? 'p' : 's'} sm onClick={() => setActiveDirection('LEAVING')}>Leaving</Btn>
            </>
          )}
          {!readOnly && (
            <Btn tone="p" sm icon="fa-plus" onClick={openCreate}>Add</Btn>
          )}
          <Btn tone="s" sm icon="fa-rotate" onClick={reload} disabled={loading}>Refresh</Btn>
        </div>
      </div>

      <div
        style={{
          padding: '8px 12px',
          marginBottom: 12,
          borderRadius: 8,
          background: 'rgba(37,99,235,.08)',
          border: '1px solid rgba(37,99,235,.2)',
          fontSize: 12,
        }}
      >
        <i className="fa-solid fa-plane-arrival" />{' '}
        Process joining formalities for new crew members
        {' '}— documents, checklist, CrewChange link. No separate approval chain.
        {readOnly ? ' (Read-only)' : ''}
      </div>

      <ScreenTabs
        tabs={['Pending Joinings', 'History']}
        current={tab}
        onChange={setTab}
      />
      {tab === 0 ? renderTable(pendingRows) : renderTable(historyRows)}
      {modal}
    </div>
  );
}
