import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
import { 
  Building, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  X, 
  UserCheck,
  UserX,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Building2,
  Shield,
  Users,
  Ship,
  FileText,
  Plane,
  Settings
} from 'lucide-react';

const SubClientManagement = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [subClients, setSubClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubClient, setSelectedSubClient] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [permissions, setPermissions] = useState({});
  const [statusFilter, setStatusFilter] = useState('');

  // Create form
  const [createForm, setCreateForm] = useState({
    companyName: '',
    email: '',
    password: '',
    contactPerson: '',
    phone: '',
    address: '',
    industry: ''
  });

  // Edit form
  const [editForm, setEditForm] = useState({
    companyName: '',
    email: '',
    contactPerson: '',
    phone: '',
    address: '',
    industry: '',
    isActive: true
  });

  const fetchSubClients = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/client/sub-clients');
      const subClientsList = response.data.subClients || [];
      
      // Fetch full user details to get all fields
      let superClientData = null;
      if (user && user.isSuperClient) {
        try {
          const userResponse = await api.get('/auth/me');
          const fullUser = userResponse.data.user;
          superClientData = {
            _id: fullUser._id || fullUser.id,
            companyName: fullUser.companyName,
            email: fullUser.email,
            contactPerson: fullUser.contactPerson,
            phone: fullUser.phone || '',
            address: fullUser.address || '',
            industry: fullUser.industry || '',
            isActive: fullUser.isActive !== false,
            createdAt: fullUser.createdAt || new Date(),
            isSuperClient: true // Mark as super client
          };
        } catch (userError) {
          // If fetching user details fails, use available user data
          superClientData = {
            _id: user.id,
            companyName: user.companyName,
            email: user.email,
            contactPerson: user.contactPerson,
            phone: user.phone || '',
            address: user.address || '',
            industry: user.industry || '',
            isActive: user.isActive !== false,
            createdAt: user.createdAt || new Date(),
            isSuperClient: true
          };
        }
      }
      
      // Ensure all sub-clients have permissions initialized
      const subClientsWithPerms = subClientsList.map(client => ({
        ...client,
        permissions: client.permissions || {
          crewView: true,
          crewShortlist: true,
          crewRequest: true,
          crewDownloadCV: true,
          fleetView: true,
          fleetManage: false,
          vesselView: true,
          vesselManage: false,
          assignmentView: true,
          assignmentCreate: false,
          assignmentEdit: false,
          assignmentExport: false,
          requestView: true,
          requestCreate: true,
          flightRequestView: true,
          flightRequestCreate: false,
          subClientView: false,
          subClientManage: false
        }
      }));
      
      // Add super client at the beginning of the list
      if (superClientData) {
        setSubClients([superClientData, ...subClientsWithPerms]);
      } else {
        setSubClients(subClientsWithPerms);
      }
    } catch (error) {
      console.error('Error fetching sub-clients:', error);
      if (error.response?.status === 403) {
        toast.error('Only super clients can manage sub-clients');
        navigate('/client/dashboard');
      } else {
        toast.error('Failed to fetch sub-clients');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate, user]);

  useEffect(() => {
    fetchSubClients();
  }, [fetchSubClients]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/client/sub-clients', createForm);
      toast.success('Sub-client created successfully');
      setShowCreateModal(false);
      setCreateForm({
        companyName: '',
        email: '',
        password: '',
        contactPerson: '',
        phone: '',
        address: '',
        industry: ''
      });
      fetchSubClients();
    } catch (error) {
      console.error('Error creating sub-client:', error);
      toast.error(error.response?.data?.message || 'Failed to create sub-client');
    }
  };

  const handleEdit = (subClient) => {
    setSelectedSubClient(subClient);
    setEditForm({
      companyName: subClient.companyName,
      email: subClient.email,
      contactPerson: subClient.contactPerson,
      phone: subClient.phone,
      address: subClient.address || '',
      industry: subClient.industry || '',
      isActive: subClient.isActive
    });
    setShowEditModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/client/sub-clients/${selectedSubClient._id}`, editForm);
      toast.success('Sub-client updated successfully');
      setShowEditModal(false);
      setSelectedSubClient(null);
      fetchSubClients();
    } catch (error) {
      console.error('Error updating sub-client:', error);
      toast.error(error.response?.data?.message || 'Failed to update sub-client');
    }
  };

  const handleDelete = async (subClientId) => {
    if (!window.confirm('Are you sure you want to delete this sub-client?')) {
      return;
    }
    try {
      await api.delete(`/client/sub-clients/${subClientId}`);
      toast.success('Sub-client deleted successfully');
      fetchSubClients();
    } catch (error) {
      console.error('Error deleting sub-client:', error);
      toast.error(error.response?.data?.message || 'Failed to delete sub-client');
    }
  };

  const handleStatusToggle = async (subClientId, currentStatus) => {
    try {
      await api.put(`/client/sub-clients/${subClientId}`, { isActive: !currentStatus });
      toast.success(`Sub-client ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
      fetchSubClients();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const handleOpenPermissions = (subClient) => {
    setSelectedSubClient(subClient);
    // Initialize permissions with existing values or defaults from schema
    const existingPerms = subClient.permissions || {};
    setPermissions({
      crewView: existingPerms.crewView !== undefined ? existingPerms.crewView : true,
      crewShortlist: existingPerms.crewShortlist !== undefined ? existingPerms.crewShortlist : true,
      crewRequest: existingPerms.crewRequest !== undefined ? existingPerms.crewRequest : true,
      crewDownloadCV: existingPerms.crewDownloadCV !== undefined ? existingPerms.crewDownloadCV : true,
      fleetView: existingPerms.fleetView !== undefined ? existingPerms.fleetView : true,
      fleetManage: existingPerms.fleetManage !== undefined ? existingPerms.fleetManage : false,
      vesselView: existingPerms.vesselView !== undefined ? existingPerms.vesselView : true,
      vesselManage: existingPerms.vesselManage !== undefined ? existingPerms.vesselManage : false,
      assignmentView: existingPerms.assignmentView !== undefined ? existingPerms.assignmentView : true,
      assignmentCreate: existingPerms.assignmentCreate !== undefined ? existingPerms.assignmentCreate : false,
      assignmentEdit: existingPerms.assignmentEdit !== undefined ? existingPerms.assignmentEdit : false,
      assignmentExport: existingPerms.assignmentExport !== undefined ? existingPerms.assignmentExport : false,
      requestView: existingPerms.requestView !== undefined ? existingPerms.requestView : true,
      requestCreate: existingPerms.requestCreate !== undefined ? existingPerms.requestCreate : true,
      flightRequestView: existingPerms.flightRequestView !== undefined ? existingPerms.flightRequestView : true,
      flightRequestCreate: existingPerms.flightRequestCreate !== undefined ? existingPerms.flightRequestCreate : false,
      subClientView: existingPerms.subClientView !== undefined ? existingPerms.subClientView : false,
      subClientManage: existingPerms.subClientManage !== undefined ? existingPerms.subClientManage : false
    });
    setShowPermissionsModal(true);
    // Hide sidebar when modal opens
    setSidebarOpen(false);
  };

  const handleUpdatePermissions = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/client/sub-clients/${selectedSubClient._id}/permissions`, { permissions });
      toast.success('Permissions updated successfully');
      setShowPermissionsModal(false);
      setSelectedSubClient(null);
      // Restore sidebar when modal closes
      setSidebarOpen(true);
      fetchSubClients();
    } catch (error) {
      console.error('Error updating permissions:', error);
      toast.error(error.response?.data?.message || 'Failed to update permissions');
    }
  };

  const filteredSubClients = subClients.filter(subClient => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      subClient.companyName?.toLowerCase().includes(searchLower) ||
      subClient.email?.toLowerCase().includes(searchLower) ||
      subClient.contactPerson?.toLowerCase().includes(searchLower) ||
      subClient.phone?.toLowerCase().includes(searchLower);
    
    const matchesStatus = !statusFilter || 
      (statusFilter === 'active' && subClient.isActive) ||
      (statusFilter === 'inactive' && !subClient.isActive);
    
    return matchesSearch && matchesStatus;
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const total = filteredSubClients.length;
  // Count sub-clients only (exclude super client from counts)
  const subClientsOnly = subClients.filter(c => !c.isSuperClient);
  const activeCount = subClientsOnly.filter(c => c.isActive).length;
  const inactiveCount = subClientsOnly.filter(c => !c.isActive).length;

  return (
    <div className="min-h-screen bg-gray-50 flex page-layout-stable">
      {!showPermissionsModal && (
        <ClientSidebar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          user={user} 
          logout={logout}
        />
      )}
      
      <div className={`flex-1 flex flex-col ${
        showPermissionsModal ? 'ml-0' : (sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0')
      } transition-all duration-300 overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center py-3">
              <div className="flex items-center">
                <img 
                  src="/Crewdex.png?v=1" 
                  alt="Crewdex Logo" 
                  className="h-8 w-8 sm:h-10 sm:w-10 bg-white"
                />
                <h1 className="text-lg sm:text-xl ml-2 sm:ml-3 font-bold text-gray-900">Sub-Clients Management</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 py-3 sm:py-4 overflow-x-hidden overflow-y-auto">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 overflow-x-hidden">
            {/* Stats Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
              <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1.5 bg-blue-100 rounded-lg">
                    <Building2 className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Total Sub-Clients</p>
                    <p className="text-xl font-bold text-gray-900">{total}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1.5 bg-green-100 rounded-lg">
                    <UserCheck className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Active</p>
                    <p className="text-xl font-bold text-gray-900">{activeCount}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1.5 bg-red-100 rounded-lg">
                    <UserX className="h-4 w-4 text-red-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Inactive</p>
                    <p className="text-xl font-bold text-gray-900">{inactiveCount}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters and Actions */}
            <div className="bg-white rounded-lg shadow mb-3">
              <div className="p-3">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0">
                  {/* Search */}
                  <div className="flex-1 max-w-md">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search by company name, email, contact person, or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                      />
                      {searchTerm && (
                        <button
                          onClick={() => setSearchTerm('')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Filters and Actions */}
                  <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base w-full sm:w-auto"
                    >
                      <option value="">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    
                    {/* Add Sub-Client Button */}
                    <button
                      onClick={() => setShowCreateModal(true)}
                      className="flex items-center justify-center px-3 sm:px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto"
                    >
                      <Plus className="h-4 w-4 sm:mr-2" />
                      <span className="hidden sm:inline">Add Sub-Client</span>
                      <span className="sm:hidden">Add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-Clients Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden stable-table">
              <div className="table-container overflow-x-auto overflow-y-visible" style={{ maxWidth: '100%' }}>
                <table className="client-table min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Company
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contact Person
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Industry
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Created
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {loading ? (
                      <>
                        {[...Array(5)].map((_, index) => (
                          <tr key={index} className="animate-pulse">
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="flex items-center">
                                <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gray-200 rounded-full"></div>
                                <div className="ml-2 sm:ml-4">
                                  <div className="h-3 sm:h-4 bg-gray-200 rounded w-24 sm:w-32 mb-2"></div>
                                  <div className="h-2 sm:h-3 bg-gray-200 rounded w-20 sm:w-24"></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-20 sm:w-24"></div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-24 sm:w-32"></div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-20 sm:w-24"></div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-20 sm:w-28"></div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="h-5 sm:h-6 bg-gray-200 rounded-full w-12 sm:w-16"></div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-16 sm:w-20"></div>
                            </td>
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="flex justify-end space-x-1 sm:space-x-2">
                                <div className="h-6 sm:h-8 bg-gray-200 rounded w-12 sm:w-16"></div>
                                <div className="h-6 sm:h-8 bg-gray-200 rounded w-12 sm:w-16"></div>
                                <div className="h-6 sm:h-8 bg-gray-200 rounded w-12 sm:w-16"></div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </>
                    ) : filteredSubClients.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="px-3 sm:px-4 lg:px-6 py-8 sm:py-12 text-center text-xs sm:text-sm text-gray-500">
                          <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p>No sub-clients found</p>
                          <p className="mt-2 text-gray-400">Create your first sub-client to get started</p>
                        </td>
                      </tr>
                    ) : (
                      filteredSubClients.map((subClient) => (
                        <tr key={subClient._id} className={`hover:bg-gray-50 ${subClient.isSuperClient ? 'bg-blue-50' : ''}`}>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                                <div className={`h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center ${
                                  subClient.isSuperClient ? 'bg-blue-100' : 'bg-primary-100'
                                }`}>
                                  <Building2 className={`h-4 w-4 sm:h-5 sm:w-5 ${
                                    subClient.isSuperClient ? 'text-blue-600' : 'text-primary-600'
                                  }`} />
                                </div>
                              </div>
                              <div className="ml-2 sm:ml-4">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs sm:text-sm font-medium text-gray-900">{subClient.companyName}</span>
                                  {subClient.isSuperClient && (
                                    <span className="px-2 py-0.5 text-xs font-semibold bg-blue-600 text-white rounded-full">
                                      Super Client
                                    </span>
                                  )}
                                </div>
                                {subClient.address && (
                                  <div className="text-xs sm:text-sm text-gray-500 truncate max-w-xs">{subClient.address}</div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{subClient.contactPerson}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{subClient.email}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{subClient.phone}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{subClient.industry || 'N/A'}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              subClient.isActive 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {subClient.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500">
                            {formatDate(subClient.createdAt)}
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-right text-xs sm:text-sm font-medium">
                            <div className="flex justify-end space-x-2">
                              {!subClient.isSuperClient && (
                                <>
                                  <button
                                    onClick={() => handleEdit(subClient)}
                                    className="text-primary-600 hover:text-primary-900"
                                    title="Edit"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleOpenPermissions(subClient)}
                                    className="text-blue-600 hover:text-blue-900"
                                    title="Manage Permissions"
                                  >
                                    <Shield className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleStatusToggle(subClient._id, subClient.isActive)}
                                    className={subClient.isActive ? "text-red-600 hover:text-red-900" : "text-green-600 hover:text-green-900"}
                                    title={subClient.isActive ? "Deactivate" : "Activate"}
                                  >
                                    {subClient.isActive ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                                  </button>
                                  <button
                                    onClick={() => handleDelete(subClient._id)}
                                    className="text-red-600 hover:text-red-900"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                              {subClient.isSuperClient && (
                                <span className="text-xs text-gray-500 italic">Current Account</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Create Sub-Client</h3>
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setCreateForm({
                      companyName: '',
                      email: '',
                      password: '',
                      contactPerson: '',
                      phone: '',
                      address: '',
                      industry: ''
                    });
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={createForm.companyName}
                      onChange={(e) => setCreateForm({ ...createForm, companyName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={createForm.email}
                      onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={createForm.password}
                        onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={createForm.contactPerson}
                      onChange={(e) => setCreateForm({ ...createForm, contactPerson: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      type="text"
                      required
                      value={createForm.phone}
                      onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Industry
                    </label>
                    <input
                      type="text"
                      value={createForm.industry}
                      onChange={(e) => setCreateForm({ ...createForm, industry: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={createForm.address}
                    onChange={(e) => setCreateForm({ ...createForm, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateModal(false);
                      setCreateForm({
                        companyName: '',
                        email: '',
                        password: '',
                        contactPerson: '',
                        phone: '',
                        address: '',
                        industry: ''
                      });
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedSubClient && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Edit Sub-Client</h3>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedSubClient(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form onSubmit={handleUpdate} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.companyName}
                      onChange={(e) => setEditForm({ ...editForm, companyName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.contactPerson}
                      onChange={(e) => setEditForm({ ...editForm, contactPerson: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Industry
                    </label>
                    <input
                      type="text"
                      value={editForm.industry}
                      onChange={(e) => setEditForm({ ...editForm, industry: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <label className="flex items-center gap-2 mt-2">
                      <input
                        type="checkbox"
                        checked={editForm.isActive}
                        onChange={(e) => setEditForm({ ...editForm, isActive: e.target.checked })}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">Active</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={editForm.address}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setSelectedSubClient(null);
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Permissions Modal */}
      {showPermissionsModal && selectedSubClient && (
        <div className="fixed inset-0 bg-black bg-opacity-60 overflow-y-auto h-full w-full z-[9999]" onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowPermissionsModal(false);
            setSelectedSubClient(null);
            setSidebarOpen(true);
          }
        }}>
          <div className="relative top-10 mx-auto p-5 border w-full max-w-3xl shadow-2xl rounded-lg bg-white max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-blue-600" />
                  <h3 className="text-lg font-medium text-gray-900">Manage Permissions</h3>
                </div>
                <button
                  onClick={() => {
                    setShowPermissionsModal(false);
                    setSelectedSubClient(null);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Company:</span> {selectedSubClient.companyName}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Email:</span> {selectedSubClient.email}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Contact Person:</span> {selectedSubClient.contactPerson}
                </p>
              </div>

              <form onSubmit={handleUpdatePermissions}>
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
                          checked={permissions.crewShortlist || false}
                          onChange={(e) => setPermissions({ ...permissions, crewShortlist: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Shortlist Crew</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.crewRequest || false}
                          onChange={(e) => setPermissions({ ...permissions, crewRequest: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Make Requests</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.crewDownloadCV || false}
                          onChange={(e) => setPermissions({ ...permissions, crewDownloadCV: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Download CV</span>
                      </label>
                    </div>
                  </div>

                  {/* Fleet Management */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Ship className="h-5 w-5 text-green-600" />
                      Fleet Management
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.fleetView || false}
                          onChange={(e) => setPermissions({ ...permissions, fleetView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Fleet</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.fleetManage || false}
                          onChange={(e) => setPermissions({ ...permissions, fleetManage: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Manage Fleet</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.vesselView || false}
                          onChange={(e) => setPermissions({ ...permissions, vesselView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Vessels</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.vesselManage || false}
                          onChange={(e) => setPermissions({ ...permissions, vesselManage: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Manage Vessels</span>
                      </label>
                    </div>
                  </div>

                  {/* Crew Assignments */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-600" />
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
                          checked={permissions.assignmentCreate || false}
                          onChange={(e) => setPermissions({ ...permissions, assignmentCreate: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Create Assignments</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.assignmentEdit || false}
                          onChange={(e) => setPermissions({ ...permissions, assignmentEdit: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Edit Assignments</span>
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

                  {/* Requests */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-orange-600" />
                      Requests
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
                          checked={permissions.requestCreate || false}
                          onChange={(e) => setPermissions({ ...permissions, requestCreate: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Create Requests</span>
                      </label>
                    </div>
                  </div>

                  {/* Flight Requests */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Plane className="h-5 w-5 text-indigo-600" />
                      Flight Requests
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.flightRequestView || false}
                          onChange={(e) => setPermissions({ ...permissions, flightRequestView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Flight Requests</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.flightRequestCreate || false}
                          onChange={(e) => setPermissions({ ...permissions, flightRequestCreate: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Create Flight Requests</span>
                      </label>
                    </div>
                  </div>

                  {/* Sub-Clients Management (Advanced) */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-red-600" />
                      Sub-Clients Management
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.subClientView || false}
                          onChange={(e) => setPermissions({ ...permissions, subClientView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Sub-Clients</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={permissions.subClientManage || false}
                          onChange={(e) => setPermissions({ ...permissions, subClientManage: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Manage Sub-Clients</span>
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Note: Only super clients can manage sub-clients</p>
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPermissionsModal(false);
                      setSelectedSubClient(null);
                      // Restore sidebar when modal closes
                      setSidebarOpen(true);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Update Permissions
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubClientManagement;
