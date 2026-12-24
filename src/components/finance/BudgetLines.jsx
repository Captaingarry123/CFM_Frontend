/** Budget of one vessel, line by line. Shown while an owners' report is written. */
import React from 'react';
import { Note, RecordTable } from '../risk/parts';
import { textColumn } from '../risk/recordColumns';
import { formatMoney } from '../risk/rules';
import { useDepartment } from '../risk/screens/Departments';
import { vesselBudget } from './rules';

const COLUMNS = [
  textColumn('line', 'Line', (line) => `${line.code} ${line.name}`),
  textColumn('allocated', 'Budget', (line) => formatMoney(line.allocated), { align: 'right' }),
  textColumn('actual', 'Actual', (line) => formatMoney(line.actual), { align: 'right' }),
  textColumn('committed', 'Committed', (line) => formatMoney(line.committed), { align: 'right' }),
  textColumn('used', 'Used', (line) => `${vesselBudget([line]).used}%`, { align: 'right' }),
];

export default function BudgetLines({ vessel }) {
  const { data: lines, error } = useDepartment('budgets');
  if (error) return <Note>The budget could not be loaded.</Note>;
  if (lines === undefined) return <Note>Loading…</Note>;
  if (lines === null) return <Note>Not connected yet: the budget comes from Technical and Purchasing.</Note>;
  return (
    <RecordTable
      title={`Budget vs actual ${vessel}`}
      rows={lines.filter((line) => line.vessel === vessel)}
      rowKey={(line) => line.code}
      columns={COLUMNS}
    />
  );
}
