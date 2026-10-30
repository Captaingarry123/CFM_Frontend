import React, { useState, useEffect, useMemo, useRef } from 'react';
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
import { getPositionsSocket, subscribeToVesselPositions, disconnectPositionsSocket } from '../../services/socket';
import { TECHNICAL_ROLE_LOGINS } from '../../constants/technicalRoleLogins';
import {
  clearTechnicalHubSession,
  isTechnicalHubUser,
} from '../../utils/technicalHubAuth';
import useDemoLoginMode from '../../hooks/useDemoLoginMode';
import { resolveLoginPassword } from '../../stores/demoLoginStore';
import '../vessel/DailyCrewList.css';
import './TechnicalHubDashboard.css';

const ROLE_ICONS = {
  'tech-director': Settings,
  'ops-manager': Activity,
  'tech-superintendent': Wrench,
  'port-captain': Anchor,
  'port-engineer': Cog,
  'assist-technical-manager': UserCog,
  'marine-superintendent': Ship,
};

const normalizeText = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const resolvePortalLabel = (designation) => {
  const designationKey = normalizeText(String(designation || '').replace(/\s+portal$/i, ''));
  if (!designationKey) return 'Technical Portal';
  const match = TECHNICAL_ROLE_LOGINS.find((role) => {
    const roleKey = normalizeText(String(role.label || '').replace(/\s+portal$/i, ''));
    return designationKey === roleKey || designationKey.includes(roleKey) || roleKey.includes(designationKey);
  });
  return match?.label || designation || 'Technical Portal';
};

const resolvePortalIconKey = (designation) => {
  const designationKey = normalizeText(String(designation || '').replace(/\s+portal$/i, ''));
  const match = TECHNICAL_ROLE_LOGINS.find((role) => {
    const roleKey = normalizeText(String(role.label || '').replace(/\s+portal$/i, ''));
    return designationKey === roleKey || designationKey.includes(roleKey) || roleKey.includes(designationKey);
  });
  return match?.value || 'ops-manager';
};

const fmtDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB');
};

const asText = (value) => {
  if (value === undefined || value === null || value === '') return '—';
  return String(value);
};

