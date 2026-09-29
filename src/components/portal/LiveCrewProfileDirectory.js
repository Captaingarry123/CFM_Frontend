import React, { useCallback, useEffect, useState } from 'react';
import PortalCrewProfileDirectory from './PortalCrewProfileDirectory';
import { loadCrewDirectoryData } from '../../services/crewDirectoryWiring';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { CREW_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';

/**
 * Crew Profile directory backed by live GET /api/client/crew (CRW-YYYY-NNNN IDs).
 */
export default function LiveCrewProfileDirectory(props) {
  const {
    onViewProfile,
    onViewHistory,
    ...rest
  } = props;

  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState({ total: 0, onBoard: 0, onLeave: 0, inPool: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await loadCrewDirectoryData();
      setRows(data.rows);
      setStats(data.stats);
    } catch (err) {
      console.error('[LiveCrewProfileDirectory]', err);
      setError('Could not load crew directory');
      setRows([]);
      setStats({ total: 0, onBoard: 0, onLeave: 0, inPool: 0 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const silentRefresh = useCallback(async () => {
    try {
      const data = await loadCrewDirectoryData();
      setRows(data.rows);
      setStats(data.stats);
      setError('');
    } catch (err) {
      console.error('[LiveCrewProfileDirectory] silent refresh failed', err);
    }
  }, []);

  useLiveSocketRefresh(silentRefresh, CREW_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const handleViewProfile = (crewId, row) => {
    const mongoId = row?.mongoId || crewId;
    onViewProfile?.(mongoId, row);
  };

  const handleViewHistory = (crewId, row) => {
    const mongoId = row?.mongoId || crewId;
    onViewHistory?.(mongoId, row);
  };

  return (
    <PortalCrewProfileDirectory
      {...rest}
      rows={rows}
      stats={stats}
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
