import {
    AlertCircle,
    ArrowUp,
    ArrowDown,
    Building,
    Calendar,
    Check,
    CheckCircle,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Clock,
    Download,
    ExternalLink,
    Eye,
    FileText,
    MessageSquare,
    Plane,
    Search,
    Ship,
    Upload,
    UserCheck,
    X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ClientSidebar from '../components/ClientSidebar';
import { usePortal } from '../contexts/PortalContext';
import PageLayout from '../components/PageLayout';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api, getFullApiUrl } from '../utils/api';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, Input } from '../components/common';
import { appConfirm } from '../utils/appDialog';

const ClientRequestsContent = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const { Sidebar = ClientSidebar } = usePortal();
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
    const [crewDocuments, setCrewDocuments] = useState(null); // Store crew documents for approved requests
    const [loadingDocuments, setLoadingDocuments] = useState(false); // Loading state for documents
    
    // Document viewing modal states (same as ClientPortal)
    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [documentUrl, setDocumentUrl] = useState('');
    const [documentType, setDocumentType] = useState('');
    const [documentContentType, setDocumentContentType] = useState('');
    const [documentLoading, setDocumentLoading] = useState(true);
    const [documentError, setDocumentError] = useState(false);
    const [currentCrewId, setCurrentCrewId] = useState(null);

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

    // Sorting state
    const [sortColumn, setSortColumn] = useState(null);
    const [sortDirection, setSortDirection] = useState('asc');

    // Handle sort
    const handleSort = (column) => {
        if (!column.sortable) return;
        
        if (sortColumn === column.key) {
            // Toggle direction if same column
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            // New column, default to ascending
            setSortColumn(column.key);
            setSortDirection('asc');
        }
    };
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
        if (user) {
            fetchRequests();
            fetchVessels();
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
                fetchFlightRequests();
            }
        }, 10000); // 10 seconds

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            clearInterval(interval);
        };
    }, [user, currentPage, filters]);

    // Handle document loading timeout
    useEffect(() => {
        if (showDocumentModal && documentLoading) {
            const timeout = setTimeout(() => {
                setDocumentLoading(false);
            }, 10000); // 10 second timeout
            return () => clearTimeout(timeout);
        }
    }, [showDocumentModal, documentLoading]);

    // Cleanup blob URL on unmount or modal close
    useEffect(() => {
        return () => {
            if (documentUrl && documentUrl.startsWith('blob:')) {
                window.URL.revokeObjectURL(documentUrl);
            }
        };
    }, [documentUrl]);

    const fetchFlightRequests = async () => {
        try {
            const response = await api.get('/flight-requests/my-requests?limit=1000');
            const requests = response.data.requests || [];

            // Create a map: crewId -> flight request, also map by clientId
            const map = {};
            requests.forEach(req => {
                if (req.crewId) {
                    map[req.crewId] = req;
                }
                // Also map by clientId if available
                if (req.requestedBy && req.clientId) {
                    const clientKey = `client_${req.clientId}`;
                    if (!map[clientKey]) {
                        map[clientKey] = [];
                    }
                    if (Array.isArray(map[clientKey])) {
                        map[clientKey].push(req);
                    }
                }
            });

            console.log('[CLIENT REQUESTS] Flight requests map:', Object.keys(map).length, 'entries', map);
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

            // Log flightTicket data for debugging
            if (response.data.requests && response.data.requests.length > 0) {
                response.data.requests.forEach((req, index) => {
                    if (req.flightTicket) {
                        console.log(`[CLIENT REQUESTS] Request ${index} has flightTicket:`, {
                            requestId: req._id,
                            crewName: req.crew?.fullName,
                            flightTicket: req.flightTicket,
                            hasDocumentUrl: !!req.flightTicket.documentUrl
                        });
                    }
                });
            }

            console.log('Setting requests data:', {
                requestsCount: response.data.requests?.length,
                firstRequest: response.data.requests?.[0],
                clientData: response.data.requests?.[0]?.client
            });

            setRequests(response.data.requests || []);
            setTotalPages(response.data.totalPages || 1);
            
            // Merge flight requests from backend response into our map
            if (response.data.flightRequestsMap) {
                console.log('[CLIENT REQUESTS] Merging flight requests from backend:', Object.keys(response.data.flightRequestsMap).length);
                setFlightRequestsMap(prevMap => ({
                    ...prevMap,
                    ...response.data.flightRequestsMap
                }));
            }
            setTotal(response.data.total || 0);
            
            // Refresh flight requests map to ensure we have latest ticket data
            fetchFlightRequests();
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
            // Only update loading state if not silent refresh
            if (!silent) {
                setLoading(false);
            }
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
            
            // Always fetch crew documents if crew ID exists (for CV viewing)
            // But other documents will be disabled until approved
            if (response.data.crew?._id) {
                await fetchCrewDocuments(response.data.crew._id);
            } else {
                setCrewDocuments(null);
            }
        } catch (error) {
            console.error('Error fetching request details:', error);
            toast.error('Failed to load request details');
        }
    };

    const fetchCrewDocuments = async (crewId) => {
        try {
            setLoadingDocuments(true);
            const response = await api.get(`/client/crew/${crewId}`);
            setCrewDocuments(response.data.documents || {});
        } catch (error) {
            console.error('Error fetching crew documents:', error);
            toast.error('Failed to load crew documents');
            setCrewDocuments(null);
        } finally {
            setLoadingDocuments(false);
        }
    };

    const handleViewCertificate = async (crewId, docType) => {
        try {
            // Allowed document types for viewing
            const allowedDocs = ['cv', 'passport', 'cdc', 'stcw', 'coc', 'seamanBook', 'visa', 'photo'];
            const additionalAllowedDocs = ['aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];

            // Check if document type is allowed
            if (!allowedDocs.includes(docType) && !additionalAllowedDocs.includes(docType)) {
                toast.error('This document type is not available for viewing. Please contact admin.');
                return;
            }

            // For CV, use different endpoint - IMPORTANT: Do NOT add download parameter for viewing
            const endpoint = docType === 'cv'
                ? `/client/crew/${crewId}/cv`
                : `/client/crew/${crewId}/certificate/${docType}`;

            // Show loading toast
            toast.loading('Loading document...', { id: 'view-document' });

            // Set loading state
            setDocumentLoading(true);
            setDocumentError(false);

            // Fetch document as blob - IMPORTANT: Do NOT add download=true parameter
            // Increased timeout for large PDFs
            const response = await api.get(endpoint, {
                responseType: 'blob',
                timeout: 60000 // 60 second timeout for large files
            });

            // Get content type from response headers
            const contentType = response.headers['content-type'] || 'application/pdf';
            
            // Quick validation - check if it's JSON error (fast check)
            if (contentType.includes('application/json')) {
                try {
                    const clonedBlob = response.data.slice(0, 500); // Only check first 500 bytes
                    const text = await clonedBlob.text();
                    const errorData = JSON.parse(text);
                    throw new Error(errorData.message || 'Failed to load document');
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

            // Create blob with proper MIME type - preserve original content type
            // This is important for Word documents and other file types
            const blobType = contentType || 'application/pdf';
            
            const blob = new Blob([response.data], { type: blobType });
            
            // Create blob URL immediately (very fast operation)
            const blobUrl = window.URL.createObjectURL(blob);
            
            // Dismiss loading toast
            toast.dismiss('view-document');

            // Set document URL and show modal immediately (no delays)
            setDocumentUrl(blobUrl);
            setDocumentType(docType);
            setDocumentContentType(contentType);
            setCurrentCrewId(crewId);
            setDocumentLoading(false);
            setDocumentError(false);
            setShowDetailModal(false); // Close Request Details modal
            setShowDocumentModal(true); // Open document viewer
            
            console.log('[DEBUG] PDF loaded:', { 
                size: blob.size, 
                type: blob.type,
                time: new Date().toISOString()
            });

            console.log('[DEBUG] Viewing document:', { 
                crewId, 
                docType, 
                endpoint, 
                contentType, 
                blobSize: blob.size,
                blobUrl: blobUrl.substring(0, 50) + '...'
            });
        } catch (error) {
            console.error('[ERROR] Error viewing certificate:', error);
            console.error('[ERROR] Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
                headers: error.response?.headers
            });
            
            toast.dismiss('view-document');
            
            // Try to extract error message from blob if it's a JSON error
            let errorMessage = error.message || 'Unknown error';
            if (error.response?.data instanceof Blob) {
                try {
                    const text = await error.response.data.text();
                    const errorData = JSON.parse(text);
                    errorMessage = errorData.message || errorMessage;
                } catch (e) {
                    // Not JSON, use default message
                }
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            }
            
            toast.error('Error viewing document: ' + errorMessage);
            setDocumentError(true);
            setDocumentLoading(false);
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
            setCrewDocuments(null); // Reset documents when modal closes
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
                setCrewDocuments(null); // Reset documents when modal closes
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
        if (!await appConfirm('Are you sure you want to reject this candidate? This action cannot be undone.')) {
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
                setCrewDocuments(null); // Reset documents when modal closes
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
                setCrewDocuments(null); // Reset documents when modal closes
                setSidebarOpen(true);
            }
        } catch (error) {
            console.error('Error holding candidate:', error);
            toast.error(error.response?.data?.message || 'Failed to hold candidate');
        }
    };

    const handleScheduleInterview = async (requestId) => {
        // Store modal state
        const wasModalOpen = showDetailModal;
        
        // Close modal immediately (non-blocking)
        if (wasModalOpen) {
            setShowDetailModal(false);
            setCrewDocuments(null); // Reset documents when modal closes
            setSidebarOpen(true);
        }
        
        try {
            // Make API call immediately - fire and forget pattern for faster response
            console.log('[CLIENT REQUESTS] Scheduling interview for request:', requestId);
            const startTime = Date.now();
            
            await api.patch(`/client/requests/${requestId}/schedule-interview`, {
                message: 'Client wants to schedule an interview with this candidate'
            });
            
            const endTime = Date.now();
            console.log('[CLIENT REQUESTS] Interview scheduled in:', endTime - startTime, 'ms');
            
            toast.success('Interview request submitted successfully! Admin will schedule the meeting.');
            // Refresh immediately to update tracking and status
            await fetchRequests();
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
            setCrewDocuments(null); // Reset documents when modal closes
            setSidebarOpen(true);
            fetchRequests();

            // Option to navigate to flight request page
            if (await appConfirm('Contract uploaded successfully! Would you like to create a flight request now?')) {
                // Ensure we use crew's fullName, not company name
                const crewName = selectedRequest.crew?.fullName || selectedRequest.crewName || 'Unknown Crew';
                console.log('[CONTRACT UPLOAD] Navigating to flight request with crew:', {
                    crewId: selectedRequest.crew._id,
                    crewName: crewName,
                    crewObject: selectedRequest.crew
                });
                navigate(`/client/flight-request?crewId=${selectedRequest.crew._id}&crewName=${encodeURIComponent(crewName)}`);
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
            setCrewDocuments(null); // Reset documents when modal closes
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
                    requests: []
                };
            }
            acc[crewId].requests.push(request);
            return acc;
        }, {});

        return Object.values(groupedByCrew).map((crewGroup) => {
            const primaryRequest = crewGroup.requests[0];
            const allRequestTypes = crewGroup.requests.map(r => r.requestType);
            const allStatuses = crewGroup.requests.map(r => r.status);
            const latestDate = crewGroup.requests.sort((a, b) => new Date(b.requestedAt || b.createdAt) - new Date(a.requestedAt || a.createdAt))[0]?.requestedAt || crewGroup.requests[0]?.createdAt;
            
            return {
                _id: crewGroup.crewId,
                company: user?.companyName || 'N/A',
                contactPerson: user?.contactPerson || 'N/A',
                crewName: primaryRequest.crew?.fullName || 'N/A',
                crewRank: primaryRequest.crew?.rank || 'N/A',
                crew: primaryRequest.crew,
                tracking: allStatuses,
                requestedAt: latestDate,
                crewGroup: crewGroup // Store full group for actions
            };
        });
    };

    // Table columns definition
    const requestTableColumns = [
        {
            key: 'company',
            label: 'Company',
            sortable: true,
            render: (value, row) => (
                <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <Building className="h-5 w-5 text-blue-600" />
                        </div>

                    </div>
                    <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                        <div className="text-sm text-gray-500">{row.contactPerson || 'N/A'}</div>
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
                    <div className="text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                    <div className="text-sm text-gray-500">{row.crewRank || 'N/A'}</div>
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
            key: 'requestedAt',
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
            render: (value, row) => {
                const crewGroup = row.crewGroup;
                return (
                    <div className="flex justify-end space-x-2 flex-wrap gap-1">
                        {crewGroup.requests.map((request) => (
                            <div key={request._id} className="flex flex-col gap-1 items-center">
                                <span className="text-xs text-gray-600 font-medium">{request.requestType}</span>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => handleViewDetails(request._id)}
                                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                                        title={`View ${request.requestType} Details`}
                                    >
                                        <Eye className="h-4 w-4" />
                                    </button>
                                    {request.status === 'approved_to_view' && request.requestType !== 'Interview Request' && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                handleScheduleInterview(request._id);
                                            }}
                                            className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50"
                                            title="Schedule Interview Request"
                                        >
                                            <Calendar className="h-4 w-4" />
                                        </button>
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
                                            className="text-orange-600 hover:text-orange-900 p-1 rounded hover:bg-orange-50"
                                            title="Upload Contract"
                                        >
                                            <Upload className="h-4 w-4" />
                                        </button>
                                    )}
                                    {(() => {
                                        const crewId = request.crew?._id || request.crew;
                                        const crewIdStr = crewId?.toString();
                                        const clientId = request.client?._id || request.client;
                                        
                                        // Try to find flight request by crewId
                                        let flightRequest = flightRequestsMap[crewId] || flightRequestsMap[crewIdStr];
                                        
                                        // Check if ticket exists
                                        const hasTicketFromRequest = !!(request.flightTicket && request.flightTicket.documentUrl);
                                        const hasTicketFromFlightRequest = !!(flightRequest && flightRequest.ticket && flightRequest.ticket.url);
                                        const mightHaveTicket = request.status === 'onboarded' || request.status === 'booked';
                                        const hasTicket = hasTicketFromRequest || hasTicketFromFlightRequest;
                                        const shouldTryToFindTicket = hasTicket || (mightHaveTicket && crewId);
                                        const isBookingProcess = flightRequest && flightRequest.status === 'booking_under_processing';
                                        const shouldShowTicket = shouldTryToFindTicket && !isBookingProcess;

                                        return (
                                            <>
                                                {request.status === 'onboarded' && shouldShowTicket && (
                                                    <button
                                                        onClick={async (e) => {
                                                            e.stopPropagation();
                                                            // Use the same download logic from the existing code
                                                            const forceDownload = async (url, filename) => {
                                                                try {
                                                                    const token = localStorage.getItem('token');
                                                                    const response = await fetch(url, {
                                                                        method: 'GET',
                                                                        headers: { 'Authorization': `Bearer ${token}` }
                                                                    });
                                                                    if (!response.ok) throw new Error(`Download failed: ${response.status}`);
                                                                    const blob = await response.blob();
                                                                    const blobUrl = window.URL.createObjectURL(blob);
                                                                    const link = document.createElement('a');
                                                                    link.href = blobUrl;
                                                                    link.download = filename || 'ticket.pdf';
                                                                    document.body.appendChild(link);
                                                                    link.click();
                                                                    document.body.removeChild(link);
                                                                    window.URL.revokeObjectURL(blobUrl);
                                                                    toast.success('Ticket downloaded successfully!');
                                                                } catch (error) {
                                                                    console.error('Download failed:', error);
                                                                    toast.error('Failed to download ticket. Please try again.');
                                                                }
                                                            };
                                                            
                                                            if (flightRequest && flightRequest._id) {
                                                                const token = localStorage.getItem('token');
                                                                const ticketUrl = `${getFullApiUrl(`/flight-requests/${flightRequest._id}/ticket`)}?token=${token}&download=true`;
                                                                await forceDownload(ticketUrl, flightRequest.ticket?.name || 'flight-ticket.pdf');
                                                                return;
                                                            }
                                                            if (request.flightTicket && request.flightTicket.documentUrl) {
                                                                await forceDownload(request.flightTicket.documentUrl, request.flightTicket.ticketNumber ? `ticket-${request.flightTicket.ticketNumber}.pdf` : 'flight-ticket.pdf');
                                                                return;
                                                            }
                                                            toast.error('Ticket download is not available.');
                                                        }}
                                                        className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                                                        title="Download Flight Ticket"
                                                    >
                                                        <Download className="h-4 w-4" />
                                                    </button>
                                                )}
                                                {request.vesselAssignmentRequested && !request.vesselAssigned && (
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
                                            </>
                                        );
                                    })()}
                                    <button
                                        onClick={() => handleAddFollowUp(request)}
                                        className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50"
                                        title="Send Follow-up Message"
                                    >
                                        <MessageSquare className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            }
        }
    ];

    const groupedRequestRows = getTableData();
    const approvedPipelineStatuses = ['approved', 'approved_to_view', 'interview_scheduled', 'hired', 'contract_requested', 'contract_uploaded', 'onboarded', 'completed'];
    const statusSummaryCards = [
        {
            key: 'total',
            label: 'Total Requests',
            value: total,
            caption: `${groupedRequestRows.length} crew profiles in this view`,
            icon: FileText,
            cardClassName: 'from-white via-sky-50/70 to-blue-100/90 ring-sky-100',
            orbClassName: 'bg-sky-200/50',
            iconWrapClassName: 'bg-white/85 text-sky-600 ring-sky-100',
            valueClassName: 'text-slate-900',
            captionClassName: 'text-slate-500'
        },
        {
            key: 'pending',
            label: 'Pending Review',
            value: requests.filter((request) => request.status === 'pending').length,
            caption: 'Awaiting response or next action',
            icon: Clock,
            cardClassName: 'from-white via-amber-50/70 to-yellow-100/90 ring-yellow-100',
            orbClassName: 'bg-yellow-200/50',
            iconWrapClassName: 'bg-white/85 text-yellow-600 ring-yellow-100',
            valueClassName: 'text-slate-900',
            captionClassName: 'text-slate-500'
        },
        {
            key: 'active',
            label: 'Active Pipeline',
            value: requests.filter((request) => approvedPipelineStatuses.includes(request.status)).length,
            caption: 'Approved, scheduled, hired, or onboarded',
            icon: UserCheck,
            cardClassName: 'from-white via-emerald-50/70 to-green-100/90 ring-green-100',
            orbClassName: 'bg-emerald-200/50',
            iconWrapClassName: 'bg-white/85 text-emerald-600 ring-emerald-100',
            valueClassName: 'text-slate-900',
            captionClassName: 'text-slate-500'
        },
        {
            key: 'rejected',
            label: 'Rejected',
            value: requests.filter((request) => request.status === 'rejected').length,
            caption: 'Requests closed without placement',
            icon: X,
            cardClassName: 'from-white via-rose-50/70 to-red-100/90 ring-rose-100',
            orbClassName: 'bg-rose-200/50',
            iconWrapClassName: 'bg-white/85 text-rose-600 ring-rose-100',
            valueClassName: 'text-slate-900',
            captionClassName: 'text-slate-500'
        }
    ];

    return (
        <PageLayout
            sidebarComponent={Sidebar}
            sidebarProps={{
                sidebarOpen,
                setSidebarOpen,
                user,
                logout,
                notifications: []
            }}
            sidebarOpen={sidebarOpen}
            header={
                <div className="flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center">
                        <img
                            src="/logo_dex.png?v=2"
                            alt="DexCentral Logo"
                            className="h-9 w-9 sm:h-10 sm:w-10 rounded-2xl bg-white p-1 shadow-sm ring-1 ring-slate-200 mr-3"
                        />
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                                My Requests
                            </h1>
                            <p className="text-sm text-slate-500">
                                Track candidate progress, follow up faster, and manage every request from one place.
                            </p>
                        </div>
                    </div>
                    <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                            <Building className="h-4 w-4" />
                        </div>
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Client</p>
                            <p className="text-sm font-semibold text-slate-900">{user?.companyName || 'DexCentral Client'}</p>
                        </div>
                    </div>
                </div>
            }
        >
                        <div className="mb-4 overflow-hidden rounded-[28px] bg-gradient-to-r from-slate-950 via-sky-950 to-cyan-700 p-5 text-white shadow-[0_20px_60px_-25px_rgba(2,132,199,0.75)] sm:p-6">
                            <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                                <div className="max-w-2xl">
                                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-100">
                                        <MessageSquare className="h-3.5 w-3.5" />
                                        Client Request Center
                                    </div>
                                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                        A cleaner, faster view of every crew request
                                    </h2>
                                    <p className="mt-2 max-w-xl text-sm leading-6 text-sky-100/85 sm:text-base">
                                        Monitor request progress, review hiring activity, and act on important updates from one professional dashboard.
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 gap-3 sm:min-w-[320px]">
                                    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
                                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-100/80">Visible Requests</p>
                                        <p className="mt-1 text-2xl font-bold text-white">{total}</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
                                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-100/80">Crew In View</p>
                                        <p className="mt-1 text-2xl font-bold text-white">{groupedRequestRows.length}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            {statusSummaryCards.map((card) => {
                                const Icon = card.icon;
                                return (
                                    <Card
                                        key={card.key}
                                        className={`relative overflow-hidden rounded-3xl border-0 bg-gradient-to-br ${card.cardClassName} p-0 shadow-sm ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                                    >
                                        <div className={`absolute -right-4 -top-4 h-24 w-24 rounded-full ${card.orbClassName} blur-2xl`} />
                                        <div className="relative flex h-full items-start justify-between p-5">
                                            <div className="min-w-0">
                                                <p className="text-sm font-semibold text-slate-700">{card.label}</p>
                                                <p className={`mt-2 text-3xl font-bold tracking-tight ${card.valueClassName}`}>{card.value}</p>
                                                <p className={`mt-1 text-xs leading-5 ${card.captionClassName}`}>{card.caption}</p>
                                            </div>
                                            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ring-1 ${card.iconWrapClassName}`}>
                                                <Icon className="h-5 w-5" />
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>

                        {/* Filters */}
                        <Card className="mb-4 rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm" padding={false}>
                            <div className="p-4 sm:p-5">
                                <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold tracking-tight text-slate-900">Filter Requests</h3>
                                        <p className="text-sm text-slate-500">
                                            Narrow the view by status or search crew names to find requests quickly.
                                        </p>
                                    </div>
                                    <div className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                        <Search className="h-3.5 w-3.5" />
                                        {groupedRequestRows.length} results on this page
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                                    <div className="w-full lg:w-[240px]">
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
                                    <div className="relative flex-1">
                                        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="Search by crew name, rank, or request type..."
                                            value={filters.search}
                                            onChange={(e) => handleFilterChange('search', e.target.value)}
                                            className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Requests Table */}
                        <Card
                            className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
                            header={
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold tracking-tight text-slate-900">My Requests</h3>
                                        <p className="text-sm text-slate-500">
                                            Professional overview of every active and completed client request.
                                        </p>
                                    </div>
                                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                        <FileText className="h-3.5 w-3.5" />
                                        {total} total requests
                                    </div>
                                </div>
                            }
                        >
                            {loading ? (
                                <div className="flex justify-center py-8">
                                    <Loading message="Loading requests..." />
                                </div>
                            ) : (
                                <div className="overflow-hidden rounded-2xl border border-slate-100">
                                    <div className="max-h-[28rem] overflow-x-auto overflow-y-auto">
                                    <Table
                                        columns={requestTableColumns}
                                        data={groupedRequestRows}
                                        emptyMessage={
                                            <div className="flex flex-col items-center py-12 text-center">
                                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                                    <AlertCircle className="h-7 w-7" />
                                                </div>
                                                <p className="text-base font-semibold text-slate-900">No requests found</p>
                                                <p className="mt-1 max-w-sm text-sm text-slate-500">
                                                    Try adjusting your filters or search term to find the request you are looking for.
                                                </p>
                                            </div>
                                        }
                                        onSort={handleSort}
                                        sortColumn={sortColumn}
                                        sortDirection={sortDirection}
                                    />
                                    </div>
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

                {/* Request Detail Modal - Using ViewModal */}
                <ViewModal
                    isOpen={showDetailModal && !!selectedRequest}
                    onClose={() => {
                        setShowDetailModal(false);
                        setCrewDocuments(null); // Reset documents when modal closes
                        // Restore sidebar when modal closes
                        setSidebarOpen(true);
                    }}
                    title="Request Details"
                    size="xl"
                    footer={
                        selectedRequest && (
                            <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
                                <div className="flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-end">
                                {/* Schedule Interview - For approved_to_view status, but not if already Interview Request */}
                                {selectedRequest.status === 'approved_to_view' && selectedRequest.requestType !== 'Interview Request' && (
                                    <Button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            e.preventDefault();
                                            handleScheduleInterview(selectedRequest._id);
                                        }}
                                        variant="primary"
                                            className="w-full sm:w-auto"
                                    >
                                        <Calendar className="h-3 w-3 mr-1" />
                                            <span className="hidden sm:inline">Schedule Interview Request</span>
                                            <span className="sm:hidden">Schedule Interview</span>
                                    </Button>
                                )}

                                {/* Mark as Hired or Rejected - For interview_scheduled status */}
                                {selectedRequest.status === 'interview_scheduled' && (
                                    <>
                                        <Button
                                            onClick={() => handleMarkAsHired(selectedRequest._id)}
                                            variant="primary"
                                                className="w-full sm:w-auto"
                                        >
                                            <CheckCircle className="h-3 w-3 mr-1" />
                                            Mark as Hired
                                        </Button>
                                        <Button
                                            onClick={() => handleMarkAsRejected(selectedRequest._id)}
                                            variant="danger"
                                                className="w-full sm:w-auto"
                                        >
                                            <X className="h-3 w-3 mr-1" />
                                            Mark as Rejected
                                        </Button>
                                    </>
                                )}

                                {/* Upload Contract - For contract_requested status */}
                                {selectedRequest.status === 'contract_requested' && (
                                    <Button
                                        onClick={() => handleContractUpload(selectedRequest)}
                                        variant="primary"
                                            className="w-full sm:w-auto"
                                    >
                                        <Upload className="h-3 w-3 mr-1" />
                                        Upload Contract
                                    </Button>
                                )}

                                {/* Assign Vessel - Show ONLY when admin requests it */}
                                {selectedRequest.vesselAssignmentRequested && !selectedRequest.vesselAssigned && (
                                    <Button
                                        onClick={() => {
                                            setAssignVesselForm({
                                                vesselId: '',
                                                joiningDate: new Date().toISOString().split('T')[0],
                                                joiningPort: '',
                                                joiningLocation: ''
                                            });
                                            setShowAssignVesselModal(true);
                                        }}
                                        variant="primary"
                                            className="w-full sm:w-auto"
                                    >
                                        <Ship className="h-3 w-3 mr-1" />
                                        Assign Vessel
                                    </Button>
                                )}

                                {/* Download Ticket */}
                                {(() => {
                                    const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                    const clientId = selectedRequest.client?._id || selectedRequest.client;
                                    const flightRequest = flightRequestsMap[crewId] ||
                                        (clientId && Array.isArray(flightRequestsMap[`client_${clientId}`])
                                            ? flightRequestsMap[`client_${clientId}`][0]
                                            : null);
                                    const hasTicketFromRequest = !!(selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl);
                                    const hasTicketFromFlightRequest = !!(flightRequest && flightRequest.ticket && flightRequest.ticket.url);
                                    const mightHaveTicket = selectedRequest.status === 'onboarded' || selectedRequest.status === 'booked';
                                    const hasTicket = hasTicketFromRequest || hasTicketFromFlightRequest;
                                    const shouldTryToFindTicket = hasTicket || (mightHaveTicket && crewId);
                                    const isBookingProcess = flightRequest && flightRequest.status === 'booking_under_processing';
                                    const shouldShowTicket = shouldTryToFindTicket && !isBookingProcess;

                                    if (shouldShowTicket) {
                                        return (
                                            <Button
                                                onClick={async () => {
                                                    const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                                    const crewIdStr = crewId?.toString();
                                                    const forceDownload = async (url, filename) => {
                                                        try {
                                                            const token = localStorage.getItem('token');
                                                            const response = await fetch(url, {
                                                                method: 'GET',
                                                                headers: { 'Authorization': `Bearer ${token}` }
                                                            });
                                                            if (!response.ok) throw new Error(`Download failed: ${response.status}`);
                                                            const blob = await response.blob();
                                                            const blobUrl = window.URL.createObjectURL(blob);
                                                            const link = document.createElement('a');
                                                            link.href = blobUrl;
                                                            link.download = filename || 'ticket.pdf';
                                                            document.body.appendChild(link);
                                                            link.click();
                                                            document.body.removeChild(link);
                                                            window.URL.revokeObjectURL(blobUrl);
                                                            toast.success('Ticket downloaded successfully!');
                                                        } catch (error) {
                                                            console.error('[CLIENT REQUESTS] Download failed:', error);
                                                            toast.error('Failed to download ticket. Please try again.');
                                                        }
                                                    };
                                                    if (flightRequest && flightRequest._id) {
                                                        const token = localStorage.getItem('token');
                                                        const ticketUrl = `${getFullApiUrl(`/flight-requests/${flightRequest._id}/ticket`)}?token=${token}&download=true`;
                                                        await forceDownload(ticketUrl, flightRequest.ticket?.name || 'flight-ticket.pdf');
                                                        return;
                                                    }
                                                    if (selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl) {
                                                        const filename = selectedRequest.flightTicket.ticketNumber 
                                                            ? `ticket-${selectedRequest.flightTicket.ticketNumber}.pdf` 
                                                            : 'flight-ticket.pdf';
                                                        await forceDownload(selectedRequest.flightTicket.documentUrl, filename);
                                                        return;
                                                    }
                                                    toast.error('Ticket download is not available.');
                                                }}
                                                variant="primary"
                                                    className="w-full sm:w-auto"
                                            >
                                                <Download className="h-3 w-3 mr-1" />
                                                Download Ticket
                                            </Button>
                                        );
                                    }
                                    return null;
                                })()}
                                
                                {/* Close Button */}
                                <Button
                                    variant="secondary"
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        setCrewDocuments(null);
                                        setSidebarOpen(true);
                                    }}
                                        className="w-full sm:w-auto"
                                >
                                    Close
                                </Button>
                                </div>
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
                                    <div className="flex">
                                        <span className="font-medium text-gray-700 w-32">Phone:</span>
                                        <span className="text-gray-900">{selectedRequest.client?.phone || 'N/A'}</span>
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
                                        const requestContract = selectedRequest.contractDocument;
                                        const crewContract = selectedRequest.crew?.documents?.contract;
                                        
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
                                        
                                        return contract ? (
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                                        <span className="text-sm text-gray-700">
                                                            {contract.name || 'Contract Document'}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs text-gray-500">
                                                        {contract.uploadedAt
                                                            ? new Date(contract.uploadedAt).toLocaleDateString()
                                                            : 'N/A'}
                                                    </span>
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

                                    {/* Meeting Information */}
                                    {selectedRequest.interviewScheduled && selectedRequest.meetingLink && (
                                        <div className="p-2 sm:p-3 bg-purple-50 rounded-lg border border-purple-200">
                                            <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                                                <Calendar className="h-4 w-4 mr-2 text-purple-600 flex-shrink-0" />
                                                <span className="break-words">Interview Meeting Scheduled</span>
                                            </h5>
                                            <div className="space-y-2 text-xs sm:text-sm">
                                                <div className="flex flex-col sm:flex-row sm:items-start">
                                                    <span className="font-medium text-gray-700 w-20 sm:w-24 flex-shrink-0 mb-1 sm:mb-0">Platform:</span>
                                                    <span className="text-gray-900 break-words">{selectedRequest.meetingPlatform || 'N/A'}</span>
                                                </div>
                                                {selectedRequest.interviewDate && (
                                                    <div className="flex flex-col sm:flex-row sm:items-start">
                                                        <span className="font-medium text-gray-700 w-20 sm:w-24 flex-shrink-0 mb-1 sm:mb-0">Date:</span>
                                                        <span className="text-gray-900 break-words">{new Date(selectedRequest.interviewDate).toLocaleDateString()}</span>
                                                    </div>
                                                )}
                                                <div className="flex flex-col sm:flex-row sm:items-start">
                                                    <span className="font-medium text-gray-700 w-20 sm:w-24 flex-shrink-0 mb-1 sm:mb-0">Link:</span>
                                                    <a
                                                        href={selectedRequest.meetingLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:text-blue-800 underline break-all flex items-start sm:items-center"
                                                    >
                                                        <span className="break-all">{selectedRequest.meetingLink}</span>
                                                        <ExternalLink className="h-3 w-3 ml-1 flex-shrink-0 mt-0.5 sm:mt-0" />
                                                    </a>
                                                </div>
                                                {selectedRequest.meetingNotes && (
                                                    <div>
                                                        <span className="font-medium text-gray-700 block mb-1">Notes:</span>
                                                        <p className="text-gray-900 break-words">{selectedRequest.meetingNotes}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Flight Ticket Information */}
                                    {selectedRequest.flightTicket && selectedRequest.flightTicket.ticketNumber && (
                                        <div className="p-2 sm:p-3 bg-green-50 rounded-lg border border-green-200">
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-2">
                                                <h5 className="text-xs font-semibold text-gray-900 flex items-center">
                                                    <CheckCircle className="h-4 w-4 mr-2 text-green-600 flex-shrink-0" />
                                                    <span className="break-words">Flight Ticket Details</span>
                                                </h5>
                                                {selectedRequest.flightTicket.documentUrl ? (
                                                    <a
                                                        href={selectedRequest.flightTicket.documentUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center px-2 py-1 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700 transition-colors self-start sm:self-auto"
                                                        title="Download Flight Ticket"
                                                    >
                                                        <Download className="h-3 w-3 mr-1" />
                                                        Download Ticket
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-gray-500 italic self-start sm:self-auto">Ticket document not available</span>
                                                )}
                                            </div>
                                            <div className="space-y-2 text-xs sm:text-sm">
                                                <div className="flex flex-col sm:flex-row sm:items-start">
                                                    <span className="font-medium text-gray-700 w-24 sm:w-28 flex-shrink-0 mb-1 sm:mb-0">Ticket #:</span>
                                                    <span className="text-gray-900 break-words">{selectedRequest.flightTicket.ticketNumber}</span>
                                                </div>
                                                <div className="flex flex-col sm:flex-row sm:items-start">
                                                    <span className="font-medium text-gray-700 w-24 sm:w-28 flex-shrink-0 mb-1 sm:mb-0">Airline:</span>
                                                    <span className="text-gray-900 break-words">{selectedRequest.flightTicket.airline || 'N/A'}</span>
                                                </div>
                                                {selectedRequest.flightTicket.departureDate && (
                                                    <div className="flex flex-col sm:flex-row sm:items-start">
                                                        <span className="font-medium text-gray-700 w-24 sm:w-28 flex-shrink-0 mb-1 sm:mb-0">Departure:</span>
                                                        <span className="text-gray-900 break-words">
                                                            {new Date(selectedRequest.flightTicket.departureDate).toLocaleDateString()}
                                                            {selectedRequest.flightTicket.departureTime && ` at ${selectedRequest.flightTicket.departureTime}`}
                                                        </span>
                                                    </div>
                                                )}
                                                {selectedRequest.flightTicket.arrivalDate && (
                                                    <div className="flex flex-col sm:flex-row sm:items-start">
                                                        <span className="font-medium text-gray-700 w-24 sm:w-28 flex-shrink-0 mb-1 sm:mb-0">Arrival:</span>
                                                        <span className="text-gray-900 break-words">
                                                            {new Date(selectedRequest.flightTicket.arrivalDate).toLocaleDateString()}
                                                            {selectedRequest.flightTicket.arrivalTime && ` at ${selectedRequest.flightTicket.arrivalTime}`}
                                                        </span>
                                                    </div>
                                                )}
                                                {selectedRequest.flightTicket.departureAirport && (
                                                    <div className="flex flex-col sm:flex-row sm:items-start">
                                                        <span className="font-medium text-gray-700 w-24 sm:w-28 flex-shrink-0 mb-1 sm:mb-0">From:</span>
                                                        <span className="text-gray-900 break-words">{selectedRequest.flightTicket.departureAirport}</span>
                                                    </div>
                                                )}
                                                {selectedRequest.flightTicket.arrivalAirport && (
                                                    <div className="flex flex-col sm:flex-row sm:items-start">
                                                        <span className="font-medium text-gray-700 w-24 sm:w-28 flex-shrink-0 mb-1 sm:mb-0">To:</span>
                                                        <span className="text-gray-900 break-words">{selectedRequest.flightTicket.arrivalAirport}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Crew Documents Section - Show for all requests, but disable buttons until approved */}
                                    {selectedRequest.crew?._id && (
                                        <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                                            <h5 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 flex flex-wrap items-center gap-1">
                                                <FileText className="h-4 w-4 mr-2 text-blue-600 flex-shrink-0" />
                                                <span className="break-words">Available Documents</span>
                                                {(() => {
                                                    const approvedStatuses = ['approved_to_view', 'interview_scheduled', 'hired', 'contract_requested', 'contract_uploaded', 'onboarded'];
                                                    const isApproved = approvedStatuses.includes(selectedRequest.status);
                                                    return !isApproved && (
                                                        <span className="text-xs text-orange-600 font-normal break-words">
                                                            (CV only until admin approval)
                                                        </span>
                                                    );
                                                })()}
                                            </h5>
                                            {loadingDocuments ? (
                                                <div className="flex justify-center py-4">
                                                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                                </div>
                                            ) : crewDocuments && Object.keys(crewDocuments).length > 0 ? (
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                                                    {Object.entries(crewDocuments)
                                                        .filter(([docType, doc]) => {
                                                            // Only show documents that actually exist and have data
                                                            return doc && (doc.data || doc.url || doc.name);
                                                        })
                                                        .map(([docType, doc]) => {
                                                            // Document type labels
                                                            const docLabels = {
                                                                cv: 'CV',
                                                                passport: 'Passport',
                                                                stcw: 'STCW',
                                                                coc: 'COC',
                                                                seamanBook: 'Seaman Book',
                                                                visa: 'Visa',
                                                                photo: 'Photo',
                                                                cdc: 'CDC',
                                                                aramcoApproveLetter: 'Aramco Approve Letter',
                                                                lastAppraisals: 'Last Appraisals',
                                                                additionalVisas: 'Additional Visas',
                                                                adnocApproveLetter: 'ADNOC Approve Letter',
                                                                marlinsScoreCard: 'Marlins Score Card',
                                                                nebosh: 'NEBOSH',
                                                                poshSafety: 'POSH Safety'
                                                            };

                                                            const label = docLabels[docType] || docType.replace(/([A-Z])/g, ' $1').trim();
                                                            const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                                            
                                                            // CV is always enabled, other documents only when approved
                                                            // Once approved, documents should remain viewable for all subsequent statuses
                                                            const approvedStatuses = ['approved_to_view', 'interview_scheduled', 'hired', 'contract_requested', 'contract_uploaded', 'onboarded'];
                                                            const isApproved = approvedStatuses.includes(selectedRequest.status);
                                                            const isCV = docType === 'cv';
                                                            const isEnabled = isCV || isApproved;

                                                            return (
                                                                <div
                                                                    key={docType}
                                                                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 bg-white rounded border transition-colors gap-2 ${
                                                                        isEnabled 
                                                                            ? 'border-gray-200 hover:border-blue-300' 
                                                                            : 'border-gray-200 opacity-60'
                                                                    }`}
                                                                >
                                                                    <div className="flex items-center gap-2 min-w-0 flex-1">
                                                                        <FileText className={`h-4 w-4 flex-shrink-0 ${isEnabled ? 'text-gray-500' : 'text-gray-300'}`} />
                                                                        <span className={`text-xs sm:text-sm font-medium truncate ${isEnabled ? 'text-gray-700' : 'text-gray-400'}`}>
                                                                            {label}
                                                                        </span>
                                                                        {!isEnabled && (
                                                                            <span className="text-xs text-orange-500 ml-1 flex-shrink-0">(Locked)</span>
                                                                        )}
                                                                    </div>
                                                                    <button
                                                                        onClick={() => {
                                                                            if (isEnabled) {
                                                                                handleViewCertificate(crewId, docType);
                                                                            } else {
                                                                                toast.error('This document is only available after admin approval. Please wait for admin to approve your request.');
                                                                            }
                                                                        }}
                                                                        disabled={!isEnabled}
                                                                        className={`px-3 py-1.5 text-xs font-medium rounded flex items-center justify-center gap-1 transition-colors w-full sm:w-auto flex-shrink-0 ${
                                                                            isEnabled
                                                                                ? 'text-white bg-blue-600 hover:bg-blue-700 cursor-pointer'
                                                                                : 'text-gray-400 bg-gray-300 cursor-not-allowed'
                                                                        }`}
                                                                        title={isEnabled ? `View ${label}` : 'Document locked - waiting for admin approval'}
                                                                    >
                                                                        <Eye className="h-3 w-3" />
                                                                        View
                                                                    </button>
                                                                </div>
                                                            );
                                                        })}
                                                </div>
                                            ) : (
                                                <div className="text-center py-4 text-sm text-gray-500">
                                                    No documents available for this crew member.
                                                </div>
                                            )}
                                        </div>
                                    )}
                        </div>
                    )}
                </ViewModal>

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
                                            <Dropdown
                                                value={assignVesselForm.vesselId}
                                                onChange={(value) => setAssignVesselForm({ ...assignVesselForm, vesselId: value })}
                                                placeholder="Select a vessel"
                                                options={[
                                                    { label: 'Select a vessel', value: '' },
                                                    ...vessels.map((vessel) => ({
                                                        label: `${vessel.name}${vessel.vesselId ? ` (${vessel.vesselId})` : ''}`,
                                                        value: vessel._id
                                                    }))
                                                ]}
                                                className="w-full"
                                                required
                                            />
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

                    {/* Document Viewing Modal - Same as ClientPortal */}
                    {showDocumentModal && (
                        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center" onClick={() => {
                            if (documentUrl && documentUrl.startsWith('blob:')) {
                                window.URL.revokeObjectURL(documentUrl);
                            }
                            setShowDocumentModal(false);
                            setDocumentUrl('');
                            setDocumentContentType('');
                            setCurrentCrewId(null);
                            setShowDetailModal(true); // Reopen Request Details modal
                        }}>
                            <div className="bg-white rounded-xl shadow-2xl w-[95%] h-[90%] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                                {/* Header */}
                                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <FileText className="h-5 w-5" />
                                        <h3 className="text-base font-bold capitalize">{documentType} Document - View Only</h3>
                                    </div>
                                    <button
                                        onClick={() => {
                                            // Clean up blob URL when closing modal
                                            if (documentUrl && documentUrl.startsWith('blob:')) {
                                                window.URL.revokeObjectURL(documentUrl);
                                            }
                                            setShowDocumentModal(false);
                                            setDocumentUrl('');
                                            setDocumentContentType('');
                                            setCurrentCrewId(null);
                                            setShowDetailModal(true); // Reopen Request Details modal
                                        }}
                                        className="text-white hover:text-red-200 transition-colors p-1 rounded-lg hover:bg-white hover:bg-opacity-20"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                {/* View Only Notice */}
                                <div className="border-b border-yellow-200 px-4 py-2 flex items-center justify-between">
                                    <div className="flex items-center space-x-2 text-xs text-yellow-800">
                                        <AlertCircle className="h-4 w-4" />
                                        <span className="font-medium">View Only - Documents are watermarked for security</span>
                                    </div>
                                </div>

                                {/* Document Viewer - Handle both PDF and Images */}
                                <div className="flex-1 bg-gray-100 p-4 overflow-hidden">
                                    <div className="bg-white rounded-lg shadow-lg h-full overflow-hidden border border-gray-300 flex items-center justify-center relative">
                                        {documentLoading && !documentError && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 z-10">
                                                <div className="text-center">
                                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                                    <p className="text-gray-600">Loading document...</p>
                                                </div>
                                            </div>
                                        )}

                                        {documentError ? (
                                            <div className="text-center p-8">
                                                <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                                                <p className="text-lg font-semibold text-gray-900 mb-2">Error Loading Document</p>
                                                <p className="text-sm text-gray-600 mb-4">
                                                    Unable to load the document. Please try again or contact admin.
                                                </p>
                                                <button
                                                    onClick={() => {
                                                        setDocumentError(false);
                                                        setDocumentLoading(true);
                                                        // Reload by resetting URL
                                                        const currentUrl = documentUrl;
                                                        setDocumentUrl('');
                                                        setTimeout(() => setDocumentUrl(currentUrl), 100);
                                                    }}
                                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                                >
                                                    Retry
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                {/* Check if document is an image */}
                                                {documentType === 'photo' || documentUrl.toLowerCase().match(/\.(jpg|jpeg|png|gif)$/i) ? (
                                                    <div className="w-full h-full flex items-center justify-center p-4">
                                                        <img
                                                            src={documentUrl}
                                                            alt={`${documentType} document`}
                                                            className="max-w-full max-h-full object-contain"
                                                            onLoad={() => {
                                                                setDocumentLoading(false);
                                                                setDocumentError(false);
                                                            }}
                                                            onError={(e) => {
                                                                console.error('Image load error:', e);
                                                                setDocumentLoading(false);
                                                                setDocumentError(true);
                                                            }}
                                                        />
                                                    </div>
                                                ) : (
                                                    // Check if document is a Word document (.doc, .docx)
                                                    (() => {
                                                        // Detect Word documents by checking content type
                                                        const isWordDoc = documentContentType?.includes('msword') || 
                                                                          documentContentType?.includes('wordprocessingml') ||
                                                                          documentContentType?.includes('application/vnd.openxmlformats-officedocument.wordprocessingml.document') ||
                                                                          documentUrl.toLowerCase().match(/\.(doc|docx)$/i);
                                                        
                                                        if (isWordDoc) {
                                                            // For Word documents, use Microsoft Office Online Viewer for viewing
                                                            const token = localStorage.getItem('token');
                                                            const endpoint = documentType === 'cv'
                                                                ? `/client/crew/${currentCrewId}/cv`
                                                                : `/client/crew/${currentCrewId}/certificate/${documentType}`;
                                                            
                                                            const backendUrl = getFullApiUrl(endpoint);
                                                            const isLocalhost = window.location.origin.includes('localhost');
                                                            
                                                            // Create viewing URL with token for Office Online Viewer
                                                            let viewerUrl = '';
                                                            if (!isLocalhost) {
                                                                // Production: Use Microsoft Office Online Viewer
                                                                const fullUrl = `${window.location.origin}${backendUrl}${token ? `?token=${encodeURIComponent(token)}` : ''}`;
                                                                viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fullUrl)}`;
                                                            } else {
                                                                // Localhost: Use blob URL directly (browser may handle it)
                                                                viewerUrl = documentUrl;
                                                            }
                                                            
                                                            return (
                                                                <div className="w-full h-full relative">
                                                                    {!isLocalhost ? (
                                                                        // Production: Use Office Online Viewer
                                                                        <iframe
                                                                            key={viewerUrl}
                                                                            src={viewerUrl}
                                                                            className="w-full h-full border-none"
                                                                            style={{ minHeight: '600px' }}
                                                                            title={`${documentType} document viewer`}
                                                                            onLoad={() => {
                                                                                console.log('[WORD VIEWER] Office Online Viewer loaded successfully');
                                                                                setDocumentLoading(false);
                                                                                setDocumentError(false);
                                                                            }}
                                                                            onError={() => {
                                                                                console.error('[WORD VIEWER] Office Online Viewer load error');
                                                                                setDocumentLoading(false);
                                                                                setDocumentError(true);
                                                                            }}
                                                                        />
                                                                    ) : (
                                                                        // Localhost: Try blob URL directly
                                                                        <iframe
                                                                            key={viewerUrl}
                                                                            src={viewerUrl}
                                                                            className="w-full h-full border-none"
                                                                            style={{ minHeight: '600px' }}
                                                                            title={`${documentType} document viewer`}
                                                                            onLoad={() => {
                                                                                console.log('[WORD VIEWER] Blob URL loaded');
                                                                                setDocumentLoading(false);
                                                                                setDocumentError(false);
                                                                            }}
                                                                            onError={() => {
                                                                                console.error('[WORD VIEWER] Blob URL load error');
                                                                                setDocumentLoading(false);
                                                                                setDocumentError(true);
                                                                            }}
                                                                        />
                                                                    )}
                                                                    {/* Fallback: If viewer fails */}
                                                                    {documentError && (
                                                                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white p-8 z-20">
                                                                            <FileText className="h-16 w-16 text-blue-600 mb-4" />
                                                                            <p className="text-lg font-semibold text-gray-900 mb-2">Word Document Viewing</p>
                                                                            <p className="text-sm text-gray-600 mb-4 text-center max-w-md">
                                                                                {isLocalhost 
                                                                                    ? 'Word documents cannot be displayed directly in the browser on localhost. Please try opening it in a new window.'
                                                                                    : 'The Word document could not be displayed in the viewer. Please try opening it in a new window.'}
                                                                            </p>
                                                                            <button
                                                                                onClick={() => {
                                                                                    const newWindow = window.open(viewerUrl, '_blank');
                                                                                    if (!newWindow) {
                                                                                        toast.error('Please allow popups to view document');
                                                                                    } else {
                                                                                        toast.success('Opening document in new window...');
                                                                                    }
                                                                                }}
                                                                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                                                            >
                                                                                Open in New Window
                                                                            </button>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            );
                                                        }
                                                        
                                                        // For PDFs and other documents, use iframe
                                                        return (
                                                            <div className="w-full h-full relative">
                                                                <iframe
                                                                    key={documentUrl}
                                                                    src={documentUrl}
                                                                    className="w-full h-full border-none"
                                                                    style={{ minHeight: '600px' }}
                                                                    title={`${documentType} document viewer`}
                                                                    onLoad={() => {
                                                                        console.log('[DOCUMENT VIEWER] Iframe loaded successfully');
                                                                        setDocumentLoading(false);
                                                                        setDocumentError(false);
                                                                    }}
                                                                    onError={() => {
                                                                        console.error('[DOCUMENT VIEWER] Iframe load error');
                                                                        setDocumentLoading(false);
                                                                        setDocumentError(true);
                                                                    }}
                                                                />
                                                                {/* Fallback: If iframe fails, show option to open in new window */}
                                                                {documentError && (
                                                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white p-8 z-20">
                                                                        <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
                                                                        <p className="text-lg font-semibold text-gray-900 mb-2">Failed to Load Document</p>
                                                                        <p className="text-sm text-gray-600 mb-4 text-center">
                                                                            The document could not be displayed in the viewer. Click below to open it in a new window.
                                                                        </p>
                                                                        <button
                                                                            onClick={() => {
                                                                                const newWindow = window.open(documentUrl, '_blank');
                                                                                if (!newWindow) {
                                                                                    toast.error('Please allow popups to view document');
                                                                                } else {
                                                                                    toast.success('Opening document in new window...');
                                                                                }
                                                                            }}
                                                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                                                        >
                                                                            Open Document in New Window
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        );
                                                    })()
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
                                            <span>Watermarked</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <AlertCircle className="h-3 w-3 text-purple-600" />
                                            <span>View Only - No Download</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            // Clean up blob URL when closing modal
                                            if (documentUrl && documentUrl.startsWith('blob:')) {
                                                window.URL.revokeObjectURL(documentUrl);
                                            }
                                            setShowDocumentModal(false);
                                            setDocumentUrl('');
                                            setDocumentContentType('');
                                            setCurrentCrewId(null);
                                            setShowDetailModal(true); // Reopen Request Details modal
                                        }}
                                        className="px-3 py-1.5 bg-gray-600 text-white text-xs rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        Close Viewer
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
        </PageLayout>
    );
};

const ClientRequests = () => {
    try {
        return <ClientRequestsContent />;
    } catch (error) {
        console.error('Error rendering ClientRequests:', error);
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-2">Error Loading Page</h1>
                    <p className="text-gray-600">{error.message}</p>
                </div>
            </div>
        );
    }
};

export default ClientRequests;

