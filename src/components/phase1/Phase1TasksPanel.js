import React, { useCallback, useEffect, useState } from 'react';
import {
  cancelTask,
  completeTask,
  createTask,
  fetchPhase1Vessels,
  fetchTasks,
  startTask
} from '../../services/crewingPhase1Api';

const ROLE_OPTIONS = [
  { value: 'crewing_officer', label: 'Crewing Officer' },
  { value: 'crewing_coordinator', label: 'Crewing Coordinator / Assistant' },
  { value: 'crewing_superintendent', label: 'Crewing Superintendent' },
  { value: 'senior_crewing_officer', label: 'Senior Crewing Officer' },
  { value: 'crewing_manager', label: 'Crewing Manager' }
];

const PRIORITY_CLASS = {
  urgent: 'b-red',
  high: 'b-gold',
  medium: 'b-blue',
  low: 'b-gray'
};

const STATUS_CLASS = {
  open: 'b-gold',
  in_progress: 'b-blue',
  completed: 'b-green',
  cancelled: 'b-gray'
};

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return '—';
  }
};

/**
 * Shared Tasks & Delegation panel.
 * mode: assignee (my inbox) | manager (create + delegated) | oversight (all)
 */
const Phase1TasksPanel = ({
  title = 'Tasks (Live)',
  subtitle = '',
  mode = 'assignee',
  defaultAssigneeRole = 'crewing_officer',
  canCreate = false,
  onCountChange,
}) => {
  const scope = mode === 'manager' ? 'delegated' : mode === 'oversight' ? 'all' : 'mine';
  const [rows, setRows] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assigneeRole: defaultAssigneeRole,
    vessel: '',
    dueDate: ''
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = { scope, limit: 50 };
      if (mode === 'assignee') {
        // open + in_progress handled by API for mine
      } else if (mode === 'manager') {
        // show open/in_progress delegated by default; also allow all statuses via no filter
      }
      const [tasksRes, fleetRes] = await Promise.allSettled([
        fetchTasks(params),
        canCreate ? fetchPhase1Vessels() : Promise.resolve(null)
      ]);
      if (tasksRes.status === 'fulfilled') {
        const list = tasksRes.value?.data || [];
        setRows(list);
        onCountChange?.(list.filter((t) => t.status === 'open' || t.status === 'in_progress').length);
      } else {
        setError(tasksRes.reason?.response?.data?.error || 'Failed to load tasks');
        setRows([]);
        onCountChange?.(0);
      }
      if (fleetRes.status === 'fulfilled' && fleetRes.value) {
        setVessels(fleetRes.value?.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, [scope, mode, canCreate]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    try {
      setBusyId('create');
      setError('');
      await createTask({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        assigneeRole: form.assigneeRole,
        vessel: form.vessel || undefined,
        dueDate: form.dueDate || undefined
      });
      setForm((p) => ({
        ...p,
        title: '',
        description: '',
        dueDate: ''
      }));
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Create failed');
    } finally {
      setBusyId('');
    }
  };

  const act = async (id, action) => {
    try {
      setBusyId(id);
      setError('');
      if (action === 'start') await startTask(id);
      else if (action === 'complete') await completeTask(id);
      else if (action === 'cancel') await cancelTask(id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Action failed');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="phase1-tasks">
      {canCreate ? (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="ch">
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-plus" style={{ marginRight: 8, color: 'var(--brand)' }} />
              Create / Delegate Task
            </h3>
          </div>
          <form
            onSubmit={handleCreate}
            style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}
          >
            <label style={{ fontSize: 12, gridColumn: '1 / -1' }}>
              Title
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Upload Capt. Mehta COC before EOD"
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12, gridColumn: '1 / -1' }}>
              Description
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                rows={2}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Assign to role
              <select
                value={form.assigneeRole}
                onChange={(e) => setForm((p) => ({ ...p, assigneeRole: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ fontSize: 12 }}>
              Priority
              <select
                value={form.priority}
                onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>
            <label style={{ fontSize: 12 }}>
              Due date
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Vessel (optional)
              <select
                value={form.vessel}
                onChange={(e) => setForm((p) => ({ ...p, vessel: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              >
                <option value="">—</option>
                {vessels.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
            <div style={{ alignSelf: 'end' }}>
              <button type="submit" className="tbtn pri" disabled={busyId === 'create'}>
                {busyId === 'create' ? 'Creating…' : 'Assign Task'}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-list-check" style={{ marginRight: 8, color: 'var(--brand)' }} />
              {title}
            </h3>
            {subtitle ? (
              <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text2)' }}>{subtitle}</p>
            ) : null}
          </div>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            Refresh
          </button>
        </div>

        {error ? (
          <div className="info-bar" style={{ marginBottom: 12, borderColor: 'rgba(232,69,69,.4)' }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>Loading…</p>
        ) : rows.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>No tasks yet.</p>
        ) : (
          <div className="tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>To</th>
                  <th>From</th>
                  <th>Priority</th>
                  <th>Due</th>
                  <th>Vessel</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{row.title}</div>
                      {row.description ? (
                        <div style={{ fontSize: 11, color: 'var(--text2)' }}>
                          {String(row.description).slice(0, 80)}
                          {String(row.description).length > 80 ? '…' : ''}
                        </div>
                      ) : null}
                    </td>
                    <td style={{ fontSize: 11 }}>{String(row.assigneeRole || '').replace(/_/g, ' ')}</td>
                    <td style={{ fontSize: 11 }}>
                      {row.assignedBy?.fullName || row.assignedByRole?.replace(/_/g, ' ') || '—'}
                    </td>
                    <td>
                      <span className={`b ${PRIORITY_CLASS[row.priority] || 'b-gray'}`}>
                        {row.priority}
                      </span>
                    </td>
                    <td>{formatDate(row.dueDate)}</td>
                    <td>{row.vessel?.name || '—'}</td>
                    <td>
                      <span className={`b ${STATUS_CLASS[row.status] || 'b-gray'}`}>
                        {String(row.status || '').replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {mode === 'assignee' && row.status === 'open' ? (
                        <button
                          type="button"
                          className="tbtn"
                          disabled={busyId === row._id}
                          onClick={() => act(row._id, 'start')}
                        >
                          Start
                        </button>
                      ) : null}{' '}
                      {mode === 'assignee' && ['open', 'in_progress'].includes(row.status) ? (
                        <button
                          type="button"
                          className="tbtn green"
                          disabled={busyId === row._id}
                          onClick={() => act(row._id, 'complete')}
                        >
                          Complete
                        </button>
                      ) : null}
                      {canCreate && ['open', 'in_progress'].includes(row.status) ? (
                        <button
                          type="button"
                          className="tbtn danger"
                          disabled={busyId === row._id}
                          onClick={() => act(row._id, 'cancel')}
                        >
                          Cancel
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Phase1TasksPanel;
