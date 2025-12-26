import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, getFullApiUrl } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, Input, AddModal, ViewModal } from '../components/common';
import { 
  Plane, 
  Search, 
  Eye, 
  Check, 
  X, 
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Filter,
  Clock,
  AlertCircle,
  Plus,
  MapPin,
  User,
  FileText,
  CheckCircle,
  Edit,
  Building,
  Upload,
  Download,
  FileSpreadsheet,
  ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';

const FlightRequestsList = () => {
  const { user, logout, userType } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showUploadTicketModal, setShowUploadTicketModal] = useState(false);
  const [ticketFile, setTicketFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingTicket, setIsUploadingTicket] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);
  const [statusForm, setStatusForm] = useState({
    status: '',
    adminNotes: ''
  });
  
  const { register, handleSubmit, formState: { errors }, watch, reset, control } = useForm({
    mode: 'onChange',
    defaultValues: {
      crewName: '',
      passportNumber: '',
      passportExpiryDate: '',
      departureFrom: '',
      destinationTo: '',
      departureDate: '',
      fareType: 'seafarer',
      additionalNotes: ''
    }
  });
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  
  // Filters
  const [filters, setFilters] = useState({
    search: '',
    status: searchParams.get('status') || ''
  });
  
  // Check if user is admin (including super_admin and moderator)
  const isAdmin = userType === 'admin' || user?.role === 'admin' || user?.role === 'super_admin' || user?.role === 'moderator';
  const SidebarComponent = isAdmin ? FixedSidebar : ClientSidebar;

  const STATUS_OPTIONS = [
    { value: 'pending', label: 'Pending', color: 'yellow' },
    { value: 'approved', label: 'Approved', color: 'green' },
    { value: 'rejected', label: 'Rejected', color: 'red' },
    { value: 'booked', label: 'Booked', color: 'blue' },
    { value: 'completed', label: 'Completed', color: 'gray' }
  ];

  useEffect(() => {
    fetchRequests();
  }, [currentPage, filters]);

  // Reset form when create modal opens or pre-fill from sessionStorage
  useEffect(() => {
    if (showCreateModal) {
      // Check if there's crew data from sign-off
      const crewDataStr = sessionStorage.getItem('flightRequestCrewData');
      if (crewDataStr) {
        try {
          const crewData = JSON.parse(crewDataStr);
          reset({
            crewName: crewData.crewName || '',
            passportNumber: crewData.passportNumber || '',
            passportExpiryDate: crewData.passportExpiryDate ? new Date(crewData.passportExpiryDate).toISOString().split('T')[0] : '',
            departureFrom: '',
            destinationTo: '',
            departureDate: '',
            fareType: 'seafarer',
            additionalNotes: '',
            crewId: crewData.crewId || '',
            crewAssignment: crewData.crewAssignment || ''
          });
          // Clear sessionStorage after using it
          sessionStorage.removeItem('flightRequestCrewData');
        } catch (error) {
          console.error('Error parsing crew data:', error);
          reset({
            crewName: '',
            passportNumber: '',
            passportExpiryDate: '',
            departureFrom: '',
            destinationTo: '',
            departureDate: '',
            fareType: 'seafarer',
            additionalNotes: ''
          });
        }
      } else {
        reset({
          crewName: '',
          passportNumber: '',
          passportExpiryDate: '',
          departureFrom: '',
          destinationTo: '',
          departureDate: '',
          fareType: 'seafarer',
          additionalNotes: ''
        });
      }
    }
  }, [showCreateModal, reset]);

  // Check URL params for create action
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('action') === 'create') {
      setShowCreateModal(true);
      // Clean URL
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      
      if (!user) {
        setLoading(false);
        return;
      }
      
      const params = new URLSearchParams({
        page: currentPage,
        limit: limit,
        ...filters
      });
      
      const endpoint = isAdmin ? '/flight-requests' : '/flight-requests/my-requests';
      const response = await api.get(`${endpoint}?${params}`);
      
      setRequests(response.data.requests || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Fetch flight requests error:', error);
      // Check if it's a permission error
      if (error.response?.status === 403) {
        toast.error('You do not have permission to view flight requests');
        // Navigate back to dashboard instead of login
        if (isAdmin) {
          navigate('/admin/dashboard');
        } else {
          navigate('/client/dashboard');
        }
      } else {
        toast.error('Failed to load flight requests');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleExportExcel = async () => {
    try {
      // Fetch all data (not just current page) with current filters
      const params = new URLSearchParams({
        limit: 10000, // Large limit to get all records
        ...filters
      });
      
      const endpoint = isAdmin ? '/flight-requests' : '/flight-requests/my-requests';
      const response = await api.get(`${endpoint}?${params}`);
      const allRequests = response.data.requests || [];
      
      // Prepare CSV data
      const headers = isAdmin 
        ? ['Crew Name', 'Passport Number', 'Passport Expiry', 'Departure From', 'Destination To', 'Departure Date', 'Fare Type', 'Requested By', 'Status', 'Requested Date', 'Additional Notes', 'Admin Notes']
        : ['Crew Name', 'Passport Number', 'Passport Expiry', 'Departure From', 'Destination To', 'Departure Date', 'Fare Type', 'Status', 'Requested Date', 'Additional Notes', 'Admin Notes'];
      
      const rows = allRequests.map(request => {
        const baseRow = [
          request.crewName || '',
          request.passportNumber || '',
          request.passportExpiryDate ? formatDate(request.passportExpiryDate) : '',
          request.departureFrom || '',
          request.destinationTo || '',
          request.departureDate ? formatDate(request.departureDate) : '',
          request.fareType === 'seafarer' ? 'Seafarer' : 'Standard',
        ];
        
        if (isAdmin) {
          baseRow.push(
            request.requestedByName || request.requestedBy?.name || request.requestedBy?.fullName || request.requestedBy?.companyName || request.requestedBy?.email || '',
            request.status || ''
          );
        } else {
          baseRow.push(request.status || '');
        }
        
        baseRow.push(
          request.createdAt ? formatDate(request.createdAt) : '',
          request.additionalNotes || '',
          request.adminNotes || ''
        );
        
        return baseRow;
      });
      
      // Convert to CSV
      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => {
          // Escape commas and quotes in cell values
          const cellValue = String(cell || '').replace(/"/g, '""');
          return `"${cellValue}"`;
        }).join(','))
      ].join('\n');
      
      // Add BOM for Excel UTF-8 support
      const BOM = '\uFEFF';
      const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `flight_requests_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Flight requests exported successfully');
    } catch (error) {
      console.error('Error exporting flight requests:', error);
      toast.error(error.response?.data?.message || 'Failed to export flight requests');
    }
  };

  const handleViewDetails = async (id) => {
    try {
      const response = await api.get(`/flight-requests/${id}`);
      setSelectedRequest(response.data);
      setShowDetailModal(true);
    } catch (error) {
      console.error('Get flight request error:', error);
      toast.error('Failed to load flight request details');
    }
  };

  const handleUpdateStatus = (request) => {
    setSelectedRequest(request);
    setStatusForm({
      status: request.status || 'pending',
      adminNotes: request.adminNotes || ''
    });
    setShowStatusModal(true);
  };

  const handleSubmitStatusUpdate = async () => {
    try {
      await api.patch(`/flight-requests/${selectedRequest._id}/status`, statusForm);
      toast.success('Flight request status updated successfully');
      setShowStatusModal(false);
      setShowDetailModal(false);
      fetchRequests();
    } catch (error) {
      console.error('Update status error:', error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const handleUploadTicket = (request) => {
    setSelectedRequest(request);
    setTicketFile(null);
    setShowUploadTicketModal(true);
  };

  const handleSubmitTicketUpload = async () => {
    if (!ticketFile) {
      toast.error('Please select a ticket file');
      return;
    }

    try {
      setIsUploadingTicket(true);
      const formData = new FormData();
      formData.append('ticket', ticketFile);

      await api.post(`/flight-requests/${selectedRequest._id}/upload-ticket`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success('Ticket uploaded successfully');
      setShowUploadTicketModal(false);
      setTicketFile(null);
      setShowDetailModal(false);
      fetchRequests();
    } catch (error) {
      console.error('Upload ticket error:', error);
      toast.error(error.response?.data?.message || 'Failed to upload ticket');
    } finally {
      setIsUploadingTicket(false);
    }
  };

  const handleViewTicket = async (requestId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication required. Please login again.');
        return;
      }
      
      const url = `${getFullApiUrl(`/flight-requests/${requestId}/ticket`)}?token=${token}`;
      window.open(url, '_blank');
    } catch (error) {
      console.error('Error viewing ticket:', error);
      toast.error('Failed to open ticket');
    }
  };

  const handleDownloadTicket = async (requestId, ticketName) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication required. Please login again.');
        return;
      }
      
      const url = `${getFullApiUrl(`/flight-requests/${requestId}/ticket`)}?token=${token}&download=true`;
      window.open(url, '_blank');
    } catch (error) {
      console.error('Error downloading ticket:', error);
      toast.error('Failed to download ticket');
    }
  };

  const handleEdit = (request) => {
    setEditingRequest(request);
    // Pre-fill form with existing data
    reset({
      crewName: request.crewName || '',
      passportNumber: request.passportNumber || '',
      passportExpiryDate: request.passportExpiryDate ? new Date(request.passportExpiryDate).toISOString().split('T')[0] : '',
      departureFrom: request.departureFrom || '',
      destinationTo: request.destinationTo || '',
      departureDate: request.departureDate ? new Date(request.departureDate).toISOString().split('T')[0] : '',
      fareType: request.fareType || 'seafarer',
      additionalNotes: request.additionalNotes || ''
    });
    setShowEditModal(true);
  };

  const handleUpdateFlightRequest = async (data) => {
    try {
      setIsSubmitting(true);
      await api.put(`/flight-requests/${editingRequest._id}`, data);
      toast.success('Flight request updated successfully');
      setShowEditModal(false);
      setEditingRequest(null);
      reset();
      fetchRequests();
    } catch (error) {
      console.error('Update flight request error:', error);
      toast.error(error.response?.data?.message || 'Failed to update flight request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusOption = STATUS_OPTIONS.find(s => s.value === status) || STATUS_OPTIONS[0];
    const colorClasses = {
      yellow: 'bg-yellow-100 text-yellow-800',
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800',
      orange: 'bg-orange-100 text-orange-800',
      blue: 'bg-blue-100 text-blue-800',
      gray: 'bg-gray-100 text-gray-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[statusOption.color]}`}>
        {statusOption.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Table columns definition
  const flightRequestColumns = [
    {
      key: 'crewName',
      label: 'Crew Name',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="ml-2">
            <div className="text-sm font-medium text-gray-900">{value || 'N/A'}</div>
          </div>
        </div>
      )
    },
    {
      key: 'passportNumber',
      label: 'Passport',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="text-sm text-gray-900">{value || 'N/A'}</div>
          <div className="text-sm text-gray-500">
            Exp: {row.passportExpiryDate ? formatDate(row.passportExpiryDate) : 'N/A'}
          </div>
        </div>
      )
    },
    {
      key: 'departureFrom',
      label: 'Route',
      sortable: false,
      render: (value, row) => (
        <div className="text-sm text-gray-900">
          <div className="flex items-center">
            <MapPin className="h-3 w-3 mr-1 text-gray-400" />
            {row.departureFrom || 'N/A'}
          </div>
          <div className="flex items-center mt-1">
            <MapPin className="h-3 w-3 mr-1 text-gray-400" />
            {row.destinationTo || 'N/A'}
          </div>
        </div>
      )
    },
    {
      key: 'departureDate',
      label: 'Departure Date',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-900">
          {value ? formatDate(value) : 'N/A'}
        </span>
      )
    },
    {
      key: 'fareType',
      label: 'Fare Type',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-900 capitalize">
          {value === 'seafarer' ? 'Seafarer' : 'Standard'}
        </span>
      )
    },
    ...(isAdmin ? [{
      key: 'requestedBy',
      label: 'Requested By',
      sortable: false,
      render: (value, row) => (
        <div className="flex items-center">
          <Building className="h-4 w-4 text-gray-400 mr-2" />
          <div>
            <div className="text-sm text-gray-900">
              {row.requestedByName || row.requestedBy?.name || row.requestedBy?.fullName || row.requestedBy?.companyName || row.requestedBy?.email || 'N/A'}
            </div>
            <div className="text-xs text-gray-500">
              {row.requestedByModel === 'Client' ? 'Client' : 'Admin'}
            </div>
          </div>
        </div>
      )
    }] : []),
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => getStatusBadge(value)
    },
    {
      key: 'createdAt',
      label: 'Requested',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-500">
          {value ? formatDate(value) : 'N/A'}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      align: 'right',
      render: (value, row) => (
        <div className="flex items-center justify-end space-x-2">
          <button
            onClick={() => handleViewDetails(row._id)}
            className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </button>
          {/* Edit button for clients (only for their own requests with pending/approved status) */}
          {!isAdmin && ['pending', 'approved'].includes(row.status) && (
            <button
              onClick={() => handleEdit(row)}
              className="text-orange-600 hover:text-orange-900 p-1 rounded hover:bg-orange-50"
              title="Edit Request"
            >
              <Edit className="h-4 w-4" />
            </button>
          )}
          {/* Status update button for admins */}
          {isAdmin && (
            <button
              onClick={() => handleUpdateStatus(row)}
              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
              title="Update Status"
            >
              <CheckCircle className="h-4 w-4" />
            </button>
          )}
          {/* Upload ticket button for admin (when status is approved) */}
          {isAdmin && ['approved'].includes(row.status) && !row.ticket?.url && (
            <button
              onClick={() => handleUploadTicket(row)}
              className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50"
              title="Upload Ticket"
            >
              <Upload className="h-4 w-4" />
            </button>
          )}
          {/* View/Download ticket buttons (for admin when ticket exists, or for client) */}
          {row.ticket?.url && (
            <>
              <button
                onClick={() => handleViewTicket(row._id)}
                className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50"
                title="View Ticket"
              >
                <FileText className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDownloadTicket(row._id, row.ticket.name)}
                className="text-teal-600 hover:text-teal-900 p-1 rounded hover:bg-teal-50"
                title="Download Ticket"
              >
                <Download className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      )
    }
  ];

  const onSubmitFlightRequest = async (data) => {
    try {
      setIsSubmitting(true);
      // Include crewId and crewAssignment if available
      const requestData = {
        ...data,
        crewId: data.crewId || undefined,
        crewAssignment: data.crewAssignment || undefined
      };
      const response = await api.post('/flight-requests', requestData);
      toast.success('Flight request submitted successfully!');
      setShowCreateModal(false);
      // Reset form with default values
      reset({
        crewName: '',
        passportNumber: '',
        passportExpiryDate: '',
        departureFrom: '',
        destinationTo: '',
        departureDate: '',
        fareType: 'seafarer',
        additionalNotes: '',
        crewId: '',
        crewAssignment: ''
      });
      fetchRequests();
    } catch (error) {
      console.error('Flight request error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit flight request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fareType = watch('fareType');

  return (
    <PageLayout
      sidebarComponent={SidebarComponent}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center justify-between w-full py-3">
          <div className="flex items-center flex-1 min-w-0">
            <img 
              src="/Crewdex.png?v=1" 
              alt="Crewdex Logo" 
              className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3 flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 truncate">
                Flight Requests
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
                Manage crew flight booking requests
              </p>
            </div>
          </div>
          {!isAdmin && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center justify-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 text-white rounded-lg transition-colors shadow-sm flex-shrink-0 ml-2 sm:ml-4"
              style={{ backgroundColor: '#00AADB' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0088AF'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00AADB'}
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Flight Request</span>
              <span className="sm:hidden">Add</span>
            </button>
          )}
        </div>
      }
    >
            {/* Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 mb-3">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1 bg-blue-100 rounded-lg">
                    <Plane className="h-3 w-3 text-blue-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-xs font-medium text-gray-600">Total Requests</p>
                    <p className="text-lg font-semibold text-gray-900">{total}</p>
                  </div>
                </div>
              </Card>
              {STATUS_OPTIONS.map(status => {
                const count = requests?.filter(r => r.status === status.value).length || 0;
                const colorClasses = {
                  yellow: 'bg-yellow-100 text-yellow-600',
                  green: 'bg-green-100 text-green-600',
                  red: 'bg-red-100 text-red-600',
                  orange: 'bg-orange-100 text-orange-600',
                  blue: 'bg-blue-100 text-blue-600',
                  gray: 'bg-gray-100 text-gray-600'
                };
                return (
                  <Card key={status.value} className="hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-center">
                      <div className={`p-1 rounded-lg ${colorClasses[status.color]}`}>
                        {status.value === 'pending' && <Clock className="h-3 w-3" />}
                        {status.value === 'approved' && <Check className="h-3 w-3" />}
                        {status.value === 'rejected' && <X className="h-3 w-3" />}
                        {status.value === 'booked' && <Plane className="h-3 w-3" />}
                        {status.value === 'completed' && <Check className="h-3 w-3" />}
                      </div>
                      <div className="ml-2">
                        <p className="text-xs font-medium text-gray-600">{status.label}</p>
                        <p className="text-lg font-semibold text-gray-900">{count}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Filters */}
            <Card className="mb-3" padding={false}>
              <div className="p-3">
                {/* Search and Filters - Single Row */}
                <div className="flex flex-wrap gap-2 items-center">
                  {/* Status Filter */}
                  <div className="w-full sm:w-auto min-w-[150px]">
                    <Dropdown
                      value={filters.status}
                      onChange={(value) => handleFilterChange('status', value)}
                      placeholder="All Status"
                      options={[
                        { label: 'All Status', value: '' },
                        ...STATUS_OPTIONS.map(status => ({
                          label: status.label,
                          value: status.value
                        }))
                      ]}
                      className="w-full"
                    />
                  </div>

                  {/* Search */}
                  <div className="relative min-w-[200px] flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by crew name, passport..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Requests Table */}
            <Card 
              className="flight-requests-card"
              header={
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {isAdmin ? 'All Flight Requests' : 'My Flight Requests'}
                  </h3>
                  <button
                    onClick={handleExportExcel}
                    className="flex items-center px-4 py-2 text-sky-600 bg-sky-50 rounded-lg hover:bg-sky-100 text-sm transition-colors"
                  >
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    <span className="hidden sm:inline">Export Excel</span>
                    <span className="sm:hidden">Excel</span>
                  </button>
                </div>
              }
            >
              {loading ? (
                <div className="flex justify-center">
                  <Loading message="Loading flight requests..." />
                </div>
              ) : (
                <div className="flight-requests-table-wrapper max-h-96">
                  <Table
                    columns={flightRequestColumns}
                    data={requests}
                    emptyMessage={
                      <div className="flex flex-col items-center py-8">
                        <AlertCircle className="h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm font-medium text-gray-900 mb-1">No flight requests found</p>
                        <p className="text-xs text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
                        {!isAdmin && (
                          <button
                            onClick={() => setShowCreateModal(true)}
                            className="flex items-center space-x-2 px-4 py-2 text-white rounded-lg transition-colors"
                            style={{ backgroundColor: '#00AADB' }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0088AF'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00AADB'}
                          >
                            <Plus className="h-4 w-4" />
                            <span>Add Flight Request</span>
                          </button>
                        )}
                      </div>
                    }
                  />
                </div>
              )}
            </Card>

            {/* Pagination - Using TableFooter Component */}
            {totalPages > 1 && (
              <div className="mt-3">
                <TableFooter
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={total}
                  itemsPerPage={limit}
                  onPageChange={setCurrentPage}
                  itemsPerPageOptions={[10, 20, 50, 100]}
                />
              </div>
            )}

      {/* Detail Modal - Using ViewModal */}
      <ViewModal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title="Flight Request Details"
        size="xl"
        className="flight-request-view-modal"
        footer={
          <div className="flex justify-between items-center w-full">
            <div>
              {/* Upload ticket button for admin */}
              {isAdmin && selectedRequest && ['approved', 'booking_under_processing'].includes(selectedRequest.status) && !selectedRequest.ticket?.url && (
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    handleUploadTicket(selectedRequest);
                  }}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Upload className="h-4 w-4" />
                  <span>Upload Ticket</span>
                </button>
              )}
            </div>
            <button
              onClick={() => setShowDetailModal(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        }
      >
        {selectedRequest && (
          <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Crew Name</label>
                  <p className="text-sm text-gray-900">{selectedRequest.crewName}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Passport Number</label>
                  <p className="text-sm text-gray-900">{selectedRequest.passportNumber}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Passport Expiry</label>
                  <p className="text-sm text-gray-900">{formatDate(selectedRequest.passportExpiryDate)}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Departure From</label>
                  <p className="text-sm text-gray-900">{selectedRequest.departureFrom}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Destination To</label>
                  <p className="text-sm text-gray-900">{selectedRequest.destinationTo}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Departure Date</label>
                  <p className="text-sm text-gray-900">{formatDate(selectedRequest.departureDate)}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Fare Type</label>
                  <p className="text-sm text-gray-900 capitalize">{selectedRequest.fareType}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedRequest.status)}</div>
                </div>
              </div>
              {selectedRequest.additionalNotes && (
                <div>
                  <label className="text-xs font-medium text-gray-500">Additional Notes</label>
                  <p className="text-sm text-gray-900 mt-1">{selectedRequest.additionalNotes}</p>
                </div>
              )}
              {selectedRequest.adminNotes && (
                <div>
                  <label className="text-xs font-medium text-gray-500">Admin Notes</label>
                  <p className="text-sm text-gray-900 mt-1">{selectedRequest.adminNotes}</p>
                </div>
              )}
              {/* Ticket Information */}
              {selectedRequest.ticket?.url ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-xs font-medium text-green-700">Ticket Uploaded</label>
                      <p className="text-sm text-green-900 mt-1">{selectedRequest.ticket.name}</p>
                      <p className="text-xs text-green-600 mt-1">
                        Uploaded: {selectedRequest.ticket.uploadedAt ? formatDate(selectedRequest.ticket.uploadedAt) : 'N/A'}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewTicket(selectedRequest._id)}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-lg hover:bg-indigo-700"
                      >
                        <FileText className="h-3 w-3" />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => handleDownloadTicket(selectedRequest._id, selectedRequest.ticket.name)}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-teal-600 text-white text-xs rounded-lg hover:bg-teal-700"
                      >
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                isAdmin && ['approved'].includes(selectedRequest.status) && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">No ticket uploaded yet</p>
                  </div>
                )
              )}
          </div>
        )}
      </ViewModal>

      {/* Status Update Modal (Admin Only) */}
      {showStatusModal && selectedRequest && isAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Update Flight Request Status</h3>
              <button
                onClick={() => setShowStatusModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <Dropdown
                  label="Status *"
                  value={statusForm.status}
                  onChange={(value) => setStatusForm(prev => ({ ...prev, status: value }))}
                  placeholder="Select status"
                  options={STATUS_OPTIONS.map(status => ({
                    label: status.label,
                    value: status.value
                  }))}
                  required
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notes</label>
                <textarea
                  value={statusForm.adminNotes}
                  onChange={(e) => setStatusForm(prev => ({ ...prev, adminNotes: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  placeholder="Add admin notes or comments..."
                />
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500 mb-1">Request Details:</p>
                <p className="text-sm text-gray-700">Crew: {selectedRequest.crewName}</p>
                <p className="text-sm text-gray-700">Route: {selectedRequest.departureFrom} → {selectedRequest.destinationTo}</p>
                <p className="text-sm text-gray-700">Departure: {formatDate(selectedRequest.departureDate)}</p>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowStatusModal(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitStatusUpdate}
                className="px-4 py-2 text-white rounded-lg flex items-center space-x-2 transition-colors"
                style={{ backgroundColor: '#00AADB' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0088AF'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00AADB'}
              >
                <CheckCircle className="h-4 w-4" />
                <span>Update Status</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Flight Request Modal - Using AddModal */}
      <AddModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          reset({
            crewName: '',
            passportNumber: '',
            passportExpiryDate: '',
            departureFrom: '',
            destinationTo: '',
            departureDate: '',
            fareType: 'seafarer',
            additionalNotes: ''
          });
        }}
        onSave={() => {
          handleSubmit(onSubmitFlightRequest)();
        }}
        title="Add Flight Request"
        size="xl"
        saveLabel={isSubmitting ? 'Submitting...' : 'Submit Request'}
        saveDisabled={isSubmitting}
        saveIcon={isSubmitting ? null : <CheckCircle className="h-4 w-4" />}
        className="flight-request-add-modal"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                setShowCreateModal(false);
                reset({
                  crewName: '',
                  passportNumber: '',
                  passportExpiryDate: '',
                  departureFrom: '',
                  destinationTo: '',
                  departureDate: '',
                  fareType: 'seafarer',
                  additionalNotes: ''
                });
              }}
              className="modal-button modal-button-cancel"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                handleSubmit(onSubmitFlightRequest)();
              }}
              disabled={isSubmitting}
              className={`modal-button modal-button-primary ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Submit Request
                </>
              )}
            </button>
            <button
              onClick={() => {
                window.open('https://crewdex.com.au/', '_blank');
              }}
              className="modal-button flex items-center gap-2"
              style={{
                backgroundColor: '#4b5563',
                color: 'white'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#374151';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#4b5563';
              }}
            >
              <Plane className="h-4 w-4" />
              Book your flight
            </button>
          </div>
        }
      >
        <form onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(onSubmitFlightRequest)();
        }}>
          <div>
                <div className="space-y-4">
                  {/* Row 1: Crew Name | Passport Number */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Crew Name *</label>
                      <input
                        type="text"
                        {...register('crewName', { required: 'Crew name is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter crew member name"
                      />
                      {errors.crewName && (
                        <p className="text-red-500 text-xs mt-1">{errors.crewName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Passport Number *</label>
                      <input
                        type="text"
                        {...register('passportNumber', { required: 'Passport number is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter passport number"
                      />
                      {errors.passportNumber && (
                        <p className="text-red-500 text-xs mt-1">{errors.passportNumber.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Passport Expiry Date | Departure Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Passport Expiry Date *</label>
                      <input
                        type="date"
                        {...register('passportExpiryDate', { required: 'Passport expiry date is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                      />
                      {errors.passportExpiryDate && (
                        <p className="text-red-500 text-xs mt-1">{errors.passportExpiryDate.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Departure Date *</label>
                      <input
                        type="date"
                        {...register('departureDate', { required: 'Departure date is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                      />
                      {errors.departureDate && (
                        <p className="text-red-500 text-xs mt-1">{errors.departureDate.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Departure From | Destination To */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Departure From *</label>
                      <input
                        type="text"
                        {...register('departureFrom', { required: 'Departure location is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter departure city/airport"
                      />
                      {errors.departureFrom && (
                        <p className="text-red-500 text-xs mt-1">{errors.departureFrom.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Destination To *</label>
                      <input
                        type="text"
                        {...register('destinationTo', { required: 'Destination is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter destination city/airport"
                      />
                      {errors.destinationTo && (
                        <p className="text-red-500 text-xs mt-1">{errors.destinationTo.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Type of Fare - Full Width */}
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type of Fare *</label>
                  <Controller
                    name="fareType"
                    control={control}
                    rules={{ required: 'Please select fare type' }}
                    render={({ field }) => (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className={`flex items-center space-x-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all ${field.value === 'seafarer' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                          <input
                            type="radio"
                            {...field}
                            value="seafarer"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                          />
                          <CheckCircle className={`h-5 w-5 flex-shrink-0 ${field.value === 'seafarer' ? 'text-blue-600' : 'text-gray-400'}`} />
                          <span className="text-sm text-gray-700 font-medium">Seafarer Fare</span>
                        </label>
                        
                        <label className={`flex items-center space-x-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all ${field.value === 'standard' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                          <input
                            type="radio"
                            {...field}
                            value="standard"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                          />
                          <CheckCircle className={`h-5 w-5 flex-shrink-0 ${field.value === 'standard' ? 'text-blue-600' : 'text-gray-400'}`} />
                          <span className="text-sm text-gray-700 font-medium">Standard Fare</span>
                        </label>
                      </div>
                    )}
                  />
                  {errors.fareType && (
                    <p className="text-red-500 text-xs mt-1">{errors.fareType.message}</p>
                  )}
                </div>

                {/* Additional Notes - Full Width */}
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Notes (Optional)</label>
                  <textarea
                    {...register('additionalNotes')}
                    rows={3}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700 resize-none"
                    placeholder="Enter any additional notes or special requirements"
                  />
                </div>
          </div>
        </form>
      </AddModal>

      {/* Edit Flight Request Modal */}
      {showEditModal && editingRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="w-6"></div>
              <div className="flex items-center space-x-3 flex-1 justify-center">
                <Plane className="h-6 w-6" />
                <h3 className="text-xl font-bold">Edit Flight Request</h3>
              </div>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingRequest(null);
                  reset();
                }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20 w-6 flex justify-end"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Form Content */}
            <form onSubmit={handleSubmit(handleUpdateFlightRequest)}>
              <div className="p-6">
                <div className="space-y-4">
                  {/* Row 1: Crew Name | Passport Number */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Crew Name *</label>
                      <input
                        type="text"
                        {...register('crewName', { required: 'Crew name is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter crew member name"
                      />
                      {errors.crewName && (
                        <p className="text-red-500 text-xs mt-1">{errors.crewName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Passport Number *</label>
                      <input
                        type="text"
                        {...register('passportNumber', { required: 'Passport number is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter passport number"
                      />
                      {errors.passportNumber && (
                        <p className="text-red-500 text-xs mt-1">{errors.passportNumber.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Passport Expiry Date | Departure Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Passport Expiry Date *</label>
                      <input
                        type="date"
                        {...register('passportExpiryDate', { required: 'Passport expiry date is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                      />
                      {errors.passportExpiryDate && (
                        <p className="text-red-500 text-xs mt-1">{errors.passportExpiryDate.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Departure Date *</label>
                      <input
                        type="date"
                        {...register('departureDate', { required: 'Departure date is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                      />
                      {errors.departureDate && (
                        <p className="text-red-500 text-xs mt-1">{errors.departureDate.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Departure From | Destination To */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Departure From *</label>
                      <input
                        type="text"
                        {...register('departureFrom', { required: 'Departure location is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter departure city/airport"
                      />
                      {errors.departureFrom && (
                        <p className="text-red-500 text-xs mt-1">{errors.departureFrom.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Destination To *</label>
                      <input
                        type="text"
                        {...register('destinationTo', { required: 'Destination is required' })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700"
                        placeholder="Enter destination city/airport"
                      />
                      {errors.destinationTo && (
                        <p className="text-red-500 text-xs mt-1">{errors.destinationTo.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Type of Fare - Full Width */}
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type of Fare *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-center space-x-3 p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all">
                      <input
                        type="radio"
                        {...register('fareType', { required: 'Please select fare type' })}
                        value="seafarer"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <CheckCircle className={`h-5 w-5 flex-shrink-0 ${fareType === 'seafarer' ? 'text-blue-600' : 'text-gray-400'}`} />
                      <span className="text-sm text-gray-700 font-medium">Seafarer Fare</span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all">
                      <input
                        type="radio"
                        {...register('fareType', { required: 'Please select fare type' })}
                        value="standard"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <CheckCircle className={`h-5 w-5 flex-shrink-0 ${fareType === 'standard' ? 'text-blue-600' : 'text-gray-400'}`} />
                      <span className="text-sm text-gray-700 font-medium">Standard Fare</span>
                    </label>
                  </div>
                  {errors.fareType && (
                    <p className="text-red-500 text-xs mt-1">{errors.fareType.message}</p>
                  )}
                </div>

                {/* Additional Notes - Full Width */}
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Notes (Optional)</label>
                  <textarea
                    {...register('additionalNotes')}
                    rows={3}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700 resize-none"
                    placeholder="Enter any additional notes or special requirements"
                  />
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingRequest(null);
                      reset();
                    }}
                    className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    style={{ backgroundColor: '#00AADB' }}
                    onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#0088AF')}
                    onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#00AADB')}
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Updating...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>Update Request</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Ticket Modal (Admin Only) */}
      {showUploadTicketModal && selectedRequest && isAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Upload Flight Ticket</h3>
              <button
                onClick={() => {
                  setShowUploadTicketModal(false);
                  setTicketFile(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs font-medium text-gray-500 mb-1">Request Details:</p>
                <p className="text-sm text-gray-700">Crew: {selectedRequest.crewName}</p>
                <p className="text-sm text-gray-700">Route: {selectedRequest.departureFrom} → {selectedRequest.destinationTo}</p>
                <p className="text-sm text-gray-700">Departure: {formatDate(selectedRequest.departureDate)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Ticket File *</label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setTicketFile(e.target.files[0])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
                <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, JPG, JPEG, PNG (Max 5MB)</p>
                {ticketFile && (
                  <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded">
                    <p className="text-sm text-green-800">Selected: {ticketFile.name}</p>
                    <p className="text-xs text-green-600">Size: {(ticketFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                )}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowUploadTicketModal(false);
                  setTicketFile(null);
                }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                disabled={isUploadingTicket}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitTicketUpload}
                disabled={!ticketFile || isUploadingTicket}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploadingTicket ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    <span>Upload Ticket</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        /* Flight Request Modals Styling */
        .flight-request-view-modal .modal-container,
        .flight-request-add-modal .modal-container {
          max-width: 900px !important;
          width: 90% !important;
          margin: auto !important;
          height: 85vh !important;
          max-height: 85vh !important;
          display: flex !important;
          flex-direction: column !important;
        }
        
        /* Keep header and footer always visible */
        .flight-request-view-modal .modal-header,
        .flight-request-add-modal .modal-header {
          flex-shrink: 0 !important;
          position: relative !important;
        }
        
        .flight-request-view-modal .modal-footer,
        .flight-request-add-modal .modal-footer {
          flex-shrink: 0 !important;
          position: relative !important;
        }
        
        /* Make only body/content area scrollable */
        .flight-request-view-modal .modal-content-wrapper,
        .flight-request-add-modal .modal-content-wrapper {
          flex: 1 !important;
          overflow-y: auto !important;
          overflow-x: hidden !important;
          min-height: 0 !important;
          padding: 1.5rem !important;
        }
        
        .flight-request-view-modal .modal-body,
        .flight-request-add-modal .modal-body {
          overflow-y: visible !important;
          overflow-x: hidden !important;
        }
        
        /* Custom scrollbar for modal content */
        .flight-request-view-modal .modal-content-wrapper::-webkit-scrollbar,
        .flight-request-add-modal .modal-content-wrapper::-webkit-scrollbar {
          width: 8px;
        }
        
        .flight-request-view-modal .modal-content-wrapper::-webkit-scrollbar-track,
        .flight-request-add-modal .modal-content-wrapper::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        .flight-request-view-modal .modal-content-wrapper::-webkit-scrollbar-thumb,
        .flight-request-add-modal .modal-content-wrapper::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        
        .flight-request-view-modal .modal-content-wrapper::-webkit-scrollbar-thumb:hover,
        .flight-request-add-modal .modal-content-wrapper::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        /* Card padding - minimized spacing */
        .flight-requests-card > div:last-child {
          padding: 0.5rem !important;
        }
        
        .flight-requests-card > div:first-child {
          padding: 0.75rem 1rem !important;
        }
        
        /* Table width constraints - increased width */
        .flight-requests-table-wrapper {
          width: 100% !important;
          max-width: 100% !important;
          overflow-x: auto !important;
          overflow-y: auto !important;
        }
        
        .flight-requests-table-wrapper .responsive-table-container {
          width: 100% !important;
          max-width: 100% !important;
        }
        
        .flight-requests-table-wrapper .responsive-table {
          width: 100% !important;
          min-width: 100% !important;
          table-layout: auto !important;
        }
        
        /* Table cell padding - minimized spacing */
        .flight-requests-table-wrapper .responsive-table thead th {
          padding: 0.5rem 0.75rem !important;
          font-size: 0.8rem !important;
          line-height: 1.2 !important;
        }
        
        .flight-requests-table-wrapper .responsive-table tbody td {
          padding: 0.5rem 0.75rem !important;
          font-size: 0.8rem !important;
          line-height: 1.3 !important;
        }
        
        /* Allow text wrapping for better width usage */
        .flight-requests-table-wrapper .responsive-table th,
        .flight-requests-table-wrapper .responsive-table td {
          white-space: normal !important;
        }
        
        /* Minimize table row height */
        .flight-requests-table-wrapper .responsive-table tbody tr {
          height: auto !important;
          min-height: 2.5rem !important;
        }
        
        /* Custom scrollbar for table */
        .flight-requests-table-wrapper::-webkit-scrollbar {
          height: 8px;
          width: 8px;
        }
        
        .flight-requests-table-wrapper::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        .flight-requests-table-wrapper::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        
        .flight-requests-table-wrapper::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        @media (max-width: 768px) {
          .flight-request-view-modal .modal-container,
          .flight-request-add-modal .modal-container {
            max-width: 95% !important;
            width: 95% !important;
            height: 90vh !important;
            max-height: 90vh !important;
          }
        }
        
        @media (max-width: 640px) {
          .flight-request-view-modal .modal-container,
          .flight-request-add-modal .modal-container {
            max-width: 98% !important;
            width: 98% !important;
            height: 95vh !important;
            max-height: 95vh !important;
          }
        }
      `}</style>
    </PageLayout>
  );
};

export default FlightRequestsList;

