/** The finance lists that all work the same way; see WorkflowScreen.jsx. */
import React from 'react';
import { Button, Card, Notice, RecordTable } from '../../risk/parts';
import { buttonsColumn, textColumn } from '../../risk/recordColumns';
import { formatDate, formatMoney } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { isCashOnTheWay, sumOf } from '../rules';
import WorkflowScreen from './WorkflowScreen';

export const BankAccountChangesScreen = () => (
  <WorkflowScreen
    workflow="WF-BKA"
    title="Bank Account Changes"
    subtitle="Opening, closing, signatories, users and minimum balances — two signatures."
    newLabel="Request change"
  />
);

export const FundTransfersScreen = () => (
  <WorkflowScreen
    workflow="WF-TRF"
    title="Fund Transfers"
    subtitle="Between company and vessel accounts."
    newLabel="Request transfer"
  />
);

export const CrewPayrollScreen = () => (
  <WorkflowScreen
    workflow="WF-CPAY"
    title="Crew Payroll"
    subtitle="Wage sheets from Crewing (prepared by the Senior Crewing Officer, approved by the Crewing Superintendent). Finance checks, approves, funds and pays."
  >
    <Notice>
      Wage sheets are submitted from the <strong>Crewing portal</strong> (Senior Crewing Officer → Payroll & Wages → Wage Sheets
      to Finance). Returned sheets go back to Crewing for correction.
    </Notice>
  </WorkflowScreen>
);

export const CashCallsScreen = () => (
  <WorkflowScreen
    workflow="WF-CASH"
    title="Cash Calls"
    subtitle="Funds requested from owners so vessel accounts can pay crew and suppliers on time."
    newLabel="Prepare cash call"
  />
);

export const OwnerInvoicesScreen = () => (
  <WorkflowScreen
    workflow="WF-OINV"
    title="Owner Invoices"
    subtitle="Management fees and recharges to owners."
    newLabel="Raise invoice"
  />
);

export const OwnerReportsScreen = () => (
  <WorkflowScreen
    workflow="WF-OWR"
    title="Owners' Monthly Reports"
    subtitle="Actual spend against the Technical budget, with explanations — sent to owners every month."
    newLabel="Prepare report"
  />
);

export const BudgetPacksScreen = () => (
  <WorkflowScreen
    workflow="WF-FBP"
    title="Budgets & Forecasts to Owners"
    subtitle="Technical OPEX budget + crew + insurance + fees, consolidated and sent to owners."
    newLabel="Prepare pack"
  />
);

export const ExpenseClaimsScreen = () => (
  <WorkflowScreen
    workflow="WF-EXP"
    title="Expense Claims"
    subtitle="Crew travel and medical, staff travel, agency cash."
    newLabel="Register claim"
  />
);

const PETTY_CASH_LOW = 0.4; // below 40% of the float it is time for a top-up

export function PettyCashScreen() {
  const { balance, float } = useWorkspace().model.pettyCash;
  return (
    <WorkflowScreen
      workflow="WF-PCR"
      title="Petty Cash"
      subtitle={`Float ${formatMoney(float)} · book balance ${formatMoney(balance)}.`}
      newLabel="Request top-up"
      moreFigures={[
        { label: 'Book balance', value: formatMoney(balance), tone: balance < float * PETTY_CASH_LOW ? 'danger' : undefined },
        { label: 'Float', value: formatMoney(float) },
      ]}
    />
  );
}

export function CashToMasterScreen() {
  const { model, can, openForm } = useWorkspace();
  const onTheWay = (vessel) =>
    sumOf(model.ofWorkflow('WF-CTM').filter((record) => isCashOnTheWay(record) && record.vessel === vessel), (record) => record.data.total);
  const requestColumn = buttonsColumn(({ vessel }) => (
    <Button small icon="fa-ship" onClick={() => openForm('cash-to-master', { preset: { vessel } })}>Send cash</Button>
  ));
  const columns = [
    { key: 'vessel', label: 'Vessel' },
    textColumn('balance', 'Cash on board', ({ balance }) => formatMoney(balance), { align: 'right' }),
    textColumn('onTheWay', 'On the way', ({ vessel }) => formatMoney(onTheWay(vessel)), { align: 'right' }),
    textColumn('countedOn', 'Last counted', ({ countedOn }) => formatDate(countedOn)),
  ];

  return (
    <WorkflowScreen
      workflow="WF-CTM"
      title="Cash to Master"
      subtitle="Cash sent to the vessel through the port agent, for crew advances and small ship's expenses."
      newLabel="Register request"
      moreFigures={[{ label: 'Cash on board', value: formatMoney(sumOf(model.vesselCash, ({ balance }) => balance)) }]}
    >
      <Card title="Cash held by the Masters">
        <RecordTable
          title="Cash held by the Masters"
          rows={model.vesselCash}
          rowKey={({ vessel }) => vessel}
          columns={can('cash-to-master') ? [...columns, requestColumn] : columns}
          searchable
        />
      </Card>
    </WorkflowScreen>
  );
}

export const MasterAccountsScreen = () => (
  <WorkflowScreen
    workflow="WF-MCA"
    title="Master's Cash Accounts"
    subtitle="Every month the Master sends the signed list of crew advances, the vouchers and the cash count. Payroll checks the advances against the wage sheet."
    newLabel="Enter cash account"
  />
);

export const JournalsScreen = () => (
  <WorkflowScreen
    workflow="WF-JNL"
    title="Journals & Accruals"
    subtitle="Raised by Vessel Accountants, approved and posted by the Financial Controller."
    newLabel="Raise journal"
  />
);

export const MonthEndScreen = () => (
  <WorkflowScreen
    workflow="WF-MEC"
    title="Month-End Close"
    subtitle="Vessel accounts → payables → bank → controller → director."
    newLabel="Open month-end"
  />
);
