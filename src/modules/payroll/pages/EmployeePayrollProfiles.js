import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import { useNavigate } from 'react-router-dom';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Table, Button, Badge, Modal, Input, Dropdown, Loading } from '../../../components/common';
import { Plus, Edit, Trash2, Eye, FileText, ArrowLeft } from 'lucide-react';
import { 
  getPayrollProfiles,
  getClientPayrollProfiles,
  createPayrollProfile,
  createClientPayrollProfile,
  updatePayrollProfile, 
  deletePayrollProfile 
} from '../services/payrollApi';
import { formatCurrency, formatDate } from '../utils/payrollConstants';
import toast from 'react-hot-toast';
import EmployeeProfileForm from '../components/EmployeeProfileForm';
import { appConfirm } from '../../../utils/appDialog';

const EmployeePayrollProfiles = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const navigate = useNavigate();
  const isClient = userType === 'client';
  
  // Check payroll permissions
  const hasPayrollView = user?.permissions?.payrollView !== undefined 
    ? user.permissions.payrollView 
    : true;
  const hasPayrollManage = user?.permissions?.payrollManage !== undefined 
    ? user.permissions.payrollManage 
    : false;
  
  // Redirect if no permission (admin can view read-only)
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      toast.error('You do not have permission to access payroll');
      navigate('/client/dashboard');
    }
  }, [isClient, hasPayrollView, navigate]);
  
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [filters, setFilters] = useState({
    payrollCountry: '',
    nationality: '',
    status: ''
  });

  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return; // Don't fetch if no permission
    }
    fetchProfiles();
  }, [currentPage, filters, isClient, hasPayrollView]);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      // Use client-specific API if client, otherwise use admin API
      const response = isClient 
        ? await getClientPayrollProfiles({
            page: currentPage,
            limit: 20,
            ...filters
          })
        : await getPayrollProfiles({
            page: currentPage,
            limit: 20,
            ...filters
          });
      setProfiles(response.data.profiles || []);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching profiles:', error);
      toast.error(error.response?.data?.message || 'Failed to load employee profiles');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedProfile(null);
    setShowModal(true);
  };

  const handleEdit = (profile) => {
    setSelectedProfile(profile);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!await appConfirm('Are you sure you want to delete this profile?')) {
      return;
    }

    try {
      await deletePayrollProfile(id);
      toast.success('Profile deleted successfully');
      fetchProfiles();
    } catch (error) {
      console.error('Error deleting profile:', error);
      toast.error(error.response?.data?.message || 'Failed to delete profile');
    }
  };

  const handleSubmit = async (data) => {
    try {
      if (selectedProfile) {
        await updatePayrollProfile(selectedProfile._id, data);
        toast.success('Profile updated successfully');
      } else {
        // Use client-specific API if client
        if (isClient) {
          await createClientPayrollProfile(data);
        } else {
          await createPayrollProfile(data);
        }
        toast.success('Profile created successfully');
      }
      setShowModal(false);
      setSelectedProfile(null);
      fetchProfiles();
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error(error.response?.data?.message || 'Failed to save profile');
    }
  };

  const columns = [
    {
      key: 'crew',
      label: 'Employee',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">
            {value?.fullName || 'N/A'}
          </div>
          <div className="text-sm text-gray-500">
            {value?.email || 'N/A'}
          </div>
        </div>
      )
    },
    {
      key: 'nationality',
      label: 'Nationality',
      render: (value) => (
        <Badge variant={value === 'Saudi' ? 'success' : 'default'}>
          {value}
        </Badge>
      )
    },
    {
      key: 'iban',
      label: 'IBAN',
      render: (value) => (
        <span className="font-mono text-sm">{value || 'N/A'}</span>
      )
    },
    {
      key: 'basicSalary',
      label: 'Basic Salary',
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge variant={value === 'active' ? 'success' : 'default'}>
          {value}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(row)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(row._id)}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      )
    }
  ];

  // Don't render if client doesn't have permission
  if (isClient && !hasPayrollView) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-gray-500">You do not have permission to access payroll</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
      sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
      sidebarOpen={sidebarOpen}
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate(isClient ? '/client/payroll' : '/admin/payroll')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Employee Payroll Profiles</h1>
          </div>
          {/* Only show add button for clients with payrollManage permission */}
          {isClient && hasPayrollManage && (
            <Button onClick={handleCreate} variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Profile
            </Button>
          )}
        </div>

        {/* Admin Read-Only Info Banner */}
        {!isClient && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-blue-900 mb-1">Admin View - Read Only</h3>
                <p className="text-sm text-blue-700">
                  Payroll profiles are managed by clients. You can view profiles for monitoring purposes. 
                  Clients create and manage payroll profiles for their crew members.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nationality
              </label>
              <Dropdown
                value={filters.nationality}
                onChange={(value) => setFilters({ ...filters, nationality: value })}
                options={[
                  { label: 'All', value: '' },
                  { label: 'Saudi', value: 'Saudi' },
                  { label: 'Expat', value: 'Expat' }
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <Dropdown
                value={filters.status}
                onChange={(value) => setFilters({ ...filters, status: value })}
                options={[
                  { label: 'All', value: '' },
                  { label: 'Active', value: 'active' },
                  { label: 'Inactive', value: 'inactive' },
                  { label: 'Terminated', value: 'terminated' }
                ]}
              />
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card>
          {loading ? (
            <Loading />
          ) : (
            <Table
              columns={columns}
              data={profiles}
              emptyMessage="No payroll profiles found"
            />
          )}
        </Card>

        {/* Modal */}
        <Modal
          isOpen={showModal}
          title={selectedProfile ? 'Edit Profile' : 'Create Profile'}
          onClose={() => {
            setShowModal(false);
            setSelectedProfile(null);
          }}
        >
            <EmployeeProfileForm
              profile={selectedProfile}
              onSubmit={handleSubmit}
              onCancel={() => setShowModal(false)}
            />
        </Modal>
      </div>
    </PageLayout>
  );
};

export default EmployeePayrollProfiles;

