/**
 * Demo seed — Priya Sharma L1 portal (safe once-per-empty-store).
 * Mirrors official HTML static rows + SA-relevant workflow records.
 */

import { SEQ_INIT, BLINES, RL, WF } from '../constants/data';
import { SAFETY_LEDGER_SEED, SAFETY_SPEND_SEED } from './budgetSeed';

const T = '28 Apr, 08:10';

function mk(id, wf, idx, vessel, title, data, by = 'MASTER', status = 'In Progress') {
  return {
    id,
    wf,
    idx,
    vessel,
    title,
    data: Object.assign({ desc: title }, data || {}),
    status,
    created: '28 Apr',
    by,
    hist: [[by, 'Created & submitted', T]],
  };
}

function withHist(rec, hist) {
  rec.hist = hist;
  return rec;
}

/** Safety Division budget lines (HTML BLINES scope S) with H1 allocations. */
export const BUDGET_LINES_SEED = BLINES.filter((line) => line[1] === 'S')
  .map(([id, div, holder, name, plan]) => ({ id, div, holder: RL[holder] || holder, name, plan }));

export function buildBudgetReferenceRecords() {
  const spend = SAFETY_SPEND_SEED.map(({ id, wf, idx, vessel, title, data, lineId, amt, by, hist, status }) =>
    withHist(mk(id, wf, idx, vessel, title, { ...data, line_id: lineId, amt, holder_role: 'SM', div: 'S' }, by, status), hist.map((event) => [...event])),
  );
  const funding = SAFETY_LEDGER_SEED.filter(({ type }) => ['ALLOCATE', 'TOPUP'].includes(type))
    .map(({ ref, type, line, amt, by, note, date }) => {
      const wf = type === 'ALLOCATE' ? 'WF-ALC' : 'WF-BTU';
      const title = `${type === 'ALLOCATE' ? 'Allocation' : 'Top-up'} for ${line}`;
      const rec = mk(ref, wf, WF[wf].steps.length, 'All', title, { line_id: line, amt, holder_role: 'SM' }, by, 'Closed');
      return withHist(rec, [[by, note, date]]);
    });
  return [...spend, ...funding];
}

export const CERTS_SEED = [
  { id: 'CERT-0412', vessel: 'MV Crystal Bay', cert: 'Fire extinguisher service', item: 'Galley × 2', done: 'Apr 2025', exp: 'Apr 2026', status: 'Expired' },
  { id: 'CERT-0398', vessel: 'MV Crystal Bay', cert: 'Liferaft service', item: '25p Stbd', done: 'Nov 2025', exp: 'Nov 2026', status: 'Condemned' },
  { id: 'CERT-0377', vessel: 'MT Pacific Star', cert: 'Gas detector calibration', item: 'MX4 × 4', done: 'Apr 2026', exp: 'May 2026', status: '≤ 30 days' },
  { id: 'CERT-0351', vessel: 'MV Sea Venture', cert: 'Immersion suit test', item: '× 25', done: 'Jan 2026', exp: 'Jan 2029', status: 'Valid' },
];

export const PPE_SEED = [
  { id: 'PPE-2026-140', vessel: 'MV Sea Venture', crew: 'R. Dela Cruz', rank: 'AB', item: 'Full-body harness', qty: 1, date: 'Apr 21', status: 'Issued' },
];

export function seedBulletinNotification() {
  return {
    id: 0,
    to: ['SA'],
    ref: 'SB-2026-014',
    text: 'Bulletin SB-2026-014: 2 vessels have not acknowledged (day 5)',
    time: '28 Apr, 08:00',
    read: [],
  };
}

export const PAPER_QUEUE_SEED = [
  { from: 'MV Sea Venture', document: 'Toolbox talk sheet — mooring', received: 'Apr 27', form: 'f-tbt-report' },
  { from: 'MT Pacific Star', document: 'PPE issue log (4 crew)', received: 'Apr 26', form: 'f-ppe' },
  { from: 'MV Oceanic Pride', document: 'Safety committee minutes', received: 'Apr 25', form: 'f-mtg-report' },
  { from: 'MT Global Horizon', document: 'Liferaft service certificate', received: 'Apr 24', form: 'f-cert' },
  { from: 'MV Sea Venture', document: 'Fire drill record', received: 'Apr 24', form: 'f-drill-report' },
];

