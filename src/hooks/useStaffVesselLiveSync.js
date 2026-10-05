import { useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';

/**
 * Silent live sync for staff vessel access — waits for AuthContext to refresh session,
 * then refetches fleet vessels without loading spinners (no visible "refresh").
 */
export function useStaffVesselLiveSync(fetchVesselStats, { enabled = true } = {}) {
  const { user, loading: authLoading } = useAuth();

  const assignedVesselKey = useMemo(
    () => (user?.assignedVessels || [])
      .map((v) => String(v?._id || v?.id || ''))
      .filter(Boolean)
      .join(','),
    [user?.assignedVessels]
  );

  useEffect(() => {
    if (!enabled || authLoading || typeof fetchVesselStats !== 'function') return undefined;

    const onLiveUpdate = () => {
      fetchVesselStats({ silent: true });
    };

    window.addEventListener('staff_assigned_vessels_changed', onLiveUpdate);
    return () => window.removeEventListener('staff_assigned_vessels_changed', onLiveUpdate);
  }, [enabled, authLoading, fetchVesselStats]);

  useEffect(() => {
    if (!enabled || authLoading || !user?.isStaff || typeof fetchVesselStats !== 'function') {
      return undefined;
    }
    fetchVesselStats({ silent: true });
  }, [assignedVesselKey, enabled, authLoading, user?.isStaff, fetchVesselStats]);
}
