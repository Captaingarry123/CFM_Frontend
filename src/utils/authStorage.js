const TOKEN_KEY = 'token';
const SESSION_KEY = 'dexcrew_auth_session';
const TAB_ID_KEY = 'dexcrew_tab_id';
const LOGOUT_FLAG = 'dexcrew_explicit_logout';
const TAB_PREFIX = 'dexcrew_tab_auth:';
const STAFF_KEYS = ['staffActiveVesselId', 'staffPortalMode', 'staffPrimaryVesselName'];

const sessionStore = () => (typeof sessionStorage !== 'undefined' ? sessionStorage : null);
const legacyStore = () => (typeof localStorage !== 'undefined' ? localStorage : null);

function getTabId() {
  const session = sessionStore();
  if (!session) return 'default';
  let id = session.getItem(TAB_ID_KEY);
  if (!id) {
    id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    session.setItem(TAB_ID_KEY, id);
  }
  return id;
}

function backupStorageKey() {
  return `${TAB_PREFIX}${getTabId()}`;
}

function readBackup() {
  try {
    const raw = legacyStore()?.getItem(backupStorageKey());
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeBackup(snapshot) {
  if (!snapshot?.token) return;
  try {
    legacyStore()?.setItem(backupStorageKey(), JSON.stringify(snapshot));
  } catch {
    /* ignore quota errors */
  }
}

function snapshotFromSession() {
  const session = sessionStore();
  if (!session) return null;
  const token = session.getItem(TOKEN_KEY);
  if (!token) return null;
  let user = null;
  let userType = null;
  try {
    const parsed = JSON.parse(session.getItem(SESSION_KEY) || 'null');
    user = parsed?.user || null;
    userType = parsed?.userType || null;
  } catch {
    user = null;
  }
  const staff = {};
  STAFF_KEYS.forEach((key) => {
    staff[key] = session.getItem(key) || '';
  });
  return { token, user, userType, staff };
}

function applySnapshot(snapshot) {
  if (!snapshot?.token) return;
  const session = sessionStore();
  if (!session) return;
  session.setItem(TOKEN_KEY, snapshot.token);
  if (snapshot.user) {
    session.setItem(SESSION_KEY, JSON.stringify({
      user: snapshot.user,
      userType: snapshot.userType || null,
    }));
  }
  STAFF_KEYS.forEach((key) => {
    const value = snapshot.staff?.[key];
    if (value) session.setItem(key, value);
  });
}

function claimLegacyIntoThisTab() {
  const session = sessionStore();
  const legacy = legacyStore();
  if (!session || !legacy || session.getItem(TOKEN_KEY)) return;
  const legacyToken = legacy.getItem(TOKEN_KEY);
  if (!legacyToken) return;
  session.setItem(TOKEN_KEY, legacyToken);
  const legacySession = legacy.getItem(SESSION_KEY);
  if (legacySession) session.setItem(SESSION_KEY, legacySession);
  STAFF_KEYS.forEach((key) => {
    const value = legacy.getItem(key);
    if (value && !session.getItem(key)) session.setItem(key, value);
  });
}

function persistSnapshot() {
  const snapshot = snapshotFromSession();
  if (snapshot) writeBackup(snapshot);
}

const PMS_HANDOFF_KEY = 'crewdex:pmsAuthHandoff';
/** Where services/v2/apiV2Client.js keeps the login of the new backend. */
const V2_KEYS = ['dx.v2.token', 'dx.v2.user'];

/**
 * Copy this tab's vessel login into a one-time handoff so TechDex PMS,
 * opened in a new tab, stays signed in as the same portal user.
 */
export function createPmsAuthHandoff(portalSession) {
  const snapshot = snapshotFromSession();
  if (!snapshot?.token) return null;
  const nonce = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  const payload = {
    nonce,
    expiresAt: Date.now() + 60 * 1000,
    snapshot,
    portalSession: portalSession || null,
    v2: V2_KEYS.map((key) => sessionStore()?.getItem(key) || ''),
  };
  try {
    legacyStore()?.setItem(PMS_HANDOFF_KEY, JSON.stringify(payload));
  } catch {
    return null;
  }
  return nonce;
}

/** Apply a PMS launch handoff before auth is read. One-time, same browser only. */
export function consumePmsAuthHandoff() {
  if (typeof window === 'undefined') return false;
  let url;
  try {
    url = new URL(window.location.href);
  } catch {
    return false;
  }
  if (!url.pathname.startsWith('/vessel/techdex-pms')) return false;
  const nonce = url.searchParams.get('pmsHandoff');
  if (!nonce) return false;

  let payload = null;
  try {
    payload = JSON.parse(legacyStore()?.getItem(PMS_HANDOFF_KEY) || 'null');
  } catch {
    payload = null;
  }
  try {
    legacyStore()?.removeItem(PMS_HANDOFF_KEY);
  } catch {
    /* ignore */
  }

  url.searchParams.delete('pmsHandoff');
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState({}, '', next || url.pathname);

  if (!payload?.snapshot?.token || payload.nonce !== nonce || Number(payload.expiresAt) < Date.now()) {
    return false;
  }

  const session = sessionStore();
  session?.removeItem(LOGOUT_FLAG);
  applySnapshot(payload.snapshot);
  persistSnapshot();
  if (payload.v2?.[0]) V2_KEYS.forEach((key, i) => session?.setItem(key, payload.v2[i]));

  if (payload.portalSession) {
    try {
      const serialized = JSON.stringify(payload.portalSession);
      session?.setItem('crewPortalSession', serialized);
      legacyStore()?.setItem('crewPortalSession', serialized);
    } catch {
      /* ignore quota errors */
    }
  }
  return true;
}

function hydrate() {
  consumePmsAuthHandoff();
  const session = sessionStore();
  if (!session) return;
  if (session.getItem(LOGOUT_FLAG) === '1') return;
  if (!session.getItem(TOKEN_KEY)) {
    const backup = readBackup();
    if (backup?.token) applySnapshot(backup);
    else claimLegacyIntoThisTab();
  }
  persistSnapshot();
}

export function getAuthToken() {
  hydrate();
  return sessionStore()?.getItem(TOKEN_KEY) || '';
}

export function setAuthToken(token) {
  const session = sessionStore();
  if (!session) return;
  if (token) {
    session.removeItem(LOGOUT_FLAG);
    session.setItem(TOKEN_KEY, token);
    persistSnapshot();
  } else {
    session.removeItem(TOKEN_KEY);
  }
  // Lets the realtime socket reconnect with the new token (see services/socket.js).
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('dexcentral:auth-token-changed'));
  }
}

