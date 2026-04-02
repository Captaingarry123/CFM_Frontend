import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

const MenuDropdown = ({ trigger, options = [], className = '', align = 'left' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0, minWidth: 180, openUp: false });
  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  const updateMenuPosition = useCallback(() => {
    if (!dropdownRef.current || typeof window === 'undefined') return;
    const rect = dropdownRef.current.getBoundingClientRect();
    const minWidth = Math.max(180, Math.round(rect.width));
    const margin = 8;
    const viewportWidth = window.innerWidth;
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const openUp = spaceBelow < 220 && spaceAbove > spaceBelow;

    let left = align === 'right' ? rect.right - minWidth : rect.left;
    left = Math.max(margin, Math.min(left, viewportWidth - minWidth - margin));

    setMenuStyle({
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      left,
      minWidth,
      openUp
    });
  }, [align]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;
      if (dropdownRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      setIsOpen(false);
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    updateMenuPosition();
    const onViewportChange = () => updateMenuPosition();
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('scroll', onViewportChange, true);
    return () => {
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
    };
  }, [isOpen, updateMenuPosition]);

  // Handle option click
  const handleOptionClick = (option) => {
    if (option.onClick && !option.disabled) {
      option.onClick();
      setIsOpen(false);
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger */}
      <div className="inline-block" onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>

      {/* Menu */}
      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            top: menuStyle.top,
            left: menuStyle.left,
            minWidth: `${menuStyle.minWidth}px`,
            transform: menuStyle.openUp ? 'translateY(-100%)' : 'none'
          }}
          className="bg-white border border-gray-200 rounded-xl shadow-xl z-[2000] max-h-72 overflow-y-auto"
        >
          {options.length === 0 ? (
            <div className="px-3 py-2 text-sm text-gray-500">No options</div>
          ) : (
            <div className="py-1 flex flex-col items-stretch">
              {options.map((option, index) => {
                if (option.disabled && option.label === '---') {
                  return <div key={index} className="border-t border-gray-200 my-1" />;
                }
                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(option)}
                    disabled={option.disabled}
                    className={`
                      block w-full text-left px-3 py-2 text-sm hover:bg-gray-100 transition-colors
                      ${option.disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-900'}
                    `}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
};

export default MenuDropdown;
