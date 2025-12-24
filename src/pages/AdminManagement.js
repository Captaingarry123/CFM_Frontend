import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import { 
  Users, 
  LogOut, 
  Search, 
  Plus,
  Edit,
  Trash2,
  Shield,
  Key,
  Eye,
  EyeOff,
  Filter,
  X,
  Check,
  AlertTriangle,
  Lock,
  Save,
  ChevronDown
} from 'lucide-react';
import toast from 'react-hot-toast';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, AddModal, Input } from '../components/common';

const AdminManagementContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [loading, setLoading] = useState(true);
  const [admins, setAdmins] = useState([]);
  const [systemStats, setSystemStats] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [permissions, setPermissions] = useState({});
  const [filters, setFilters] = useState({
    search: '',
    role: '',
    isActive: ''
  });
  
  // Use refs to track previous filter values to prevent unnecessary API calls
  const prevFiltersRef = useRef({ search: '', role: '', isActive: '' });
  const prevPageRef = useRef(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0
  });
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    password: '',
    role: 'admin'
  });
  const [editAdmin, setEditAdmin] = useState({
    name: '',
    email: '',
    role: 'admin',
    isActive: true
  });
  const [passwordForm, setPasswordForm] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false);

  // Use ref to prevent unnecessary API calls
  const fetchInProgressRef = useRef(false);

  const fetchAdmins = useCallback(async () => {
    // Prevent multiple simultaneous calls
    if (fetchInProgressRef.current) return;
    fetchInProgressRef.current = true;

    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: pagination.currentPage,
        limit: 10,
        ...filters
      });
      
      const response = await api.get(`/admin/admins?${params}`);
      // Only log in development
      if (process.env.NODE_ENV === 'development') {
        console.log('Admin API Response:', response.data);
      }
      // Handle both response.data.admins and response.data directly
      const adminsData = response.data.admins || response.data || [];
      setAdmins(Array.isArray(adminsData) ? adminsData : []);
      setPagination(prev => ({
        ...prev,
        currentPage: response.data.currentPage || 1,
        totalPages: response.data.totalPages || 1,
        total: response.data.total || 0
      }));
    } catch (error) {
      console.error('Error fetching admins:', error);
    } finally {
      setLoading(false);
      fetchInProgressRef.current = false;
    }
  }, [pagination.currentPage, filters.search, filters.role, filters.isActive]);

  const fetchSystemStats = useCallback(async () => {
    try {
      const response = await api.get('/admin/system-stats');
      setSystemStats(response.data);
    } catch (error) {
      console.error('Error fetching system stats:', error);
    }
  }, []);

  // Only fetch when filters or pagination actually change (not on every render)
  useEffect(() => {
    const filtersChanged = 
      prevFiltersRef.current.search !== filters.search ||
      prevFiltersRef.current.role !== filters.role ||
      prevFiltersRef.current.isActive !== filters.isActive;
    const pageChanged = prevPageRef.current !== pagination.currentPage;
    
    if (filtersChanged || pageChanged) {
      prevFiltersRef.current = { ...filters };
      prevPageRef.current = pagination.currentPage;
      
      // Only fetch if not already in progress
      if (!fetchInProgressRef.current) {
        fetchAdmins();
      }
    }
  }, [filters.search, filters.role, filters.isActive, pagination.currentPage, fetchAdmins]);
  
  // Initial fetch on mount
  useEffect(() => {
    fetchAdmins();
    fetchSystemStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch system stats only on mount
  useEffect(() => {
    fetchSystemStats();
  }, [fetchSystemStats]);


  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const handleCreateAdmin = async () => {
    // Prevent multiple submissions
    if (isCreatingAdmin) return;
    
    // Form validation
    if (!newAdmin.name.trim()) {
      alert('Please enter admin name');
      return;
    }
    if (!newAdmin.email.trim()) {
      alert('Please enter admin email');
      return;
    }
    if (!newAdmin.password.trim()) {
      alert('Please enter admin password');
      return;
    }
    if (newAdmin.password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    setIsCreatingAdmin(true);
    try {
      console.log('Creating admin with data:', newAdmin);
      const response = await api.post('/admin/admins', newAdmin);
      console.log('Admin creation response:', response.data);
      setShowCreateModal(false);
      setNewAdmin({ name: '', email: '', password: '', role: 'admin' });
      fetchAdmins();
      alert('Admin created successfully');
    } catch (error) {
      console.error('Error creating admin:', error);
      
      // Show specific error messages
      if (error.response?.data?.message) {
        alert(`Error: ${error.response.data.message}`);
      } else if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => err.msg).join(', ');
        alert(`Validation Error: ${errorMessages}`);
      } else if (error.response?.status === 400) {
        alert('Bad Request: Please check your input data');
      } else if (error.response?.status === 409) {
        alert('Admin already exists with this email');
      } else if (error.response?.status === 500) {
        alert('Server Error: Please try again later');
      } else {
        alert(`Error creating admin: ${error.message}`);
      }
    } finally {
      setIsCreatingAdmin(false);
    }
  };

  const handleEditAdmin = async () => {
    try {
      await api.patch(`/admin/admins/${selectedAdmin._id}`, editAdmin);
      setShowEditModal(false);
      setSelectedAdmin(null);
      fetchAdmins();
      alert('Admin updated successfully');
    } catch (error) {
      console.error('Error updating admin:', error);
      alert('Error updating admin');
    }
  };

  const handleChangePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      await api.patch(`/admin/admins/${selectedAdmin._id}/password`, {
        newPassword: passwordForm.newPassword
      });
      setShowPasswordModal(false);
      setPasswordForm({ newPassword: '', confirmPassword: '' });
      setSelectedAdmin(null);
      alert('Password changed successfully');
    } catch (error) {
      console.error('Error changing password:', error);
      alert('Error changing password');
    }
  };

  const handleDeleteAdmin = async () => {
    if (!adminToDelete) return;

    try {
      await api.delete(`/admin/admins/${adminToDelete}`);
      fetchAdmins();
      toast.success('Admin deleted successfully');
      setShowDeleteModal(false);
      setAdminToDelete(null);
    } catch (error) {
      console.error('Error deleting admin:', error);
      toast.error(error.response?.data?.message || 'Error deleting admin');
    }
  };

  const openDeleteModal = (adminId) => {
    setAdminToDelete(adminId);
    setShowDeleteModal(true);
  };

  const openEditModal = (admin) => {
    setSelectedAdmin(admin);
    setEditAdmin({
      name: admin.fullName || admin.name,
      email: admin.email,
      role: admin.role,
      isActive: admin.isActive
    });
    setShowEditModal(true);
  };

  const openPasswordModal = useCallback((admin) => {
    setSelectedAdmin(admin);
    setPasswordForm({ newPassword: '', confirmPassword: '' });
    setShowPasswordModal(true);
  }, []);

  const openPermissionsModal = async (admin) => {
    // Only Super Admin can manage permissions
    if (user?.role !== 'super_admin') {
      toast.error('Only Super Admin can manage permissions');
      return;
    }

    // Cannot manage permissions for Super Admin
    if (admin.role === 'super_admin') {
      toast.error('Cannot manage permissions for Super Admin');
      return;
    }

    setSelectedAdmin(admin);
    try {
      const response = await api.get(`/admin/admins/${admin._id}/permissions`);
      setPermissions(response.data.permissions || {});
      setShowPermissionsModal(true);
    } catch (error) {
      console.error('Error fetching permissions:', error);
      toast.error('Failed to load permissions');
    }
  };

  const handleUpdatePermissions = async () => {
    try {
      await api.patch(`/admin/admins/${selectedAdmin._id}/permissions`, {
        permissions
      });
      toast.success('Permissions updated successfully');
      setShowPermissionsModal(false);
      fetchAdmins();
    } catch (error) {
      console.error('Error updating permissions:', error);
      toast.error(error.response?.data?.message || 'Failed to update permissions');
    }
  };

  const getRoleBadge = (role) => {
    const badges = {
      super_admin: 'bg-red-100 text-red-800',
      admin: 'bg-blue-100 text-blue-800',
      moderator: 'bg-green-100 text-green-800'
    };
    return badges[role] || 'bg-gray-100 text-gray-800';
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin management...</p>
        </div>
      </div>
    );
  }

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders: []
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img 
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Admin Management</h1>
          <div className="ml-auto flex items-center space-x-2 sm:space-x-4">
            {user?.role === 'super_admin' && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center px-3 sm:px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors text-sm sm:text-base"
              >
                <Plus className="h-4 w-4 sm:mr-1" />
                <span className="hidden sm:inline">Add Admin</span>
                <span className="sm:hidden">Add</span>
              </button>
            )}
          </div>
        </div>
      }
      className="page-layout-stable"
    >
            {/* System Stats */}
            {systemStats && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
                <Card className="hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center">
                    <div className="p-1 bg-blue-100 rounded-lg">
                      <Users className="h-3 w-3 text-blue-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Total Crew</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {systemStats?.crewCount?.toLocaleString() || '0'}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center">
                    <div className="p-1 bg-green-100 rounded-lg">
                      <Users className="h-3 w-3 text-green-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Total Clients</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {systemStats?.clientCount?.toLocaleString() || '0'}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center">
                    <div className="p-1 bg-purple-100 rounded-lg">
                      <Shield className="h-3 w-3 text-purple-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Admins</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {systemStats?.adminCount?.toLocaleString() || '0'}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center">
                    <div className="p-1 bg-orange-100 rounded-lg">
                      <Check className="h-3 w-3 text-orange-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">System Health</p>
                      <p className="text-lg font-semibold text-gray-900 capitalize">
                        {systemStats?.systemHealth || 'Unknown'}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Filters */}
            <div className="bg-white rounded-lg shadow mb-3">
              <div className="p-3">
                <div className="flex flex-wrap gap-2 items-center">
                  {/* All Roles Dropdown */}
                  <div className="relative w-full sm:w-auto min-w-[150px]">
                    <Dropdown
                      value={filters.role}
                      onChange={(value) => handleFilterChange('role', value)}
                      placeholder="All Roles"
                      options={[
                        { label: 'All Roles', value: '' },
                        { label: 'Super Admin', value: 'super_admin' },
                        { label: 'Admin', value: 'admin' },
                        { label: 'Moderator', value: 'moderator' }
                      ]}
                      className="w-full"
                    />
                  </div>

                  {/* All Status Dropdown */}
                  <div className="relative w-full sm:w-auto min-w-[150px]">
                    <Dropdown
                      value={filters.isActive}
                      onChange={(value) => handleFilterChange('isActive', value)}
                      placeholder="All Status"
                      options={[
                        { label: 'All Status', value: '' },
                        { label: 'Active', value: 'true' },
                        { label: 'Inactive', value: 'false' }
                      ]}
                      className="w-full"
                    />
                  </div>

                  {/* Search */}
                  <div className="relative min-w-[200px] flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search admins..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Admins Table - Using Common Table Component */}
            <Card title="Admin Users">
              <Table
                columns={[
                  {
                    key: 'admin',
                    label: 'Admin',
                    sortable: true,
                    render: (value, row) => {
                      const admin = row;
                      if (!admin) return <span>N/A</span>;
                      const name = admin.fullName || admin.name || 'Unknown';
                      const initials = name !== 'Unknown' ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AD';
                      return (
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary-100 flex items-center justify-center">
                              <span className="text-xs sm:text-sm font-medium text-primary-600">
                                {initials}
                              </span>
                            </div>
                          </div>
                          <div className="ml-2 sm:ml-4">
                            <div className="text-xs sm:text-sm font-medium text-gray-900">{name}</div>
                            <div className="text-xs sm:text-sm text-gray-500">{admin.email || 'No email'}</div>
                          </div>
                        </div>
                      );
                    }
                  },
                  {
                    key: 'role',
                    label: 'Role',
                    sortable: true,
                    render: (value, row) => {
                      const admin = row;
                      if (!admin) return <span>N/A</span>;
                      return (
                        <span className={`px-2 py-1 text-xs rounded-full ${getRoleBadge(admin.role)}`}>
                          {admin.role ? admin.role.replace('_', ' ').toUpperCase() : 'UNKNOWN'}
                        </span>
                      );
                    }
                  },
                  {
                    key: 'isActive',
                    label: 'Status',
                    sortable: true,
                    render: (value, row) => {
                      const admin = row;
                      if (!admin) return <span>N/A</span>;
                      return (
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          admin.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {admin.isActive ? 'Active' : 'Inactive'}
                        </span>
                      );
                    }
                  },
                  {
                    key: 'createdAt',
                    label: 'Created',
                    sortable: true,
                    render: (value, row) => {
                      const admin = row;
                      if (!admin) return <span>N/A</span>;
                      return (
                        <span className="text-xs sm:text-sm text-gray-500">
                          {admin.createdAt ? new Date(admin.createdAt).toLocaleDateString() : 'Unknown'}
                        </span>
                      );
                    }
                  },
                  {
                    key: 'actions',
                    label: 'Actions',
                    align: 'right',
                    render: (value, row) => {
                      const admin = row;
                      if (!admin) return <span></span>;
                      return (
                        <div className="flex items-center justify-end space-x-2">
                          {user?.role === 'super_admin' && admin.role !== 'super_admin' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openPermissionsModal(admin);
                              }}
                              className="text-purple-600 hover:text-purple-900"
                              title="Manage Permissions"
                            >
                              <Lock className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditModal(admin);
                            }}
                            className="text-primary-600 hover:text-primary-900"
                            title="Edit Admin"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          {user?.role === 'super_admin' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openPasswordModal(admin);
                              }}
                              className="text-yellow-600 hover:text-yellow-900"
                              title="Change Password"
                            >
                              <Key className="h-4 w-4" />
                            </button>
                          )}
                          {user?.role === 'super_admin' && admin.role !== 'super_admin' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openDeleteModal(admin._id);
                              }}
                              className="text-red-600 hover:text-red-900"
                              title="Delete Admin"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      );
                    }
                  }
                ]}
                data={admins || []}
                emptyMessage="No admins found"
                footer={
                  <TableFooter
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    total={pagination.total}
                    onPageChange={(page) => setPagination(prev => ({ ...prev, currentPage: page }))}
                    itemsPerPage={10}
                  />
                }
              />
            </Card>

      {/* Create Admin Modal - Using AddModal */}
      <AddModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setNewAdmin({ name: '', email: '', password: '', role: 'admin' });
        }}
        onSave={handleCreateAdmin}
        title="Create New Admin"
        size="md"
        saveLabel={isCreatingAdmin ? 'Creating...' : 'Create Admin'}
        saveDisabled={isCreatingAdmin}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={newAdmin.name}
              onChange={(e) => setNewAdmin(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter admin name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={newAdmin.email}
              onChange={(e) => setNewAdmin(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter email address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={newAdmin.password}
                onChange={(e) => setNewAdmin(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 pr-10"
                placeholder="Enter password"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <Dropdown
              value={newAdmin.role}
              onChange={(value) => setNewAdmin(prev => ({ ...prev, role: value }))}
              placeholder="Select role"
              options={[
                { label: 'Moderator', value: 'moderator' },
                { label: 'Admin', value: 'admin' },
                { label: 'Super Admin', value: 'super_admin' }
              ]}
              className="w-full"
            />
          </div>
        </div>
      </AddModal>

      {/* Edit Admin Modal - Using EditModal */}
      <EditModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleEditAdmin}
        title="Edit Admin"
        size="md"
        saveLabel="Update Admin"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={editAdmin.name}
              onChange={(e) => setEditAdmin(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={editAdmin.email}
              onChange={(e) => setEditAdmin(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <Dropdown
              value={editAdmin.role}
              onChange={(value) => setEditAdmin(prev => ({ ...prev, role: value }))}
              placeholder="Select role"
              options={[
                { label: 'Moderator', value: 'moderator' },
                { label: 'Admin', value: 'admin' },
                { label: 'Super Admin', value: 'super_admin' }
              ]}
              className="w-full"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isActive"
              checked={editAdmin.isActive}
              onChange={(e) => setEditAdmin(prev => ({ ...prev, isActive: e.target.checked }))}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
              Active
            </label>
          </div>
        </div>
      </EditModal>

      {/* Change Password Modal - Using EditModal */}
      <EditModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSave={handleChangePassword}
        title="Change Password"
        size="md"
        saveLabel="Change Password"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 pr-10"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <input
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Confirm new password"
            />
          </div>
        </div>
      </EditModal>

      {/* Permissions Modal - Using EditModal */}
      <EditModal
        isOpen={showPermissionsModal && !!selectedAdmin}
        onClose={() => setShowPermissionsModal(false)}
        onSave={handleUpdatePermissions}
        title={
          <div className="flex items-center gap-2">
            <Lock className="h-6 w-6 text-purple-600" />
            <span>Manage Permissions</span>
          </div>
        }
        size="xl"
        saveLabel="Save Permissions"
        saveIcon={<Save className="h-4 w-4" />}
        saveClassName="bg-purple-600 hover:bg-purple-700"
      >
        {selectedAdmin && (
          <>
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">Admin:</span> {selectedAdmin.fullName || selectedAdmin.name}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">Email:</span> {selectedAdmin.email}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">Role:</span> {selectedAdmin.role?.replace('_', ' ').toUpperCase()}
              </p>
            </div>

            <div className="space-y-6">

              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Admin:</span> {selectedAdmin.fullName || selectedAdmin.name}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Email:</span> {selectedAdmin.email}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Role:</span> {selectedAdmin.role?.replace('_', ' ').toUpperCase()}
                </p>
              </div>

              <div className="space-y-6">
                {/* Crew Management */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Crew Management
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.crewView || false}
                        onChange={(e) => setPermissions({ ...permissions, crewView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Crew</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.crewCreate || false}
                        onChange={(e) => setPermissions({ ...permissions, crewCreate: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Create Crew</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.crewEdit || false}
                        onChange={(e) => setPermissions({ ...permissions, crewEdit: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Edit Crew</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.crewDelete || false}
                        onChange={(e) => setPermissions({ ...permissions, crewDelete: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Delete Crew</span>
                    </label>
                  </div>
                </div>

                {/* Client Management */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-600" />
                    Client Management
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.clientView || false}
                        onChange={(e) => setPermissions({ ...permissions, clientView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Clients</span>
                    </label>
                    <label className="flex items-center"> 
                      <input
                        type="checkbox"
                        checked={permissions.clientCreate || false}
                        onChange={(e) => setPermissions({ ...permissions, clientCreate: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Create Client</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.clientEdit || false}
                        onChange={(e) => setPermissions({ ...permissions, clientEdit: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Edit Client</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.clientDelete || false}
                        onChange={(e) => setPermissions({ ...permissions, clientDelete: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Delete Client</span>
                    </label>
                  </div>
                </div>

                {/* Fleet & Vessel Management */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-purple-600" />
                    Fleet & Vessel Management
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.fleetVesselView || false}
                        onChange={(e) => setPermissions({ ...permissions, fleetVesselView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Fleet/Vessel</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.fleetVesselCreate || false}
                        onChange={(e) => setPermissions({ ...permissions, fleetVesselCreate: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Create Fleet/Vessel</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.fleetVesselEdit || false}
                        onChange={(e) => setPermissions({ ...permissions, fleetVesselEdit: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Edit Fleet/Vessel</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.fleetVesselDelete || false}
                        onChange={(e) => setPermissions({ ...permissions, fleetVesselDelete: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Delete Fleet/Vessel</span>
                    </label>
                  </div>
                </div>

                {/* Crew Assignments */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-600" />
                    Crew Assignments
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.assignmentView || false}
                        onChange={(e) => setPermissions({ ...permissions, assignmentView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Assignments</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.assignmentManage || false}
                        onChange={(e) => setPermissions({ ...permissions, assignmentManage: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Manage Assignments</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.assignmentExport || false}
                        onChange={(e) => setPermissions({ ...permissions, assignmentExport: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Export Assignments</span>
                    </label>
                  </div>
                </div>

                {/* Flight Requests */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Flight Requests
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.flightView || false}
                        onChange={(e) => setPermissions({ ...permissions, flightView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Flight Requests</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.flightManage || false}
                        onChange={(e) => setPermissions({ ...permissions, flightManage: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Manage Flight Requests</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.flightApprove || false}
                        onChange={(e) => setPermissions({ ...permissions, flightApprove: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Approve/Reject Requests</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.flightDelete || false}
                        onChange={(e) => setPermissions({ ...permissions, flightDelete: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Delete Flight Requests</span>
                    </label>
                  </div>
                </div>

                {/* Client Requests */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-indigo-600" />
                    Client Requests
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.requestView || false}
                        onChange={(e) => setPermissions({ ...permissions, requestView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Requests</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.requestRespond || false}
                        onChange={(e) => setPermissions({ ...permissions, requestRespond: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Respond to Requests</span>
                    </label>
                  </div>
                </div>

                {/* Reports */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-teal-600" />
                    Reports
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.reportView || false}
                        onChange={(e) => setPermissions({ ...permissions, reportView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Reports</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.reportExport || false}
                        onChange={(e) => setPermissions({ ...permissions, reportExport: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Export Reports</span>
                    </label>
                  </div>
                </div>

                {/* Admin Management & Settings */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-gray-600" />
                    System Access
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.adminView || false}
                        onChange={(e) => setPermissions({ ...permissions, adminView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Admin Management</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.settingsView || false}
                        onChange={(e) => setPermissions({ ...permissions, settingsView: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">View Settings</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={permissions.settingsEdit || false}
                        onChange={(e) => setPermissions({ ...permissions, settingsEdit: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Edit Settings</span>
                    </label>
                  </div>
                </div>
              </div>

            </div>
          </>
        )}
      </EditModal>

      {/* Delete Admin Modal - Using DeleteModal */}
      <DeleteModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setAdminToDelete(null);
        }}
        onConfirm={handleDeleteAdmin}
        title="Delete Admin"
        message="Are you sure you want to delete this admin? This action cannot be undone."
      />
    </PageLayout>
  );
};

const AdminManagement = () => {
  return <AdminManagementContent />;
};

export default AdminManagement;
