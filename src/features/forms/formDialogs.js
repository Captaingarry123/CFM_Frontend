/**
 * The forms a button in any portal can open, by name, and the way to open them.
 *
 * WHY one name covers the ship's and the office's version: the server only offers a
 * login the forms its position fills in, so "incident" is the ship's report on board
 * and the office's report ashore. With more than one left, the person chooses.
 *
 * wide: the form has a table with many columns. listed: the name of what is counted or checked.
 *
 * WHY an event: many older screens build their buttons from plain text, outside React
 * state. They call openForm('permit'); FormDialogHost in App.js shows the dialog.
 */
export const FORM_DIALOGS = {
  incident: { title: 'Report an incident or near miss', starterKeys: ['incident-report-office', 'incident-report', 'near-miss'] },
  drill: { title: 'Record an emergency drill', starterKeys: ['drill-observed-office', 'drill-report'] },
  inspection: { title: 'Record a PSC, vetting or flag inspection', starterKeys: ['inspection-record'] },
  circular: { title: 'Issue a safety circular', starterKeys: ['safety-circular'] },
  permit: {
    title: 'Permit to work',
    starterKeys: ['permit-hot-work', 'permit-enclosed-space', 'permit-general'],
    refused: 'The officer in charge of the work fills in the permit. The Master approves it in the Live Inbox.',
  },
  enclosedSpace: {
    title: 'Permit for enclosed space entry',
    starterKeys: ['permit-enclosed-space'],
    refused: 'The officer in charge of the work fills in the permit. The Master approves it in the Live Inbox.',
  },
  restHours: { title: 'Hours of rest, one week', starterKeys: ['rest-hours'] },
  muster: { title: 'New muster list', starterKeys: ['muster-list'], wide: true },
  watchSchedule: { title: 'New watch schedule', starterKeys: ['watch-schedule-deck', 'watch-schedule-engine'], wide: true },
  voyagePlan: { title: 'New voyage plan', starterKeys: ['voyage-plan'], wide: true },
  portChecks: { title: 'Checks before arrival or departure', starterKeys: ['arrival-checks', 'departure-checks'] },
  voyageReport: { title: 'Arrival or departure report', starterKeys: ['arrival-report', 'departure-report'] },
  facts: { title: 'Statement of facts', starterKeys: ['statement-of-facts'], wide: true },
  cargoPlan: { title: 'New cargo plan', starterKeys: ['cargo-plan'], wide: true },
  cargoLog: { title: 'Cargo watch log', starterKeys: ['cargo-log'], wide: true },
  standingOrders: { title: 'New standing orders', starterKeys: ['standing-orders'] },
  nightOrders: { title: 'Night orders', starterKeys: ['night-orders'] },
  stability: { title: 'Stability condition', starterKeys: ['stability-condition'] },
  ballast: { title: 'Ballast water entry', starterKeys: ['ballast-water-entry'] },
  dangerousGoods: { title: 'Dangerous goods on board', starterKeys: ['dangerous-goods-list'], wide: true },
  mooring: { title: 'Mooring equipment inspection', starterKeys: ['mooring-inspection'], wide: true },
  anchor: { title: 'Anchoring log', starterKeys: ['anchor-log'] },
  bunkerChecks: { title: 'Checks before bunkering', starterKeys: ['bunker-checks'] },
  bunkers: { title: 'Bunkers received', starterKeys: ['bunker-delivery'] },
  soundings: { title: 'Tank soundings', starterKeys: ['tank-soundings'], wide: true },
  condition: { title: 'Condition readings', starterKeys: ['condition-readings'], wide: true },
  shipCertificate: {
    title: 'Add or renew a certificate',
    starterKeys: ['ship-certificate'],
    refused: 'The Master, Chief Officer or Chief Engineer sends the new certificate from the ship.',
  },
  stockDeck: { title: 'Count deck stores', listed: 'Deck stores', starterKeys: ['stock-deck'], wide: true },
  stockEngine: { title: 'Count engine stores', listed: 'Engine stores', starterKeys: ['stock-engine'], wide: true },
  stockSpares: { title: 'Count spare parts', listed: 'Engine spare parts', starterKeys: ['stock-spares'], wide: true },
  stockElectrical: { title: 'Count electrical spare parts', listed: 'Electrical spare parts', starterKeys: ['stock-electrical'], wide: true },
  stockProvisions: { title: 'Count provisions', listed: 'Provisions', starterKeys: ['stock-provisions'], wide: true },
  stockMedicines: { title: 'Count medicines', listed: 'Medicines and medical equipment', starterKeys: ['stock-medicines'], wide: true },
  pscCheck: { title: 'Check before PSC', starterKeys: ['psc-readiness'], wide: true },
  vettingCheck: { title: 'Check before vetting', starterKeys: ['vetting-readiness'], wide: true },
  shipInspection: { title: 'Record an inspection', starterKeys: ['inspection-on-board'], wide: true },
  equipmentNavigation: { title: 'Check navigation equipment', listed: 'Navigation', starterKeys: ['equipment-navigation'], wide: true },
  equipmentBridge: { title: 'Check bridge equipment', listed: 'Bridge and signals', starterKeys: ['equipment-bridge'], wide: true },
  equipmentRadio: { title: 'Check radio equipment', listed: 'Radio', starterKeys: ['equipment-radio'], wide: true },
  equipmentMedical: { title: 'Check medical equipment', listed: 'Medical', starterKeys: ['equipment-medical'], wide: true },
  equipmentAuxiliary: { title: 'Check auxiliary machinery', listed: 'Auxiliary machinery', starterKeys: ['equipment-auxiliary'], wide: true },
  equipmentWorkshop: { title: 'Check workshop and tools', listed: 'Workshops and tools', starterKeys: ['equipment-workshop'], wide: true },
  equipmentSwitchboards: { title: 'Check switchboards', listed: 'Switchboards', starterKeys: ['equipment-switchboards'], wide: true },
  equipmentBatteries: { title: 'Check batteries and UPS', listed: 'Batteries and UPS', starterKeys: ['equipment-batteries'], wide: true },
  equipmentLighting: { title: 'Check lighting', listed: 'Lighting', starterKeys: ['equipment-lighting'], wide: true },
  equipmentAutomation: { title: 'Check alarms and automation', listed: 'Alarms and automation', starterKeys: ['equipment-automation'], wide: true },
  equipmentIt: { title: 'Check IT and cameras', listed: 'IT, cameras and cyber security', starterKeys: ['equipment-it'], wide: true },
  calibration: { title: 'Update calibrations', listed: 'Calibration', starterKeys: ['calibration-register'], wide: true },
  engineReadings: { title: 'Engine room readings', starterKeys: ['engine-readings'], wide: true },
  electricalReadings: { title: 'Electrical readings', starterKeys: ['electrical-readings'], wide: true },
  waterTests: { title: 'Water tests', starterKeys: ['water-tests'], wide: true },
  insulation: { title: 'Insulation tests', starterKeys: ['insulation-tests'], wide: true },
  performance: { title: 'Main engine performance', starterKeys: ['main-engine-performance'], wide: true },
  deflection: { title: 'Crankshaft deflection', starterKeys: ['crankshaft-deflection'], wide: true },
  emergencyPower: { title: 'Emergency generator test', starterKeys: ['emergency-power-test'] },
  shorePower: { title: 'Shore power connection', starterKeys: ['shore-power-connection'] },
  blackout: { title: 'Report a blackout', starterKeys: ['blackout-report'] },
  dailyReport: { title: 'Daily report', starterKeys: ['daily-report-deck', 'daily-report-engine', 'daily-report-electrical'] },
  compass: { title: 'Compass error', starterKeys: ['compass-error'] },
  charts: { title: 'Chart corrections', starterKeys: ['chart-status'], wide: true },
  publications: { title: 'Publications on board', starterKeys: ['publications-list'], wide: true },
  weather: { title: 'Weather observation', starterKeys: ['weather-observation'] },
  heavyWeather: { title: 'Heavy weather report', starterKeys: ['heavy-weather'] },
  menu: { title: 'New weekly menu', starterKeys: ['weekly-menu'], wide: true },
  meals: { title: 'Meals served', starterKeys: ['meal-log'], wide: true },
  cabins: { title: 'New cabin list', listed: 'Cabins', starterKeys: ['cabin-list'], wide: true },
  accommodation: { title: 'Inspect the accommodation', starterKeys: ['accommodation-inspection'] },
  welfare: { title: 'Welfare and recreation', starterKeys: ['welfare-record'] },
  welfareFund: { title: 'Statement of the welfare fund', starterKeys: ['welfare-fund'], wide: true },
  welfareRequest: { title: 'Ask for something', starterKeys: ['welfare-request'] },
  crewDocuments: { title: 'Check crew documents', listed: 'Crew documents', starterKeys: ['crew-documents'], wide: true },
  workPlanDeck: { title: 'Work plan, deck', starterKeys: ['work-plan-deck'], wide: true },
  workPlanEngine: { title: 'Work plan, engine room', starterKeys: ['work-plan-engine'], wide: true },
  workPlanGalley: { title: 'Work plan, galley', starterKeys: ['work-plan-galley'], wide: true },
  monthlyReport: { title: 'Monthly report', starterKeys: ['monthly-report-master', 'monthly-report-deck', 'monthly-report-engine'], wide: true },
  garbage: { title: 'Garbage record entry', starterKeys: ['garbage-record-entry'] },
  garbageReceipt: { title: 'Garbage handover receipt', starterKeys: ['garbage-handover-receipt'] },
  galleyHygiene: { title: 'Galley hygiene checklist', starterKeys: ['galley-hygiene'] },
  security: { title: 'Security log entry', starterKeys: ['security-log'] },
  safetyEquipment: { title: 'Equipment inspection', starterKeys: ['safety-equipment-inspection'] },
  protectiveEquipment: { title: 'Protective equipment issued', starterKeys: ['protective-equipment'] },
  meeting: { title: 'Safety committee meeting', starterKeys: ['safety-meeting'] },
  taskReport: { title: 'Report a finished job', starterKeys: ['task-report-deck', 'task-report-engine'] },
  noon: { title: 'Noon report', starterKeys: ['noon-report', 'engine-noon-report'] },
  oilRecord: { title: 'Oil record entry', starterKeys: ['oil-record-entry'] },
  log: { title: 'Log entry', starterKeys: ['log-entry'] },
  workOrder: { title: 'Work order', starterKeys: ['work-order'] },
  requisition: { title: 'Requisition for stores and spares', starterKeys: ['stores-requisition'] },
  training: { title: 'Training record', starterKeys: ['training-record'] },
  appraisal: { title: 'Crew appraisal', starterKeys: ['crew-appraisal'] },
  risk: { title: 'Risk assessment', starterKeys: ['risk-assessment-ship'] },
  temperature: { title: 'Food storage temperatures', starterKeys: ['temperature-log'] },
  certificate: { title: 'Renewed certificate', starterKeys: ['certificate-renewal'] },
  complaint: { title: 'Onboard complaint', starterKeys: ['onboard-complaint'] },
  toolbox: { title: 'Toolbox talk', starterKeys: ['toolbox-talk'] },
  defect: { title: 'Report a defect', starterKeys: ['defect-report-office', 'defect-report'] },
  nonConformity: { title: 'Raise a non-conformity', starterKeys: ['non-conformity', 'non-conformity-vessel'] },
  jobOrder: { title: 'Create a job order', starterKeys: ['technical-job-order'] },
  rootCause: { title: 'Root cause analysis', starterKeys: ['root-cause-analysis'] },
};

