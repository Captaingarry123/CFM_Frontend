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
};
