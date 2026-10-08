import { api } from '../utils/api';

export const listAccommodations = (params = {}) =>
  api.get('/accommodations', { params }).then((res) => res.data);

export const createAccommodation = (payload, idempotencyKey) =>
  api.post('/accommodations', payload, {
    headers: idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {},
  }).then((res) => res.data);

export const updateAccommodation = (id, payload) =>
  api.patch(`/accommodations/${encodeURIComponent(id)}`, payload).then((res) => res.data);

export const activateAccommodation = (id) =>
  api.post(`/accommodations/${encodeURIComponent(id)}/activate`).then((res) => res.data);

export const completeAccommodation = (id) =>
  api.post(`/accommodations/${encodeURIComponent(id)}/complete`).then((res) => res.data);

export const reviewAccommodation = (id) =>
  api.post(`/accommodations/${encodeURIComponent(id)}/review`).then((res) => res.data);

export const verifyAccommodation = (id) =>
  api.post(`/accommodations/${encodeURIComponent(id)}/verify`).then((res) => res.data);
