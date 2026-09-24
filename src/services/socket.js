import { io } from 'socket.io-client';

let socket = null;

function getSocketUrl() {
  if (process.env.REACT_APP_SOCKET_URL) {
    return process.env.REACT_APP_SOCKET_URL;
  }
  if (process.env.REACT_APP_API_URL) {
    try {
      const url = new URL(process.env.REACT_APP_API_URL);
      return `${url.protocol}//${url.hostname}${url.port ? ':' + url.port : ''}`;
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return 'http://localhost:5000';
  }
  return typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5000';
}

export function getSocket() {
  if (!socket) {
    const socketUrl = getSocketUrl();
    socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      withCredentials: true,
      autoConnect: true,
    });

    socket.on('connect', () => {
      console.log('⚡ [Socket.IO Client] Connected to server:', socket.id);
    });

    socket.on('connect_error', (err) => {
      console.warn('⚡ [Socket.IO Client] Connection error:', err.message);
    });

    socket.on('disconnect', (reason) => {
      console.log('⚡ [Socket.IO Client] Disconnected:', reason);
    });
  }
  return socket;
}

export function emitGanttUpdate(data) {
  try {
    const s = getSocket();
    if (s && s.connected) {
      s.emit('gantt:update', data);
    }
  } catch (e) {
    console.warn('Socket emit error:', e);
  }
}

export function emitSignOnOffChange(data) {
  try {
    const s = getSocket();
    if (s && s.connected) {
      s.emit('signonoff:change', data);
    }
  } catch (e) {
    console.warn('Socket emit error:', e);
  }
}

export function emitCrewChangeDelete(id) {
  try {
    const s = getSocket();
    if (s && s.connected) {
      s.emit('crew_change:delete', { id });
    }
  } catch (e) {
    console.warn('Socket emit error:', e);
  }
}

export function subscribeToGanttUpdates(callback) {
  const s = getSocket();
  if (!s) return () => {};

  const handler = (data) => {
    try {
      callback(data);
    } catch (e) {
      console.error('[Socket.IO] Gantt update callback error:', e);
    }
  };

  s.on('gantt:schedule_updated', handler);
  return () => {
    s.off('gantt:schedule_updated', handler);
  };
}

/** Live data events for F02 Approvals, F03 Audit, F04 Certificates */
export const LIVE_EVENTS = {
  CERTIFICATE: 'certificate:updated',
  APPROVAL: 'approval:updated',
  AUDIT: 'audit:updated',
  MESSAGE: 'message:updated',
  ASSIGNMENT: 'assignment:updated',
  NOTIFICATION: 'notification:updated',
};

export const PORTAL_LIVE_EVENTS = [
  'crew_change:created',
  'crew_change:updated',
  'crew_change:deleted',
  LIVE_EVENTS.CERTIFICATE,
  LIVE_EVENTS.APPROVAL,
  LIVE_EVENTS.AUDIT,
  LIVE_EVENTS.MESSAGE,
  LIVE_EVENTS.ASSIGNMENT,
  LIVE_EVENTS.NOTIFICATION,
];

export const CERTIFICATE_REFRESH_EVENTS = [LIVE_EVENTS.CERTIFICATE, LIVE_EVENTS.APPROVAL];
export const AUDIT_REFRESH_EVENTS = [LIVE_EVENTS.AUDIT];
export const MESSAGE_REFRESH_EVENTS = [LIVE_EVENTS.MESSAGE];
export const ASSIGNMENT_REFRESH_EVENTS = [LIVE_EVENTS.ASSIGNMENT, LIVE_EVENTS.APPROVAL];
export const CREW_CHANGE_REFRESH_EVENTS = [
  'crew_change:created',
  'crew_change:updated',
  'crew_change:deleted',
  LIVE_EVENTS.APPROVAL,
];
export const EMERGENCY_REFRESH_EVENTS = [LIVE_EVENTS.NOTIFICATION];

