/**
 * STEP 33 — Shared Tasks & Delegation screen
 *
 * Used by: MD, Fleet Director, Crew Manager, Crew Superintendent,
 * Senior Officer, Officer, Coordinator.
 *
 * Tabs:
 *   Task Board / Create Task / My Delegated Tasks
 *   Active Tasks / Assigned to Me / Team Workload / Completed History
 *
 * GET  /api/tasks
 * GET  /api/tasks?status=active
 * GET  /api/tasks?status=completed&includeHistory=true
 * POST /api/tasks
 * PUT  /api/tasks
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import { subscribeToTaskUpdates, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import '../shared/sharedPortalForm.css';
import {
  loadTaskBoard,
  loadActiveTasks,
  loadCompletedHistory,
  loadDelegatedTasks,
  loadAssignedToMe,
  loadTeamWorkload,
  loadAssignable,
  submitCreateTask,
  submitUpdateProgress,
  statusTone,
  priorityTone,
  statusLabel,
  formatDue,
  ASSIGN_ROLE_OPTIONS,
  PRIORITY_OPTIONS,
} from '../../services/tasksWiring';

const TABS = [
  { id: 'board', label: 'Task Board' },
  { id: 'create', label: 'Create Task' },
  { id: 'delegated', label: 'My Delegated Tasks' },
  { id: 'active', label: 'Active Tasks' },
  { id: 'mine', label: 'Assigned to Me' },
  { id: 'workload', label: 'Team Workload' },
  { id: 'history', label: 'Completed History' },
];

function Badge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(100,116,139,.15)', color: '#64748b' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        background: c.bg,
        color: c.color,
        textTransform: 'uppercase',
      }}
    >
      {children}
    </span>
  );
}

function emptyCreate() {
  return {
    title: '',
    description: '',
    assignTo: '',
    assignedToUserId: '',
    priority: 'normal',
    dueDate: '',
    entityType: '',
    entityId: '',
  };
}

export default function TasksDelegationScreen({
  embedded = false,
  canCreate = true,
  title = 'Tasks & Delegation',
  subtitle = 'Create, assign, and track tasks across your team.',
  defaultTab = 'board',
  hiddenTabs = [],
}) {
  const tabs = useMemo(
    () => TABS.filter((tab) => {
      if (!canCreate && tab.id === 'create') return false;
      return !hiddenTabs.includes(tab.id);
    }),
    [canCreate, hiddenTabs]
  );
  const [tab, setTab] = useState(defaultTab);
  const [items, setItems] = useState([]);
  const [workload, setWorkload] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, pages: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyCreate);
  const [submitting, setSubmitting] = useState(false);
  const [progressTask, setProgressTask] = useState(null);
  const [progressValue, setProgressValue] = useState(0);
  const [progressNotes, setProgressNotes] = useState('');
  const [savingProgress, setSavingProgress] = useState(false);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [assignees, setAssignees] = useState({ people: [], roles: [] });
  const idempotencyKey = React.useRef('');

  const refresh = useCallback(async (nextTab = tab, nextPage = page) => {
    setLoading(true);
    try {
      const params = { page: nextPage, limit: nextTab === 'workload' ? 100 : 20, q: appliedSearch || undefined };
      let result;
      if (nextTab === 'active') result = await loadActiveTasks(params);
      else if (nextTab === 'mine') result = await loadAssignedToMe(params);
      else if (nextTab === 'delegated') result = await loadDelegatedTasks(params);
      else if (nextTab === 'history') result = await loadCompletedHistory(params);
      else if (nextTab === 'workload') result = await loadTeamWorkload(params);
      else result = await loadTaskBoard(params);

      setItems(Array.isArray(result.items) ? result.items : []);
      setWorkload(Array.isArray(result.workload) ? result.workload : []);
      setPagination(result.pagination || { page: nextPage, limit: 20, total: 0, pages: 1 });
    } catch (err) {
      const status = err?.response?.status;
      const message = err?.response?.data?.error || err?.message || 'Failed to load tasks';
      toast.error(status === 403 ? 'Not authorized to view Tasks' : message);
      setItems([]);
      setWorkload([]);
    } finally {
      setLoading(false);
    }
  }, [tab, page, appliedSearch]);

  useEffect(() => {
    if (tab === 'create') return;
    refresh(tab, page);
  }, [tab, page, refresh]);

  const silentRefresh = useCallback(async () => {
    if (tab === 'create') return;
    try {
      const params = { page, limit: tab === 'workload' ? 100 : 20, q: appliedSearch || undefined };
      let result;
      if (tab === 'active') result = await loadActiveTasks(params);
      else if (tab === 'mine') result = await loadAssignedToMe(params);
      else if (tab === 'delegated') result = await loadDelegatedTasks(params);
      else if (tab === 'history') result = await loadCompletedHistory(params);
      else if (tab === 'workload') result = await loadTeamWorkload(params);
      else result = await loadTaskBoard(params);

      setItems(Array.isArray(result.items) ? result.items : []);
      setWorkload(Array.isArray(result.workload) ? result.workload : []);
      setPagination(result.pagination || { page, limit: 20, total: 0, pages: 1 });
    } catch (err) {
      console.error('[Tasks] silent refresh failed', err);
    }
  }, [tab, page, appliedSearch]);

  useEffect(() => {
    let timer = null;
    const unsub = subscribeToTaskUpdates(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        silentRefresh();
      }, LIVE_REFRESH_DEBOUNCE_MS);
    });
    return () => {
      if (timer) clearTimeout(timer);
      unsub();
    };
  }, [silentRefresh]);

  useEffect(() => {
    if (!canCreate) return undefined;
    let cancelled = false;
    loadAssignable()
      .then((data) => {
        if (!cancelled) setAssignees(data);
      })
      .catch(() => {
        if (!cancelled) setAssignees({ people: [], roles: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [canCreate]);

  const onChangeTab = (next) => {
    setTab(next);
    setPage(1);
    setProgressTask(null);
  };

  const onCreate = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!String(form.title || '').trim()) {
      toast.error('Task title is required');
      return;
    }
    if (!form.assignedToUserId && !form.assignTo) {
      toast.error('Assign To is required');
      return;
    }
    setSubmitting(true);
    try {
      if (!idempotencyKey.current) {
        idempotencyKey.current = `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      }
      const selectedPerson = assignees.people.find((person) => person.id === form.assignedToUserId);
      await submitCreateTask({
        title: form.title.trim(),
        description: form.description.trim(),
        assignTo: selectedPerson ? selectedPerson.role : form.assignTo,
        assignedToUserId: form.assignedToUserId || undefined,
        priority: form.priority,
        dueDate: form.dueDate || undefined,
        entityType: form.entityType.trim() || undefined,
        entityId: form.entityId.trim() || undefined,
        idempotencyKey: idempotencyKey.current,
      });
      toast.success('Task created');
      idempotencyKey.current = '';
      setForm(emptyCreate());
      setTab('board');
      setPage(1);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to create task');
    } finally {
      setSubmitting(false);
    }
  };

  const openProgress = (row) => {
    setProgressTask(row);
    setProgressValue(Number(row.progress) || 0);
    setProgressNotes(row.progressNotes || '');
  };

  const onSaveProgress = async (complete = false) => {
    if (!progressTask || savingProgress) return;
    setSavingProgress(true);
    try {
      await submitUpdateProgress({
        id: progressTask.id || progressTask._id,
        progress: complete ? 100 : Number(progressValue),
        progressNotes,
        complete,
      });
      toast.success(complete ? 'Task completed' : 'Progress updated');
      setProgressTask(null);
      await refresh(tab, page);
    } catch (err) {
      const status = err?.response?.status;
      toast.error(
        status === 403
          ? 'Not authorized to modify this task'
          : (err.response?.data?.error || err.message || 'Failed to update progress')
      );
    } finally {
      setSavingProgress(false);
    }
  };

  const rows = items;

  return (
    <div className={embedded ? '' : 'screen active'}>
      {!embedded && (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      )}
      {embedded && (
        <div style={{ marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{title}</h2>
          {subtitle ? (
            <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, margin: '4px 0 0', lineHeight: 1.45 }}>{subtitle}</p>
          ) : null}
        </div>
      )}

      <ScreenTabs tabs={tabs} current={tab} onChange={onChangeTab} />

      {tab === 'create' && (
        <div className="card portal-shared-form">
          <div className="ch"><h3>Create / Delegate Task</h3></div>
          <form className="spf-form" onSubmit={onCreate}>
            <div className="spf-field">
              <label className="spf-label" htmlFor="task-create-title">Title *</label>
              <input
                id="task-create-title"
                className="spf-input"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="Task title"
              />
            </div>
            <div className="spf-field">
              <label className="spf-label" htmlFor="task-create-description">Description</label>
              <textarea
                id="task-create-description"
                className="spf-textarea"
                rows={4}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="What should the assignee complete?"
              />
            </div>
            <div className="spf-grid spf-grid--3">
              <div className="spf-field">
                <label className="spf-label" htmlFor="task-create-assign">Assign / Delegate To</label>
                <select
                  id="task-create-assign"
                  className="spf-select"
                  value={form.assignedToUserId || form.assignTo}
                  onChange={(e) => {
                    const value = e.target.value;
                    const person = assignees.people.find((row) => row.id === value);
                    setForm((p) => ({
                      ...p,
                      assignedToUserId: person ? person.id : '',
                      assignTo: person ? person.role : value,
                    }));
                  }}
                >
                  <option value="">Select assignee</option>
                  {assignees.people.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.name} ({person.label || person.role})
                    </option>
                  ))}
                  {assignees.roles.map((opt) => (
                    <option key={opt.role} value={opt.role}>{opt.label}</option>
                  ))}
                  {assignees.people.length === 0 && assignees.roles.length === 0 && ASSIGN_ROLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="spf-field">
                <label className="spf-label" htmlFor="task-create-priority">Priority</label>
                <select
                  id="task-create-priority"
                  className="spf-select"
                  value={form.priority}
                  onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
                >
                  {PRIORITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="spf-field">
                <label className="spf-label" htmlFor="task-create-due">Due date</label>
                <input
                  id="task-create-due"
                  className="spf-input"
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
                />
              </div>
            </div>
            <div className="spf-grid spf-grid--2">
              <div className="spf-field">
                <label className="spf-label" htmlFor="task-create-entity-type">Entity type</label>
                <input
                  id="task-create-entity-type"
                  className="spf-input"
                  value={form.entityType}
                  onChange={(e) => setForm((p) => ({ ...p, entityType: e.target.value }))}
                  placeholder="crew, vessel, document"
                />
              </div>
              <div className="spf-field">
                <label className="spf-label" htmlFor="task-create-entity-id">Entity reference</label>
                <input
                  id="task-create-entity-id"
                  className="spf-input"
                  value={form.entityId}
                  onChange={(e) => setForm((p) => ({ ...p, entityId: e.target.value }))}
                  placeholder="Entity id"
                />
              </div>
            </div>
            <div className="spf-actions">
              <button type="submit" className="tbtn pri" disabled={submitting}>
                {submitting ? 'Saving…' : 'Create / Save'}
              </button>
            </div>
          </form>
        </div>
      )}

      {tab === 'workload' && (
        <div className="card">
          <div className="ch">
            <h3>Team Workload</h3>
            <div className="ca" style={{ fontSize: 12, opacity: 0.7 }}>
              {loading ? 'Loading…' : `${workload.length} members`}
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Role</th>
                  <th>Assigned</th>
                  <th>Current</th>
                  <th>Overdue</th>
                  <th>Completed</th>
                  <th>Workload</th>
                </tr>
              </thead>
              <tbody>
                {workload.length === 0 && (
                  <tr><td colSpan={7}>{loading ? 'Loading…' : 'No assigned tasks yet.'}</td></tr>
                )}
                {workload.map((row) => (
                  <tr key={`${row.role || row.member}`}>
                    <td>{row.member || '—'}</td>
                    <td>{String(row.role || '').replace(/_/g, ' ') || '—'}</td>
                    <td>{row.assignedTasks}</td>
                    <td>{row.currentTasks}</td>
                    <td>{row.overdue}</td>
                    <td>{row.completed}</td>
                    <td>{row.workload}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab !== 'create' && tab !== 'workload' && (
        <div className="card">
          <div className="ch">
            <h3>
              {tab === 'board' && 'Task Board'}
              {tab === 'delegated' && 'My Delegated Tasks'}
              {tab === 'active' && 'Active Tasks'}
              {tab === 'mine' && 'Assigned to Me'}
              {tab === 'history' && 'Completed History'}
            </h3>
            <div className="ca" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                className="spf-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search task id, title, assignee"
                aria-label="Search tasks"
                style={{ minWidth: 220 }}
              />
              <button
                type="button"
                className="tbtn"
                onClick={() => {
                  setAppliedSearch(search.trim());
                  setPage(1);
                }}
              >
                Search
              </button>
              <span style={{ fontSize: 12, opacity: 0.7 }}>
                {loading ? 'Loading…' : `${rows.length} of ${pagination.total || rows.length}`}
              </span>
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Title</th>
                  <th>Assignee</th>
                  <th>Priority</th>
                  <th>Due</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Created by</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 && (
                  <tr><td colSpan={9}>{loading ? 'Loading…' : 'No tasks in this view.'}</td></tr>
                )}
                {rows.map((row) => (
                  <tr key={row.id || row._id}>
                    <td>{row.taskCode || '—'}</td>
                    <td>
                      <strong>{row.title}</strong>
                      {row.description ? (
                        <div style={{ fontSize: 11, opacity: 0.7 }}>{row.description}</div>
                      ) : null}
                    </td>
                    <td>{row.assignedToName || row.assignedTo || '—'}</td>
                    <td><Badge tone={priorityTone(row.priority)}>{row.priority || 'normal'}</Badge></td>
                    <td>{formatDue(row.dueDate)}</td>
                    <td>{Number(row.progress) || 0}%</td>
                    <td><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                    <td>{row.createdByName || row.createdByRole || '—'}</td>
                    <td>
                      {row.status !== 'completed' ? (
                        <button type="button" className="tbtn" onClick={() => openProgress(row)}>
                          Update Progress
                        </button>
                      ) : !row.verified ? (
                        <button
                          type="button"
                          className="tbtn"
                          onClick={async () => {
                            try {
                              await submitUpdateProgress({ id: row.id || row._id, verify: true });
                              toast.success('Task verified');
                              await refresh(tab, page);
                            } catch (err) {
                              toast.error(err.response?.data?.error || err.message || 'Not authorized to verify this task');
                            }
                          }}
                        >
                          Verify
                        </button>
                      ) : (
                        <span style={{ fontSize: 11 }}>Verified</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pagination.pages > 1 && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center' }}>
              <button
                type="button"
                className="tbtn"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span style={{ fontSize: 12 }}>Page {pagination.page} of {pagination.pages}</span>
              <button
                type="button"
                className="tbtn"
                disabled={page >= pagination.pages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {progressTask && (
        <div className="card portal-shared-form" style={{ marginTop: 12 }}>
          <div className="ch">
            <h3>Update Progress — {progressTask.taskCode || progressTask.title}</h3>
          </div>
          <div className="spf-form">
            <div className="spf-field">
              <label className="spf-label" htmlFor="task-progress-range">Progress ({progressValue}%)</label>
              <input
                id="task-progress-range"
                className="spf-input"
                type="range"
                min="0"
                max="100"
                value={progressValue}
                onChange={(e) => setProgressValue(Number(e.target.value))}
              />
            </div>
            <div className="spf-field">
              <label className="spf-label" htmlFor="task-progress-notes">Notes</label>
              <textarea
                id="task-progress-notes"
                className="spf-textarea"
                rows={3}
                value={progressNotes}
                onChange={(e) => setProgressNotes(e.target.value)}
                placeholder="Progress notes"
              />
            </div>
            <div className="spf-actions">
              <button type="button" className="tbtn pri" disabled={savingProgress} onClick={() => onSaveProgress(false)}>
                {savingProgress ? 'Saving…' : 'Save'}
              </button>
              <button type="button" className="tbtn" disabled={savingProgress} onClick={() => onSaveProgress(true)}>
                Complete task
              </button>
              <button type="button" className="tbtn" onClick={() => setProgressTask(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
