/**
 * Forms hub API (new backend, /api/v2/forms). One function per route; errors go
 * through to the screen, which shows v2ErrorMessage(err).
 *
 * The server decides who may see, start and review each form (see the backend's
 * src/modules/forms/access.ts). The screens never filter records for security;
 * they only ask for what to show.
 */
import { apiV2 } from './apiV2Client';

const data = (p) => p.then((r) => r.data);

// --- Catalogue -----------------------------------------------------------------
/** params: { side, departmentCode, category, startable: 'true', search, status } */
export const listFormTemplates = (params) => data(apiV2.get('/forms/templates', { params }));
export const getFormTemplate = (id) => data(apiV2.get(`/forms/templates/${id}`));

// --- Records -------------------------------------------------------------------
/** params: { page, pageSize, side, departmentCode, category, templateId, status, vesselId, from, to, search, waitingOnMe, mine } */
export const listFormRecords = (params) => data(apiV2.get('/forms/records', { params }));
/** The certificates each ship holds now: the newest record of each. */
export const listShipCertificates = (params) => data(apiV2.get('/forms/ship-certificates', { params }));
export const getFormRecord = (id) => data(apiV2.get(`/forms/records/${id}`));

/** Starts a draft. body: { templateId, vesselId?, values?, raisedFromRecordId? } */
export const startFormRecord = (body) => data(apiV2.post('/forms/records', body));
export const saveFormRecord = (id, values) => data(apiV2.patch(`/forms/records/${id}`, { values }));
/** differentFrom: { recordIds, reason }, the answer when an incident looks like one already reported (see duplicatesIn). */
export const submitFormRecord = (id, comment, differentFrom) =>
  data(apiV2.post(`/forms/records/${id}/submit`, { ...(comment ? { comment } : {}), ...(differentFrom ? { differentFrom } : {}) }));
export const acceptFormRecord = (id, comment) => data(apiV2.post(`/forms/records/${id}/accept`, comment ? { comment } : {}));
export const returnFormRecord = (id, comment) => data(apiV2.post(`/forms/records/${id}/return`, { comment }));
export const forwardFormRecord = (id, userId, note) => data(apiV2.post(`/forms/records/${id}/forward`, { userId, note }));
export const commentOnFormRecord = (id, comment) => data(apiV2.post(`/forms/records/${id}/comments`, { comment }));
/** The Master signs that a circular was read on board. */
export const signCircular = (id) => data(apiV2.post(`/forms/records/${id}/acknowledge`, {}));
export const voidFormRecord = (id, reason) => data(apiV2.post(`/forms/records/${id}/void`, { reason }));

// --- People to forward to ------------------------------------------------------
/** Colleagues by name, for the Forward picker. */
export const searchColleagues = (search) => data(apiV2.get('/forms/colleagues', { params: { search } }));

/** Vessels the user works on today (a ship's crew: their own vessel). */
export const getMyVessels = () => data(apiV2.get('/me/vessels'));

// --- Library (client admin, DPA, QHSE manager) --------------------------------
export const getStarterLibrary = () => data(apiV2.get('/forms/starter-library'));
/** keys: starter form keys, or null for all. Returns { installed: [...keys], skipped }. */
export const installStarterForms = (keys) => data(apiV2.post('/forms/starter-library/install', keys ? { keys } : {}));
