/**
 * Crash reporting (Sentry)
 *
 * WHY: Without this, a crash in production is invisible unless a user reports
 * it, and the stack trace points into minified code. With it, every crash
 * arrives in Sentry with the original file and line (via source maps that are
 * uploaded at build time and never served to users), the portal, the user ID,
 * and the API request ID.
 *
 * HOW:
 * - Only active when REACT_APP_SENTRY_DSN is set at build time. Local dev and
 *   builds without the variable send nothing.
 * - We send the user's ID and role only, never name, email or tokens
 *   (sendDefaultPii: false).
 * - Failed API calls (5xx and network errors) are reported with their request
 *   ID so the backend log can be found. 4xx errors are normal app flow
 *   (validation, permissions) and are not reported.
 */
import * as Sentry from '@sentry/react';
import { requestIdFromAxiosError } from './requestId';

let enabled = false;

export function initCrashReporting() {
  const dsn = process.env.REACT_APP_SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    environment: process.env.REACT_APP_SENTRY_ENVIRONMENT || process.env.NODE_ENV,
    // Must match the release name used when uploading source maps
    // (scripts/upload-sourcemaps.js), otherwise Sentry can't map lines.
    release: process.env.REACT_APP_RELEASE || undefined,
    sendDefaultPii: false,
    // Errors only; no performance tracing yet, to stay inside the free tier.
    tracesSampleRate: 0,
  });
  enabled = true;
}

/** First path segment after the role prefix, e.g. /client/crewing-officer/... -> crewing-officer */
export function portalFromPath(pathname = '') {
  const parts = String(pathname).split('/').filter(Boolean);
  return parts[1] || parts[0] || 'root';
}

export function setCrashUser(user) {
  if (!enabled) return;
  if (!user) {
    Sentry.setUser(null);
    return;
  }
  Sentry.setUser({ id: String(user._id || user.id || 'unknown') });
  Sentry.setTag('role', user.role || user.staffRole || 'unknown');
}

export function reportApiError(error) {
  if (!enabled) return;
  const status = error?.response?.status;
  if (status && status < 500) return;
  Sentry.withScope((scope) => {
    scope.setTag('request_id', requestIdFromAxiosError(error) || 'none');
    scope.setTag('api_status', status ? String(status) : 'network');
    scope.setExtra('api_url', error?.config?.url);
    scope.setExtra('api_method', error?.config?.method);
    Sentry.captureException(error);
  });
}

export { Sentry };
