/**
 * Risk & Compliance portals on the new backend. URL: /risk-compliance
 *
 * WHY one address: the three positions sign in with the same login, and the
 * server says which position a person holds. That decides which portal opens, so
 * nobody can pick another one by typing its URL.
 *
 * WHY its own sign-in: the login page at /login belongs to the old backend. When
 * every portal uses the new login, this gate can go.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { resumeSession, SIGNED_OUT_EVENT } from '../../services/v2/apiV2Client';
import { signOut } from '../../services/v2/session';
import { createRiskPortal } from './createRiskPortal';
import SignIn, { SignInCard } from './SignIn';
import { Button, Note } from '../../components/risk/parts';
import { roleLabel } from '../../components/risk/roles';
import riskManager from './risk-manager/definition';
import riskAnalyst from './risk-analyst/definition';
import complianceOfficer from './compliance-officer/definition';

const BASE_PATH = '/risk-compliance';
const DEFINITIONS = [riskManager, riskAnalyst, complianceOfficer];

export default function RiskCompliancePortal() {
  const [user, setUser] = useState(resumeSession);
  const [notice, setNotice] = useState('');

  // The server can end a session at any time, for example when access is withdrawn.
  useEffect(() => {
    const onSignedOut = () => {
      setUser(null);
      setNotice('Your session has ended. Please sign in again.');
    };
    window.addEventListener(SIGNED_OUT_EVENT, onSignedOut);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, onSignedOut);
  }, []);

  const leave = useCallback(async () => {
    await signOut();
    setNotice('');
    setUser(null);
  }, []);

  if (!user) return <SignIn notice={notice} onSignedIn={setUser} />;
  return <PortalOf user={user} onLeave={leave} />;
}

function PortalOf({ user, onLeave }) {
  const definition = DEFINITIONS.find(({ portalId }) => portalId === user.roleKey);
  const Portal = useMemo(
    () =>
      definition &&
      createRiskPortal({
        ...definition,
        basePath: BASE_PATH,
        account: { displayName: user.fullName, roleLabel: roleLabel(definition.role), onLogout: onLeave },
      }),
    [definition, user, onLeave]
  );
  if (Portal) return <Portal />;
  return (
    <SignInCard title="No access">
      <Note>{user.fullName}, your position is not part of Risk & Compliance. Ask your administrator if you need access.</Note>
      <Button onClick={onLeave}>Sign out</Button>
    </SignInCard>
  );
}
