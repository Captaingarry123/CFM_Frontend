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
