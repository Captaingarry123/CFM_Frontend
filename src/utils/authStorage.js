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

function hydrate() {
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
  if (tabId) legacy?.removeItem(`${TAB_PREFIX}${tabId}`);
}
