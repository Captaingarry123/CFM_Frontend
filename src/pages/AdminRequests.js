import {
    AlertCircle,
    ArrowUp,
    ArrowDown,
    Building,
    Calendar,
    Check,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Clock,
    Download,
    Edit,
    Eye,
    FileText,
    Filter,
    MessageSquare,
    Plane,
    RefreshCw,
    Search,
    Send,
    Ship,
    Upload,
    X,
    TrendingUp,
    UserCheck
} from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import FixedSidebar from '../components/FixedSidebar';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api, getFullApiUrl } from '../utils/api';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, Input } from '../components/common';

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

    // Sorting state
    const [sortColumn, setSortColumn] = useState(null);
    const [sortDirection, setSortDirection] = useState('asc');

    // Handle sort - Table component passes sortConfig object {key, direction}
    const handleSort = (sortConfig) => {
        if (!sortConfig || !sortConfig.key) return;
        
        setSortColumn(sortConfig.key);
        setSortDirection(sortConfig.direction);
    };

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
    const [meetingForm, setMeetingForm] = useState({
        meetingLink: '',
        meetingPlatform: 'Google Meet',
        interviewDate: '',
        meetingNotes: ''
    });
    const [flightRequestsMap, setFlightRequestsMap] = useState({}); // Map crewId/clientId to flight request
    const [selectedFlightRequest, setSelectedFlightRequest] = useState(null); // Selected flight request for modal
    const [showTicketUploadModal, setShowTicketUploadModal] = useState(false);
    const [ticketFile, setTicketFile] = useState(null);
    const [isUploadingTicket, setIsUploadingTicket] = useState(false);
    const [showTicketModal, setShowTicketModal] = useState(false);
    const [ticketUrl, setTicketUrl] = useState('');
    const [ticketLoading, setTicketLoading] = useState(false);
    const [ticketError, setTicketError] = useState(false);
    const [ticketContentType, setTicketContentType] = useState('');

    useEffect(() => {
        console.log('AdminRequests useEffect triggered:', { currentPage, filters, user });
        if (user) {
            fetchRequests();
            fetchBarToRespond();
            fetchFlightRequests();
        }
    }, [currentPage, filters, user]);

    // Auto-refresh data every 10 seconds when page is visible
    useEffect(() => {
        if (!user) return;

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                // Refresh immediately when tab becomes visible (silent mode)
                fetchRequests(true);
                fetchBarToRespond();
                fetchFlightRequests();
            }
        };

        // Refresh when tab becomes visible
        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Set up polling interval (every 10 seconds)
        const interval = setInterval(() => {
            // Only refresh if page is visible (silent mode - no loading state)
            if (document.visibilityState === 'visible') {
                fetchRequests(true);
                fetchBarToRespond();
                fetchFlightRequests();
            }
        }, 10000); // 10 seconds

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            clearInterval(interval);
        };
    }, [user, currentPage, filters]);

    // Cleanup blob URLs when component unmounts or modal closes
    useEffect(() => {
        return () => {
            if (ticketUrl && ticketUrl.startsWith('blob:')) {
                window.URL.revokeObjectURL(ticketUrl);
            }
        };
    }, [ticketUrl]);

    const fetchFlightRequests = async () => {
        try {
            console.log('[FETCH FLIGHT REQUESTS] Starting fetch...');
            const response = await api.get('/flight-requests?limit=1000'); // Get all flight requests
            const requests = response.data.requests || [];
            console.log('[FETCH FLIGHT REQUESTS] Received requests:', requests.length);

            // Create a map: crewId -> flight request
            const map = {};
            requests.forEach(req => {
                console.log('[FETCH FLIGHT REQUESTS] Processing request:', { id: req._id, crewId: req.crewId, status: req.status });
                if (req.crewId) {
                    map[req.crewId] = req;
                }
                // Also map by client ID if available
                if (req.requestedBy && req.requestedByModel === 'Client') {
                    if (!map[`client_${req.requestedBy}`]) {
                        map[`client_${req.requestedBy}`] = [];
                    }
                    if (Array.isArray(map[`client_${req.requestedBy}`])) {
                        map[`client_${req.requestedBy}`].push(req);
                    }
                }
            });

            console.log('[FETCH FLIGHT REQUESTS] Final map keys:', Object.keys(map));
            setFlightRequestsMap(map);
        } catch (error) {
            console.error('[FETCH FLIGHT REQUESTS] Error fetching flight requests:', error);
            // Don't show toast - this is background fetch
        }
    };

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

    const fetchRequests = async (silent = false) => {
        try {
            // Only show loading on initial load, not on background refresh
            if (!silent) {
                setLoading(true);
            }

            // Check if user is authenticated
            if (!user) {
                console.error('No user authenticated');
                if (!silent) {
                    setLoading(false);
                }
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
            console.log('[ADMIN REQUESTS] First request contractDocument:', requestsData[0]?.contractDocument);
            console.log('[ADMIN REQUESTS] First request crew contract:', requestsData[0]?.crew?.documents?.contract);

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
            // Only update loading state if not silent refresh
            if (!silent) {
                setLoading(false);
            }
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const handleViewDetails = async (requestId) => {
        try {
            // Clear flight request first
            setSelectedFlightRequest(null);
            
            const response = await api.get(`/admin/requests/${requestId}`);
            const requestData = response.data;
            
            // If contractDocument is missing from detail response, try to get it from the requests list
            if (!requestData.contractDocument || !requestData.contractDocument.name) {
                const requestFromList = requests.find(r => r._id === requestId);
                if (requestFromList && requestFromList.contractDocument) {
                    console.log('[ADMIN REQUESTS] Found contract in list, attaching to detail:', requestFromList.contractDocument);
                    requestData.contractDocument = requestFromList.contractDocument;
                }
            }
            
            console.log('[ADMIN REQUESTS] Request details fetched:', {
                requestId: requestData._id,
                hasContractDocument: !!requestData.contractDocument,
                contractDocument: requestData.contractDocument,
                hasCrewContract: !!requestData.crew?.documents?.contract,
                crewContract: requestData.crew?.documents?.contract
            });
            setSelectedRequest(requestData);
            setShowDetailModal(true);

            // Also fetch flight request if exists for this request
            // Only fetch if status is contract_requested or later (when flight request is actually needed)
            const request = response.data;
            const shouldFetchFlightRequest = request.status === 'contract_requested' ||
                request.status === 'contract_uploaded' ||
                request.status === 'onboarded';
            
            if (!shouldFetchFlightRequest) {
                console.log('[ADMIN REQUESTS] Skipping flight request fetch - status is too early:', request.status);
                setSelectedFlightRequest(null);
            } else {
                const crewId = request.crew?._id || request.crew;
                const clientId = request.client?._id || request.client;
                
                console.log('[ADMIN REQUESTS] Looking for flight request:', { crewId, clientId, flightRequestsMapKeys: Object.keys(flightRequestsMap) });
                
                const flightRequest = crewId && flightRequestsMap[crewId] 
                    ? flightRequestsMap[crewId]
                    : (clientId && Array.isArray(flightRequestsMap[`client_${clientId}`])
                        ? flightRequestsMap[`client_${clientId}`][0]
                        : null);

                if (flightRequest && flightRequest._id) {
                try {
                    console.log('[ADMIN REQUESTS] Fetching flight request details for ID:', flightRequest._id);
                    const flightResponse = await api.get(`/flight-requests/${flightRequest._id}`);
                    console.log('[ADMIN REQUESTS] Flight request fetched:', flightResponse.data);
                    const flightData = flightResponse.data;
                    
                    // Only set flight request if it has actual data (not empty strings or null)
                    const hasFlightData = flightData && (
                        (flightData.crewName && flightData.crewName.trim()) || 
                        (flightData.passportNumber && flightData.passportNumber.trim()) || 
                        (flightData.departureFrom && flightData.departureFrom.trim()) || 
                        (flightData.destinationTo && flightData.destinationTo.trim()) ||
                        flightData.departureDate
                    );
                    
                    if (hasFlightData) {
                        setSelectedFlightRequest(flightData);
                    } else {
                        console.log('[ADMIN REQUESTS] Flight request exists but has no data');
                        setSelectedFlightRequest(null);
                    }
                } catch (flightError) {
                    console.error('Error fetching flight request details:', flightError);
                    console.error('Flight request ID was:', flightRequest._id);
                    setSelectedFlightRequest(null);
                }
                } else {
                    console.log('[ADMIN REQUESTS] No flight request found for crew/client');
                    setSelectedFlightRequest(null);
                }
            }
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
            
            // Optimistically update: remove from barToRespondRequests and update request status
            setBarToRespondRequests(prev => prev.filter(req => req._id !== requestId));
            setRequests(prev => prev.map(req => 
                req._id === requestId 
                    ? { ...req, status: 'approved_to_view' }
                    : req
            ));
            
            // Fetch updated requests and bar to respond in background
            fetchRequests(true); // Silent refresh
            // Refetch bar to respond after a short delay to ensure consistency
            setTimeout(() => {
                fetchBarToRespond();
            }, 500);
        } catch (error) {
            console.error('Error approving to view:', error);
            toast.error(error.response?.data?.message || 'Failed to approve');
            // Re-enable button on error
            setDisabledButtons(prev => ({ ...prev, [`approve_${requestId}`]: false }));
            // Refetch bar to respond to restore correct state
            fetchBarToRespond();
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

    const handleApproveFlightRequest = async (flightRequestId, requestId) => {
        // Disable button immediately - use requestId to make it request-specific (like Assign Vessel)
        setDisabledButtons(prev => ({ ...prev, [`flight_approve_${requestId}`]: true }));

        try {
            await api.patch(`/flight-requests/${flightRequestId}/status`, {
                status: 'approved',
                adminNotes: 'Flight request approved from admin requests page'
            });
            
            toast.success('Flight request approved successfully!');

            // Fetch the approved flight request and show ticket upload modal
            const flightResponse = await api.get(`/flight-requests/${flightRequestId}`);
            setSelectedFlightRequest(flightResponse.data);
            setShowTicketUploadModal(true);

            // Refresh requests (like Assign Vessel does)
            fetchRequests();
            fetchBarToRespond();
            fetchFlightRequests();
        } catch (error) {
            console.error('Error approving flight request:', error);
            toast.error(error.response?.data?.message || 'Failed to approve flight request');
            // Re-enable button on error
            setDisabledButtons(prev => ({ ...prev, [`flight_approve_${requestId}`]: false }));
        }
    };

    const handleBookingUnderProcess = async (flightRequestId) => {
        // Disable button immediately
        setDisabledButtons(prev => ({ ...prev, [`flight_booking_${flightRequestId}`]: true }));

        try {
            await api.patch(`/flight-requests/${flightRequestId}/status`, {
                status: 'booking_under_processing',
                adminNotes: 'Flight booking is under processing'
            });
            toast.success('Flight request status updated to booking under processing!');
            fetchFlightRequests(); // Refresh flight requests to update status
            fetchRequests(); // Refresh main requests
        } catch (error) {
            console.error('Error updating flight request status:', error);
            toast.error(error.response?.data?.message || 'Failed to update status');
            // Re-enable button on error
            setDisabledButtons(prev => ({ ...prev, [`flight_booking_${flightRequestId}`]: false }));
        }
    };

    const handleSubmitTicketUpload = async () => {
        if (!ticketFile || !selectedFlightRequest) {
            toast.error('Please select a ticket file');
            return;
        }

        try {
            setIsUploadingTicket(true);
            const formData = new FormData();
            formData.append('ticket', ticketFile);

            await api.post(`/flight-requests/${selectedFlightRequest._id}/upload-ticket`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            toast.success('Ticket uploaded successfully!');
            setShowTicketUploadModal(false);
            setTicketFile(null);
            setSelectedFlightRequest(null);
            fetchFlightRequests();
            fetchRequests();
        } catch (error) {
            console.error('Upload ticket error:', error);
            toast.error(error.response?.data?.message || 'Failed to upload ticket');
        } finally {
            setIsUploadingTicket(false);
        }
    };

    const handleRequestVesselAssignment = async (requestId) => {
        // Disable button immediately
        setDisabledButtons(prev => ({ ...prev, [`vessel_${requestId}`]: true }));
        
        try {
            await api.post(`/admin/requests/${requestId}/request-vessel-assignment`);
            toast.success('Vessel assignment request sent to client successfully!');
            fetchRequests();
            fetchBarToRespond();
        } catch (error) {
            console.error('Error requesting vessel assignment:', error);
            toast.error(error.response?.data?.message || 'Failed to request vessel assignment');
            // Re-enable button on error
            setDisabledButtons(prev => ({ ...prev, [`vessel_${requestId}`]: false }));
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
            if (!useRequestSpecific && !crewId) {
                toast.error('Crew ID is missing');
                return;
            }
            if (useRequestSpecific && !requestId) {
                toast.error('Request ID is missing');
                return;
            }

            const token = localStorage.getItem('token');
            const endpointPath = useRequestSpecific && requestId
                ? `/admin/requests/${requestId}/contract`
                : `/admin/crew/${crewId}/contract`;
            const endpoint = `${getFullApiUrl(endpointPath)}?download=true`;

            toast.loading('Downloading contract document...', { id: 'download-contract' });

            // Use fetch to download with authentication
            const response = await fetch(endpoint, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                // Try to get error message
                let errorMessage = 'Download failed';
                try {
                    const errorData = await response.json();
                    errorMessage = errorData.message || errorMessage;
                } catch (e) {
                    errorMessage = `Download failed: ${response.status} ${response.statusText}`;
                }
                throw new Error(errorMessage);
            }

            // Check if response is actually a blob
            const contentType = response.headers.get('content-type') || 'application/pdf';
            
            // Check if it's an error JSON response
            if (contentType.includes('application/json')) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Download failed');
            }

            // Get blob from response
            const blob = await response.blob();
            
            // Validate blob
            if (!blob || blob.size === 0) {
                throw new Error('Downloaded file is empty or corrupted');
            }

            // Create download link
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            const fileName = contractName || `Contract_${crewName?.replace(/\s+/g, '_') || 'crew'}.pdf`;
            link.setAttribute('download', fileName);
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            
            // Clean up after a delay to ensure download starts
            setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(downloadUrl);
            }, 100);

            toast.dismiss('download-contract');
            toast.success('Contract document downloaded successfully');
        } catch (error) {
            console.error('Error downloading contract:', error);
            toast.dismiss('download-contract');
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
                responseType: 'blob',
                timeout: 60000 // 60 second timeout for large files
            });

            // Get content type from response headers
            const contentType = response.headers['content-type'] || 'application/pdf';

            // Quick validation - check if it's JSON error
            if (contentType.includes('application/json')) {
                try {
                    const clonedBlob = response.data.slice(0, 500); // Only check first 500 bytes
                    const text = await clonedBlob.text();
                    const errorData = JSON.parse(text);
                    throw new Error(errorData.message || 'Failed to load contract document');
                } catch (parseError) {
                    if (parseError.name !== 'SyntaxError' && parseError.message) {
                        throw parseError;
                    }
                    // If parsing fails, might not be JSON - continue
                }
            }

            // Validate that we have actual blob data
            if (!response.data || !(response.data instanceof Blob)) {
                throw new Error('Invalid document data received');
            }

            // Quick size check
            if (response.data.size === 0) {
                throw new Error('Document is empty or corrupted');
            }

            // Create blob with proper MIME type
            const blobType = contentType.includes('pdf') 
                ? 'application/pdf' 
                : contentType.includes('image') 
                    ? contentType 
                    : 'application/pdf';
            
            const blob = new Blob([response.data], { type: blobType });
            const url = window.URL.createObjectURL(blob);

            // Dismiss loading toast
            toast.dismiss('view-contract');

            // Open in new window with proper handling
            const newWindow = window.open(url, '_blank');
            
            if (newWindow) {
                // Clean up the URL after a longer delay to ensure the file is fully loaded
                setTimeout(() => {
                    window.URL.revokeObjectURL(url);
                }, 30000); // 30 seconds - enough time for PDF to load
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

    // Get progress timeline based on status (like order tracking screenshot)
    const getTrackingIcon = (statuses) => {
        if (!statuses || statuses.length === 0) {
            return (
                <div className="flex items-center justify-center gap-1">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                </div>
            );
        }

        // Priority order: onboarded > hired > contract_uploaded > contract_requested > approved_to_view > interview_scheduled > hold > pending > rejected
        const statusPriority = {
            'onboarded': 7,
            'hired': 6,
            'contract_uploaded': 5,
            'contract_requested': 4,
            'approved_to_view': 3,
            'interview_scheduled': 2,
            'hold': 1,
            'pending': 0,
            'rejected': -1
        };

        // Get the highest priority status
        const primaryStatus = statuses.reduce((prev, curr) => {
            const prevPriority = statusPriority[prev] || -1;
            const currPriority = statusPriority[curr] || -1;
            return currPriority > prevPriority ? curr : prev;
        }, statuses[0]);

        // Define status flow with icons
        const statusFlow = [
            { status: 'pending', icon: Clock, color: 'yellow', label: 'Pending' },
            { status: 'approved_to_view', icon: Eye, color: 'blue', label: 'Approved' },
            { status: 'interview_scheduled', icon: Calendar, color: 'purple', label: 'Interview' },
            { status: 'hired', icon: UserCheck, color: 'green', label: 'Hired' },
            { status: 'contract_requested', icon: FileText, color: 'yellow', label: 'Contract Req' },
            { status: 'contract_uploaded', icon: Upload, color: 'blue', label: 'Contract Up' },
            { status: 'onboarded', icon: CheckCircle, color: 'green', label: 'Onboarded' }
        ];

        // Find current status index
        const currentIndex = statusFlow.findIndex(s => s.status === primaryStatus);
        const activeIndex = currentIndex >= 0 ? currentIndex : 0;

        // Color mapping
        const colorMap = {
            yellow: { active: 'text-yellow-600 bg-yellow-50', inactive: 'text-gray-400 bg-gray-50', line: 'bg-yellow-500', border: 'border-yellow-500' },
            blue: { active: 'text-blue-600 bg-blue-50', inactive: 'text-gray-400 bg-gray-50', line: 'bg-blue-500', border: 'border-blue-500' },
            purple: { active: 'text-purple-600 bg-purple-50', inactive: 'text-gray-400 bg-gray-50', line: 'bg-purple-500', border: 'border-purple-500' },
            green: { active: 'text-green-600 bg-green-50', inactive: 'text-gray-400 bg-gray-50', line: 'bg-green-500', border: 'border-green-500' },
            red: { active: 'text-red-600 bg-red-50', inactive: 'text-gray-400 bg-gray-50', line: 'bg-red-500', border: 'border-red-500' }
        };

        // Handle rejected status
        if (primaryStatus === 'rejected') {
            return (
                <div className="flex items-center justify-center">
                    <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-red-600" title="Rejected" />
                </div>
            );
        }

        // Render timeline with all steps (compact horizontal progress bar)
        return (
            <div className="flex items-center justify-center gap-0.5 sm:gap-1 max-w-full overflow-hidden">
                {statusFlow.map((step, index) => {
                    const isActive = index <= activeIndex;
                    const colors = colorMap[step.color] || colorMap.yellow;
                    const IconComponent = step.icon;
                    const isLast = index === statusFlow.length - 1;

                    return (
                        <div key={step.status} className="flex items-center flex-shrink-0">
                            {/* Step circle with icon */}
                            <div
                                className={`flex items-center justify-center rounded-full transition-all ${
                                    isActive 
                                        ? `${colors.active} border-2 ${colors.border}` 
                                        : `${colors.inactive} border-2 border-gray-300`
                                } ${isActive ? 'scale-100' : 'scale-90'}`}
                                style={{ 
                                    padding: '2px',
                                    minWidth: '20px',
                                    minHeight: '20px'
                                }}
                                title={`${step.label}${isActive ? ' (Completed)' : ' (Pending)'}`}
                            >
                                <IconComponent className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${isActive ? 'opacity-100' : 'opacity-40'}`} />
                            </div>
                            {/* Connecting line */}
                            {!isLast && (
                                <div
                                    className={`h-0.5 sm:h-1 w-2 sm:w-3 transition-all ${
                                        index < activeIndex ? colors.line : 'bg-gray-300'
                                    }`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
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

    // Prepare table data from grouped requests
    const getTableData = () => {
        if (!requests || requests.length === 0) return [];
        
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

        // Apply sorting to grouped requests
        let sortedGroups = Object.values(groupedByCrew);
        if (sortColumn) {
            sortedGroups.sort((a, b) => {
                const primaryRequestA = a.requests[0];
                const primaryRequestB = b.requests[0];
                
                let aVal, bVal;
                
                if (sortColumn === 'client') {
                    aVal = primaryRequestA.client?.companyName || '';
                    bVal = primaryRequestB.client?.companyName || '';
                } else if (sortColumn === 'crew') {
                    aVal = primaryRequestA.crew?.fullName || '';
                    bVal = primaryRequestB.crew?.fullName || '';
                } else if (sortColumn === 'urgency') {
                    const allUrgenciesA = a.requests.map(r => r.urgency || 'normal');
                    const allUrgenciesB = b.requests.map(r => r.urgency || 'normal');
                    // Use highest urgency (urgent > asap > normal)
                    const urgencyOrder = { urgent: 3, asap: 2, normal: 1 };
                    aVal = Math.max(...allUrgenciesA.map(u => urgencyOrder[u] || 1));
                    bVal = Math.max(...allUrgenciesB.map(u => urgencyOrder[u] || 1));
                } else if (sortColumn === 'date') {
                    const latestDateA = a.requests.sort((x, y) => new Date(y.requestedAt) - new Date(x.requestedAt))[0]?.requestedAt;
                    const latestDateB = b.requests.sort((x, y) => new Date(y.requestedAt) - new Date(x.requestedAt))[0]?.requestedAt;
                    aVal = latestDateA ? new Date(latestDateA).getTime() : 0;
                    bVal = latestDateB ? new Date(latestDateB).getTime() : 0;
                } else {
                    return 0;
                }
                
                // Handle string comparison
                if (typeof aVal === 'string' && typeof bVal === 'string') {
                    return sortDirection === 'asc' 
                        ? aVal.localeCompare(bVal)
                        : bVal.localeCompare(aVal);
                }
                
                // Handle number/date comparison
                if (sortDirection === 'asc') {
                    return (aVal || 0) - (bVal || 0);
                } else {
                    return (bVal || 0) - (aVal || 0);
                }
            });
        }

        return sortedGroups.map((crewGroup) => {
            const primaryRequest = crewGroup.requests[0];
            const allRequestTypes = crewGroup.requests.map(r => r.requestType);
            const allStatuses = crewGroup.requests.map(r => r.status);
            const allUrgencies = crewGroup.requests.map(r => r.urgency);
            const latestDate = crewGroup.requests.sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt))[0]?.requestedAt;

            // Get contract from any request in the group
            const crewId = primaryRequest.crew?._id;
            const requestWithContract = crewGroup.requests.find(r => r.contractDocument && (r.contractDocument.name || r.contractDocument.url || r.contractDocument.data)) || primaryRequest;
            const requestSpecificContract = requestWithContract.contractDocument;
            const crewDocuments = primaryRequest.crew?.documents;
            const crewLevelContract = crewDocuments?.contract;
            const hasRequestContract = requestSpecificContract && (requestSpecificContract.name || requestSpecificContract.url || requestSpecificContract.data);
            const hasCrewContract = crewLevelContract && (crewLevelContract.name || crewLevelContract.url || crewLevelContract.data);
            const hasContract = hasRequestContract || hasCrewContract;
            const contractData = requestSpecificContract || crewLevelContract;
            const useRequestSpecific = !!hasRequestContract;

            // Check if any request has vessel assigned
            const requestWithVessel = crewGroup.requests.find(r => r.vesselAssigned && r.assignedVesselName);
            const hasVesselAssigned = !!requestWithVessel;

            return {
                _id: crewGroup.crewId,
                client: primaryRequest.client?.companyName || 'N/A',
                contactPerson: primaryRequest.client?.contactPerson || 'N/A',
                crewName: primaryRequest.crew?.fullName || 'N/A',
                crewRank: primaryRequest.crew?.rank || 'N/A',
                crew: primaryRequest.crew,
                tracking: allStatuses,
                urgency: allUrgencies,
                requestedAt: latestDate,
                hasContract,
                contractData,
                useRequestSpecific,
                requestWithContract,
                crewId,
                hasVesselAssigned,
                requestWithVessel,
                crewGroup // Store full group for actions
            };
        });
    };

    // Table columns definition
    const requestTableColumns = [
        {
            key: 'client',
            label: 'Client',
            sortable: true,
            render: (value, row) => (
                <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <Building className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                        </div>
                    </div>
                    <div className="ml-2 sm:ml-4">
                        <div className="text-xs sm:text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                        <div className="text-xs sm:text-sm text-gray-500">{row.contactPerson || 'N/A'}</div>
                    </div>
                </div>
            )
        },
        {
            key: 'crewName',
            label: 'Crew Member',
            sortable: true,
            render: (value, row) => (
                <div>
                    <div className="text-xs sm:text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                    <div className="text-xs sm:text-sm text-gray-500">{row.crewRank || 'N/A'}</div>
                    {row.hasVesselAssigned && (
                        <div className="mt-1 flex items-center gap-1">
                            <Ship className="h-3 w-3 text-blue-600" />
                            <span className="text-xs text-blue-600 font-medium">Assigned: {row.requestWithVessel.assignedVesselName}</span>
                        </div>
                    )}
                </div>
            )
        },
        {
            key: 'tracking',
            label: 'Tracking',
            sortable: false,
            align: 'center',
            render: (value) => (
                <div className="flex items-center justify-center">
                    {getTrackingIcon(value)}
                </div>
            )
        },
        {
            key: 'urgency',
            label: 'Urgency',
            sortable: true,
            render: (value) => (
                <div className="flex flex-wrap gap-1">
                    {value && value.map((urgency, idx) => (
                        <span key={idx}>
                            {getUrgencyBadge(urgency)}
                        </span>
                    ))}
                </div>
            )
        },
        {
            key: 'requestedAt',
            label: 'Date',
            sortable: true,
            render: (value) => (
                <span className="text-xs sm:text-sm text-gray-900">
                    {value ? formatDate(value) : 'N/A'}
                </span>
            )
        },
        {
            key: 'contract',
            label: 'Contract Document',
            sortable: false,
            render: (value, row) => {
                if (row.crewId && row.hasContract) {
                    return (
                        <div className="flex flex-col items-start gap-1">
                            <div className="flex items-center gap-1.5">
                                <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                                <span className="text-xs text-gray-700 truncate max-w-[120px]" title={row.contractData.name || 'Contract'}>
                                    {row.contractData.name || 'Contract'}
                                </span>
                                {row.useRequestSpecific && (
                                    <span className="text-xs text-blue-600 font-medium" title="Request-specific document">(Request)</span>
                                )}
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDownloadContract(row.requestWithContract._id, row.crewId, row.contractData.name, row.crewName, row.useRequestSpecific);
                                    }}
                                    className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                                    title={`Download Contract for ${row.crewName || 'Crew'}`}
                                >
                                    <Download className="h-3 w-3 mr-0.5" />
                                    Download
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleViewContract(row.requestWithContract._id, row.crewId, row.useRequestSpecific);
                                    }}
                                    className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 transition-colors"
                                    title={`View Contract for ${row.crewName || 'Crew'}`}
                                >
                                    <Eye className="h-3 w-3 mr-0.5" />
                                    View
                                </button>
                            </div>
                        </div>
                    );
                } else {
                    return (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                            <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-600" />
                            <span>Not uploaded</span>
                        </div>
                    );
                }
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            sortable: false,
            align: 'center',
            render: (value, row) => {
                const crewGroup = row.crewGroup;
                return (
                    <div className="flex items-center justify-center space-x-2 flex-wrap gap-1">
                        {crewGroup.requests.map((request) => {
                            const needsResponse = barToRespondRequests.some(br => br._id === request._id);
                            const approveDisabled = disabledButtons[`approve_${request._id}`];
                            const meetingDisabled = disabledButtons[`meeting_${request._id}`];
                            const contractDisabled = disabledButtons[`contract_${request._id}`];

                            return (
                                <div key={request._id} className="flex flex-col gap-1 items-center">
                                    <div className="flex items-center gap-1 flex-wrap">
                                        {(() => {
                                            // Priority order: Show only the most relevant/required button
                                            if (needsResponse && request.status === 'pending') {
                                                return (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleApproveToView(request._id);
                                                        }}
                                                        disabled={approveDisabled}
                                                        className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${approveDisabled
                                                                ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                                : 'text-white bg-blue-600 hover:bg-blue-700'
                                                            }`}
                                                        title="Approve to View Documents"
                                                    >
                                                        <CheckCircle className="h-3 w-3 mr-1" />
                                                        Approve
                                                    </button>
                                                );
                                            }

                                            if (needsResponse && request.requestType === 'Interview Request' && ['pending', 'approved_to_view', 'hold'].includes(request.status)) {
                                                return (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleScheduleMeeting(request);
                                                        }}
                                                        disabled={meetingDisabled}
                                                        className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${meetingDisabled
                                                                ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                                : 'text-white bg-purple-600 hover:bg-purple-700'
                                                            }`}
                                                        title="Schedule Interview Meeting"
                                                    >
                                                        <Calendar className="h-3 w-3 mr-1" />
                                                        Meeting
                                                    </button>
                                                );
                                            }

                                            if (request.status === 'hired') {
                                                return (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRequestContract(request._id);
                                                        }}
                                                        disabled={contractDisabled}
                                                        className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${contractDisabled
                                                                ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                                : 'text-white bg-yellow-600 hover:bg-yellow-700'
                                                            }`}
                                                        title="Request Contract Upload"
                                                    >
                                                        <Upload className="h-3 w-3 mr-1" />
                                                        Contract
                                                    </button>
                                                );
                                            }

                                            // Check for flight request
                                            const crewId = request.crew?._id || request.crew;
                                            const clientId = request.client?._id || request.client;
                                            const flightRequest = flightRequestsMap[crewId] ||
                                                (clientId && Array.isArray(flightRequestsMap[`client_${clientId}`])
                                                    ? flightRequestsMap[`client_${clientId}`][0]
                                                    : null);

                                            const canShowFlightButtons = ['contract_uploaded', 'onboarded'].includes(request.status);
                                            
                                            if (canShowFlightButtons && flightRequest && flightRequest.status === 'pending') {
                                                const approveDisabled = disabledButtons[`flight_approve_${request._id}`];
                                                return (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleApproveFlightRequest(flightRequest._id, request._id);
                                                        }}
                                                        disabled={approveDisabled}
                                                        className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${approveDisabled
                                                                ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                                : 'text-white bg-green-600 hover:bg-green-700'
                                                            }`}
                                                        title="Approve Flight Request"
                                                    >
                                                        <CheckCircle className="h-3 w-3 mr-1" />
                                                        Approve
                                                    </button>
                                                );
                                            }

                                            // Check for vessel assignment
                                            const hasPendingFlightRequest = flightRequest && flightRequest.status === 'pending';
                                            if (needsResponse && request.status === 'contract_uploaded' && !request.vesselAssigned && !request.vesselAssignmentRequested && !hasPendingFlightRequest) {
                                                const vesselDisabled = disabledButtons[`vessel_${request._id}`];
                                                return (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRequestVesselAssignment(request._id);
                                                        }}
                                                        disabled={vesselDisabled}
                                                        className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md transition-colors ${vesselDisabled
                                                                ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                                : 'text-white bg-blue-600 hover:bg-blue-700'
                                                            }`}
                                                        title="Request Client to Assign Vessel"
                                                    >
                                                        <Ship className="h-3 w-3 mr-1" />
                                                        Assign Vessel
                                                    </button>
                                                );
                                            }

                                            if (!request.adminResponse) {
                                                return (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRespond(request);
                                                        }}
                                                        className="inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
                                                        title="Respond to Request"
                                                    >
                                                        <Edit className="h-3 w-3 mr-1" />
                                                        Respond
                                                    </button>
                                                );
                                            }

                                            return (
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleViewDetails(request._id);
                                                    }}
                                                    className="inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                                                    title={`View ${request.requestType} Details`}
                                                >
                                                    <Eye className="h-3 w-3 mr-1" />
                                                    View
                                                </button>
                                            );
                                        })()}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                );
            }
        }
    ];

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
        <PageLayout
            sidebarComponent={FixedSidebar}
            sidebarProps={{
                sidebarOpen,
                setSidebarOpen,
                user,
                logout,
                notifications: []
            }}
            sidebarOpen={sidebarOpen}
            header={
                <div className="flex items-center py-3">
                    <img
                        src="/Crewdex.png?v=1"
                        alt="Crewdex Logo"
                        className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
                    />
                    <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Admin Requests</h1>
                </div>
            }
            className="admin-requests-container page-layout-stable"
        >
                        {/* Bar to Respond Section - REMOVED - All buttons now in Actions column */}

                        {/* Stats Bar */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
                            <Card className="relative h-[84px] overflow-hidden border-0 bg-gradient-to-br from-white via-blue-50/40 to-blue-100/70 shadow-sm ring-1 ring-blue-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-blue-200/40 blur-2xl" />
                                <div className="relative flex h-full items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-blue-100">
                                            <MessageSquare className="h-3.5 w-3.5 text-blue-600" />
                                        </div>
                                        <div className="ml-2">
                                            <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Total Requests</p>
                                            <p className="text-lg font-bold leading-tight text-slate-900">{total}</p>
                                        </div>
                                    </div>
                                    <span className="whitespace-nowrap rounded-full bg-blue-600/10 px-1.5 py-1 text-[10px] font-semibold text-blue-700">All</span>
                                </div>
                            </Card>

                            <Card className="relative h-[84px] overflow-hidden border-0 bg-gradient-to-br from-white via-yellow-50/40 to-amber-100/80 shadow-sm ring-1 ring-yellow-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-yellow-200/40 blur-2xl" />
                                <div className="relative flex h-full items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-yellow-100">
                                            <Clock className="h-3.5 w-3.5 text-yellow-600" />
                                        </div>
                                        <div className="ml-2">
                                            <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Pending</p>
                                            <p className="text-lg font-bold leading-tight text-slate-900">
                                                {requests.filter(r => r.status === 'pending').length}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="whitespace-nowrap rounded-full bg-yellow-600/10 px-1.5 py-1 text-[10px] font-semibold text-yellow-700">Review</span>
                                </div>
                            </Card>

                            <Card className="relative h-[84px] overflow-hidden border-0 bg-gradient-to-br from-white via-emerald-50/40 to-green-100/80 shadow-sm ring-1 ring-green-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-green-200/40 blur-2xl" />
                                <div className="relative flex h-full items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-green-100">
                                            <Check className="h-3.5 w-3.5 text-green-600" />
                                        </div>
                                        <div className="ml-2">
                                            <p className="text-sm font-semibold leading-tight text-slate-700 whitespace-nowrap">Approved to View</p>
                                            <p className="text-lg font-bold leading-tight text-slate-900">
                                                {requests.filter(r => r.status === 'approved_to_view').length}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="whitespace-nowrap rounded-full bg-green-600/10 px-1.5 py-1 text-[10px] font-semibold text-green-700">Visible</span>
                                </div>
                            </Card>

                            <Card className="relative h-[84px] overflow-hidden border-0 bg-gradient-to-br from-white via-rose-50/40 to-red-100/80 shadow-sm ring-1 ring-red-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-red-200/40 blur-2xl" />
                                <div className="relative flex h-full items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-red-100">
                                            <X className="h-3.5 w-3.5 text-red-600" />
                                        </div>
                                        <div className="ml-2">
                                            <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Rejected</p>
                                            <p className="text-lg font-bold leading-tight text-slate-900">
                                                {requests.filter(r => r.status === 'rejected').length}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="whitespace-nowrap rounded-full bg-red-600/10 px-1.5 py-1 text-[10px] font-semibold text-red-700">Alert</span>
                                </div>
                            </Card>
                        </div>

                        {/* Filters */}
                        <div className="mb-3 rounded-2xl border border-slate-200/70 bg-white/95 shadow-sm">
                            <div className="p-3">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end space-y-3 lg:space-y-0 mb-3">
                                    {/* Actions */}
                                    <div className="flex space-x-2">
                                    </div>
                                </div>
                                
                                {/* Search and Filters - Single Row */}
                                <div className="flex flex-wrap gap-2 sm:gap-4 items-center w-full">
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

                                    <div className="w-full sm:w-auto min-w-[150px]">
                                        <Dropdown
                                            value={filters.requestType}
                                            onChange={(value) => handleFilterChange('requestType', value)}
                                            placeholder="All Types"
                                            options={[
                                                { label: 'All Types', value: '' },
                                                { label: 'Interview Request', value: 'Interview Request' },
                                                { label: 'Booking Request', value: 'Booking Request' },
                                                { label: 'Hold Candidate', value: 'Hold Candidate' },
                                                { label: 'More Information', value: 'More Information' }
                                            ]}
                                            className="w-full"
                                        />
                                    </div>

                                    <div className="w-full sm:w-auto min-w-[150px]">
                                        <Dropdown
                                            value={filters.urgency}
                                            onChange={(value) => handleFilterChange('urgency', value)}
                                            placeholder="All Urgency"
                                            options={[
                                                { label: 'All Urgency', value: '' },
                                                { label: 'Normal', value: 'normal' },
                                                { label: 'Urgent', value: 'urgent' },
                                                { label: 'ASAP', value: 'asap' }
                                            ]}
                                            className="w-full"
                                        />
                                    </div>

                                    {/* Search */}
                                    <div className="relative min-w-[200px] flex-1">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search requests..."
                                            value={filters.search}
                                            onChange={(e) => handleFilterChange('search', e.target.value)}
                                            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-2.5 pl-10 pr-4 text-sm outline-none transition-all focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Requests Table */}
                        <Card className="overflow-hidden">
                            <div className="px-4 py-2 border-b border-gray-200">
                                <h3 className="text-sm font-medium text-gray-900">Client Requests</h3>
                            </div>
                            <Table
                                columns={requestTableColumns}
                                data={getTableData()}
                                emptyMessage={
                                    <div className="flex flex-col items-center py-8">
                                        <MessageSquare className="h-8 w-8 text-gray-400 mb-2" />
                                        <p className="text-sm text-gray-500">No requests found</p>
                                    </div>
                                }
                                onSort={handleSort}
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                            />
                        </Card>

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
                        )}

                        {/* Quick Actions & Info - Table Bottom */}
                        <div className="mt-3 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50/70 to-slate-100/40 p-5 shadow-sm">
                            <div className="mb-5 flex items-center justify-between border-b border-slate-200/80 pb-4">
                                <div>
                                    <h3 className="text-base font-semibold text-slate-900">Quick Actions & Info</h3>
                                    <p className="text-sm text-slate-500">Helpful shortcuts and request insights.</p>
                                </div>
                                <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">Admin tools</span>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                                {/* Request Stats */}
                                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                            <TrendingUp className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">Request Stats</h4>
                                            <p className="text-xs text-slate-500">Live overview of request statuses.</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
                                            <span className="text-slate-600">Total Requests</span>
                                            <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-slate-900 shadow-sm">{total}</span>
                                        </div>
                                        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
                                            <span className="text-slate-600">Pending</span>
                                            <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-slate-900 shadow-sm">{requests.filter(r => r.status === 'pending').length}</span>
                                        </div>
                                        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
                                            <span className="text-slate-600">Approved to View</span>
                                            <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-slate-900 shadow-sm">{requests.filter(r => r.status === 'approved_to_view').length}</span>
                                        </div>
                                        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">
                                            <span className="text-slate-600">Rejected</span>
                                            <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-slate-900 shadow-sm">{requests.filter(r => r.status === 'rejected').length}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Filters */}
                                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                            <Filter className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">Quick Filters</h4>
                                            <p className="text-xs text-slate-500">Apply the most used request filters.</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => handleFilterChange('status', 'pending')}
                                            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-white"
                                        >
                                            <span>Show Pending Only</span>
                                            <ChevronRight className="h-4 w-4 text-slate-400" />
                                        </button>
                                        <button
                                            onClick={() => handleFilterChange('status', 'approved_to_view')}
                                            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-white"
                                        >
                                            <span>Show Approved to View Only</span>
                                            <ChevronRight className="h-4 w-4 text-slate-400" />
                                        </button>
                                        <button
                                            onClick={() => setFilters({
                                                search: '',
                                                status: '',
                                                requestType: '',
                                                urgency: ''
                                            })}
                                            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-white"
                                        >
                                            <span>Clear All Filters</span>
                                            <ChevronRight className="h-4 w-4 text-slate-400" />
                                        </button>
                                    </div>
                                </div>

                                {/* Recent Requests */}
                                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                                            <Clock className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">Recent Requests</h4>
                                            <p className="text-xs text-slate-500">Latest activity across client requests.</p>
                                        </div>
                                    </div>
                                    <div className="max-h-40 space-y-2 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:#94a3b8_#f8fafc] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-slate-100 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-slate-400">
                                        {requests.slice(0, 5).length > 0 ? requests.slice(0, 5).map((request) => (
                                            <div key={request._id} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs text-slate-600 transition-colors hover:bg-white">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <div className="truncate font-medium text-slate-900">{request.client?.companyName || 'N/A'}</div>
                                                        <div className="mt-1 truncate text-slate-500">{request.crew?.fullName} • {formatDate(request.requestedAt)}</div>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        {getStatusBadge(request.status)}
                                                    </div>
                                                </div>
                                            </div>
                                        )) : (
                                            <div className="flex min-h-[140px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-center">
                                                <MessageSquare className="mb-2 h-8 w-8 text-slate-300" />
                                                <p className="text-sm font-medium text-slate-600">No recent requests</p>
                                                <p className="mt-1 text-xs text-slate-400">New request activity will appear here.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

            {/* Request Detail Modal - Using ViewModal */}
            <ViewModal
                isOpen={showDetailModal && !!selectedRequest}
                onClose={() => {
                    setShowDetailModal(false);
                    setSelectedFlightRequest(null);
                }}
                title="Request Details"
                size="xl"
                footer={
                    selectedRequest && (
                        <div className="flex justify-end space-x-2 flex-wrap gap-2">
                            {/* Approve to View - Only for pending status */}
                            {selectedRequest.status === 'pending' && (
                                <Button
                                    onClick={() => {
                                        handleApproveToView(selectedRequest._id);
                                        setShowDetailModal(false);
                                    }}
                                    variant="primary"
                                >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Approve to View
                                </Button>
                            )}

                            {/* Schedule Meeting - Only show for Interview Request type */}
                            {selectedRequest.requestType === 'Interview Request' && ['approved_to_view', 'hold', 'pending'].includes(selectedRequest.status) && (
                                <Button
                                    onClick={() => {
                                        handleScheduleMeeting(selectedRequest);
                                        setShowDetailModal(false);
                                    }}
                                    className="bg-purple-600 hover:bg-purple-700"
                                >
                                    <Calendar className="h-4 w-4 mr-2" />
                                    Schedule Meeting
                                </Button>
                            )}

                            {/* Request Contract - For hired status */}
                            {selectedRequest.status === 'hired' && (
                                <Button
                                    onClick={() => {
                                        handleRequestContract(selectedRequest._id);
                                        setShowDetailModal(false);
                                    }}
                                    className="bg-yellow-600 hover:bg-yellow-700"
                                >
                                    <Upload className="h-3 w-3 inline mr-1" />
                                    Request Contract
                                </Button>
                            )}

                            {/* Flight Request Buttons */}
                            {(() => {
                                const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                const clientId = selectedRequest.client?._id || selectedRequest.client;
                                const flightRequest = flightRequestsMap[crewId] ||
                                    (clientId && Array.isArray(flightRequestsMap[`client_${clientId}`])
                                        ? flightRequestsMap[`client_${clientId}`][0]
                                        : null);
                                const canShowFlightButtons = ['contract_uploaded', 'onboarded'].includes(selectedRequest.status);
                                if (canShowFlightButtons && flightRequest && flightRequest.status === 'pending') {
                                    return (
                                        <>
                                            <Button
                                                onClick={() => {
                                                    handleApproveFlightRequest(flightRequest._id);
                                                    setShowDetailModal(false);
                                                }}
                                                className="bg-green-600 hover:bg-green-700"
                                            >
                                                <CheckCircle className="h-3 w-3 inline mr-1" />
                                                Approve Flight
                                            </Button>
                                            <Button
                                                onClick={() => {
                                                    handleBookingUnderProcess(flightRequest._id);
                                                    setShowDetailModal(false);
                                                }}
                                                className="bg-orange-600 hover:bg-orange-700"
                                            >
                                                <Clock className="h-3 w-3 inline mr-1" />
                                                Booking Process
                                            </Button>
                                        </>
                                    );
                                }
                                return null;
                            })()}

                            {/* Assign Vessel */}
                            {(() => {
                                const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                const clientId = selectedRequest.client?._id || selectedRequest.client;
                                const flightRequest = flightRequestsMap[crewId] ||
                                    (clientId && Array.isArray(flightRequestsMap[`client_${clientId}`])
                                        ? flightRequestsMap[`client_${clientId}`][0]
                                        : null);
                                const hasPendingFlightRequest = flightRequest && flightRequest.status === 'pending';
                                const vesselDisabled = disabledButtons[`vessel_${selectedRequest._id}`];
                                return selectedRequest.status === 'contract_uploaded' && !selectedRequest.vesselAssigned && !selectedRequest.vesselAssignmentRequested && !hasPendingFlightRequest ? (
                                    <Button
                                        onClick={() => {
                                            handleRequestVesselAssignment(selectedRequest._id);
                                            setShowDetailModal(false);
                                        }}
                                        disabled={vesselDisabled}
                                        className={vesselDisabled ? 'bg-gray-400 cursor-not-allowed opacity-60' : 'bg-blue-600 hover:bg-blue-700'}
                                    >
                                        <Ship className="h-3 w-3 inline mr-1" />
                                        Assign Vessel
                                    </Button>
                                ) : null;
                            })()}

                            {/* Respond - Only show if no adminResponse */}
                            {!selectedRequest.adminResponse && (
                                <Button
                                    onClick={() => handleRespond(selectedRequest)}
                                    className="bg-green-600 hover:bg-green-700"
                                >
                                    <Edit className="h-3 w-3 inline mr-1" />
                                    Respond
                                </Button>
                            )}

                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setShowDetailModal(false);
                                    setSelectedFlightRequest(null);
                                }}
                            >
                                Close
                            </Button>
                        </div>
                    )
                }
            >
                {selectedRequest && (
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
                                            
                                            // Debug logging
                                            console.log('[ADMIN REQUESTS MODAL] Contract check:', {
                                                hasRequestContract: !!requestContract,
                                                requestContract: requestContract,
                                                hasCrewContract: !!crewContract,
                                                crewContract: crewContract,
                                                requestContractKeys: requestContract ? Object.keys(requestContract) : [],
                                                crewContractKeys: crewContract ? Object.keys(crewContract) : []
                                            });
                                            
                                            // Check if contract actually has data
                                            // Note: data buffer is excluded from API response for performance, so check metadata fields
                                            // Check if contract object exists and is not empty, and has at least one meaningful field
                                            const hasRequestContract = requestContract && 
                                                typeof requestContract === 'object' &&
                                                requestContract !== null &&
                                                !Array.isArray(requestContract) &&
                                                (
                                                    requestContract.name || 
                                                    requestContract.url || 
                                                    requestContract.mimetype || 
                                                    requestContract.size ||
                                                    requestContract.data ||
                                                    requestContract.uploadedAt ||
                                                    (Object.keys(requestContract).length > 0 && Object.values(requestContract).some(v => v !== null && v !== undefined))
                                                );
                                            const hasCrewContract = crewContract && 
                                                typeof crewContract === 'object' &&
                                                crewContract !== null &&
                                                !Array.isArray(crewContract) &&
                                                (
                                                    crewContract.name || 
                                                    crewContract.url || 
                                                    crewContract.mimetype || 
                                                    crewContract.size ||
                                                    crewContract.data ||
                                                    crewContract.uploadedAt ||
                                                    (Object.keys(crewContract).length > 0 && Object.values(crewContract).some(v => v !== null && v !== undefined))
                                                );
                                            const contract = hasRequestContract ? requestContract : (hasCrewContract ? crewContract : null);
                                            const useRequestSpecific = !!hasRequestContract;
                                            
                                            console.log('[ADMIN REQUESTS MODAL] Contract result:', {
                                                hasRequestContract,
                                                hasCrewContract,
                                                hasContract: !!contract,
                                                useRequestSpecific,
                                                contractKeys: contract ? Object.keys(contract) : []
                                            });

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

                                        {/* Flight Request Details */}
                                        {(() => {
                                            // Only show flight request details if:
                                            // 1. Booking request status is contract_requested or later (when flight request is actually needed)
                                            // 2. Flight request has actual data (not empty strings or null)
                                            const shouldShowFlightRequest = selectedRequest && (
                                                selectedRequest.status === 'contract_requested' ||
                                                selectedRequest.status === 'contract_uploaded' ||
                                                selectedRequest.status === 'onboarded'
                                            );
                                            
                                            const hasFlightRequestData = selectedFlightRequest && (
                                                (selectedFlightRequest.crewName && selectedFlightRequest.crewName.trim()) || 
                                                (selectedFlightRequest.passportNumber && selectedFlightRequest.passportNumber.trim()) || 
                                                (selectedFlightRequest.departureFrom && selectedFlightRequest.departureFrom.trim()) || 
                                                (selectedFlightRequest.destinationTo && selectedFlightRequest.destinationTo.trim()) ||
                                                selectedFlightRequest.departureDate
                                            );
                                            
                                            return shouldShowFlightRequest && hasFlightRequestData ? (
                                                <div className="mt-3 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                                                    <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                                                        <Plane className="h-4 w-4 mr-2 text-indigo-600" />
                                                        Flight Request Details
                                                    </h5>
                                                <div className="space-y-1.5 text-sm">
                                                    <div className="flex">
                                                        <span className="font-medium text-gray-700 w-28">Crew Name:</span>
                                                        <span className="text-gray-900">{selectedFlightRequest.crewName || 'N/A'}</span>
                                                    </div>
                                                    <div className="flex">
                                                        <span className="font-medium text-gray-700 w-28">Passport Number:</span>
                                                        <span className="text-gray-900">{selectedFlightRequest.passportNumber || 'N/A'}</span>
                                                    </div>
                                                    {selectedFlightRequest.passportExpiryDate && (
                                                        <div className="flex">
                                                            <span className="font-medium text-gray-700 w-28">Passport Expiry:</span>
                                                            <span className="text-gray-900">{new Date(selectedFlightRequest.passportExpiryDate).toLocaleDateString()}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex">
                                                        <span className="font-medium text-gray-700 w-28">Departure From:</span>
                                                        <span className="text-gray-900">{selectedFlightRequest.departureFrom || 'N/A'}</span>
                                                    </div>
                                                    <div className="flex">
                                                        <span className="font-medium text-gray-700 w-28">Destination To:</span>
                                                        <span className="text-gray-900">{selectedFlightRequest.destinationTo || 'N/A'}</span>
                                                    </div>
                                                    {selectedFlightRequest.departureDate && (
                                                        <div className="flex">
                                                            <span className="font-medium text-gray-700 w-28">Departure Date:</span>
                                                            <span className="text-gray-900">{new Date(selectedFlightRequest.departureDate).toLocaleDateString()}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex">
                                                        <span className="font-medium text-gray-700 w-28">Fare Type:</span>
                                                        <span className="text-gray-900 capitalize">{selectedFlightRequest.fareType || 'N/A'}</span>
                                                    </div>
                                                    <div className="flex">
                                                        <span className="font-medium text-gray-700 w-28">Status:</span>
                                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${selectedFlightRequest.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                                selectedFlightRequest.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                    selectedFlightRequest.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                                        selectedFlightRequest.status === 'booked' ? 'bg-blue-100 text-blue-800' :
                                                                            'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {selectedFlightRequest.status || 'N/A'}
                                                        </span>
                                                    </div>
                                                    {selectedFlightRequest.additionalNotes && (
                                                        <div>
                                                            <span className="font-medium text-gray-700 block mb-1">Additional Notes:</span>
                                                            <p className="text-gray-900 bg-white p-2 rounded border">{selectedFlightRequest.additionalNotes}</p>
                                                        </div>
                                                    )}
                                                    {selectedFlightRequest.adminNotes && (
                                                        <div>
                                                            <span className="font-medium text-gray-700 block mb-1">Admin Notes:</span>
                                                            <p className="text-gray-900 bg-white p-2 rounded border">{selectedFlightRequest.adminNotes}</p>
                                                        </div>
                                                    )}
                                                    {selectedFlightRequest.ticket && selectedFlightRequest.ticket.url && (
                                                        <div className="mt-2 pt-2 border-t border-indigo-200">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-medium text-gray-700">Ticket:</span>
                                                                <button
                                                                    onClick={async () => {
                                                                        try {
                                                                            if (!selectedFlightRequest || !selectedFlightRequest._id) {
                                                                                toast.error('Flight request not found. Please refresh and try again.');
                                                                                return;
                                                                            }
                                                                            
                                                                            console.log('[ADMIN REQUESTS] Viewing ticket for flight request:', selectedFlightRequest._id);
                                                                            setTicketLoading(true);
                                                                            setTicketError(false);
                                                                            
                                                                            const response = await api.get(`/flight-requests/${selectedFlightRequest._id}/ticket`, {
                                                                                responseType: 'blob',
                                                                                timeout: 60000
                                                                            });

                                                                            const contentType = response.headers['content-type'] || 'application/pdf';
                                                                            
                                                                            // Check if it's a JSON error
                                                                            if (contentType.includes('application/json')) {
                                                                                const clonedBlob = response.data.slice(0, 500);
                                                                                const text = await clonedBlob.text();
                                                                                try {
                                                                                    const errorData = JSON.parse(text);
                                                                                    throw new Error(errorData.message || 'Failed to load ticket');
                                                                                } catch (parseError) {
                                                                                    throw new Error('Server returned an error response');
                                                                                }
                                                                            }

                                                                            if (!response.data || !(response.data instanceof Blob)) {
                                                                                throw new Error('Invalid ticket data received');
                                                                            }

                                                                            if (response.data.size === 0) {
                                                                                throw new Error('Ticket is empty or corrupted');
                                                                            }

                                                                            const blobType = contentType.includes('pdf')
                                                                                ? 'application/pdf'
                                                                                : contentType.includes('image')
                                                                                    ? contentType
                                                                                    : 'application/pdf';

                                                                            const blob = new Blob([response.data], { type: blobType });
                                                                            const blobUrl = window.URL.createObjectURL(blob);

                                                                            if (!blobUrl || !blobUrl.startsWith('blob:')) {
                                                                                throw new Error('Failed to create ticket URL');
                                                                            }

                                                                            setTicketUrl(blobUrl);
                                                                            setTicketContentType(blobType);
                                                                            setTicketLoading(false);
                                                                            setTicketError(false);
                                                                            setShowTicketModal(true);
                                                                        } catch (error) {
                                                                            console.error('Error viewing ticket:', error);
                                                                            toast.error('Error viewing ticket: ' + (error.response?.data?.message || error.message || 'Unknown error'));
                                                                            setTicketError(true);
                                                                            setTicketLoading(false);
                                                                        }
                                                                    }}
                                                                    className="text-blue-600 hover:text-blue-800 underline text-sm cursor-pointer"
                                                                >
                                                                    View Ticket
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            ) : null;
                                        })()}
                                    </div>
                                </div>
                        </div>
                    )}
            </ViewModal>

            {/* Ticket Upload Modal */}
            {showTicketUploadModal && selectedFlightRequest && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
                    <div className="relative mx-auto p-4 border w-full max-w-md shadow-2xl rounded-xl bg-white">
                        <div className="mt-2">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="text-base font-medium text-gray-900">Upload Flight Ticket</h3>
                                <button
                                    onClick={() => {
                                        setShowTicketUploadModal(false);
                                        setTicketFile(null);
                                        setSelectedFlightRequest(null);
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="space-y-3">
                                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                    <p className="text-xs text-gray-700 mb-2">
                                        <span className="font-medium">Crew:</span> {selectedFlightRequest.crewName}
                                    </p>
                                    <p className="text-xs text-gray-700">
                                        <span className="font-medium">Route:</span> {selectedFlightRequest.departureFrom} → {selectedFlightRequest.destinationTo}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Select Ticket File *</label>
                                    <input
                                        type="file"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={(e) => setTicketFile(e.target.files[0])}
                                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        required
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Allowed formats: PDF, JPG, JPEG, PNG (Max 5MB)</p>
                                </div>
                            </div>

                            <div className="mt-4 flex justify-end space-x-2">
                                <button
                                    onClick={() => {
                                        setShowTicketUploadModal(false);
                                        setTicketFile(null);
                                        setSelectedFlightRequest(null);
                                    }}
                                    className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitTicketUpload}
                                    disabled={!ticketFile || isUploadingTicket}
                                    className={`px-3 py-1.5 text-sm text-white rounded-lg flex items-center ${!ticketFile || isUploadingTicket
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-green-600 hover:bg-green-700'
                                        }`}
                                >
                                    {isUploadingTicket ? (
                                        <>
                                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="h-4 w-4 mr-2" />
                                            Upload Ticket
                                        </>
                                    )}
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
                                    <Dropdown
                                        value={meetingForm.meetingPlatform}
                                        onChange={(value) => setMeetingForm(prev => ({ ...prev, meetingPlatform: value }))}
                                        placeholder="Select platform"
                                        options={[
                                            { label: 'Google Meet', value: 'Google Meet' },
                                            { label: 'Microsoft Teams', value: 'Microsoft Teams' },
                                            { label: 'Zoom', value: 'Zoom' },
                                            { label: 'Other', value: 'Other' }
                                        ]}
                                        className="w-full"
                                    />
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

            {/* Ticket Viewing Modal */}
            {showTicketModal && (
                <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center" onClick={() => {
                    if (ticketUrl && ticketUrl.startsWith('blob:')) {
                        window.URL.revokeObjectURL(ticketUrl);
                    }
                    setShowTicketModal(false);
                    setTicketUrl('');
                    setTicketContentType('');
                }}>
                    <div className="bg-white rounded-xl shadow-2xl w-[95%] h-[90%] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <FileText className="h-5 w-5" />
                                <h3 className="text-base font-bold">Flight Ticket - View Only</h3>
                            </div>
                            <button
                                onClick={() => {
                                    if (ticketUrl && ticketUrl.startsWith('blob:')) {
                                        window.URL.revokeObjectURL(ticketUrl);
                                    }
                                    setShowTicketModal(false);
                                    setTicketUrl('');
                                    setTicketContentType('');
                                }}
                                className="text-white hover:text-red-200 transition-colors p-1 rounded-lg hover:bg-white hover:bg-opacity-20"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Ticket Viewer */}
                        <div className="flex-1 bg-gray-100 p-4 overflow-hidden">
                            <div className="bg-white rounded-lg shadow-lg h-full overflow-hidden border border-gray-300 flex items-center justify-center relative">
                                {ticketLoading && !ticketError && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 z-10">
                                        <div className="text-center">
                                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                            <p className="text-gray-600">Loading ticket...</p>
                                        </div>
                                    </div>
                                )}

                                {ticketError ? (
                                    <div className="text-center p-8">
                                        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                                        <p className="text-lg font-semibold text-gray-900 mb-2">Error Loading Ticket</p>
                                        <p className="text-sm text-gray-600 mb-4">
                                            Unable to load the ticket. Please try again.
                                        </p>
                                        <button
                                            onClick={() => {
                                                setTicketError(false);
                                                setTicketLoading(true);
                                                const currentUrl = ticketUrl;
                                                setTicketUrl('');
                                                setTimeout(() => setTicketUrl(currentUrl), 100);
                                            }}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            Retry
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        {/* Check if ticket is an image or PDF */}
                                        {ticketContentType.includes('image') ? (
                                            <div className="w-full h-full flex items-center justify-center p-4">
                                                <img
                                                    src={ticketUrl}
                                                    alt="Flight ticket"
                                                    className="max-w-full max-h-full object-contain"
                                                    onLoad={() => {
                                                        setTicketLoading(false);
                                                        setTicketError(false);
                                                    }}
                                                    onError={(e) => {
                                                        console.error('[ERROR] Ticket image load error:', e);
                                                        setTicketLoading(false);
                                                        setTicketError(true);
                                                    }}
                                                />
                                            </div>
                                        ) : (
                                            // Use iframe for PDF viewing
                                            <div className="w-full h-full relative">
                                                <iframe
                                                    key={ticketUrl}
                                                    src={ticketUrl}
                                                    className="w-full h-full border-none"
                                                    style={{ minHeight: '600px' }}
                                                    title="Flight ticket viewer"
                                                    onLoad={() => {
                                                        setTicketLoading(false);
                                                        setTicketError(false);
                                                    }}
                                                    onError={() => {
                                                        console.error('[ERROR] Ticket PDF iframe load error');
                                                        setTicketLoading(false);
                                                        setTicketError(true);
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="bg-gray-50 border-t border-gray-200 px-4 py-2 flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-xs text-gray-600">
                                <div className="flex items-center space-x-1">
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                    <span>Verified & Approved</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <AlertCircle className="h-3 w-3 text-blue-600" />
                                    <span>View Only</span>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    if (ticketUrl && ticketUrl.startsWith('blob:')) {
                                        window.URL.revokeObjectURL(ticketUrl);
                                    }
                                    setShowTicketModal(false);
                                    setTicketUrl('');
                                    setTicketContentType('');
                                }}
                                className="px-3 py-1.5 bg-gray-600 text-white text-xs rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                Close Viewer
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Response Modal - Using EditModal */}
            <EditModal
                isOpen={showResponseModal && !!selectedRequest}
                onClose={() => setShowResponseModal(false)}
                onSave={handleSubmitResponse}
                title="Respond to Request"
                size="md"
                saveLabel="Send Response"
                saveIcon={<Send className="h-3 w-3 inline mr-1" />}
            >
                {selectedRequest && (
                    <div className="space-y-3">
                        <div>
                            <Dropdown
                                label="Status"
                                value={responseForm.status}
                                onChange={(value) => setResponseForm(prev => ({ ...prev, status: value }))}
                                placeholder="Select status"
                                options={STATUS_OPTIONS.map(status => ({
                                    label: status.label,
                                    value: status.value
                                }))}
                                className="w-full"
                            />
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
                )}
            </EditModal>
        </PageLayout>
    );
};

export default AdminRequests;
