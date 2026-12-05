import { io } from 'socket.io-client';
import { getAuthToken } from '../utils/authStorage';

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
      // Send the session token so the server puts this socket in its own tenant's
      // room. Without it the socket receives no tenant data (security fix C5).
      // A function, so every reconnect sends the current token.
      auth: (cb) => cb({ token: getAuthToken() || '' }),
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

    // After login or logout, reconnect so the server re-checks the token and
    // moves this socket into (or out of) the tenant room.
    if (typeof window !== 'undefined') {
      window.addEventListener('dexcentral:auth-token-changed', () => {
        if (!socket) return;
        socket.disconnect();
        socket.connect();
      });
    }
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
  CREW: 'crew:updated',
  TRAVEL: 'travel:updated',
  TRAVEL_CREATED: 'travel:created',
  TRAVEL_STATUS: 'travel:status:updated',
  TRAVEL_APPROVAL: 'travel:approval:updated',
  TRAVEL_BOOKING: 'travel:booking:updated',
  TRAVEL_VISA: 'travel:visa:updated',
  ACCOMMODATION: 'accommodation:updated',
  ACCOMMODATION_CREATED: 'accommodation:created',
  ACCOMMODATION_STATUS: 'accommodation:status:updated',
  ACCOMMODATION_REVIEWED: 'accommodation:reviewed',
  ACCOMMODATION_VERIFIED: 'accommodation:verified',
  TASK: 'task:updated',
  TRAINING: 'training:updated',
  RECRUITMENT: 'recruitment:updated',
  BUDGET: 'budget:updated',
  LEAVE: 'leave:updated',
  GRIEVANCE: 'grievance:updated',
  GRIEVANCE_CREATED: 'grievance:created',
  GRIEVANCE_STATUS: 'grievance:status:updated',
  GRIEVANCE_ESCALATED: 'grievance:escalated',
  GRIEVANCE_CLOSED: 'grievance:closed',
  MEETING: 'meeting:updated',
  MEETING_CREATED: 'meeting:created',
  MEETING_MINUTES: 'meeting:minutes:updated',
  MEETING_ACTION_ITEM: 'meeting:action-item:updated',
  MEETING_COMPLETED: 'meeting:completed',
  MEETING_CLOSED: 'meeting:closed',
  PAYROLL: 'payroll:updated',
  PRODUCT_PREVIEW: 'product_preview:updated',
  PRODUCT_PREVIEW_ACCESS: 'product_preview:access_updated',
  PRODUCT_PREVIEW_WALKTHROUGH: 'product_preview:walkthrough_visibility',
  PRODUCT_PREVIEW_VIEW: 'product_preview:view_updated',
  PRODUCT_PREVIEW_ACCESS_REQUEST: 'product_preview:access_request',
  PRODUCT_PREVIEW_DEMO_REQUEST: 'product_preview:demo_request',
  STAFF_UPDATED: 'staff:updated',
  STAFF_VESSELS_UPDATED: 'staff:assigned_vessels_updated',
  FLEET_VESSELS_UPDATED: 'fleet:vessels_updated',
  USER: 'user:updated',
  USER_CREATED: 'user:created',
  VESSEL: 'vessel:updated',
  VESSEL_CREATED: 'vessel:created',
  DEMO_LOGIN: 'demo_login:updated',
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
  LIVE_EVENTS.CREW,
  LIVE_EVENTS.TRAVEL,
  LIVE_EVENTS.ACCOMMODATION,
  LIVE_EVENTS.TASK,
  LIVE_EVENTS.TRAINING,
  LIVE_EVENTS.RECRUITMENT,
  LIVE_EVENTS.BUDGET,
  LIVE_EVENTS.LEAVE,
  LIVE_EVENTS.GRIEVANCE,
  LIVE_EVENTS.GRIEVANCE_CREATED,
  LIVE_EVENTS.GRIEVANCE_STATUS,
  LIVE_EVENTS.GRIEVANCE_ESCALATED,
  LIVE_EVENTS.GRIEVANCE_CLOSED,
  LIVE_EVENTS.PAYROLL,
  LIVE_EVENTS.USER,
  LIVE_EVENTS.USER_CREATED,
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
export const CREW_REFRESH_EVENTS = [LIVE_EVENTS.CREW, LIVE_EVENTS.ASSIGNMENT, 'crew_change:updated'];
export const STAFF_VESSEL_REFRESH_EVENTS = [
  LIVE_EVENTS.STAFF_UPDATED,
  LIVE_EVENTS.STAFF_VESSELS_UPDATED,
  LIVE_EVENTS.FLEET_VESSELS_UPDATED,
];
export const KPI_REFRESH_EVENTS = [...PORTAL_LIVE_EVENTS];
export const TRAVEL_REFRESH_EVENTS = [
  LIVE_EVENTS.TRAVEL,
  LIVE_EVENTS.TRAVEL_CREATED,
  LIVE_EVENTS.TRAVEL_STATUS,
  LIVE_EVENTS.TRAVEL_APPROVAL,
  LIVE_EVENTS.TRAVEL_BOOKING,
  LIVE_EVENTS.TRAVEL_VISA,
  LIVE_EVENTS.BUDGET,
  LIVE_EVENTS.GRIEVANCE,
  LIVE_EVENTS.GRIEVANCE_CREATED,
  LIVE_EVENTS.GRIEVANCE_STATUS,
  LIVE_EVENTS.GRIEVANCE_ESCALATED,
  LIVE_EVENTS.GRIEVANCE_CLOSED,
  LIVE_EVENTS.APPROVAL,
];
export const ACCOMMODATION_REFRESH_EVENTS = [
  LIVE_EVENTS.ACCOMMODATION,
  LIVE_EVENTS.ACCOMMODATION_CREATED,
  LIVE_EVENTS.ACCOMMODATION_STATUS,
  LIVE_EVENTS.ACCOMMODATION_REVIEWED,
  LIVE_EVENTS.ACCOMMODATION_VERIFIED,
];
export const TASK_REFRESH_EVENTS = [LIVE_EVENTS.TASK, LIVE_EVENTS.NOTIFICATION];
export const USER_REFRESH_EVENTS = [
  LIVE_EVENTS.USER,
  LIVE_EVENTS.USER_CREATED,
  LIVE_EVENTS.STAFF_UPDATED,
  LIVE_EVENTS.STAFF_VESSELS_UPDATED,
];
/** Superintendents table — users, vessel assignments, tasks, crew changes. */
export const SUPERINTENDENTS_REFRESH_EVENTS = [
  ...USER_REFRESH_EVENTS,
  LIVE_EVENTS.FLEET_VESSELS_UPDATED,
  LIVE_EVENTS.TASK,
  ...CREW_CHANGE_REFRESH_EVENTS,
];
export const VESSEL_REGISTER_REFRESH_EVENTS = [
  LIVE_EVENTS.VESSEL,
  LIVE_EVENTS.VESSEL_CREATED,
  LIVE_EVENTS.FLEET_VESSELS_UPDATED,
];
export const TRAINING_REFRESH_EVENTS = [LIVE_EVENTS.TRAINING, LIVE_EVENTS.CERTIFICATE];
export const RECRUITMENT_REFRESH_EVENTS = [LIVE_EVENTS.RECRUITMENT, LIVE_EVENTS.CREW];
export const BUDGET_REFRESH_EVENTS = [LIVE_EVENTS.BUDGET, LIVE_EVENTS.TRAVEL, LIVE_EVENTS.APPROVAL];
export const GRIEVANCE_REFRESH_EVENTS = [
  LIVE_EVENTS.GRIEVANCE,
  LIVE_EVENTS.GRIEVANCE_CREATED,
  LIVE_EVENTS.GRIEVANCE_STATUS,
  LIVE_EVENTS.GRIEVANCE_ESCALATED,
  LIVE_EVENTS.GRIEVANCE_CLOSED,
];
/** F27 — debounced list + modal refresh (~1s) after any grievance socket event. */
export const GRIEVANCE_LIVE_DEBOUNCE_MS = 1000;

