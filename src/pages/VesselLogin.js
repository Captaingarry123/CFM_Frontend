import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import { Ship, Eye, EyeOff, Lock, ArrowLeft, UserCheck } from 'lucide-react';

const TIER_ACCENTS = {
  '1': { color: '#f59e0b', soft: 'rgba(245, 158, 11, 0.10)', label: 'Senior Command' },
  '2': { color: '#3b82f6', soft: 'rgba(59, 130, 246, 0.10)', label: 'Heads of Department' },
  '3': { color: '#10b981', soft: 'rgba(16, 185, 129, 0.10)', label: 'Officers & Bosun' },
  '4': { color: '#64748b', soft: 'rgba(100, 116, 139, 0.10)', label: 'Ratings & Catering' }
};

const getPosition = (options) =>
  new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });

const pickGeolocationError = (...errors) => {
  const list = errors.filter(Boolean);
  return (
    list.find((e) => e.code === 1) ||
    list.find((e) => e.code === 2) ||
    list[list.length - 1]
  );
};

// Fresh location on every vessel login click. Try network/WiFi first (works on
// laptops and indoors), then GPS, then a recent cached fix as a last resort.
const fetchLocationOnLogin = async () => {
  if (!navigator.geolocation) {
    throw Object.assign(new Error('UNSUPPORTED'), { code: 'UNSUPPORTED' });
  }

  const freshOpts = { maximumAge: 0 };

  try {
    // 1) Network/WiFi/cell — fastest when GPS is unavailable (e.g. desktop browser).
    return await getPosition({
      enableHighAccuracy: false,
      timeout: 20000,
      ...freshOpts
    });
  } catch (networkErr) {
    try {
      // 2) GPS — for tablets/phones on deck with a clear sky view.
      return await getPosition({
        enableHighAccuracy: true,
        timeout: 20000,
        ...freshOpts
      });
    } catch (gpsErr) {
      try {
        // 3) Last resort: accept a fix from the last 60s if a fresh one cannot be obtained.
        return await getPosition({
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 60000
        });
      } catch (cachedErr) {
        throw pickGeolocationError(networkErr, gpsErr, cachedErr);
      }
    }
  }
};

