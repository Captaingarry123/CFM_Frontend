import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import FixedSidebar from '../components/FixedSidebar';
import PageLayout from '../components/PageLayout';
import {
  Users2,
  UserCheck,
  Clock,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Inbox,
  CalendarDays,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import {
  TEAM_EMPLOYEES,
  STATUS,
  getEmployeeById,
  toMonthKey,
  monthLabel,
  daysInMonth,
  dayOfWeekLabel,
  getMonthRecords,
  summarizeMonth,
  formatMinutes,
  computeOvertimeMinutes,
  computeWorkedMinutes,
  REGULAR_HOURS_LABEL,
  titleAttendance,
  isHoliday,
  fetchAllRecordsForMonth,
  approveDayRecord,
} from './teamData';

const getInitials = (name) =>
  String(name || '')
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

const AdminTeamManagement = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const [tick, setTick] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const currentMonth = useMemo(() => toMonthKey(new Date()), []);
  const totalDaysThisMonth = useMemo(
    () => daysInMonth(currentMonth),
    [currentMonth]
  );

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setLoadError(false);
      try {
        await fetchAllRecordsForMonth(currentMonth);
        if (!cancelled) setTick((t) => t + 1);
      } catch (_) {
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [currentMonth]);

  const handleRefresh = async () => {
    setLoading(true);
    setLoadError(false);
    try {
      await fetchAllRecordsForMonth(currentMonth);
      setTick((t) => t + 1);
    } catch (_) {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  const employeeSummaries = useMemo(() => {
    return TEAM_EMPLOYEES.map((emp) => {
      const records = getMonthRecords(emp.id, currentMonth);
      const s = summarizeMonth(records, totalDaysThisMonth, currentMonth);
      let pendingCount = 0;
      let approvedCount = 0;
      Object.values(records).forEach((rec) => {
        if (rec?.status === STATUS.PENDING) pendingCount += 1;
        else if (rec?.status === STATUS.APPROVED) approvedCount += 1;
      });
      return { ...emp, ...s, pendingCount, approvedCount };
    });
  }, [currentMonth, totalDaysThisMonth, tick]);

  // Flat list of every pending submission across all employees, sorted by
  // (employeeName, day) for a stable approvals queue.
  const pendingRows = useMemo(() => {
    const rows = [];
    TEAM_EMPLOYEES.forEach((emp) => {
      const records = getMonthRecords(emp.id, currentMonth);
      Object.keys(records).forEach((dayKey) => {
        const r = records[dayKey];
        if (r?.status !== STATUS.PENDING) return;
        const day = Number(dayKey);
        rows.push({
          employee: emp,
          day,
          dayOfWeek: dayOfWeekLabel(currentMonth, day),
          holiday: isHoliday(currentMonth, day),
          ...r,
        });
      });
    });
    rows.sort((a, b) => {
      const byName = a.employee.name.localeCompare(b.employee.name);
      if (byName !== 0) return byName;
      return a.day - b.day;
    });
    return rows;
  }, [currentMonth, tick]);

  const [approvingKeys, setApprovingKeys] = useState(() => new Set());

  const handleApprove = async (employeeId, day) => {
    const key = `${employeeId}:${day}`;
    setApprovingKeys((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    try {
      await approveDayRecord(employeeId, currentMonth, day);
      // Refresh the whole month so summaries + cards + pending list all stay
      // consistent with the server state.
      await fetchAllRecordsForMonth(currentMonth);
      setTick((t) => t + 1);
      const emp = getEmployeeById(employeeId);
      toast.success(`Approved · ${emp?.name || 'Team member'} · Day ${day}`);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Could not approve this day.';
      toast.error(msg);
    } finally {
      setApprovingKeys((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    }
  };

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
            <p className="text-xs text-gray-500">Internal team attendance & overtime</p>
          </div>
        </div>
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Logged-in Team</h2>
            <p className="text-sm text-gray-500 mt-1">
              The internal team members who sign into the Team Portal. Stats reflect the current month.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs uppercase tracking-wide text-gray-500 font-semibold">
              Current month:{' '}
              <span className="text-primary-700">{monthLabel(currentMonth)}</span>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-gray-200 bg-white text-xs font-semibold text-gray-600 hover:text-primary-700 hover:border-primary-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Refresh from server"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {loadError && (
          <div className="mb-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
            <AlertTriangle className="h-4 w-4" />
            Couldn't reach the server — showing the last known data. Click Refresh to retry.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {employeeSummaries.map((emp) => (
            <button
              key={emp.id}
              type="button"
              onClick={() => navigate(`/admin/team-management/${emp.id}`)}
              title={`Open ${emp.name}'s approved entries`}
              className="group text-left rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:border-primary-200 hover:-translate-y-0.5 transition-all overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2"
            >
              <div className={`h-2 bg-gradient-to-r ${emp.color}`} />
              <div className="p-5">
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 rounded-full bg-gradient-to-br ${emp.color} text-white flex items-center justify-center font-bold text-base shadow-md`}
                  >
                    {getInitials(emp.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 truncate">
                      {emp.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {emp.role}
                    </div>
                  </div>
                  {emp.pendingCount > 0 && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wide border border-amber-200"
                      title={`${emp.pendingCount} day${emp.pendingCount === 1 ? '' : 's'} awaiting approval`}
                    >
                      <Loader2 className="h-3 w-3" />
                      {emp.pendingCount} pending
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-3">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide font-semibold text-emerald-700">
                      <UserCheck className="h-3.5 w-3.5" />
                      Present
                    </div>
                    <div className="text-xl font-bold text-emerald-900 mt-1">
                      {emp.presentDays}
                      <span className="text-xs font-medium text-emerald-700 ml-1">
                        / {totalDaysThisMonth - emp.holidayDays}
                      </span>
                    </div>
                    <div className="text-[10px] font-semibold mt-0.5 space-x-2">
                      {emp.absentDays > 0 && (
                        <span className="text-rose-700">Abs: {emp.absentDays}</span>
                      )}
                      <span className="text-violet-700">Hol: {emp.holidayDays}</span>
                      {emp.holidayWorkedDays > 0 && (
                        <span className="text-amber-700">
                          OT: {emp.holidayWorkedDays}d
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="rounded-lg bg-white border border-gray-100 p-3">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide font-semibold text-primary-700">
                      <Clock className="h-3.5 w-3.5" />
                      Total Hours
                    </div>
                    <div className="text-[10px] text-gray-500 mt-2 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span>Regular ({REGULAR_HOURS_LABEL}/day)</span>
                        <span className="text-emerald-700 font-semibold">{formatMinutes(emp.regularWorkedMinutes)}</span>
                      </div>
                      <div className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-2 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-amber-800">reg OT</span>
                          <span className="text-base font-bold text-amber-700">{formatMinutes(emp.regularOvertimeMinutes)}</span>
                        </div>
                        <div className="flex items-center justify-between text-[9px]">
                          <span className="text-violet-700/80">└ hol OT</span>
                          <span className="text-violet-700 font-semibold">{formatMinutes(emp.holidayOvertimeMinutes)}</span>
                        </div>
                        <div className="flex items-center justify-between pt-1 border-t border-amber-200/80">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-amber-800">Overtime</span>
                          <span className="text-xs font-bold text-amber-700">{formatMinutes(emp.totalOvertimeMinutes)}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-gray-200">
                        <span className="text-[10px] font-semibold text-gray-700">Total</span>
                        <span className="text-sm font-bold text-gray-900">{formatMinutes(emp.totalWorkedMinutes)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-[11px] text-gray-500">
                    {(emp.presentDays + emp.absentDays) > 0
                      ? `${emp.presentDays + emp.absentDays} day${
                          emp.presentDays + emp.absentDays === 1 ? '' : 's'
                        } logged this month`
                      : 'No entries yet'}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary-700 group-hover:text-primary-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {emp.approvedCount} approved
                    <ChevronRight className="h-3.5 w-3.5 ml-0.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Pending approvals queue */}
        <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Inbox className="h-4 w-4 text-amber-600" />
                Pending Approvals — {monthLabel(currentMonth)}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Days submitted by the team that need your review.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                pendingRows.length === 0
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {pendingRows.length === 0 ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <Loader2 className="h-3 w-3" />
              )}
              {pendingRows.length === 0
                ? 'All caught up'
                : `${pendingRows.length} pending`}
            </span>
          </div>

          {pendingRows.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-gray-500">
              No pending submissions for this month.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wide">
                  <tr>
                    <th className="px-4 py-2.5 text-left font-semibold">Employee</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-20">Day</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-20">DOW</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-28">Attendance</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-28">OT From</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-28">OT To</th>
                    <th className="px-4 py-2.5 text-left font-semibold w-24">Duration</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Notes</th>
                    <th className="px-4 py-2.5 text-right font-semibold w-32">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pendingRows.map((row) => {
                    const key = `${row.employee.id}:${row.day}`;
                    const approving = approvingKeys.has(key);
                    const workedMins = computeWorkedMinutes(row.otFrom, row.otTo);
                    const otMins     = computeOvertimeMinutes(row.otFrom, row.otTo, { holiday: row.holiday });
                    return (
                      <tr key={key} className="hover:bg-amber-50/40 transition-colors">
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-2">
                            <div
                              className={`h-7 w-7 rounded-full bg-gradient-to-br ${row.employee.color} text-white flex items-center justify-center text-[10px] font-bold`}
                            >
                              {getInitials(row.employee.name)}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-gray-900 truncate">
                                {row.employee.name}
                              </div>
                              <div className="text-[10px] text-gray-500 truncate">
                                {row.employee.role}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-2">
                          <div className="inline-flex items-center gap-1 text-sm font-semibold text-gray-900">
                            <CalendarDays className="h-3.5 w-3.5 text-gray-400" />
                            {row.day}
                          </div>
                        </td>
                        <td
                          className={`px-4 py-2 text-xs ${
                            row.holiday ? 'text-violet-700 font-semibold' : 'text-gray-700'
                          }`}
                        >
                          {row.dayOfWeek}
                          {row.holiday && (
                            <span className="ml-1 text-[9px] uppercase font-bold">Hol</span>
                          )}
                        </td>
                        <td className="px-4 py-2">
                          <span className="text-xs font-semibold text-gray-800">
                            {titleAttendance(row.attendance) || '—'}
                          </span>
                        </td>
                        <td className="px-4 py-2 text-xs text-gray-700">
                          {row.otFrom || '—'}
                        </td>
                        <td className="px-4 py-2 text-xs text-gray-700">
                          {row.otTo || '—'}
                        </td>
                        <td className="px-4 py-2">
                          {workedMins > 0 ? (
                            <div className="flex flex-col items-start gap-1">
                              <span
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                                title="Total worked time"
                              >
                                <Clock className="h-3 w-3" />
                                {formatMinutes(workedMins)}
                              </span>
                              {otMins > 0 && (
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
                                  +{formatMinutes(otMins)} OT
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-2 align-top min-w-[260px]">
                          <div className="text-xs text-gray-700 whitespace-pre-wrap break-words leading-relaxed">
                            {row.notes || '—'}
                          </div>
                        </td>
                        <td className="px-4 py-2 text-right">
                          <button
                            type="button"
                            onClick={() => handleApprove(row.employee.id, row.day)}
                            disabled={approving}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                              approving
                                ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                                : 'bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-600 shadow-sm'
                            }`}
                          >
                            {approving ? (
                              <>
                                <Loader2 className="h-3 w-3 animate-spin" />
                                Approving…
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="h-3 w-3" />
                                Approve
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Data source: Team Portal records. Use the Team Portal at <span className="font-semibold">/team</span> to log daily attendance & overtime — entries here update automatically.
        </p>
      </div>
    </PageLayout>
  );
};

export default AdminTeamManagement;
