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
  ClipboardList,
  Download,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  Sun,
  Moon,
  RefreshCcw
} from 'lucide-react';
import './MDDirectorPortal.css';
import { CmFleetVesselsDatabaseScreen } from './CmFleetVesselsDatabaseScreen';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';

const SCREEN_TITLES = {
  dashboard: 'Superintendent Dashboard',
  'fleet-vessels': 'Fleet Vessels Database',
  pms: 'PMS Oversight',
  defects: 'Defects Review',
  inspections: 'Inspections',
  reports: 'Superintendent Reports',
  settings: 'Settings',
  profile: 'Profile'
};

const TechSuperintendentPortal = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [activeTabs, setActiveTabs] = useState({ fleetVessels: 'All Fleet' });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('tech_superintendent_portal_theme') || 'light');
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);

  const displayName =
    user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Tech Superintendent';
  const displayRole = user?.staffDesignation || user?.designation || 'Tech Superintendent';
  const displayInitials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'TS';
  const profileImageUrl = user?.profileImageUrl || '';

  useEffect(() => {
    localStorage.setItem('tech_superintendent_portal_theme', theme);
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
    navigate('/client/login?portal=technical&role=tech-superintendent', { replace: true });
  };

  const isScreenActive = (name) => activeScreen === name;
  const getSidebarItemProps = (screen) => ({
    className: `ni ${isScreenActive(screen) ? 'active' : ''}`.trim(),
    onClick: () => nav(screen)
  });

  const activeFleetCount = vesselStats.filter((v) => String(v.status || '').toLowerCase() === 'active').length;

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
          portalTitle="Tech Superintendent Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content">
          {!sidebarCollapsed && <div className="sbl">My Portal</div>}
          <div {...getSidebarItemProps('dashboard')} title="Superintendent Dashboard">
            <Gauge size={15} strokeWidth={2.2} />
            <span className="ni-label">Dashboard</span>
          </div>
          <div {...getSidebarItemProps('fleet-vessels')} title="Fleet Vessels Database">
            <Ship size={15} strokeWidth={2.2} />
            <span className="ni-label">Fleet Vessels</span>
            {!sidebarCollapsed && <span className="nb b">{vesselStats.length || 0}</span>}
          </div>

          {!sidebarCollapsed && <div className="sbl">Technical Ops</div>}
          <div {...getSidebarItemProps('pms')} title="PMS Oversight">
            <Wrench size={15} strokeWidth={2.2} />
            <span className="ni-label">PMS Oversight</span>
          </div>
          <div {...getSidebarItemProps('defects')} title="Defects Review">
            <AlertTriangle size={15} strokeWidth={2.2} />
            <span className="ni-label">Defects</span>
          </div>
          <div {...getSidebarItemProps('inspections')} title="Inspections">
            <ClipboardList size={15} strokeWidth={2.2} />
            <span className="ni-label">Inspections</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Reports</div>}
          <div {...getSidebarItemProps('reports')} title="Superintendent Reports">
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
                  <Anchor size={10} strokeWidth={2.2} /> {displayRole}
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
            <Anchor className="crown" size={16} strokeWidth={2.2} />
            <span id="pg-text">{SCREEN_TITLES[activeScreen] || 'Superintendent Dashboard'}</span>
          </div>
          <div className="sb2" style={{ maxWidth: '260px', flex: '0 0 260px' }}>
            <Search size={13} strokeWidth={2.2} />
            <input placeholder="Search fleet, PMS, defects..." />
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
                <h2>Tech Superintendent Dashboard</h2>
                <div className="sub">Vessel technical oversight, PMS and defect management</div>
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
                <div className="sl">ASSIGNED FLEET</div>
                <div className="sv">{activeFleetCount || vesselStats.length || 0}</div>
                <div className="ss">Vessels under oversight</div>
              </div>
              <div className="sc c4" onClick={() => nav('pms')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--accent)' }}>
                  <Wrench size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">PMS OVERDUE</div>
                <div className="sv">4</div>
                <div className="ss">Requires superintendent review</div>
              </div>
              <div className="sc c4" onClick={() => nav('defects')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}>
                  <AlertTriangle size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">OPEN DEFECTS</div>
                <div className="sv" style={{ color: 'var(--danger)' }}>5</div>
                <div className="ss">Awaiting closure</div>
              </div>
              <div className="sc c4" onClick={() => nav('inspections')} style={{ cursor: 'pointer' }}>
                <div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}>
                  <ClipboardList size={17} strokeWidth={2.2} />
                </div>
                <div className="sl">INSPECTIONS</div>
                <div className="sv">3</div>
                <div className="ss">Scheduled this month</div>
              </div>
            </div>

            <div className="card">
              <div className="ch">
                <h3>Welcome, {displayName}</h3>
              </div>
              <p style={{ color: 'var(--text2)', fontSize: '14px', lineHeight: 1.6 }}>
                You are signed in to the <strong>Tech Superintendent Portal</strong>. Manage fleet vessels, PMS
                oversight, defects, and technical inspections from here.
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
              screenRootId="tech-supt-fleet-vessels"
              wrapClassName="tech-supt-fleet-vessels"
            />
          </div>

          {['pms', 'defects', 'inspections', 'reports', 'settings'].map((screen) => (
            <div key={screen} className={`screen ${isScreenActive(screen) ? 'active' : ''}`} id={`sc-${screen}`}>
              <div className="sh">
                <div>
                  <h2>{SCREEN_TITLES[screen]}</h2>
                  <div className="sub">Tech Superintendent module — coming soon</div>
                </div>
              </div>
              <div className="card">
                <p style={{ color: 'var(--text2)', fontSize: '14px' }}>
                  This section will be connected to the {SCREEN_TITLES[screen]} workflow for Tech Superintendent users.
                </p>
              </div>
            </div>
          ))}

          <div className={`screen ${isScreenActive('profile') ? 'active' : ''}`} id="sc-profile">
            <div className="sh">
              <div>
                <h2>Profile</h2>
                <div className="sub">Tech Superintendent account details</div>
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
                  <strong>Tech Superintendent Portal</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechSuperintendentPortal;
