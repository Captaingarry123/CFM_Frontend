import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, getFullApiUrl } from '../utils/api';
import { getAuthToken } from '../utils/authStorage';
import ClientSidebar from '../components/ClientSidebar';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { usePortal } from '../contexts/PortalContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import './FlightRequests.css';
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
  ArrowRight,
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
  const { basePath = '/client', Sidebar } = usePortal();
  const SidebarComponent = isAdmin ? FixedSidebar : Sidebar;

  const STATUS_OPTIONS = [
    { value: 'pending', label: 'Pending', color: 'amber' },
    { value: 'approved', label: 'Approved', color: 'green' },
    { value: 'rejected', label: 'Rejected', color: 'rose' },
    { value: 'booked', label: 'Booked', color: 'blue' },
    { value: 'completed', label: 'Completed', color: 'slate' }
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
          navigate(`${basePath}/dashboard`);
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
      const token = getAuthToken();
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
      const token = getAuthToken();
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
      yellow: 'border-yellow-200 bg-yellow-50 text-yellow-700',
      green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
      red: 'border-rose-200 bg-rose-50 text-rose-700',
      orange: 'border-orange-200 bg-orange-50 text-orange-700',
      blue: 'border-sky-200 bg-sky-50 text-sky-700',
      gray: 'border-slate-200 bg-slate-100 text-slate-700'
    };
    
    return (
      <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-sm ${colorClasses[statusOption.color]}`}>
        {statusOption.label}
      </span>
    );
  };

  const actionButtonClassName = 'inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 hover:shadow-sm';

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
      key: '_id',
      label: 'ID',
      sortable: true,
      render: (value) => (
        <div className="premium-id-badge group-hover:scale-110 transition-transform duration-200">
          #{value.substring(value.length - 6).toUpperCase()}
        </div>
      )
    },
    {
      key: 'crewName',
      label: 'Crew Name',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 via-blue-50 to-white shadow-sm ring-1 ring-sky-100">
              <User className="h-4 w-4 text-sky-600" />
            </div>
          </div>
          <div className="ml-2">
            <div className="text-sm font-semibold text-slate-900">{value || 'N/A'}</div>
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
          <div className="text-sm font-semibold text-slate-900">{value || 'N/A'}</div>
          <div className="text-xs text-slate-500">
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
        <div className="text-sm text-slate-900 flex items-center gap-1.5 flex-wrap">
          <span className="flex items-center font-medium">
            <MapPin className="h-3 w-3 mr-1 text-sky-500 shrink-0" />
            <span className="truncate max-w-[100px]">{row.departureFrom || 'N/A'}</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden />
          <span className="flex items-center text-slate-600">
            <MapPin className="h-3 w-3 mr-1 text-slate-400 shrink-0" />
            <span className="truncate max-w-[100px]">{row.destinationTo || 'N/A'}</span>
          </span>
        </div>
      )
    },
    {
      key: 'departureDate',
      label: 'Departure Date',
      sortable: true,
      render: (value) => (
        <span className="text-sm font-semibold text-slate-900">
          {value ? formatDate(value) : 'N/A'}
        </span>
      )
    },
    {
      key: 'fareType',
      label: 'Fare Type',
      sortable: true,
      render: (value) => (
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 capitalize">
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
          <div className="mr-2 flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <Building className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">
              {row.requestedByName || row.requestedBy?.name || row.requestedBy?.fullName || row.requestedBy?.companyName || row.requestedBy?.email || 'N/A'}
            </div>
            <div className="text-xs text-slate-500">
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
        <span className="text-sm font-medium text-slate-600">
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
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => handleViewDetails(row._id)}
            className={`${actionButtonClassName} text-sky-600 hover:text-sky-700`}
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </button>
          {/* Edit button for clients (only for their own requests with pending/approved status) */}
          {!isAdmin && ['pending', 'approved'].includes(row.status) && (
            <button
              onClick={() => handleEdit(row)}
              className={`${actionButtonClassName} text-orange-600 hover:text-orange-700`}
              title="Edit Request"
            >
              <Edit className="h-4 w-4" />
            </button>
          )}
          {/* Status update button for admins */}
          {isAdmin && (
            <button
              onClick={() => handleUpdateStatus(row)}
              className={`${actionButtonClassName} text-green-600 hover:text-green-700`}
              title="Update Status"
            >
              <CheckCircle className="h-4 w-4" />
            </button>
          )}
          {/* Upload ticket button for admin (when status is approved) */}
          {isAdmin && ['approved'].includes(row.status) && !row.ticket?.url && (
            <button
              onClick={() => handleUploadTicket(row)}
              className={`${actionButtonClassName} text-purple-600 hover:text-purple-700`}
              title="Upload Ticket"
            >
              <Upload className="h-4 w-4" />
            </button>
          )}
          {/* View/Download ticket buttons (for admin when ticket exists, or for client) */}
          {(row.ticket?.url || row.ticket?.name) && (
            <>
              <button
                onClick={() => handleViewTicket(row._id)}
                className={`${actionButtonClassName} text-indigo-600 hover:text-indigo-700`}
                title="View Ticket"
              >
                <FileText className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDownloadTicket(row._id, row.ticket.name)}
                className={`${actionButtonClassName} text-teal-600 hover:text-teal-700`}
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
      className="flight-requests-management-container page-layout-stable"
      header={
        <div className="flight-requests-header-card w-full">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md shadow-inner ring-1 ring-white/30">
                <Plane className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
                  Flight Intelligence
                </h1>
                <p className="text-sm text-blue-100 font-medium">
                  {isAdmin ? 'Global flight booking & governance suite' : 'Manage your crew flight logistics'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex flex-col items-end mr-2">
                <p className="text-[10px] font-bold text-blue-100 uppercase tracking-widest opacity-80">Current Date</p>
                <p className="text-sm font-bold text-white uppercase">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
              {!isAdmin && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="premium-action-button bg-white text-blue-600 hover:bg-blue-50 shadow-lg shadow-blue-900/20 active:scale-95 transition-all text-sm px-6"
                >
                  <Plus className="h-4 w-4" />
                  <span>Log New Flight Request</span>
                </button>
              )}
            </div>
          </div>
        </div>
      }
    >
      <div className="flight-requests-container">
        {/* Stats Bar */}
        <div className="flight-request-stats-grid">
          <div className="flight-request-stats-card stats-border-blue">
            <div className="flight-request-stats-icon stats-icon-bg-blue">
              <Plane className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Global Requests</p>
              <p className="text-2xl font-black text-slate-800 leading-none mt-2">{total}</p>
            </div>
          </div>
          {STATUS_OPTIONS.map(status => {
            const count = requests?.filter(r => r.status === status.value).length || 0;
            const borderClass = `stats-border-${status.color}`;
            const iconBgClass = `stats-icon-bg-${status.color}`;
            
            return (
              <div key={status.value} className={`flight-request-stats-card ${borderClass}`}>
                <div className={`flight-request-stats-icon ${iconBgClass}`}>
                  {status.value === 'pending' && <Clock className="h-5 w-5" />}
                  {status.value === 'approved' && <Check className="h-5 w-5" />}
                  {status.value === 'rejected' && <X className="h-5 w-5" />}
                  {status.value === 'booked' && <Plane className="h-5 w-5" />}
                  {status.value === 'completed' && <CheckCircle className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{status.label}</p>
                  <p className="text-2xl font-black text-slate-800 leading-none mt-2">{count}</p>
                </div>
              </div>
            );
          })}
        </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl border border-slate-200/60 p-4 mb-6 shadow-sm flex flex-wrap gap-4 items-center">
              {/* Status Filter */}
              <div className="w-full sm:w-auto min-w-[180px]">
                <Dropdown
                  value={filters.status}
                  onChange={(value) => handleFilterChange('status', value)}
                  placeholder="Filter by Status"
                  options={[
                    { label: 'All Global Status', value: '' },
                    ...STATUS_OPTIONS.map(status => ({
                      label: status.label,
                      value: status.value
                    }))
                  ]}
                  className="w-full"
                />
              </div>

              {/* Search */}
              <div className="relative min-w-[280px] flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search crew intelligence database..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Requests Table */}
            <div className="flight-requests-table-wrapper">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {isAdmin ? 'Global Flight Registry' : 'My Logistics Dossier'}
                  </h3>
                </div>
                <button
                  onClick={handleExportExcel}
                  className="premium-action-button bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-4 py-2 text-sm"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Intelligence Export</span>
                </button>
              </div>
              {loading ? (
                <div className="flex justify-center p-12">
                  <Loading message="Decrypting Logistics Database..." />
                </div>
              ) : (
                <div className="p-2">
                  <Table
                    columns={flightRequestColumns}
                    data={requests}
                    variant="client"
                    className="client-table-theme-compact flight-requests-client-table"
                    rowClassName="premium-table-row group"
                    resizable={false}
                    emptyMessage={
                      <div className="flex flex-col items-center py-12">
                        <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                          <Plane className="h-8 w-8 text-slate-300" />
                        </div>
                        <p className="text-base font-bold text-slate-900 mb-1">No Logistics Records Found</p>
                        <p className="text-sm text-slate-500 mb-6">Refine your filtration parameters or initiate a new request.</p>
                        {!isAdmin && (
                          <button
                            onClick={() => setShowCreateModal(true)}
                            className="premium-action-button bg-blue-600 text-white hover:bg-blue-700 px-6"
                          >
                            <Plus className="h-4 w-4" />
                            <span>Log New Flight Request</span>
                          </button>
                        )}
                      </div>
                    }
                  />
                </div>
              )}
            </div>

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

      {/* Detail Modal */}
      <ViewModal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title="Flight Intelligence Portfolio"
        size="xl"
        className="flight-request-view-modal flight-request-modal-content"
        headerChildren={
          <div className="modal-header-gradient-blue p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Plane className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Logistics Asset Detail</h3>
            </div>
            <p className="text-blue-100 text-xs mt-1 font-medium opacity-90">Transaction ID: {selectedRequest?._id?.slice(-8).toUpperCase()}</p>
          </div>
        }
        footer={
          <div className="flex justify-end items-center w-full gap-3 p-6 bg-slate-50/50 border-t border-slate-100">
            {isAdmin && selectedRequest && ['approved', 'booking_under_processing'].includes(selectedRequest.status) && !selectedRequest.ticket?.url && (
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  handleUploadTicket(selectedRequest);
                }}
                className="premium-action-button bg-purple-600 text-white hover:bg-purple-700"
              >
                <Upload className="h-4 w-4" />
                <span>Upload Ticket</span>
              </button>
            )}
            <button
              onClick={() => setShowDetailModal(false)}
              className="premium-action-button bg-slate-200 text-slate-700 hover:bg-slate-300"
            >
              Dismiss
            </button>
          </div>
        }
      >
        {selectedRequest && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Personnel</label>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-400" />
                  <p className="text-sm font-bold text-slate-900">{selectedRequest.crewName}</p>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Passport Profile</label>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-400" />
                  <p className="text-sm font-bold text-slate-900">{selectedRequest.passportNumber}</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Expiry: {formatDate(selectedRequest.passportExpiryDate)}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Deployment Status</label>
                <div className="mt-1">{getStatusBadge(selectedRequest.status)}</div>
              </div>
              
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 col-span-full">
                <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-2">Transit Route</label>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-xs text-blue-500 font-medium lowercase">Origin</p>
                    <p className="text-sm font-bold text-slate-900">{selectedRequest.departureFrom}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="h-px w-8 bg-blue-200 relative">
                      <Plane className="h-3 w-3 text-blue-400 absolute left-1/2 -top-1.5 -translate-x-1/2" />
                    </div>
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-xs text-blue-500 font-medium lowercase">Destination</p>
                    <p className="text-sm font-bold text-slate-900">{selectedRequest.destinationTo}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-400" />
                    <p className="text-sm font-bold text-slate-900">{formatDate(selectedRequest.departureDate)}</p>
                  </div>
                  <div className="py-1 px-3 bg-white rounded-full border border-blue-100 shadow-sm">
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">{selectedRequest.fareType} asset</p>
                  </div>
                </div>
              </div>
            </div>

            {(selectedRequest.additionalNotes || selectedRequest.adminNotes) && (
              <div className="space-y-4">
                {selectedRequest.additionalNotes && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Additional Specifications</label>
                    <p className="text-sm text-slate-600 leading-relaxed italic">"{selectedRequest.additionalNotes}"</p>
                  </div>
                )}
                {selectedRequest.adminNotes && (
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <label className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block mb-2">Administrative Directives</label>
                    <p className="text-sm text-amber-800 font-medium">{selectedRequest.adminNotes}</p>
                  </div>
                )}
              </div>
            )}

            {/* Ticket Information */}
            {selectedRequest.ticket?.url && (
              <div className="p-6 bg-emerald-50 rounded-[24px] border border-emerald-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <Download className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900">Digital Ticket Issued</h4>
                    <p className="text-xs text-emerald-600 font-medium">{selectedRequest.ticket.name} • {selectedRequest.ticket.uploadedAt ? formatDate(selectedRequest.ticket.uploadedAt) : 'N/A'}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewTicket(selectedRequest._id)}
                    className="premium-action-button bg-white text-emerald-600 border border-emerald-100 shadow-sm"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleDownloadTicket(selectedRequest._id, selectedRequest.ticket.name)}
                    className="premium-action-button bg-emerald-600 text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </ViewModal>

      {/* Status Update Modal (Admin Only) */}
      {showStatusModal && selectedRequest && isAdmin && (
        <div className="fixed inset-0 flight-request-modal-backdrop flex items-center justify-center z-[60] p-4">
          <div className="bg-white flight-request-modal-content w-full max-w-lg shadow-2xl">
            <div className="modal-header-gradient-amber p-6 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <RefreshCw className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Status Governance</h3>
              </div>
              <button
                onClick={() => setShowStatusModal(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 mb-2">
                <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">Target Asset</p>
                <p className="text-sm font-bold text-slate-800">{selectedRequest.crewName}</p>
                <p className="text-xs text-amber-700 mt-1">{selectedRequest.departureFrom} → {selectedRequest.destinationTo}</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Policy Status *</label>
                <Dropdown
                  value={statusForm.status}
                  onChange={(value) => setStatusForm(prev => ({ ...prev, status: value }))}
                  placeholder="Select governance status"
                  options={STATUS_OPTIONS.map(status => ({
                    label: status.label,
                    value: status.value
                  }))}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Administrative Notes</label>
                <textarea
                  value={statusForm.adminNotes}
                  onChange={(e) => setStatusForm(prev => ({ ...prev, adminNotes: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all resize-none text-sm font-medium"
                  placeholder="Record internal-only team observations..."
                />
              </div>
            </div>
            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setShowStatusModal(false)}
                className="premium-action-button bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitStatusUpdate}
                className="premium-action-button bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-900/20"
              >
                <CheckCircle className="h-4 w-4" />
                <span>Execute Update</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Flight Request Modal */}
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
        title="Intelligence Request Log"
        size="xl"
        className="flight-request-add-modal flight-request-modal-content"
        headerChildren={
          <div className="modal-header-gradient-blue p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Plus className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Initiate Flight Request</h3>
            </div>
            <p className="text-blue-100 text-xs mt-1 font-medium opacity-90">Please provide precise crew and route specifics.</p>
          </div>
        }
        footer={
          <div className="flex justify-end items-center w-full gap-3 p-6 bg-slate-50/50 border-t border-slate-100">
            <button
              onClick={() => {
                window.open('https://sky-nav.net/', '_blank');
              }}
              className="premium-action-button bg-slate-700 text-white hover:bg-slate-800"
            >
              <Plane className="h-4 w-4" />
              <span>SkyNav Portal</span>
            </button>
            <div className="flex-1"></div>
            <button
              onClick={() => {
                setShowCreateModal(false);
                reset();
              }}
              className="premium-action-button bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Discard
            </button>
            <button
              onClick={() => handleSubmit(onSubmitFlightRequest)()}
              disabled={isSubmitting}
              className="premium-action-button bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-900/20"
            >
              {isSubmitting ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle className="h-4 w-4" />
              )}
              <span>{isSubmitting ? 'Processing...' : 'Submit Logistics Request'}</span>
            </button>
          </div>
        }
      >
        <form onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(onSubmitFlightRequest)();
        }}>
          <div className="p-6 space-y-6">
            <div>
                  <div className="space-y-6">
                    {/* Row 1: Crew Name | Passport Number */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Crew Member *</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            {...register('crewName', { required: 'Crew name is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                            placeholder="Full Legal Name"
                          />
                        </div>
                        {errors.crewName && (
                          <p className="text-red-500 text-xs mt-1">{errors.crewName.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Passport ID *</label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            {...register('passportNumber', { required: 'Passport number is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                            placeholder="Alphanumeric ID"
                          />
                        </div>
                        {errors.passportNumber && (
                          <p className="text-red-500 text-xs mt-1">{errors.passportNumber.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Passport Expiry Date | Departure Date */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Passport Expiry *</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            type="date"
                            {...register('passportExpiryDate', { required: 'Passport expiry date is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                          />
                        </div>
                        {errors.passportExpiryDate && (
                          <p className="text-red-500 text-xs mt-1">{errors.passportExpiryDate.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Departure Date *</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            type="date"
                            {...register('departureDate', { required: 'Departure date is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                          />
                        </div>
                        {errors.departureDate && (
                          <p className="text-red-500 text-xs mt-1">{errors.departureDate.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Departure From | Destination To */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Origin *</label>
                        <div className="relative">
                          <Plane className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 rotate-[-45deg]" />
                          <input
                            type="text"
                            {...register('departureFrom', { required: 'Departure location is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                            placeholder="City or Code"
                          />
                        </div>
                        {errors.departureFrom && (
                          <p className="text-red-500 text-xs mt-1">{errors.departureFrom.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Destination *</label>
                        <div className="relative">
                          <Plane className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 rotate-[45deg]" />
                          <input
                            type="text"
                            {...register('destinationTo', { required: 'Destination is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                            placeholder="City or Code"
                          />
                        </div>
                        {errors.destinationTo && (
                          <p className="text-red-500 text-xs mt-1">{errors.destinationTo.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Type of Fare - Full Width */}
                  <div className="pt-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Fare Policy *</label>
                    <Controller
                      name="fareType"
                      control={control}
                      rules={{ required: 'Please select fare type' }}
                      render={({ field }) => (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className={`flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all ${field.value === 'seafarer' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-slate-50/50'}`}>
                            <input type="radio" {...field} value="seafarer" className="hidden" />
                            <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${field.value === 'seafarer' ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                              {field.value === 'seafarer' && <div className="h-2 w-2 rounded-full bg-white"></div>}
                            </div>
                            <span className={`text-sm font-bold ${field.value === 'seafarer' ? 'text-blue-900' : 'text-slate-600'}`}>Seafarer</span>
                          </label>
                          <label className={`flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all ${field.value === 'standard' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-slate-50/50'}`}>
                            <input type="radio" {...field} value="standard" className="hidden" />
                            <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${field.value === 'standard' ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                              {field.value === 'standard' && <div className="h-2 w-2 rounded-full bg-white"></div>}
                            </div>
                            <span className={`text-sm font-bold ${field.value === 'standard' ? 'text-blue-900' : 'text-slate-600'}`}>Standard</span>
                          </label>
                        </div>
                      )}
                    />
                  </div>

                  {/* Additional Notes - Full Width */}
                  <div className="pt-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Logistics Notes</label>
                    <textarea
                      {...register('additionalNotes')}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-medium resize-none shadow-inner"
                      placeholder="Special requirements..."
                    />
                  </div>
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

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Passport ID *</label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            {...register('passportNumber', { required: 'Passport number is required' })}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-sm font-semibold"
                            placeholder="Alphanumeric ID"
                          />
                        </div>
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
        <div className="fixed inset-0 flight-request-modal-backdrop flex items-center justify-center z-[60] p-4">
          <div className="bg-white flight-request-modal-content w-full max-w-md shadow-2xl">
            <div className="modal-header-gradient-blue p-6 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Upload className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Issue Digital Ticket</h3>
              </div>
              <button
                onClick={() => {
                  setShowUploadTicketModal(false);
                  setTicketFile(null);
                }}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 mb-2">
                <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">Personnel / Route</p>
                <p className="text-sm font-bold text-slate-800">{selectedRequest.crewName}</p>
                <p className="text-xs text-blue-700 mt-1 font-medium">{selectedRequest.departureFrom} → {selectedRequest.destinationTo}</p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Digital Asset Deployment *</label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-slate-100 group-hover:bg-slate-200 border-2 border-dashed border-slate-300 rounded-2xl transition-all"></div>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => setTicketFile(e.target.files[0])}
                    className="relative w-full h-32 opacity-0 cursor-pointer z-10"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <div className="p-3 bg-white rounded-xl shadow-sm mb-2">
                      <Upload className="h-5 w-5 text-blue-600" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">Select Digital Ticket</p>
                    <p className="text-[10px] text-slate-400 mt-1">PDF, JPG, PNG (Max 5MB)</p>
                  </div>
                </div>

                {ticketFile && (
                  <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <FileText className="h-4 w-4 text-emerald-600" />
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-bold text-emerald-900 truncate">{ticketFile.name}</p>
                        <p className="text-[10px] text-emerald-600 font-medium">{(ticketFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setTicketFile(null)}
                      className="text-rose-500 hover:text-rose-700 p-1"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowUploadTicketModal(false);
                  setTicketFile(null);
                }}
                className="premium-action-button bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitTicketUpload}
                disabled={!ticketFile || isUploadingTicket}
                className="premium-action-button bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-900/20 disabled:opacity-50"
              >
                {isUploadingTicket ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle className="h-4 w-4" />
                )}
                <span>{isUploadingTicket ? 'Uploading...' : 'Deploy Ticket'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
      
      
      </div>
    </PageLayout>
  );
};

export default FlightRequestsList;

