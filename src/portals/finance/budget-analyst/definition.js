/** Budget & Cost Analyst. Prepares budget and forecast packs for the owners. */
import { BUDGET_ANALYST } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'budget-analyst', // login role, URL segment and permission key
  role: BUDGET_ANALYST,
  title: 'Budget & Cost Analyst Portal',
  nav,
};

export default definition;
