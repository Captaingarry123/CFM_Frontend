/**
 * The on-board portals behind the crew login of the vessel portal
 * (/vessel/crew-portal/:tierId). CrewRankPortal shows this for the ranks in
 * definitions.js.
 *
 * WHY sample data here: with the demo login switched on by the super-admin, people
 * open every rank to see what it does. Those sessions get the sample data, marked
 * as such on every screen. A real crew login never does; until the server has
 * on-board data it is told that the portal is not connected yet.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { createOnboardPortal } from './createOnboardPortal';

const loadSampleApi = () => import('../../services/onboard/sampleApi');

export default function OnboardPortal({ definition, basePath, session, onSignOut }) {
  const { demoLogin } = session;
  const [sampleApi, setSampleApi] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!demoLogin) return undefined;
    let left = false;
    loadSampleApi()
      .then(({ createSampleApi }) => !left && setSampleApi(createSampleApi()(definition.role)))
      .catch(() => !left && setFailed(true));
    return () => {
      left = true;
    };
  }, [demoLogin, definition]);

  const Portal = useMemo(() => {
    if (demoLogin && !sampleApi) return null;
    return createOnboardPortal({
      ...definition,
      basePath,
      session,
      account: { displayName: session.crewMember, roleLabel: definition.crewRank, onLogout: onSignOut },
      ...(demoLogin ? { api: sampleApi, isSample: true } : {}),
    });
    // The session is read once: a new portal would throw away what is on the screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [definition, basePath, demoLogin, sampleApi]);

  if (Portal) return <Portal />;
  return <p className="p-6 text-sm text-dx-muted">{failed ? 'The sample data could not be loaded. Reload the page.' : 'Loading…'}</p>;
}
