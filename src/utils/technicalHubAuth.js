import { TECHNICAL_HUB_AUTH_KEY, TECHNICAL_HUB_CREDENTIALS } from '../constants/technicalRoleLogins';

export function setTechnicalHubSession() {
  try {
    localStorage.setItem(
      TECHNICAL_HUB_AUTH_KEY,
      JSON.stringify({
        email: TECHNICAL_HUB_CREDENTIALS.email,
        loggedInAt: Date.now(),
      })
    );
  } catch {
    /* ignore storage failures */
  }
}

export function clearTechnicalHubSession() {
  try {
    localStorage.removeItem(TECHNICAL_HUB_AUTH_KEY);
  } catch {
    /* ignore */
  }
}

export function hasTechnicalHubSession() {
  try {
    return Boolean(localStorage.getItem(TECHNICAL_HUB_AUTH_KEY));
  } catch {
    return false;
  }
}

export function isTechnicalHubUser(user) {
  if (!user) return false;
  const portal = String(user.loginPortal || '').toLowerCase();
  const role = String(user.loginRole || '').toLowerCase();
  if (portal === 'technical' && !role) return true;
  if (role === 'technical-hub') return true;
  const designation = String(user.staffDesignation || user.designation || '').toLowerCase();
  return designation.includes('operations hub') || designation.includes('operational hub');
}
