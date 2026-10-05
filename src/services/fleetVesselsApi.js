import { api } from '../utils/api';
import { filterFleetVesselsForUser } from '../utils/staffVesselAccess';
import {
  applyVesselStaffAssignmentMap,
  enrichFleetVesselStaffLabels,
} from '../utils/vesselAssignmentDisplay';

/**
 * Load fleet vessels + staff assignment labels (Admin → Assigned Vessels).
 * Works with full backend or falls back to logged-in staff labels on older builds.
 */
export async function fetchFleetVesselsStats(user) {
  const res = await api.get('/client/crewing/fleet-vessels-stats');
  let vessels = Array.isArray(res.data?.vessels) ? res.data.vessels : [];

  const needsStaffLabels = vessels.some((v) => !String(v?.crewingManager || '').trim());
  if (needsStaffLabels) {
    try {
      const mapRes = await api.get('/client/crewing/vessel-staff-assignments');
      if (mapRes.data?.byVesselId) {
        vessels = applyVesselStaffAssignmentMap(vessels, mapRes.data.byVesselId);
      }
    } catch {
      // Older backend without vessel-staff-assignments route
    }
  }

  vessels = enrichFleetVesselStaffLabels(vessels, user);
  return filterFleetVesselsForUser(user, vessels);
}
