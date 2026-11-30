import { create } from 'zustand'
import { demoData } from '../mocks/demoData'
import { observationSeed } from '../mocks/observationSeed'
import { roleLabels, workflows } from '../constants/workflows'
import { cellText } from '../../components/DataTable/cellText'
import { useRequestStore, getRequestRecord } from './requestService'
import { escalationOwner, escalationRecords, escalationForms } from './escalationWorkflow'
import { useIncidentStore, incidentRole } from './incidentService'
import { useNearMissStore } from './nearMissService'
import { useRiskStore } from './riskService'
import { useInspectionStore, inspectionOwner } from './inspectionService'
import { useCapaStore, capaOwnerLabel } from './capaService'
import { useDrillStore } from './drillService'
import { useTrainingStore } from './trainingService'
import { useMeetingStore } from './meetingService'
import { useTaskStore, taskForms, taskOwner } from './taskService'
import { spendOwner, spendRecords, useSpendStore } from './spendService'

const roleName = (role) => roleLabels[role] || role || '—'
const portalRoles = new Set(['SA', 'FSO', 'SUPT', 'SM', 'QM', 'VC', 'PSC', 'ENV', 'DPA',
  'VSO', 'CREW', 'MASTER', 'CO', '2O', '3O', 'BSN', 'ABOS', 'CE', '2E', '3E', 'ETO', 'OW', 'CCK'])
const closedStatuses = new Set(['Closed', 'Rejected', 'Withdrawn'])
const stepForms = {
  'WF-INC': { 1: 'f-inc-classify' }, 'WF-NM': { 2: 'f-nm-classify' }, 'WF-RA': { 2: 'f-ra-check' },
  'WF-INSP': { 1: 'f-insp', 2: 'f-insp' }, 'WF-CAPA': { 3: 'f-capa-verify' },
  'WF-DRILL': { 4: 'f-drill-eval' }, 'WF-TBT': { 4: 'f-tbt-review' }, 'WF-MTG': { 1: 'f-mtg-review' },
  'WF-TSK': taskForms, 'WF-ESC': escalationForms, 'WF-BUD': { 6: 'f-bud-receipt' },
}
const workflowForPrefix = { SB: 'WF-BUL', ALC: 'WF-ALC', BTU: 'WF-BTU', FRL: 'WF-FRL', AUD: 'WF-AUD',
  NCR: 'WF-NCR', NCRR: 'WF-NCRR', VET: 'WF-VET', PSC: 'WF-PSC', EMR: 'WF-EMR', MRB: 'WF-MRB',
  DOC: 'WF-DOC', MR: 'WF-MR', BUD: 'WF-BUD', CLM: 'WF-CLM' }
const roleForName = (name) => Object.keys(roleLabels).find((role) => roleLabels[role] === name)
const [waitingSeed, personalSeed, teamSeed, externalSeed, completedSeed] = demoData.tables['s-inbox']
const snapshots = new Map()
for (const rows of [personalSeed, waitingSeed, teamSeed, externalSeed, completedSeed]) {
  for (const row of rows) snapshots.set(row.ref, { ...snapshots.get(row.ref), ...row })
}

function snapshotRecord(row) {
  const wf = workflowForPrefix[row.ref.split('-')[0]];
  const workflow = workflows[wf];
  const ownerLabel = row.waiting?.[0]?.text || row.with?.[0]?.text;
  const owner = roleForName(ownerLabel);
  const stepNumber = /Step (\d+)\//.exec(cellText(row.status || row.now));
  const inferred = workflow?.steps.findIndex((step) => step[1] === row.waiting?.[1]?.text);
  const step = stepNumber ? Number(stepNumber[1]) - 1 : inferred >= 0 ? inferred : undefined;
  return {
    id: row.ref, title: row.record, vessel: row.vessel || '—', wf, step, owner, ownerLabel,
    status: completedSeed.some(({ ref }) => ref === row.ref) ? 'Closed' : 'In Progress',
    personal: personalSeed.some(({ ref }) => ref === row.ref),
    known: false, snapshot: row, history: [],
  };
}
const sampleRecords = [...snapshots.values()].map(snapshotRecord);
const sampleIds = new Set(sampleRecords.map(({ id }) => id));
const sampleClosedCount = Number(demoData.kpis['s-inbox'][3].value);

function project(record, wf, owner, ownerLabel) {
  const history = record.history || [];
  const open = !closedStatuses.has(record.status);
  return {
    ...record, wf, owner: open ? owner || workflows[wf]?.steps[record.step]?.[0] : null, ownerLabel: open ? ownerLabel : null,
    known: true, history, personal: record.by === 'FSO' || history.some(({ role }) => role === 'FSO'),
  };
}

