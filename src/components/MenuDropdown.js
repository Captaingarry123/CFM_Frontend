import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const MenuDropdown = ({ trigger, options = [], className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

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
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>

      {/* Menu */}
      {isOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 min-w-[200px] max-h-96 overflow-y-auto"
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
        </div>
      )}
    </div>
  );
};

export default MenuDropdown;
