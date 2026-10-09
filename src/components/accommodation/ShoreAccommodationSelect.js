import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const MENU_MAX_HEIGHT = 260;
const MENU_GAP = 6;

function menuPortalTarget() {
  if (typeof document === 'undefined') return null;
  return document.body;
}

function isInsideModal(shellEl) {
  return Boolean(shellEl?.closest('.f25-modal-backdrop, .budget-f26-modal-backdrop'));
}

/**
 * Custom dropdown for Shore Accommodation — menu portals to modal backdrop or body.
 */
export default function ShoreAccommodationSelect({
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
  const [portalEl, setPortalEl] = useState(null);
  const shellRef = useRef(null);
  const menuRef = useRef(null);

  const resolveMenuThemeClass = useCallback(() => {
    const modalBackdrop = shellRef.current?.closest('.f25-modal-backdrop');
    if (modalBackdrop?.classList.contains('f25-theme-dark')) {
      return ' shore-acc-select-menu--portal-dark';
    }
    if (modalBackdrop?.classList.contains('f25-theme-light')) {
      return ' shore-acc-select-menu--light';
    }

    const host = shellRef.current?.closest(
      '.ca-portal, .crewing-co-portal, .crewing-supt-portal, .cm-portal-dom-root',
    );
    if (!host) return ' shore-acc-select-menu--light';

    if (host.classList.contains('ca-portal')) {
      return host.classList.contains('ca-theme-dark')
        ? ' shore-acc-select-menu--ca-dark'
        : ' shore-acc-select-menu--light';
    }
    if (host.classList.contains('crewing-co-portal')) {
      return host.classList.contains('co-theme-light')
        ? ' shore-acc-select-menu--light'
        : ' shore-acc-select-menu--portal-dark';
    }
    if (host.classList.contains('crewing-supt-portal')) {
      return host.classList.contains('supt-theme-light')
        ? ' shore-acc-select-menu--light'
        : ' shore-acc-select-menu--portal-dark';
    }
    if (host.classList.contains('cm-portal-dom-root')) {
      return host.classList.contains('cm-theme-light')
        ? ' shore-acc-select-menu--light'
        : ' shore-acc-select-menu--portal-dark';
    }
    return ' shore-acc-select-menu--light';
  }, []);

  const updateMenuPosition = useCallback(() => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const minWidth = compact ? 160 : 280;
    const width = Math.max(rect.width, minWidth);
    const spaceBelow = window.innerHeight - rect.bottom - MENU_GAP;
    const spaceAbove = rect.top - MENU_GAP;
    const openUp = spaceBelow < 160 && spaceAbove > spaceBelow;
    const maxHeight = Math.min(
      MENU_MAX_HEIGHT,
      Math.max(100, (openUp ? spaceAbove : spaceBelow) - 8),
    );

    setMenuStyle({
      top: openUp ? undefined : rect.bottom + MENU_GAP,
      bottom: openUp ? window.innerHeight - rect.top + MENU_GAP : undefined,
      left: Math.min(rect.left, window.innerWidth - width - 8),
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
      return undefined;
    }
    setPortalEl(menuPortalTarget());
    setMenuThemeClass(resolveMenuThemeClass());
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
        className={`shore-acc-select-menu shore-acc-select-menu--floating${menuThemeClass}`}
        style={menuStyle}
        role="listbox"
      >
        {options.length === 0 ? (
          <div className="shore-acc-select-empty" role="status">
            {emptyMessage}
          </div>
        ) : (
          options.map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              role="option"
              aria-selected={String(opt.value) === String(value)}
              className={`shore-acc-select-option${String(opt.value) === String(value) ? ' is-selected' : ''}`}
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
        className={`shore-acc-select${compact ? ' shore-acc-select--compact' : ' shore-acc-select--field'}${open ? ' is-open' : ''}${disabled ? ' is-disabled' : ''}${className ? ` ${className}` : ''}`}
      >
        <button
          type="button"
          className="shore-acc-select-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={ariaLabel}
          disabled={disabled}
          onClick={() => !disabled && setOpen((prev) => !prev)}
        >
          <span className="shore-acc-select-trigger-label">{triggerLabel}</span>
          <span className="shore-acc-select-trigger-icon" aria-hidden="true">▾</span>
        </button>
      </div>
      {menu}
    </>
  );
}
