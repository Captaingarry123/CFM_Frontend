/**
 * Which screens of the rank portals show real records, and of what.
 *
 * WHY one list for all ranks: the server decides what each rank may read and send, so
 * "Permit to Work" is the same screen for the Master and the Bosun. A portal only
 * needs a line of its own where a screen means something else for that rank.
 */
const permits = { title: 'Permits to work', forms: ['permit'] };
const risk = { title: 'Risk assessments', forms: ['risk'] };
const incidents = { title: 'Incidents and near misses', forms: ['incident'] };
const defects = { title: 'Defects', forms: ['defect'] };
const log = { title: 'Log entries', forms: ['log'] };
const requisitions = { title: 'Requisitions', forms: ['requisition'] };
const garbage = { title: 'Garbage records', forms: ['garbage', 'garbageReceipt'] };
const equipment = { title: 'Life-saving and fire equipment', forms: ['safetyEquipment'] };
const security = { title: 'Security log', forms: ['security'] };
const engineMarpol = { title: 'Oil and garbage records', forms: ['oilRecord', 'garbage'] };

const muster = { title: 'Muster list', forms: ['muster'], posted: ['muster'] };
const watch = { title: 'Watch schedule', forms: ['watchSchedule'], posted: ['watchSchedule'] };

const cargo = { title: 'Cargo plans and watch logs', forms: ['cargoPlan', 'cargoLog'] };

const orders = { title: 'Standing and night orders', forms: ['nightOrders', 'standingOrders'], posted: ['nightOrders', 'standingOrders'] };

/** A store: its last count, and the requisition for what is missing. */
const stores = (title, ...stock) => ({ title, stock, forms: [...stock, 'requisition'] });

/** Equipment: the last check, and the defect report for what must be repaired. */
const checks = (title, equipment, more = []) => ({ title, equipment, forms: [...equipment, ...more, 'defect'] });

/** The newest one in full, and the defect report for what must be repaired. */
const newest = (title, posted, more = []) => ({ title, posted, forms: [...posted, ...more, 'defect'] });

const automation = checks('Alarms and automation', ['equipmentAutomation']);
const it = checks('IT, cameras and cyber security', ['equipmentIt']);

/** The jobs of today, and the report when one is finished. */
const today = (plan) => ({ title: 'Work plan of the day', posted: [plan], forms: [plan, 'taskReport'] });
const cabins = { title: 'Cabins', cabins: ['cabins'], forms: ['cabins', 'accommodation', 'defect'] };

