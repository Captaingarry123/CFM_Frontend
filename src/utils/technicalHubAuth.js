const TECHNICAL_HUB_AUTH_KEY = 'DexCentral:technicalHubAuth';

/** Drop any leftover browser flag from the old client-side hub login. */
export function clearTechnicalHubSession() {
  try {
    localStorage.removeItem(TECHNICAL_HUB_AUTH_KEY);
  } catch {
    /* ignore */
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
