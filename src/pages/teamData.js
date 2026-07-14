// Shared helpers + constants for the simple Team portal.
// Records are persisted to the backend (`/api/team/records`) so the same data
// is visible from any device. A small in-memory cache keeps the UI snappy and
// also lets the existing PDF/CSV exports stay synchronous.

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { api } from '../utils/api';

export const TEAM_AUTH_KEY = 'DexCentral:teamAuth';
// Legacy localStorage key (pre-backend). Kept so we can migrate any locally
// captured entries the first time the dashboard loads with the new API.
export const TEAM_RECORDS_KEY = 'DexCentral:teamRecords';
export const TEAM_MIGRATION_FLAG = 'DexCentral:teamRecordsMigratedV1';

// Fixed list of 3 employees (per requirement).
export const TEAM_EMPLOYEES = [
  { id: 'emp-1', name: 'Siddharth Ohale', role: 'Fullstack Developer', color: 'from-blue-500 to-indigo-500' },
  { id: 'emp-2', name: 'Kartik Ghuge',    role: 'Fullstack Developer', color: 'from-pink-500 to-rose-500'   },
  { id: 'emp-3', name: 'Mohit Borde',     role: 'Frontend Developer',  color: 'from-emerald-500 to-teal-500'},
];

export const getEmployeeById = (id) =>
  TEAM_EMPLOYEES.find((e) => e.id === id) || null;

// Attendance values
// - present / absent : weekday status
// - holiday          : Sat/Sun and employee did not work (default rest)
// - overtime         : Sat/Sun and employee came in to work (holiday OT)
export const ATTENDANCE = {
  PRESENT:  'present',
  ABSENT:   'absent',
  HOLIDAY:  'holiday',
  OVERTIME: 'overtime',
  NONE:     '',
};

const ALL_ATTENDANCE_VALUES = new Set(Object.values(ATTENDANCE));

// Approval workflow values (must mirror the backend enum).
export const STATUS = {
  DRAFT:    'draft',
  PENDING:  'pending',
  APPROVED: 'approved',
};
const ALL_STATUS_VALUES = new Set(Object.values(STATUS));

// monthKey is "YYYY-MM"
export const toMonthKey = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
};

export const parseMonthKey = (monthKey) => {
  const [y, m] = String(monthKey || '').split('-').map(Number);
  if (!y || !m) {
    const now = new Date();
    return { year: now.getFullYear(), monthIdx: now.getMonth() };
  }
  return { year: y, monthIdx: m - 1 };
};

export const monthLabel = (monthKey) => {
  const { year, monthIdx } = parseMonthKey(monthKey);
  return new Date(year, monthIdx, 1).toLocaleString(undefined, {
    month: 'long',
    year: 'numeric',
  });
};

export const daysInMonth = (monthKey) => {
  const { year, monthIdx } = parseMonthKey(monthKey);
  return new Date(year, monthIdx + 1, 0).getDate();
};

export const dayOfWeekLabel = (monthKey, day) => {
  const { year, monthIdx } = parseMonthKey(monthKey);
  return new Date(year, monthIdx, day).toLocaleString(undefined, { weekday: 'short' });
};

export const shiftMonthKey = (monthKey, delta) => {
  const { year, monthIdx } = parseMonthKey(monthKey);
  const next = new Date(year, monthIdx + delta, 1);
  return toMonthKey(next);
};

// Saturday & Sunday are treated as company holidays.
export const isHoliday = (monthKey, day) => {
  const { year, monthIdx } = parseMonthKey(monthKey);
  const dow = new Date(year, monthIdx, day).getDay();
  return dow === 0 || dow === 6; // Sunday or Saturday
};

export const countHolidaysInMonth = (monthKey) => {
  const total = daysInMonth(monthKey);
  let count = 0;
  for (let d = 1; d <= total; d += 1) {
    if (isHoliday(monthKey, d)) count += 1;
  }
  return count;
};

// ---- Time math --------------------------------------------------------

// Returns the same time parsed into a 24-hour hour/minute pair.
export const parseTimeString = (raw) => {
  const value = String(raw || '').trim();
  if (!value) return null;

  const normalized = value.replace(/\s+/g, ' ').trim().toLowerCase();
  const match = normalized.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!match) return null;

  let hour = Number(match[1]);
  const minute = Number(match[2] || '0');
  const meridiem = match[3] && match[3].toLowerCase();

  if (Number.isNaN(hour) || Number.isNaN(minute) || minute < 0 || minute > 59) return null;

  if (meridiem) {
    if (hour < 1 || hour > 12) return null;
    if (meridiem === 'pm' && hour !== 12) hour += 12;
    if (meridiem === 'am' && hour === 12) hour = 0;
  } else {
    if (hour < 0 || hour > 23) return null;
  }

  return { hour, minute };
};

