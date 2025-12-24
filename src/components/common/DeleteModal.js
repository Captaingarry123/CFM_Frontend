import React from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

/**
 * Reusable Delete Confirmation Modal Component
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Close handler
 * @param {Function} props.onConfirm - Confirm delete handler
 * @param {string} props.title - Modal title
 * @param {string} props.message - Custom message
 * @param {string} props.itemName - Name of item to delete
 * @param {string} props.warningMessage - Warning message
 * @param {boolean} props.isLoading - Loading state
 * @param {string} props.confirmButtonText - Confirm button text
 * @param {string} props.size - Modal size: 'sm', 'md', 'lg'
 * @param {string} props.className - Additional CSS classes
 */
const DeleteModal = ({
  isOpen = false,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  message = null,
  itemName = '',
  warningMessage = 'This action cannot be undone.',
  isLoading = false,
  confirmButtonText = 'Delete',
  size = 'md',
  className = ''
}) => {
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size={size}
      className={className}
      title={
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="h-6 w-6 text-red-600" />
          </div>
          <span>{title}</span>
        </div>
      }
      footer={
        <div className="flex items-center justify-end space-x-3">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            loading={isLoading}
            disabled={isLoading}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {confirmButtonText}
          </Button>
        </div>
      }
    >
      <div className="py-4">
        {message ? (
          <p className="text-gray-700 mb-4">{message}</p>
        ) : (
          <>
            <p className="text-gray-700 mb-2">
              Are you sure you want to delete{' '}
              {itemName && (
                <span className="font-semibold text-gray-900">{itemName}</span>
              )}
              ?
            </p>
            {warningMessage && (
              <p className="text-sm text-red-600 font-medium">
                {warningMessage}
              </p>
            )}
          </>
        )}
      </div>
    </Modal>
  );
};

export default DeleteModal;

