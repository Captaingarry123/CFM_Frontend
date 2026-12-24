/** Screens shared by the nine finance portals. The nav list of a portal decides which of them it shows. */
import React from 'react';
import {
  BankAccountChangesScreen, BudgetPacksScreen, CashCallsScreen, CashToMasterScreen, CrewPayrollScreen, ExpenseClaimsScreen,
  FundTransfersScreen, JournalsScreen, MasterAccountsScreen, MonthEndScreen, OwnerInvoicesScreen, OwnerReportsScreen, PettyCashScreen,
} from '../../components/finance/screens/Workflows';
import PaymentsScreen from '../../components/finance/screens/Payments';
import CashScreen from '../../components/finance/screens/Cash';
import OwnersScreen from '../../components/finance/screens/Owners';
import BudgetVsActualScreen from '../../components/finance/screens/BudgetVsActual';
import { FinanceHierarchyScreen, FinanceTeamScreen } from '../../components/finance/screens/Team';
import { CreateScreen, EscalationsScreen, InboxScreen, TasksScreen } from '../../components/risk/screens/Work';
import { GiftsInterestsScreen } from '../../components/risk/screens/Compliance';
import { ReleasedToFinanceScreen, VendorsScreen, VesselBudgetsScreen } from '../../components/risk/screens/Departments';
import { SettingsScreen, WorkflowsScreen } from '../../components/risk/screens/Reference';
import LiveInboxScreen from '../../features/inbox/LiveInboxScreen';
import { DepartmentReportsScreen, SpendingRequestsScreen } from '../../features/management';

const ESCALATION_PATH = 'Finance team → Financial Controller → Finance Director → Managing Director';

const Reports = () => <DepartmentReportsScreen showSignOut={false} />;
const Spending = () => <SpendingRequestsScreen showSignOut={false} />;

const screens = {
  payments: PaymentsScreen,
  'cash-accounts': CashScreen,
  'fund-transfers': FundTransfersScreen,
  'bank-account-changes': BankAccountChangesScreen,
  'crew-payroll': CrewPayrollScreen,
  'expense-claims': ExpenseClaimsScreen,
  'petty-cash': PettyCashScreen,
  'cash-to-master': CashToMasterScreen,
  'master-accounts': MasterAccountsScreen,

  owners: OwnersScreen,
  'cash-calls': CashCallsScreen,
  'owner-invoices': OwnerInvoicesScreen,
  'owner-reports': OwnerReportsScreen,
  'budget-packs': BudgetPacksScreen,
  'budget-vs-actual': BudgetVsActualScreen,

  journals: JournalsScreen,
  'month-end': MonthEndScreen,

  inbox: InboxScreen,
  'dept-reports': Reports,
  'spend-requests': Spending,
  tasks: TasksScreen,
  escalations: () => <EscalationsScreen path={ESCALATION_PATH} />,
  'gifts-interests': () => <GiftsInterestsScreen subtitle="Your declarations." />,
  create: CreateScreen,
  team: FinanceTeamScreen,

  'vessel-budgets': VesselBudgetsScreen,
  'released-to-finance': ReleasedToFinanceScreen,
  vendors: VendorsScreen,

  hierarchy: FinanceHierarchyScreen,
  workflows: WorkflowsScreen,
  settings: SettingsScreen,
};

/** Screens that have nothing to show without one kind of data. */
export const SCREEN_NEEDS = {
  'budget-vs-actual': 'departments',
  'vessel-budgets': 'departments',
  'released-to-finance': 'departments',
  vendors: 'vendors',
};

/**
 * The new backend has no finance workspace yet, but it does have an inbox of
 * tasks, escalations and forms for the finance roles it knows. Until the
 * workspace can be loaded, the Live Inbox shows that.
 */
export const SCREEN_FALLBACKS = {
  inbox: () => <LiveInboxScreen showSignOut={false} />,
  // These two never use the finance workspace, so they work without it.
  'dept-reports': Reports,
  'spend-requests': Spending,
};

export default screens;
