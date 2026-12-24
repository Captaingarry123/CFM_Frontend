/** The finance lists that all work the same way; see WorkflowScreen.jsx. */
import React from 'react';
import { Notice } from '../../risk/parts';
import { formatMoney } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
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
    {/* TODO(api): the Crewing portal has no "Submit wage sheet to Finance" yet; see WagePayrollScreen. */}
    <Notice>
      Wage sheets are submitted from the <strong>Crewing portal</strong> (Senior Crewing Officer → Payroll Processing → Submit Wage Sheet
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
