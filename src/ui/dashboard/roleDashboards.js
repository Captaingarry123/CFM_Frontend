/**
 * What each role sees on its dashboard. ONE source of truth.
 *
 * WHY: Ganesh (5 Dec 2026): every role works differently, so each dashboard
 * shows that role's own numbers and work, while the LAYOUT stays the same
 * (DashboardPage). Keeping the content here, not inside each portal, means:
 *   - developers add a portal by pointing at a role id, not by inventing a dashboard
 *   - the backend builds one endpoint that returns exactly these metric ids
 *   - docs/ROLE_DASHBOARDS.md is generated from this file, so the doc can't drift
 *     (run `npm run docs:dashboards` after editing)
 *
 * Role ids match the backend role keys. Ship staff are the exception: they
 * sign in with their rank (master, chief-engineer, ...) and all ranks in
 * SHIP_SENIOR_RANKS share the `ship` dashboard and SHIP_CREW_RANKS the `ship-crew` one.
 *
 * Scope says WHICH records are counted. The backend applies it from the
 * signed-in session (it ignores anything the frontend asks for); the
 * frontend never filters for security.
 *   vessel      the one ship the user is on
 *   assigned    vessels/crew assigned to this user
 *   department  everything in the user's department
 *   company     the whole company (tenant)
 *
 * Limits enforced by the test: max 6 stats, max 2 sections per role.
 *
 * STATUS: draft. The role content is a proposal for Ganesh's team to confirm.
 */

// stat: [metricId, label, hint?]   metricId is the key the backend returns.
// action: action type ids the backend returns in `actions`, most urgent first.
// sections: [sectionId, title]     rows come from the backend under that id.

