/**
 * Portal host + light/dark detection for modals portaled outside the React tree.
 * Crewing Assistant uses `.ca-portal` + `.ca-theme-dark` (light is default).
 * Crewing Officer / CM / Supt use explicit `*-theme-light` classes on dark defaults.
 */

const LIGHT_PORTAL_QUERY =
  '.ca-portal:not(.ca-theme-dark), '
  + '.crewing-co-portal.co-theme-light, '
  + '.crewing-supt-portal.co-theme-light, '
  + '.crewing-supt-portal.supt-theme-light, '
  + '.cm-portal-dom-root.cm-theme-light, '
  + '.cm-portal-app.cm-theme-light, '
  + '.ca-co-embedded-host.co-theme-light';

const LIGHT_MARKER_CLASSES = [
  'co-theme-light',
  'cm-theme-light',
  'supt-theme-light',
  'ca-theme-light',
];

export function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.ca-portal')
    || document.querySelector('.crewing-co-portal')
    || document.querySelector('.crewing-supt-portal')
    || document.querySelector('.cm-portal-dom-root')
    || document.querySelector('.cm-portal-app')
    || document.querySelector('.ca-co-embedded-host')
    || document.querySelector('.crew-portal')
    || document.body
  );
}

function hasLightMarker(node) {
  if (!node?.classList) return false;
  return LIGHT_MARKER_CLASSES.some((cls) => node.classList.contains(cls));
}

function walkHostForLight(host) {
  let node = host;
  while (node && node !== document.documentElement) {
    if (node.classList?.contains('ca-portal')) {
      return !node.classList.contains('ca-theme-dark');
    }
    if (node.classList?.contains('crewing-co-portal')) {
      return node.classList.contains('co-theme-light');
    }
    if (node.classList?.contains('crewing-supt-portal')) {
      return node.classList.contains('co-theme-light') || node.classList.contains('supt-theme-light');
    }
    if (node.classList?.contains('cm-portal-dom-root') || node.classList?.contains('cm-portal-app')) {
      return node.classList.contains('cm-theme-light');
    }
    if (hasLightMarker(node)) return true;
    node = node.parentElement;
  }
  return false;
}

/** True when the active portal shell is in a light colour scheme. */
export function isLightPortal(host) {
  if (typeof document === 'undefined') return true;
  if (host && host !== document.body) {
    if (walkHostForLight(host)) return true;
    if (host.classList?.contains('ca-portal') && !host.classList.contains('ca-theme-dark')) {
      return true;
    }
  }
  return Boolean(document.querySelector(LIGHT_PORTAL_QUERY));
}

/** True when the active portal shell is in a dark colour scheme. */
export function isDarkPortal(host) {
  return !isLightPortal(host);
}

/** Leading-space class for `co-modal-overlay` when the portal is light-themed. */
export function coModalThemeClass(host) {
  return isLightPortal(host) ? ' co-theme-light' : '';
}