export function readAuthSession() {
  hydrate();
  try {
    if (!sessionStore()?.getItem(TOKEN_KEY)) return null;
    const raw = sessionStore()?.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.user) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeAuthSession(userData, type) {
  if (!userData) return;
  const session = sessionStore();
  if (!session) return;
  session.removeItem(LOGOUT_FLAG);
  session.setItem(SESSION_KEY, JSON.stringify({
    user: userData,
    userType: type || null,
  }));
  persistSnapshot();
}

export function getStaffValue(key) {
  hydrate();
  return sessionStore()?.getItem(key) || '';
}

export function setStaffValue(key, value) {
  const session = sessionStore();
  if (!session) return;
  if (value) session.setItem(key, value);
  else session.removeItem(key);
  persistSnapshot();
}

export function clearTabSession() {
  const session = sessionStore();
  const legacy = legacyStore();
  const tabId = session?.getItem(TAB_ID_KEY);
  if (session) {
    session.setItem(LOGOUT_FLAG, '1');
    [TOKEN_KEY, SESSION_KEY, ...STAFF_KEYS].forEach((key) => session.removeItem(key));
  }
  if (legacy) {
    [TOKEN_KEY, SESSION_KEY, ...STAFF_KEYS].forEach((key) => legacy.removeItem(key));
    if (tabId) legacy.removeItem(`${TAB_PREFIX}${tabId}`);
  }
}
