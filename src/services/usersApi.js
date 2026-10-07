/**
 * F22 — Users, Roles & Hierarchy
 * GET/POST /api/users
 */
import { api } from '../utils/api';
import { invalidateUsersCache } from './usersWiring';

export const listUsers = (params = {}) =>
  api.get('/users', { params });

export const createUser = (payload) =>
  api.post('/users', payload);

export async function reassignSuperintendentVessel(payload) {
  const res = await api.post('/users/reassign-vessel', payload);
  invalidateUsersCache();
  return res;
}

export function unwrapUsersList(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  if (Array.isArray(body?.users)) return body.users;
  if (Array.isArray(body)) return body;
  return [];
}

export default {
  listUsers,
  createUser,
  unwrapUsersList,
};
