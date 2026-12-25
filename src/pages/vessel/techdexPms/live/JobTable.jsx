/** The job list of the existing screens, page by page from the server. */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pagination } from '../../../../ui';
import { listJobs } from '../../../../services/v2/maintenanceApi';
import useServerList from '../../../../features/client-admin/useServerList';
import { TYPES } from '../data';
import { useLivePms } from './livePms';
import { CRITICALITY, dayText, departmentName, dueLines, jobType, STATES } from './liveRules';
import { Problem } from './parts';

export function TypeTag({ job }) {
  const { id, label, icon } = TYPES.find((t) => t.id === jobType(job));
  return <span className={`type-tag tt-${id}`}><i className={`fa-solid ${icon}`} aria-hidden /> {label}</span>;
}

function JobRow({ job }) {
  const { open } = useLivePms();
  const [state, cls] = STATES[job.state];
  const [first, ...more] = dueLines(job);
  const closed = job.state === 'done' || job.state === 'cancelled';
  return (
    <tr className={`crit-${CRITICALITY[job.priority]}`}>
      <td>
        <div className="uid">{job.ref}</div>
        <div style={{ marginTop: 3 }}><span className="sfi">SFI {job.equipment.code}</span></div>
      </td>
      <td>
        <div className="equip">{job.equipment.name}<small>{job.title}</small></div>
        {job.returnedNote ? <small style={{ color: 'var(--rd)' }}>Sent back: {job.returnedNote}</small> : null}
      </td>
      <td><TypeTag job={job} /></td>
      <td><span className={`dept-tag dt-${job.department}`}>{departmentName(job.department)}</span></td>
      <td>
        <span className="reg">{job.regulation}</span>
        {job.statutory ? <div><span className="comp-badge">STATUTORY</span></div> : null}
      </td>
      <td><span className="rank">{job.roleName}</span></td>
      <td>
        <span className="due" style={job.state === 'overdue' ? { color: 'var(--rd)' } : undefined}>
          {first}{job.state === 'overdue' ? <small>overdue</small> : null}
        </span>
        {more.map((line) => <div key={line} className="rhline">{line}</div>)}
      </td>
      <td>
        <span className={`status ${cls}`}>{state}</span>
        {!closed && job.progressNote ? <div className="rhline">Partial close</div> : null}
        {job.postponementAsked ? <div className="rhline">Postponement asked</div> : null}
        {closed && job.done ? <div className="rhline">{dayText(job.done.on)}{job.done.onTime === false ? ', late' : ''}</div> : null}
      </td>
      <td>
        <button type="button" className="act-btn" aria-label={`Open ${job.ref}`} onClick={() => open({ kind: 'job', id: job.id })}>
          {closed ? 'View' : <><i className="fa-solid fa-clipboard-check" aria-hidden /> Close out</>}
        </button>
      </td>
    </tr>
  );
}

/** onCounts gets the figures of everything that matches the filters, not of this page only. */
export default function JobTable({ filters = {}, title, note, meta = '', icon = 'fa-clipboard-list', empty = 'No jobs match the current filters', state = 'open', onCounts }) {
  const { vessel, version } = useLivePms();
  const params = useMemo(() => ({ vesselId: vessel.id, state, ...filters }), [vessel.id, state, filters]);
  const [counts, setCounts] = useState(null);
  const list = useServerList(useCallback((p) => listJobs(p).then((res) => {
    setCounts(res.counts);
    return res;
  }), []), params);
  const { reload } = list;
  useEffect(() => { if (version) reload(); }, [version, reload]);
  useEffect(() => { if (onCounts && counts) onCounts({ ...counts, total: list.total }); }, [onCounts, counts, list.total]);
  return (
    <>
      <div className="listhead">
        <div className="lh-title">
          <i className={`fa-solid ${icon}`} aria-hidden /> {title} {note ? <span style={{ fontSize: '10.5px', fontWeight: 400, color: 'var(--text2)' }}>· {note}</span> : null}
        </div>
        <div className="lh-meta">{list.loading ? 'Loading…' : list.error ? 'Not loaded' : <><b>{list.total}</b> jobs{meta}</>}</div>
      </div>
      <Problem text={list.error} />
      {list.rows.length ? (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr><th>Job UID / SFI</th><th>Equipment</th><th>Type</th><th>Dept</th><th>Compliance</th><th>Assigned</th><th>Due</th><th>Status</th><th><span className="sr-only">Open</span></th></tr>
            </thead>
            <tbody>{list.rows.map((job) => <JobRow key={job.id} job={job} />)}</tbody>
          </table>
        </div>
      ) : !list.loading && !list.error ? (
        <div className="empty-state"><i className="fa-solid fa-calendar-xmark" aria-hidden /><div>{empty}</div></div>
      ) : null}
      {list.total > 10 ? (
        <div style={{ padding: '10px 0' }}>
          <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
        </div>
      ) : null}
    </>
  );
}
