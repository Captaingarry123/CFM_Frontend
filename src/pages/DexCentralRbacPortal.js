import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Gauge,
  ShieldCheck,
  Users,
  KeyRound,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  Sun,
  Moon,
  LayoutGrid
} from 'lucide-react';
import './MDDirectorPortal.css';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import AuditActivityHistoryScreen from '../components/audit/AuditActivityHistoryScreen';

const SCREEN_TITLES = {
  dashboard: 'RBAC Dashboard',
  roles: 'Roles & Permissions',
  'user-access': 'User Access',
  matrix: 'Access Matrix',
  'audit-log': 'Audit Log',
  settings: 'Settings',
  profile: 'Profile'
};

const DexCentralRbacPortal = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('dexcentral_rbac_portal_theme') || 'light');

  const displayName =
    user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'RBAC Admin';
  const displayRole = user?.staffDesignation || user?.designation || 'DexCentral RBAC';
  const displayInitials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'RB';
  const profileImageUrl = user?.profileImageUrl || '';

  useEffect(() => {
    localStorage.setItem('dexcentral_rbac_portal_theme', theme);
  }, [theme]);

  const nav = (screen) => setActiveScreen(screen);

  const handleLogout = () => {
    logout();
    navigate('/client/login?portal=technical&role=dexcentral-rbac', { replace: true });
  };

  const isScreenActive = (name) => activeScreen === name;
  const getSidebarItemProps = (screen) => ({
    className: `ni ${isScreenActive(screen) ? 'active' : ''}`.trim(),
    onClick: () => nav(screen)
  });

  return (
    <div className={`md-portal-wrapper portal-shell ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <nav id="sb" className={sidebarCollapsed ? 'collapsed' : ''}>
        <button
          type="button"
          className="sb-toggle"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          {sidebarCollapsed ? <ChevronRight size={10} strokeWidth={2.2} /> : <ChevronLeft size={10} strokeWidth={2.2} />}
        </button>

        <PortalSidebarLogo
          isLightMode={theme === 'light'}
          portalTitle="DexCentral RBAC Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content">
          {!sidebarCollapsed && <div className="sbl">Access Control</div>}
          <div {...getSidebarItemProps('dashboard')} title="RBAC Dashboard">
            <Gauge size={15} strokeWidth={2.2} />
            <span className="ni-label">Dashboard</span>
          </div>
          <div {...getSidebarItemProps('roles')} title="Roles & Permissions">
            <ShieldCheck size={15} strokeWidth={2.2} />
            <span className="ni-label">Roles & Permissions</span>
          </div>
          <div {...getSidebarItemProps('user-access')} title="User Access">
            <Users size={15} strokeWidth={2.2} />
            <span className="ni-label">User Access</span>
          </div>
          <div {...getSidebarItemProps('matrix')} title="Access Matrix">
            <LayoutGrid size={15} strokeWidth={2.2} />
            <span className="ni-label">Access Matrix</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Compliance</div>}
          <div {...getSidebarItemProps('audit-log')} title="Audit Log">
            <History size={15} strokeWidth={2.2} />
            <span className="ni-label">Audit Log</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Admin</div>}
          <div {...getSidebarItemProps('settings')} title="Settings">
            <Settings size={15} strokeWidth={2.2} />
            <span className="ni-label">Settings</span>
          </div>
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" onClick={() => nav('profile')} title="Open profile">
            <div className="user-ava">
              {profileImageUrl ? (
                <img src={profileImageUrl} alt={displayName} className="user-ava-img" />
              ) : (
                displayInitials
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur">
                  <KeyRound size={10} strokeWidth={2.2} /> {displayRole}
                </div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </nav>

      <div id="main">
        <div id="topbar">
          <div id="pg-title">
            <ShieldCheck className="crown" size={16} strokeWidth={2.2} />
            <span id="pg-text">{SCREEN_TITLES[activeScreen] || 'RBAC Dashboard'}</span>
          </div>
          <div className="sb2" style={{ maxWidth: '260px', flex: '0 0 260px' }}>
            <Search size={13} strokeWidth={2.2} />
            <input placeholder="Search roles, users, permissions..." />
          </div>
          <button type="button" className="tbtn" onClick={() => nav('roles')}>
            <ShieldCheck size={13} strokeWidth={2.2} /> Roles
          </button>
          <button type="button" className="tbtn" onClick={() => nav('user-access')}>
            <Users size={13} strokeWidth={2.2} /> Users
          </button>
          <button type="button" className="tbtn" onClick={() => nav('audit-log')}>
            <Bell size={13} strokeWidth={2.2} />
          </button>
          <button
            type="button"
            className="tbtn topbar-theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon size={14} strokeWidth={2.2} /> : <Sun size={14} strokeWidth={2.2} />}
          </button>
        </div>

        <div id="content">
          <div className={`screen ${isScreenActive('dashboard') ? 'active' : ''}`} id="sc-dashboard">
            <div className="sh">
              <div>
                <h2>RBAC Control Center</h2>
                <div className="sub">Manage roles, permissions and user access across DexCentral</div>
              </div>
            </div>

            <div className="row">
              <div className="sc c4" onClick={() => nav('roles')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--accent)' }}>
                  <ShieldCheck size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">ACTIVE ROLES</div>
                <div className="sv">12</div>
                <div className="ss">Configured permission sets</div>
              </div>
              <div className="sc c4" onClick={() => nav('user-access')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}>
                  <Users size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">USERS MANAGED</div>
                <div className="sv">48</div>
                <div className="ss">Staff with portal access</div>
              </div>
              <div className="sc c4" onClick={() => nav('matrix')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}>
                  <LayoutGrid size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">ACCESS RULES</div>
                <div className="sv">86</div>
                <div className="ss">Role-to-module mappings</div>
              </div>
              <div className="sc c4" onClick={() => nav('audit-log')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}>
                  <History size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">AUDIT EVENTS</div>
                <div className="sv">7</div>
                <div className="ss">Pending review today</div>
              </div>
            </div>

            <div className="card">
              <div className="ch">
                <h3>Welcome, {displayName}</h3>
              </div>
              <p style={{ color: 'var(--text2)', fontSize: '14px', lineHeight: 1.6 }}>
                You are signed in to the <strong>DexCentral RBAC Portal</strong>. Configure role-based access,
                assign permissions to staff, and review audit logs for Operational / Technical users.
              </p>
            </div>
          </div>

          {activeScreen === 'audit-log' && (
            <div className={`screen ${isScreenActive('audit-log') ? 'active' : ''}`} id="sc-audit-log">
              <AuditActivityHistoryScreen
                title="Audit Log"
                subtitle="Activity History — every POST / PUT / PATCH / DELETE, including failed attempts. GET /api/audit"
              />
            </div>
          )}

          {['roles', 'user-access', 'matrix', 'settings'].map((screen) => (
            <div key={screen} className={`screen ${isScreenActive(screen) ? 'active' : ''}`} id={`sc-${screen}`}>
              <div className="sh">
                <div>
                  <h2>{SCREEN_TITLES[screen]}</h2>
                  <div className="sub">DexCentral RBAC module — coming soon</div>
                </div>
              </div>
              <div className="card">
                <p style={{ color: 'var(--text2)', fontSize: '14px' }}>
                  This section will be connected to the {SCREEN_TITLES[screen]} workflow for RBAC administrators.
                </p>
              </div>
            </div>
          ))}

          <div className={`screen ${isScreenActive('profile') ? 'active' : ''}`} id="sc-profile">
            <div className="sh">
              <div>
                <h2>Profile</h2>
                <div className="sub">DexCentral RBAC account details</div>
              </div>
            </div>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div className="user-ava" style={{ width: 56, height: 56, fontSize: '18px' }}>
                  {profileImageUrl ? (
                    <img src={profileImageUrl} alt={displayName} className="user-ava-img" />
                  ) : (
                    displayInitials
                  )}
                </div>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text)' }}>{displayName}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text2)' }}>{displayRole}</div>
                </div>
              </div>
              <div style={{ display: 'grid', gap: '10px', fontSize: '14px' }}>
                <div>
                  <span style={{ color: 'var(--text2)' }}>Email: </span>
                  <strong>{user?.email || '—'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text2)' }}>Department: </span>
                  <strong>Operational / Technical</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text2)' }}>Portal: </span>
                  <strong>DexCentral RBAC Portal</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DexCentralRbacPortal;
