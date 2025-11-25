import {
    AlertCircle,
    Building,
    Calendar,
    Check,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Clock,
    Download,
    ExternalLink,
    Eye,
    FileText,
    MessageSquare,
    Plane,
    RefreshCw,
    Search,
    Ship,
    Upload,
    X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ClientSidebar from '../components/ClientSidebar';
import '../components/PageLayout.css';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';

const ClientRequestsContent = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [searchParams, setSearchParams] = useSearchParams();

    // This is now only for client context
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showFollowUpModal, setShowFollowUpModal] = useState(false);
    const [showContractUploadModal, setShowContractUploadModal] = useState(false);
    const [contractFile, setContractFile] = useState(null);
    const [uploadingContract, setUploadingContract] = useState(false);
    const [showAssignVesselModal, setShowAssignVesselModal] = useState(false);
    const [vessels, setVessels] = useState([]);
    const [assignVesselForm, setAssignVesselForm] = useState({
        vesselId: '',
        joiningDate: new Date().toISOString().split('T')[0],
        joiningPort: '',
        joiningLocation: ''
    });
    const [flightRequestsMap, setFlightRequestsMap] = useState({}); // Map crewId/clientId to flight request

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [limit] = useState(10);

    // Filters - Initialize from URL params
    const [filters, setFilters] = useState({
        search: '',
        status: searchParams.get('status') || ''
    });

    // Update filters when URL params change
    useEffect(() => {
        const statusParam = searchParams.get('status');
        if (statusParam) {
            setFilters(prev => ({ ...prev, status: statusParam }));
        }
    }, [searchParams]);


    // Follow-up form
    const [followUpForm, setFollowUpForm] = useState({
        clientMessage: ''
    });

    const STATUS_OPTIONS = [
        { value: 'pending', label: 'Pending', color: 'yellow' },
        { value: 'approved', label: 'Approved', color: 'green' },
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

    useEffect(() => {
        console.log('ClientRequests useEffect triggered:', { currentPage, filters, user });
        fetchRequests();
        fetchVessels();
        fetchFlightRequests();
    }, [currentPage, filters]);

    const fetchFlightRequests = async () => {
        try {
            const response = await api.get('/flight-requests/my-requests?limit=1000');
            const requests = response.data.requests || [];

            // Create a map: crewId -> flight request
            const map = {};
            requests.forEach(req => {
                if (req.crewId) {
                    map[req.crewId] = req;
                }
            });

            setFlightRequestsMap(map);
        } catch (error) {
            console.error('Error fetching flight requests:', error);
            // Don't show toast - this is background fetch
        }
    };

    const fetchVessels = async () => {
        try {
            const response = await api.get('/client/vessels');
            setVessels(response.data?.vessels || []);
        } catch (error) {
            console.error('Error fetching vessels:', error);
            setVessels([]);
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

            console.log('Fetching client requests with params:', params.toString());
            console.log('User context:', { user: user?.email });

            // Use client endpoint for client requests page
            const endpoint = '/client/requests';
            console.log('API endpoint:', endpoint);

            const response = await api.get(`${endpoint}?${params}`);
            console.log('Requests response:', response.data);
            console.log('Response structure:', {
                hasRequests: !!response.data.requests,
                requestsLength: response.data.requests?.length,
                total: response.data.total,
                totalPages: response.data.totalPages
            });

            console.log('Setting requests data:', {
                requestsCount: response.data.requests?.length,
                firstRequest: response.data.requests?.[0],
                clientData: response.data.requests?.[0]?.client
            });

            setRequests(response.data.requests || []);
            setTotalPages(response.data.totalPages || 1);
            setTotal(response.data.total || 0);
        } catch (error) {
            console.error('Error fetching requests:', error);
            console.error('Error details:', {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data
            });
            // Ensure requests is always an array even on error
            setRequests([]);
            setTotalPages(1);
            setTotal(0);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        console.log('Filter changed:', key, value);
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const handleViewDetails = async (requestId) => {
        try {
            const response = await api.get(`/client/requests/${requestId}`);
            setSelectedRequest(response.data);
            setShowDetailModal(true);
            // Hide sidebar when modal opens
            setSidebarOpen(false);
        } catch (error) {
            console.error('Error fetching request details:', error);
        }
    };


    const handleAddFollowUp = (request) => {
        setSelectedRequest(request);
        setFollowUpForm({ clientMessage: '' });
        setShowFollowUpModal(true);
        // Hide sidebar when modal opens
        setSidebarOpen(false);
    };

    const handleSubmitFollowUp = async () => {
        try {
            await api.patch(`/client/requests/${selectedRequest._id}/follow-up`, followUpForm);
            toast.success('Follow-up message sent successfully!');
            setShowFollowUpModal(false);
            setShowDetailModal(false);
            // Restore sidebar when modal closes
            setSidebarOpen(true);
            fetchRequests();
        } catch (error) {
            console.error('Error adding follow-up:', error);
            toast.error(error.response?.data?.message || 'Failed to send follow-up');
        }
    };

    const handleMarkAsHired = async (requestId) => {
        try {
            const response = await api.patch(`/client/requests/${requestId}/hired`, {
                message: 'Candidate passed the interview and is marked as hired'
            });
            toast.success('Candidate marked as hired successfully! Admin will request contract documents.');
            fetchRequests();
            if (showDetailModal) {
                setShowDetailModal(false);
                setSidebarOpen(true);
            }
        } catch (error) {
            console.error('Error marking as hired:', error);
            console.error('Error response:', error.response?.data);

            // Extract error message from different possible formats
            let errorMessage = 'Failed to mark as hired';
            if (error.response?.data) {
                if (error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else if (error.response.data.errors && Array.isArray(error.response.data.errors)) {
                    errorMessage = error.response.data.errors.map(e => e.msg || e.message).join(', ');
                } else if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                }
            }

            toast.error(errorMessage);
        }
    };

    const handleMarkAsRejected = async (requestId) => {
        if (!window.confirm('Are you sure you want to reject this candidate? This action cannot be undone.')) {
            return;
        }
        try {
            const response = await api.patch(`/client/requests/${requestId}/reject`, {
                message: 'Candidate did not pass the interview and is marked as rejected'
            });
            toast.success('Candidate marked as rejected successfully.');
            fetchRequests();
            if (showDetailModal) {
                setShowDetailModal(false);
                setSidebarOpen(true);
            }
        } catch (error) {
            console.error('Error marking as rejected:', error);
            console.error('Error response:', error.response?.data);

            // Extract error message from different possible formats
            let errorMessage = 'Failed to mark as rejected';
            if (error.response?.data) {
                if (error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else if (error.response.data.errors && Array.isArray(error.response.data.errors)) {
                    errorMessage = error.response.data.errors.map(e => e.msg || e.message).join(', ');
                } else if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                }
            }

            toast.error(errorMessage);
        }
    };

    const handleContractUpload = (request) => {
        setSelectedRequest(request);
        setContractFile(null);
        setShowContractUploadModal(true);
    };

    const handleHoldCandidate = async (requestId) => {
        try {
            await api.patch(`/client/requests/${requestId}/hold`, {
                message: 'Client wants to hold this candidate'
            });
            toast.success('Candidate put on hold successfully!');
            fetchRequests();
            if (showDetailModal) {
                setShowDetailModal(false);
                setSidebarOpen(true);
            }
        } catch (error) {
            console.error('Error holding candidate:', error);
            toast.error(error.response?.data?.message || 'Failed to hold candidate');
        }
    };

    const handleScheduleInterview = async (requestId) => {
        try {
            await api.patch(`/client/requests/${requestId}/schedule-interview`, {
                message: 'Client wants to schedule an interview with this candidate'
            });
            toast.success('Interview request submitted successfully! Admin will schedule the meeting.');
            fetchRequests();
            if (showDetailModal) {
                setShowDetailModal(false);
                setSidebarOpen(true);
            }
        } catch (error) {
            console.error('Error scheduling interview:', error);
            toast.error(error.response?.data?.message || 'Failed to schedule interview request');
        }
    };

    const handleSubmitContractUpload = async () => {
        if (!contractFile) {
            toast.error('Please select a contract file');
            return;
        }

        try {
            setUploadingContract(true);
            const formData = new FormData();
            formData.append('contract', contractFile);
            formData.append('requestId', selectedRequest._id);

            await api.post(`/client/crew/${selectedRequest.crew._id}/upload-contract`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            toast.success('Contract document uploaded successfully! You can now create flight request if needed.');
            setShowContractUploadModal(false);
            setContractFile(null);
            setShowDetailModal(false);
            setSidebarOpen(true);
            fetchRequests();

            // Option to navigate to flight request page
            if (window.confirm('Contract uploaded successfully! Would you like to create a flight request now?')) {
                navigate(`/client/flight-request?crewId=${selectedRequest.crew._id}&crewName=${encodeURIComponent(selectedRequest.crew.fullName)}`);
            }
        } catch (error) {
            console.error('Error uploading contract:', error);
            toast.error(error.response?.data?.message || 'Failed to upload contract');
        } finally {
            setUploadingContract(false);
        }
    };

    const handleAssignVessel = async () => {
        if (!assignVesselForm.vesselId) {
            toast.error('Please select a vessel');
            return;
        }
        if (!assignVesselForm.joiningDate) {
            toast.error('Please select joining date');
            return;
        }

        try {
            await api.post(`/client/requests/${selectedRequest._id}/assign-vessel`, assignVesselForm);
            toast.success('Crew assigned to vessel successfully!');
            setShowAssignVesselModal(false);
            setShowDetailModal(false);
            setSidebarOpen(true);
            fetchRequests();
        } catch (error) {
            console.error('Error assigning vessel:', error);
            toast.error(error.response?.data?.message || 'Failed to assign vessel');
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = STATUS_OPTIONS.find(s => s.value === status);
        if (!statusConfig) {
            return (
                <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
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
            <span className={`px-2 py-1 text-xs rounded-full ${colorClasses[statusConfig.color] || 'bg-gray-100 text-gray-800'}`}>
                {statusConfig.label}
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

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <ClientSidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                user={user}
                logout={logout}
                notifications={[]}
            />

            {/* Main Content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
                } overflow-x-hidden`}>
                {/* Header */}
                <header className="bg-white shadow">
                    <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
                        <div className="flex items-center py-3">
                            <img
                                src="/Crewdex.png?v=1"
                                alt="Crewdex Logo"
                                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
                            />
                            <h1 className="text-xl font-bold text-gray-900">
                                My Requests
                            </h1>
                        </div>
                    </div>
                </header>

                <div className="flex-1 py-4">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                                            {requests?.filter(r => r.status === 'pending').length || 0}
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
                                            {requests?.filter(r => r.status === 'approved').length || 0}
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
                                            {requests?.filter(r => r.status === 'rejected').length || 0}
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
                                    <div className="flex flex-wrap gap-4">
                                        <select
                                            value={filters.status}
                                            onChange={(e) => handleFilterChange('status', e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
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
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="px-4 py-2 border-b border-gray-200">
                                <h3 className="text-sm font-medium text-gray-900">My Requests</h3>
                            </div>
                            <div className="overflow-x-auto max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50 sticky top-0 z-10">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Company
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Crew Member
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Request Type
                                            </th>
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
                                                <td colSpan="6" className="px-6 py-12 text-center">
                                                    <div className="flex justify-center">
                                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : !requests || requests.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                                    <div className="flex flex-col items-center">
                                                        <AlertCircle className="h-8 w-8 text-gray-400 mb-2" />
                                                        <p className="text-sm font-medium text-gray-900 mb-1">No requests found</p>
                                                        <p className="text-xs text-gray-500">Try adjusting your search or filter criteria</p>
                                                    </div>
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
                                                const latestDate = crewGroup.requests.sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt))[0]?.requestedAt;

                                                return (
                                                    <tr key={crewGroup.crewId} className="hover:bg-gray-50">
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex items-center">
                                                                <div className="flex-shrink-0 h-10 w-10">
                                                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                                                        <Building className="h-5 w-5 text-blue-600" />
                                                                    </div>
                                                                </div>
                                                                <div className="ml-4">
                                                                    <div className="text-sm font-medium text-gray-900">{user?.companyName || 'N/A'}</div>
                                                                    <div className="text-sm text-gray-500">{user?.contactPerson || 'N/A'}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm font-medium text-gray-900">{primaryRequest.crew?.fullName || 'N/A'}</div>
                                                            <div className="text-sm text-gray-500">{primaryRequest.crew?.rank || 'N/A'}</div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex flex-wrap gap-1">
                                                                {allRequestTypes.map((type, idx) => (
                                                                    <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                                                        {type}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex flex-wrap gap-1">
                                                                {allStatuses.map((status, idx) => (
                                                                    <span key={idx}>
                                                                        {getStatusBadge(status)}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            {latestDate ? formatDate(latestDate) : 'N/A'}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                            <div className="flex justify-end space-x-2 flex-wrap gap-1">
                                                                {/* Show actions for all requests in the group */}
                                                                {crewGroup.requests.map((request) => (
                                                                    <div key={request._id} className="flex flex-col gap-1 items-center">
                                                                        {/* Request Type Badge */}
                                                                        <span className="text-xs text-gray-600 font-medium">{request.requestType}</span>

                                                                        <div className="flex items-center gap-1">
                                                                            <button
                                                                                onClick={() => handleViewDetails(request._id)}
                                                                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                                                                                title={`View ${request.requestType} Details`}
                                                                            >
                                                                                <Eye className="h-4 w-4" />
                                                                            </button>
                                                                            {request.status === 'approved_to_view' && (
                                                                                <>
                                                                                    <button
                                                                                        onClick={() => handleHoldCandidate(request._id)}
                                                                                        className="text-orange-600 hover:text-orange-900 p-1 rounded hover:bg-orange-50"
                                                                                        title="Hold Candidate"
                                                                                    >
                                                                                        <Clock className="h-4 w-4" />
                                                                                    </button>
                                                                                    <button
                                                                                        onClick={() => handleScheduleInterview(request._id)}
                                                                                        className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50"
                                                                                        title="Schedule Interview Request"
                                                                                    >
                                                                                        <Calendar className="h-4 w-4" />
                                                                                    </button>
                                                                                </>
                                                                            )}
                                                                            {request.status === 'interview_scheduled' && (
                                                                                <>
                                                                                    <button
                                                                                        onClick={() => handleMarkAsHired(request._id)}
                                                                                        className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                                                                                        title="Mark as Hired"
                                                                                    >
                                                                                        <CheckCircle className="h-4 w-4" />
                                                                                    </button>
                                                                                    <button
                                                                                        onClick={() => handleMarkAsRejected(request._id)}
                                                                                        className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                                                                                        title="Mark as Rejected"
                                                                                    >
                                                                                        <X className="h-4 w-4" />
                                                                                    </button>
                                                                                </>
                                                                            )}
                                                                            {request.status === 'contract_requested' && (
                                                                                <button
                                                                                    onClick={() => handleContractUpload(request)}
                                                                                    className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50"
                                                                                    title="Upload Contract"
                                                                                >
                                                                                    <Upload className="h-4 w-4" />
                                                                                </button>
                                                                            )}
                                                                            {request.status === 'contract_uploaded' && (
                                                                                <button
                                                                                    onClick={() => navigate(`/client/flight-request?crewId=${request.crew._id}&crewName=${encodeURIComponent(request.crew.fullName)}`)}
                                                                                    className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50"
                                                                                    title="Create Flight Request"
                                                                                >
                                                                                    <Plane className="h-4 w-4" />
                                                                                </button>
                                                                            )}
                                                                            {/* Assign Vessel - For contract_uploaded and onboarded status */}
                                                                            {(request.status === 'contract_uploaded' || request.status === 'onboarded') && !request.vesselAssigned && (
                                                                                <button
                                                                                    onClick={() => {
                                                                                        setSelectedRequest(request);
                                                                                        setAssignVesselForm({
                                                                                            vesselId: '',
                                                                                            joiningDate: new Date().toISOString().split('T')[0],
                                                                                            joiningPort: '',
                                                                                            joiningLocation: ''
                                                                                        });
                                                                                        setShowAssignVesselModal(true);
                                                                                    }}
                                                                                    className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                                                                                    title="Assign Vessel"
                                                                                >
                                                                                    <Ship className="h-4 w-4" />
                                                                                </button>
                                                                            )}

                                                                            {/* Download Ticket - Check flight request status */}
                                                                            {(() => {
                                                                                const crewId = request.crew?._id || request.crew;
                                                                                const flightRequest = flightRequestsMap[crewId];

                                                                                // Show download button if:
                                                                                // 1. Request is onboarded and has flightTicket, OR
                                                                                // 2. Flight request exists and has ticket (and status is not booking_under_processing)
                                                                                const hasTicket = (request.status === 'onboarded' && request.flightTicket?.documentUrl) ||
                                                                                    (flightRequest && flightRequest.ticket && flightRequest.ticket.url);
                                                                                const isBookingProcess = flightRequest && flightRequest.status === 'booking_under_processing';
                                                                                const canDownload = hasTicket && !isBookingProcess;

                                                                                if (hasTicket || (request.status === 'onboarded' && flightRequest)) {
                                                                                    return (
                                                                                        <button
                                                                                            onClick={(e) => {
                                                                                                e.stopPropagation();
                                                                                                if (isBookingProcess) {
                                                                                                    toast.info('Ticket download is disabled while booking is under processing.');
                                                                                                    return;
                                                                                                }

                                                                                                // Try flight request ticket first, then request flightTicket
                                                                                                if (flightRequest && flightRequest.ticket && flightRequest.ticket.url) {
                                                                                                    const token = localStorage.getItem('token');
                                                                                                    const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://https://crewdex.com.au/api';
                                                                                                    const url = `${apiBaseUrl}/flight-requests/${flightRequest._id}/ticket?token=${token}&download=true`;
                                                                                                    window.open(url, '_blank');
                                                                                                } else if (request.flightTicket && request.flightTicket.documentUrl) {
                                                                                                    window.open(request.flightTicket.documentUrl, '_blank');
                                                                                                } else {
                                                                                                    handleViewDetails(request._id);
                                                                                                    setTimeout(() => {
                                                                                                        toast.info('Flight ticket details are available. Please check the request details for ticket information.');
                                                                                                    }, 500);
                                                                                                }
                                                                                            }}
                                                                                            disabled={isBookingProcess}
                                                                                            className={`p-1 rounded transition-colors ${isBookingProcess
                                                                                                    ? 'text-gray-400 cursor-not-allowed opacity-50'
                                                                                                    : 'text-green-600 hover:text-green-900 hover:bg-green-50'
                                                                                                }`}
                                                                                            title={isBookingProcess
                                                                                                ? "Ticket download disabled - Booking under process"
                                                                                                : (hasTicket ? "Download Flight Ticket" : "View Flight Ticket Details")}
                                                                                        >
                                                                                            <Download className="h-4 w-4" />
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                                return null;
                                                                            })()}
                                                                            <button
                                                                                onClick={() => handleAddFollowUp(request)}
                                                                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                                                                                title="Add Follow-up"
                                                                            >
                                                                                <MessageSquare className="h-4 w-4" />
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            });
                                        })()}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="bg-white px-3 py-2 flex items-center justify-between border-t border-gray-200 sm:px-4">
                                    <div className="flex-1 flex justify-between sm:hidden">
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                            disabled={currentPage === 1}
                                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Previous
                                        </button>
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                            disabled={currentPage === totalPages}
                                            className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Next
                                        </button>
                                    </div>
                                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                        <div>
                                            <p className="text-xs text-gray-700">
                                                Showing <span className="font-medium">{(currentPage - 1) * limit + 1}</span> to{' '}
                                                <span className="font-medium">{Math.min(currentPage * limit, total)}</span> of{' '}
                                                <span className="font-medium">{total}</span> results
                                            </p>
                                        </div>
                                        <div>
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
                                                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${currentPage === i + 1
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
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Request Detail Modal */}
                    {showDetailModal && selectedRequest && (
                        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                            <div className="relative top-20 mx-auto p-4 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
                                <div className="mt-2">
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-base font-medium text-gray-900">Request Details</h3>
                                        <button
                                            onClick={() => {
                                                setShowDetailModal(false);
                                                // Restore sidebar when modal closes
                                                setSidebarOpen(true);
                                            }}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <X className="h-6 w-6" />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                        {/* Client Information */}
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Client Information</h4>
                                            <div className="space-y-1.5">
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Company:</span>
                                                    <span className="text-gray-900">{selectedRequest.client.companyName}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Contact:</span>
                                                    <span className="text-gray-900">{selectedRequest.client.contactPerson}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Email:</span>
                                                    <span className="text-gray-900">{selectedRequest.client.email}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Phone:</span>
                                                    <span className="text-gray-900">{selectedRequest.client.phone}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Crew Information */}
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Crew Information</h4>
                                            <div className="space-y-1.5">
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Name:</span>
                                                    <span className="text-gray-900">{selectedRequest.crew.fullName}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Rank:</span>
                                                    <span className="text-gray-900">{selectedRequest.crew.rank}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Nationality:</span>
                                                    <span className="text-gray-900">{selectedRequest.crew.nationality}</span>
                                                </div>
                                                <div className="flex">
                                                    <span className="font-medium text-gray-700 w-32">Email:</span>
                                                    <span className="text-gray-900">{selectedRequest.crew.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Request Details */}
                                    <div className="mt-4">
                                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Request Details</h4>
                                        <div className="space-y-2">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Request Type</label>
                                                    <p className="mt-1 text-sm text-gray-900">{selectedRequest.requestType}</p>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Status</label>
                                                    <div className="mt-1">
                                                        {getStatusBadge(selectedRequest.status)}
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Requested At</label>
                                                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedRequest.requestedAt)}</p>
                                                </div>
                                                {selectedRequest.respondedAt && (
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700">Responded At</label>
                                                        <p className="mt-1 text-sm text-gray-900">{formatDate(selectedRequest.respondedAt)}</p>
                                                    </div>
                                                )}
                                            </div>

                                            {selectedRequest.message && (
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Message</label>
                                                    <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedRequest.message}</p>
                                                </div>
                                            )}

                                            {selectedRequest.adminResponse && (
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Admin Response</label>
                                                    <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedRequest.adminResponse}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Meeting Information */}
                                    {selectedRequest.interviewScheduled && selectedRequest.meetingLink && (
                                        <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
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
                                                        className="text-blue-600 hover:text-blue-800 underline break-all flex items-center"
                                                    >
                                                        {selectedRequest.meetingLink}
                                                        <ExternalLink className="h-3 w-3 ml-1" />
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

                                    {/* Flight Ticket Information */}
                                    {selectedRequest.flightTicket && selectedRequest.flightTicket.ticketNumber && (
                                        <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                                            <div className="flex justify-between items-center mb-2">
                                                <h5 className="text-xs font-semibold text-gray-900 flex items-center">
                                                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                                    Flight Ticket Details
                                                </h5>
                                                {selectedRequest.flightTicket.documentUrl ? (
                                                    <a
                                                        href={selectedRequest.flightTicket.documentUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700 transition-colors"
                                                        title="Download Flight Ticket"
                                                    >
                                                        <Download className="h-3 w-3 mr-1" />
                                                        Download Ticket
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-gray-500 italic">Ticket document not available</span>
                                                )}
                                            </div>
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

                                    {/* Contract Document Section */}
                                    {selectedRequest.contractDocument && (
                                        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                                                <FileText className="h-4 w-4 mr-2 text-blue-600" />
                                                Contract Document
                                            </h5>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                                    <span className="text-sm text-gray-700">
                                                        {selectedRequest.contractDocument.name || 'Contract Document'}
                                                    </span>
                                                </div>
                                                <span className="text-xs text-gray-500">
                                                    {selectedRequest.contractDocument.uploadedAt
                                                        ? new Date(selectedRequest.contractDocument.uploadedAt).toLocaleDateString()
                                                        : 'N/A'}
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="mt-4 flex justify-end space-x-2 flex-wrap gap-2">
                                        {/* Hold Candidate and Schedule Interview - For approved_to_view status */}
                                        {selectedRequest.status === 'approved_to_view' && (
                                            <>
                                                <button
                                                    onClick={() => handleHoldCandidate(selectedRequest._id)}
                                                    className="px-3 py-1.5 text-sm bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center"
                                                >
                                                    <Clock className="h-3 w-3 mr-1" />
                                                    Hold Candidate
                                                </button>
                                                <button
                                                    onClick={() => handleScheduleInterview(selectedRequest._id)}
                                                    className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center"
                                                >
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    Schedule Interview Request
                                                </button>
                                            </>
                                        )}

                                        {/* Mark as Hired or Rejected - For interview_scheduled status */}
                                        {selectedRequest.status === 'interview_scheduled' && (
                                            <>
                                                <button
                                                    onClick={() => handleMarkAsHired(selectedRequest._id)}
                                                    className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                                                >
                                                    <CheckCircle className="h-3 w-3 mr-1" />
                                                    Mark as Hired
                                                </button>
                                                <button
                                                    onClick={() => handleMarkAsRejected(selectedRequest._id)}
                                                    className="px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center"
                                                >
                                                    <X className="h-3 w-3 mr-1" />
                                                    Mark as Rejected
                                                </button>
                                            </>
                                        )}

                                        {/* Upload Contract - For contract_requested status */}
                                        {selectedRequest.status === 'contract_requested' && (
                                            <button
                                                onClick={() => handleContractUpload(selectedRequest)}
                                                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                                            >
                                                <Upload className="h-3 w-3 mr-1" />
                                                Upload Contract
                                            </button>
                                        )}

                                        {/* Create Flight Request - For contract_uploaded status */}
                                        {selectedRequest.status === 'contract_uploaded' && (
                                            <button
                                                onClick={() => navigate(`/client/flight-request?crewId=${selectedRequest.crew._id}&crewName=${encodeURIComponent(selectedRequest.crew.fullName)}`)}
                                                className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center"
                                            >
                                                <Plane className="h-3 w-3 mr-1" />
                                                Create Flight Request
                                            </button>
                                        )}

                                        {/* Assign Vessel - For contract_uploaded and onboarded status */}
                                        {(selectedRequest.status === 'contract_uploaded' || selectedRequest.status === 'onboarded') && !selectedRequest.vesselAssigned && (
                                            <button
                                                onClick={() => {
                                                    setAssignVesselForm({
                                                        vesselId: '',
                                                        joiningDate: new Date().toISOString().split('T')[0],
                                                        joiningPort: '',
                                                        joiningLocation: ''
                                                    });
                                                    setShowAssignVesselModal(true);
                                                }}
                                                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                                            >
                                                <Ship className="h-3 w-3 mr-1" />
                                                Assign Vessel
                                            </button>
                                        )}

                                        {/* Download Ticket - For onboarded status only */}
                                        {selectedRequest.status === 'onboarded' && (
                                            <button
                                                onClick={() => {
                                                    if (selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl) {
                                                        window.open(selectedRequest.flightTicket.documentUrl, '_blank');
                                                    } else {
                                                        toast.info('Flight ticket details are available above. Document URL may not be set by admin.');
                                                    }
                                                }}
                                                className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                                                title={selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl ? "Download Flight Ticket" : "View Flight Ticket Details"}
                                            >
                                                <Download className="h-3 w-3 mr-1" />
                                                {selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl ? 'Download Ticket' : 'View Ticket Details'}
                                            </button>
                                        )}

                                        <button
                                            onClick={() => {
                                                setShowDetailModal(false);
                                                setSidebarOpen(true);
                                            }}
                                            className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}


                    {/* Assign Vessel Modal */}
                    {showAssignVesselModal && selectedRequest && (
                        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                            <div className="relative top-20 mx-auto p-4 border w-96 shadow-lg rounded-md bg-white">
                                <div className="mt-2">
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-base font-medium text-gray-900">Assign Vessel</h3>
                                        <button
                                            onClick={() => {
                                                setShowAssignVesselModal(false);
                                                setSidebarOpen(true);
                                            }}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <X className="h-6 w-6" />
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                                Select Vessel <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                value={assignVesselForm.vesselId}
                                                onChange={(e) => setAssignVesselForm({ ...assignVesselForm, vesselId: e.target.value })}
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            >
                                                <option value="">Select a vessel</option>
                                                {vessels.map((vessel) => (
                                                    <option key={vessel._id} value={vessel._id}>
                                                        {vessel.name} {vessel.vesselId ? `(${vessel.vesselId})` : ''}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                                Joining Date <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="date"
                                                value={assignVesselForm.joiningDate}
                                                onChange={(e) => setAssignVesselForm({ ...assignVesselForm, joiningDate: e.target.value })}
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                                Joining Port (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                value={assignVesselForm.joiningPort}
                                                onChange={(e) => setAssignVesselForm({ ...assignVesselForm, joiningPort: e.target.value })}
                                                placeholder="Enter joining port"
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                                Joining Location (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                value={assignVesselForm.joiningLocation}
                                                onChange={(e) => setAssignVesselForm({ ...assignVesselForm, joiningLocation: e.target.value })}
                                                placeholder="Enter joining location"
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            />
                                        </div>
                                        <div className="bg-blue-50 p-2 rounded text-xs text-blue-800">
                                            <strong>Note:</strong> After assigning vessel, CFM admin will receive a notification.
                                        </div>
                                    </div>

                                    <div className="mt-4 flex justify-end space-x-2">
                                        <button
                                            onClick={() => {
                                                setShowAssignVesselModal(false);
                                                setSidebarOpen(true);
                                            }}
                                            className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleAssignVessel}
                                            className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                        >
                                            Assign Vessel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Contract Upload Modal */}
                    {showContractUploadModal && selectedRequest && (
                        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                            <div className="relative top-20 mx-auto p-4 border w-96 shadow-lg rounded-md bg-white">
                                <div className="mt-2">
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-base font-medium text-gray-900">Upload Contract Document</h3>
                                        <button
                                            onClick={() => {
                                                setShowContractUploadModal(false);
                                                setContractFile(null);
                                                setSidebarOpen(true);
                                            }}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <X className="h-6 w-6" />
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                                                Contract Document (PDF)
                                            </label>
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                onChange={(e) => setContractFile(e.target.files[0])}
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            />
                                            {contractFile && (
                                                <p className="mt-1 text-xs text-gray-600">
                                                    Selected: {contractFile.name}
                                                </p>
                                            )}
                                        </div>
                                        <div className="bg-blue-50 p-2 rounded text-xs text-blue-800">
                                            <strong>Note:</strong> Please upload the signed contract document and ensure flight request form is also submitted.
                                        </div>
                                    </div>

                                    <div className="mt-4 flex justify-end space-x-2">
                                        <button
                                            onClick={() => {
                                                setShowContractUploadModal(false);
                                                setContractFile(null);
                                                setSidebarOpen(true);
                                            }}
                                            className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleSubmitContractUpload}
                                            disabled={!contractFile || uploadingContract}
                                            className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                                        >
                                            {uploadingContract ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2"></div>
                                                    Uploading...
                                                </>
                                            ) : (
                                                <>
                                                    <Upload className="h-3 w-3 mr-1" />
                                                    Upload
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Follow-up Modal */}
                    {showFollowUpModal && selectedRequest && (
                        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                            <div className="relative top-20 mx-auto p-4 border w-96 shadow-lg rounded-md bg-white">
                                <div className="mt-2">
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-base font-medium text-gray-900">Add Follow-up Message</h3>
                                        <button
                                            onClick={() => {
                                                setShowFollowUpModal(false);
                                                // Restore sidebar when modal closes
                                                setSidebarOpen(true);
                                            }}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <X className="h-6 w-6" />
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-700 mb-1.5">Your Message</label>
                                            <textarea
                                                value={followUpForm.clientMessage}
                                                onChange={(e) => setFollowUpForm(prev => ({ ...prev, clientMessage: e.target.value }))}
                                                rows={3}
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                                placeholder="Add your follow-up message or questions..."
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-4 flex justify-end space-x-2">
                                        <button
                                            onClick={() => {
                                                setShowFollowUpModal(false);
                                                // Restore sidebar when modal closes
                                                setSidebarOpen(true);
                                            }}
                                            className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleSubmitFollowUp}
                                            disabled={!followUpForm.clientMessage.trim()}
                                            className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Send Follow-up
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ClientRequests = () => {
    return <ClientRequestsContent />;
};

export default ClientRequests;
