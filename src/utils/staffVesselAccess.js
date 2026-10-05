/**
 * Staff portal vessel access — Admin → Edit Staff → Assigned Vessels (responsibilityVessel).
 * Server filters fleet list for staff; client owners see full fleet.
 */

export function getStaffAssignedVesselIds(user) {
  if (!user?.isStaff) return null;
  const fromVessels = (Array.isArray(user?.assignedVessels) ? user.assignedVessels : [])
    .map((v) => String(v?._id || v?.id || v || ''))
    .filter(Boolean);
  if (fromVessels.length) return fromVessels;
  return (Array.isArray(user?.assignedVesselIds) ? user.assignedVesselIds : [])
    .map((id) => String(id || ''))
    .filter(Boolean);
}

export function isStaffAwaitingVesselAssignment(user, loadedVesselCount = null) {
  if (!user?.isStaff) return false;
  if (typeof loadedVesselCount === 'number') return loadedVesselCount === 0;
  const ids = getStaffAssignedVesselIds(user);
  return !ids?.length;
}

/** Client owner → all vessels; staff → API already scoped to assigned vessels. */
export function filterFleetVesselsForUser(user, vessels = []) {
  return Array.isArray(vessels) ? vessels : [];
}

export function resolvePortalVesselCount(user, vesselStatsLength = 0) {
  if (!user?.isStaff) return vesselStatsLength || 0;
  if (vesselStatsLength > 0) return vesselStatsLength;
  return getStaffAssignedVesselIds(user)?.length || 0;
}
