import React from 'react';

/**
 * CrewDex sidebar logo — same markup/styling as MD Director portal.
 * Dark mode: /DarkML.jpeg · Light mode: /images/Logo.png
 */
export default function PortalSidebarLogo({
  isLightMode = false,
  portalTitle = 'Portal',
  collapsed = false,
  className = '',
}) {
  return (
    <div className={['sb-logo', className].filter(Boolean).join(' ')}>
      <div className="li">
        <img
          src={isLightMode ? '/images/Logo.png' : '/DarkML.jpeg'}
          alt="CrewDex Logo"
          className="sb-logo-image"
          style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 'inherit' }}
        />
      </div>
      {!collapsed && (
        <div className="sb-logo-text">
          <div className="sb-app-name">
            Crew<span>Dex</span>
          </div>
          <div className="sb-user-name">{portalTitle}</div>
        </div>
      )}
    </div>
  );
}
