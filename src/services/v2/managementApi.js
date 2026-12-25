/**
 * Reporting to management (new backend, /api/v2): department reports, spending
 * requests, off-hire and delays. All three are workflow records; only the list of
 * expected and missing reports has a route of its own.
 */
import { apiV2 } from './apiV2Client';

const data = (p) => p.then((r) => r.data);
const PAGE = 200;
/** Enough for years of requests of one company; the screen says so when a list is cut here. */
export const MAX_RECORDS = 1000;

/** { items: expected reports with their status, mine: reports I send and the periods still open, asOf } */
export const getDepartmentReports = () => data(apiV2.get('/department-reports'));

/** { scope, items: [{ id, code, name }] } vessels the person signed in works on. */
export const getMyVessels = () => data(apiV2.get('/me/vessels'));

/** { items: [name] } supplier names already used in spending requests. search: at least 2 letters */
export const findSuppliers = (search) => data(apiV2.get('/spending-suppliers', { params: { search } }));

/** body: { workflow, title, vesselId?, data } */
export const raiseRecord = (body) => data(apiV2.post('/workflow-records', body));

/** Every record of one workflow the person may see, so that filters and exports cover the whole list. */
export async function listRecords(workflow, status) {
  const items = [];
  let total = 0;
  let page = 1;
  do {
    // One page after the other: the next request depends on how many there are.
    // eslint-disable-next-line no-await-in-loop
    const res = await data(apiV2.get('/workflow-records', { params: { workflow, status, page, pageSize: PAGE } }));
    items.push(...res.items);
    total = res.total;
    page += 1;
    if (!res.items.length) break;
  } while (items.length < Math.min(total, MAX_RECORDS));
  return { items, total };
}
