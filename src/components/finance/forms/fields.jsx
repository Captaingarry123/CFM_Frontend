/**
 * Fields that several finance forms share, so the same question is asked in the
 * same words everywhere. See ../../risk/forms/riskForms.js for how a form is described.
 */
import { readOnly, reason } from '../../risk/forms/options';
import { formatMoney, formatMonth } from '../../risk/rules';
import { periodAt } from '../rules';

export {
  amount, calculation, checklist, choice, date, document, longText, optional, shown, shownDate, text,
} from '../../risk/forms/fields';

/* ---------- choices ---------- */

/** The vessels of the reader's own fleet groups. */
export const vesselOptions = ({ model }) => model.vessels.map((name) => ({ value: name, label: name }));
export const accountOptions = ({ model }) => model.openAccounts.map(({ id, name }) => ({ value: id, label: name }));

const PERIODS_OFFERED = [-1, 0, 1, 2]; // last month to two months ahead
export const periodOptions = () => PERIODS_OFFERED.map(periodAt).map((period) => ({ value: period, label: formatMonth(period) }));

/* ---------- read-only details of the record ---------- */

export const shownMoney = (label, name) => readOnly(label, ({ record }) => formatMoney(record.data[name]));
export const shownAccount = (label, name) =>
  readOnly(label, ({ model, record }) => record.data[name] && model.accountName(record.data[name]));
export const vesselAndOwner = readOnly('Vessel / owner', ({ record }) => `${record.vessel} · ${record.data.owner}`);
export const vesselAndPeriod = readOnly('Vessel / period', ({ record }) => `${record.vessel} · ${formatMonth(record.data.period)}`);
export const shownPeriod = readOnly('Period', ({ record }) => formatMonth(record.data.period));

/* ---------- decisions ---------- */

export const returnReason = reason('Reason (return)', 'return');
export const decisionReason = reason('Reason (return / reject)', 'return', 'reject');

/** The person before, a refusal if this step may refuse, and the step itself. */
export function decide({ returnTo, reject = false, label }) {
  return [
    ...(returnTo ? [{ id: 'return', label: `Return to ${returnTo}` }] : []),
    ...(reject ? [{ id: 'reject', label: 'Reject' }] : []),
    { id: 'submit', label, primary: true },
  ];
}
