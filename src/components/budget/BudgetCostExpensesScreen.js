/**
 * F26 — Shared Budget / Cost & Expenses screen (live API + Socket.IO)
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import PortalStyledSelect from '../shared/PortalStyledSelect';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { BUDGET_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import LiveSocketBadge from '../common/LiveSocketBadge';
import usePortalModalTheme from '../../hooks/usePortalModalTheme';
import '../shared/sharedPortalForm.css';
import PortalKpiCard from '../shared/PortalKpiCard';
import '../shared/sharedLiveScreens.css';
import './BudgetCostExpensesScreen.css';
import {
  loadBudget,
  loadBudgetVariance,
  loadBudgetVessels,
  saveBudgetDraft,
  submitBudgetExpenseForApproval,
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
  parseBudgetPeriod,
} from '../../services/budgetWiring';

const CORE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'pending', label: 'Pending Invoices' },
  { id: 'tracking', label: 'Budget Tracking' },
  { id: 'variance', label: 'Variance' },
];

const STATUS_FILTERS = [
  { value: 'all', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

function Badge({ tone = 'gy', children }) {
  return (
    <span className={`budget-f26-badge budget-f26-badge--${tone}`}>
      {children}
    </span>
  );
}

function Stat({ name, value, hint, valueTone = 'default' }) {
  return (
    <PortalKpiCard
      className="budget-f26-kpi"
      name={name}
      value={value}
      hint={hint}
      valueTone={valueTone}
    />
  );
}

function varianceValueTone(varianceUsd) {
  const n = Number(varianceUsd);
  if (!Number.isFinite(n)) return 'default';
  if (n < 0) return 'negative';
  if (n > 0) return 'positive';
  return 'default';
}

function emptyExpense() {
  return {
    ...defaultPeriodParts(),
    scope: 'crewing',
    amountUSD: '',
    category: '',
    description: '',
    vesselId: '',
  };
}

function buildListParams(section, filters, periodParts) {
  const params = {};
  const period = formatBudgetPeriod(periodParts);
  if (period) params.period = period;
  if (section === 'pending') params.status = 'pending';
  else if (filters.status && filters.status !== 'all') params.status = filters.status;
  if (filters.scope && filters.scope !== 'all') params.scope = filters.scope;
  if (filters.vesselId) params.vesselId = filters.vesselId;
  if (filters.search?.trim()) params.search = filters.search.trim();
  return params;
}

export default function BudgetCostExpensesScreen({
  embedded = false,
  canWrite = false,
  initialSection = 'overview',
  title = 'Budget / Cost & Expenses',
  subtitle = 'Budget allocation, expenses, and variance tracking.',
  showRecordsTable = true,
}) {
  const normalizedInitial = initialSection === 'expense' ? 'overview' : initialSection;
  const [section, setSection] = useState(normalizedInitial);
  const [expenseModalOpen, setExpenseModalOpen] = useState(initialSection === 'expense');
  const [data, setData] = useState(null);
  const [variance, setVariance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyExpense);
  const [submitting, setSubmitting] = useState(false);
  const [lastSavedId, setLastSavedId] = useState('');
  const [vessels, setVessels] = useState([]);
  const [filters, setFilters] = useState({
    status: 'all',
    scope: 'all',
    vesselId: '',
    search: '',
  });
  const [viewPeriod, setViewPeriod] = useState(() => defaultPeriodParts());
  const { budgetThemeClass, portalBrandStyle } = usePortalModalTheme(expenseModalOpen);

  useEffect(() => {
    if (section === 'expense') setSection('overview');
  }, [section]);

  useEffect(() => {
    const apiPeriod = data?.budget?.period;
    if (!apiPeriod) return;
    const parsed = parseBudgetPeriod(apiPeriod);
    if (parsed) {
      setViewPeriod((prev) => {
        if (formatBudgetPeriod(prev) === apiPeriod) return prev;
        return parsed;
      });
    }
  }, [data?.budget?.period]);

  useEffect(() => {
    let cancelled = false;
    loadBudgetVessels()
      .then((rows) => { if (!cancelled) setVessels(rows); })
      .catch(() => { if (!cancelled) setVessels([]); });
    return () => { cancelled = true; };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const params = buildListParams(section, filters, viewPeriod);
      const payload = await loadBudget(params);
      setData(payload);
      if (section === 'variance') {
        const v = await loadBudgetVariance(params);
        setVariance(v);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to load budget');
    } finally {
      setLoading(false);
    }
  }, [section, filters, viewPeriod]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const silentRefresh = useCallback(async () => {
    try {
      const params = buildListParams(section, filters, viewPeriod);
      const payload = await loadBudget(params);
      setData(payload);
      if (section === 'variance') {
        const v = await loadBudgetVariance(params);
        setVariance(v);
      }
    } catch (err) {
      console.error('[Budget] silent refresh failed', err);
    }
  }, [section, filters, viewPeriod]);

  useLiveSocketRefresh(silentRefresh, BUDGET_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const budget = data?.budget || {};
  const expenses = section === 'pending'
    ? (data?.pending || [])
    : (data?.expenses || []);
  const financialVisible = data?.financialVisible !== false;
  const pendingCount = data?.pendingCount ?? (data?.pending || []).length;

  const years = useMemo(() => periodYears(), []);
  const scopeOptions = useMemo(
    () => EXPENSE_SCOPES.map((s) => ({
      value: s,
      label: s.charAt(0).toUpperCase() + s.slice(1),
    })),
    [],
  );
  const vesselOptions = useMemo(
    () => vessels.map((v) => ({
      value: String(v.id || v._id),
      label: v.name || v.vesselName || 'Vessel',
    })),
    [vessels],
  );
  const statusFilterOptions = useMemo(
    () => STATUS_FILTERS.map((o) => ({ value: o.value, label: o.label })),
    [],
  );
  const scopeFilterOptions = useMemo(
    () => [{ value: 'all', label: 'All scopes' }, ...scopeOptions],
    [scopeOptions],
  );
  const vesselFilterOptions = useMemo(
    () => [{ value: '', label: 'All vessels' }, ...vesselOptions],
    [vesselOptions],
  );
  const periodKindOptions = useMemo(
    () => PERIOD_KINDS.map((kind) => ({ value: kind.value, label: kind.label })),
    [],
  );
  const periodMonthOptions = useMemo(
    () => PERIOD_MONTHS.map((month) => ({ value: month.value, label: month.label })),
    [],
  );
  const periodQuarterOptions = useMemo(
    () => PERIOD_QUARTERS.map((quarter) => ({ value: quarter.value, label: quarter.label })),
    [],
  );
  const periodYearOptions = useMemo(
    () => years.map((year) => ({ value: year, label: year })),
    [years],
  );
  const formVesselOptions = useMemo(
    () => [{ value: '', label: 'Optional — fleet-wide' }, ...vesselOptions],
    [vesselOptions],
  );

  const selectedPeriod = formatBudgetPeriod(form);
  const viewPeriodLabel = budget.period || formatBudgetPeriod(viewPeriod) || '—';

  const openExpenseModal = () => {
    setForm(emptyExpense());
    setLastSavedId('');
    setExpenseModalOpen(true);
  };

  const closeExpenseModal = () => {
    if (submitting) return;
    setExpenseModalOpen(false);
  };

  const validateForm = () => {
    if (!selectedPeriod) {
      toast.error('Choose a valid period');
      return false;
    }
    const amount = Number(form.amountUSD);
    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error('Amount must be a positive number');
      return false;
    }
    if (!String(form.category || '').trim()) {
      toast.error('Category is required');
      return false;
    }
    if (!String(form.description || '').trim()) {
      toast.error('Description is required');
      return false;
    }
    return true;
  };

  const buildPayload = () => ({
    period: selectedPeriod,
    scope: form.scope,
    amountUSD: Number(form.amountUSD),
    category: form.category.trim(),
    description: form.description.trim(),
    vesselId: form.vesselId || undefined,
  });

  const onSaveDraft = async (e) => {
    e.preventDefault();
    if (submitting || !validateForm()) return;
    setSubmitting(true);
    try {
      const result = await saveBudgetDraft(
        buildPayload(),
        `draft-${Date.now()}-${selectedPeriod}-${form.scope}`
      );
      const expenseId = result?.expenseId || result?.expense?.expenseId || result?.expense?.id;
      setLastSavedId(expenseId || '');
      toast.success(expenseId ? `Saved · Request ID ${result.expense?.expenseCode || expenseId}` : 'Saved as draft');
      await refresh();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to save');
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmitForApproval = async (e) => {
    e.preventDefault();
    if (submitting || !validateForm()) return;
    setSubmitting(true);
    try {
      let expenseId = lastSavedId;
      if (!expenseId) {
        const saved = await saveBudgetDraft(
          buildPayload(),
          `submit-${Date.now()}-${selectedPeriod}-${form.scope}`
        );
        expenseId = saved?.expenseId || saved?.expense?.expenseId || saved?.expense?.id;
      }
      if (!expenseId) throw new Error('Could not resolve expense id');
      const submitted = await submitBudgetExpenseForApproval(expenseId);
      const code = submitted?.expense?.expenseCode || expenseId;
      toast.success(`Submitted for approval · ${code}`);
      setForm(emptyExpense());
      setLastSavedId('');
      setExpenseModalOpen(false);
      setSection('pending');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to submit for approval');
    } finally {
      setSubmitting(false);
    }
  };

  const clearFilters = () => {
    setFilters({ status: 'all', scope: 'all', vesselId: '', search: '' });
  };

  const recordsTable = (
    <div className="budget-f26-panel budget-f26-records">
      <div className="budget-f26-panel-head">
        <h3 className="budget-f26-panel-title">Budget records</h3>
        <div className="budget-f26-records-toolbar">
          <input
            className="budget-f26-search"
            type="search"
            placeholder="Search…"
            value={filters.search}
            onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
            aria-label="Search budget records"
          />
          <PortalStyledSelect
            className="pss--filter"
            ariaLabel="Status filter"
            value={filters.status}
            onChange={(status) => setFilters((p) => ({ ...p, status }))}
            options={statusFilterOptions}
          />
          <PortalStyledSelect
            className="pss--filter"
            ariaLabel="Scope filter"
            value={filters.scope}
            onChange={(scope) => setFilters((p) => ({ ...p, scope }))}
            options={scopeFilterOptions}
          />
          <PortalStyledSelect
            className="pss--filter pss--vessel-filter"
            ariaLabel="Vessel filter"
            value={filters.vesselId}
            onChange={(vesselId) => setFilters((p) => ({ ...p, vesselId }))}
            options={vesselFilterOptions}
            emptyMessage="No vessels loaded"
          />
          <button type="button" className="tbtn" onClick={clearFilters}>Clear filters</button>
        </div>
      </div>
      <p className="budget-f26-meta">
        Viewing period <strong>{viewPeriodLabel}</strong>
        {financialVisible ? ' · USD' : ''}
        {loading ? ' · Updating…' : ''}
      </p>
      <div className="budget-f26-table-wrap">
        <table className="budget-f26-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Period</th>
              <th>Scope</th>
              <th>Vessel</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Requester</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((row) => (
              <tr key={row.id}>
                <td>{row.expenseCode}</td>
                <td>{row.period}</td>
                <td style={{ textTransform: 'capitalize' }}>{row.scope}</td>
                <td>{row.vesselName || '—'}</td>
                <td>{row.category}</td>
                <td>{financialVisible ? money(row.amountUSD) : '—'}</td>
                <td><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                <td>{row.createdByName || '—'}</td>
              </tr>
            ))}
            {!expenses.length && (
              <tr className="budget-f26-empty-row">
                <td colSpan={8}>No records for current filters</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const expenseForm = (
    <>
      {lastSavedId ? (
        <p className="spf-hint">Draft saved — use Submit for Approval or save again to update via a new draft.</p>
      ) : null}
      <form className="spf-form" onSubmit={onSubmitForApproval}>
        <div className="budget-f26-modal-form-top">
          <div className="spf-field">
            <span className="spf-label">Period *</span>
            <div
              className={`spf-inline-grid budget-f26-period-picks${form.periodKind === 'year' ? ' budget-f26-period-picks--year' : ''}`}
            >
              <PortalStyledSelect
                compact
                ariaLabel="Period type"
                value={form.periodKind || 'month'}
                onChange={(periodKind) => setForm((p) => ({ ...p, periodKind }))}
                options={periodKindOptions}
              />
              {form.periodKind === 'month' && (
                <PortalStyledSelect
                  compact
                  ariaLabel="Month"
                  value={form.periodMonth}
                  onChange={(periodMonth) => setForm((p) => ({ ...p, periodMonth }))}
                  options={periodMonthOptions}
                />
              )}
              {form.periodKind === 'quarter' && (
                <PortalStyledSelect
                  compact
                  ariaLabel="Quarter"
                  value={form.periodQuarter}
                  onChange={(periodQuarter) => setForm((p) => ({ ...p, periodQuarter }))}
                  options={periodQuarterOptions}
                />
              )}
              <PortalStyledSelect
                compact
                ariaLabel="Year"
                value={form.periodYear}
                onChange={(periodYear) => setForm((p) => ({ ...p, periodYear }))}
                options={periodYearOptions}
              />
            </div>
          </div>
          <div className="spf-field">
            <span className="spf-label" id="budget-expense-scope-label">Scope *</span>
            <PortalStyledSelect
              compact={false}
              ariaLabel="Expense scope"
              value={form.scope}
              onChange={(scope) => setForm((p) => ({ ...p, scope }))}
              options={scopeOptions}
            />
          </div>
        </div>
        <div className="spf-grid spf-grid--2 budget-f26-modal-form-pair">
          <div className="spf-field">
            <span className="spf-label">Vessel</span>
            <PortalStyledSelect
              compact={false}
              ariaLabel="Vessel"
              value={form.vesselId}
              onChange={(vesselId) => setForm((p) => ({ ...p, vesselId }))}
              options={formVesselOptions}
              emptyMessage="No vessels loaded"
            />
          </div>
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
        </div>
        <div className="spf-grid spf-grid--2">
          <div className="spf-field">
            <label className="spf-label" htmlFor="budget-expense-category">Category *</label>
            <input
              id="budget-expense-category"
              className="spf-input"
              required
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              placeholder="e.g. Crew travel"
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
        <div className="spf-actions" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="tbtn" disabled={submitting} onClick={onSaveDraft}>
            {submitting ? 'Saving…' : 'Save draft'}
          </button>
          <button type="submit" className="tbtn pri" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit for approval'}
          </button>
        </div>
      </form>
    </>
  );

  return (
    <div className={`budget-f26-screen${embedded ? '' : ' screen active'}`}>
      {!embedded && (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      )}
      {embedded && (
        <div className="budget-f26-head">
          <h2 className="budget-f26-title">{title}</h2>
          <p className="budget-f26-subtitle">{subtitle}</p>
        </div>
      )}

      <ScreenTabs
        tabs={CORE_TABS}
        current={section}
        onChange={setSection}
        actions={(
          <>
            <LiveSocketBadge compact />
            {canWrite && (
              <button type="button" className="tbtn pri budget-f26-new-btn" onClick={openExpenseModal}>
                <i className="fa-solid fa-plus" aria-hidden="true" /> New request
              </button>
            )}
          </>
        )}
      />

      {loading && <p className="budget-f26-loading">Loading budget…</p>}

      {section === 'overview' && (
        <div className="budget-f26-section">
          <div className="budget-f26-kpi-grid budget-f26-kpi-grid--4">
            <Stat name="Allocated" value={financialVisible ? money(budget.allocatedUSD) : 'Restricted'} />
            <Stat name="Approved spend" value={financialVisible ? money(budget.spentUSD) : 'Restricted'} hint="Pending excluded" />
            <Stat
              name="Variance"
              value={financialVisible ? money(budget.varianceUSD) : 'Restricted'}
              valueTone={financialVisible ? varianceValueTone(budget.varianceUSD) : 'default'}
            />
            <Stat name="Pending requests" value={String(pendingCount)} hint="Awaiting approval" />
          </div>
          <div className="budget-f26-panel">
            <h3 className="budget-f26-panel-title">Scope breakdown</h3>
            <div className="budget-f26-table-wrap">
              <table className="budget-f26-table">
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
          {showRecordsTable && recordsTable}
        </div>
      )}

      {section === 'pending' && (
        <div className="budget-f26-section">
          <div className="budget-f26-panel">
            <h3 className="budget-f26-panel-title">Pending Invoices</h3>
            <p className="budget-f26-panel-hint">Budget requests awaiting approval (not mixed with unrelated invoice modules).</p>
            <div className="budget-f26-table-wrap">
              <table className="budget-f26-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Period</th>
                    <th>Scope</th>
                    <th>Vessel</th>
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
                      <td>{row.vesselName || '—'}</td>
                      <td>{row.category}</td>
                      <td>{financialVisible ? money(row.amountUSD) : '—'}</td>
                      <td><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                    </tr>
                  ))}
                  {!expenses.length && (
                    <tr><td colSpan={7}>No pending expenses</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {section === 'tracking' && (
        <div className="budget-f26-section budget-f26-panel">
          <h3 className="budget-f26-panel-title">Budget Tracking</h3>
          <div className="budget-f26-kpi-grid budget-f26-kpi-grid--4">
            <Stat name="Period" value={viewPeriodLabel} />
            <Stat name="Allocated" value={financialVisible ? money(data?.tracking?.allocatedUSD) : 'Restricted'} />
            <Stat name="Spent (approved)" value={financialVisible ? money(data?.tracking?.spentUSD) : 'Restricted'} />
            <Stat
              name="Variance %"
              value={financialVisible ? `${data?.tracking?.variancePct || 0}%` : 'Restricted'}
              valueTone={financialVisible ? varianceValueTone(data?.tracking?.variancePct) : 'default'}
            />
          </div>
          {showRecordsTable && recordsTable}
        </div>
      )}

      {section === 'variance' && (
        <div className="budget-f26-section budget-f26-panel">
          <h3 className="budget-f26-panel-title">Variance</h3>
          <div className="budget-f26-kpi-grid budget-f26-kpi-grid--3">
            <Stat name="Allocated" value={financialVisible ? money(variance?.allocatedUSD ?? budget.allocatedUSD) : 'Restricted'} />
            <Stat name="Spent (approved only)" value={financialVisible ? money(variance?.spentUSD ?? budget.spentUSD) : 'Restricted'} />
            <Stat
              name="Variance"
              value={financialVisible ? money(variance?.varianceUSD ?? budget.varianceUSD) : 'Restricted'}
              valueTone={financialVisible ? varianceValueTone(variance?.varianceUSD ?? budget.varianceUSD) : 'default'}
            />
          </div>
        </div>
      )}

      {expenseModalOpen && canWrite && typeof document !== 'undefined' && createPortal(
        <div
          className={`budget-f26-modal-backdrop${budgetThemeClass}`}
          role="presentation"
          style={portalBrandStyle}
          onClick={closeExpenseModal}
        >
          <div
            className="budget-f26-modal portal-shared-form"
            role="dialog"
            aria-labelledby="budget-f26-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="budget-f26-modal-header">
              <div>
                <h3 id="budget-f26-modal-title">New request / expense</h3>
                <p className="spf-hint" style={{ margin: '6px 0 0' }}>
                  Save as draft, then submit for approval. Only approved amounts count toward spent totals.
                </p>
              </div>
              <button type="button" className="tbtn budget-f26-modal-close" onClick={closeExpenseModal} aria-label="Close">
                <i className="fa-solid fa-times" aria-hidden="true" />
              </button>
            </div>
            <div className="budget-f26-modal-body">
              {expenseForm}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
