/** Owners & Receivables: what each shipowner owes the company, and for how long. */
import React from 'react';
import { Button, Card, Figures, RecordTable, Screen } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../../risk/recordColumns';
import { formatMoney, isOpen, isPast } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { OWNERS_ACCOUNTS } from '../roles';
import { ageReceivables, isCashCallDue, isInvoiceDue, sumOf } from '../rules';
import { useFinanceColumns } from './WorkflowScreen';

/** One line per owner, from their vessels and what is still open on those vessels. */
function summariseOwners(fleet, cashCalls, invoices) {
  const names = [...new Set(fleet.map(({ owner }) => owner))];
  return names.map((name) => {
    const vessels = fleet.filter(({ owner }) => owner === name);
    const isTheirs = (record) => vessels.some(({ vessel }) => vessel === record.vessel);
    const calls = cashCalls.filter(isTheirs);
    const bills = invoices.filter(isTheirs);
    return {
      id: name,
      name,
      vessels,
      fees: sumOf(vessels, (item) => item.managementFee),
      cashCalls: sumOf(calls, (record) => record.data.total),
      invoices: sumOf(bills, (record) => record.data.amount),
      overdue:
        calls.filter((record) => isPast(record.data.neededBy)).length + bills.filter((record) => isPast(record.data.dueDate)).length,
    };
  });
}

const OWNER_COLUMNS = [
  { key: 'name', label: 'Owner' },
  textColumn('vessels', 'Vessels', (owner) => owner.vessels.length, { align: 'right' }),
  textColumn('fees', 'Fees / month', (owner) => formatMoney(owner.fees), { align: 'right' }),
  textColumn('cashCalls', 'Cash calls open', (owner) => formatMoney(owner.cashCalls), { align: 'right' }),
  textColumn('invoices', 'Invoices open', (owner) => formatMoney(owner.invoices), { align: 'right' }),
  badgeColumn('overdue', 'Overdue', ({ overdue }) =>
    overdue ? { label: `${overdue} overdue`, tone: 'danger' } : { label: 'None', tone: 'success' }
  ),
];

export default function OwnersScreen() {
  const { model, openForm } = useWorkspace();
  const columns = useFinanceColumns();
  const invoices = model.ofWorkflow('WF-OINV').filter(isOpen);
  const due = invoices.filter(isInvoiceDue);
  const ages = ageReceivables(due);
  const canInvoice = model.me.role === OWNERS_ACCOUNTS;
  const invoiceColumn = buttonsColumn(({ vessels }) => (
    <Button
      small
      icon="fa-file-invoice-dollar"
      onClick={() => openForm('owner-invoice', { preset: { vessel: vessels[0].vessel, amount: vessels[0].managementFee } })}
    >
      Invoice
    </Button>
  ));

  return (
    <Screen
      title="Owners & Receivables"
      subtitle="Shipowners we manage for: management fees, recharges and cash calls outstanding."
      actions={
        canInvoice ? (
          <Button primary icon="fa-file-invoice-dollar" onClick={() => openForm('owner-invoice')}>Raise owner invoice</Button>
        ) : null
      }
    >
      <Figures
        items={[
          { label: 'Not yet due', value: formatMoney(ages.notDue) },
          { label: '1–30 days', value: formatMoney(ages.upTo30), tone: 'warning' },
          { label: '31–60 days', value: formatMoney(ages.upTo60), tone: 'warning' },
          { label: 'Over 60 days', value: formatMoney(ages.over60), tone: 'danger' },
        ]}
      />
      <Card title="Owners">
        <RecordTable
          title="Owners"
          rows={summariseOwners(model.fleet, model.ofWorkflow('WF-CASH').filter(isCashCallDue), due)}
          columns={canInvoice ? [...OWNER_COLUMNS, invoiceColumn] : OWNER_COLUMNS}
        />
      </Card>
      <Card title="Owner invoices open">
        <RecordTable title="Owner invoices open" rows={invoices} columns={columns} searchable />
      </Card>
    </Screen>
  );
}
