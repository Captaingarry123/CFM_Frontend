/**
 * Shows a screen of the new backend inside a portal that still signs in to the
 * old one: asks once for the new login, then draws the screen for that person.
 *
 * WHY it says who is signed in: office computers are shared, and the old portal's
 * name in the corner can be somebody else's. When every portal uses the new login,
 * this gate can go. `showSignOut={false}` is for portals that already use it,
 * and `onCancel` for a dialog that must be able to close without signing in.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { SIGNED_OUT_EVENT, resumeSession } from '../../services/v2/apiV2Client';
import { signOut } from '../../services/v2/session';
import SignInScreen from '../client-admin/SignInScreen';
import { Button } from '../client-admin/parts';

// Older portals with a dark theme colour every heading, paragraph and table cell on
// the page. Repeating `&` makes these rules stronger, so the screen stays readable on white.
const KEEP_LIGHT = [
  '[&&&_:is(h2,h3,h4,td,strong,label)]:!text-dx-text',
  '[&&&_:is(p,th)]:!text-dx-muted',
  '[&&&_[role=alert]]:!text-dx-danger',
  '[&&&_th]:!bg-dx-surface-2',
  '[&&&_td]:!bg-dx-surface',
  '[&&&_tr:hover_td]:!bg-dx-surface-2',
].join(' ');

/** `children` is a function that gets the person signed in. */
export default function NewLoginGate({ title, intro, showSignOut = true, onCancel, children }) {
  const [user, setUser] = useState(resumeSession);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const ended = () => {
      setUser(null);
      setNotice('Your session has ended. Please sign in again.');
    };
    window.addEventListener(SIGNED_OUT_EVENT, ended);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, ended);
  }, []);

  const leave = useCallback(async () => {
    await signOut();
    setNotice('');
    setUser(null);
  }, []);

  return (
    <div className={`rounded-[var(--dx-radius)] bg-dx-surface ${KEEP_LIGHT}`}>
      {user ? (
        <>
          {showSignOut ? (
            <div className="flex items-center justify-end gap-3 !px-4 !pt-3 !text-xs !text-dx-muted print:hidden">
              Signed in as {user.fullName}
              <Button kind="secondary" onClick={leave}>Sign out</Button>
            </div>
          ) : null}
          <React.Fragment key={user.id}>{children(user)}</React.Fragment>
        </>
      ) : (
        <>
          <SignInScreen embedded title={title} intro={intro} notice={notice} onSignedIn={setUser} />
          {onCancel ? <div className="flex justify-center !pb-4"><Button kind="secondary" onClick={onCancel}>Cancel</Button></div> : null}
        </>
      )}
    </div>
  );
}
