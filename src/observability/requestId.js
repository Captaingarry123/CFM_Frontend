/**
 * Request IDs
 *
 * WHY: When something fails, we need to match the error the user saw in the
 * browser to the exact backend log line. Every API call carries an
 * `X-Request-Id` header; the backend should log it and echo it back. Crash
 * reports (see sentry.js) include the same ID.
 *
 * HOW: a random UUID per request. crypto.randomUUID exists in all browsers we
 * support over HTTPS; the fallback covers http://localhost and old browsers.
 */
export const REQUEST_ID_HEADER = 'X-Request-Id';

export function newRequestId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 14)}`;
}

/** Reads the request ID from an axios error (request we sent or response header). */
export function requestIdFromAxiosError(error) {
  const sent = error?.config?.headers?.[REQUEST_ID_HEADER];
  const echoed = error?.response?.headers?.[REQUEST_ID_HEADER.toLowerCase()];
  return echoed || sent || null;
}
