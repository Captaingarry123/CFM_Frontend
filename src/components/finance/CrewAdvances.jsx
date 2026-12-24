/** Cash each crew member drew on board in a month, from the cash account the Master signed. */
import React from 'react';
import { Note, Notice, RecordTable } from '../risk/parts';
import { textColumn } from '../risk/recordColumns';
import { formatMoney } from '../risk/rules';
import { useWorkspace } from '../risk/workspaceContext';
import { advancesAboveLimit, crewAdvanceLimit } from './rules';

const COLUMNS = [
  { key: 'name', label: 'Crew member' },
  textColumn('rank', 'Rank', ({ rank }) => rank || '—'),
  textColumn('amount', 'Advance', ({ amount }) => formatMoney(amount), { align: 'right' }),
  textColumn('reason', 'Reason above the limit', ({ reason }) => reason || '—'),
];

/** `account` is a record of the workflow "Master's Cash Account", or undefined when there is none yet. */
export default function CrewAdvances({ account }) {
  const limit = crewAdvanceLimit(useWorkspace().model.approvalRules);
  if (!account) return <Note>There is no approved cash account from the Master for this month yet.</Note>;
  const above = new Set(advancesAboveLimit(account.data.advances, limit).map(({ name }) => name));
  return (
    <>
      {above.size ? (
        <Notice tone="warning">{`Above the company limit of ${formatMoney(limit)} a month: ${[...above].join(', ')}`}</Notice>
      ) : null}
      <RecordTable
        title={`Crew advances ${account.vessel}`}
        rows={account.data.advances}
        rowKey={(line) => account.data.advances.indexOf(line)}
        columns={COLUMNS}
        emptyMessage="No advances this month"
      />
      <Note>{`Total ${formatMoney(account.data.advancesTotal)} · ${account.id}`}</Note>
    </>
  );
}
