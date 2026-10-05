import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { api, setAuthBootstrap } from '../utils/api';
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

const AuthContext = createContext();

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

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const cachedSession = readAuthSession();
  const [user, setUser] = useState(() => (cachedSession?.user ? applyUser(cachedSession.user) : null));
  const [userType, setUserType] = useState(() => cachedSession?.userType || null);
  const [loading, setLoading] = useState(() => !cachedSession?.user);
  const userRef = useRef(user);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const syncStaffActiveVessel = (userData) => {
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
  };

  const persistStaffPortalState = (userData) => {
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
  };

  useEffect(() => {
    checkAuthStatus();
    
    // Keep alive mechanism - enabled for both development and production
    const keepAliveInterval = setInterval(async () => {
      if (user) {
        try {
          await api.get('/auth/keep-alive');
        } catch (error) {
          console.error('Keep alive ping failed:', error);
        }
      }
    }, 30 * 60 * 1000); // Every 30 minutes

    // Token refresh mechanism - enabled for both development and production
    const tokenRefreshInterval = setInterval(async () => {
      if (user) {
        try {
          const response = await api.post('/auth/refresh');
          const { token } = response.data;
          setAuthToken(token);
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          console.log('Token refreshed successfully');
        } catch (error) {
          console.error('Token refresh failed:', error);
        }
      }
    }, 20 * 60 * 60 * 1000); // Every 20 hours (before 24h expiration)
    
    // Additional frequent token refresh for active users (every 2 hours)
    const frequentRefreshInterval = setInterval(async () => {
      if (user) {
        try {
          const response = await api.post('/auth/refresh');
          const { token } = response.data;
          setAuthToken(token);
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          console.log('Frequent token refresh completed');
        } catch (error) {
          console.error('Frequent token refresh failed:', error);
          // Don't logout on frequent refresh failure, just log it
        }
      }
    }, 2 * 60 * 60 * 1000); // Every 2 hours
    
    return () => {
      if (keepAliveInterval) clearInterval(keepAliveInterval);
      if (tokenRefreshInterval) clearInterval(tokenRefreshInterval);
      if (frequentRefreshInterval) clearInterval(frequentRefreshInterval);
    };
  }, []); // Remove user dependency to prevent infinite loop

  // Real-time socket updates for staff assigned vessels and permissions
  useEffect(() => {
    let s;
    try {
      s = getSocket();
    } catch {
      // ignore
    }
    if (!s) return;

    const handleStaffUpdate = (payload) => {
      const current = userRef.current;
      if (!current) return;

      const staffId = String(payload?.staffId || '');
      const clientId = String(payload?.clientId || '');
      const currentStaffId = String(current.staffId || current._id || current.id || '');
      const currentClientId = String(current._id || current.id || '');

      const affectsStaffSession = current.isStaff && staffId && staffId === currentStaffId;
      const affectsClientOwner = !current.isStaff && clientId && clientId === currentClientId;

      if (!affectsStaffSession && !affectsClientOwner) return;

      void (async () => {
        const updatedUser = await checkAuthStatus();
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

  const checkAuthStatus = async () => {
    setAuthBootstrap(true);
    let nextUser = null;
    try {
      const token = getAuthToken();
      console.log('Checking auth status, token exists:', !!token);
      
      if (!token) {
        console.log('No token found, setting loading to false');
        setLoading(false);
        return null;
      }

      // Set token in headers before making request
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Try to get user info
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
        setUser(nextUser);
        setUserType(response.data.userType);
        writeAuthSession(nextUser, response.data.userType);
        persistStaffPortalState(nextUser);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error('Auth check failed:', error.response?.data?.message || error.message);
      const saved = readAuthSession();
      if (saved?.user) {
        setUser(applyUser(mergePortalIdentity(saved.user)));
        if (saved.userType) setUserType(saved.userType);
      }

      // Try to refresh token if it's expired. A failed check must not sign the user out.
      if (error.response?.status === 401) {
        const token = getAuthToken();
        if (token) {
          try {
            console.log('Attempting token refresh...');
            const refreshResponse = await api.post('/auth/refresh');
            const { token: newToken } = refreshResponse.data;
            setAuthToken(newToken);
            api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
            
            // Retry the auth check with new token
            const retryResponse = await api.get('/auth/me', {
              params: { _: Date.now() },
              headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
            });
            if (retryResponse.data && retryResponse.data.user) {
              nextUser = applyUser(mergePortalIdentity(retryResponse.data.user));
              console.log('Token refresh successful, setting user:', nextUser);
              setUser(nextUser);
              setUserType(retryResponse.data.userType);
              writeAuthSession(nextUser, retryResponse.data.userType);
              persistStaffPortalState(nextUser);
              setLoading(false);
              return nextUser;
            }
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            setLoading(false);
            return null;
          }
        }
      } else {
        // For network errors, keep the token and try again later
        console.log('Network error, keeping token for retry');
      }
    } finally {
      setAuthBootstrap(false);
      setLoading(false);
    }
    return nextUser;
  };

  const login = async (email, password, type, extras = {}) => {
    try {
      const payload = { email, password };
      if (extras.portal) {
        payload.portal = extras.portal;
      }
      if (extras.role) {
        payload.role = extras.role;
      }
      const response = await api.post(`/auth/${type}/login`, payload);

      const { token, user: rawUser } = response.data;
      const userData = applyUser(rawUser);
      
      setAuthToken(token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      setUser(userData);
      setUserType(type);
      writeAuthSession(userData, type);
      persistStaffPortalState(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const refreshToken = async () => {
    try {
      const response = await api.post('/auth/refresh');
      const { token, user: rawUser, userType: type } = response.data;
      const userData = applyUser(rawUser);
      
      setAuthToken(token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      setUser(userData);
      setUserType(type);
      writeAuthSession(userData, type);
      persistStaffPortalState(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Token refresh failed:', error.response?.data?.message || error.message);
      return { success: false };
    }
  };

  const logout = () => {
    const shouldEndVesselSession = userType === 'vessel' || Boolean(user?.vessel);
    if (shouldEndVesselSession && getAuthToken()) {
      api.post('/vessel/logout').catch(() => {});
    }

    clearTabSession();
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    setUserType(null);
  };

  const setSanitizedUser = (next) => {
    setUser(typeof next === 'function'
      ? (prev) => applyUser(next(prev))
      : applyUser(next));
  };

  useEffect(() => {
    if (user) getSocket();
  }, [user]);

  const value = {
    user,
    userType,
    loading,
    login,
    logout,
    refreshToken,
    checkAuthStatus,
    setUser: setSanitizedUser,
    setUserType
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
