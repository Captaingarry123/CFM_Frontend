/**
 * Forms hub on the new backend (/api/v2). URL: /forms
 *
 * WHY a portal of its own for now: the department portals are being rebuilt on
 * the shared template (thread "Unify frontend structure and style"). Until each
 * one is, this is where any role signs in with a v2 login and uses the forms hub.
 * When a portal is rebuilt, it adds `forms: FormsHubScreen` to its screens.js and
 * this entry point goes.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { definePortal } from '../../layout/PortalShell';
import SignInScreen from '../../features/client-admin/SignInScreen';
import FormsHubScreen from '../../features/forms/FormsHubScreen';
import { signOut } from '../../services/v2/clientAdminApi';
import { SIGNED_OUT_EVENT, resumeSession } from '../../services/v2/apiV2Client';

export const BASE_PATH = '/forms';

const nav = [{ category: 'Work', items: [{ id: 'hub', label: 'Forms', icon: 'fa-solid fa-file-lines' }] }];
const screens = { hub: FormsHubScreen };

export default function FormsPortal() {
  const [user, setUser] = useState(() => resumeSession());
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const onSignedOut = () => {
      setUser(null);
      setNotice('Your session has ended. Please sign in again.');
    };
    window.addEventListener(SIGNED_OUT_EVENT, onSignedOut);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, onSignedOut);
  }, []);

  const handleSignOut = useMemo(() => async () => {
    await signOut().catch(() => {});
    setNotice('');
    setUser(null);
  }, []);

  const Portal = useMemo(
    () => (user ? definePortal({
      portalId: 'forms',
      title: 'Forms',
      basePath: BASE_PATH,
      defaultScreen: 'hub',
      nav,
      screens,
      showNotifications: false,
      account: { displayName: user.fullName, roleLabel: user.roleKey, onLogout: handleSignOut },
    }) : null),
    [user, handleSignOut]
  );

  if (!user) return <SignInScreen notice={notice} onSignedIn={(u) => { setNotice(''); setUser(u); }} />;
  return <Portal />;
}
