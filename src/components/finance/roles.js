/**
 * The nine Finance positions: their codes, what each can do and what each can start.
 * The words for the codes are with those of the other departments, in risk/roles.js.
 */
export const FINANCE_DIRECTOR = 'FD';
export const FINANCIAL_CONTROLLER = 'FC';
export const VESSEL_ACCOUNTANT = 'VAC';
export const ACCOUNTS_PAYABLE = 'AP';
export const TREASURY = 'TRS';
export const CREW_PAYROLL = 'PAYR';
export const OWNERS_ACCOUNTS = 'OAR';
export const BUDGET_ANALYST = 'FPA';
export const ACCOUNTS_ASSISTANT = 'FAS';

/** Who reports to whom, most senior first, for Hierarchy & Connections. */
export const FINANCE_LEVELS = [
  [FINANCE_DIRECTOR],
  [FINANCIAL_CONTROLLER, TREASURY],
  [VESSEL_ACCOUNTANT, ACCOUNTS_PAYABLE, CREW_PAYROLL, OWNERS_ACCOUNTS, BUDGET_ANALYST],
  [ACCOUNTS_ASSISTANT],
];

/** Shown on Settings & Access. */
export const DUTIES = {
  [FINANCE_DIRECTOR]: [
    'Signs off payments, transfers and cash to Master above the company limit, and bank account changes (second signatory)',
    "Sends owners' reports and budget packs",
    'Signs off the month',
    'Owner of risk R19 (liquidity)',
  ],
  [FINANCIAL_CONTROLLER]: [
    "Approves payroll, cash calls, owner invoices, transfers, journals, claims, cash to Master and the Master's cash account",
    'Runs month-end close',
    'First signatory on bank account changes',
  ],
  [VESSEL_ACCOUNTANT]: [
    "Vessel accounts for owners: cash calls, owners' monthly reports, journals and accruals",
    'Checks budget packs against actuals',
    "Cash to Master: registers the request, confirms the Master's receipt, enters the monthly cash account",
  ],
  [ACCOUNTS_PAYABLE]: [
    'Prepares bank files for approved payment runs and checks payees',
    'Pays approved expense claims',
    'Payables cut-off at month end',
  ],
  [TREASURY]: [
    'Second signatory on supplier payments',
    'Funds and releases crew wages',
    'Pays the port agent for cash to Master',
    'Confirms owner funds received',
    'Transfers, bank accounts, petty cash',
  ],
  [CREW_PAYROLL]: ['Checks wage sheets from Crewing', 'Checks cash drawn on board against the wage sheet', 'Confirms crew paid and payslips sent'],
  [OWNERS_ACCOUNTS]: ['Issues and chases cash calls', 'Management fee and recharge invoices', 'Receivables ageing'],
  [BUDGET_ANALYST]: ['Budget and forecast packs to owners from the Technical budget', 'Budget vs actual'],
  [ACCOUNTS_ASSISTANT]: ['Registers expense claims', 'Petty cash'],
};

const ASSIGN = { form: 'task', icon: 'fa-user-plus', label: 'Assign task', detail: 'To the Finance team' };
const GIFT = {
  form: 'gift-declaration',
  icon: 'fa-gift',
  label: 'Declare gift / hospitality',
  detail: 'Or a conflict of interest — to Compliance',
};
const escalateTo = (detail) => ({ form: 'escalation', icon: 'fa-arrow-up-right-from-square', label: 'Escalate', detail });
const ESCALATE = escalateTo('To the Financial Controller / Finance Director');

/** Tiles on the Create screen. */
export const CREATE_TILES = {
  [FINANCE_DIRECTOR]: [ASSIGN, GIFT],
  [FINANCIAL_CONTROLLER]: [
    { form: 'month-end', icon: 'fa-calendar-check', label: 'Open month-end close' },
    ASSIGN,
    GIFT,
    escalateTo('To the Finance Director'),
  ],
  [VESSEL_ACCOUNTANT]: [
    { form: 'cash-call', icon: 'fa-hand-holding-dollar', label: 'Cash call', detail: 'To the owner' },
    { form: 'owner-report', icon: 'fa-file-invoice', label: "Owners' report" },
    { form: 'journal', icon: 'fa-book', label: 'Journal / accrual' },
    { form: 'cash-to-master', icon: 'fa-ship', label: 'Cash to Master', detail: 'For crew advances on board' },
    { form: 'master-account', icon: 'fa-wallet', label: "Master's cash account", detail: 'Monthly, with crew advances' },
    GIFT,
    ESCALATE,
  ],
  [ACCOUNTS_PAYABLE]: [GIFT, ESCALATE],
  [TREASURY]: [
    { form: 'transfer', icon: 'fa-right-left', label: 'Fund transfer' },
    { form: 'bank-account-change', icon: 'fa-building-columns', label: 'Bank account change', detail: 'Two signatures' },
    GIFT,
    ESCALATE,
  ],
  [CREW_PAYROLL]: [GIFT, ESCALATE],
  [OWNERS_ACCOUNTS]: [
    { form: 'owner-invoice', icon: 'fa-file-invoice-dollar', label: 'Owner invoice', detail: 'Fees & recharges' },
    GIFT,
    ESCALATE,
  ],
  [BUDGET_ANALYST]: [
    { form: 'budget-pack', icon: 'fa-chart-pie', label: 'Budget / forecast pack', detail: 'To the owner' },
    GIFT,
    ESCALATE,
  ],
  [ACCOUNTS_ASSISTANT]: [
    { form: 'expense-claim', icon: 'fa-receipt', label: 'Expense claim' },
    { form: 'petty-cash', icon: 'fa-coins', label: 'Petty cash top-up' },
    GIFT,
    ESCALATE,
  ],
};