export const MEETING_REFRESH_EVENTS = [
  LIVE_EVENTS.MEETING,
  LIVE_EVENTS.MEETING_CREATED,
  LIVE_EVENTS.MEETING_MINUTES,
  LIVE_EVENTS.MEETING_ACTION_ITEM,
  LIVE_EVENTS.MEETING_COMPLETED,
  LIVE_EVENTS.MEETING_CLOSED,
];
export const MEETING_LIVE_DEBOUNCE_MS = 1000;

export function meetingSocketPatchFields(payload) {
  const id = String(payload?.id || '');
  if (!id) return null;
  const patch = { id };
  if (payload.status != null && payload.status !== '') patch.status = payload.status;
  if (payload.referenceCode) patch.referenceCode = payload.referenceCode;
  if (Object.keys(patch).length <= 1) return null;
  return patch;
}
export const PAYROLL_REFRESH_EVENTS = [
  LIVE_EVENTS.PAYROLL,
  LIVE_EVENTS.APPROVAL,
  LIVE_EVENTS.ASSIGNMENT,
];
/** Payroll create / submit / approve should land on screen inside 1 second. */
export const PAYROLL_LIVE_DEBOUNCE_MS = 200;
/** Target ~1s live feel for portal tables and KPI screens (socket-triggered sync). */
export const LIVE_REFRESH_DEBOUNCE_MS = 500;
export const PRODUCT_PREVIEW_REFRESH_EVENTS = [LIVE_EVENTS.PRODUCT_PREVIEW];
export const PRODUCT_PREVIEW_ACCESS_REFRESH_EVENTS = [
  LIVE_EVENTS.PRODUCT_PREVIEW_ACCESS,
  LIVE_EVENTS.PRODUCT_PREVIEW_VIEW,
  LIVE_EVENTS.PRODUCT_PREVIEW_ACCESS_REQUEST,
  LIVE_EVENTS.PRODUCT_PREVIEW_DEMO_REQUEST,
];
/** All Product Preview socket events — documents, password lock, live viewers. */
export const PRODUCT_PREVIEW_ALL_LIVE_EVENTS = [
  LIVE_EVENTS.PRODUCT_PREVIEW,
  LIVE_EVENTS.PRODUCT_PREVIEW_ACCESS,
  LIVE_EVENTS.PRODUCT_PREVIEW_WALKTHROUGH,
  LIVE_EVENTS.PRODUCT_PREVIEW_VIEW,
  LIVE_EVENTS.PRODUCT_PREVIEW_ACCESS_REQUEST,
  LIVE_EVENTS.PRODUCT_PREVIEW_DEMO_REQUEST,
];
/** Target ~1s live feel (debounced socket refresh). */
export const PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS = 500;

