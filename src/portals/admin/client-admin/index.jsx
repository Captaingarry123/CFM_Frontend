/**
 * Client admin panel (new backend, /api/v2). URL: /client-admin
 *
 * WHAT IT IS: where a client's administrator creates logins with access dates,
 * adds vessels, splits vessels between staff per department (Vessel Hub),
 * builds teams and sets leave cover. Every change shows its history.
 *
 * WHY a sign-in gate here instead of ClientRoutes in App.js: this panel uses the
 * new backend's own login. The old admin panel (/admin, old backend) stays in
 * place until this one is proven; then the old one is removed.
 *
 * Only client administrators get in. Other roles that sign in here see a message,
 * because every admin route on the server returns 403 for them anyway.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { definePortal } from '../../../layout/PortalShell';
import nav from './nav';
import screens from './screens';
import SignInScreen from '../../../features/client-admin/SignInScreen';
import { Button, useReferenceData } from '../../../features/client-admin/parts';
import { signOut } from '../../../services/v2/clientAdminApi';
import { SIGNED_OUT_EVENT, resumeSession } from '../../../services/v2/apiV2Client';

export const BASE_PATH = '/client-admin';

function NotAdmin({ user, onSignOut }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-dx-surface-2 !p-4">
      <div className="max-w-sm !space-y-3 rounded-[var(--dx-radius-lg)] border border-dx-border bg-dx-surface !p-6 text-dx-text">
        <h1 className="!text-base font-semibold">No admin access</h1>
        <p className="!text-xs text-dx-muted">
          {user.fullName}, your role does not include client administration. Ask your company administrator if you need it.
        </p>
        <Button kind="secondary" onClick={onSignOut}>Sign out</Button>
      </div>
    </div>
  );
}

/** Signed in: decide admin or not once reference data says which roles are admin roles. */
function SignedIn({ user, onSignOut }) {
  const { refData, error } = useReferenceData();

  const Portal = useMemo(
    () =>
      definePortal({
        portalId: 'client-admin',
        title: 'Admin Panel',
        basePath: BASE_PATH,
        defaultScreen: 'users',
        nav,
        screens,
        showNotifications: false,
        account: { displayName: user.fullName, roleLabel: 'Client administrator', onLogout: onSignOut },
      }),
    [user, onSignOut]
  );

  if (error) {
    return (
      <div className="!p-6 !text-sm text-dx-danger">
        Could not reach the server. <button type="button" className="underline" onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }
  if (!refData) return <div className="!p-6 !text-sm text-dx-muted">Loading…</div>;
  const role = refData.roles.find((r) => r.key === user.roleKey);
  if (!role?.isClientAdmin) return <NotAdmin user={user} onSignOut={onSignOut} />;
  return <Portal />;
}

export default function ClientAdminPortal() {
  const [user, setUser] = useState(() => resumeSession());
  const [notice, setNotice] = useState('');

  // Any 401 from the server (session ended, access removed, suspended) returns to sign-in.
  useEffect(() => {
    const onSignedOut = () => {
      setUser(null);
      setNotice('Your session has ended. Please sign in again.');
    };
    window.addEventListener(SIGNED_OUT_EVENT, onSignedOut);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, onSignedOut);
  }, []);

  const handleSignOut = useMemo(
    () => async () => {
      await signOut().catch(() => {});
      setNotice('');
      setUser(null);
    },
    []
  );

  if (!user) return <SignInScreen notice={notice} onSignedIn={(u) => { setNotice(''); setUser(u); }} />;
  return <SignedIn user={user} onSignOut={handleSignOut} />;
}
