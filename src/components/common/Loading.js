import React from 'react';

/**
 * Reusable Loading Component
 * @param {Object} props
 * @param {string} props.message - Loading message
 * @param {string} props.size - Spinner size: 'sm', 'md', 'lg'
 * @param {boolean} props.fullScreen - Show full screen overlay
 * @param {string} props.className - Additional CSS classes
 */
const Loading = ({
  message = 'Loading...',
  size = 'md',
  fullScreen = false,
  className = ''
}) => {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-4'
  };

  const spinner = (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div
        className={`
          animate-spin rounded-full border-blue-600 border-t-transparent
          ${sizes[size] || sizes.md}
        `}
      />
      {message && (
        <p className="mt-4 text-sm text-gray-600">{message}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-75">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Loading;

