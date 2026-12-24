/** Vessel Accountant. Prepares cash calls, owners' reports and journals for the vessels of their fleet groups. */
import { VESSEL_ACCOUNTANT } from '../../../components/finance/roles';
import nav from './nav';

const definition = {
  portalId: 'vessel-accountant', // login role, URL segment and permission key
  role: VESSEL_ACCOUNTANT,
  title: 'Vessel Accountant Portal',
  nav,
};

export default definition;
