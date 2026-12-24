import { useEffect } from 'react';
import { create } from 'zustand';
import { api, refreshAccessToken, setAuthBootstrap } from '../utils/api';
import {
  clearTabSession,
  getAuthToken,
  getStaffValue,
  readAuthSession,
  setAuthToken,
  setStaffValue,
  writeAuthSession,
} from '../utils/authStorage';
import { withSanitizedProfileImage } from '../utils/profileImage';
import { getSocket } from '../services/socket';
import { signOut as signOutOfNewBackend } from '../services/v2/session';

function mergePortalIdentity(userData) {
  const cached = readAuthSession()?.user;
  if (!cached || !userData) return userData;
  const keep = [
    'loginRole',
    'loginPortal',
    'staffDesignation',
    'designation',
    'staffName',
    'staffId',
    'isStaff',
    'departmentCategory',
  ];
  keep.forEach((key) => {
    if ((userData[key] == null || userData[key] === '') && cached[key] != null && cached[key] !== '') {
      userData[key] = cached[key];
    }
  });
  return userData;
}

const applyUser = (userData) => withSanitizedProfileImage(userData);

function syncStaffActiveVessel(userData) {
  if (!userData?.isStaff) {
    setStaffValue('staffActiveVesselId', '');
    return;
  }

  const assignedVessels = Array.isArray(userData?.assignedVessels) ? userData.assignedVessels : [];
  if (!assignedVessels.length) {
    setStaffValue('staffActiveVesselId', '');
    return;
  }

  const existingActiveId = getStaffValue('staffActiveVesselId');
  const hasExistingAssigned = assignedVessels.some(
    (v) => String(v?._id || v?.id || '') === String(existingActiveId)
  );
  const fallbackAssignedId = String(assignedVessels[0]?._id || assignedVessels[0]?.id || '');
  const nextActiveId = hasExistingAssigned ? existingActiveId : fallbackAssignedId;

  if (nextActiveId) {
    setStaffValue('staffActiveVesselId', nextActiveId);
  }
}

function persistStaffPortalState(userData) {
  const isStaff = Boolean(userData?.isStaff);
  if (isStaff) {
    setStaffValue('staffPortalMode', '1');
    const fallbackVesselName = Array.isArray(userData?.assignedVessels) && userData.assignedVessels[0]?.name
      ? String(userData.assignedVessels[0].name)
      : '';
    if (fallbackVesselName) {
      setStaffValue('staffPrimaryVesselName', fallbackVesselName);
    }
    syncStaffActiveVessel(userData);
  } else {
    setStaffValue('staffPortalMode', '');
    setStaffValue('staffPrimaryVesselName', '');
    setStaffValue('staffActiveVesselId', '');
  }
}

const cachedSession = readAuthSession();

