/**
 * Risk & Compliance Manager. Sees the whole company risk picture, decides on it, and reads other departments without changing them.
 *
 * Kept apart from index.js so that the development preview can build the same
 * portal with sample data.
 */
import { CompanyRiskPictureScreen } from '../../../components/risk/screens/Dashboards';
import { RISK_MANAGER } from '../../../components/risk/roles';
import nav from './nav';

const definition = {
  portalId: 'risk-compliance-manager', // login role, URL segment and permission key
  role: RISK_MANAGER,
  nav,
  extraScreens: { dashboard: CompanyRiskPictureScreen },
};

export default definition;
