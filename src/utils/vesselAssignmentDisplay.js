/** Shared labels + helpers for vessel assignment UI (Fleet + Crew Profile). */

export const VESSEL_NOT_ASSIGNED_LABEL = 'Not assigned';
export const FLEET_MANAGER_NOT_ASSIGNED_LABEL = 'Not assigned';

export function isCrewVesselUnassigned(vessel) {
  const value = String(vessel || '').trim();
  return !value || value === '—' || value === VESSEL_NOT_ASSIGNED_LABEL;
}

export function resolveAssignedCrewVessel(crew = {}) {
  const direct = String(crew?.vessel || crew?.vesselName || '').trim();
  if (direct && !isCrewVesselUnassigned(direct)) return direct;
  const current = crew?.currentVessel;
  if (!current) return '';
  if (typeof current === 'object') {
    return String(current.name || current.vesselName || '').trim();
  }
  return '';
}

export function buildCrewDirectoryVesselFields(crew = {}, clientLabel = '') {
  const assignedVessel = resolveAssignedCrewVessel(crew);
  const hasVesselAssignment = Boolean(assignedVessel);
  const ownerLabel = String(clientLabel || crew?.clientName || crew?.clientCompanyName || '').trim();

  return {
    vessel: hasVesselAssignment ? assignedVessel : '',
    vesselDisplay: hasVesselAssignment ? assignedVessel : (ownerLabel || VESSEL_NOT_ASSIGNED_LABEL),
    hasVesselAssignment,
    clientLabel: ownerLabel,
  };
}

export function formatFleetManagerLabel(vessel = {}) {
  const manager = String(vessel?.crewingManager || '').trim();
  if (manager) return manager;
  const fromStaff = (Array.isArray(vessel?.assignedStaff) ? vessel.assignedStaff : [])
    .map((s) => String(s?.fullName || '').trim())
    .filter(Boolean);
  if (fromStaff.length) return fromStaff.join(', ');
  return FLEET_MANAGER_NOT_ASSIGNED_LABEL;
}

export function applyVesselStaffAssignmentMap(vessels = [], byVesselId = {}) {
  if (!Array.isArray(vessels) || !vessels.length) return [];
  const map = byVesselId && typeof byVesselId === 'object' ? byVesselId : {};
  return vessels.map((vessel) => {
    const key = String(vessel?._id || vessel?.id || '').trim();
    const entry = map[key];
    if (!entry) return vessel;
    const crewingManager = String(entry.crewingManager || '').trim();
    if (!crewingManager) return vessel;
    return {
      ...vessel,
      crewingManager,
      assignedStaff: Array.isArray(entry.assignedStaff) ? entry.assignedStaff : vessel.assignedStaff,
    };
  });
}

/** Fallback when backend map missing — at least label logged-in staff on their vessels. */
export function enrichFleetVesselStaffLabels(vessels = [], user = null) {
  if (!Array.isArray(vessels)) return [];
  const staffName = String(user?.staffName || user?.contactPerson || '').trim();
  const designation = String(user?.designation || '').trim();
  const assignedIds = new Set(
    (Array.isArray(user?.assignedVessels) ? user.assignedVessels : [])
      .map((v) => String(v?._id || v?.id || '').trim())
      .filter(Boolean),
  );

  return vessels.map((vessel) => {
    if (String(vessel?.crewingManager || '').trim()) return vessel;
    const vesselId = String(vessel?._id || vessel?.id || '').trim();
    if (user?.isStaff && staffName && assignedIds.has(vesselId)) {
      return {
        ...vessel,
        crewingManager: staffName,
        assignedStaff: [{ fullName: staffName, designation }],
      };
    }
    return vessel;
  });
}
