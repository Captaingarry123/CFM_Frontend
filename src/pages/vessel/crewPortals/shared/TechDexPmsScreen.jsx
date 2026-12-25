import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../../contexts/AuthContext';
import { isSectionPermitted, getLivePortalConfig } from '../../../../utils/portalConfigHelper';
import isDemoLogin from './isDemoLogin';
import { dueOf, Pages, ShipPms, statusOf, useJobs } from './ShipPms';
import './TechDexPmsScreen.css';

const STATUS_CLASS = {
  Overdue: 'status-danger',
  'Due Soon': 'status-warning',
  Scheduled: 'status-info',
  'Due Today': 'status-warning',
  Upcoming: 'status-info',
};

function JobsTable({ jobs }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Job ID</th>
          <th>Equipment</th>
          <th>Task</th>
          <th>Due Date</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job.jobId}>
            <td>{job.jobId}</td>
            <td>{job.equipment}</td>
            <td>{job.task}</td>
            <td>{job.dueDate}</td>
            <td>
              <span className={`status ${job.tone ? `status-${job.tone}` : STATUS_CLASS[job.status] || 'status-info'}`}>
                {job.status}
              </span>
            </td>
            <td>
              <button type="button" className="btn btn-sm btn-outline" onClick={job.onView}>
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const MINE = { mine: 'true' };
/** The open jobs of the rank that is signed in. */
function MyJobs({ ship }) {
  const list = useJobs(ship, MINE);
  const jobs = list.rows.map((j) => {
    const { tone, label } = statusOf(j);
    return { jobId: j.ref, equipment: j.equipment.name, task: j.title, dueDate: dueOf(j), status: label, tone, onView: () => ship.open({ id: j.id }) };
  });
  return <><JobsTable jobs={jobs} /><Pages list={list} /></>;
}

/**
 * Shared TechDex PMS UI — same layout as 3rd Officer Safety Module:
 * header card → launch hero → My PMS Jobs Summary table.
 * jobs: the examples of the demo login. A real login sees the jobs of the ship.
 */
const TechDexPmsScreen = ({
  title = 'TechDex PMS',
  headerIcon = 'fa-solid fa-gears',
  description = 'Access the Planned Maintenance System for jobs assigned to you',
  jobs = [],
}) => {
  const { user } = useAuth();
  const [, setTick] = useState(0);

  useEffect(() => {
    getLivePortalConfig();
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener('portal_config_updated', handleUpdate);
    return () => window.removeEventListener('portal_config_updated', handleUpdate);
  }, []);

  if (!isSectionPermitted('vessel', 'techdex-pms', user)) {
    return null;
  }

  return (
  <div className="card techdex-pms-screen">
    <div className="ch">
      <h3>
        <i className={headerIcon} />
        {title}
      </h3>
      <div className="ca" />
    </div>
    <div style={{ padding: '20px 22px' }}>
      <div className="pms-launch">
        <i className="fa-solid fa-gears" />
        <h3>{title}</h3>
        <p>{description}</p>
        <button type="button" className="pms-launch-btn" data-action="launchPms">
          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden />
          Launch TechDex PMS
        </button>
      </div>
      <div className="card" style={{ marginTop: '20px' }}>
        <div className="ch">
          <h3>My PMS Jobs Summary</h3>
        </div>
        <div style={{ padding: 0 }}>
          {isDemoLogin() ? <JobsTable jobs={jobs} /> : <ShipPms>{(ship) => <MyJobs ship={ship} />}</ShipPms>}
        </div>
      </div>
    </div>
  </div>
  );
};

export default TechDexPmsScreen;
