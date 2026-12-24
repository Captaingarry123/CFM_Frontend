/**
 * The screen of one finance workflow: what waits on me, what is open and the full list.
 *
 * WHY one component: cash calls, transfers, claims and the other eight lists ask
 * the same questions. Each only differs in its words, which are listed in Workflows.jsx.
 */
import React from 'react';
import { Button, Card, Figures, RecordTable, Screen } from '../../risk/parts';
import { textColumn, useRecordColumns } from '../../risk/recordColumns';
import { formatMoney, isOpen, isOverdue, workflowOf } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { startingFormOf } from '../forms';
import { amountOf, formatAmount, sumOf } from '../rules';

/** Mine first, then what is still open, then the latest change. */
export function inWorkOrder(records, isMine) {
  const rank = (record) => {
    if (isMine(record)) return 0;
    return isOpen(record) ? 1 : 2;
  };
  return [...records].sort((a, b) => rank(a) - rank(b) || (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}

export const amountColumn = textColumn('amount', 'Amount', formatAmount, { align: 'right' });
export const holderColumn = textColumn('holder', 'With', (record) => (isOpen(record) ? record.owner?.name : '—'));

export function useFinanceColumns() {
  const { reference, title, step, timeLeft, status, buttons } = useRecordColumns();
  return [
    reference,
    textColumn('vessel', 'Vessel', (record) => record.vessel || '—'),
    title,
    amountColumn,
    { ...step, render: (record) => (isOpen(record) ? step.render(record) : '—') },
    holderColumn,
    timeLeft,
    status,
    buttons,
  ];
}

/** `newLabel` is on the button for the position that starts this workflow. `children` come before the list. */
export default function WorkflowScreen({ workflow: id, title, subtitle, newLabel, moreFigures = [], children }) {
  const { model, openForm, can } = useWorkspace();
  const columns = useFinanceColumns();
  const workflow = workflowOf({ workflow: id });
  const records = inWorkOrder(model.ofWorkflow(id), model.isMine);
  const open = records.filter(isOpen);
  const form = startingFormOf(id);
  const canStart = form && can(form) && workflow.steps[0].role === model.me.role;

  return (
    <Screen
      title={title}
      subtitle={subtitle}
      actions={canStart ? <Button primary icon="fa-plus" onClick={() => openForm(form)}>{newLabel}</Button> : null}
    >
      <Figures
        items={[
          { label: 'Waiting on me', value: records.filter(model.isMine).length, tone: 'brand' },
          { label: 'Open', value: open.length },
          { label: 'Overdue', value: open.filter(isOverdue).length, tone: 'danger' },
          { label: 'Value open', value: open.some((record) => amountOf(record) !== null) ? formatMoney(sumOf(open, amountOf)) : '—' },
          ...moreFigures,
        ]}
      />
      {children}
      <Card title={workflow.name}>
        <RecordTable title={title} rows={records} columns={columns} searchable />
      </Card>
    </Screen>
  );
}
