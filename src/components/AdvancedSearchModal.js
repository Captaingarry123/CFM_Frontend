import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Modal, Button, Input } from './common';

const AdvancedSearchModal = ({ isOpen, onClose, onSearch, initialFilters = {} }) => {
  const [searchFields, setSearchFields] = useState({
    name: initialFilters.name || '',
    email: initialFilters.email || '',
    role: initialFilters.role || '',
    department: initialFilters.department || '',
    status: initialFilters.status || '',
    operator: initialFilters.operator || 'AND'
  });

  const handleSearch = () => {
    const filters = {};
    if (searchFields.name) filters.name = searchFields.name;
    if (searchFields.email) filters.email = searchFields.email;
    if (searchFields.role) filters.role = searchFields.role;
    if (searchFields.department) filters.department = searchFields.department;
    if (searchFields.status) filters.status = searchFields.status;
    filters.operator = searchFields.operator;
    
    onSearch(filters);
    onClose();
  };

  const handleReset = () => {
    setSearchFields({
      name: '',
      email: '',
      role: '',
      department: '',
      status: '',
      operator: 'AND'
    });
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Advanced Search">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Operator
          </label>
          <select
            value={searchFields.operator}
            onChange={(e) => setSearchFields({ ...searchFields, operator: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          >
            <option value="AND">AND (All conditions must match)</option>
            <option value="OR">OR (Any condition can match)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <Input
              type="text"
              value={searchFields.name}
              onChange={(e) => setSearchFields({ ...searchFields, name: e.target.value })}
              placeholder="Search by name..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <Input
              type="text"
              value={searchFields.email}
              onChange={(e) => setSearchFields({ ...searchFields, email: e.target.value })}
              placeholder="Search by email..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <Input
              type="text"
              value={searchFields.role}
              onChange={(e) => setSearchFields({ ...searchFields, role: e.target.value })}
              placeholder="Search by role..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department
            </label>
            <Input
              type="text"
              value={searchFields.department}
              onChange={(e) => setSearchFields({ ...searchFields, department: e.target.value })}
              placeholder="Search by department..."
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={searchFields.status}
              onChange={(e) => setSearchFields({ ...searchFields, status: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-4 border-t">
          <Button variant="outline" onClick={handleReset}>
            Reset
          </Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AdvancedSearchModal;
