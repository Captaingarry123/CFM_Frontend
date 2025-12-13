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
    UserCheck,
    X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ClientSidebar from '../components/ClientSidebar';
import '../components/PageLayout.css';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api, getFullApiUrl } from '../utils/api';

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
            setShowDocumentModal(true);
            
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
            // Fetch requests asynchronously without blocking
            setTimeout(() => fetchRequests(), 0);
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
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Tracking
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
                                                <td colSpan="5" className="px-6 py-12 text-center">
                                                    <div className="flex justify-center">
                                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : !requests || requests.length === 0 ? (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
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
                                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                                            <div className="flex items-center justify-center">
                                                                {getTrackingIcon(allStatuses)}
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
                                                                            {/* Create Flight Request - Only show if contract uploaded AND vessel NOT assigned AND no flight request exists AND vessel NOT requested */}
                                                                            {(() => {
                                                                                const crewId = request.crew?._id || request.crew;
                                                                                const flightRequest = flightRequestsMap[crewId];
                                                                                // Show flight icon only if:
                                                                                // 1. Status is contract_uploaded
                                                                                // 2. Vessel is NOT assigned yet
                                                                                // 3. Vessel assignment is NOT requested (admin hasn't requested yet)
                                                                                // 4. No flight request exists
                                                                                if (request.status === 'contract_uploaded' && !request.vesselAssigned && !request.vesselAssignmentRequested && !flightRequest) {
                                                                                    return (
                                                                                        <button
                                                                                            onClick={() => navigate(`/client/flight-request?crewId=${request.crew._id}&crewName=${encodeURIComponent(request.crew.fullName)}`)}
                                                                                            className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50"
                                                                                            title="Create Flight Request"
                                                                                        >
                                                                                            <Plane className="h-4 w-4" />
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                                return null;
                                                                            })()}
                                                                            {/* Assign Vessel - Show when admin requests OR when contract_uploaded/onboarded and vessel not assigned */}
                                                                            {((request.vesselAssignmentRequested && !request.vesselAssigned) || 
                                                                              ((request.status === 'contract_uploaded' || request.status === 'onboarded') && !request.vesselAssigned)) && (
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
                                                                                    title={request.vesselAssignmentRequested ? "Admin requested: Assign Vessel" : "Assign Vessel"}
                                                                                >
                                                                                    <Ship className="h-4 w-4" />
                                                                                </button>
                                                                            )}

                                                                            {/* Download Ticket - Show when ticket exists (after admin uploads ticket) - LAST STEP */}
                                                                            {(() => {
                                                                                const crewId = request.crew?._id || request.crew;
                                                                                const crewIdStr = crewId?.toString();
                                                                                const clientId = request.client?._id || request.client;
                                                                                
                                                                                // Log flightRequestsMap for debugging
                                                                                console.log('[CLIENT REQUESTS] Checking flightRequestsMap:', {
                                                                                                    mapSize: Object.keys(flightRequestsMap).length,
                                                                                                    mapKeys: Object.keys(flightRequestsMap),
                                                                                                    crewId,
                                                                                                    crewIdStr,
                                                                                                    clientId
                                                                                                });
                                                                                
                                                                                // Try to find flight request by crewId (exact match or string match)
                                                                                let flightRequest = flightRequestsMap[crewId] || flightRequestsMap[crewIdStr];
                                                                                                
                                                                                                // Also try with crewId as string in different formats
                                                                                                if (!flightRequest && crewId) {
                                                                                                    const crewIdVariations = [
                                                                                                        crewId.toString(),
                                                                                                        crewIdStr,
                                                                                                        crewId?._id?.toString(),
                                                                                                        crewId?.toString?.()
                                                                                                    ].filter(Boolean);
                                                                                                    
                                                                                                    for (const variation of crewIdVariations) {
                                                                                                        if (flightRequestsMap[variation]) {
                                                                                                            flightRequest = flightRequestsMap[variation];
                                                                                                            console.log('[CLIENT REQUESTS] Found flight request using crewId variation:', variation);
                                                                                                            break;
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                
                                                                                // If not found, try to find by clientId
                                                                                                if (!flightRequest && clientId) {
                                                                                                    const clientIdStr = clientId.toString();
                                                                                                    const clientKey = `client_${clientIdStr}`;
                                                                                                    if (Array.isArray(flightRequestsMap[clientKey])) {
                                                                                                        flightRequest = flightRequestsMap[clientKey][0];
                                                                                                        console.log('[CLIENT REQUESTS] Found flight request using clientKey:', clientKey);
                                                                                                    }
                                                                                                }
                                                                                
                                                                                                // If still not found, search all flight requests for matching crewId
                                                                                                if (!flightRequest && crewIdStr) {
                                                                                                    const allFlightRequests = Object.values(flightRequestsMap).filter(req => 
                                                                                                        req && typeof req === 'object' && req.crewId && 
                                                                                                        (req.crewId.toString() === crewIdStr || 
                                                                                                         req.crewId.toString() === crewId?.toString() ||
                                                                                                         (req.crewId._id && req.crewId._id.toString() === crewIdStr))
                                                                                                    );
                                                                                                    if (allFlightRequests.length > 0) {
                                                                                                        flightRequest = allFlightRequests[0];
                                                                                                        console.log('[CLIENT REQUESTS] Found flight request by searching all:', flightRequest._id);
                                                                                                    }
                                                                                                }

                                                                                // Check if ticket exists in multiple ways
                                                                                // 1. From ClientRequest.flightTicket.documentUrl (when admin marks as onboarded)
                                                                                const hasTicketFromRequest = !!(request.flightTicket && request.flightTicket.documentUrl);
                                                                                // 2. From CrewFlightRequest.ticket.url (when admin uploads ticket to flight request)
                                                                                const hasTicketFromFlightRequest = !!(flightRequest && flightRequest.ticket && flightRequest.ticket.url);
                                                                                // 3. Check if request status suggests ticket might be available (onboarded/booked)
                                                                                // This helps when flightRequest is not in map yet but ticket exists
                                                                                const mightHaveTicket = request.status === 'onboarded' || request.status === 'booked';
                                                                                
                                                                                // Ticket exists if we have an actual URL to download from
                                                                                // OR if status suggests ticket might be available (we'll try to fetch it on click)
                                                                                const hasTicket = hasTicketFromRequest || hasTicketFromFlightRequest;
                                                                                const shouldTryToFindTicket = hasTicket || (mightHaveTicket && crewId);
                                                                                
                                                                                const isBookingProcess = flightRequest && flightRequest.status === 'booking_under_processing';
                                                                                
                                                                                // Show download button if we have ticket URL OR if status suggests ticket might exist
                                                                                // The download logic will try to fetch flight request if not in map
                                                                                const shouldShowTicket = shouldTryToFindTicket && !isBookingProcess;

                                                                                // Debug logging - log full object to see all values
                                                                                const debugInfo = {
                                                                                    requestId: request._id,
                                                                                    crewName: request.crew?.fullName || 'N/A',
                                                                                    crewId: crewId?.toString(),
                                                                                    crewIdStr,
                                                                                    clientId: clientId?.toString(),
                                                                                    hasTicket,
                                                                                    hasTicketFromRequest,
                                                                                    hasTicketFromFlightRequest,
                                                                                    flightRequestExists: !!flightRequest,
                                                                                    flightRequestStatus: flightRequest?.status,
                                                                                    flightRequestTicketUrl: flightRequest?.ticket?.url,
                                                                                    requestFlightTicket: JSON.stringify(request.flightTicket || null),
                                                                                    requestFlightTicketUrl: request.flightTicket?.documentUrl,
                                                                                    requestStatus: request.status,
                                                                                    vesselAssigned: request.vesselAssigned,
                                                                                    isBookingProcess,
                                                                                    shouldShowTicket,
                                                                                    flightRequestsMapSize: Object.keys(flightRequestsMap).length
                                                                                };
                                                                                
                                                                                // Always log for onboarded requests to debug
                                                                                if (request.status === 'onboarded' || request.flightTicket || flightRequest || hasTicket || shouldShowTicket) {
                                                                                    console.log('[CLIENT REQUESTS] Ticket check for request:', debugInfo);
                                                                                    console.log('[CLIENT REQUESTS] shouldShowTicket result:', shouldShowTicket);
                                                                                    // Also log the full request.flightTicket object
                                                                                    if (request.flightTicket) {
                                                                                        console.log('[CLIENT REQUESTS] Full flightTicket object:', JSON.parse(JSON.stringify(request.flightTicket)));
                                                                                    }
                                                                                    if (!shouldShowTicket && request.status === 'onboarded') {
                                                                                        console.warn('[CLIENT REQUESTS] Onboarded request but button not showing!', {
                                                                                            hasTicket,
                                                                                            isBookingProcess,
                                                                                            requestStatus: request.status
                                                                                        });
                                                                                    }
                                                                                }

                                                                                if (shouldShowTicket) {
                                                                                    return (
                                                                                        <button
                                                                                            onClick={async (e) => {
                                                                                                e.stopPropagation();
                                                                                                if (isBookingProcess) {
                                                                                                    toast('Ticket download is disabled while booking is under processing.', { icon: 'ℹ️' });
                                                                                                    return;
                                                                                                }

                                                                                                console.log('[CLIENT REQUESTS] Download ticket clicked:', {
                                                                                                    requestId: request._id,
                                                                                                    crewId,
                                                                                                    crewIdStr,
                                                                                                    flightRequestExists: !!flightRequest,
                                                                                                    flightRequestId: flightRequest?._id,
                                                                                                    flightRequestTicketUrl: flightRequest?.ticket?.url,
                                                                                                    flightRequestTicketName: flightRequest?.ticket?.name,
                                                                                                    requestFlightTicket: request.flightTicket,
                                                                                                    requestFlightTicketUrl: request.flightTicket?.documentUrl,
                                                                                                    requestFlightTicketNumber: request.flightTicket?.ticketNumber,
                                                                                                    requestStatus: request.status
                                                                                                });

                                                                                                // Helper function to force download
                                                                                                const forceDownload = async (url, filename) => {
                                                                                                    try {
                                                                                                        const token = localStorage.getItem('token');
                                                                                                        
                                                                                                        // Always use fetch with blob for reliable download
                                                                                                        const response = await fetch(url, {
                                                                                                            method: 'GET',
                                                                                                            headers: {
                                                                                                                'Authorization': `Bearer ${token}`
                                                                                                            }
                                                                                                        });
                                                                                                        
                                                                                                        if (!response.ok) {
                                                                                                            throw new Error(`Download failed: ${response.status} ${response.statusText}`);
                                                                                                        }
                                                                                                        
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
                                                                                                        // Fallback: try opening in new tab
                                                                                                        try {
                                                                                                            window.open(url, '_blank');
                                                                                                        } catch (openError) {
                                                                                                            console.error('[CLIENT REQUESTS] Failed to open ticket:', openError);
                                                                                                        }
                                                                                                    }
                                                                                                };

                                                                                                // Strategy 1: Try flight request ticket first (from CrewFlightRequest map)
                                                                                                if (flightRequest && flightRequest._id) {
                                                                                                    const token = localStorage.getItem('token');
                                                                                                    const ticketUrl = `${getFullApiUrl(`/flight-requests/${flightRequest._id}/ticket`)}?token=${token}&download=true`;
                                                                                                    const filename = flightRequest.ticket?.name || 'flight-ticket.pdf';
                                                                                                    console.log('[CLIENT REQUESTS] Strategy 1: Downloading from flightRequest map, URL:', ticketUrl);
                                                                                                    await forceDownload(ticketUrl, filename);
                                                                                                    return;
                                                                                                }
                                                                                                console.log('[CLIENT REQUESTS] Strategy 1 failed: No flightRequest in map');

                                                                                                // Strategy 2: Try request.flightTicket.documentUrl (from ClientRequest)
                                                                                                if (request.flightTicket && request.flightTicket.documentUrl) {
                                                                                                    const filename = request.flightTicket.ticketNumber 
                                                                                                        ? `ticket-${request.flightTicket.ticketNumber}.pdf` 
                                                                                                        : 'flight-ticket.pdf';
                                                                                                    console.log('[CLIENT REQUESTS] Strategy 2: Downloading from request.flightTicket.documentUrl:', request.flightTicket.documentUrl);
                                                                                                    await forceDownload(request.flightTicket.documentUrl, filename);
                                                                                                    return;
                                                                                                }
                                                                                                console.log('[CLIENT REQUESTS] Strategy 2 failed: No documentUrl in request.flightTicket');

                                                                                                // Strategy 3: Fetch all flight requests and find by crewId
                                                                                                if (crewId) {
                                                                                                    try {
                                                                                                        console.log('[CLIENT REQUESTS] Strategy 3: Fetching all flight requests for crewId:', crewId);
                                                                                                        const flightResponse = await api.get(`/flight-requests/my-requests?limit=1000`);
                                                                                                        const flightRequests = flightResponse.data.requests || [];
                                                                                                        console.log('[CLIENT REQUESTS] Found', flightRequests.length, 'flight requests');
                                                                                                        
                                                                                                        // Log all flight requests for debugging
                                                                                                        console.log('[CLIENT REQUESTS] Flight requests details:', flightRequests.map(fr => ({
                                                                                                            id: fr._id,
                                                                                                            crewId: fr.crewId?.toString(),
                                                                                                            crewName: fr.crewName,
                                                                                                            hasTicket: !!(fr.ticket && fr.ticket.url),
                                                                                                            ticketUrl: fr.ticket?.url,
                                                                                                            status: fr.status
                                                                                                        })));
                                                                                                        
                                                                                                        // Try multiple matching strategies
                                                                                                        // Strategy 3a: Match by crewId (exact match)
                                                                                                        let foundFlightRequest = flightRequests.find(fr => {
                                                                                                            const frCrewId = fr.crewId?.toString();
                                                                                                            const match = frCrewId && (frCrewId === crewId.toString() || frCrewId === crewIdStr);
                                                                                                            if (match) {
                                                                                                                console.log('[CLIENT REQUESTS] Strategy 3a: Found match by crewId:', fr._id, 'crewId:', frCrewId);
                                                                                                            }
                                                                                                            return match && fr.ticket && fr.ticket.url; // Only match if ticket exists
                                                                                                        });
                                                                                                        
                                                                                                        // Strategy 3b: Match by crewName (if crewId doesn't match)
                                                                                                        if (!foundFlightRequest && request.crew?.fullName) {
                                                                                                            foundFlightRequest = flightRequests.find(fr => {
                                                                                                                const nameMatch = fr.crewName && fr.crewName.toLowerCase().trim() === request.crew.fullName.toLowerCase().trim();
                                                                                                                if (nameMatch) {
                                                                                                                    console.log('[CLIENT REQUESTS] Strategy 3b: Found match by crewName:', fr._id, 'crewName:', fr.crewName);
                                                                                                                }
                                                                                                                return nameMatch && fr.ticket && fr.ticket.url; // Only match if ticket exists
                                                                                                            });
                                                                                                        }
                                                                                                        
                                                                                                        // Strategy 3c: Try matching any flight request with ticket for this client
                                                                                                        if (!foundFlightRequest) {
                                                                                                            // Find any flight request with ticket that belongs to this client
                                                                                                            foundFlightRequest = flightRequests.find(fr => {
                                                                                                                const hasTicket = fr.ticket && fr.ticket.url;
                                                                                                                const belongsToClient = fr.requestedBy && fr.requestedByModel === 'Client' && 
                                                                                                                    fr.requestedBy.toString() === clientId?.toString();
                                                                                                                if (hasTicket && belongsToClient) {
                                                                                                                    console.log('[CLIENT REQUESTS] Strategy 3c: Found match by client:', fr._id);
                                                                                                                }
                                                                                                                return hasTicket && belongsToClient;
                                                                                                            });
                                                                                                        }
                                                                                                        
                                                                                                        if (foundFlightRequest && foundFlightRequest._id) {
                                                                                                            const token = localStorage.getItem('token');
                                                                                                            const ticketUrl = `${getFullApiUrl(`/flight-requests/${foundFlightRequest._id}/ticket`)}?token=${token}&download=true`;
                                                                                                            const filename = foundFlightRequest.ticket?.name || 
                                                                                                                (request.flightTicket?.ticketNumber ? `ticket-${request.flightTicket.ticketNumber}.pdf` : 'flight-ticket.pdf');
                                                                                                            console.log('[CLIENT REQUESTS] Strategy 3: Downloading from fetched flight request, URL:', ticketUrl);
                                                                                                            await forceDownload(ticketUrl, filename);
                                                                                                            return;
                                                                                                        }
                                                                                                        console.log('[CLIENT REQUESTS] Strategy 3 failed: No matching flight request found for crewId:', crewId, 'crewName:', request.crew?.fullName);
                                                                                                    } catch (fetchError) {
                                                                                                        console.error('[CLIENT REQUESTS] Strategy 3 error:', fetchError);
                                                                                                    }
                                                                                                } else {
                                                                                                    console.log('[CLIENT REQUESTS] Strategy 3 skipped: No crewId');
                                                                                                }

                                                                                                // If no ticket found after all attempts, show detailed error
                                                                                                console.warn('[CLIENT REQUESTS] All download strategies failed. Summary:', {
                                                                                                    requestId: request._id,
                                                                                                    crewId,
                                                                                                    hasFlightRequest: !!flightRequest,
                                                                                                    hasFlightTicket: !!request.flightTicket,
                                                                                                    hasDocumentUrl: !!request.flightTicket?.documentUrl,
                                                                                                    requestStatus: request.status
                                                                                                });
                                                                                                toast.error('Ticket download is not available. Please contact admin if ticket should be available.');
                                                                                                // Still open details modal for user to see ticket information
                                                                                                handleViewDetails(request._id);
                                                                                            }}
                                                                                            disabled={isBookingProcess}
                                                                                            className={`p-1 rounded transition-colors ${isBookingProcess
                                                                                                    ? 'text-gray-400 cursor-not-allowed opacity-50'
                                                                                                    : 'text-green-600 hover:text-green-900 hover:bg-green-50'
                                                                                                }`}
                                                                                            title={isBookingProcess
                                                                                                ? "Ticket download disabled - Booking under process"
                                                                                                : "Download Ticket"}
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
                                                setCrewDocuments(null); // Reset documents when modal closes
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

                                    {/* Crew Documents Section - Show for all requests, but disable buttons until approved */}
                                    {selectedRequest.crew?._id && (
                                        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                            <h5 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                                                <FileText className="h-4 w-4 mr-2 text-blue-600" />
                                                Available Documents
                                                {selectedRequest.status !== 'approved_to_view' && (
                                                    <span className="ml-2 text-xs text-orange-600 font-normal">
                                                        (CV only until admin approval)
                                                    </span>
                                                )}
                                            </h5>
                                            {loadingDocuments ? (
                                                <div className="flex justify-center py-4">
                                                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                                </div>
                                            ) : crewDocuments && Object.keys(crewDocuments).length > 0 ? (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                                                            const isApproved = selectedRequest.status === 'approved_to_view';
                                                            const isCV = docType === 'cv';
                                                            const isEnabled = isCV || isApproved;

                                                            return (
                                                                <div
                                                                    key={docType}
                                                                    className={`flex items-center justify-between p-2 bg-white rounded border transition-colors ${
                                                                        isEnabled 
                                                                            ? 'border-gray-200 hover:border-blue-300' 
                                                                            : 'border-gray-200 opacity-60'
                                                                    }`}
                                                                >
                                                                    <div className="flex items-center gap-2">
                                                                        <FileText className={`h-4 w-4 ${isEnabled ? 'text-gray-500' : 'text-gray-300'}`} />
                                                                        <span className={`text-sm font-medium ${isEnabled ? 'text-gray-700' : 'text-gray-400'}`}>
                                                                            {label}
                                                                        </span>
                                                                        {!isEnabled && (
                                                                            <span className="text-xs text-orange-500 ml-1">(Locked)</span>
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
                                                                        className={`px-3 py-1 text-xs font-medium rounded flex items-center gap-1 transition-colors ${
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
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        e.preventDefault();
                                                        handleScheduleInterview(selectedRequest._id);
                                                    }}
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

                                        {/* Create Flight Request - Only show if contract uploaded AND vessel NOT assigned AND no flight request exists AND vessel NOT requested */}
                                        {(() => {
                                            const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                            const flightRequest = flightRequestsMap[crewId];
                                            // Show flight button only if:
                                            // 1. Status is contract_uploaded
                                            // 2. Vessel is NOT assigned yet
                                            // 3. Vessel assignment is NOT requested (admin hasn't requested yet)
                                            // 4. No flight request exists
                                            if (selectedRequest.status === 'contract_uploaded' && !selectedRequest.vesselAssigned && !selectedRequest.vesselAssignmentRequested && !flightRequest) {
                                                return (
                                                    <button
                                                        onClick={() => navigate(`/client/flight-request?crewId=${selectedRequest.crew._id}&crewName=${encodeURIComponent(selectedRequest.crew.fullName)}`)}
                                                        className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center"
                                                    >
                                                        <Plane className="h-3 w-3 mr-1" />
                                                        Create Flight Request
                                                    </button>
                                                );
                                            }
                                            return null;
                                        })()}

                                        {/* Assign Vessel - Show when admin requests OR when contract_uploaded/onboarded and vessel not assigned */}
                                        {((selectedRequest.vesselAssignmentRequested && !selectedRequest.vesselAssigned) || 
                                          ((selectedRequest.status === 'contract_uploaded' || selectedRequest.status === 'onboarded') && !selectedRequest.vesselAssigned)) && (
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
                                                title={selectedRequest.vesselAssignmentRequested ? "Admin requested: Assign Vessel" : "Assign Vessel"}
                                            >
                                                <Ship className="h-3 w-3 mr-1" />
                                                Assign Vessel
                                            </button>
                                        )}

                                        {/* Download Ticket - Show when ticket exists (after admin uploads ticket) - LAST STEP */}
                                        {(() => {
                                            const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                            const clientId = selectedRequest.client?._id || selectedRequest.client;
                                            // Try to find flight request by crewId or clientId
                                            const flightRequest = flightRequestsMap[crewId] ||
                                                (clientId && Array.isArray(flightRequestsMap[`client_${clientId}`])
                                                    ? flightRequestsMap[`client_${clientId}`][0]
                                                    : null);
                                            
                                            // Check if ticket exists in multiple ways
                                            const hasTicketFromRequest = !!(selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl);
                                            const hasTicketFromFlightRequest = !!(flightRequest && flightRequest.ticket && flightRequest.ticket.url);
                                            // Check if request status suggests ticket might be available
                                            const mightHaveTicket = selectedRequest.status === 'onboarded' || selectedRequest.status === 'booked';
                                            
                                            // Ticket exists if we have an actual URL to download from
                                            // OR if status suggests ticket might be available (we'll try to fetch it on click)
                                            const hasTicket = hasTicketFromRequest || hasTicketFromFlightRequest;
                                            const shouldTryToFindTicket = hasTicket || (mightHaveTicket && crewId);
                                            
                                            const isBookingProcess = flightRequest && flightRequest.status === 'booking_under_processing';
                                            
                                            // Show download button if we have ticket URL OR if status suggests ticket might exist
                                            const shouldShowTicket = shouldTryToFindTicket && !isBookingProcess;
                                            
                                            if (shouldShowTicket) {
                                                return (
                                                    <button
                                                        onClick={async () => {
                                                            const crewId = selectedRequest.crew?._id || selectedRequest.crew;
                                                            const crewIdStr = crewId?.toString();
                                                            
                                                            console.log('[CLIENT REQUESTS] Download ticket from modal:', {
                                                                requestId: selectedRequest._id,
                                                                crewId,
                                                                crewIdStr,
                                                                flightRequestExists: !!flightRequest,
                                                                flightRequestId: flightRequest?._id,
                                                                flightRequestTicketUrl: flightRequest?.ticket?.url,
                                                                flightRequestTicketName: flightRequest?.ticket?.name,
                                                                selectedRequestFlightTicket: selectedRequest.flightTicket,
                                                                selectedRequestFlightTicketUrl: selectedRequest.flightTicket?.documentUrl,
                                                                selectedRequestFlightTicketNumber: selectedRequest.flightTicket?.ticketNumber,
                                                                requestStatus: selectedRequest.status
                                                            });

                                                            // Helper function to force download
                                                            const forceDownload = async (url, filename) => {
                                                                try {
                                                                    const token = localStorage.getItem('token');
                                                                    
                                                                    // Always use fetch with blob for reliable download
                                                                    const response = await fetch(url, {
                                                                        method: 'GET',
                                                                        headers: {
                                                                            'Authorization': `Bearer ${token}`
                                                                        }
                                                                    });
                                                                    
                                                                    if (!response.ok) {
                                                                        throw new Error(`Download failed: ${response.status} ${response.statusText}`);
                                                                    }
                                                                    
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
                                                                    // Fallback: try opening in new tab
                                                                    try {
                                                                        window.open(url, '_blank');
                                                                    } catch (openError) {
                                                                        console.error('[CLIENT REQUESTS] Failed to open ticket:', openError);
                                                                    }
                                                                }
                                                            };

                                                            // Strategy 1: Try flight request ticket first (from CrewFlightRequest map)
                                                            if (flightRequest && flightRequest._id) {
                                                                const token = localStorage.getItem('token');
                                                                const ticketUrl = `${getFullApiUrl(`/flight-requests/${flightRequest._id}/ticket`)}?token=${token}&download=true`;
                                                                const filename = flightRequest.ticket?.name || 'flight-ticket.pdf';
                                                                console.log('[CLIENT REQUESTS] Modal Strategy 1: Downloading from flightRequest map, URL:', ticketUrl);
                                                                await forceDownload(ticketUrl, filename);
                                                                return;
                                                            }
                                                            console.log('[CLIENT REQUESTS] Modal Strategy 1 failed: No flightRequest in map');

                                                            // Strategy 2: Try selectedRequest.flightTicket.documentUrl (from ClientRequest)
                                                            if (selectedRequest.flightTicket && selectedRequest.flightTicket.documentUrl) {
                                                                const filename = selectedRequest.flightTicket.ticketNumber 
                                                                    ? `ticket-${selectedRequest.flightTicket.ticketNumber}.pdf` 
                                                                    : 'flight-ticket.pdf';
                                                                console.log('[CLIENT REQUESTS] Modal Strategy 2: Downloading from selectedRequest.flightTicket.documentUrl:', selectedRequest.flightTicket.documentUrl);
                                                                await forceDownload(selectedRequest.flightTicket.documentUrl, filename);
                                                                return;
                                                            }
                                                            console.log('[CLIENT REQUESTS] Modal Strategy 2 failed: No documentUrl in selectedRequest.flightTicket');

                                                            // Strategy 3: Fetch all flight requests and find by crewId
                                                            if (crewId) {
                                                                try {
                                                                    console.log('[CLIENT REQUESTS] Modal Strategy 3: Fetching all flight requests for crewId:', crewId);
                                                                    const flightResponse = await api.get(`/flight-requests/my-requests?limit=1000`);
                                                                    const flightRequests = flightResponse.data.requests || [];
                                                                    console.log('[CLIENT REQUESTS] Modal: Found', flightRequests.length, 'flight requests');
                                                                    
                                                                    // Try multiple matching strategies
                                                                    let foundFlightRequest = flightRequests.find(fr => {
                                                                        const frCrewId = fr.crewId?.toString();
                                                                        return frCrewId && (frCrewId === crewId.toString() || frCrewId === crewIdStr);
                                                                    });
                                                                    
                                                                    // If not found, try with request crew ID
                                                                    if (!foundFlightRequest) {
                                                                        const reqCrewId = (selectedRequest.crew?._id || selectedRequest.crew)?.toString();
                                                                        foundFlightRequest = flightRequests.find(fr => {
                                                                            const frCrewId = fr.crewId?.toString();
                                                                            return frCrewId && reqCrewId && frCrewId === reqCrewId;
                                                                        });
                                                                    }
                                                                    
                                                                    if (foundFlightRequest && foundFlightRequest._id) {
                                                                        const token = localStorage.getItem('token');
                                                                        const ticketUrl = `${getFullApiUrl(`/flight-requests/${foundFlightRequest._id}/ticket`)}?token=${token}&download=true`;
                                                                        const filename = foundFlightRequest.ticket?.name || 
                                                                            (selectedRequest.flightTicket?.ticketNumber ? `ticket-${selectedRequest.flightTicket.ticketNumber}.pdf` : 'flight-ticket.pdf');
                                                                        console.log('[CLIENT REQUESTS] Modal Strategy 3: Downloading from fetched flight request, URL:', ticketUrl);
                                                                        await forceDownload(ticketUrl, filename);
                                                                        return;
                                                                    }
                                                                    console.log('[CLIENT REQUESTS] Modal Strategy 3 failed: No matching flight request found for crewId:', crewId);
                                                                } catch (fetchError) {
                                                                    console.error('[CLIENT REQUESTS] Modal Strategy 3 error:', fetchError);
                                                                }
                                                            } else {
                                                                console.log('[CLIENT REQUESTS] Modal Strategy 3 skipped: No crewId');
                                                            }

                                                            // If no ticket found after all attempts
                                                            console.warn('[CLIENT REQUESTS] Modal: All download strategies failed. Summary:', {
                                                                requestId: selectedRequest._id,
                                                                crewId,
                                                                hasFlightRequest: !!flightRequest,
                                                                hasFlightTicket: !!selectedRequest.flightTicket,
                                                                hasDocumentUrl: !!selectedRequest.flightTicket?.documentUrl,
                                                                requestStatus: selectedRequest.status
                                                            });
                                                            toast.error('Ticket download is not available. Please contact admin if ticket should be available.');
                                                        }}
                                                        className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                                                        title="Download Ticket"
                                                    >
                                                        <Download className="h-3 w-3 mr-1" />
                                                        Download Ticket
                                                    </button>
                                                );
                                            }
                                            return null;
                                        })()}

                                        <button
                                            onClick={() => {
                                                setShowDetailModal(false);
                                                setCrewDocuments(null); // Reset documents when modal closes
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
                                        }}
                                        className="px-3 py-1.5 bg-gray-600 text-white text-xs rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        Close Viewer
                                    </button>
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

