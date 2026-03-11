import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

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
 * @param {React.ComponentType} props.leftIcon - Optional icon shown inside trigger
 * @param {boolean} props.forceBelow - Keep menu opening below the trigger
 * @param {string} props.maxMenuHeight - Optional max-height override for menu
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
  error = '',
  leftIcon: LeftIcon = null,
  forceBelow = false,
  maxMenuHeight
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
  useEffect(() => {
    if (isOpen && dropdownRef.current && dropdownMenuRef.current) {
      if (forceBelow) {
        setDropdownPosition('bottom');
        setMenuStyle({
          width: '100%',
          position: 'absolute',
          left: '0',
          right: 'auto'
        });
        setIsInModal(false);
        return;
      }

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
      // For table dropdowns, always open downward
      let shouldOpenAbove = false;
      if (!isInTable) {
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
        // For table dropdowns, always open downward
        if (isInTable) {
          // Always open below the button for table dropdowns
          topPos = rect.bottom + 4;
          // Ensure it doesn't go below viewport
          if (topPos + menuHeight > window.innerHeight - 8) {
            topPos = Math.max(8, window.innerHeight - menuHeight - 8);
          }
        } else if (shouldOpenAbove) {
          // Open above the button
          topPos = Math.max(8, rect.top - menuHeight - 4);
          // If even above doesn't fit, position it at the top of viewport
          if (topPos < 8) {
            topPos = 8;
          }
        } else {
          // Open below the button
          topPos = Math.min(rect.bottom + 4, window.innerHeight - menuHeight - 8);
          // If doesn't fit below, try above
          if (topPos < 8 || (topPos + menuHeight > window.innerHeight - 8 && enoughSpaceAbove)) {
            topPos = Math.max(8, rect.top - menuHeight - 4);
          }
          if (topPos < 8) topPos = 8;
        }
        
        setMenuStyle({
          width: `${menuWidth}px`,
          position: 'fixed',
          left: `${leftPos}px`,
          top: `${topPos}px`,
          maxWidth: `calc(100vw - 16px)`
        });
      } else {
        // Desktop: use absolute positioning relative to parent
        // The className will handle top/bottom positioning based on dropdownPosition
        setMenuStyle({
          width: '100%',
          position: 'absolute',
          left: '0',
          right: 'auto'
        });
      }
      
      // Make visible again
      dropdownMenuRef.current.style.visibility = 'visible';
      dropdownMenuRef.current.style.display = '';
    } else {
      // Reset style when closed
      setMenuStyle({});
      setIsInModal(false);
    }
  }, [isOpen, isMobile, dropdownPosition, forceBelow]);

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
          w-full text-left rounded-xl border bg-slate-50/60 shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          disabled:bg-slate-100 disabled:cursor-not-allowed
          flex items-center justify-between appearance-none cursor-pointer
          transition-all duration-200 text-sm hover:bg-white
          ${error ? 'border-red-500' : 'border-slate-300'}
          ${disabled ? 'text-slate-400' : 'text-slate-700 hover:border-slate-400'}
          ${isMobile ? 'px-4 py-3 text-base min-h-[44px]' : 'px-3 py-2.5'}
        `}
        style={{ 
          minHeight: isMobile ? '44px' : '44px', 
          fontSize: isMobile ? '16px' : '16px' 
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label || placeholder}
      >
        <span className="flex min-w-0 items-center gap-2">
          {LeftIcon && <LeftIcon className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'} flex-shrink-0 text-slate-400`} />}
          <span className={`truncate ${selectedOption ? 'text-slate-700 font-medium' : 'text-slate-500'}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown 
          className={`flex-shrink-0 text-slate-500 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''} ${isMobile ? 'h-5 w-5 ml-2' : 'h-4 w-4 ml-2'}`}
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
            z-[9999] bg-white border border-slate-200 rounded-2xl shadow-lg ring-1 ring-slate-100
            ${menuStyle.position === 'fixed' ? '' : (dropdownPosition === 'top' ? 'bottom-full mb-1' : 'top-full mt-1')}
            [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-slate-50 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full
          `}
          style={{
            ...menuStyle,
            zIndex: isInModal ? 10001 : 9999, // Higher z-index for modals
            maxHeight: maxMenuHeight || (isMobile ? '50vh' : '300px'),
            overflowY: 'auto',
            overflowX: 'hidden',
            WebkitOverflowScrolling: 'touch',
            width: menuStyle.width || '100%',
            scrollbarWidth: 'thin',
            scrollbarColor: '#94a3b8 #f8fafc',
            msOverflowStyle: 'auto',
          }}
          role="listbox"
        >
          {options.length === 0 ? (
            <div className={`text-slate-500 text-center ${isMobile ? 'px-4 py-3 text-sm' : 'px-3 py-2 text-sm'}`}>
              No options available
            </div>
          ) : (
            <div className="flex flex-col p-2">
              {options.map((option, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (!isMobile) {
                      // On desktop, use click
                      handleSelect(option, e);
                    }
                  }}
                  onMouseDown={(e) => {
                    // Stop propagation to prevent dropdown from closing
                    e.stopPropagation();
                  }}
                  onTouchStart={(e) => {
                    // Stop propagation to prevent dropdown from closing
                    e.stopPropagation();
                    // Better touch handling on mobile - use state instead of direct style
                    if (isMobile) {
                      setHoveredIndex(index);
                    }
                  }}
                  onTouchEnd={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (isMobile) {
                      // Handle selection on touch end for mobile
                      handleSelect(option, e);
                      // Reset hover state after a short delay
                      setTimeout(() => {
                        setHoveredIndex(null);
                      }, 150);
                    }
                  }}
                  onMouseEnter={() => {
                    if (!isMobile) {
                      setHoveredIndex(index);
                    }
                  }}
                  onMouseLeave={() => {
                    if (!isMobile) {
                      setHoveredIndex(null);
                    }
                  }}
                  className={`
                    w-full text-left transition-colors duration-150 block rounded-xl
                    hover:bg-slate-50 active:bg-slate-100 focus:bg-slate-50 focus:outline-none
                    ${value === option.value ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-700'}
                    ${hoveredIndex === index ? 'bg-slate-50' : ''}
                    ${isMobile ? 'min-h-[44px] px-4 py-3 text-base' : 'min-h-[40px] px-3 py-2.5 text-sm'}
                  `}
                  style={{ display: 'block', width: '100%' }}
                  role="option"
                  aria-selected={value === option.value}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="block truncate">{option.label}</span>
                    {value === option.value && (
                      <span className="h-2 w-2 flex-shrink-0 rounded-full bg-slate-500" />
                    )}
                  </span>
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

