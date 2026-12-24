/**
 * Risk Analyst. Keeps the indicators, the data behind them and the follow-up of actions in order, and drafts the monthly report.
 *
 * Kept apart from index.js so that the development preview can build the same
 * portal with sample data.
 */
import { RiskAnalystDashboard } from '../../../components/risk/screens/Dashboards';
import { RISK_ANALYST } from '../../../components/risk/roles';
import nav from './nav';

const definition = {
  portalId: 'risk-analyst', // login role, URL segment and permission key
  role: RISK_ANALYST,
  nav,
  extraScreens: { dashboard: RiskAnalystDashboard },
};

export default definition;
