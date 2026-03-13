import React from 'react';

/**
 * Reusable Card Component
 * @param {Object} props
 * @param {string} props.title - Card title
 * @param {React.ReactNode} props.children - Card content
 * @param {React.ReactNode} props.header - Custom header content
 * @param {React.ReactNode} props.footer - Footer content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.shadow - Show shadow
 * @param {boolean} props.padding - Add padding
 * @param {boolean} props.noPadding - If true, no padding (do not pass to DOM)
 * @param {Function} props.onClick - Click handler
 */
const Card = ({
  title = '',
  children,
  header = null,
  footer = null,
  className = '',
  shadow = true,
  padding = true,
  noPadding = false,
  onClick,
  ...props
}) => {
  const effectivePadding = noPadding ? false : padding;
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-lg border border-gray-200
        hover:border-primary-300 hover:shadow-blue-soft transition-all duration-200
        ${shadow ? 'shadow-sm' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {(title || header) && (
        <div className="px-4 py-3">
          {header || (title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>)}
        </div>
      )}

      <div className={effectivePadding ? 'p-4' : ''}>
        {children}
      </div>

      {footer && (
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;

