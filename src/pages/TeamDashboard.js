import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogOut, Users, ChevronRight, UserCheck, Clock } from 'lucide-react';
import {
  TEAM_AUTH_KEY,
  TEAM_EMPLOYEES,
  toMonthKey,
  monthLabel,
  daysInMonth,
  getMonthRecords,
  summarizeMonth,
  formatMinutes,
} from './teamData';

const TeamDashboard = () => {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [tick, setTick] = useState(0); // forces summary recompute when storage changes

  useEffect(() => {
    try {
      const raw = localStorage.getItem(TEAM_AUTH_KEY);
      if (!raw) {
        setIsAuthed(false);
      } else {
        const parsed = JSON.parse(raw);
        setIsAuthed(Boolean(parsed?.email));
      }
    } catch (_) {
      setIsAuthed(false);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (!e || e.key === null || e.key === 'crewdex:teamRecords') {
        setTick((t) => t + 1);
      }
    };
    window.addEventListener('storage', onStorage);
    const onFocus = () => setTick((t) => t + 1);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  const session = useMemo(() => {
    try {
      const raw = localStorage.getItem(TEAM_AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }, [authChecked]);

  const currentMonth = useMemo(() => toMonthKey(new Date()), []);
  const totalDaysThisMonth = useMemo(() => daysInMonth(currentMonth), [currentMonth]);

  const employeeSummaries = useMemo(() => {
    return TEAM_EMPLOYEES.map((emp) => {
      const records = getMonthRecords(emp.id, currentMonth);
      const s = summarizeMonth(records, totalDaysThisMonth, currentMonth);
      return { ...emp, ...s };
    });
  }, [currentMonth, totalDaysThisMonth, tick]);

  const handleLogout = () => {
    try {
      localStorage.removeItem(TEAM_AUTH_KEY);
    } catch (_) {
      // ignore
    }
    navigate('/team', { replace: true });
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600" />
      </div>
    );
  }

  if (!isAuthed) {
    return <Navigate to="/team" replace />;
  }

  const getInitials = (name) =>
    String(name || '')
      .split(/\s+/)
      .map((s) => s[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/Crewdex.png?v=1" alt="Logo" className="h-9 w-auto" />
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome{session?.email ? `, ${session.email}` : ''}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Track daily tasks completed and overtime for each team member.
            </p>
          </div>
          <div className="text-xs uppercase tracking-wide text-gray-500 font-semibold">
            Current month: <span className="text-primary-700">{monthLabel(currentMonth)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {employeeSummaries.map((emp) => (
            <button
              key={emp.id}
              type="button"
              onClick={() => navigate(`/team/employee/${emp.id}`)}
              className="group text-left rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <div className={`h-2 bg-gradient-to-r ${emp.color}`} />
              <div className="p-5">
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${emp.color} text-white flex items-center justify-center font-bold text-base shadow-md`}>
                    {getInitials(emp.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 truncate group-hover:text-primary-700 transition-colors">
                      {emp.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate">{emp.role}</div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all" />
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
                        <span className="text-amber-700">OT: {emp.holidayWorkedDays}d</span>
                      )}
                    </div>
                  </div>
                  <div className="rounded-lg bg-amber-50 border border-amber-100 p-3">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide font-semibold text-amber-700">
                      <Clock className="h-3.5 w-3.5" />
                      Overtime
                    </div>
                    <div className="text-xl font-bold text-amber-900 mt-1">
                      {formatMinutes(emp.totalOvertimeMinutes)}
                    </div>
                    {emp.holidayOvertimeMinutes > 0 && (
                      <div className="text-[10px] text-violet-700 font-semibold mt-0.5">
                        Holiday OT: {formatMinutes(emp.holidayOvertimeMinutes)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3 text-[11px] text-gray-500">
                  {(emp.presentDays + emp.absentDays) > 0
                    ? `${emp.presentDays + emp.absentDays} day${(emp.presentDays + emp.absentDays) === 1 ? '' : 's'} logged this month`
                    : 'No entries yet — click to log activity'}
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 mt-6 text-center">
          Tip: Click any employee to log attendance, overtime, and download the monthly PDF report.
        </p>
      </main>
    </div>
  );
};

export default TeamDashboard;
