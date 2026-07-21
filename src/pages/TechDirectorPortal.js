import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import {
  Gauge,
  Ship,
  Wrench,
  AlertTriangle,
  Anchor,
  DollarSign,
  Download,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  Sun,
  Moon,
  RefreshCcw,
  User
} from 'lucide-react';
import './MDDirectorPortal.css';
import { CmFleetVesselsDatabaseScreen } from './CmFleetVesselsDatabaseScreen';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';

const SCREEN_TITLES = {
  dashboard: 'Technical Dashboard',
  'fleet-vessels': 'Fleet Vessels Database',
  pms: 'Planned Maintenance',
  defects: 'Defects & Work Orders',
  'dry-dock': 'Dry Dock Planning',
  budget: 'Technical Budget',
  reports: 'Technical Reports',
  settings: 'Settings',
  profile: 'Profile'
};

const TechDirectorPortal = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [activeTabs, setActiveTabs] = useState({ fleetVessels: 'All Fleet' });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('tech_director_portal_theme') || 'light');
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);

  const displayName =
    user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Tech Director';
  const displayRole = user?.staffDesignation || user?.designation || 'Tech Director';
  const displayInitials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'TD';
  const profileImageUrl = user?.profileImageUrl || '';

  useEffect(() => {
    localStorage.setItem('tech_director_portal_theme', theme);
  }, [theme]);

  const fetchVesselStats = useCallback(async () => {
    setVesselStatsLoading(true);
    try {
      const res = await api.get('/client/crewing/fleet-vessels-stats');
      setVesselStats(Array.isArray(res.data) ? res.data : []);
    } catch {
      setVesselStats([]);
    } finally {
      setVesselStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeScreen === 'dashboard' || activeScreen === 'fleet-vessels') {
      fetchVesselStats();
    }
  }, [activeScreen, fetchVesselStats]);

  const nav = (screen) => setActiveScreen(screen);

  const handleLogout = () => {
    logout();
    navigate('/client/login?portal=technical&role=tech-director', { replace: true });
  };

  const isScreenActive = (name) => activeScreen === name;
  const getSidebarItemProps = (screen) => ({
    className: `ni ${isScreenActive(screen) ? 'active' : ''}`.trim(),
    onClick: () => nav(screen)
  });

  const activeFleetCount = vesselStats.filter((v) => String(v.status || '').toLowerCase() === 'active').length;
  const maintenanceCount = vesselStats.filter((v) => {
    const status = String(v.status || '').toLowerCase();
    return status.includes('maintenance') || status.includes('vacation') || status.includes('idle');
  }).length;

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
          portalTitle="Tech Director Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content">
          {!sidebarCollapsed && <div className="sbl">My Portal</div>}
          <div {...getSidebarItemProps('dashboard')} title="Technical Dashboard">
            <Gauge size={15} strokeWidth={2.2} />
            <span className="ni-label">Technical Dashboard</span>
          </div>
          <div {...getSidebarItemProps('fleet-vessels')} title="Fleet Vessels Database">
            <Ship size={15} strokeWidth={2.2} />
            <span className="ni-label">Fleet Vessels</span>
            {!sidebarCollapsed && <span className="nb b">{vesselStats.length || 0}</span>}
          </div>

          {!sidebarCollapsed && <div className="sbl">Operations</div>}
          <div {...getSidebarItemProps('pms')} title="Planned Maintenance">
            <Wrench size={15} strokeWidth={2.2} />
            <span className="ni-label">PMS</span>
          </div>
          <div {...getSidebarItemProps('defects')} title="Defects & Work Orders">
            <AlertTriangle size={15} strokeWidth={2.2} />
            <span className="ni-label">Defects</span>
          </div>
          <div {...getSidebarItemProps('dry-dock')} title="Dry Dock Planning">
            <Anchor size={15} strokeWidth={2.2} />
            <span className="ni-label">Dry Dock</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Finance & Reports</div>}
          <div {...getSidebarItemProps('budget')} title="Technical Budget">
            <DollarSign size={15} strokeWidth={2.2} />
            <span className="ni-label">Budget</span>
          </div>
          <div {...getSidebarItemProps('reports')} title="Technical Reports">
            <Download size={15} strokeWidth={2.2} />
            <span className="ni-label">Reports</span>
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
                  <Wrench size={10} strokeWidth={2.2} /> {displayRole}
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
            <Wrench className="crown" size={16} strokeWidth={2.2} />
            <span id="pg-text">{SCREEN_TITLES[activeScreen] || 'Technical Dashboard'}</span>
          </div>
          <div className="sb2" style={{ maxWidth: '260px', flex: '0 0 260px' }}>
            <Search size={13} strokeWidth={2.2} />
            <input placeholder="Search fleet, defects, PMS..." />
          </div>
          <button
            type="button"
            className={`tbtn ${activeScreen === 'fleet-vessels' ? 'active' : ''}`}
            style={{ background: 'var(--bg-hover)', color: 'var(--accent)', border: '1px solid var(--border)' }}
            onClick={() => nav('fleet-vessels')}
          >
            <Ship size={13} strokeWidth={2.2} /> Fleet Vessels
            <span
              style={{
                background: 'var(--accent)',
                color: '#fff',
                fontSize: '10px',
                padding: '2px 6px',
                borderRadius: '8px',
                marginLeft: '4px',
                fontWeight: '700'
              }}
            >
              {vesselStats.length || 0}
            </span>
          </button>
          <button type="button" className="tbtn" onClick={() => nav('defects')}>
            <AlertTriangle size={13} strokeWidth={2.2} /> Defects
          </button>
          <button type="button" className="tbtn" onClick={() => nav('reports')}>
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
                <h2>Technical Operations Dashboard</h2>
                <div className="sub">Fleet technical performance, maintenance and defect overview</div>
              </div>
              <div className="sh-actions">
                <button type="button" className="tbtn" onClick={fetchVesselStats}>
                  <RefreshCcw size={13} strokeWidth={2.2} /> Refresh Data
                </button>
              </div>
            </div>

            <div className="row">
              <div className="sc c4" onClick={() => nav('fleet-vessels')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}>
                  <Ship size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">ACTIVE FLEET</div>
                <div className="sv">{activeFleetCount || vesselStats.length || 0}</div>
                <div className="ss">Operational vessels</div>
              </div>
              <div className="sc c4" onClick={() => nav('dry-dock')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}>
                  <Anchor size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">IN MAINTENANCE</div>
                <div className="sv">{maintenanceCount || 0}</div>
                <div className="ss">Dry dock / idle status</div>
              </div>
              <div className="sc c4" onClick={() => nav('pms')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--accent)' }}>
                  <Wrench size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">PMS JOBS DUE</div>
                <div className="sv">18</div>
                <div className="ss">Next 30 days</div>
              </div>
              <div className="sc c4" onClick={() => nav('defects')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}>
                  <AlertTriangle size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">OPEN DEFECTS</div>
                <div className="sv" style={{ color: 'var(--danger)' }}>
                  6
                </div>
                <div className="ss">2 critical priority</div>
              </div>
            </div>

            <div className="card">
              <div className="ch">
                <h3>Welcome, {displayName}</h3>
              </div>
              <p style={{ color: 'var(--text2)', fontSize: '14px', lineHeight: 1.6 }}>
                You are signed in to the <strong>Tech Director Portal</strong>. Use the sidebar to manage fleet
                vessels, planned maintenance, defects, dry dock planning, and technical reports for your assigned
                fleet.
              </p>
            </div>
          </div>

          <div className={`screen ${isScreenActive('fleet-vessels') ? 'active' : ''}`} id="sc-fleet-vessels">
            <CmFleetVesselsDatabaseScreen
              activeTabs={activeTabs}
              setActiveTabs={setActiveTabs}
              vesselStats={vesselStats}
              vesselStatsLoading={vesselStatsLoading}
              fetchVesselStats={fetchVesselStats}
              expandedVesselId={expandedVesselId}
              setExpandedVesselId={setExpandedVesselId}
              screenRootId="tech-fleet-vessels"
              wrapClassName="tech-fleet-vessels"
            />
          </div>

          {['pms', 'defects', 'dry-dock', 'budget', 'reports', 'settings'].map((screen) => (
            <div key={screen} className={`screen ${isScreenActive(screen) ? 'active' : ''}`} id={`sc-${screen}`}>
              <div className="sh">
                <div>
                  <h2>{SCREEN_TITLES[screen]}</h2>
                  <div className="sub">Operational / Technical module — coming soon</div>
                </div>
              </div>
              <div className="card">
                <p style={{ color: 'var(--text2)', fontSize: '14px' }}>
                  This section will be connected to the {SCREEN_TITLES[screen]} workflow for Tech Director users.
                </p>
              </div>
            </div>
          ))}

          <div className={`screen ${isScreenActive('profile') ? 'active' : ''}`} id="sc-profile">
            <div className="sh">
              <div>
                <h2>Profile</h2>
                <div className="sub">Tech Director account details</div>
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
                  <strong>Tech Director Portal</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechDirectorPortal;
