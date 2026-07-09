import { api } from './api';

export const ACTIVE_PMS_SESSION_KEY = 'crewdex:activePmsSession';
export const PMS_SESSION_HISTORY_KEY = 'crewdex:pmsSessionHistory';

const readLocalHistory = () => {
  try {
    const raw = localStorage.getItem(PMS_SESSION_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
};

const writeLocalHistory = (rows) => {
  try {
    localStorage.setItem(PMS_SESSION_HISTORY_KEY, JSON.stringify(rows));
  } catch (_) {
    /* ignore quota errors */
  }
};

const sortSessions = (rows) =>
  [...rows].sort((a, b) => new Date(b.loginAt).getTime() - new Date(a.loginAt).getTime());

const mergeSessions = (apiRows = [], localRows = []) => {
  const map = new Map();
  [...localRows, ...apiRows].forEach((row) => {
    const key = row.sessionToken || row.id;
    if (!key) return;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, row);
      return;
    }
    map.set(key, {
      ...existing,
      ...row,
      logoutAt: row.logoutAt || existing.logoutAt,
      status: row.logoutAt ? 'offline' : row.status || existing.status,
    });
  });
  return sortSessions([...map.values()]);
};

const upsertLocalSession = (session) => {
  const rows = readLocalHistory();
  const key = session.sessionToken || session.id;
  const idx = rows.findIndex((row) => (row.sessionToken || row.id) === key);
  const next = { ...session };
  if (idx >= 0) rows[idx] = { ...rows[idx], ...next };
  else rows.unshift(next);
  writeLocalHistory(sortSessions(rows).slice(0, 200));
};

export const saveActivePmsSession = (session) => {
  try {
    localStorage.setItem(ACTIVE_PMS_SESSION_KEY, JSON.stringify(session));
  } catch (_) {
    /* ignore quota errors */
  }
};

export const readActivePmsSession = () => {
  try {
    const raw = localStorage.getItem(ACTIVE_PMS_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
};

export const clearActivePmsSession = () => {
  try {
    localStorage.removeItem(ACTIVE_PMS_SESSION_KEY);
  } catch (_) {
    /* ignore */
  }
};

const buildLocalSession = ({ contractId, crewMember, crewMemberFull, rank, vessel }) => {
  const sessionToken = `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  return {
    id: sessionToken,
    sessionToken,
    contractId: String(contractId || '').trim().toUpperCase(),
    crewMember: String(crewMemberFull || crewMember || '').trim(),
    rank: String(rank || '').trim(),
    vessel: String(vessel || '').trim(),
    status: 'online',
    loginAt: new Date().toISOString(),
    logoutAt: null,
    loginType: 'pms_launch',
    source: 'local',
  };
};

export const createPmsSession = async ({
  contractId,
  crewMember,
  crewMemberFull,
  rank,
  vessel,
}) => {
  try {
    const res = await api.post('/vessel/pms-sessions', {
      contractId,
      crewMember,
      crewMemberFull,
      rank,
      vessel,
      loginType: 'pms_launch',
    });
    const session = res.data?.session;
    if (session) {
      upsertLocalSession(session);
      return session;
    }
  } catch (_) {
    /* fall through to local backup */
  }

  const localSession = buildLocalSession({
    contractId,
    crewMember,
    crewMemberFull,
    rank,
    vessel,
  });
  upsertLocalSession(localSession);
  return localSession;
};

export const endPmsSession = async (sessionToken) => {
  if (!sessionToken) return null;

  const logoutAt = new Date().toISOString();
  const rows = readLocalHistory();
  const idx = rows.findIndex((row) => row.sessionToken === sessionToken);
  if (idx >= 0) {
    rows[idx] = { ...rows[idx], status: 'offline', logoutAt };
    writeLocalHistory(rows);
  }

  try {
    const res = await api.patch(
      `/vessel/pms-sessions/${encodeURIComponent(sessionToken)}/logout`
    );
    const session = res.data?.session;
    if (session) {
      upsertLocalSession(session);
      return session;
    }
  } catch (_) {
    /* local cache already updated */
  }

  return idx >= 0 ? rows[idx] : null;
};

export const fetchPmsSessionHistory = async (limit = 50) => {
  const localRows = readLocalHistory();
  try {
    const res = await api.get('/vessel/pms-sessions', { params: { limit } });
    const apiRows = Array.isArray(res.data?.sessions) ? res.data.sessions : [];
    const merged = mergeSessions(apiRows, localRows).slice(0, limit);
    writeLocalHistory(merged);
    return merged;
  } catch (_) {
    if (localRows.length > 0) {
      return sortSessions(localRows).slice(0, limit);
    }
    throw new Error('Unable to load PMS login history.');
  }
};

export const notifyPmsSessionUpdated = () => {
  window.dispatchEvent(new CustomEvent('crewdex:pms-session-updated'));
  try {
    localStorage.setItem('crewdex:pmsSessionHistoryPing', String(Date.now()));
  } catch (_) {
    /* ignore */
  }
};

export const logoutPmsSession = async () => {
  const active = readActivePmsSession();
  const sessionToken = active?.sessionToken;
  clearActivePmsSession();

  if (sessionToken) {
    try {
      await endPmsSession(sessionToken);
    } catch (_) {
      /* local cache already updated in endPmsSession */
    }
  }

  notifyPmsSessionUpdated();
};
