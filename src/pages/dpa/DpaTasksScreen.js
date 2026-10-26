import React, { useState, useMemo } from 'react';

export const DpaTasksScreen = ({
  tasks = [],
  tasksList,
  onAssignTask,
  onAssignNew,
  onVerifyClose,
  onVerifyAndClose,
  onViewTask,
  onView
}) => {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');

  const taskItems = useMemo(() => tasksList || tasks || [], [tasksList, tasks]);
  const handleAssign = onAssignNew || onAssignTask;
  const handleVerify = onVerifyAndClose || onVerifyClose;
  const handleView = onView || onViewTask;

  const metrics = useMemo(() => {
    const total = taskItems.length;
    const inProgress = taskItems.filter((t) => t.status === 'In Progress' || t.status === 'Acknowledged' || t.status === 'Assigned').length;
    const closedOut = taskItems.filter((t) => t.status === 'Closed Out' || t.status === 'Pending Verification').length;
    const completed = taskItems.filter((t) => t.status === 'Closed' || t.status === 'Completed').length;
    return { total, inProgress, closedOut, completed };
  }, [taskItems]);

  const filteredTasks = useMemo(() => {
    return taskItems.filter((t) => {
      if (activeTab === 'in-progress' && t.status !== 'In Progress' && t.status !== 'Acknowledged' && t.status !== 'Assigned') return false;
      if (activeTab === 'verify' && t.status !== 'Closed Out' && t.status !== 'Pending Verification') return false;
      if (activeTab === 'completed' && t.status !== 'Closed' && t.status !== 'Completed') return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const subj = (t.subject || t.title || '').toLowerCase();
        const asgn = (t.assignee || '').toLowerCase();
        const vsl = (t.vessel || '').toLowerCase();
        const tid = (t.id || '').toLowerCase();
        return tid.includes(q) || subj.includes(q) || asgn.includes(q) || vsl.includes(q);
      }
      return true;
    });
  }, [taskItems, activeTab, search]);

  return (
    <div className="screen active" id="s-tasks">
      <div className="sh">
        <div>
          <h2>Tasks to Managers</h2>
          <div className="sub">
            Tasks you assign to the Safety Manager and QHSE Manager — Assign → Acknowledge → Close Out → Verify &amp; Close
          </div>
        </div>
        <div className="sh-actions">
          <button className="tbtn pri" type="button" onClick={handleAssign}>
            <i className="fa-solid fa-user-plus"></i> Assign New Task
          </button>
        </div>
      </div>

      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">Total Assigned Tasks</div>
          <div className="kv" style={{ color: 'var(--brand)' }}>{metrics.total}</div>
          <div className="kd">Active directive tracking</div>
        </div>
        <div className="kpi">
          <div className="kl">In Progress / Acknowledged</div>
          <div className="kv" style={{ color: '#1a8fe3' }}>{metrics.inProgress}</div>
          <div className="kd">Managers executing</div>
        </div>
        <div className="kpi">
          <div className="kl">Closed Out (Verify Due)</div>
          <div className="kv" style={{ color: 'var(--gold)' }}>{metrics.closedOut}</div>
          <div className="kd">Requires DPA sign-off</div>
        </div>
        <div className="kpi">
          <div className="kl">Completed &amp; Verified</div>
          <div className="kv" style={{ color: 'var(--success)' }}>{metrics.completed}</div>
          <div className="kd">Fully closed out</div>
        </div>
      </div>

      <div className="tabs">
        <button
          type="button"
          className={`tb ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Tasks ({metrics.total})
        </button>
        <button
          type="button"
          className={`tb ${activeTab === 'in-progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('in-progress')}
        >
          In Progress ({metrics.inProgress})
        </button>
        <button
          type="button"
          className={`tb ${activeTab === 'verify' ? 'active' : ''}`}
          onClick={() => setActiveTab('verify')}
        >
          Pending Verification ({metrics.closedOut})
        </button>
        <button
          type="button"
          className={`tb ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Completed ({metrics.completed})
        </button>
      </div>

      <div className="fbar">
        <div className="sb2">
          <i className="fa-solid fa-search"></i>
          <input
            type="text"
            placeholder="Search task subject, manager name, or vessel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="tw">
        <table className="ct">
          <thead>
            <tr>
              <th>Task ID</th>
              <th>Assignee (Manager)</th>
              <th>Task Subject</th>
              <th>Vessel</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>SLA Status</th>
              <th>Workflow Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--text2)' }}>
                  No tasks found in this view.
                </td>
              </tr>
            ) : (
              filteredTasks.map((t) => {
                const isVerifyDue = t.status === 'Closed Out';
                const priBadge =
                  t.priority === 'Critical'
                    ? 'b-red'
                    : t.priority === 'High'
                    ? 'b-gold'
                    : 'b-blue';

                const statusBadge =
                  t.status === 'Closed'
                    ? 'b-green'
                    : t.status === 'Closed Out'
                    ? 'b-purple'
                    : t.status === 'In Progress'
                    ? 'b-teal'
                    : 'b-brand';

                return (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 700 }}>
                      <span className="lnk" onClick={() => handleView?.(t)}>
                        {t.id}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{t.assignee}</div>
                      <div style={{ fontSize: 10, color: 'var(--text2)' }}>{t.assigneeRole}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{t.subject}</div>
                      <div className="pb" style={{ width: 140, marginTop: 4 }}>
                        <div
                          className={`pf ${t.progress >= 100 ? 'g' : 'brand'}`}
                          style={{ width: `${t.progress || 30}%` }}
                        ></div>
                      </div>
                    </td>
                    <td>{t.vessel}</td>
                    <td>
                      <span className={`b ${priBadge}`}>{t.priority}</span>
                    </td>
                    <td style={{ fontSize: 11 }}>{t.due}</td>
                    <td>
                      <span className="b b-gray">
                        <i className="fa-solid fa-stopwatch" style={{ marginRight: 3 }}></i>
                        {t.slaStatus}
                      </span>
                    </td>
                    <td>
                      <span className={`b ${statusBadge}`}>{t.status}</span>
                    </td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }} className="dpa-action-cell">
                      <div className="dpa-actions-row" style={{ justifyContent: 'flex-end' }}>
                        {isVerifyDue ? (
                          <button
                            type="button"
                            className="tbtn green"
                            onClick={() => handleVerify?.(t)}
                          >
                            <i className="fa-solid fa-check-double"></i> Verify &amp; Close
                          </button>
                        ) : null}
                        <button
                          type="button"
                          className="tbtn"
                          onClick={() => handleView?.(t)}
                        >
                          <i className="fa-solid fa-eye"></i> View
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DpaTasksScreen;
