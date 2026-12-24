/** Financial Controller. Approves the work of the team and runs the month-end close. */
import { FINANCIAL_CONTROLLER } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'financial-controller', // login role, URL segment and permission key
  role: FINANCIAL_CONTROLLER,
  title: 'Financial Controller Portal',
  nav,
};

export default definition;