// Regular working hours per day. Any time worked beyond this threshold on a
// non-holiday day counts as overtime. On holidays *every* minute worked
// counts as overtime (there are no regular hours expected on a day off).
export const REGULAR_MINUTES_PER_DAY = 8 * 60 + 30; // 8h 30m
export const REGULAR_HOURS_LABEL = '8h 30m';
export const REGULAR_HOURS_PER_DAY = REGULAR_MINUTES_PER_DAY / 60;

// Returns the total minutes between "HH:MM" or "HH:MM AM/PM" `from` and `to`.
// If `to` is earlier than `from`, the range is assumed to cross midnight
// (add 24h). This is the raw "shift length" — overtime is derived from it.
export const computeWorkedMinutes = (from, to) => {
  const fromTime = parseTimeString(from);
  const toTime = parseTimeString(to);
  if (!fromTime || !toTime) return 0;

  const start = fromTime.hour * 60 + fromTime.minute;
  const end = toTime.hour * 60 + toTime.minute;
  let diff = end - start;
  if (diff < 0) diff += 24 * 60;
  return diff;
};

// Returns just the regular (non-OT) portion of the worked time:
//  - holiday  → 0 (no regular hours on a day off — it's all OT)
//  - working  → min(worked, 8h 30m)
export const computeRegularMinutes = (from, to, { holiday = false } = {}) => {
  const worked = computeWorkedMinutes(from, to);
  if (worked <= 0) return 0;
  if (holiday) return 0;
  return Math.min(worked, REGULAR_MINUTES_PER_DAY);
};

// Returns the overtime portion of the worked time:
//  - holiday  → entire worked time (every minute is OT)
//  - working  → max(0, worked − 8h 30m)
//
// Kept as `computeOvertimeMinutes` (same name as before) so existing callers
// keep working. The `holiday` flag is new; old call sites that omit it will
// treat the day as a regular working day, which is the safe default.
export const computeOvertimeMinutes = (from, to, { holiday = false } = {}) => {
  const worked = computeWorkedMinutes(from, to);
  if (worked <= 0) return 0;
  if (holiday) return worked;
  return Math.max(0, worked - REGULAR_MINUTES_PER_DAY);
};

export const formatMinutes = (mins) => {
  const m = Number(mins) || 0;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return `${h}h ${r}m`;
};

// ---- Notes ------------------------------------------------------------

// Returns the notes string trimmed of trailing whitespace for export.
export const notesForExport = (notes) =>
  String(notes || '').replace(/\s+$/g, '');

// ---- Records storage --------------------------------------------------
// Shape (kept identical to the legacy localStorage layout so renderers and
// PDF/CSV exporters didn't have to change):
// {
//   [employeeId]: {
//     [monthKey]: {
//       [day:number]: {
//         attendance: 'present' | 'absent' | 'holiday' | 'overtime' | '',
//         otFrom: 'HH:MM' | '',
//         otTo:   'HH:MM' | '',
//         notes:  string,
//       }
//     }
//   }
// }

const normalizeRecord = (raw) => ({
  attendance: ALL_ATTENDANCE_VALUES.has(raw?.attendance) ? raw.attendance : '',
  otFrom: typeof raw?.otFrom === 'string' ? raw.otFrom : '',
  otTo:   typeof raw?.otTo   === 'string' ? raw.otTo   : '',
  notes:  typeof raw?.notes  === 'string' ? raw.notes  : '',
  status: ALL_STATUS_VALUES.has(raw?.status) ? raw.status : STATUS.DRAFT,
  submittedAt: raw?.submittedAt || null,
  approvedAt:  raw?.approvedAt  || null,
});

// In-memory cache keyed by employeeId -> monthKey -> { [day]: record }.
// The PDF/CSV builders take a `records` argument synchronously, so once a
// month has been loaded over the network we keep the latest copy here for
// the dashboard summaries to read on every render.
const recordsCache = {};

