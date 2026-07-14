import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Lock, User, ArrowLeft, Users } from 'lucide-react';
import { TEAM_AUTH_KEY } from './teamData';

// Hardcoded team credentials (per requirement).
// NOTE: This is a simple gated entry, not a real backend auth.
const TEAM_EMAIL = 'team@gmail.com';
const TEAM_PASSWORD = '123456';
export { TEAM_AUTH_KEY };

const TeamLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const smoothNavigate = (to, options) => {
    if (typeof document !== 'undefined' && document.startViewTransition) {
      document.startViewTransition(() => navigate(to, options));
      return;
    }
    navigate(to, options);
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    // Tiny artificial delay so the button shows the loading state briefly.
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
        // localStorage might be unavailable (private mode, etc.); ignore.
      }
      toast.success('Welcome to the Team Portal!');
      navigate('/team/dashboard', { replace: true });
    } else {
      toast.error('Invalid team email or password.');
    }
    setIsLoading(false);
  };

  const pageBackgroundStyle = {
    backgroundImage:
      'linear-gradient(rgba(248, 250, 252, 0.45), rgba(239, 246, 255, 0.35)), url("/images/login-portal-bg.png")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
      style={pageBackgroundStyle}
    >
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => smoothNavigate('/')}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Back to home</span>
        </button>

        <div className="bg-white rounded-xl shadow-2xl p-8 sm:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-3xl">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <img
                src="/logo_dex.png?v=2"
                alt="DexCentral"
                className="h-12 w-auto"
              />
            </div>
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold mb-3">
              <Users className="h-3.5 w-3.5" />
              TEAM ACCESS
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Team Login</h1>
            <p className="text-sm text-gray-500 mt-1">Sign in to access the internal team portal</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
                EMAIL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  type="email"
                  autoComplete="email"
                  className="appearance-none block w-full pl-10 pr-3 py-2.5 border-0 border-b-2 border-gray-300 focus:border-primary-500 focus:outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400 transition-all duration-200 hover:border-gray-400"
                  placeholder="team@gmail.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
                PASSWORD
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="appearance-none block w-full pl-10 pr-10 py-2.5 border-0 border-b-2 border-gray-300 focus:border-primary-500 focus:outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400 transition-all duration-200 hover:border-gray-400"
                  placeholder="........"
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

export default TeamLogin;
