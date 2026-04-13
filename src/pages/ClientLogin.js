import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Lock, User, ArrowLeft } from 'lucide-react';
import ClientPortalGrid from '../components/ClientPortalGrid';
import { CLIENT_LOGIN_PORTALS, getPortalLabel } from '../constants/clientLoginPortals';

const VALID_PORTAL_IDS = new Set(CLIENT_LOGIN_PORTALS.map((p) => p.id));

const ClientLogin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawPortal = searchParams.get('portal');
  const isMainLogin = searchParams.get('main') === '1';
  const portal = rawPortal && VALID_PORTAL_IDS.has(rawPortal) ? rawPortal : null;

  const { login } = useAuth();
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
    const result = await login(data.email, data.password, 'client', portal ? { portal } : {});
    
    if (result.success) {
      toast.success('Login successful!');
      navigate('/client/dashboard');
    } else {
      toast.error(result.message);
    }
    setIsLoading(false);
  };

  const portalTitle = portal ? getPortalLabel(portal) : (isMainLogin ? 'Main Client Login' : null);

  // Step 1: choose department portal
  if (!portal && !isMainLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl">
          <button
            type="button"
            onClick={() => smoothNavigate('/login')}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Back to login options</span>
          </button>

          <div className="bg-white rounded-xl shadow-2xl p-8 sm:p-10 border border-gray-100">
            <div className="mb-8 text-center">
              <div className="flex items-center justify-center mb-3">
                <img src="/Crewdex.png?v=1" alt="Logo" className="h-12 w-auto" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Client Login</h1>
              <p className="text-sm text-gray-500 mt-2">
                Choose your department to open the correct client portal sign-in.
              </p>
            </div>
            <button
              type="button"
              onClick={() => smoothNavigate('/client/login?main=1')}
              className="w-full mb-4 rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-center text-primary-700 font-semibold hover:bg-primary-100 transition-colors"
            >
              Main Client Login
            </button>
            <ClientPortalGrid
              onSelect={(id) => smoothNavigate(`/client/login?portal=${encodeURIComponent(id)}`)}
            />
          </div>
        </div>
      </div>
    );
  }

  // Step 2: email / password for selected portal
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => smoothNavigate('/login?openClientPortal=1')}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Change portal</span>
        </button>

        <div className="bg-white rounded-xl shadow-2xl p-8 sm:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-3xl">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <img 
                src="/Crewdex.png?v=1" 
                alt="Logo" 
                className="h-12 w-auto"
              />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Client Login</h1>
            <p className="text-sm font-semibold text-primary-600 mt-2">{portalTitle}</p>
            <p className="text-sm text-gray-500 mt-1">Access the client portal</p>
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
                  placeholder="name@adressemail.com"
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
              <div className="mt-2 text-right">
                <a href="#" className="text-xs text-gray-500 hover:text-primary-600 transition-colors">
                  Forgot password?
                </a>
              </div>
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

export default ClientLogin;
