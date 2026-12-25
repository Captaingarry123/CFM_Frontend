import { getJobType } from '../utils/planUtils';

/** Small pure rules of the PMS with real records, kept apart so they can be tested without rendering. */

export const DEPARTMENTS = [
  ['engine', 'Engine'], ['elec', 'Electrical'], ['deck', 'Deck'], ['bridge', 'Bridge'], ['catering', 'Catering'], ['shared', 'Shared'],
];
export const departmentName = (id) => DEPARTMENTS.find(([key]) => key === id)?.[1] || id;

/** How a job stands: what to call it, and the colour class of TechDexPms.css. */
export const STATES = {
  overdue: ['Overdue', 'st-overdue'],
  due: ['Due soon', 'st-due'],
  awaiting_verification: ['To be verified', 'st-partial'],
  postponed: ['Postponed', 'st-deferred'],
  scheduled: ['Scheduled', 'st-scheduled'],
  done: ['Done', 'st-done'],
  cancelled: ['Cancelled', 'st-closed'],
};
export const PRIORITIES = [['A', 'A, critical'], ['B', 'B, essential'], ['C', 'C, routine']];
export const RESULTS = [
  ['good', 'Done, in good order'],
  ['remarks', 'Done, with remarks'],
  ['defect', 'Done, but a defect was found'],
];

/** The type names of the existing screens (data/types.js), from the interval of the plan. */
export function jobType({ kind, interval }) {
  if (kind === 'corrective') return 'corrective';
  const { count, unit, hours } = interval;
  if (!count) return getJobType({ intType: 'hours', intVal: hours });
  return getJobType({ intType: 'calendar', intVal: unit === 'years' ? count * 12 : count, calUnit: unit === 'years' ? 'months' : unit });
}
export const CRITICALITY = { A: 'critical', B: 'high', C: 'medium' };

export const SEVERITIES = [['critical', 'Critical'], ['high', 'High'], ['medium', 'Medium'], ['low', 'Low']];
export const PRIORITY_OF = { critical: 'A', high: 'B', medium: 'C', low: 'C' };
/** What happens to the job at close-out, in the words of the existing window. */
export const DISPOSITIONS = [['close', 'Close job — completed'], ['partial', 'Partial close — incomplete, escalate'], ['defer', 'Defer to DMO — carry forward to Dry Dock']];

/** What the Daily Reading window can record. Running hours drive the jobs; the others are kept as read. */
export const READINGS = [
  ['runhours', 'Running hours', 'hrs'], ['temperature', 'Temperature', '°C'], ['pressure', 'Pressure', 'bar'], ['fuel', 'Fuel consumption', 'L/day'], ['oil', 'Oil consumption', 'L/day'],
];

