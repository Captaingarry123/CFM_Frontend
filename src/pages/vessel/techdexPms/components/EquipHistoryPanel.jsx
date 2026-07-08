import React, { useMemo } from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';
import { sfiCodesMatch } from '../utils/sfiUtils';
import { getPlanDueStatus } from '../utils/planUtils';
import { fmtDue } from '../utils/dateUtils';

const TABS = [
  { id: 'plans', label: 'Maint Plans', icon: 'fa-calendar-check' },
  { id: 'jobs', label: 'Jobs', icon: 'fa-clipboard-list' },
  { id: 'daily', label: 'Daily Readings', icon: 'fa-gauge-high' },
  { id: 'defects', label: 'Defects', icon: 'fa-triangle-exclamation' }
];

export default function EquipHistoryPanel() {
  const {
    filters,
    ehTab,
    setEhTab,
    jobs,
    defects,
    maintPlans,
    dailyRecords,
    equipHours,
    TODAY
  } = useTechDexPms();

  const equip = filters.equipFilter;
  const today = useMemo(() => new Date(TODAY), [TODAY]);

  const plans = useMemo(() => {
    if (!equip) return [];
    return maintPlans.filter(
      (p) =>
        sfiCodesMatch(p.sfi, equip.code) ||
        p.equipUid === equip.uid ||
        sfiCodesMatch(equip.code, p.sfi)
    );
  }, [equip, maintPlans]);

  const eqJobs = useMemo(() => {
    if (!equip) return [];
    return jobs.filter((j) => sfiCodesMatch(j.sfi, equip.code));
  }, [equip, jobs]);

  const logs = useMemo(() => {
    if (!equip) return [];
    return dailyRecords.filter(
      (r) => sfiCodesMatch(r.sfi, equip.code) || r.equipUid === equip.uid
    );
  }, [equip, dailyRecords]);

  const eqDefects = useMemo(() => {
    if (!equip) return [];
    return defects.filter(
      (d) => sfiCodesMatch(d.sfi, equip.code) || d.equipUid === equip.uid
    );
  }, [equip, defects]);

  if (!equip) return null;

  return (
    <div style={{ padding: '0 16px 16px' }}>
      <div className="equip-hist">
        <div className="equip-hist-header">
          <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--brand)' }} aria-hidden />
          <h4>Equipment History — {equip.name}</h4>
          <button type="button" className="daily-log-btn">
            <i className="fa-solid fa-gauge-high" aria-hidden /> Daily Reading
          </button>
        </div>

        <div className="eh-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`eh-tab${ehTab === tab.id ? ' on' : ''}`}
              style={{ border: 'none', background: 'transparent', fontFamily: 'inherit' }}
              onClick={() => setEhTab(tab.id)}
            >
              <i className={`fa-solid ${tab.icon}`} aria-hidden /> {tab.label}
            </button>
          ))}
        </div>

        <div className="eh-content">
          {ehTab === 'plans' && (
            <>
              {plans.length > 0 ? (
                <table className="mini-tbl">
                  <thead>
                    <tr>
                      <th>Task Code</th>
                      <th>Maintenance Task</th>
                      <th>Interval</th>
                      <th>Last Done</th>
                      <th>Next Due</th>
                      <th>Status</th>
                      <th>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plans.map((p) => {
                      const due = getPlanDueStatus(p, today, equipHours);
                      const intLabel =
                        p.intType === 'hours' ? `${p.intVal} hrs` : `${p.intVal} ${p.calUnit}`;
                      let nextDueLabel = due.dueDate;
                      if (p.intType === 'hours') {
                        const hrs = equipHours[p.equipUid];
                        const cur = hrs ? hrs.current : 0;
                        const nextH = p.lastHours + p.intVal;
                        nextDueLabel = `${nextH}h (${nextH - cur}h rem)`;
                      }
                      const statusStyle =
                        due.status === 'overdue'
                          ? { color: 'var(--rd)', fontWeight: 700 }
                          : due.status === 'due'
                            ? { color: '#E65100', fontWeight: 700 }
                            : { color: 'var(--gn)' };
                      const prioLabel =
                        p.priority === 'A' ? (
                          <span style={{ color: 'var(--rd)' }}>A-Critical</span>
                        ) : p.priority === 'B' ? (
                          <span style={{ color: '#E65100' }}>B-Essential</span>
                        ) : (
                          <span>C-Routine</span>
                        );
                      return (
                        <tr key={p.id}>
                          <td>
                            <span className="sfi" style={{ fontSize: 11 }}>
                              {p.taskCode}
                            </span>
                          </td>
                          <td>
                            {p.task}
                            {p.classReq ? (
                              <i
                                className="fa-solid fa-shield-halved"
                                style={{ color: 'var(--brand)', marginLeft: 4 }}
                                title="Class requirement"
                                aria-hidden
                              />
                            ) : null}
                          </td>
                          <td>{intLabel}</td>
                          <td>
                            {p.lastDate}
                            {p.intType === 'hours' ? ` @ ${p.lastHours}h` : ''}
                          </td>
                          <td>{nextDueLabel}</td>
                          <td style={statusStyle}>{due.status.toUpperCase()}</td>
                          <td>{prioLabel}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="eh-empty">
                  <i className="fa-solid fa-calendar-plus" style={{ color: '#999' }} aria-hidden />
                  No maintenance plans defined for this equipment
                </div>
              )}
              <div style={{ marginTop: 8 }}>
                <button type="button" className="daily-log-btn">
                  <i className="fa-solid fa-plus" aria-hidden /> Add Maintenance Plan
                </button>
              </div>
            </>
          )}

          {ehTab === 'jobs' && (
            <>
              {eqJobs.length > 0 ? (
                <table className="mini-tbl">
                  <thead>
                    <tr>
                      <th>Job</th>
                      <th>Type</th>
                      <th>Due</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {eqJobs.map((j) => {
                      const statusStyle =
                        j.status === 'overdue'
                          ? { color: 'var(--rd)', fontWeight: 700 }
                          : j.status === 'due'
                            ? { color: '#E65100' }
                            : undefined;
                      return (
                        <tr key={j.uid}>
                          <td>{j.equip}</td>
                          <td>
                            <span className="badge">{j.type}</span>
                          </td>
                          <td>
                            {fmtDue(j.due)}
                            {j.rh ? ` · ${j.rh}` : ''}
                          </td>
                          <td style={statusStyle}>{j.status}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="eh-empty">
                  <i className="fa-solid fa-circle-check" style={{ color: 'var(--gn)' }} aria-hidden />
                  No jobs for this equipment
                </div>
              )}
            </>
          )}

          {ehTab === 'daily' && (
            <>
              {logs.length > 0 ? (
                <table className="mini-tbl">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Value</th>
                      <th>Unit</th>
                      <th>By</th>
                      <th>Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((r) => (
                      <tr key={r.id}>
                        <td>{r.date}</td>
                        <td>{r.type}</td>
                        <td>
                          <b>{r.value}</b>
                        </td>
                        <td>{r.unit}</td>
                        <td>{r.by}</td>
                        <td>{r.remarks || ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="eh-empty">
                  <i className="fa-solid fa-chart-line" style={{ color: '#999' }} aria-hidden />
                  No daily records logged yet
                </div>
              )}
            </>
          )}

          {ehTab === 'defects' && (
            <>
              {eqDefects.length > 0 ? (
                <table className="mini-tbl">
                  <thead>
                    <tr>
                      <th>Defect</th>
                      <th>Severity</th>
                      <th>Status</th>
                      <th>Raised</th>
                    </tr>
                  </thead>
                  <tbody>
                    {eqDefects.map((d) => (
                      <tr key={d.uid || d.id}>
                        <td>{d.equip || d.desc}</td>
                        <td>{d.severity || '—'}</td>
                        <td>{d.status || '—'}</td>
                        <td>{d.date || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="eh-empty">
                  <i className="fa-solid fa-circle-check" style={{ color: 'var(--gn)' }} aria-hidden />
                  No defects raised against this equipment
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