const SCREENS = {
  's-menu': { title: 'Weekly menu', posted: ['menu'], forms: ['menu'] },
  's-meallog': { title: 'Meals served', forms: ['meals'] },
  's-staff': { title: 'Work plan of the galley', posted: ['workPlanGalley'], forms: ['workPlanGalley'] },
  's-workplan': today('workPlanDeck'), 's-crewassign': today('workPlanDeck'),
  's-cabins': cabins,
  's-crewonboard': { title: 'Crew on board', crew: 'all', forms: ['crewDocuments', 'cabins'] },
  's-deckcrew': { title: 'Deck crew', crew: 'deck', forms: ['workPlanDeck', 'training', 'appraisal'] },
  's-engcrew': { title: 'Engine crew', crew: 'engine', forms: ['workPlanEngine', 'training', 'appraisal'] },
  's-crewprofile': { title: 'Training and appraisals', forms: ['training', 'appraisal'] },
  's-crewdocs': { title: 'Crew documents', documents: ['crewDocuments'], forms: ['crewDocuments', 'certificate'] },
  's-welfare': { title: 'Crew welfare', posted: ['welfareFund'], forms: ['welfare', 'welfareFund', 'welfareRequest', 'accommodation'] },
  's-monthlyreport': { title: 'Monthly reports', forms: ['monthlyReport'] },
  's-readings': newest('Engine room readings', ['engineReadings', 'waterTests'], ['soundings']),
  's-engine': newest('Engine room readings', ['engineReadings'], ['log']),
  's-maineng': newest('Main engine', ['performance', 'deflection']),
  's-auxsys': checks('Auxiliary machinery', ['equipmentAuxiliary'], ['waterTests']),
  's-opsreport': { title: 'Operations reports', forms: ['noon', 'soundings', 'voyageReport'] },
  's-elecoverview': newest('Electrical readings', ['electricalReadings'], ['insulation']),
  's-mainswitch': checks('Switchboards', ['equipmentSwitchboards'], ['condition']),
  's-emergswitch': newest('Emergency generator', ['emergencyPower']),
  's-powermgmt': { title: 'Power management', forms: ['blackout', 'electricalReadings'] },
  's-shorepower': { title: 'Shore power', forms: ['shorePower'] },
  's-ups': checks('Batteries and UPS', ['equipmentBatteries']),
  's-lighting': checks('Lighting', ['equipmentLighting']),
  's-motors': newest('Motors: insulation and vibration', ['insulation'], ['condition']),
  's-automation': automation, 's-alarms': automation,
  's-itnetwork': it, 's-crewit': it, 's-cctv': it,
  's-workshop': checks('Workshops, tools and calibration', ['equipmentWorkshop', 'calibration']),
  's-calibration': checks('Calibration of instruments', ['calibration']),
  's-dailyreport': { title: 'Daily reports', forms: ['dailyReport'] },
  's-navequip': checks('Navigation equipment', ['equipmentNavigation'], ['compass']),
  's-navelectronics': checks('Navigation electronics', ['equipmentNavigation']),
  's-bridgeequip': checks('Bridge, signals and radio', ['equipmentBridge', 'equipmentRadio']),
  's-comms': checks('Radio and communication', ['equipmentRadio']),
  's-medequip': checks('Medical equipment', ['equipmentMedical']),
  's-charts': { title: 'Charts', forms: ['charts'], posted: ['charts'] },
  's-nautpubs': { title: 'Nautical publications', forms: ['publications'], posted: ['publications'] },
  's-weather': { title: 'Weather', forms: ['weather', 'heavyWeather'] },
  's-shipcerts': { title: 'Ship certificates', forms: ['shipCertificate'], certificates: true },
  's-stores': stores('Stores and provisions', 'stockDeck', 'stockProvisions', 'stockMedicines'),
  's-engstores': stores('Engine stores', 'stockEngine'),
  's-spareparts': stores('Spare parts', 'stockSpares', 'stockElectrical'),
  's-inventory': { title: 'Provisions', stock: ['stockProvisions'], forms: ['stockProvisions', 'temperature', 'requisition'] },
  's-medlocker': stores('Medical locker', 'stockMedicines'),
  's-psc': { title: 'Port state control', forms: ['pscCheck', 'shipInspection'] },
  's-sire': { title: 'Vetting: SIRE, CDI and others', forms: ['vettingCheck', 'shipInspection'] },
  's-orders': orders, 's-nightorders': orders,
  's-stability': { title: 'Stability and ballast', forms: ['stability', 'ballast'] },
  's-dg': { title: 'Dangerous goods', forms: ['dangerousGoods'] },
  's-mooring': { title: 'Mooring and anchoring', forms: ['anchor', 'mooring'] },
  's-bunker': { title: 'Bunkers', forms: ['bunkerChecks', 'bunkers', 'soundings'] },
  's-rob': { title: 'Quantities on board', forms: ['soundings'] },
  's-condition': { title: 'Condition of machinery', forms: ['condition'] },
  's-voyage': { title: 'Voyage plans', forms: ['voyagePlan'] },
  's-voyagereport': { title: 'Arrival and departure reports', forms: ['voyageReport', 'facts'] },
  's-portops': { title: 'Port operations', forms: ['portChecks', 'voyageReport', 'facts'] },
  's-cargo': cargo,
  's-loaddisch': { title: 'Loading and discharge', forms: ['cargoLog', 'facts'] },
  's-musterlist': muster,
  's-emergency': { title: 'Emergency: muster list and drills', forms: ['muster', 'drill'], posted: ['muster'] },
  's-watchsched': watch, 's-watchschedule': watch,
  's-ptw': permits, 's-permits': permits,
  's-enclosedspace': { title: 'Enclosed space entry permits', forms: ['enclosedSpace'] },
  's-risk': risk, 's-riskassess': risk,
  's-incidents': incidents, 's-incident': incidents,
  's-drills': { title: 'Drills', forms: ['drill'] },
  's-deficiency': defects, 's-defreport': defects,
  's-ism': { title: 'Non-conformities and safety meetings', forms: ['nonConformity', 'meeting'] },
  's-safety': { title: 'Safety and compliance', forms: ['incident', 'nonConformity', 'risk', 'drill', 'safetyEquipment'] },
  's-toolbox': { title: 'Toolbox talks', forms: ['toolbox'] },
  's-meetings': { title: 'Toolbox talks and safety meetings', forms: ['toolbox', 'meeting'] },
  's-lsa': equipment, 's-ffa': equipment, 's-lsaffa': equipment,
  's-ppe': { title: 'Protective equipment', forms: ['protectiveEquipment'] },
  's-isps': security, 's-securitylog': security,
  's-marpol': garbage, 's-waste': garbage,
  's-haccp': { title: 'Galley hygiene', forms: ['galleyHygiene', 'temperature'] },
  // The watch schedule must be posted for everyone, and not every rank has a page for it.
  's-resthours': { title: 'Hours of rest and watch schedule', forms: ['restHours'], posted: ['watchSchedule'] },
  's-circulars': { title: 'Company circulars', forms: [], starterKeys: ['safety-circular'] },
  's-noon': { title: 'Noon reports', forms: ['noon'] },
  's-officiallog': log, 's-logbook': log, 's-bridgelog': log, 's-enginelog': log,
  's-workorders': { title: 'Work orders', forms: ['workOrder'] },
  's-requisitions': requisitions, 's-procure': requisitions, 's-request': requisitions,
  's-familiarization': { title: 'Familiarization and training', forms: ['training'] },
  's-appraisal': { title: 'Crew appraisals', forms: ['appraisal'] },
  's-certs': { title: 'Renewed certificates', forms: ['certificate'] },
  's-taskreport': { title: 'Finished jobs', forms: ['taskReport'] },
};

