/**
 * STEP 9 — Shared Onboarding / Joining Formalities screen
 * Used by: Crewing Assistant, Officer, HR Director, Superintendent (read-only)
 *
 * On open: GET /api/onboarding
 * Select → detail (CrewChange, Documents, Checklist)
 * Writers can save / complete. No separate approval chain.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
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
} from '../../services/onboardingWiring';

const PORTS = ['Singapore', 'Fujairah', 'Mumbai', 'Chennai', 'Jebel Ali', 'Rotterdam', 'Other'];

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
}) {
  const [tab, setTab] = useState(0); // 0 pending, 1 history, 2 detail/create
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [rows, setRows] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [detail, setDetail] = useState(null);
  const [crewOptions, setCrewOptions] = useState([]);
  const [mode, setMode] = useState('list'); // list | detail | create

  // Create form
  const [createCrewId, setCreateCrewId] = useState('');
  const [createPort, setCreatePort] = useState('Singapore');
  const [createJoinDate, setCreateJoinDate] = useState('');
  const [createNotes, setCreateNotes] = useState('');

  // Edit state for detail
  const [notes, setNotes] = useState('');
  const [docChecks, setDocChecks] = useState({});
  const [checkChecks, setCheckChecks] = useState({});

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadOnboardingList();
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('[JoiningFormalities] load failed', err);
      toast.error(err?.response?.data?.message || 'Failed to load onboarding records');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    if (readOnly) return undefined;
    let cancelled = false;
    (async () => {
      const opts = await loadCrewOptions();
      if (!cancelled) setCrewOptions(opts);
    })();
    return () => { cancelled = true; };
  }, [readOnly]);

  const pendingRows = useMemo(
    () => rows.filter((r) => r.status === 'pending' || r.status === 'in_progress'),
    [rows]
  );
  const historyRows = useMemo(
    () => rows.filter((r) => r.status === 'completed' || r.status === 'cancelled'),
    [rows]
  );

  const openDetail = async (id) => {
    if (!id) return;
    setSelectedId(id);
    setMode('detail');
    setTab(2);
    try {
      const d = await loadOnboardingDetail(id);
      setDetail(d);
      setNotes(d?.notes || '');
      const docs = {};
      (d?.documents || []).forEach((doc) => {
        docs[doc.key] = doc.status === 'verified' || doc.status === 'uploaded';
      });
      setDocChecks(docs);
      const checks = {};
      (d?.checklist?.items || []).forEach((item) => {
        checks[item.key] = !!item.completed;
      });
      setCheckChecks(checks);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load joining details');
    }
  };

  const openCreate = () => {
    if (readOnly) return;
    setMode('create');
    setTab(2);
    setSelectedId('');
    setDetail(null);
    setCreateCrewId('');
    setCreatePort('Singapore');
    setCreateJoinDate('');
    setCreateNotes('');
  };

  const backToList = () => {
    setMode('list');
    setTab(0);
    setSelectedId('');
    setDetail(null);
  };

  const handleCreate = async () => {
    if (!createCrewId) {
      toast.error('Select a crew member');
      return;
    }
    setSaving(true);
    try {
      const res = await startOnboarding({
        crewId: createCrewId,
        port: createPort,
        joinDate: createJoinDate || undefined,
        notes: createNotes,
      });
      toast.success(res?.message || 'Joining formalities created');
      await reload();
      const newId = res?.data?.id || res?.data?._id;
      if (newId) await openDetail(newId);
      else backToList();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Create failed');
    } finally {
      setSaving(false);
    }
  };

  const buildSavePayload = (complete = false) => {
    const documents = (detail?.documents || []).map((d) => ({
      key: d.key,
      status: docChecks[d.key] ? 'verified' : (d.status === 'verified' ? 'missing' : d.status || 'missing'),
      fileName: docChecks[d.key] ? (d.fileName || `${d.key}.pdf`) : d.fileName,
      fileUrl: docChecks[d.key] ? (d.fileUrl || `verified://${d.key}`) : d.fileUrl,
    }));
    const checklistItems = (detail?.checklist?.items || []).map((i) => ({
      key: i.key,
      completed: !!checkChecks[i.key],
    }));
    return {
      notes,
      documents,
      checklistItems,
      ...(complete ? { complete: true } : {}),
    };
  };

  const handleSave = async (complete = false) => {
    if (readOnly || !selectedId) return;
    setSaving(true);
    try {
      const res = await saveOnboarding(selectedId, buildSavePayload(complete));
      toast.success(res?.message || (complete ? 'Joining completed' : 'Progress saved'));
      await reload();
      await openDetail(selectedId);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const renderTable = (list) => (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
            <th style={{ padding: 8 }}>Crew</th>
            <th style={{ padding: 8 }}>Rank</th>
            <th style={{ padding: 8 }}>Vessel</th>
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
            <tr><td colSpan={9} style={{ padding: 16, textAlign: 'center' }}>Loading…</td></tr>
          ) : list.length === 0 ? (
            <tr><td colSpan={9} style={{ padding: 16, textAlign: 'center' }}>No records found</td></tr>
          ) : list.map((r) => {
            const docs = docsSummary(r.documents);
            const cl = checklistSummary(r.checklist);
            return (
              <tr key={r.id || r._id} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                <td style={{ padding: 8, fontWeight: 600 }}>{r.crewName || '—'}</td>
                <td style={{ padding: 8 }}>{r.crewRank || '—'}</td>
                <td style={{ padding: 8 }}>{r.vesselName || '—'}</td>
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

  return (
    <div style={wrapStyle} data-testid="joining-formalities">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="fa-solid fa-plane-arrival" style={{ color: 'var(--brand, #2563eb)' }} />
          {title}
        </h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {mode !== 'list' && (
            <Btn tone="s" sm icon="fa-arrow-left" onClick={backToList}>Back to list</Btn>
          )}
          {!readOnly && mode === 'list' && (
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
        Process joining formalities via <strong>GET/POST/PUT /api/onboarding</strong>
        {' '}— documents, checklist, CrewChange link. No separate approval chain.
        {readOnly ? ' (Read-only)' : ''}
      </div>

      {mode === 'list' && (
        <>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {['Pending Joinings', 'History'].map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setTab(i)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: tab === i ? '1px solid var(--brand, #2563eb)' : '1px solid var(--border, #e2e8f0)',
                  background: tab === i ? 'rgba(37,99,235,.1)' : 'transparent',
                  fontWeight: 600,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {tab === 0 ? renderTable(pendingRows) : renderTable(historyRows)}
        </>
      )}

      {mode === 'create' && !readOnly && (
        <div>
          <h3 style={{ marginTop: 0 }}>Start Joining Formalities</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
              Crew Member *
              <select
                value={createCrewId}
                onChange={(e) => setCreateCrewId(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }}
              >
                <option value="">Select crew…</option>
                {crewOptions.map((c) => (
                  <option key={crewIdOf(c)} value={crewIdOf(c)}>{crewOptionLabel(c)}</option>
                ))}
              </select>
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
              Port
              <select
                value={createPort}
                onChange={(e) => setCreatePort(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }}
              >
                {PORTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
              Join Date
              <input
                type="date"
                value={createJoinDate}
                onChange={(e) => setCreateJoinDate(e.target.value)}
                style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }}
              />
            </label>
          </div>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, marginTop: 12 }}>
            Notes
            <textarea
              value={createNotes}
              onChange={(e) => setCreateNotes(e.target.value)}
              rows={3}
              style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }}
            />
          </label>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <Btn tone="p" icon="fa-plus" disabled={saving} onClick={handleCreate}>
              {saving ? 'Creating…' : 'Create'}
            </Btn>
            <Btn tone="s" onClick={backToList}>Cancel</Btn>
          </div>
        </div>
      )}

      {mode === 'detail' && detail && (
        <div>
          <h3 style={{ marginTop: 0 }}>
            {detail.crewName || 'Crew'} — {detail.crewRank || '—'}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 10, marginBottom: 14, fontSize: 13 }}>
            <div><strong>Vessel:</strong> {detail.vesselName || '—'}</div>
            <div><strong>Port:</strong> {detail.port || '—'}</div>
            <div><strong>Join Date:</strong> {formatJoinDate(detail.joinDate)}</div>
            <div><strong>Status:</strong> <Badge tone={statusTone(detail.status)}>{statusLabel(detail.status)}</Badge></div>
          </div>

          {detail.crewChangeDetail && (
            <div style={{ marginBottom: 14, padding: 10, borderRadius: 8, border: '1px solid var(--border, #e2e8f0)' }}>
              <h4 style={{ margin: '0 0 6px' }}>Crew Change</h4>
              <div style={{ fontSize: 12 }}>
                {detail.crewChangeDetail.referenceCode || '—'} · {detail.crewChangeDetail.changeType || '—'} ·{' '}
                {detail.crewChangeDetail.status || '—'} · Port: {detail.crewChangeDetail.port || '—'}
              </div>
            </div>
          )}

          <h4>Required Documents</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 6, marginBottom: 14 }}>
            {(detail.documents || []).map((d) => (
              <label key={d.key} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                <input
                  type="checkbox"
                  disabled={readOnly || detail.status === 'completed'}
                  checked={!!docChecks[d.key]}
                  onChange={(e) => setDocChecks((prev) => ({ ...prev, [d.key]: e.target.checked }))}
                />
                <span>
                  {d.label}
                  {d.required ? ' *' : ''}
                  {' '}
                  <Badge tone={docChecks[d.key] ? 'gn' : 'rd'}>
                    {docChecks[d.key] ? 'Verified' : 'Missing'}
                  </Badge>
                </span>
              </label>
            ))}
          </div>

          <h4>Checklist</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 6, marginBottom: 14 }}>
            {(detail.checklist?.items || []).map((item) => (
              <label key={item.key} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                <input
                  type="checkbox"
                  disabled={readOnly || detail.status === 'completed'}
                  checked={!!checkChecks[item.key]}
                  onChange={(e) => setCheckChecks((prev) => ({ ...prev, [item.key]: e.target.checked }))}
                />
                <span>
                  {item.label}
                  {item.required ? ' *' : ''}
                </span>
              </label>
            ))}
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
            Notes
            <textarea
              value={notes}
              disabled={readOnly || detail.status === 'completed'}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }}
            />
          </label>

          {!readOnly && detail.status !== 'completed' && (
            <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Btn tone="s" icon="fa-floppy-disk" disabled={saving} onClick={() => handleSave(false)}>
                {saving ? 'Saving…' : 'Save Progress'}
              </Btn>
              <Btn tone="p" icon="fa-check" disabled={saving} onClick={() => handleSave(true)}>
                Complete Joining Formalities
              </Btn>
            </div>
          )}

          {detail.actedByName && (
            <p style={{ marginTop: 12, fontSize: 11, opacity: 0.7 }}>
              Last acted by: {detail.actedByName}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