export const ROLE_DASHBOARDS = {
  // ---------------- HR / Crewing ----------------
  'crewing-asst': {
    title: 'Crewing Assistant',
    scope: 'assigned',
    stats: [
      ['docs.pendingVerification', 'Documents to verify'],
      ['crewChange.joiningNext7d', 'Joining in 7 days'],
      ['crewChange.leavingNext7d', 'Leaving in 7 days'],
      ['travel.unbookedNext14d', 'Travel not booked', 'Crew changes in the next 14 days'],
      ['applications.toScreen', 'Applications to screen'],
    ],
    actions: ['doc.verify', 'travel.book', 'crewRecord.incomplete', 'task.assigned'],
    sections: [['crewChanges.next14d', 'Crew changes, next 14 days']],
  },
  'crewing-officer': {
    title: 'Crewing Officer',
    scope: 'assigned',
    stats: [
      ['crew.onboard', 'On board'],
      ['relief.due30d', 'Relief due in 30 days'],
      ['relief.overdue', 'Relief overdue', 'Past contract end'],
      ['docs.expiring60d', 'Documents expiring', 'Next 60 days'],
      ['signOnOff.pendingConfirmation', 'Sign-on/off to confirm'],
      ['vacancies.open', 'Open vacancies'],
    ],
    actions: ['relief.overdue', 'doc.expiring', 'signOnOff.confirm', 'task.assigned'],
    sections: [
      ['crewChanges.next30d', 'Crew changes, next 30 days'],
      ['docs.expiringList', 'Documents expiring'],
    ],
  },
  'crew-supt': {
    title: 'Crew Superintendent',
    scope: 'department',
    stats: [
      ['approvals.pending', 'Approvals waiting'],
      ['crew.onboard', 'On board'],
      ['relief.overdue', 'Relief overdue'],
      ['docs.expiredOnboard', 'Expired documents on board', 'Compliance breach'],
      ['appraisals.due', 'Appraisals due'],
      ['incidents.openCrew', 'Open crew incidents'],
    ],
    actions: ['approval.contract', 'approval.signOn', 'doc.expiredOnboard', 'appraisal.review'],
    sections: [['vessels.manningGaps', 'Vessels with manning gaps']],
  },
  'crewing-manager': {
    title: 'Crewing Manager',
    scope: 'department',
    stats: [
      ['manning.percent', 'Manning level', '% of required positions filled'],
      ['vacancies.open', 'Open vacancies'],
      ['approvals.pending', 'Approvals waiting'],
      ['relief.overdue', 'Relief overdue'],
      ['retention.12m', 'Retention, 12 months'],
      ['crewCost.mtdVsBudget', 'Crew cost vs budget', 'Month to date'],
    ],
    actions: ['approval.contract', 'approval.wageChange', 'escalation.crewing'],
    sections: [
      ['vessels.manningGaps', 'Vessels with manning gaps'],
      ['crewChanges.next30d', 'Crew changes, next 30 days'],
    ],
  },
  'hr-director': {
    title: 'HR Director',
    scope: 'company',
    stats: [
      ['headcount.sea', 'Seafarers'],
      ['headcount.shore', 'Shore staff'],
      ['vacancies.open', 'Open vacancies'],
      ['retention.12m', 'Retention, 12 months'],
      ['leave.pendingApproval', 'Leave to approve'],
      ['training.compliancePercent', 'Training compliance'],
    ],
    actions: ['approval.leave', 'escalation.hr', 'policy.review'],
    sections: [['departments.headcount', 'Headcount by department']],
  },
  'fleet-director': {
    title: 'Fleet Director',
    scope: 'company',
    stats: [
      ['vessels.inOperation', 'Vessels in operation'],
      ['vessels.offHire', 'Off-hire'],
      ['manning.percent', 'Manning level'],
      ['pms.criticalOverdue', 'Critical maintenance overdue'],
      ['psc.openDeficiencies', 'Open PSC deficiencies'],
      ['opex.ytdVariance', 'OPEX vs budget', 'Year to date'],
    ],
    actions: ['escalation.fleet', 'approval.capex'],
    sections: [['vessels.status', 'Fleet status']],
  },
  'md-director': {
    title: 'Managing Director',
    scope: 'company',
    stats: [
      ['vessels.inOperation', 'Vessels in operation'],
      ['incidents.openHighRisk', 'High-risk incidents open'],
      ['psc.detentions12m', 'Detentions, 12 months'],
      ['manning.percent', 'Manning level'],
      ['opex.ytdVariance', 'OPEX vs budget', 'Year to date'],
      ['approvals.pending', 'Approvals waiting'],
    ],
    actions: ['escalation.md', 'approval.capex'],
    sections: [['departments.summary', 'Department summary']],
  },

  // ---------------- QHSE ----------------
  'qhse-manager': {
    title: 'QHSE Manager',
    scope: 'department',
    stats: [
      ['incidents.open', 'Open incidents'],
      ['capa.overdue', 'Corrective actions overdue'],
      ['audits.due30d', 'Audits due in 30 days'],
      ['psc.openDeficiencies', 'Open PSC deficiencies'],
      ['nearMiss.thisMonth', 'Near misses this month'],
      ['certs.vesselExpiring60d', 'Vessel certificates expiring'],
    ],
    actions: ['capa.overdue', 'incident.review', 'audit.schedule'],
    sections: [['incidents.recent', 'Recent incidents']],
  },
  dpa: {
    title: 'DPA',
    scope: 'company',
    stats: [
      ['incidents.openHighRisk', 'High-risk incidents open'],
      ['nc.overdue', 'Non-conformities overdue'],
      ['audits.ismDue60d', 'ISM audits due', 'Next 60 days'],
      ['masterReview.pending', "Master's reviews to answer"],
      ['psc.detentions12m', 'Detentions, 12 months'],
    ],
    actions: ['incident.highRisk', 'masterReview.reply', 'nc.overdue'],
    sections: [['nc.openList', 'Open non-conformities']],
  },
  'safety-manager': {
    title: 'Safety Manager',
    scope: 'department',
    stats: [
      ['incidents.open', 'Open incidents'],
      ['capa.overdue', 'Corrective actions overdue'],
      ['nearMiss.thisMonth', 'Near misses this month'],
      ['drills.overdue', 'Drills overdue'],
      ['ltif.12m', 'LTIF, 12 months'],
    ],
    actions: ['incident.review', 'capa.overdue'],
    sections: [['incidents.recent', 'Recent incidents']],
  },
  'safety-supt': {
    title: 'Safety Superintendent',
    scope: 'assigned',
    stats: [
      ['incidents.open', 'Open incidents'],
      ['capa.overdue', 'Corrective actions overdue'],
      ['drills.overdue', 'Drills overdue'],
      ['inspections.due30d', 'Inspections due in 30 days'],
    ],
    actions: ['incident.investigate', 'capa.overdue', 'inspection.schedule'],
    sections: [['incidents.recent', 'Recent incidents']],
  },
  'safety-asst': {
    title: 'Safety Assistant',
    scope: 'assigned',
    stats: [
      ['reports.toLog', 'Reports to log'],
      ['capa.dueThisWeek', 'Corrective actions due this week'],
      ['drills.reportsMissing', 'Drill reports missing'],
    ],
    actions: ['report.log', 'capa.followUp'],
    sections: [['reports.recent', 'Recently received reports']],
  },
  'fleet-safety-officer': {
    title: 'Fleet Safety Officer',
    scope: 'assigned',
    stats: [
      ['incidents.open', 'Open incidents'],
      ['nearMiss.thisMonth', 'Near misses this month'],
      ['drills.overdue', 'Drills overdue'],
      ['ppe.nonConformities', 'Safety equipment findings open'],
    ],
    actions: ['incident.investigate', 'drill.overdue'],
    sections: [['vessels.safetyStatus', 'Safety status by vessel']],
  },
  'env-compliance-officer': {
    title: 'Environmental Compliance Officer',
    scope: 'assigned',
    stats: [
      ['marpol.recordsPending', 'MARPOL records to review'],
      ['emissions.reportsDue', 'Emission reports due'],
      ['bwm.nonConformities', 'Ballast water findings open'],
      ['env.incidentsOpen', 'Environmental incidents open'],
    ],
    actions: ['marpol.review', 'emissions.submit'],
    sections: [['emissions.byVessel', 'Emissions by vessel']],
  },
  'psc-coordinator': {
    title: 'PSC Coordinator',
    scope: 'department',
    stats: [
      ['psc.expected30d', 'PSC inspections likely', 'Next 30 days, by port and target factor'],
      ['psc.openDeficiencies', 'Open deficiencies'],
      ['psc.detentions12m', 'Detentions, 12 months'],
      ['psc.preArrivalPending', 'Pre-arrival checklists missing'],
    ],
    actions: ['psc.deficiencyClose', 'psc.preArrival'],
    sections: [['psc.upcomingPorts', 'Upcoming port calls']],
  },
  'vetting-coordinator': {
    title: 'Vetting Coordinator',
    scope: 'department',
    stats: [
      ['vetting.inspectionsDue60d', 'SIRE/CDI inspections due', 'Next 60 days'],
      ['vetting.openObservations', 'Open observations'],
      ['vetting.approvalsExpiring', 'Oil major approvals expiring'],
    ],
    actions: ['vetting.observationReply', 'vetting.schedule'],
    sections: [['vetting.byVessel', 'Vetting status by vessel']],
  },

  // ---------------- Technical ----------------
  'tech-superintendent': {
    title: 'Technical Superintendent',
    scope: 'assigned',
    stats: [
      ['pms.overdue', 'Maintenance overdue'],
      ['defects.open', 'Open defects'],
      ['defects.critical', 'Critical defects'],
      ['requisitions.toApprove', 'Requisitions to approve'],
      ['class.itemsDue60d', 'Class items due', 'Next 60 days'],
      ['opex.mtdVariance', 'OPEX vs budget', 'Month to date'],
    ],
    actions: ['defect.critical', 'requisition.approve', 'class.due'],
    sections: [['defects.openList', 'Open defects']],
  },
  'port-engineer': {
    title: 'Port Engineer',
    scope: 'assigned',
    stats: [
      ['portCalls.next14d', 'Port calls, next 14 days'],
      ['repairs.open', 'Repair jobs open'],
      ['spares.pendingDelivery', 'Spares awaiting delivery'],
      ['serviceEngineers.booked', 'Service engineers booked'],
    ],
    actions: ['repair.schedule', 'spares.deliver'],
    sections: [['portCalls.list', 'Upcoming port calls']],
  },
  'marine-superintendent': {
    title: 'Marine Superintendent',
    scope: 'assigned',
    stats: [
      ['inspections.due30d', 'Inspections due in 30 days'],
      ['navAudit.openFindings', 'Navigation audit findings open'],
      ['incidents.openMarine', 'Marine incidents open'],
      ['cargo.claimsOpen', 'Cargo claims open'],
    ],
    actions: ['inspection.schedule', 'finding.close'],
    sections: [['inspections.upcoming', 'Upcoming inspections']],
  },
  'port-captain': {
    title: 'Port Captain',
    scope: 'assigned',
    stats: [
      ['portCalls.next14d', 'Port calls, next 14 days'],
      ['agents.unconfirmed', 'Agents not confirmed'],
      ['psc.expected30d', 'PSC inspections likely'],
      ['delays.open', 'Open delays'],
    ],
    actions: ['agent.confirm', 'portCall.prepare'],
    sections: [['portCalls.list', 'Upcoming port calls']],
  },
  'ops-manager': {
    title: 'Operations Manager',
    scope: 'department',
    stats: [
      ['vessels.atSea', 'At sea'],
      ['vessels.inPort', 'In port'],
      ['delays.open', 'Open delays'],
      ['voyageInstructions.pending', 'Voyage instructions to issue'],
      ['bunkers.lowRob', 'Low bunkers', 'Below safe ROB'],
    ],
    actions: ['voyage.instruct', 'delay.resolve', 'bunker.order'],
    sections: [['vessels.positions', 'Vessel positions']],
  },
  'tech-director': {
    title: 'Technical Director',
    scope: 'company',
    stats: [
      ['pms.compliancePercent', 'Maintenance on time'],
      ['defects.critical', 'Critical defects'],
      ['class.conditionsOpen', 'Class conditions open'],
      ['drydocks.next6m', 'Dry-docks, next 6 months'],
      ['opex.ytdVariance', 'OPEX vs budget', 'Year to date'],
      ['approvals.pending', 'Approvals waiting'],
    ],
    actions: ['approval.capex', 'defect.critical', 'escalation.technical'],
    sections: [['vessels.technicalStatus', 'Technical status by vessel']],
  },

  // ---------------- On board ----------------
  // Not a backend role: ship staff sign in with their rank role (see SHIP_RANK_ROLES).
  ship: {
    title: 'Ship staff',
    scope: 'vessel',
    stats: [
      ['crew.onboard', 'Crew on board'],
      ['restHours.nonConformities7d', 'Rest-hour breaches', 'Last 7 days'],
      ['docs.expiringOnboard60d', 'Crew documents expiring', 'Next 60 days'],
      ['pms.overdue', 'Maintenance overdue'],
      ['crewChange.next', 'Next crew change'],
      ['reports.dueToOffice', 'Reports due to office'],
    ],
    actions: ['restHours.breach', 'report.submit', 'doc.expiring'],
    sections: [['crew.onboardList', 'Crew on board']],
  },
  // Junior ranks see their own records, not the whole ship's.
  'ship-crew': {
    title: 'Ship crew',
    scope: 'vessel',
    stats: [
      ['me.contractEnd', 'Contract ends'],
      ['me.docsExpiring60d', 'My documents expiring', 'Next 60 days'],
      ['me.restHoursBreaches7d', 'My rest-hour breaches', 'Last 7 days'],
      ['me.tasksOpen', 'My open tasks'],
    ],
    actions: ['doc.expiring', 'task.assigned', 'restHours.record'],
    sections: [['me.documents', 'My documents']],
  },
};

export const SCOPES = {
  vessel: 'The one ship the user is on',
  assigned: "Vessels the user owns or covers today, plus their team's vessels for a team lead",
  department: 'Fleet-wide within the company',
  company: 'Fleet-wide within the company',
};

// Rank roles that sign in on board (backend department VSL, own_vessel scope).
// Heads of department see the ship dashboard; other ranks see only their own records.
export const SHIP_SENIOR_RANKS = ['master', 'chief-officer', 'chief-engineer', 'second-engineer'];
export const SHIP_CREW_RANKS = [
  'second-officer', 'third-officer', 'third-engineer', 'eto', 'bosun', 'ab-os', 'oiler-wiper', 'cook-steward',
];
export const SHIP_RANK_ROLES = [...SHIP_SENIOR_RANKS, ...SHIP_CREW_RANKS];

export function getRoleDashboard(roleId) {
  if (SHIP_SENIOR_RANKS.includes(roleId)) return ROLE_DASHBOARDS.ship;
  if (SHIP_CREW_RANKS.includes(roleId)) return ROLE_DASHBOARDS['ship-crew'];
  return ROLE_DASHBOARDS[roleId] || null;
}
