import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { setAuthToken, writeAuthSession } from '../utils/authStorage';
import { readDevicePosition } from '../utils/devicePosition';
import {
  DEPARTMENTS,
  getDepartmentRoles,
  getRolePlaceholderEmail,
  isRoleValidForDepartment,
} from '../constants/dexCentralDepartments';
import useDemoLoginMode from '../hooks/useDemoLoginMode';
import { resolveLoginPassword } from '../stores/demoLoginStore';
import DexCentralBrandLogo from '../components/auth/DexCentralBrandLogo';
import DexCentralCustomSelect from '../components/auth/DexCentralCustomSelect';
import toast from 'react-hot-toast';
import {
  LayoutGrid,
  Ship,
  Users,
  ShoppingCart,
  Wallet,
  Lock,
  Eye,
  EyeOff,
  User,
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  Info,
  Check,
} from 'lucide-react';
import './DexCentralMaritimeLogin.css';

export default function DexCentralMaritimeLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { login, setUser, setUserType } = useAuth();
  const demoLogin = useDemoLoginMode();
  const demoWasOnRef = useRef(false);

  // Mode: 'client' | 'vessel'
  const initialMode = useMemo(() => {
    const qMode = searchParams.get('mode');
    if (qMode === 'vessel' || location.pathname.includes('/vessel/login')) {
      return 'vessel';
    }
    return 'client';
  }, [searchParams, location.pathname]);

  const [loginMode, setLoginMode] = useState(initialMode);

  // Client form state
  const initialPortal = searchParams.get('portal') || '';
  const initialRole = searchParams.get('role') || '';

  const [selectedDepartment, setSelectedDepartment] = useState(initialPortal);
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Crew context from URL query (if navigated from rank portal)
  const crewContext = useMemo(() => {
    const rank = searchParams.get('rank');
    if (!rank) return null;
    const tierId = searchParams.get('tier') || '';
    const tierName = searchParams.get('tierName') || '';
    return { rank, tierId, tierName };
  }, [searchParams]);

  // Vessel form state
  const [vesselList, setVesselList] = useState([]);
  const [selectedVessel, setSelectedVessel] = useState('');
  const [vesselLoginId, setVesselLoginId] = useState('');
  const [vesselPassword, setVesselPassword] = useState('');
  const [showVesselPassword, setShowVesselPassword] = useState(false);

  // Verification demo tab: 'otp' | 'captcha'
  const [verificationTab, setVerificationTab] = useState('otp');
  const [otpCode, setOtpCode] = useState('');

  // Loading & error states
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Roles available for currently selected department
  const availableRoles = useMemo(() => {
    return getDepartmentRoles(selectedDepartment);
  }, [selectedDepartment]);

  // Sync role if department changed and previous role is no longer valid
  useEffect(() => {
    if (selectedDepartment && selectedRole) {
      if (!isRoleValidForDepartment(selectedDepartment, selectedRole)) {
        setSelectedRole('');
      }
    }
  }, [selectedDepartment, selectedRole]);

  // Prefill credentials if operational hub was selected
  useEffect(() => {
    if (selectedDepartment === 'technical' && !email) {
      // Keep placeholder clean, but optionally assist if user selects tech hub
    }
  }, [selectedDepartment, email]);

  useEffect(() => {
    if (!demoLogin.enabled) {
      if (demoWasOnRef.current) {
        setPassword('');
        setVesselPassword('');
        setShowPassword(false);
        setShowVesselPassword(false);
      }
      demoWasOnRef.current = false;
      return;
    }

    demoWasOnRef.current = true;

    if (!selectedDepartment && DEPARTMENTS[0]) {
      setSelectedDepartment(DEPARTMENTS[0].id);
      return;
    }

    const roles = getDepartmentRoles(selectedDepartment);
    if (!selectedRole && roles[0]) {
      setSelectedRole(roles[0].value);
      return;
    }

    const demoEmail = getRolePlaceholderEmail(selectedDepartment, selectedRole);
    if (demoEmail) setEmail(demoEmail);

    const binaryPass = demoLogin.passwordBin || demoLogin.vesselPasswordBin || '';
    if (binaryPass) {
      setPassword(binaryPass);
      setShowPassword(true);
      setVesselPassword(binaryPass);
      setShowVesselPassword(true);
    }

    const firstVessel = vesselList[0];
    const demoVesselId = firstVessel?.name || firstVessel?.vesselCode || '';
    if (demoVesselId) {
      setSelectedVessel(firstVessel.name || demoVesselId);
      setVesselLoginId((current) => current || demoVesselId);
    }
  }, [demoLogin.enabled, demoLogin.passwordBin, demoLogin.vesselPasswordBin, selectedDepartment, selectedRole, vesselList]);

  // Load public vessels list for vessel selector
  useEffect(() => {
    let isMounted = true;
    async function loadVessels() {
      try {
        const res = await api.get('/auth/vessels/public-list');
        if (isMounted && res.data?.data) {
          setVesselList(res.data.data);
        }
      } catch (err) {
        // Fallback default fleet options if server is warming up
        if (isMounted) {
          setVesselList([
            { id: '1', name: 'CFM Courage', vesselCode: 'CFM-CRG' },
            { id: '2', name: 'CFM Endeavour', vesselCode: 'CFM-END' },
            { id: '3', name: 'CFM Horizon', vesselCode: 'CFM-HRZ' },
            { id: '4', name: 'CFM Pioneer', vesselCode: 'CFM-PNR' },
          ]);
        }
      }
    }
    loadVessels();
    return () => {
      isMounted = false;
    };
  }, []);

  // When vessel is selected from dropdown, update vessel login ID
  const handleVesselSelectChange = (e) => {
    const vesselName = e.target.value;
    setSelectedVessel(vesselName);
    if (vesselName && !vesselLoginId) {
      setVesselLoginId(vesselName);
    }
  };

  // Demo OTP send handler
  const handleSendOtp = () => {
    toast('OTP verification is a demo feature and is not connected yet.', {
      icon: 'ℹ️',
      style: {
        borderRadius: '10px',
        background: '#07182C',
        color: '#FFFFFF',
        fontSize: '0.9rem',
      },
    });
  };

  // Forgot password handler
  const handleForgotPassword = (e) => {
    e.preventDefault();
    toast('Password recovery request initiated. Please contact your Fleet Administrator for access credentials.', {
      icon: '🔑',
      duration: 5000,
      style: {
        borderRadius: '10px',
        background: '#07182C',
        color: '#FFFFFF',
        fontSize: '0.9rem',
      },
    });
  };

  // Submit Handler for Client Login
  const handleClientSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!selectedDepartment) {
      errors.department = 'Please select your department.';
    }
    if (!selectedRole) {
      errors.role = 'Please select your login role.';
    }
    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstError = Object.values(errors)[0];
      toast.error(firstError);
      return;
    }

    setFormErrors({});
    setIsLoading(true);

    try {
      const extras = {
        portal: selectedDepartment,
        role: selectedRole,
      };

      const result = await login(
        email.trim(),
        resolveLoginPassword(password, demoLogin),
        'client',
        extras
      );

      if (result.success) {
        toast.success('Login successful! Redirecting...');
        if (selectedDepartment === 'technical') {
          navigate('/technical/hub', { replace: true });
        } else {
          navigate('/client/dashboard', { replace: true });
        }
      } else {
        toast.error(result.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Client login error:', err);
      toast.error(err.response?.data?.message || 'Server connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Submit Handler for Vessel Login
  const handleVesselSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    const targetVesselName = (vesselLoginId || '').trim();
    if (!targetVesselName) {
      errors.vesselName = 'Please enter your Vessel Login ID or name.';
    }
    if (!vesselPassword) {
      errors.vesselPassword = 'Password is required for vessel login.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error(Object.values(errors)[0]);
      return;
    }

    setFormErrors({});
    setIsLoading(true);

    try {
      // Obtain device position (mandatory for vessel security compliance)
      let locationData = await readDevicePosition();
      if (!locationData) {
        toast.error('Location verification is required to sign in to the vessel portal. Please allow GPS location and try again.');
        setIsLoading(false);
        return;
      }

      const response = await api.post('/auth/vessel/login', {
        vesselName: targetVesselName,
        password: resolveLoginPassword(vesselPassword, demoLogin),
        latitude: locationData.latitude,
        longitude: locationData.longitude,
      });

      const { token, user: userData } = response.data;
      setAuthToken(token);
      writeAuthSession(userData, 'vessel');
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      setUser(userData);
      setUserType('vessel');

      toast.success('Vessel authentication verified. Live position shared.', { duration: 4000 });
      navigate('/vessel/dashboard', { replace: true });
    } catch (error) {
      console.error('Vessel login error:', error);
      toast.error(
        error.response?.data?.message ||
          'Vessel authentication failed. Please check vessel name and password.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dexcentral-login-root">
      {/* =========================================================
          LEFT PANEL: Ocean Background, Overlay, Arcs & Features
          ========================================================= */}
      <section
        className="dexcentral-left-panel"
        style={{ backgroundImage: "url('/images/dexcentral-ocean-ship.jpg')" }}
        aria-label="DexCentral Maritime Platform Overview"
      >
        {/* Navy Maritime Overlay */}
        <div className="dexcentral-left-overlay" />

        {/* Navigational Course Arcs SVG */}
        <svg
          className="dexcentral-nav-arcs"
          viewBox="0 0 800 1000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Subtle radar / course range rings radiating from vessel trajectory */}
          <circle cx="580" cy="460" r="160" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.22" />
          <circle
            cx="580"
            cy="460"
            r="260"
            stroke="#60A5FA"
            strokeWidth="1.2"
            strokeDasharray="6 8"
            strokeOpacity="0.18"
          />
          <circle cx="580" cy="460" r="390" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.16" />
          <circle
            cx="580"
            cy="460"
            r="540"
            stroke="#93C5FD"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            strokeOpacity="0.12"
          />
          <path
            d="M-50 780 C 220 720, 500 580, 720 280"
            stroke="#38BDF8"
            strokeWidth="1.25"
            strokeOpacity="0.2"
            fill="none"
          />
          <path
            d="M-20 890 C 280 840, 580 690, 850 380"
            stroke="#60A5FA"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.18"
            fill="none"
          />
        </svg>

        {/* Left Content Container */}
        <div className="dexcentral-left-content">
          <div className="dexcentral-left-header">
            {/* Top Brand Logo */}
            <div className="dexcentral-left-brand">
              <DexCentralBrandLogo theme="dark" size="sm" align="left" />
            </div>

            {/* Main Platform Headlines */}
            <div className="dexcentral-left-copy">
              <span className="dexcentral-left-eyebrow">MARITIME OPERATIONS PLATFORM</span>
              <h1 className="dexcentral-left-heading">
                <span>One Platform.</span>
                <span>Every Operation.</span>
              </h1>
              <p className="dexcentral-left-subheading">
                Crew. Fleet. Compliance. Connected.
              </p>
            </div>

            {/* Four Operational Feature Rows */}
            <div className="dexcentral-features-list">
              <div className="dexcentral-feature-item">
                <div className="dexcentral-feature-icon-box" aria-hidden="true">
                  <Users size={22} />
                </div>
                <div>
                  <div className="dexcentral-feature-title">Crew Management</div>
                  <div className="dexcentral-feature-desc">People, planning and compliance</div>
                </div>
              </div>

              <div className="dexcentral-feature-item">
                <div className="dexcentral-feature-icon-box" aria-hidden="true">
                  <Ship size={22} />
                </div>
                <div>
                  <div className="dexcentral-feature-title">Vessel Management</div>
                  <div className="dexcentral-feature-desc">Operations, maintenance and performance</div>
                </div>
              </div>

              <div className="dexcentral-feature-item">
                <div className="dexcentral-feature-icon-box" aria-hidden="true">
                  <ShoppingCart size={22} />
                </div>
                <div>
                  <div className="dexcentral-feature-title">Procurement</div>
                  <div className="dexcentral-feature-desc">Vendors, inventory and cost control</div>
                </div>
              </div>

              <div className="dexcentral-feature-item">
                <div className="dexcentral-feature-icon-box" aria-hidden="true">
                  <Wallet size={22} />
                </div>
                <div>
                  <div className="dexcentral-feature-title">Payroll</div>
                  <div className="dexcentral-feature-desc">Accurate, compliant and on time</div>
                </div>
              </div>
            </div>
          </div>

          {/* Left Footer Section */}
          <div className="dexcentral-left-footer">
            <div className="dexcentral-footer-accent-bar" />
            <div className="dexcentral-footer-primary">
              TRUSTED BY MARITIME PROFESSIONALS WORLDWIDE
            </div>
            <div className="dexcentral-footer-secondary">
              PEOPLE &nbsp;|&nbsp; VESSELS &nbsp;|&nbsp; COMPLIANCE &nbsp;|&nbsp; OPERATIONS
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          RIGHT PANEL: Client Login / Vessel Login Form
          ========================================================= */}
      <section className="dexcentral-right-panel" aria-label="Sign In Panel">
        {demoLogin.enabled && (
          <button
            type="button"
            className="dexcentral-demo-login-mark"
            title="Demo login is ON"
            aria-label="Demo login is ON"
            onClick={() => {}}
          >
            <Check size={11} strokeWidth={3} />
          </button>
        )}
        <div className="dexcentral-form-card">
          {/* Card Top Brand & Header */}
          <div className="dexcentral-card-header">
            <DexCentralBrandLogo theme="light" size="sm" align="center" />
            <h2 className="dexcentral-form-heading">
              {loginMode === 'client' ? 'Client Login' : 'Vessel Login'}
            </h2>
            <p className="dexcentral-form-subheading">
              {loginMode === 'client'
                ? 'Select your department and role to access the client portal'
                : 'Select your vessel and credentials to access onboard operations'}
            </p>
            {crewContext && (
              <div className="dexcentral-crew-context-badge">
                <UserRound size={16} />
                <span>
                  Logging in as <strong>{crewContext.rank}</strong>
                  {crewContext.tierName ? ` (${crewContext.tierName})` : ''}
                </span>
              </div>
            )}
          </div>

          {/* Login Mode Selector Tabs */}
          <div className="dexcentral-mode-tabs" role="tablist" aria-label="Login Mode">
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === 'client'}
              className={`dexcentral-mode-tab ${loginMode === 'client' ? 'active' : ''}`}
              onClick={() => {
                setLoginMode('client');
                setFormErrors({});
              }}
            >
              <LayoutGrid size={18} />
              <span>Client Login</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === 'vessel'}
              className={`dexcentral-mode-tab ${loginMode === 'vessel' ? 'active' : ''}`}
              onClick={() => {
                setLoginMode('vessel');
                setFormErrors({});
              }}
            >
              <Ship size={18} />
              <span>Vessel Login</span>
            </button>
          </div>

          {/* =========================================================
              FORM A: Client Login Form
              ========================================================= */}
          {loginMode === 'client' ? (
            <form onSubmit={handleClientSubmit} className="dexcentral-form-body" noValidate>
              {/* 1. Department Dropdown */}
              <div className="dexcentral-field-group">
                <label htmlFor="dc-department" className="dexcentral-field-label">
                  Department <span className="dexcentral-required-star">*</span>
                </label>
                <DexCentralCustomSelect
                  id="dc-department"
                  value={selectedDepartment}
                  onChange={(dept) => {
                    setSelectedDepartment(dept);
                    setSelectedRole('');
                    if (formErrors.department) {
                      setFormErrors((prev) => ({ ...prev, department: null }));
                    }
                  }}
                  placeholder="Select department"
                  icon={<LayoutGrid size={20} />}
                  options={DEPARTMENTS.map((dept) => ({
                    value: dept.id,
                    label: dept.label,
                  }))}
                  hasError={Boolean(formErrors.department)}
                  ariaLabel="Department"
                />
                {formErrors.department && (
                  <p className="dexcentral-field-error">{formErrors.department}</p>
                )}
              </div>

              {/* 2. Login Role Dropdown */}
              <div className="dexcentral-field-group">
                <label htmlFor="dc-role" className="dexcentral-field-label">
                  Login Role <span className="dexcentral-required-star">*</span>
                </label>
                <DexCentralCustomSelect
                  id="dc-role"
                  value={selectedRole}
                  onChange={(role) => {
                    setSelectedRole(role);
                    if (formErrors.role) {
                      setFormErrors((prev) => ({ ...prev, role: null }));
                    }
                  }}
                  placeholder={
                    selectedDepartment ? 'Select your role' : 'Select department first'
                  }
                  icon={<User size={20} />}
                  options={availableRoles.map((role) => ({
                    value: role.value,
                    label: role.label,
                  }))}
                  disabled={!selectedDepartment}
                  hasError={Boolean(formErrors.role)}
                  ariaLabel="Login Role"
                />
                {formErrors.role && (
                  <p className="dexcentral-field-error">{formErrors.role}</p>
                )}
              </div>

              {/* 3. Email Address */}
              <div className="dexcentral-field-group">
                <label htmlFor="dc-email" className="dexcentral-field-label">
                  Email Address <span className="dexcentral-required-star">*</span>
                </label>
                <div className="dexcentral-input-container">
                  <span className="dexcentral-input-icon">
                    <Mail size={20} />
                  </span>
                  <input
                    id="dc-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formErrors.email) {
                        setFormErrors((prev) => ({ ...prev, email: null }));
                      }
                    }}
                    placeholder={demoLogin.enabled ? 'Demo email for the selected role' : 'Enter email address'}
                    autoComplete="email"
                    className="dexcentral-input"
                  />
                </div>
                {formErrors.email && (
                  <p className="dexcentral-field-error">{formErrors.email}</p>
                )}
              </div>

              {/* 5. Password with Eye Toggle */}
              <div className="dexcentral-field-group">
                <label htmlFor="dc-password" className="dexcentral-field-label">
                  Password <span className="dexcentral-required-star">*</span>
                </label>
                <div className="dexcentral-input-container">
                  <span className="dexcentral-input-icon">
                    <Lock size={20} />
                  </span>
                  <input
                    id="dc-password"
                    type={demoLogin.enabled || showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (formErrors.password) {
                        setFormErrors((prev) => ({ ...prev, password: null }));
                      }
                    }}
                    placeholder={demoLogin.enabled ? 'Demo password' : 'Enter your password'}
                    autoComplete="current-password"
                    className="dexcentral-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="dexcentral-password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
                {formErrors.password && (
                  <p className="dexcentral-field-error">{formErrors.password}</p>
                )}
              </div>

              {/* 6. OTP & CAPTCHA Verification Demo Tabs */}
              <div className="dexcentral-verification-box">
                <div className="dexcentral-verification-tabs">
                  <button
                    type="button"
                    className={`dexcentral-vtab-btn ${verificationTab === 'otp' ? 'active' : ''}`}
                    onClick={() => setVerificationTab('otp')}
                  >
                    <Phone size={16} />
                    <span>OTP Verification</span>
                  </button>
                  <button
                    type="button"
                    className={`dexcentral-vtab-btn ${verificationTab === 'captcha' ? 'active' : ''}`}
                    onClick={() => setVerificationTab('captcha')}
                  >
                    <ShieldCheck size={16} />
                    <span>CAPTCHA Verification</span>
                  </button>
                </div>

                <div className="dexcentral-verification-content">
                  {verificationTab === 'otp' ? (
                    <div className="dexcentral-otp-row">
                      <div className="dexcentral-input-container">
                        <span className="dexcentral-input-icon">
                          <Phone size={18} />
                        </span>
                        <input
                          type="text"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter 6-digit OTP"
                          className="dexcentral-input"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="dexcentral-send-otp-btn"
                      >
                        Send OTP
                      </button>
                    </div>
                  ) : (
                    <div className="dexcentral-captcha-placeholder">
                      <ShieldCheck size={18} color="#2563EB" />
                      <span>CAPTCHA verification is available in demo mode only.</span>
                      <span className="dexcentral-demo-pill">DEMO</span>
                    </div>
                  )}
                </div>
              </div>

              {/* 7. Remember Me & Forgot Password Row */}
              <div className="dexcentral-auth-actions-row">
                <label className="dexcentral-remember-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="dexcentral-remember-checkbox"
                  />
                  <span>Remember me on this device</span>
                </label>
                <a
                  href="#forgot-password"
                  onClick={handleForgotPassword}
                  className="dexcentral-forgot-link"
                >
                  Forgot password?
                </a>
              </div>

              {/* 8. Primary Submit Button: Start Work */}
              <button
                type="submit"
                disabled={isLoading}
                className="dexcentral-submit-btn"
              >
                {isLoading ? (
                  <div className="dexcentral-spinner" />
                ) : (
                  <>
                    <LayoutGrid size={20} />
                    <span>Start Work</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* =========================================================
                FORM B: Vessel Login Form
                ========================================================= */
            <form onSubmit={handleVesselSubmit} className="dexcentral-form-body" noValidate>
              <div className="dexcentral-vessel-notice">
                <Info size={18} className="dexcentral-vessel-notice-icon" />
                <span>
                  Vessel login requires live GPS coordinates for secure authentication and position sharing with fleet operations.
                </span>
              </div>

              {/* 1. Vessel Login ID / Username */}
              <div className="dexcentral-field-group">
                <label htmlFor="dc-vessel-id" className="dexcentral-field-label">
                  Vessel Login ID / Username <span className="dexcentral-required-star">*</span>
                </label>
                <div className="dexcentral-input-container">
                  <span className="dexcentral-input-icon">
                    <UserRound size={20} />
                  </span>
                  <input
                    id="dc-vessel-id"
                    type="text"
                    value={vesselLoginId}
                    onChange={(e) => {
                      setVesselLoginId(e.target.value);
                      if (formErrors.vesselName) {
                        setFormErrors((prev) => ({ ...prev, vesselName: null }));
                      }
                    }}
                    placeholder="Enter vessel login ID or name"
                    autoComplete="username"
                    className="dexcentral-input"
                  />
                </div>
                {formErrors.vesselName && (
                  <p className="dexcentral-field-error">{formErrors.vesselName}</p>
                )}
              </div>

              {/* 3. Password */}
              <div className="dexcentral-field-group">
                <label htmlFor="dc-vessel-password" className="dexcentral-field-label">
                  Password <span className="dexcentral-required-star">*</span>
                </label>
                <div className="dexcentral-input-container">
                  <span className="dexcentral-input-icon">
                    <Lock size={20} />
                  </span>
                  <input
                    id="dc-vessel-password"
                    type={demoLogin.enabled || showVesselPassword ? 'text' : 'password'}
                    value={vesselPassword}
                    onChange={(e) => {
                      setVesselPassword(e.target.value);
                      if (formErrors.vesselPassword) {
                        setFormErrors((prev) => ({ ...prev, vesselPassword: null }));
                      }
                    }}
                    placeholder={demoLogin.enabled ? 'Demo password' : 'Enter vessel password'}
                    autoComplete="current-password"
                    className="dexcentral-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowVesselPassword(!showVesselPassword)}
                    className="dexcentral-password-toggle"
                    aria-label={showVesselPassword ? 'Hide password' : 'Show password'}
                  >
                    {showVesselPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
                {formErrors.vesselPassword && (
                  <p className="dexcentral-field-error">{formErrors.vesselPassword}</p>
                )}
              </div>

              {/* Verification Segment (OTP / CAPTCHA Demo) */}
              <div className="dexcentral-verification-box">
                <div className="dexcentral-verification-tabs">
                  <button
                    type="button"
                    className={`dexcentral-vtab-btn ${verificationTab === 'otp' ? 'active' : ''}`}
                    onClick={() => setVerificationTab('otp')}
                  >
                    <Phone size={16} />
                    <span>OTP Verification</span>
                  </button>
                  <button
                    type="button"
                    className={`dexcentral-vtab-btn ${verificationTab === 'captcha' ? 'active' : ''}`}
                    onClick={() => setVerificationTab('captcha')}
                  >
                    <ShieldCheck size={16} />
                    <span>CAPTCHA Verification</span>
                  </button>
                </div>

                <div className="dexcentral-verification-content">
                  {verificationTab === 'otp' ? (
                    <div className="dexcentral-otp-row">
                      <div className="dexcentral-input-container">
                        <span className="dexcentral-input-icon">
                          <Phone size={18} />
                        </span>
                        <input
                          type="text"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter 6-digit OTP"
                          className="dexcentral-input"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="dexcentral-send-otp-btn"
                      >
                        Send OTP
                      </button>
                    </div>
                  ) : (
                    <div className="dexcentral-captcha-placeholder">
                      <ShieldCheck size={18} color="#2563EB" />
                      <span>CAPTCHA verification is available in demo mode only.</span>
                      <span className="dexcentral-demo-pill">DEMO</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Remember Me & Help */}
              <div className="dexcentral-auth-actions-row">
                <label className="dexcentral-remember-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="dexcentral-remember-checkbox"
                  />
                  <span>Remember vessel terminal</span>
                </label>
                <a
                  href="#forgot-password"
                  onClick={handleForgotPassword}
                  className="dexcentral-forgot-link"
                >
                  Forgot password?
                </a>
              </div>

              {/* Start Work Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="dexcentral-submit-btn"
              >
                {isLoading ? (
                  <div className="dexcentral-spinner" />
                ) : (
                  <>
                    <Ship size={20} />
                    <span>Start Work</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Alternative Portals Navigation */}
          <div className="dexcentral-card-footer-nav">
            <span className="dexcentral-footer-label">Other Portals:</span>
            <button
              type="button"
              onClick={() => navigate('/admin/login')}
              className="dexcentral-footer-portal-link"
            >
              Admin Portal
            </button>
            <span className="dexcentral-footer-sep">·</span>
            <button
              type="button"
              onClick={() => navigate('/partner/login')}
              className="dexcentral-footer-portal-link"
            >
              Partner Portal
            </button>
            <span className="dexcentral-footer-sep">·</span>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="dexcentral-footer-portal-link"
            >
              Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
