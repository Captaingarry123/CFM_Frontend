/**
 * Example dashboard — copy the PATTERN, not the numbers.
 *
 * Every portal's dashboard uses <DashboardPage> from src/ui, so all dashboards
 * read the same way: title, up to 6 key numbers, "Needs your action", then at
 * most 2 sections. Rules (docs/NEW_PORTAL_GUIDE.md, "Dashboards"):
 *   - Numbers are counted from API data. Never type a number in.
 *   - Each action item says what to do, about what, and by when.
 *   - Clicking a number or action opens the screen where the work is done.
 *   - If you need a chart, ask first: most questions are answered by a number.
 */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DashboardPage, DashboardSection, DataTable } from '../../ui';
import { listSharedCrew, unwrapCrewList } from '../../services/sharedCrewApi';
import { listTasks } from '../../services/tasksApi';

const statusOf = (c) => String(c.status || '').toLowerCase();

function unwrapList(res) {
  const body = res?.data ?? res;
  if (Array.isArray(body)) return body;
  return body?.data || body?.items || body?.tasks || [];
}

const RECENT_COLUMNS = [
  { key: 'fullName', label: 'Name', render: (r) => r.fullName || r.name || '—' },
  { key: 'rank', label: 'Rank' },
  { key: 'vesselName', label: 'Vessel', render: (r) => r.vesselName || r.currentVessel || '—' },
  { key: 'status', label: 'Status' },
];

export default function ExampleDashboardScreen({ goTo }) {
  const [crew, setCrew] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState(null);

  useEffect(() => {
    let cancelled = false;
    // allSettled: one failing API should not blank the whole dashboard.
    Promise.allSettled([listSharedCrew(), listTasks({ status: 'active' })]).then(([crewRes, taskRes]) => {
      if (cancelled) return;
      if (crewRes.status === 'fulfilled') setCrew(unwrapCrewList(crewRes.value));
      else toast.error('Could not load crew');
      if (taskRes.status === 'fulfilled') setTasks(unwrapList(taskRes.value));
      else toast.error('Could not load tasks');
      setUpdatedAt(new Date());
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(
    () => [
      { id: 'total', label: 'Total crew', value: crew.length, onClick: () => goTo?.('crew-list') },
      { id: 'onboard', label: 'On board', value: crew.filter((c) => statusOf(c) === 'onboard').length },
      { id: 'available', label: 'Available', value: crew.filter((c) => statusOf(c) === 'available').length, tone: 'success' },
      { id: 'leave', label: 'On leave', value: crew.filter((c) => statusOf(c) === 'on leave').length },
      { id: 'tasks', label: 'Open tasks', value: tasks.length, tone: tasks.length ? 'warning' : 'default' },
    ],
    [crew, tasks, goTo]
  );

  const actions = useMemo(
    () =>
      tasks.map((t) => ({
        id: t._id || t.id,
        title: t.title || t.name || 'Task',
        meta: [t.assignedBy && `From ${t.assignedBy}`, t.vesselName].filter(Boolean).join(' · '),
        due: t.dueDate ? `Due ${new Date(t.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}` : undefined,
        severity: String(t.priority || '').toLowerCase() || undefined,
      })),
    [tasks]
  );

  return (
    <DashboardPage
      title="Dashboard"
      subtitle="Example dashboard from the portal template."
      stats={stats}
      actions={actions}
      loading={loading}
      updatedAt={updatedAt}
    >
      <DashboardSection title="Recently updated crew">
        <DataTable columns={RECENT_COLUMNS} rows={crew.slice(0, 5)} loading={loading} paginate={false} emptyMessage="No crew records yet" />
      </DashboardSection>
    </DashboardPage>
  );
}
