/**
 * Sample version of onboardApi, for the development preview and the demo login.
 *
 * WHY: the backend has no on-board data yet, but the screens and the hand-overs
 * between the four positions have to be tried out. This file answers the same
 * calls from the fictional data of the approved prototypes and applies their
 * rules. Nothing is saved, and reloading the page starts again.
 *
 * It is loaded on demand only: by src/portals/onboard/preview.jsx in development,
 * and by src/portals/onboard/index.jsx when the demo login is switched on. Both
 * say on every screen that it is sample data.
 */
import { PEOPLE, sampleOnboard } from './sampleData';
import { addHistory, createSampleWorkflows, fileNames, now } from '../sample/sampleWorkflows';
import workflowCatalogue from '../../components/risk/workflowCatalogue.json';
import { roleLabel } from '../../components/risk/roles';
import { dayFromToday, isOpen, isSamePerson, isWaitingOn } from '../../components/risk/rules';
import { FORMS, isFormFor } from '../../components/onboard/forms';
import { canSignPermit, canStopPermit } from '../../components/onboard/forms/permitForms';
import { FIT } from '../../components/onboard/forms/options';
import { DPA_CONCERN, FITTER, MEDIC, PERMIT_SIGNERS, SAFETY_OFFICER, WELDER } from '../../components/onboard/roles';
import { isOvenInRange, isPermitActive, passesTestGas, PERMIT_STEP, restOf, stockOf, takeFromStock } from '../../components/onboard/rules';

const workflows = Object.fromEntries(workflowCatalogue.map((workflow) => [workflow.id, workflow]));
const GAS_STORE = 'Gas store (deck, port side)';

/* ---------- workflow rules ---------- */

const TITLES = {
  'WF-PTW': ({ permitType, location }) => `${permitType} — ${location}`,
  'WF-JOB': ({ title }) => title,
  'WF-HAZ': ({ what }) => what,
  'WF-INJ': ({ patientName, fitness }) => `${patientName} — ${fitness}`,
  'WF-MED': ({ patientName, complaint }) => `${patientName} — ${complaint}`,
  'WF-RST': () => 'Medicine restock',
  'WF-QHS': ({ reportType, location }) => `${reportType} — ${location}`,
};

const gasTest = ({ oxygen, flammable, h2s, co, co2 }) =>
  `O2 ${oxygen}%, LEL ${flammable}%, H2S ${h2s} ppm, CO ${co} ppm${co2 ? `, CO2 ${co2}%` : ''}`;

const HISTORY = {
  'permit-request': ({ permitType, location, correction }) =>
    correction ? `Requested again. Corrected: ${correction}` : `Requested: ${permitType} — ${location}`,
  'permit-check': (values) =>
    `Safety checks done. ${gasTest(values)}, tested with ${values.detectorId}. Sent to the ${roleLabel(values.signBy)} for signature${
      values.conditions ? `. Conditions: ${values.conditions}` : ''
    }`,
  'permit-sign': ({ signedOn }) => `Signed with their own PIN ${signedOn}. Permit issued`,
  'permit-hand-back': ({ workDone }) => `Handed back, all checks done: ${workDone}`,
  'permit-close': ({ inspection }) => `Inspected and closed: ${inspection}`,
  'job-record': ({ instructedBy }) => `Recorded on instruction of the ${instructedBy}`,
  'job-start': () => 'Started',
  'job-complete': ({ hours, outcome, note }) => `${outcome}, ${hours} h${note ? `. ${note}` : ''}`,
  'hazard-report': ({ what }) => `Reported: ${what}`,
  'hazard-action': ({ action, verification }) => (verification ? `Closed, verified: ${verification}` : `Action ordered: ${action}`),
  'hazard-close': ({ verification }) => `Verified and closed: ${verification}`,
  'injury-notice': () => 'Fitness for duty sent to the Safety Officer',
  'injury-acknowledge': ({ followUp, qhseReference }) => `Acknowledged: ${followUp}${qhseReference ? ` (${qhseReference})` : ''}`,
  consultation: ({ complaint }) => `Consultation: ${complaint}`,
  'medical-follow-up': ({ findings, fitness }) => `Follow-up: ${findings}. ${fitness}`,
  'medicine-restock': ({ items }) => `Sent to the Master: ${items}`,
  'qhse-report': ({ reportType }) => `Sent: ${reportType}`,
};

