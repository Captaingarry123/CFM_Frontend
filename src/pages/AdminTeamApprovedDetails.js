import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import FixedSidebar from '../components/FixedSidebar';
import PageLayout from '../components/PageLayout';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Inbox,
  Loader2,
  RefreshCw,
  StickyNote,
  UserCheck,
  Users2,
  AlertTriangle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import {
  STATUS,
  getEmployeeById,
  toMonthKey,
  monthLabel,
  daysInMonth,
  dayOfWeekLabel,
  parseMonthKey,
  shiftMonthKey,
  isHoliday,
  fetchMonthRecords,
  formatMinutes,
  computeWorkedMinutes,
  computeOvertimeMinutes,
  titleAttendance,
  REGULAR_HOURS_LABEL,
} from './teamData';

const getInitials = (name) =>
  String(name || '')
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

const formatApprovedAt = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Full-page admin view that mirrors the team monthly page layout but only
// shows entries that have been APPROVED. Reached by clicking an employee
// card on /admin/team-management.
const AdminTeamApprovedDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const employee = useMemo(() => getEmployeeById(id), [id]);

  const [monthKey, setMonthKey] = useState(() => toMonthKey(new Date()));
  const [records, setRecords] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const totalDays = useMemo(() => daysInMonth(monthKey), [monthKey]);
  const { year, monthIdx } = useMemo(() => parseMonthKey(monthKey), [monthKey]);
  const today = useMemo(() => new Date(), []);
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === monthIdx;

  const reload = useCallback(async () => {
    if (!employee) return;
    setLoading(true);
    setLoadError(false);
    try {
      const fresh = await fetchMonthRecords(employee.id, monthKey);
      setRecords(fresh);
    } catch (_) {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [employee, monthKey]);

  useEffect(() => { reload(); }, [reload]);

  const handleRefresh = async () => {
    try {
      await reload();
      toast.success('Refreshed');
    } catch (_) { /* error already toasted via state */ }
  };

  // Filter to APPROVED rows, then enrich with derived fields.
  const approvedRows = useMemo(() => {
    const rows = [];
    Object.keys(records).forEach((dayKey) => {
      const r = records[dayKey];
      if (r?.status !== STATUS.APPROVED) return;
      const day = Number(dayKey);
      const holiday = isHoliday(monthKey, day);
      rows.push({
        day,
        dayOfWeek: dayOfWeekLabel(monthKey, day),
        holiday,
        workedMins: computeWorkedMinutes(r.otFrom, r.otTo),
        otMins: computeOvertimeMinutes(r.otFrom, r.otTo, { holiday }),
        ...r,
      });
    });
    rows.sort((a, b) => a.day - b.day);
    return rows;
  }, [records, monthKey]);

  const totals = useMemo(() => {
    let workedMins = 0;
    let regularMins = 0;
    let otMins = 0;
    let regularOvertimeMinutes = 0;
    let holidayOvertimeMinutes = 0;
    let presentDays = 0;
    let absentDays = 0;
    let holidayWorkedDays = 0;
    approvedRows.forEach((r) => {
      workedMins += r.workedMins;
      otMins += r.otMins;
      regularMins += r.workedMins - r.otMins;
      if (r.holiday) holidayOvertimeMinutes += r.otMins;
      else regularOvertimeMinutes += r.otMins;
      if (r.attendance === 'present') presentDays += 1;
      else if (r.attendance === 'absent') absentDays += 1;
      if (r.holiday && r.attendance === 'overtime') holidayWorkedDays += 1;
    });
    return {
      count: approvedRows.length,
      workedMins,
      regularMins,
      otMins,
      regularOvertimeMinutes,
      holidayOvertimeMinutes,
      totalOvertimeMinutes: regularOvertimeMinutes + holidayOvertimeMinutes,
      presentDays,
      absentDays,
      holidayWorkedDays,
    };
  }, [approvedRows]);

  if (!employee) return <Navigate to="/admin/team-management" replace />;

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <div className="h-10 w-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mr-3">
            <Users2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
              Team Management
            </h1>
            <p className="text-xs text-gray-500">Approved attendance & overtime</p>
          </div>
        </div>
      }
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          type="button"
          onClick={() => navigate('/admin/team-management')}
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
              <div
                className={`h-14 w-14 rounded-full bg-gradient-to-br ${employee.color} text-white flex items-center justify-center font-bold text-lg shadow-md`}
              >
                {getInitials(employee.name)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{employee.name}</h2>
                <p className="text-sm text-gray-500">{employee.role}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  Showing only days that have been approved.
                </p>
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

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Approved Days
            </div>
            <div className="text-2xl font-bold text-gray-900 mt-1">{totals.count}</div>
            <div className="text-[11px] text-gray-500 mt-0.5">
              {totals.count === 0 ? 'No approvals yet' : `out of ${totalDays} days`}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide font-semibold text-emerald-700">
              <UserCheck className="h-4 w-4" />
              Present
            </div>
            <div className="text-2xl font-bold text-gray-900 mt-1">{totals.presentDays}</div>
            <div className="text-[11px] text-gray-500 mt-0.5">
              {totals.absentDays > 0 ? `Absent: ${totals.absentDays}` : 'No absences approved'}
              {totals.holidayWorkedDays > 0 && (
                <span className="text-amber-700 ml-2">· Hol OT: {totals.holidayWorkedDays}d</span>
              )}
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
                <span className="text-emerald-700 font-semibold">{formatMinutes(totals.regularMins)}</span>
              </div>

              <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-amber-800">reg OT</span>
                  <span className="text-xl font-bold text-amber-700">{formatMinutes(totals.regularOvertimeMinutes)}</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-violet-700/80">└ hol OT</span>
                  <span className="text-violet-700 font-semibold">{formatMinutes(totals.holidayOvertimeMinutes)}</span>
                </div>
                <div className="flex items-center justify-between pt-1.5 mt-0.5 border-t border-amber-200/80">
                  <span className="text-xs font-bold uppercase tracking-wide text-amber-800">Overtime</span>
                  <span className="text-sm font-bold text-amber-700">{formatMinutes(totals.totalOvertimeMinutes)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 mt-1 border-t border-gray-200">
                <span className="text-xs font-semibold text-gray-700">Total</span>
                <span className="text-lg font-bold text-gray-900">{formatMinutes(totals.workedMins)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Approved log */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-5 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Approved Entries — {monthLabel(monthKey)}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Only days you've approved show up here. Pending submissions stay on the Team Management page.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {loading && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-semibold">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Loading…
                </span>
              )}
              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-gray-200 bg-white text-[11px] font-semibold text-gray-600 hover:text-primary-700 hover:border-primary-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Refresh from server"
              >
                <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>

          {loadError && (
            <div className="px-5 py-2 flex items-center gap-2 bg-amber-50 border-b border-amber-200 text-amber-800 text-xs font-semibold">
              <AlertTriangle className="h-4 w-4" />
              Couldn't reach the server — showing the last loaded data. Click Refresh to retry.
            </div>
          )}

          {approvedRows.length === 0 ? (
            <div className="px-6 py-16 flex flex-col items-center justify-center text-center">
              <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-3">
                <Inbox className="h-7 w-7 text-emerald-500" />
              </div>
              <p className="text-sm font-semibold text-gray-700">No approved entries</p>
              <p className="text-xs text-gray-500 mt-1 max-w-md">
                {employee.name.split(' ')[0]} has no approved days for {monthLabel(monthKey)} yet.
                Approve their submissions from the Team Management page to see them here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wide">
                  <tr>
                    <th className="px-4 py-2.5 text-left font-semibold w-16">Date</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-16">Day</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-24">Type</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-28">Attendance</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-24">From</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-24">To</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-32">Duration</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Notes</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-36">Approved</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {approvedRows.map((row) => (
                    <tr
                      key={row.day}
                      className={`hover:bg-emerald-50/30 transition-colors ${
                        row.holiday ? 'bg-violet-50/30' : ''
                      }`}
                    >
                      <td className="px-4 py-2 font-semibold text-gray-900 whitespace-nowrap">
                        {row.day}
                      </td>
                      <td
                        className={`px-4 py-2 text-xs ${
                          row.holiday ? 'text-violet-700 font-semibold' : 'text-gray-700'
                        }`}
                      >
                        {row.dayOfWeek}
                      </td>
                      <td className="px-4 py-2">
                        {row.holiday ? (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-violet-100 text-violet-700 border border-violet-200">
                            Holiday
                          </span>
                        ) : (
                          <span className="text-[11px] text-gray-400">Working</span>
                        )}
                      </td>
                      <td className="px-4 py-2 text-xs font-semibold text-gray-800">
                        {titleAttendance(row.attendance) || '—'}
                      </td>
                      <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                        {row.otFrom || '—'}
                      </td>
                      <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                        {row.otTo || '—'}
                      </td>
                      <td className="px-4 py-2">
                        {row.workedMins > 0 ? (
                          <div className="flex flex-col items-start gap-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200">
                              <Clock className="h-3 w-3" />
                              {formatMinutes(row.workedMins)}
                            </span>
                            {row.otMins > 0 && (
                              <span
                                className={
                                  row.holiday
                                    ? 'inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-violet-50 text-violet-700 border border-violet-200'
                                    : 'inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-100'
                                }
                                title={
                                  row.holiday
                                    ? 'Holiday — all minutes count as overtime'
                                    : `Overtime beyond ${REGULAR_HOURS_LABEL}`
                                }
                              >
                                +{formatMinutes(row.otMins)} OT
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-2 align-top min-w-[220px]">
                        {row.notes ? (
                          <div className="text-xs text-gray-700 whitespace-pre-wrap break-words leading-relaxed flex items-start gap-1.5">
                            <StickyNote className="h-3 w-3 mt-0.5 text-gray-400 flex-shrink-0" />
                            <span>{row.notes}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
                          <CheckCircle2 className="h-3 w-3" />
                          {formatApprovedAt(row.approvedAt) || 'Approved'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50 text-sm font-semibold text-gray-800">
                  <tr>
                    <td className="px-4 py-3" colSpan={3}>Total</td>
                    <td className="px-4 py-3 text-emerald-700">
                      P: {totals.presentDays}
                      {totals.absentDays > 0 && (
                        <span className="text-rose-700 ml-2">A: {totals.absentDays}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-400" colSpan={2}>—</td>
                    <td className="px-4 py-3">
                      <div className="text-primary-700 leading-tight">
                        {formatMinutes(totals.workedMins)}
                      </div>
                      <div className="text-[10px] font-normal text-gray-500 leading-tight">
                        reg {formatMinutes(totals.regularMins)}
                      </div>
                      <div className="text-[10px] font-normal text-amber-700 leading-tight">
                        OT {formatMinutes(totals.otMins)}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 font-medium">
                      {totals.count} approved day{totals.count === 1 ? '' : 's'}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">—</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default AdminTeamApprovedDetails;
