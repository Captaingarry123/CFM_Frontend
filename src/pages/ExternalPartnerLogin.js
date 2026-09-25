import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, HeartHandshake, Lock, User } from 'lucide-react';
import LoginPortalLayout, {
  LoginPortalBack,
  LoginPortalCard,
  LoginPortalHeader,
  LoginPortalSubmit,
} from '../components/auth/LoginPortalLayout';

export const PARTNER_AUTH_KEY = 'dexcentral_partner_auth';

const PARTNER_EMAIL = 'partner@dexcentral.com';
const PARTNER_PASSWORD = '123456';

const ExternalPartnerLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 350));

    const emailOk = String(data.email || '').trim().toLowerCase() === PARTNER_EMAIL;
    const passOk = String(data.password || '') === PARTNER_PASSWORD;

    if (emailOk && passOk) {
      try {
        localStorage.setItem(
          PARTNER_AUTH_KEY,
          JSON.stringify({ email: PARTNER_EMAIL, loggedInAt: Date.now() })
        );
      } catch (_) {
        // localStorage might be unavailable; ignore.
      }
      toast.success('Welcome to the External Partner Portal!');
      navigate('/partner/dashboard', { replace: true });
    } else {
      toast.error('Invalid partner email or password.');
    }
    setIsLoading(false);
  };

  return (
    <LoginPortalLayout width="md">
      <LoginPortalBack to="/login">Back to portal selection</LoginPortalBack>
      <LoginPortalCard>
        <LoginPortalHeader
          title="External Partner Login"
          subtitle="Access the partner collaboration portal"
          badge={(
            <span className="login-portal-badge">
              <HeartHandshake size={14} />
              External Partner
            </span>
          )}
        />
        <form className="login-portal-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="login-portal-field">
            <label htmlFor="email" className="login-portal-label">Email</label>
            <div className="login-portal-input-wrap">
              <User className="login-portal-input-icon" size={18} />
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                id="email"
                type="email"
                autoComplete="email"
                className="login-portal-input"
                placeholder="partner@dexcentral.com"
              />
            </div>
            {errors.email && <p className="login-portal-error">{errors.email.message}</p>}
          </div>
          <div className="login-portal-field">
            <label htmlFor="password" className="login-portal-label">Password</label>
            <div className="login-portal-input-wrap">
              <Lock className="login-portal-input-icon" size={18} />
              <input
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className="login-portal-input"
                placeholder="........"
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

export default ExternalPartnerLogin;
