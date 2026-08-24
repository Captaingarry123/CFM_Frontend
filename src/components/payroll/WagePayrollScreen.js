/**
 * Phase 4 — Shared Wage & Payroll screen
 *
 * Used by: HR Director / Officer (write),
 * Crew Manager, Crew Superintendent, Senior Officer, Managing Director (read)
 *
 * Wage Overview / Budget / Summary / Overtime / Cost Variance / Wage Scale /
 * Wage Adjustments / Payroll Reports / Wages Overview
 *   → GET /api/payroll
 * Process Allotment / Allotments
 *   → GET /api/payroll?page=&limit=
 * History
 *   → GET /api/payroll?includeHistory=true
 * Overtime Records / New Entry
 *   → POST /api/payroll
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  loadPayroll,
  createPayrollRecord,
  money,
  statusTone,
  statusLabel,
  varianceTone,
} from '../../services/payrollWiring';

const PRESET_SECTIONS = {
  full: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Process Allotment' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'budget', label: 'Budget Overview' },
    { id: 'summary', label: 'Payroll Summary' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'variance', label: 'Cost Variance' },
    { id: 'history', label: 'History' },
    { id: 'wages', label: 'Wages Overview' },
    { id: 'adjustments', label: 'Wage Adjustments' },
    { id: 'reports', label: 'Payroll Reports' },
    { id: 'scale', label: 'Wage Scale' },
    { id: 'entry', label: 'New Entry' },
  ],
  officer: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Process Allotment' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'budget', label: 'Budget Overview' },
    { id: 'summary', label: 'Payroll Summary' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'variance', label: 'Cost Variance' },
    { id: 'history', label: 'History' },
    { id: 'scale', label: 'Wage Scale' },
    { id: 'entry', label: 'New Entry' },
  ],
  hr: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Process Allotment' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'budget', label: 'Budget Overview' },
    { id: 'summary', label: 'Payroll Summary' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'variance', label: 'Cost Variance' },
    { id: 'history', label: 'History' },
    { id: 'wages', label: 'Wages Overview' },
    { id: 'adjustments', label: 'Wage Adjustments' },
    { id: 'reports', label: 'Payroll Reports' },
    { id: 'scale', label: 'Wage Scale' },
    { id: 'entry', label: 'New Entry' },
  ],
  manager: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Process Allotment' },
    { id: 'budget', label: 'Budget Overview' },
    { id: 'summary', label: 'Payroll Summary' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'variance', label: 'Cost Variance' },
    { id: 'history', label: 'History' },
    { id: 'wages', label: 'Wages Overview' },
    { id: 'adjustments', label: 'Wage Adjustments' },
    { id: 'reports', label: 'Payroll Reports' },
  ],
  superintendent: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Allotments' },
    { id: 'budget', label: 'Budget Overview' },
    { id: 'summary', label: 'Payroll Summary' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'variance', label: 'Cost Variance' },
    { id: 'history', label: 'History' },
    { id: 'scale', label: 'Wage Scale' },
  ],
  senior: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Process Allotment' },
    { id: 'budget', label: 'Budget Overview' },
    { id: 'summary', label: 'Payroll Summary' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'variance', label: 'Cost Variance' },
    { id: 'history', label: 'History' },
    { id: 'wages', label: 'Wages Overview' },
    { id: 'adjustments', label: 'Wage Adjustments' },
    { id: 'reports', label: 'Payroll Reports' },
  ],
};

const emptyOvertime = {
  crewMember: '',
  crewRank: '',
  vesselName: '',
  period: '',
  overtimeHours: '',
  overtimeRate: '',
  notes: '',
};

const emptyEntry = {
  crewMember: '',
  crewRank: '',
  vesselName: '',
  period: '',
  basicWage: '',
  allowances: '',
  deductions: '',
  budgetAmount: '',
  allotmentAmount: '',
  allottee: '',
  allotteeBank: '',
  wageScale: '',
  cba: '',
  notes: '',
};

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

function Btn({ tone = 's', icon, disabled, onClick, type = 'button', children }) {
  const styles = {
    p: { background: 'var(--brand, #2563eb)', color: '#fff', border: 'none' },
    s: { background: 'transparent', color: 'inherit', border: '1px solid var(--border, #cbd5e1)' },
  };
  const s = styles[tone] || styles.s;
  return (
    <button
      type={type}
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

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: '1 1 180px', minWidth: 160, fontSize: 12, fontWeight: 600 }}>
      {label}
      {children}
    </label>
  );
}

function inputStyle() {
  return {
    padding: '8px 10px',
    borderRadius: 6,
    border: '1px solid var(--border, #cbd5e1)',
    background: 'var(--card, #fff)',
    color: 'inherit',
    fontSize: 13,
    fontWeight: 400,
  };
}

function Table({ columns, rows, empty = 'No payroll records' }) {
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

export default function WagePayrollScreen({
  title = 'Wage & Payroll',
  subtitle = 'Shared GET/POST /api/payroll — same Payroll records across HR Director, Officer, Crew Manager, Superintendent, and Senior Officer',
  canWrite = false,
  preset = 'full',
  initialSection,
  embedded = false,
}) {
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.full;
  const [section, setSection] = useState(initialSection || sections[0]?.id || 'overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [overtimeForm, setOvertimeForm] = useState(emptyOvertime);
  const [entryForm, setEntryForm] = useState(emptyEntry);

  const queryForSection = useCallback((id) => {
    if (id === 'history') return { includeHistory: true };
    if (id === 'allotments') return { page: 1, limit: 50 };
    return {};
  }, []);

  const refresh = useCallback(async (id = section) => {
    setLoading(true);
    try {
      const payload = await loadPayroll(queryForSection(id));
      setData(payload);
    } catch (err) {
      console.error('[Payroll] load failed', err);
      toast.error(err.response?.data?.error || err.message || 'Failed to load payroll');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [section, queryForSection]);

  useEffect(() => {
    refresh(section);
  }, [section, refresh]);

  useEffect(() => {
    if (initialSection) setSection(initialSection);
  }, [initialSection]);

  const stats = data?.overview?.stats || {};
  const records = data?.overview?.records || data?.records || [];
  const wages = data?.wages || records.filter((r) => r.kind === 'wage');
  const allotments = data?.allotments || [];
  const overtime = data?.overtime || [];
  const budget = data?.budget?.items || [];
  const summary = data?.summary || data?.payroll || [];
  const costVariance = data?.costVariance || [];
  const wageScale = data?.wageScale || [];
  const adjustments = data?.adjustments || [];
  const history = data?.history || [];
  const reports = data?.reports || {};

  const activeSection = useMemo(
    () => sections.find((s) => s.id === section) || sections[0],
    [sections, section]
  );

  const submit = async (payload, reset) => {
    if (!canWrite) {
      toast.error('Read-only — HR Director or Officer can submit payroll entries');
      return;
    }
    setSaving(true);
    try {
      const saved = await createPayrollRecord(payload);
      toast.success(saved?.message || 'Payroll record saved');
      reset();
      await refresh(section);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to save payroll');
    } finally {
      setSaving(false);
    }
  };

  const wageRows = (list) => list.map((row) => ({
    key: row.id,
    cells: [
      row.payrollCode || '—',
      row.crewMember || '—',
      row.crewRank || '—',
      row.vesselName || '—',
      money(row.basicWage, row.currency),
      money(row.net, row.currency),
      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
    ],
  }));

  return (
    <div className={embedded ? '' : 'screen active'} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {!embedded ? (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      ) : null}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {sections.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tb ${section === tab.id ? 'active' : ''}`}
            onClick={() => setSection(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="card" style={{ padding: 18, color: 'var(--text2, #64748b)' }}>Loading payroll…</div>
      ) : (
        <>
          {(section === 'overview' || section === 'wages') && (
            <div className="card">
              <div className="ch"><h3>{activeSection?.label || 'Wage Overview'}</h3></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <Stat name="Monthly Payroll" value={money(stats.monthlyPayroll)} />
                <Stat name="Allotments" value={money(stats.allotmentTotal)} />
                <Stat name="Overtime Cost" value={money(stats.overtimeCost)} />
                <Stat
                  name="Budget Variance"
                  value={`${stats.variancePct || 0}%`}
                  color={Number(stats.variancePct) > 0 ? '#dc2626' : '#16a34a'}
                />
              </div>
              <Table
                columns={['Code', 'Crew', 'Rank', 'Vessel', 'Basic', 'Net', 'Status']}
                rows={wageRows(section === 'wages' ? wages : records)}
                empty="No wage records"
              />
            </div>
          )}

          {section === 'allotments' && (
            <div className="card">
              <div className="ch"><h3>Allotments</h3></div>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/payroll?page=&limit= — read only</p>
              <Table
                columns={['Crew', 'Rank', 'Vessel', 'Monthly', 'Allottee', 'Bank', 'Currency', 'Status']}
                rows={allotments.map((row) => ({
                  key: row.id,
                  cells: [
                    row.crewMember || '—',
                    row.crewRank || '—',
                    row.vesselName || '—',
                    money(row.allotmentAmount, row.currency),
                    row.allottee || '—',
                    row.allotteeBank || '—',
                    row.currency || 'USD',
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No allotments"
              />
            </div>
          )}

          {section === 'overtime-write' && (
            <div className="card">
              <div className="ch"><h3>Overtime Records</h3></div>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>POST /api/payroll — visible immediately on every connected portal</p>
              {canWrite ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit({ kind: 'overtime', ...overtimeForm }, () => setOvertimeForm(emptyOvertime));
                  }}
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}
                >
                  <Field label="Crew Member *">
                    <input style={inputStyle()} value={overtimeForm.crewMember} onChange={(e) => setOvertimeForm((p) => ({ ...p, crewMember: e.target.value }))} required />
                  </Field>
                  <Field label="Rank">
                    <input style={inputStyle()} value={overtimeForm.crewRank} onChange={(e) => setOvertimeForm((p) => ({ ...p, crewRank: e.target.value }))} />
                  </Field>
                  <Field label="Vessel">
                    <input style={inputStyle()} value={overtimeForm.vesselName} onChange={(e) => setOvertimeForm((p) => ({ ...p, vesselName: e.target.value }))} />
                  </Field>
                  <Field label="Period">
                    <input style={inputStyle()} value={overtimeForm.period} onChange={(e) => setOvertimeForm((p) => ({ ...p, period: e.target.value }))} placeholder="Apr-26" />
                  </Field>
                  <Field label="OT Hours">
                    <input type="number" style={inputStyle()} value={overtimeForm.overtimeHours} onChange={(e) => setOvertimeForm((p) => ({ ...p, overtimeHours: e.target.value }))} />
                  </Field>
                  <Field label="OT Rate">
                    <input type="number" style={inputStyle()} value={overtimeForm.overtimeRate} onChange={(e) => setOvertimeForm((p) => ({ ...p, overtimeRate: e.target.value }))} />
                  </Field>
                  <Field label="Notes">
                    <input style={inputStyle()} value={overtimeForm.notes} onChange={(e) => setOvertimeForm((p) => ({ ...p, notes: e.target.value }))} />
                  </Field>
                  <div style={{ alignSelf: 'flex-end' }}>
                    <Btn type="submit" tone="p" icon="fa-floppy-disk" disabled={saving}>{saving ? 'Saving…' : 'Submit overtime'}</Btn>
                  </div>
                </form>
              ) : (
                <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Read-only on this portal. Writes return 403.</p>
              )}
              <Table
                columns={['Crew', 'Vessel', 'Period', 'Hours', 'Rate', 'Cost', 'Status']}
                rows={overtime.map((row) => ({
                  key: row.id,
                  cells: [
                    row.crewMember || '—',
                    row.vesselName || '—',
                    row.period || '—',
                    row.overtimeHours || 0,
                    money(row.overtimeRate, row.currency),
                    money(row.overtimeAmount, row.currency),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No overtime records"
              />
            </div>
          )}

          {section === 'budget' && (
            <div className="card">
              <div className="ch"><h3>Budget Overview</h3></div>
              <Table
                columns={['Vessel', 'Total Crew', 'Net Payroll', 'Processed By', 'Budget', 'Variance', 'Status']}
                rows={budget.map((row) => ({
                  key: row.vesselName,
                  cells: [
                    row.vesselName || '—',
                    row.crewCount || 0,
                    money(row.net),
                    row.processedByName || '—',
                    money(row.budgetAmount),
                    <span key="v" style={{ color: row.variance > 0 ? '#dc2626' : '#16a34a' }}>{row.variancePct}%</span>,
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No budget rows"
              />
            </div>
          )}

          {section === 'summary' && (
            <div className="card">
              <div className="ch"><h3>Payroll Summary</h3></div>
              <Table
                columns={['Vessel', 'Crew', 'Gross', 'Deductions', 'Net', 'Currency', 'Processed By', 'Status']}
                rows={summary.map((row, i) => ({
                  key: `${row.vesselName}-${i}`,
                  cells: [
                    row.vesselName || '—',
                    row.crew || 0,
                    money(row.gross, row.currency),
                    money(row.deductions, row.currency),
                    money(row.net, row.currency),
                    row.currency || 'USD',
                    row.processedByName || '—',
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No payroll summary"
              />
            </div>
          )}

          {section === 'overtime' && (
            <div className="card">
              <div className="ch"><h3>Overtime</h3></div>
              <Table
                columns={['Vessel', 'Month', 'Crew', 'OT Hours', 'Cost', 'Status']}
                rows={overtime.map((row) => ({
                  key: row.id,
                  cells: [
                    row.vesselName || '—',
                    row.period || '—',
                    row.crewMember || '—',
                    row.overtimeHours || 0,
                    money(row.overtimeAmount, row.currency),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No overtime"
              />
            </div>
          )}

          {section === 'variance' && (
            <div className="card">
              <div className="ch"><h3>Cost Variance</h3></div>
              <Table
                columns={['Vessel', 'Budgeted', 'Actual', 'Variance', '%', 'Trend']}
                rows={costVariance.map((row) => ({
                  key: row.vesselName,
                  cells: [
                    row.vesselName || '—',
                    money(row.budgeted),
                    money(row.actual),
                    money(row.variance),
                    <span key="p" style={{ color: row.variance > 0 ? '#dc2626' : '#16a34a' }}>{row.variancePct}%</span>,
                    <Badge key="t" tone={varianceTone(row.variancePct)}>{row.trend}</Badge>,
                  ],
                }))}
                empty="No cost variance"
              />
            </div>
          )}

          {section === 'history' && (
            <div className="card">
              <div className="ch"><h3>History</h3></div>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/payroll?includeHistory=true</p>
              <Table
                columns={['Code', 'Crew', 'Vessel', 'Kind', 'Net', 'Status']}
                rows={history.map((row) => ({
                  key: row.id,
                  cells: [
                    row.payrollCode || '—',
                    row.crewMember || '—',
                    row.vesselName || '—',
                    row.kind || '—',
                    money(row.net, row.currency),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No payroll history"
              />
            </div>
          )}

          {section === 'adjustments' && (
            <div className="card">
              <div className="ch"><h3>Wage Adjustments</h3></div>
              <Table
                columns={['Crew', 'Vessel', 'Type', 'Amount', 'Reason', 'Status']}
                rows={adjustments.map((row) => ({
                  key: row.id,
                  cells: [
                    row.crewMember || '—',
                    row.vesselName || '—',
                    row.adjustmentType || row.kind || '—',
                    money(row.adjustmentAmount || row.net, row.currency),
                    row.adjustmentReason || row.notes || '—',
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No wage adjustments"
              />
            </div>
          )}

          {section === 'reports' && (
            <div className="card">
              <div className="ch"><h3>Payroll Reports</h3></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <Stat name="Monthly Payroll" value={money(reports.monthlyPayroll)} />
                <Stat name="Overtime" value={money(reports.overtimeCost)} />
                <Stat name="Allotments" value={money(reports.allotments)} />
                <Stat name="Variance" value={money(reports.variance)} />
              </div>
              <Table
                columns={['Vessel', 'Crew', 'Net', 'Budget', 'Actual', 'Variance']}
                rows={(reports.items || []).map((row) => ({
                  key: row.vesselName,
                  cells: [
                    row.vesselName || '—',
                    row.crewCount || 0,
                    money(row.net),
                    money(row.budgetAmount),
                    money(row.actualAmount),
                    money(row.variance),
                  ],
                }))}
                empty="No payroll reports"
              />
            </div>
          )}

          {section === 'scale' && (
            <div className="card">
              <div className="ch"><h3>Wage Scale</h3></div>
              <Table
                columns={['Crew', 'Rank', 'Vessel', 'Scale / CBA', 'Basic', 'Status']}
                rows={wageScale.map((row) => ({
                  key: row.id,
                  cells: [
                    row.crewMember || '—',
                    row.crewRank || '—',
                    row.vesselName || '—',
                    row.wageScale || row.cba || '—',
                    money(row.basicWage, row.currency),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No wage scale rows"
              />
            </div>
          )}

          {section === 'entry' && (
            <div className="card">
              <div className="ch"><h3>New Entry</h3></div>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>POST /api/payroll — HR Director / Officer write</p>
              {canWrite ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit({ kind: 'wage', ...entryForm }, () => setEntryForm(emptyEntry));
                  }}
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}
                >
                  <Field label="Crew Member *">
                    <input style={inputStyle()} value={entryForm.crewMember} onChange={(e) => setEntryForm((p) => ({ ...p, crewMember: e.target.value }))} required />
                  </Field>
                  <Field label="Rank">
                    <input style={inputStyle()} value={entryForm.crewRank} onChange={(e) => setEntryForm((p) => ({ ...p, crewRank: e.target.value }))} />
                  </Field>
                  <Field label="Vessel">
                    <input style={inputStyle()} value={entryForm.vesselName} onChange={(e) => setEntryForm((p) => ({ ...p, vesselName: e.target.value }))} />
                  </Field>
                  <Field label="Period">
                    <input style={inputStyle()} value={entryForm.period} onChange={(e) => setEntryForm((p) => ({ ...p, period: e.target.value }))} placeholder="Apr-26" />
                  </Field>
                  <Field label="Basic Wage">
                    <input type="number" style={inputStyle()} value={entryForm.basicWage} onChange={(e) => setEntryForm((p) => ({ ...p, basicWage: e.target.value }))} />
                  </Field>
                  <Field label="Allowances">
                    <input type="number" style={inputStyle()} value={entryForm.allowances} onChange={(e) => setEntryForm((p) => ({ ...p, allowances: e.target.value }))} />
                  </Field>
                  <Field label="Deductions">
                    <input type="number" style={inputStyle()} value={entryForm.deductions} onChange={(e) => setEntryForm((p) => ({ ...p, deductions: e.target.value }))} />
                  </Field>
                  <Field label="Budget">
                    <input type="number" style={inputStyle()} value={entryForm.budgetAmount} onChange={(e) => setEntryForm((p) => ({ ...p, budgetAmount: e.target.value }))} />
                  </Field>
                  <Field label="Allotment">
                    <input type="number" style={inputStyle()} value={entryForm.allotmentAmount} onChange={(e) => setEntryForm((p) => ({ ...p, allotmentAmount: e.target.value }))} />
                  </Field>
                  <Field label="Allottee">
                    <input style={inputStyle()} value={entryForm.allottee} onChange={(e) => setEntryForm((p) => ({ ...p, allottee: e.target.value }))} />
                  </Field>
                  <Field label="Bank">
                    <input style={inputStyle()} value={entryForm.allotteeBank} onChange={(e) => setEntryForm((p) => ({ ...p, allotteeBank: e.target.value }))} />
                  </Field>
                  <Field label="Wage Scale">
                    <input style={inputStyle()} value={entryForm.wageScale} onChange={(e) => setEntryForm((p) => ({ ...p, wageScale: e.target.value }))} />
                  </Field>
                  <Field label="CBA">
                    <input style={inputStyle()} value={entryForm.cba} onChange={(e) => setEntryForm((p) => ({ ...p, cba: e.target.value }))} />
                  </Field>
                  <div style={{ alignSelf: 'flex-end' }}>
                    <Btn type="submit" tone="p" icon="fa-plus" disabled={saving}>{saving ? 'Saving…' : 'Create entry'}</Btn>
                  </div>
                </form>
              ) : (
                <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Read-only on this portal. Writes return 403.</p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
