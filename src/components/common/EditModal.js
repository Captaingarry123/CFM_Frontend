import React from 'react';
import { Edit, X } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

/**
 * Reusable Edit Modal Component for editing data
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Close handler
 * @param {Function} props.onSave - Save handler
 * @param {string} props.title - Modal title
 * @param {React.ReactNode} props.children - Modal content (form fields)
 * @param {string} props.size - Modal size: 'sm', 'md', 'lg', 'xl', 'full'
 * @param {boolean} props.isLoading - Loading state for save button
 * @param {string} props.saveButtonText - Save button text
 * @param {string} props.saveButtonVariant - Save button variant
 * @param {boolean} props.disableSave - Disable save button
 * @param {React.ReactNode} props.footer - Custom footer content
 * @param {string} props.className - Additional CSS classes
 */
const EditModal = ({
  isOpen = false,
  onClose,
  onSave,
  title = 'Edit',
  children,
  size = 'lg',
  isLoading = false,
  saveButtonText = 'Save Changes',
  saveButtonVariant = 'primary',
  disableSave = false,
  footer = null,
  className = ''
}) => {
  const defaultFooter = (
    <div className="flex justify-end space-x-3">
      <Button
        variant="secondary"
        onClick={onClose}
        disabled={isLoading}
      >
        Cancel
      </Button>
      <Button
        variant={saveButtonVariant}
        onClick={onSave}
        loading={isLoading}
        disabled={disableSave || isLoading}
      >
        {saveButtonText}
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center space-x-2">
          <Edit className="h-5 w-5 text-blue-600" />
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

export default EditModal;

