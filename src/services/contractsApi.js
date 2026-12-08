/**
 * Contracts and job offer letters, on the new backend (/api/v2).
 *
 * Uses apiV2 (src/services/v2/apiV2Client.js), not utils/api: the v2 backend
 * has its own sign-in and rejects the old token. Paths are relative to /api/v2.
 *
 * GET  /contracts?kind=&stage=a,b&q=&page=&pageSize=  -> { items, total, page, pageSize }
 * GET  /contracts/:id                                  -> document incl. history[]
 * POST /contracts                                      -> create a draft (Crewing Officer)
 * PUT  /contracts/:id                                  -> edit a draft { ...fields, reason? }
 * POST /contracts/:id/actions { action, reason? }      -> move it along the chain
 * GET  /crew?search=                                   -> crew members (id is a uuid)
 * GET  /me/vessels                                     -> vessels this user may use
 *
 * The server enforces the workflow (403 wrong role, 409 wrong stage, 400 bad
 * input, 404 not visible) and scopes every list to the user's vessels.
 */
import { apiV2 } from './v2/apiV2Client';

const data = (res) => res?.data;

export const listContracts = (params = {}) => apiV2.get('/contracts', { params }).then(data);
export const getContract = (id) => apiV2.get(`/contracts/${encodeURIComponent(id)}`).then(data);
export const createContract = (payload) => apiV2.post('/contracts', payload).then(data);
export const updateContract = (id, payload) => apiV2.put(`/contracts/${encodeURIComponent(id)}`, payload).then(data);
export const contractAction = (id, action, reason) =>
  apiV2.post(`/contracts/${encodeURIComponent(id)}/actions`, { action, reason: reason || undefined }).then(data);
export const searchCrew = (search) => apiV2.get('/crew', { params: { search: search || undefined, pageSize: 50 } }).then(data);
export const listMyVessels = () => apiV2.get('/me/vessels').then(data);


export { v2ErrorMessage as contractsErrorMessage } from './v2/apiV2Client';
