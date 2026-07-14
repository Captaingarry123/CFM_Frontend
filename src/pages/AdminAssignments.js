import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import './AdminAssignments.css';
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
            src="/logo_dex.png?v=2" 
            alt="DexCentral Logo" 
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
            <div className="assignments-stats-grid">
              <div className="assignments-stats-card stats-emerald" onClick={() => handleFilterChange('status', '')}>
                <div className="assignments-stats-icon mb-4">
                  <Users className="h-5 w-5 text-emerald-600" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Total Assignments</div>
                <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{total}</div>
              </div>

              <div className="assignments-stats-card stats-blue" onClick={() => handleFilterChange('status', 'Active')}>
                <div className="assignments-stats-icon mb-4">
                  <Anchor className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Active</div>
                <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {assignments.filter(a => a.status === 'Active').length}
                </div>
              </div>

              <div className="assignments-stats-card stats-orange" onClick={() => handleFilterChange('status', 'Swapped')}>
                <div className="assignments-stats-icon mb-4">
                  <ArrowRightLeft className="h-5 w-5 text-orange-600" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Swapped</div>
                <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {assignments.filter(a => a.status === 'Swapped').length}
                </div>
              </div>

              <div className="assignments-stats-card stats-yellow" onClick={() => handleFilterChange('status', 'Pending Joining')}>
                <div className="assignments-stats-icon mb-4">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Pending</div>
                <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {assignments.filter(a => a.status === 'Pending Joining').length}
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="assignments-filter-bar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative">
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
                <div className="relative">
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
                <div className="relative">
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
                <div className="relative">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none z-10" />
                    <input
                      type="text"
                      placeholder="Search by client..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="premium-search-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Assignments Table - Using Common Table Component */}
            <div className="premium-assignments-table-container">
              <Table
                headerClassName="premium-table-header"
                rowClassName="premium-table-row"
                columns={[
                  {
                    key: 'crew',
                    label: 'Crew',
                    sortable: true,
                    render: (value, row) => {
                      const assignment = row;
                      if (!assignment) return <span>N/A</span>;
                      return (
                        <div className="py-2">
                          <div className="text-sm font-bold text-slate-900">{assignment.crew?.fullName || 'N/A'}</div>
                          <div className="text-xs font-semibold text-slate-500">{assignment.crew?.rank || 'N/A'}</div>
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
                        <div className="py-2">
                          <div className="text-sm font-semibold text-slate-700">{assignment.vessel?.name || 'N/A'}</div>
                          {assignment.vessel?.imo && (
                            <div className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">IMO: {assignment.vessel.imo}</div>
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
                      return <div className="text-sm font-medium text-slate-600">{assignment.client?.companyName || 'N/A'}</div>;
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
                        <span className={`premium-badge ${getAssignmentTypeColor(assignment.assignmentType)}`}>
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
                        <span className={`premium-badge ${getStatusColor(assignment.status)}`}>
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
                      return <div className="text-sm font-semibold text-slate-700">{formatDate(assignment.joiningDate)}</div>;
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
                        <div className="text-sm font-medium text-slate-600">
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
                        <div className="py-1">
                          <div className="text-sm text-slate-500 italic">
                            {assignment.previousVessel?.name || '-'}
                          </div>
                          {assignment.swapReason && (
                            <div className="text-[10px] font-medium text-amber-600 mt-0.5">Reason: {assignment.swapReason}</div>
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
            </div>
    </PageLayout>
  );
};

export default AdminAssignmentsContent;

