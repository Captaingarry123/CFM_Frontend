import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, AddModal, Input } from '../components/common';
import { 
  Users, 
  Search, 
  Filter,
  Download,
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
  ChevronDown,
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
    assignmentType: '',
    search: ''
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
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 break-words">Crew Assignments & Deployment Logs</h1>
          <div className="ml-auto flex items-center space-x-2 sm:space-x-3">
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
      }
      className="admin-assignments-container page-layout-stable"
    >
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
              <Card className="relative h-[88px] overflow-hidden border-0 bg-gradient-to-br from-white via-emerald-50/40 to-green-100/80 shadow-sm ring-1 ring-green-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-green-200/40 blur-2xl" />
                <div className="relative flex h-full items-center">
                  <div className="flex items-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-green-100">
                      <Users className="h-3.5 w-3.5 text-green-600" />
                    </div>
                    <div className="ml-2 min-w-0">
                      <p className="text-sm font-semibold leading-tight text-slate-700">Total Assignments</p>
                      <p className="text-lg font-bold leading-tight text-slate-900">{total}</p>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="relative h-[88px] overflow-hidden border-0 bg-gradient-to-br from-white via-blue-50/40 to-blue-100/80 shadow-sm ring-1 ring-blue-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-blue-200/40 blur-2xl" />
                <div className="relative flex h-full items-center">
                  <div className="flex items-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-blue-100">
                      <Anchor className="h-3.5 w-3.5 text-blue-600" />
                    </div>
                    <div className="ml-2 min-w-0">
                      <p className="text-sm font-semibold leading-tight text-slate-700">Active</p>
                      <p className="text-lg font-bold leading-tight text-slate-900">
                        {assignments.filter(a => a.status === 'Active').length}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="relative h-[88px] overflow-hidden border-0 bg-gradient-to-br from-white via-orange-50/40 to-amber-100/80 shadow-sm ring-1 ring-orange-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-orange-200/40 blur-2xl" />
                <div className="relative flex h-full items-center">
                  <div className="flex items-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-orange-100">
                      <ArrowRightLeft className="h-3.5 w-3.5 text-orange-600" />
                    </div>
                    <div className="ml-2 min-w-0">
                      <p className="text-sm font-semibold leading-tight text-slate-700">Swapped</p>
                      <p className="text-lg font-bold leading-tight text-slate-900">
                        {assignments.filter(a => a.status === 'Swapped').length}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="relative h-[88px] overflow-hidden border-0 bg-gradient-to-br from-white via-yellow-50/40 to-amber-100/80 shadow-sm ring-1 ring-yellow-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-yellow-200/40 blur-2xl" />
                <div className="relative flex h-full items-center">
                  <div className="flex items-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-yellow-100">
                      <Clock className="h-3.5 w-3.5 text-yellow-600" />
                    </div>
                    <div className="ml-2 min-w-0">
                      <p className="text-sm font-semibold leading-tight text-slate-700">Pending</p>
                      <p className="text-lg font-bold leading-tight text-slate-900">
                        {assignments.filter(a => a.status === 'Pending Joining').length}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Filters */}
            <div className="mb-3 rounded-2xl border border-slate-200/70 bg-white/95 p-3 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <Dropdown
                      value={filters.vesselId}
                    onChange={(value) => handleFilterChange('vesselId', value)}
                    placeholder="All Vessels"
                    options={[
                      { label: 'All Vessels', value: '' },
                      ...vessels.map(vessel => ({
                        label: vessel.name,
                        value: vessel._id
                      }))
                    ]}
                    className="w-full"
                  />
                </div>
                <div>
                  <Dropdown
                      value={filters.status}
                    onChange={(value) => handleFilterChange('status', value)}
                    placeholder="All Status"
                    options={[
                      { label: 'All Status', value: '' },
                      { label: 'Active', value: 'Active' },
                      { label: 'Pending Joining', value: 'Pending Joining' },
                      { label: 'Swapped', value: 'Swapped' },
                      { label: 'On Leave', value: 'On Leave' },
                      { label: 'Completed', value: 'Completed' }
                    ]}
                    className="w-full"
                  />
                </div>
                <div>
                  <Dropdown
                      value={filters.assignmentType}
                    onChange={(value) => handleFilterChange('assignmentType', value)}
                    placeholder="All Types"
                    options={[
                      { label: 'All Types', value: '' },
                      { label: 'Joining', value: 'joining' },
                      { label: 'Swap', value: 'swap' }
                    ]}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
                    <input
                      type="text"
                      placeholder="Search by client..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50/60 py-2.5 pl-10 pr-3 text-sm outline-none transition-all duration-200 hover:border-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Assignments Table - Using Common Table Component */}
            <Card>
              <Table
                columns={[
                  {
                    key: 'crew',
                    label: 'Crew',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-gray-900">{assignment.crew?.fullName || 'N/A'}</div>
                          <div className="text-xs sm:text-sm text-gray-500">{assignment.crew?.rank || 'N/A'}</div>
                        </div>
                      );
                    }
                  },
                  {
                    key: 'vessel',
                    label: 'Vessel',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-gray-900">{assignment.vessel?.name || 'N/A'}</div>
                          {assignment.vessel?.imo && (
                            <div className="text-xs text-gray-500">IMO: {assignment.vessel.imo}</div>
                          )}
                        </div>
                      );
                    }
                  },
                  {
                    key: 'client',
                    label: 'Client',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return <div className="text-xs sm:text-sm text-gray-900">{assignment.client?.companyName || 'N/A'}</div>;
                    }
                  },
                  {
                    key: 'assignmentType',
                    label: 'Type',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getAssignmentTypeColor(assignment.assignmentType)}`}>
                          {assignment.assignmentType === 'joining' ? 'Joining' : 'Swap'}
                        </span>
                      );
                    }
                  },
                  {
                    key: 'status',
                    label: 'Status',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(assignment.status)}`}>
                          {assignment.status}
                        </span>
                      );
                    }
                  },
                  {
                    key: 'joiningDate',
                    label: 'Joining Date',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return <div className="text-xs sm:text-sm text-gray-900">{formatDate(assignment.joiningDate)}</div>;
                    }
                  },
                  {
                    key: 'location',
                    label: 'Location',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <div className="text-xs sm:text-sm text-gray-900">
                          {assignment.joiningPort || assignment.joiningLocation || '-'}
                        </div>
                      );
                    }
                  },
                  {
                    key: 'previousVessel',
                    label: 'Previous Vessel',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <div>
                          <div className="text-xs sm:text-sm text-gray-500">
                            {assignment.previousVessel?.name || '-'}
                          </div>
                          {assignment.swapReason && (
                            <div className="text-xs text-gray-400 mt-1">Reason: {assignment.swapReason}</div>
                          )}
                        </div>
                      );
                    }
                  }
                ]}
                data={assignments || []}
                emptyMessage="No assignments found"
                loading={loading}
                footer={
                  totalPages > 1 ? (
                    <TableFooter
                      currentPage={currentPage}
                      totalPages={totalPages}
                      total={total}
                      onPageChange={(page) => setCurrentPage(page)}
                      itemsPerPage={limit}
                    />
                  ) : null
                }
              />
            </Card>
    </PageLayout>
  );
};

export default AdminAssignmentsContent;

