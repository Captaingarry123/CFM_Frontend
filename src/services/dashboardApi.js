/**
 * Dashboard data, one call per dashboard.
 *
 * GET /api/dashboard/summary?role=<roleId>
 * -> { stats: { [metricId]: number|string|null },
 *      actions: [{ id, type, title, meta?, due?, severity?, link? }],
 *      sections: { [sectionId]: { columns: [{ key, label }], rows: [] } },
 *      generatedAt }
 *
 * The backend scopes every count to the signed-in user (see `scope` in
 * src/ui/dashboard/roleDashboards.js). TODO(api): endpoint not built yet;
 * until it is, dashboards show "—" and an empty action list.
 */
import { api } from '../utils/api';

export const getDashboardSummary = (role) => api.get('/dashboard/summary', { params: { role } });

export default { getDashboardSummary };
