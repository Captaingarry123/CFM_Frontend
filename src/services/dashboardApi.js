/**
 * Dashboard data, one call per dashboard.
 *
 * GET /api/v2/dashboard/summary
 * -> { stats: { [metricId]: number|string|null },
 *      actions: [{ id, type, title, meta?, due?, severity?, link? }],
 *      sections: { [sectionId]: { columns: [{ key, label }], rows: [] } },
 *      generatedAt }
 *
 * No role parameter, on purpose: the server takes the role and the vessels
 * from the signed-in session, so nobody can see another role's numbers by
 * editing the URL. The role id in the frontend only picks which tiles to draw.
 * Missing metrics come back null and show as "—".
 * TODO(api): endpoint is being built in the new backend (v2).
 */
import { api } from '../utils/api';

export const getDashboardSummary = () => api.get('/v2/dashboard/summary');

export default { getDashboardSummary };
