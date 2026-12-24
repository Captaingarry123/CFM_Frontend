/**
 * Fields that several finance forms share, so the same question is asked in the
 * same words everywhere. See ../../risk/forms/riskForms.js for how a form is described.
 */
import React from 'react';
import { FieldList } from '../../risk/parts';
import { readOnly, reason } from '../../risk/forms/options';
import { formatDate, formatMoney, formatMonth } from '../../risk/rules';
import { periodAt } from '../rules';

/* ---------- choices ---------- */

/** The vessels of the reader's own fleet groups. */
export const vesselOptions = ({ model }) => model.vessels.map((name) => ({ value: name, label: name }));
export const accountOptions = ({ model }) => model.openAccounts.map(({ id, name }) => ({ value: id, label: name }));

const PERIODS_OFFERED = [-1, 0, 1, 2]; // last month to two months ahead
export const periodOptions = () => PERIODS_OFFERED.map(periodAt).map((period) => ({ value: period, label: formatMonth(period) }));

/* ---------- fields ---------- */

export const text = (name, label, extra) => ({ name, label, type: 'text', required: true, ...extra });
export const amount = (name, label, extra) => ({ name, label, type: 'number', required: true, ...extra });
export const date = (name, label, extra) => ({ name, label, type: 'date', required: true, ...extra });
export const longText = (name, label, extra) => ({ name, label, type: 'textarea', required: true, ...extra });
export const choice = (name, label, options, extra) => ({ name, label, type: 'select', options, required: true, ...extra });
/** Every step keeps its documents under one name, so they all reach the record's document list. */
export const document = (label, extra) => ({ name: 'evidence', label, type: 'files', required: true, ...extra });
export const optional = { required: false };

/**
 * A list where every point must be ticked. Each step needs its own `name`: a form
 * shows earlier answers again, and nobody should find another person's ticks.
 */
export const checklist = (name, options) => ({ name, label: 'Checks', type: 'checks', options, required: true, allRequired: true });

/** What the content of a form is worked out from while somebody is typing. */
export const calculation = (label, rowsOf) => ({
  type: 'content',
  name: `calculated:${label}`,
  label,
  render: (context, values) => <FieldList fields={rowsOf(context, values)} />,
});

/* ---------- read-only details of the record ---------- */

export const shown = (label, name) => readOnly(label, ({ record }) => record.data[name]);
export const shownMoney = (label, name) => readOnly(label, ({ record }) => formatMoney(record.data[name]));
export const shownDate = (label, name) => readOnly(label, ({ record }) => formatDate(record.data[name]));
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
