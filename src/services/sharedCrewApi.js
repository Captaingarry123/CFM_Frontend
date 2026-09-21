/**
 * STEP 6 — Shared Crew Database API
 * GET/POST/PUT /api/crew (portal-shared CrewMember)
 */
import { api } from '../utils/api';
import { getClientCrew } from './clientCrewApi';

export const listSharedCrew = (params = {}) =>
  api.get('/crew', { params });

export const createSharedCrew = (payload) =>
  api.post('/crew', payload);

export function unwrapCrewList(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  if (Array.isArray(body?.crews)) return body.crews;
  if (Array.isArray(body)) return body;
  return [];
}

export function unwrapCrewRecord(res) {
  const body = res?.data;
  return body?.data || body?.crew || body || null;
}

export const updateSharedCrewContact = (payload) =>
  api.put('/crew', payload);

/** Edit Profile — same PUT /api/crew with general / NOK / bank fields */
export const updateSharedCrewProfile = (payload) =>
  api.put('/crew', payload);

/**
 * Load the exact crew profile for the clicked row.
 * Prefers shared /api/crew/:id; falls back to /api/client/crew/:id.
 */
export const getSharedCrewProfile = async (crewId) => {
  const id = String(crewId || '').trim();
  if (!id) throw new Error('Crew id is required');

  try {
    const res = await api.get(`/crew/${id}`);
    const data = unwrapCrewRecord(res);
    if (data && (data._id || data.id || data.fullName || data.profile)) {
      return data;
    }
  } catch (err) {
    // fall through to client crew
    if (err?.response?.status && err.response.status !== 404 && err.response.status !== 403) {
      // try client path anyway for older records
    }
  }

  const res = await getClientCrew(id);
  return res.data?.crew || res.data;
};

export default {
  listSharedCrew,
  createSharedCrew,
  updateSharedCrewContact,
  updateSharedCrewProfile,
  getSharedCrewProfile,
};
