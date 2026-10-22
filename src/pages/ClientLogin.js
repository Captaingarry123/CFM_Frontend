import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import ClientPortalGrid from '../components/ClientPortalGrid';
import LoginPortalLayout, {
  LoginPortalBack,
  LoginPortalCard,
  LoginPortalHeader,
  LoginPortalSubmit,
} from '../components/auth/LoginPortalLayout';
import { CLIENT_LOGIN_PORTALS, getPortalLabel } from '../constants/clientLoginPortals';
import {
  TECHNICAL_HUB_CREDENTIALS,
  TECHNICAL_ROLE_LOGINS,
  VALID_TECHNICAL_ROLE_VALUES,
} from '../constants/technicalRoleLogins';
import { setTechnicalHubSession } from '../utils/technicalHubAuth';

const VALID_PORTAL_IDS = new Set([...CLIENT_LOGIN_PORTALS.map((p) => p.id), 'qhse']);
const HR_CREWING_ROLE_LOGINS = [
  { value: 'md-director', label: 'MD / Director Login' },
  { value: 'fleet-director', label: 'Fleet Director Login' },
  { value: 'hr-director', label: 'HR Director Login' },
  { value: 'crewing-manager', label: 'Crewing Manager Login' },
  { value: 'crew-supt', label: 'Crew Supt. Login' },
  { value: 'crewing-officer', label: 'Crewing Officer Login' },
  { value: 'crewing-asst', label: 'Crewing Asst Login' }
];
const VALID_HR_CREWING_ROLE_VALUES = new Set(HR_CREWING_ROLE_LOGINS.map((r) => r.value));

const QHSE_ROLE_LOGINS = [
  { value: 'dpa', label: 'DPA Login' },
  { value: 'safety-manager', label: 'Safety Manager Login' },
  { value: 'safety-supt', label: 'Safety Superintendent Login' },
  { value: 'fleet-safety-officer', label: 'Fleet Safety Officer Login' },
  { value: 'safety-asst', label: 'Safety Assistant Login' },
  { value: 'qhse-manager', label: 'QHSE Manager Login' },
  { value: 'vetting-coordinator', label: 'Vetting Coordinator Login' },
  { value: 'psc-coordinator', label: 'PSC Coordinator Login' },
  { value: 'env-compliance-officer', label: 'Environment Compliance Officer Login' }
];
const VALID_QHSE_ROLE_VALUES = new Set(QHSE_ROLE_LOGINS.map((r) => r.value));

