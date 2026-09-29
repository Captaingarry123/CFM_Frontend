import React from 'react';

/** Shown on live screens — data syncs via Socket.io (~1s), no manual Refresh. */
export default function LiveSocketBadge({ compact = false }) {
  return (
    <span
      className="live-socket-badge"
      title="Live updates via Socket.io (~1 second)"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: compact ? '2px 8px' : '4px 10px',
        borderRadius: 999,
        fontSize: compact ? 11 : 12,
        fontWeight: 700,
        background: 'rgba(34,197,94,.12)',
        color: '#16a34a',
        whiteSpace: 'nowrap',
      }}
    >
      <i className="fa-solid fa-bolt" aria-hidden />
      {compact ? 'Live' : 'Live · Socket.io'}
    </span>
  );
}
