import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Crown,
  Shield,
  Anchor,
  Wrench,
  Users,
  LayoutDashboard,
  ClipboardList,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Stamp,
  Compass,
  Boxes,
  Cog,
  Wrench as WrenchIcon,
  CalendarDays,
  Clock,
  GraduationCap,
  Map,
  Coffee,
  Bell,
  Search,
  LogOut,
  Menu,
  ChevronLeft,
  Plane,
  AlertTriangle,
  Sparkles,
  ListTodo,
  BookOpenCheck,
  Receipt,
  Soup
} from 'lucide-react';
import { CREW_TIERS } from '../../../constants/crewRanks';
import { signOut as signOutOfNewBackend } from '../../../services/v2/session';
import MasterPortal from './master/MasterPortal';
import ChiefEngineerPortal from './chief-engineer/ChiefEngineerPortal';
import ChiefOfficerPortal from './chief-officer/ChiefOfficerPortal';
import SecondEngineerPortal from './second-engineer/SecondEngineerPortal';
import ThirdEngineerPortal from './third-engineer/ThirdEngineerPortal';
import SecondOfficerPortal from './second-officer/SecondOfficerPortal';
import ThirdOfficerPortal from './third-officer/ThirdOfficerPortal';
import ETOPortal from './eto/ETOPortal';
import BosunPortal from './bosun/BosunPortal';
import ABOSPortal from './ab-os/ABOSPortal';
import CookStewardPortal from './cook-steward/CookStewardPortal';
import OilerWiperPortal from './oiler-wiper/OilerWiperPortal';
import OnboardPortal from '../../../portals/onboard';
import { definitionForRank } from '../../../portals/onboard/definitions';
import './CrewRankPortal.css';
import './shared/portalModalClickGuard.css';

const TIER_ICONS = { Crown, Shield, Anchor, Wrench };

const ICON_LIBRARY = {
  LayoutDashboard,
  ClipboardList,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Stamp,
  Compass,
  Boxes,
  Cog,
  Wrench: WrenchIcon,
  CalendarDays,
  Clock,
  GraduationCap,
  Map,
  Coffee,
  ListTodo,
  BookOpenCheck,
  Receipt,
  Soup,
  Plane,
  AlertTriangle,
  Users
};

/**
 * Sidebar tabs per Tier. Currently empty for every tier — add items
 * here when you're ready. Each item: { id, icon, label, badge? }.
 */
const SIDEBAR_BY_TIER = {
  1: { sections: [] },
  2: { sections: [] },
  3: { sections: [] },
  4: { sections: [] }
};

const Icon = ({ name, ...props }) => {
  const Component = ICON_LIBRARY[name] || ICON_LIBRARY.LayoutDashboard;
  return <Component {...props} />;
};

function CrewRankPortalShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const { tierId } = useParams();

  const tierIdNum = Number(tierId);
  const tier = useMemo(
    () => CREW_TIERS.find((t) => t.id === tierIdNum) || CREW_TIERS[0],
    [tierIdNum]
  );

  const [session, setSession] = useState(() => {
    if (location.state?.session) return location.state.session;
    try {
      const raw = sessionStorage.getItem('crewPortalSession');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (location.state?.session) {
      try {
        sessionStorage.setItem('crewPortalSession', JSON.stringify(location.state.session));
      } catch {
        /* ignore */
      }
      setSession(location.state.session);
    }
  }, [location.state]);

  useEffect(() => {
    if (!session) {
      navigate('/vessel/dashboard/daily-crew-list', { replace: true });
    }
  }, [session, navigate]);

  if (!session) return null;

  const TierIcon = TIER_ICONS[tier.iconName] || Users;
  const sidebar = SIDEBAR_BY_TIER[tier.id] || SIDEBAR_BY_TIER[1];

  const accentVars = {
    '--crp-accent': tier.accent,
    '--crp-accent-soft': tier.accentSoft,
    '--crp-accent-border': tier.accentBorder
  };

  const handleSignOut = () => {
    signOutOfNewBackend(); // computers on board are shared: end the Live Inbox login too
    try {
      sessionStorage.removeItem('crewPortalSession');
    } catch {
      /* ignore */
    }
    toast.success(`Signed out · ${session.rank || 'Crew Member'}`);
    navigate('/vessel/dashboard/daily-crew-list', { replace: true });
  };

  // Rank-specific portal mockups: Master, Chief Engineer and Chief Officer
  // each have their own full-screen portal. We route by rank only (not by
  // tier) so the user gets the right portal regardless of which tier URL
  // they landed on. Every other rank keeps the generic crew layout below.
  const normalizedRank = String(session.rank || '').trim().toLowerCase();
  const rankIsMaster = normalizedRank === 'master';
  const rankIsChiefEngineer =
    normalizedRank === 'chief engineer' || normalizedRank === 'c/e' || normalizedRank === 'ce';
  const rankIsChiefOfficer =
    normalizedRank === 'chief officer' ||
    normalizedRank === 'chief mate' ||
    normalizedRank === 'c/o' ||
    normalizedRank === 'co';
  const rankIsSecondEngineer =
    normalizedRank === '2nd engineer' ||
    normalizedRank === 'second engineer' ||
    normalizedRank === '2/e' ||
    normalizedRank === '2nd eng' ||
    normalizedRank === 'second eng';
  const rankIsThirdEngineer =
    normalizedRank === '3rd engineer' ||
    normalizedRank === 'third engineer' ||
    normalizedRank === '3/e' ||
    normalizedRank === '3rd eng' ||
    normalizedRank === 'third eng';
  const rankIsSecondOfficer =
    normalizedRank === '2nd officer' ||
    normalizedRank === 'second officer' ||
    normalizedRank === '2/o' ||
    normalizedRank === '2nd mate' ||
    normalizedRank === 'second mate';
  const rankIsThirdOfficer =
    normalizedRank === '3rd officer' ||
    normalizedRank === 'third officer' ||
    normalizedRank === '3/o' ||
    normalizedRank === '3rd mate' ||
    normalizedRank === 'third mate';
  const rankIsEto =
    normalizedRank === 'eto' ||
    normalizedRank === 'electro-technical officer' ||
    normalizedRank === 'electro technical officer' ||
    normalizedRank === 'e/t/o';
  const rankIsBosun =
    normalizedRank === 'bosun' ||
    normalizedRank === 'boatswain' ||
    normalizedRank === 'bo\'sun';
  const rankIsAbOs =
    normalizedRank === 'ab/os' ||
    normalizedRank === 'ab' ||
    normalizedRank === 'os' ||
    normalizedRank === 'able seaman' ||
    normalizedRank === 'ordinary seaman' ||
    normalizedRank === 'able bodied seaman';
  const rankIsCookSteward =
    normalizedRank === 'cook/steward' ||
    normalizedRank === 'cook' ||
    normalizedRank === 'steward' ||
    normalizedRank === 'chief cook' ||
    normalizedRank === 'c/cook' ||
    normalizedRank === '2nd cook' ||
    normalizedRank === 'second cook' ||
    normalizedRank === 'messman';
  const rankIsOilerWiper =
    normalizedRank === 'oiler/wiper' ||
    normalizedRank === 'oiler' ||
    normalizedRank === 'wiper';
  if (rankIsMaster) {
    return <MasterPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsChiefEngineer) {
    return <ChiefEngineerPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsChiefOfficer) {
    return <ChiefOfficerPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsSecondEngineer) {
    return <SecondEngineerPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsThirdEngineer) {
    return <ThirdEngineerPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsSecondOfficer) {
    return <SecondOfficerPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsThirdOfficer) {
    return <ThirdOfficerPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsEto) {
    return <ETOPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsBosun) {
    return <BosunPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsAbOs) {
    return <ABOSPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsCookSteward) {
    return <CookStewardPortal onSignOut={handleSignOut} session={session} />;
  }
  if (rankIsOilerWiper) {
    return <OilerWiperPortal onSignOut={handleSignOut} session={session} />;
  }

  const initials = (session.rank || 'C')
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const activeItem = sidebar.sections
    .flatMap((s) => s.items)
    .find((item) => item.id === activeTab);

  return (
    <div className="crew-portal crp-shell" style={accentVars}>
      {/* Sidebar */}
      <aside className={`crp-sidebar ${collapsed ? 'collapsed' : ''}`}>
        <button
          type="button"
          className="crp-collapse-toggle"
          onClick={() => setCollapsed((v) => !v)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <Menu className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>

        <div className="crp-sidebar-head">
          <div className="crp-sidebar-logo">
            <img
              src="/logo_dex.png?v=2"
              alt="DexCentral"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
          <div className="crp-sidebar-brand">
            <span className="crp-eyebrow">Crew Portal</span>
            <span className="crp-portal-name">{tier.name} · {tier.title}</span>
          </div>
        </div>

        <div className="crp-sidebar-rank">
          <div className="crp-rank-icon">
            <TierIcon className="h-4 w-4" />
          </div>
          <div className="crp-rank-meta">
            <span className="crp-rank-tier">{tier.name}</span>
            <span className="crp-rank-name">{session.rank || 'Crew Member'}</span>
          </div>
        </div>

        <nav className="crp-nav">
          {sidebar.sections.flatMap((section) => section.items).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`crp-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              title={item.label}
            >
              <Icon name={item.icon} className="crp-nav-icon" />
              <span className="crp-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="crp-sidebar-foot">
          <button type="button" className="crp-foot-btn" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            <span className="crp-foot-btn-label">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="crp-main">
        <header className="crp-topbar">
          <div className="crp-topbar-left">
            <span className="crp-topbar-pill">
              <Sparkles className="h-3 w-3" />
              {tier.name} · {tier.title}
            </span>
            <div>
              <div className="crp-topbar-title">
                {activeItem?.label || 'Dashboard'}
              </div>
              <div className="crp-topbar-sub">
                {`Signed in as ${session.rank || 'Crew Member'}`}
                {session.vessel ? ` · ${session.vessel}` : ''}
              </div>
            </div>
          </div>

          <div className="crp-topbar-right">
            <label className="crp-search">
              <Search className="h-4 w-4" />
              <input type="text" placeholder="Search…" />
            </label>
            <button type="button" className="crp-icon-btn" title="Notifications">
              <Bell className="h-4 w-4" />
              <span className="crp-dot" />
            </button>
            <div className="crp-avatar" title={session.rank || 'Crew Member'}>
              {initials || 'C'}
            </div>
          </div>
        </header>

        <div className="crp-body" />

      </div>
    </div>
  );
}

/** The crew login passes the session along and keeps a copy for when the page is reloaded. */
function readCrewSession(location) {
  if (location.state?.session) return location.state.session;
  try {
    return JSON.parse(sessionStorage.getItem('crewPortalSession') || 'null');
  } catch {
    return null;
  }
}

export default function CrewRankPortal() {
  const navigate = useNavigate();
  const { tierId } = useParams();
  const session = readCrewSession(useLocation());

  // Newer ranks have portals built on PortalShell, which brings its own routes.
  const definition = definitionForRank(session?.rank);
  if (definition) {
    const signOut = () => {
      signOutOfNewBackend(); // computers on board are shared: end the Live Inbox login too
      sessionStorage.removeItem('crewPortalSession');
      toast.success(`Signed out · ${session.rank}`);
      navigate('/vessel/dashboard/daily-crew-list', { replace: true });
    };
    return (
      <OnboardPortal
        key={definition.portalId}
        definition={definition}
        basePath={`/vessel/crew-portal/${tierId}`}
        session={session}
        onSignOut={signOut}
      />
    );
  }

  return (
    <Routes>
      <Route index element={<Navigate to="s-dash" replace />} />
      <Route path=":screenId" element={<CrewRankPortalShell />} />
      <Route path="*" element={<Navigate to="s-dash" replace />} />
    </Routes>
  );
}
