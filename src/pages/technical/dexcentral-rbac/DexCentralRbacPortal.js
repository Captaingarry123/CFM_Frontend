import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { api } from '../../../utils/api';
import UnifiedProfileCard from '../../../components/UnifiedProfileCard';
import { useNavigate } from 'react-router-dom';
import { RankScreenRoutes, useRankScreenNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID, SCREEN_IDS } from './portals/routes';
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
import '../../hr-crewing/md-director/MDDirectorPortal.css';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import AuditActivityHistoryScreen from '../../../components/audit/AuditActivityHistoryScreen';

const SCREEN_TITLES = {
  dashboard: 'RBAC Dashboard',
  roles: 'Roles & Permissions',
  'user-access': 'User Access',
  matrix: 'Access Matrix',
  'audit-log': 'Audit Log',
  settings: 'Settings',
  profile: 'Profile'
};

function DexCentralRbacPortalShell() {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const { activeScreen, nav } = useRankScreenNav({
    screens: SCREEN_IDS,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
  });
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
                subtitle="Recent system activity and changes across connected portals."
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
            <UnifiedProfileCard
              displayName={displayName}
              roleLabel={displayRole}
              subtitle="DexCentral RBAC account details"
              statusActive={user?.isActive !== false}
              chips={['Technical', 'RBAC']}
              profileImageUrl={profileImageUrl}
              profileBannerUrl={user?.profileBannerUrl || ''}
              stats={[
                { value: '—', label: 'Roles', icon: 'fa-solid fa-user-shield' },
                { value: '—', label: 'Users', icon: 'fa-solid fa-users' },
                { value: '—', label: 'Access matrix', icon: 'fa-solid fa-table' },
                { value: '—', label: 'Audit events', icon: 'fa-solid fa-clock-rotate-left' },
              ]}
              infoCards={[
                { icon: 'fa-solid fa-user', label: 'Full Name', value: displayName },
                { icon: 'fa-solid fa-at', label: 'Username / Staff ID', value: user?.username || user?.staffId || user?.employeeId },
                { icon: 'fa-solid fa-envelope', label: 'Email', value: user?.email },
                { icon: 'fa-solid fa-phone', label: 'Phone', value: user?.phoneNumber || user?.phone },
                { icon: 'fa-solid fa-building', label: 'Department', value: 'Operational / Technical' },
                { icon: 'fa-solid fa-crown', label: 'Designation', value: displayRole },
                { icon: 'fa-solid fa-shield-halved', label: 'Portal', value: 'DexCentral RBAC Portal' },
                { icon: 'fa-solid fa-calendar', label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—' },
              ]}
              onAvatarFileSelect={async (file) => {
                const formData = new FormData();
                formData.append('avatar', file);
                const { data } = await api.post('/client/profile/avatar', formData);
                if (data?.profileImageUrl) setUser?.((prev) => ({ ...(prev || {}), profileImageUrl: data.profileImageUrl }));
              }}
              onBannerFileSelect={async (file) => {
                const formData = new FormData();
                formData.append('banner', file);
                const { data } = await api.post('/client/profile/banner', formData);
                if (data?.profileBannerUrl) setUser?.((prev) => ({ ...(prev || {}), profileBannerUrl: data.profileBannerUrl }));
              }}
              onPredefinedBannerSelect={async (bannerUrl) => {
                await api.post('/client/profile/banner-predefined', { bannerUrl });
                setUser?.((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }));
              }}
              extraActions={[{ label: 'Settings', icon: 'fa-solid fa-gear', primary: true, onClick: () => nav('settings') }]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DexCentralRbacPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={DexCentralRbacPortalShell} />;
}
