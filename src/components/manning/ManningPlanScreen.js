/**
 * STEP 19 — Shared Manning Plan & Pool screen
 *
 * Used by: Crew Manager, Crew Superintendent (write),
 * Fleet Director, HR Director, Senior Officer, Officer, DPA (read)
 *
 * All tabs call GET /api/manning. Update Manning Scale uses PUT /api/manning.
 * Available / Officers / Ratings are slices of the same payload —
 * this screen does not call GET /api/manning?status=available.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import {
  loadManning,
  saveManningScale,
  registerManning,
  requestManningScaleChange,
  formatDate,
  statusTone,
  statusLabel,
  gapTone,
  manningFlowLabel,
} from '../../services/manningWiring';
import { subscribeToManningUpdates, applyManningLiveUpdate } from '../../services/socket';
import { ALL_CREW_RANKS } from '../../constants/crewRanks';

const SECTIONS = [
  { id: 'status', label: 'Manning Status' },
  { id: 'vessel', label: 'Vessel Manning Detail' },
];

/** Dedicated Crew Pool views (sidebar), not shown on the main Manning Plan tabs. */
export const POOL_SECTIONS = [
  { id: 'availability', label: 'Availability Matrix' },
  { id: 'rotation', label: 'Rotation Schedule' },
  { id: 'pool', label: 'Crew Pool' },
];

/** Officer Manning Scale (Safe Manning) tabs — Crew Pool stays on Manning Pool. */
export const MANNING_SCALE_SECTIONS = [
  { id: 'requirements', label: 'Manning Requirements' },
  { id: 'gap', label: 'Gap Analysis' },
  { id: 'update', label: 'Update Manning Scale' },
];

/** Tabs that belong on Manning Pool / full plan views, not Manning Scale. */
export const MANNING_SCALE_HIDDEN_SECTIONS = ['status', 'pool', 'vessel'];
const NO_HIDDEN_SECTIONS = [];

const POOL_TABS = [
  { id: 'all', label: 'All Crew' },
  { id: 'officers', label: 'Officers' },
  { id: 'ratings', label: 'Ratings' },
  { id: 'available', label: 'Available' },
];

const DETAIL_TABS = [
  { id: 'manifest', label: 'Crew Manifest' },
  { id: 'scale', label: 'Manning Scale' },
  { id: 'matrix', label: 'Position Matrix' },
  { id: 'plan', label: 'Crew Change Plan' },
  { id: 'compliance', label: 'Compliance' },
];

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

