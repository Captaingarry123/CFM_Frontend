/**
 * PortalShell — the one layout every portal uses.
 *
 * WHY: Each of the 36 existing portals hand-built its own sidebar, top bar,
 * theme toggle and logout, and each shipped its own global CSS. That is why
 * the portals look different and why a fix in one never reached the others.
 * New portals must use this shell so they look the same and share fixes.
 *
 * LOOK: Uses the Crewing Officer portal's markup and class names
 * (`.crewing-co-portal`, `#sb`, `#topbar`, `.ni`, `.tbtn`) in its light theme,
 * and PortalShell.css points its colours at the design tokens: white
 * background, navy text, always. There is deliberately no dark mode. When the
 * old portals have all moved onto this shell, that CSS will be renamed to
 * layout/PortalShell.css; the class names stay.
 *
 * WHAT YOU GIVE IT (see src/portals/_template for a working example):
 *   portalId     permission key used by the super-admin portal config, e.g. 'crewing-officer'
 *   title        shown under the logo, e.g. 'Crewing Officer Portal'
 *   basePath     URL prefix, e.g. '/client/crewing-officer'
 *   nav          [{ category: 'Crew', items: [{ id: 'crew-db', label: 'Crew Database', icon: 'fa-solid fa-users' }] }]
 *   screens      { 'crew-db': CrewDatabaseScreen, ... } — one React component per nav id
 *   defaultScreen  nav id to open first
 *   profile      props for RankProfileView ({ loginRole, chips, stats }); omit to hide the profile page
 *   topbarActions  optional extra buttons rendered in the top bar: an element, or a
 *                  function ({ goTo }) => element when a button opens a screen
 *   Provider       optional component wrapped around the portal, for data its screens share
 *   useNavBadges   optional hook returning { [navId]: number }, shown next to the nav
 *                  labels; it runs inside Provider
 *   account        optional { displayName, roleLabel, onLogout } for portals that sign in to the
 *                  new backend with its own login instead of the shared AuthContext
 *   showNotifications  default true; false hides the bell, which reads the old backend
 *
 * WHAT IT HANDLES FOR YOU: URL routing per screen (/basePath/:screenId),
 * hiding screens the super-admin has switched off for this portal, sidebar
 * collapse, mobile menu, global
 * search, notifications, profile page, logout, and an error boundary per screen
 * so one crashing screen doesn't take down the portal.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { isSectionPermitted } from '../utils/portalConfigHelper';
import { RankScreenRoutes, useRankScreenNav } from '../pages/shared/rankPortalRouting';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalGlobalSearch from '../components/shared/PortalGlobalSearch';
import NotificationQuickPanel from '../components/notifications/NotificationQuickPanel';
import { useNotificationUnread } from '../components/notifications/EscalationNotificationsScreen';
import RankProfileView from '../components/profile/RankProfileView';
import AppErrorBoundary from '../components/common/AppErrorBoundary';
import './PortalShell.css';

const PROFILE_SCREEN_ID = 'profile';
const useNoBadges = () => ({});

const initialsOf = (name = '') => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || 'DX').toUpperCase();
};

function ShellFrame({
  portalId, title, basePath, nav, screens, defaultScreen, profile, topbarActions, useNavBadges = useNoBadges,
  account, showNotifications = true,
}) {
  const badges = useNavBadges();
  const { user, logout } = useAuth();
  const notificationUnread = useNotificationUnread();
  const bellRef = useRef(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [configVersion, setConfigVersion] = useState(0);

  const allScreenIds = useMemo(
    () => [...Object.keys(screens), ...(profile ? [PROFILE_SCREEN_ID] : [])],
    [screens, profile]
  );
  const { activeScreen, nav: goTo } = useRankScreenNav({
    screens: allScreenIds,
    defaultScreen,
    basePath,
    persistKey: `${portalId}-active-screen`,
  });

  // Super-admin can switch screens off per portal; re-check when that config changes.
  useEffect(() => {
    const onChange = () => setConfigVersion((v) => v + 1);
    window.addEventListener('portal_config_updated', onChange);
    return () => window.removeEventListener('portal_config_updated', onChange);
  }, []);

  const visibleNav = useMemo(
    () =>
      nav
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => isSectionPermitted(portalId, item.id, user)),
        }))
        .filter((section) => section.items.length > 0),
    // configVersion is a deliberate dependency: it forces a re-filter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [nav, portalId, user, configVersion]
  );

  useEffect(() => {
    if (activeScreen !== PROFILE_SCREEN_ID && !isSectionPermitted(portalId, activeScreen, user)) {
      goTo(defaultScreen);
    }
  }, [activeScreen, portalId, user, configVersion, goTo, defaultScreen]);

  const allItems = useMemo(() => nav.flatMap((s) => s.items), [nav]);
  const activeItem = allItems.find((i) => i.id === activeScreen);
  const isProfile = activeScreen === PROFILE_SCREEN_ID;

  const displayName = account?.displayName || user?.staffName || user?.fullName || user?.contactPerson || title;
  const roleLabel = account?.roleLabel || user?.staffDesignation || user?.designation || title;
  const avatarUrl = user?.profileImageUrl || user?.photoUrl || '';

  const navigate = (id) => {
    goTo(id);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    if (account?.onLogout) {
      await account.onLogout();
      return;
    }
    await logout();
    window.location.href = '/login';
  };

  const Screen = screens[activeScreen];

  return (
    <div
      className={`crewing-co-portal portal-shell co-theme-light dx-portal${mobileOpen ? ' sidebar-open' : ''}`}
      data-portal={portalId}
    >
      {mobileOpen ? (
        <button type="button" className="co-sidebar-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation menu" />
      ) : null}

      <aside id="sb" className={collapsed ? 'collapsed' : ''}>
        <button
          type="button"
          className="sb-toggle"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
        >
          <i className={`fa-solid ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`} aria-hidden="true" />
        </button>

        <PortalSidebarLogo isLightMode portalTitle={title} collapsed={collapsed} />

        <nav className="sb-nav" aria-label={`${title} navigation`}>
          {visibleNav.map((section) => (
            <React.Fragment key={section.category}>
              {/* Plain text, never innerHTML: labels must not be able to inject markup. */}
              <div className="sbl">{section.category}</div>
              {section.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ni${activeScreen === item.id ? ' active' : ''}`}
                  onClick={() => navigate(item.id)}
                  title={item.label}
                  aria-current={activeScreen === item.id ? 'page' : undefined}
                >
                  <span className="ni-icon" aria-hidden="true">
                    <i className={item.icon} />
                  </span>
                  <span className="ni-label">
                    {item.label}
                    {badges[item.id] ? (
                      <span className="!ml-2 rounded-full bg-dx-brand !px-1.5 !text-[10px] font-semibold text-white">{badges[item.id]}</span>
                    ) : null}
                  </span>
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>

        <div className="user-block">
          <button
            type="button"
            className="user-profile-trigger"
            onClick={() => profile && navigate(PROFILE_SCREEN_ID)}
            title={profile ? 'Open profile' : displayName}
          >
            <div className="user-ava">{avatarUrl ? <img src={avatarUrl} alt={displayName} /> : initialsOf(displayName)}</div>
            <div className="user-info">
              <div className="un">{displayName}</div>
              <div className="ur">{roleLabel}</div>
            </div>
          </button>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </aside>

      <main id="main">
        <div id="topbar">
          <button
            type="button"
            className="co-mobile-menu-btn"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>
          <div id="pg-title">
            <span className="ic">
              <i className={isProfile ? 'fa-solid fa-user' : activeItem?.icon || 'fa-solid fa-gauge-high'} aria-hidden="true" />
            </span>
            <span className="pg-title-text">{isProfile ? 'My Profile' : activeItem?.label || title}</span>
          </div>
        </div>

        <div className="co-topbar-actions co-topbar-actions-fixed">
          <PortalGlobalSearch
            className="topbar-search co-topbar-search"
            placeholder="Search crew, vessels, screens..."
            ariaLabel="Search crew, vessels, screens"
            icon={<i className="fa-solid fa-magnifying-glass" aria-hidden="true" />}
            screens={visibleNav.flatMap((s) => s.items.map((i) => ({ id: i.id, label: i.label })))}
            onSelectResult={(result) => {
              if (result.screenId && screens[result.screenId]) navigate(result.screenId);
            }}
          />
          {typeof topbarActions === 'function' ? topbarActions({ goTo: navigate }) : topbarActions}
          {showNotifications ? (
            <button
              ref={bellRef}
              type="button"
              className="tbtn blue"
              onClick={() => setPanelOpen((o) => !o)}
              title="Notifications"
              aria-expanded={panelOpen}
            >
              <i className="fa-solid fa-bell" aria-hidden="true" />
              <span className="tbtn-label">{notificationUnread ?? '—'}</span>
            </button>
          ) : null}
          {showNotifications ? (
            <NotificationQuickPanel open={panelOpen} onClose={() => setPanelOpen(false)} anchorRef={bellRef} />
          ) : null}
        </div>

        <div id="content">
          <AppErrorBoundary>
            {isProfile && profile ? (
              <RankProfileView portalName={title.replace(/\s*Portal$/i, '')} {...profile} />
            ) : Screen ? (
              <Screen goTo={navigate} />
            ) : null}
          </AppErrorBoundary>
        </div>
      </main>
    </div>
  );
}

/**
 * Turns a portal definition into the component App.js mounts.
 * Usage: export default definePortal({ portalId, title, basePath, nav, screens, defaultScreen, profile });
 */
export function definePortal({ Provider = React.Fragment, ...config }) {
  const Shell = () => <ShellFrame {...config} />;
  // Provider sits above the routes so that shared data survives moving between screens.
  const Portal = () => (
    <Provider>
      <RankScreenRoutes defaultScreen={config.defaultScreen} Shell={Shell} />
    </Provider>
  );
  Portal.displayName = `Portal(${config.portalId})`;
  return Portal;
}

export default ShellFrame;