export function subscribeToProductPreviewLiveRefresh(refreshFn, debounceMs = PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS) {
  return subscribeToLiveRefresh(PRODUCT_PREVIEW_ALL_LIVE_EVENTS, refreshFn, debounceMs);
}

/** Instant Demo Login ON/OFF listener (< 1s via Socket.IO) */
export function subscribeToDemoLogin(callback) {
  const s = getSocket();
  if (!s || typeof callback !== 'function') return () => {};

  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Demo login callback error:', e);
    }
  };

  s.on(LIVE_EVENTS.DEMO_LOGIN, handler);
  const requestLatest = () => {
    try { s.emit('demo_login:get'); } catch { /* ignore */ }
  };
  s.on('connect', requestLatest);
  if (s.connected) requestLatest();

  return () => {
    s.off(LIVE_EVENTS.DEMO_LOGIN, handler);
    s.off('connect', requestLatest);
  };
}

/** Instant Walkthrough Visibility real-time listener (< 1s via Socket.IO) */
export function subscribeToWalkthroughVisibility(callback) {
  const s = getSocket();
  if (!s || typeof callback !== 'function') return () => {};

  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Walkthrough visibility callback error:', e);
    }
  };

  s.on('product_preview:walkthrough_visibility', handler);
  s.on('product_preview:access_updated', handler);
  s.on('product_preview:updated', handler);

  return () => {
    s.off('product_preview:walkthrough_visibility', handler);
    s.off('product_preview:access_updated', handler);
    s.off('product_preview:updated', handler);
  };
}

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
  const token = getAuthToken();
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

export const MANNING_EVENTS = {
  CREATED: 'manning:created',
  UPDATED: 'manning:updated',
  STATUS: 'manning:status:updated',
  ASSIGNMENT_CREATED: 'assignment:created',
  ASSIGNMENT_UPDATED: 'assignment:updated',
};

let manningSocket = null;
let manningToken = '';

