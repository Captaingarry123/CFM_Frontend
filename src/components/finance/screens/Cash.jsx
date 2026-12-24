/** Cash & Bank Accounts: what is in each account, what is about to leave and what is expected. */
import React from 'react';
import { Badge, Button, Card, Figures, RecordTable, Screen } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../../risk/recordColumns';
import { formatMoney, formatTime } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { TREASURY } from '../roles';
import { accountStatus, formatExact, isBelowMinimum, sumOf, usdBalance } from '../rules';

const ACCOUNT_COLUMNS = [
  { key: 'name', label: 'Account' },
  { key: 'type', label: 'Type' },
  { key: 'currency', label: 'Currency' },
  textColumn('balance', 'Balance', ({ currency, balance }) => `${currency} ${Math.round(balance).toLocaleString('en-US')}`, { align: 'right' }),
  textColumn('usd', 'USD', (account) => formatMoney(usdBalance(account)), { align: 'right' }),
  textColumn('minimum', 'Minimum', (account) => formatMoney(account.minimum), { align: 'right' }),
  badgeColumn('status', 'Status', accountStatus),
];

export default function CashScreen() {
  const { model, openForm } = useWorkspace();
  const { openAccounts, totals } = model;
  const isTreasury = model.me.role === TREASURY;
  const fund = (account) => openForm('transfer', { preset: { toAccount: account.id } });
  const fundColumn = buttonsColumn((account) => (
    <Button small icon="fa-right-left" onClick={() => fund(account)}>Fund</Button>
  ));

  return (
    <Screen
      title="Cash & Bank Accounts"
      subtitle="Company operating accounts and vessel accounts (owner funds). Minimum balances are set by Treasury and approved by two signatories."
      actions={
        isTreasury ? (
          <>
            <Button icon="fa-building-columns" onClick={() => openForm('bank-account-change')}>Bank account change</Button>
            <Button primary icon="fa-right-left" onClick={() => openForm('transfer')}>Transfer funds</Button>
          </>
        ) : null
      }
    >
      <Figures
        items={[
          { label: 'Total cash (USD)', value: formatMoney(sumOf(openAccounts, usdBalance)), detail: `${openAccounts.length} accounts` },
          { label: 'Below minimum', value: openAccounts.filter(isBelowMinimum).length, tone: 'danger' },
          { label: 'Payments due out', value: formatMoney(totals.dueOut), detail: 'Supplier runs, crew payroll, cash to Master', tone: 'warning' },
          { label: 'Expected in', value: formatMoney(totals.expectedIn), detail: 'Cash calls + owner invoices' },
        ]}
      />
      <Card title="Accounts">
        <RecordTable
          title="Bank accounts"
          rows={openAccounts}
          columns={isTreasury ? [...ACCOUNT_COLUMNS, fundColumn] : ACCOUNT_COLUMNS}
          searchable
        />
      </Card>
      <Card title="Bank movements">
        <RecordTable
          title="Bank movements"
          rows={model.movements}
          searchable
          emptyMessage="No movements yet"
          columns={[
            textColumn('at', 'When', (movement) => formatTime(movement.at)),
            textColumn('account', 'Account', (movement) => model.accountName(movement.accountId)),
            {
              key: 'direction',
              label: 'In / out',
              render: ({ direction }) => (direction === 'in' ? <Badge tone="success">In</Badge> : <Badge tone="danger">Out</Badge>),
              exportValue: ({ direction }) => (direction === 'in' ? 'In' : 'Out'),
            },
            textColumn('amount', 'Amount', (movement) => formatExact(movement.amount), { align: 'right' }),
            { key: 'recordId', label: 'Ref' },
            { key: 'description', label: 'Description' },
            { key: 'by', label: 'By' },
          ]}
        />
      </Card>
    </Screen>
  );
}