function dueAtOf({ workflow, step, data }) {
  const endOfDay = (day) => (day ? new Date(`${day}T18:00:00`).toISOString() : null);
  if (workflow === 'WF-PTW' && [PERMIT_STEP.check, PERMIT_STEP.sign].includes(step)) return new Date(data.validFrom).toISOString();
  if (workflow === 'WF-PTW' && step === PERMIT_STEP.work) return new Date(data.validTo).toISOString();
  if (workflow === 'WF-JOB') return endOfDay(data.dueOn);
  if (workflow === 'WF-HAZ') return endOfDay(data.targetOn);
  return workflow === 'WF-MED' ? endOfDay(data.followUpOn) : null;
}

function ownerOfStep(state, record) {
  const { role } = workflows[record.workflow].steps[record.step];
  if (role === 'RAISER') return record.raisedBy;
  if (role === 'ASSIGNEE') return record.assignedTo;
  if (role === 'AUTHORISER') return PEOPLE[record.data.signBy];
  if (role === 'QHSE' && record.data.reportType === DPA_CONCERN) return PEOPLE.DPA;
  return PEOPLE[role];
}

const crewName = (state, id) => state.crew.find((person) => person.id === id)?.name || id;

/** Ticks are kept as a sentence in the history: a later step must not find them already ticked. */
const withoutTicks = (values) => Object.fromEntries(Object.entries(values).filter(([name]) => !/^(checks|\w+Checks)$/.test(name)));

function completeData(state, workflow, values) {
  const data = withoutTicks(values);
  delete data.evidence;
  if (workflow === 'WF-JOB') data.workOrder = 'To be added in PMS';
  if (workflow === 'WF-MED') {
    data.patientName = crewName(state, values.patient);
    data.medicinesGiven =
      values.medicines.map(({ medicineId, quantity }) => `${medicineOf(state, medicineId).name} × ${quantity}`).join('; ') || 'None';
    delete data.medicines;
  }
  return data;
}

const { start, act } = createSampleWorkflows({
  workflows,
  titles: TITLES,
  history: HISTORY,
  prefixes: Object.fromEntries(Object.keys(TITLES).map((id) => [id, id.slice(3)])),
  skipReason: (state, { workflow, data }, step) =>
    workflow === 'WF-QHS' && step === 1 && data.reportType === DPA_CONCERN ? 'a safety concern goes straight to the DPA' : '',
  ownerOfStep,
  dueAtOf,
  completeData,
  assigneeOf: () => undefined,
  superiorOf: () => PEOPLE.MASTER,
});

const STARTS = {
  'permit-request': 'WF-PTW',
  'job-record': 'WF-JOB',
  'hazard-report': 'WF-HAZ',
  'medicine-restock': 'WF-RST',
  consultation: 'WF-MED',
  'qhse-report': 'WF-QHS',
};

function close(record, me, text) {
  addHistory(record, me, text);
  Object.assign(record, { status: 'Closed', owner: null, dueAt: null, step: workflows[record.workflow].steps.length - 1, updatedAt: now() });
}

/* ---------- lists ---------- */

const find = (list, id) => {
  const item = list.find((entry) => entry.id === id);
  if (!item) throw new Error('This item was changed in another portal. Please reopen it');
  return item;
};
const medicineOf = (state, id) => find(state.medicines, id);

/** Adds a line on top of a log and returns it. */
function log(list, prefix, me, entry) {
  const line = { id: `${prefix}-${String(list.length + 1).padStart(3, '0')}`, at: now(), by: me.name, ...entry };
  list.unshift(line);
  return line;
}

function reportHazard(state, me, values) {
  return start(state, me, 'hazard-report', 'WF-HAZ', { severity: 'Medium', ...values });
}

/** The register of controlled drugs is written here and nowhere else, so that no movement is missing. */
function noteDrugMovement(state, me, medicine, { change, reason, witness }) {
  if (!medicine.isControlled) return;
  log(state.drugMovements, 'CDR', me, {
    medicine: medicine.name, change, reason, witness: witness ? crewName(state, witness) : null, balance: stockOf(medicine),
  });
}

