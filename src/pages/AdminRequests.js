import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
import { 
  Ship, 
  LogOut, 
  Search, 
  Eye, 
  Check, 
  X, 
  MessageSquare,
  Building,
  Building2,
  User,
  Calendar,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Filter,
  Clock,
  AlertCircle,
  Edit,
  Send,
  Upload,
  FileText,
  Download,
  CheckCircle
} from 'lucide-react';

const AdminRequests = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  
  // Filters
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    requestType: '',
    urgency: ''
  });
  
  // Response form
  const [responseForm, setResponseForm] = useState({
    adminResponse: '',
    status: 'pending'
  });

  const STATUS_OPTIONS = [
    { value: 'pending', label: 'Pending', color: 'yellow' },
    { value: 'approved_to_view', label: 'Approved to View', color: 'blue' },
    { value: 'hold', label: 'On Hold', color: 'orange' },
    { value: 'interview_scheduled', label: 'Interview Scheduled', color: 'purple' },
    { value: 'hired', label: 'Hired', color: 'green' },
    { value: 'contract_requested', label: 'Contract Requested', color: 'yellow' },
    { value: 'contract_uploaded', label: 'Contract Uploaded', color: 'blue' },
    { value: 'onboarded', label: 'Onboarded', color: 'green' },
    { value: 'rejected', label: 'Rejected', color: 'red' },
    { value: 'completed', label: 'Completed', color: 'blue' }
  ];

  const [barToRespondRequests, setBarToRespondRequests] = useState([]);
  const [disabledButtons, setDisabledButtons] = useState({}); // Track disabled buttons by requestId
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [showOnboardModal, setShowOnboardModal] = useState(false);
  const [meetingForm, setMeetingForm] = useState({
    meetingLink: '',
    meetingPlatform: 'Google Meet',
    interviewDate: '',
    meetingNotes: ''
  });
  const [flightTicketForm, setFlightTicketForm] = useState({
    ticketNumber: '',
    airline: '',
    departureDate: '',
    departureTime: '',
    arrivalDate: '',
    arrivalTime: '',
    departureAirport: '',
    arrivalAirport: '',
    documentUrl: ''
  });

  useEffect(() => {
    console.log('AdminRequests useEffect triggered:', { currentPage, filters, user });
    fetchRequests();
    fetchBarToRespond();
  }, [currentPage, filters]);

  const fetchBarToRespond = async () => {
    try {
      const response = await api.get('/admin/requests/bar-to-respond');
      console.log('Bar to respond data:', response.data);
      setBarToRespondRequests(response.data?.requests || response.data || []);
    } catch (error) {
      console.error('Error fetching bar to respond:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      setBarToRespondRequests([]);
      // Don't show toast for this - it's a background fetch
    }
  };

  const fetchRequests = async () => {
    try {
      setLoading(true);
      
      // Check if user is authenticated
      if (!user) {
        console.error('No user authenticated');
        setLoading(false);
        return;
      }
      
      const params = new URLSearchParams({
        page: currentPage,
        limit: limit,
        ...filters
      });
      
      console.log('Fetching admin requests with params:', params.toString());
      console.log('User context:', { userType: user.userType, user: user?.email });
      
      // Use admin endpoint
      const endpoint = '/admin/requests';
      console.log('API endpoint:', endpoint);
      
      const response = await api.get(`${endpoint}?${params}`);
      console.log('Admin requests response:', response.data);
      console.log('Response structure:', {
        hasRequests: !!response.data.requests,
        requestsLength: response.data.requests?.length,
        total: response.data.total,
        totalPages: response.data.totalPages
      });
      
      console.log('Setting admin requests data:', {
        requestsCount: response.data.requests?.length,
        firstRequest: response.data.requests?.[0],
        clientData: response.data.requests?.[0]?.client
      });
      
      const requestsData = response.data.requests || [];
      console.log('[ADMIN REQUESTS] Fetched requests:', requestsData.length);
      console.log('[ADMIN REQUESTS] First request crew data:', requestsData[0]?.crew);
      console.log('[ADMIN REQUESTS] First request contract:', requestsData[0]?.crew?.documents?.contract);
      
      setRequests(requestsData);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching admin requests:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      
      // Set empty requests array on error
      setRequests([]);
      setTotalPages(1);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleViewDetails = async (requestId) => {
    try {
      const response = await api.get(`/admin/requests/${requestId}`);
      setSelectedRequest(response.data);
      setShowDetailModal(true);
    } catch (error) {
      console.error('Error fetching request details:', error);
    }
  };

  const handleRespond = (request) => {
    setSelectedRequest(request);
    setResponseForm({
      adminResponse: '',
      status: request.status
    });
    setShowResponseModal(true);
  };

  const handleSubmitResponse = async () => {
    try {
      console.log('Submitting response:', {
        requestId: selectedRequest._id,
        formData: responseForm
      });
      
      // Validate that status is one of the allowed values (must match backend enum)
      const allowedStatuses = ['pending', 'approved_to_view', 'hold', 'interview_scheduled', 'hired', 'contract_requested', 'contract_uploaded', 'onboarded', 'rejected', 'completed'];
      if (!allowedStatuses.includes(responseForm.status)) {
        toast.error(`Invalid status: ${responseForm.status}. Please select a valid status.`);
        return;
      }

      const response = await api.patch(`/admin/requests/${selectedRequest._id}/respond`, responseForm);
      console.log('Response submitted successfully:', response.data);
      toast.success('Response submitted successfully!');
      setShowResponseModal(false);
      setShowDetailModal(false);
      fetchRequests();
      fetchBarToRespond();
    } catch (error) {
      console.error('Error responding to request:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        requestData: responseForm
      });
      
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.errors?.[0]?.msg || 
                          'Failed to submit response';
      toast.error(errorMessage);
    }
  };

  const handleApproveToView = async (requestId) => {
    // Disable button immediately
    setDisabledButtons(prev => ({ ...prev, [`approve_${requestId}`]: true }));
    
    try {
      await api.patch(`/admin/requests/${requestId}/approve-to-view`, {
        adminResponse: 'Approved to view documents'
      });
      toast.success('Approved to view documents successfully!');
      fetchRequests();
      fetchBarToRespond();
    } catch (error) {
      console.error('Error approving to view:', error);
      toast.error(error.response?.data?.message || 'Failed to approve');
      // Re-enable button on error
      setDisabledButtons(prev => ({ ...prev, [`approve_${requestId}`]: false }));
    }
  };

  const handleScheduleMeeting = (request) => {
    // Disable button immediately
    setDisabledButtons(prev => ({ ...prev, [`meeting_${request._id}`]: true }));
    
    setSelectedRequest(request);
    setMeetingForm({
      meetingLink: request.meetingLink || '',
      meetingPlatform: request.meetingPlatform || 'Google Meet',
      interviewDate: request.interviewDate ? new Date(request.interviewDate).toISOString().split('T')[0] : '',
      meetingNotes: request.meetingNotes || ''
    });
    setShowMeetingModal(true);
  };

  const handleSubmitMeeting = async () => {
    try {
      if (!meetingForm.meetingLink) {
        toast.error('Please provide meeting link');
        // Re-enable button if validation fails
        setDisabledButtons(prev => ({ ...prev, [`meeting_${selectedRequest._id}`]: false }));
        return;
      }
      await api.patch(`/admin/requests/${selectedRequest._id}/schedule-meeting`, meetingForm);
      toast.success('Meeting scheduled successfully!');
      setShowMeetingModal(false);
      setShowDetailModal(false);
      fetchRequests();
      fetchBarToRespond();
    } catch (error) {
      console.error('Error scheduling meeting:', error);
      toast.error(error.response?.data?.message || 'Failed to schedule meeting');
      // Re-enable button on error
      setDisabledButtons(prev => ({ ...prev, [`meeting_${selectedRequest._id}`]: false }));
    }
  };

  const handleRequestContract = async (requestId) => {
    // Disable button immediately
    setDisabledButtons(prev => ({ ...prev, [`contract_${requestId}`]: true }));
    
    try {
      await api.patch(`/admin/requests/${requestId}/request-contract`, {
        message: 'Please upload contract document and flight request form'
      });
      toast.success('Contract upload request sent successfully!');
      fetchRequests();
      fetchBarToRespond();
    } catch (error) {
      console.error('Error requesting contract:', error);
      toast.error(error.response?.data?.message || 'Failed to request contract');
      // Re-enable button on error
      setDisabledButtons(prev => ({ ...prev, [`contract_${requestId}`]: false }));
    }
  };

  const handleOnboard = async (requestId) => {
    try {
      await api.patch(`/admin/requests/${requestId}/onboard`, flightTicketForm);
      toast.success('Candidate successfully onboarded!');
      setShowOnboardModal(false);
      setShowDetailModal(false);
      setFlightTicketForm({
        ticketNumber: '',
        airline: '',
        departureDate: '',
        departureTime: '',
        arrivalDate: '',
        arrivalTime: '',
        departureAirport: '',
        arrivalAirport: '',
        documentUrl: ''
      });
      fetchRequests();
      fetchBarToRespond();
    } catch (error) {
      console.error('Error onboarding:', error);
      toast.error(error.response?.data?.message || 'Failed to onboard candidate');
      // Re-enable button on error
      setDisabledButtons(prev => ({ ...prev, [`onboard_${requestId}`]: false }));
    }
  };

  const handleOpenOnboardModal = (request) => {
    // Disable button immediately
    setDisabledButtons(prev => ({ ...prev, [`onboard_${request._id}`]: true }));
    
    setSelectedRequest(request);
    setFlightTicketForm({
      ticketNumber: '',
      airline: '',
      departureDate: '',
      departureTime: '',
      arrivalDate: '',
      arrivalTime: '',
      departureAirport: '',
      arrivalAirport: '',
      documentUrl: ''
    });
    setShowOnboardModal(true);
  };

  const handleRequestVesselAssignment = async (requestId) => {
    try {
      setDisabledButtons(prev => ({ ...prev, [`vessel_assign_${requestId}`]: true }));
      const response = await api.post(`/admin/requests/${requestId}/request-vessel-assignment`);
      toast.success(`Vessel assignment request sent to ${response.data.client} for ${response.data.crew}`);
      fetchRequests();
    } catch (error) {
      console.error('Error requesting vessel assignment:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to send vessel assignment request';
      console.error('Error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: errorMessage
      });
      toast.error(errorMessage);
      setDisabledButtons(prev => ({ ...prev, [`vessel_assign_${requestId}`]: false }));
    }
  };

  const handleRequestContractUpload = async (requestId) => {
    try {
      const response = await api.post(`/admin/requests/${requestId}/request-contract-upload`);
      toast.success(`Contract upload request sent to ${response.data.client} for ${response.data.crew}`);
      fetchRequests();
    } catch (error) {
      console.error('Error requesting contract upload:', error);
      toast.error(error.response?.data?.message || 'Failed to send contract upload request');
    }
  };

  const handleDownloadContract = async (requestId, crewId, contractName, crewName, useRequestSpecific = false) => {
    try {
      const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      // Use request-specific endpoint if available, otherwise use crew endpoint
      const endpoint = useRequestSpecific && requestId 
        ? `${apiBaseUrl}/admin/requests/${requestId}/contract?download=true`
        : `${apiBaseUrl}/admin/crew/${crewId}/contract?download=true`;
      
      if (!useRequestSpecific && !crewId) {
        toast.error('Crew ID is missing');
        return;
      }
      if (useRequestSpecific && !requestId) {
        toast.error('Request ID is missing');
        return;
      }
      
      // Use fetch to download with authentication
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Download failed' }));
        throw new Error(errorData.message || 'Download failed');
      }
      
      // Get blob from response
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      const fileName = contractName || `Contract_${crewName?.replace(/\s+/g, '_') || 'crew'}.pdf`;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
      
      toast.success('Contract document downloaded successfully');
    } catch (error) {
      console.error('Error downloading contract:', error);
      toast.error(error.message || 'Error downloading contract. Please try again.');
    }
  };

  const handleViewContract = async (requestId, crewId, useRequestSpecific = false) => {
    try {
      if (!useRequestSpecific && !crewId) {
        toast.error('Crew ID is missing');
        return;
      }
      if (useRequestSpecific && !requestId) {
        toast.error('Request ID is missing');
        return;
      }
      
      // Use request-specific endpoint if available, otherwise use crew endpoint
      const endpoint = useRequestSpecific && requestId
        ? `/admin/requests/${requestId}/contract`
        : `/admin/crew/${crewId}/contract`;
      
      // Show loading toast
      toast.loading('Loading contract document...', { id: 'view-contract' });
      
      // Fetch the file as blob using the API service (which includes auth headers)
      const response = await api.get(endpoint, {
        responseType: 'blob'
      });
      
      // Get content type from response headers
      const contentType = response.headers['content-type'] || 'application/pdf';
      
      // Create a blob URL and open it in a new tab
      const blob = new Blob([response.data], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const newWindow = window.open(url, '_blank');
      
      // Dismiss loading toast
      toast.dismiss('view-contract');
      
      // Clean up the URL after the window is closed or after a delay
      if (newWindow) {
        // Clean up after a delay to ensure the file is loaded
        setTimeout(() => {
          window.URL.revokeObjectURL(url);
        }, 5000); // Give more time for the file to load
      } else {
        // If popup was blocked, clean up immediately
        window.URL.revokeObjectURL(url);
        toast.error('Please allow popups to view the contract document');
      }
    } catch (error) {
      console.error('Error viewing contract:', error);
      // Dismiss loading toast if it's still showing
      toast.dismiss('view-contract');
      
      // Try to extract error message from blob response if available
      let errorMessage = 'Error viewing contract. Please try again.';
      if (error.response?.data instanceof Blob) {
        try {
          const text = await error.response.data.text();
          const json = JSON.parse(text);
          errorMessage = json.message || errorMessage;
        } catch (e) {
          // If parsing fails, use default message
        }
      } else {
        errorMessage = error.response?.data?.message || error.message || errorMessage;
      }
      
      toast.error(errorMessage);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = STATUS_OPTIONS.find(s => s.value === status);
    if (!statusConfig) {
      // Default badge for unknown status
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          {status || 'Unknown'}
        </span>
      );
    }
    
    const colorClasses = {
      yellow: 'bg-yellow-100 text-yellow-800',
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800',
      blue: 'bg-blue-100 text-blue-800',
      orange: 'bg-orange-100 text-orange-800',
      purple: 'bg-purple-100 text-purple-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[statusConfig.color] || 'bg-gray-100 text-gray-800'}`}>
        {statusConfig.label}
      </span>
    );
  };

  const getUrgencyBadge = (urgency) => {
    const urgencyClasses = {
      normal: 'bg-gray-100 text-gray-800',
      urgent: 'bg-orange-100 text-orange-800',
      asap: 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${urgencyClasses[urgency] || urgencyClasses.normal}`}>
        {urgency?.toUpperCase() || 'NORMAL'}
      </span>
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-requests-container min-h-screen bg-gray-50 flex page-layout-stable">
      {/* Sidebar */}
      <FixedSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
        notifications={[]}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      } transition-all duration-300 overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center py-3">
            <img 
                src="/Crewdex.png?v=1" 
                alt="Crewdex Logo" 
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
              />
              <h1 className="text-lg sm:text-xl ml-2 sm:ml-3 font-bold text-gray-900">Admin Requests</h1>
            </div>
          </div>
        </header>

        <div className="flex-1 py-3 sm:py-4 overflow-x-hidden overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden">
            {/* Bar to Respond Section - REMOVED - All buttons now in Actions column */}

            {/* Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="p-1.5 bg-blue-100 rounded-lg">
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Total Requests</p>
                    <p className="text-xl font-semibold text-gray-900">{total}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="p-1.5 bg-yellow-100 rounded-lg">
                      <Clock className="h-4 w-4 text-yellow-600" />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Pending</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {requests.filter(r => r.status === 'pending').length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="p-1.5 bg-green-100 rounded-lg">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Approved to View</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {requests.filter(r => r.status === 'approved_to_view').length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="p-1.5 bg-red-100 rounded-lg">
                      <X className="h-4 w-4 text-red-600" />
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-500">Rejected</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {requests.filter(r => r.status === 'rejected').length}
                    </p>
                  </div>
                </div>
              </div>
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
                        placeholder="Search requests..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                      />
                    </div>
                  </div>

                  {/* Filters */}
                  <div className="flex flex-wrap gap-2 sm:gap-4 w-full sm:w-auto">
                    <select
                      value={filters.status}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                      className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base flex-1 sm:flex-none min-w-[120px]"
                    >
                      <option value="">All Status</option>
                      {STATUS_OPTIONS.map(status => (
                        <option key={status.value} value={status.value}>{status.label}</option>
                      ))}
                    </select>

                    <select
                      value={filters.requestType}
                      onChange={(e) => handleFilterChange('requestType', e.target.value)}
                      className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base flex-1 sm:flex-none min-w-[120px]"
                    >
                      <option value="">All Types</option>
                      <option value="Interview Request">Interview Request</option>
                      <option value="Booking Request">Booking Request</option>
                      <option value="Hold Candidate">Hold Candidate</option>
                      <option value="More Information">More Information</option>
                    </select>

                    <select
                      value={filters.urgency}
                      onChange={(e) => handleFilterChange('urgency', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">All Urgency</option>
                      <option value="normal">Normal</option>
                      <option value="urgent">Urgent</option>
                      <option value="asap">ASAP</option>
                    </select>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button
                      onClick={fetchRequests}
                      className="flex items-center px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden stable-table">
              <div className="px-4 py-2 border-b border-gray-200">
                <h3 className="text-sm font-medium text-gray-900">Client Requests</h3>
              </div>
              <div className="table-container overflow-x-auto overflow-y-visible" style={{ maxWidth: '100%' }}>
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Client
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Crew Member
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Request Type
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Urgency
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contract Document
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {requests.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="px-3 sm:px-4 lg:px-6 py-8 text-center">
                          <MessageSquare className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs sm:text-sm text-gray-500">No requests found</p>
                        </td>
                      </tr>
                    ) : (() => {
                      // Group requests by crew member
                      const groupedByCrew = requests.reduce((acc, request) => {
                        const crewId = request.crew?._id || request.crew || 'unknown';
                        if (!acc[crewId]) {
                          acc[crewId] = {
                            crewId,
                            crew: request.crew,
                            client: request.client,
                            requests: []
                          };
                        }
                        acc[crewId].requests.push(request);
                        return acc;
                      }, {});

                      return Object.values(groupedByCrew).map((crewGroup) => {
                        const primaryRequest = crewGroup.requests[0]; // Use first request for main display
                        const allRequestTypes = crewGroup.requests.map(r => r.requestType);
                        const allStatuses = crewGroup.requests.map(r => r.status);
                        const allUrgencies = crewGroup.requests.map(r => r.urgency);
                        const latestDate = crewGroup.requests.sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt))[0]?.requestedAt;
                        
                        // Get contract from any request in the group
                        const crewId = primaryRequest.crew?._id;
                        const requestWithContract = crewGroup.requests.find(r => r.contractDocument) || primaryRequest;
                        const requestSpecificContract = requestWithContract.contractDocument;
                        const crewDocuments = primaryRequest.crew?.documents;
                        const crewLevelContract = crewDocuments?.contract;
                        const hasContract = requestSpecificContract || crewLevelContract;
                        const contractData = requestSpecificContract || crewLevelContract;
                        const useRequestSpecific = !!requestSpecificContract;
                        
                        // Check if any request has vessel assigned
                        const requestWithVessel = crewGroup.requests.find(r => r.vesselAssigned && r.assignedVesselName);
                        const hasVesselAssigned = !!requestWithVessel;
                        
                        return (
                        <tr key={crewGroup.crewId} className="hover:bg-gray-50 transition-colors">
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                  <Building className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                                </div>
                              </div>
                              <div className="ml-2 sm:ml-4">
                                <div className="text-xs sm:text-sm font-medium text-gray-900">{primaryRequest.client?.companyName || 'N/A'}</div>
                                <div className="text-xs sm:text-sm text-gray-500">{primaryRequest.client?.contactPerson || 'N/A'}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm font-medium text-gray-900">{primaryRequest.crew?.fullName || 'N/A'}</div>
                            <div className="text-xs sm:text-sm text-gray-500">{primaryRequest.crew?.rank || 'N/A'}</div>
                            {hasVesselAssigned && (
                              <div className="mt-1 flex items-center gap-1">
                                <Ship className="h-3 w-3 text-blue-600" />
                                <span className="text-xs text-blue-600 font-medium">Assigned: {requestWithVessel.assignedVesselName}</span>
                              </div>
                            )}
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {allRequestTypes.map((type, idx) => (
                                <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                  {type}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {allStatuses.map((status, idx) => (
                                <span key={idx}>
                                  {getStatusBadge(status)}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {allUrgencies.map((urgency, idx) => (
                                <span key={idx}>
                                  {getUrgencyBadge(urgency)}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{formatDate(latestDate)}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            {crewId && hasContract ? (
                              <div className="flex flex-col items-start gap-1">
                                <div className="flex items-center gap-1.5">
                                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                                  <span className="text-xs text-gray-700 truncate max-w-[120px]" title={contractData.name || 'Contract'}>
                                    {contractData.name || 'Contract'}
                                  </span>
                                  {useRequestSpecific && (
                                    <span className="text-xs text-blue-600 font-medium" title="Request-specific document">(Request)</span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 mt-1">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDownloadContract(requestWithContract._id, crewId, contractData.name, primaryRequest.crew?.fullName, useRequestSpecific);
                                    }}
                                    className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                                    title={`Download Contract for ${primaryRequest.crew?.fullName || 'Crew'}`}
                                  >
                                    <Download className="h-3 w-3 mr-0.5" />
                                    Download
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleViewContract(requestWithContract._id, crewId, useRequestSpecific);
                                    }}
                                    className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 transition-colors"
                                    title={`View Contract for ${primaryRequest.crew?.fullName || 'Crew'}`}
                                  >
                                    <Eye className="h-3 w-3 mr-0.5" />
                                    View
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-600" />
                                <span>Not uploaded</span>
                              </div>
                            )}
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-center">
                            <div className="flex items-center justify-center space-x-2 flex-wrap gap-1">
                              {/* Show actions for all requests in the group */}
                              {crewGroup.requests.map((request) => {
                                const needsResponse = barToRespondRequests.some(br => br._id === request._id);
                                const approveDisabled = disabledButtons[`approve_${request._id}`];
                                const meetingDisabled = disabledButtons[`meeting_${request._id}`];
                                const contractDisabled = disabledButtons[`contract_${request._id}`];
                                
                                return (
                                  <div key={request._id} className="flex flex-col gap-1 items-center">
                                    {/* Request Type Badge */}
                                    <span className="text-xs text-gray-600 font-medium">{request.requestType}</span>
                                    
                                    <div className="flex items-center gap-1 flex-wrap">
                                      {/* View Details - Always visible */}
                                      <button
                                        onClick={() => handleViewDetails(request._id)}
                                        className="inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                                        title={`View ${request.requestType} Details`}
                                      >
                                        <Eye className="h-3 w-3 mr-1" />
                                        View
                                      </button>

                                      {/* Approve to View - Only for pending status and needs response */}
                                      {needsResponse && request.status === 'pending' && (
                                        <button
                                          onClick={() => handleApproveToView(request._id)}
                                          disabled={approveDisabled}
                                          className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                                            approveDisabled
                                              ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                              : 'text-white bg-blue-600 hover:bg-blue-700'
                                          }`}
                                          title="Approve to View Documents"
                                        >
                                          <CheckCircle className="h-3 w-3 mr-1" />
                                          Approve
                                        </button>
                                      )}

                                      {/* Schedule Meeting - For approved_to_view, hold, or pending and needs response */}
                                      {needsResponse && ['approved_to_view', 'hold', 'pending'].includes(request.status) && (
                                        <button
                                          onClick={() => handleScheduleMeeting(request)}
                                          disabled={meetingDisabled}
                                          className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                                            meetingDisabled
                                              ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                              : 'text-white bg-purple-600 hover:bg-purple-700'
                                          }`}
                                          title="Schedule Interview Meeting"
                                        >
                                          <Calendar className="h-3 w-3 mr-1" />
                                          Meeting
                                        </button>
                                      )}

                                      {/* Request Contract - For hired status (always show, not just needsResponse) */}
                                      {request.status === 'hired' && (
                                        <button
                                          onClick={() => handleRequestContract(request._id)}
                                          disabled={contractDisabled}
                                          className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                                            contractDisabled
                                              ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                              : 'text-white bg-yellow-600 hover:bg-yellow-700'
                                          }`}
                                          title="Request Contract Upload"
                                        >
                                          <Upload className="h-3 w-3 mr-1" />
                                          Contract
                                        </button>
                                      )}

                                      {/* Request Vessel Assignment - For contract_uploaded status */}
                                      {request.status === 'contract_uploaded' && !request.vesselAssignmentRequested && !disabledButtons[`vessel_assign_${request._id}`] && (
                                        <button
                                          onClick={() => handleRequestVesselAssignment(request._id)}
                                          className="inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors text-white bg-blue-600 hover:bg-blue-700"
                                          title="Request Client to Assign Vessel"
                                        >
                                          <Ship className="h-3 w-3 mr-1" />
                                          Assign Vessel
                                        </button>
                                      )}

                                      {/* Respond - Hide if already responded (has adminResponse) */}
                                      {!request.adminResponse && (
                                        <button
                                          onClick={() => handleRespond(request)}
                                          className="inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
                                          title="Respond to Request"
                                        >
                                          <Edit className="h-3 w-3 mr-1" />
                                          Respond
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                        );
                      });
                    })()}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-3 flex justify-center">
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        currentPage === i + 1
                          ? 'z-10 bg-primary-50 border-primary-500 text-primary-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </nav>
              </div>
            )}

            {/* Quick Actions & Info - Table Bottom */}
            <div className="bg-white rounded-lg shadow p-3 mt-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Quick Actions & Info</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {/* Request Stats */}
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Request Stats</h4>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Requests:</span>
                      <span className="font-medium">{total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Pending:</span>
                      <span className="font-medium text-yellow-600">{requests.filter(r => r.status === 'pending').length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Approved to View:</span>
                      <span className="font-medium text-green-600">{requests.filter(r => r.status === 'approved_to_view').length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Rejected:</span>
                      <span className="font-medium text-red-600">{requests.filter(r => r.status === 'rejected').length}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Filters */}
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Quick Filters</h4>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => handleFilterChange('status', 'pending')}
                      className="w-full text-left px-3 py-1.5 text-xs bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors"
                    >
                      Show Pending Only
                    </button>
                    <button
                      onClick={() => handleFilterChange('status', 'approved_to_view')}
                      className="w-full text-left px-3 py-1.5 text-xs bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors"
                    >
                      Show Approved to View Only
                    </button>
                    <button
                      onClick={() => setFilters({
                        search: '',
                        status: '',
                        requestType: '',
                        urgency: ''
                      })}
                      className="w-full text-left px-3 py-1.5 text-xs bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </div>

                {/* Recent Requests */}
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Recent Requests</h4>
                  <div className="space-y-1.5 max-h-24 overflow-y-auto">
                    {requests.slice(0, 5).map((request) => (
                      <div key={request._id} className="text-xs text-gray-600 border-b border-gray-200 pb-2">
                        <div className="font-medium text-gray-900">{request.client?.companyName || 'N/A'}</div>
                        <div className="text-gray-500">{request.crew?.fullName} • {formatDate(request.requestedAt)}</div>
                        <div className="flex items-center mt-1">
                          {getStatusBadge(request.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Request Detail Modal */}
      {showDetailModal && selectedRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative mx-auto p-4 border w-full max-w-2xl shadow-2xl rounded-xl bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-2">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Request Details</h3>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                {/* Client Information */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Client Information</h4>
                  <div className="space-y-1.5">
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Company:</span>
                      <span className="text-gray-900">{selectedRequest.client?.companyName || 'N/A'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Contact:</span>
                      <span className="text-gray-900">{selectedRequest.client?.contactPerson || 'N/A'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Email:</span>
                      <span className="text-gray-900">{selectedRequest.client?.email || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                {/* Crew Information */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Crew Information</h4>
                  <div className="space-y-1.5">
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Name:</span>
                      <span className="text-gray-900">{selectedRequest.crew?.fullName || 'N/A'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Rank:</span>
                      <span className="text-gray-900">{selectedRequest.crew?.rank || 'N/A'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Nationality:</span>
                      <span className="text-gray-900">{selectedRequest.crew?.nationality || 'N/A'}</span>
                    </div>
                  </div>
                  
                  {/* Contract Document Section */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-blue-600" />
                      Contract Document
                    </h5>
                    {(() => {
                      // Priority: request-specific contract first, then crew-level contract
                      const requestContract = selectedRequest.contractDocument;
                      const crewContract = selectedRequest.crew?.documents?.contract;
                      const contract = requestContract || crewContract;
                      const useRequestSpecific = !!requestContract;
                      
                      return contract ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm text-gray-700">
                                {contract.name || 'Contract Document'}
                              </span>
                              {useRequestSpecific && (
                                <span className="text-xs text-blue-600 font-medium">(Request-specific)</span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-500">
                                {contract.uploadedAt 
                                  ? new Date(contract.uploadedAt).toLocaleDateString()
                                  : 'N/A'}
                              </span>
                              <button
                                onClick={() => handleDownloadContract(selectedRequest._id, selectedRequest.crew?._id, contract.name, selectedRequest.crew?.fullName, useRequestSpecific)}
                                className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                                title="Download Contract Document"
                              >
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </button>
                              <button
                                onClick={() => handleViewContract(selectedRequest._id, selectedRequest.crew?._id, useRequestSpecific)}
                                className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700 transition-colors"
                                title="View Contract Document"
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <AlertCircle className="h-4 w-4 text-yellow-600" />
                          <span>Contract document not uploaded yet</span>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Request Details */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Request Details</h4>
                  <div className="space-y-1.5">
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Type:</span>
                      <span className="text-gray-900">{selectedRequest.requestType || 'N/A'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Status:</span>
                      <span className="text-gray-900">{getStatusBadge(selectedRequest.status)}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Urgency:</span>
                      <span className="text-gray-900">{getUrgencyBadge(selectedRequest.urgency)}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Date:</span>
                      <span className="text-gray-900">{formatDate(selectedRequest.requestedAt)}</span>
                    </div>
                    {selectedRequest.message && (
                      <div>
                        <span className="font-medium text-gray-700 block mb-2">Message:</span>
                        <p className="text-gray-900 bg-gray-50 p-3 rounded">{selectedRequest.message}</p>
                      </div>
                    )}
                    {selectedRequest.adminResponse && (
                      <div>
                        <span className="font-medium text-gray-700 block mb-2">Admin Response:</span>
                        <p className="text-gray-900 bg-blue-50 p-3 rounded">{selectedRequest.adminResponse}</p>
                      </div>
                    )}
                    {selectedRequest.interviewScheduled && selectedRequest.meetingLink && (
                      <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-purple-600" />
                          Interview Meeting Scheduled
                        </h5>
                        <div className="space-y-1.5 text-sm">
                          <div className="flex">
                            <span className="font-medium text-gray-700 w-24">Platform:</span>
                            <span className="text-gray-900">{selectedRequest.meetingPlatform || 'N/A'}</span>
                          </div>
                          {selectedRequest.interviewDate && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-24">Date:</span>
                              <span className="text-gray-900">{new Date(selectedRequest.interviewDate).toLocaleDateString()}</span>
                            </div>
                          )}
                          <div className="flex">
                            <span className="font-medium text-gray-700 w-24">Link:</span>
                            <a 
                              href={selectedRequest.meetingLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 underline break-all"
                            >
                              {selectedRequest.meetingLink}
                            </a>
                          </div>
                          {selectedRequest.meetingNotes && (
                            <div>
                              <span className="font-medium text-gray-700 block mb-1">Notes:</span>
                              <p className="text-gray-900">{selectedRequest.meetingNotes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    {selectedRequest.flightTicket && selectedRequest.flightTicket.ticketNumber && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                        <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                          Flight Ticket Details
                        </h5>
                        <div className="space-y-1.5 text-sm">
                          <div className="flex">
                            <span className="font-medium text-gray-700 w-28">Ticket #:</span>
                            <span className="text-gray-900">{selectedRequest.flightTicket.ticketNumber}</span>
                          </div>
                          <div className="flex">
                            <span className="font-medium text-gray-700 w-28">Airline:</span>
                            <span className="text-gray-900">{selectedRequest.flightTicket.airline || 'N/A'}</span>
                          </div>
                          {selectedRequest.flightTicket.departureDate && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">Departure:</span>
                              <span className="text-gray-900">
                                {new Date(selectedRequest.flightTicket.departureDate).toLocaleDateString()} 
                                {selectedRequest.flightTicket.departureTime && ` at ${selectedRequest.flightTicket.departureTime}`}
                              </span>
                            </div>
                          )}
                          {selectedRequest.flightTicket.arrivalDate && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">Arrival:</span>
                              <span className="text-gray-900">
                                {new Date(selectedRequest.flightTicket.arrivalDate).toLocaleDateString()} 
                                {selectedRequest.flightTicket.arrivalTime && ` at ${selectedRequest.flightTicket.arrivalTime}`}
                              </span>
                            </div>
                          )}
                          {selectedRequest.flightTicket.departureAirport && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">From:</span>
                              <span className="text-gray-900">{selectedRequest.flightTicket.departureAirport}</span>
                            </div>
                          )}
                          {selectedRequest.flightTicket.arrivalAirport && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">To:</span>
                              <span className="text-gray-900">{selectedRequest.flightTicket.arrivalAirport}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Vessel Assignment Information */}
                    {selectedRequest.vesselAssigned && selectedRequest.assignedVesselName && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                          <Ship className="h-4 w-4 mr-2 text-blue-600" />
                          Vessel Assignment
                        </h5>
                        <div className="space-y-1.5 text-sm">
                          <div className="flex">
                            <span className="font-medium text-gray-700 w-28">Vessel:</span>
                            <span className="text-gray-900 font-semibold">{selectedRequest.assignedVesselName}</span>
                          </div>
                          {selectedRequest.joiningDate && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">Joining Date:</span>
                              <span className="text-gray-900">{new Date(selectedRequest.joiningDate).toLocaleDateString()}</span>
                            </div>
                          )}
                          {selectedRequest.joiningPort && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">Joining Port:</span>
                              <span className="text-gray-900">{selectedRequest.joiningPort}</span>
                            </div>
                          )}
                          {selectedRequest.joiningLocation && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">Location:</span>
                              <span className="text-gray-900">{selectedRequest.joiningLocation}</span>
                            </div>
                          )}
                          {selectedRequest.assignedAt && (
                            <div className="flex">
                              <span className="font-medium text-gray-700 w-28">Assigned At:</span>
                              <span className="text-gray-900">{new Date(selectedRequest.assignedAt).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2 flex-wrap gap-2">
                {/* Approve to View - Only for pending status */}
                {selectedRequest.status === 'pending' && (
                  <button
                    onClick={() => {
                      handleApproveToView(selectedRequest._id);
                      setShowDetailModal(false);
                    }}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve to View
                  </button>
                )}

                {/* Schedule Meeting - For approved_to_view, hold, or pending */}
                {['approved_to_view', 'hold', 'pending'].includes(selectedRequest.status) && (
                  <button
                    onClick={() => {
                      handleScheduleMeeting(selectedRequest);
                      setShowDetailModal(false);
                    }}
                    className="px-4 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </button>
                )}

                {/* Request Contract - For hired status */}
                {selectedRequest.status === 'hired' && (
                  <button
                    onClick={() => {
                      handleRequestContract(selectedRequest._id);
                      setShowDetailModal(false);
                    }}
                    className="px-3 py-1.5 text-sm bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center"
                  >
                    <Upload className="h-3 w-3 inline mr-1" />
                    Request Contract
                  </button>
                )}

                {/* Request Vessel Assignment - For contract_uploaded status */}
                {selectedRequest.status === 'contract_uploaded' && !selectedRequest.vesselAssignmentRequested && (
                  <button
                    onClick={() => {
                      handleRequestVesselAssignment(selectedRequest._id);
                      setShowDetailModal(false);
                    }}
                    className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                  >
                    <Ship className="h-3 w-3 inline mr-1" />
                    Assign Vessel
                  </button>
                )}

                {/* Respond - Only show if no adminResponse */}
                {!selectedRequest.adminResponse && (
                  <button
                    onClick={() => handleRespond(selectedRequest)}
                    className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                  >
                    <Edit className="h-3 w-3 inline mr-1" />
                    Respond
                  </button>
                )}

                <button
                  onClick={() => setShowDetailModal(false)}
                  className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Meeting Scheduling Modal */}
      {showMeetingModal && selectedRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative mx-auto p-4 border w-full max-w-md shadow-2xl rounded-xl bg-white">
            <div className="mt-2">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Schedule Meeting</h3>
                <button
                  onClick={() => setShowMeetingModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Meeting Platform</label>
                  <select
                    value={meetingForm.meetingPlatform}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, meetingPlatform: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="Google Meet">Google Meet</option>
                    <option value="Microsoft Teams">Microsoft Teams</option>
                    <option value="Zoom">Zoom</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Meeting Link *</label>
                  <input
                    type="text"
                    value={meetingForm.meetingLink}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, meetingLink: e.target.value }))}
                    placeholder="https://meet.google.com/xxx-xxxx-xxx"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Interview Date (Optional)</label>
                  <input
                    type="date"
                    value={meetingForm.interviewDate}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, interviewDate: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Meeting Notes (Optional)</label>
                  <textarea
                    value={meetingForm.meetingNotes}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, meetingNotes: e.target.value }))}
                    rows={3}
                    placeholder="Add any additional notes or instructions..."
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={() => setShowMeetingModal(false)}
                  className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitMeeting}
                  className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  <Calendar className="h-3 w-3 inline mr-1" />
                  Schedule Meeting
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Onboard Modal with Flight Ticket Form */}
      {showOnboardModal && selectedRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative mx-auto p-4 border w-full max-w-2xl shadow-2xl rounded-xl bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-2">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Successfully Onboard Candidate</h3>
                <button
                  onClick={() => setShowOnboardModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-3">
                <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    <strong>Candidate:</strong> {selectedRequest.crew?.fullName || 'N/A'} ({selectedRequest.crew?.rank || 'N/A'})
                  </p>
                  <p className="text-sm text-green-800 mt-1">
                    <strong>Client:</strong> {selectedRequest.client?.companyName || 'N/A'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Ticket Number *</label>
                    <input
                      type="text"
                      value={flightTicketForm.ticketNumber}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, ticketNumber: e.target.value }))}
                      placeholder="e.g., ABC123456"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Airline *</label>
                    <input
                      type="text"
                      value={flightTicketForm.airline}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, airline: e.target.value }))}
                      placeholder="e.g., Emirates, Qatar Airways"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Departure Date</label>
                    <input
                      type="date"
                      value={flightTicketForm.departureDate}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, departureDate: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Departure Time</label>
                    <input
                      type="time"
                      value={flightTicketForm.departureTime}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, departureTime: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Arrival Date</label>
                    <input
                      type="date"
                      value={flightTicketForm.arrivalDate}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, arrivalDate: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Arrival Time</label>
                    <input
                      type="time"
                      value={flightTicketForm.arrivalTime}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, arrivalTime: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Departure Airport</label>
                    <input
                      type="text"
                      value={flightTicketForm.departureAirport}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, departureAirport: e.target.value }))}
                      placeholder="e.g., DXB, JFK"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Arrival Airport</label>
                    <input
                      type="text"
                      value={flightTicketForm.arrivalAirport}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, arrivalAirport: e.target.value }))}
                      placeholder="e.g., LHR, SIN"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Flight Ticket Document URL (Optional)</label>
                    <input
                      type="url"
                      value={flightTicketForm.documentUrl}
                      onChange={(e) => setFlightTicketForm(prev => ({ ...prev, documentUrl: e.target.value }))}
                      placeholder="https://example.com/ticket.pdf"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>

                <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                  <p className="text-xs text-yellow-800">
                    <strong>Note:</strong> After submitting, the candidate will be marked as "Successfully Onboarded" and the client will receive a notification with flight ticket details.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={() => setShowOnboardModal(false)}
                  className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleOnboard(selectedRequest._id)}
                  disabled={!flightTicketForm.ticketNumber || !flightTicketForm.airline}
                  className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  <CheckCircle className="h-3 w-3 inline mr-1" />
                  Successfully Onboard
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Response Modal */}
      {showResponseModal && selectedRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative mx-auto p-4 border w-full max-w-md shadow-2xl rounded-xl bg-white">
            <div className="mt-2">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Respond to Request</h3>
                <button
                  onClick={() => setShowResponseModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Status</label>
                  <select
                    value={responseForm.status}
                    onChange={(e) => setResponseForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    {STATUS_OPTIONS.map(status => (
                      <option key={status.value} value={status.value}>{status.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Response</label>
                  <textarea
                    value={responseForm.adminResponse}
                    onChange={(e) => setResponseForm(prev => ({ ...prev, adminResponse: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter your response..."
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={() => setShowResponseModal(false)}
                  className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitResponse}
                  className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Send className="h-3 w-3 inline mr-1" />
                  Send Response
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRequests;