const TechnicalHubDashboard = () => {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const demoLogin = useDemoLoginMode();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [portalLoginContext, setPortalLoginContext] = useState(null);
  const [portalLoginForm, setPortalLoginForm] = useState({ email: '', password: '' });
  const [showPortalPassword, setShowPortalPassword] = useState(false);
  const [portalLoginSubmitting, setPortalLoginSubmitting] = useState(false);
  const [activeSessions, setActiveSessions] = useState([]);
  const [portalLogins, setPortalLogins] = useState([]);
  const [portalLoginsLoading, setPortalLoginsLoading] = useState(false);
  const [portalLoginsError, setPortalLoginsError] = useState('');
  const [selectedPortalLogin, setSelectedPortalLogin] = useState(null);
  const [showPortalLoginDropdown, setShowPortalLoginDropdown] = useState(false);
  const [showPortalLoginsList, setShowPortalLoginsList] = useState(false);
  const [expandedPortalRole, setExpandedPortalRole] = useState(null);
  const portalLoginDropdownRef = useRef(null);

  const hubUserLabel =
    user?.staffName || user?.contactPerson || user?.fullName || 'Operations Hub';
  const hubRoleLabel = user?.designation || user?.staffDesignation || 'Operations Hub';

  const portalLoginsByRole = useMemo(() => {
    const grouped = TECHNICAL_ROLE_LOGINS.reduce((acc, role) => {
      acc[role.value] = [];
      return acc;
    }, {});

    portalLogins.forEach((loginItem) => {
      const roleKey = resolvePortalIconKey(loginItem.designation);
      if (!grouped[roleKey]) grouped[roleKey] = [];
      grouped[roleKey].push(loginItem);
    });

    return grouped;
  }, [portalLogins]);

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
    const socket = getPositionsSocket();
    const onConnect = () => load();
    if (socket) socket.on('connect', onConnect);
    const unsubscribe = subscribeToVesselPositions(() => load());
    return () => {
      cancelled = true;
      unsubscribe();
      if (socket) socket.off('connect', onConnect);
      disconnectPositionsSocket();
    };
  }, [user?.vessel]);

  useEffect(() => {
    let cancelled = false;
    const loadPortalLogins = async () => {
      setPortalLoginsLoading(true);
      setPortalLoginsError('');
      try {
        const res = await api.get('/client/technical-portal-logins');
        if (cancelled) return;
        setPortalLogins(Array.isArray(res.data?.logins) ? res.data.logins : []);
      } catch (err) {
        if (cancelled) return;
        setPortalLogins([]);
        const message = err.response?.data?.message || 'Portal logins could not be loaded.';
        const correlationId = err.response?.data?.correlationId;
        setPortalLoginsError(
          correlationId ? `${message} Reference: ${correlationId}` : message
        );
      } finally {
        if (!cancelled) setPortalLoginsLoading(false);
      }
    };
    loadPortalLogins();
    return () => {
      cancelled = true;
    };
  }, [user?.id, user?._id]);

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

  const activeVesselCount = activeSessions.length;

  const handleHubLogout = () => {
    clearTechnicalHubSession();
    logout();
    navigate('/client/login', { replace: true });
  };

  const signIntoTechnicalPortal = async (roleLogin, email, password) => {
    setPortalLoginSubmitting(true);
    const result = await login(email, password, 'client', {
      portal: 'technical',
      role: roleLogin.value,
    });
    setPortalLoginSubmitting(false);

    if (result.success) {
      clearTechnicalHubSession();
      toast.success(`Opening ${roleLogin.label}...`);
      setPortalLoginContext(null);
      setPortalLoginForm({ email: '', password: '' });
      setShowPortalPassword(false);
      navigate('/client/dashboard', { replace: true });
      return true;
    }

    toast.error(result.message || 'Portal login failed');
    return false;
  };

  const openPortalLoginModal = async (roleLogin) => {
    setShowPortalLoginDropdown(false);
    if (demoLogin.enabled && demoLogin.password) {
      const email = roleLogin.placeholderEmail || '';
      const ok = await signIntoTechnicalPortal(roleLogin, email, demoLogin.password);
      if (ok) return;
      setPortalLoginContext(roleLogin);
      setPortalLoginForm({ email, password: demoLogin.passwordBin || demoLogin.password });
      setShowPortalPassword(true);
      return;
    }
    setPortalLoginContext(roleLogin);
    setPortalLoginForm({ email: '', password: '' });
    setShowPortalPassword(false);
  };

  const closePortalLoginModal = () => {
    if (portalLoginSubmitting) return;
    setPortalLoginContext(null);
    setPortalLoginForm({ email: '', password: '' });
    setShowPortalPassword(false);
  };

  useEffect(() => {
    if (!portalLoginContext || !demoLogin.enabled) return;
    setPortalLoginForm({
      email: portalLoginContext.placeholderEmail || '',
      password: demoLogin.passwordBin || demoLogin.password || '',
    });
    setShowPortalPassword(true);
  }, [portalLoginContext, demoLogin.enabled, demoLogin.passwordBin, demoLogin.password]);

  const handlePortalLoginSubmit = async (e) => {
    e?.preventDefault?.();
    if (portalLoginSubmitting || !portalLoginContext) return;

    const email = portalLoginForm.email.trim();
    const password = resolveLoginPassword(portalLoginForm.password, demoLogin);

    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    if (!password) {
      toast.error('Please enter your password');
      return;
    }

    await signIntoTechnicalPortal(portalLoginContext, email, password);
  };

  const isMarineSuperintendentLogin = portalLoginContext?.value === 'marine-superintendent';
  const loginAccent = isMarineSuperintendentLogin ? '#0891B2' : '#0284c7';
  const loginAccentSoft = isMarineSuperintendentLogin ? 'rgba(8, 145, 178, 0.12)' : 'rgba(2, 132, 199, 0.1)';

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
              {activeSessions.length === 0 ? (
                <p className="th-loc-place">No live vessel positions right now.</p>
              ) : null}
              {activeSessions.map((s) => (
                <div
                  key={s.sessionId || `${s.vesselName}-${s.loginName}`}
                  className="th-loc-card"
                >
                  <span className="th-loc-icon th-loc-icon--ship">
                    <Ship className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="th-loc-name">{s.vessel?.name || s.vesselName || 'Vessel'}</p>
                    <p className="th-loc-place">{s.fullName || s.loginName || s.role || 'Online session'}</p>
                    <p className="th-loc-coords">
                      {Number(s.location?.latitude ?? s.latitude).toFixed(4)}, {Number(s.location?.longitude ?? s.longitude).toFixed(4)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="th-panel th-panel--full th-portal-logins-panel">
          <button
            type="button"
            className={`th-portal-logins-trigger${showPortalLoginsList ? ' is-open' : ''}`}
            onClick={() => {
              setShowPortalLoginsList((prev) => {
                const next = !prev;
                if (!next) setExpandedPortalRole(null);
                return next;
              });
            }}
            aria-expanded={showPortalLoginsList}
            aria-controls="th-portal-logins-dropdown"
          >
            <div className="th-portal-logins-trigger-left">
              <span className="th-portal-logins-trigger-icon">
                <UserCog className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3>Portal Logins</h3>
                <p>Admin-created Operational / Technical portal login records</p>
              </div>
            </div>
            <div className="th-portal-logins-trigger-right">
              {!portalLoginsLoading && portalLogins.length > 0 ? (
                <span className="th-portal-logins-count">{portalLogins.length}</span>
              ) : null}
              <ChevronDown className="h-4 w-4 th-portal-logins-chevron" />
            </div>
          </button>

          {showPortalLoginsList ? (
            <div
              id="th-portal-logins-dropdown"
              className="th-portal-logins-dropdown"
              role="menu"
            >
              {portalLoginsLoading ? (
                <p className="th-portal-logins-empty">Loading portal logins...</p>
              ) : portalLoginsError ? (
                <p className="th-portal-logins-empty" role="alert">{portalLoginsError}</p>
              ) : (
                <div className="th-portal-logins-dropdown-list">
                  {TECHNICAL_ROLE_LOGINS.map((roleLogin) => {
                    const RoleIcon = ROLE_ICONS[roleLogin.value] || UserCog;
                    const rolePeople = portalLoginsByRole[roleLogin.value] || [];
                    const isRoleOpen = expandedPortalRole === roleLogin.value;

                    return (
                      <div
                        key={roleLogin.value}
                        className={`th-portal-role-group${isRoleOpen ? ' is-open' : ''}`}
                      >
                        <button
                          type="button"
                          role="menuitem"
                          className={`th-portal-role-item${isRoleOpen ? ' is-open' : ''}`}
                          aria-expanded={isRoleOpen}
                          onClick={() =>
                            setExpandedPortalRole((prev) =>
                              prev === roleLogin.value ? null : roleLogin.value
                            )
                          }
                        >
                          <span className="th-portal-role-icon">
                            <RoleIcon className="h-4 w-4" />
                          </span>
                          <span className="th-portal-role-item-text">
                            <span className="th-portal-role-item-label">{roleLogin.label}</span>
                            <span className="th-portal-role-item-meta">
                              {rolePeople.length} login{rolePeople.length === 1 ? '' : 's'}
                            </span>
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 th-portal-role-chevron${isRoleOpen ? ' is-open' : ''}`}
                          />
                        </button>

                        {isRoleOpen ? (
                          <div className="th-portal-role-people">
                            {rolePeople.length === 0 ? (
                              <p className="th-portal-logins-empty">
                                No logins created for this portal yet.
                              </p>
                            ) : (
                              rolePeople.map((loginItem) => {
                                const vesselCount = Array.isArray(loginItem.assignedVessels)
                                  ? loginItem.assignedVessels.filter((v) => v?.name).length
                                  : 0;
                                return (
                                  <button
                                    key={loginItem._id}
                                    type="button"
                                    className="th-portal-person-item"
                                    onClick={() => setSelectedPortalLogin(loginItem)}
                                  >
                                    <span className="th-portal-person-avatar">
                                      <User className="h-3.5 w-3.5" />
                                    </span>
                                    <div className="th-portal-person-info">
                                      <p className="th-portal-person-name">
                                        {loginItem.fullName || 'Staff'}
                                      </p>
                                      <p className="th-portal-person-email">
                                        {loginItem.email || '—'}
                                      </p>
                                      <div className="th-portal-person-tags">
                                        <span>
                                          {vesselCount > 0
                                            ? `${vesselCount} vessel${vesselCount === 1 ? '' : 's'}`
                                            : 'No vessels'}
                                        </span>
                                        <span
                                          className={`th-portal-person-status${
                                            loginItem.isActive ? ' is-active' : ''
                                          }`}
                                        >
                                          {loginItem.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                      </div>
                                    </div>
                                    <span className="th-portal-login-view">
                                      <Eye className="h-3.5 w-3.5" />
                                      View
                                    </span>
                                  </button>
                                );
                              })
                            )}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}
        </section>
      </div>

      {selectedPortalLogin &&
        createPortal(
          <div
            className="th-detail-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedPortalLogin(null);
            }}
          >
            <div className="th-detail-modal" role="dialog" aria-modal="true">
              <div className="th-detail-modal-head">
                <div>
                  <h3>{selectedPortalLogin.fullName || 'Portal login'} — details</h3>
                  <p>{resolvePortalLabel(selectedPortalLogin.designation)}</p>
                </div>
                <button
                  type="button"
                  className="th-detail-close"
                  onClick={() => setSelectedPortalLogin(null)}
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="th-detail-modal-body">
                <div className="th-detail-block">
                  <h4>Staff / Requestor Details</h4>
                  <div className="th-detail-grid">
                    <p><span>Full Name</span><strong>{asText(selectedPortalLogin.fullName)}</strong></p>
                    <p><span>Employee ID</span><strong>{asText(selectedPortalLogin.employeeId)}</strong></p>
                    <p><span>Department</span><strong>{asText(selectedPortalLogin.department)}</strong></p>
                    <p><span>Designation / Role</span><strong>{asText(selectedPortalLogin.designation)}</strong></p>
                    <p><span>Direct Supervisor</span><strong>{asText(selectedPortalLogin.directSupervisor)}</strong></p>
                    <p><span>Supervisor Email</span><strong>{asText(selectedPortalLogin.supervisorEmail)}</strong></p>
                    <p><span>Date of Request</span><strong>{fmtDate(selectedPortalLogin.dateOfRequest)}</strong></p>
                    <p><span>Expected Go-Live</span><strong>{fmtDate(selectedPortalLogin.expectedGoLiveDate)}</strong></p>
                    <p><span>Official Email (login)</span><strong>{asText(selectedPortalLogin.email)}</strong></p>
                    <p><span>Phone</span><strong>{asText(selectedPortalLogin.phone)}</strong></p>
                  </div>
                </div>

                <div className="th-detail-block">
                  <h4>DexCentral Login Credentials Setup</h4>
                  <div className="th-detail-grid">
                    <p><span>Login Type</span><strong>{asText(selectedPortalLogin.loginType || 'standard')}</strong></p>
                    <p><span>Password</span><strong className="th-detail-muted">Not shown</strong></p>
                    <p><span>Temporary Password Set By</span><strong>{asText(selectedPortalLogin.temporaryPasswordSetBy)}</strong></p>
                    <p><span>Password Communicated Via</span><strong>{asText(selectedPortalLogin.passwordCommunicatedVia)}</strong></p>
                    <p><span>Account Status</span><strong>{selectedPortalLogin.isActive ? 'Active' : 'Inactive'}</strong></p>
                    <p><span>First Login Password Change</span><strong>{selectedPortalLogin.mustChangePassword ? 'Yes' : 'No'}</strong></p>
                    <p><span>Login Validity From</span><strong>{fmtDate(selectedPortalLogin.loginValidityFrom)}</strong></p>
                    <p><span>Login Validity To</span><strong>{fmtDate(selectedPortalLogin.loginValidityTo)}</strong></p>
                  </div>
                </div>

                <div className="th-detail-block">
                  <h4>Assigned Vessels</h4>
                  {Array.isArray(selectedPortalLogin.assignedVessels) &&
                  selectedPortalLogin.assignedVessels.length > 0 ? (
                    <ul className="th-detail-vessels">
                      {selectedPortalLogin.assignedVessels.map((v) => (
                        <li key={v._id || v.name}>{v.name || 'Vessel'}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="th-detail-empty">No vessels assigned.</p>
                  )}
                  <p className="th-detail-count">
                    Assigned vessel count:{' '}
                    <strong>{selectedPortalLogin.assignedVesselCount || 0}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {portalLoginContext &&
        createPortal(
          <div
            className="crew-login-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePortalLoginModal();
            }}
          >
            <div
              className={`crew-login-modal-card technical-portal-login-modal${
                isMarineSuperintendentLogin ? ' marine-superintendent-login-modal' : ''
              }`}
              role="dialog"
              aria-modal="true"
            >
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
                  backgroundColor: loginAccentSoft,
                  borderLeftColor: loginAccent,
                }}
              >
                <div className="crew-login-modal-context-icon" style={{ color: loginAccent }}>
                  <LogIn className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="crew-login-modal-context-label">Signing in to</p>
                  <p className="crew-login-modal-context-rank">{portalLoginContext.label}</p>
                  <p className="crew-login-modal-context-tier" style={{ color: loginAccent }}>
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
                      type={demoLogin.enabled || showPortalPassword ? 'text' : 'password'}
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
  if (!user) return false;
  if (userType === 'operation') return true;
  if (isTechnicalHubUser(user)) return true;
  return false;
}