const demoKey = 'dexcentral-fso-inbox-simulation-v1';
function readSimulation() {
  try { return JSON.parse(localStorage.getItem(demoKey) || '{}') || {}; } catch { return {}; }
}
export const useInboxDemoStore = create((set, get) => ({
  changes: readSimulation(),
  simulate: (record) => {
    if (!canSimulateInboxRecord(record)) throw new Error('This record is unavailable for simulation.');
    const workflow = workflows[record.wf];
    let next = record.step + 1;
    while (workflow.steps[next]?.[0] === 'SYS' || (record.wf === 'WF-ESC' && record.auto && next === 3)) next++;
    const done = next >= workflow.steps.length;
    const rawOwner = workflow.steps[next]?.[0];
    const owner = rawOwner === 'REQUESTER' ? record.by : rawOwner === 'RAISER' ? record.raiser
      : rawOwner === 'ESCTO' ? record.recipient : rawOwner;
    const event = {
      role: record.owner, action: `(demo) ${workflow.steps[record.step][1].split(' — ')[0]} — completed`,
      date: new Date().toLocaleString('en-GB'),
    };
    const update = {
      step: Math.min(next, workflow.steps.length - 1), owner: done ? null : owner, ownerLabel: null,
      status: done ? 'Closed' : 'In Progress', simulated: true,
      events: [...(record.events || []), event], baseline: record.baseline || `${record.step}:${record.status}:${record.owner}`,
    };
    const changes = { ...get().changes, [record.id]: update };
    localStorage.setItem(demoKey, JSON.stringify(changes));
    set({ changes });
    return update;
  },
  reset: () => {
    localStorage.removeItem(demoKey);
    set({ changes: {} });
  },
}));

export const canSimulateInboxRecord = (record) => Boolean(
  record.owner && !portalRoles.has(record.owner) && !closedStatuses.has(record.status) && workflows[record.wf]?.steps[record.step],
);

export function useInboxRecords({ includeSimulation = true } = {}) {
  const request = useRequestStore();
  const incidents = useIncidentStore((state) => state.records);
  const nearMisses = useNearMissStore((state) => state.records);
  const risks = useRiskStore((state) => state.records);
  const inspections = useInspectionStore((state) => state.records);
  const capas = useCapaStore((state) => state.records);
  const drills = useDrillStore((state) => state.records);
  const training = useTrainingStore((state) => state.records);
  const meetings = useMeetingStore((state) => state.records);
  const tasks = useTaskStore((state) => state.records);
  const spend = useSpendStore((state) => state.saved);
  const changes = useInboxDemoStore((state) => includeSimulation ? state.changes : null);
  const live = [
    ...incidents.map((r) => project(r, 'WF-INC', incidentRole(r))),
    ...nearMisses.map((r) => project(r, 'WF-NM')),
    ...risks.map((r) => project(r, 'WF-RA')),
    ...inspections.map((r) => project(r, 'WF-INSP', inspectionOwner(r))),
    ...capas.map((r) => project(r, 'WF-CAPA', roleForName(capaOwnerLabel(r)), capaOwnerLabel(r))),
    ...drills.map((r) => project(r, 'WF-DRILL')),
    ...training.map((r) => project(r, 'WF-TBT')),
    ...meetings.map((r) => project(r, 'WF-MTG')),
    ...tasks.map((r) => project(r, 'WF-TSK', taskOwner(r))),
    project(observationSeed, 'WF-OBS'),
    ...escalationRecords(request.escalations).map((r) => project({
      ...r, title: r.values.subj, vessel: r.values.vessel, by: r.auto ? 'SYS' : r.raiser,
    }, 'WF-ESC', escalationOwner(r))),
    ...[...request.submitted, ...request.ncrRequests, ...request.documentChanges,
      ...['SB-2026-014', 'SB-2026-015', 'NCRR-2026-008'].map(getRequestRecord).filter(Boolean)]
      .map((r) => project({ ...r, title: r.values.title || r.values.desc, vessel: r.vessel || r.values.vessel || r.values.ves || 'All' },
        workflowForPrefix[r.id.split('-')[0]])),
    ...spendRecords(spend).filter((r) => sampleIds.has(r.id) || spend.some(({ id }) => id === r.id))
      .map((r) => project({ ...r, step: r.idx, history: r.hist.map(([role, action, date]) => ({ role, action, date })) }, r.wf, spendOwner(r))),
  ];
  const byId = new Map([...sampleRecords, ...live.filter(({ status }) => status !== 'Draft')].map((r) => [r.id, r]));
  return [...byId.values()].map((record) => {
    const update = changes?.[record.id];
    if (!update || update.baseline !== `${record.step}:${record.status}:${record.owner}`) return record;
    return { ...record, ...update, history: [...record.history, ...update.events] };
  });
}

export function inboxSections(records) {
  const open = records.filter(({ status }) => !closedStatuses.has(status));
  const waiting = open.filter(({ owner }) => owner === 'FSO');
  const team = open.filter(({ owner }) => owner !== 'FSO' && portalRoles.has(owner));
  const external = open.filter(({ owner }) => owner && !portalRoles.has(owner));
  const personal = open.filter(({ owner, personal }) => owner !== 'FSO' && personal);
  const completed = records.filter(({ status, personal }) => closedStatuses.has(status) && personal);
  const newClosed = records.filter((record) => closedStatuses.has(record.status) &&
    !completedSeed.some(({ ref }) => ref === record.id)).length;
  return { waiting, personal, team, external, completed, closedCount: sampleClosedCount + newClosed };
}

export function inboxAction(record) {
  return record.known && !record.simulated && record.owner === 'FSO' ? stepForms[record.wf]?.[record.step] : undefined;
}

export { roleName };
