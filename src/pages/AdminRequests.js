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
    { value: 'approved', label: 'Approved', color: 'green' },
    { value: 'rejected', label: 'Rejected', color: 'red' },
    { value: 'completed', label: 'Completed', color: 'blue' }
  ];

  useEffect(() => {
    console.log('AdminRequests useEffect triggered:', { currentPage, filters, user });
    fetchRequests();
  }, [currentPage, filters]);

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
      await api.patch(`/admin/requests/${selectedRequest._id}/respond`, responseForm);
      setShowResponseModal(false);
      setShowDetailModal(false);
      fetchRequests();
    } catch (error) {
      console.error('Error responding to request:', error);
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
    if (!statusConfig) return null;
    
    const colorClasses = {
      yellow: 'bg-yellow-100 text-yellow-800',
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800',
      blue: 'bg-blue-100 text-blue-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[statusConfig.color]}`}>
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
                    <p className="text-xs font-medium text-gray-500">Approved</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {requests.filter(r => r.status === 'approved').length}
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
                    ) : (
                      requests.map((request) => {
                        // Get contract for THIS specific request
                        // Priority: 1. request.contractDocument (request-specific), 2. request.crew?.documents?.contract (crew-level)
                        const crewId = request.crew?._id;
                        const requestSpecificContract = request.contractDocument;
                        const crewDocuments = request.crew?.documents;
                        const crewLevelContract = crewDocuments?.contract;
                        
                        // Use request-specific contract if available, otherwise fall back to crew-level contract
                        const hasContract = requestSpecificContract || crewLevelContract;
                        const contractData = requestSpecificContract || crewLevelContract;
                        const useRequestSpecific = !!requestSpecificContract;
                        
                        console.log(`[ROW RENDER] Request ${request._id}:`, {
                          requestId: request._id,
                          crewId: crewId,
                          crewName: request.crew?.fullName,
                          hasRequestSpecificContract: !!requestSpecificContract,
                          hasCrewLevelContract: !!crewLevelContract,
                          useRequestSpecific: useRequestSpecific,
                          contractData: contractData,
                          contractName: contractData?.name
                        });
                        
                        return (
                        <tr key={request._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                  <Building className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                                </div>
                              </div>
                              <div className="ml-2 sm:ml-4">
                                <div className="text-xs sm:text-sm font-medium text-gray-900">{request.client?.companyName || 'N/A'}</div>
                                <div className="text-xs sm:text-sm text-gray-500">{request.client?.contactPerson || 'N/A'}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm font-medium text-gray-900">{request.crew?.fullName || 'N/A'}</div>
                            <div className="text-xs sm:text-sm text-gray-500">{request.crew?.rank || 'N/A'}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{request.requestType || 'N/A'}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(request.status)}
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            {getUrgencyBadge(request.urgency)}
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{formatDate(request.requestedAt)}</div>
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
                                      console.log(`[DOWNLOAD] Request ${request._id}, Crew ${crewId}, UseRequestSpecific: ${useRequestSpecific}, Contract:`, contractData);
                                      handleDownloadContract(request._id, crewId, contractData.name, request.crew?.fullName, useRequestSpecific);
                                    }}
                                    className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                                    title={`Download Contract for ${request.crew?.fullName || 'Crew'}`}
                                  >
                                    <Download className="h-3 w-3 mr-0.5" />
                                    Download
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      console.log(`[VIEW] Request ${request._id}, Crew ${crewId}, UseRequestSpecific: ${useRequestSpecific}, Contract:`, contractData);
                                      handleViewContract(request._id, crewId, useRequestSpecific);
                                    }}
                                    className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 transition-colors"
                                    title={`View Contract for ${request.crew?.fullName || 'Crew'}`}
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
                              <button
                                onClick={() => handleViewDetails(request._id)}
                                className="inline-flex items-center px-2 sm:px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </button>
                              {request.requestType === 'Interview Request' && (
                                <button
                                  onClick={() => handleRequestContractUpload(request._id)}
                                  className="inline-flex items-center px-2 sm:px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
                                  title="Request client to upload contract document"
                                >
                                  <FileText className="h-3 w-3 mr-1" />
                                  Request Contract
                                </button>
                              )}
                              <button
                                onClick={() => handleRespond(request)}
                                className="inline-flex items-center px-2 sm:px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Respond
                              </button>
                            </div>
                          </td>
                        </tr>
                        );
                      })
                    )}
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
                      <span className="text-gray-600">Approved:</span>
                      <span className="font-medium text-green-600">{requests.filter(r => r.status === 'approved').length}</span>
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
                      onClick={() => handleFilterChange('status', 'approved')}
                      className="w-full text-left px-3 py-1.5 text-xs bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors"
                    >
                      Show Approved Only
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
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2 flex-wrap gap-2">
                {selectedRequest.requestType === 'Interview Request' && (
                  <button
                    onClick={() => {
                      handleRequestContractUpload(selectedRequest._id);
                      setShowDetailModal(false);
                    }}
                    className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                  >
                    <Upload className="h-3 w-3 inline mr-1" />
                    Request Contract Upload
                  </button>
                )}
                <button
                  onClick={() => handleRespond(selectedRequest)}
                  className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                >
                  <Edit className="h-3 w-3 inline mr-1" />
                  Respond
                </button>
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
