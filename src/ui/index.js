/**
 * Design system entry point. Import shared UI from here:
 *   import { DataTable, Pagination, Select, usePagination } from '../../ui';
 * Tokens live in tokens.css; app-wide scrollbar and dropdown styles in base.css.
 */
export { default as DataTable } from './DataTable';
export { default as Pagination } from './Pagination';
export { default as Select } from './Select';
export { default as usePagination, PAGE_SIZE_OPTIONS, DEFAULT_PAGE_SIZE } from './usePagination';
export { default as ReportActions } from './report/ReportActions';
export { buildReportPdf, downloadReportPdf, downloadReportExcel, printReport, printSectionedReport } from './report/reportExport';
export { default as DashboardPage, StatTile, StatRow, ActionList, DashboardSection, MAX_STATS } from './dashboard/Dashboard';
export { default as RoleDashboard } from './dashboard/RoleDashboard';
export { ROLE_DASHBOARDS, SCOPES, getRoleDashboard } from './dashboard/roleDashboards';