const OF_PORTAL = {
  'ab-os': { 's-mytasks': today('workPlanDeck') },
  'oiler-wiper': { 's-mytasks': today('workPlanEngine') },
  eto: { 's-spareparts': stores('Electrical spare parts', 'stockElectrical') },
  'chief-engineer': { 's-marpol': engineMarpol },
  'second-engineer': { 's-marpol': engineMarpol },
};

/** Screens that already save through a service of their own, by portal. */
const OWN_SERVICE = {
  master: ['s-crewchange', 's-shoreaccommodation', 's-familiarization', 's-marpol', 's-medical', 's-grievance', 's-circulars', 's-budget', 's-pmsloginhistory'],
  'chief-officer': ['s-crewchange', 's-grievance', 's-familiarization'],
  'second-officer': ['s-crewmove'],
};
const ownService = (portal, screen) => Boolean(OWN_SERVICE[portal]?.includes(screen));

export const isDashboard = (screen) => screen === 's-dash' || screen === 's-dashboard';

/** What to show, or undefined when the screen has no records of its own yet. */
export const shipRecords = (portal, screen) =>
  (ownService(portal, screen) ? undefined : OF_PORTAL[portal]?.[screen] || SCREENS[screen]);

/** True when everything on the screen is made up, and must say so. */
export const isExample = (portal, screen) =>
  screen !== 's-inbox' && !isDashboard(screen) && !ownService(portal, screen) && !shipRecords(portal, screen);

/**
 * A real crew login gets working screens only (Ganesh, 25 Dec 2026): a made-up muster
 * list is a danger on a real ship, also with a note above it. The demo login gets all.
 */
export const isShown = (portal, screen, session) => Boolean(session?.demoLogin) || !isExample(portal, screen);
