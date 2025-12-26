import React from 'react';
import { Plus } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

/**
 * Reusable Add Modal Component for creating new items
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Close handler
 * @param {Function} props.onSave - Save handler (called when save button is clicked)
 * @param {string} props.title - Modal title
 * @param {React.ReactNode} props.children - Modal content (form fields)
 * @param {string} props.size - Modal size: 'sm', 'md', 'lg', 'xl', 'full'
 * @param {string} props.saveLabel - Label for save button (default: 'Add')
 * @param {React.ReactNode} props.saveIcon - Icon for save button
 * @param {string} props.saveClassName - Additional CSS classes for save button
 * @param {boolean} props.saveDisabled - Whether save button is disabled
 * @param {React.ReactNode} props.footer - Custom footer content (overrides default footer)
 * @param {string} props.className - Additional CSS classes
 */
const AddModal = ({
  isOpen = false,
  onClose,
  onSave,
  title = 'Add New Item',
  children,
  size = 'md',
  saveLabel = 'Add',
  saveIcon = null,
  saveClassName = '',
  saveDisabled = false,
  footer = null,
  className = ''
}) => {
  const defaultFooter = (
    <>
      <button
        onClick={onClose}
        className="modal-button modal-button-cancel"
      >
        Cancel
      </button>
      <button
        onClick={onSave}
        disabled={saveDisabled}
        className={`modal-button modal-button-primary ${saveClassName}`}
      >
        {saveIcon && saveIcon}
        {saveLabel}
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center space-x-2">
          <Plus className="h-5 w-5 text-green-600" />
          <span className="text-base font-medium text-gray-900">{title}</span>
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

export default AddModal;


