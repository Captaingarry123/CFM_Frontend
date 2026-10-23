import React from 'react';

/**
 * DexCentralBrandLogo
 * Renders the DexCentral brand mark (Reference 3 cube logo)
 * with matching typography (DexCentral® MARITIME OS).
 */
export default function DexCentralBrandLogo({
  theme = 'light',
  size = 'md',
  align = 'center',
  direction = 'column',
  showText = true,
  className = '',
}) {
  const isDark = theme === 'dark';
  const isCol = direction === 'column';

  const sizeConfigs = {
    sm: { iconSize: 32, titleSize: '1.15rem', subSize: '0.62rem', gap: isCol ? '0.25rem' : '0.55rem' },
    md: { iconSize: 42, titleSize: '1.45rem', subSize: '0.68rem', gap: isCol ? '0.3rem' : '0.7rem' },
    lg: { iconSize: 54, titleSize: '1.85rem', subSize: '0.78rem', gap: isCol ? '0.45rem' : '0.85rem' },
  };

  const config = sizeConfigs[size] || sizeConfigs.md;

  return (
    <div
      className={`dexcentral-brand-logo ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: isCol ? 'column' : 'row',
        alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        textAlign: align,
        gap: config.gap,
        userSelect: 'none',
      }}
    >
      <img
        src="/images/dexcentral-cube-transparent.png"
        alt="DexCentral Logo"
        style={{
          width: config.iconSize,
          height: 'auto',
          maxHeight: config.iconSize * 1.15,
          objectFit: 'contain',
          filter: isDark
            ? 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))'
            : 'drop-shadow(0 2px 6px rgba(10,37,64,0.12))',
        }}
        onError={(e) => {
          if (!e.currentTarget.dataset.fallback) {
            e.currentTarget.dataset.fallback = '1';
            e.currentTarget.src = '/logo_dex.png?v=2';
          }
        }}
      />
      {showText && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1.05,
            alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
          }}
        >
          <div
            style={{
              fontSize: config.titleSize,
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: isDark ? '#FFFFFF' : '#07182C',
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              display: 'flex',
              alignItems: 'baseline',
            }}
          >
            <span>DexCentral</span>
            <span
              style={{
                fontSize: '0.52em',
                fontWeight: 700,
                color: isDark ? '#60A5FA' : '#2563EB',
                marginLeft: 2,
                transform: 'translateY(-0.35em)',
              }}
            >
              ®
            </span>
          </div>
          <span
            style={{
              fontSize: config.subSize,
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: isDark ? '#93C5FD' : '#64748B',
              marginTop: 2,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            MARITIME OS
          </span>
        </div>
      )}
    </div>
  );
}
