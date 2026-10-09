import React from 'react';
import './PortalKpiCard.css';

/** Map legacy inline colors / CSS vars to semantic KPI tones. */
export function resolveKpiTone({ tone, valueTone, color } = {}) {
  const explicit = tone || valueTone;
  if (explicit && explicit !== 'default') return explicit;
  if (!color) return 'default';
  const c = String(color).toLowerCase();
  if (
    c.includes('danger')
    || c.includes('dc2626')
    || c.includes('ef4444')
    || c.includes('e84545')
    || c.includes('b91c1c')
  ) return 'danger';
  if (
    c.includes('success')
    || c.includes('16a34a')
    || c.includes('2ecc71')
    || c.includes('10b981')
    || c.includes('047857')
  ) return 'success';
  if (
    c.includes('gold')
    || c.includes('warn')
    || c.includes('ca8a04')
    || c.includes('f59e0b')
    || c.includes('f39c12')
  ) return 'warn';
  if (c.includes('brand') || c.includes('accent') || c.includes('2563eb') || c.includes('1a8fe3')) {
    return 'brand';
  }
  return 'default';
}

/**
 * Single KPI metric card — shared across all shore / vessel portals.
 * @param {string} label - Primary label (alias: name)
 * @param {string|number} value
 * @param {string} [hint] - Subtitle under value
 * @param {'default'|'brand'|'success'|'warn'|'danger'|'positive'|'negative'} [tone]
 * @param {string} [color] - Legacy hex/CSS color → mapped to tone
 */
export default function PortalKpiCard({
  label,
  name,
  value,
  hint,
  tone,
  valueTone,
  color,
  className = '',
  valueClassName = '',
}) {
  const resolvedTone = resolveKpiTone({ tone, valueTone, color });
  const valueToneClass = resolvedTone === 'positive' ? 'positive' : resolvedTone;
  const toneClass =
    resolvedTone && resolvedTone !== 'default'
      ? `portal-kpi-value--${valueToneClass}`
      : '';
  const customColor = color && resolvedTone === 'default' ? { color } : undefined;

  return (
    <div className={`portal-kpi-card ${className}`.trim()}>
      <div className="portal-kpi-label">{label ?? name}</div>
      <div
        className={`portal-kpi-value ${toneClass} ${valueClassName}`.trim()}
        style={customColor}
      >
        {value}
      </div>
      {hint ? <div className="portal-kpi-hint">{hint}</div> : null}
    </div>
  );
}

/** Responsive row of KPI cards — equal width columns (default 4). */
export function PortalKpiRow({ children, className = '', columns = 4 }) {
  const colClass = `portal-kpi-grid--${columns}`;
  return (
    <div className={`portal-kpi-row portal-kpi-grid ${colClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
