/**
 * Turns the finance workspace sent by the server into the shape the screens read.
 * It has the same names as the risk model, because the shared windows and screens
 * (inbox, tasks, vendors, gifts) read both.
 */
import { indicatorLevel, isWaitingOn } from '../risk/rules';
import { isOpenAccount } from './rules';

const byId = (list) => new Map(list.map((item) => [item.id, item]));

/**
 * What the server sends (see financeApi.js):
 *   me, people, assignees, escalationTargets, approvalRules
 *   records         only what this person may see
 *   fleet           [{ vessel, fleetGroup, owner, managementFee, openOrders }], openOrders in USD
 *   accounts, movements, pettyCash, indicators, vendors
 *   vesselCash      [{ vessel, balance, countedOn }], the cash each Master holds, in USD
 *   missing         names of data that is not connected yet
 */
export function buildFinanceModel(workspace) {
  const { me, records, fleet, missing = [] } = workspace;
  const recordsById = byId(records);
  const accountsById = byId(workspace.accounts);
  const has = (name) => !missing.includes(name);

  // Most positions work for every fleet group; a vessel accountant for some of them.
  const myFleet = fleet.filter(({ fleetGroup }) => me.fleetGroups.includes(fleetGroup));

  return {
    ...workspace,
    myFleet,
    vessels: myFleet.map(({ vessel }) => vessel),
    openAccounts: workspace.accounts.filter(isOpenAccount),
    indicators: workspace.indicators.map((item) => ({ ...item, level: indicatorLevel(item) })),
    waitingOnMe: records
      .filter((record) => isWaitingOn(record, me))
      .sort((a, b) => new Date(a.dueAt || 0) - new Date(b.dueAt || 0)),
    vesselCash: (workspace.vesselCash || []).filter(({ vessel }) => myFleet.some((item) => item.vessel === vessel)),
    canAssignTasks: workspace.assignees.length > 0,

    has,
    figure: (name, value) => (has(name) ? value : '—'),
    ofWorkflow: (id) => records.filter((record) => record.workflow === id),
    findRecord: (id) => recordsById.get(id),
    findAccount: (id) => accountsById.get(id),
    accountName: (id) => accountsById.get(id)?.name || id,
    findVessel: (name) => fleet.find(({ vessel }) => vessel === name),
    vesselAccount: (name) => workspace.accounts.find((account) => account.vessel === name && isOpenAccount(account)),
    cashOnBoard: (name) => (workspace.vesselCash || []).find(({ vessel }) => vessel === name)?.balance,
    approvedCashAccount: (vessel, period) =>
      records.find(
        (record) => record.workflow === 'WF-MCA' && record.status === 'Closed' && record.vessel === vessel && record.data.period === period
      ),
    findVendor: (id) => workspace.vendors.find((vendor) => vendor.id === id),
    isMine: (record) => isWaitingOn(record, me),

    // Finance has no risk register or notes; the shared windows ask for them.
    findRisk: () => undefined,
    findIndicator: () => undefined,
    ownerOfRisk: (key) => ({ key, name: key, label: key }),
    notesOn: () => [],
  };
}
