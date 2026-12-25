/**
 * Fictional crew, stock and work of the approved prototypes, as if captured today.
 * For the development preview and the demo login only; see sampleApi.js.
 */
import { dayFromToday } from '../../components/risk/rules';
import { CHIEF_ENGINEER, FITTER, MASTER, MEDIC, SAFETY_OFFICER, WELDER } from '../../components/onboard/roles';

const HOUR = 36e5;
const hoursAgo = (hours) => new Date(Date.now() - hours * HOUR).toISOString();

/** YYYY-MM-DDTHH:mm in the clock of the reader, as a date-and-time field gives it. */
const localTime = (offsetHours) => {
  const date = new Date(Date.now() + offsetHours * HOUR);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const PEOPLE = {
  [FITTER]: { id: 'ramos', role: FITTER, name: 'Joel Ramos' },
  [WELDER]: { id: 'santos', role: WELDER, name: 'Mark Santos' },
  [SAFETY_OFFICER]: { id: 'okafor', role: SAFETY_OFFICER, name: 'Daniel Okafor' },
  [MEDIC]: { id: 'ivanova', role: MEDIC, name: 'Elena Ivanova (RN)' },
  [MASTER]: { id: 'andersen', role: MASTER, name: 'Capt. Lars Andersen' },
  [CHIEF_ENGINEER]: { id: 'haugen', role: CHIEF_ENGINEER, name: 'Erik Haugen' },
  '2E': { id: 'chen', role: '2E', name: 'Chen Wei' },
  DPA: { id: 'dpa', role: 'DPA', name: 'Designated Person Ashore' },
  QHSE: { id: 'qhse', role: 'QHSE', name: 'QHSE office' },
};

/** [id, name, rank, days until the medical certificate expires] */
const CREW = [
  ['andersen', 'Capt. Lars Andersen', 'Master', 80],
  ['mendoza', 'Ricardo Mendoza', 'Chief Officer', 16],
  ['li', 'Li Wen', '2nd Officer', 6],
  ['patel', 'Arjun Patel', '3rd Officer', 148],
  ['haugen', 'Erik Haugen', 'Chief Engineer', 169],
  ['chen', 'Chen Wei', '2nd Engineer', 40],
  ['raj', 'Vikram Raj', '3rd Engineer', 32],
  ['nair', 'Suresh Nair', 'ETO', 115],
  ['okafor', 'Daniel Okafor', 'Safety Officer', 188],
  ['ivanova', 'Elena Ivanova (RN)', "Ship's Medic", 234],
  ['reyes', 'Antonio Reyes', 'Bosun', 96],
  ['ramos', 'Joel Ramos', 'Fitter', 132],
  ['santos', 'Mark Santos', 'Welder', 59],
  ['kumar', 'Rajesh Kumar', 'Oiler', 66],
  ['kowal', 'Piotr Kowal', 'Motorman', 19],
  ['dela-cruz', 'Paolo Dela Cruz', 'Wiper', 10],
  ['bautista', 'Leo Bautista', 'AB', 3],
  ['garcia', 'Miguel Garcia', 'AB', 52],
  ['tan', 'Jomar Tan', 'OS', 99],
  ['fernandes', 'Rui Fernandes', 'Chief Cook', 26],
  ['aquino', 'Ben Aquino', 'Messman', 74],
  ['silva', 'Nuno Silva', 'Engine Cadet', 189],
];

/* ---------- lists of one position ---------- */

const checked = (list) =>
  list.map(([id, name, kind, frequency, daysAgo]) => ({ id, name, kind, frequency, lastDone: dayFromToday(-daysAgo), lastResult: 'Pass' }));

const medicine = ([id, name, unit, minimum, isControlled, ...batches]) => ({
  id, name, unit, minimum, isControlled,
  batches: batches.map(([batch, quantity, days]) => ({ batch, quantity, expiresOn: dayFromToday(days) })),
});

const certificate = ([name, days], index) => ({ id: `C${index + 1}`, name, expiresOn: days === null ? null : dayFromToday(days) });

const PERSONAL = {
  [FITTER]: {
    certificates: [
      ['Certificate of Proficiency — Engine Rating (STCW III/4)', 1172],
      ['Basic Safety Training (STCW VI/1)', 221],
      ['Medical fitness certificate', 132],
      ['Workshop & machining course', null],
    ],
    emergencyDuties: [
      ['Fire', 'Engine-room fire party — boundary cooling, hoses No.3/4'],
      ['Abandon ship', 'Lifeboat No.1 (port) — engine & fuel'],
      ['Flooding', 'Damage control — pumps, shoring material'],
      ['Oil spill', 'SOPEP locker — absorbents, scuppers'],
    ],
  },
  [WELDER]: {
    certificates: [
      ['Welder qualification — 6G SMAW (ISO 9606-1)', 27],
      ['Welder qualification — GTAW stainless', 5],
      ['Basic Safety Training (STCW VI/1)', 326],
      ['Medical fitness certificate', 59],
    ],
    emergencyDuties: [
      ['Fire', 'Engine-room fire party — portable extinguishers, hoses'],
      ['Abandon ship', 'Lifeboat No.2 (starboard) — painter & bowsing'],
      ['Flooding', 'Damage control — cutting / shoring'],
      ['Oil spill', 'SOPEP team'],
    ],
  },
  [SAFETY_OFFICER]: {
    certificates: [
      ['Ship Security / Safety Officer course', 525],
      ['Advanced Fire Fighting (STCW VI/3)', 264],
      ['Proficiency in Survival Craft (STCW VI/2)', 127],
      ['Enclosed space entry & rescue', 49],
      ['Medical fitness certificate', 188],
    ],
    emergencyDuties: [
      ['Fire', 'On-scene commander assistant — SCBA control board'],
      ['Abandon ship', 'Muster control — headcount for the Master'],
      ['Enclosed space rescue', 'Rescue team leader'],
      ['Man overboard', 'Lookout & lifebuoy'],
    ],
  },
  [MEDIC]: {
    certificates: [
      ['Registered Nurse licence', 431],
      ['Medical Care on Board (STCW VI/4-2)', 748],
      ['Advanced Life Support', 88],
      ['Medical fitness certificate', 234],
    ],
    emergencyDuties: [
      ['Fire', 'First-aid party — hospital, stretchers'],
      ['Abandon ship', 'Lifeboat No.1 — medical grab bag'],
      ['Mass casualty', 'Triage at the hospital'],
      ['Man overboard', 'Rescue boat recovery — hypothermia care'],
    ],
  },
};

const personalOf = ({ certificates, emergencyDuties }) => ({
  certificates: certificates.map(certificate),
  emergencyDuties: emergencyDuties.map(([emergency, duty]) => ({ id: emergency, emergency, duty })),
  dutiesReadAt: null,
  restHours: [],
  preferences: { alerts: 'Sound + banner', language: 'English' },
});

/* ---------- records ---------- */

const PREFIX = { 'WF-PTW': 'PTW', 'WF-JOB': 'JOB', 'WF-HAZ': 'HAZ', 'WF-INJ': 'INJ', 'WF-MED': 'MED', 'WF-RST': 'RST' };

function record(number, workflow, title, { step, owner, by, assignedTo, dueAt = null, ago, told, data }) {
  const at = hoursAgo(ago);
  return {
    id: `${PREFIX[workflow]}-${new Date().getFullYear()}-${String(number).padStart(3, '0')}`,
    workflow, title, step, data, dueAt, assignedTo,
    status: 'In Progress',
    vessel: 'MV Pacific Voyager',
    createdAt: at,
    updatedAt: at,
    raisedBy: PEOPLE[by],
    owner: PEOPLE[owner],
    documents: [],
    history: [{ role: by, name: PEOPLE[by].name, text: told, at }],
  };
}

const job = (number, title, assignee, step, ago, data) =>
  record(number, 'WF-JOB', title, {
    step, ago, by: '2E', owner: assignee, assignedTo: PEOPLE[assignee],
    dueAt: new Date(`${data.dueOn}T18:00:00`).toISOString(),
    told: 'Job assigned (TechDex PMS work order)',
    data: { title, instructedBy: '2nd Engineer', ...data },
  });

const BRACKET_JOB = 'Fabricate & fit new bracket for No.2 FO purifier feed pump';

const DECK_JOB = 'Repair cracked weld — main deck handrail frame 42';
const SLEEVE_JOB = 'Machine new shaft sleeve for bilge pump No.1 (Ø 42.00 mm)';

/** Checked by the Safety Officer; only the signature is missing. */
const permitToSign = (number, by, signer, data) =>
  record(number, 'WF-PTW', `${data.permitType} — ${data.location}`, {
    step: 2, by, owner: signer, ago: 1, told: `Requested: ${data.permitType} — ${data.location}`,
    dueAt: new Date(localTime(1)).toISOString(),
    data: {
      ...data, validFrom: localTime(1), validTo: localTime(8),
      oxygen: '20.9', flammable: '0', h2s: '0', co: '0', detectorId: 'GD-01', testedAt: hoursAgo(0.2), signBy: signer,
    },
  });

const records = () => [
  job(1, BRACKET_JOB, FITTER, 1, 6, { area: 'Purifier room', workOrder: 'TDX-WO-60214', dueOn: dayFromToday(1), hotWork: 'Yes' }),
  job(2, SLEEVE_JOB, FITTER, 2, 30, {
    area: 'Workshop', workOrder: 'TDX-WO-60198', dueOn: dayFromToday(2), hotWork: 'No',
  }),
  job(3, DECK_JOB, WELDER, 1, 4, {
    area: 'Main deck, starboard', workOrder: 'TDX-WO-60220', dueOn: dayFromToday(0), hotWork: 'Yes',
  }),
  job(4, 'Weld doubler plate — ballast line DN150 pinhole (temporary repair)', WELDER, 1, 2, {
    area: 'Pipe duct, double bottom', workOrder: 'TDX-WO-60177', dueOn: dayFromToday(3), hotWork: 'Yes',
  }),
  record(1, 'WF-PTW', 'Hot work — Purifier room', {
    step: 1, by: FITTER, owner: SAFETY_OFFICER, ago: 1, told: 'Requested: Hot work — Purifier room',
    dueAt: new Date(localTime(1)).toISOString(),
    data: {
      permitType: 'Hot work', job: BRACKET_JOB, location: 'Purifier room', validFrom: localTime(1), validTo: localTime(8),
      method: 'Oxy-acetylene cutting and SMAW welding', watch: 'kumar', isolations: 'Pump isolated and drained; FO lines blanked',
    },
  }),
  permitToSign(2, WELDER, MASTER, {
    permitType: 'Hot work', job: DECK_JOB, location: 'Main deck, starboard, frame 42',
    method: 'SMAW welding and grinding', watch: 'garcia', isolations: 'Area cleared; scuppers plugged; fire hose ready',
  }),
  permitToSign(3, FITTER, CHIEF_ENGINEER, {
    permitType: 'Work on pressure systems / isolation (LOTO)', job: SLEEVE_JOB, location: 'Engine room, bilge pump No.1',
    method: 'Hand tools, chain block', watch: 'kumar', isolations: 'Pump breaker locked and tagged; suction and discharge valves shut',
  }),
  record(1, 'WF-HAZ', 'Grinder tool rest gap more than 3 mm on bench grinder', {
    step: 1, by: FITTER, owner: SAFETY_OFFICER, ago: 20, told: 'Reported to the Safety Officer',
    data: {
      what: 'Grinder tool rest gap more than 3 mm on bench grinder', location: 'Engine workshop', severity: 'Medium',
      suggestion: 'Adjust tool rest; tag out until fixed',
    },
  }),
  record(1, 'WF-INJ', 'Leo Bautista — Light duty', {
    step: 1, by: MEDIC, owner: SAFETY_OFFICER, ago: 18, told: 'Fitness for duty sent to the Safety Officer',
    data: {
      patientName: 'Leo Bautista', happenedOn: dayFromToday(-1), workRelated: 'Yes', place: 'Main deck, mooring station aft',
      fitness: 'Light duty', days: '3', note: 'Work-related: report it as an incident under QHSE Reports',
    },
  }),
  record(1, 'WF-MED', 'Leo Bautista — Laceration left palm (mooring rope)', {
    step: 1, by: MEDIC, owner: MEDIC, ago: 18, told: 'Consultation: Laceration left palm (mooring rope)',
    dueAt: new Date(`${dayFromToday(2)}T18:00:00`).toISOString(),
    data: {
      patient: 'bautista', patientName: 'Leo Bautista', complaint: 'Laceration left palm (mooring rope)',
      bloodPressure: '128/82', pulse: '84', temperature: '36.8', spo2: '98',
      assessment: 'Superficial laceration 3 cm, no tendon involvement',
      treatment: 'Cleaned, 3 steri-strips, dressing; tetanus status checked (valid)',
      medicinesGiven: 'Paracetamol 500 mg tablets × 6', fitness: 'Light duty', days: '3', workRelated: 'Yes', followUpOn: dayFromToday(2),
    },
  }),
  record(1, 'WF-RST', 'Medicine restock', {
    step: 1, by: MEDIC, owner: 'MASTER', ago: 50, told: 'Sent to the Master',
    data: {
      items: 'Ibuprofen 400 mg × 200 tab; Silver sulfadiazine cream × 4; Ciprofloxacin eye drops × 4',
      why: 'Below minimum / expiring (medical chest list — flag State requirement)',
    },
  }),
];

export const sampleOnboard = () => ({
  vessel: { name: 'MV Pacific Voyager', voyage: 'Busan → Shanghai' },
  crew: CREW.map(([id, name, rank, days]) => ({ id, name, rank, medicalExpiresOn: dayFromToday(days) })),
  personal: Object.fromEntries(Object.entries(PERSONAL).map(([role, personal]) => [role, personalOf(personal)])),
  records: records(),

  workshopEquipment: checked([
    ['WS-LATHE', 'Centre lathe', 'machine', 'Weekly', 6],
    ['WS-DRILL', 'Pillar drill', 'machine', 'Weekly', 3],
    ['WS-GRIND', 'Bench grinder (guards, tool rest gap)', 'machine', 'Weekly', 9],
    ['WS-WELD', 'Arc welding machine & cables', 'welding-machine', 'Weekly', 2],
    ['WS-OXY', 'Oxy-acetylene set (hoses, flashback arrestors)', 'gas-set', 'Weekly', 8],
    ['WS-HOIST', 'Workshop chain block & lifting gear', 'lifting', 'Monthly', 24],
  ]),
  safetyEquipment: checked([
    ['FE-ER-01', 'Fire extinguishers — engine room (12)', 'extinguisher', 'Monthly', 27],
    ['SCBA-1', 'SCBA sets & spare cylinders (4)', 'scba', 'Weekly', 8],
    ['LB-P', 'Lifeboat (port) & davit', 'lifeboat', 'Weekly', 5],
    ['LB-S', 'Lifeboat (starboard) & davit', 'lifeboat', 'Weekly', 2],
    ['LR-ALL', 'Liferafts (6) & HRUs', 'liferaft', 'Monthly', 12],
    ['EEBD-ER', 'EEBDs — engine room (6)', 'eebd', 'Monthly', 33],
    ['FD-SYS', 'Fire detection panel & detectors test', 'fire-detection', 'Weekly', 6],
    ['FPUMP-E', 'Emergency fire pump', 'fire-pump', 'Weekly', 4],
    ['CO2-SYS', 'Fixed CO2 system (room, alarms)', 'fixed-co2', 'Monthly', 20],
  ]),
  detectors: checked([
    ['GD-01', 'Multi-gas detector No.1 (O2/LEL/H2S/CO)', 'detector', 'Monthly', 25],
    ['GD-02', 'Multi-gas detector No.2 (O2/LEL/H2S/CO)', 'detector', 'Monthly', 41],
    ['GD-03', 'Personal O2 monitor — enclosed space', 'detector', 'Monthly', 12],
  ]),
  drills: checked([
    ['fire', 'Fire drill', 'drill', 'Monthly', 24],
    ['abandon-ship', 'Abandon ship drill', 'drill', 'Monthly', 24],
    ['enclosed-space', 'Enclosed space entry & rescue', 'drill', '2-monthly', 50],
    ['man-overboard', 'Man overboard', 'drill', 'Quarterly', 70],
    ['oil-spill', 'Oil spill (SOPEP)', 'drill', 'Quarterly', 95],
    ['steering', 'Emergency steering', 'drill', 'Quarterly', 40],
  ]),
  cylinders: [
    ['OX-01', 'Oxygen', 'In use', 'Workshop manifold'],
    ['OX-02', 'Oxygen', 'Full', 'Gas store (deck, port side)'],
    ['OX-03', 'Oxygen', 'Empty', 'Gas store (deck, port side)'],
    ['AC-01', 'Acetylene', 'In use', 'Workshop manifold'],
    ['AC-02', 'Acetylene', 'Full', 'Gas store (deck, port side)'],
    ['AR-01', 'Argon', 'Full', 'Gas store (deck, port side)'],
    ['CO2-W1', 'CO2 (welding)', 'Full', 'Gas store (deck, port side)'],
  ].map(([id, gas, state, place]) => ({ id, gas, state, place })),
  consumables: [
    ['E7018 3.2 mm', 'Low-hydrogen electrode', 18, 10],
    ['E7018 4.0 mm', 'Low-hydrogen electrode', 9, 10],
    ['E6013 2.5 mm', 'General purpose electrode', 14, 5],
    ['ER70S-6 1.0 mm', 'MIG wire', 15, 5],
    ['Stainless E316L 3.2 mm', 'Stainless electrode', 4, 3],
  ].map(([id, name, quantity, minimum]) => ({ id, name, quantity, minimum, unit: 'kg' })),
  medicines: [
    ['MED-01', 'Paracetamol 500 mg tablets', 'tab', 100, false, ['P2231', 180, 280]],
    ['MED-02', 'Ibuprofen 400 mg tablets', 'tab', 80, false, ['I1170', 64, 127]],
    ['MED-03', 'Amoxicillin 500 mg capsules', 'cap', 30, false, ['A8842', 42, 66]],
    ['MED-04', 'Morphine 10 mg/ml injection', 'amp', 10, true, ['M0051', 10, 188]],
    ['MED-05', 'Adrenaline 1 mg/ml injection', 'amp', 5, false, ['D3307', 6, 22]],
    ['MED-06', 'Silver sulfadiazine 1% cream', 'tube', 4, false, ['S4410', 4, 7]],
    ['MED-07', 'Oral rehydration salts', 'sachet', 20, false, ['R9002', 40, 403]],
    ['MED-08', 'Ciprofloxacin eye drops', 'bottle', 2, false, ['C5518', 3, -4]],
    ['MED-09', 'Sterile dressings (large)', 'pcs', 30, false, ['W7120', 35, 889]],
    ['MED-10', 'Diazepam 10 mg injection', 'amp', 5, true, ['Z0093', 5, 97]],
  ].map(medicine),

  equipmentChecks: [],
  calibrations: [],
  ovenReadings: [],
  drugMovements: [],
  radioAdvice: [],
  hygieneInspections: [],
});
