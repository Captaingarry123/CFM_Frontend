import React from 'react';

/**
 * Reusable Input Component
 * @param {Object} props
 * @param {string} props.type - Input type: 'text', 'email', 'password', 'number', etc.
 * @param {string} props.label - Label text
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.value - Input value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.error - Error message
 * @param {boolean} props.required - Show required indicator
 * @param {boolean} props.disabled - Disable input
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.icon - Icon to display on left side
 * @param {React.ReactNode} props.rightIcon - Icon to display on right side
 */
const Input = ({
  type = 'text',
  label = '',
  placeholder = '',
  value = '',
  onChange,
  error = '',
  required = false,
  disabled = false,
  className = '',
  icon = null,
  rightIcon = null,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-0.5">
          {label}
          {required && <span className="text-rose-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {icon}
            </div>
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full px-4 py-2.5 border rounded-xl bg-white shadow-sm
            focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600
            disabled:bg-gray-100 disabled:cursor-not-allowed
            transition-all duration-200
            ${icon ? 'pl-11' : ''}
            ${rightIcon ? 'pr-11' : ''}
            ${error ? 'border-rose-500' : 'border-slate-300'}
            ${disabled ? 'text-gray-400' : 'text-slate-900'}
          `}
          {...props}
        />

        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {rightIcon}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;