export const useAuthStore = create((set, get) => ({
  user: cachedSession?.user ? applyUser(cachedSession.user) : null,
  userType: cachedSession?.userType || null,
  loading: !cachedSession?.user,

  setUser: (next) =>
    set((state) => ({
      user: applyUser(typeof next === 'function' ? next(state.user) : next),
    })),
  setUserType: (userType) => set({ userType }),

  checkAuthStatus: async () => {
    setAuthBootstrap(true);
    let nextUser = null;
    try {
      const token = getAuthToken();
      console.log('Checking auth status, token exists:', !!token);

      if (!token) {
        console.log('No token found, setting loading to false');
        set({ loading: false });
        return null;
      }

      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      console.log('[AUTH CONTEXT] Making /auth/me request...');
      const response = await api.get('/auth/me', {
        params: { _: Date.now() },
        headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
      });
      console.log('[AUTH CONTEXT] Auth response:', response.data);

      if (response.data && response.data.user) {
        nextUser = applyUser(mergePortalIdentity(response.data.user));
        console.log('[AUTH CONTEXT] Setting user:', nextUser);
        console.log('[AUTH CONTEXT] Setting userType:', response.data.userType);
        console.log('[AUTH CONTEXT] User vessel:', nextUser.vessel);
        set({ user: nextUser, userType: response.data.userType });
        writeAuthSession(nextUser, response.data.userType);
        persistStaffPortalState(nextUser);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error('Auth check failed:', error.response?.data?.message || error.message);
      const saved = readAuthSession();
      if (saved?.user) {
        set({
          user: applyUser(mergePortalIdentity(saved.user)),
          userType: saved.userType || get().userType,
        });
      }

      if (error.response?.status === 401) {
        const token = getAuthToken();
        if (token) {
          try {
            console.log('Attempting token refresh...');
            const refreshResponse = await api.post('/auth/refresh');
            const { token: newToken } = refreshResponse.data;
            setAuthToken(newToken);
            api.defaults.headers.common.Authorization = `Bearer ${newToken}`;

            const retryResponse = await api.get('/auth/me', {
              params: { _: Date.now() },
              headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
            });
            if (retryResponse.data && retryResponse.data.user) {
              nextUser = applyUser(mergePortalIdentity(retryResponse.data.user));
              console.log('Token refresh successful, setting user:', nextUser);
              set({ user: nextUser, userType: retryResponse.data.userType, loading: false });
              writeAuthSession(nextUser, retryResponse.data.userType);
              persistStaffPortalState(nextUser);
              return nextUser;
            }
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            if (refreshError?.response?.status === 401) {
              clearTabSession();
              delete api.defaults.headers.common.Authorization;
              set({ user: null, userType: null, loading: false });
            } else {
              set({ loading: false });
            }
            return null;
          }
        }
      } else {
        console.log('Network error, keeping token for retry');
      }
    } finally {
      setAuthBootstrap(false);
      set({ loading: false });
    }
    return nextUser;
  },

  login: async (email, password, type, extras = {}) => {
    try {
      const payload = { email, password };
      if (extras.portal) payload.portal = extras.portal;
      if (extras.role) payload.role = extras.role;
      const response = await api.post(`/auth/${type}/login`, payload);

      const { token, user: rawUser } = response.data;
      const userData = applyUser(rawUser);

      setAuthToken(token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      set({ user: userData, userType: type });
      writeAuthSession(userData, type);
      persistStaffPortalState(userData);

      return { success: true };
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  },

  refreshToken: async () => {
    try {
      const response = await api.post('/auth/refresh');
      const { token, user: rawUser, userType: type } = response.data;
      const userData = applyUser(rawUser);

      setAuthToken(token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      set({ user: userData, userType: type });
      writeAuthSession(userData, type);
      persistStaffPortalState(userData);

      return { success: true };
    } catch (error) {
      console.error('Token refresh failed:', error.response?.data?.message || error.message);
      return { success: false };
    }
  },

  logout: () => {
    const token = getAuthToken();
    if (token) {
      api.post('/auth/logout', {}, {
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }

    signOutOfNewBackend(); // the Live Inbox has its own login; the next person must not see it
    clearTabSession();
    delete api.defaults.headers.common.Authorization;
    set({ user: null, userType: null });
  },
}));

export const useAuth = () => useAuthStore();

export const AuthProvider = ({ children }) => {
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    useAuthStore.getState().checkAuthStatus();

    const keepAliveInterval = setInterval(async () => {
      if (!useAuthStore.getState().user) return;
      try {
        await api.get('/auth/keep-alive');
      } catch (error) {
        console.error('Keep alive ping failed:', error);
      }
    }, 30 * 60 * 1000);

    const tokenRefreshInterval = setInterval(async () => {
      if (!useAuthStore.getState().user) return;
      try {
        const response = await api.post('/auth/refresh');
        const { token } = response.data;
        setAuthToken(token);
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        console.log('Token refreshed successfully');
      } catch (error) {
        console.error('Token refresh failed:', error);
      }
    }, 20 * 60 * 60 * 1000);

    const frequentRefreshInterval = setInterval(async () => {
      if (!useAuthStore.getState().user) return;
      try {
        await refreshAccessToken();
        console.log('Frequent token refresh completed');
      } catch (error) {
        console.error('Frequent token refresh failed:', error);
      }
    }, 2 * 60 * 60 * 1000);

    return () => {
      clearInterval(keepAliveInterval);
      clearInterval(tokenRefreshInterval);
      clearInterval(frequentRefreshInterval);
    };
  }, []);

  useEffect(() => {
    let s;
    try {
      s = getSocket();
    } catch {
      // ignore
    }
    if (!s) return undefined;

    const handleStaffUpdate = (payload) => {
      const current = useAuthStore.getState().user;
      if (!current) return;

      const staffId = String(payload?.staffId || '');
      const clientId = String(payload?.clientId || '');
      const currentStaffId = String(current.staffId || current._id || current.id || '');
      const currentClientId = String(current._id || current.id || '');

      const affectsStaffSession = current.isStaff && staffId && staffId === currentStaffId;
      const affectsClientOwner = !current.isStaff && clientId && clientId === currentClientId;

      if (!affectsStaffSession && !affectsClientOwner) return;

      void (async () => {
        const updatedUser = await useAuthStore.getState().checkAuthStatus();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('staff_assigned_vessels_changed', {
            detail: { ...payload, user: updatedUser },
          }));
        }
      })();
    };

    s.on('staff:updated', handleStaffUpdate);
    s.on('staff:assigned_vessels_updated', handleStaffUpdate);
    s.on('fleet:vessels_updated', handleStaffUpdate);

    return () => {
      s.off('staff:updated', handleStaffUpdate);
      s.off('staff:assigned_vessels_updated', handleStaffUpdate);
      s.off('fleet:vessels_updated', handleStaffUpdate);
    };
  }, []);

  useEffect(() => {
    if (user) getSocket();
  }, [user]);

  return children;
};
