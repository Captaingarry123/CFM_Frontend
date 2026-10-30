import React, { useState } from 'react';

/**
 * Collapsible AI / alert banner (DPA-style).
 * When collapsed, content hides; optional docked pill can be rendered by parent
 * via `onCollapsedChange` or use the built-in `dockedPill`.
 */
export function CollapsibleNotice({
  variant = 'ai', // 'ai' | 'alert'
  title,
  icon = 'fa-robot',
  children,
  defaultOpen = true,
  count = 0,
  onOpenChange,
  className = '',
  dockOffset = 0,
}) {
  const [open, setOpen] = useState(defaultOpen);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    onOpenChange?.(next);
  };

  if (!open) {
    return (
      <button
        type="button"
        className={variant === 'alert' ? 'fixed right-0 top-1/2 z-[60] flex -translate-y-1/2 cursor-pointer items-center gap-2.5 rounded-l-full border border-r-0 border-warn bg-navy2 py-2.5 pl-3 pr-3.5 text-sm text-warn shadow-[-2px_2px_12px_rgba(0,0,0,0.2)]' : 'fixed right-0 top-1/2 z-[60] flex -translate-y-1/2 cursor-pointer items-center gap-2.5 rounded-l-full border border-r-0 border-brand bg-navy2 py-2.5 pl-3 pr-3.5 text-sm text-brand-light shadow-[-2px_2px_12px_rgba(0,0,0,0.2)]'}
        style={dockOffset ? { transform: `translateY(calc(-50% + ${dockOffset}px))` } : undefined}
        onClick={toggle}
        title={`Show ${title || 'notice'}`}
        aria-expanded="false"
      >
        <i className="fa-solid fa-chevron-left"></i>
        <i className={`fa-solid ${variant === 'alert' ? 'fa-triangle-exclamation' : icon}`}></i>
        <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-[5px] text-[11px] font-extrabold text-white ${variant === 'alert' ? 'bg-warn' : 'bg-brand'}`}>{count}</span>
      </button>
    );
  }

  return (
    <div className={`${variant === 'alert' ? 'mb-3.5 flex items-stretch gap-2.5 rounded-[10px] border border-[color-mix(in_srgb,var(--warn)_45%,var(--border))] bg-[color-mix(in_srgb,var(--warn)_12%,var(--card))] px-3.5 py-3' : 'mb-3.5 flex items-stretch gap-2.5 rounded-[10px] border border-[color-mix(in_srgb,var(--brand)_35%,var(--border))] bg-[color-mix(in_srgb,var(--brand)_10%,var(--card))] px-3.5 py-3'} ${className}`}>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-start gap-2.5">
          {variant === 'alert' ? (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--warn)_20%,transparent)] text-warn">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
          ) : (
            <div className="mb-[5px] flex items-center gap-[5px] text-[9.5px] font-bold uppercase tracking-[0.5px] text-brand-light">
              <i className={`fa-solid ${icon}`}></i> {title || 'DexCentral AI'}
            </div>
          )}
          {variant === 'alert' && title && <div className="text-[13px] font-bold leading-snug text-text-strong">{title}</div>}
        </div>
        <div className="text-[12.5px] leading-[1.55] text-text">{children}</div>
      </div>
      <button
        type="button"
        className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center self-center rounded-full border border-border bg-card text-[11px] text-text2 hover:border-brand hover:text-brand-light"
        onClick={toggle}
        aria-expanded="true"
        title="Hide notice"
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
}