export function getManningSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (manningSocket && manningToken === token) return manningSocket;
  if (manningSocket) {
    manningSocket.removeAllListeners();
    manningSocket.disconnect();
    manningSocket = null;
  }
  manningToken = token;
  manningSocket = io(`${getSocketUrl()}/manning`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return manningSocket;
}

export const NOTIFICATION_EVENTS = {
  CREATED: 'notification:created',
  UPDATED: 'notification:updated',
  READ: 'notification:read',
  ACKNOWLEDGED: 'notification:acknowledged',
  DELIVERED: 'notification:delivered',
};

let notificationSocket = null;
let notificationToken = '';

export function getNotificationSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (notificationSocket && notificationToken === token) return notificationSocket;
  if (notificationSocket) {
    notificationSocket.removeAllListeners();
    notificationSocket.disconnect();
    notificationSocket = null;
  }
  notificationToken = token;
  notificationSocket = io(`${getSocketUrl()}/notifications`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return notificationSocket;
}

let accommodationSocket = null;
let accommodationToken = '';

/** F25 — live refresh on /accommodations namespace (matches backend emitAccommodationEvent). */
export function getAccommodationSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (accommodationSocket && accommodationToken === token) return accommodationSocket;
  if (accommodationSocket) {
    accommodationSocket.removeAllListeners();
    accommodationSocket.disconnect();
    accommodationSocket = null;
  }
  accommodationToken = token;
  accommodationSocket = io(`${getSocketUrl()}/accommodations`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return accommodationSocket;
}

/**
 * F25 live sync — instant row patch (onPayload) + debounced list reload.
 * Listens on /accommodations namespace and default socket (backend emits both).
 */
export function subscribeToAccommodationLiveRefresh(
  refreshFn,
  debounceMs = LIVE_REFRESH_DEBOUNCE_MS,
  onPayload,
) {
  if (typeof refreshFn !== 'function') return () => {};

  const bind = (socketGetter) => {
    let timer = null;
    const scheduleRefresh = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        refreshFn();
      }, debounceMs);
    };
    const handler = (payload) => {
      if (typeof onPayload === 'function') {
        try {
          onPayload(payload);
        } catch (e) {
          console.error('[Socket.IO] Accommodation patch error:', e);
        }
      }
      scheduleRefresh();
    };
    const unsub = subscribeToLiveEvents(ACCOMMODATION_REFRESH_EVENTS, handler, socketGetter);
    const s = typeof socketGetter === 'function' ? socketGetter() : null;
    const onConnect = () => scheduleRefresh();
    if (s) s.on('connect', onConnect);
    return () => {
      if (timer) clearTimeout(timer);
      unsub();
      if (s) s.off('connect', onConnect);
    };
  };

  const stopNs = bind(getAccommodationSocket);
  const stopMain = bind(getSocket);
  return () => {
    stopNs();
    stopMain();
  };
}

/**
 * F27 grievances — table/KPI reload + optional detail modal patch on socket events.
 */
/** Instant table/modal badge patch from socket payload (status, stage). */
export function grievanceSocketPatchFields(payload) {
  const id = String(payload?.id || '');
  if (!id) return null;
  const patch = { id };
  if (payload.status != null && payload.status !== '') patch.status = payload.status;
  if (payload.stage != null && payload.stage !== '') patch.stage = payload.stage;
  if (payload.grievanceCode) patch.grievanceCode = payload.grievanceCode;
  if (Object.keys(patch).length <= 1) return null;
  return patch;
}

export function subscribeToGrievanceLiveRefresh(
  refreshFn,
  debounceMs = GRIEVANCE_LIVE_DEBOUNCE_MS,
  onPayload,
) {
  if (typeof refreshFn !== 'function') return () => {};

  getSocket();

  let timer = null;
  const scheduleRefresh = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      refreshFn();
    }, debounceMs);
  };

  const handler = (payload) => {
    if (typeof onPayload === 'function') {
      try {
        onPayload(payload);
      } catch (e) {
        console.error('[Socket.IO] Grievance live patch error:', e);
      }
    }
    scheduleRefresh();
  };

  const unsub = subscribeToLiveEvents(GRIEVANCE_REFRESH_EVENTS, handler, getSocket);
  const s = getSocket();
  const onConnect = () => scheduleRefresh();
  if (s) s.on('connect', onConnect);

  return () => {
    if (timer) clearTimeout(timer);
    unsub();
    if (s) s.off('connect', onConnect);
  };
}

