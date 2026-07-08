export function getPlanDueStatus(plan, today, equipHours) {
  if (plan.intType === 'hours') {
    const hrs = equipHours[plan.equipUid];
    const currentHrs = hrs ? hrs.current : 0;
    const nextDueHrs = plan.lastHours + plan.intVal;
    const hrsRemaining = nextDueHrs - currentHrs;
    const threshold = plan.intVal * 0.1;
    if (hrsRemaining <= 0) {
      return { status: 'overdue', dueDate: plan.lastDate, hrsRemaining };
    }
    if (hrsRemaining <= threshold) {
      const estDays = Math.round(hrsRemaining / 24);
      const d = new Date(today);
      d.setDate(d.getDate() + estDays);
      return { status: 'due', dueDate: d.toISOString().slice(0, 10), hrsRemaining };
    }
    const estDays2 = Math.round(hrsRemaining / 24);
    const d2 = new Date(today);
    d2.setDate(d2.getDate() + estDays2);
    return { status: 'scheduled', dueDate: d2.toISOString().slice(0, 10), hrsRemaining };
  }

  const lastDt = new Date(plan.lastDate);
  const nextDue = new Date(lastDt);
  if (plan.calUnit === 'days') nextDue.setDate(nextDue.getDate() + plan.intVal);
  else if (plan.calUnit === 'months') nextDue.setMonth(nextDue.getMonth() + plan.intVal);
  else if (plan.calUnit === 'years') nextDue.setFullYear(nextDue.getFullYear() + plan.intVal);

  const dueStr = nextDue.toISOString().slice(0, 10);
  const diffDays = Math.round((nextDue - today) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return { status: 'overdue', dueDate: dueStr };
  if (diffDays <= 7) return { status: 'due', dueDate: dueStr };
  return { status: 'scheduled', dueDate: dueStr };
}

export function getJobType(plan) {
  if (plan.intType === 'calendar') {
    if (plan.calUnit === 'days' && plan.intVal <= 1) return 'daily';
    if (plan.calUnit === 'days' && plan.intVal <= 7) return 'weekly';
    if (plan.calUnit === 'months' && plan.intVal <= 1) return 'monthly';
    if (plan.calUnit === 'months' && plan.intVal <= 3) return 'quarterly';
    if (plan.calUnit === 'months' && plan.intVal <= 6) return '6-monthly';
    return 'annual';
  }
  if (plan.intVal <= 500) return '250h';
  if (plan.intVal <= 1000) return '1000h';
  if (plan.intVal <= 4000) return '4000h';
  if (plan.intVal <= 8000) return '8000h';
  return '16000h';
}

export function generateJobsFromPlans({ maintPlans, equipHours, jobs, today }) {
  const todayStr = today.toISOString().slice(0, 10);
  const generated = [];

  maintPlans.forEach((p) => {
    if (p.status !== 'active') return;
    const dueInfo = getPlanDueStatus(p, today, equipHours);
    const jobUid = `CDX/JOB/${p.id}-${todayStr.replace(/-/g, '').slice(2)}`;
    const existing = jobs.find((j) => j.planId === p.id && j.status !== 'done');
    if (existing) {
      existing.status = dueInfo.status;
      existing.due = dueInfo.dueDate;
      return;
    }
    if (dueInfo.status === 'overdue' || dueInfo.status === 'due' || dueInfo.status === 'scheduled') {
      generated.push({
        uid: jobUid,
        planId: p.id,
        sfi: p.sfi,
        equip: `${p.equipName} — ${p.task}`,
        desc: p.procedure || p.task,
        type: getJobType(p),
        dept: p.dept,
        rank: p.rank,
        crit: p.priority === 'A' ? 'critical' : p.priority === 'B' ? 'high' : 'medium',
        comp: p.classReq,
        reg: p.classReq ? 'Class/SOLAS' : 'ISM',
        due: dueInfo.dueDate,
        rh: p.intType === 'hours' ? `${p.lastHours + p.intVal}h` : '',
        status: dueInfo.status,
        parts: p.parts || '',
        estHrs: p.estHrs || 0,
        instr: p.procedure ? p.procedure.split(/[,;]\s*/) : ['Carry out as per maker manual', 'Record findings', 'Report defects'],
        reqRequired: false
      });
    }
  });

  return generated;
}
