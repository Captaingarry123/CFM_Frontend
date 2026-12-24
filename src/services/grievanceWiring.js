import {
  listGrievances,
  getGrievance,
  createGrievance,
  reviewGrievance,
  escalateGrievance,
  resolveGrievance,
  closeGrievance,
  verifyGrievance,
  disciplinaryDecision,
  patchGrievance,
  recordVesselResponse,
} from './grievanceApi';
import { listVessels, unwrapVesselsList } from './vesselsApi';

export const GRIEVANCE_CATEGORIES = [
  { value: 'harassment', label: 'Harassment' },
  { value: 'working_conditions', label: 'Working Conditions' },
  { value: 'wage_dispute', label: 'Wage Dispute' },
  { value: 'discrimination', label: 'Discrimination' },
  { value: 'safety_violation', label: 'Safety Violation' },
  { value: 'insubordination', label: 'Insubordination' },
  { value: 'substance_abuse', label: 'Substance Abuse' },
  { value: 'working_hours', label: 'Working Hours / Rest' },
  { value: 'food_provisions', label: 'Food / Provisions' },
  { value: 'accommodation', label: 'Accommodation' },
  { value: 'bullying', label: 'Bullying' },
  { value: 'medical', label: 'Medical' },
  { value: 'shore_leave', label: 'Shore Leave' },
  { value: 'other', label: 'Other' },
];