const ClientLogin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawPortal = searchParams.get('portal');
  const rawRole = searchParams.get('role');
  const isMainLogin = searchParams.get('main') === '1';

  // Normalize portal and role (replace spaces and underscores with hyphens, lowercase)
  let normalizedPortal = rawPortal ? String(rawPortal).trim().toLowerCase().replace(/[\s_]+/g, '-') : null;
  if (normalizedPortal === 'qhse') normalizedPortal = 'administration';
  const normalizedRole = rawRole ? String(rawRole).trim().toLowerCase().replace(/[\s_]+/g, '-') : null;

  const portal = normalizedPortal && VALID_PORTAL_IDS.has(normalizedPortal) ? normalizedPortal : null;
  const initialHrCrewingRole =
    normalizedRole && VALID_HR_CREWING_ROLE_VALUES.has(normalizedRole) ? normalizedRole : '';
  const initialTechnicalRole =
    normalizedRole && VALID_TECHNICAL_ROLE_VALUES.has(normalizedRole) ? normalizedRole : '';
  const initialQhseRole =
    normalizedRole && VALID_QHSE_ROLE_VALUES.has(normalizedRole) ? normalizedRole : '';

  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHrCrewingRole, setSelectedHrCrewingRole] = useState(initialHrCrewingRole);
  const [selectedTechnicalRole, setSelectedTechnicalRole] = useState(initialTechnicalRole);
  const [selectedQhseRole, setSelectedQhseRole] = useState(initialQhseRole);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: portal === 'technical'
      ? { email: TECHNICAL_HUB_CREDENTIALS.email }
      : {},
  });
  const smoothNavigate = (to, options) => {
    if (typeof document !== 'undefined' && document.startViewTransition) {
      document.startViewTransition(() => navigate(to, options));
      return;
    }
    navigate(to, options);
  };

  const onSubmit = async (data) => {
    if (portal === 'hr-crewing' && !selectedHrCrewingRole) {
      toast.error('Please select HR / Crewing login type.');
      return;
    }
    if ((portal === 'administration' || portal === 'qhse') && !selectedQhseRole) {
      toast.error('Please select QHSE Department login type.');
      return;
    }
    setIsLoading(true);

    if (portal === 'technical') {
      const emailOk =
        String(data.email || '').trim().toLowerCase() === TECHNICAL_HUB_CREDENTIALS.email.toLowerCase();
      const passOk = String(data.password || '') === TECHNICAL_HUB_CREDENTIALS.password;

      if (emailOk && passOk) {
        let result = await login(data.email, data.password, 'client', { portal: 'technical' });
        if (!result.success) {
          result = await login(data.email, data.password, 'operation');
        }

        if (result.success) {
          toast.success('Welcome to Operations & Technical Hub');
          setTechnicalHubSession();
          navigate('/technical/hub', { replace: true });
          setIsLoading(false);
          return;
        }

        setTechnicalHubSession();
        toast.success('Welcome to Operations & Technical Hub');
        navigate('/technical/hub', { replace: true });
        setIsLoading(false);
        return;
      }
    }

    const extras = portal ? { portal } : {};
    if (portal === 'hr-crewing' && selectedHrCrewingRole) {
      extras.role = selectedHrCrewingRole;
    }
    if (portal === 'technical' && selectedTechnicalRole) {
      extras.role = selectedTechnicalRole;
    }
    if ((portal === 'administration' || portal === 'qhse') && selectedQhseRole) {
      extras.role = selectedQhseRole;
    }
    const result = await login(data.email, data.password, 'client', extras);

    if (result.success) {
      toast.success('Login successful!');
      if (portal === 'technical') {
        const emailOk =
          String(data.email || '').trim().toLowerCase() === TECHNICAL_HUB_CREDENTIALS.email.toLowerCase();
        if (emailOk) setTechnicalHubSession();
        navigate('/technical/hub', { replace: true });
      } else {
        navigate('/client/dashboard', { replace: true });
      }
    } else {
      toast.error(result.message);
    }
    setIsLoading(false);
  };

  const portalTitle = portal ? getPortalLabel(portal) : (isMainLogin ? 'Main Client Login' : null);
  const selectedHrCrewingRoleLabel =
    HR_CREWING_ROLE_LOGINS.find((role) => role.value === selectedHrCrewingRole)?.label || '';
  const selectedTechnicalRoleLabel =
    TECHNICAL_ROLE_LOGINS.find((role) => role.value === selectedTechnicalRole)?.label || '';
  const selectedQhseRoleLabel =
    QHSE_ROLE_LOGINS.find((role) => role.value === selectedQhseRole)?.label || '';
  const visiblePortalTitle =
    portal === 'hr-crewing' && selectedHrCrewingRoleLabel
      ? selectedHrCrewingRoleLabel
      : portal === 'technical' && selectedTechnicalRoleLabel
      ? selectedTechnicalRoleLabel
      : (portal === 'administration' || portal === 'qhse') && selectedQhseRoleLabel
      ? selectedQhseRoleLabel
      : portalTitle;
  const handlePortalSelect = (portalId) => {
    smoothNavigate(`/client/login?portal=${encodeURIComponent(portalId)}`);
  };

  // Step 1: choose department portal
  if (!portal && !isMainLogin) {
    return (
      <LoginPortalLayout width="lg">
        <LoginPortalBack onClick={() => smoothNavigate('/login')}>
          Back to login options
        </LoginPortalBack>
        <LoginPortalCard>
          <LoginPortalHeader
            title="Client Login"
            subtitle="Choose your department to open the correct client portal sign-in."
          />
          <button
            type="button"
            onClick={() => smoothNavigate('/client/login?main=1')}
            className="login-portal-feature-btn"
          >
            Main Client Login
          </button>
          <ClientPortalGrid onSelect={handlePortalSelect} />
        </LoginPortalCard>
      </LoginPortalLayout>
    );
  }

  // Step 2: email / password for selected portal
  return (
    <LoginPortalLayout width="md">
      <LoginPortalBack onClick={() => smoothNavigate('/client/login')}>
        Change portal
      </LoginPortalBack>
      <LoginPortalCard>
        <LoginPortalHeader
          title="Client Login"
          portalTitle={visiblePortalTitle}
          subtitle="Access the client portal"
        />
        <form className="login-portal-form" onSubmit={handleSubmit(onSubmit)}>
          {portal === 'hr-crewing' && (
            <div className="login-portal-field">
              <label htmlFor="hrRole" className="login-portal-label">
                HR / Crewing login type
              </label>
              <select
                id="hrRole"
                value={selectedHrCrewingRole}
                onChange={(e) => {
                  const nextRole = e.target.value;
                  setSelectedHrCrewingRole(nextRole);
                  if (portal === 'hr-crewing') {
                    const next = nextRole
                      ? `/client/login?portal=hr-crewing&role=${encodeURIComponent(nextRole)}`
                      : '/client/login?portal=hr-crewing';
                    smoothNavigate(next, { replace: true });
                  }
                }}
                className="login-portal-select"
              >
                <option value="">Select login type</option>
                {HR_CREWING_ROLE_LOGINS.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          {(portal === 'administration' || portal === 'qhse') && (
            <div className="login-portal-field">
              <label htmlFor="qhseRole" className="login-portal-label">
                QHSE Department login type
              </label>
              <select
                id="qhseRole"
                value={selectedQhseRole}
                onChange={(e) => {
                  const nextRole = e.target.value;
                  setSelectedQhseRole(nextRole);
                  const p = portal || 'administration';
                  const next = nextRole
                    ? `/client/login?portal=${p}&role=${encodeURIComponent(nextRole)}`
                    : `/client/login?portal=${p}`;
                  smoothNavigate(next, { replace: true });
                }}
                className="login-portal-select"
              >
                <option value="">Select login type</option>
                {QHSE_ROLE_LOGINS.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>
          )}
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
                placeholder={portal === 'technical' ? TECHNICAL_HUB_CREDENTIALS.email : 'name@adressemail.com'}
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
            <div style={{ textAlign: 'right', marginTop: 8 }}>
              <a href="#" className="login-portal-link">Forgot password?</a>
            </div>
          </div>
          <LoginPortalSubmit isLoading={isLoading} label="Log in" />
        </form>
      </LoginPortalCard>
    </LoginPortalLayout>
  );
};

export default ClientLogin;
