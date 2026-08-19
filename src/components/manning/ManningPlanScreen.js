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
import {
  loadManning,
  saveManningScale,
  formatDate,
  statusTone,
  statusLabel,
  gapTone,
} from '../../services/manningWiring';

const SECTIONS = [
  { id: 'status', label: 'Manning Status' },
  { id: 'requirements', label: 'Manning Requirements' },
  { id: 'pool', label: 'Crew Pool' },
  { id: 'availability', label: 'Availability Matrix' },
  { id: 'skills', label: 'Skills Matching' },
  { id: 'analytics', label: 'Pool Analytics' },
  { id: 'vessel', label: 'Vessel Manning Detail' },
];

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
  subtitle = 'Shared GET /api/manning data — Vessel.manningScale, Assignment, CrewMember',
  canWrite = false,
  initialSection = 'status',
  embedded = false,
}) {
  const [section, setSection] = useState(initialSection);
  const [poolTab, setPoolTab] = useState('all');
  const [detailTab, setDetailTab] = useState('manifest');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [vesselId, setVesselId] = useState('');
  const [form, setForm] = useState({ vessel: '', position: 'Officer', required: 2 });

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: 1, limit: 100 };
      if (vesselId) params.vesselId = vesselId;
      const payload = await loadManning(params);
      setData(payload);
      setForm((p) => (p.vessel ? p : { ...p, vessel: payload?.vessels?.[0]?.name || p.vessel }));
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to load Manning');
    } finally {
      setLoading(false);
    }
  }, [vesselId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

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

  return (
    <div id="s-manning-plan" style={{ padding: embedded ? 0 : '4px 0 24px' }}>
      {!embedded && (
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <div style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {SECTIONS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tb ${section === tab.id ? 'active' : ''}`}
            onClick={() => setSection(tab.id)}
            style={{
              padding: '8px 12px',
              borderRadius: 6,
              border: section === tab.id ? '1px solid var(--brand, #2563eb)' : '1px solid var(--border, #cbd5e1)',
              background: section === tab.id ? 'rgba(37,99,235,.08)' : 'transparent',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
        <Btn icon="fa-rotate" onClick={refresh}>Refresh</Btn>
      </div>

      {loading && !data ? (
        <div className="card" style={{ padding: 20 }}>Loading Manning from GET /api/manning…</div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
            <Stat name="Total Vessels" value={summary.totalVessels || 0} />
            <Stat name="Fully Manned" value={summary.fullyManned || 0} color="#16a34a" />
            <Stat name="Undermanned" value={summary.undermanned || 0} color="#ca8a04" />
            <Stat name="Critical" value={summary.critical || 0} color="#dc2626" />
            <Stat name="Manning Gap" value={summary.totalGap || 0} color={summary.totalGap ? '#dc2626' : '#16a34a'} />
          </div>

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
            </div>
          )}

          {section === 'requirements' && (
            <div className="card">
              <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <h3>Manning Requirements</h3>
                {canWrite ? (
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
              <Table
                columns={['Vessel', 'Position', 'Required', 'Current', 'Gap', 'Status']}
                rows={requirements.map((r, i) => ({
                  key: `${r.vesselId}-${r.position}-${i}`,
                  cells: [
                    r.vesselName,
                    r.position,
                    r.required,
                    r.current,
                    <Badge key="g" tone={gapTone(r.gap)}>{r.gap}</Badge>,
                    <Badge key="s" tone={statusTone(r.status)}>{statusLabel(r.status)}</Badge>,
                  ],
                }))}
              />
            </div>
          )}

          {section === 'pool' && (
            <div className="card">
              <div className="ch"><h3>Crew Pool</h3></div>
              <div className="tabs" style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
                {POOL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`tb ${poolTab === tab.id ? 'active' : ''}`}
                    onClick={() => setPoolTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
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

          {section === 'availability' && (
            <div className="card">
              <div className="ch"><h3>Availability Matrix</h3></div>
              <Table
                columns={['Crew', 'Availability', 'Skills / Position']}
                rows={(data?.availabilityMatrix || []).map((row) => ({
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
              <div className="tabs" style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
                {DETAIL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`tb ${detailTab === tab.id ? 'active' : ''}`}
                    onClick={() => setDetailTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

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
                  columns={['Rank', 'Required', 'On Board', 'Variance', 'Min Flag Req', 'Status']}
                  rows={(detail.manningScale || []).map((r, i) => ({
                    key: `${r.position}-${i}`,
                    cells: [
                      r.position,
                      r.required,
                      r.current,
                      r.variance,
                      r.minFlagRequired,
                      <Badge key="s" tone={statusTone(r.status)}>{statusLabel(r.status)}</Badge>,
                    ],
                  }))}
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
