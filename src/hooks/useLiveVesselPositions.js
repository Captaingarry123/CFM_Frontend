import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../utils/api';
import {
  disconnectPositionsSocket,
  getPositionsSocket,
  subscribeToVesselPositions,
} from '../services/socket';

function asPosition(row) {
  if (!row) return null;
  const latitude = Number(row.latitude);
  const longitude = Number(row.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  return {
    ...row,
    vesselId: String(row.vesselId || row.id || ''),
    vesselName: row.vesselName || row.name || 'Vessel',
    latitude,
    longitude,
    status: row.status || 'Operating',
    color: row.color || 'var(--success)',
    lastUpdated: row.lastUpdated || null,
    version: Number(row.version || (row.lastUpdated ? new Date(row.lastUpdated).getTime() : 0)),
  };
}

/**
 * Shared live fleet positions. Initial load and reconnect both read
 * GET /api/vessels/positions. Socket.IO patches the same list in place.
 */
export function useLiveVesselPositions(enabled = true) {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [connectionState, setConnectionState] = useState('connecting');
  const versionsRef = useRef(new Map());

  const replaceAll = useCallback((rows) => {
    const next = [];
    const versions = new Map();
    (Array.isArray(rows) ? rows : []).forEach((row) => {
      const position = asPosition(row);
      if (!position?.vesselId) return;
      const prev = versions.get(position.vesselId) || 0;
      if (position.version < prev) return;
      versions.set(position.vesselId, position.version);
      const existingIndex = next.findIndex((item) => item.vesselId === position.vesselId);
      if (existingIndex >= 0) next[existingIndex] = position;
      else next.push(position);
    });
    versionsRef.current = versions;
    setLocations(next);
  }, []);

  const mergeOne = useCallback((row) => {
    const position = asPosition(row);
    if (!position?.vesselId) return;
    const known = versionsRef.current.get(position.vesselId) || 0;
    if (position.version < known) return;
    versionsRef.current.set(position.vesselId, position.version);
    setLocations((prev) => {
      const rest = prev.filter((item) => item.vesselId !== position.vesselId);
      return [position, ...rest];
    });
  }, []);

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      const response = await api.get('/vessels/positions');
      replaceAll(response.data?.data || response.data?.locations || []);
      setError('');
    } catch (err) {
      const message = err.response?.data?.message || 'Unable to load vessel positions';
      setError(message);
      if (!silent) setLocations([]);
    } finally {
      if (!silent) setLoading(false);
    }
  }, [replaceAll]);

  useEffect(() => {
    if (!enabled) {
      setConnectionState('disconnected');
      return undefined;
    }

    let cancelled = false;
    setConnectionState('connecting');
    refresh();

    const socket = getPositionsSocket();
    if (!socket) {
      setConnectionState('unauthorized');
      setError('Not authenticated');
      return undefined;
    }

    const onConnect = () => {
      if (cancelled) return;
      setConnectionState('live');
      setError('');
      refresh({ silent: true });
    };
    const onDisconnect = () => {
      if (cancelled) return;
      setConnectionState('reconnecting');
    };
    const onError = () => {
      if (cancelled) return;
      setConnectionState('reconnecting');
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onError);
    if (socket.connected) onConnect();

    const unsubscribe = subscribeToVesselPositions((payload) => {
      const position = payload?.position || payload;
      if (position) mergeOne(position);
    });

    return () => {
      cancelled = true;
      unsubscribe();
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onError);
      disconnectPositionsSocket();
    };
  }, [enabled, mergeOne, refresh]);

  return {
    locations,
    loading,
    error,
    connectionState,
    refresh,
  };
}

export function connectionLabel(connectionState) {
  if (connectionState === 'live') return 'Live';
  if (connectionState === 'reconnecting') return 'Reconnecting...';
  if (connectionState === 'connecting') return 'Connecting...';
  if (connectionState === 'unauthorized') return 'Not authenticated';
  return 'Offline';
}
