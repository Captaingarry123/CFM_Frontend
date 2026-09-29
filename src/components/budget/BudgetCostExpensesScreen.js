/**
 * STEP 30 — Shared Budget / Cost & Expenses screen
 *
 * Used by: Crew Manager, HR Director (write),
 * MD Director (financial read).
 *
 * Tabs:
 *   Overview / Pending Invoices / Budget Tracking / Variance
 *   New Request / Expense (writers only)
 *
 * GET  /api/budget
 * GET  /api/budget?status=pending
 * GET  /api/budget/variance
 * POST /api/budget/expenses
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { BUDGET_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import LiveSocketBadge from '../common/LiveSocketBadge';
import '../shared/sharedPortalForm.css';
import {
  loadBudget,
  loadBudgetVariance,
  submitBudgetExpense,
  money,
  statusTone,
  statusLabel,
  EXPENSE_SCOPES,
  PERIOD_KINDS,
  PERIOD_MONTHS,
  PERIOD_QUARTERS,
  periodYears,
  defaultPeriodParts,
  formatBudgetPeriod,
} from '../../services/budgetWiring';

const CORE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'pending', label: 'Pending Invoices' },
  { id: 'tracking', label: 'Budget Tracking' },
  { id: 'variance', label: 'Variance' },
];

const WRITE_TAB = { id: 'expense', label: 'New Request / Expense' };

function Badge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(100,116,139,.15)', color: '#64748b' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 700,
      background: c.bg,
      color: c.color,
    }}
    >
      {children}
    </span>
  );
}

function Stat({ name, value, hint, color }) {
  return (
    <div className="sc" style={{ borderLeft: `3px solid ${color || 'var(--brand, #2563eb)'}` }}>
      <div className="sl">{name}</div>
      <div className="sv" style={color ? { color } : undefined}>{value}</div>
      {hint ? <div className="ss">{hint}</div> : null}
    </div>
  );
}

function emptyExpense() {
  return {
    ...defaultPeriodParts(),
    scope: 'crewing',
    amountUSD: '',
    category: '',
    description: '',
  };
}

export default function BudgetCostExpensesScreen({
  embedded = false,
  canWrite = false,
  title = 'Budget / Cost & Expenses',
  subtitle = 'Budget allocation, expenses, and variance tracking.',
}) {
  const [section, setSection] = useState('overview');
  const [data, setData] = useState(null);
  const [variance, setVariance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyExpense);
  const [submitting, setSubmitting] = useState(false);

  const tabs = useMemo(
    () => (canWrite ? [...CORE_TABS, WRITE_TAB] : CORE_TABS),
    [canWrite]
  );

  const refresh = useCallback(async (status) => {
    setLoading(true);
    try {
      const params = {};
      if (status === 'pending') params.status = 'pending';
      const payload = await loadBudget(params);
      setData(payload);
      if (section === 'variance') {
        const v = await loadBudgetVariance();
        setVariance(v);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to load budget');
    } finally {
      setLoading(false);
    }
  }, [section]);

  useEffect(() => {
    refresh(section === 'pending' ? 'pending' : undefined);
  }, [refresh, section]);

  const silentRefresh = useCallback(async () => {
    try {
      const params = {};
      if (section === 'pending') params.status = 'pending';
      const payload = await loadBudget(params);
      setData(payload);
      if (section === 'variance') {
        const v = await loadBudgetVariance();
        setVariance(v);
      }
    } catch (err) {
      console.error('[Budget] silent refresh failed', err);
    }
  }, [section]);

  useLiveSocketRefresh(silentRefresh, BUDGET_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const budget = data?.budget || {};
  const expenses = section === 'pending' ? (data?.pending || data?.expenses || []) : (data?.expenses || []);
  const financialVisible = data?.financialVisible !== false;

  const years = useMemo(() => periodYears(), []);
  const selectedPeriod = formatBudgetPeriod(form);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!selectedPeriod) {
      toast.error('Choose a valid period');
      return;
    }
    setSubmitting(true);
    try {
      await submitBudgetExpense({
        period: selectedPeriod,
        scope: form.scope,
        amountUSD: Number(form.amountUSD),
        category: form.category,
        description: form.description,
      }, `${Date.now()}-${selectedPeriod}-${form.scope}-${form.amountUSD}`);
      toast.success('Expense submitted for approval');
      setForm(emptyExpense());
      setSection('pending');
      await refresh('pending');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to submit expense');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={embedded ? '' : 'screen active'}>
      {!embedded && (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      )}
      {embedded && (
        <div style={{ marginBottom: 10 }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <div className="sub">{subtitle}</div>
        </div>
      )}

      <ScreenTabs tabs={tabs} current={section} onChange={setSection} actions={<LiveSocketBadge compact />} />

      {loading && <p style={{ color: 'var(--text2)', fontSize: 13 }}>Loading budget…</p>}

      {section === 'overview' && (
        <div>
          <div className="fg" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10, marginBottom: 14 }}>
            <Stat name="Allocated" value={financialVisible ? money(budget.allocatedUSD) : 'Restricted'} />
            <Stat name="Spent (approved)" value={financialVisible ? money(budget.spentUSD) : 'Restricted'} />
            <Stat
              name="Variance"
              value={financialVisible ? money(budget.varianceUSD) : 'Restricted'}
              color={Number(budget.varianceUSD) < 0 ? '#dc2626' : '#16a34a'}
            />
            <Stat name="Variance %" value={financialVisible ? `${budget.variancePct || 0}%` : 'Restricted'} />
          </div>
          <div className="card">
            <h3>Scope breakdown</h3>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Scope</th>
                    <th>Allocated</th>
                    <th>Spent</th>
                    <th>Variance</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  {(budget.scopes || []).map((row) => (
                    <tr key={row.scope}>
                      <td style={{ textTransform: 'capitalize' }}>{row.scope}</td>
                      <td>{financialVisible ? money(row.allocatedUSD) : '—'}</td>
                      <td>{financialVisible ? money(row.spentUSD) : '—'}</td>
                      <td>{financialVisible ? money(row.varianceUSD) : '—'}</td>
                      <td>{financialVisible ? `${row.variancePct || 0}%` : '—'}</td>
                    </tr>
                  ))}
                  {!(budget.scopes || []).length && (
                    <tr><td colSpan={5}>No budget scopes</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {section === 'pending' && (
        <div className="card">
          <h3>Pending Invoices</h3>
                    <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Period</th>
                  <th>Scope</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((row) => (
                  <tr key={row.id}>
                    <td>{row.expenseCode}</td>
                    <td>{row.period}</td>
                    <td style={{ textTransform: 'capitalize' }}>{row.scope}</td>
                    <td>{row.category}</td>
                    <td>{financialVisible ? money(row.amountUSD) : '—'}</td>
                    <td><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                  </tr>
                ))}
                {!expenses.length && (
                  <tr><td colSpan={6}>No pending expenses</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section === 'tracking' && (
        <div className="card">
          <h3>Budget Tracking</h3>
                    <div className="fg" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}>
            <Stat name="Allocated" value={financialVisible ? money(data?.tracking?.allocatedUSD) : 'Restricted'} />
            <Stat name="Spent" value={financialVisible ? money(data?.tracking?.spentUSD) : 'Restricted'} />
            <Stat name="Variance" value={financialVisible ? money(data?.tracking?.varianceUSD) : 'Restricted'} />
            <Stat name="Variance %" value={financialVisible ? `${data?.tracking?.variancePct || 0}%` : 'Restricted'} />
          </div>
        </div>
      )}

      {section === 'variance' && (
        <div className="card">
          <h3>Variance</h3>
                    <div className="fg" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, marginBottom: 14 }}>
            <Stat name="Allocated" value={financialVisible ? money(variance?.allocatedUSD ?? budget.allocatedUSD) : 'Restricted'} />
            <Stat name="Spent" value={financialVisible ? money(variance?.spentUSD ?? budget.spentUSD) : 'Restricted'} />
            <Stat name="Variance" value={financialVisible ? money(variance?.varianceUSD ?? budget.varianceUSD) : 'Restricted'} />
          </div>
        </div>
      )}

      {section === 'expense' && canWrite && (
        <div className="card portal-shared-form">
          <h3>New Request / Expense</h3>
          <p className="spf-hint">New expenses start as pending until approved.</p>
          <form className="spf-form" onSubmit={onSubmit}>
            <div className="spf-grid spf-grid--2">
              <div className="spf-field">
                <span className="spf-label">Period *</span>
                <div
                  className="spf-inline-grid"
                  style={{
                    gridTemplateColumns: form.periodKind === 'year' ? '1fr 1fr' : '0.9fr 1.4fr 0.9fr',
                  }}
                >
                  <select
                    className="spf-select"
                    value={form.periodKind || 'month'}
                    onChange={(e) => setForm((p) => ({ ...p, periodKind: e.target.value }))}
                    aria-label="Period type"
                  >
                    {PERIOD_KINDS.map((kind) => (
                      <option key={kind.value} value={kind.value}>{kind.label}</option>
                    ))}
                  </select>
                  {form.periodKind === 'month' && (
                    <select
                      className="spf-select"
                      required
                      value={form.periodMonth}
                      onChange={(e) => setForm((p) => ({ ...p, periodMonth: e.target.value }))}
                      aria-label="Month"
                    >
                      {PERIOD_MONTHS.map((month) => (
                        <option key={month.value} value={month.value}>{month.label}</option>
                      ))}
                    </select>
                  )}
                  {form.periodKind === 'quarter' && (
                    <select
                      className="spf-select"
                      required
                      value={form.periodQuarter}
                      onChange={(e) => setForm((p) => ({ ...p, periodQuarter: e.target.value }))}
                      aria-label="Quarter"
                    >
                      {PERIOD_QUARTERS.map((quarter) => (
                        <option key={quarter.value} value={quarter.value}>{quarter.label}</option>
                      ))}
                    </select>
                  )}
                  <select
                    className="spf-select"
                    required
                    value={form.periodYear}
                    onChange={(e) => setForm((p) => ({ ...p, periodYear: e.target.value }))}
                    aria-label="Year"
                  >
                    {years.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="spf-field">
                <label className="spf-label" htmlFor="budget-expense-scope">Scope *</label>
                <select
                  id="budget-expense-scope"
                  className="spf-select"
                  value={form.scope}
                  onChange={(e) => setForm((p) => ({ ...p, scope: e.target.value }))}
                >
                  {EXPENSE_SCOPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="spf-grid spf-grid--2">
              <div className="spf-field">
                <label className="spf-label" htmlFor="budget-expense-amount">Amount USD *</label>
                <input
                  id="budget-expense-amount"
                  className="spf-input"
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={form.amountUSD}
                  onChange={(e) => setForm((p) => ({ ...p, amountUSD: e.target.value }))}
                />
              </div>
              <div className="spf-field">
                <label className="spf-label" htmlFor="budget-expense-category">Category *</label>
                <input
                  id="budget-expense-category"
                  className="spf-input"
                  required
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                />
              </div>
            </div>
            <div className="spf-field">
              <label className="spf-label" htmlFor="budget-expense-description">Description *</label>
              <textarea
                id="budget-expense-description"
                className="spf-textarea"
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
            <div className="spf-actions">
              <button type="submit" className="tbtn pri" disabled={submitting}>
                {submitting ? 'Submitting…' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
