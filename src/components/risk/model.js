/**
 * Turns the workspace sent by the server into the shape the screens read.
 *
 * WHY: screens need the same derived facts (risk scores, indicator colours, what
 * is waiting on me, records by id). Working them out once per load keeps the
 * screens free of calculations and stops two screens from disagreeing.
 */
import {
  indicatorLevel,
  isOpen,
  isWaitingOn,
  isScreeningDue,
  moneyPicture,
  withLivePosition,
} from './rules';
import { RISK_MANAGER } from './roles';

const byId = (list) => new Map(list.map((item) => [item.id, item]));

export function buildModel(workspace) {
  const { me, records, missing = [] } = workspace;
  const has = (name) => !missing.includes(name);
  const ofWorkflow = (id) => records.filter((record) => record.workflow === id);

  const indicators = workspace.indicators.map((item) => ({ ...item, level: indicatorLevel(item) }));
  const actions = ofWorkflow('WF-RTA');
  const risks = workspace.risks
    .map((risk) => withLivePosition(risk, indicators, actions))
    .sort((a, b) => b.score - a.score);

  const recordsById = byId(records);
  const risksById = byId(risks);
  const ownersByKey = new Map(workspace.riskOwners.map((owner) => [owner.key, owner]));
  const openActions = actions.filter(isOpen);

  return {
    ...workspace,
    indicators,
    risks,
    actions,
    money: moneyPicture(workspace.money, workspace.lossEvents),
    /** Only the Risk & Compliance Manager assigns work. */
    canAssignTasks: me.role === RISK_MANAGER,
    waitingOnMe: records
      .filter((record) => isWaitingOn(record, me))
      .sort((a, b) => new Date(a.dueAt || 0) - new Date(b.dueAt || 0)),
    // Step 1 is the only step that sits with the risk owner.
    actionsWithOwners: openActions
      .filter((action) => action.step === 1)
      .sort((a, b) => (a.data.dueDate || '').localeCompare(b.data.dueDate || '')),
    redWithoutAction: indicators.filter(
      (item) => item.level === 'red' && !openActions.some((action) => action.data.indicatorId === item.id)
    ),
    vendorsDue: workspace.vendors.filter(isScreeningDue),
    bankChanges: ofWorkflow('WF-SDU').filter((record) => /Bank/.test(record.data.documentType || '')),
    lastSnapshot: workspace.snapshots[0] || null,

    /** False for data the server cannot give yet. Screens say so instead of showing an empty list. */
    has,
    /** A figure, or a dash when the data behind it is missing: unknown is not zero. */
    figure: (name, value) => (has(name) ? value : '—'),
    /** An indicator that never had a value has no history to base a limit on, unless no indicator has one yet. */
    canProposeLimit: (indicator) => indicator.level !== 'none' || !has('indicatorValues'),

    ofWorkflow,
    findRecord: (id) => recordsById.get(id),
    findRisk: (id) => risksById.get(id),
    findIndicator: (id) => indicators.find((item) => item.id === id),
    findVendor: (id) => workspace.vendors.find((vendor) => vendor.id === id),
    ownerOfRisk: (key) => ownersByKey.get(key) || { key, name: key || '—', label: key || '—' },
    lastCheckOf: (source) => workspace.dataChecks.find((check) => check.source === source),
    isMine: (record) => isWaitingOn(record, me),
    notesOn: (key) => workspace.notes[key] || [],
  };
}
