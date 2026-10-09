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
import ScreenTabs from '../shared/ScreenTabs';
import PortalKpiCard, { PortalKpiRow } from '../shared/PortalKpiCard';
import '../shared/PortalApprovalActions.css';
import {
  loadCompliance,
  formatDate,
  statusTone,
  statusLabel,
  impactTone,
  packStatusTone,
} from '../../services/complianceWiring';
import { subscribeToComplianceUpdates } from '../../services/socket';
import './ComplianceReadinessScreen.css';

function Badge({ tone = 'gy', children }) {
  const map = {
    gn: 'compliance-readiness-badge--gn',
    yl: 'compliance-readiness-badge--yl',
    rd: 'compliance-readiness-badge--rd',
    bl: 'compliance-readiness-badge--bl',
    gy: 'compliance-readiness-badge--gy',
  };
  return (
    <span className={`compliance-readiness-badge ${map[tone] || map.gy}`}>
      {children}
    </span>
  );
}

function Btn({ tone = 's', icon, disabled, onClick, children, className = '' }) {
  const cls = tone === 'p' ? 'tbtn pri' : tone === 'd' ? 'tbtn danger' : 'tbtn';
  return (
    <button type="button" className={`${cls} ${className}`.trim()} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

function RowActions({ children }) {
  return (
    <div className="compliance-readiness-actions action-stack approval-actions">
      {children}
    </div>
  );
}

const CREW_NAME_SEP = /\s*(?:—|–|-|\|)\s*/;

function displayCrewName(crew, rank) {
  if (!crew) return '—';
  const name = String(crew).trim();
  const r = String(rank || '').trim();
  if (!r) return name;
  const parts = name.split(CREW_NAME_SEP);
  if (parts.length > 1 && parts.some((p) => p.toLowerCase() === r.toLowerCase())) {
    return parts.find((p) => p.toLowerCase() !== r.toLowerCase())?.trim() || parts[0];
  }
  if (name.toLowerCase().endsWith(r.toLowerCase())) {
    return name.slice(0, name.length - r.length).replace(/\s*(?:—|–|-|\|)\s*$/, '').trim() || name;
  }
  return name;
}

function ComplianceTable({ columns, rows, empty }) {
  return (
    <div className="compliance-readiness-tw">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key || col} className={col.className || ''}>
                {col.label || col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {!rows.length ? (
            <tr>
              <td colSpan={columns.length} className="empty-cell">
                {empty}
              </td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.key}>
              {row.cells.map((cell, i) => (
                <td
                  key={i}
                  className={[
                    row.cellClassNames?.[i],
                    columns[i]?.className,
                  ].filter(Boolean).join(' ')}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Stat = PortalKpiCard;

/** KPI value color from % and API status (not only ready / not_ready). */
function readinessPercentTone(percent, status) {
  const p = Number(percent);
  if (status === 'ready' || (Number.isFinite(p) && p >= 95)) return 'success';
  if (status === 'not_ready' || (Number.isFinite(p) && p < 70)) return 'danger';
  return 'warn';
}

function GapDetailModal({ gap, onClose }) {
  if (!gap) return null;
  return (
    <div className="compliance-readiness-detail-backdrop" role="presentation" onClick={onClose}>
      <div
        className="compliance-readiness-detail-modal"
        role="dialog"
        aria-labelledby="compliance-gap-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="compliance-gap-title">Readiness gap</h3>
        <dl>
          <dt>Crew</dt>
          <dd>{displayCrewName(gap.crew, gap.rank)}</dd>
          <dt>Rank</dt>
          <dd>{gap.rank || '—'}</dd>
          <dt>Vessel</dt>
          <dd>{gap.vessel || '—'}</dd>
          <dt>Issue</dt>
          <dd>{gap.issue}</dd>
          <dt>Source</dt>
          <dd>{statusLabel(gap.source)}</dd>
          <dt>Required by</dt>
          <dd>{formatDate(gap.requiredBy) === '—' ? gap.requiredBy : formatDate(gap.requiredBy)}</dd>
          <dt>Impact</dt>
          <dd><Badge tone={impactTone(gap.impact)}>{statusLabel(gap.impact)}</Badge></dd>
        </dl>
        <div className="compliance-readiness-detail-actions">
          <Btn onClick={onClose}>Close</Btn>
          <Btn
            tone="p"
            icon="fa-arrow-up-right-from-square"
            onClick={() => {
              toast.success(`Open ${statusLabel(gap.source)} workflow from Certificates or Assignments`);
              onClose();
            }}
          >
            Open source
          </Btn>
        </div>
      </div>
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
  area = '',
  status = '',
  list = '',
}) {
  const [tab, setTab] = useState(initialTab);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [gapDetail, setGapDetail] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const payload = await loadCompliance({
        ...(area ? { complianceArea: area } : {}),
        ...(status ? { status } : {}),
      });
      setData(payload);
    } catch (err) {
      console.error('[Compliance] load failed', err);
      toast.error(err?.response?.data?.message || 'Failed to load compliance');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [area, status]);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    return subscribeToComplianceUpdates(() => {
      reload();
    });
  }, [reload]);

  const readiness = data?.readiness || {};
  const frameworks = readiness.frameworks || {};
  const gaps = Array.isArray(readiness.gaps) ? readiness.gaps : [];
  const pack = data?.documentPack || { sections: [] };
  const restHours = Array.isArray(data?.restHours) ? data.restHours : [];
  const certificates = Array.isArray(data?.certificates) ? data.certificates : [];
  const assignments = Array.isArray(data?.assignments) ? data.assignments : [];
  const records = Array.isArray(data?.records) ? data.records : [];

  const flagCertificates = useMemo(() => {
    return certificates.filter((cert) => {
      const raw = `${cert.category || ''} ${cert.certificateType || ''} ${cert.certificateTypeLabel || ''} ${cert.certificateName || ''}`.toLowerCase();
      return cert.category === 'flag' || /flag|endorsement|panama|liberia|marshall|bahamas/.test(raw);
    });
  }, [certificates]);

  const missingEndorsements = useMemo(() => (
    records
      .filter((row) => row.complianceArea === 'flag')
      .flatMap((row) => row.missingItems || [])
  ), [records]);

  const visibleFlagCertificates = useMemo(() => {
    if (list === 'open') {
      return flagCertificates.filter((cert) => {
        const s = String(cert.status || '').toLowerCase();
        return s === 'expired' || s === 'expiring' || String(cert.verificationStatus || '').includes('pending');
      });
    }
    return flagCertificates;
  }, [flagCertificates, list]);

  const gapTableColumns = [
    { key: 'crew', label: 'Crew' },
    { key: 'rank', label: 'Rank' },
    { key: 'vessel', label: 'Vessel' },
    { key: 'issue', label: 'Issue' },
    { key: 'source', label: 'Source' },
    { key: 'required', label: 'Required by' },
    { key: 'impact', label: 'Impact' },
    { key: 'actions', label: 'Actions', className: 'col-actions' },
  ];

  const gapRows = useMemo(() => gaps.map((g, i) => ({
    key: `${g.source}-${g.crew}-${i}`,
    cells: [
      displayCrewName(g.crew, g.rank),
      g.rank || '—',
      g.vessel || '—',
      <span className="compliance-issue-cell">{g.issue}</span>,
      <Badge tone="bl">{statusLabel(g.source)}</Badge>,
      formatDate(g.requiredBy) === '—' ? g.requiredBy : formatDate(g.requiredBy),
      <Badge tone={impactTone(g.impact)}>{statusLabel(g.impact)}</Badge>,
      <RowActions key="act">
        <Btn icon="fa-eye" onClick={() => setGapDetail(g)}>View</Btn>
        <Btn
          tone="p"
          icon="fa-wrench"
          onClick={() => toast('Track resolution in Certificates, Assignments, or Rest Hours', { icon: '📋' })}
        >
          Resolve
        </Btn>
      </RowActions>,
    ],
    cellClassNames: ['crew-cell', '', '', '', '', '', '', 'col-actions'],
  })), [gaps]);

  const handleShowPack = () => {
    setTab(1);
    toast.success('Document pack is built from current compliance data');
  };

  const inner = (
    <div className="compliance-readiness-screen" id="s-compliance-readiness">
      <ScreenTabs
        tabs={['Readiness Check', 'Generate Document Pack']}
        current={tab}
        onChange={setTab}
      />

      {loading ? (
        <div className="compliance-readiness-loading">Loading compliance…</div>
      ) : (
        <>
          {tab === 0 && (
            <>
              <div className="compliance-readiness-notice">
                <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                Shared readiness from certificates, assignments, and rest hours. The same result is
                shown for MD, Fleet Director, HR Director, DPA, Crew Manager, Superintendent,
                Senior Officer, Officer, and Coordinator.
              </div>

              <div className="compliance-readiness-kpi-block">
                <PortalKpiRow columns={5} className="compliance-readiness-kpi-row">
                  <Stat
                    name="Overall readiness"
                    value={`${readiness.overallPercent ?? 0}%`}
                    tone={readinessPercentTone(readiness.overallPercent, readiness.status)}
                  />
                  <Stat
                    name="STCW"
                    value={`${frameworks.stcw?.percent ?? 0}%`}
                    tone={readinessPercentTone(frameworks.stcw?.percent, frameworks.stcw?.status)}
                  />
                  <Stat
                    name="MLC"
                    value={`${frameworks.mlc?.percent ?? 0}%`}
                    tone={readinessPercentTone(frameworks.mlc?.percent, frameworks.mlc?.status)}
                  />
                  <Stat
                    name="Flag"
                    value={`${frameworks.flag?.percent ?? 0}%`}
                    tone={readinessPercentTone(frameworks.flag?.percent, frameworks.flag?.status)}
                  />
                  <Stat
                    name="PSC"
                    value={`${frameworks.psc?.percent ?? 0}%`}
                    tone={readinessPercentTone(frameworks.psc?.percent, frameworks.psc?.status)}
                  />
                </PortalKpiRow>

                <div className="compliance-readiness-meta">
                  <span className="compliance-readiness-meta-chip">
                    Certificates <strong>{certificates.length}</strong>
                  </span>
                  <span className="compliance-readiness-meta-chip">
                    Assignments <strong>{assignments.length}</strong>
                  </span>
                  <span className="compliance-readiness-meta-chip">
                    Rest hours <strong>{restHours.length}</strong>
                  </span>
                  <span className="compliance-readiness-meta-chip">
                    Open gaps <strong>{gaps.length}</strong>
                  </span>
                </div>
              </div>

              <section className="compliance-readiness-panel compliance-readiness-gaps-panel">
                <div className="compliance-readiness-panel-head">
                  <div>
                    <h4>Readiness gaps</h4>
                    <p className="sub">Critical and high-impact items from certificates, contracts, and rest hours</p>
                  </div>
                </div>
                <div className="compliance-readiness-panel-body">
                  <ComplianceTable
                    columns={gapTableColumns}
                    rows={gapRows}
                    empty="No gaps — fleet is ready on current certificate, assignment, and rest-hour records."
                  />
                </div>
              </section>

              {area === 'flag' && (
                <>
                  <div className="compliance-readiness-flag-kpis">
                    <PortalKpiRow columns={4}>
                      <Stat name="Flag endorsements" value={String(flagCertificates.length)} tone="brand" />
                      <Stat
                        name="Valid"
                        value={String(flagCertificates.filter((cert) => cert.status === 'Valid').length)}
                        tone="success"
                      />
                      <Stat name="Missing" value={String(missingEndorsements.length)} tone="warn" />
                      <Stat
                        name="Expired"
                        value={String(flagCertificates.filter((cert) => cert.status === 'Expired').length)}
                        tone="danger"
                      />
                    </PortalKpiRow>
                  </div>

                  <section className="compliance-readiness-panel">
                    <div className="compliance-readiness-panel-head">
                      <div>
                        <h4>
                          {list === 'missing'
                            ? 'Missing flag endorsements'
                            : list === 'open'
                              ? 'Open flag endorsements'
                              : 'Flag endorsements on file'}
                        </h4>
                        <p className="sub">Endorsement records linked to flag-state compliance</p>
                      </div>
                    </div>
                    <div className="compliance-readiness-panel-body">
                      <ComplianceTable
                        columns={[
                          { key: 'crew', label: 'Crew' },
                          { key: 'rank', label: 'Rank' },
                          { key: 'vessel', label: 'Vessel' },
                          { key: 'end', label: 'Endorsement' },
                          { key: 'num', label: 'Number' },
                          { key: 'exp', label: 'Expiry' },
                          { key: 'st', label: 'Status' },
                          { key: 'actions', label: 'Actions', className: 'col-actions' },
                        ]}
                        rows={
                          list === 'missing'
                            ? missingEndorsements.map((item, i) => ({
                              key: `${item.crewMemberId || item.crew}-${i}`,
                              cells: [
                                displayCrewName(item.crew, item.rank),
                                item.rank || '—',
                                item.vessel || '—',
                                item.issue,
                                '—',
                                '—',
                                <Badge tone="rd">Missing</Badge>,
                                <RowActions key="act">
                                  <Btn icon="fa-eye" onClick={() => toast(`Missing: ${item.issue}`, { icon: 'ℹ️' })}>
                                    View
                                  </Btn>
                                  <Btn tone="p" icon="fa-file-circle-plus" onClick={() => toast('Upload endorsement from Certificates & Docs')}>
                                    Upload
                                  </Btn>
                                </RowActions>,
                              ],
                              cellClassNames: ['crew-cell', '', '', '', '', '', '', 'col-actions'],
                            }))
                            : visibleFlagCertificates.map((cert) => ({
                              key: cert.id || cert._id,
                              cells: [
                                displayCrewName(cert.crewMember, cert.rank),
                                cert.rank || '—',
                                cert.vessel || cert.vesselName || '—',
                                cert.certificateTypeLabel || cert.certificateName || '—',
                                cert.certificateNumber || '—',
                                formatDate(cert.expiryDate),
                                <Badge tone={statusTone(cert.status)}>{statusLabel(cert.status)}</Badge>,
                                <RowActions key="act">
                                  <Btn icon="fa-eye" onClick={() => toast(`${cert.certificateTypeLabel || cert.certificateName || 'Certificate'} — ${cert.status}`)}>
                                    View
                                  </Btn>
                                  <Btn tone="p" icon="fa-rotate" onClick={() => toast('Start renewal from Certificate Expiry')}>
                                    Renew
                                  </Btn>
                                </RowActions>,
                              ],
                              cellClassNames: ['crew-cell', '', '', '', '', '', '', 'col-actions'],
                            }))
                        }
                        empty={
                          list === 'missing'
                            ? 'No missing flag endorsements in the current crew assignments.'
                            : 'No flag endorsements on the current certificate records.'
                        }
                      />
                    </div>
                  </section>
                </>
              )}
            </>
          )}

          {tab === 1 && (
            <>
              <div className="compliance-readiness-notice">
                <i className="fa-solid fa-file-zipper" aria-hidden="true" />
                Document pack is assembled from current compliance data. No separate
                generate endpoint is used.
              </div>

              <PortalKpiRow columns={3}>
                <Stat name="Sections ready" value={`${pack.readyCount ?? 0}/${pack.totalSections ?? 0}`} tone="success" />
                <Stat
                  name="Open gaps"
                  value={String(pack.openGaps ?? gaps.length)}
                  tone={(pack.openGaps ?? gaps.length) ? 'warn' : 'success'}
                />
                <Stat
                  name="Overall"
                  value={statusLabel(readiness.status)}
                  tone={readinessPercentTone(readiness.overallPercent, readiness.status)}
                />
              </PortalKpiRow>

              <section className="compliance-readiness-panel">
                <div className="compliance-readiness-panel-head">
                  <div>
                    <h4>{pack.title || 'Document pack'}</h4>
                    <p className="sub">Sections included in the export bundle</p>
                  </div>
                </div>
                <div className="compliance-readiness-panel-body">
                  <ComplianceTable
                    columns={[
                      { key: 'sec', label: 'Section' },
                      { key: 'rec', label: 'Records' },
                      { key: 'st', label: 'Status' },
                      { key: 'notes', label: 'Notes' },
                      { key: 'actions', label: 'Actions', className: 'col-actions' },
                    ]}
                    rows={(pack.sections || []).map((s) => ({
                      key: s.key,
                      cells: [
                        s.label,
                        s.count ?? 0,
                        <Badge tone={packStatusTone(s.status)}>{statusLabel(s.status)}</Badge>,
                        s.notes,
                        <RowActions key="act">
                          <Btn icon="fa-eye" onClick={() => toast(`${s.label}: ${statusLabel(s.status)}`)}>View</Btn>
                          <Btn tone="p" icon="fa-download" onClick={() => toast('Pack export uses live compliance snapshot')}>
                            Export
                          </Btn>
                        </RowActions>,
                      ],
                      cellClassNames: ['crew-cell', '', '', '', 'col-actions'],
                    }))}
                    empty="No pack sections"
                  />
                </div>
              </section>

              <div className="compliance-readiness-footer-actions">
                <Btn tone="p" icon="fa-file-zipper" onClick={handleShowPack}>View document pack</Btn>
              </div>
            </>
          )}
        </>
      )}

      <GapDetailModal gap={gapDetail} onClose={() => setGapDetail(null)} />
    </div>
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
