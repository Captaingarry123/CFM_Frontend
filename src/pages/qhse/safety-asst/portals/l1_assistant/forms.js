/**
 * forms.js — L1 Safety Assistant form defs (Doc 04 §6 + HTML ui-reference)
 * Spec ids: f-drill-sched, f-drill-report, f-tbt-sched, f-tbt-report, f-mtg-report,
 * f-tbt-reg, f-mtg-file, f-bul-draft, escalation set.
 */

import { VS } from '../../shared/constants/data';

const RANKS = [
  'Master', 'Chief Officer', '2nd Officer', '3rd Officer',
  'Chief Engineer', '2nd Engineer', '3rd Engineer', 'Bosun',
  'AB', 'OS', 'Oiler', 'Fitter', 'Pumpman', 'Cook', 'Cadet',
];

const RANKS_V = [
  'Master', 'Chief Officer', '2nd Officer', '3rd Officer',
  'Chief Engineer', '2nd Engineer', 'Vessel Safety Officer', 'Bosun',
];

const DRILLS = [
  'Fire', 'Abandon Ship', 'Fire & Abandon Ship', 'Man Overboard',
  'Enclosed Space Rescue', 'SOPEP / Oil Spill', 'Security (ISPS)',
  'Steering Gear Failure', 'Medical Emergency', 'Collision / Flooding', 'Combined',
];

const ESC_TO = [
  'Safety Superintendent', 'Safety Manager', 'DPA', 'QHSE Manager',
  'PSC Coordinator', 'Env. Compliance Officer', 'Vetting Coordinator',
  'Fleet Safety Officer', 'Technical Superintendent', 'Crewing Superintendent', 'MD Director',
];

const ESC_WHY = [
  'Serious incident', 'Detention risk', 'Budget above my limit',
  'Equipment defect not actioned', 'Crew competency gap', 'SLA breached — no response',
  'Safety concern', 'Decision above my authority', 'Regulatory / vetting risk',
];

const ESCSUM = {
  h: 'Escalation',
  f: [
    { l: 'Escalation', k: 'ref', t: 'ro' },
    { l: 'Raised by', k: 'raiser', t: 'ro' },
    { l: 'Priority', k: 'pri', t: 'ro' },
    { l: 'Reason', k: 'why', t: 'ro' },
    { l: 'Related record', k: 'rel', t: 'ro' },
    { l: 'Subject', k: 'subj', t: 'ro' },
    { l: 'Details & decision needed', k: 'details', t: 'ro' },
  ],
};