export function buildDemoRecords() {
  const recs = [];

  recs.push(
    withHist(
      mk(
        'SB-2026-014',
        'WF-BUL',
        4,
        'All',
        'Enclosed space — atmosphere testing is mandatory (3/5 acknowledged)',
        {
          title: 'Enclosed space — atmosphere testing',
          issued_on: 'Apr 23',
          target_vessels: ['MV Oceanic Pride', 'MT Pacific Star', 'MV Sea Venture', 'MV Crystal Bay', 'MT Global Horizon'],
          missing: ['MV Crystal Bay', 'MT Global Horizon'],
          acknowledgements: ['MV Oceanic Pride', 'MT Pacific Star', 'MV Sea Venture'],
          day: 5,
        },
        'SM'
      ),
      [
        ['FSO', 'Draft bulletin', '23 Apr, 09:00'],
        ['SM', 'Approve & issue', '23 Apr, 11:20'],
        ['SYS', 'Distribute to vessels', '23 Apr, 11:21'],
        ['MASTER', 'Acknowledge & brief crew (3/5)', '25 Apr, 16:00'],
      ]
    )
  );
  recs.push(
    withHist(
      mk(
        'SB-2026-013',
        'WF-BUL',
        6,
        'All',
        'Mooring snap-back — INC-2026-036',
        {
          title: 'Mooring snap-back — INC-2026-036',
          issued_on: 'Apr 20',
          target_vessels: ['MV Oceanic Pride', 'MT Pacific Star', 'MV Crystal Bay', 'MT Global Horizon', 'MV Sea Venture'],
          missing: [],
          acknowledgements: [
            'MV Oceanic Pride',
            'MT Pacific Star',
            'MV Crystal Bay',
            'MT Global Horizon',
            'MV Sea Venture',
          ],
        },
        'SM',
        'Closed'
      ),
      [
        ['FSO', 'Draft bulletin', '20 Apr, 09:00'],
        ['SM', 'Approve & issue', '20 Apr, 10:00'],
        ['SYS', 'Distribute to vessels', '20 Apr, 10:01'],
        ['MASTER', 'Acknowledge & brief crew (5/5)', '22 Apr, 12:00'],
        ['SA', 'Chase non-acknowledgement — all clear', '22 Apr, 14:00'],
        ['SM', 'Decide: close', '22 Apr, 15:30'],
        ['SYS', 'Workflow complete — record closed', '22 Apr, 15:30'],
      ]
    )
  );
  recs.push(
    mk('SB-2026-015', 'WF-BUL', 1, 'All', 'Pilot ladder securing — lessons learned', { title: 'Pilot ladder securing' }, 'FSO')
  );

  recs.push(
    withHist(
      mk(
        'DRL-2026-113',
        'WF-DRILL',
        6,
        'MV Sea Venture',
        'Fire & Abandon Ship drill',
        {
          drill: "Fire & Abandon Ship",
          plan_date: "2026-04-24",
          date_done: "2026-04-24",
          dur: "40",
          crew_total: "23",
          crew_part: "22",
          cond_by: "Master",
          rating: "Good",
          shore_rating: "Good",
          photos: ["muster.jpg","boat_deck.jpg","debrief.jpg"],
          notes: "Combined drill; all stations manned.",
          lessons: "Absentee (watchkeeper) to be briefed separately.",
        },
        'FSO'
      ),
      [
        ['FSO', 'Schedule drill & issue to vessel', '10 Apr, 09:00'],
        ['SYS', 'Issue to vessel', '10 Apr, 09:01'],
        ['MASTER', 'Acknowledge drill schedule', '11 Apr, 08:00'],
        ['MASTER', 'Conduct drill & submit report', '24 Apr, 16:00'],
        ['FSO', 'Evaluate drill report — Good', '26 Apr, 11:00'],
        ['SYS', 'Repeat step skipped — rating Good', '26 Apr, 11:01'],
      ]
    )
  );
  recs.push(
    withHist(
      mk(
        'DRL-2026-119',
        'WF-DRILL',
        2,
        'MV Crystal Bay',
        'Man Overboard drill',
        {
          drill: "Man Overboard",
          plan_date: "2026-04-30",
          drill_reason: "Monthly plan (SOLAS III/19)",
          scenario: "MOB from poop deck at night; rescue boat recovery with dummy.",
        },
        'FSO'
      ),
      [
        ['FSO', 'Schedule drill & issue to vessel', '15 Apr, 09:00'],
        ['SYS', 'Issue to vessel', '15 Apr, 09:01'],
      ]
    )
  );
  recs.push(
    withHist(
      mk(
        'DRL-2026-116',
        'WF-DRILL',
        4,
        'MT Pacific Star',
        'Fire & Abandon Ship drill',
        {
          drill: "Fire & Abandon Ship",
          plan_date: "2026-04-25",
          drill_reason: "Monthly plan (SOLAS III/19)",
          date_done: "2026-04-25",
          dur: "45",
          crew_total: "28",
          crew_part: "28",
          cond_by: "Master",
          rating: "Good",
          photos: ["muster_boat_deck.jpg","lifeboat_lowered.jpg","fire_party_scba.jpg","debrief_mess.jpg"],
          notes: "Fire in engine-room workshop, followed by abandon ship. Alarm 14:00; muster complete 14:04; lifeboat No.1 lowered to water and manoeuvred.",
          obs: [["Muster complete in 4 min","Muster","Good practice","—"],["Portable radio battery flat on fire party","Equipment","Equipment defect","Spare charged; charging log started"]],
          lessons: "Add radio battery check to the weekly fire-party equipment round.",
          debrief: "Yes",
        },
        'FSO'
      ),
      [
        ['FSO', 'Schedule drill', '12 Apr, 09:00'],
        ['SYS', 'Issue to vessel', '12 Apr, 09:01'],
        ['MASTER', 'Acknowledge', '13 Apr, 08:00'],
        ['MASTER', 'Conduct drill & submit report', '25 Apr, 17:00'],
      ]
    )
  );
  recs.push(mk(
    'DRL-2026-120', 'WF-DRILL', 2, 'MV Pacific Voyager', 'Fire drill',
    {
      drill: "Fire",
      plan_date: "2026-05-02",
      scenario: "Engine room fire — purifier room",
      drill_reason: "Monthly SOLAS drill",
    }, 'FSO'
  ));
  recs.push(mk(
    'DRL-2026-118', 'WF-DRILL', 3, 'MV Oceanic Pride', 'Fire drill',
    {
      drill: "Fire",
      plan_date: "2026-04-29",
      drill_reason: "Monthly plan (SOLAS III/19)",
      scenario: "Galley fire; boundary cooling; SCBA entry.",
    }, 'FSO'
  ));
  recs.push(mk(
    'DRL-2026-115', 'WF-DRILL', 3, 'MT Global Horizon', 'Enclosed Space Rescue drill',
    {
      drill: "Enclosed Space Rescue",
      plan_date: "2026-02-22",
      drill_reason: "Company drill matrix",
      scenario: "Casualty in cargo tank; tripod rescue; EEBD.",
    }, 'SUPT'
  ));
  recs.push(mk(
    'DRL-2026-117', 'WF-DRILL', 5, 'MV Oceanic Pride', 'Man Overboard drill — rated Fair',
    {
      drill: "Man Overboard",
      plan_date: "2026-04-22",
      date_done: "2026-04-22",
      dur: "30",
      crew_total: "24",
      crew_part: "24",
      cond_by: "Chief Officer",
      rating: "Satisfactory",
      shore_rating: "Fair",
      photos: ["mob_rescue_boat.jpg","mob_lookouts.jpg"],
      notes: "MOB starboard side; Williamson turn; rescue boat launched in 9 min.",
      obs: [["Rescue boat launch took 9 min (target 5)","Equipment","Deficiency","Davit brake adjusted"]],
      lessons: "Practise rescue-boat launch monthly with the duty crew.",
      feedback: "Launch time too long and lookout posting late — repeat within 7 days.",
    }, 'FSO'
  ));
  recs.push(
    withHist(
      mk(
        'DRL-2026-110',
        'WF-DRILL',
        7,
        'MT Pacific Star',
        'Enclosed Space Rescue',
        {
          drill: 'Enclosed Space Rescue',
          plan_date: '2026-03-28',
          date_done: 'Mar 28',
          dur: '50',
          crew_part: '18/18',
          shore_rating: 'Good',
          register: 'Filed',
        },
        'FSO',
        'Closed'
      ),
      [
        ['FSO', 'Schedule drill', '01 Mar, 09:00'],
        ['SYS', 'Issue to vessel', '01 Mar, 09:01'],
        ['MASTER', 'Acknowledge', '02 Mar, 08:00'],
        ['MASTER', 'Conduct & submit report', '28 Mar, 16:00'],
        ['FSO', 'Evaluate — Good', '30 Mar, 10:00'],
        ['SYS', 'Repeat skipped', '30 Mar, 10:01'],
        ['SA', 'Update drill register & next due date', '31 Mar, 09:30'],
        ['SYS', 'Workflow complete — record closed', '31 Mar, 09:30'],
      ]
    )
  );

  const trainingRecords = [
    mk("TBT-2026-065", "WF-TBT", 2, "MT Global Horizon", "Enclosed space — atmosphere testing", {
      type: "Campaign briefing",
      topic: "Enclosed space — atmosphere testing",
      rel: "SB-2026-014",
      plan_date: "2026-04-30",
      points: "Test before entry and every 30 min; record in gas log; never enter on a single reading.",
    }, "FSO"),
    mk("TBT-2026-064", "WF-TBT", 4, "MV Crystal Bay", "Galley fire extinguishers — use & checks", {
      type: "Toolbox talk",
      topic: "Galley fire extinguishers — use & checks",
      rel: "PSC-2026-057",
      plan_date: "2026-04-26",
      date_done: "2026-04-26",
      cond_by: "Chief Officer",
      dur: "20",
      att: [["A. Dela Cruz","Cook","Yes"],["R. Mendoza","Bosun","Yes"],["K. Singh","AB","Yes"],["L. Tan","OS","Yes"]],
      photos: ["galley_tbt.jpg","extinguisher_demo.jpg","sign_sheet.jpg"],
      notes: "Demonstrated wet-chemical extinguisher; checked service tags.",
      obs: [["Two extinguishers past service date found","Concern"]],
      lessons: "Monthly tag check added to the galley checklist.",
    }, "SUPT"),
    mk("TBT-2026-063", "WF-TBT", 5, "MV Sea Venture", "Mooring snap-back zones", {
      type: "Toolbox talk",
      topic: "Mooring snap-back zones",
      rel: "CAPA-2026-019",
      plan_date: "2026-04-22",
      date_done: "2026-04-22",
      cond_by: "Chief Officer",
      dur: "15",
      att: [["J. Ramos","Bosun","Yes"],["P. Garcia","AB","Yes"],["E. Cruz","AB","Yes"]],
      photos: ["snapback_zone_paint.jpg"],
      notes: "Walked the mooring stations; showed new painted zones.",
      lessons: "Crew want zones repainted after every dry-dock.",
      follow: "None",
    }, "FSO"),
    mk("MTG-2026-020", "WF-MTG", 1, "MV Crystal Bay", "Safety committee — April", {
      date_done: "2026-04-25",
      chair: "Master",
      n: "14",
      items: [["Galley extinguishers","Two past service date","Order replacements","Chief Officer","2026-04-30"],["Pre-PSC readiness","Singapore 01 May","Readiness check with PSC Coordinator","Master","2026-04-29"]],
      photos: ["meeting_mess_room.jpg"],
      notes: "All departments present; previous actions reviewed.",
      concerns: "Crew asked for more rest after cargo ops.",
    }, "MASTER"),
    mk("MTG-2026-019", "WF-MTG", 2, "MV Oceanic Pride", "Safety committee — April", {
      date_done: "2026-04-20",
      chair: "Master",
      n: "12",
      items: [["MOB drill result","Rated Fair","Monthly rescue-boat practice","Chief Officer","2026-05-20"]],
      photos: ["meeting.jpg"],
      notes: "4 actions raised; 2 still open.",
      capa_need: "None",
    }, "MASTER"),
  ];
  trainingRecords.forEach((record) => {
    record.hist = WF[record.wf].steps.slice(0, record.idx).map(([role, action], index) => [
      role === 'SCHED' ? record.by : role, action.split(' — ')[0], `${21 + index} Apr, 09:00`,
    ]);
    recs.push(record);
  });

  const tk = (id, by, to, task, rel, due, pri, idx, vessel, extra = {}) => {
    const r = mk(
      id,
      'WF-TSK',
      idx,
      vessel,
      task,
      { task, rel, due, pri, assignee_role: to, instr: 'See related record ' + rel, ...extra },
      by
    );
    r.hist = [[by, 'Assign task with due date — Assigned', '28 Apr, 08:30']];
    if (idx >= 2) r.hist.push([to, 'Acknowledge — Acknowledged', '28 Apr, 09:05']);
    if (idx >= 3) {
      r.hist.push([to, 'Close Out — Closed Out', '28 Apr, 16:40']);
      if (extra.closeout) r.data.closeout = extra.closeout;
    }
    return r;
  };
  recs.push(
    tk('TSK-2026-086', 'SM', 'SA', 'Chase SB-2026-014 acknowledgements (2 vessels)', 'SB-2026-014', '2026-04-30', 'Normal', 2, 'All')
  );
  const t87 = tk(
    'TSK-2026-087',
    'SM',
    'SA',
    'Upload April drill records to register',
    'April 2026',
    '2026-05-03',
    'Normal',
    3,
    'All',
    { closeout: "All 5 vessels' April drill records uploaded and cross-checked." }
  );
  recs.push(t87);
  recs.push(
    tk('TSK-2026-088', 'FSO', 'SA', 'File April PPE issue logs from MT Pacific Star', 'PPE log', '2026-05-05', 'Normal', 1, 'MT Pacific Star')
  );

  recs.push(
    withHist(
      mk(
        'ESC-2026-025',
        'WF-ESC',
        1,
        'All',
        'Chase support — SB-2026-014 day 5 reminders',
        {
          subj: 'Chase support — SB-2026-014 day 5 reminders',
          to: RL.SA,
          esc_to_role: 'SA',
          raiser_role: 'FSO',
          raiser: 'Ahmad Hassan',
          why: 'Safety concern',
          pri: 'Normal',
          rel: 'SB-2026-014',
          details: 'Please send day-5 reminders to MV Crystal Bay and MT Global Horizon today.',
        },
        'FSO'
      ),
      [['FSO', 'Raise escalation — reason: Day 5 acknowledgements outstanding', '28 Apr, 07:45']]
    )
  );
  recs.push(
    withHist(
      mk(
        'ESC-2026-026',
        'WF-ESC',
        1,
        'MV Crystal Bay',
        'Expired galley extinguishers — certificate entry needed',
        {
          subj: 'Expired galley extinguishers — certificate entry needed',
          to: RL.FSO,
          esc_to_role: 'FSO',
          raiser_role: 'SA',
          raiser: 'Priya Sharma',
          why: 'Equipment defect not actioned',
          pri: 'High',
          rel: 'CERT-0412',
          details: 'CERT-0412 expired. Request FSO guidance before Singapore arrival.',
        },
        'SA'
      ),
      [['SA', 'Raise escalation — reason: Expired extinguisher certificates', '28 Apr, 08:20']]
    )
  );
  recs.push(
    withHist(
      mk(
        'ESC-2026-023',
        'WF-ESC',
        1,
        'MT Global Horizon',
        'SLA breached — DRL-2026-115: drill not reported (due 22 Feb)',
        {
          subj: 'SLA breached — DRL-2026-115: drill not reported (due 22 Feb)',
          to: RL.SUPT,
          esc_to_role: 'SUPT',
          raiser_role: 'MASTER',
          raiser: 'SYS',
          why: 'SLA breached — no response',
          pri: 'High',
          rel: 'DRL-2026-115',
          details: 'Master has not reported the Enclosed Space Rescue drill due 2026-02-22.',
          auto: true,
        },
        'SYS'
      ),
      [['SYS', 'SLA breached — raised automatically', '28 Apr, 06:00']]
    )
  );

  return recs;
}

/** Seeded portal store — load once when localStorage is empty/invalid. */
export function seedInitialStore() {
  const seq = { ...SEQ_INIT };
  return {
    seq,
    drillReferenceLoaded: true,
    trainingReferenceLoaded: true,
    recs: [...buildDemoRecords(), ...buildBudgetReferenceRecords()],
    ledger: SAFETY_LEDGER_SEED.map((entry) => ({ ...entry })),
    notes: [seedBulletinNotification()],
    budgetReferenceLoaded: true,
    budgetLines: BUDGET_LINES_SEED.map((l) => ({ ...l })),
    certs: CERTS_SEED.map((c) => ({ ...c })),
    ppe: PPE_SEED.map((p) => ({ ...p })),
    paperQueue: PAPER_QUEUE_SEED.map((p) => ({ ...p })),
    profile: {
      name: 'Priya Sharma',
      initials: 'MS',
      role: 'Safety Assistant · L1',
      roleCode: 'SA',
      level: 1,
    },
  };
}
