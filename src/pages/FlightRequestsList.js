import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, getFullApiUrl } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import { 
  Plane, 
  Search, 
  Eye, 
  Check, 
  X, 
  Calendar,
  ChevronLeft,
  ChevronRight,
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
  FileSpreadsheet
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
    { value: 'booking_under_processing', label: 'Booking Under Processing', color: 'orange' },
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
    <div className="min-h-screen bg-gray-50">
      <SidebarComponent 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        user={user} 
        logout={logout} 
      />
      
      <div className={`flex-1 flex flex-col transition-all duration-300 ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      } overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <img 
                  src="/Crewdex.png?v=1" 
                  alt="Crewdex Logo" 
                  className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-3"
                />
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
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
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Flight Request</span>
                  <span className="sm:hidden">Add</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Stats Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-3">
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="p-1.5 bg-blue-100 rounded-lg">
                      <Plane className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Total Requests</p>
                    <p className="text-xl font-semibold text-gray-900">{total}</p>
                  </div>
                </div>
              </div>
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
                  <div key={status.value} className="bg-white rounded-lg shadow p-3">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 p-1.5 rounded-lg ${colorClasses[status.color]}`}>
                        {status.value === 'pending' && <Clock className="h-4 w-4" />}
                        {status.value === 'approved' && <Check className="h-4 w-4" />}
                        {status.value === 'rejected' && <X className="h-4 w-4" />}
                        {status.value === 'booking_under_processing' && <Clock className="h-4 w-4" />}
                        {status.value === 'booked' && <Plane className="h-4 w-4" />}
                        {status.value === 'completed' && <Check className="h-4 w-4" />}
                      </div>
                      <div className="ml-3">
                        <p className="text-xs font-medium text-gray-500">{status.label}</p>
                        <p className="text-xl font-semibold text-gray-900">{count}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow mb-3">
              <div className="p-3">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0">
                  {/* Search */}
                  <div className="flex-1 max-w-md">
                    <div className="relative">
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

                  {/* Status Filter */}
                  <div className="flex flex-wrap gap-4">
                    <select
                      value={filters.status}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                    >
                      <option value="">All Status</option>
                      {STATUS_OPTIONS.map(status => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button
                      onClick={handleExportExcel}
                      className="flex items-center px-4 py-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100 text-sm transition-colors"
                    >
                      <FileSpreadsheet className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Export Excel</span>
                      <span className="sm:hidden">Excel</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-4 py-2 border-b border-gray-200">
                <h3 className="text-sm font-medium text-gray-900">
                  {isAdmin ? 'All Flight Requests' : 'My Flight Requests'}
                </h3>
              </div>
              <div className="overflow-x-auto max-h-96 overflow-y-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Crew Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Passport
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Route
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Departure Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Fare Type
                      </th>
                      {isAdmin && (
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Requested By
                        </th>
                      )}
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Requested
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {loading ? (
                      <tr>
                        <td colSpan={isAdmin ? 9 : 8} className="px-6 py-12 text-center">
                          <div className="flex justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                          </div>
                        </td>
                      </tr>
                    ) : !requests || requests.length === 0 ? (
                      <tr>
                        <td colSpan={isAdmin ? 9 : 8} className="px-6 py-8 text-center text-gray-500">
                          <div className="flex flex-col items-center">
                            <AlertCircle className="h-8 w-8 text-gray-400 mb-2" />
                            <p className="text-sm font-medium text-gray-900 mb-1">No flight requests found</p>
                            <p className="text-xs text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
                            {!isAdmin && (
                              <button
                                onClick={() => setShowCreateModal(true)}
                                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                              >
                                <Plus className="h-4 w-4" />
                                <span>Add Flight Request</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ) : (
                      requests.map((request) => (
                        <tr key={request._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                  <User className="h-5 w-5 text-blue-600" />
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{request.crewName || 'N/A'}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{request.passportNumber || 'N/A'}</div>
                            <div className="text-sm text-gray-500">
                              Exp: {request.passportExpiryDate ? formatDate(request.passportExpiryDate) : 'N/A'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              <div className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                                {request.departureFrom || 'N/A'}
                              </div>
                              <div className="flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                                {request.destinationTo || 'N/A'}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {request.departureDate ? formatDate(request.departureDate) : 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm text-gray-900 capitalize">
                              {request.fareType === 'seafarer' ? 'Seafarer' : 'Standard'}
                            </span>
                          </td>
                          {isAdmin && (
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <Building className="h-4 w-4 text-gray-400 mr-2" />
                                <div>
                                  <div className="text-sm text-gray-900">
                                    {request.requestedByName || request.requestedBy?.name || request.requestedBy?.fullName || request.requestedBy?.companyName || request.requestedBy?.email || 'N/A'}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {request.requestedByModel === 'Client' ? 'Client' : 'Admin'}
                                  </div>
                                </div>
                              </div>
                            </td>
                          )}
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(request.status)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {request.createdAt ? formatDate(request.createdAt) : 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => handleViewDetails(request._id)}
                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              {/* Edit button for clients (only for their own requests with pending/approved status) */}
                              {!isAdmin && ['pending', 'approved'].includes(request.status) && (
                                <button
                                  onClick={() => handleEdit(request)}
                                  className="text-orange-600 hover:text-orange-900 p-1 rounded hover:bg-orange-50"
                                  title="Edit Request"
                                >
                                  <Edit className="h-4 w-4" />
                                </button>
                              )}
                              {/* Status update button for admins */}
                              {isAdmin && (
                                <button
                                  onClick={() => handleUpdateStatus(request)}
                                  className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                                  title="Update Status"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </button>
                              )}
                              {/* Upload ticket button for admin (when status is approved or booking_under_processing) */}
                              {isAdmin && ['approved', 'booking_under_processing'].includes(request.status) && !request.ticket?.url && (
                                <button
                                  onClick={() => handleUploadTicket(request)}
                                  className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50"
                                  title="Upload Ticket"
                                >
                                  <Upload className="h-4 w-4" />
                                </button>
                              )}
                              {/* View/Download ticket buttons (for admin when ticket exists, or for client) */}
                              {request.ticket?.url && (
                                <>
                                  <button
                                    onClick={() => handleViewTicket(request._id)}
                                    className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50"
                                    title="View Ticket"
                                  >
                                    <FileText className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDownloadTicket(request._id, request.ticket.name)}
                                    className="text-teal-600 hover:text-teal-900 p-1 rounded hover:bg-teal-50"
                                    title="Download Ticket"
                                  >
                                    <Download className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Showing <span className="font-medium">{(currentPage - 1) * limit + 1}</span> to{' '}
                    <span className="font-medium">{Math.min(currentPage * limit, total)}</span> of{' '}
                    <span className="font-medium">{total}</span> results
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 border border-gray-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 border border-gray-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Flight Request Details</h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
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
                isAdmin && ['approved', 'booking_under_processing'].includes(selectedRequest.status) && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">No ticket uploaded yet</p>
                  </div>
                )
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
              <div className="flex space-x-2">
                {/* Upload ticket button for admin */}
                {isAdmin && ['approved', 'booking_under_processing'].includes(selectedRequest.status) && !selectedRequest.ticket?.url && (
                  <button
                    onClick={() => {
                      setShowDetailModal(false);
                      handleUploadTicket(selectedRequest);
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Ticket</span>
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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
                <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                <select
                  value={statusForm.status}
                  onChange={(e) => setStatusForm(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {STATUS_OPTIONS.map(status => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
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
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
              >
                <CheckCircle className="h-4 w-4" />
                <span>Update Status</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Flight Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="w-6"></div>
              <div className="flex items-center space-x-3 flex-1 justify-center">
                <Plane className="h-6 w-6" />
                <h3 className="text-xl font-bold">Add Flight Request</h3>
              </div>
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
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20 w-6 flex justify-end"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Form Content */}
            <form onSubmit={handleSubmit(onSubmitFlightRequest)}>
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

                {/* Action Buttons */}
                <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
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
                    className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>Submit Request</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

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
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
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
                <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, JPG, JPEG, PNG (Max 10MB)</p>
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
    </div>
  );
};

export default FlightRequestsList;