export const L1_FORMS = {
  /* —— Workflow Start forms (WF.form / Start button) —— */
  'f-drill-sched': {
    title: 'Schedule Drill',
    icon: 'fa-calendar-plus',
    prefix: 'DRL',
    wf: 'WF-DRILL',
    step: 1,
    role: 'SA',
    next: 'Issued to vessel — Master acknowledges (48h)',
    route:
      'Issuing sends the drill to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager. The vessel reports back with photos, notes, observations and lessons learned.',
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Issue to vessel', a: 'issue', c: 'pri', i: 'fa-paper-plane' },
    ],
    sections: [
      {
        h: 'Drill',
        f: [
          { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
          { l: 'Drill type', k: 'drill', t: 'select', o: DRILLS, req: 1 },
          { l: 'Planned date', k: 'plan_date', t: 'date', req: 1 },
          {
            l: 'Window',
            k: 'window',
            t: 'select',
            o: ['On the date', 'Within 3 days', 'Within 7 days', 'Within the month'],
          },
          {
            l: 'Reason',
            k: 'drill_reason',
            t: 'select',
            o: [
              'Monthly plan (SOLAS III/19)',
              'Company drill matrix',
              'Safety Manager directive',
              'Repeat — previous drill Fair / Poor',
              'Crew change > 25%',
              'Post-incident',
              'PSC / vetting preparation',
            ],
            req: 1,
          },
        ],
      },
      {
        h: 'Scenario & evidence',
        f: [
          {
            l: 'Scenario & objectives',
            k: 'scenario',
            t: 'textarea',
            req: 1,
            p: 'e.g. Fire in engine-room purifier room; muster, boundary cooling, SCBA team entry',
          },
          {
            l: 'Equipment to be operated',
            k: 'equip',
            t: 'check',
            o: [
              'Lifeboat lowered',
              'Rescue boat launched',
              'Fire pumps / hydrants',
              'SCBA',
              'EEBD',
              'Emergency generator',
              'Steering gear (local)',
              'Gas detector',
              'Stretcher / rescue tripod',
              'Oil spill kit',
            ],
          },
          { l: 'Vessel must send', t: 'info' },
          {
            l: 'Evidence',
            k: 'evidence',
            t: 'check',
            o: [
              'Photos (minimum 2)',
              'Attendance list',
              'Brief notes',
              'Observations',
              'Lessons learned',
              'Debrief record',
            ],
          },
          { l: 'Scenario card / attachments', k: 'attachments', t: 'file' },
        ],
      },
    ],
  },

  'f-tbt-sched': {
    title: 'Schedule Toolbox Talk / Training',
    icon: 'fa-calendar-plus',
    prefix: 'TBT',
    wf: 'WF-TBT',
    step: 1,
    role: 'SA',
    next: 'Issued to vessel — Master acknowledges (48h)',
    route:
      'Issuing sends the topic and material to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager.',
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Issue to vessel', a: 'issue', c: 'pri', i: 'fa-paper-plane' },
    ],
    sections: [{
      f: [
        { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
        {
          l: 'Type',
          k: 'type',
          t: 'select',
          o: ['Toolbox talk', 'Onboard training', 'Familiarisation', 'Campaign briefing'],
          req: 1,
        },
        { l: 'Topic', k: 'topic', req: 1, p: 'e.g. Enclosed space — atmosphere testing' },
        { l: 'Related record', k: 'rel', p: 'SB-, CAPA-, INC-' },
        { l: 'Planned date', k: 'plan_date', t: 'date', req: 1 },
        {
          l: 'Target group',
          k: 'group',
          t: 'check',
          o: ['All crew', 'Deck', 'Engine', 'Catering', 'Officers'],
        },
        { l: 'Key points to cover', k: 'points', t: 'textarea', req: 1 },
        { l: 'Training material', k: 'material', t: 'file' },
      ],
    }],
  },

  'f-bul-draft': {
    title: 'Draft Safety Bulletin',
    icon: 'fa-bullhorn',
    prefix: 'SB',
    wf: 'WF-BUL',
    step: 1,
    role: 'SA',
    next: 'Safety Manager approval (2d)',
    route: 'The Safety Manager approves and issues; you cannot issue to the fleet directly.',
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Submit for approval', a: 'submit', c: 'pri', i: 'fa-paper-plane' },
    ],
    sections: [{
      f: [
        {
          l: 'Type',
          k: 'type',
          t: 'select',
          o: ['Lessons Learned', 'Safety Alert', 'Campaign', 'Toolbox Talk Pack'],
          req: 1,
        },
        {
          l: 'Vessels',
          k: 'ves',
          t: 'select',
          o: ['All Vessels', 'Tankers only', 'Dry cargo only'],
        },
        { l: 'Related record', k: 'rel', p: 'INC-, NM-' },
        { l: 'Title', k: 'title', req: 1, full: 1 },
        { l: 'What happened', k: 'what', t: 'textarea', req: 1 },
        { l: 'Why it happened', k: 'why_happened', t: 'textarea' },
        { l: 'What every vessel must do', k: 'must_do', t: 'textarea', req: 1 },
        { l: 'Images', k: 'images', t: 'file' },
      ],
    }],
  },

  'f-ack-chase': {
    title: 'Chase Bulletin Acknowledgement',
    icon: 'fa-envelope-circle-check',
    wf: 'WF-BUL',
    step: 5,
    role: 'SA',
    next: 'Safety Manager (escalate at day 10)',
    route: 'If vessels still have not acknowledged, sending passes it to the Safety Manager.',
    btns: [
      { l: 'Escalate to Safety Manager', a: 'send', c: 'orange', i: 'fa-arrow-up' },
      { l: 'Close — all acknowledged', a: 'close', c: 'success', i: 'fa-check' },
    ],
    sections: [{
      f: [
        { l: 'Bulletin', k: 'ref', t: 'ro' },
        { l: 'Title', k: 'title', t: 'ro' },
        { l: 'Acknowledgements', k: 'acknowledgements', t: 'checklist', o: VS },
        {
          l: 'Reminder sent to',
          k: 'reminder_sent_to',
          t: 'check',
          o: ['Master by email', 'Master by DexCentral message', 'Vessel Safety Officer'],
        },
        { l: 'Notes', k: 'notes', t: 'textarea' },
      ],
    }],
  },

  'f-cert': {
    title: 'Safety Certificate / Service Entry',
    icon: 'fa-certificate',
    prefix: 'CERT',
    role: 'SA',
    next: 'Certificate tracker updated',
    route: 'Alerts are sent automatically 60 / 30 / 7 days before expiry.',
    sections: [{
      f: [
        { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
        {
          l: 'Certificate / service',
          k: 'cert',
          t: 'select',
          o: [
            'Liferaft service', 'HRU', 'Fire extinguisher service',
            'SCBA hydrostatic test', 'Fixed CO₂ system', 'EPIRB shore-based maintenance',
            'Lifeboat on-load release', 'Immersion suit test', 'Gas detector calibration',
          ],
          req: 1,
        },
        { l: 'Item / serial', k: 'item' },
        { l: 'Service provider', k: 'service_provider' },
        { l: 'Done on', k: 'done', t: 'date', req: 1 },
        { l: 'Expires', k: 'exp', t: 'date', req: 1 },
        { l: 'Certificate scan', k: 'scan', t: 'file' },
      ],
    }],
  },

  'f-drill-report': {
    title: 'Drill Report from Vessel',
    icon: 'fa-person-running',
    wide: 1,
    prefix: 'DRL',
    wf: 'WF-DRILL',
    step: 4,
    role: 'SA',
    next: 'Fleet Safety Officer evaluates (5d)',
    route: "The report is recorded as the Master's, entered on his behalf.",
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Submit report', a: 'submit', c: 'pri', i: 'fa-paper-plane' },
    ],
    sections: [
      {
        h: 'Drill',
        f: [
          { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
          { l: 'Drill type', k: 'drill', t: 'select', o: DRILLS, req: 1 },
          { l: 'Date conducted', k: 'date_done', t: 'date', req: 1 },
          { l: 'Start – finish', k: 'time', p: '10:00 – 10:45' },
          { l: 'Duration (min)', k: 'dur', t: 'number', req: 1 },
          { l: 'Conducted by', k: 'cond_by', t: 'select', o: RANKS_V, req: 1 },
          { l: 'Position / port', k: 'pos' },
        ],
      },
      {
        h: 'Participation',
        f: [
          { l: 'Crew on board', k: 'crew_total', t: 'number', req: 1 },
          { l: 'Crew participated', k: 'crew_part', t: 'number', req: 1 },
          { l: 'Absentees & reason', k: 'absent', t: 'textarea' },
        ],
      },
      {
        h: 'Notes, observations & lessons learned',
        f: [
          { l: 'Brief notes', k: 'notes', t: 'textarea', req: 1 },
          { l: 'Lessons learned', k: 'lessons', t: 'textarea', req: 1 },
          {
            l: "Master's self-rating",
            k: 'rating',
            t: 'select',
            o: ['Good', 'Satisfactory', 'Fair', 'Poor'],
            req: 1,
          },
          { l: 'Photos / attendance', k: 'photos', t: 'file' },
          { l: 'Received via', k: 'via', t: 'select', o: ['Email', 'DexCentral vessel app', 'Scanned report'], req: 1 },
        ],
      },
    ],
  },

  'f-tbt-report': {
    title: 'Toolbox Talk / Training Report from Vessel',
    icon: 'fa-chalkboard-user',
    wide: 1,
    prefix: 'TBT',
    wf: 'WF-TBT',
    step: 4,
    role: 'SA',
    next: 'Fleet Safety Officer reviews (5d)',
    route: "Recorded as the Master's report, entered on his behalf.",
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Submit report', a: 'submit', c: 'pri', i: 'fa-paper-plane' },
    ],
    sections: [
      {
        h: 'Session',
        f: [
          { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
          {
            l: 'Type',
            k: 'type',
            t: 'select',
            o: ['Toolbox talk', 'Onboard training', 'Familiarisation', 'Campaign briefing'],
            req: 1,
          },
          { l: 'Topic', k: 'topic', req: 1 },
          { l: 'Date held', k: 'date_done', t: 'date', req: 1 },
          { l: 'Conducted by', k: 'cond_by', t: 'select', o: RANKS_V, req: 1 },
          { l: 'Duration (min)', k: 'dur', t: 'number' },
          { l: 'Brief notes', k: 'notes', t: 'textarea', req: 1 },
          { l: 'Lessons learned', k: 'lessons', t: 'textarea', req: 1 },
          { l: 'Material / sign sheet', k: 'material_sign_sheet', t: 'file' },
        ],
      },
    ],
  },

  'f-mtg-report': {
    title: 'Safety Meeting Minutes from Vessel',
    icon: 'fa-people-group',
    wide: 1,
    prefix: 'MTG',
    wf: 'WF-MTG',
    step: 1,
    role: 'SA',
    next: 'Fleet Safety Officer reviews (5d)',
    route: "Recorded as the Master's minutes, entered on his behalf.",
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Submit minutes', a: 'submit', c: 'pri', i: 'fa-paper-plane' },
    ],
    sections: [
      {
        h: 'Meeting',
        f: [
          { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
          { l: 'Date held', k: 'date_done', t: 'date', req: 1 },
          { l: 'Chaired by', k: 'chair', t: 'select', o: ['Master', 'Chief Officer'], req: 1 },
          { l: 'Attendees', k: 'n', t: 'number', req: 1 },
          { l: 'Crew representative', k: 'crew_rep' },
          {
            l: 'Previous actions reviewed?',
            k: 'previous_actions_reviewed',
            t: 'select',
            o: ['Yes — all closed', 'Yes — some open', 'No'],
          },
          { l: 'Brief notes', k: 'notes', t: 'textarea', req: 1 },
          { l: 'Crew concerns', k: 'concerns', t: 'textarea' },
          { l: 'Signed minutes', k: 'signed_minutes', t: 'file' },
        ],
      },
    ],
  },

  'f-tbt-reg': {
    title: 'Update Crew Training Records',
    icon: 'fa-book',
    wf: 'WF-TBT',
    step: 6,
    role: 'SA',
    next: 'Training records updated — record closed',
    route: "Attendance is copied to each crew member's training history.",
    btns: [
      { l: 'Return to FSO', a: 'return', c: 'gold', i: 'fa-rotate-left' },
      { l: 'Close', a: 'close', c: 'success', i: 'fa-check' },
    ],
    sections: [{
      f: [
        { l: 'Record', k: 'ref', t: 'ro' },
        { l: 'Topic', k: 'topic', t: 'ro' },
        {
          l: 'Crew records updated',
          k: 'crew_records_updated',
          t: 'select',
          o: ['Yes — all attendees', 'Partly — names not matched'],
          req: 1,
        },
        {
          l: 'Sign sheet filed',
          k: 'sign_sheet_filed',
          t: 'select',
          o: ['Yes', 'Missing — requested from vessel'],
        },
      ],
    }],
  },

  'f-mtg-file': {
    title: 'File Minutes & Track Actions',
    icon: 'fa-book',
    wf: 'WF-MTG',
    step: 3,
    role: 'SA',
    next: 'Minutes filed — record closed',
    route: "Open actions stay on the vessel's action list until the next meeting reviews them.",
    btns: [
      { l: 'Return to FSO', a: 'return', c: 'gold', i: 'fa-rotate-left' },
      { l: 'Close', a: 'close', c: 'success', i: 'fa-check' },
    ],
    sections: [{
      f: [
        { l: 'Record', k: 'ref', t: 'ro' },
        {
          l: 'Minutes filed',
          k: 'minutes_filed',
          t: 'select',
          o: ['Yes', 'Signed copy missing — requested'],
          req: 1,
        },
      ],
    }],
  },

  'f-obs': {
    title: 'Safety Observation',
    icon: 'fa-clipboard-check',
    prefix: 'OBS',
    role: 'SA',
    next: 'Logged — trended monthly',
    route: 'Recorded in the observation register. Unsafe items with stop-work are copied to the Safety Manager.',
    sections: [{
      h: 'Observation',
      f: [
        { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
        { l: 'Date', k: 'date', t: 'date', req: 1 },
        {
          l: 'Category',
          k: 'cat',
          t: 'select',
          o: [
            'PPE', 'Housekeeping', 'Lifting', 'Working at height', 'Navigation',
            'Enclosed space', 'Hot work', 'Tools & equipment', 'Mooring', 'Behaviour',
          ],
          req: 1,
        },
        { l: 'Type', k: 'type', t: 'select', o: ['Safe act', 'Unsafe act', 'Unsafe condition'], req: 1 },
        {
          l: 'Observer (rank)',
          k: 'obs',
          t: 'select',
          o: ['Vessel Safety Officer', 'Master', 'Chief Officer', 'Chief Engineer', 'Bosun', 'Fleet Safety Officer (visit)'],
        },
        { l: 'Stop-work applied?', k: 'stop_work_applied', t: 'select', o: ['No', 'Yes'] },
        { l: 'Description', k: 'desc', t: 'textarea', req: 1 },
        { l: 'Intervention / action taken', k: 'act', t: 'textarea', req: 1 },
      ],
    }],
  },

  'f-ppe': {
    title: 'PPE Issue Record',
    icon: 'fa-helmet-safety',
    prefix: 'PPE',
    role: 'SA',
    next: 'PPE register updated',
    route: 'Stock below minimum automatically raises a spend request.',
    sections: [{
      f: [
        { l: 'Vessel', k: 'vessel', t: 'select', o: VS, req: 1 },
        { l: 'Crew name', k: 'crew', req: 1 },
        { l: 'Rank', k: 'rank', t: 'select', o: RANKS, req: 1 },
        {
          l: 'Item',
          k: 'item',
          t: 'select',
          o: [
            'Safety helmet', 'Safety shoes', 'Coverall', 'Gloves — general',
            'Gloves — chemical', 'Goggles', 'Ear defenders', 'Full-body harness',
            'Chemical suit', 'Respirator',
          ],
          req: 1,
        },
        { l: 'Size', k: 'size' },
        { l: 'Quantity', k: 'qty', t: 'number', v: '1' },
        { l: 'Issue date', k: 'date', t: 'date', req: 1 },
        {
          l: 'Reason',
          k: 'reason',
          t: 'select',
          o: ['New joiner', 'Replacement — worn', 'Replacement — damaged', 'Additional'],
        },
        { l: 'Crew signature', k: 'crew_signature', t: 'file' },
      ],
    }],
  },

  'f-reg-update': {
    title: 'Update Drill Register',
    icon: 'fa-book',
    wf: 'WF-DRILL',
    step: 7,
    role: 'SA',
    next: 'Drill register updated — record closed',
    route: 'Closes the drill workflow and updates SOLAS compliance figures.',
    btns: [
      { l: 'Return to FSO', a: 'return', c: 'gold', i: 'fa-rotate-left' },
      { l: 'Close', a: 'close', c: 'success', i: 'fa-check' },
    ],
    sections: [{
      f: [
        { l: 'Drill record', k: 'ref', t: 'ro' },
        { l: 'Drill', k: 'drill', t: 'ro' },
        { l: 'Date conducted', k: 'date_done', t: 'ro' },
        { l: 'Shore rating', k: 'shore_rating', t: 'ro' },
        { l: 'Photos on file', k: 'photos', t: 'chips' },
        { l: 'Next due date', k: 'next_due', t: 'date', req: 1 },
        {
          l: 'Attendance sheet filed',
          k: 'attendance_sheet_filed',
          t: 'select',
          o: ['Yes', 'Missing — requested from vessel'],
        },
      ],
    }],
  },

  'f-task-ack': {
    title: 'Acknowledge Task',
    icon: 'fa-handshake',
    wf: 'WF-TSK',
    step: 2,
    role: 'SA',
    next: 'Acknowledged — Close Out by due date',
    route: 'Acknowledging tells the assigner you accept the task and due date.',
    btns: [
      { l: 'Request Clarification', a: 'return', c: 'gold', i: 'fa-circle-question' },
      { l: 'Acknowledge', a: 'acknowledge', c: 'pri', i: 'fa-check' },
    ],
    sections: [{
      f: [
        { l: 'Task', k: 'ref', t: 'ro' },
        { l: 'Title', k: 'task', t: 'ro' },
        { l: 'Assigned by', k: 'req', t: 'ro' },
        { l: 'Due date', k: 'due', t: 'ro' },
        { l: 'Priority', k: 'pri', t: 'ro' },
        { l: 'Related record', k: 'rel', t: 'ro' },
        { l: 'Instructions', k: 'instr', t: 'ro', full: 1 },
        { l: 'Planned completion', k: 'plan', t: 'date' },
        { l: 'Comment / question to assigner', k: 'comment_question_to_assigner', t: 'textarea' },
      ],
    }],
  },

  'f-task-close': {
    title: 'Close Out Task',
    icon: 'fa-flag-checkered',
    wf: 'WF-TSK',
    step: 3,
    role: 'SA',
    next: 'Closed Out — assigner to Verify & Close',
    route: 'Close Out sends your work and evidence to the assigner.',
    btns: [
      { l: 'Save Progress', a: 'draft' },
      { l: 'Close Out', a: 'closeout', c: 'pri', i: 'fa-flag-checkered' },
    ],
    sections: [
      {
        h: 'Task',
        f: [
          { l: 'Task', k: 'ref', t: 'ro' },
          { l: 'Title', k: 'task', t: 'ro' },
          { l: 'Due date', k: 'due', t: 'ro' },
          { l: 'Expected evidence', k: 'evid', t: 'ro' },
          { l: 'Instructions', k: 'instr', t: 'ro', full: 1 },
        ],
      },
      {
        h: 'Close-out',
        f: [
          { l: 'What was done', k: 'closeout', t: 'textarea', req: 1 },
          { l: 'Records created / updated', k: 'recs', p: 'e.g. INSP-2026-093, DRL register' },
          { l: 'Completed on', k: 'done', t: 'date', req: 1 },
          { l: 'Hours spent', k: 'hours_spent', t: 'number' },
          { l: 'Open issues left', k: 'open_issues_left', t: 'textarea' },
          { l: 'Evidence', k: 'evidence', t: 'file' },
        ],
      },
    ],
  },

  'm-escalate': {
    title: 'Raise Escalation',
    icon: 'fa-arrow-up-right-from-square',
    prefix: 'ESC',
    wf: 'WF-ESC',
    step: 1,
    role: 'SA',
    next: 'Waiting for the person escalated to to acknowledge',
    route: 'The person you escalate to must Acknowledge, then Resolve, Return, or Escalate further.',
    btns: [
      { l: 'Save Draft', a: 'draft' },
      { l: 'Escalate', a: 'send', c: 'orange', i: 'fa-arrow-up' },
    ],
    sections: [{
      h: 'Escalation',
      f: [
        { l: 'Escalate to', k: 'to', t: 'select', o: ESC_TO, req: 1 },
        { l: 'Reason', k: 'why', t: 'select', o: ESC_WHY, req: 1 },
        { l: 'Priority', k: 'pri', t: 'select', o: ['Normal', 'High', 'Critical'], req: 1 },
        { l: 'Related record', k: 'rel', p: 'INC-, EQ-, RA-, DRL-…' },
        { l: 'Vessel', k: 'vessel', t: 'select', o: ['All', ...VS] },
        { l: 'Decision needed by', k: 'need_by', t: 'date' },
        { l: 'Subject', k: 'subj', req: 1 },
        { l: 'Details & decision needed', k: 'details', t: 'textarea', req: 1 },
        { l: 'Attachments', k: 'attachments', t: 'file' },
      ],
    }],
  },

  'f-esc-ack': {
    title: 'Acknowledge Escalation',
    icon: 'fa-handshake',
    wf: 'WF-ESC',
    step: 2,
    role: 'SA',
    next: 'Acknowledged — resolve within the SLA',
    btns: [
      { l: 'Return to raiser', a: 'return', c: 'gold', i: 'fa-rotate-left' },
      { l: 'Escalate further', a: 'escalate', c: 'orange', i: 'fa-arrow-up' },
      { l: 'Acknowledge', a: 'acknowledge', c: 'pri', i: 'fa-check' },
    ],
    sections: [
      ESCSUM,
      {
        h: 'Acknowledgement',
        f: [
          { l: 'Planned decision by', k: 'plan_by', t: 'date' },
          { l: 'Note to raiser', k: 'ack_note', t: 'textarea' },
        ],
      },
    ],
  },

  'f-esc-resolve': {
    title: 'Resolve Escalation',
    icon: 'fa-gavel',
    wide: 1,
    wf: 'WF-ESC',
    step: 3,
    role: 'SA',
    next: 'Raiser confirms the resolution',
    btns: [
      { l: 'Return to raiser', a: 'return', c: 'gold', i: 'fa-rotate-left' },
      { l: 'Escalate further', a: 'escalate', c: 'orange', i: 'fa-arrow-up' },
      { l: 'Resolve', a: 'approve', c: 'success', i: 'fa-gavel' },
    ],
    sections: [
      ESCSUM,
      {
        h: 'Decision',
        f: [
          {
            l: 'Decision',
            k: 'decision',
            reqOn: ['approve'],
            t: 'select',
            o: [
              'Approved as requested', 'Approved with changes', 'Action taken directly',
              'Not approved — alternative given', 'Referred to another department',
            ],
          },
          { l: 'Action taken / instructions', k: 'resolution', t: 'textarea', reqOn: ['approve'] },
          { l: 'Follow-up record created', k: 'follow_ref', p: 'TSK-, CAPA-, BUD-, DRL-…' },
          { l: 'Evidence', k: 'evidence', t: 'file' },
        ],
      },
    ],
  },

  'f-esc-confirm': {
    title: 'Confirm Escalation Resolution',
    icon: 'fa-flag-checkered',
    wf: 'WF-ESC',
    step: 4,
    role: 'SA',
    next: 'Closed',
    btns: [
      { l: 'Reopen', a: 'return', c: 'gold', i: 'fa-rotate-left' },
      { l: 'Close', a: 'close', c: 'success', i: 'fa-check' },
    ],
    sections: [
      ESCSUM,
      {
        h: 'Resolution received',
        f: [
          { l: 'Escalated to', k: 'to', t: 'ro' },
          { l: 'Decision', k: 'decision', t: 'ro' },
          { l: 'Action taken', k: 'resolution', t: 'ro' },
          { l: 'Follow-up record', k: 'follow_ref', t: 'ro' },
        ],
      },
    ],
  },

  'f-esc-resubmit': {
    title: 'Returned Escalation',
    icon: 'fa-rotate-left',
    wf: 'WF-ESC',
    step: 1,
    role: 'SA',
    next: 'Back with the person escalated to',
    btns: [
      { l: 'Withdraw', a: 'reject', c: 'danger', i: 'fa-xmark' },
      { l: 'Resubmit', a: 'send', c: 'orange', i: 'fa-arrow-up' },
    ],
    sections: [
      ESCSUM,
      {
        h: 'Why it was returned',
        f: [{ l: 'Returned with', k: 'last_reason', t: 'ro' }],
      },
      {
        h: 'Your answer',
        f: [{ l: 'Additional information', k: 'more', t: 'textarea', reqOn: ['send'] }],
      },
    ],
  },

  'm-report': {
    title: 'Generate Report',
    icon: 'fa-file-lines',
    prefix: 'RPT',
    role: 'SA',
    btns: [{ l: 'Generate', a: 'submit', c: 'pri', i: 'fa-file-export' }],
    route: 'Report is generated and saved to Reports.',
    sections: [{
      f: [
        {
          l: 'Report',
          k: 'rep',
          t: 'select',
          o: [
            'Monthly Fleet Safety Report', 'Drill Compliance', 'CAPA Status',
            'Certificate Tracker Export', 'PPE Issues Summary',
          ],
          req: 1,
        },
        { l: 'Period', k: 'period', t: 'select', o: ['April 2026', 'Q1 2026', 'YTD 2026'] },
        { l: 'Vessels', k: 'vessels', t: 'select', o: ['All Vessels', ...VS] },
        { l: 'Format', k: 'format', t: 'select', o: ['PDF', 'Excel', 'Word'] },
      ],
    }],
  },
};

Object.entries(L1_FORMS).forEach(([id, form]) => { form.id = id; });

// Vessel reports originate in rank portals. Existing assigned records can still
// be opened for review; the Safety Assistant cannot start these forms.
[
  'f-inc', 'f-nm', 'f-obs', 'f-ra', 'f-jsa', 'f-eq', 'f-ppe',
  'f-drill-report', 'f-tbt-report', 'f-mtg-report', 'f-emr-data',
].forEach((id) => {
  if (L1_FORMS[id]) L1_FORMS[id].blocked = true;
});

/* Legacy aliases used in earlier drafts */
L1_FORMS['f-drill'] = L1_FORMS['f-drill-report'];
L1_FORMS['f-tbt'] = L1_FORMS['f-tbt-report'];
L1_FORMS['f-mtg'] = L1_FORMS['f-mtg-report'];
