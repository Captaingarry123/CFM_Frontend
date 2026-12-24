/**
 * Sign-in for the client admin panel (new backend, /api/v2).
 *
 * WHY its own screen: the admin panel uses the new backend's login, which
 * checks access dates, locks an account for 15 minutes after 10 wrong
 * passwords, and ends sessions when access is removed. The old /login page
 * talks to the old backend, so it can't sign in here.
 *
 * The Live Inbox shows the same form inside a portal page (`embedded`), with its
 * own title.
 *
 * Messages never say whether the email exists: "Email or password is wrong"
 * covers both, so the form can't be used to find valid accounts.
 */
import React, { useState } from 'react';
import { signIn } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { Button, Field, TextInput } from './parts';

export default function SignInScreen({
  onSignedIn,
  notice,
  embedded = false,
  title = 'DexCentral Admin',
  intro = 'Users, vessels and who looks after each vessel.',
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const user = await signIn(email, password);
      setPassword('');
      onSignedIn(user);
    } catch (err) {
      const code = err?.response?.data?.error;
      if (err?.response?.status === 401) setError('Email or password is wrong, or your access has not started or has ended.');
      else if (code === 'locked') setError('Too many wrong passwords. This account is locked for 15 minutes.');
      else if (code === 'rate_limited') setError('Too many sign-in attempts from this network. Wait a few minutes and try again.');
      else setError(v2ErrorMessage(err, 'Could not sign in'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`flex justify-center !p-4 ${embedded ? '' : 'min-h-screen items-center bg-dx-surface-2'}`}>
      <form onSubmit={submit} className="w-full max-w-sm !space-y-4 rounded-[var(--dx-radius-lg)] border border-dx-border bg-dx-surface !p-6 shadow-[var(--dx-shadow-md)]">
        <div>
          <h1 className="!text-lg font-semibold !text-dx-text">{title}</h1>
          <p className="!text-xs !text-dx-muted">{intro}</p>
        </div>
        {notice ? <p className="rounded-[var(--dx-radius-sm)] bg-dx-surface-2 !p-2 !text-xs !text-dx-muted">{notice}</p> : null}
        <Field label="Email">
          <TextInput type="email" autoComplete="username" value={email} onChange={setEmail} required />
        </Field>
        <Field label="Password">
          <TextInput type="password" autoComplete="current-password" value={password} onChange={setPassword} required />
        </Field>
        {error ? <p role="alert" className="!text-xs !text-dx-danger">{error}</p> : null}
        <Button type="submit" disabled={busy || !email || !password}>
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </div>
  );
}
