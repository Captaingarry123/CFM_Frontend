import React from 'react';
import { useTechDexPms } from '../../context/TechDexPmsContext';
import { KpiCard, SectionTitle } from '../shared';
import { addDays, fmtDue } from '../../utils/dateUtils';

export default function DashboardView() {
  const { jobs, TODAY, openJob } = useTechDexPms();

  const today = jobs.filter((j) => j.due === TODAY);
  const overdue = jobs.filter((j) => j.status === 'overdue');
  const week = jobs.filter((j) => j.due >= TODAY && j.due <= addDays(TODAY, 7));
  const rh = jobs.filter((j) => j.type === 'runhours');
  const comp = jobs.filter((j) => j.comp);
  const done = jobs.filter((j) => j.status === 'done').length;
  const pct = Math.round((done / Math.max(1, done + overdue.length)) * 100);

  return (
    <>
      <SectionTitle icon="fa-gauge-high" title="PMS Dashboard" sub={`MV Nordic Aurora · ${fmtDue(TODAY)}`} />
      <div className="kpi-grid">
        <KpiCard tone="green" title="PMS Compliance %" value={`${pct}%`} sub="Closed on-time / scheduled" />
        <KpiCard tone="red" title="Overdue" value={overdue.length} sub={`${overdue.filter((j) => j.crit === 'critical').length} critical`} />
        <KpiCard tone="blue" title="Today" value={today.length} sub="Daily & scheduled" />
        <KpiCard tone="amber" title="Next 7 days" value={week.length} sub="All departments" />
        <KpiCard tone="teal" title="Compliance items" value={comp.length} sub="SOLAS / MARPOL / Class / ISM" />
        <KpiCard tone="purple" title="Running-hours" value={rh.length} sub="Counter-driven" />
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--rd)' }} aria-hidden /> Overdue — immediate action
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Job UID</th>
                <th>Equipment (SFI)</th>
                <th>Type</th>
                <th>Dept</th>
                <th>Due</th>
                <th>Assigned</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {overdue.map((j) => (
                <tr key={j.uid} className={`crit-${j.crit}`}>
                  <td>
                    <span className="uid">{j.uid}</span>
                  </td>
                  <td>
                    <div className="equip">{j.equip}</div>
                    <span className="sfi">SFI {j.sfi}</span>
                  </td>
                  <td>
                    <span className={`type-tag tt-${j.type}`}>{j.type}</span>
                  </td>
                  <td>
                    <span className={`dept-tag dt-${j.dept}`}>{j.dept}</span>
                  </td>
                  <td>
                    <span className="due" style={{ color: 'var(--rd)' }}>
                      {fmtDue(j.due)}
                    </span>
                  </td>
                  <td>
                    <span className="rank">{j.rank}</span>
                  </td>
                  <td>
                    <button type="button" className="act-btn" onClick={() => openJob(j.uid)}>
                      Close out
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