const notifyFitness = (state, me, { patientName, workRelated, fitness, days }) =>
  start(state, me, 'injury-notice', 'WF-INJ', {
    patientName, workRelated, fitness, days: fitness === FIT ? '' : days, happenedOn: dayFromToday(),
    note: workRelated === 'Yes' ? 'Work-related: report it as an incident under QHSE Reports' : 'Not work-related',
  });

function consult(state, me, values) {
  values.medicines.forEach(({ medicineId, quantity }) => {
    const medicine = medicineOf(state, medicineId);
    medicine.batches = takeFromStock(medicine.batches, Number(quantity));
    noteDrugMovement(state, me, medicine, { change: -Number(quantity), reason: crewName(state, values.patient), witness: values.witness });
  });
  const record = start(state, me, 'consultation', 'WF-MED', values);
  if (!values.followUpOn) close(record, me, 'No follow-up needed');
  const isNotified = values.workRelated === 'Yes' || values.fitness !== FIT;
  if (isNotified) notifyFitness(state, me, record.data);
  return `${record.id} saved${isNotified ? '. The Safety Officer was told about the fitness for duty only' : ''}`;
}

function followUp(state, me, record, { nextFollowUpOn, findings, fitness, days }) {
  const { data } = record;
  const hasChanged = fitness !== data.fitness || (fitness !== FIT && String(days) !== String(data.days));
  Object.assign(data, { fitness, days: fitness === FIT ? '' : days, lastFindings: findings, followUpOn: nextFollowUpOn });
  addHistory(record, me, HISTORY['medical-follow-up']({ findings, fitness }));
  Object.assign(record, { dueAt: dueAtOf(record), updatedAt: now() });
  if (!nextFollowUpOn) close(record, me, 'No further follow-up needed');
  if (hasChanged) notifyFitness(state, me, data);
  return `${record.id} saved${hasChanged ? '. The Safety Officer was told about the new fitness for duty' : ''}`;
}

function checkEquipment(state, me, itemId, { result, ticked, findings }) {
  const isWorkshop = me.role === FITTER;
  const item = find(isWorkshop ? state.workshopEquipment : state.safetyEquipment, itemId);
  const outcome = result.startsWith('Pass') ? 'Pass' : 'Fail';
  Object.assign(item, { lastDone: dayFromToday(), lastResult: outcome });
  const { id } = log(state.equipmentChecks, 'CHK', me, {
    itemId, role: me.role, item: item.name, result: outcome, ticked: ticked.length, findings,
  });
  if (outcome === 'Pass') return `${id} saved: passed`;
  if (!isWorkshop) return `${id} saved: failed. Report the defect under QHSE Reports`;
  const hazard = reportHazard(state, me, { what: `${item.name}: ${findings}`, location: 'Engine workshop', suggestion: 'Tag out until repaired' });
  return `${id} saved: failed. The Safety Officer was told (${hazard.id}). Tag it out`;
}