export const GRIEVANCE_STATUSES = [
  { value: 'all', label: 'All statuses' },
  { value: 'open', label: 'Open' },
  { value: 'under_investigation', label: 'Under Investigation' },
  { value: 'escalated', label: 'Escalated' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
];

export const SEVERITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

export async function loadGrievances(params = {}) {
  const res = await listGrievances(params);
  return res.data?.data?.grievances || [];
}

export async function loadGrievanceDetail(id) {
  const res = await getGrievance(id);
  return res.data?.data || null;
}

export async function saveNewGrievance(payload, idempotencyKey) {
  const headers = {};
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  const res = await createGrievance(payload, headers);
  return res.data?.data || null;
}

export async function loadGrievanceVessels() {
  const res = await listVessels();
  return unwrapVesselsList(res) || [];
}

export function statusLabel(status) {
  return String(status || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'closed' || s === 'resolved') return 'gn';
  if (s === 'escalated') return 'rd';
  if (s === 'under_investigation') return 'yl';
  if (s === 'open') return 'bl';
  return 'gy';
}

/** Severity column badges — not the same mapping as case status. */
export function severityTone(severity) {
  const s = String(severity || '').toLowerCase();
  if (s === 'critical') return 'or';
  if (s === 'high') return 'rd';
  if (s === 'medium') return 'yl';
  if (s === 'low') return 'gn';
  return 'gy';
}

export function severityLabel(severity) {
  const s = String(severity || '').trim();
  if (!s) return '—';
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

/** F27 — preset tab labels (filters applied in hub). */
export function tabsForPreset(preset) {
  switch (preset) {
    case 'vessel':
      return [
        { id: 'active', label: 'Active Grievances', mode: 'list', clientFilter: 'active' },
        { id: 'resolution', label: 'Resolution Log', mode: 'list', clientFilter: 'resolution' },
        { id: 'mlc', label: 'MLC Requirements', mode: 'list', clientFilter: 'mlc' },
      ];
    case 'officer-complaints':
      return [
        { id: 'received', label: 'Received Complaints', mode: 'list', status: 'open' },
        { id: 'review', label: 'Initial Review', mode: 'list', status: 'under_investigation' },
        { id: 'escalated', label: 'Escalated to Superintendent', mode: 'list', status: 'escalated' },
      ];
    case 'officer-grievance':
      // One screen for the Crewing Officer: complaints received from vessels and
      // grievances filed on behalf of crew (was two menu items, merged 5 Dec 2026).
      return [
        { id: 'received', label: 'Received', mode: 'list', status: 'open' },
        { id: 'review', label: 'Under Review', mode: 'list', status: 'under_investigation' },
        { id: 'escalated', label: 'Escalated to Superintendent', mode: 'list', status: 'escalated' },
        { id: 'mlc', label: 'MLC Grievance Process', mode: 'list', clientFilter: 'mlc' },
      ];
    case 'supt-escalated':
      return [{ id: 'escalated', label: 'Escalated Grievances', mode: 'list' }];
    case 'hr':
      return [
        { id: 'all', label: 'All grievances', mode: 'list', status: 'all' },
        { id: 'active', label: 'Active', mode: 'list', status: 'open' },
        { id: 'investigating', label: 'Under Investigation', mode: 'list', status: 'under_investigation' },
        { id: 'resolved', label: 'Resolved', mode: 'list', status: 'resolved' },
        { id: 'closed', label: 'Closed / History', mode: 'list', status: 'closed' },
      ];
    case 'dpa':
      return [{ id: 'mlc', label: 'MLC Grievances', mode: 'list' }];
    case 'cm-complaints':
      return [
        { id: 'open', label: 'Open Cases', mode: 'list', status: 'open' },
        { id: 'investigating', label: 'Under Investigation', mode: 'list', status: 'under_investigation' },
        { id: 'resolved', label: 'Resolved', mode: 'list', status: 'resolved' },
        { id: 'stats', label: 'Statistics', mode: 'list', status: 'all' },
      ];
    case 'cm-discipline':
      return [
        { id: 'pending', label: 'Pending CM Decision', mode: 'list', pendingCm: true },
        { id: 'active', label: 'Active Cases', mode: 'list', clientFilter: 'disciplinaryActive' },
        { id: 'warnings', label: 'Warnings', mode: 'list', clientFilter: 'disciplinaryWarnings' },
        { id: 'blacklist', label: 'Blacklist', mode: 'list', clientFilter: 'disciplinaryBlacklist' },
        { id: 'history', label: 'History', mode: 'list', clientFilter: 'disciplinaryHistory' },
      ];
    default:
      return [{ id: 'list', label: 'Cases', mode: 'list' }];
  }
}

export function applyClientTabFilter(rows, clientFilter) {
  if (!clientFilter || !Array.isArray(rows)) return rows;
  switch (clientFilter) {
    case 'active':
      return rows.filter((r) => !['closed', 'resolved'].includes(r.status));
    case 'resolution':
      return rows.filter((r) => ['closed', 'resolved'].includes(r.status));
    case 'mlc':
      return rows.filter((r) => r.mlcCategory);
    case 'disciplinaryActive':
      return rows.filter((r) => r.recordType === 'disciplinary' && r.status !== 'closed');
    case 'disciplinaryHistory':
      return rows.filter(
        (r) => r.recordType === 'disciplinary' && ['closed', 'resolved'].includes(r.status),
      );
    case 'disciplinaryWarnings':
      return rows.filter(
        (r) => r.recordType === 'disciplinary'
          && /warning/i.test(String(r.disciplinary?.cmDecision || ''))
          && !r.disciplinary?.pendingCmDecision,
      );
    case 'disciplinaryBlacklist':
      return rows.filter(
        (r) => r.recordType === 'disciplinary'
          && Boolean(r.disciplinary?.blacklistPermanent)
          && !r.disciplinary?.pendingCmDecision,
      );
    default:
      return rows;
  }
}

/** Table row shortcuts (list payload only — same rules as detail modal). */
export function rowWorkflowFlags(row, caps) {
  if (!row || !caps) {
    return { coReview: false, hrInvestigate: false };
  }
  const flags = detailActionFlags(
    {
      status: row.status,
      mlcCategory: row.mlcCategory,
      dpaVerified: row.dpaVerified,
      coAction: row.coAction,
      recordType: row.recordType,
      disciplinary: row.disciplinary,
    },
    caps,
  );
  return {
    coReview: flags.coSaveReview || flags.coEscalate,
    hrInvestigate: flags.hrAssign || flags.hrResolve || flags.hrClose,
  };
}

/** Which detail-modal actions are allowed for this case + portal preset. */
export function detailActionFlags(detail, caps) {
  if (!detail || !caps) {
    return {
      viewOnly: true,
      coSaveReview: false,
      coEscalate: false,
      hrAssign: false,
      hrResolve: false,
      hrClose: false,
      dpaVerify: false,
      cmDecide: false,
      vesselEscalate: false,
      vesselRespond: false,
    };
  }
  const s = String(detail.status || '');
  const closed = s === 'closed';
  const resolved = s === 'resolved';
  const viewOnly = closed || Boolean(caps.readOnlyDetail);

  return {
    viewOnly,
    coSaveReview: Boolean(caps.canReview) && !viewOnly && s === 'open',
    coEscalate: Boolean(caps.canReview) && !viewOnly && ['open', 'under_investigation'].includes(s),
    hrAssign: Boolean(caps.canHrManage) && !viewOnly && ['open', 'under_investigation', 'escalated'].includes(s),
    hrResolve: Boolean(caps.canHrManage) && !viewOnly && ['open', 'under_investigation', 'escalated'].includes(s),
    hrClose: Boolean(caps.canHrManage) && !viewOnly && resolved,
    dpaVerify: Boolean(caps.canDpaVerify) && !closed && detail.mlcCategory && !detail.dpaVerified,
    cmDecide: Boolean(caps.canCmDiscipline) && !closed && Boolean(detail.disciplinary?.pendingCmDecision),
    vesselEscalate: Boolean(caps.canVesselEscalate) && !viewOnly && ['open', 'under_investigation'].includes(s),
    vesselRespond: Boolean(caps.canVesselRespond) && !viewOnly && s === 'open' && coActionNeedsVesselResponse(detail),
  };
}

export function coActionNeedsVesselResponse(detail) {
  const action = String(detail?.coAction || '').toLowerCase();
  if (!action || action.includes('vessel response received')) return false;
  return action.includes('request more info') || action.includes('forward to master');
}

export {
  reviewGrievance,
  escalateGrievance,
  resolveGrievance,
  closeGrievance,
  verifyGrievance,
  disciplinaryDecision,
  patchGrievance,
  recordVesselResponse,
};