const setCacheEntry = (employeeId, monthKey, records) => {
  if (!recordsCache[employeeId]) recordsCache[employeeId] = {};
  recordsCache[employeeId][monthKey] = records || {};
};

const setCacheDay = (employeeId, monthKey, day, record) => {
  if (!recordsCache[employeeId]) recordsCache[employeeId] = {};
  if (!recordsCache[employeeId][monthKey]) recordsCache[employeeId][monthKey] = {};
  recordsCache[employeeId][monthKey][day] = normalizeRecord(record);
};

// Synchronous accessor used by exports + summary calculations. Returns the
// cached month records (empty object if not loaded yet). Callers that need
// fresh data should call `fetchMonthRecords` first.
export const getMonthRecords = (employeeId, monthKey) => {
  const month = recordsCache?.[employeeId]?.[monthKey] || {};
  const out = {};
  Object.keys(month).forEach((day) => {
    out[day] = normalizeRecord(month[day]);
  });
  return out;
};

// Returns the cached map of all loaded months for every employee. Used by the
// dashboard so it can summarize each employee card from a single fetch.
export const getCachedRecords = () => {
  const out = {};
  Object.keys(recordsCache).forEach((empId) => {
    out[empId] = {};
    Object.keys(recordsCache[empId]).forEach((mk) => {
      out[empId][mk] = {};
      Object.keys(recordsCache[empId][mk]).forEach((day) => {
        out[empId][mk][day] = normalizeRecord(recordsCache[empId][mk][day]);
      });
    });
  });
  return out;
};

// Fetch a single employee + month combo from the backend and update the
// cache. Returns the records map so callers can render immediately.
export const fetchMonthRecords = async (employeeId, monthKey) => {
  try {
    const res = await api.get(`/team/records/${employeeId}/${monthKey}`);
    const records = {};
    const raw = res?.data?.records || {};
    Object.keys(raw).forEach((day) => {
      records[day] = normalizeRecord(raw[day]);
    });
    setCacheEntry(employeeId, monthKey, records);
    return records;
  } catch (err) {
    console.error('[TEAM] fetchMonthRecords failed:', err);
    throw err;
  }
};

// Fetch the entire month of records for *every* employee in one call. Used by
// the team dashboard to populate per-employee summary cards.
export const fetchAllRecordsForMonth = async (monthKey) => {
  try {
    const res = await api.get(`/team/records`, { params: { month: monthKey } });
    const grouped = res?.data?.records || {};
    Object.keys(grouped).forEach((empId) => {
      Object.keys(grouped[empId] || {}).forEach((mk) => {
        const days = grouped[empId][mk] || {};
        const normalized = {};
        Object.keys(days).forEach((day) => {
          normalized[day] = normalizeRecord(days[day]);
        });
        setCacheEntry(empId, mk, normalized);
      });
    });
    return getCachedRecords();
  } catch (err) {
    console.error('[TEAM] fetchAllRecordsForMonth failed:', err);
    throw err;
  }
};

// Persist a single day's edits to the backend, then update the in-memory
// cache so the next render reflects the change immediately.
export const setDayRecord = async (employeeId, monthKey, day, patch) => {
  try {
    const res = await api.put(
      `/team/records/${employeeId}/${monthKey}/${day}`,
      patch || {}
    );
    const next = normalizeRecord(res?.data?.record);
    setCacheDay(employeeId, monthKey, day, next);
    return next;
  } catch (err) {
    console.error('[TEAM] setDayRecord failed:', err);
    throw err;
  }
};

// Team member submits a single day for admin approval. The backend will
// reject the call if the day has no attendance recorded yet.
export const submitDayRecord = async (employeeId, monthKey, day) => {
  try {
    const res = await api.post(
      `/team/records/${employeeId}/${monthKey}/${day}/submit`
    );
    const next = normalizeRecord(res?.data?.record);
    setCacheDay(employeeId, monthKey, day, next);
    return next;
  } catch (err) {
    console.error('[TEAM] submitDayRecord failed:', err);
    throw err;
  }
};

// Admin approves a pending day from the Team Management page.
export const approveDayRecord = async (employeeId, monthKey, day) => {
  try {
    const res = await api.post(
      `/team/records/${employeeId}/${monthKey}/${day}/approve`
    );
    const next = normalizeRecord(res?.data?.record);
    setCacheDay(employeeId, monthKey, day, next);
    return next;
  } catch (err) {
    console.error('[TEAM] approveDayRecord failed:', err);
    throw err;
  }
};