/** Forms that change a list, not a record. Each returns what happened. */
const LIST_FORMS = {
  consultation: (state, me, item, values) => consult(state, me, values),
  'equipment-check': checkEquipment,
  'detector-calibration': (state, me, itemId, values) => {
    const detector = find(state.detectors, itemId);
    const result = passesTestGas(values) ? 'Pass' : 'Fail';
    detector.lastResult = result;
    if (result === 'Pass') detector.lastDone = dayFromToday();
    log(state.calibrations, 'CAL', me, { ...values, detector: `${detector.id} — ${detector.name}`, result });
    return result === 'Pass' ? `${detector.id} passed` : `${detector.id} failed. Take it out of service and send it ashore`;
  },

  'cylinder-issue': (state, me, itemId, { permitId }) => {
    const cylinder = find(state.cylinders, itemId);
    const permit = state.records.find((record) => record.id === permitId && isPermitActive(record));
    if (!permit) throw new Error('This permit is no longer active');
    Object.assign(cylinder, { state: 'In use', place: `${permit.id} — ${permit.data.location}` });
    return `${cylinder.id} issued to ${permit.id}`;
  },
  'cylinder-return': (state, me, itemId, { condition }) => {
    Object.assign(find(state.cylinders, itemId), { state: condition, place: GAS_STORE });
    return `${itemId} returned`;
  },
  'cylinder-receive': (state, me, itemId, { cylinderId, gas }) => {
    state.cylinders.push({ id: cylinderId.trim(), gas, state: 'Full', place: GAS_STORE });
    return `${cylinderId.trim()} added`;
  },
  'consumable-issue': (state, me, itemId, { quantity, jobId }) => {
    const item = find(state.consumables, itemId);
    if (Number(quantity) > item.quantity) throw new Error('There is not enough in stock');
    item.quantity = Math.round((item.quantity - Number(quantity)) * 10) / 10;
    addHistory(find(state.records, jobId), me, `Material: ${quantity} ${item.unit} ${item.id}`);
    return `${quantity} ${item.unit} issued to ${jobId}${item.quantity < item.minimum ? '. Below minimum: ask the 2nd Engineer to requisition' : ''}`;
  },
  'consumable-receive': (state, me, itemId, { quantity }) => {
    const item = find(state.consumables, itemId);
    item.quantity = Math.round((item.quantity + Number(quantity)) * 10) / 10;
    return 'Stock updated';
  },
  'oven-reading': (state, me, itemId, { oven, temperature, action }) => {
    log(state.ovenReadings, 'OVN', me, { oven, temperature, action, result: isOvenInRange(temperature) ? 'OK' : 'Out of range' });
    return 'Reading saved';
  },

  'radio-advice': (state, me, itemId, { patient, centre, advice, medevac }) => {
    const { id } = log(state.radioAdvice, 'TMAS', me, { patient: crewName(state, patient), centre, advice, medevac });
    return `${id} logged${medevac === 'Yes' ? '. MEDEVAC: the Master informs the company. If needed, send a safety concern to the DPA under QHSE Reports' : ''}`;
  },
  'medicine-receive': (state, me, itemId, { quantity, batch, expiresOn }) => {
    const medicine = medicineOf(state, itemId);
    const known = medicine.batches.find((entry) => entry.batch === batch.trim());
    if (known) known.quantity += Number(quantity);
    else medicine.batches.push({ batch: batch.trim(), quantity: Number(quantity), expiresOn });
    noteDrugMovement(state, me, medicine, { change: Number(quantity), reason: `Received, batch ${batch.trim()}` });
    return 'Stock received';
  },
  'medicine-remove': (state, me, itemId, { quantity, batch, why, witness }) => {
    const medicine = medicineOf(state, itemId);
    const known = medicine.batches.find((entry) => entry.batch === batch);
    if (!known || Number(quantity) > known.quantity) throw new Error('This is more than the batch has');
    known.quantity -= Number(quantity);
    medicine.batches = medicine.batches.filter((entry) => entry.quantity > 0);
    noteDrugMovement(state, me, medicine, { change: -Number(quantity), reason: `${why}, batch ${batch}`, witness });
    return 'Stock adjusted';
  },
  'medical-certificate': (state, me, itemId, { expiresOn, issuer }) => {
    find(state.crew, itemId).medicalRenewal = { expiresOn, issuer };
    return 'Sent. Crewing verifies the original';
  },
  'hygiene-inspection': (state, me, itemId, { area, chlorine, result, findings, informSafetyOfficer }) => {
    const { id } = log(state.hygieneInspections, 'HYG', me, { area, chlorine, result: result.split(' —')[0], findings });
    const hazard = informSafetyOfficer === 'Yes' && reportHazard(state, me, { what: `${area}: ${findings}`, location: area });
    return `${id} saved${hazard ? `. The Safety Officer was told (${hazard.id})` : ''}`;
  },

  'rest-hours': (state, me, itemId, values) => {
    const { hours, isCompliant } = restOf(values);
    const { restHours } = state.personal[me.role];
    const earlier = restHours.findIndex(({ date }) => date === values.date);
    if (earlier >= 0) restHours.splice(earlier, 1);
    restHours.push({ ...values, id: values.date, hours, isCompliant, savedAt: now(), isCorrected: earlier >= 0 });
    restHours.sort((a, b) => b.date.localeCompare(a.date));
    return `${hours.toFixed(1)} h of rest saved${isCompliant ? '' : '. Not compliant: the Master was informed'}`;
  },
  'certificate-renewal': (state, me, itemId, { expiresOn }) => {
    find(state.personal[me.role].certificates, itemId).renewal = { expiresOn };
    return 'Sent. Crewing verifies the original';
  },
  'duties-read': (state, me) => {
    state.personal[me.role].dutiesReadAt = now();
    return 'Confirmed';
  },
  settings: (state, me, itemId, { alerts, language }) => {
    state.personal[me.role].preferences = { alerts, language };
    return 'Settings saved';
  },
};

