import { parseIsoDate } from './dateUtils';

export function instrFor(job) {
  const t = job.type;
  const n = `${job.equip} ${job.desc}`.toLowerCase();
  if (t === 'daily') {
    return [
      'Confirm running parameters within maker limits',
      'Visually inspect for leaks, abnormal noise or vibration',
      'Record readings in the engine/deck log',
      'Report any abnormality through the defect flow'
    ];
  }
  if (t === 'runhours') {
    return [
      'Confirm running hours; isolate & make safe per permit-to-work',
      'Dismantle in maker-manual sequence',
      'Inspect / measure components against wear limits',
      'Renew parts as required (raise requisition for spares)',
      'Reassemble, set clearances, test run',
      'Record measurements and reset the running-hours counter'
    ];
  }
  if (t === 'anniversary') {
    return [
      'Confirm certificate / due status with the planning office',
      'Carry out the statutory service or survey scope',
      'Liaise with the attending surveyor / approved service station',
      'File the certificate and supporting evidence'
    ];
  }
  if (t === 'condition') {
    return [
      'Review the condition-monitoring trend / alert',
      'Carry out targeted inspection of the flagged component',
      'Compare readings against alarm limits',
      'Decide run / repair and record the basis'
    ];
  }
  if (t === 'corrective') {
    return [
      'Assess the defect and make the equipment safe',
      'Diagnose the root cause',
      'Carry out the repair (raise requisition for spares)',
      'Function-test and confirm rectification',
      'Close the defect with evidence'
    ];
  }
  if (/overhaul|replace|renewal|service|disc|battery|seal|gasket/.test(n)) {
    return [
      'Isolate and make safe per permit-to-work',
      'Carry out the functional test per maker manual',
      'Inspect for wear, corrosion or leakage',
      'Record results and reset counters',
      'Restore to service and confirm normal operation'
    ];
  }
  return [
    'Isolate and make safe per permit-to-work',
    'Carry out the functional test per maker manual',
    'Inspect for wear, corrosion or leakage',
    'Record results and reset counters',
    'Restore to service and confirm normal operation'
  ];
}

export function reqFor(job) {
  const n = `${job.equip} ${job.desc}`.toLowerCase();
  return (
    job.type === 'runhours' ||
    job.type === 'corrective' ||
    /overhaul|replace|renewal|service|disc|battery|seal|gasket/.test(n)
  );
}

export function enrichJob(job) {
  return {
    ...job,
    instr: job.instr || instrFor(job),
    reqRequired: job.reqRequired != null ? job.reqRequired : reqFor(job)
  };
}

export function enrichJobs(jobs) {
  return jobs.map(enrichJob);
}

export function jobPasses(job, filters) {
  if (filters.dept !== 'all' && job.dept !== filters.dept) return false;
  if (filters.compOnly && !job.comp) return false;
  if (filters.status !== 'all' && job.status !== filters.status) return false;
  if (filters.equipFilter) {
    const c = filters.equipFilter.code;
    if (!(job.sfi === c || String(job.sfi).indexOf(c) === 0 || String(c).indexOf(job.sfi) === 0)) {
      return false;
    }
  }
  if (filters.q) {
    const hay = `${job.uid} ${job.sfi} ${job.equip} ${job.desc} ${job.reg}`.toLowerCase();
    if (hay.indexOf(filters.q.toLowerCase()) < 0) return false;
  }
  if (filters.from || filters.to) {
    if (filters.from && job.due < filters.from) return false;
    if (filters.to && job.due > filters.to) return false;
  }
  return true;
}

export function sortJobs(list) {
  const order = { overdue: 0, due: 1, scheduled: 2, deferred: 3, done: 4 };
  return [...list].sort((a, b) => {
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return a.due < b.due ? -1 : 1;
  });
}

export function assignedBy(dept) {
  return (
    { engine: 'C/E', deck: 'C/O', elec: 'C/E', bridge: 'Master', catering: 'C/O', shared: 'Port Eng.' }[
      dept
    ] || 'Port Eng.'
  );
}

export function verifiedBy(dept) {
  return (
    { engine: 'C/E', deck: 'C/O', elec: 'C/E', bridge: 'Master', catering: 'C/O', shared: 'DPA' }[dept] ||
    'C/E'
  );
}

export function regFamily(reg) {
  const r = reg || '';
  if (/SOLAS/.test(r)) return 'SOLAS';
  if (/MARPOL/.test(r)) return 'MARPOL';
  if (/Class|DNV/.test(r)) return 'Class';
  if (/ISM/.test(r)) return 'ISM';
  if (/MLC/.test(r)) return 'MLC';
  if (/PSC/.test(r)) return 'PSC';
  if (/Maker/.test(r)) return 'Maker';
  if (/CBM/.test(r)) return 'Condition';
  return 'Other';
}

export function certStatusClass(expiry, today) {
  const exp = parseIsoDate(expiry);
  const todayDt = parseIsoDate(today);
  const diff = Math.round((exp - todayDt) / 86400000);
  if (diff < 0) return { cls: 'red', label: 'EXPIRED', badge: 'st-overdue' };
  if (diff <= 30) return { cls: 'amber', label: `Expiring (${diff}d)`, badge: 'st-due' };
  return { cls: 'green', label: 'Valid', badge: 'st-done' };
}
