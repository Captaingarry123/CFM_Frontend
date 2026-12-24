/**
 * Permits to sign, for the Permit to Work page of the Chief Engineer and the Master.
 *
 * WHY a panel and not a portal: these two have their portals in
 * pages/vessel/crewPortals. This brings its own data, so it can stand on a page there.
 */
import React from 'react';
import { RiskWorkspaceProvider } from '../../components/risk/RiskWorkspace';
import onboardDepartment from '../../components/onboard/department';
import PermitsToSignScreen from '../../components/onboard/screens/PermitsToSign';
import { withWorkspaceState } from '../shared/withWorkspaceState';
import OnboardLoading from './OnboardLoading';
import { useOnboardApi } from './useOnboardApi';

const Panel = withWorkspaceState(PermitsToSignScreen, { title: 'Permits to sign' });

export default function PermitsToSign({ session, role }) {
  const { api, isSample, failed } = useOnboardApi(session, role);
  if (!api) return <OnboardLoading failed={failed} />;
  return (
    <RiskWorkspaceProvider department={onboardDepartment} api={api} isSample={isSample}>
      <Panel />
    </RiskWorkspaceProvider>
  );
}