/* ---------- steps with a rule of their own ---------- */

const GAS_TEST = ['oxygen', 'flammable', 'h2s', 'co', 'co2', 'detectorId', 'testedAt', 'signBy', 'signature', 'conditions'];
/** An old gas test and signature say nothing about the air after the work was stopped or the permit was returned. */
const clearSafetyChecks = (record) => GAS_TEST.forEach((name) => delete record.data[name]);

/** The real PIN is checked by the server, or offline against the salted hash on the ship's device. */
const SAMPLE_PIN = '1234';

function signPermit(state, me, record, { pin, ...values }, action) {
  const signer = record.owner;
  if (!canSignPermit(record) || (me.role !== SAFETY_OFFICER && !isSamePerson(me, signer))) {
    throw new Error('This permit does not wait for your signature. Please reopen it');
  }
  if (pin !== SAMPLE_PIN) throw new Error('Wrong PIN. Nothing was signed');
  const signedOn = me.role === SAFETY_OFFICER ? "on the Safety Officer's computer" : 'in their own portal';
  const done = act(state, signer, record, 'permit-sign', action, { signedOn, reason: values.reason });
  delete record.data.signedOn;
  if (done === 'sent') record.data.signature = { name: signer.name, role: signer.role, at: now() };
  if (done === 'returned') clearSafetyChecks(record);
  return done === 'sent' ? `${record.id} signed by ${signer.name}. Work may start` : describeMove(record, done);
}

/** Forms on a record that does not wait on the person who fills them in. */
const SIDE_FORMS = {
  'permit-sign': signPermit,
  'permit-stop': (state, me, record, { stopReason }) => {
    if (!canStopPermit(record)) throw new Error('This permit is not issued any more');
    clearSafetyChecks(record);
    addHistory(record, me, `Work stopped: ${stopReason}`);
    Object.assign(record, {
      step: PERMIT_STEP.request, status: 'Returned', returnReason: `Work stopped: ${stopReason}`, owner: record.raisedBy, dueAt: null, updatedAt: now(),
    });
    return `Work stopped. ${record.id} is back with ${record.raisedBy.name}`;
  },
  'job-progress': (state, me, record, { progress }) => {
    if (!isWaitingOn(record, me)) throw new Error('This job is not with you any more');
    addHistory(record, me, `Progress: ${progress}`);
    return 'Saved';
  },
  'medicine-restock-received': (state, me, record, { received }) => {
    if (!isOpen(record)) throw new Error('This request is already closed');
    record.data.received = received;
    close(record, me, `Received: ${received}`);
    return `${record.id} closed`;
  },
};

const describeMove = (record, done) =>
  record.owner ? `${record.id} ${done}. Now with ${record.owner.name} (${roleLabel(record.owner.role)})` : `${record.id} ${record.status.toLowerCase()}`;

/** One form orders the action on an unsafe condition or closes it; what was typed for the other choice is dropped. */
function answersFor(formId, action, values) {
  if (formId !== 'hazard-action') return values;
  const { action: ordered, actionBy, targetOn, verification, ...rest } = values;
  return action === 'close' ? { ...rest, verification } : { ...rest, action: ordered, actionBy, targetOn };
}

