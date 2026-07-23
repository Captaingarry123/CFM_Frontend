import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  Anchor,
  ChevronDown,
  ChevronRight,
  Clock,
  Cog,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  LogOut,
  MapPin,
  Radio,
  Settings,
  Ship,
  User,
  UserCog,
  Wrench,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import { VESSEL_DEFAULT_LOCATION } from '../../constants/vesselDefaultLocation';
import {
  TECHNICAL_HUB_CREDENTIALS,
  TECHNICAL_ROLE_LOGINS,
} from '../../constants/technicalRoleLogins';
import {
  clearTechnicalHubSession,
  hasTechnicalHubSession,
  isTechnicalHubUser,
} from '../../utils/technicalHubAuth';
import '../vessel/DailyCrewList.css';
import './TechnicalHubDashboard.css';

const ROLE_ICONS = {
  'tech-director': Settings,
  'ops-manager': Activity,
  'tech-superintendent': Wrench,
  'port-captain': Anchor,
  'port-engineer': Cog,
  'assist-technical-manager': UserCog,
};

const TechnicalHubDashboard = () => {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [portalLoginContext, setPortalLoginContext] = useState(null);
  const [portalLoginForm, setPortalLoginForm] = useState({ email: '', password: '' });
  const [showPortalPassword, setShowPortalPassword] = useState(false);
  const [portalLoginSubmitting, setPortalLoginSubmitting] = useState(false);
  const [activeSessions, setActiveSessions] = useState([]);
  const [showPortalLoginDropdown, setShowPortalLoginDropdown] = useState(false);
  const portalLoginDropdownRef = useRef(null);

  const hubUserLabel =
    user?.staffName || user?.contactPerson || user?.fullName || TECHNICAL_HUB_CREDENTIALS.email;
  const hubRoleLabel = user?.designation || user?.staffDesignation || 'Operations Hub';

  useEffect(() => {
    const id = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!showPortalLoginDropdown) return undefined;

    const handleOutsideClick = (event) => {
      if (portalLoginDropdownRef.current && !portalLoginDropdownRef.current.contains(event.target)) {
        setShowPortalLoginDropdown(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowPortalLoginDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showPortalLoginDropdown]);

  useEffect(() => {
    if (!user?.vessel) {
      setActiveSessions([]);
      return undefined;
    }

    let cancelled = false;
    const load = async () => {
      try {
        const res = await api.get('/vessel/active-locations');
        if (cancelled) return;
        setActiveSessions(Array.isArray(res.data?.sessions) ? res.data.sessions : []);
      } catch {
        if (!cancelled) setActiveSessions([]);
      }
    };
    load();
    const id = setInterval(load, 30_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [user?.vessel]);

  const formatDateTime = (date) =>
    new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);

  const activeVesselCount = Math.max(activeSessions.length, 1);

  const handleHubLogout = () => {
    clearTechnicalHubSession();
    logout();
    navigate('/client/login', { replace: true });
  };

  const openPortalLoginModal = (roleLogin) => {
    setShowPortalLoginDropdown(false);
    setPortalLoginContext(roleLogin);
    setPortalLoginForm({
      email: '',
      password: '',
    });
    setShowPortalPassword(false);
  };

  const closePortalLoginModal = () => {
    if (portalLoginSubmitting) return;
    setPortalLoginContext(null);
    setPortalLoginForm({ email: '', password: '' });
    setShowPortalPassword(false);
  };

  const handlePortalLoginSubmit = async (e) => {
    e?.preventDefault?.();
    if (portalLoginSubmitting || !portalLoginContext) return;

    const email = portalLoginForm.email.trim();
    const password = portalLoginForm.password;

    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    if (!password) {
      toast.error('Please enter your password');
      return;
    }

    setPortalLoginSubmitting(true);
    const result = await login(email, password, 'client', {
      portal: 'technical',
      role: portalLoginContext.value,
    });
    setPortalLoginSubmitting(false);

    if (result.success) {
      clearTechnicalHubSession();
      toast.success(`Opening ${portalLoginContext.label}...`);
      closePortalLoginModal();
      navigate('/client/dashboard', { replace: true });
      return;
    }

    toast.error(result.message || 'Portal login failed');
  };

  return (
    <div className="th-page th-page--horizontal">
      <header className="th-header">
        <div className="th-header-left">
          <img src="/logo_dex.png?v=2" alt="DexCentral" className="th-header-logo" />
          <div>
            <h1 className="th-header-title">Operations &amp; Technical Hub</h1>
            <p className="th-header-sub">DexCentral Fleet Command</p>
          </div>
        </div>

        <div className="th-header-right">
          <div className="th-clock">
            <Clock className="h-4 w-4" />
            {formatDateTime(currentTime)}
          </div>
          <div className="th-user-pill">
            <div className="th-user-avatar">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="th-user-name">{hubUserLabel}</p>
              <p className="th-user-role">{hubRoleLabel}</p>
            </div>
          </div>
          <button type="button" onClick={handleHubLogout} className="th-logout-btn">
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <div className="th-body">
        <section className="th-login-panel">
          <div className="th-login-panel-info">
            <span className="th-login-panel-icon">
              <LogIn className="h-5 w-5" />
            </span>
            <div>
              <h3 className="th-login-panel-title">Portal Login</h3>
              <p className="th-login-panel-sub">Select your operational / technical portal to continue</p>
            </div>
          </div>

          <div className="th-login-panel-action" ref={portalLoginDropdownRef}>
            <button
              type="button"
              onClick={() => setShowPortalLoginDropdown((prev) => !prev)}
              className={`th-login-panel-btn${showPortalLoginDropdown ? ' is-open' : ''}`}
              aria-expanded={showPortalLoginDropdown}
              aria-haspopup="menu"
            >
              <span>Login</span>
              <ChevronDown className="h-4 w-4 th-login-panel-chevron" />
            </button>
            {showPortalLoginDropdown ? (
              <div className="th-login-panel-dropdown" role="menu">
                <p className="th-login-panel-dropdown-label">Choose portal</p>
                <div className="th-login-panel-dropdown-list">
                  {TECHNICAL_ROLE_LOGINS.map((roleLogin) => {
                    const RoleIcon = ROLE_ICONS[roleLogin.value] || Activity;
                    return (
                      <button
                        key={roleLogin.value}
                        type="button"
                        role="menuitem"
                        className="th-login-panel-dropdown-item"
                        onClick={() => openPortalLoginModal(roleLogin)}
                        disabled={portalLoginSubmitting}
                      >
                        <span className="th-login-panel-dropdown-icon">
                          <RoleIcon className="h-4 w-4" />
                        </span>
                        <span className="th-login-panel-dropdown-text">{roleLogin.label}</span>
                        <ChevronRight className="h-4 w-4 th-login-panel-dropdown-arrow" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <section className="th-welcome th-welcome--horizontal">
          <div>
            <h2>Welcome back, {hubUserLabel.split(' ')[0] || 'Operator'}</h2>
            <p>Fleet network online — {activeVesselCount} active vessel(s) on the grid</p>
          </div>
          <span className="th-live-chip">
            <span className="th-live-dot" />
            NETWORK LIVE
          </span>
        </section>

        <section className="th-panel th-panel--full">
          <div className="th-panel-head">
            <div>
              <h3>Live Locations</h3>
              <p>Active vessel positions across the fleet network</p>
            </div>
            <Radio className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="th-panel-body">
            <div className="th-loc-scroll">
              <div className="th-loc-card th-loc-card--you">
                <span className="th-loc-icon">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="th-loc-name">
                    Fleet Operations Centre
                    <span className="th-you-badge">You</span>
                  </p>
                  <p className="th-loc-place">{VESSEL_DEFAULT_LOCATION.place}</p>
                  <p className="th-loc-coords">
                    {VESSEL_DEFAULT_LOCATION.latitude.toFixed(4)}, {VESSEL_DEFAULT_LOCATION.longitude.toFixed(4)}
                  </p>
                </div>
              </div>

              {activeSessions.map((s) => (
                <div
                  key={s.sessionId || `${s.vesselName}-${s.loginName}`}
                  className="th-loc-card"
                >
                  <span className="th-loc-icon th-loc-icon--ship">
                    <Ship className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="th-loc-name">{s.vesselName || 'Vessel'}</p>
                    <p className="th-loc-place">{s.loginName || s.role || 'Online session'}</p>
                    <p className="th-loc-coords">
                      {Number(s.latitude || 0).toFixed(4)}, {Number(s.longitude || 0).toFixed(4)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {portalLoginContext &&
        createPortal(
          <div
            className="crew-login-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePortalLoginModal();
            }}
          >
            <div className="crew-login-modal-card technical-portal-login-modal" role="dialog" aria-modal="true">
              <button
                type="button"
                className="crew-login-modal-close"
                onClick={closePortalLoginModal}
                aria-label="Close"
                disabled={portalLoginSubmitting}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="crew-login-modal-header">
                <div className="crew-login-modal-logo">
                  <img src="/logo_dex.png?v=2" alt="DexCentral" />
                </div>
                <h2 className="crew-login-modal-title">Portal Sign In</h2>
                <p className="crew-login-modal-subtitle">Enter your credentials to continue</p>
              </div>

              <div
                className="crew-login-modal-context"
                style={{
                  backgroundColor: 'rgba(2, 132, 199, 0.1)',
                  borderLeftColor: '#0284c7',
                }}
              >
                <div className="crew-login-modal-context-icon" style={{ color: '#0284c7' }}>
                  <LogIn className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="crew-login-modal-context-label">Signing in to</p>
                  <p className="crew-login-modal-context-rank">{portalLoginContext.label}</p>
                  <p className="crew-login-modal-context-tier" style={{ color: '#0284c7' }}>
                    Operational / Technical
                  </p>
                </div>
              </div>

              <form className="crew-login-modal-form" onSubmit={handlePortalLoginSubmit}>
                <div className="crew-login-field">
                  <label htmlFor="portal-login-email">EMAIL *</label>
                  <div className="crew-login-input-wrap">
                    <User className="crew-login-input-icon" />
                    <input
                      id="portal-login-email"
                      type="email"
                      autoComplete="email"
                      value={portalLoginForm.email}
                      onChange={(e) =>
                        setPortalLoginForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="Enter your email"
                      disabled={portalLoginSubmitting}
                      autoFocus
                    />
                  </div>
                </div>

                <div className="crew-login-field">
                  <label htmlFor="portal-login-password">PASSWORD *</label>
                  <div className="crew-login-input-wrap">
                    <Lock className="crew-login-input-icon" />
                    <input
                      id="portal-login-password"
                      type={showPortalPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={portalLoginForm.password}
                      onChange={(e) =>
                        setPortalLoginForm((prev) => ({ ...prev, password: e.target.value }))
                      }
                      placeholder="Enter password"
                      disabled={portalLoginSubmitting}
                      style={{ paddingRight: '40px' }}
                    />
                    <button
                      type="button"
                      className="crew-login-toggle-pwd"
                      onClick={() => setShowPortalPassword((prev) => !prev)}
                      disabled={portalLoginSubmitting}
                      aria-label={showPortalPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPortalPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="crew-login-submit technical-portal-login-submit"
                  disabled={portalLoginSubmitting}
                >
                  {portalLoginSubmitting ? 'Signing in...' : 'LOG IN'}
                </button>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default TechnicalHubDashboard;

export function canAccessTechnicalHub({ user, userType } = {}) {
  if (hasTechnicalHubSession()) return true;
  if (userType === 'operation') return true;
  if (isTechnicalHubUser(user)) return true;
  return false;
}
