import React, { useState, useEffect, useMemo } from 'react';
import PortalSidebarLogo from '../../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../../components/PortalLogoutButton';
import { useAuth } from '../../../../contexts/AuthContext';
import { isSectionPermitted, getLivePortalConfig } from '../../../../utils/portalConfigHelper';
import { isShown } from './shipRecords';
import './PortalShellSidebar.css';

export function PortalSidebarSection({ label, children }) {
  return (
    <div className="sb-section">
      <div className="sb-label">{label}</div>
      {children}
    </div>
  );
}

export function PortalNavigationItem({
  id,
  icon,
  label,
  activeScreen,
  onNav,
  itemClass = 'sb-item',
  showTick = false
}) {
  const handleActivate = () => {
    onNav(id);
  };

  return (
    <div
      className={`${itemClass}${activeScreen === id ? ' active' : ''}`}
      onClick={handleActivate}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleActivate();
        }
      }}
    >
      <i className={icon} aria-hidden />
      {showTick && (
        <i className="fa-solid fa-check sb-item-tick" aria-hidden title="Acknowledged" />
      )}
      <span>{label}</span>
    </div>
  );
}

export function MasterSidebarLabel({ label }) {
  return <div className="sbl">{label}</div>;
}

export function PortalSidebarNav({
  portal,
  session,
  sections = [],
  activeScreen,
  onNav,
  variant = 'default'
}) {
  const { user } = useAuth();
  const [, setTick] = useState(0);

  useEffect(() => {
    getLivePortalConfig();
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener('portal_config_updated', handleUpdate);
    return () => window.removeEventListener('portal_config_updated', handleUpdate);
  }, []);

  const permittedSections = useMemo(() => {
    if (!sections || !Array.isArray(sections)) return [];
    return sections
      .map((section) => ({
        ...section,
        items: (section.items || []).filter((item) =>
          isSectionPermitted('vessel', item.id, user) && isShown(portal, item.id, session)
        ),
      }))
      .filter((section) => section.items && section.items.length > 0);
  }, [sections, user, portal, session]);

  if (variant === 'master') {
    return (
      <>
        {permittedSections.map((section) => (
          <React.Fragment key={section.label || section.items[0]?.id}>
            {section.label && <MasterSidebarLabel label={section.label} />}
            {section.items.map((item) => (
              <PortalNavigationItem
                key={item.id}
                id={item.id}
                icon={item.icon}
                label={item.label}
                activeScreen={activeScreen}
                onNav={onNav}
                itemClass={item.itemClass || 'ni'}
                showTick={item.showTick}
              />
            ))}
          </React.Fragment>
        ))}
      </>
    );
  }

  return (
    <>
      {permittedSections.map((section) => (
        <PortalSidebarSection key={section.label} label={section.label}>
          {section.items.map((item) => (
            <PortalNavigationItem
              key={item.id}
              id={item.id}
              icon={item.icon}
              label={item.label}
              activeScreen={activeScreen}
              onNav={onNav}
              itemClass={item.itemClass || 'sb-item'}
              showTick={item.showTick}
            />
          ))}
        </PortalSidebarSection>
      ))}
    </>
  );
}

export function PortalShellLayout({
  prefix,
  isMinimized,
  toggleSidebar,
  sessionInfo,
  departmentLabel,
  portalTitle,
  topbarUserId,
  routeLabel = 'Busan → Shanghai',
  children,
  sidebarNav,
  onSignOut,
  onProfileClick,
  shellRef,
  overlay = null
}) {
  const logoTitle = sessionInfo?.portalTitle || portalTitle || 'Portal';
  const displayName = sessionInfo?.name || sessionInfo?.rank || '';
  const displayRank = sessionInfo?.rank || '';

  return (
    <div
      ref={shellRef}
      className={`crew-portal ${prefix}-shell${isMinimized ? ' minimized' : ''}`}
    >
      <nav className="sidebar">
        <button
          type="button"
          className="sb-toggle"
          onClick={toggleSidebar}
          title={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
          aria-label={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <i
            className={`fa-solid ${
              isMinimized ? 'fa-chevron-right' : 'fa-chevron-left'
            }`}
          />
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle={logoTitle}
          collapsed={isMinimized}
        />

        <div className="vessel-badge-wrap">
          {!isMinimized && (
            <div className="vessel-badge">
              <i className="fa-solid fa-anchor" aria-hidden />
              <div>
                <strong>{sessionInfo.vessel}</strong>
                {departmentLabel && (
                  <span className="vessel-sub">{departmentLabel}</span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="sb-content">{sidebarNav}</div>

        <div className="user-block">
          {onProfileClick ? (
            <button
              type="button"
              className="user-profile-trigger"
              onClick={onProfileClick}
              title="View my profile"
            >
              <div className="user-ava" aria-hidden>
                {sessionInfo.initials}
              </div>
              {!isMinimized && (
                <div className="user-info">
                  <div className="un">{displayName}</div>
                  <div className="ur">{displayRank}</div>
                </div>
              )}
            </button>
          ) : (
            <>
              <div className="user-ava" aria-hidden>
                {sessionInfo.initials}
              </div>
              {!isMinimized && (
                <div className="user-info">
                  <div className="un">{displayName}</div>
                  <div className="ur">{displayRank}</div>
                </div>
              )}
            </>
          )}
          <PortalLogoutButton onClick={onSignOut} />
        </div>
      </nav>

      <div className={`${prefix}-main-host`}>{children}</div>
      {overlay}
    </div>
  );
}

export function PortalTopbar({ pageTitle, topbarUserId, sessionInfo, routeLabel, rankPrefix, onProfileClick }) {
  return (
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <div className="user-info" id={topbarUserId}>
          <span>
            {sessionInfo.vessel} — {routeLabel}
          </span>
          {onProfileClick ? (
            <i
              className="fa-solid fa-circle-user"
              style={{ fontSize: '28px', color: 'var(--brand)', cursor: 'pointer' }}
              aria-hidden
              onClick={onProfileClick}
              title="My Profile"
            />
          ) : (
            <div className="avatar">{sessionInfo.initials}</div>
          )}
          <span>
            {sessionInfo.name
              ? `${rankPrefix || sessionInfo.rank} ${sessionInfo.name}`
              : sessionInfo.rank}
          </span>
        </div>
      </div>
    </div>
  );
}
