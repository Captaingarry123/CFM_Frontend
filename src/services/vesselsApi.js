/**
 * F23 — Vessel Register
 * GET/POST /api/vessels
 */
import { api } from '../utils/api';

export const listVessels = (params = {}) =>
  api.get('/vessels', { params });

export const createVessel = (payload) =>
  api.post('/vessels', payload);

export function unwrapVesselsList(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  if (Array.isArray(body?.vessels)) return body.vessels;
  if (Array.isArray(body)) return body;
  return [];
}

export default {
  listVessels,
  createVessel,
  unwrapVesselsList,
};
