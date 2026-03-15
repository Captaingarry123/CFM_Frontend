import React from 'react';
import { X, Eye } from 'lucide-react';
import Modal from './Modal';

/**
 * Reusable View Modal Component for displaying details
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Close handler
 * @param {string} props.title - Modal title
 * @param {React.ReactNode} props.children - Modal content
 * @param {string} props.size - Modal size: 'sm', 'md', 'lg', 'xl', '2xl', 'full'
 * @param {React.ReactNode} props.footer - Footer content (action buttons)
 * @param {string} props.className - Additional CSS classes
 */
const ViewModal = ({
  isOpen = false,
  onClose,
  title = 'View Details',
  children,
  size = 'lg',
  footer = null,
  className = ''
}) => {
  const defaultFooter = (
    <div className="flex justify-end">
      <button
        onClick={onClose}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
      >
        Close
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center space-x-2">
          <Eye className="h-5 w-5 text-blue-600" />
          <span>{title}</span>
        </div>
      }
      size={size}
      footer={footer !== null ? footer : defaultFooter}
      className={className}
    >
      {children}
    </Modal>
  );
};

export default ViewModal;

