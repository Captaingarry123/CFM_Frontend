/**
 * The on-board portals behind the crew login of the vessel portal
 * (/vessel/crew-portal/:tierId). CrewRankPortal shows this for the ranks in
 * definitions.js.
 */
import React, { useMemo } from 'react';
import { createOnboardPortal } from './createOnboardPortal';
import OnboardLoading from './OnboardLoading';
import { useOnboardApi } from './useOnboardApi';

export default function OnboardPortal({ definition, basePath, session, onSignOut }) {
  const { api, isSample, failed } = useOnboardApi(session, definition.role);

  const Portal = useMemo(
    () =>
      api &&
      createOnboardPortal({
        ...definition,
        basePath,
        session,
        account: { displayName: session.crewMember, roleLabel: definition.crewRank, onLogout: onSignOut },
        api,
        isSample,
      }),
    // The session is read once: a new portal would throw away what is on the screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [definition, basePath, api, isSample]
  );

  return Portal ? <Portal /> : <OnboardLoading failed={failed} />;
}
