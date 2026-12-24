/** The nine finance positions, most senior first. */
import financeDirector from './finance-director/definition';
import financialController from './financial-controller/definition';
import vesselAccountant from './vessel-accountant/definition';
import accountsPayable from './accounts-payable/definition';
import treasuryManager from './treasury-manager/definition';
import payrollManager from './payroll-manager/definition';
import ownersAccounts from './owners-accounts/definition';
import budgetAnalyst from './budget-analyst/definition';
import accountsAssistant from './accounts-assistant/definition';

const definitions = [
  financeDirector,
  financialController,
  vesselAccountant,
  accountsPayable,
  treasuryManager,
  payrollManager,
  ownersAccounts,
  budgetAnalyst,
  accountsAssistant,
];

export default definitions;
