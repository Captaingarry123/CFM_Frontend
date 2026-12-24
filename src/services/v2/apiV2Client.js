/**
 * HTTP client for the new DexCentral backend (/api/v2).
 *
 * WHY a separate client: the v2 backend has its own login, short-lived tokens
 * and error format ({ error, message, details, requestId }). Mixing it into
 * src/utils/api.js would tie the old and new sign-in flows together. When every
 * portal has moved to v2, this becomes the only client and api.js goes.
 *
 * HOW:
 * - Base URL: REACT_APP_API_V2_URL (e.g. http://localhost:4000 in development).
 *   Empty in AWS, where the website and API share one domain.
 * - The token is kept in sessionStorage: it ends when the tab closes, and a
 *   copied link does not carry a session into another tab.
 * - Tokens last 15 minutes. We renew one 2 minutes before it expires while the
 *   tab is open. The server still ends the session at the user's access end date.
 * - Every request sends X-Request-Id; error messages show it so a support
 *   ticket can quote the exact backend log line.
 * - A 401 means the session is over: we clear it and tell the portal to show
 *   the sign-in screen (event 'dexcentral:v2-signed-out').
 */
import axios from 'axios';
import { REQUEST_ID_HEADER, newRequestId } from '../../observability/requestId';

const TOKEN_KEY = 'dx.v2.token';
const USER_KEY = 'dx.v2.user';
export const SIGNED_OUT_EVENT = 'dexcentral:v2-signed-out';

const trimSlash = (v = '') => v.replace(/\/+$/, '');
const baseHost = () => {
  if (process.env.REACT_APP_API_V2_URL !== undefined) return trimSlash(process.env.REACT_APP_API_V2_URL);
  return process.env.NODE_ENV === 'production' ? '' : 'http://localhost:4000';
};

export const apiV2 = axios.create({ baseURL: `${baseHost()}/api/v2`, timeout: 30000 });

let renewTimer = null;

function readStorage(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null; // storage blocked (private mode): behave as signed out
  }
}

/** Seconds-since-epoch expiry from a JWT, or null. Only used to schedule renewal; the server checks validity. */
function tokenExpiry(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' ? payload.exp : null;
  } catch {
    return null;
  }
}

function scheduleRenewal(token) {
  if (renewTimer) clearTimeout(renewTimer);
  const exp = tokenExpiry(token);
  if (!exp) return;
  const wait = Math.max(5000, exp * 1000 - Date.now() - 120000);
  renewTimer = setTimeout(async () => {
    try {
      const { data } = await apiV2.post('/auth/refresh');
      setSession(data.token, getSessionUser());
    } catch {
      // The request interceptor below handles a 401 by signing out.
    }
  }, wait);
}

export function getSessionToken() {
  return readStorage(TOKEN_KEY);
}

export function getSessionUser() {
  try {
    return JSON.parse(readStorage(USER_KEY) || 'null');
  } catch {
    return null;
  }
}

export function setSession(token, user) {
  window.sessionStorage.setItem(TOKEN_KEY, token);
  window.sessionStorage.setItem(USER_KEY, JSON.stringify(user || null));
  scheduleRenewal(token);
}

export function clearSession() {
  if (renewTimer) clearTimeout(renewTimer);
  renewTimer = null;
  try {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(USER_KEY);
  } catch {
    // nothing to clear
  }
}

/** Call once at start-up so a reloaded tab keeps renewing its token. */
export function resumeSession() {
  const token = getSessionToken();
  if (token) scheduleRenewal(token);
  return token ? getSessionUser() : null;
}

apiV2.interceptors.request.use((config) => {
  const token = getSessionToken();
  const headers = config.headers || {};
  if (token) headers.Authorization = `Bearer ${token}`;
  headers[REQUEST_ID_HEADER] = newRequestId();
  return { ...config, headers };
});

apiV2.interceptors.response.use(
  (res) => res,
  (error) => {
    const isLogin = String(error?.config?.url || '').includes('/auth/login');
    if (error?.response?.status === 401 && !isLogin) {
      clearSession();
      window.dispatchEvent(new CustomEvent(SIGNED_OUT_EVENT));
    }
    return Promise.reject(error);
  }
);

/**
 * One readable message from any v2 error, with field problems and the request id.
 * Example: "Some fields are missing or invalid: imo: IMO number must be 7 digits (ref 3f2a…)".
 */
export function v2ErrorMessage(error, fallback = 'Something went wrong') {
  const body = error?.response?.data;
  if (!error?.response) return 'Cannot reach the server. Check your connection and try again.';
  let msg = body?.message || fallback;
  if (Array.isArray(body?.details) && body.details.length) {
    msg += `: ${body.details.map((d) => (d.field ? `${d.field}: ${d.message}` : d.message)).join('; ')}`;
  }
  const ref = body?.requestId || error?.response?.headers?.[REQUEST_ID_HEADER.toLowerCase()];
  return ref ? `${msg} (ref ${String(ref).slice(0, 8)})` : msg;
}
