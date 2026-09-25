import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Lock, User, Users } from 'lucide-react';
import { TEAM_AUTH_KEY } from './teamData';
import LoginPortalLayout, {
  LoginPortalBack,
  LoginPortalCard,
  LoginPortalHeader,
  LoginPortalSubmit,
} from '../components/auth/LoginPortalLayout';

const TEAM_EMAIL = 'team@gmail.com';
const TEAM_PASSWORD = '123456';
export { TEAM_AUTH_KEY };

const TeamLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 350));

    const emailOk = String(data.email || '').trim().toLowerCase() === TEAM_EMAIL;
    const passOk = String(data.password || '') === TEAM_PASSWORD;

    if (emailOk && passOk) {
      try {
        localStorage.setItem(
          TEAM_AUTH_KEY,
          JSON.stringify({ email: TEAM_EMAIL, loggedInAt: Date.now() })
        );
      } catch (_) {
        // localStorage might be unavailable; ignore.
      }
      toast.success('Welcome to the Team Portal!');
      navigate('/team/dashboard', { replace: true });
    } else {
      toast.error('Invalid team email or password.');
    }
    setIsLoading(false);
  };

  return (
    <LoginPortalLayout width="md">
      <LoginPortalBack to="/">Back to home</LoginPortalBack>
      <LoginPortalCard>
        <LoginPortalHeader
          title="Team Login"
          subtitle="Access the internal team portal"
          badge={(
            <span className="login-portal-badge">
              <Users size={14} />
              Team Portal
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
                placeholder="team@gmail.com"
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

export default TeamLogin;
