import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './portalStyledSelect.css';

const MENU_MAX_HEIGHT = 280;
const MENU_GAP = 6;

function menuPortalTarget() {
  if (typeof document === 'undefined') return null;
  /* Always body: viewport fixed coords match getBoundingClientRect (modal/backdrop
     ancestors often have transform/filter and break fixed positioning). */
  return document.body;
}

function isInsideModal(shellEl) {
  return Boolean(shellEl?.closest(
    '.budget-f26-modal-backdrop, .f25-modal-backdrop, .grievance-f27-modal-backdrop, .meeting-f29-modal-backdrop',
  ));
}

/**
 * Custom dropdown for shared portal screens (budget, filters, forms).
 * Menu is portaled with fixed position so lists are styled consistently in every portal.
 */
export default function PortalStyledSelect({
  value,
  onChange,
  options = [],
  ariaLabel,
  placeholder = 'Select',
  disabled = false,
  compact = true,
  className = '',
  emptyMessage = 'No options',
}) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState(null);
  const [menuThemeClass, setMenuThemeClass] = useState('');
  const [menuLayerClass, setMenuLayerClass] = useState('');
  const [portalEl, setPortalEl] = useState(null);
  const shellRef = useRef(null);
  const menuRef = useRef(null);

  const resolveMenuThemeClass = useCallback(() => {
    const modal = shellRef.current?.closest(
      '.budget-f26-modal-backdrop, .f25-modal-backdrop, .grievance-f27-modal-backdrop, .meeting-f29-modal-backdrop',
    );
    if (modal?.classList.contains('f25-theme-dark')) return ' pss-menu--dark';
    if (modal?.classList.contains('f25-theme-light')) return ' pss-menu--light';
    if (modal?.classList.contains('budget-f26-theme-dark')) return ' pss-menu--dark';
    if (modal?.classList.contains('budget-f26-theme-light')) return ' pss-menu--light';
    if (modal?.classList.contains('grievance-f27-modal-backdrop--light')) return ' pss-menu--light';
    if (modal?.classList.contains('meeting-f29-modal-backdrop--light')) return ' pss-menu--light';

    const host = shellRef.current?.closest(
      [
        '.dpa-portal-root',
        '.ca-portal',
        '.crewing-co-portal',
        '.crewing-supt-portal',
        '.cm-portal-dom-root',
        '.fd-portal-root',
        '.md-portal-root',
        '.hr-portal-root',
      ].join(', '),
    );
    if (!host) return ' pss-menu--light';

    if (host.classList.contains('ca-portal')) {
      return host.classList.contains('ca-theme-dark') ? ' pss-menu--dark' : ' pss-menu--light';
    }
    if (host.classList.contains('crewing-co-portal')) {
      return host.classList.contains('co-theme-light') ? ' pss-menu--light' : ' pss-menu--dark';
    }
    if (host.classList.contains('crewing-supt-portal')) {
      return host.classList.contains('supt-theme-light') ? ' pss-menu--light' : ' pss-menu--dark';
    }
    if (host.classList.contains('cm-portal-dom-root')) {
      return host.classList.contains('cm-theme-light') ? ' pss-menu--light' : ' pss-menu--dark';
    }
    if (host.classList.contains('dpa-portal-root')) {
      return host.getAttribute('data-theme') === 'light' ? ' pss-menu--light' : ' pss-menu--dark';
    }
    return ' pss-menu--light';
  }, []);

  const updateMenuPosition = useCallback(() => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const minWidth = compact ? 160 : 240;
    const width = Math.max(rect.width, minWidth);
    const spaceBelow = window.innerHeight - rect.bottom - MENU_GAP;
    const spaceAbove = rect.top - MENU_GAP;
    const openUp = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxHeight = Math.min(
      MENU_MAX_HEIGHT,
      Math.max(120, (openUp ? spaceAbove : spaceBelow) - 8),
    );

    setMenuStyle({
      top: openUp ? undefined : rect.bottom + MENU_GAP,
      bottom: openUp ? window.innerHeight - rect.top + MENU_GAP : undefined,
      left: Math.min(Math.max(8, rect.left), window.innerWidth - width - 8),
      width,
      maxHeight,
    });
  }, [compact]);

  useEffect(() => {
    const handleClick = (event) => {
      if (shellRef.current?.contains(event.target)) return;
      if (menuRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  useLayoutEffect(() => {
    if (!open) {
      setMenuStyle(null);
      setPortalEl(null);
      setMenuLayerClass('');
      return undefined;
    }
    setPortalEl(menuPortalTarget());
    setMenuThemeClass(resolveMenuThemeClass());
    setMenuLayerClass(isInsideModal(shellRef.current) ? ' pss-menu--modal-layer' : '');
    updateMenuPosition();
    requestAnimationFrame(() => updateMenuPosition());
    const onReflow = () => updateMenuPosition();
    window.addEventListener('scroll', onReflow, true);
    window.addEventListener('resize', onReflow);
    return () => {
      window.removeEventListener('scroll', onReflow, true);
      window.removeEventListener('resize', onReflow);
    };
  }, [open, updateMenuPosition, resolveMenuThemeClass]);

  const selected = options.find((opt) => String(opt.value) === String(value));
  const triggerLabel = selected?.label
    || (String(value) === '' ? placeholder : '')
    || placeholder;

  const menu = open && menuStyle && portalEl
    ? createPortal(
      <div
        ref={menuRef}
        className={`pss-menu pss-menu--floating${menuThemeClass}${menuLayerClass}`}
        style={menuStyle}
        role="listbox"
        aria-label={ariaLabel ? `${ariaLabel} options` : undefined}
      >
        {options.length === 0 ? (
          <div className="pss-empty" role="status">{emptyMessage}</div>
        ) : (
          options.map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              role="option"
              aria-selected={String(opt.value) === String(value)}
              className={`pss-option${String(opt.value) === String(value) ? ' is-selected' : ''}`}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))
        )}
      </div>,
      portalEl,
    )
    : null;

  return (
    <>
      <div
        ref={shellRef}
        className={`portal-styled-select pss${compact ? ' pss--compact' : ' pss--field'}${open ? ' is-open' : ''}${disabled ? ' is-disabled' : ''}${className ? ` ${className}` : ''}`}
      >
        <button
          type="button"
          className="pss-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={ariaLabel}
          disabled={disabled}
          onClick={() => !disabled && setOpen((prev) => !prev)}
        >
          <span className="pss-trigger-label">{triggerLabel}</span>
          <span className="pss-trigger-icon" aria-hidden="true">▾</span>
        </button>
      </div>
      {menu}
    </>
  );
}
