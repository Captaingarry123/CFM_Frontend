/** Supplier payment runs that Purchasing approved and Finance pays. */
import React from 'react';
import { Badge, Card, Figures, RecordTable, Screen } from '../../risk/parts';
import { textColumn, useRecordColumns } from '../../risk/recordColumns';
import { formatDate, formatLimit, formatMoney, isOpen, stepLabel } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { findLimit, formatExact, isPaymentAtFinance, STEP, sumOf } from '../rules';
import { holderColumn, inWorkOrder } from './WorkflowScreen';

/** Only until the bank file is made: from then on the check has been done. */
const isBlocked = (record) =>
  isOpen(record) && record.step <= STEP.paymentAtPayables && (record.vendorsWithOpenBankChange || []).length > 0;

const stepColumn = {
  key: 'step',
  label: 'Step',
  render: (run) =>
    isOpen(run) ? (
      <>
        {stepLabel(run)} {isBlocked(run) ? <Badge tone="danger">Bank change open</Badge> : null}
      </>
    ) : (
      '—'
    ),
  exportValue: (run) => (isOpen(run) ? `${stepLabel(run)}${isBlocked(run) ? ' (bank change open)' : ''}` : '—'),
};

export default function PaymentsScreen() {
  const { model } = useWorkspace();
  const { reference, status, buttons } = useRecordColumns();
  const runs = inWorkOrder(model.ofWorkflow('WF-PAY'), model.isMine);
  const atFinance = runs.filter(isPaymentAtFinance);
  const limit = findLimit(model.approvalRules, 'payment-release');
  const directorWhen = limit?.limit ? `above ${formatLimit(limit)}` : 'for every run, because your company has set no limit';

  return (
    <Screen
      title="Payments to Release"
      subtitle={`Supplier payment runs approved by Procurement. Accounts Payable → Treasury (second signatory) → Finance Director ${directorWhen}.`}
    >
      <Figures
        items={[
          { label: 'Waiting on me', value: runs.filter(model.isMine).length, tone: 'brand' },
          { label: 'At Finance', value: atFinance.length, detail: formatMoney(sumOf(atFinance, (run) => run.data.total)), tone: 'warning' },
          { label: 'Blocked by bank change', value: atFinance.filter(isBlocked).length, detail: 'Compliance must verify', tone: 'danger' },
          { label: 'Paid (closed)', value: runs.filter((run) => run.status === 'Closed').length },
        ]}
      />
      <Card title="Payment runs">
        <RecordTable
          title="Payment runs"
          rows={runs}
          searchable
          columns={[
            reference,
            textColumn('valueDate', 'Value date', (run) => formatDate(run.data.valueDate)),
            textColumn('invoices', 'Invoices', (run) => run.data.lines.length, { align: 'right' }),
            textColumn('total', 'Total', (run) => formatExact(run.data.total), { align: 'right' }),
            textColumn('payFrom', 'Pay from', (run) => model.accountName(run.data.payFrom)),
            stepColumn,
            holderColumn,
            status,
            buttons,
          ]}
        />
      </Card>
    </Screen>
  );
}