// Reverse geocode coordinates -> human-readable place (best-effort, non-blocking).
const reverseGeocode = async (latitude, longitude) => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=12&addressdetails=1`,
      { signal: controller.signal, headers: { 'Accept-Language': 'en' } }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const a = data.address || {};
    const parts = [
      a.city || a.town || a.village || a.hamlet || a.suburb,
      a.state,
      a.country
    ].filter(Boolean);
    return parts.join(', ') || data.display_name || null;
  } catch (_) {
    return null;
  }
};

const VesselLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser, setUserType } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const crewContext = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const rank = params.get('rank');
    if (!rank) return null;
    const tierId = params.get('tier') || '';
    const tierName = params.get('tierName') || TIER_ACCENTS[tierId]?.label || '';
    const accent = TIER_ACCENTS[tierId] || { color: '#3b82f6', soft: 'rgba(59, 130, 246, 0.10)' };
    return { rank, tierId, tierName, accent };
  }, [location.search]);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('[FRONTEND VESSEL LOGIN] Attempting login with:', {
        vesselName: data.vesselName.trim(),
        hasPassword: !!data.password
      });

      let locationData = null;
      let locationAccuracy = null;

      // Location services are mandatory for vessel sign-in. If they are
      // unavailable for any reason, we stop the login attempt before
      // contacting the server and surface clear, professional guidance to
      // the operator.
      if (!navigator.geolocation) {
        toast.error(
          'Location services are not available in this browser. Please use a supported browser to sign in to the vessel portal.',
          { duration: 6500 }
        );
        setIsLoading(false);
        return;
      }

      // Pre-check permission state so we can give clearer guidance when the
      // user has previously denied. If state is "prompt" the browser will
      // automatically show its native permission dialog when we call
      // getCurrentPosition below.
      let permissionState = null;
      if (navigator.permissions?.query) {
        try {
          const p = await navigator.permissions.query({ name: 'geolocation' });
          permissionState = p.state;
        } catch (_) { /* permissions.query not supported for geolocation in some browsers */ }
      }

      if (permissionState === 'denied') {
        toast.error(
          'Location access is currently disabled for this site. Please enable Location permissions in your browser settings and turn on device GPS, then try signing in again.',
          { duration: 7500 }
        );
        setIsLoading(false);
        return;
      }

      const locToast = toast.loading('Verifying your location...');
      try {
        const position = await fetchLocationOnLogin();
        locationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        locationAccuracy = position.coords.accuracy || null;
        toast.dismiss(locToast);
        console.log('[FRONTEND VESSEL LOGIN] Location obtained:', {
          ...locationData,
          accuracy: locationAccuracy
        });
      } catch (geoError) {
        toast.dismiss(locToast);
        console.warn('[FRONTEND VESSEL LOGIN] Geolocation error:', geoError);
        if (geoError?.code === 1 /* PERMISSION_DENIED */) {
          toast.error(
            'Location permission was denied. Please allow location access for this site and try signing in again.',
            { duration: 7500 }
          );
        } else if (geoError?.code === 2 /* POSITION_UNAVAILABLE */) {
          toast.error(
            'Your location could not be determined. Please ensure device GPS is enabled and try again.',
            { duration: 7500 }
          );
        } else if (geoError?.code === 3 /* TIMEOUT */) {
          toast.error(
            'We could not retrieve your location in time. Please ensure Location is allowed for this site, Wi‑Fi is connected (or GPS is on outdoors), and try signing in again.',
            { duration: 7500 }
          );
        } else {
          toast.error(
            'Unable to verify your location. Please ensure Location services are enabled and try again.',
            { duration: 7500 }
          );
        }
        setIsLoading(false);
        return;
      }

      if (locationData == null ||
          locationData.latitude == null ||
          locationData.longitude == null) {
        toast.error(
          'Location verification is required to sign in to the vessel portal. Please enable Location services and try again.',
          { duration: 7500 }
        );
        setIsLoading(false);
        return;
      }

      const response = await api.post('/auth/vessel/login', {
        vesselName: data.vesselName.trim(),
        password: data.password,
        ...locationData
      });

      console.log('[FRONTEND VESSEL LOGIN] Login response:', response);

      const { token, user: userData } = response.data;
      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(userData);
      setUserType('vessel');

      if (locationData?.latitude != null && locationData?.longitude != null) {
        const lat = Number(locationData.latitude).toFixed(4);
        const lng = Number(locationData.longitude).toFixed(4);
        const accuracyText = locationAccuracy ? ` (~${Math.round(locationAccuracy)}m)` : '';
        const successId = toast.success(
          `Login successful at ${lat}, ${lng}${accuracyText}`,
          { duration: 5000 }
        );

        // Upgrade the toast with a readable place name once reverse-geocoding
        // resolves (non-blocking; safe to run after navigate because the
        // Toaster lives at the app root).
        reverseGeocode(locationData.latitude, locationData.longitude).then((place) => {
          if (place) {
            toast.success(`Login successful at ${place}`, { id: successId, duration: 5500 });
          }
        });
      } else {
        toast.success('Login successful!');
      }

      navigate('/vessel/dashboard', { replace: true });
    } catch (error) {
      console.error('[FRONTEND VESSEL LOGIN] Error:', error);
      console.error('[FRONTEND VESSEL LOGIN] Error response:', error.response);
      toast.error(error.response?.data?.message || 'Login failed. Check vessel name or user ID and password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Back to Home</span>
        </Link>

        {/* Login Form Card */}
        <div className="bg-white rounded-xl shadow-2xl p-8 sm:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-3xl">
          {/* Header with Logo and Title - Centered */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <img 
                src="/Crewdex.png?v=1" 
                alt="Logo" 
                className="h-12 w-auto"
              />
            </div>
            <div className="flex items-center justify-center mb-2">
              <Ship className="h-8 w-8 text-primary-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">Vessel Login</h1>
            </div>
            <p className="text-sm text-gray-500 mt-1">Access the vessel portal</p>
          </div>

          {crewContext && (
            <div
              className="mb-6 rounded-xl border px-4 py-3 flex items-center gap-3"
              style={{
                backgroundColor: crewContext.accent.soft,
                borderColor: crewContext.accent.color,
                borderLeftWidth: '4px'
              }}
            >
              <div
                className="rounded-lg p-2"
                style={{ backgroundColor: 'rgba(255,255,255,0.85)', color: crewContext.accent.color }}
              >
                <UserCheck className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Logging in as
                </p>
                <p className="text-sm font-bold text-gray-900 leading-tight truncate">
                  {crewContext.rank}
                </p>
                {crewContext.tierName && (
                  <p className="text-[11px] font-semibold mt-0.5" style={{ color: crewContext.accent.color }}>
                    {crewContext.tierId ? `Tier ${crewContext.tierId} \u00b7 ` : ''}{crewContext.tierName}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="vesselName" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
                VESSEL NAME OR USER ID *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Ship className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register('vesselName', {
                    required: 'Vessel name or user ID is required'
                  })}
                  type="text"
                  autoComplete="off"
                  className="appearance-none block w-full pl-10 pr-3 py-2.5 border-0 border-b-2 border-gray-300 focus:border-primary-500 focus:outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400 transition-all duration-200 hover:border-gray-400"
                  placeholder="Vessel name or user ID"
                />
              </div>
              {errors.vesselName && (
                <p className="mt-1 text-xs text-red-600">{errors.vesselName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
                PASSWORD *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register('password', {
                    required: 'Password is required'
                  })}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="appearance-none block w-full pl-10 pr-10 py-2.5 border-0 border-b-2 border-gray-300 focus:border-primary-500 focus:outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400 transition-all duration-200 hover:border-gray-400"
                  placeholder="Enter password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600 focus:outline-none"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 uppercase tracking-wide shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                    Signing in...
                  </div>
                ) : (
                  'LOG IN'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
        input:focus {
          border-bottom-width: 2px;
        }
        input:hover:not(:focus) {
          border-bottom-color: #9ca3af;
        }
      `}</style>
    </div>
  );
};

export default VesselLogin;
