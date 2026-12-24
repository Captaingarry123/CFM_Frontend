/**
 * Sign-in with the new backend's login.
 *
 * It never says whether an email exists, so the form cannot be used to find out
 * who has an account.
 */
import React, { useState } from 'react';
import { signIn } from '../../services/v2/session';
import { Button, Note, Notice } from '../../components/risk/parts';

const INPUT = 'w-full rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-3 !py-2 !text-[13px]';

export function SignInCard({ title, children }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-dx-surface-2 !p-4 text-dx-text">
      <div className="w-full max-w-sm !space-y-4 rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-6">
        <h1 className="!text-lg font-semibold">{title}</h1>
        {children}
      </div>
    </main>
  );
}

export default function SignIn({ notice, onSignedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      onSignedIn(await signIn(email, password));
    } catch (failure) {
      setError(failure.message);
      setBusy(false);
    }
  };

  return (
    <SignInCard title="Risk & Compliance">
      <form onSubmit={submit} className="!space-y-4">
        {notice ? <Notice>{notice}</Notice> : <Note>Sign in with your DexCentral email and password.</Note>}
        <label className="block !text-xs font-medium">
          Email
          <input type="email" autoComplete="username" required className={INPUT} value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label className="block !text-xs font-medium">
          Password
          <input type="password" autoComplete="current-password" required className={INPUT} value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        {error ? <p role="alert" className="!text-xs font-semibold text-dx-danger">{error}</p> : null}
        <Button primary type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
      </form>
    </SignInCard>
  );
}