/**
 * What a form needs besides its own questions. vesselLabel: the vessel may stay empty.
 * startsFromLast: a new one is filled in from the last, except the answers in askAgain. There,
 * 'items.value' is one column of a table: old values must never pass for new readings.
 * next: the form that follows on a sent record, such as the renewed certificate.
 * since: the word before the date of the one in force.
 */
export const FORM_EXTRAS = {
  'drill-observed-office': {
    note: "This is the office's record. The ship still files its own drill report, which is the one an inspector asks for.",
  },
  'safety-circular': {
    note: 'It goes to the ships when it is approved, and each Master signs that it was read on board.',
    vesselLabel: 'Only for this vessel (leave empty for all ships)',
    fleet: true,
  },
  'non-conformity': { vesselLabel: 'Vessel (leave empty if it is about the office)' },
  'root-cause-analysis': { vesselLabel: 'Vessel (leave empty if it is about the office)' },
  'oil-record-entry': {
    note: 'This does not replace the Oil Record Book. An electronic record can only be the official book after the flag state approves it. Until then, write and sign every operation in the book on board.',
  },
  'garbage-record-entry': {
    note: 'This does not replace the Garbage Record Book. An electronic record can only be the official book after the flag state approves it. Until then, write and sign every operation in the book on board.',
  },
  'rest-hours': { note: 'Fill it in when the week is over. The minimum is 10 hours of rest in any 24 hours, one part of it at least 6 hours, and 77 hours in any 7 days.' },
  'muster-list': { note: 'Everyone on board can read it when the Master has accepted it.', startsFromLast: true },
  'watch-schedule-deck': { note: 'Everyone on board can read it when the Master has accepted it.', startsFromLast: true },
  'watch-schedule-engine': { note: 'Everyone on board can read it when the Master has accepted it.', startsFromLast: true },
  'voyage-plan': { note: 'This is the record of the plan. The ship is navigated with the ECDIS or charts, not with this page.' },
  'cargo-plan': { note: 'Take the limits from the loading instrument on board. This page compares the numbers, it does not calculate them.' },
  'standing-orders': { note: 'They go out when you send them, and every officer of the watch signs that they were read.', startsFromLast: true },
  'night-orders': { note: 'They go out when you send them, and every officer of the watch signs that they were read.' },
  'stability-condition': { note: 'Take the figures from the loading instrument on board. This page compares them, it does not calculate them.' },
  'ballast-water-entry': {
    note: 'This does not replace the Ballast Water Record Book. An electronic record can only be the official book after approval. Until then, write and sign every operation in the book on board.',
  },
  'bunker-delivery': { note: "The supplier's bunker delivery note stays the official document. Keep the original on board." },
  'ship-certificate': { note: 'Send one for each certificate, and again after every endorsement or renewal. The list always shows the newest. The original stays the document.', next: { form: 'shipCertificate', label: 'Renew or endorse' } },
  ...Object.fromEntries(['deck', 'engine', 'spares', 'electrical', 'provisions', 'medicines'].map((s) => [`stock-${s}`, {
    note: 'It starts from the last accepted count, so change only what is different.', startsFromLast: true, askAgain: ['remarks'],
  }])),
  ...Object.fromEntries(['equipment-navigation', 'equipment-bridge', 'equipment-radio', 'equipment-medical', 'equipment-auxiliary', 'equipment-workshop', 'equipment-switchboards', 'equipment-batteries', 'equipment-lighting', 'equipment-automation', 'equipment-it', 'calibration-register'].map((key) => [key, {
    note: 'It starts from the last accepted check. Send a defect report as well when something needs a repair.', startsFromLast: true, askAgain: ['remarks'],
  }])),
  ...Object.fromEntries(['engine-readings', 'electrical-readings', 'water-tests', 'insulation-tests'].map((key) => [key, {
    note: 'The equipment and limits come from the last one. Fill in every value again. The limits are those of the maker, not of DexCentral.',
    startsFromLast: true, askAgain: ['time', 'mode', 'dosed', 'remarks', 'items.value', 'items.remarks'], since: key.endsWith('tests') ? 'tested on' : 'taken on',
  }])),
  'main-engine-performance': { since: 'measured on' },
  'crankshaft-deflection': { note: 'The deflection is the difference between two opposite positions. The server compares it with the limit you give.', since: 'measured on' },
  'emergency-power-test': { since: 'tested on' },
  'shore-power-connection': { note: 'Do the checks before the breaker is closed. Send the record when the ship is disconnected.' },
  'blackout-report': { note: 'Send an incident report as well when somebody was hurt, or the ship or its steering was in danger.' },
  'chart-status': {
    note: 'This is the record of the corrections. The ship is navigated with the ECDIS or charts, not with this page.',
    startsFromLast: true, askAgain: ['noticeWeek', 'everyEcdis', 'voyageCovered', 'explanation', 'remarks'], since: 'corrected on',
  },
  'publications-list': { note: 'It starts from the last accepted list, so change only what is different.', startsFromLast: true, askAgain: ['remarks'], since: 'checked on' },
  'heavy-weather': { note: 'Send an incident report as well when somebody was hurt or something was damaged.' },
  'inspection-on-board': { note: 'The office reads it as soon as it is sent. Do not send it a second time: add a comment to the record.' },
  'weekly-menu': { note: 'It starts from the last menu. Everyone on board can read it when the Master has accepted it.', startsFromLast: true, askAgain: ['days.date', 'remarks'], since: 'from' },
  'cabin-list': { note: 'It starts from the last accepted list, so change only what is different. Send a defect report as well when something needs a repair.', startsFromLast: true, askAgain: ['changes'] },
  'crew-documents': { note: 'It starts from the last accepted list. The Master and the Crewing Officer read it. Never write medical details.', startsFromLast: true, since: 'checked on' },
  'welfare-fund': { note: 'Everyone on board can read it when the Master has accepted it.', since: 'made on' },
  'welfare-request': { note: 'Only you and the Master can read this.' },
  ...Object.fromEntries(['deck', 'engine', 'galley'].map((s) => [`work-plan-${s}`, { note: 'Everyone on board can read it as soon as you send it. A permit is a form of its own.', since: 'for' }])),
  ...Object.fromEntries(['master', 'deck', 'engine'].map((s) => [`monthly-report-${s}`, { note: 'Do not count drills, incidents or defects. The server adds the numbers from the records the ship has sent.' }])),
  'log-entry': { note: 'This does not replace the official log book on board.' },
};

const OPEN_FORM = 'dexcentral:open-form';

export const openForm = (name) => window.dispatchEvent(new CustomEvent(OPEN_FORM, { detail: name }));

/** Calls back with the name of a form to open. Returns the way to stop. */
export function onOpenForm(callback) {
  const listen = (e) => FORM_DIALOGS[e.detail] && callback(e.detail);
  window.addEventListener(OPEN_FORM, listen);
  return () => window.removeEventListener(OPEN_FORM, listen);
}

const FORM_SENT = 'dexcentral:form-sent';
export const formSent = () => window.dispatchEvent(new Event(FORM_SENT));

/** Calls back when a form was sent, so lists on the page can load again. Returns the way to stop. */
export function onFormSent(callback) {
  window.addEventListener(FORM_SENT, callback);
  return () => window.removeEventListener(FORM_SENT, callback);
}