/** F29 meetings — debounced refetch + optional row patch (~1s). */
export function subscribeToMeetingLiveRefresh(
  refreshFn,
  debounceMs = MEETING_LIVE_DEBOUNCE_MS,
  onPayload,
) {
  if (typeof refreshFn !== 'function') return () => {};

  getSocket();

  let timer = null;
  const scheduleRefresh = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      refreshFn();
    }, debounceMs);
  };

  const handler = (payload) => {
    if (typeof onPayload === 'function') {
      try {
        onPayload(payload);
      } catch (e) {
        console.error('[Socket.IO] Meeting live patch error:', e);
      }
    }
    scheduleRefresh();
  };

  const unsub = subscribeToLiveEvents(MEETING_REFRESH_EVENTS, handler, getSocket);
  const s = getSocket();
  const onConnect = () => scheduleRefresh();
  if (s) s.on('connect', onConnect);

  return () => {
    if (timer) clearTimeout(timer);
    unsub();
    if (s) s.off('connect', onConnect);
  };
}

export const ONBOARDING_EVENTS = {
  CREATED: 'onboarding:created',
  UPDATED: 'onboarding:updated',
  CHECKLIST: 'onboarding:checklist:updated',
  DOCUMENT: 'onboarding:document:updated',
  VERIFIED: 'onboarding:verified',
  ARRIVAL: 'onboarding:arrival:confirmed',
  DEPARTURE: 'onboarding:departure:confirmed',
  COMPLETED: 'onboarding:completed',
};

let onboardingSocket = null;
let onboardingToken = '';

export function getOnboardingSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (onboardingSocket && onboardingToken === token) return onboardingSocket;
  if (onboardingSocket) {
    onboardingSocket.removeAllListeners();
    onboardingSocket.disconnect();
    onboardingSocket = null;
  }
  onboardingToken = token;
  onboardingSocket = io(`${getSocketUrl()}/onboarding`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return onboardingSocket;
}

export const REPORT_EVENTS = {
  QUEUED: 'report:queued',
  GENERATING: 'report:generating',
  PROGRESS: 'report:progress',
  READY: 'report:ready',
  FAILED: 'report:failed',
};

let reportsSocket = null;
let reportsToken = '';

export function getReportsSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (reportsSocket && reportsToken === token) return reportsSocket;
  if (reportsSocket) {
    reportsSocket.removeAllListeners();
    reportsSocket.disconnect();
    reportsSocket = null;
  }
  reportsToken = token;
  reportsSocket = io(`${getSocketUrl()}/reports`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return reportsSocket;
}

export const COMPLIANCE_EVENTS = {
  UPDATED: 'compliance:updated',
  WARNING: 'compliance:warning',
  NON_COMPLIANT: 'compliance:non_compliant',
  RESTORED: 'compliance:restored',
};

let complianceSocket = null;
let complianceToken = '';

export function getComplianceSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (complianceSocket && complianceToken === token) return complianceSocket;
  if (complianceSocket) {
    complianceSocket.removeAllListeners();
    complianceSocket.disconnect();
    complianceSocket = null;
  }
  complianceToken = token;
  complianceSocket = io(`${getSocketUrl()}/compliance`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return complianceSocket;
}

export const TASK_LIVE_EVENTS = [
  'task:created',
  'task:updated',
  'task:assigned',
  'task:progress:updated',
  'task:completed',
  'task:overdue',
  'task:escalated',
];

let tasksSocket = null;
let tasksToken = '';

export function getTasksSocket() {
  if (typeof window === 'undefined') return null;
  const token = getAuthToken();
  if (!token) return null;
  if (tasksSocket && tasksToken === token) return tasksSocket;
  if (tasksSocket) {
    tasksSocket.removeAllListeners();
    tasksSocket.disconnect();
    tasksSocket = null;
  }
  tasksToken = token;
  tasksSocket = io(`${getSocketUrl()}/tasks`, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    withCredentials: true,
    autoConnect: true,
  });
  return tasksSocket;
}

