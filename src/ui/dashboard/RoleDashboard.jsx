/**
 * RoleDashboard — a portal's whole dashboard screen from its role id.
 *
 * WHY: so a portal never builds its own dashboard. It names its role, the
 * content comes from roleDashboards.js and the numbers from one API call.
 * The server decides whose numbers they are from the session, not from `role`.
 * Usage in screens.js:  dashboard: () => <RoleDashboard role="crewing-officer" goTo={goTo} />
 *
 * Action items with a `link` (a nav id) open that screen via goTo.
 */
import React, { useEffect, useState } from 'react';
import DashboardPage, { DashboardSection } from './Dashboard';
import DataTable from '../DataTable';
import { getRoleDashboard } from './roleDashboards';
import { getDashboardSummary } from '../../services/dashboardApi';

export default function RoleDashboard({ role, goTo }) {
  const def = getRoleDashboard(role);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getDashboardSummary()
      .then((res) => !cancelled && setData(res?.data?.data ?? res?.data ?? null))
      .catch(() => !cancelled && setFailed(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [role]);

  if (!def) return <p className="!p-4 text-dx-danger">No dashboard is defined for role "{role}".</p>;

  const values = data?.stats || {};
  const stats = def.stats.map(([id, label, hint]) => ({ id, label, hint, value: values[id] ?? null }));
  const actions = (data?.actions || []).map((a) => ({
    ...a,
    onClick: a.link && goTo ? () => goTo(a.link) : undefined,
  }));

  return (
    <DashboardPage
      title="Dashboard"
      subtitle={failed ? 'Dashboard data could not be loaded. Numbers show "—" until it can.' : def.title}
      stats={stats}
      actions={actions}
      loading={loading}
      updatedAt={data?.generatedAt}
    >
      {def.sections.map(([id, title]) => {
        const sec = data?.sections?.[id];
        return (
          <DashboardSection key={id} title={title}>
            <DataTable
              columns={sec?.columns || [{ key: 'none', label: title }]}
              rows={sec?.rows || []}
              loading={loading}
              paginate={false}
              emptyMessage="Nothing to show"
            />
          </DashboardSection>
        );
      })}
    </DashboardPage>
  );
}
