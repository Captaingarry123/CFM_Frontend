/** Accounts Payable. Prepares bank files for approved payment runs, checks payees and pays claims. */
import { ACCOUNTS_PAYABLE } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'accounts-payable', // login role, URL segment and permission key
  role: ACCOUNTS_PAYABLE,
  title: 'Accounts Payable Portal',
  nav,
};

export default definition;
