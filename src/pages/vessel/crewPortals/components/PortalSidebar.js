import React from 'react';
import PortalSidebarLogo from '../../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../../components/PortalLogoutButton';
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
  onlyNavScreen = null,
  disabledIds = null,
  showTick = false
}) {
  const allowedIds = Array.isArray(onlyNavScreen)
    ? onlyNavScreen
    : onlyNavScreen
      ? [onlyNavScreen]
      : null;
  const canNavigate = !allowedIds || allowedIds.includes(id);
  const isDisabled = Array.isArray(disabledIds) && disabledIds.includes(id);

  const handleActivate = () => {
    if (isDisabled || !canNavigate) return;
    onNav(id);
  };

  return (
    <div
      className={`${itemClass}${activeScreen === id && !isDisabled ? ' active' : ''}${isDisabled ? ' sb-no-nav' : ''}`}
      onClick={isDisabled ? undefined : handleActivate}
      role={isDisabled ? undefined : 'button'}
      tabIndex={isDisabled ? undefined : 0}
      onKeyDown={
        isDisabled
          ? undefined
          : (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleActivate();
              }
            }
      }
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
  sections,
  activeScreen,
  onNav,
  variant = 'default',
  onlyNavScreen = null,
  disabledIds = null
}) {
  if (variant === 'master') {
    return (
      <>
        {sections.map((section) => (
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
                onlyNavScreen={onlyNavScreen}
                disabledIds={disabledIds}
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
      {sections.map((section) => (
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
              onlyNavScreen={onlyNavScreen}
              disabledIds={disabledIds}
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
      className={`${prefix}-shell${isMinimized ? ' minimized' : ''}`}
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