function takeStep(state, me, record, formId, action, values) {
  if (!isWaitingOn(record, me)) throw new Error('This record was changed in another portal. Please reopen it');
  if (formId === 'medical-follow-up') return followUp(state, me, record, values);
  const done = act(state, me, record, formId, action, answersFor(formId, action, withoutTicks(values)));
  if (formId === 'permit-check' && done === 'sent') record.data.testedAt = now();
  delete record.data.evidence; // kept in the list of documents
  if (record.workflow === 'WF-PTW') record.title = TITLES['WF-PTW'](record.data);
  return describeMove(record, done);
}

/* ---------- what a position receives ---------- */

function mayRead(me, record) {
  const isMine = isSamePerson(record.raisedBy, me) || isSamePerson(record.assignedTo, me);
  if (record.workflow === 'WF-MED' || record.workflow === 'WF-RST') return me.role === MEDIC;
  if (record.workflow === 'WF-INJ') return [MEDIC, SAFETY_OFFICER].includes(me.role);
  if (PERMIT_SIGNERS.includes(me.role)) return record.workflow === 'WF-PTW' && record.data.signBy === me.role;
  if (['WF-PTW', 'WF-HAZ'].includes(record.workflow)) return isMine || me.role === SAFETY_OFFICER;
  return isMine;
}

const LISTS_OF = {
  [FITTER]: ['workshopEquipment'],
  [WELDER]: ['cylinders', 'consumables', 'ovenReadings'],
  [SAFETY_OFFICER]: ['detectors', 'safetyEquipment', 'drills', 'calibrations'],
  [MEDIC]: ['medicines', 'drugMovements', 'radioAdvice', 'hygieneInspections'],
};

function crewFor(state, me) {
  if (me.role === MEDIC) return state.crew;
  return state.crew.map(({ id, name, rank }) => ({ id, name, rank }));
}

/** One set of data for the four positions and the two who sign permits, so a step done by one arrives with the next. */
export function createSampleApi() {
  const state = sampleOnboard();
  const copy = (value) => JSON.parse(JSON.stringify(value));

  return function apiFor(role) {
    const me = PEOPLE[role];

    const submit = (formId, { record: shown, itemId, action = 'submit', values: submitted }) => {
      if (!isFormFor(formId, role)) throw new Error('This belongs to another position');
      const values = fileNames(submitted);
      if (shown) {
        const record = find(state.records, shown.id);
        return SIDE_FORMS[formId] ? SIDE_FORMS[formId](state, me, record, values, action) : takeStep(state, me, record, formId, action, values);
      }
      if (LIST_FORMS[formId]) return LIST_FORMS[formId](state, me, itemId, values);
      const record = start(state, me, formId, STARTS[formId], values);
      if (formId === 'job-record') {
        // Recorded for oneself, so it waits on the person who recorded it.
        Object.assign(record, { assignedTo: me, owner: me });
      }
      if (formId === 'qhse-report') linkReport(state, me, record);
      return describeMove(record, 'sent');
    };

    return {
      loadWorkspace: async () =>
        copy({
          me,
          vessel: state.vessel,
          crew: crewFor(state, me),
          personal: state.personal[role],
          records: state.records.filter((record) => mayRead(me, record)),
          ...Object.fromEntries((LISTS_OF[role] || []).map((name) => [name, state[name]])),
          equipmentChecks: state.equipmentChecks.filter((check) => check.role === role),
          activeHotWork: state.records
            .filter((record) => isPermitActive(record) && record.data.permitType === 'Hot work')
            .map(({ id, data }) => ({ id, location: data.location })),
          samplePin: role === SAFETY_OFFICER || PERMIT_SIGNERS.includes(role) ? SAMPLE_PIN : undefined,
          loadedAt: now(),
          missing: [],
        }),
      submitForm: async (formId, request) => ({ message: submit(formId, request) }),
      supportsForm: (formId) => formId in FORMS && isFormFor(formId, role),
    };
  };
}

/** The record a report is about shows the number of the report. */
function linkReport(state, me, report) {
  const subject = state.records.find((record) => record.id === report.data.about && mayRead(me, record));
  if (!subject) return;
  subject.data.qhseReference = report.id;
  addHistory(subject, me, `Reported to QHSE as ${report.id}`);
}