// Fetch every pending submission for a month (across all employees). Used by
// the admin Team Management page to populate the approvals queue.
export const fetchPendingRecordsForMonth = async (monthKey) => {
  try {
    const res = await api.get(`/team/records`, {
      params: { month: monthKey, status: STATUS.PENDING },
    });
    const grouped = res?.data?.records || {};
    Object.keys(grouped).forEach((empId) => {
      Object.keys(grouped[empId] || {}).forEach((mk) => {
        const days = grouped[empId][mk] || {};
        Object.keys(days).forEach((day) => {
          setCacheDay(empId, mk, day, days[day]);
        });
      });
    });
    return grouped;
  } catch (err) {
    console.error('[TEAM] fetchPendingRecordsForMonth failed:', err);
    throw err;
  }
};

export const clearMonthRecords = (employeeId, monthKey) => {
  if (recordsCache?.[employeeId]?.[monthKey]) {
    delete recordsCache[employeeId][monthKey];
  }
};

// One-time migration: if the browser still has team records in localStorage
// from before the backend existed, push them up to the API and mark the
// migration done so we don't keep re-uploading the same blob.
export const migrateLegacyLocalRecords = async () => {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    if (localStorage.getItem(TEAM_MIGRATION_FLAG) === '1') return false;
    const raw = localStorage.getItem(TEAM_RECORDS_KEY);
    if (!raw) {
      localStorage.setItem(TEAM_MIGRATION_FLAG, '1');
      return false;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      localStorage.setItem(TEAM_MIGRATION_FLAG, '1');
      return false;
    }

    const records = [];
    Object.keys(parsed).forEach((employeeId) => {
      const months = parsed[employeeId] || {};
      Object.keys(months).forEach((monthKey) => {
        const days = months[monthKey] || {};
        Object.keys(days).forEach((dayKey) => {
          const day = Number(dayKey);
          if (!Number.isInteger(day) || day < 1 || day > 31) return;
          const r = normalizeRecord(days[dayKey]);
          if (!r.attendance && !r.otFrom && !r.otTo && !r.notes) return;
          records.push({ employeeId, monthKey, day, ...r });
        });
      });
    });

    if (records.length === 0) {
      localStorage.setItem(TEAM_MIGRATION_FLAG, '1');
      return false;
    }

    await api.post('/team/records/bulk', { records });
    localStorage.setItem(TEAM_MIGRATION_FLAG, '1');
    return true;
  } catch (err) {
    console.error('[TEAM] Legacy migration failed:', err);
    return false;
  }
};

export const summarizeMonth = (records, totalDays, monthKey) => {
  let presentDays = 0;
  let absentDays = 0;
  let holidayDays = 0;
  let holidayWorkedDays = 0; // attendance === 'overtime' on a holiday
  let regularOvertimeMinutes = 0;
  let holidayOvertimeMinutes = 0;
  let regularWorkedMinutes = 0;   // capped at 8h 30m per working day
  let holidayWorkedMinutes = 0;   // all minutes on holiday rows (all OT)
  let totalWorkedMinutes = 0;     // raw shift length across the month

  for (let d = 1; d <= totalDays; d += 1) {
    const holiday = monthKey ? isHoliday(monthKey, d) : false;
    if (holiday) holidayDays += 1;

    const r = records[d];
    if (!r) continue;

    if (r.attendance === ATTENDANCE.PRESENT) presentDays += 1;
    else if (r.attendance === ATTENDANCE.ABSENT) absentDays += 1;
    else if (r.attendance === ATTENDANCE.OVERTIME && holiday) holidayWorkedDays += 1;

    const worked = computeWorkedMinutes(r.otFrom, r.otTo);
    if (worked > 0) {
      totalWorkedMinutes += worked;
      if (holiday) {
        holidayWorkedMinutes += worked;
        holidayOvertimeMinutes += worked; // every minute on a holiday is OT
      } else {
        const reg = Math.min(worked, REGULAR_MINUTES_PER_DAY);
        regularWorkedMinutes   += reg;
        regularOvertimeMinutes += Math.max(0, worked - REGULAR_MINUTES_PER_DAY);
      }
    }
  }
  const totalOvertimeMinutes = regularOvertimeMinutes + holidayOvertimeMinutes;
  return {
    presentDays,
    absentDays,
    holidayDays,
    holidayWorkedDays,
    regularOvertimeMinutes,
    holidayOvertimeMinutes,
    totalOvertimeMinutes,
    regularWorkedMinutes,
    holidayWorkedMinutes,
    totalWorkedMinutes,
  };
};

