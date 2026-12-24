/**
 * First screen of every finance position, in the standard dashboard layout: how
 * Finance stands today, what waits on me, and what I start most often.
 */
import React from 'react';
import { DashboardPage, DashboardSection } from '../../../ui';
import { Button, ButtonRow, RecordTable } from '../../risk/parts';
import { textColumn } from '../../risk/recordColumns';
import { roleLabel } from '../../risk/roles';
import { formatIndicator, formatMoney, isOverdue, LEVEL_LABEL, stepLabel, timeLeft } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { stepFormOf } from '../forms';
import {
  ACCOUNTS_ASSISTANT, BUDGET_ANALYST, FINANCIAL_CONTROLLER, OWNERS_ACCOUNTS, TREASURY, VESSEL_ACCOUNTANT,
} from '../roles';
import { amountOf, formatAmount, isBelowMinimum, sumOf, usdBalance } from '../rules';

/** What each position starts most often. The others only receive work. */
const SHORTCUTS = {
  [FINANCIAL_CONTROLLER]: [{ form: 'month-end', label: 'Month-end' }],
  [VESSEL_ACCOUNTANT]: [
    { form: 'cash-call', label: 'Prepare cash call' },
    { form: 'owner-report', label: "Owners' report" },
    { form: 'cash-to-master', label: 'Cash to Master' },
  ],
  [TREASURY]: [{ form: 'transfer', label: 'Transfer funds' }],
  [OWNERS_ACCOUNTS]: [{ form: 'owner-invoice', label: 'Raise owner invoice' }],
  [BUDGET_ANALYST]: [{ form: 'budget-pack', label: 'Budget pack' }],
  [ACCOUNTS_ASSISTANT]: [
    { form: 'expense-claim', label: 'Register claim' },
    { form: 'petty-cash', label: 'Petty cash top-up' },
  ],
};

const INDICATOR_COLUMNS = [
  { key: 'name', label: 'Indicator' },
  textColumn('value', 'Value', formatIndicator),
  textColumn('level', 'Status', ({ level }) => LEVEL_LABEL[level]),
];

const describe = (record) =>
  [record.id, record.title, amountOf(record) !== null && formatAmount(record)].filter(Boolean).join(' · ');

/** `screenIds` are the screens of this portal; a number is only a shortcut to a screen the reader has. */
export default function FinanceDashboard({ goTo, screenIds }) {
  const { model, openForm, openRecord } = useWorkspace();
  const { me, waitingOnMe, openAccounts, totals } = model;
  const grade = model.people.find((person) => person.id === me.id)?.grade;
  const shortcuts = SHORTCUTS[me.role] || [];
  const opens = (screen) => (screenIds.includes(screen) ? () => goTo(screen) : undefined);
  const act = (record) => {
    const form = stepFormOf(record);
    return form ? openForm(form, { record }) : openRecord(record.id);
  };

  return (
    <DashboardPage
      title={roleLabel(me.role)}
      subtitle={[me.name, grade].filter(Boolean).join(' · ')}
      updatedAt={model.loadedAt}
      stats={[
        {
          id: 'waiting',
          label: 'Waiting on me',
          value: waitingOnMe.length,
          hint: `${waitingOnMe.filter(isOverdue).length} past SLA`,
          onClick: opens('inbox'),
        },
        {
          id: 'payments',
          label: 'Payments at Finance',
          value: totals.paymentsAtFinance,
          hint: formatMoney(totals.paymentsValue),
          onClick: opens('payments'),
        },
        {
          id: 'cash',
          label: 'Cash (USD)',
          value: formatMoney(sumOf(openAccounts, usdBalance)),
          hint: `${openAccounts.filter(isBelowMinimum).length} below minimum`,
          onClick: opens('cash-accounts'),
        },
        { id: 'payroll', label: 'Crew payroll open', value: totals.payrollOpen, onClick: opens('crew-payroll') },
        {
          id: 'cash-calls',
          label: 'Cash calls open',
          value: totals.cashCallsOpen,
          hint: `${totals.cashCallsOverdue} overdue`,
          onClick: opens('cash-calls'),
        },
        { id: 'invoices', label: 'Owner invoices open', value: formatMoney(totals.ownerInvoices), onClick: opens('owners') },
      ]}
      actionsTitle="Waiting on me"
      actions={waitingOnMe.map((record) => ({
        id: record.id,
        title: stepLabel(record),
        meta: describe(record),
        due: timeLeft(record).label,
        severity: isOverdue(record) ? 'high' : 'medium',
        onClick: () => act(record),
      }))}
    >
      {shortcuts.length ? (
        <DashboardSection title="Start">
          <ButtonRow>
            {shortcuts.map(({ form, label }) => (
              <Button key={form} primary icon="fa-plus" onClick={() => openForm(form)}>{label}</Button>
            ))}
          </ButtonRow>
        </DashboardSection>
      ) : null}
      <DashboardSection title="Finance indicators (seen by Risk & Compliance)">
        <RecordTable title="Finance indicators" rows={model.indicators} columns={INDICATOR_COLUMNS} paginate={false} />
      </DashboardSection>
    </DashboardPage>
  );
}
