/** Crew Payroll. Checks the wage sheets from Crewing and confirms that the crew is paid. */
import { CREW_PAYROLL } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'payroll-manager', // login role, URL segment and permission key
  role: CREW_PAYROLL,
  title: 'Crew Payroll Portal',
  nav,
};

export default definition;
