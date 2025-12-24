/**
 * Examples of using ViewModal, EditModal, and DeleteModal
 * 
 * This file demonstrates how to use the common modal components
 * in your client-side pages.
 */

import React, { useState } from 'react';
import { ViewModal, EditModal, DeleteModal } from './index';
import { Input, Button } from './index';

// Example: Using ViewModal
export const ViewModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleView = (item) => {
    setSelectedItem(item);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedItem(null);
  };

  return (
    <>
      <Button onClick={() => handleView({ id: 1, name: 'Example Item' })}>
        View Details
      </Button>

      <ViewModal
        isOpen={isOpen}
        onClose={handleClose}
        title="Item Details"
        size="lg"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">ID</label>
              <p className="mt-1 text-sm text-gray-900">{selectedItem.id}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <p className="mt-1 text-sm text-gray-900">{selectedItem.name}</p>
            </div>
          </div>
        )}
      </ViewModal>
    </>
  );
};

// Example: Using EditModal
export const EditModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleEdit = (item) => {
    setFormData({ name: item.name, email: item.email });
    setIsOpen(true);
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Your API call here
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Saved:', formData);
      setIsOpen(false);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setFormData({ name: '', email: '' });
  };

  return (
    <>
      <Button onClick={() => handleEdit({ name: 'John', email: 'john@example.com' })}>
        Edit
      </Button>

      <EditModal
        isOpen={isOpen}
        onClose={handleClose}
        onSave={handleSave}
        title="Edit Item"
        isLoading={isLoading}
        saveButtonText="Update"
      >
        <div className="space-y-4">
          <Input
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter name"
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter email"
          />
        </div>
      </EditModal>
    </>
  );
};

// Example: Using DeleteModal
export const DeleteModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleDelete = (item) => {
    setItemToDelete(item);
    setIsOpen(true);
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      // Your API call here
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Deleted:', itemToDelete);
      setIsOpen(false);
      setItemToDelete(null);
    } catch (error) {
      console.error('Error deleting:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setIsOpen(false);
      setItemToDelete(null);
    }
  };

  return (
    <>
      <Button variant="danger" onClick={() => handleDelete({ id: 1, name: 'Example Item' })}>
        Delete
      </Button>

      <DeleteModal
        isOpen={isOpen}
        onClose={handleClose}
        onConfirm={handleConfirm}
        title="Delete Item"
        itemName={itemToDelete?.name}
        warningMessage="This action cannot be undone."
        isLoading={isLoading}
      />
    </>
  );
};

// Complete Example: All three modals in one component
export const CompleteModalExample = () => {
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isLoading, setIsLoading] = useState(false);

  const item = { id: 1, name: 'Example Item', email: 'example@email.com' };

  const handleView = () => {
    setSelectedItem(item);
    setViewModalOpen(true);
  };

  const handleEdit = () => {
    setFormData({ name: item.name, email: item.email });
    setEditModalOpen(true);
  };

  const handleDelete = () => {
    setSelectedItem(item);
    setDeleteModalOpen(true);
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEditModalOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      // API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setDeleteModalOpen(false);
      setSelectedItem(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-x-2">
      <Button onClick={handleView}>View</Button>
      <Button onClick={handleEdit}>Edit</Button>
      <Button variant="danger" onClick={handleDelete}>Delete</Button>

      {/* View Modal */}
      <ViewModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="View Details"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <p className="mt-1 text-sm text-gray-900">{selectedItem.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <p className="mt-1 text-sm text-gray-900">{selectedItem.email}</p>
            </div>
          </div>
        )}
      </ViewModal>

      {/* Edit Modal */}
      <EditModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onSave={handleSave}
        title="Edit Item"
        isLoading={isLoading}
      >
        <div className="space-y-4">
          <Input
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      </EditModal>

      {/* Delete Modal */}
      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={() => !isLoading && setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Item"
        itemName={selectedItem?.name}
        isLoading={isLoading}
      />
    </div>
  );
};

