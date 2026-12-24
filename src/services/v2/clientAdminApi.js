/**
 * Client admin panel API (new backend, /api/v2).
 *
 * WHY: screens never call HTTP directly (NEW_PORTAL_GUIDE rule). Each function
 * here maps to one backend route, returns the response body, and lets errors
 * through so the screen can show v2ErrorMessage(err).
 *
 * The server decides who did what: we never send created_by / updated_by.
 * Changes to access (role, status, dates), vessel identity (code, IMO, status),
 * transfers, teams and leave cover need a `reason`, which goes into the audit trail.
 */
import { apiV2, setSession, clearSession } from './apiV2Client';

const data = (p) => p.then((r) => r.data);

/** Turns a yyyy-mm-dd date from an <input type="date"> into start of that day, UTC. */
export const dayStart = (d) => (d ? new Date(`${d}T00:00:00Z`).toISOString() : null);
/** Shows an ISO timestamp as yyyy-mm-dd for date inputs and tables. */
export const toDay = (iso) => (iso ? String(iso).slice(0, 10) : '');

// --- Sign-in -----------------------------------------------------------------
export async function signIn(email, password) {
  const body = await data(apiV2.post('/auth/login', { email, password }));
  setSession(body.token, body.user);
  return body.user;
}

export async function signOut() {
  try {
    await apiV2.post('/auth/logout');
  } finally {
    clearSession();
  }
}

export const getMe = () => data(apiV2.get('/me'));
export const getReferenceData = () => data(apiV2.get('/reference-data'));

// --- Users -------------------------------------------------------------------
/** params: { page, pageSize, search, roleKey, status, assignmentArea, departmentCode } */
export const listUsers = (params = {}) => data(apiV2.get('/admin/users', { params }));
export const getUser = (id) => data(apiV2.get(`/admin/users/${id}`));
/** body: { email, fullName, roleKey, temporaryPassword, accessValidFrom, accessValidUntil? } */
export const createUser = (body) => data(apiV2.post('/admin/users', body));
/** body: any of { fullName, roleKey, status, accessValidFrom, accessValidUntil, reason } */
export const updateUser = (id, body) => data(apiV2.patch(`/admin/users/${id}`, body));
export const getUserPortfolio = (id) => data(apiV2.get(`/admin/users/${id}/portfolio`));

// --- Vessels -----------------------------------------------------------------
export const listVessels = (params = {}) => data(apiV2.get('/vessels', { params }));
/** body: { code, imo, name, flag?, vesselType? } */
export const createVessel = (body) => data(apiV2.post('/admin/vessels', body));
export const updateVessel = (id, body) => data(apiV2.patch(`/admin/vessels/${id}`, body));

// --- Vessel hub (splitting the fleet) ------------------------------------------
/** params: { areaCode?, unassignedOnly: 'true'|'false', page, pageSize } */
export const getVesselHub = (params = {}) => data(apiV2.get('/admin/vessel-hub', { params }));
/** All-or-nothing: either every vessel is assigned or none is. body: { userId, areaCode, vesselIds, validFrom } */
export const bulkAssign = (body) => data(apiV2.post('/admin/vessel-assignments/bulk', body));
/** body: { areaCode, vesselIds, toUserId, effectiveFrom, reason } */
export const transferVessels = (body) => data(apiV2.post('/admin/vessel-assignments/transfer', body));
export const endAssignment = (id, reason) => data(apiV2.post(`/admin/vessel-assignments/${id}/end`, { reason }));

// --- Leave cover ---------------------------------------------------------------
/** body: { userId, coverUserId, validFrom, validUntil, reason, vesselIds? } */
export const createLeaveCover = (body) => data(apiV2.post('/admin/leave-cover', body));

// --- Approval limits -------------------------------------------------------------
/** { items: rules with their limits and a waiting change, positions: who can have a limit, approvers } */
export const getApprovalRules = () => data(apiV2.get('/admin/approval-rules'));
/** Asks for new limits. They work once the Managing Director confirms. change: { ruleKey, currency, limitAmount, roleLimits, approverRole } */
export const askLimitChange = (title, change, reason) => data(apiV2.post('/workflow-records', { workflow: 'APL', title, data: { change, reason } }));

// --- Teams ---------------------------------------------------------------------
export const listTeams = () => data(apiV2.get('/admin/teams'));
/** body: { name, departmentCode, leadUserId, memberIds } */
export const createTeam = (body) => data(apiV2.post('/admin/teams', body));
/** body: { leadUserId, memberIds, reason } */
export const updateTeam = (id, body) => data(apiV2.put(`/admin/teams/${id}`, body));

// --- History (audit trail) -----------------------------------------------------
/** entityType: 'user' | 'vessel' | 'vessel_assignment' | 'team' */
export const getHistory = (entityType, entityId) =>
  data(apiV2.get('/audit', { params: { entityType, entityId } }));