export const VESSEL_POSITION_EVENT = 'vessel:position:updated';

export const AGENT_EVENTS = {
  CREATED: 'agent:created',
  UPDATED: 'agent:updated',
  STATUS: 'agent:status:updated',
};

let agentsSocket = null;
let agentsToken = '';

export function getAgentsSocket() {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('token') || '';
  if (!token) return null;
  if (agentsSocket && agentsToken === token) return agentsSocket;
  if (agentsSocket) {
    agentsSocket.removeAllListeners();
    agentsSocket.disconnect();
    agentsSocket = null;
  }
  agentsToken = token;
  agentsSocket = io(`${getSocketUrl()}/agents`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return agentsSocket;
}

export function subscribeToAgentUpdates(callback) {
  const s = getAgentsSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Agent update callback error:', e);
    }
  };
  const events = [AGENT_EVENTS.CREATED, AGENT_EVENTS.UPDATED, AGENT_EVENTS.STATUS];
  events.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    events.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function mergeAgentRecord(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const id = String(record.agentId || record.id || record._id || '');
  if (!id) return Array.isArray(list) ? list : [];
  const rest = (Array.isArray(list) ? list : []).filter(
    (row) => String(row.agentId || row.id || row._id || '') !== id
      && String(row._id || '') !== String(record._id || '')
  );
  return [record, ...rest];
}

let positionsSocket = null;
let positionsToken = '';

export function getPositionsSocket() {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('token') || '';
  if (!token) return null;
  if (positionsSocket && positionsToken === token) return positionsSocket;
  if (positionsSocket) {
    positionsSocket.removeAllListeners();
    positionsSocket.disconnect();
    positionsSocket = null;
  }
  positionsToken = token;
  positionsSocket = io(`${getSocketUrl()}/positions`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return positionsSocket;
}

export function disconnectPositionsSocket() {
  if (!positionsSocket) return;
  positionsSocket.removeAllListeners();
  positionsSocket.disconnect();
  positionsSocket = null;
  positionsToken = '';
}

export function subscribeToVesselPositions(callback) {
  const s = getPositionsSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Vessel position callback error:', e);
    }
  };
  s.on(VESSEL_POSITION_EVENT, handler);
  return () => {
    s.off(VESSEL_POSITION_EVENT, handler);
  };
}

export function mergeEmergencyRecord(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const id = String(record.notificationId || record.id || record._id || '').trim();
  if (!id) return Array.isArray(list) ? list : [];
  const rest = (Array.isArray(list) ? list : []).filter(
    (row) => String(row.notificationId || row.id || row._id || '') !== id
  );
  return [record, ...rest].sort(
    (a, b) => new Date(b.sentAt || b.createdAt || 0) - new Date(a.sentAt || a.createdAt || 0)
  );
}

export function mergeAssignmentRecord(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const id = String(record.id || record._id || record.assignmentId || '').trim();
  if (!id) return Array.isArray(list) ? list : [];
  const rest = (Array.isArray(list) ? list : []).filter(
    (row) => String(row.id || row._id || row.assignmentId || '') !== id
  );
  return [record, ...rest].sort(
    (a, b) => new Date(b.createdAt || b.startDate || 0) - new Date(a.createdAt || a.startDate || 0)
  );
}

function isEmergencySocketPayload(payload = {}) {
  const record = payload.record || payload;
  if (record?.channel === 'emergency') return true;
  const ref = String(record?.notificationId || record?.id || '');
  return ref.startsWith('EMR-');
}

/** Instant F11 emergency row patch (no debounce). */
export function subscribeToEmergencyUpdates(callback) {
  return subscribeToLiveEvents([LIVE_EVENTS.NOTIFICATION], (payload) => {
    if (!isEmergencySocketPayload(payload)) return;
    try {
      callback({
        action: payload.action || 'updated',
        record: payload.record || payload,
      });
    } catch (e) {
      console.error('[Socket.IO] Emergency update callback error:', e);
    }
  });
}