export function subscribeToTaskUpdates(callback) {
  const s = getTasksSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Task callback error:', e);
    }
  };
  TASK_LIVE_EVENTS.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    TASK_LIVE_EVENTS.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function subscribeToComplianceUpdates(callback) {
  const s = getComplianceSocket();
  if (!s) return () => {};
  let lastVersion = 0;
  const handler = (payload) => {
    const version = Number(payload?.version || 0);
    if (payload?.action !== 'reconcile' && version && version < lastVersion) return;
    if (version) lastVersion = version;
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Compliance callback error:', e);
    }
  };
  const events = Object.values(COMPLIANCE_EVENTS);
  events.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    events.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function subscribeToReportUpdates(callback) {
  const s = getReportsSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Report callback error:', e);
    }
  };
  const events = Object.values(REPORT_EVENTS);
  events.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    events.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function mergeReportRecord(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const id = String(record.reportId || record.id || record._id || '');
  if (!id) return Array.isArray(list) ? list : [];
  const previous = (Array.isArray(list) ? list : []).find((row) => {
    const rowId = String(row.reportId || row.id || row._id || '');
    return rowId === id;
  });
  const rest = (Array.isArray(list) ? list : []).filter((row) => {
    const rowId = String(row.reportId || row.id || row._id || '');
    return rowId !== id;
  });
  return [{ ...previous, ...record, reportId: id, id }, ...rest].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );
}

export function subscribeToOnboardingUpdates(callback) {
  const s = getOnboardingSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Onboarding callback error:', e);
    }
  };
  const events = Object.values(ONBOARDING_EVENTS);
  events.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    events.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function subscribeToNotificationUpdates(callback) {
  const s = getNotificationSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Notification callback error:', e);
    }
  };
  const events = Object.values(NOTIFICATION_EVENTS);
  events.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    events.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function mergeNotificationRecord(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const id = String(record.notificationId || record.id || record._id || '');
  if (!id) return Array.isArray(list) ? list : [];
  const rest = (Array.isArray(list) ? list : []).filter((row) => {
    const rowId = String(row.notificationId || row.id || row._id || '');
    return rowId !== id && String(row._id || '') !== String(record._id || '');
  });
  return [record, ...rest].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );
}

export function subscribeToManningUpdates(callback) {
  const s = getManningSocket();
  if (!s) return () => {};
  const handler = (payload) => {
    try {
      callback(payload);
    } catch (e) {
      console.error('[Socket.IO] Manning update callback error:', e);
    }
  };
  const events = Object.values(MANNING_EVENTS);
  events.forEach((event) => s.on(event, handler));
  const onConnect = () => handler({ action: 'reconcile' });
  s.on('connect', onConnect);
  return () => {
    events.forEach((event) => s.off(event, handler));
    s.off('connect', onConnect);
  };
}

export function mergeManningRequirement(list, record) {
  if (!record) return Array.isArray(list) ? list : [];
  const key = `${record.vesselId || ''}:${String(record.rank || record.position || '').toLowerCase()}`;
  const rest = (Array.isArray(list) ? list : []).filter((row) => {
    const rowKey = `${row.vesselId || ''}:${String(row.rank || row.position || '').toLowerCase()}`;
    return rowKey !== key;
  });
  return [record, ...rest];
}

function sameRank(left, right) {
  return String(left || '').trim().toLowerCase() === String(right || '').trim().toLowerCase();
}

function patchScaleRows(scale, rows) {
  const next = Array.isArray(scale) ? [...scale] : [];
  rows.forEach((row) => {
    const rank = row.rank || row.position;
    const idx = next.findIndex((item) => sameRank(item.position || item.rank, rank));
    const patched = {
      ...(idx >= 0 ? next[idx] : {}),
      ...row,
      position: row.position || row.rank,
      rank,
      current: row.assigned ?? row.current ?? 0,
      assigned: row.assigned ?? row.current ?? 0,
    };
    if (idx >= 0) next[idx] = patched;
    else next.push(patched);
  });
  return next;
}

