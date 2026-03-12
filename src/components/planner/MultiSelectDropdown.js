import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check } from 'lucide-react';

const MultiSelectDropdown = ({
  label,
  options = [],
  selectedValues = [],
  onChange,
  placeholder = 'Select...',
  maxDisplayItems = 3,
  getOptionLabel = (option) => option.name || option,
  getOptionValue = (option) => option._id || option.id || option,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggle = (value) => {
    const newSelected = selectedValues.includes(value)
      ? selectedValues.filter(v => v !== value)
      : [...selectedValues, value];
    onChange(newSelected);
  };

  const handleRemove = (e, value) => {
    e.stopPropagation();
    const newSelected = selectedValues.filter(v => v !== value);
    onChange(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedValues.length === options.length) {
      onChange([]);
    } else {
      onChange(options.map(opt => getOptionValue(opt)));
    }
  };

  const selectedOptions = options.filter(opt => 
    selectedValues.includes(getOptionValue(opt))
  );

  const displayText = selectedOptions.length === 0
    ? placeholder
    : selectedOptions.length <= maxDisplayItems
      ? selectedOptions.map(opt => getOptionLabel(opt)).join(', ')
      : `${selectedOptions.length} selected`;

  return (
    <div className={`relative ${isOpen ? 'z-[70]' : 'z-10'} ${className}`} ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3 py-2 border border-gray-300 rounded-lg cursor-pointer bg-white hover:border-blue-400 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all ${
          isOpen ? 'ring-2 ring-blue-500 border-blue-500' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            {selectedValues.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {selectedOptions.slice(0, maxDisplayItems).map(opt => {
                  const value = getOptionValue(opt);
                  return (
                    <span
                      key={value}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-md"
                    >
                      <span className="truncate max-w-[120px]">{getOptionLabel(opt)}</span>
                      <button
                        type="button"
                        onClick={(e) => handleRemove(e, value)}
                        className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
                {selectedOptions.length > maxDisplayItems && (
                  <span className="inline-flex items-center px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-md">
                    +{selectedOptions.length - maxDisplayItems} more
                  </span>
                )}
              </div>
            ) : (
              <span className="text-gray-500 text-sm">{placeholder}</span>
            )}
          </div>
          <ChevronDown
            className={`h-4 w-4 text-gray-400 transition-transform ${
              isOpen ? 'transform rotate-180' : ''
            }`}
          />
        </div>
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full z-[80] mt-2 w-full overflow-auto rounded-xl border border-sky-200 bg-white shadow-[0_18px_36px_rgba(14,165,233,0.16)] max-h-60">
          <div className="p-2 border-b border-gray-200 sticky top-0 bg-white">
            <button
              type="button"
              onClick={handleSelectAll}
              className="w-full text-left px-2 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded"
            >
              {selectedValues.length === options.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          <div className="p-1">
            {options.length === 0 ? (
              <div className="px-3 py-2 text-sm text-gray-500 text-center">
                No options available
              </div>
            ) : (
              options.map(option => {
                const value = getOptionValue(option);
                const isSelected = selectedValues.includes(value);
                return (
                  <div
                    key={value}
                    onClick={() => handleToggle(value)}
                    className={`flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-blue-50 rounded transition-colors ${
                      isSelected ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className={`flex-shrink-0 w-4 h-4 border-2 rounded flex items-center justify-center ${
                      isSelected
                        ? 'bg-blue-600 border-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {isSelected && <Check className="h-3 w-3 text-white" />}
                    </div>
                    <span className={`text-sm flex-1 ${
                      isSelected ? 'text-blue-900 font-medium' : 'text-gray-700'
                    }`}>
                      {getOptionLabel(option)}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;