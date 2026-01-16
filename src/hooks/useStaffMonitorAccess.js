import { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';

/**
 * Custom hook to determine if the current user has access to Staff Monitor feature
 * @returns {Object} { hasAccess, isCrewingManager, isAdmin }
 */
export const useStaffMonitorAccess = () => {
  const { user, userType } = useAuth();

  return useMemo(() => {
    if (!user) {
      console.log('[useStaffMonitorAccess] No user, no access.');
      return { hasAccess: false, isCrewingManager: false, isAdmin: false };
    }

    // Infer userType if not provided (fallback)
    const inferredUserType = userType || (user.role ? 'admin' : 'client');

    console.log('[useStaffMonitorAccess] Checking access for user:', {
      isStaff: user.isStaff,
      designation: user.designation,
      staffDesignation: user.staffDesignation,
      role: user.role,
      userType: userType,
      inferredUserType: inferredUserType
    });

    // Admins always have access
    if ((userType === 'admin' || inferredUserType === 'admin') && (user.role === 'super_admin' || user.role === 'admin')) {
      console.log('[useStaffMonitorAccess] Admin user, access granted.');
      return { hasAccess: true, isCrewingManager: true, isAdmin: true };
    }

    // For client users (or if userType is undefined, assume client):
    if (userType === 'client' || (!userType && !user.role)) {
      // If it's a regular client (not staff acting as client), grant access
      // user.isStaff will be false or undefined for regular clients
      if (!user.isStaff) {
        console.log('[useStaffMonitorAccess] Client login - access granted.');
        // For regular clients, they can view, but not necessarily be a "Crewing Manager" for actions
        return { hasAccess: true, isCrewingManager: true, isAdmin: false }; // Grant isCrewingManager for now for full UI visibility
      } else {
        // If it's a staff member acting as a client, deny access to Staff Monitor
        console.log('[useStaffMonitorAccess] Staff login - access denied for Staff Monitor.');
        return { hasAccess: false, isCrewingManager: false, isAdmin: false };
      }
    }

    console.log('[useStaffMonitorAccess] Default deny access.');
    return { hasAccess: false, isCrewingManager: false, isAdmin: false };
  }, [user, userType]);
};

export default useStaffMonitorAccess;
