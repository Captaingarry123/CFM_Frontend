/** Default class / compliance hints when opening the PMS work order form from an SFI code */
export const PMS_WO_TASK_DEFAULTS = {
  '301.010': {
    trigger: 'Hydraulic maintenance',
    evidence: 'Inspection report, hydraulic pressure test log, photos',
    dnv: 'Pt.5 Ch.2',
    abs: 'Part 5 Cargo Gear',
    lr: 'ShipRight Cargo',
    bv: 'NR595',
    ism: 'ISM 10',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Critical'
  },
  '301': {
    trigger: 'Class survey or leakage report',
    evidence: 'Inspection report',
    dnv: 'Pt.3 Ch.1',
    abs: 'Part 3 Hull',
    lr: 'ShipRight Hatch Covers',
    bv: 'NR600',
    ism: 'ISM 10',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Critical'
  },
  '302': {
    trigger: 'Class survey cycle',
    evidence: 'Hose test certificate',
    dnv: 'Pt.3 Ch.1',
    abs: 'Part 3 Hull',
    lr: 'ShipRight Hull',
    bv: 'NR600',
    ism: 'ISM 10',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Critical'
  },
  '303': {
    trigger: 'Class survey or abnormal usage',
    evidence: 'Chain locker inspection report',
    dnv: 'Pt.3 Ch.5',
    abs: 'Part 3 Hull',
    lr: 'ShipRight Hull',
    bv: 'NR600',
    ism: 'ISM 10',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Critical'
  },
  '304': {
    trigger: 'Wear, class survey',
    evidence: 'Inspection report',
    dnv: 'Pt.3 Ch.6',
    abs: 'Part 3 Hull',
    lr: 'ShipRight Hull',
    bv: 'NR600',
    ism: 'ISM 10',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Essential'
  },
  '305': {
    trigger: 'SOLAS requirement or expiry',
    evidence: 'Service cert from approved station',
    dnv: 'Pt.6 Ch.1',
    abs: 'Part 7 Safety',
    lr: 'LSA Code',
    bv: 'NR503',
    ism: 'ISM 8',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Critical'
  },
  '306': {
    trigger: 'Maintenance schedule',
    evidence: 'Test log',
    dnv: 'Pt.6 Ch.5',
    abs: 'Part 7 Safety',
    lr: 'FSS Code',
    bv: 'NR503',
    ism: 'ISM 8',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Critical'
  },
  '308': {
    trigger: 'Class survey or Port State Control',
    evidence: 'Bilge pump test log',
    dnv: 'Pt.4 Ch.5',
    abs: 'Part 5 Machinery',
    lr: 'ShipRight Machinery',
    bv: 'NR216',
    ism: 'ISM 10',
    marpol: 'MARPOL I',
    survey: 'Annual',
    uiPriority: 'Critical'
  }
};

export function getPmsWoDefaults(sfiCode) {
  if (!sfiCode) return null;
  if (PMS_WO_TASK_DEFAULTS[sfiCode]) return PMS_WO_TASK_DEFAULTS[sfiCode];
  const parts = sfiCode.split('.');
  while (parts.length > 1) {
    parts.pop();
    const key = parts.join('.');
    if (PMS_WO_TASK_DEFAULTS[key]) return PMS_WO_TASK_DEFAULTS[key];
  }
  const major = sfiCode[0];
  if (major === '6') {
    return {
      trigger: 'Planned maintenance or running hours',
      evidence: 'Maintenance checklist, readings',
      dnv: 'N/A',
      abs: 'N/A',
      lr: 'N/A',
      bv: 'N/A',
      ism: 'ISM 10',
      marpol: 'N/A',
      survey: 'Annual',
      uiPriority: 'Critical'
    };
  }
  return {
    trigger: 'Planned maintenance',
    evidence: 'Inspection or service report',
    dnv: 'N/A',
    abs: 'N/A',
    lr: 'N/A',
    bv: 'N/A',
    ism: 'ISM 10',
    marpol: 'N/A',
    survey: 'Annual',
    uiPriority: 'Routine'
  };
}

export function mapUiPriorityToApi(ui) {
  if (ui === 'Critical') return 'Critical';
  if (ui === 'Essential') return 'High';
  return 'Medium';
}

export function intervalLabelFromEq(d) {
  if (!d?.intervalVal) return '—';
  const u = d.intervalType === 'hours' ? 'hours' : d.intervalType === 'both' ? 'days/hrs' : 'days';
  return `${d.intervalVal} ${u}`;
}
