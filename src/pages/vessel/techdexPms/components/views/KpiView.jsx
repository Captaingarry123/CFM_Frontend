import React, { useMemo } from 'react';
import { useTechDexPms } from '../../context/TechDexPmsContext';
import { KpiCard, SectionTitle } from '../shared';
import { regFamily } from '../../utils/jobUtils';

export default function KpiView() {
  const { jobs, DEPTS } = useTechDexPms();
  const total = jobs.length;
  const over = jobs.filter((j) => j.status === 'overdue');
  const done = jobs.filter((j) => j.status === 'done').length;
  const comp = jobs.filter((j) => j.comp);
  const pct = Math.round((done / Math.max(1, done + over.length)) * 100);

  const byDept = useMemo(() => {
    const map = {};
    jobs.forEach((j) => {
      map[j.dept] = (map[j.dept] || 0) + 1;
    });
    return map;
  }, [jobs]);

  const byReg = useMemo(() => {
    const map = {};
    jobs.forEach((j) => {
      const f = regFamily(j.reg);
      map[f] = (map[f] || 0) + 1;
    });
    return map;
  }, [jobs]);

  const maxD = Math.max(...Object.values(byDept), 1);
  const maxR = Math.max(...Object.values(byReg), 1);

  return (
    <>
      <SectionTitle icon="fa-chart-line" title="KPIs & Reporting" sub="Metric pack — exportable for management & class review" />
      <div className="kpi-grid">
        <KpiCard tone="green" title="PMS Compliance %" value={`${pct}%`} sub="Target ≥95%" />
        <KpiCard tone="red" title="Critical overdue" value={over.filter((j) => j.crit === 'critical').length} sub="Must be zero" />
        <KpiCard tone="amber" title="Total overdue" value={over.length} sub="Across fleet" />
        <KpiCard tone="blue" title="Deferred to DD" value={jobs.filter((j) => j.status === 'deferred').length} sub="DMO pool" />
        <KpiCard tone="teal" title="Compliance coverage" value={`${Math.round((comp.length / Math.max(1, total)) * 100)}%`} sub="With reg anchor" />
        <KpiCard tone="purple" title="Closed jobs" value={done} sub="This period" />
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-chart-simple" aria-hidden /> Jobs by department
          </h3>
        </div>
        <div style={{ padding: '15px 18px' }}>
          {DEPTS.map((dp) => {
            const v = byDept[dp.id] || 0;
            return (
              <div key={dp.id} className="bar-row">
                <span className="bl">{dp.label}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(v / maxD) * 100}%`, background: `var(--${dp.id})` }}>
                    {v || ''}
                  </div>
                </div>
                <span className="bv">{v}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-scale-balanced" aria-hidden /> Coverage by regulatory driver
          </h3>
        </div>
        <div style={{ padding: '15px 18px' }}>
          {Object.keys(byReg)
            .sort((a, b) => byReg[b] - byReg[a])
            .map((r) => (
              <div key={r} className="bar-row">
                <span className="bl">{r}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(byReg[r] / maxR) * 100}%` }}>
                    {byReg[r]}
                  </div>
                </div>
                <span className="bv">{byReg[r]}</span>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
