/**
 * On-board API (Fitter, Welder, Vessel Safety Officer, Ship's Medic) on the v2 backend.
 *
 * WHY one workspace: a permit, the job it is for, the detector it was tested with
 * and my inbox must agree with each other on screen, so they are loaded together,
 * as for Finance and Risk & Compliance.
 *
 * TODO(api): the backend has no on-board endpoints and no login role for these four
 * positions yet. Until it does, the portals say so. What the screens expect:
 *
 *   GET  /onboard/workspace         see buildOnboardModel for the shape
 *   POST /onboard/forms/:formId     { recordId, itemId, action, note, values } -> { message }
 *
 * The server decides, not these screens:
 *   - medical records are sent to the Ship's Medic only; the Safety Officer gets a
 *     notice with fitness for duty and nothing else
 *   - the gas limits, the 12 hours and the calibration of the detector are checked
 *     again before a permit is issued, and stopping work clears the gas test
 *   - a permit is issued only by the signature of the Chief Engineer or the Master
 *     (`permit-sign`, values.pin). The PIN is theirs, also when the Safety Officer
 *     sends the form from their own computer. It is checked against the sign-off PIN
 *     of that person, locked after repeated mistakes, and never stored or logged.
 *     There is no endpoint that only checks a PIN: this form does. People set theirs
 *     with POST /me/pin { currentPassword, pin }.
 *     Offline the ship's device checks it against its salted hash (valid 30 days),
 *     and the server checks the signature again at sync. That offline part comes
 *     with the sync layer; until then a permit can only be signed online
 *   - gas is only issued against a permit that is active at that moment
 *   - expired medicine is never given out, controlled drugs need a witness, and the
 *     controlled drugs register is written by the server
 *   - a safety concern to the DPA skips the Master
 * QHSE reports can be stored by the forms hub (/forms), which has most of these
 * reports already. src/services/onboard/sampleApi.js answers the same calls with
 * sample data and applies all of these rules.
 */
import { apiV2, getSessionToken, v2ErrorMessage } from './v2/apiV2Client';
import { isFormFor } from '../components/onboard/forms';

const NOT_BUILT = 'This portal is not connected to the server yet. The screens are ready and fill in once it is.';

/** Every error leaves here with a message a person can read. */
async function call(request, fallback) {
  // The crew login of the vessel portal is still that of the old backend, so there may be no session for this one.
  if (!getSessionToken()) throw new Error(NOT_BUILT);
  try {
    return (await request()).data;
  } catch (error) {
    throw new Error(error.response?.status === 404 ? NOT_BUILT : v2ErrorMessage(error, fallback));
  }
}

export async function loadWorkspace() {
  const workspace = await call(() => apiV2.get('/onboard/workspace'), 'Could not load your portal.');
  // Uploading files is not connected anywhere yet; a form keeps the name of the document instead.
  return { ...workspace, isLive: true, loadedAt: new Date().toISOString(), missing: [...(workspace.missing || []), 'files'] };
}

/** `request` is { record, itemId, action, note, values }. */
export const submitForm = (formId, { record, itemId, action, note, values }) =>
  call(() => apiV2.post(`/onboard/forms/${formId}`, { recordId: record?.id, itemId, action, note, values }), 'Could not save.');

const onboardApi = { loadWorkspace, refreshWorkspace: loadWorkspace, submitForm, supportsForm: isFormFor };
export default onboardApi;
