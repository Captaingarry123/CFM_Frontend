import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { setAuthToken, writeAuthSession } from '../utils/authStorage';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Lock, Ship, UserCheck } from 'lucide-react';
import { readDevicePosition } from '../utils/devicePosition';
import LoginPortalLayout, {
  LoginPortalBack,
  LoginPortalCard,
  LoginPortalHeader,
  LoginPortalSubmit,
} from '../components/auth/LoginPortalLayout';

const TIER_ACCENTS = {
  '1': { color: '#2E6F8E', label: 'Senior Command' },
  '2': { color: '#2E6F8E', label: 'Heads of Department' },
  '3': { color: '#2E6F8E', label: 'Officers & Bosun' },
  '4': { color: '#4F6572', label: 'Ratings & Catering' },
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
    const accent = TIER_ACCENTS[tierId] || { color: '#2E6F8E' };
    return { rank, tierId, tierName, accent };
  }, [location.search]);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const locationData = await readDevicePosition();
      if (!locationData) {
        toast.error('Live location is required. Allow location access and try again.');
        return;
      }

      const response = await api.post('/auth/vessel/login', {
        vesselName: data.vesselName.trim(),
        password: data.password,
        latitude: locationData.latitude,
        longitude: locationData.longitude,
      });

      const { token, user: userData } = response.data;
      setAuthToken(token);
      writeAuthSession(userData, 'vessel');
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      setUser(userData);
      setUserType('vessel');

      toast.success('Login successful. Live position shared.', { duration: 5000 });
      navigate('/vessel/dashboard', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Check vessel name or user ID and password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginPortalLayout width="md">
      <LoginPortalBack to="/login">Back to portal selection</LoginPortalBack>
      <LoginPortalCard>
        <LoginPortalHeader title="Vessel Login" subtitle="Access the vessel portal" />
        {crewContext && (
          <div className="login-portal-notice">
            <span className="login-portal-notice-icon">
              <UserCheck size={18} />
            </span>
            <span>
              <span className="login-portal-notice-kicker">Logging in as</span>
              <span className="login-portal-notice-title">{crewContext.rank}</span>
              {crewContext.tierName && (
                <span className="login-portal-notice-meta">
                  {crewContext.tierId ? `Tier ${crewContext.tierId} · ` : ''}
                  {crewContext.tierName}
                </span>
              )}
            </span>
          </div>
        )}
        <form className="login-portal-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="login-portal-field">
            <label htmlFor="vesselName" className="login-portal-label">
              Vessel name or user ID
            </label>
            <div className="login-portal-input-wrap">
              <Ship className="login-portal-input-icon" size={18} />
              <input
                {...register('vesselName', {
                  required: 'Vessel name or user ID is required',
                })}
                id="vesselName"
                type="text"
                autoComplete="off"
                className="login-portal-input"
                placeholder="Vessel name or user ID"
              />
            </div>
            {errors.vesselName && <p className="login-portal-error">{errors.vesselName.message}</p>}
          </div>
          <div className="login-portal-field">
            <label htmlFor="password" className="login-portal-label">Password</label>
            <div className="login-portal-input-wrap">
              <Lock className="login-portal-input-icon" size={18} />
              <input
                {...register('password', {
                  required: 'Password is required',
                })}
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className="login-portal-input"
                placeholder="Enter password"
              />
              <button
                type="button"
                className="login-portal-input-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="login-portal-error">{errors.password.message}</p>}
          </div>
          <LoginPortalSubmit isLoading={isLoading} label="Log in" />
        </form>
      </LoginPortalCard>
    </LoginPortalLayout>
  );
};

export default VesselLogin;
