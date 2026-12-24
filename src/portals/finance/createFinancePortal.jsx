/** Builds one of the nine finance portals. See createDepartmentPortal for what a definition holds. */
import React from 'react';
import financeApi from '../../services/financeApi';
import financeDepartment from '../../components/finance/department';
import FinanceDashboard from '../../components/finance/screens/Dashboard';
import { createDepartmentPortal } from '../shared/createDepartmentPortal';
import screens, { SCREEN_FALLBACKS, SCREEN_NEEDS } from './screens';
import { useNavBadges } from './useNavBadges';

const shared = {
  department: financeDepartment,
  api: financeApi,
  screens,
  screenNeeds: SCREEN_NEEDS,
  screenFallbacks: SCREEN_FALLBACKS,
  useNavBadges,
};

export function createFinancePortal({ basePath, account, api, isSample, ...definition }) {
  const screenIds = definition.nav.flatMap(({ items }) => items.map(({ id }) => id));
  const Dashboard = ({ goTo }) => <FinanceDashboard goTo={goTo} screenIds={screenIds} />;
  return createDepartmentPortal({ ...definition, extraScreens: { dashboard: Dashboard } }, shared, { basePath, account, api, isSample });
}
