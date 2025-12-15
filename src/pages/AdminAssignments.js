import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
import { 
  Users, 
  Search, 
  Filter,
  Download,
  RefreshCw,
  Anchor,
  ArrowRightLeft,
  Building,
  Ship,
  Calendar,
  MapPin,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
  Clock
} from 'lucide-react';

const AdminAssignmentsContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  
  const [assignments, setAssignments] = useState([]);
  const [clients, setClients] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(20);
  
  // Filters
  const [filters, setFilters] = useState({
    clientId: '',
    vesselId: '',
    status: '',
    assignmentType: ''
  });

  useEffect(() => {
    fetchClients();
    fetchVessels();
  }, []);

  useEffect(() => {
    fetchAssignments();
  }, [currentPage, filters]);

  const fetchClients = async () => {
    try {
      const response = await api.get('/admin/clients');
      setClients(response.data.clients || []);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const fetchVessels = async () => {
    try {
      const response = await api.get('/admin/vessels');
      setVessels(response.data.vessels || []);
    } catch (error) {
      console.error('Error fetching vessels:', error);
    }
  };

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: limit,
        ...filters
      });
      
      const response = await api.get(`/admin/assignments?${params}`);
      setAssignments(response.data.assignments || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      toast.error('Failed to load assignments');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleExport = async () => {
    try {
      // Filter out empty values
      const exportFilters = Object.keys(filters).reduce((acc, key) => {
        if (filters[key] && filters[key] !== '' && filters[key] !== 'undefined') {
          acc[key] = filters[key];
        }
        return acc;
      }, {});
      
      const params = new URLSearchParams(exportFilters);
      const response = await api.get(`/admin/assignments/export?${params}`, {
        responseType: 'blob',
        timeout: 60000
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `deployment_logs_${new Date().toISOString().split('T')[0]}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      toast.success('Export started successfully!');
    } catch (error) {
      console.error('Error exporting assignments:', error);
      if (error.response?.data) {
        // Try to get error message from response
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const errorData = JSON.parse(reader.result);
            toast.error(errorData.message || 'Failed to export assignments');
          } catch (e) {
            toast.error(error.response?.status === 500 ? 'Server error during export' : 'Failed to export assignments');
          }
        };
        if (error.response.data instanceof Blob) {
          reader.readAsText(error.response.data);
        } else {
          toast.error(error.response?.data?.message || 'Failed to export assignments');
        }
      } else {
        toast.error('Failed to export assignments. Please check your connection.');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Pending Joining':
        return 'bg-yellow-100 text-yellow-800';
      case 'Swapped':
        return 'bg-orange-100 text-orange-800';
      case 'On Leave':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAssignmentTypeColor = (type) => {
    return type === 'joining' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800';
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="admin-assignments-container min-h-screen bg-gray-50 flex page-layout-stable">
      {/* Sidebar */}
      <FixedSidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
        reminders={[]}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      } transition-all duration-300 overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 py-3">
              <div className="flex items-center">
                <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600 mr-2" />
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 break-words">Crew Assignments & Deployment Logs</h1>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <button
                  onClick={fetchAssignments}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Refresh"
                >
                  <RefreshCw className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
                </button>
                <button
                  onClick={handleExport}
                  className="px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Export Logs</span>
                  <span className="sm:hidden">Export</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 py-3 sm:py-4 overflow-x-hidden overflow-y-auto">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 overflow-x-hidden">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3">
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="p-1.5 bg-green-100 rounded-lg">
                    <Users className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Total Assignments</p>
                    <p className="text-xl font-bold text-gray-900">{total}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="p-1.5 bg-blue-100 rounded-lg">
                    <Anchor className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Active</p>
                    <p className="text-xl font-bold text-gray-900">
                      {assignments.filter(a => a.status === 'Active').length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="p-1.5 bg-orange-100 rounded-lg">
                    <ArrowRightLeft className="h-4 w-4 text-orange-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Swapped</p>
                    <p className="text-xl font-bold text-gray-900">
                      {assignments.filter(a => a.status === 'Swapped').length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="p-1.5 bg-yellow-100 rounded-lg">
                    <Clock className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Pending</p>
                    <p className="text-xl font-bold text-gray-900">
                      {assignments.filter(a => a.status === 'Pending Joining').length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-3 mb-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Filter by Client</label>
                  <select
                    value={filters.clientId}
                    onChange={(e) => handleFilterChange('clientId', e.target.value)}
                    className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                  >
                    <option value="">All Clients</option>
                    {clients.map(client => (
                      <option key={client._id} value={client._id}>{client.companyName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Filter by Vessel</label>
                  <select
                    value={filters.vesselId}
                    onChange={(e) => handleFilterChange('vesselId', e.target.value)}
                    className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                  >
                    <option value="">All Vessels</option>
                    {vessels.map(vessel => (
                      <option key={vessel._id} value={vessel._id}>{vessel.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
                  <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                  >
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Pending Joining">Pending Joining</option>
                    <option value="Swapped">Swapped</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Filter by Type</label>
                  <select
                    value={filters.assignmentType}
                    onChange={(e) => handleFilterChange('assignmentType', e.target.value)}
                    className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                  >
                    <option value="">All Types</option>
                    <option value="joining">Joining</option>
                    <option value="swap">Swap</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Assignments Table */}
            {loading ? (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading assignments...</p>
              </div>
            ) : assignments.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No assignments found</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div 
                  className="table-container overflow-x-auto overflow-y-auto border border-gray-200 rounded-lg"
                  style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#6B7280 #F3F4F6',
                    maxHeight: '500px'
                  }}
                >
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                      <tr>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crew</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vessel</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joining Date</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                        <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Previous Vessel</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {assignments.map((assignment) => (
                        <tr key={assignment._id} className="hover:bg-gray-50">
                          <td className="px-2 py-2 whitespace-nowrap">
                            <div>
                              <div className="text-xs sm:text-sm font-medium text-gray-900">{assignment.crew?.fullName || 'N/A'}</div>
                              <div className="text-xs sm:text-sm text-gray-500">{assignment.crew?.rank || 'N/A'}</div>
                            </div>
                          </td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <div>
                              <div className="text-xs sm:text-sm font-medium text-gray-900">{assignment.vessel?.name || 'N/A'}</div>
                              {assignment.vessel?.imo && (
                                <div className="text-xs text-gray-500">IMO: {assignment.vessel.imo}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{assignment.client?.companyName || 'N/A'}</div>
                          </td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getAssignmentTypeColor(assignment.assignmentType)}`}>
                              {assignment.assignmentType === 'joining' ? 'Joining' : 'Swap'}
                            </span>
                          </td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(assignment.status)}`}>
                              {assignment.status}
                            </span>
                          </td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{formatDate(assignment.joiningDate)}</div>
                          </td>
                          <td className="px-2 py-2">
                            <div className="text-xs sm:text-sm text-gray-900">
                              {assignment.joiningPort || assignment.joiningLocation || '-'}
                            </div>
                          </td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-500">
                              {assignment.previousVessel?.name || '-'}
                            </div>
                            {assignment.swapReason && (
                              <div className="text-xs text-gray-400 mt-1">Reason: {assignment.swapReason}</div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                    <div className="flex-1 flex justify-between sm:hidden">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-gray-700">
                          Showing <span className="font-medium">{(currentPage - 1) * limit + 1}</span> to{' '}
                          <span className="font-medium">{Math.min(currentPage * limit, total)}</span> of{' '}
                          <span className="font-medium">{total}</span> results
                        </p>
                      </div>
                      <div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                          <button
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                            Page {currentPage} of {totalPages}
                          </span>
                          <button
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </nav>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAssignmentsContent;

