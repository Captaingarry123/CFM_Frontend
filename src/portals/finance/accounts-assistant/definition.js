/** Accounts Assistant. Registers expense claims and looks after petty cash. */
import { ACCOUNTS_ASSISTANT } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'accounts-assistant', // login role, URL segment and permission key
  role: ACCOUNTS_ASSISTANT,
  title: 'Accounts Assistant Portal',
  nav,
};

export default definition;
