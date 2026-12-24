/**
 * F41 — Shared Wage & Payroll screen
 *
 * Used by: HR Director / Officer (write),
 * Crew Manager, Crew Superintendent, Senior Officer, MD Director (read)
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import PortalKpiCard, { PortalKpiRow } from '../shared/PortalKpiCard';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { PAYROLL_REFRESH_EVENTS, PAYROLL_LIVE_DEBOUNCE_MS, subscribeToLiveEvents, LIVE_EVENTS } from '../../services/socket';
import WageSheetsToFinance from './WageSheetsToFinance';
import { CARRIED_OVER, CASH_ADVANCE, monthOf } from './wageSheets';
import LiveSocketBadge from '../common/LiveSocketBadge';
import { loadClientCrewList } from '../../services/clientCrewWiring';
import { appConfirm } from '../../utils/appDialog';
import { isLightPortal, getPortalBrandInlineStyle } from '../../utils/portalTheme';
import {
  loadPayroll,
  createPayrollRecord,
  submitPayrollRecord,
  processPayrollRecord,
  markPayrollPaidRecord,
  money,
  statusTone,
  statusLabel,
} from '../../services/payrollWiring';

const CORE_TABS = [
  { id: 'overview', label: 'Wage Overview' },
  { id: 'allotments', label: 'Process Allotment' },
  { id: 'overtime-write', label: 'Overtime Records' },
  { id: 'history', label: 'History' },
];

const PRESET_SECTIONS = {
  full: CORE_TABS,
  officer: CORE_TABS,
  hr: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Allotments' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'history', label: 'History' },
  ],
  manager: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Allotment' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'history', label: 'History' },
  ],
  superintendent: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Allotments' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'history', label: 'History' },
  ],
  senior: [
    { id: 'overview', label: 'Wage Overview' },
    { id: 'allotments', label: 'Allotment' },
    { id: 'overtime-write', label: 'Overtime Records' },
    { id: 'history', label: 'History' },
  ],
};

const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'SGD', 'AED'];

const emptyOvertime = {
  id: '',
  crewMember: '',
  crewMemberId: '',
  crewRank: '',
  vesselName: '',
  period: '',
  overtimeHours: '',
  overtimeRate: '',
  notes: '',
};

const emptyDeduction = () => ({ type: '', description: '', amount: '', remarks: '' });
const emptyAllotment = () => ({
  allotteeName: '',
  relationship: '',
  bankName: '',
  amount: '',
  currency: 'USD',
  remarks: '',
});

const emptyEntry = {
  id: '',
  crewMember: '',
  crewMemberId: '',
  crewRank: '',
  vesselName: '',
  vesselId: '',
  period: '',
  currency: 'USD',
  grossAmount: '',
  basicWage: '',
  allowances: '',
  overtimeAmount: '',
  budgetAmount: '',
  notes: '',
  deductionLines: [emptyDeduction()],
  allotmentLines: [emptyAllotment()],
};

function latestOpenDraft(rows, statuses = ['draft', 'changes_requested']) {
  return [...(Array.isArray(rows) ? rows : [])]
    .filter((row) => row && statuses.includes(row.status))
    .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))[0] || null;
}

function approvalHistoryLabel(row) {
  const status = String(row?.status || '');
  if (status === 'draft') return 'Created';
  if (status === 'pending' || status === 'pending_approval') return 'Waiting for approval';
  if (status === 'changes_requested') return 'Changes requested';
  if (status === 'rejected') return 'Rejected';
  if (status === 'approved') return 'Approved';
  if (status === 'processed') return 'Approved · Processed';
  if (status === 'paid') return 'Approved · Paid';
  if (status === 'cancelled') return 'Cancelled';
  return statusLabel(status);
}

function isOvertimeHistory(row) {
  const kind = String(row?.kind || '').toLowerCase();
  const code = String(row?.payrollCode || '');
  return kind === 'overtime' || /^OT-/i.test(code);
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

function ActionBtn({ tone = '', icon, disabled, onClick, children }) {
  return (
    <button type="button" className={`tbtn${tone ? ` ${tone}` : ''}`} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

function Btn({ tone = 's', icon, disabled, onClick, type = 'button', children }) {
  const styles = {
    p: { background: 'var(--brand, #2563eb)', color: '#fff', border: 'none' },
    s: { background: 'transparent', color: 'inherit', border: '1px solid var(--border, #cbd5e1)' },
    d: { background: 'transparent', color: '#dc2626', border: '1px solid #fecaca' },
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

const Stat = PortalKpiCard;

function Field({ label, required, error, children, className = '' }) {
  return (
    <div className={`fi${className ? ` ${className}` : ''}`}>
      <label>{label}{required ? ' *' : ''}</label>
      {children}
      {error ? <span style={{ color: '#dc2626', fontWeight: 500 }}>{error}</span> : null}
    </div>
  );
}

function payrollThemeHost(node) {
  return node?.closest(
    '.md-portal-wrapper, .hr-portal-wrapper, .fd-portal-wrapper, .ca-portal, .crewing-co-portal, .cm-portal-dom-root, .cm-portal-app, .crewing-supt-portal'
  ) || null;
}

function PayrollSelect({ value, onChange, options, placeholder = 'Select', title, compact = false }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [box, setBox] = useState(null);
  const selected = options.find((opt) => opt.value === value);
  const label = selected?.label || placeholder;

  useEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const wanted = Math.min(320, Math.max(34, options.length * 34 + 12));
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - 12;
      const openUp = spaceBelow < wanted && spaceAbove > spaceBelow;
      const maxHeight = Math.min(wanted, Math.max(120, openUp ? spaceAbove : spaceBelow));
      setBox({
        position: 'fixed',
        left: rect.left,
        width: Math.max(rect.width, 140),
        maxHeight,
        overflowY: 'auto',
        zIndex: trigger.closest('.co-modal-overlay') ? 50000 : 10001,
        top: openUp ? Math.max(12, rect.top - maxHeight) : rect.bottom,
      });
    };
    place();
    const onDoc = (event) => {
      const target = event.target;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, options.length]);

  const host = triggerRef.current ? payrollThemeHost(triggerRef.current) : null;
  const light = open && triggerRef.current
    ? Boolean(
      triggerRef.current.closest('.co-theme-light, .cm-theme-light, .supt-theme-light, .hr-theme-light, .light-theme, .light-mode')
      || isLightPortal(host)
    )
    : false;
  const menuStyle = {
    ...box,
    ...(getPortalBrandInlineStyle(host) || {}),
  };

  return (
    <div className={`co-custom-select${open ? ' open' : ''}${compact ? ' payroll-select-inline' : ''}`} title={title}>
      <button
        type="button"
        ref={triggerRef}
        className="co-custom-select-trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="co-custom-select-value">{label}</span>
        <i className="fa-solid fa-chevron-down co-custom-select-chevron" aria-hidden="true" />
      </button>
      {open && box ? createPortal(
        <div
          ref={menuRef}
          className={`co-custom-select-menu payroll-select-menu${light ? ' co-theme-light' : ''}`}
          style={menuStyle}
          role="listbox"
        >
          {options.map((opt, index) => (
            <button
              type="button"
              key={`${opt.value}-${index}`}
              className={`co-custom-select-option${opt.value === value ? ' selected' : ''}`}
              role="option"
              aria-selected={opt.value === value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>,
        document.body
      ) : null}
    </div>
  );
}

function FormModal({ open, title, onClose, children, footer, wide = false }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      if (document.querySelector('.co-custom-select.open, .app-modal-overlay')) return;
      onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  const light = Boolean(document.querySelector('.co-theme-light, .cm-theme-light, .supt-theme-light, .hr-theme-light'));
  return createPortal(
    <div
      className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="co-modal-panel" style={wide ? { maxWidth: 960 } : undefined}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>{title}</h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body">{children}</div>
          {footer ? <div className="co-modal-footer">{footer}</div> : null}
        </div>
      </div>
    </div>,
    document.body
  );
}

function filterControlStyle() {
  return {
    height: 34,
    minHeight: 34,
    padding: '0 8px',
    borderRadius: 6,
    border: '1px solid var(--border, #cbd5e1)',
    background: 'var(--card, #fff)',
    color: 'inherit',
    fontSize: 12,
    fontWeight: 400,
    boxSizing: 'border-box',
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

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function crewLabel(crew) {
  const name = String(crew?.fullName || crew?.name || '').trim();
  const rank = String(crew?.rank || '').trim();
  return rank ? `${name} — ${rank}` : name;
}

function sameText(a, b) {
  return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
}

function uniqueSorted(values) {
  const map = new Map();
  (values || []).forEach((raw) => {
    const value = String(raw || '').trim();
    if (!value || value === '—') return;
    const key = value.toLowerCase();
    if (!map.has(key)) map.set(key, value);
  });
  return [...map.values()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
}

function crewVesselName(crew) {
  if (!crew) return '';
  const direct = crew.vessel;
  if (typeof direct === 'string') {
    const name = direct.trim();
    if (name && name !== '—') return name;
  } else if (direct && typeof direct === 'object') {
    const name = String(direct.name || direct.vesselName || '').trim();
    if (name) return name;
  }
  const current = crew.currentVessel;
  if (current && typeof current === 'object') {
    return String(current.name || current.vesselName || '').trim();
  }
  return String(crew.vesselName || '').trim();
}

function crewPersonName(crew) {
  return String(crew?.fullName || crew?.name || '').trim();
}

function crewFilterValue(crew) {
  return crewPersonName(crew) || String(crew?._id || crew?.id || '');
}

function crewOptionLabel(crew) {
  const code = String(crew?.crewCode || crew?.crewId || '').trim();
  const name = crewPersonName(crew) || 'Crew';
  return code ? `${code} — ${name}` : name;
}

function ranksFor(crewOptions, pairs, vessel) {
  return uniqueSorted([
    ...crewOptions
      .filter((crew) => !vessel || sameText(crewVesselName(crew), vessel))
      .map((crew) => crew.rank),
    ...pairs
      .filter((pair) => !vessel || sameText(pair.vessel, vessel))
      .map((pair) => pair.rank),
  ]);
}

function matchingCrew(crewOptions, vessel, rank) {
  return crewOptions.filter((crew) => {
    if (vessel && !sameText(crewVesselName(crew), vessel)) return false;
    if (rank && !sameText(crew.rank, rank)) return false;
    return Boolean(crewFilterValue(crew));
  });
}

function resolveCrewFilter(crewOptions, vessel, rank, currentCrew) {
  const matches = matchingCrew(crewOptions, vessel, rank);
  if (vessel && rank && matches.length === 1) return crewFilterValue(matches[0]);
  if (!currentCrew) return '';
  if (!vessel && !rank) return currentCrew;
  return matches.some((crew) => crewFilterValue(crew) === currentCrew) ? currentCrew : '';
}

export default function WagePayrollScreen({
  title = 'Wage & Payroll',
  subtitle = 'Payroll entries, wage overview, and payment history.',
  canWrite = false,
  canProcess = false,
  canSendToFinance = false,
  preset = 'full',
  initialSection,
  embedded = false,
}) {
  const sections = useMemo(() => {
    const presetTabs = PRESET_SECTIONS[preset] || PRESET_SECTIONS.full;
    const tabs = canWrite ? presetTabs : presetTabs.filter((tab) => tab.id !== 'entry');
    return canSendToFinance ? [...tabs, { id: 'finance', label: 'Wage Sheets to Finance' }] : tabs;
  }, [preset, canWrite, canSendToFinance]);
  const allowProcess = canProcess || (canWrite && preset === 'hr');
  const [section, setSection] = useState(initialSection || sections[0]?.id || 'overview');
  const [historySub, setHistorySub] = useState('payroll');
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState('');
  const loadSeq = useRef(0);
  const [saving, setSaving] = useState(false);
  const [overtimeForm, setOvertimeForm] = useState(emptyOvertime);
  const [entryForm, setEntryForm] = useState(emptyEntry);
  const [fieldErrors, setFieldErrors] = useState({});
  const [crewOptions, setCrewOptions] = useState([]);
  const [overtimeOpen, setOvertimeOpen] = useState(false);
  const [entryOpen, setEntryOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [filters, setFilters] = useState({
    search: '',
    crew: '',
    vessel: '',
    rank: '',
    period: '',
    currency: '',
    status: '',
    kind: '',
    allottee: '',
    dateFrom: '',
    dateTo: '',
  });
  const [lookup, setLookup] = useState({ pairs: [], periods: [], codes: [] });

  const queryForSection = useCallback((id, extra = {}) => {
    const q = { ...extra };
    if (id === 'history') q.includeHistory = true;
    if (id === 'allotments') {
      q.page = extra.page || 1;
      q.limit = extra.limit || 50;
    }
    if (id === 'overview') {
      q.page = extra.page || page;
      q.limit = extra.limit || pageSize;
    }
    if (filters.search) q.search = filters.search;
    if (filters.crew) q.crew = filters.crew;
    if (filters.vessel) q.vessel = filters.vessel;
    if (filters.rank) q.rank = filters.rank;
    if (filters.period) q.period = filters.period;
    if (filters.currency) q.currency = filters.currency;
    if (filters.status) q.status = filters.status;
    if (filters.kind) q.kind = filters.kind;
    if (filters.allottee) q.allottee = filters.allottee;
    if (filters.dateFrom) q.dateFrom = filters.dateFrom;
    if (filters.dateTo) q.dateTo = filters.dateTo;
    return q;
  }, [filters, page, pageSize]);

  const refresh = useCallback(async (id = section) => {
    const seq = loadSeq.current + 1;
    loadSeq.current = seq;
    setLoadError('');
    try {
      const payload = await loadPayroll(queryForSection(id));
      if (seq !== loadSeq.current) return;
      setData(payload);
    } catch (err) {
      if (seq !== loadSeq.current) return;
      console.error('[Payroll] load failed', err);
      const message = err.response?.data?.error || err.message || 'Failed to load payroll';
      toast.error(message);
      setLoadError(message);
    }
  }, [section, queryForSection]);

  useEffect(() => {
    refresh(section);
  }, [section, refresh]);

  const silentRefresh = useCallback(async () => {
    const seq = loadSeq.current + 1;
    loadSeq.current = seq;
    try {
      const payload = await loadPayroll(queryForSection(section));
      if (seq !== loadSeq.current) return;
      setData(payload);
      setLoadError('');
    } catch (err) {
      if (seq !== loadSeq.current) return;
      console.error('[Payroll] silent refresh failed', err);
    }
  }, [section, queryForSection]);

  useLiveSocketRefresh(silentRefresh, PAYROLL_REFRESH_EVENTS, PAYROLL_LIVE_DEBOUNCE_MS);

  useEffect(() => {
    return subscribeToLiveEvents([LIVE_EVENTS.PAYROLL], (payload) => {
      const id = String(payload?.payrollId || '');
      const status = String(payload?.status || '');
      if (!id || !status) return;
      setData((prev) => {
        if (!prev) return prev;
        const same = (row) => String(row?.payrollId || row?.id || row?._id || '') === id;
        const mapRows = (list) => (Array.isArray(list)
          ? list.map((row) => (same(row) ? { ...row, status } : row))
          : list);
        return {
          ...prev,
          records: mapRows(prev.records),
          overtime: mapRows(prev.overtime),
          history: mapRows(prev.history),
          allotments: mapRows(prev.allotments),
          wages: mapRows(prev.wages),
          pending: mapRows(prev.pending),
          overview: prev.overview
            ? { ...prev.overview, records: mapRows(prev.overview.records) }
            : prev.overview,
        };
      });
    });
  }, []);

  useEffect(() => {
    if (initialSection && sections.some((tab) => tab.id === initialSection)) {
      setSection(initialSection);
    }
  }, [initialSection, sections]);

  useEffect(() => {
    if (!sections.some((tab) => tab.id === section)) {
      setSection(sections[0]?.id || 'overview');
    }
  }, [sections, section]);

  useEffect(() => {
    let cancelled = false;
    loadClientCrewList({ limit: 500, lite: true, directory: true })
      .then(({ crews }) => {
        if (!cancelled) setCrewOptions(Array.isArray(crews) ? crews : []);
      })
      .catch(() => {
        if (!cancelled) setCrewOptions([]);
      });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!data) return;
    const rows = [
      ...(Array.isArray(data.records) ? data.records : []),
      ...(Array.isArray(data.overview?.records) ? data.overview.records : []),
      ...(Array.isArray(data.allotments) ? data.allotments : []),
      ...(Array.isArray(data.overtime) ? data.overtime : []),
      ...(Array.isArray(data.history) ? data.history : []),
      ...(Array.isArray(data.wages) ? data.wages : []),
    ];
    setLookup((prev) => {
      const pairMap = new Map(prev.pairs.map((pair) => [`${pair.vessel.toLowerCase()}|${pair.rank.toLowerCase()}`, pair]));
      const periods = new Map(prev.periods.map((period) => [period.toLowerCase(), period]));
      const codes = new Map(prev.codes.map((code) => [code.toLowerCase(), code]));
      rows.forEach((row) => {
        const vessel = String(row?.vesselName || '').trim();
        const rank = String(row?.crewRank || '').trim();
        if (vessel || rank) {
          const key = `${vessel.toLowerCase()}|${rank.toLowerCase()}`;
          if (!pairMap.has(key)) pairMap.set(key, { vessel, rank });
        }
        const period = String(row?.period || '').trim();
        if (period) periods.set(period.toLowerCase(), period);
        const code = String(row?.payrollCode || '').trim();
        if (code) codes.set(code.toLowerCase(), code);
      });
      const nextPairs = [...pairMap.values()];
      const nextPeriods = uniqueSorted([...periods.values()]);
      const nextCodes = uniqueSorted([...codes.values()]);
      if (
        nextPairs.length === prev.pairs.length
        && nextPeriods.length === prev.periods.length
        && nextCodes.length === prev.codes.length
      ) return prev;
      return { pairs: nextPairs, periods: nextPeriods, codes: nextCodes };
    });
  }, [data]);

  const stats = data?.overview?.stats || {};
  const records = (data?.records || data?.overview?.records || []).filter((row) => (row.kind || 'wage') === 'wage');
  const allotments = data?.allotments || [];
  const overtime = data?.overtime || [];
  const history = data?.history || [];
  const historyIsOvertime = historySub === 'overtime';
  const historyRows = history.filter((row) => isOvertimeHistory(row) === historyIsOvertime);
  const pagination = data?.pagination || { page: 1, limit: pageSize, total: records.length };

  const applyCrew = (crewId) => {
    const crew = crewOptions.find((c) => String(c._id || c.id) === String(crewId));
    if (!crew) {
      setEntryForm((p) => ({ ...p, crewMemberId: '', crewMember: '' }));
      return;
    }
    const vessel = crew.currentVessel && typeof crew.currentVessel === 'object' ? crew.currentVessel : {};
    setEntryForm((p) => ({
      ...p,
      crewMemberId: String(crew._id || crew.id),
      crewMember: crewPersonName(crew),
      crewRank: crew.rank || '',
      vesselName: crewVesselName(crew) || p.vesselName,
      vesselId: String(vessel._id || vessel.id || crew.vesselId || crew.currentVesselId || ''),
    }));
  };

  const onEntryVessel = (vesselName) => {
    setEntryForm((prev) => {
      const ranks = ranksFor(crewOptions, lookup.pairs, vesselName);
      const rank = ranks.some((item) => sameText(item, prev.crewRank)) ? prev.crewRank : '';
      const pool = matchingCrew(crewOptions, vesselName, rank);
      if (pool.length === 1) {
        const crew = pool[0];
        const vessel = crew.currentVessel && typeof crew.currentVessel === 'object' ? crew.currentVessel : {};
        return {
          ...prev,
          vesselName,
          vesselId: String(vessel._id || vessel.id || crew.vesselId || crew.currentVesselId || ''),
          crewRank: crew.rank || rank,
          crewMember: crewPersonName(crew),
          crewMemberId: String(crew._id || crew.id),
        };
      }
      const still = pool.find((crew) => String(crew._id || crew.id) === String(prev.crewMemberId));
      if (still) {
        return { ...prev, vesselName, crewRank: rank || still.rank || '' };
      }
      return { ...prev, vesselName, vesselId: '', crewRank: rank, crewMember: '', crewMemberId: '' };
    });
  };

  const onEntryRank = (rank) => {
    setEntryForm((prev) => {
      const pool = matchingCrew(crewOptions, prev.vesselName, rank);
      if (pool.length === 1) {
        const crew = pool[0];
        const vessel = crew.currentVessel && typeof crew.currentVessel === 'object' ? crew.currentVessel : {};
        return {
          ...prev,
          crewRank: rank,
          vesselName: prev.vesselName || crewVesselName(crew),
          vesselId: String(vessel._id || vessel.id || crew.vesselId || crew.currentVesselId || prev.vesselId || ''),
          crewMember: crewPersonName(crew),
          crewMemberId: String(crew._id || crew.id),
        };
      }
      const still = pool.find((crew) => String(crew._id || crew.id) === String(prev.crewMemberId));
      if (still) return { ...prev, crewRank: rank };
      return { ...prev, crewRank: rank, crewMember: '', crewMemberId: '' };
    });
  };

  const totalDeductions = useMemo(
    () => entryForm.deductionLines.reduce((sum, line) => sum + num(line.amount), 0),
    [entryForm.deductionLines]
  );
  const totalAllotments = useMemo(
    () => entryForm.allotmentLines.reduce((sum, line) => sum + num(line.amount), 0),
    [entryForm.allotmentLines]
  );
  const grossPreview = num(entryForm.grossAmount) || (num(entryForm.basicWage) + num(entryForm.allowances) + num(entryForm.overtimeAmount));
  const netPreview = grossPreview - totalDeductions;

  const validateEntry = () => {
    const next = {};
    if (!entryForm.crewMemberId) next.crewMemberId = 'Crew member is required';
    if (!entryForm.period) next.period = 'Payroll period is required';
    if (!entryForm.currency) next.currency = 'Currency is required';
    if (entryForm.grossAmount === '' || Number(entryForm.grossAmount) < 0) next.grossAmount = 'Gross amount is required';
    entryForm.deductionLines.forEach((line, i) => {
      if (num(line.amount) < 0) next[`deduction-${i}`] = 'Amount cannot be negative';
    });
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildEntryPayload = () => ({
    kind: 'wage',
    id: entryForm.id || undefined,
    crewMember: entryForm.crewMember,
    crewMemberId: entryForm.crewMemberId,
    crewRank: entryForm.crewRank,
    vesselName: entryForm.vesselName,
    vessel: entryForm.vesselId || undefined,
    period: entryForm.period,
    currency: entryForm.currency,
    gross: num(entryForm.grossAmount),
    basicWage: num(entryForm.basicWage),
    allowances: num(entryForm.allowances),
    overtimeAmount: num(entryForm.overtimeAmount),
    budgetAmount: num(entryForm.budgetAmount),
    notes: entryForm.notes,
    deductionLines: entryForm.deductionLines.filter((line) => line.type || line.description || num(line.amount)),
    allotmentLines: entryForm.allotmentLines.filter((line) => line.allotteeName || num(line.amount)),
  });

  const saveDraft = async () => {
    if (!canWrite) return;
    if (!validateEntry()) {
      toast.error('Please correct the highlighted fields');
      return;
    }
    setSaving(true);
    try {
      const saved = await createPayrollRecord(buildEntryPayload());
      const payroll = saved?.payroll || saved;
      toast.success(saved?.message || `Draft saved ${payroll?.payrollCode || ''}`);
      setEntryForm((p) => ({ ...p, id: payroll?.payrollId || payroll?.id || p.id }));
      await refresh(section);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to save draft');
    } finally {
      setSaving(false);
    }
  };

  const submitForApproval = async () => {
    if (!canWrite) return;
    if (!entryForm.id) {
      toast.error('Save the draft before submitting for approval');
      return;
    }
    const ok = await appConfirm({
      title: 'Submit for approval',
      message: 'Submit this payroll draft to Crewing Manager for first-level approval?',
      confirmLabel: 'Submit',
    });
    if (!ok) return;
    setSaving(true);
    try {
      await createPayrollRecord(buildEntryPayload());
      const submitted = await submitPayrollRecord(entryForm.id);
      toast.success(`Submitted ${submitted?.payrollCode || ''} for approval`);
      setEntryForm(emptyEntry);
      setFieldErrors({});
      setEntryOpen(false);
      await refresh('overview');
      setSection('overview');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to submit payroll');
    } finally {
      setSaving(false);
    }
  };

  const loadDraftIntoForm = (row) => {
    setEntryForm({
      id: row.payrollId || row.id,
      crewMember: row.crewMember || '',
      crewMemberId: row.crewMemberId || row.crew || '',
      crewRank: row.crewRank || '',
      vesselName: row.vesselName || '',
      vesselId: row.vessel || '',
      period: monthOf(row.period),
      currency: row.currency || 'USD',
      grossAmount: row.gross ?? '',
      basicWage: row.basicWage ?? '',
      allowances: row.allowances ?? '',
      overtimeAmount: row.overtimeAmount ?? '',
      budgetAmount: row.budgetAmount ?? '',
      notes: row.notes || '',
      deductionLines: row.deductionLines?.length ? row.deductionLines : [emptyDeduction()],
      allotmentLines: row.allotmentLines?.length ? row.allotmentLines : [emptyAllotment()],
    });
    setFieldErrors({});
    setEntryOpen(true);
  };

  const lifecycleAction = async (row, kind) => {
    const label = kind === 'process' ? 'Mark as Processed' : 'Mark as Paid';
    const ok = await appConfirm({
      title: label,
      message: `${label} for ${row.payrollCode || row.payrollId}?`,
      confirmLabel: label,
    });
    if (!ok) return;
    try {
      if (kind === 'process') await processPayrollRecord(row.payrollId || row.id);
      else await markPayrollPaidRecord(row.payrollId || row.id);
      toast.success(`${row.payrollCode || ''} ${kind === 'process' ? 'processed' : 'paid'}`);
      await refresh(section);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || `Failed to ${label.toLowerCase()}`);
    }
  };

  const submitOvertime = async ({ quiet = false } = {}) => {
    if (!canWrite) return '';
    if (!overtimeForm.crewMemberId && !overtimeForm.crewMember) {
      toast.error('Crew member is required');
      return '';
    }
    if (!overtimeForm.period) {
      toast.error('Payroll period is required');
      return '';
    }
    if (!quiet) setSaving(true);
    try {
      const hours = num(overtimeForm.overtimeHours);
      const rate = num(overtimeForm.overtimeRate);
      const saved = await createPayrollRecord({
        kind: 'overtime',
        id: overtimeForm.id || undefined,
        crewMember: overtimeForm.crewMember,
        crewMemberId: overtimeForm.crewMemberId || undefined,
        crewRank: overtimeForm.crewRank,
        vesselName: overtimeForm.vesselName,
        period: overtimeForm.period,
        overtimeHours: hours,
        overtimeRate: rate,
        overtimeAmount: hours * rate,
        notes: overtimeForm.notes,
      });
      const payroll = saved?.payroll || saved;
      const savedId = payroll?.payrollId || payroll?.id || overtimeForm.id;
      if (!quiet) toast.success(saved?.message || 'Overtime draft saved');
      setOvertimeForm((prev) => ({ ...prev, id: savedId || prev.id }));
      await refresh(section);
      return savedId || '';
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to save overtime');
      return '';
    } finally {
      if (!quiet) setSaving(false);
    }
  };

  const submitOvertimeForApproval = async (existingId) => {
    if (!canWrite) return;
    let id = existingId || overtimeForm.id;
    if (!id) {
      toast.error('Save the overtime draft before submitting for approval');
      return;
    }
    const ok = await appConfirm({
      title: 'Submit overtime for approval',
      message: 'Submit this overtime record to Crewing Manager for first-level approval?',
      confirmLabel: 'Submit',
    });
    if (!ok) return;
    setSaving(true);
    try {
      if (!existingId) {
        const savedId = await submitOvertime({ quiet: true });
        if (!savedId) return;
        id = savedId;
      }
      const submitted = await submitPayrollRecord(id);
      toast.success(`Submitted ${submitted?.payrollCode || ''} for approval`);
      setOvertimeForm(emptyOvertime);
      setOvertimeOpen(false);
      await refresh(section);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to submit overtime');
    } finally {
      setSaving(false);
    }
  };

  const vesselOptions = useMemo(() => uniqueSorted([
    ...crewOptions.map(crewVesselName),
    ...lookup.pairs.map((pair) => pair.vessel),
  ]), [crewOptions, lookup.pairs]);

  const rankOptions = useMemo(
    () => ranksFor(crewOptions, lookup.pairs, filters.vessel),
    [crewOptions, lookup.pairs, filters.vessel]
  );

  const crewChoices = useMemo(() => (
    matchingCrew(crewOptions, filters.vessel, filters.rank)
      .slice()
      .sort((a, b) => crewOptionLabel(a).localeCompare(crewOptionLabel(b), undefined, { sensitivity: 'base' }))
  ), [crewOptions, filters.vessel, filters.rank]);

  const detectedCrew = filters.vessel && filters.rank && crewChoices.length === 1 ? crewChoices[0] : null;

  useEffect(() => {
    if (!filters.vessel && !filters.rank) return;
    const nextCrew = resolveCrewFilter(crewOptions, filters.vessel, filters.rank, filters.crew);
    if (nextCrew === filters.crew) return;
    setFilters((prev) => {
      if (prev.vessel !== filters.vessel || prev.rank !== filters.rank) return prev;
      return prev.crew === nextCrew ? prev : { ...prev, crew: nextCrew };
    });
  }, [crewOptions, filters.vessel, filters.rank, filters.crew]);

  const updateFilters = (patch) => {
    setFilters((prev) => (typeof patch === 'function' ? patch(prev) : { ...prev, ...patch }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      search: '', crew: '', vessel: '', rank: '', period: '', currency: '', status: '', kind: '', allottee: '', dateFrom: '', dateTo: '',
    });
    setPage(1);
  };

  const onVesselFilter = (vessel) => {
    updateFilters((prev) => {
      const rank = vessel && ranksFor(crewOptions, lookup.pairs, vessel).some((item) => sameText(item, prev.rank))
        ? prev.rank
        : (vessel ? '' : prev.rank);
      return {
        ...prev,
        vessel,
        rank,
        crew: resolveCrewFilter(crewOptions, vessel, rank, prev.crew),
      };
    });
  };

  const onRankFilter = (rank) => {
    updateFilters((prev) => ({
      ...prev,
      rank,
      crew: resolveCrewFilter(crewOptions, prev.vessel, rank, prev.crew),
    }));
  };

  const renderFilters = (extras = null) => (
    <>
    <style>{`
      .payroll-fbar {
        display: grid !important;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        width: 100%;
        margin: 0 0 12px !important;
      }
      .payroll-fbar > input,
      .payroll-fbar > .co-custom-select,
      .payroll-fbar > .payroll-fbar-clear {
        width: 100% !important;
        min-width: 0 !important;
        max-width: none !important;
        flex: none !important;
      }
      .payroll-fbar > input[type="date"] {
        min-width: 132px !important;
      }
      .payroll-fbar > input,
      .payroll-fbar .co-custom-select-trigger,
      .payroll-fbar > .payroll-fbar-clear > button {
        height: 34px !important;
        min-height: 34px !important;
        box-sizing: border-box;
        font-size: 12px;
        padding: 0 8px !important;
        border-radius: 6px !important;
        border: 1px solid var(--border, #cbd5e1) !important;
        background: var(--card, #fff) !important;
        color: var(--text, #0f172a) !important;
        box-shadow: none !important;
      }
      .payroll-fbar .co-custom-select-trigger,
      .payroll-fbar > .payroll-fbar-clear > button {
        width: 100% !important;
        justify-content: space-between;
      }
      .payroll-fbar .co-custom-select.open .co-custom-select-trigger {
        border-color: var(--accent, var(--brand, #2563eb)) !important;
        border-radius: 6px !important;
      }
      .payroll-fbar .co-custom-select-chevron {
        color: var(--text2, #64748b) !important;
        flex-shrink: 0;
      }
      .payroll-fbar > .payroll-fbar-clear > button {
        justify-content: center;
      }
      .payroll-fbar .co-custom-select-value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: inherit;
      }
      .payroll-subtabs .screen-tabs-row {
        margin: 2px 0 14px !important;
      }
      .payroll-subtabs .screen-tabs .tb {
        padding: 6px 14px !important;
      }
      .co-custom-select-menu.payroll-select-menu.co-theme-light {
        border-color: var(--accent, var(--brand, #2563eb));
        box-shadow: 0 14px 28px rgba(15, 23, 42, 0.15);
      }
      .co-custom-select-menu.payroll-select-menu.co-theme-light .co-custom-select-option:hover {
        background: color-mix(in srgb, var(--accent, var(--brand, #2563eb)) 8%, #ffffff);
        color: #0f172a;
      }
      .co-custom-select-menu.payroll-select-menu.co-theme-light .co-custom-select-option.selected,
      .co-custom-select-menu.payroll-select-menu.co-theme-light .co-custom-select-option.selected:hover {
        background: color-mix(in srgb, var(--accent, var(--brand, #2563eb)) 14%, #ffffff);
        color: #0f172a;
      }
      .co-custom-select-menu.payroll-select-menu.co-theme-light .co-custom-select-option.selected::before {
        background: var(--accent, var(--brand, #2563eb));
      }
      .co-custom-select-menu.payroll-select-menu:not(.co-theme-light) {
        border-color: var(--accent, var(--brand, #2E7D32));
      }
      .co-custom-select-menu.payroll-select-menu:not(.co-theme-light) .co-custom-select-option.selected {
        background: color-mix(in srgb, var(--accent, var(--brand, #2E7D32)) 22%, transparent);
      }
      .co-custom-select-menu.payroll-select-menu:not(.co-theme-light) .co-custom-select-option.selected::before {
        background: var(--brand-light, var(--accent, #66BB6A));
      }
      .co-custom-select-menu.payroll-select-menu {
        scrollbar-color: var(--accent, var(--brand, #2563eb)) transparent;
      }
      .co-custom-select-menu.payroll-select-menu::-webkit-scrollbar {
        width: 8px;
      }
      .co-custom-select-menu.payroll-select-menu::-webkit-scrollbar-track {
        background: transparent;
      }
      .co-custom-select-menu.payroll-select-menu::-webkit-scrollbar-thumb {
        background: color-mix(in srgb, var(--accent, var(--brand, #2563eb)) 75%, transparent);
        border-radius: 6px;
      }
      .co-custom-select-menu.payroll-select-menu::-webkit-scrollbar-thumb:hover {
        background: var(--accent, var(--brand, #2563eb));
      }
      .payroll-select-inline.co-custom-select {
        width: auto !important;
        min-width: 120px !important;
        max-width: 140px !important;
      }
    `}</style>
    <div className="payroll-fbar">
      <input
        style={filterControlStyle()}
        placeholder="Search code"
        list="payroll-code-suggest"
        value={filters.search}
        onChange={(e) => updateFilters({ search: e.target.value })}
      />
      <PayrollSelect
        value={filters.vessel}
        title="Vessel"
        placeholder="All vessels"
        options={[{ value: '', label: 'All vessels' }, ...vesselOptions.map((vessel) => ({ value: vessel, label: vessel }))]}
        onChange={onVesselFilter}
      />
      <PayrollSelect
        value={filters.rank}
        title="Rank"
        placeholder="All ranks"
        options={[{ value: '', label: 'All ranks' }, ...rankOptions.map((rank) => ({ value: rank, label: rank }))]}
        onChange={onRankFilter}
      />
      <PayrollSelect
        value={filters.crew}
        title={detectedCrew ? `Auto-detected ${crewOptionLabel(detectedCrew)}` : 'Crew ID follows vessel and rank'}
        placeholder={filters.vessel && filters.rank ? (crewChoices.length ? 'Crew / ID' : 'No crew match') : 'Crew / ID'}
        options={[
          {
            value: '',
            label: filters.vessel && filters.rank
              ? (crewChoices.length ? 'Crew / ID' : 'No crew match')
              : 'Crew / ID',
          },
          ...(filters.crew && !crewChoices.some((crew) => crewFilterValue(crew) === filters.crew)
            ? [{ value: filters.crew, label: filters.crew }]
            : []),
          ...crewChoices.map((crew) => ({ value: crewFilterValue(crew), label: crewOptionLabel(crew) })),
        ]}
        onChange={(crew) => updateFilters({ crew })}
      />
      <input
        style={filterControlStyle()}
        placeholder="Period"
        list="payroll-period-suggest"
        value={filters.period}
        onChange={(e) => updateFilters({ period: e.target.value })}
      />
      <PayrollSelect
        value={filters.currency}
        title="Currency"
        placeholder="Currency"
        options={[{ value: '', label: 'Currency' }, ...CURRENCIES.map((c) => ({ value: c, label: c }))]}
        onChange={(currency) => updateFilters({ currency })}
      />
      <PayrollSelect
        value={filters.status}
        title="Status"
        placeholder="Status"
        options={[
          { value: '', label: 'Status' },
          ...['draft', 'pending_approval', 'changes_requested', 'approved', 'processed', 'paid', 'rejected', 'cancelled'].map((s) => ({ value: s, label: statusLabel(s) })),
        ]}
        onChange={(status) => updateFilters({ status })}
      />
      {extras}
      <input type="date" style={filterControlStyle()} value={filters.dateFrom} onChange={(e) => updateFilters({ dateFrom: e.target.value })} aria-label="Created from" title="From" />
      <input type="date" style={filterControlStyle()} value={filters.dateTo} onChange={(e) => updateFilters({ dateTo: e.target.value })} aria-label="Created to" title="To" />
      <div className="payroll-fbar-clear">
        <Btn onClick={clearFilters}>Clear</Btn>
      </div>
    </div>
    <datalist id="payroll-code-suggest">
      {lookup.codes.map((code) => <option key={code} value={code} />)}
    </datalist>
    <datalist id="payroll-period-suggest">
      {lookup.periods.map((period) => <option key={period} value={period} />)}
    </datalist>
    </>
  );

  const Pager = () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, fontSize: 13 }}>
      <span>Page {pagination.page} of {Math.max(1, Math.ceil((pagination.total || 0) / (pagination.limit || pageSize)))} · {pagination.total || 0} records</span>
      <PayrollSelect
        compact
        value={String(pageSize)}
        placeholder={`${pageSize} / page`}
        options={[10, 20, 50, 100].map((n) => ({ value: String(n), label: `${n} / page` }))}
        onChange={(next) => { setPageSize(Number(next)); setPage(1); }}
      />
      <Btn disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</Btn>
      <Btn disabled={page * pageSize >= (pagination.total || 0)} onClick={() => setPage((p) => p + 1)}>Next</Btn>
    </div>
  );

  const flattenedAllotments = (Array.isArray(allotments) ? allotments : []).flatMap((row) => {
    const lines = row.allotmentLines?.length
      ? row.allotmentLines
      : (Number(row.allotmentAmount) > 0 ? [{ allotteeName: row.allottee, bankName: row.allotteeBank, amount: row.allotmentAmount, currency: row.currency }] : []);
    if (!lines.length) return [];
    return lines.map((line, i) => ({ ...row, line, key: `${row.id}-${i}` }));
  });

  const closeEntryModal = useCallback(() => setEntryOpen(false), []);
  const closeOvertimeModal = useCallback(() => setOvertimeOpen(false), []);

  const openEntryForm = () => {
    if (!entryForm.id) {
      const draft = latestOpenDraft(records);
      if (draft) {
        loadDraftIntoForm(draft);
        return;
      }
    }
    setEntryOpen(true);
  };

  const openOvertimeForm = () => {
    if (!overtimeForm.id) {
      const draft = latestOpenDraft(overtime, ['draft', 'pending', 'changes_requested']);
      if (draft) {
        setOvertimeForm({
          id: draft.payrollId || draft.id || '',
          crewMember: draft.crewMember || '',
          crewMemberId: draft.crewMemberId || draft.crew || '',
          crewRank: draft.crewRank || '',
          vesselName: draft.vesselName || '',
          period: monthOf(draft.period),
          overtimeHours: draft.overtimeHours ?? '',
          overtimeRate: draft.overtimeRate ?? '',
          notes: draft.notes || '',
        });
      }
    }
    setOvertimeOpen(true);
  };

  return (
    <div className={embedded ? '' : 'screen active'} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <style>{`
        .co-modal-overlay .payroll-form .form-row {
          display: grid !important;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px 16px;
          margin-bottom: 16px;
        }
        .co-modal-overlay .payroll-form .form-row > .fi {
          flex: none !important;
          min-width: 0 !important;
          width: auto !important;
        }
        .co-modal-overlay .payroll-form .fi input,
        .co-modal-overlay .payroll-form .fi textarea,
        .co-modal-overlay .payroll-form .co-custom-select-trigger {
          width: 100%;
          min-height: 38px;
          height: 38px;
          box-sizing: border-box;
        }
        .co-modal-overlay .payroll-form .fi textarea {
          height: 76px;
          min-height: 76px;
          padding-top: 8px;
          resize: vertical;
        }
        .co-modal-overlay .payroll-form .payroll-span-2 { grid-column: span 2; }
        .co-modal-overlay .payroll-form input[readonly] {
          background: #f8fafc !important;
          color: #334155 !important;
          cursor: default;
        }
        .co-modal-overlay .payroll-form .payroll-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 6px 0 10px;
        }
        .co-modal-overlay .payroll-form .payroll-section .co-modal-section-title { margin: 0; }
        .co-modal-overlay .payroll-form .payroll-line {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr) minmax(0, 0.8fr) minmax(0, 1.3fr) auto;
          gap: 8px;
          align-items: end;
          margin-bottom: 8px;
        }
        .co-modal-overlay .payroll-form .payroll-line-allot {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 1fr) minmax(0, 0.8fr) minmax(0, 0.7fr) minmax(0, 1fr) auto;
        }
        .co-modal-overlay .payroll-form .payroll-totals {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 18px;
          margin-top: 8px;
          padding: 10px 12px;
          border-radius: 8px;
          background: #f8fafc;
          font-size: 13px;
        }
        @media (max-width: 900px) {
          .co-modal-overlay .payroll-form .form-row,
          .co-modal-overlay .payroll-form .payroll-line,
          .co-modal-overlay .payroll-form .payroll-line-allot {
            grid-template-columns: 1fr 1fr;
          }
          .co-modal-overlay .payroll-form .payroll-span-2 { grid-column: span 2; }
        }
      `}</style>
      {!embedded ? (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      ) : null}

      <ScreenTabs tabs={sections} current={section} onChange={setSection} actions={<LiveSocketBadge compact />} />

      {loadError && !data ? (
        <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span style={{ color: '#dc2626' }}>{loadError}</span>
          <Btn onClick={() => refresh(section)}>Retry</Btn>
        </div>
      ) : null}

      <>
          {(section === 'overview' || section === 'wages') && (
            <div className="card">
              <div className="ch">
                <h3>Wage Overview</h3>
                {canWrite ? <Btn tone="p" icon="fa-plus" onClick={openEntryForm}>New entry</Btn> : null}
              </div>
              <PortalKpiRow columns={4}>
                <Stat name="Monthly Payroll" value={money(stats.monthlyPayroll)} />
                <Stat name="Total Allotments" value={money(stats.allotmentTotal)} />
                <Stat name="Overtime Cost" value={money(stats.overtimeCost)} />
                <Stat
                  name="Budget Variance %"
                  value={`${stats.variancePct || 0}%`}
                  color={Number(stats.variancePct) > 0 ? '#dc2626' : '#16a34a'}
                />
              </PortalKpiRow>
              {renderFilters()}
              <Table
                columns={['Code', 'Crew', 'Rank', 'Vessel', 'Period', 'Gross', 'Deductions', 'Net', 'Status', 'Actions']}
                rows={records.map((row) => ({
                  key: row.id,
                  cells: [
                    row.payrollCode || '—',
                    row.crewMember || '—',
                    row.crewRank || '—',
                    row.vesselName || '—',
                    row.period || '—',
                    money(row.gross, row.currency),
                    money(row.deductions, row.currency),
                    money(row.net, row.currency),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                    <div key="act" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {canWrite && (row.status === 'draft' || row.status === 'changes_requested') ? (
                        <ActionBtn icon="fa-pen-to-square" onClick={() => loadDraftIntoForm(row)}>Open</ActionBtn>
                      ) : null}
                      {allowProcess && row.status === 'approved' ? (
                        <ActionBtn tone="green" icon="fa-circle-check" onClick={() => lifecycleAction(row, 'process')}>Mark as Processed</ActionBtn>
                      ) : null}
                      {allowProcess && row.status === 'processed' ? (
                        <ActionBtn tone="teal" icon="fa-money-check-dollar" onClick={() => lifecycleAction(row, 'paid')}>Mark as Paid</ActionBtn>
                      ) : null}
                    </div>,
                  ],
                }))}
                empty="No wage records"
              />
              <Pager />
            </div>
          )}

          {section === 'allotments' && (
            <div className="card">
              <div className="ch">
                <h3>Process Allotment</h3>
                {canWrite ? <Btn tone="p" icon="fa-plus" onClick={openEntryForm}>New entry</Btn> : null}
              </div>
              {renderFilters(
                <input style={filterControlStyle()} placeholder="Allottee" value={filters.allottee} onChange={(e) => updateFilters({ allottee: e.target.value })} />
              )}
              <Table
                columns={['Crew', 'Rank', 'Vessel', 'Period', 'Monthly', 'Allottee', 'Bank', 'Currency', 'Status']}
                rows={flattenedAllotments.map((row) => ({
                  key: row.key,
                  cells: [
                    row.crewMember || '—',
                    row.crewRank || '—',
                    row.vesselName || '—',
                    row.period || '—',
                    money(row.line.amount, row.line.currency || row.currency),
                    row.line.allotteeName || row.allottee || '—',
                    row.line.bankName || row.allotteeBank || '—',
                    row.line.currency || row.currency || 'USD',
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No allotments"
              />
            </div>
          )}

          {section === 'finance' && <WageSheetsToFinance />}

          {section === 'overtime-write' && (
            <div className="card">
              <div className="ch">
                <h3>Overtime Records</h3>
                {canWrite ? <Btn tone="p" icon="fa-plus" onClick={openOvertimeForm}>Add overtime</Btn> : null}
              </div>
              {renderFilters()}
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

          {section === 'history' && (
            <div className="card">
              <div className="ch">
                <h3>{historyIsOvertime ? 'Overtime History' : 'Payroll History'}</h3>
                {canWrite ? (
                  historyIsOvertime
                    ? <Btn tone="p" icon="fa-plus" onClick={openOvertimeForm}>Add overtime</Btn>
                    : <Btn tone="p" icon="fa-plus" onClick={openEntryForm}>New entry</Btn>
                ) : null}
              </div>
              <div className="payroll-subtabs">
                <ScreenTabs
                  size="sm"
                  tabs={[
                    { id: 'payroll', label: 'Payroll' },
                    { id: 'overtime', label: 'Overtime' },
                  ]}
                  current={historySub}
                  onChange={setHistorySub}
                />
              </div>
              {renderFilters()}
              <Table
                columns={['Code', 'Crew', 'Vessel', 'Period', 'Kind', 'Net', 'Status', 'Approval', 'Updated At']}
                rows={historyRows.map((row) => ({
                  key: row.id,
                  cells: [
                    row.payrollCode || '—',
                    row.crewMember || '—',
                    row.vesselName || '—',
                    row.period || '—',
                    row.kind || '—',
                    money(row.net, row.currency),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                    approvalHistoryLabel(row),
                    row.updatedAt ? new Date(row.updatedAt).toLocaleString() : '—',
                  ],
                }))}
                empty={historyIsOvertime ? 'No overtime history' : 'No payroll history'}
              />
            </div>
          )}

        </>

      {canWrite ? (
        <>
          <FormModal
            open={overtimeOpen}
            title={overtimeForm.id ? 'Edit overtime' : 'Add overtime'}
            onClose={closeOvertimeModal}
            footer={(
              <>
                <button type="button" className="tbtn" onClick={closeOvertimeModal}>
                  <i className="fa-solid fa-xmark" aria-hidden="true" /> Cancel
                </button>
                <button type="button" className="tbtn pri" disabled={saving || !overtimeForm.id} onClick={() => submitOvertimeForApproval()}>
                  <i className="fa-solid fa-paper-plane" aria-hidden="true" /> Submit for Approval
                </button>
                <button type="button" className="tbtn tbtn-primary" disabled={saving} onClick={() => submitOvertime()}>
                  <i className="fa-solid fa-floppy-disk" aria-hidden="true" /> {saving ? 'Saving…' : 'Save Draft'}
                </button>
              </>
            )}
          >
            <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginBottom: 14 }}>
              {overtimeForm.id
                ? 'This draft stays in the form until you submit it for approval.'
                : 'Save a draft first. It stays in this form until you submit it for approval.'}
            </p>
            <div className="form-row">
              <Field label="Vessel">
                <PayrollSelect
                  value={overtimeForm.vesselName}
                  placeholder="Select vessel"
                  options={[{ value: '', label: 'Select vessel' }, ...vesselOptions.map((vessel) => ({ value: vessel, label: vessel }))]}
                  onChange={(vessel) => {
                    setOvertimeForm((prev) => {
                      const rank = vessel && ranksFor(crewOptions, lookup.pairs, vessel).some((item) => sameText(item, prev.crewRank))
                        ? prev.crewRank
                        : (vessel ? '' : prev.crewRank);
                      const crewMember = resolveCrewFilter(crewOptions, vessel, rank, prev.crewMember);
                      const crew = crewOptions.find((item) => crewFilterValue(item) === crewMember);
                      return {
                        ...prev,
                        vesselName: vessel,
                        crewRank: rank,
                        crewMember,
                        crewMemberId: crew ? String(crew._id || crew.id || '') : '',
                      };
                    });
                  }}
                />
              </Field>
              <Field label="Rank">
                <PayrollSelect
                  value={overtimeForm.crewRank}
                  placeholder="Select rank"
                  options={[
                    { value: '', label: 'Select rank' },
                    ...ranksFor(crewOptions, lookup.pairs, overtimeForm.vesselName).map((rank) => ({ value: rank, label: rank })),
                  ]}
                  onChange={(rank) => {
                    setOvertimeForm((prev) => {
                      const crewMember = resolveCrewFilter(crewOptions, prev.vesselName, rank, prev.crewMember);
                      const crew = crewOptions.find((item) => crewFilterValue(item) === crewMember);
                      return {
                        ...prev,
                        crewRank: rank,
                        crewMember,
                        crewMemberId: crew ? String(crew._id || crew.id || '') : '',
                      };
                    });
                  }}
                />
              </Field>
              <Field label="Crew Member" required>
                <PayrollSelect
                  value={overtimeForm.crewMember}
                  placeholder="Crew / ID"
                  options={[
                    { value: '', label: 'Crew / ID' },
                    ...matchingCrew(crewOptions, overtimeForm.vesselName, overtimeForm.crewRank).map((crew) => ({
                      value: crewFilterValue(crew),
                      label: crewOptionLabel(crew),
                    })),
                  ]}
                  onChange={(name) => {
                    const crew = crewOptions.find((item) => crewFilterValue(item) === name);
                    setOvertimeForm((prev) => ({
                      ...prev,
                      crewMember: name,
                      crewMemberId: crew ? String(crew._id || crew.id || '') : '',
                      crewRank: crew?.rank || prev.crewRank,
                      vesselName: crew ? (crewVesselName(crew) || prev.vesselName) : prev.vesselName,
                    }));
                  }}
                />
              </Field>
              <Field label="Period">
                <input type="month" value={overtimeForm.period} onChange={(e) => setOvertimeForm((p) => ({ ...p, period: e.target.value }))} />
              </Field>
              <Field label="OT Hours">
                <input type="number" min="0" step="0.01" value={overtimeForm.overtimeHours} onChange={(e) => setOvertimeForm((p) => ({ ...p, overtimeHours: e.target.value }))} />
              </Field>
              <Field label="OT Rate">
                <input type="number" min="0" step="0.01" value={overtimeForm.overtimeRate} onChange={(e) => setOvertimeForm((p) => ({ ...p, overtimeRate: e.target.value }))} />
              </Field>
              <Field label="OT Amount">
                <input readOnly value={money(num(overtimeForm.overtimeHours) * num(overtimeForm.overtimeRate), 'USD')} />
              </Field>
              <Field label="Notes">
                <input value={overtimeForm.notes} onChange={(e) => setOvertimeForm((p) => ({ ...p, notes: e.target.value }))} />
              </Field>
            </div>
          </FormModal>

          <FormModal
            open={entryOpen}
            title={entryForm.id ? 'Edit payroll entry' : 'Create payroll entry'}
            onClose={closeEntryModal}
            wide
            footer={(
              <>
                <button type="button" className="tbtn" onClick={closeEntryModal}>
                  <i className="fa-solid fa-xmark" aria-hidden="true" /> Cancel
                </button>
                <button type="button" className="tbtn pri" disabled={saving || !entryForm.id} onClick={submitForApproval}>
                  <i className="fa-solid fa-paper-plane" aria-hidden="true" /> Submit for Approval
                </button>
                <button type="submit" form="payroll-entry-form" className="tbtn tbtn-primary" disabled={saving}>
                  <i className="fa-solid fa-floppy-disk" aria-hidden="true" /> {saving ? 'Saving…' : 'Save Draft'}
                </button>
              </>
            )}
          >
            <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginBottom: 14 }}>
              Save a draft first, then submit the same record for Crewing Manager → HR Director approval.
              {entryForm.id ? ` Current payrollId: ${entryForm.id}` : ''}
            </p>
            <form id="payroll-entry-form" className="payroll-form" onSubmit={(e) => { e.preventDefault(); saveDraft(); }}>
              <div className="form-row">
                <Field label="Vessel">
                  <PayrollSelect
                    value={entryForm.vesselName}
                    placeholder="Select vessel"
                    title="Vessel"
                    options={[
                      { value: '', label: 'Select vessel' },
                      ...uniqueSorted([entryForm.vesselName, ...vesselOptions]).map((vessel) => ({ value: vessel, label: vessel })),
                    ]}
                    onChange={onEntryVessel}
                  />
                </Field>
                <Field label="Rank">
                  <PayrollSelect
                    value={entryForm.crewRank}
                    placeholder="Select rank"
                    title="Rank"
                    options={[
                      { value: '', label: 'Select rank' },
                      ...ranksFor(crewOptions, lookup.pairs, entryForm.vesselName).map((rank) => ({ value: rank, label: rank })),
                    ]}
                    onChange={onEntryRank}
                  />
                </Field>
                <Field label="Crew Member" required error={fieldErrors.crewMemberId}>
                  <PayrollSelect
                    value={entryForm.crewMemberId}
                    placeholder="Crew / ID"
                    options={[
                      { value: '', label: entryForm.vesselName ? 'Crew on this vessel' : 'Select crew' },
                      ...matchingCrew(crewOptions, entryForm.vesselName, entryForm.crewRank).map((crew) => ({
                        value: String(crew._id || crew.id),
                        label: crewOptionLabel(crew),
                      })),
                    ]}
                    onChange={applyCrew}
                  />
                </Field>
                <Field label="Crew ID">
                  <input
                    readOnly
                    value={(crewOptions.find((crew) => String(crew._id || crew.id) === String(entryForm.crewMemberId))?.crewCode)
                      || (crewOptions.find((crew) => String(crew._id || crew.id) === String(entryForm.crewMemberId))?.crewId)
                      || ''}
                    placeholder="Auto-filled from vessel"
                    title="Crew ID is detected from the selected vessel and rank"
                  />
                </Field>
                <Field label="Payroll Period" required error={fieldErrors.period}>
                  <input type="month" value={entryForm.period} onChange={(e) => setEntryForm((p) => ({ ...p, period: e.target.value }))} required />
                </Field>
                <Field label="Currency" required error={fieldErrors.currency}>
                  <PayrollSelect
                    value={entryForm.currency}
                    placeholder="Currency"
                    options={CURRENCIES.map((c) => ({ value: c, label: c }))}
                    onChange={(currency) => setEntryForm((p) => ({ ...p, currency }))}
                  />
                </Field>
                <Field label="Gross Amount" required error={fieldErrors.grossAmount}>
                  <input type="number" min="0" step="0.01" value={entryForm.grossAmount} onChange={(e) => setEntryForm((p) => ({ ...p, grossAmount: e.target.value }))} required />
                </Field>
                <Field label="Basic Wage">
                  <input type="number" min="0" step="0.01" value={entryForm.basicWage} onChange={(e) => setEntryForm((p) => ({ ...p, basicWage: e.target.value }))} />
                </Field>
                <Field label="Allowances">
                  <input type="number" min="0" step="0.01" value={entryForm.allowances} onChange={(e) => setEntryForm((p) => ({ ...p, allowances: e.target.value }))} />
                </Field>
                <Field label="Overtime Amount">
                  <input type="number" min="0" step="0.01" value={entryForm.overtimeAmount} onChange={(e) => setEntryForm((p) => ({ ...p, overtimeAmount: e.target.value }))} />
                </Field>
                <Field label="Budget Amount">
                  <input type="number" min="0" step="0.01" value={entryForm.budgetAmount} onChange={(e) => setEntryForm((p) => ({ ...p, budgetAmount: e.target.value }))} />
                </Field>
                <Field label="Remarks" className="payroll-span-2">
                  <textarea rows={2} value={entryForm.notes} onChange={(e) => setEntryForm((p) => ({ ...p, notes: e.target.value }))} />
                </Field>
              </div>

              <div className="payroll-section">
                <div className="co-modal-section-title">Deductions</div>
                <Btn onClick={() => setEntryForm((p) => ({ ...p, deductionLines: [...p.deductionLines, emptyDeduction()] }))}>Add Deduction</Btn>
              </div>
              <datalist id="payroll-deduction-types"><option value={CASH_ADVANCE} /><option value={CARRIED_OVER} /></datalist>
              {entryForm.deductionLines.map((line, i) => (
                <div key={`d-${i}`} className="payroll-line">
                  <div className="fi"><input placeholder="Deduction Type" list="payroll-deduction-types" value={line.type} onChange={(e) => setEntryForm((p) => { const next = [...p.deductionLines]; next[i] = { ...next[i], type: e.target.value }; return { ...p, deductionLines: next }; })} /></div>
                  <div className="fi"><input placeholder="Description" value={line.description} onChange={(e) => setEntryForm((p) => { const next = [...p.deductionLines]; next[i] = { ...next[i], description: e.target.value }; return { ...p, deductionLines: next }; })} /></div>
                  <div className="fi"><input type="number" min="0" step="0.01" placeholder="Amount" value={line.amount} onChange={(e) => setEntryForm((p) => { const next = [...p.deductionLines]; next[i] = { ...next[i], amount: e.target.value }; return { ...p, deductionLines: next }; })} /></div>
                  <div className="fi"><input placeholder="Reference / remarks" value={line.remarks} onChange={(e) => setEntryForm((p) => { const next = [...p.deductionLines]; next[i] = { ...next[i], remarks: e.target.value }; return { ...p, deductionLines: next }; })} /></div>
                  <div style={{ alignSelf: 'flex-end' }}><Btn tone="d" onClick={() => setEntryForm((p) => ({ ...p, deductionLines: p.deductionLines.filter((_, idx) => idx !== i) }))}>Remove</Btn></div>
                </div>
              ))}

              <div className="payroll-section">
                <div className="co-modal-section-title">Allotments</div>
                <Btn onClick={() => setEntryForm((p) => ({ ...p, allotmentLines: [...p.allotmentLines, emptyAllotment()] }))}>Add Allotment</Btn>
              </div>
              {entryForm.allotmentLines.map((line, i) => (
                <div key={`a-${i}`} className="payroll-line payroll-line-allot">
                  <div className="fi"><input placeholder="Allottee Name" value={line.allotteeName} onChange={(e) => setEntryForm((p) => { const next = [...p.allotmentLines]; next[i] = { ...next[i], allotteeName: e.target.value }; return { ...p, allotmentLines: next }; })} /></div>
                  <div className="fi"><input placeholder="Relationship / Beneficiary" value={line.relationship} onChange={(e) => setEntryForm((p) => { const next = [...p.allotmentLines]; next[i] = { ...next[i], relationship: e.target.value }; return { ...p, allotmentLines: next }; })} /></div>
                  <div className="fi"><input placeholder="Bank Name" value={line.bankName} onChange={(e) => setEntryForm((p) => { const next = [...p.allotmentLines]; next[i] = { ...next[i], bankName: e.target.value }; return { ...p, allotmentLines: next }; })} /></div>
                  <div className="fi"><input type="number" min="0" step="0.01" placeholder="Allotment Amount" value={line.amount} onChange={(e) => setEntryForm((p) => { const next = [...p.allotmentLines]; next[i] = { ...next[i], amount: e.target.value }; return { ...p, allotmentLines: next }; })} /></div>
                  <div className="fi">
                    <PayrollSelect
                      value={line.currency}
                      placeholder="Currency"
                      options={CURRENCIES.map((c) => ({ value: c, label: c }))}
                      onChange={(currency) => setEntryForm((p) => { const next = [...p.allotmentLines]; next[i] = { ...next[i], currency }; return { ...p, allotmentLines: next }; })}
                    />
                  </div>
                  <div className="fi"><input placeholder="Remarks" value={line.remarks} onChange={(e) => setEntryForm((p) => { const next = [...p.allotmentLines]; next[i] = { ...next[i], remarks: e.target.value }; return { ...p, allotmentLines: next }; })} /></div>
                  <div style={{ alignSelf: 'flex-end' }}><Btn tone="d" onClick={() => setEntryForm((p) => ({ ...p, allotmentLines: p.allotmentLines.filter((_, idx) => idx !== i) }))}>Remove</Btn></div>
                </div>
              ))}

              <div className="payroll-totals">
                <span>Total Deductions: <strong>{money(totalDeductions, entryForm.currency)}</strong></span>
                <span>Total Allotments: <strong>{money(totalAllotments, entryForm.currency)}</strong></span>
                <span>Gross: <strong>{money(grossPreview, entryForm.currency)}</strong></span>
                <span>Net (Gross − Deductions): <strong>{money(netPreview, entryForm.currency)}</strong></span>
                <span>Overtime: <strong>{money(num(entryForm.overtimeAmount), entryForm.currency)}</strong></span>
              </div>
            </form>
          </FormModal>
        </>
      ) : null}
    </div>
  );
}