// ---- CSV download -----------------------------------------------------

const csvEscape = (val) => {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
};

export const titleAttendance = (a) => {
  if (a === ATTENDANCE.PRESENT)  return 'Present';
  if (a === ATTENDANCE.ABSENT)   return 'Absent';
  if (a === ATTENDANCE.HOLIDAY)  return 'Holiday';
  if (a === ATTENDANCE.OVERTIME) return 'Overtime';
  return '';
};

export const buildMonthlyCsv = (employee, monthKey, records) => {
  const totalDays = daysInMonth(monthKey);
  const header = [
    'Date', 'Day', 'Type', 'Attendance',
    'From', 'To',
    'Worked', 'Worked (min)',
    'Regular', 'Regular (min)',
    'Overtime', 'Overtime (min)',
    'Notes',
  ];
  const lines = [header.map(csvEscape).join(',')];

  for (let d = 1; d <= totalDays; d += 1) {
    const { year, monthIdx } = parseMonthKey(monthKey);
    const dateStr = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const r = records[d] || {};
    const holiday = isHoliday(monthKey, d);
    const worked = computeWorkedMinutes(r.otFrom, r.otTo);
    const reg = computeRegularMinutes(r.otFrom, r.otTo, { holiday });
    const ot  = computeOvertimeMinutes(r.otFrom, r.otTo, { holiday });
    lines.push([
      dateStr,
      dayOfWeekLabel(monthKey, d),
      holiday ? 'Holiday' : 'Working Day',
      titleAttendance(r.attendance),
      r.otFrom || '',
      r.otTo   || '',
      worked ? formatMinutes(worked) : '',
      worked || 0,
      reg ? formatMinutes(reg) : '',
      reg || 0,
      ot ? formatMinutes(ot) : '',
      ot || 0,
      notesForExport(r.notes),
    ].map(csvEscape).join(','));
  }

  const summary = summarizeMonth(records, totalDays, monthKey);
  lines.push('');
  lines.push([
    '',
    'TOTAL',
    `Holidays: ${summary.holidayDays} (${summary.holidayWorkedDays} OT)`,
    `Present: ${summary.presentDays} | Absent: ${summary.absentDays}`,
    '', '',
    formatMinutes(summary.totalWorkedMinutes),
    summary.totalWorkedMinutes,
    formatMinutes(summary.regularWorkedMinutes),
    summary.regularWorkedMinutes,
    formatMinutes(summary.totalOvertimeMinutes),
    summary.totalOvertimeMinutes,
    '',
  ].map(csvEscape).join(','));
  lines.push([
    '', '', '', '',
    '', 'Regular OT',
    '', '',
    '', '',
    formatMinutes(summary.regularOvertimeMinutes),
    summary.regularOvertimeMinutes,
    '',
  ].map(csvEscape).join(','));
  lines.push([
    '', '', '', '',
    '', 'Holiday OT',
    '', '',
    '', '',
    formatMinutes(summary.holidayOvertimeMinutes),
    summary.holidayOvertimeMinutes,
    '',
  ].map(csvEscape).join(','));

  // BOM so Excel opens UTF-8 correctly
  return '\uFEFF' + lines.join('\r\n');
};

export const downloadMonthlyCsv = (employee, monthKey, records) => {
  const csv = buildMonthlyCsv(employee, monthKey, records);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const safeName = String(employee?.name || 'employee').replace(/\s+/g, '_');
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName}_${monthKey}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// ---- PDF download -----------------------------------------------------

// Loads an image (from the public folder) and returns it as a base64 data URL.
const loadImageAsDataUrl = (src) =>
  new Promise((resolve) => {
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve({
            dataUrl: canvas.toDataURL('image/png'),
            width: canvas.width,
            height: canvas.height,
          });
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    } catch (_) {
      resolve(null);
    }
  });

const COLORS = {
  primary: [37, 99, 235],     // blue-600
  primaryDark: [29, 78, 216], // blue-700
  ink:     [17, 24, 39],      // gray-900
  body:    [55, 65, 81],      // gray-700
  muted:   [107, 114, 128],   // gray-500
  line:    [229, 231, 235],   // gray-200
  bgSoft:  [248, 250, 252],   // slate-50
  good:    [16, 185, 129],    // emerald-500
  bad:     [225, 29, 72],     // rose-600
  warn:    [217, 119, 6],     // amber-600
  holiday: [124, 58, 237],    // violet-600
  holidayBg: [245, 243, 255], // violet-50
};

