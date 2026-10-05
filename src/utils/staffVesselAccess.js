/** Staff portal: only vessels assigned in Admin → Edit Staff → Assigned Vessels. */

export function getStaffAssignedVesselIds(user) {
  if (!user?.isStaff) return null;
  const fromVessels = (Array.isArray(user?.assignedVessels) ? user.assignedVessels : [])
    .map((v) => String(v?._id || v?.id || v || ''))
    .filter(Boolean);
  if (fromVessels.length) return fromVessels;
  const fromIds = (Array.isArray(user?.assignedVesselIds) ? user.assignedVesselIds : [])
    .map((id) => String(id || ''))
    .filter(Boolean);
  return fromIds;
}

export function isStaffAwaitingVesselAssignment(user, loadedVesselCount = null) {
  if (!user?.isStaff) return false;
  if (typeof loadedVesselCount === 'number') {
    return loadedVesselCount === 0;
  }
  const ids = getStaffAssignedVesselIds(user);
  return !ids || ids.length === 0;
}

/**
 * Client owner → all API vessels.
 * Staff → trust server-filtered list (auth middleware loads fresh assignments from DB).
 * Avoid client-side re-filter so live socket updates appear instantly without waiting on React user state.
 */
export function filterFleetVesselsForUser(user, vessels = []) {
  const list = Array.isArray(vessels) ? vessels : [];
  if (!user?.isStaff) return list;
  return list;
}

export function resolvePortalVesselCount(user, vesselStatsLength = 0) {
  if (!user?.isStaff) return vesselStatsLength || 0;
  if (typeof vesselStatsLength === 'number' && vesselStatsLength > 0) return vesselStatsLength;
  const ids = getStaffAssignedVesselIds(user);
  return ids?.length || 0;
}
