import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  LogOut,
  Users,
  UserCheck,
  Clock,
  CalendarDays,
  PartyPopper,
  CheckCircle2,
  Loader2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import {
  TEAM_AUTH_KEY,
  ATTENDANCE,
  STATUS,
  getEmployeeById,
  toMonthKey,
  monthLabel,
  daysInMonth,
  dayOfWeekLabel,
  shiftMonthKey,
  parseMonthKey,
  isHoliday,
  fetchMonthRecords,
  setDayRecord,
  submitDayRecord,
  summarizeMonth,
  computeOvertimeMinutes,
  computeWorkedMinutes,
  REGULAR_HOURS_LABEL,
  formatMinutes,
  parseTimeString,
  downloadMonthlyPdf,
} from './teamData';

const OT_FROM_MIN_MINUTES = 6 * 60 + 30;  // 06:30 AM
const OT_TO_MIN_MINUTES = 16 * 60 + 30;   // 04:30 PM

const buildTimeSlots = ({ amOnly = false, pmOnly = false, minMinutes = 0 } = {}) => {
  const slots = [{ value: '', label: '—' }];
  for (let minutes = 0; minutes < 24 * 60; minutes += 30) {
    if (minutes < minMinutes) continue;
    const hour = Math.floor(minutes / 60);
    if (amOnly && hour >= 12) continue;
    if (pmOnly && hour < 12) continue;
    const minute = minutes % 60;
    const meridiem = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 === 0 ? 12 : hour % 12;
    const label = `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${meridiem}`;
    slots.push({ value: label, label });
  }
  return slots;
};

const TIME_SLOTS_AM = buildTimeSlots({ amOnly: true, minMinutes: OT_FROM_MIN_MINUTES });
const TIME_SLOTS_PM = buildTimeSlots({ pmOnly: true, minMinutes: OT_TO_MIN_MINUTES });

