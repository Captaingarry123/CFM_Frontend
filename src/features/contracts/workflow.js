/**
 * Contract and job offer letter approval workflow — one definition for every portal.
 *
 * WHY: Ganesh (8 Dec 2026) chose the approval chain:
 *   Crewing Officer drafts -> Crew Superintendent checks -> Crewing Manager approves
 *   -> the crew member signs.
 * Before this, contracts were approved in one step and joining (OTB) letters
 * lived only in the browser's localStorage, so there was no record of who
 * approved what. Every step now writes a history entry (who, role, when, why).
 *
 * The SERVER enforces this workflow (POST /api/v2/contracts/:id/actions). This
 * file only decides which buttons to show, so a stale screen can't do more
 * than the server allows. Keep both in step: change the chain here and in the
 * backend at the same time.
 */

export const DOCUMENT_KINDS = {
  contract: 'Employment contract',
  'offer-letter': 'Job offer letter',
};

// Stage order is the order a document moves through.
export const STAGES = [
  { id: 'draft', label: 'Draft', owner: 'crewing-officer' },
  { id: 'supt_review', label: 'Superintendent check', owner: 'crew-supt' },
  { id: 'manager_approval', label: 'Manager approval', owner: 'crewing-manager' },
  { id: 'with_crew', label: 'With crew to sign', owner: 'crew' },
  { id: 'signed', label: 'Signed', owner: null },
  { id: 'cancelled', label: 'Cancelled', owner: null },
];

export const STAGE_LABEL = Object.fromEntries(STAGES.map((s) => [s.id, s.label]));

/**
 * Every action: which role may take it at which stage, where it goes, and
 * whether a reason is required. `allowed` pairs each role with its own stages,
 * so the Manager can't act while the document is still with the Superintendent.
 * Reasons are required whenever a document goes backwards or is stopped, so
 * the history always says why.
 */
export const ACTIONS = {
  submit: { label: 'Submit for check', allowed: { 'crewing-officer': ['draft'] }, to: 'supt_review', reason: false },
  supt_approve: { label: 'Checked, send to Manager', allowed: { 'crew-supt': ['supt_review'] }, to: 'manager_approval', reason: false },
  manager_approve: { label: 'Approve and send to crew', allowed: { 'crewing-manager': ['manager_approval'] }, to: 'with_crew', reason: false },
  return: {
    label: 'Return for changes',
    allowed: { 'crew-supt': ['supt_review'], 'crewing-manager': ['manager_approval'] },
    to: 'draft',
    reason: true,
  },
  record_signed: { label: 'Record signed copy', allowed: { 'crewing-officer': ['with_crew'], crew: ['with_crew'] }, to: 'signed', reason: false },
  crew_decline: { label: 'Decline', allowed: { crew: ['with_crew'] }, to: 'draft', reason: true },
  cancel: {
    label: 'Cancel',
    allowed: {
      'crewing-officer': ['draft', 'supt_review', 'manager_approval', 'with_crew'],
      'crewing-manager': ['draft', 'supt_review', 'manager_approval', 'with_crew'],
    },
    to: 'cancelled',
    reason: true,
  },
};

// `crew` is not a staff role: it is the signed-in seafarer the document is for.
// Until seafarers have logins, the Crewing Officer records the signed copy.

// Roles that can see documents but take no action (oversight).
export const VIEW_ONLY_ROLES = ['crewing-asst', 'hr-director', 'fleet-director', 'md-director'];

export const canCreate = (role) => role === 'crewing-officer';
export const canEdit = (role, doc) => role === 'crewing-officer' && doc?.stage === 'draft';

/** Actions this role can take on this document, in display order. */
export function availableActions(role, doc) {
  if (!doc) return [];
  return Object.entries(ACTIONS)
    .filter(([, a]) => (a.allowed[role] || []).includes(doc.stage))
    .map(([id, a]) => ({ id, ...a }));
}

/** True when the document is waiting on this role. Drives "Needs my action". */
export function needsActionFrom(role, doc) {
  return availableActions(role, doc).some((a) => a.id !== 'cancel');
}

/** Validates an action before it is sent. Returns an error message or ''. */
export function validateAction(actionId, reason) {
  const a = ACTIONS[actionId];
  if (!a) return 'Unknown action';
  if (a.reason && String(reason || '').trim().length < 5) return 'Give a reason (at least 5 characters). It is saved in the history.';
  return '';
}

/** "20 Dec 2026": same date style as the history and reports. */
export function formatDay(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
