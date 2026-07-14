import React from 'react';

/**
 * DexCentral sidebar logo with light/dark theme support.
 * Light: full-color logo on light surfaces
 * Dark: same logo on a white tile (readable on navy sidebars)
 */
export default function PortalSidebarLogo({
  isLightMode = false,
  portalTitle = 'Portal',
  collapsed = false,
  className = '',
}) {
  return (
    <div
      className={[
        'sb-logo',
        isLightMode ? 'sb-logo--light' : 'sb-logo--dark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="li">
        <img
          src="/logo_dex.png"
          alt="DexCentral Logo"
          className="sb-logo-image"
          style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 'inherit' }}
        />
      </div>
      {!collapsed && (
        <div className="sb-logo-text">
          <div className="sb-app-name">
            Dex<span>Central</span>
          </div>
          <div className="sb-user-name">{portalTitle}</div>
        </div>
      )}
    </div>
  );
}
