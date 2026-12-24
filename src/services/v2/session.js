/** Signing in to and out of the new backend. */
import { apiV2, clearSession, setSession, v2ErrorMessage } from './apiV2Client';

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

/** Always ends the session here, also when the server cannot be reached. */
export async function signOut() {
  await apiV2.post('/auth/logout').catch(() => {});
  clearSession();
}
