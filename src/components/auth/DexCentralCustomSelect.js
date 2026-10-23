import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * Custom Dropdown Select for DexCentral Enterprise Login
 * Styled after the Live Preview floating dropdown menu:
 * - Floating card with soft elevated shadow
 * - Sleek rounded items with hover and active states
 * - Checkmark indicator on active item
 * - Rotating chevron icon in circular pill
 * - Click-outside and keyboard dismissal
 */
export default function DexCentralCustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = 'Select option',
  icon = null,
  disabled = false,
  hasError = false,
  ariaLabel,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Find currently selected option label
  const selectedOption = options.find((opt) => String(opt.value) === String(value));

  const handleSelect = (optionValue) => {
    if (disabled) return;
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className={`dexcentral-custom-select ${isOpen ? 'is-open' : ''} ${
        disabled ? 'is-disabled' : ''
      } ${hasError ? 'has-error' : ''}`}
    >
      <div className="dexcentral-input-container">
        {icon && <span className="dexcentral-input-icon">{icon}</span>}
        <button
          id={id}
          type="button"
          disabled={disabled}
          onClick={() => {
            if (!disabled) {
              setIsOpen((prev) => !prev);
            }
          }}
          className={`dexcentral-custom-select-trigger ${
            !selectedOption ? 'is-placeholder' : ''
          }`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={ariaLabel || placeholder}
        >
          <span className="dexcentral-custom-select-value">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className="dexcentral-custom-chevron-wrap" aria-hidden="true">
            <ChevronDown size={15} className="dexcentral-custom-chevron" />
          </span>
        </button>
      </div>

      {isOpen && !disabled && (
        <div
          className="dexcentral-custom-dropdown-menu"
          role="listbox"
          id={`${id}-listbox`}
          aria-label={ariaLabel || placeholder}
        >
          {options.map((opt) => {
            const isSelected = String(opt.value) === String(value);
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`dexcentral-custom-dropdown-item ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => handleSelect(opt.value)}
              >
                <span className="dexcentral-custom-dropdown-item-label">{opt.label}</span>
                {isSelected && (
                  <span className="dexcentral-custom-dropdown-check" aria-hidden="true">
                    <Check size={15} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
