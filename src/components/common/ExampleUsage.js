/**
 * Example Usage File
 * Yeh file dikhati hai ki common components kaise use karein
 * Is file ko reference ke liye use karo, actual implementation mein copy-paste mat karo
 */

import React, { useState } from 'react';
import { appConfirm } from '../../utils/appDialog';
import {
  Dropdown,
  Table,
  TableHeader,
  TableFooter,
  Button,
  Input,
  Modal,
  Loading,
  Card,
  Badge
} from './index';

const ExampleUsage = () => {
  // State management
  const [searchValue, setSearchValue] = useState('');
  const [selectedRank, setSelectedRank] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  // Sample data
  const rankOptions = [
    { label: 'Captain', value: 'captain' },
    { label: 'Chief Engineer', value: 'chief-engineer' },
    { label: '2nd Officer', value: '2nd-officer' }
  ];

  const crewData = [
    { id: 1, name: 'John Doe', rank: 'Captain', status: 'available', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', rank: 'Engineer', status: 'unavailable', email: 'jane@example.com' },
    { id: 3, name: 'Bob Wilson', rank: 'Officer', status: 'available', email: 'bob@example.com' }
  ];

  // Table columns definition
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'rank', label: 'Rank' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge variant={value === 'available' ? 'success' : 'danger'}>
          {value}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => handleView(row)}>
            View
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleDelete(row.id)}>
            Delete
          </Button>
        </div>
      )
    }
  ];

  // Filter and paginate data
  const filteredData = crewData.filter(item =>
    item.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handlers
  const handleView = (row) => {
    console.log('View:', row);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (await appConfirm('Are you sure?')) {
      console.log('Delete:', id);
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsModalOpen(false);
  };

  if (isLoading) {
    return <Loading message="Loading data..." fullScreen />;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Common Components Examples</h1>

      {/* Card Example */}
      <Card title="Form Example">
        <div className="space-y-4">
          <Input
            label="Name"
            placeholder="Enter name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <Input
            type="email"
            label="Email"
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <Dropdown
            label="Select Rank"
            options={rankOptions}
            value={selectedRank}
            onChange={setSelectedRank}
            placeholder="Choose a rank"
            required
          />

          <div className="flex gap-2">
            <Button variant="primary" onClick={handleSubmit}>
              Submit
            </Button>
            <Button variant="outline" onClick={() => setFormData({ name: '', email: '' })}>
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {/* Table Example */}
      <Card>
        <TableHeader
          title="Crew Management"
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onRefresh={handleRefresh}
          onFilter={() => console.log('Filter clicked')}
          onDownload={() => console.log('Download clicked')}
        >
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Add New Crew
          </Button>
        </TableHeader>

        <Table
          columns={columns}
          data={paginatedData}
          onRowClick={(row) => console.log('Row clicked:', row)}
          emptyMessage="No crew members found"
        />

        <TableFooter
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredData.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          itemsPerPageOptions={[10, 20, 50, 100]}
        />
      </Card>

      {/* Button Variants Example */}
      <Card title="Button Variants">
        <div className="flex flex-wrap gap-2">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" loading>
            Loading
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </Card>

      {/* Badge Variants Example */}
      <Card title="Badge Variants">
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="default">Default</Badge>
        </div>
      </Card>

      {/* Modal Example */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Crew Member"
        size="md"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              Save
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            type="email"
            label="Email"
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <Dropdown
            label="Rank"
            options={rankOptions}
            value={selectedRank}
            onChange={setSelectedRank}
            placeholder="Select rank"
            required
          />
        </div>
      </Modal>
    </div>
  );
};

export default ExampleUsage;