function Btn({ tone = 's', icon, disabled, onClick, children }) {
  const styles = {
    p: { background: 'var(--brand, #2563eb)', color: '#fff', border: 'none' },
    s: { background: 'transparent', color: 'inherit', border: '1px solid var(--border, #cbd5e1)' },
  };
  const s = styles[tone] || styles.s;
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        ...s,
        padding: '8px 14px',
        borderRadius: 6,
        fontSize: 13,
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

function Stat({ name, value, color }) {
  return (
    <div
      style={{
        flex: '1 1 140px',
        minWidth: 140,
        padding: '12px 14px',
        borderRadius: 8,
        border: '1px solid var(--border, #e2e8f0)',
        background: 'var(--card, #fff)',
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--text2, #64748b)', fontWeight: 600 }}>{name}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: color || 'inherit', marginTop: 4 }}>{value}</div>
    </div>
  );
}

function Table({ columns, rows, empty = 'No records' }) {
  return (
    <div className="tw" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, i) => (
              <tr key={row.key || i}>
                {row.cells.map((cell, j) => (
                  <td key={j} style={{ padding: '8px 10px', borderBottom: '1px solid var(--border, #f1f5f9)' }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ padding: 16, color: 'var(--text2, #64748b)' }}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function ManningPlanScreen({
  title = 'Manning Plan & Pool',
  subtitle = 'Manning scale, assignments, and vessel crew levels.',
  canWrite = false,
  initialSection = 'status',
  embedded = false,
  hiddenSectionIds = NO_HIDDEN_SECTIONS,
  sections,
  preset,
}) {
  const isScalePreset = preset === 'scale';
  const [section, setSection] = useState(initialSection);
  const [poolTab, setPoolTab] = useState('all');
  const [detailTab, setDetailTab] = useState('scale');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [vesselId, setVesselId] = useState('');
  const [form, setForm] = useState({ vessel: '', position: 'Officer', required: 2 });
  const [scaleForm, setScaleForm] = useState({
    vesselId: '',
    vessel: '',
    effectiveDate: '',
    position: '',
    required: '',
    reason: '',
  });
  const [registerForm, setRegisterForm] = useState({ vesselId: '', rank: '', required: '' });
  const [search, setSearch] = useState({ vessel: '', vesselId: '', rank: '', status: '' });

  const visibleSections = useMemo(() => {
    const list = sections?.length ? sections : (preset === 'scale' ? MANNING_SCALE_SECTIONS : SECTIONS);
    return list.filter((s) => !hiddenSectionIds.includes(s.id));
  }, [sections, preset, hiddenSectionIds]);

  useEffect(() => {
    const next = hiddenSectionIds.includes(initialSection)
      || !visibleSections.some((s) => s.id === initialSection)
      ? (visibleSections[0]?.id || 'status')
      : initialSection;
    setSection(next);
  }, [initialSection, hiddenSectionIds, visibleSections]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: 1, limit: 100 };
      if (vesselId) params.vesselId = vesselId;
      if (search.vessel) params.vessel = search.vessel;
      if (search.vesselId) params.vesselId = search.vesselId;
      if (search.rank) params.rank = search.rank;
      if (search.status) params.status = search.status;
      const payload = await loadManning(params);
      setData(payload);
      const firstVessel = payload?.vessels?.[0];
      setForm((p) => (p.vessel ? p : { ...p, vessel: firstVessel?.name || p.vessel }));
      setScaleForm((p) => (p.vesselId || p.vessel
        ? p
        : { ...p, vesselId: firstVessel?.id || '', vessel: firstVessel?.name || '' }));
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to load Manning');
    } finally {
      setLoading(false);
    }
  }, [vesselId, search.vessel, search.vesselId, search.rank, search.status]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    return subscribeToManningUpdates((payload) => {
      if (payload?.action === 'reconcile') return;
      setData((prev) => applyManningLiveUpdate(prev, payload) || prev);
    });
  }, []);

  const summary = data?.status?.summary || {};
  const vessels = data?.status?.vessels || [];
  const requirements = data?.requirements || [];
  const pool = data?.pool || {};
  const analytics = data?.analytics || {};
  const detail = data?.vesselDetail || {};

  const poolRows = useMemo(() => {
    if (poolTab === 'officers') return pool.officers || [];
    if (poolTab === 'ratings') return pool.ratings || [];
    if (poolTab === 'available') return pool.available || [];
    return pool.crew || [];
  }, [pool, poolTab]);

  const onRegisterRequirement = async () => {
    if (!canWrite) {
      toast.error('Role not permitted for this action');
      return;
    }
    const requiredCount = Number(registerForm.required);
    if (!registerForm.vesselId || !String(registerForm.rank || '').trim() || registerForm.required === '' || !Number.isInteger(requiredCount) || requiredCount < 0) {
      toast.error('Vessel, rank, and a required count of 0 or more are required');
      return;
    }
    setSaving(true);
    try {
      const saved = await registerManning({
        vesselId: registerForm.vesselId,
        rank: registerForm.rank.trim(),
        required: requiredCount,
      });
      setData(saved);
      toast.success(saved?.message || 'Manning requirement saved');
      setSection('availability');
      setRegisterForm((p) => ({ ...p, rank: '', required: '' }));
    } catch (err) {
      const status = err.response?.status;
      toast.error(
        status === 403
          ? 'Role not permitted for this action'
          : (err.response?.data?.error || err.message || 'Save failed')
      );
    } finally {
      setSaving(false);
    }
  };

  const onUpdateScale = async () => {
    if (!canWrite) {
      toast.error('Not authorized to update Manning Scale');
      return;
    }
    if (!String(form.vessel || '').trim() || !String(form.position || '').trim()) {
      toast.error('Vessel and position are required');
      return;
    }
    setSaving(true);
    try {
      const saved = await saveManningScale({
        vessel: form.vessel,
        position: form.position,
        required: Number(form.required) || 0,
      });
      setData(saved);
      toast.success(saved?.message || 'Manning scale updated');
    } catch (err) {
      const status = err.response?.status;
      toast.error(
        status === 403
          ? 'Not authorized to update Manning Scale (403)'
          : (err.response?.data?.error || err.message || 'Update failed')
      );
    } finally {
      setSaving(false);
    }
  };

  const selectedScaleVessel = useMemo(() => {
    const list = data?.status?.vessels || [];
    const id = scaleForm.vesselId || vesselId || data?.vessels?.[0]?.id;
    return list.find((v) => v.id === id) || list[0] || null;
  }, [data, scaleForm.vesselId, vesselId]);

  const scaleRequirementRows = useMemo(() => {
    if (!selectedScaleVessel) return [];
    if (Array.isArray(selectedScaleVessel.manningScale) && selectedScaleVessel.manningScale.length) {
      return selectedScaleVessel.manningScale;
    }
    return (data?.requirements || []).filter((r) => r.vesselId === selectedScaleVessel.id);
  }, [selectedScaleVessel, data]);

  const onboardRanks = useMemo(() => {
    const id = registerForm.vesselId;
    if (!id) return new Set();
    const taken = new Set();
    (data?.requirements || []).forEach((row) => {
      if (String(row.vesselId) !== String(id)) return;
      if (Number(row.assigned ?? row.current) > 0) {
        taken.add(String(row.rank || row.position || '').trim().toLowerCase());
      }
    });
    (data?.pool?.onboard || []).forEach((crew) => {
      if (crew.vesselId && String(crew.vesselId) !== String(id)) return;
      const rank = String(crew.rank || '').trim().toLowerCase();
      if (rank) taken.add(rank);
    });
    return taken;
  }, [data, registerForm.vesselId]);

  const openRankOptions = useMemo(() => {
    const extras = (data?.requirements || [])
      .filter((row) => String(row.vesselId) === String(registerForm.vesselId))
      .map((row) => String(row.rank || row.position || '').trim())
      .filter((name) => name && !ALL_CREW_RANKS.some((rank) => rank.toLowerCase() === name.toLowerCase()));
    return [...ALL_CREW_RANKS, ...extras].filter((rank) => !onboardRanks.has(rank.toLowerCase()));
  }, [data, registerForm.vesselId, onboardRanks]);

  const rankOptions = useMemo(() => {
    const existing = new Set(
      (scaleRequirementRows || []).map((r) => String(r.position || r.rank || '').trim().toLowerCase()).filter(Boolean)
    );
    const extras = (scaleRequirementRows || [])
      .map((r) => String(r.position || r.rank || '').trim())
      .filter((name) => name && !ALL_CREW_RANKS.some((rank) => rank.toLowerCase() === name.toLowerCase()));
    return [...ALL_CREW_RANKS, ...extras].map((rank) => ({
      value: rank,
      label: existing.has(rank.toLowerCase()) ? `${rank} (Change qty)` : `${rank} (Add new position)`,
    }));
  }, [scaleRequirementRows]);

  const onSelectScaleVessel = (id) => {
    const vessel = (data?.vessels || []).find((v) => v.id === id);
    setScaleForm((p) => ({ ...p, vesselId: id, vessel: vessel?.name || p.vessel }));
    setVesselId(id);
  };

  const onSubmitScaleRequest = async () => {
    if (!String(scaleForm.vessel || scaleForm.vesselId || '').trim()) {
      toast.error('Vessel is required');
      return;
    }
    if (!scaleForm.effectiveDate) {
      toast.error('Effective date is required');
      return;
    }
    if (!String(scaleForm.position || '').trim()) {
      toast.error('Rank is required');
      return;
    }
    if (scaleForm.required === '' || scaleForm.required == null) {
      toast.error('New quantity is required');
      return;
    }

    setSaving(true);
    try {
      if (canWrite) {
        const saved = await saveManningScale({
          vessel: scaleForm.vessel,
          vesselId: scaleForm.vesselId,
          position: scaleForm.position,
          required: Number(scaleForm.required) || 0,
          effectiveDate: scaleForm.effectiveDate,
          reason: scaleForm.reason,
        });
        setData(saved);
        toast.success(saved?.message || 'Manning scale updated');
      } else {
        await requestManningScaleChange({
          title: `Manning Scale — ${scaleForm.vessel || 'Vessel'} / ${scaleForm.position}`,
          description: [
            `Request to set ${scaleForm.position} required quantity to ${scaleForm.required}`,
            `on ${scaleForm.vessel || 'selected vessel'}`,
            `effective ${scaleForm.effectiveDate}.`,
            scaleForm.reason ? `Reason: ${scaleForm.reason}` : '',
          ].filter(Boolean).join(' '),
          assignTo: 'crewing_superintendent',
          assignedTo: 'crewing_superintendent',
          category: 'Manning Scale',
          vesselId: scaleForm.vesselId,
          priority: 'high',
          dueDate: scaleForm.effectiveDate,
        });
        toast.success('Submitted for Crewing Superintendent approval');
      }
      setScaleForm((p) => ({ ...p, position: '', required: '', reason: '' }));
    } catch (err) {
      const status = err.response?.status;
      toast.error(
        status === 403
          ? 'This change requires Crewing Superintendent approval'
          : (err.response?.data?.error || err.message || 'Submit failed')
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div id="s-manning-plan" style={{ padding: embedded ? 0 : '4px 0 24px' }}>
      {isScalePreset ? (
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="ch">
            <h3>
              <i className="fa-solid fa-users-rectangle" style={{ color: 'var(--brand)' }} />
              Manning Scale (Safe Manning)
            </h3>
          </div>
        </div>
      ) : !embedded ? (
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          {subtitle ? (
            <div style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</div>
          ) : null}
        </div>
      ) : null}

      <ScreenTabs
        tabs={visibleSections}
        current={section}
        onChange={setSection}
        actions={isScalePreset ? null : <Btn icon="fa-rotate" onClick={refresh}>Refresh</Btn>}
      />

      {loading && !data ? (
        <div className="card" style={{ padding: 20 }}>Loading manning data…</div>
      ) : (
        <>
          {!isScalePreset && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
            <Stat name="Total Vessels" value={summary.totalVessels || 0} />
            <Stat name="Fully Manned" value={summary.fullyManned || 0} color="#16a34a" />
            <Stat name="Undermanned" value={summary.undermanned || 0} color="#ca8a04" />
            <Stat name="Critical" value={summary.critical || 0} color="#dc2626" />
            <Stat name="Manning Gap" value={summary.totalGap || 0} color={summary.totalGap ? '#dc2626' : '#16a34a'} />
          </div>
          )}

          {section === 'status' && (
            <div className="card">
              <div className="ch"><h3>Manning Status</h3></div>
              <Table
                columns={['Vessel', 'Type', 'Flag', 'Required', 'On Board', 'Gap', 'Compliance', 'Status']}
                rows={vessels.map((v) => ({
                  key: v.id,
                  cells: [
                    <strong key="n">{v.name}</strong>,
                    v.vesselType || '—',
                    v.flagState || '—',
                    v.required,
                    v.current,
                    <Badge key="g" tone={gapTone(v.gap)}>{v.gap}</Badge>,
                    `${v.fillRate}%`,
                    <Badge key="s" tone={statusTone(v.manningStatus)}>{statusLabel(v.manningStatus)}</Badge>,
                  ],
                }))}
                empty="No vessels in Manning Status"
              />
              <Table
                columns={['Vessel', 'Rank', 'Required', 'Assigned', 'Gap', 'Status']}
                rows={requirements.map((r) => ({
                  key: `st-${r.id || r.vesselId}-${r.rank}`,
                  cells: [
                    r.vesselName,
                    r.rank || r.position,
                    r.required,
                    r.assigned ?? r.current,
                    <Badge key="g" tone={gapTone(r.gap)}>{r.gap}</Badge>,
                    <Badge key="s" tone={statusTone(manningFlowLabel(r))}>{manningFlowLabel(r)}</Badge>,
                  ],
                }))}
                empty="No manning requirements"
              />
            </div>
          )}

          {section === 'requirements' && (
            <div className="card">
              <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <h3>Manning Requirements</h3>
                {isScalePreset ? (
                  <div className="fi" style={{ minWidth: 220, margin: 0 }}>
                    <label>Vessel</label>
                    <select
                      value={scaleForm.vesselId || selectedScaleVessel?.id || ''}
                      onChange={(e) => onSelectScaleVessel(e.target.value)}
                    >
                      {(data?.vessels || []).map((v) => (
                        <option key={v.id} value={v.id}>{v.name}</option>
                      ))}
                    </select>
                  </div>
                ) : canWrite ? (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      value={form.vessel}
                      onChange={(e) => setForm((p) => ({ ...p, vessel: e.target.value }))}
                      placeholder="Vessel"
                      style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }}
                    />
                    <input
                      value={form.position}
                      onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))}
                      placeholder="Position"
                      style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', width: 120 }}
                    />
                    <input
                      type="number"
                      min="0"
                      value={form.required}
                      onChange={(e) => setForm((p) => ({ ...p, required: e.target.value }))}
                      placeholder="Required"
                      style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', width: 80 }}
                    />
                    <Btn tone="p" icon="fa-floppy-disk" disabled={saving} onClick={onUpdateScale}>
                      Update Manning Scale
                    </Btn>
                  </div>
                ) : (
                  <Badge tone="bl">Read-only</Badge>
                )}
              </div>
              {isScalePreset ? (
                <Table
                  columns={['Rank', 'Required', 'Onboard', 'Gap', 'Status']}
                  rows={[
                    ...scaleRequirementRows.map((r, i) => ({
                      key: `${r.position}-${i}`,
                      cells: [
                        <strong key="n">{r.position || r.rank}</strong>,
                        r.required,
                        r.current ?? r.onboard ?? 0,
                        <span key="g" style={{ color: Number(r.gap) > 0 ? 'var(--danger, #dc2626)' : 'var(--success, #16a34a)' }}>{r.gap ?? 0}</span>,
                        <Badge key="s" tone={statusTone(manningFlowLabel(r))}>{manningFlowLabel(r)}</Badge>,
                      ],
                    })),
                    ...(scaleRequirementRows.length ? [{
                      key: 'total',
                      cells: [
                        <strong key="t">TOTAL</strong>,
                        scaleRequirementRows.reduce((s, r) => s + (Number(r.required) || 0), 0),
                        scaleRequirementRows.reduce((s, r) => s + (Number(r.current ?? r.onboard) || 0), 0),
                        (() => {
                          const gap = scaleRequirementRows.reduce((s, r) => s + (Number(r.gap) || 0), 0);
                          return <span key="g" style={{ color: gap > 0 ? 'var(--danger, #dc2626)' : 'var(--success, #16a34a)', fontWeight: 700 }}>{gap}</span>;
                        })(),
                        <Badge key="s" tone={selectedScaleVessel?.gap ? 'rd' : 'gn'}>
                          {selectedScaleVessel?.fillRate != null ? `${selectedScaleVessel.fillRate}%` : '—'}
                        </Badge>,
                      ],
                    }] : []),
                  ]}
                  empty="No manning requirements for this vessel"
                />
              ) : (
                <>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                    <input value={search.vessel} onChange={(e) => setSearch((p) => ({ ...p, vessel: e.target.value }))} placeholder="Vessel" style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }} />
                    <input value={search.vesselId} onChange={(e) => setSearch((p) => ({ ...p, vesselId: e.target.value }))} placeholder="vesselId" style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }} />
                    <input value={search.rank} onChange={(e) => setSearch((p) => ({ ...p, rank: e.target.value }))} placeholder="Rank" style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)' }} />
                    <select value={search.status} onChange={(e) => setSearch((p) => ({ ...p, status: e.target.value }))} style={{ padding: '6px 8px', borderRadius: 6 }}>
                      <option value="">All statuses</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <Table
                    columns={['Vessel', 'Rank', 'Required', 'Assigned', 'Gap', 'Status']}
                    rows={requirements.map((r) => ({
                      key: r.id || `${r.vesselId}-${r.rank || r.position}`,
                      cells: [
                        r.vesselName,
                        r.rank || r.position,
                        r.required,
                        r.assigned ?? r.current,
                        <Badge key="g" tone={gapTone(r.gap)}>{r.gap}</Badge>,
                        <Badge key="s" tone={statusTone(manningFlowLabel(r))}>{manningFlowLabel(r)}</Badge>,
                      ],
                    }))}
                  />
                </>
              )}
            </div>
          )}

          {section === 'gap' && (
            <div className="card">
              <div className="ch"><h3>Gap Analysis — All Vessels</h3></div>
              <Table
                columns={['Vessel', 'Required', 'Onboard', 'Gap', 'Positions Short', 'Status']}
                rows={vessels.map((v) => {
                  const short = (v.manningScale || [])
                    .filter((r) => Number(r.gap) > 0)
                    .map((r) => r.position)
                    .join(', ') || '—';
                  return {
                    key: v.id,
                    cells: [
                      <strong key="n">{v.name}</strong>,
                      v.required,
                      v.current,
                      <span key="g" style={{ color: Number(v.gap) > 0 ? 'var(--danger, #dc2626)' : 'var(--success, #16a34a)', fontWeight: Number(v.gap) > 0 ? 700 : 500 }}>{v.gap}</span>,
                      <span key="p" style={{ color: short !== '—' ? 'var(--danger, #dc2626)' : 'inherit' }}>{short}</span>,
                      <Badge key="s" tone={statusTone(v.manningStatus)}>{v.fillRate != null ? `${v.fillRate}%` : statusLabel(v.manningStatus)}</Badge>,
                    ],
                  };
                })}
                empty="No vessels for Gap Analysis"
              />
            </div>
          )}

          {section === 'update' && (
            <div className="card">
              <div className="ch"><h3>Update Manning Scale</h3></div>
              <div className="form-row">
                <div className="fi">
                  <label>Vessel *</label>
                  <select
                    value={scaleForm.vesselId || selectedScaleVessel?.id || ''}
                    onChange={(e) => onSelectScaleVessel(e.target.value)}
                  >
                    {(data?.vessels || []).length ? (
                      (data?.vessels || []).map((v) => (
                        <option key={v.id} value={v.id}>{v.name}</option>
                      ))
                    ) : (
                      <option value="">Select</option>
                    )}
                  </select>
                </div>
                <div className="fi">
                  <label>Effective Date *</label>
                  <input
                    type="date"
                    value={scaleForm.effectiveDate}
                    onChange={(e) => setScaleForm((p) => ({ ...p, effectiveDate: e.target.value }))}
                  />
                </div>
              </div>
              <div className="info-bar">
                <i className="fa-solid fa-info-circle" />
                Changes to safe manning scale require approval from Crewing Superintendent
              </div>
              <div className="form-row">
                <div className="fi">
                  <label>Rank to Add/Modify</label>
                  <select
                    value={scaleForm.position}
                    onChange={(e) => setScaleForm((p) => ({ ...p, position: e.target.value }))}
                  >
                    <option value="">Select</option>
                    {rankOptions.map((rank) => (
                      <option key={rank.value} value={rank.value}>{rank.label}</option>
                    ))}
                  </select>
                </div>
                <div className="fi">
                  <label>New Quantity</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 1"
                    value={scaleForm.required}
                    onChange={(e) => setScaleForm((p) => ({ ...p, required: e.target.value }))}
                  />
                </div>
                <div className="fi">
                  <label>Reason</label>
                  <textarea
                    rows={1}
                    placeholder="Reason for change..."
                    value={scaleForm.reason}
                    onChange={(e) => setScaleForm((p) => ({ ...p, reason: e.target.value }))}
                    style={{ minHeight: 38 }}
                  />
                </div>
              </div>
              <button
                type="button"
                className="tbtn pri"
                disabled={saving}
                onClick={onSubmitScaleRequest}
              >
                Submit for Approval
              </button>
            </div>
          )}

          {section === 'pool' && (
            <div className="card">
              <div className="ch"><h3>Crew Pool</h3></div>
              <ScreenTabs size="sm" tabs={POOL_TABS} current={poolTab} onChange={setPoolTab} />
              <Table
                columns={['Name', 'Rank', 'Status', 'Vessel', 'Availability', 'Assignment']}
                rows={poolRows.map((c) => ({
                  key: c.id,
                  cells: [
                    <strong key="n">{c.fullName}</strong>,
                    c.rank || '—',
                    <Badge key="s" tone={statusTone(c.operationalStatus)}>{statusLabel(c.operationalStatus)}</Badge>,
                    c.vesselName || '—',
                    formatDate(c.availabilityDate),
                    c.assignmentStatus || '—',
                  ],
                }))}
                empty="No crew in this pool view"
              />
            </div>
          )}

          {section === 'rotation' && (
            <div className="card">
              <div className="ch"><h3>Register Manning Requirement</h3></div>
              {canWrite ? (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'end' }}>
                  <label style={{ display: 'grid', gap: 4, fontSize: 12 }}>
                    Vessel *
                    <select
                      value={registerForm.vesselId}
                      onChange={(e) => setRegisterForm((p) => ({ ...p, vesselId: e.target.value }))}
                      style={{ padding: '6px 8px', borderRadius: 6 }}
                    >
                      <option value="">Select vessel</option>
                      {(data?.vessels || []).map((v) => (
                        <option key={v.id} value={v.id}>{v.name}</option>
                      ))}
                    </select>
                  </label>
                  <label style={{ display: 'grid', gap: 4, fontSize: 12 }}>
                    Rank *
                    <select
                      value={registerForm.rank}
                      onChange={(e) => setRegisterForm((p) => ({ ...p, rank: e.target.value }))}
                      style={{ padding: '6px 8px', borderRadius: 6 }}
                    >
                      <option value="">Select rank not already onboard</option>
                      {openRankOptions.map((rank) => (
                        <option key={rank} value={rank}>{rank}</option>
                      ))}
                    </select>
                  </label>
                  <label style={{ display: 'grid', gap: 4, fontSize: 12 }}>
                    Required *
                    <input
                      type="number"
                      min="0"
                      value={registerForm.required}
                      onChange={(e) => setRegisterForm((p) => ({ ...p, required: e.target.value }))}
                      style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', width: 90 }}
                    />
                  </label>
                  <Btn tone="p" icon="fa-floppy-disk" disabled={saving} onClick={onRegisterRequirement}>Save</Btn>
                </div>
              ) : (
                <Badge tone="bl">Read-only — requirement creation is not permitted for this role</Badge>
              )}
            </div>
          )}

          {section === 'availability' && (
            <div className="card">
              <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <h3>Availability Matrix</h3>
                {canWrite ? (
                  <Btn tone="p" icon="fa-plus" onClick={() => setSection('rotation')}>Register New Crew / Manning Requirement</Btn>
                ) : null}
              </div>
              <Table
                columns={['Vessel', 'Rank', 'Required', 'Assigned', 'Gap', 'Status']}
                rows={requirements.map((r) => ({
                  key: `av-${r.id || r.vesselId}-${r.rank}`,
                  cells: [
                    r.vesselName,
                    r.rank || r.position,
                    r.required,
                    r.assigned ?? r.current,
                    <Badge key="g" tone={gapTone(r.gap)}>{r.gap}</Badge>,
                    <Badge key="s" tone={statusTone(manningFlowLabel(r))}>{manningFlowLabel(r)}</Badge>,
                  ],
                }))}
                empty="No manning requirements"
              />
              <Table
                columns={['Crew', 'Availability', 'Skills / Position']}
                rows={(data?.availabilityMatrix || []).filter((row) => row.kind !== 'requirement').map((row) => ({
                  key: row.crewId,
                  cells: [
                    row.crewName,
                    <Badge key="a" tone={statusTone(row.availability)}>{statusLabel(row.availability)}</Badge>,
                    `${row.position || '—'}${row.skills?.length ? ` · ${row.skills.slice(0, 3).join(', ')}` : ''}`,
                  ],
                }))}
              />
            </div>
          )}

          {section === 'skills' && (
            <div className="card">
              <div className="ch"><h3>Skills Matching</h3></div>
              <Table
                columns={['Vessel', 'Required skills', 'Crew skills', 'Matching result']}
                rows={(data?.skillsMatching || []).map((row, i) => ({
                  key: `${row.vesselId}-${row.position}-${i}`,
                  cells: [
                    `${row.vesselName} · ${row.position}`,
                    (row.requiredSkills || []).join(', ') || '—',
                    row.crewSkills?.length
                      ? `${row.crewSkills.length} match${row.crewSkills.length === 1 ? '' : 'es'}`
                      : 'None',
                    <Badge key="m" tone={statusTone(row.matchingResult)}>{statusLabel(row.matchingResult)}</Badge>,
                  ],
                }))}
              />
            </div>
          )}

          {section === 'analytics' && (
            <div className="card">
              <div className="ch"><h3>Pool Analytics</h3></div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Stat name="Total Crew" value={analytics.totalCrew || 0} />
                <Stat name="Officers" value={analytics.officers || 0} />
                <Stat name="Ratings" value={analytics.ratings || 0} />
                <Stat name="Available" value={analytics.available || 0} />
                <Stat name="On Board" value={analytics.onboard || 0} />
                <Stat name="Fill Rate" value={`${analytics.fillRate || 0}%`} />
              </div>
            </div>
          )}

          {section === 'vessel' && (
            <div className="card">
              <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <h3>Vessel Manning Detail{detail.vessel?.name ? ` — ${detail.vessel.name}` : ''}</h3>
                <select
                  value={vesselId || data?.vessels?.[0]?.id || ''}
                  onChange={(e) => setVesselId(e.target.value)}
                  style={{ padding: '6px 8px', borderRadius: 6 }}
                >
                  {(data?.vessels || []).map((v) => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
              </div>
              <ScreenTabs size="sm" tabs={DETAIL_TABS} current={detailTab} onChange={setDetailTab} />

              {detailTab === 'manifest' && (
                <Table
                  columns={['Rank', 'Name', 'Nationality', 'Sign-On', 'Contract End', 'Status']}
                  rows={(detail.crewManifest || []).map((c) => ({
                    key: c.id,
                    cells: [
                      c.rank,
                      c.fullName,
                      c.nationality || '—',
                      formatDate(c.joiningDate),
                      formatDate(c.signOffDate),
                      <Badge key="s" tone={statusTone(c.operationalStatus)}>{statusLabel(c.operationalStatus)}</Badge>,
                    ],
                  }))}
                />
              )}
              {detailTab === 'scale' && (
                <Table
                  columns={['Rank', 'Required', 'On Board', 'Gap', 'Status']}
                  rows={(detail.manningScale || []).map((r, i) => ({
                    key: `${r.position}-${i}`,
                    cells: [
                      r.position || r.rank,
                      r.required,
                      r.current ?? r.assigned ?? 0,
                      <Badge key="g" tone={gapTone(r.gap)}>{r.gap ?? 0}</Badge>,
                      <Badge key="s" tone={statusTone(manningFlowLabel(r))}>{manningFlowLabel(r)}</Badge>,
                    ],
                  }))}
                  empty="No manning requirements for this vessel"
                />
              )}
              {detailTab === 'matrix' && (
                <Table
                  columns={['Position', 'Current', 'Reliever', 'Next Change', 'Contract End', 'Status']}
                  rows={(detail.positionMatrix || []).map((r, i) => ({
                    key: `${r.position}-${i}`,
                    cells: [
                      r.position,
                      r.currentName,
                      r.reliever,
                      formatDate(r.nextChange),
                      formatDate(r.contractEnd),
                      <Badge key="s" tone={statusTone(r.status)}>{statusLabel(r.status)}</Badge>,
                    ],
                  }))}
                />
              )}
              {detailTab === 'plan' && (
                <Table
                  columns={['Date', 'Port', 'Sign-Off', 'Sign-On', 'Rank', 'Status']}
                  rows={(detail.crewChangePlan || []).map((r) => ({
                    key: r.id,
                    cells: [
                      formatDate(r.targetDate),
                      r.port || '—',
                      r.signOff || '—',
                      r.signOn || '—',
                      r.rank || '—',
                      <Badge key="s" tone={statusTone(r.status)}>{statusLabel(r.status)}</Badge>,
                    ],
                  }))}
                />
              )}
              {detailTab === 'compliance' && (
                <Table
                  columns={['Vessel', 'Flag', 'Min Manning', 'Actual', 'STCW', 'MLC', 'Status']}
                  rows={detail.compliance ? [{
                    key: detail.compliance.vesselId,
                    cells: [
                      detail.compliance.vesselName,
                      detail.compliance.flagState || '—',
                      detail.compliance.minManning,
                      detail.compliance.actual,
                      <Badge key="stcw" tone={statusTone(detail.compliance.stcw)}>{statusLabel(detail.compliance.stcw)}</Badge>,
                      <Badge key="mlc" tone={statusTone(detail.compliance.mlc)}>{statusLabel(detail.compliance.mlc)}</Badge>,
                      <Badge key="st" tone={statusTone(detail.compliance.status)}>{statusLabel(detail.compliance.status)}</Badge>,
                    ],
                  }] : []}
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
