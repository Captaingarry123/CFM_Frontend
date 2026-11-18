/**
 * Demo seed — Priya Sharma L1 portal (safe once-per-empty-store).
 * Mirrors official HTML static rows + SA-relevant workflow records.
 */

import { SEQ_INIT, BLINES, RL, WF } from '../constants/data';
import { buildReferencePortal } from './referencePortal';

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
export const BUDGET_LINES_SEED = BLINES.filter((l) => l[1] === 'S').map(([id, div, holder, name, plan]) => {
  const allocated = Math.round(plan * 0.53);
  const spent = id === 'S-LSA' ? 12400 : id === 'S-PPE' ? 8200 : id === 'S-TRN' ? 5100 : 0;
  const committed = id === 'S-LSA' ? 4800 : id === 'S-INS' ? 2200 : 0;
  return {
    id,
    div,
    holder: RL[holder] || holder,
    name,
    plan,
    allocated,
    committed,
    spent,
  };
});

export const CERTS_SEED = [
  { id: 'CERT-0412', vessel: 'MV Crystal Bay', cert: 'Fire extinguisher service', item: 'Galley × 2', done: 'Apr 2025', exp: 'Apr 2026', status: 'Expired' },
  { id: 'CERT-0398', vessel: 'MV Crystal Bay', cert: 'Liferaft service', item: '25p Stbd', done: 'Nov 2025', exp: 'Nov 2026', status: 'Condemned' },
  { id: 'CERT-0377', vessel: 'MT Pacific Star', cert: 'Gas detector calibration', item: 'MX4 × 4', done: 'Apr 2026', exp: 'May 2026', status: '≤ 30 days' },
  { id: 'CERT-0351', vessel: 'MV Sea Venture', cert: 'Immersion suit test', item: '× 25', done: 'Jan 2026', exp: 'Jan 2029', status: 'Valid' },
];

