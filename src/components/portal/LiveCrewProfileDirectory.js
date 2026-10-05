import React, { useCallback, useEffect, useMemo, useState } from 'react';
import PortalCrewProfileDirectory from './PortalCrewProfileDirectory';
import { loadCrewDirectoryData, peekCrewDirectoryCache } from '../../services/crewDirectoryWiring';
import { isCrewVesselUnassigned } from '../../utils/vesselAssignmentDisplay';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { CREW_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import {
  getClientVessels,
  loadLiveVesselOptions,
  subscribeClientVessels,
} from '../../constants/clientFleet';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Crew Profile directory backed by live GET /api/client/crew (CRW-YYYY-NNNN IDs).
 */
export default function LiveCrewProfileDirectory(props) {
  const {
    onViewProfile,
    onViewHistory,
    ...rest
  } = props;

  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState({ total: 0, onBoard: 0, onLeave: 0, inPool: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [vesselOptions, setVesselOptions] = useState(['All Vessels']);

  const clientLabel = useMemo(
    () => String(user?.companyName || user?.client?.companyName || '').trim(),
    [user?.companyName, user?.client?.companyName],
  );

  const resolveVesselOptions = useCallback(() => {
    const fromUser = (Array.isArray(user?.assignedVessels) ? user.assignedVessels : [])
      .map((v) => String(v?.name || v || '').trim())
      .filter(Boolean);
    const fromFleet = getClientVessels().map((v) => String(v?.name || '').trim()).filter(Boolean);
    const names = [...new Set([...(fromUser.length ? fromUser : fromFleet)])].sort((a, b) => a.localeCompare(b));
    setVesselOptions(['All Vessels', ...names]);
  }, [user?.assignedVessels]);

  const refresh = useCallback(async () => {
    const cached = peekCrewDirectoryCache();
    if (cached?.rows?.length) {
      setRows(cached.rows);
      setStats(cached.stats);
      setLoading(false);
      setError('');
    } else {
      setLoading(true);
      setError('');
    }
    try {
      const data = await loadCrewDirectoryData({ clientLabel, force: Boolean(cached?.rows?.length) });
      setRows(data.rows);
      setStats(data.stats);
      setError(data.rows.length ? '' : 'No crew records found');
    } catch (err) {
      console.error('[LiveCrewProfileDirectory]', err);
      if (!cached?.rows?.length) {
        setError('Could not load crew directory');
        setRows([]);
        setStats({ total: 0, onBoard: 0, onLeave: 0, inPool: 0 });
      }
    } finally {
      setLoading(false);
    }
  }, [clientLabel]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    resolveVesselOptions();
    loadLiveVesselOptions().finally(resolveVesselOptions);
    return subscribeClientVessels(resolveVesselOptions);
  }, [resolveVesselOptions]);

  const silentRefresh = useCallback(async () => {
    try {
      const data = await loadCrewDirectoryData({ clientLabel, force: true });
      setRows(data.rows);
      setStats(data.stats);
      setError('');
    } catch (err) {
      console.error('[LiveCrewProfileDirectory] silent refresh failed', err);
    }
  }, [clientLabel]);

  useLiveSocketRefresh(silentRefresh, CREW_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const handleViewProfile = (crewId, row) => {
    const mongoId = row?.mongoId || crewId;
    onViewProfile?.(mongoId, row);
  };

  const handleViewHistory = (crewId, row) => {
    const mongoId = row?.mongoId || crewId;
    onViewHistory?.(mongoId, row);
  };

  const mergedVesselOptions = useMemo(() => {
    const fromRows = rows
      .map((row) => String(row?.vessel || '').trim())
      .filter((name) => !isCrewVesselUnassigned(name));
    const fromFleet = vesselOptions.filter((name) => name && name !== 'All Vessels');
    const names = [...new Set([...fromFleet, ...fromRows])].sort((a, b) => a.localeCompare(b));
    return ['All Vessels', ...names];
  }, [rows, vesselOptions]);

  return (
    <PortalCrewProfileDirectory
      {...rest}
      rows={rows}
      stats={stats}
      vesselOptions={mergedVesselOptions}
      clientLabel={clientLabel}
      notice={
        error
          ? error
          : (loading ? 'Loading live crew directory…' : rest.notice)
      }
      onViewProfile={handleViewProfile}
      onViewHistory={handleViewHistory}
    />
  );
}
