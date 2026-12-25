/**
 * Planned maintenance API (new backend, /api/v2/maintenance). One function per route;
 * errors go through to the screen, which shows v2ErrorMessage(err).
 *
 * The server works out what is overdue, who may close a job and who verifies it.
 * Verifying a job and deciding on a postponement are steps in the Live Inbox (inboxApi.js).
 */
import { apiV2 } from './apiV2Client';

const data = (p) => p.then((r) => r.data);
const url = (path) => `/maintenance${path}`;

/** Counts, on-time figures of 90 days, the ranks on board, and what this person may do (`rights`). */
export const getMaintenanceSummary = (vesselId) => data(apiV2.get(url('/summary'), { params: { vesselId } }));

/** params: { vesselId, state: 'open' | 'closed' | 'all', due, department, mine, dryDock, statutory, code, equipmentId, from, to, search, page, pageSize } */
export const listJobs = (params) => data(apiV2.get(url('/jobs'), { params }));
export const getJob = (id) => data(apiV2.get(url(`/jobs/${id}`)));
/** A corrective job. Planned jobs are opened by their plan. */
export const raiseJob = (body) => data(apiV2.post(url('/jobs'), body));
/** step: 'close-out' | 'progress' | 'postponement' | 'cancel'. Returns the job as it is after it. */
export const takeJobStep = (id, step, body) => data(apiV2.post(url(`/jobs/${id}/${step}`), body));

export const listPlans = (params) => data(apiV2.get(url('/plans'), { params }));
export const addPlan = (body) => data(apiV2.post(url('/plans'), body));
export const changePlan = (id, body) => data(apiV2.patch(url(`/plans/${id}`), body));

export const addEquipment = (body) => data(apiV2.post(url('/equipment'), body));
export const changeEquipment = (id, body) => data(apiV2.patch(url(`/equipment/${id}`), body));
/** Everything the ship has, for the tree. */
export async function listAllEquipment(vesselId) {
  const items = [];
  for (let page = 1; ; page += 1) {
    const res = await data(apiV2.get(url('/equipment'), { params: { vesselId, page, pageSize: 200 } })); // one page after the other
    items.push(...res.items);
    if (!res.items.length || items.length >= res.total) return items;
  }
}

export const listReadings = (equipmentId, params) => data(apiV2.get(url(`/equipment/${equipmentId}/readings`), { params }));
export const addReading = (body) => data(apiV2.post(url('/readings'), body));
/** Temperature, pressure, fuel and oil. */
export const listDailyReadings = (equipmentId, params) => data(apiV2.get(url(`/equipment/${equipmentId}/daily-readings`), { params }));
export const addDailyReading = (body) => data(apiV2.post(url('/daily-readings'), body));
export const voidReading = (equipmentId, readingId, reason) =>
  data(apiV2.post(url(`/equipment/${equipmentId}/readings/${readingId}/void`), { reason }));

/** Particulars, class, the next dry dock project and the currency of the amounts. */
export const getShip = (vesselId) => data(apiV2.get(url('/ship'), { params: { vesselId } }));
/** body: { particulars?, dock?: { project, startOn, days, currency } } */
export const changeShip = (vesselId, body) => data(apiV2.patch(url('/ship'), body, { params: { vesselId } }));

export const listDockItems = (vesselId) => data(apiV2.get(url('/dry-dock'), { params: { vesselId } }));
/** body: { lane, start, days, cost, status } */
export const scopeDockItem = (id, body) => data(apiV2.patch(url(`/dry-dock/${id}`), body));
export const sequenceDockLanes = (vesselId) => data(apiV2.post(url('/dry-dock/sequence'), { vesselId }));

/** The requisitions of the ship, each with its amount and purchase order. */
export const listPurchases = (vesselId) => data(apiV2.get(url('/purchases'), { params: { vesselId } }));
export const savePurchase = (id, body) => data(apiV2.put(url(`/purchases/${id}`), body));
