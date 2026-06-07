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
      
      // Get user's location with improved accuracy
      let locationData = {};
      try {
        // Check if geolocation is supported
        if (!navigator.geolocation) {
          console.warn('[FRONTEND VESSEL LOGIN] Geolocation not supported');
          toast.error('Location access not supported in this browser');
        } else {
          // Try to get the most accurate location possible
          // Use watchPosition to get multiple readings and pick the most accurate one
          let bestPosition = null;
          let bestAccuracy = Infinity;
          let attempts = 0;
          const maxAttempts = 3;
          
          const positionPromise = new Promise((resolve, reject) => {
            const watchId = navigator.geolocation.watchPosition(
              (position) => {
                attempts++;
                const accuracy = position.coords.accuracy || Infinity;
                
                console.log(`[FRONTEND VESSEL LOGIN] Location attempt ${attempts}:`, {
                  lat: position.coords.latitude,
                  lng: position.coords.longitude,
                  accuracy: accuracy,
                  bestAccuracy: bestAccuracy
                });
                
                // Keep track of the most accurate reading
                if (accuracy < bestAccuracy) {
                  bestPosition = position;
                  bestAccuracy = accuracy;
                }
                
                // If we have a good reading (accuracy < 50 meters) or tried enough times, use it
                if (accuracy < 50 || attempts >= maxAttempts) {
                  navigator.geolocation.clearWatch(watchId);
                  resolve(bestPosition || position);
                }
              },
              (error) => {
                navigator.geolocation.clearWatch(watchId);
                if (error.code === error.PERMISSION_DENIED) {
                  toast.error('Location permission denied. Please allow location access in browser settings.');
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                  toast.error('Location information unavailable.');
                } else if (error.code === error.TIMEOUT) {
                  // If timeout but we have a position, use it
                  if (bestPosition) {
                    resolve(bestPosition);
                  } else {
                    toast.error('Location request timed out. Trying fallback method...');
                    // Fallback to getCurrentPosition
                    navigator.geolocation.getCurrentPosition(
                      resolve,
                      reject,
                      {
                        enableHighAccuracy: true,
                        timeout: 15000,
                        maximumAge: 0
                      }
                    );
                  }
                } else {
                  reject(error);
                }
              },
              {
                enableHighAccuracy: true,
                timeout: 20000,
                maximumAge: 0
              }
            );
            
            // Safety timeout - if watchPosition doesn't resolve in 25 seconds, use getCurrentPosition
            setTimeout(() => {
              navigator.geolocation.clearWatch(watchId);
              if (bestPosition) {
                resolve(bestPosition);
              } else {
                // Fallback to getCurrentPosition
                navigator.geolocation.getCurrentPosition(
                  resolve,
                  reject,
                  {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0
                  }
                );
              }
            }, 25000);
          });
          
          const position = await positionPromise;
          locationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
          
          const accuracy = position.coords.accuracy || 'Unknown';
          console.log('[FRONTEND VESSEL LOGIN] Final location obtained:', {
            ...locationData,
            accuracy: accuracy,
            attempts: attempts
          });
          
          // Show accuracy info to user
          if (accuracy && accuracy > 100) {
            toast(`Location captured (Accuracy: ~${Math.round(accuracy)}m)`, { icon: '⚠️' });
          } else {
            toast.success(`Location captured successfully${accuracy ? ` (Accuracy: ~${Math.round(accuracy)}m)` : ''}`);
          }
        }
      } catch (geoError) {
        console.warn('[FRONTEND VESSEL LOGIN] Geolocation error:', geoError);
        toast.error('Could not get accurate location. Login will continue without location data.');
        // Continue without location if geolocation fails
      }
      
      // Login using vessel name and password
      const response = await api.post('/auth/vessel/login', {
        vesselName: data.vesselName.trim(),
        password: data.password,
        ...locationData
      });

      console.log('[FRONTEND VESSEL LOGIN] Login response:', response);
      console.log('[FRONTEND VESSEL LOGIN] User data:', response.data.user);

      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      console.log('[FRONTEND VESSEL LOGIN] Token saved, updating auth context');
      console.log('[FRONTEND VESSEL LOGIN] User data to set:', userData);
      
      // Update auth context directly
      setUser(userData);
      setUserType('vessel');
      
      console.log('[FRONTEND VESSEL LOGIN] Auth context updated, navigating...');
      
      toast.success('Login successful!');
      navigate('/vessel/dashboard', { replace: true });
    } catch (error) {
      console.error('[FRONTEND VESSEL LOGIN] Error:', error);
      console.error('[FRONTEND VESSEL LOGIN] Error response:', error.response);
      console.error('[FRONTEND VESSEL LOGIN] Error data:', error.response?.data);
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
