/** Finance Director. Approves above the company limit, sends reports to owners and signs off the month. */
import { FINANCE_DIRECTOR } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'finance-director', // login role, URL segment and permission key
  role: FINANCE_DIRECTOR,
  title: 'Finance Director Portal',
  nav,
};

export default definition;
