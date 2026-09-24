/**
 * STEP 7 — Manning Agents / Port Agents / Vendors API
 * GET  /api/agents?page=&limit=&status=&type=
 * POST /api/agents
 * PUT  /api/agents  (body.id; optional ?status=active)
 */
import { api } from '../utils/api';

export const listAgents = (params = {}) =>
  api.get('/agents', { params });

/** All Port Agents / Agent Directory */
export const fetchAgentDirectory = (params = {}) =>
  listAgents({ ...params });

/** Active Assignments */
export const fetchActiveAgentAssignments = (params = {}) =>
  listAgents({ status: 'active', ...params });

/** Filter by type: manning | port | vendor */
export const fetchAgentsByType = (type, params = {}) =>
  listAgents({ type, ...params });

/** New Request / Add Agent (Crew Manager / Superintendent) */
export const createAgent = (payload) =>
  api.post('/agents', payload);

/**
 * Update agent — Active Assignments / Monitoring updates / directory edit.
 * Pass status via params for ?status=active.
 */
export const updateAgent = (payload, params = {}) =>
  api.put('/agents', payload, { params });

/** Company directory — existing Client company, no duplicate vendor rows. */
export const listAgentCompanies = () =>
  api.get('/agents/companies');

/** POST update when body includes id (spec allows PUT or POST) */
export const saveAgent = (payload, params = {}) => {
  if (payload?.id || payload?.agentId || payload?._id) {
    return api.post('/agents', payload, { params });
  }
  return createAgent(payload);
};

const agentsApi = {
  listAgents,
  fetchAgentDirectory,
  fetchActiveAgentAssignments,
  fetchAgentsByType,
  createAgent,
  updateAgent,
  saveAgent,
};

export default agentsApi;
