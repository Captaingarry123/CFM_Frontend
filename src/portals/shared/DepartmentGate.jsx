/**
 * Sign-in to the portals of one department on the new backend, at one address.
 *
 * WHY one address: the positions of a department sign in with the same login, and
 * the server says which position a person holds. That decides which portal opens,
 * so nobody can pick another one by typing its URL.
 *
 * WHY its own sign-in: the login page at /login belongs to the old backend. When
 * every portal uses the new login, this gate can go.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { resumeSession, SIGNED_OUT_EVENT } from '../../services/v2/apiV2Client';
import { signOut } from '../../services/v2/session';
import SignIn, { SignInCard } from './SignIn';
import { Button, Note } from '../../components/risk/parts';
import { roleLabel } from '../../components/risk/roles';

/** `createPortal` builds the portal of one of the `definitions` (see createDepartmentPortal). */
export default function DepartmentGate({ title, basePath, definitions, createPortal }) {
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

  const definition = user && definitions.find(({ portalId }) => portalId === user.roleKey);
  const Portal = useMemo(
    () =>
      definition &&
      createPortal({
        ...definition,
        basePath,
        account: { displayName: user.fullName, roleLabel: roleLabel(definition.role), onLogout: leave },
      }),
    [definition, basePath, createPortal, user, leave]
  );

  if (!user) return <SignIn title={title} notice={notice} onSignedIn={setUser} />;
  if (Portal) return <Portal />;
  return (
    <SignInCard title="No access">
      <Note>{user.fullName}, your position is not part of {title}. Ask your administrator if you need access.</Note>
      <Button onClick={leave}>Sign out</Button>
    </SignInCard>
  );
}
