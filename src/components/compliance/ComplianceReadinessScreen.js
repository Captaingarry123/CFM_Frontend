/**
 * STEP 11 — Shared STCW / MLC / Flag / PSC Compliance screen
 *
 * Used by: Crewing Coordinator, Officer / Senior Officer, Superintendent,
 * Crew Manager, HR Director, Fleet Director, MD, DPA
 *
 * Both tabs call GET /api/compliance (read-only).
 * Generate Document Pack does not POST /api/compliance/document-pack.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  loadCompliance,
  formatDate,
  statusTone,
  statusLabel,
  impactTone,
  packStatusTone,
} from '../../services/complianceWiring';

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
        background: 'var(--card, transparent)',
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 4 }}>{name}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: color || 'inherit' }}>{value}</div>
    </div>
  );
}

/**
 * @param {{ title?: string, subtitle?: string, embedded?: boolean, initialTab?: number }} props
 */
export default function ComplianceReadinessScreen({
  title = 'STCW / MLC / Flag / PSC Compliance',
  subtitle = 'Readiness Check and Document Pack from the same Certificate, Assignment, and Rest Hours data',
  embedded = false,
  initialTab = 0,
}) {
  const [tab, setTab] = useState(initialTab);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const payload = await loadCompliance();
      setData(payload);
    } catch (err) {
      console.error('[Compliance] load failed', err);
      toast.error(err?.response?.data?.message || 'Failed to load compliance');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const readiness = data?.readiness || {};
  const frameworks = readiness.frameworks || {};
  const gaps = Array.isArray(readiness.gaps) ? readiness.gaps : [];
  const pack = data?.documentPack || { sections: [] };
  const restHours = Array.isArray(data?.restHours) ? data.restHours : [];
  const certificates = Array.isArray(data?.certificates) ? data.certificates : [];
  const assignments = Array.isArray(data?.assignments) ? data.assignments : [];

  const overallColor = useMemo(() => {
    const s = readiness.status;
    if (s === 'ready') return '#16a34a';
    if (s === 'action_needed') return '#ca8a04';
    if (s === 'not_ready') return '#dc2626';
    return 'inherit';
  }, [readiness.status]);

  const handleShowPack = () => {
    setTab(1);
    toast.success('Document pack is built from the current GET /api/compliance data (read-only)');
  };

  const inner = (
    <>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {['Readiness Check', 'Generate Document Pack'].map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setTab(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              border: tab === i ? '1px solid var(--brand, #2563eb)' : '1px solid var(--border, #cbd5e1)',
              background: tab === i ? 'rgba(37,99,235,.12)' : 'transparent',
              color: 'inherit',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ padding: 16, textAlign: 'center', opacity: 0.7 }}>Loading compliance…</div>
      ) : (
        <>
          {tab === 0 && (
            <>
              <div
                style={{
                  marginBottom: 14,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border, #e2e8f0)',
                  fontSize: 13,
                }}
              >
                <i className="fa-solid fa-shield-halved" style={{ marginRight: 8 }} />
                Shared readiness from certificates, assignments, and rest hours. The same result is
                shown for MD, Fleet Director, HR Director, DPA, Crew Manager, Superintendent,
                Senior Officer, Officer, and Coordinator.
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat
                  name="Overall readiness"
                  value={`${readiness.overallPercent ?? 0}%`}
                  color={overallColor}
                />
                <Stat
                  name="STCW"
                  value={`${frameworks.stcw?.percent ?? 0}%`}
                  color={frameworks.stcw?.status === 'ready' ? '#16a34a' : '#ca8a04'}
                />
                <Stat
                  name="MLC"
                  value={`${frameworks.mlc?.percent ?? 0}%`}
                  color={frameworks.mlc?.status === 'ready' ? '#16a34a' : '#ca8a04'}
                />
                <Stat
                  name="Flag"
                  value={`${frameworks.flag?.percent ?? 0}%`}
                  color={frameworks.flag?.status === 'ready' ? '#16a34a' : '#ca8a04'}
                />
                <Stat
                  name="PSC"
                  value={`${frameworks.psc?.percent ?? 0}%`}
                  color={frameworks.psc?.status === 'ready' ? '#16a34a' : '#ca8a04'}
                />
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16, fontSize: 12, opacity: 0.8 }}>
                <span>Certificates: {certificates.length}</span>
                <span>Assignments: {assignments.length}</span>
                <span>Rest hours: {restHours.length}</span>
                <span>Open gaps: {gaps.length}</span>
              </div>
              <h4 style={{ margin: '0 0 8px' }}>Readiness gaps</h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                      <th style={{ padding: 8 }}>Crew</th>
                      <th style={{ padding: 8 }}>Rank</th>
                      <th style={{ padding: 8 }}>Vessel</th>
                      <th style={{ padding: 8 }}>Issue</th>
                      <th style={{ padding: 8 }}>Source</th>
                      <th style={{ padding: 8 }}>Required by</th>
                      <th style={{ padding: 8 }}>Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gaps.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ padding: 16, textAlign: 'center' }}>
                          No gaps — fleet is ready on current certificate, assignment, and rest-hour records.
                        </td>
                      </tr>
                    ) : gaps.map((g, i) => (
                      <tr key={`${g.source}-${g.crew}-${i}`} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                        <td style={{ padding: 8, fontWeight: 600 }}>{g.crew || '—'}</td>
                        <td style={{ padding: 8 }}>{g.rank || '—'}</td>
                        <td style={{ padding: 8 }}>{g.vessel || '—'}</td>
                        <td style={{ padding: 8 }}>{g.issue}</td>
                        <td style={{ padding: 8 }}><Badge tone="bl">{statusLabel(g.source)}</Badge></td>
                        <td style={{ padding: 8 }}>{formatDate(g.requiredBy) === '—' ? g.requiredBy : formatDate(g.requiredBy)}</td>
                        <td style={{ padding: 8 }}><Badge tone={impactTone(g.impact)}>{statusLabel(g.impact)}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === 1 && (
            <>
              <div
                style={{
                  marginBottom: 14,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border, #e2e8f0)',
                  fontSize: 13,
                }}
              >
                <i className="fa-solid fa-file-zipper" style={{ marginRight: 8 }} />
                Document pack is assembled from the same GET /api/compliance result. No separate
                generate endpoint is used.
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Sections ready" value={`${pack.readyCount ?? 0}/${pack.totalSections ?? 0}`} color="#16a34a" />
                <Stat name="Open gaps" value={String(pack.openGaps ?? gaps.length)} color={pack.openGaps ? '#ca8a04' : '#16a34a'} />
                <Stat name="Overall" value={<Badge tone={statusTone(readiness.status)}>{statusLabel(readiness.status)}</Badge>} />
              </div>
              <h4 style={{ margin: '0 0 8px' }}>{pack.title || 'Document pack'}</h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                      <th style={{ padding: 8 }}>Section</th>
                      <th style={{ padding: 8 }}>Records</th>
                      <th style={{ padding: 8 }}>Status</th>
                      <th style={{ padding: 8 }}>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(pack.sections || []).length === 0 ? (
                      <tr>
                        <td colSpan={4} style={{ padding: 16, textAlign: 'center' }}>No pack sections</td>
                      </tr>
                    ) : pack.sections.map((s) => (
                      <tr key={s.key} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                        <td style={{ padding: 8, fontWeight: 600 }}>{s.label}</td>
                        <td style={{ padding: 8 }}>{s.count ?? 0}</td>
                        <td style={{ padding: 8 }}><Badge tone={packStatusTone(s.status)}>{statusLabel(s.status)}</Badge></td>
                        <td style={{ padding: 8 }}>{s.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 14 }}>
                <Btn tone="p" icon="fa-file-zipper" onClick={handleShowPack}>View Document Pack</Btn>
              </div>
            </>
          )}
        </>
      )}
    </>
  );

  if (embedded) return inner;

  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>{title}</h2>
        <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4 }}>{subtitle}</div>
      </div>
      {inner}
    </div>
  );
}
