/** Builds one of the four on-board portals. See createDepartmentPortal for what a definition holds. */
import React from 'react';
import onboardApi from '../../services/onboardApi';
import onboardDepartment from '../../components/onboard/department';
import { useWorkspace } from '../../components/risk/workspaceContext';
import { usePmsLaunch } from '../../pages/vessel/crewPortals/shared/usePmsLaunch';
import { createDepartmentPortal } from '../shared/createDepartmentPortal';
import screens, { SCREEN_FALLBACKS } from './screens';
import { useNavBadges } from './useNavBadges';

/** `session` is the crew login. TechDex PMS holds sample jobs only, so just the demo login gets it. */
function TopbarActions({ goTo, session }) {
  const { model } = useWorkspace();
  const { handleLaunchClick, pmsLaunchOverlay } = usePmsLaunch(session);
  return (
    <>
      <button type="button" className="tbtn" onClick={() => goTo('inbox')} title="Waiting on me">
        <i className="fa-solid fa-inbox" aria-hidden="true" />
        <span className="tbtn-label">Waiting on me {model?.waitingOnMe.length ?? '—'}</span>
      </button>
      {session?.demoLogin ? (
        <button type="button" className="tbtn" data-action="launchPms" onClick={handleLaunchClick} title="Open TechDex PMS">
          <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
          <span className="tbtn-label">TechDex PMS</span>
        </button>
      ) : null}
      {pmsLaunchOverlay}
    </>
  );
}

export function createOnboardPortal({ basePath, account, api, isSample, session, ...definition }) {
  const shared = {
    department: onboardDepartment,
    api: onboardApi,
    screens,
    screenFallbacks: SCREEN_FALLBACKS,
    useNavBadges,
    topbarActions: ({ goTo }) => <TopbarActions goTo={goTo} session={session} />,
  };
  return createDepartmentPortal(definition, shared, { basePath, account, api, isSample });
}