export const downloadMonthlyPdf = async (employee, monthKey, records) => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth  = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 36;

  const totalDays = daysInMonth(monthKey);
  const summary = summarizeMonth(records, totalDays, monthKey);

  // ---- Header band ----------------------------------------------------
  const headerH = 72;
  doc.setFillColor(...COLORS.primary);
  doc.rect(0, 0, pageWidth, headerH, 'F');

  // Logo (left, white background pill)
  let logoEndX = margin;
  const logo = await loadImageAsDataUrl('/logo_dex.png?v=2');
  if (logo?.dataUrl) {
    const logoH = 40;
    const logoW = (logo.width / logo.height) * logoH;
    const logoBgPadX = 8;
    const logoBgPadY = 6;
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(
      margin,
      (headerH - logoH) / 2 - logoBgPadY,
      logoW + logoBgPadX * 2,
      logoH + logoBgPadY * 2,
      6,
      6,
      'F'
    );
    doc.addImage(
      logo.dataUrl,
      'PNG',
      margin + logoBgPadX,
      (headerH - logoH) / 2,
      logoW,
      logoH
    );
    logoEndX = margin + logoW + logoBgPadX * 2 + 14;
  } else {
    // Fallback brand text if image fails to load
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('DexCentral', margin, headerH / 2 + 7);
    logoEndX = margin + 110;
  }

  // Document title on the right side of the header
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Monthly Attendance & Overtime Report', logoEndX, 30);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Period: ${monthLabel(monthKey)}`, logoEndX, 48);

  // Generated-at on far right
  const generatedAt = new Date().toLocaleString();
  doc.setFontSize(8);
  const genLabel = `Generated: ${generatedAt}`;
  doc.text(
    genLabel,
    pageWidth - margin - doc.getTextWidth(genLabel),
    headerH - 10
  );

  // ---- Employee info card --------------------------------------------
  let cursorY = headerH + 22;
  const cardH = 72;
  doc.setFillColor(...COLORS.bgSoft);
  doc.setDrawColor(...COLORS.line);
  doc.roundedRect(margin, cursorY, pageWidth - margin * 2, cardH, 8, 8, 'FD');

  // Avatar circle with initials
  const initials = String(employee?.name || '')
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const avatarR = 22;
  const avatarCx = margin + 24 + avatarR;
  const avatarCy = cursorY + cardH / 2;
  doc.setFillColor(...COLORS.primary);
  doc.circle(avatarCx, avatarCy, avatarR, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const initW = doc.getTextWidth(initials);
  doc.text(initials, avatarCx - initW / 2, avatarCy + 5);

  // Name + role
  const infoX = avatarCx + avatarR + 18;
  doc.setTextColor(...COLORS.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(employee?.name || '—', infoX, cursorY + 28);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.muted);
  doc.text(employee?.role || '', infoX, cursorY + 44);
  doc.setFontSize(9);
  doc.text(`Employee ID: ${employee?.id || '—'}`, infoX, cursorY + 58);

  // KPI chips on the right side of the card
  const chips = [
    { label: 'Present',     value: `${summary.presentDays} / ${totalDays - summary.holidayDays}`,        color: COLORS.good    },
    { label: 'Holidays',    value: `${summary.holidayDays}${summary.holidayWorkedDays > 0 ? ` (${summary.holidayWorkedDays} OT)` : ''}`, color: COLORS.holiday },
    { label: 'Total Hours', value: formatMinutes(summary.totalWorkedMinutes),                            color: COLORS.primary },
    { label: 'Total OT',    value: formatMinutes(summary.totalOvertimeMinutes),                          color: COLORS.warn    },
  ];
  const chipW = 82;
  const chipH = 44;
  const chipGap = 6;
  const chipsTotalW = chipW * chips.length + chipGap * (chips.length - 1);
  let chipX = pageWidth - margin - chipsTotalW - 8;
  const chipY = cursorY + (cardH - chipH) / 2;
  chips.forEach((chip) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...chip.color);
    doc.setLineWidth(1);
    doc.roundedRect(chipX, chipY, chipW, chipH, 6, 6, 'FD');
    doc.setTextColor(...COLORS.muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text(chip.label.toUpperCase(), chipX + 8, chipY + 13);
    doc.setTextColor(...chip.color);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text(chip.value, chipX + 8, chipY + 32);
    chipX += chipW + chipGap;
  });

  cursorY += cardH + 18;

  // ---- Daily log table ------------------------------------------------
  doc.setTextColor(...COLORS.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Daily Log', margin, cursorY);
  cursorY += 8;

  const body = [];
  for (let d = 1; d <= totalDays; d += 1) {
    const r = records[d] || {};
    const { year, monthIdx } = parseMonthKey(monthKey);
    const dateStr = `${String(d).padStart(2, '0')}/${String(monthIdx + 1).padStart(2, '0')}/${year}`;
    const holiday = isHoliday(monthKey, d);
    const worked = computeWorkedMinutes(r.otFrom, r.otTo);
    const ot     = computeOvertimeMinutes(r.otFrom, r.otTo, { holiday });
    body.push([
      dateStr,
      dayOfWeekLabel(monthKey, d),
      holiday ? 'Holiday' : 'Working',
      titleAttendance(r.attendance) || '—',
      r.otFrom || '—',
      r.otTo || '—',
      worked ? formatMinutes(worked) : '—',
      ot ? formatMinutes(ot) : '—',
      notesForExport(r.notes) || '—',
    ]);
  }

  autoTable(doc, {
    startY: cursorY,
    head: [['Date', 'Day', 'Type', 'Attendance', 'From', 'To', 'Total', 'OT', 'Notes']],
    body,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8,
      cellPadding: 4,
      textColor: COLORS.body,
      lineColor: COLORS.line,
      lineWidth: 0.5,
      valign: 'middle',
    },
    headStyles: {
      fillColor: COLORS.primary,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
      halign: 'left',
    },
    alternateRowStyles: {
      fillColor: COLORS.bgSoft,
    },
    columnStyles: {
      0: { cellWidth: 52 },
      1: { cellWidth: 30 },
      2: { cellWidth: 42 },
      3: { cellWidth: 50 },
      4: { cellWidth: 40, halign: 'center' },
      5: { cellWidth: 40, halign: 'center' },
      6: { cellWidth: 42, halign: 'center' },
      7: { cellWidth: 42, halign: 'center' },
      8: { cellWidth: 'auto' },
    },
    didParseCell: (data) => {
      // Row-level tint for holiday rows (overrides alternateRow color)
      if (data.section === 'body') {
        const typeCell = body[data.row.index]?.[2];
        if (typeCell === 'Holiday') {
          data.cell.styles.fillColor = COLORS.holidayBg;
        }
      }
      // Type column color (Holiday violet, Working muted)
      if (data.section === 'body' && data.column.index === 2) {
        const val = String(data.cell.raw || '');
        if (val === 'Holiday') {
          data.cell.styles.textColor = COLORS.holiday;
          data.cell.styles.fontStyle = 'bold';
        } else {
          data.cell.styles.textColor = COLORS.muted;
        }
      }
      // Attendance column color
      if (data.section === 'body' && data.column.index === 3) {
        const val = String(data.cell.raw || '').toLowerCase();
        if (val === 'present') {
          data.cell.styles.textColor = COLORS.good;
          data.cell.styles.fontStyle = 'bold';
        } else if (val === 'absent') {
          data.cell.styles.textColor = COLORS.bad;
          data.cell.styles.fontStyle = 'bold';
        } else if (val === 'holiday') {
          data.cell.styles.textColor = COLORS.holiday;
          data.cell.styles.fontStyle = 'bold';
        } else if (val === 'overtime') {
          data.cell.styles.textColor = COLORS.warn;
          data.cell.styles.fontStyle = 'bold';
        }
      }
      // Total worked column: neutral ink (it's the headline number per row)
      if (data.section === 'body' && data.column.index === 6) {
        const val = String(data.cell.raw || '');
        if (val !== '—' && val !== '') {
          data.cell.styles.textColor = COLORS.ink;
          data.cell.styles.fontStyle = 'bold';
        }
      }
      // OT column: holiday OT in violet, regular OT in amber
      if (data.section === 'body' && data.column.index === 7) {
        const val = String(data.cell.raw || '');
        if (val !== '—' && val !== '') {
          const typeCell = body[data.row.index]?.[2];
          if (typeCell === 'Holiday') {
            data.cell.styles.textColor = COLORS.holiday;
          } else {
            data.cell.styles.textColor = COLORS.warn;
          }
          data.cell.styles.fontStyle = 'bold';
        }
      }
    },
    didDrawPage: (data) => {
      // Footer on every page
      const pageNumber = doc.internal.getNumberOfPages();
      const totalPages = doc.internal.pages.length - 1;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.muted);
      const footerY = pageHeight - 18;
      doc.setDrawColor(...COLORS.line);
      doc.setLineWidth(0.5);
      doc.line(margin, footerY - 10, pageWidth - margin, footerY - 10);
      doc.text('DexCentral Team Portal — Confidential', margin, footerY);
      const pageText = `Page ${pageNumber} of ${totalPages}`;
      doc.text(
        pageText,
        pageWidth - margin - doc.getTextWidth(pageText),
        footerY
      );
    },
  });

  // ---- Summary footer (under the table on last page) ------------------
  let endY = doc.lastAutoTable?.finalY || cursorY;
  if (endY + 160 > pageHeight - 40) {
    doc.addPage();
    endY = margin;
  } else {
    endY += 18;
  }

  const summaryH = 140;
  doc.setFillColor(...COLORS.bgSoft);
  doc.setDrawColor(...COLORS.line);
  doc.roundedRect(margin, endY, pageWidth - margin * 2, summaryH, 8, 8, 'FD');

  doc.setTextColor(...COLORS.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Monthly Summary', margin + 14, endY + 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.muted);
  doc.text(
    `Regular day = first ${REGULAR_HOURS_LABEL}, anything beyond counts as overtime.`,
    margin + 14,
    endY + 32
  );

  // Two-column layout inside the summary card
  const colLeftX = margin + 14;
  const colRightX = margin + (pageWidth - margin * 2) / 2 + 6;

  // Left column — attendance/days
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.muted);
  doc.text('ATTENDANCE', colLeftX, endY + 50);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.body);
  const leftLines = [
    `Total Days in Month: ${totalDays}`,
    `Working Days: ${totalDays - summary.holidayDays}   |   Holidays: ${summary.holidayDays}`,
    `Days Present: ${summary.presentDays}   |   Days Absent: ${summary.absentDays}`,
    `Holiday Days Worked (OT): ${summary.holidayWorkedDays}`,
  ];
  leftLines.forEach((line, i) => {
    doc.text(line, colLeftX, endY + 66 + i * 13);
  });

  // Right column — hours breakdown
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.muted);
  doc.text('HOURS BREAKDOWN', colRightX, endY + 50);

  const labelX = colRightX;
  const valueX = colRightX + 80;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.body);
  doc.text('Regular Hours:', labelX, endY + 66);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.good);
  doc.text(
    `${formatMinutes(summary.regularWorkedMinutes)} (${summary.regularWorkedMinutes} min)`,
    valueX,
    endY + 66
  );

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...COLORS.body);
  doc.text('Regular OT:', labelX, endY + 79);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.warn);
  doc.text(
    `${formatMinutes(summary.regularOvertimeMinutes)} (${summary.regularOvertimeMinutes} min)`,
    valueX,
    endY + 79
  );

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...COLORS.body);
  doc.text('Holiday OT:', labelX, endY + 92);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.holiday);
  doc.text(
    `${formatMinutes(summary.holidayOvertimeMinutes)} (${summary.holidayOvertimeMinutes} min)`,
    valueX,
    endY + 92
  );

  // Divider before totals
  doc.setDrawColor(...COLORS.line);
  doc.setLineWidth(0.5);
  doc.line(colRightX, endY + 99, colRightX + 220, endY + 99);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.ink);
  doc.text('Total Overtime:', labelX, endY + 112);
  doc.setTextColor(...COLORS.warn);
  doc.text(
    `${formatMinutes(summary.totalOvertimeMinutes)} (${summary.totalOvertimeMinutes} min)`,
    valueX,
    endY + 112
  );

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.ink);
  doc.text('Total Hours Worked:', labelX, endY + 126);
  doc.setTextColor(...COLORS.primary);
  doc.text(
    `${formatMinutes(summary.totalWorkedMinutes)} (${summary.totalWorkedMinutes} min)`,
    valueX,
    endY + 126
  );

  const safeName = String(employee?.name || 'employee').replace(/\s+/g, '_');
  doc.save(`${safeName}_${monthKey}.pdf`);
};
