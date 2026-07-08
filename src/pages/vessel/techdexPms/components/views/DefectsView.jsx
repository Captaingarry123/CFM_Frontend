import React, { useMemo } from 'react';
import { useTechDexPms } from '../../context/TechDexPmsContext';
import { SectionTitle } from '../shared';
import { fmtDue, cap } from '../../utils/dateUtils';

export default function DefectsView() {
  const { jobs, defects, filters, setFilters, DEPTLABEL } = useTechDexPms();

  const allDef = useMemo(() => {
    const list = defects.map((d) => {
      const job = jobs.find((j) => j.uid === d.job);
      return {
        uid: d.uid,
        equip: d.equip,
        sfi: job ? job.sfi : '—',
        dept: d.dept,
        sev: d.sev,
        by: d.by,
        date: d.date,
        jobUid: d.job,
        status: job ? job.status : 'open',
        desc: job ? job.desc : ''
      };
    });
    jobs
      .filter((j) => j.type === 'corrective' && j.defect && !defects.find((d) => d.uid === j.defect))
      .forEach((j) => {
        list.push({
          uid: j.defect || j.uid,
          equip: j.equip,
          sfi: j.sfi,
          dept: j.dept,
          sev: j.crit,
          by: '—',
          date: j.due,
          jobUid: j.uid,
          status: j.status,
          desc: j.desc
        });
      });
    return list;
  }, [defects, jobs]);

  let filtered = allDef;
  if (filters.defDept && filters.defDept !== 'all') {
    filtered = filtered.filter((d) => d.dept === filters.defDept);
  }
  if (filters.defSev && filters.defSev !== 'all') {
    filtered = filtered.filter((d) => d.sev === filters.defSev);
  }

  return (
    <>
      <SectionTitle icon="fa-triangle-exclamation" title="Critical Defects & Non-Conformities" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <button
          type="button"
          className={`chip${filters.defDept === 'all' ? ' on' : ''}`}
          onClick={() => setFilters((p) => ({ ...p, defDept: 'all' }))}
        >
          All Depts
        </button>
        {['engine', 'deck', 'elec', 'bridge', 'catering', 'shared'].map((d) => (
          <button
            key={d}
            type="button"
            className={`chip${filters.defDept === d ? ' on' : ''}`}
            onClick={() => setFilters((p) => ({ ...p, defDept: d }))}
          >
            {DEPTLABEL[d]}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <div className="kpi t-total">
          <div className="v">{filtered.length}</div>
          <div className="l">Total</div>
        </div>
        <div className="kpi t-over">
          <div className="v">{filtered.filter((d) => d.sev === 'critical').length}</div>
          <div className="l">Critical</div>
        </div>
        <div className="kpi t-due">
          <div className="v">{filtered.filter((d) => d.status !== 'done').length}</div>
          <div className="l">Open</div>
        </div>
        <div className="kpi t-done">
          <div className="v">{filtered.filter((d) => d.status === 'done').length}</div>
          <div className="l">Closed</div>
        </div>
      </div>

      {filtered.length ? (
        <div className="card">
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Defect UID</th>
                  <th>Equipment</th>
                  <th>Severity</th>
                  <th>Dept</th>
                  <th>Raised</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.uid}>
                    <td>
                      <span className="uid">{d.uid}</span>
                    </td>
                    <td>
                      <div className="equip">{d.equip}</div>
                      <small>{d.desc}</small>
                    </td>
                    <td>
                      <span className={`eh-defect-sev sev-${d.sev}`}>{cap(d.sev)}</span>
                    </td>
                    <td>
                      <span className={`dept-tag dt-${d.dept}`}>{DEPTLABEL[d.dept]}</span>
                    </td>
                    <td>{fmtDue(d.date)}</td>
                    <td>
                      <span className={`status st-${d.status === 'done' ? 'done' : 'due'}`}>
                        {d.status === 'done' ? 'Closed' : 'Open'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <i className="fa-solid fa-circle-check" aria-hidden />
          <div>No defects match the current filters</div>
        </div>
      )}
    </>
  );
}
