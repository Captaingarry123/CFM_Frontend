/**
 * Pure rules of the management screens: words for codes, what a form still needs,
 * and how long a vessel stood still. The server checks everything again.
 */

export const REPORT_STATUS = {
  missing: 'Missing',
  returned: 'Returned to sender',
  nobody: 'Nobody in this position',
  due: 'Not due yet',
  'in-review': 'Sent, not accepted yet',
  received: 'Received',
};
const STATUS_ORDER = Object.keys(REPORT_STATUS);

export const RATINGS = [
  { value: 'on-track', label: 'On track' },
  { value: 'needs-attention', label: 'Needs attention' },
  { value: 'critical', label: 'Critical' },
];

export const SPENDING_KINDS = [
  { value: 'repair', label: 'Repair' },
  { value: 'dry-docking', label: 'Dry-docking' },
  { value: 'capex', label: 'Investment (CAPEX)' },
  { value: 'over-budget', label: 'Running costs over budget' },
  { value: 'service-contract', label: 'Service contract' },
  { value: 'other', label: 'Other' },
];

export const EVENT_TYPES = [
  { value: 'off-hire', label: 'Off-hire' },
  { value: 'delay', label: 'Delay, still on hire' },
];

export const CAUSES = [
  { value: 'machinery-breakdown', label: 'Machinery breakdown' },
  { value: 'hull-damage', label: 'Hull damage' },
  { value: 'dry-docking', label: 'Dry-docking' },
  { value: 'crew-shortage', label: 'Crew shortage' },
  { value: 'psc-detention', label: 'Port State Control detention' },
  { value: 'arrest', label: 'Arrest' },
  { value: 'accident', label: 'Accident' },
  { value: 'weather', label: 'Weather' },
  { value: 'port-congestion', label: 'Port congestion' },
  { value: 'cargo', label: 'Cargo' },
  { value: 'other', label: 'Other' },
];

export const labelOf = (options, value) => options.find((o) => o.value === value)?.label || value || '—';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-11" as "November 2026", "2026-W51" as "Week 51, 2026", "2026-Q4" as "Quarter 4, 2026". */
export function periodText(period = '') {
  const [year, part = ''] = period.split('-');
  if (part.startsWith('W')) return `Week ${Number(part.slice(1))}, ${year}`;
  if (part.startsWith('Q')) return `Quarter ${part.slice(1)}, ${year}`;
  return MONTHS[Number(part) - 1] ? `${MONTHS[Number(part) - 1]} ${year}` : period;
}

export const REPORT_VIEWS = [
  { id: 'send', label: 'I send' },
  { id: 'review', label: 'Sent to me' },
  { id: 'copy', label: 'Copies for me' },
  { id: 'overview', label: 'Other reports' },
];

/** The lists this person has, each with the reports that need attention first. */
export function reportViews(items = []) {
  const byStatus = (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || a.title.localeCompare(b.title);
  return REPORT_VIEWS
    .map((v) => ({ ...v, rows: items.filter((i) => i.relation === v.id).sort(byStatus) }))
    .filter((v) => v.rows.length);
}

export const countOf = (rows, status) => rows.filter((r) => r.status === status).length;

const HOUR = 3600000;
/** Hours from the stop until back in service, or until now while the vessel still stands. */
export function hoursStopped(record, now = Date.now()) {
  const start = new Date(record.data?.startedAt).getTime();
  const end = record.data?.endedAt ? new Date(record.data.endedAt).getTime() : now;
  return Number.isFinite(start) && end > start ? (end - start) / HOUR : 0;
}

export function durationText(hours) {
  const whole = Math.round(hours);
  const days = Math.floor(whole / 24);
  return days ? `${days} d ${whole % 24} h` : `${whole} h`;
}

export const amountText = (data = {}) =>
  data.amount === undefined ? '—' : `${data.currency} ${Number(data.amount).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

/** null is an answer; a request from before the question has none. */
export const supplierText = (data = {}) => (data.supplier === null ? 'Not chosen yet' : data.supplier);

/** One sum for each currency: different currencies are never added up. */
export function totalText(records) {
  const sums = {};
  records.forEach(({ data }) => { sums[data.currency] = (sums[data.currency] || 0) + Number(data.amount || 0); });
  return Object.entries(sums).map(([currency, amount]) => amountText({ currency, amount })).join(' + ') || '—';
}

const filled = (v, min = 2) => String(v ?? '').trim().length >= min;
/** Only what was filled in, trimmed. */
const clean = (values) =>
  Object.fromEntries(Object.entries(values).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]).filter(([, v]) => v !== '' && v !== undefined));

/** What is missing before a form can be sent, in the words of its labels; empty when it is ready. */
export function reportProblems(v) {
  return [
    !v.period && 'Period',
    !v.rating && 'Overall',
    !filled(v.headline) && 'Main message',
    v.rating && v.rating !== 'on-track' && !filled(v.problems) && 'Problems',
  ].filter(Boolean);
}

export function reportBody(report, v) {
  const figures = Object.fromEntries(
    report.figures.map((f) => [f.key, String(v.figures?.[f.key] ?? '').trim()]).map(([k, s]) => [k, s === '' ? null : Number(s)])
  );
  const { figures: _typed, ...rest } = v;
  return {
    workflow: 'DRP',
    title: `${report.title}: ${periodText(v.period)}`,
    data: { ...clean(rest), reportKey: report.reportKey, figures },
  };
}

export function spendingProblems(v) {
  return [
    !filled(v.title, 3) && 'What is it for',
    !v.kind && 'Kind',
    v.supplier === undefined && 'Supplier, or Not chosen yet',
    !(Number(v.amount) > 0) && 'Amount',
    !/^[A-Za-z]{3}$/.test(String(v.currency || '').trim()) && 'Currency',
    typeof v.inBudget !== 'boolean' && 'In the budget',
    !filled(v.reason) && 'Why it is needed',
    !filled(v.ifNotApproved) && 'What happens without it',
    v.similar && !filled(v.separateReason, 5) && 'Why it is a separate purchase',
  ].filter(Boolean);
}

/** The server found similar requests that are only together above a limit. { similar } for the form, or null for any other error. */
export function splitQuestion(error) {
  const body = error?.response?.data;
  return body?.error === 'possible_split' ? { similar: body.details } : null;
}

/** `supplier` is an entry of the supplier list, or null for not chosen yet. */
export function spendingBody({ title, vesselId, supplier, similar: _shown, ...v }) {
  return {
    workflow: 'MAR',
    title: title.trim(),
    ...(vesselId ? { vesselId } : {}),
    data: { ...clean(v), supplierId: supplier ? supplier.id : null, amount: Number(v.amount) },
  };
}

export function offHireProblems(v, now = Date.now()) {
  const start = new Date(v.startedAt).getTime();
  return [
    !v.vesselId && 'Vessel',
    !v.eventType && 'Type',
    !v.cause && 'Cause',
    !v.startedAt && 'Stopped at',
    start > now && 'Stopped at (cannot be in the future)',
    !filled(v.place) && 'Place',
    !filled(v.description) && 'What happened',
    typeof v.charterersInformed !== 'boolean' && 'Charterers informed',
  ].filter(Boolean);
}

export function offHireBody({ vesselId, ...v }) {
  return {
    workflow: 'OFH',
    title: `${labelOf(EVENT_TYPES, v.eventType).split(',')[0]}: ${labelOf(CAUSES, v.cause).toLowerCase()}`,
    vesselId,
    data: { ...clean(v), startedAt: new Date(v.startedAt).toISOString() },
  };
}
