import React from 'react';

/**
 * Compact vessel identity — avatar + name (topbar, filters, scope pills).
 */
export default function PortalVesselChip({
  vessel,
  subtitle,
  className = '',
  compact = false,
}) {
  const name = (vessel && String(vessel).trim()) || 'Vessel';

  return (
    <div
      className={`portal-vessel-chip${compact ? ' portal-vessel-chip--compact' : ''} ${className}`.trim()}
      title={subtitle ? `${name} · ${subtitle}` : name}
    >
      <span className="portal-vessel-chip__avatar" aria-hidden>
        <i className="fa-solid fa-ship" />
      </span>
      <span className="portal-vessel-chip__text">
        <span className="portal-vessel-chip__name">{name}</span>
        {subtitle ? <span className="portal-vessel-chip__sub">{subtitle}</span> : null}
      </span>
    </div>
  );
}