export const PPE_SEED = [
  { id: 'PPE-2026-140', vessel: 'MV Sea Venture', crew: 'R. Dela Cruz', rank: 'AB', item: 'Full-body harness', qty: 1, date: 'Apr 21', status: 'Issued' },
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
          issued: 'Apr 23',
          issued_on: '2026-04-23',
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
          issued: 'Apr 20',
          issued_on: '2026-04-20',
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
          drill: 'Fire & Abandon Ship',
          plan_date: '2026-04-24',
          date_done: '2026-04-24',
          dur: '40',
          crew_part: '22/23',
          rating: 'Good',
          shore_rating: 'Good',
          notes: 'Combined drill; all stations manned.',
          lessons: 'Absentee (watchkeeper) to be briefed separately.',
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
          drill: 'Man Overboard',
          plan_date: '2026-04-30',
          drill_reason: 'Monthly plan (SOLAS III/19)',
          scenario: 'MOB from poop deck at night; rescue boat recovery with dummy.',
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
          drill: 'Fire & Abandon Ship',
          plan_date: '2026-04-25',
          date_done: '2026-04-25',
          dur: '45',
          crew_part: '28/28',
          rating: 'Good',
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

  recs.push(
    withHist(
      mk(
        'TBT-2026-065',
        'WF-TBT',
        2,
        'MT Global Horizon',
        'Enclosed space — atmosphere testing',
        {
          type: 'Campaign briefing',
          topic: 'Enclosed space — atmosphere testing',
          rel: 'SB-2026-014',
          plan_date: '2026-04-30',
        },
        'FSO'
      ),
      [
        ['FSO', 'Schedule topic & issue material', '20 Apr, 09:00'],
        ['SYS', 'Issue to vessel', '20 Apr, 09:01'],
      ]
    )
  );
  recs.push(
    withHist(
      mk(
        'TBT-2026-064',
        'WF-TBT',
        5,
        'MV Sea Venture',
        'Mooring snap-back zones',
        {
          topic: 'Mooring snap-back zones',
          plan_date: '2026-04-18',
          date_done: '2026-04-18',
          attendees: '12',
        },
        'FSO'
      ),
      [
        ['FSO', 'Schedule', '10 Apr, 09:00'],
        ['SYS', 'Issue', '10 Apr, 09:01'],
        ['MASTER', 'Acknowledge', '11 Apr, 08:00'],
        ['MASTER', 'Conduct & submit report', '18 Apr, 16:00'],
        ['FSO', 'Review report — OK', '20 Apr, 11:00'],
      ]
    )
  );
  recs.push(
    withHist(
      mk(
        'MTG-2026-019',
        'WF-MTG',
        2,
        'MV Oceanic Pride',
        'April safety committee minutes',
        {
          date_held: '2026-04-15',
          attendees: 'Master, C/O, bosun, AB×4',
          actions: 'Paint snap-back zones; order harnesses',
        },
        'MASTER'
      ),
      [
        ['MASTER', 'Hold meeting & submit minutes', '16 Apr, 10:00'],
        ['FSO', 'Review minutes', '18 Apr, 14:00'],
      ]
    )
  );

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
    'FSO',
    'SA',
    'Upload April drill records to register',
    'DRL-2026-113',
    '2026-04-28',
    'Normal',
    3,
    'All',
    { closeout: "All 5 vessels' April drill records uploaded and cross-checked." }
  );
  t87.status = 'Closed';
  t87.idx = 4;
  t87.hist.push(['FSO', 'Verify Close-Out — Closed', '28 Apr, 17:10']);
  t87.hist.push(['SYS', 'Workflow complete — record closed', '28 Apr, 17:10']);
  recs.push(t87);
  recs.push(
    tk('TSK-2026-088', 'SM', 'SA', 'Enter PPE issue logs from vessels', 'PPE register', '2026-05-02', 'Normal', 1, 'All')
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
          raiser: 'Maria Santos',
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
  const reference = buildReferencePortal();
  const seq = { ...SEQ_INIT, ...reference.seq };
  const recs = [...reference.recs];
  buildDemoRecords().forEach((record) => {
    const existing = recs.find((item) => item.id === record.id);
    if (!existing) recs.push(record);
    else if (!['WF-TBT', 'WF-MTG'].includes(record.wf)) existing.data = { ...record.data, ...existing.data };
  });
  // Static workflow examples also need a record behind their audit links.
  Object.entries(WF).forEach(([wf, workflow]) => (workflow.inst || []).forEach(([id, vessel, title, idx]) => {
    if (!recs.some((record) => record.id === id)) {
      recs.push({ id, wf, vessel, title, idx, status: 'In Progress', by: workflow.steps[0][0],
        created: '28 Apr', data: { desc: title }, hist: [['SYS', 'Historical workflow example from HTML reference', '28 Apr']] });
    }
  }));
  recs.forEach((record) => {
    if (record.data.raiser === 'Priya Sharma') record.data.raiser = 'Maria Santos';
    if (['WF-DRILL', 'WF-TBT', 'WF-MTG'].includes(record.wf)) {
      delete record.data.entered_by;
      delete record.data.via;
    }
  });
  CERTS_SEED.forEach((cert) => recs.push({
    id: cert.id, title: `${cert.cert} — ${cert.item}`, vessel: cert.vessel,
    idx: 0, status: 'Closed', by: 'SA', created: cert.done,
    data: { ...cert }, hist: [['SA', 'Certificate entered in tracker', cert.done]],
  }));
  const overdue = mk('DRL-2026-115', 'WF-DRILL', 3, 'MT Global Horizon', 'Enclosed Space Rescue drill', { drill: 'Enclosed Space Rescue', plan_date: '2026-02-22', esc_idx: 3 }, 'FSO');
  overdue.hist.push(['SYS', 'SLA breached — ESC-2026-023 raised to Safety Superintendent', '28 Apr, 06:00']);
  if (!recs.some((record) => record.id === overdue.id)) recs.push(overdue);
  recs.forEach((record) => {
    const match = record.id.match(/^([A-Z]+)-(?:2026-)?(\d+)$/);
    if (match) seq[match[1]] = Math.max(seq[match[1]] || 0, Number(match[2]));
  });
  return {
    schemaVersion: 5,
    seq,
    recs,
    ledger: reference.ledger,
    notes: reference.notes.map((note, index) => ({ id: `reference-note-${index}`, ...note })),
    budgetLines: BUDGET_LINES_SEED.map((l) => ({ ...l })),
    certs: CERTS_SEED.map((c) => ({ ...c, expires: c.exp })),
    ppe: PPE_SEED.map((p) => ({ ...p })),
    paperQueue: [],
    profile: {
      name: 'Maria Santos',
      initials: 'MS',
      role: 'Safety Assistant · L1',
      roleCode: 'SA',
      level: 1,
    },
  };
}

// Earlier demo versions used different training subjects/stages for the same IDs.
// Refresh only records still matching that untouched demo; user work takes priority.
export function upgradeLegacyTraining(store) {
  const reference = buildReferencePortal();
  buildDemoRecords().filter((record) => ['WF-TBT', 'WF-MTG'].includes(record.wf)).forEach((legacy) => {
    const saved = store.recs.find((record) => record.id === legacy.id);
    const current = reference.recs.find((record) => record.id === legacy.id);
    if (!saved || !current || saved.docs?.length || saved.subs?.length) return;
    const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
    if (!['title', 'vessel', 'idx', 'by', 'status', 'hist'].every((key) => same(saved[key], legacy[key]))) return;
    if (!Object.entries(legacy.data).every(([key, value]) => same(saved.data?.[key], value))) return;
    if (Object.keys(saved.data || {}).some((key) => !(key in legacy.data) && !(key in current.data))) return;
    Object.assign(saved, current);
  });
}