const TeamEmployeeMonthly = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const employee = useMemo(() => getEmployeeById(id), [id]);

  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(TEAM_AUTH_KEY);
      setIsAuthed(Boolean(raw && JSON.parse(raw)?.email));
    } catch (_) {
      setIsAuthed(false);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const [monthKey, setMonthKey] = useState(() => toMonthKey(new Date()));
  const [records, setRecords] = useState({});
  const [isLoadingMonth, setIsLoadingMonth] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const reload = useCallback(async () => {
    if (!employee) return;
    setIsLoadingMonth(true);
    setLoadError(false);
    try {
      const fresh = await fetchMonthRecords(employee.id, monthKey);
      setRecords(fresh);
    } catch (_) {
      setLoadError(true);
    } finally {
      setIsLoadingMonth(false);
    }
  }, [employee, monthKey]);

  useEffect(() => { reload(); }, [reload]);

  const totalDays = useMemo(() => daysInMonth(monthKey), [monthKey]);
  const { year, monthIdx } = useMemo(() => parseMonthKey(monthKey), [monthKey]);
  const today = useMemo(() => new Date(), []);
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === monthIdx;

  const summary = useMemo(
    () => summarizeMonth(records, totalDays, monthKey),
    [records, totalDays, monthKey]
  );

  // Save status: 'idle' | 'saving' | 'saved' | 'error'
  const [saveStatus, setSaveStatus] = useState('idle');
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const savedTimerRef = useRef(null);
  const firstSaveToastShownRef = useRef(false);

  // Reset save indicator when switching employee or month so the badge
  // reflects only the activity for the currently viewed log.
  useEffect(() => {
    setSaveStatus('idle');
    setLastSavedAt(null);
    firstSaveToastShownRef.current = false;
    if (savedTimerRef.current) {
      clearTimeout(savedTimerRef.current);
      savedTimerRef.current = null;
    }
  }, [employee?.id, monthKey]);

  useEffect(() => () => {
    if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
  }, []);

  const updateField = async (day, field, value) => {
    if (!employee) return;

    // Optimistic UI: update locally first so typing feels instant, then
    // persist to the backend. Roll back if the network call fails.
    const previous = records[day] || {
      attendance: '', otFrom: '', otTo: '', notes: '',
    };
    setRecords((prev) => ({
      ...prev,
      [day]: {
        attendance: prev[day]?.attendance || '',
        otFrom: prev[day]?.otFrom || '',
        otTo: prev[day]?.otTo || '',
        notes: prev[day]?.notes || '',
        [field]: value,
      },
    }));

    setSaveStatus('saving');
    try {
      const saved = await setDayRecord(employee.id, monthKey, day, { [field]: value });
      setRecords((prev) => ({ ...prev, [day]: saved }));
      setLastSavedAt(new Date());
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
      savedTimerRef.current = setTimeout(() => setSaveStatus('saved'), 200);

      if (!firstSaveToastShownRef.current) {
        firstSaveToastShownRef.current = true;
        toast.success('Saved to database — visible from any device.', {
          id: `team-autosave-${employee.id}-${monthKey}`,
        });
      }
    } catch (err) {
      console.error('Failed to save entry', err);
      // Roll back the optimistic update so the UI reflects what's actually
      // persisted on the server.
      setRecords((prev) => ({ ...prev, [day]: previous }));
      setSaveStatus('error');
      toast.error('Could not save — check your connection and try again.');
    }
  };

  const [isDownloading, setIsDownloading] = useState(false);
  // Set of day numbers currently being submitted, so we can show a spinner
  // on the specific row without blocking the rest of the table.
  const [submittingDays, setSubmittingDays] = useState(() => new Set());

  const handleSubmitDay = async (day) => {
    if (!employee) return;
    const current = records[day] || {};
    if (!current.attendance) {
      toast.error('Please fill the attendance for this day before submitting.');
      return;
    }
    if (current.status === STATUS.PENDING) {
      toast('Already submitted — waiting for admin approval.', { icon: 'ℹ️' });
      return;
    }
    if (current.status === STATUS.APPROVED) {
      toast.success('This day is already approved.');
      return;
    }

    setSubmittingDays((prev) => {
      const next = new Set(prev);
      next.add(day);
      return next;
    });
    try {
      const saved = await submitDayRecord(employee.id, monthKey, day);
      setRecords((prev) => ({ ...prev, [day]: saved }));
      toast.success(`Day ${day} submitted for approval.`);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Could not submit this day.';
      toast.error(msg);
    } finally {
      setSubmittingDays((prev) => {
        const next = new Set(prev);
        next.delete(day);
        return next;
      });
    }
  };

  const handleLogout = () => {
    try { localStorage.removeItem(TEAM_AUTH_KEY); } catch (_) { /* ignore */ }
    navigate('/team', { replace: true });
  };

  const handleDownload = async () => {
    if (!employee || isDownloading) return;
    setIsDownloading(true);
    try {
      await downloadMonthlyPdf(employee, monthKey, records);
      toast.success('PDF download started');
    } catch (err) {
      console.error('PDF generation failed', err);
      toast.error('Could not generate PDF');
    } finally {
      setIsDownloading(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600" />
      </div>
    );
  }

  if (!isAuthed) return <Navigate to="/team" replace />;
  if (!employee) return <Navigate to="/team/dashboard" replace />;

  const getInitials = (name) =>
    String(name || '')
      .split(/\s+/)
      .map((s) => s[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

  const attendancePillClass = (val) => {
    if (val === ATTENDANCE.PRESENT)  return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (val === ATTENDANCE.ABSENT)   return 'bg-rose-50 text-rose-700 border-rose-200';
    if (val === ATTENDANCE.HOLIDAY)  return 'bg-violet-50 text-violet-700 border-violet-200';
    if (val === ATTENDANCE.OVERTIME) return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-gray-50 text-gray-500 border-gray-200';
  };

  const format12HourTime = (value) => {
    const parsed = parseTimeString(value);
    if (!parsed) return '';
    const meridiem = parsed.hour >= 12 ? 'PM' : 'AM';
    const hour12 = parsed.hour % 12 === 0 ? 12 : parsed.hour % 12;
    return `${String(hour12).padStart(2, '0')}:${String(parsed.minute).padStart(2, '0')} ${meridiem}`;
  };

  const normalizeSlotValue = (value) => {
    const formatted = format12HourTime(value);
    return formatted || '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo_dex.png?v=2" alt="DexCentral" className="h-9 w-auto" />
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
                <Users className="h-3.5 w-3.5" />
                TEAM
              </span>
              <h1 className="text-base sm:text-lg font-semibold text-gray-900">Team Portal</h1>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          type="button"
          onClick={() => navigate('/team/dashboard')}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Back to team</span>
        </button>

        {/* Employee header */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className={`h-2 bg-gradient-to-r ${employee.color}`} />
          <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`h-14 w-14 rounded-full bg-gradient-to-br ${employee.color} text-white flex items-center justify-center font-bold text-lg shadow-md`}>
                {getInitials(employee.name)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{employee.name}</h2>
                <p className="text-sm text-gray-500">{employee.role}</p>
              </div>
            </div>

            {/* Month switcher */}
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5">
              <button
                type="button"
                onClick={() => setMonthKey((k) => shiftMonthKey(k, -1))}
                className="p-1.5 rounded-md hover:bg-white text-gray-600"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 px-2 min-w-[140px] justify-center">
                <CalendarDays className="h-4 w-4 text-primary-600" />
                {monthLabel(monthKey)}
              </div>
              <button
                type="button"
                onClick={() => setMonthKey((k) => shiftMonthKey(k, 1))}
                className="p-1.5 rounded-md hover:bg-white text-gray-600"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              {!isCurrentMonth && (
                <button
                  type="button"
                  onClick={() => setMonthKey(toMonthKey(new Date()))}
                  className="ml-1 text-xs font-semibold text-primary-700 hover:text-primary-800 px-2 py-1 rounded-md hover:bg-white"
                >
                  Today
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Summary + actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide font-semibold text-emerald-700">
              <UserCheck className="h-4 w-4" />
              Attendance
            </div>
            <div className="text-2xl font-bold text-gray-900 mt-1">
              {summary.presentDays}
              <span className="text-base font-medium text-gray-500">
                {' '}/ {totalDays - summary.holidayDays}
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-0.5">
              Present: <span className="text-emerald-700 font-semibold">{summary.presentDays}</span>
              {'  '}|{'  '}
              Absent: <span className="text-rose-700 font-semibold">{summary.absentDays}</span>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide font-semibold text-violet-700">
              <PartyPopper className="h-4 w-4" />
              Holidays
            </div>
            <div className="text-2xl font-bold text-gray-900 mt-1">{summary.holidayDays}</div>
            <div className="text-xs text-gray-500 mt-0.5">Sat &amp; Sun in {monthLabel(monthKey)}</div>
            <div className="text-[11px] mt-1 flex items-center gap-1">
              <span className="text-gray-500">OT worked:</span>
              <span className="text-amber-700 font-semibold">{summary.holidayWorkedDays}</span>
              <span className="text-gray-400">day{summary.holidayWorkedDays === 1 ? '' : 's'}</span>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide font-semibold text-primary-700">
              <Clock className="h-4 w-4" />
              Total Hours
            </div>
            <div className="text-[11px] text-gray-500 mt-2 space-y-2">
              <div className="flex items-center justify-between">
                <span>Regular ({REGULAR_HOURS_LABEL}/day)</span>
                <span className="text-emerald-700 font-semibold">{formatMinutes(summary.regularWorkedMinutes)}</span>
              </div>

              <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-amber-800">reg OT</span>
                  <span className="text-xl font-bold text-amber-700">{formatMinutes(summary.regularOvertimeMinutes)}</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-violet-700/80">└ hol OT</span>
                  <span className="text-violet-700 font-semibold">{formatMinutes(summary.holidayOvertimeMinutes)}</span>
                </div>
                <div className="flex items-center justify-between pt-1.5 mt-0.5 border-t border-amber-200/80">
                  <span className="text-xs font-bold uppercase tracking-wide text-amber-800">Overtime</span>
                  <span className="text-sm font-bold text-amber-700">{formatMinutes(summary.totalOvertimeMinutes)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 mt-1 border-t border-gray-200">
                <span className="text-xs font-semibold text-gray-700">Total</span>
                <span className="text-lg font-bold text-gray-900">{formatMinutes(summary.totalWorkedMinutes)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-4 flex flex-col justify-center">
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm transition-colors"
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Generating PDF...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Download PDF
                </>
              )}
            </button>
            <p className="text-[10px] text-gray-400 mt-2 text-center">Professional report with DexCentral branding</p>
          </div>
        </div>

        {/* Daily table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-5 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Daily Log — {monthLabel(monthKey)}</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Enter your shift <span className="font-semibold text-gray-700">From</span> (morning AM) / <span className="font-semibold text-gray-700">To</span> (afternoon PM) times. First <span className="font-semibold text-gray-700">{REGULAR_HOURS_LABEL}</span> count as regular work — anything beyond is shown as overtime.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {isLoadingMonth && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-semibold">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Loading…
                </span>
              )}
              <button
                type="button"
                onClick={reload}
                disabled={isLoadingMonth}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-gray-200 bg-white text-[11px] font-semibold text-gray-600 hover:text-primary-700 hover:border-primary-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Refresh from server"
              >
                <RefreshCw className={`h-3 w-3 ${isLoadingMonth ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <SaveStatusBadge status={saveStatus} lastSavedAt={lastSavedAt} />
            </div>
          </div>

          {loadError && (
            <div className="px-5 py-2 flex items-center gap-2 bg-amber-50 border-b border-amber-200 text-amber-800 text-xs font-semibold">
              <AlertTriangle className="h-4 w-4" />
              Couldn't reach the server — showing the last loaded data. Edits will retry on save.
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-2.5 text-left font-semibold w-16">Date</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-16">Day</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-24">Type</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-32">Attendance</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-28">OT From</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-28">OT To</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-28">Duration</th>
                  <th className="px-4 py-2.5 text-left font-semibold">Notes</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-36">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
                  const r = records[day] || {};
                  const isToday = isCurrentMonth && day === today.getDate();
                  const dow = dayOfWeekLabel(monthKey, day);
                  const holiday = isHoliday(monthKey, day);
                  const workedMins = computeWorkedMinutes(r.otFrom, r.otTo);
                  const otMins     = computeOvertimeMinutes(r.otFrom, r.otTo, { holiday });

                  return (
                    <tr
                      key={day}
                      className={[
                        'hover:bg-blue-50/40 transition-colors',
                        holiday ? 'bg-violet-50/40' : '',
                        isToday ? 'bg-primary-50/50' : '',
                      ].join(' ')}
                    >
                      <td className="px-4 py-2 font-semibold text-gray-900 whitespace-nowrap">
                        {isToday && (
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-600 mr-1.5 align-middle" />
                        )}
                        {day}
                      </td>
                      <td className={`px-4 py-2 ${holiday ? 'text-violet-600 font-semibold' : 'text-gray-700'}`}>{dow}</td>

                      <td className="px-4 py-2">
                        {holiday ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold uppercase tracking-wide border border-violet-200">
                            <PartyPopper className="h-3 w-3" />
                            Holiday
                          </span>
                        ) : (
                          <span className="text-[11px] text-gray-400">Working</span>
                        )}
                      </td>

                      {/* Attendance — options differ on holiday vs working days */}
                      <td className="px-4 py-2">
                        <select
                          value={r.attendance || ''}
                          onChange={(e) => updateField(day, 'attendance', e.target.value)}
                          className={`appearance-none w-full px-3 py-2 rounded-xl text-xs font-semibold border border-gray-200 bg-white text-gray-700 shadow-sm transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-100 ${attendancePillClass(r.attendance)}`}
                        >
                          <option value="">—</option>
                          {holiday ? (
                            <>
                              <option value={ATTENDANCE.HOLIDAY}>Holiday</option>
                              <option value={ATTENDANCE.OVERTIME}>Overtime</option>
                            </>
                          ) : (
                            <>
                              <option value={ATTENDANCE.PRESENT}>Present</option>
                              <option value={ATTENDANCE.ABSENT}>Absent</option>
                            </>
                          )}
                        </select>
                      </td>

                      {/* OT From */}
                      <td className="px-3 py-2">
                        <div className="relative inline-block w-full max-w-[140px]">
                          <select
                            value={normalizeSlotValue(r.otFrom)}
                            onChange={(e) => updateField(day, 'otFrom', e.target.value)}
                            className="appearance-none w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-100 focus:border-amber-400 shadow-sm transition duration-150 ease-in-out cursor-pointer"
                          >
                            {TIME_SLOTS_AM.map((slot) => (
                              <option key={slot.value} value={slot.value}>{slot.label}</option>
                            ))}
                          </select>
                          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">▾</span>
                        </div>
                      </td>

                      {/* OT To */}
                      <td className="px-3 py-2">
                        <div className="relative inline-block w-full max-w-[140px]">
                          <select
                            value={normalizeSlotValue(r.otTo)}
                            onChange={(e) => updateField(day, 'otTo', e.target.value)}
                            className="appearance-none w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-100 focus:border-amber-400 shadow-sm transition duration-150 ease-in-out cursor-pointer"
                          >
                            {TIME_SLOTS_PM.map((slot) => (
                              <option key={slot.value} value={slot.value}>{slot.label}</option>
                            ))}
                          </select>
                          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">▾</span>
                        </div>
                      </td>

                      {/* Computed duration: total worked + overtime split */}
                      <td className="px-4 py-2">
                        {workedMins > 0 ? (
                          <div className="flex flex-col items-start gap-1">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                              title="Total time between From and To"
                            >
                              <Clock className="h-3 w-3" />
                              {formatMinutes(workedMins)}
                            </span>
                            {otMins > 0 ? (
                              <span
                                className={
                                  holiday
                                    ? 'inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-violet-50 text-violet-700 border border-violet-200'
                                    : 'inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-100'
                                }
                                title={
                                  holiday
                                    ? 'Holiday — every minute counts as overtime'
                                    : `Overtime beyond ${REGULAR_HOURS_LABEL}`
                                }
                              >
                                +{formatMinutes(otMins)} OT
                              </span>
                            ) : (
                              !holiday && (
                                <span className="text-[10px] text-emerald-600 font-medium">
                                  Within {REGULAR_HOURS_LABEL}
                                </span>
                              )
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>

                      <td className="px-3 py-2 align-top max-w-[280px]">
                        {(() => {
                          const lineCount = (r.notes || '').split(/\r?\n/).length;
                          const noteRows = Math.max(2, Math.min(lineCount, 8));
                          return (
                            <textarea
                              value={r.notes ?? ''}
                              rows={noteRows}
                              placeholder="Add a note..."
                              onChange={(e) => updateField(day, 'notes', e.target.value)}
                              className="w-full min-w-0 max-w-full px-3 py-2 border border-gray-200 rounded-lg text-sm leading-relaxed text-gray-700 placeholder-gray-400 bg-white shadow-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400 transition-colors"
                            />
                          );
                        })()}
                      </td>

                      {/* Status / Submit action */}
                      <td className="px-3 py-2 align-top">
                        <DayStatusCell
                          day={day}
                          status={r.status || STATUS.DRAFT}
                          hasAttendance={Boolean(r.attendance)}
                          submitting={submittingDays.has(day)}
                          onSubmit={() => handleSubmitDay(day)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-gray-50 text-sm font-semibold text-gray-800">
                <tr>
                  <td className="px-4 py-3" colSpan={2}>Total</td>
                  <td className="px-4 py-3 text-violet-700">
                    <div className="leading-tight">{summary.holidayDays} hol</div>
                    {summary.holidayWorkedDays > 0 && (
                      <div className="text-[10px] font-normal text-amber-700 leading-tight">
                        {summary.holidayWorkedDays} OT day{summary.holidayWorkedDays === 1 ? '' : 's'}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-emerald-700">
                    P: {summary.presentDays} <span className="text-rose-700 ml-2">A: {summary.absentDays}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-400" colSpan={2}>—</td>
                  <td className="px-4 py-3">
                    <div className="text-primary-700 leading-tight">
                      {formatMinutes(summary.totalWorkedMinutes)}
                    </div>
                    <div className="text-[10px] font-normal text-gray-500 leading-tight">
                      reg {formatMinutes(summary.regularWorkedMinutes)}
                    </div>
                    <div className="text-[10px] font-normal text-amber-700 leading-tight">
                      OT {formatMinutes(summary.totalOvertimeMinutes)}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 font-medium">{totalDays} days in month</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">—</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

// Compact badge that mirrors the auto-save state next to the Daily Log header.
// "Auto-saved at HH:MM:SS" gives the user confidence that every keystroke is
// being persisted to this browser's storage without needing a Save button.
const SaveStatusBadge = ({ status, lastSavedAt }) => {
  const time = lastSavedAt
    ? lastSavedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : null;

  if (status === 'saving') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold">
        <Loader2 className="h-3 w-3 animate-spin" />
        Saving…
      </span>
    );
  }

  if (status === 'error') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold">
        Could not save
      </span>
    );
  }

  if (status === 'saved' && time) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
        <CheckCircle2 className="h-3 w-3" />
        Saved to DB at {time}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-50 text-gray-500 border border-gray-200 text-[11px] font-semibold">
      <CheckCircle2 className="h-3 w-3 text-gray-400" />
      Auto-save on
    </span>
  );
};

// Renders the per-day Status column: either an actionable Submit button (when
// the row is still in draft) or a coloured pill reflecting the current
// approval state.
const DayStatusCell = ({ day, status, hasAttendance, submitting, onSubmit }) => {
  if (status === STATUS.APPROVED) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
        <CheckCircle2 className="h-3 w-3" />
        Approved
      </span>
    );
  }

  if (status === STATUS.PENDING) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold">
        <Loader2 className="h-3 w-3" />
        Pending
      </span>
    );
  }

  // status === draft (or anything else) → show Submit button
  const disabled = submitting || !hasAttendance;
  return (
    <button
      type="button"
      onClick={onSubmit}
      disabled={disabled}
      title={
        !hasAttendance
          ? 'Fill attendance first to submit this day'
          : `Submit day ${day} for approval`
      }
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
        disabled
          ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
          : 'bg-primary-600 text-white hover:bg-primary-700 border border-primary-600 shadow-sm'
      }`}
    >
      {submitting ? (
        <>
          <Loader2 className="h-3 w-3 animate-spin" />
          Submitting…
        </>
      ) : (
        <>
          <CheckCircle2 className="h-3 w-3" />
          Submit
        </>
      )}
    </button>
  );
};

export default TeamEmployeeMonthly;
