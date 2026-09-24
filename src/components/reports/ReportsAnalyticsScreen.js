/**
 * STEP 12 — Shared Reports & Analytics screen
 *
 * Used by: Crew Manager, Fleet Director, HR Director, DPA,
 * Crew Superintendent, Senior Officer, Coordinator
 *
 * Quick Reports / Dashboard / Monthly Trends / Vessel Performance → GET /api/reports
 * Custom Report Builder → POST /api/reports/generate then poll GET /api/reports/:id
 * Report History → GET /api/reports?includeHistory=true
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import {
  loadReports,
  loadReportList,
  loadReportHistory,
  startReportGeneration,
  pollReport,
  downloadGeneratedReport,
  formatDate,
  formatPeriodSpan,
  statusTone,
  statusLabel,
  defaultPeriod,
} from '../../services/reportsWiring';
import { mergeReportRecord, subscribeToReportUpdates } from '../../services/socket';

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

const TABS = ['Quick Reports', 'Custom Report Builder', 'Report History'];
const QUICK_VIEWS = ['Dashboard', 'Monthly Trends', 'Vessel Performance'];

export default function ReportsAnalyticsScreen({
  title = 'Reports & Analytics',
  subtitle = 'Quick reports, custom report builder, and download history.',
  embedded = false,
  initialTab = 0,
}) {
  const [tab, setTab] = useState(initialTab);
  const [quickView, setQuickView] = useState(0);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [reports, setReports] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [lastStatus, setLastStatus] = useState('');
  const period = useMemo(() => defaultPeriod(), []);
  const [form, setForm] = useState({
    category: 'crew',
    format: 'pdf',
    periodFrom: period.periodFrom,
    periodTo: period.periodTo,
  });

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const payload = await loadReports({ section: 'dashboard' });
      setData(payload);
    } catch (err) {
      console.error('[Reports] load failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load reports');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const reloadList = useCallback(async () => {
    try {
      const rows = await loadReportList();
      setReports(Array.isArray(rows) ? rows : []);
    } catch (err) {
      console.error('[Reports] list failed', err);
    }
  }, []);

  const reloadHistory = useCallback(async () => {
    try {
      const payload = await loadReportHistory();
      setHistory(Array.isArray(payload?.history) ? payload.history : []);
    } catch (err) {
      console.error('[Reports] history failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load report history');
    }
  }, []);

  useEffect(() => {
    reload();
    reloadList();
  }, [reload, reloadList]);

  useEffect(() => {
    const unsub = subscribeToReportUpdates((payload) => {
      if (!payload || payload.action === 'reconcile') {
        reloadList();
        reloadHistory();
        return;
      }
      const reportId = payload.reportId;
      if (!reportId) return;
      setLastStatus(payload.status || '');
      const patch = {
        reportId,
        id: reportId,
        status: payload.status,
        category: payload.category,
        format: payload.format,
        title: payload.title,
        periodFrom: payload.periodFrom,
        periodTo: payload.periodTo,
        documentId: payload.documentId,
        errorMessage: payload.errorMessage,
      };
      setReports((prev) => mergeReportRecord(prev, patch));
      setHistory((prev) => mergeReportRecord(prev, patch));
      if (payload.status === 'ready') toast.success('Report ready');
      if (payload.status === 'failed') toast.error(payload.errorMessage || 'Report generation failed');
    });
    return unsub;
  }, [reloadList, reloadHistory]);

  useEffect(() => {
    if (tab === 2) reloadHistory();
  }, [tab, reloadHistory]);

  const kpis = data?.dashboard?.kpis || {};
  const trends = Array.isArray(data?.monthlyTrends) ? data.monthlyTrends : [];
  const vessels = Array.isArray(data?.vesselPerformance) ? data.vesselPerformance : [];
  const quickReports = Array.isArray(data?.quickReports) ? data.quickReports : [];

  const handleGenerate = async () => {
    setGenerating(true);
    setLastStatus('queued');
    try {
      const created = await startReportGeneration({
        category: form.category,
        periodFrom: form.periodFrom,
        periodTo: form.periodTo,
        filters: {},
        format: form.format,
      });
      if (!created?.reportId) throw new Error('No reportId returned');
      setLastStatus(created.status || 'queued');
      setReports((prev) => mergeReportRecord(prev, created));
      toast.success(created.duplicate ? 'Existing report request is still running' : 'Report queued');
      const ready = await pollReport(created.reportId);
      setReports((prev) => mergeReportRecord(prev, ready));
      setLastStatus(ready.status);
      toast.success('Report ready');
      await downloadGeneratedReport(ready.reportId, ready.fileName);
      await reloadHistory();
      setTab(2);
    } catch (err) {
      console.error('[Reports] generate failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || err.message || 'Failed to generate report');
      setLastStatus('failed');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = async (row) => {
    try {
      await downloadGeneratedReport(row.reportId || row.id, row.fileName);
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Download failed');
    }
  };

  const inner = (
    <>
      <ScreenTabs tabs={TABS} current={tab} onChange={setTab} />

      {loading ? (
        <div style={{ padding: 16, textAlign: 'center', opacity: 0.7 }}>Loading reports…</div>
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
                <i className="fa-solid fa-chart-pie" style={{ marginRight: 8 }} />
                Reports are shared across management portals. Vessel users see data for their assigned vessel only.
              </div>
              <div style={{ overflowX: 'auto', marginBottom: 16 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                      <th style={{ padding: 8 }}>Report</th>
                      <th style={{ padding: 8 }}>Category</th>
                      <th style={{ padding: 8 }}>Status</th>
                      <th style={{ padding: 8 }}>Period</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.length === 0 ? (
                      <tr><td colSpan={4} style={{ padding: 16, textAlign: 'center' }}>No reports yet</td></tr>
                    ) : reports.map((row) => (
                      <tr key={row.reportId || row.id} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                        <td style={{ padding: 8, fontWeight: 600 }}>{row.title || row.reportId}</td>
                        <td style={{ padding: 8 }}>{row.category}</td>
                        <td style={{ padding: 8 }}>
                          <Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>
                          {row.status === 'failed' && row.errorMessage ? ` — ${row.errorMessage}` : ''}
                        </td>
                        <td style={{ padding: 8 }}>{formatPeriodSpan(row.periodFrom, row.periodTo)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ScreenTabs size="sm" tabs={QUICK_VIEWS} current={quickView} onChange={setQuickView} />
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Crew" value={kpis.totalCrew ?? 0} />
                <Stat name="Onboard" value={kpis.onboard ?? 0} color="#16a34a" />
                <Stat name="Vessels" value={kpis.vessels ?? 0} />
                <Stat name="Rest-hour alerts" value={kpis.restHourAlerts ?? 0} color={kpis.restHourAlerts ? '#ca8a04' : '#16a34a'} />
                {data?.financialVisible ? <Stat name="Crew cost" value={kpis.crewCost ?? 0} /> : null}
              </div>

              {quickView === 0 && (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                        <th style={{ padding: 8 }}>Quick report</th>
                        <th style={{ padding: 8 }}>Category</th>
                        <th style={{ padding: 8 }}>Access</th>
                      </tr>
                    </thead>
                    <tbody>
                      {quickReports.map((r) => (
                        <tr key={r.key} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                          <td style={{ padding: 8, fontWeight: 600 }}>{r.label}</td>
                          <td style={{ padding: 8 }}>{r.category}</td>
                          <td style={{ padding: 8 }}>
                            <Badge tone={r.restricted ? 'yl' : 'gn'}>{r.restricted ? 'Restricted' : 'Available'}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {quickView === 1 && (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                        <th style={{ padding: 8 }}>Month</th>
                        <th style={{ padding: 8 }}>Crew</th>
                        <th style={{ padding: 8 }}>Rest hours</th>
                        {data?.financialVisible ? <th style={{ padding: 8 }}>Cost</th> : null}
                      </tr>
                    </thead>
                    <tbody>
                      {trends.length === 0 ? (
                        <tr><td colSpan={4} style={{ padding: 16, textAlign: 'center' }}>No monthly trend data yet</td></tr>
                      ) : trends.map((t) => (
                        <tr key={t.month} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                          <td style={{ padding: 8 }}>{t.label || t.month}</td>
                          <td style={{ padding: 8 }}>{t.crew ?? 0}</td>
                          <td style={{ padding: 8 }}>{t.restHours ?? 0}</td>
                          {data?.financialVisible ? <td style={{ padding: 8 }}>{t.cost ?? 0}</td> : null}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {quickView === 2 && (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                        <th style={{ padding: 8 }}>Vessel</th>
                        <th style={{ padding: 8 }}>Crew</th>
                        <th style={{ padding: 8 }}>Rest-hour alerts</th>
                        <th style={{ padding: 8 }}>Status</th>
                        {data?.financialVisible ? <th style={{ padding: 8 }}>Cost</th> : null}
                      </tr>
                    </thead>
                    <tbody>
                      {vessels.length === 0 ? (
                        <tr><td colSpan={5} style={{ padding: 16, textAlign: 'center' }}>No vessel performance rows</td></tr>
                      ) : vessels.map((v) => (
                        <tr key={v.vesselId} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                          <td style={{ padding: 8, fontWeight: 600 }}>{v.vesselName}</td>
                          <td style={{ padding: 8 }}>{v.crewCount ?? 0}</td>
                          <td style={{ padding: 8 }}>{v.restHourAlerts ?? 0}</td>
                          <td style={{ padding: 8 }}><Badge tone={statusTone(v.restHourStatus)}>{statusLabel(v.restHourStatus)}</Badge></td>
                          {data?.financialVisible ? <td style={{ padding: 8 }}>{v.crewCost ?? 0}</td> : null}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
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
                <i className="fa-solid fa-wand-magic-sparkles" style={{ marginRight: 8 }} />
                Build a custom report, wait while it generates, then download as PDF, XLSX, or CSV.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 14 }}>
                <label style={{ fontSize: 12 }}>
                  Category
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
                  >
                    {(data?.builder?.categories || ['crew', 'compliance', 'financial', 'welfare', 'board', 'rest_hours']).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label style={{ fontSize: 12 }}>
                  From
                  <input
                    type="date"
                    value={form.periodFrom}
                    onChange={(e) => setForm((p) => ({ ...p, periodFrom: e.target.value }))}
                    style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
                  />
                </label>
                <label style={{ fontSize: 12 }}>
                  To
                  <input
                    type="date"
                    value={form.periodTo}
                    onChange={(e) => setForm((p) => ({ ...p, periodTo: e.target.value }))}
                    style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
                  />
                </label>
                <label style={{ fontSize: 12 }}>
                  Format
                  <select
                    value={form.format}
                    onChange={(e) => setForm((p) => ({ ...p, format: e.target.value }))}
                    style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
                  >
                    {(data?.builder?.formats || ['pdf', 'xlsx', 'csv']).map((f) => (
                      <option key={f} value={f}>{f.toUpperCase()}</option>
                    ))}
                  </select>
                </label>
              </div>
              {lastStatus ? (
                <div style={{ marginBottom: 12, fontSize: 13 }}>
                  Status: <Badge tone={statusTone(lastStatus)}>{statusLabel(lastStatus)}</Badge>
                </div>
              ) : null}
              <Btn tone="p" icon="fa-file-arrow-down" disabled={generating} onClick={handleGenerate}>
                {generating ? 'Generating…' : 'Generate Report'}
              </Btn>
            </>
          )}

          {tab === 2 && (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                    <th style={{ padding: 8 }}>Report</th>
                    <th style={{ padding: 8 }}>Category</th>
                    <th style={{ padding: 8 }}>Format</th>
                    <th style={{ padding: 8 }}>Status</th>
                    <th style={{ padding: 8 }}>Created</th>
                    <th style={{ padding: 8 }}>Download</th>
                  </tr>
                </thead>
                <tbody>
                  {history.length === 0 ? (
                    <tr><td colSpan={6} style={{ padding: 16, textAlign: 'center' }}>No generated reports yet</td></tr>
                  ) : history.map((row) => (
                    <tr key={row.reportId} style={{ borderBottom: '1px solid var(--border, #e2e8f0)' }}>
                      <td style={{ padding: 8, fontWeight: 600 }}>{row.title}</td>
                      <td style={{ padding: 8 }}>{row.category}</td>
                      <td style={{ padding: 8 }}>{String(row.format || '').toUpperCase()}</td>
                      <td style={{ padding: 8 }}><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                      <td style={{ padding: 8 }}>{formatDate(row.createdAt)}</td>
                      <td style={{ padding: 8 }}>
                        {row.status === 'ready' ? (
                          <Btn icon="fa-download" onClick={() => handleDownload(row)}>Download</Btn>
                        ) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
