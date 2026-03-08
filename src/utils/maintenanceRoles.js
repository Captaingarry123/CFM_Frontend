// Frontend helper to map the current authenticated user to
// maintenance-spec roles: Admin, Fleet Manager, Chief Engineer, Crew Member, Client.
//
// This mirrors the backend mapping in `utils/maintenanceRoles.js` so that
// pages can consistently hide/disable UI elements based on capabilities.

export const MAINT_ROLES = {
  ADMIN: 'ADMIN',
  FLEET_MANAGER: 'FLEET_MANAGER',
  CHIEF_ENGINEER: 'CHIEF_ENGINEER',
  CREW_MEMBER: 'CREW_MEMBER',
  CLIENT: 'CLIENT'
};

export function getMaintenanceRole(user, userType) {
  if (!user) return null;

  // 1) Platform admins
  if (userType === 'admin') {
    return MAINT_ROLES.ADMIN;
  }

  // 2) Client-side users
  if (userType === 'client') {
    if (!user.isStaff) {
      // Regular client account (ship owner/manager)
      return MAINT_ROLES.CLIENT;
    }

    const designation = (user.designation || '').toLowerCase().trim();
    const isCrewManager =
      designation.includes('crewing manager') ||
      designation.includes('crew manager') ||
      designation.includes('crewingmanager');
    const isClientAdmin =
      designation.includes('admin') ||
      designation.includes('administrator') ||
      designation.includes('client admin');

    if (isCrewManager || isClientAdmin) {
      // Treat client-side crew managers/admins as Fleet Managers
      return MAINT_ROLES.FLEET_MANAGER;
    }

    // Other client staff behave like Client (read-only)
    return MAINT_ROLES.CLIENT;
  }

  // 3) Vessel-side users
  if (userType === 'vessel') {
    const vesselRole = (user.role || '').toLowerCase();

    if (vesselRole.includes('admin')) {
      return MAINT_ROLES.FLEET_MANAGER;
    }

    if (vesselRole.includes('master')) {
      return MAINT_ROLES.CHIEF_ENGINEER;
    }

    return MAINT_ROLES.CHIEF_ENGINEER;
  }

  return null;
}

export function isMaintenanceAdmin(user, userType) {
  return getMaintenanceRole(user, userType) === MAINT_ROLES.ADMIN;
}

export function isFleetManager(user, userType) {
  return getMaintenanceRole(user, userType) === MAINT_ROLES.FLEET_MANAGER;
}

export function isChiefEngineer(user, userType) {
  return getMaintenanceRole(user, userType) === MAINT_ROLES.CHIEF_ENGINEER;
}

export function isCrewMember(user, userType) {
  return getMaintenanceRole(user, userType) === MAINT_ROLES.CREW_MEMBER;
}

export function isClient(user, userType) {
  return getMaintenanceRole(user, userType) === MAINT_ROLES.CLIENT;
}

