/**
 * Compliance Officer. Screens vendors, verifies bank changes, and runs the declaration, data protection and regulation registers.
 *
 * Kept apart from index.js so that the development preview can build the same
 * portal with sample data.
 */
import { ComplianceDashboard } from '../../../components/risk/screens/Dashboards';
import { COMPLIANCE_OFFICER } from '../../../components/risk/roles';
import nav from './nav';

const definition = {
  portalId: 'compliance-officer', // login role, URL segment and permission key
  role: COMPLIANCE_OFFICER,
  nav,
  extraScreens: { dashboard: ComplianceDashboard },
};

export default definition;
