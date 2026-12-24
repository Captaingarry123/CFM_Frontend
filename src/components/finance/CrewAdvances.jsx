/** Cash each crew member drew on board in a month, from the cash account the Master signed. */
import React from 'react';
import { Note, RecordTable } from '../risk/parts';
import { textColumn } from '../risk/recordColumns';
import { formatMoney } from '../risk/rules';

const COLUMNS = [
  { key: 'name', label: 'Crew member' },
  textColumn('rank', 'Rank', ({ rank }) => rank || '—'),
  textColumn('amount', 'Advance', ({ amount }) => formatMoney(amount), { align: 'right' }),
];

/** `account` is a record of the workflow "Master's Cash Account", or undefined when there is none yet. */
export default function CrewAdvances({ account }) {
  if (!account) return <Note>There is no approved cash account from the Master for this month yet.</Note>;
  return (
    <>
      <RecordTable
        title={`Crew advances ${account.vessel}`}
        rows={account.data.advances}
        rowKey={({ name, rank }) => `${name} ${rank}`}
        columns={COLUMNS}
        emptyMessage="No advances this month"
      />
      <Note>{`Total ${formatMoney(account.data.advancesTotal)} · ${account.id}`}</Note>
    </>
  );
}