const pad = (n) => String(n).padStart(2, '0');
/** Today where the ship is, not in Greenwich. */
export const today = (now = new Date()) => `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
export function addDays(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  return today(new Date(y, m - 1, d + days));
}
/** "2026-12-25" as a date in the reader's own style. */
export function dayText(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}
export const hoursText = (hours) => (hours === null || hours === undefined ? '—' : `${Number(hours).toLocaleString()} h`);

export function intervalText({ everyCount: count, everyUnit: unit, everyHours: hours } = {}) {
  return [count ? `${count} ${count === 1 ? unit.slice(0, -1) : unit}` : '', hours ? `${hours.toLocaleString()} h` : ''].filter(Boolean).join(' or ') || '—';
}

/** When a job is due. By hours: also how many are left, and the day that is likely to be. */
export function dueLines(job) {
  const lines = [];
  if (job.dueOn) lines.push(dayText(job.dueOn));
  if (job.dueHours !== null) {
    const left = job.hoursLeft === null ? 'no reading' : job.hoursLeft > 0 ? `${job.hoursLeft.toLocaleString()} h left` : `${Math.abs(job.hoursLeft).toLocaleString()} h over`;
    lines.push(`${hoursText(job.dueHours)}, ${left}`);
    if (job.expectedOn && job.expectedOn !== job.dueOn && job.state !== 'overdue') lines.push(`about ${dayText(job.expectedOn)}`);
  }
  return lines;
}

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * Puts the ship's own equipment into the catalogue tree. An item of the catalogue
 * itself needs nothing; 601.01.2 is a unit under item 601.01; anything else is a new
 * item in its group. Returns the extra rows and, for each item code, its units.
 */
export function placeEquipment(catalogue, equipment) {
  const names = new Map();
  catalogue.forEach(([level, code, , name]) => {
    if (level === 'I') names.set(code, [...(names.get(code) || []), name]);
  });
  const rows = [];
  const unitsOf = {};
  equipment.filter((e) => e.status === 'active').forEach((e) => {
    if (names.get(e.code)?.some((name) => same(name, e.name))) return;
    const parent = e.code.split('.').slice(0, 2).join('.');
    if (parent !== e.code && (names.has(parent) || equipment.some((x) => x.code === parent))) (unitsOf[parent] = unitsOf[parent] || []).push(e);
    else rows.push(['I', e.code, '', e.name, '']);
  });
  return { rows, unitsOf };
}

/** The next free number under a sub-group ("601") or an item ("601.01"). */
export function nextCode(parent, codes) {
  const depth = parent.split('.').length;
  const used = codes.filter((c) => c.startsWith(`${parent}.`) && c.split('.').length === depth + 1).map((c) => parseInt(c.split('.')[depth], 10)).filter(Number.isFinite);
  return parent ? `${parent}.${pad(Math.max(0, ...used) + 1)}` : '';
}

/** What is chosen in the tree, as the server wants it: a piece of equipment of the ship, or a catalogue item it does not use yet. */
export function equipmentOf(selected, equipment) {
  if (!selected) return null;
  const own = equipment.find((e) => e.code === selected.code && same(e.name, selected.name));
  if (own) return { ref: { id: own.id }, own, label: `${own.code} ${own.name}` };
  return selected.level === 'I' ? { ref: { code: selected.code, name: selected.name }, own: null, label: `${selected.code} ${selected.name}` } : null;
}

/** Body of a form: numbers as numbers, empty answers left out or sent as null. */
export const numberOrNull = (text) => (String(text ?? '').trim() === '' ? null : Number(text));
export const filled = (body) => Object.fromEntries(Object.entries(body).filter(([, v]) => v !== '' && v !== null && v !== undefined));

export function planBody(v) {
  return {
    taskCode: v.taskCode.trim() || null, task: v.task.trim(), procedure: v.procedure.trim() || null,
    everyCount: numberOrNull(v.everyCount), everyUnit: numberOrNull(v.everyCount) === null ? null : v.everyUnit, everyHours: numberOrNull(v.everyHours),
    department: v.department, roleKey: v.roleKey, priority: v.priority, statutory: v.statutory, regulation: v.regulation.trim() || null,
    estHours: numberOrNull(v.estHours), parts: v.parts.trim() || null, lastDoneOn: v.lastDoneOn,
    lastDoneHours: numberOrNull(v.everyHours) === null ? null : numberOrNull(v.lastDoneHours),
  };
}

/** The dry dock pool with `conflict` on every job that overlaps another in its lane. */
export function withConflicts(items) {
  const placed = (i) => i.lane && i.start && i.days;
  const overlap = (a, b) => a.id !== b.id && a.lane === b.lane && a.start < b.start + b.days && b.start < a.start + a.days;
  return items.map((i) => ({ ...i, conflict: Boolean(placed(i)) && items.some((o) => placed(o) && overlap(i, o)) }));
}

/** The four tables of the certificate register, from the names in the ship certificate form. */
export function certificateGroup(name) {
  if (/^class certificate|^cargo gear/i.test(name)) return 'Class';
  if (/insurance|P&I|civil liability/i.test(name)) return 'Insurance';
  if (/safety|security|life-raft|fire equipment/i.test(name) && !/manning/i.test(name)) return 'Safety';
  return 'Statutory';
}

export const money = (amount, currency) => (amount === null || amount === undefined ? '—' : `${currency} ${amount.toLocaleString()}`);
export const sum = (rows, key) => rows.reduce((total, r) => total + (r[key] || 0), 0);
