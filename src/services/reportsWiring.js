/**
 * STEP 12 — Reports & Analytics wiring helpers
 */
import {
  listReports,
  fetchReportHistory,
  createReport,
  getReport,
  downloadReport,
} from './reportsApi';

export async function loadReports(params = {}) {
  const res = await listReports(params);
  return res.data?.data || null;
}

export async function loadReportHistory(params = {}) {
  const res = await fetchReportHistory(params);
  return res.data?.data || null;
}

export async function startReportGeneration(payload) {
  const res = await createReport(payload);
  return res.data?.data || null;
}

export async function loadReportList(params = {}) {
  const res = await listReports(params);
  const data = res.data?.data;
  return Array.isArray(data) ? data : [];
}

export async function pollReport(id, { timeoutMs = 60000, intervalMs = 800 } = {}) {
  const start = Date.now();
  let last = null;
  while (Date.now() - start < timeoutMs) {
    const res = await getReport(id);
    last = res.data?.data || null;
    if (last?.status === 'ready') return last;
    if (last?.status === 'failed') {
      throw new Error(last.errorMessage || 'Report generation failed');
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
  throw new Error(`Report did not become ready (last status: ${last?.status || 'unknown'})`);
}

export async function downloadGeneratedReport(id, fileName) {
  const res = await downloadReport(id);
  const blob = new Blob([res.data]);
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName || `report-${id}`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

export function formatPeriodSpan(from, to) {
  if (!from || !to) return '—';
  const start = new Date(from);
  const end = new Date(to);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return '—';

  let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  let days = end.getDate() - start.getDate();
  if (days < 0) {
    months -= 1;
    const previousMonthEnd = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += previousMonthEnd;
  }

  const parts = [];
  if (months > 0) parts.push(`${months} month${months === 1 ? '' : 's'}`);
  if (days > 0 || months === 0) parts.push(`${days} day${days === 1 ? '' : 's'}`);
  const range = `${formatDate(start)} – ${formatDate(end)}`;
  return `${range} (${parts.join(' ')})`;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'ready' || s === 'ok' || s === 'compliant') return 'gn';
  if (s === 'queued' || s === 'generating' || s === 'attention') return 'yl';
  if (s === 'failed' || s === 'error') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function defaultPeriod() {
  const to = new Date();
  const from = new Date();
  from.setDate(from.getDate() - 30);
  return {
    periodFrom: from.toISOString().slice(0, 10),
    periodTo: to.toISOString().slice(0, 10),
  };
}