/** Patch an open manning screen from a socket payload. No HTTP reload. */
export function applyManningLiveUpdate(prev, payload) {
  if (!prev || !payload) return prev;
  const incoming = (Array.isArray(payload.requirements) && payload.requirements.length)
    ? payload.requirements
    : (payload.requirement ? [payload.requirement] : []);
  if (!incoming.length) return prev;

  let requirements = Array.isArray(prev.requirements) ? prev.requirements : [];
  incoming.forEach((row) => {
    requirements = mergeManningRequirement(requirements, row);
  });

  const vessels = (prev.status?.vessels || []).map((vessel) => {
    const rows = incoming.filter((row) => String(row.vesselId) === String(vessel.id));
    if (!rows.length) return vessel;
    const manningScale = patchScaleRows(vessel.manningScale, rows);
    const required = manningScale.reduce((sum, row) => sum + (Number(row.required) || 0), 0);
    const current = manningScale.reduce((sum, row) => sum + (Number(row.assigned ?? row.current) || 0), 0);
    const gap = manningScale.reduce((sum, row) => sum + (Number(row.gap) || 0), 0);
    return { ...vessel, manningScale, required, current, gap };
  });

  let vesselDetail = prev.vesselDetail;
  const detailId = vesselDetail?.vessel?.id;
  if (detailId) {
    const rows = incoming.filter((row) => String(row.vesselId) === String(detailId));
    if (rows.length) {
      vesselDetail = {
        ...vesselDetail,
        manningScale: patchScaleRows(vesselDetail.manningScale, rows),
      };
    }
  }

  return {
    ...prev,
    requirements,
    status: { ...(prev.status || {}), vessels },
    vesselDetail,
    manningScale: vesselDetail?.manningScale || prev.manningScale,
  };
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
  const token = getAuthToken();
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

export function subscribeToLiveEvents(events, callback, socketGetter = getSocket) {
  const s = typeof socketGetter === 'function' ? socketGetter() : getSocket();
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
export function subscribeToLiveRefresh(events, refreshFn, debounceMs = 800, socketGetter = getSocket) {
  if (typeof refreshFn !== 'function') return () => {};
  let timer = null;

  const debounced = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      refreshFn();
    }, debounceMs);
  };

  const unsub = subscribeToLiveEvents(events, debounced, socketGetter);
  const s = typeof socketGetter === 'function' ? socketGetter() : getSocket();
  const onConnect = () => debounced();
  if (s) s.on('connect', onConnect);

  return () => {
    if (timer) clearTimeout(timer);
    unsub();
    if (s) s.off('connect', onConnect);
  };
}

/** Crew changes + certificates + approvals + audit (all Phase 1 live screens). */
export function subscribeToPortalLiveRefresh(refreshFn, debounceMs = LIVE_REFRESH_DEBOUNCE_MS) {
  return subscribeToLiveRefresh(PORTAL_LIVE_EVENTS, refreshFn, debounceMs);
}

/** Staff assigned vessels — admin Edit Staff → live portal refresh (~1s). */
export function subscribeToStaffVesselLiveRefresh(refreshFn, debounceMs = LIVE_REFRESH_DEBOUNCE_MS) {
  return subscribeToLiveRefresh(STAFF_VESSEL_REFRESH_EVENTS, refreshFn, debounceMs);
}

/** Admin client details — HR/Crewing cards + staff table (user create + vessel assign). */
export const ADMIN_CLIENT_STAFF_SYNC_EVENTS = [
  ...USER_REFRESH_EVENTS,
  LIVE_EVENTS.FLEET_VESSELS_UPDATED,
];

function matchesSocketClientId(payload, clientId) {
  const cid = String(clientId || '').trim();
  if (!cid) return true;
  const eventClientId = String(payload?.clientId || payload?.record?.clientId || '').trim();
  return !eventClientId || eventClientId === cid;
}

export function subscribeToAdminClientStaffLiveRefresh(clientId, refreshFn, debounceMs = LIVE_REFRESH_DEBOUNCE_MS) {
  if (typeof refreshFn !== 'function') return () => {};
  let timer = null;

  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      refreshFn();
    }, debounceMs);
  };

  const handler = (payload) => {
    if (!matchesSocketClientId(payload, clientId)) return;
    schedule();
  };

  const unsub = subscribeToLiveEvents(ADMIN_CLIENT_STAFF_SYNC_EVENTS, handler);
  return () => {
    if (timer) clearTimeout(timer);
    unsub();
  };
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
  subscribeToProductPreviewLiveRefresh,
  subscribeToPortalLiveRefresh,
  PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
  PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS,
  getPositionsSocket,
  disconnectPositionsSocket,
  subscribeToVesselPositions,
  VESSEL_POSITION_EVENT,
};
