/** Signing in to and out of the new backend. */
import { apiV2, clearSession, getSessionToken, setSession, v2ErrorMessage } from './apiV2Client';

/** What a person can do about it, in place of the server's own wording. */
const REFUSED = {
  unauthorized: 'Email or password is wrong, or your access has not started or has ended.',
  locked: 'Too many wrong passwords. This account is locked for 15 minutes.',
  rate_limited: 'Too many sign-in attempts from this network. Wait a few minutes and try again.',
};

export async function signIn(email, password) {
  try {
    const { data } = await apiV2.post('/auth/login', { email, password });
    setSession(data.token, data.user);
    return data.user;
  } catch (error) {
    const { status, data } = error.response || {};
    throw new Error(REFUSED[status === 401 ? 'unauthorized' : data?.error] || v2ErrorMessage(error, 'Could not sign in'));
  }
}

/**
 * Ends the session here first, so nobody who sits down next can use it, also
 * when the server is slow or cannot be reached.
 */
export async function signOut() {
  const token = getSessionToken();
  clearSession();
  if (token) await apiV2.post('/auth/logout', undefined, { headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
}
