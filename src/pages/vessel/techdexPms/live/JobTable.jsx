/** A list of jobs, page by page from the server. Used by Jobs, Dry Dock, History and the equipment panel. */
import React, { useEffect, useMemo } from 'react';
import { Pagination } from '../../../../ui';
import { listJobs } from '../../../../services/v2/maintenanceApi';
import useServerList from '../../../../features/client-admin/useServerList';
import { useLivePms } from './livePms';
import { dayText, departmentName, dueLines, hoursText, STATES } from './liveRules';
import { Problem } from './parts';

const ROW_CLASS = { A: 'crit-critical', B: 'crit-high', C: '' };

function JobRow({ job, closed }) {
  const { open } = useLivePms();
  const [state, cls] = STATES[job.state];
  const [first, ...more] = dueLines(job);
  return (
    <tr className={ROW_CLASS[job.priority]}>
      <td>
        <div className="uid">{job.ref}</div>
        <span className="sfi">{job.equipment.code}</span>
      </td>
      <td>
        <div className="equip">{job.title}<small>{job.equipment.name}</small></div>
        {job.returnedNote ? <small style={{ color: 'var(--rd)' }}>Sent back: {job.returnedNote}</small> : null}
      </td>
      <td><span className={`dept-tag dt-${job.department}`}>{departmentName(job.department)}</span></td>
      <td>
        {job.kind === 'corrective' ? 'Corrective' : 'Planned'}
        {job.statutory ? <div><span className="comp-badge" title={job.regulation || ''}>STATUTORY</span></div> : null}
      </td>
      <td><span className="rank">{job.roleName}</span></td>
      {closed ? (
        <td>
          {job.done ? <>{dayText(job.done.on)}<div className="rhline">{job.done.by}{job.done.hours !== null ? `, ${hoursText(job.done.hours)}` : ''}</div></> : '—'}
        </td>
      ) : (
        <td>
          <span className="due" style={job.state === 'overdue' ? { color: 'var(--rd)' } : undefined}>{first}</span>
          {more.map((line) => <div key={line} className="rhline">{line}</div>)}
        </td>
      )}
      <td>
        <span className={`status ${cls}`}>{state}</span>
        {job.postponementAsked ? <div className="rhline">Postponement asked</div> : null}
        {closed && job.done?.onTime === false ? <div className="rhline">Done late</div> : null}
      </td>
      <td><button type="button" className="act-btn" aria-label={`Open ${job.ref}`} onClick={() => open({ kind: 'job', id: job.id })}>Open</button></td>
    </tr>
  );
}

export default function JobTable({ filters = {}, title, icon = 'fa-clipboard-list', empty = 'No jobs', closed = false }) {
  const { vessel, version } = useLivePms();
  const params = useMemo(() => ({ vesselId: vessel.id, state: closed ? 'closed' : 'open', ...filters }), [vessel.id, closed, filters]);
  const list = useServerList(listJobs, params);
  const { reload } = list;
  useEffect(() => { if (version) reload(); }, [version, reload]);
  return (
    <>
      <div className="listhead">
        <div className="lh-title"><i className={`fa-solid ${icon}`} aria-hidden /> {title}</div>
        <div className="lh-meta">{list.loading ? 'Loading…' : list.error ? 'Not loaded' : <><b>{list.total}</b> jobs</>}</div>
      </div>
      <Problem text={list.error} />
      {list.rows.length ? (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr><th>Job</th><th>Work</th><th>Department</th><th>Kind</th><th>Done by</th><th>{closed ? 'Done' : 'Due'}</th><th>Status</th><th><span className="sr-only">Open</span></th></tr>
            </thead>
            <tbody>{list.rows.map((job) => <JobRow key={job.id} job={job} closed={closed} />)}</tbody>
          </table>
        </div>
      ) : !list.loading && !list.error ? (
        <div className="empty-state"><i className="fa-solid fa-calendar-check" aria-hidden /><div>{empty}</div></div>
      ) : null}
      {list.total > 10 ? (
        <div style={{ padding: '10px 0' }}>
          <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
        </div>
      ) : null}
    </>
  );
}