/** Instant assignment row patch (no debounce). */
export function subscribeToAssignmentUpdates(callback) {
  return subscribeToLiveEvents([LIVE_EVENTS.ASSIGNMENT], (payload) => {
    const record = payload?.assignment || payload?.record;
    if (!record) return;
    try {
      callback({
        action: payload.action || 'updated',
        record,
      });
    } catch (e) {
      console.error('[Socket.IO] Assignment update callback error:', e);
    }
  });
}

export function subscribeToLiveEvents(events, callback) {
  const s = getSocket();
  if (!s || !Array.isArray(events) || !events.length) return () => {};

  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Live event callback error:', e);
    }
  };

  events.forEach((event) => s.on(event, handler));
  return () => {
    events.forEach((event) => s.off(event, handler));
  };
}

/**
 * Debounced live refresh for portal tables — Socket.io events only, no polling.
 */
export function subscribeToLiveRefresh(events, refreshFn, debounceMs = 800) {
  if (typeof refreshFn !== 'function') return () => {};
  let timer = null;

  const debounced = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      refreshFn();
    }, debounceMs);
  };

  const unsub = subscribeToLiveEvents(events, debounced);
  return () => {
    if (timer) clearTimeout(timer);
    unsub();
  };
}

/** Crew changes + certificates + approvals + audit (all Phase 1 live screens). */
export function subscribeToPortalLiveRefresh(refreshFn, debounceMs = 600) {
  return subscribeToLiveRefresh(PORTAL_LIVE_EVENTS, refreshFn, debounceMs);
}

/** Merge one crew-change record into a list (instant socket patch). */
export function mergeCrewChangeRecord(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const id = String(record._id || record.id || '').trim();
  if (!id) return Array.isArray(list) ? list : [];
  const rest = (Array.isArray(list) ? list : []).filter(
    (row) => String(row._id || row.id || '') !== id
  );
  return [record, ...rest].sort(
    (a, b) => new Date(b.targetDate || b.createdAt || 0) - new Date(a.targetDate || a.createdAt || 0)
  );
}

export function subscribeToCrewChanges(callback) {
  const s = getSocket();
  if (!s) return () => {};

  const createdHandler = (data) => {
    try {
      callback({ type: 'created', data });
    } catch (e) {
      console.error('[Socket.IO] Crew change created callback error:', e);
    }
  };

  const updatedHandler = (data) => {
    try {
      callback({ type: 'updated', data });
    } catch (e) {
      console.error('[Socket.IO] Crew change updated callback error:', e);
    }
  };

  const deletedHandler = (data) => {
    try {
      callback({ type: 'deleted', data });
    } catch (e) {
      console.error('[Socket.IO] Crew change deleted callback error:', e);
    }
  };

  s.on('crew_change:created', createdHandler);
  s.on('crew_change:updated', updatedHandler);
  s.on('crew_change:deleted', deletedHandler);

  return () => {
    s.off('crew_change:created', createdHandler);
    s.off('crew_change:updated', updatedHandler);
    s.off('crew_change:deleted', deletedHandler);
  };
}

export default {
  getSocket,
  emitGanttUpdate,
  emitSignOnOffChange,
  emitCrewChangeDelete,
  subscribeToGanttUpdates,
  subscribeToCrewChanges,
  mergeEmergencyRecord,
  mergeAssignmentRecord,
  subscribeToEmergencyUpdates,
  subscribeToAssignmentUpdates,
  LIVE_EVENTS,
  PORTAL_LIVE_EVENTS,
  subscribeToLiveEvents,
  subscribeToLiveRefresh,
  subscribeToPortalLiveRefresh,
  getPositionsSocket,
  disconnectPositionsSocket,
  subscribeToVesselPositions,
  VESSEL_POSITION_EVENT,
};
