/**
 * Live Inbox API (new backend, /api/v2). One function per route; errors go
 * through to the screen, which shows v2ErrorMessage(err).
 *
 * The server decides what is waiting on whom and who may take each step. The
 * screens only show what it returns.
 */
import { apiV2 } from './apiV2Client';

const data = (p) => p.then((r) => r.data);

/** { waitingForMe, waitingForms, raisedByMe, counts: { waiting, overdue } } for the person signed in. */
export const getInbox = () => data(apiV2.get('/inbox'));

/**
 * Records this person raised, acted on or owns; for roles that read every department, all records.
 * status: 'open' | 'done' | 'rejected' | 'cancelled'. Latest change first.
 */
export const listWorkflowRecords = (status, pageSize = 200) =>
  data(apiV2.get('/workflow-records', { params: { status, pageSize } })).then((r) => r.items);

/**
 * Forms this person wrote, acted on or was sent, or that their position reviews.
 * open: still being reviewed (true) or closed and cancelled (false). Latest change first.
 */
export const listInvolvedForms = (open, pageSize = 200) =>
  data(apiV2.get('/forms/records', { params: { involvesMe: 'true', open: String(open), pageSize } })).then((r) => r.items);

/** One record with its history and the actions this person may take on it now. */
export const getWorkflowRecord = (id) => data(apiV2.get(`/workflow-records/${id}`));

/** body: { action, note?, values?, evidence?: [{ fileId }], uploaded first (filesApi.js) } */
export const actOnWorkflowRecord = (id, body) => data(apiV2.post(`/workflow-records/${id}/actions`, body));

/** Office colleagues an escalation can be passed on to. */
export const listPeople = () => data(apiV2.get('/people'));
