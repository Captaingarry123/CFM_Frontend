import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

// Helper to check if mobile (using standard mobile breakpoint)
const isMobileView = () => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768; // Standard mobile breakpoint
};

/**
 * Reusable Dropdown Component
 * @param {Object} props
 * @param {Array} props.options - Array of options [{label: string, value: any}]
 * @param {any} props.value - Selected value
 * @param {Function} props.onChange - Callback when selection changes
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.disabled - Disable dropdown
 * @param {string} props.label - Label for dropdown
 * @param {boolean} props.required - Show required indicator
 * @param {string} props.error - Error message to display
 */
const Dropdown = ({
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
  className = '',
  disabled = false,
  label = '',
  required = false,
  error = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState('bottom');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [menuStyle, setMenuStyle] = useState({});
  const [isInModal, setIsInModal] = useState(false);
  const dropdownRef = useRef(null);
  const dropdownMenuRef = useRef(null);
  const justOpenedRef = useRef(false);

  // Check mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(isMobileView());
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Calculate dropdown position to prevent overflow
  useLayoutEffect(() => {
    if (isOpen && dropdownRef.current && dropdownMenuRef.current) {
      // Force a reflow to get accurate measurements
      dropdownMenuRef.current.style.visibility = 'hidden';
      dropdownMenuRef.current.style.display = 'block';

      const rect = dropdownRef.current.getBoundingClientRect();
      const menuRect = dropdownMenuRef.current.getBoundingClientRect();
      const menuHeight = menuRect.height || 200;
      const menuWidth = rect.width; // Use exact button width
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const viewportWidth = window.innerWidth;

      // Check if dropdown is inside a table
      let isInTable = false;
      let parent = dropdownRef.current.parentElement;
      while (parent && parent !== document.body) {
        if (parent.tagName === 'TABLE' || parent.tagName === 'TBODY' || parent.tagName === 'TR' || parent.tagName === 'TD' || parent.tagName === 'TH') {
          isInTable = true;
          break;
        }
        parent = parent.parentElement;
      }

      // Determine if dropdown should open above or below
      let shouldOpenAbove = false;
      {
        // Check if there's enough space below (with some padding)
        const enoughSpaceBelow = spaceBelow >= menuHeight + 8;
        const enoughSpaceAbove = spaceAbove >= menuHeight + 8;

        // If not enough space below but enough above, position above
        // Also check if space above is significantly more than space below
        shouldOpenAbove = (!enoughSpaceBelow && enoughSpaceAbove) ||
          (spaceAbove > spaceBelow && spaceBelow < menuHeight);
      }

      if (shouldOpenAbove) {
        setDropdownPosition('top');
      } else {
        setDropdownPosition('bottom');
      }

      // Calculate horizontal position to prevent overflow
      let leftPos = 0;
      let useFixed = false;
      let topPos = 0;

      // Check if dropdown would overflow viewport
      const wouldOverflowRight = rect.right + menuWidth > viewportWidth - 8;
      const wouldOverflowLeft = rect.left < 8;
      const enoughSpaceBelow = spaceBelow >= menuHeight + 8;
      const enoughSpaceAbove = spaceAbove >= menuHeight + 8;
      const wouldOverflowBottom = !enoughSpaceBelow && enoughSpaceAbove;

      // For table dropdowns, always use fixed positioning to render outside table
      // On mobile or when overflow would occur, use fixed positioning
      const modalCheck = dropdownRef.current.closest('[role="dialog"], .modal, .modal-overlay, .modal-container');
      setIsInModal(!!modalCheck);

      // For modals, use absolute positioning relative to the dropdown container
      // This ensures proper alignment and prevents the dropdown from appearing on the right side
      if (modalCheck && !isInTable) {
        // Use absolute positioning for modals - it will align properly with the button
        setMenuStyle({
          width: '100%',
          position: 'absolute',
          left: '0',
          right: 'auto',
          top: 'auto',
          bottom: 'auto'
        });
      } else if (isInTable || isMobile || wouldOverflowRight || wouldOverflowLeft || wouldOverflowBottom || shouldOpenAbove) {
        useFixed = true;

        // Calculate left position - always align to left edge of button by default
        // Only adjust if it would overflow viewport
        leftPos = rect.left;

        // Adjust if dropdown would overflow right edge
        if (leftPos + menuWidth > viewportWidth - 8) {
          leftPos = Math.max(8, viewportWidth - menuWidth - 8);
        }

        // Adjust if dropdown would overflow left edge
        if (leftPos < 8) {
          leftPos = 8;
        }

        // Calculate top position
        if (shouldOpenAbove) {
          topPos = Math.max(8, rect.top - menuHeight + 40);
        } else {
          topPos = rect.top;
          if (topPos + menuHeight > window.innerHeight - 8) {
            topPos = Math.max(8, window.innerHeight - menuHeight - 8);
          }
        }

        setMenuStyle({
          width: `${menuWidth}px`,
          position: 'fixed',
          left: `${leftPos}px`,
          top: `${topPos}px`,
          maxWidth: `calc(100vw - 16px)`
        });
      } else {
        // Desktop absolute positioning
        setMenuStyle({
          width: '100%',
          position: 'absolute',
          left: '0',
          top: shouldOpenAbove ? 'auto' : '0',
          bottom: shouldOpenAbove ? '0' : 'auto',
          right: 'auto'
        });
      }

      dropdownMenuRef.current.style.visibility = 'visible';
      dropdownMenuRef.current.style.display = '';
    } else {
      setMenuStyle({});
      setIsInModal(false);
    }
  }, [isOpen, isMobile, dropdownPosition]);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      // On mobile, completely ignore outside clicks for a longer period
      if (justOpenedRef.current) {
        return;
      }

      // Check if click/touch is outside the dropdown
      // Make sure both the dropdown container and menu are checked
      const isInsideDropdown = dropdownRef.current && (
        dropdownRef.current.contains(event.target) ||
        dropdownMenuRef.current?.contains(event.target)
      );

      if (!isInsideDropdown) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    const handleScroll = (event) => {
      // Don't close if scrolling inside the dropdown itself
      if (dropdownMenuRef.current && dropdownMenuRef.current.contains(event.target)) {
        return;
      }
      setIsOpen(false);
    };

    // For mobile, wait much longer before attaching listeners to prevent immediate close
    // Mobile browsers fire multiple events (touchstart, touchend, click) in quick succession
    const delay = isMobile ? 1000 : 10;
    const timeoutId = setTimeout(() => {
      // Use mousedown for desktop clicks
      document.addEventListener('mousedown', handleClickOutside, true);
      // For mobile, don't use touch events at all - only use click which fires last
      if (isMobile) {
        // Use click with a check to ensure it's not from the initial touch
        const handleMobileClick = (event) => {
          // Double check the flag in case it's still set
          if (justOpenedRef.current) {
            return;
          }
          handleClickOutside(event);
        };
        document.addEventListener('click', handleMobileClick, true);
      } else {
        document.addEventListener('touchend', handleClickOutside, { passive: true, capture: true });
      }
      document.addEventListener('keydown', handleEscape);

      // Close on any scroll event in the document (using capture to catch all scrollable containers)
      window.addEventListener('scroll', handleScroll, true);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside, true);
      if (isMobile) {
        // Remove all possible click listeners
        document.removeEventListener('click', handleClickOutside, true);
      } else {
        document.removeEventListener('touchend', handleClickOutside, true);
      }
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen, isMobile]);

  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (option, event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    if (onChange) {
      onChange(option.value);
    }
    setHoveredIndex(null); // Reset hover state
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef} style={{ position: 'relative' }}>
      {label && (
        <label className={`block font-medium text-gray-700 mb-2 ${isMobile ? 'text-base' : 'text-sm'}`}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          if (!disabled) {
            // On mobile, touchstart already handles opening, so prevent click from doing anything
            // This prevents the click event (fired after touch) from interfering
            if (isMobile) {
              // Just prevent default behavior, don't toggle
              return;
            }
            // Desktop: handle normally
            justOpenedRef.current = true;
            setIsOpen(!isOpen);
            // Reset flag after a delay
            setTimeout(() => {
              justOpenedRef.current = false;
            }, 300);
          }
        }}
        onMouseDown={(e) => {
          // Stop propagation to prevent immediate close
          e.stopPropagation();
        }}
        onTouchStart={(e) => {
          // Stop propagation to prevent immediate close
          e.stopPropagation();
          if (isMobile && !disabled) {
            // Set flag to prevent immediate close for much longer duration on mobile
            justOpenedRef.current = true;
            setIsOpen(!isOpen);
            // Reset flag after a much longer delay on mobile (1.5 seconds)
            // This ensures all touch events (touchstart, touchend, click) complete
            setTimeout(() => {
              justOpenedRef.current = false;
            }, 1500);
          }
        }}
        onTouchEnd={(e) => {
          // Stop propagation on touch end as well
          if (isMobile) {
            e.stopPropagation();
            e.preventDefault();
          }
        }}
        onTouchCancel={(e) => {
          // Also handle touch cancel
          if (isMobile) {
            e.stopPropagation();
          }
        }}
        disabled={disabled}
        className={`
          w-full text-left bg-white border rounded-lg
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          disabled:bg-gray-50 disabled:cursor-not-allowed
          flex items-center justify-between gap-2
          appearance-none cursor-pointer
          transition-all duration-200
          ${error ? 'border-red-400 bg-red-50' : isOpen ? 'border-blue-500 shadow-sm' : 'border-gray-200 hover:border-gray-400 hover:shadow-sm'}
          ${disabled ? 'text-gray-400' : 'text-gray-700'}
          ${isMobile ? 'px-4 py-3 text-base min-h-[48px]' : 'px-3 py-2 min-h-[36px]'}
        `}
        style={{
          fontSize: isMobile ? '16px' : '13px',
          fontWeight: 500,
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label || placeholder}
      >
        <span className={`truncate ${selectedOption ? 'text-gray-800' : 'text-gray-400'}`} style={{ fontSize: 'inherit', fontWeight: selectedOption ? 500 : 400 }}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? 'transform rotate-180 text-blue-500' : 'text-gray-400'} ${isMobile ? 'h-5 w-5' : 'h-3.5 w-3.5'}`}
        />
      </button>

      {isOpen && !disabled && (
        <div
          ref={dropdownMenuRef}
          onClick={(e) => {
            // Stop propagation to prevent closing when clicking inside dropdown
            // This handles both desktop clicks and mobile click events (fired after touch)
            e.stopPropagation();
          }}
          onMouseDown={(e) => {
            // Stop propagation to prevent closing when clicking inside dropdown
            e.stopPropagation();
          }}
          onTouchStart={(e) => {
            // Stop propagation to prevent closing when touching inside dropdown
            e.stopPropagation();
          }}
          onTouchEnd={(e) => {
            // Stop propagation on touch end to prevent closing
            e.stopPropagation();
          }}
          onMouseLeave={() => setHoveredIndex(null)}
          className={`
            z-[9999] bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden
            ${menuStyle.position === 'fixed' ? '' : (dropdownPosition === 'top' ? 'bottom-full' : 'top-full')}
          `}
          style={{
            ...menuStyle,
            zIndex: isInModal ? 10001 : 9999,
            maxHeight: isMobile ? '50vh' : '280px',
            overflowY: 'auto',
            overflowX: 'hidden',
            WebkitOverflowScrolling: 'touch',
            width: menuStyle.width || '100%',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
          role="listbox"
        >
          {options.length === 0 ? (
            <div className={`text-gray-400 text-center italic ${isMobile ? 'px-4 py-4 text-sm' : 'px-3 py-3 text-xs'}`}>
              No options available
            </div>
          ) : (
            <div className="flex flex-col py-1">
              {options.map((option, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (!isMobile) {
                      handleSelect(option, e);
                    }
                  }}
                  onMouseDown={(e) => { e.stopPropagation(); }}
                  onTouchStart={(e) => {
                    e.stopPropagation();
                    if (isMobile) { setHoveredIndex(index); }
                  }}
                  onTouchEnd={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (isMobile) {
                      handleSelect(option, e);
                      setTimeout(() => { setHoveredIndex(null); }, 150);
                    }
                  }}
                  onMouseEnter={() => { if (!isMobile) setHoveredIndex(index); }}
                  onMouseLeave={() => { if (!isMobile) setHoveredIndex(null); }}
                  className={`
                    w-full text-left flex items-center justify-between gap-2
                    transition-all duration-150 focus:outline-none
                    ${value === option.value
                      ? 'bg-blue-50 text-blue-700'
                      : hoveredIndex === index
                        ? 'bg-gray-50'
                        : 'bg-white'
                    }
                    ${isMobile ? 'min-h-[48px] px-4 py-3 text-base' : 'min-h-[36px] px-3 py-2 text-sm'}
                  `}
                  style={{
                    display: 'flex',
                    width: '100%',
                    fontWeight: value === option.value ? 600 : 400,
                    borderBottom: index < options.length - 1 ? '1px solid #f3f4f6' : 'none',
                  }}
                  role="option"
                  aria-selected={value === option.value}
                >
                  <span className={`block truncate ${option.className || (value === option.value ? 'text-blue-700' : 'text-gray-700')}`}
                    style={{ fontSize: 'inherit', fontWeight: 'inherit' }}>
                    {option.label}
                  </span>
                  {value === option.value && (
                    <Check className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Dropdown;

