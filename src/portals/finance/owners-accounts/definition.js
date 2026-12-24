/** Owners' Accounts. Issues and chases cash calls, and invoices the owners. */
import { OWNERS_ACCOUNTS } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'owners-accounts', // login role, URL segment and permission key
  role: OWNERS_ACCOUNTS,
  title: "Owners' Accounts Portal",
  nav,
};

export default definition;
