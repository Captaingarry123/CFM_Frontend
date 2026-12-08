/**
 * Contracts and job offer letters (new backend, /api/v2).
 *
 * GET  /v2/contracts?kind=&stage=&q=&page=&pageSize=   -> { items, total }
 * GET  /v2/contracts/:id                               -> document incl. history[]
 * POST /v2/contracts                                   -> create a draft (Crewing Officer)
 * PUT  /v2/contracts/:id                               -> edit a draft { ...fields, reason? }
 * POST /v2/contracts/:id/actions { action, reason? }   -> move it along the chain
 *
 * history[] entries: { action, fromStage, toStage, by: { id, name, role }, at, reason }
 * The server decides who may do what (see src/features/contracts/workflow.js)
 * and scopes the list to the user's vessels. TODO(api): being built in v2.
 */
import { api } from '../utils/api';

const body = (res) => res?.data?.data ?? res?.data;

export const listContracts = (params = {}) => api.get('/v2/contracts', { params }).then(body);
export const getContract = (id) => api.get(`/v2/contracts/${encodeURIComponent(id)}`).then(body);
export const createContract = (payload) => api.post('/v2/contracts', payload).then(body);
export const updateContract = (id, payload) => api.put(`/v2/contracts/${encodeURIComponent(id)}`, payload).then(body);
export const contractAction = (id, action, reason) =>
  api.post(`/v2/contracts/${encodeURIComponent(id)}/actions`, { action, reason: reason || undefined }).then(body);
