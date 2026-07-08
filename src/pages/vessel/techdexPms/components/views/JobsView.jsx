import React from 'react';
import { useTechDexPms } from '../../context/TechDexPmsContext';
import { fmtDue, cap } from '../../utils/dateUtils';
import EquipHistoryPanel from '../EquipHistoryPanel';

function JobRow({ job, onOpen }) {
  const { TYPEMETA, DEPTLABEL } = useTechDexPms();
  const tm = TYPEMETA[job.type] || { label: job.type, icon: 'fa-wrench' };
  const over = job.status === 'overdue';

  return (
    <tr className={`crit-${job.crit}`}>
      <td>
        <div className="uid">{job.uid}</div>
        <div style={{ marginTop: 3 }}>
          <span className="sfi">SFI {job.sfi}</span>
        </div>
      </td>
      <td>
        <div className="equip">
          {job.equip}
          <small>{job.desc}</small>
        </div>
      </td>
      <td>
        <span className={`type-tag tt-${job.type}`}>
          <i className={`fa-solid ${tm.icon}`} aria-hidden />
          {tm.label}
        </span>
        {job.rh ? <div className="rhline">{job.rh}</div> : null}
      </td>
      <td>
        <span className={`dept-tag dt-${job.dept}`}>{DEPTLABEL[job.dept]}</span>
      </td>
      <td>
        <span className="reg">{job.reg}</span>
        {job.comp ? (
          <div>
            <span className="comp-badge">STATUTORY</span>
          </div>
        ) : null}
        {job.reqRequired ? (
          <div>
            <span className="req-badge">REQ ON CLOSE</span>
          </div>
        ) : null}
      </td>
      <td>
        <span className="rank">{job.rank}</span>
      </td>
      <td>
        <span className="due" style={over ? { color: 'var(--rd)' } : undefined}>
          {fmtDue(job.due)}
          {over ? <small>overdue</small> : null}
        </span>
      </td>
      <td>
        <span className={`status st-${job.status}`}>
          {job.status === 'done' ? 'Closed' : job.status === 'partial' ? 'Partial' : cap(job.status)}
        </span>
      </td>
      <td>
        <button
          type="button"
          className={`act-btn${job.status !== 'done' ? ' act-btn-locked' : ''}`}
          onClick={job.status === 'done' ? () => onOpen(job.uid) : undefined}
          tabIndex={job.status !== 'done' ? -1 : 0}
        >
          {job.status === 'done' ? (
            'View'
          ) : (
            <>
              <i className="fa-solid fa-clipboard-check" aria-hidden /> Close out
            </>
          )}
        </button>
      </td>
    </tr>
  );
}

export default function JobsView() {
  const {
    filteredJobs,
    filters,
    DEPTS,
    DEPTLABEL,
    STATUSES,
    TODAY,
    setDept,
    setSearch,
    setStatus,
    toggleComp,
    setPreset,
    setDateRange,
    clearEquip,
    openJob
  } = useTechDexPms();

  const list = filteredJobs;
  const over = list.filter((j) => j.status === 'overdue').length;
  const crit = list.filter((j) => j.crit === 'critical').length;
  const comp = list.filter((j) => j.comp).length;
  const due = list.filter((j) => j.status === 'due' || j.status === 'overdue').length;
  const done = list.filter((j) => j.status === 'done').length;

  const rangeText =
    !filters.from && !filters.to
      ? 'all dates'
      : `${filters.from ? fmtDue(filters.from) : '…'} → ${filters.to ? fmtDue(filters.to) : '…'}`;

  return (
    <>
      <div className="kpi-strip">
        {[
          ['t-total', list.length, 'In view'],
          ['t-over', over, 'Overdue'],
          ['t-due', due, 'Open'],
          ['t-crit', crit, 'Critical'],
          ['t-comp', comp, 'Compliance'],
          ['t-done', done, 'Closed']
        ].map(([cls, val, label]) => (
          <div key={label} className={`kpi ${cls}`}>
            <div className="v">{val}</div>
            <div className="l">{label}</div>
          </div>
        ))}
      </div>

      <div className="filtbar">
        <div className="filtrow">
          <div className="chips">
            <button
              type="button"
              className={`chip${filters.dept === 'all' ? ' on' : ''}`}
              onClick={() => setDept('all')}
            >
              All
            </button>
            {DEPTS.map((dp) => (
              <button
                key={dp.id}
                type="button"
                className={`chip dept-${dp.id}${filters.dept === dp.id ? ' on' : ''}`}
                disabled
                aria-disabled="true"
              >
                <span className={`dot dot-${dp.id}`} /> {dp.label}
              </button>
            ))}
          </div>
          <input
            className="searchbox"
            placeholder="Search jobs — UID, equipment, SFI…"
            value={filters.q}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filtrow">
          <div className="chips">
            {[
              ['all', 'All dates'],
              ['today', 'Today'],
              ['7d', '7 days'],
              ['30d', '30 days'],
              ['90d', '90 days']
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`preset${filters.preset === id ? ' on' : ''}`}
                onClick={() => setPreset(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <input
            type="date"
            className="dt-in"
            value={filters.from || ''}
            onChange={(e) => setDateRange(e.target.value, filters.to)}
          />
          <span style={{ color: 'var(--text3)' }}>→</span>
          <input
            type="date"
            className="dt-in"
            value={filters.to || ''}
            onChange={(e) => setDateRange(filters.from, e.target.value)}
          />
          <span style={{ width: 1, height: 20, background: 'var(--border)' }} />
          <select className="sel" value={filters.status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={`chip${filters.compOnly ? ' on' : ''}`}
            disabled
            aria-disabled="true"
          >
            <i className="fa-solid fa-shield-halved" aria-hidden /> Compliance
          </button>
        </div>
        {filters.equipFilter ? (
          <div className="filtrow">
            <div className="equip-context">
              <i className="fa-solid fa-filter" aria-hidden />
              Filtered to <b>{filters.equipFilter.name}</b>
              {filters.equipFilter.code ? (
                <span className="sfi">SFI {filters.equipFilter.code}</span>
              ) : null}
              {filters.equipFilter.uid ? (
                <span className="uid">{filters.equipFilter.uid}</span>
              ) : null}
              <button type="button" className="ec-clear" onClick={clearEquip}>
                clear ✕
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="listwrap">
        <div className="listhead">
          <div className="lh-title">
            <i className="fa-solid fa-clipboard-list" aria-hidden /> Job Manager{' '}
            <span style={{ fontSize: '10.5px', fontWeight: 400, color: 'var(--text2)' }}>
              · execution &amp; close-out built in
            </span>
          </div>
          <div className="lh-meta">
            <b>{list.length}</b> jobs · {filters.dept === 'all' ? 'all depts' : DEPTLABEL[filters.dept]} · {rangeText}
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Job UID / SFI</th>
              <th>Equipment</th>
              <th>Type</th>
              <th>Dept</th>
              <th>Compliance</th>
              <th>Assigned</th>
              <th>Due</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {list.map((job) => (
              <JobRow key={job.uid} job={job} onOpen={openJob} />
            ))}
          </tbody>
        </table>
        {!list.length ? (
          <div className="empty-state">
            <i className="fa-solid fa-calendar-xmark" aria-hidden />
            <div>No jobs match the current filters</div>
          </div>
        ) : null}
      </div>

      <EquipHistoryPanel />
    </>
  );
}
