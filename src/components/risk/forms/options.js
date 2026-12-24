/**
 * Choices shared by several forms. Values are ids, labels are for people, so a
 * renamed risk or vendor never breaks a saved record.
 */
import { formatDate, formatIndicator, formatMonth, isPast, LEVEL_LABEL, riskLevel } from '../rules';

export const riskOptions = ({ model }) =>
  model.risks.map((risk) => ({
    value: risk.id,
    label: `${risk.id} — ${risk.title} (${riskLevel(risk.score).label} ${risk.score})`,
  }));

/** Only indicators that need attention can trigger a treatment action. */
export const troubledIndicatorOptions = ({ model }) =>
  model.indicators
    .filter((item) => item.level !== 'green')
    .map((item) => ({
      value: item.id,
      label: `${item.id} — ${item.name}: ${formatIndicator(item)} (${LEVEL_LABEL[item.level]})`,
    }));

export const measuredIndicatorOptions = ({ model }) =>
  model.indicators
    .filter(model.canProposeLimit)
    .map((item) => ({
      value: item.id,
      label: `${item.id} — ${item.name} (now ${formatIndicator(item)}; amber ${item.amber ?? '—'} / red ${item.red})`,
    }));

const MANAGING_DIRECTOR = ['MD', 'md-director'];

/** The Managing Director approves acceptance of risks but does not carry out actions. */
export const riskOwnerOptions = ({ model }) =>
  model.riskOwners.filter((owner) => !MANAGING_DIRECTOR.includes(owner.key)).map((owner) => ({ value: owner.key, label: owner.label }));

export const allOwnerOptions = ({ model }) => model.riskOwners.map((owner) => owner.label);

export const vendorOptions = ({ model }) =>
  model.vendors.map((vendor) => ({ value: vendor.id, label: `${vendor.id} — ${vendor.name} (${vendor.status})` }));

export const actionWithOwnerOptions = ({ model }) =>
  model.actionsWithOwners.map((action) => ({
    value: action.id,
    label: `${action.id} — ${model.ownerOfRisk(action.data.ownerKey).name} — due ${formatDate(action.data.dueDate)}${
      isPast(action.data.dueDate) ? ' (OVERDUE)' : ''
    }`,
  }));

export const DATA_SOURCES = [
  'Purchasing (P1–P10, P4S)',
  'Warehouse (W1–W5)',
  'Supplier Portal (V1)',
  'QHSE (9 portals)',
  'Crewing (5 portals)',
  'Vessel portals',
  'PMS',
  'Technical',
  'Operations',
];

const REPORT_PERIODS = ['This month', 'Quarter to date', 'Year to date'];

/** The server files reports by calendar month; the sample keeps the periods of the prototype. */
export function reportPeriodOptions({ model }) {
  if (!model.isLive) return REPORT_PERIODS;
  const today = new Date();
  return [0, 1, 2].map((monthsAgo) => {
    const month = new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1);
    const value = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
    return { value, label: formatMonth(value) };
  });
}
export const RISK_SCALE = ['1', '2', '3', '4', '5'];

/* Fields that appear in the same form for every workflow. */
export const reason = (label, ...actions) => ({ name: 'reason', label, type: 'textarea', requiredFor: actions });
export const readOnly = (label, value) => ({ name: `shown:${label}`, label, type: 'readonly', value });
