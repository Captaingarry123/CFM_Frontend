import {
    AlertCircle,
    Anchor,
    ArrowRightLeft,
    Calendar,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Download,
    ExternalLink,
    Eye,
    FileText,
    Globe,
    Heart,
    MessageSquare,
    Plus,
    RefreshCw,
    Search,
    Ship,
    Upload,
    User,
    Users,
    X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ClientSidebar from '../components/ClientSidebar';
import '../components/PageLayout.css';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api, API_BASE_URL, BACKEND_HOST_URL, getFullApiUrl } from '../utils/api';
import styles from './ClientPortal.module.css';

const RANKS = [
    'Master / Captain', 'Chief Officer', '2nd Officer', '3rd Officer',
    'Chief Engineer', '2nd Engineer', 'ETO', 'AB (Able Seaman)',
    'OS (Ordinary Seaman)', 'Bosun', 'Motorman', 'Oiler',
    'Cook / Chief Cook', 'Messman', 'Deck Cadet', 'Engine Cadet',
    'Welder / Fitter', 'Rigger', 'Crane Operator', 'HLO / HDA',
    'Marine Electrician', 'Safety Officer', 'Yacht Skipper / Delivery Crew',
    'Project Engineer', 'Marine Surveyor', 'Others'
];

const VESSEL_TYPES = [
    'Tanker', 'AHTS', 'Yacht', 'Barge', 'Container', 'Bulk Carrier', 'Offshore', 'Other'
];

const REQUEST_TYPES = [
    'Booking and Interview Request',
    'Hold Candidate',
    'More Information'
];

const ClientPortal = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [searchParams, setSearchParams] = useSearchParams();
    const [crews, setCrews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCrew, setSelectedCrew] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [shortlistedCrew, setShortlistedCrew] = useState([]);
    const [requestHistory, setRequestHistory] = useState([]);
    const [vessels, setVessels] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [showSwapModal, setShowSwapModal] = useState(false);
    const [uploadingContract, setUploadingContract] = useState({});
    const [contractFileInputs, setContractFileInputs] = useState({});
    const [highlightedCrewId, setHighlightedCrewId] = useState(null);
    const [pendingContractUploads, setPendingContractUploads] = useState({});

    // Active tab from URL
    const activeTab = searchParams.get('tab') || 'all';

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [limit] = useState(12);

    // Filters
    const [filters, setFilters] = useState({
        search: '',
        rank: '',
        nationality: '',
        vesselType: '',
        availabilityDate: ''
    });

    // Get displayed crews based on active tab
    const getDisplayedCrews = () => {
        let result = [];
        if (activeTab === 'shortlisted') {
            result = shortlistedCrew;
        } else if (activeTab === 'requests') {
            result = []; // Requests tab shows request history, not crew list
        } else {
            result = crews; // 'all' tab or default
        }
        
        // Filter out onboarded crew members from "All Crew" tab
        // They should only appear in "My Fleet" section
        if (activeTab === 'all' && Array.isArray(requestHistory) && requestHistory.length > 0) {
            // Get crew IDs that have onboarded status
            const onboardedCrewIds = new Set(
                requestHistory
                    .filter(request => request.status === 'onboarded')
                    .map(request => {
                        const crewId = request.crew?._id || request.crew;
                        return crewId ? String(crewId) : null;
                    })
                    .filter(Boolean)
            );
            
            // Filter out onboarded crew members
            if (onboardedCrewIds.size > 0) {
                result = result.filter(crew => {
                    const crewId = String(crew._id);
                    return !onboardedCrewIds.has(crewId);
                });
                console.log('[GET DISPLAYED CREWS] Filtered out', onboardedCrewIds.size, 'onboarded crew members');
            }
        }
        
        console.log('[GET DISPLAYED CREWS]', {
            activeTab,
            crewsLength: crews.length,
            shortlistedLength: shortlistedCrew.length,
            resultLength: result.length,
            result: result.slice(0, 3).map(c => ({ id: c._id, name: c.fullName })) // Log first 3 for debugging
        });
        
        return result;
    };

    // Request form
    const [requestForm, setRequestForm] = useState({
        requestType: '',
        message: '',
        urgency: 'normal'
    });

    // Assign Vessel form
    const [assignForm, setAssignForm] = useState({
        vesselId: '',
        joiningDate: '',
        joiningPort: '',
        joiningLocation: '',
        joiningTime: '',
        joiningNotes: '',
        requestId: null // For assigning vessel from request
    });

    // Swap Crew form
    const [swapForm, setSwapForm] = useState({
        newVesselId: '',
        swapReason: '',
        effectiveDate: ''
    });

    useEffect(() => {
        fetchApprovedCrew();
        fetchShortlistedCrew();
        fetchRequestHistory();
        fetchVessels();
        fetchAssignments();
        fetchPendingContractUploads();
    }, [currentPage, filters, activeTab]); // Add activeTab to refetch when tab changes

    const fetchPendingContractUploads = async () => {
        try {
            const response = await api.get('/client/pending-contract-uploads');
            setPendingContractUploads(response.data.pendingUploads || {});
        } catch (error) {
            console.error('Error fetching pending contract uploads:', error);
        }
    };

    // Handle notification redirect - highlight specific crew row
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const fromNotification = urlParams.get('fromNotification');
        const crewId = urlParams.get('crewId');

        console.log('[NOTIFICATION REDIRECT] Checking URL params:', { fromNotification, crewId });
        console.log('[NOTIFICATION REDIRECT] Current tab:', activeTab);
        console.log('[NOTIFICATION REDIRECT] Shortlisted crews:', shortlistedCrew.length);
        console.log('[NOTIFICATION REDIRECT] All crews:', crews.length);

        if (fromNotification === 'contract_upload' && crewId) {
            console.log('[NOTIFICATION REDIRECT] Processing notification redirect for crewId:', crewId);

            // Ensure we're on shortlisted tab
            if (activeTab !== 'shortlisted') {
                console.log('[NOTIFICATION REDIRECT] Switching to shortlisted tab');
                setSearchParams({ tab: 'shortlisted', fromNotification: 'contract_upload', crewId });
                return;
            }

            // Set highlighted crew ID
            setHighlightedCrewId(crewId);
            console.log('[NOTIFICATION REDIRECT] Highlighted crew ID set:', crewId);

            // Show toast message
            toast.success(`Please upload the contract document for the highlighted crew member (${crewId})`, {
                duration: 5000,
                icon: '📄'
            });

            // Function to scroll and highlight
            const scrollToRow = () => {
                console.log('[NOTIFICATION REDIRECT] Attempting to scroll to row:', `crew-row-${crewId}`);
                const rowElement = document.getElementById(`crew-row-${crewId}`);
                console.log('[NOTIFICATION REDIRECT] Row element found:', !!rowElement);

                if (rowElement) {
                    console.log('[NOTIFICATION REDIRECT] Scrolling to row');
                    rowElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    // Add a flash effect
                    rowElement.style.transition = 'all 0.3s';
                    setTimeout(() => {
                        rowElement.style.transform = 'scale(1.02)';
                        setTimeout(() => {
                            rowElement.style.transform = 'scale(1)';
                        }, 300);
                    }, 100);

                    // Remove highlight after 15 seconds
                    setTimeout(() => {
                        console.log('[NOTIFICATION REDIRECT] Removing highlight');
                        setHighlightedCrewId(null);
                        // Clean URL
                        const newParams = new URLSearchParams(window.location.search);
                        newParams.delete('fromNotification');
                        newParams.delete('crewId');
                        const newUrl = `${window.location.pathname}${newParams.toString() ? '?' + newParams.toString() : ''}`;
                        window.history.replaceState({}, '', newUrl);
                        console.log('[NOTIFICATION REDIRECT] URL cleaned');
                    }, 15000);
                } else {
                    console.log('[NOTIFICATION REDIRECT] Row not found, will retry');
                }
            };

            // Wait for crews to load
            const displayedCrews = getDisplayedCrews();
            console.log('[NOTIFICATION REDIRECT] Displayed crews:', displayedCrews.length);
            console.log('[NOTIFICATION REDIRECT] Crew IDs:', displayedCrews.map(c => String(c._id)));
            console.log('[NOTIFICATION REDIRECT] Looking for crewId:', crewId);

            if (displayedCrews.length > 0) {
                // Check if crew exists in displayed list
                const crewExists = displayedCrews.some(c => String(c._id) === String(crewId));
                console.log('[NOTIFICATION REDIRECT] Crew exists in list:', crewExists);

                if (crewExists) {
                    // Wait a bit for DOM to render
                    setTimeout(scrollToRow, 300);
                } else {
                    // Retry after a delay
                    setTimeout(() => {
                        const retryCrews = getDisplayedCrews();
                        if (retryCrews.some(c => String(c._id) === String(crewId))) {
                            scrollToRow();
                        } else {
                            console.log('[NOTIFICATION REDIRECT] Crew not found in list after retry');
                            toast.error('Crew member not found in shortlisted list');
                        }
                    }, 2000);
                }
            } else {
                // Wait for crews to load
                setTimeout(() => {
                    const retryCrews = getDisplayedCrews();
                    if (retryCrews.length > 0) {
                        scrollToRow();
                    }
                }, 1000);
            }
        }
    }, [activeTab, shortlistedCrew, crews, searchParams, setSearchParams]);

    // Debug: Log crews state changes
    useEffect(() => {
        console.log('Crews state updated:', crews.length, 'crews');
        crews.forEach(crew => {
            if (crew.documents?.contract) {
                console.log(`Crew ${crew.fullName} (${crew._id}) has contract:`, crew.documents.contract);
            }
        });
    }, [crews]);

    // Debug: Log shortlistedCrew state changes
    useEffect(() => {
        console.log('ShortlistedCrew state updated:', shortlistedCrew.length, 'crews');
        shortlistedCrew.forEach(crew => {
            if (crew.documents?.contract) {
                console.log(`Shortlisted Crew ${crew.fullName} (${crew._id}) has contract:`, crew.documents.contract);
            }
        });
    }, [shortlistedCrew]);

    // Debug: Log vessels when they change
    useEffect(() => {
        console.log('Vessels state updated:', vessels);
    }, [vessels]);

    // Ensure sidebar state remains stable
    useEffect(() => {
        // Keep sidebar state consistent across navigation
        if (sidebarOpen === undefined) {
            setSidebarOpen(true);
        }
    }, [sidebarOpen, setSidebarOpen]);


    const fetchApprovedCrew = async () => {
        try {
            setLoading(true);
            
            // Build params - for 'all' tab, don't filter by status (show all available crew)
            // For other tabs or if status is in filters, use that status
            const paramsObj = {
                page: currentPage,
                limit: limit,
                ...filters
            };
            
            // Only add status filter if:
            // 1. Not on 'all' tab AND status not already in filters, OR
            // 2. Status is explicitly in filters (user filtered)
            if (activeTab !== 'all' && !paramsObj.status) {
                paramsObj.status = 'approved';
            }
            // If on 'all' tab and status is in filters, remove it to show all crew
            if (activeTab === 'all' && paramsObj.status) {
                delete paramsObj.status;
            }
            
            const params = new URLSearchParams(paramsObj);

            // Add timeout to prevent hanging (30 seconds max)
            const response = await api.get(`/client/crew?${params}`, {
                timeout: 30000 // 30 second timeout
            });

            // Log API response for debugging
            console.log('[FETCH APPROVED CREW] API Response:', {
                crewsCount: response.data?.crews?.length || 0,
                total: response.data?.total || 0,
                totalPages: response.data?.totalPages || 0,
                activeTab: activeTab,
                params: paramsObj
            });

            // Merge contract documents into new data (defensive: ensure array)
            const incomingCrews = Array.isArray(response.data?.crews) ? response.data.crews : [];
            
            // Use functional update to access current crews state for contract preservation
            setCrews(prevCrews => {
                // Preserve contract documents from previous state
                const contractMap = new Map();
                prevCrews.forEach(crew => {
                    if (crew.documents?.contract) {
                        contractMap.set(String(crew._id), crew.documents.contract);
                    }
                });

                const updatedCrews = incomingCrews.map(crew => {
                    const existingContract = contractMap.get(String(crew._id));
                    if (existingContract && (!crew.documents || !crew.documents.contract)) {
                        return {
                            ...crew,
                            documents: {
                                ...crew.documents,
                                contract: existingContract
                            }
                        };
                    }
                    return crew;
                });

                console.log('[FETCH APPROVED CREW] Setting crews state:', {
                    incomingCount: incomingCrews.length,
                    updatedCount: updatedCrews.length,
                    preservedContracts: contractMap.size,
                    prevCrewsCount: prevCrews.length
                });

                return updatedCrews;
            });

            setTotalPages(response.data?.totalPages || 1);
            setTotal(response.data?.total || 0);
        } catch (error) {
            console.error('Error fetching approved crew:', error);
            // Show user-friendly error message
            if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
                toast.error('Request timed out. Please try again or refresh the page.');
            } else {
                toast.error('Failed to load crew data. Please try again.');
            }
            // Keep existing data on error instead of clearing
            setCrews(prevCrews => prevCrews.length > 0 ? prevCrews : []);
        } finally {
            setLoading(false);
        }
    };

    const fetchShortlistedCrew = async () => {
        try {
            const response = await api.get('/client/shortlisted');

            // Preserve contract documents from existing state before updating
            setShortlistedCrew(prevShortlisted => {
                const contractMap = new Map();
                prevShortlisted.forEach(crew => {
                    if (crew.documents?.contract) {
                        contractMap.set(String(crew._id), crew.documents.contract);
                    }
                });

                // Merge contract documents into new data
                const updatedCrews = (response.data || []).map(crew => {
                    const existingContract = contractMap.get(String(crew._id));
                    if (existingContract) {
                        return {
                            ...crew,
                            documents: {
                                ...crew.documents,
                                contract: existingContract
                            }
                        };
                    }
                    return crew;
                });

                console.log('FetchShortlistedCrew: Preserved contracts for', contractMap.size, 'crews');
                return updatedCrews;
            });
        } catch (error) {
            console.error('Error fetching shortlisted crew:', error);
        }
    };

    const fetchRequestHistory = async () => {
        try {
            const response = await api.get('/client/requests');
            setRequestHistory(response.data?.requests || []);
        } catch (error) {
            console.error('Error fetching request history:', error);
            setRequestHistory([]);
        }
    };

    const fetchVessels = async () => {
        try {
            const response = await api.get('/client/vessels');
            console.log('Vessels response:', response.data);
            const vesselsData = response.data?.vessels || [];
            setVessels(vesselsData);
            // Don't show error on initial load - only show when user tries to use vessel functionality
            if (vesselsData.length === 0) {
                console.warn('No vessels found for this client');
                // Removed toast.error - will show message only when user tries to assign/swap vessel
            }
        } catch (error) {
            console.error('Error fetching vessels:', error);
            // Don't show error on initial load
            setVessels([]);
        }
    };

    const fetchAssignments = async () => {
        try {
            const response = await api.get('/client/assignments');
            setAssignments(response.data?.assignments || []);
        } catch (error) {
            console.error('Error fetching assignments:', error);
            setAssignments([]);
        }
    };

    const isCrewAssigned = (crewId) => {
        if (!crewId || !assignments || assignments.length === 0) return false;
        return assignments.some(assignment =>
            assignment.crew &&
            assignment.crew._id === crewId &&
            (assignment.status === 'Active' || assignment.status === 'Pending Joining')
        );
    };

    const getCrewAssignment = (crewId) => {
        if (!crewId || !assignments || assignments.length === 0) return null;
        return assignments.find(assignment =>
            assignment.crew &&
            assignment.crew._id === crewId &&
            (assignment.status === 'Active' || assignment.status === 'Pending Joining')
        );
    };

    const handleAssignVessel = async (crew) => {
        setSelectedCrew(crew);
        setAssignForm({
            vesselId: '',
            joiningDate: new Date().toISOString().split('T')[0],
            joiningPort: '',
            joiningLocation: '',
            joiningTime: '',
            joiningNotes: '',
            requestId: null
        });

        // Refresh vessels before opening modal
        await fetchVessels();

        setShowAssignModal(true);
    };

    const handleSubmitAssign = async () => {
        try {
            if (!assignForm.vesselId) {
                toast.error('Please select a vessel');
                return;
            }
            if (!assignForm.joiningDate) {
                toast.error('Please select joining date');
                return;
            }

            // Check if this is from a request (onboarded status)
            if (assignForm.requestId) {
                const url = `/client/requests/${assignForm.requestId}/assign-vessel`;
                const payload = {
                    vesselId: assignForm.vesselId,
                    joiningDate: new Date(assignForm.joiningDate).toISOString(),
                    joiningPort: assignForm.joiningPort,
                    joiningLocation: assignForm.joiningLocation
                };

                const response = await api.post(url, payload);
                toast.success('Crew assigned to vessel successfully!');
                setShowAssignModal(false);
                setAssignForm({ ...assignForm, requestId: null }); // Clear requestId
                fetchRequestHistory();
                fetchAssignments();
                return;
            }

            // Regular vessel assignment from crew list
            if (!selectedCrew || !selectedCrew._id) {
                console.error('Selected crew is missing or has no ID:', selectedCrew);
                toast.error('Crew information is missing. Please try again.');
                return;
            }

            const url = `/client/crew/${selectedCrew._id}/assign-vessel`;
            const payload = {
                vesselId: assignForm.vesselId,
                joiningDate: new Date(assignForm.joiningDate).toISOString(),
                joiningPort: assignForm.joiningPort,
                joiningLocation: assignForm.joiningLocation,
                joiningTime: assignForm.joiningTime,
                joiningNotes: assignForm.joiningNotes
            };

            console.log('[ASSIGN VESSEL] Making request:', {
                url,
                crewId: selectedCrew._id,
                payload
            });

            const response = await api.post(url, payload);

            console.log('[ASSIGN VESSEL] Success:', response.data);
            toast.success('Crew assigned to vessel successfully!');
            setShowAssignModal(false);
            fetchApprovedCrew();
            fetchAssignments();
        } catch (error) {
            console.error('Error assigning vessel:', error);
            console.error('Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
                url: error.config?.url,
                method: error.config?.method
            });
            toast.error(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'Failed to assign vessel');
        }
    };

    const handleSwapCrew = async (crew) => {
        const assignment = getCrewAssignment(crew._id);
        if (!assignment) {
            toast.error('Crew is not assigned to any vessel');
            return;
        }

        // Refresh vessels before opening modal
        await fetchVessels();

        // Check if there are other vessels available for swap
        const currentVesselId = assignment.vessel?._id;
        const availableVessels = vessels.filter(v => v._id !== currentVesselId);

        if (vessels.length === 0) {
            toast.error('No vessels available. Please contact admin to create vessels.');
            return;
        }

        if (availableVessels.length === 0) {
            toast.error(`Only 1 vessel available (${assignment.vessel?.name}). Please contact admin to create additional vessels for swapping.`, { duration: 5000 });
            return;
        }

        setSelectedCrew(crew);
        setSwapForm({
            newVesselId: '',
            swapReason: '',
            effectiveDate: new Date().toISOString().split('T')[0]
        });

        setShowSwapModal(true);
    };

    const handleSubmitSwap = async () => {
        try {
            if (!swapForm.newVesselId) {
                toast.error('Please select a new vessel');
                return;
            }

            const currentVesselId = getCrewAssignment(selectedCrew._id)?.vessel?._id;
            if (swapForm.newVesselId === currentVesselId) {
                toast.error('Please select a different vessel from the current one');
                return;
            }

            const response = await api.post(`/client/crew/${selectedCrew._id}/swap-vessel`, {
                newVesselId: swapForm.newVesselId,
                swapReason: swapForm.swapReason,
                effectiveDate: swapForm.effectiveDate ? new Date(swapForm.effectiveDate).toISOString() : undefined
            });

            toast.success('Crew swapped successfully!');
            setShowSwapModal(false);
            fetchApprovedCrew();
            fetchAssignments();
        } catch (error) {
            console.error('Error swapping crew:', error);
            toast.error(error.response?.data?.message || 'Failed to swap crew');
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const handleViewDetails = async (crewId) => {
        try {
            console.log('Fetching crew details for:', crewId);
            console.log('API base URL:', API_BASE_URL);
            console.log('Full URL:', getFullApiUrl(`/client/crew/${crewId}`));
            console.log('Token present:', !!localStorage.getItem('token'));

            // Show modal immediately with loader
            setSelectedCrew(null);
            setShowDetailModal(true);
            setSidebarOpen(false);
            setShowRequestModal(false);

            const response = await api.get(`/client/crew/${crewId}`);
            console.log('Crew details response:', response.data);
            console.log('Approved for clients:', response.data.approvedForClients);
            console.log('Documents available:', response.data.documents);

            setSelectedCrew(response.data);
        } catch (error) {
            console.error('Error fetching crew details:', error);
            console.error('Error details:', {
                message: error.message,
                code: error.code,
                response: error.response?.data,
                status: error.response?.status,
                config: error.config
            });

            let errorMessage = 'Error fetching crew details: ';
            if (error.code === 'ERR_NETWORK') {
                errorMessage += `Network error - Please check if backend server is reachable at ${BACKEND_HOST_URL}`;
            } else if (error.response?.data?.message) {
                errorMessage += error.response.data.message;
            } else {
                errorMessage += error.message;
            }

            toast.error(errorMessage);
            console.error('Full error object:', error);
            setShowDetailModal(false);
            setSidebarOpen(true);
        }
    };

    // Helper function to check if a request already exists for a crew
    const hasExistingRequest = (crewId, requestType) => {
        if (!Array.isArray(requestHistory) || requestHistory.length === 0) {
            return null;
        }

        const activeStatuses = ['pending', 'approved_to_view', 'hold', 'interview_scheduled', 'hired', 'contract_requested', 'contract_uploaded', 'onboarded'];

        return requestHistory.find(request => {
            const crewMatch = request.crew?._id === crewId || request.crew === crewId;
            const typeMatch = request.requestType === requestType;
            const statusMatch = activeStatuses.includes(request.status);
            return crewMatch && typeMatch && statusMatch;
        });
    };

    // Check if booking request exists
    const hasBookingRequest = (crewId) => {
        return hasExistingRequest(crewId, 'Booking Request');
    };

    // Check if interview request exists
    const hasInterviewRequest = (crewId) => {
        return hasExistingRequest(crewId, 'Interview Request');
    };

    // Check if crew has an approved request (enables CV download)
    const hasApprovedRequest = (crewId) => {
        if (!Array.isArray(requestHistory) || requestHistory.length === 0) {
            return false;
        }

        // Statuses that allow CV download
        const approvedStatuses = ['approved', 'approved_to_view', 'onboarded', 'hired', 'contract_requested', 'contract_uploaded', 'interview_scheduled'];

        return requestHistory.some(request => {
            const crewMatch = request.crew?._id === crewId || request.crew === crewId;
            const statusMatch = approvedStatuses.includes(request.status);
            return crewMatch && statusMatch;
        });
    };

    const handleShortlist = async (crewId) => {
        try {
            if (isShortlisted(crewId)) {
                // Remove from shortlist
                await api.delete(`/client/shortlist/${crewId}`);
                toast.success('Removed from shortlist');
            } else {
                // Add to shortlist
                await api.post('/client/shortlist', { crewId });
                toast.success('Added to shortlist');
            }
            // Refresh both lists immediately
            await Promise.all([
                fetchShortlistedCrew(),
                fetchApprovedCrew()
            ]);
        } catch (error) {
            console.error('Error shortlisting crew:', error);
            toast.error(error.response?.data?.message || 'Failed to update shortlist');
            // Still refresh to ensure UI is in sync
            fetchShortlistedCrew();
            fetchApprovedCrew();
        }
    };

    const handleBooking = async (crewId) => {
        // Check if booking request already exists
        const existingRequest = hasBookingRequest(crewId);
        if (existingRequest) {
            toast.error(`You have already sent a booking request for this crew member. Current status: ${existingRequest.status}. Please check your requests.`);
            return;
        }

        try {
            const response = await api.post('/client/booking', {
                crewId,
                message: 'Client wants to book this candidate',
                urgency: 'normal'
            });
            toast.success('Booking request submitted successfully! Admin will review and respond soon.');
            // Refresh request history
            await fetchRequestHistory();
            // Refresh crew lists to update button states
            await Promise.all([
                fetchShortlistedCrew(),
                fetchApprovedCrew()
            ]);
        } catch (error) {
            console.error('Error booking crew:', error);
            toast.error(error.response?.data?.message || 'Failed to submit booking request. Please try again.');
        }
    };

    const handleRequest = (crew) => {
        setSelectedCrew(crew);
        setRequestForm({
            requestType: '',
            message: '',
            urgency: 'normal'
        });
        setShowRequestModal(true);
    };

    const handleSubmitRequest = async () => {
        if (!selectedCrew) return;

        // Check if request of this type already exists
        const existingRequest = hasExistingRequest(selectedCrew._id, requestForm.requestType);
        if (existingRequest) {
            toast.error(`You have already sent a ${requestForm.requestType} request for this crew member. Current status: ${existingRequest.status}. Please check your requests.`);
            return;
        }

        // Check if Interview Request or Booking Request already exists (only one can be sent at a time)
        const hasInterview = hasInterviewRequest(selectedCrew._id);
        const hasBooking = hasBookingRequest(selectedCrew._id);
        
        // Prevent sending "Booking and Interview Request" if Interview or Booking already exists
        if (requestForm.requestType === 'Booking and Interview Request' && (hasInterview || hasBooking)) {
            toast.error(`You have already sent a ${hasInterview ? 'Interview' : 'Booking'} Request for this crew member. Only one request can be sent at a time.`);
            return;
        }

        try {
            const response = await api.post('/client/requests', {
                crewId: selectedCrew._id,
                requestType: requestForm.requestType,
                message: requestForm.message,
                urgency: requestForm.urgency
            });

            // Backend already handles notifications automatically
            // No need to call frontend notification service

            toast.success('Request submitted successfully!');
            setShowRequestModal(false);
            // Close View Details modal as well
            setShowDetailModal(false);
            await fetchRequestHistory();
            // Refresh crew lists to update button states
            await Promise.all([
                fetchShortlistedCrew(),
                fetchApprovedCrew()
            ]);
        } catch (error) {
            console.error('Error submitting request:', error);
            toast.error(error.response?.data?.message || 'Failed to submit request. Please try again.');
        }
    };

    const handleHoldCandidate = async (requestId) => {
        try {
            await api.patch(`/client/requests/${requestId}/hold`, {
                message: 'Candidate put on hold'
            });
            toast.success('Candidate put on hold successfully');
            fetchRequestHistory();
        } catch (error) {
            console.error('Error holding candidate:', error);
            toast.error(error.response?.data?.message || 'Failed to hold candidate');
        }
    };

    const handleScheduleInterview = async (requestId) => {
        try {
            await api.patch(`/client/requests/${requestId}/schedule-interview`, {
                message: 'Requesting to schedule an interview'
            });
            toast.success('Interview request submitted successfully! Admin will schedule the meeting.');
            fetchRequestHistory();
        } catch (error) {
            console.error('Error scheduling interview:', error);
            toast.error(error.response?.data?.message || 'Failed to request interview');
        }
    };

    const handleMarkHired = async (requestId) => {
        try {
            await api.patch(`/client/requests/${requestId}/hired`, {
                message: 'Candidate has been hired after successful interview'
            });
            toast.success('Candidate marked as hired! Admin will request contract documents.');
            fetchRequestHistory();
        } catch (error) {
            console.error('Error marking as hired:', error);
            toast.error(error.response?.data?.message || 'Failed to mark as hired');
        }
    };

    const handleMarkRejected = async (requestId) => {
        if (!window.confirm('Are you sure you want to reject this candidate? This action cannot be undone.')) {
            return;
        }
        try {
            await api.patch(`/client/requests/${requestId}/reject`, {
                message: 'Candidate did not pass the interview and is marked as rejected'
            });
            toast.success('Candidate marked as rejected successfully.');
            fetchRequestHistory();
        } catch (error) {
            console.error('Error marking as rejected:', error);
            toast.error(error.response?.data?.message || 'Failed to mark as rejected');
        }
    };

    const handleAssignVesselFromRequest = async (requestId) => {
        try {
            // Find the request to get crew info
            const request = requestHistory.find(r => r._id === requestId);
            if (!request) {
                toast.error('Request not found');
                return;
            }

            // Set selected crew and open assign modal
            const crew = request.crew;
            if (crew) {
                setSelectedCrew({ _id: crew._id || crew, fullName: crew.fullName || 'Crew Member' });
                setShowAssignModal(true);
                // Store requestId for later use
                setAssignForm({ ...assignForm, requestId });
            } else {
                toast.error('Crew information not available');
            }
        } catch (error) {
            console.error('Error preparing vessel assignment:', error);
            toast.error('Failed to prepare vessel assignment');
        }
    };

    const handleDownloadFlightTicket = async (requestId) => {
        try {
            const request = requestHistory.find(r => r._id === requestId);
            if (!request || !request.flightTicket) {
                toast.error('Flight ticket not available');
                return;
            }

            if (request.flightTicket.documentUrl) {
                // Open ticket URL
                window.open(request.flightTicket.documentUrl, '_blank');
            } else {
                toast.info('Flight ticket document URL not available. Please contact admin.');
            }
        } catch (error) {
            console.error('Error downloading flight ticket:', error);
            toast.error('Failed to download flight ticket');
        }
    };

    const handleContractFileChange = (crewId, event) => {
        const file = event.target.files[0];
        if (file) {
            setContractFileInputs(prev => ({ ...prev, [crewId]: file }));
        }
    };

    const handleUploadContract = async (crewId) => {
        const file = contractFileInputs[crewId];
        if (!file) {
            toast.error('Please select a file to upload');
            return;
        }

        // Validate file type
        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            toast.error('Only PDF, JPEG, JPG, and PNG files are allowed');
            return;
        }

        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            toast.error('File size must be less than 10MB');
            return;
        }

        try {
            setUploadingContract(prev => ({ ...prev, [crewId]: true }));

            const formData = new FormData();
            formData.append('contract', file);

            const response = await api.post(`/client/crew/${crewId}/upload-contract`, formData);

            console.log('Upload response:', response.data);
            console.log('CrewId from upload:', crewId);
            console.log('Document from response:', response.data?.document);

            toast.success('Contract document uploaded successfully!');

            // Refresh pending uploads
            await fetchPendingContractUploads();

            // Clear file input
            setContractFileInputs(prev => {
                const newState = { ...prev };
                delete newState[crewId];
                return newState;
            });

            // Reset file input element
            const fileInput = document.getElementById(`contract-upload-${crewId}`);
            if (fileInput) {
                fileInput.value = '';
            }

            // Update state immediately with the uploaded document
            if (response.data?.document) {
                console.log('Updating state with document:', response.data.document);

                // Update crews state
                setCrews(prevCrews => {
                    console.log('Current crews before update:', prevCrews.length);
                    const updated = prevCrews.map(crew => {
                        const crewIdStr = String(crew._id);
                        const targetIdStr = String(crewId);
                        if (crewIdStr === targetIdStr) {
                            console.log('Found matching crew in crews:', crew.fullName, crewIdStr);
                            const updatedCrew = {
                                ...crew,
                                documents: {
                                    ...crew.documents,
                                    contract: response.data.document
                                }
                            };
                            console.log('Updated crew documents:', updatedCrew.documents);
                            return updatedCrew;
                        }
                        return crew;
                    });
                    console.log('Crews after update:', updated.length);
                    return updated;
                });

                // Update shortlistedCrew state
                setShortlistedCrew(prevShortlisted => {
                    console.log('Current shortlisted before update:', prevShortlisted.length);
                    const updated = prevShortlisted.map(crew => {
                        const crewIdStr = String(crew._id);
                        const targetIdStr = String(crewId);
                        if (crewIdStr === targetIdStr) {
                            console.log('Found matching crew in shortlisted:', crew.fullName, crewIdStr);
                            const updatedCrew = {
                                ...crew,
                                documents: {
                                    ...crew.documents,
                                    contract: response.data.document
                                }
                            };
                            console.log('Updated shortlisted crew documents:', updatedCrew.documents);
                            return updatedCrew;
                        }
                        return crew;
                    });
                    console.log('Shortlisted after update:', updated.length);
                    return updated;
                });
            } else {
                console.error('No document in response!', response.data);
            }

            // Don't refresh immediately - state is already updated
            // Only refresh if needed after a longer delay to sync with backend
            // This prevents overwriting the just-uploaded contract document
            setTimeout(async () => {
                console.log('Syncing crew lists with backend (preserving uploaded contracts)...');
                await Promise.all([
                    fetchApprovedCrew(),
                    fetchShortlistedCrew()
                ]);
                console.log('Crew lists synced');
            }, 2000);
        } catch (error) {
            console.error('Error uploading contract:', error);
            console.error('Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
            toast.error(error.response?.data?.message || 'Failed to upload contract document');
        } finally {
            setUploadingContract(prev => ({ ...prev, [crewId]: false }));
        }
    };

    const handleDownloadCV = async (crewId) => {
        try {
            toast.loading('Preparing CV download...', { id: 'download-cv' });

            // Use api utility with blob response type (same approach as admin section)
            const response = await api.get(`/client/crew/${crewId}/cv?download=true`, {
                responseType: 'blob'
            });

            // Get content type and filename from response headers
            const contentType = response.headers['content-type'] || 'application/pdf';
            const contentDisposition = response.headers['content-disposition'] || '';

            // Extract filename from Content-Disposition header or use default
            let filename = selectedCrew?.documents?.cv?.name || `CV_${selectedCrew?.fullName?.replace(/\s+/g, '_') || 'crew'}.pdf`;
            if (contentDisposition) {
                const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                if (filenameMatch && filenameMatch[1]) {
                    filename = filenameMatch[1].replace(/['"]/g, '');
                }
            }

            // Create blob from response data
            const blob = new Blob([response.data], { type: contentType });
            const blobUrl = window.URL.createObjectURL(blob);

            // Create download link
            const link = document.createElement('a');
            link.href = blobUrl;
            link.setAttribute('download', filename);
            document.body.appendChild(link);
            link.click();
            link.remove();

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(blobUrl);
            }, 100);

            toast.dismiss('download-cv');
            toast.success('CV downloaded successfully');
        } catch (error) {
            console.error('Error downloading CV:', error);
            toast.dismiss('download-cv');
            const errorMsg = error.response?.data?.message || error.message || 'Unknown error';
            toast.error(`Failed to download CV: ${errorMsg}`);
        }
    };

    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [documentUrl, setDocumentUrl] = useState('');
    const [documentType, setDocumentType] = useState('');
    const [documentContentType, setDocumentContentType] = useState('');
    const [documentLoading, setDocumentLoading] = useState(true);
    const [documentError, setDocumentError] = useState(false);
    const [currentCrewId, setCurrentCrewId] = useState(null);

    // Handle document loading timeout
    useEffect(() => {
        if (showDocumentModal && documentLoading) {
            const timeout = setTimeout(() => {
                setDocumentLoading(false);
            }, 10000); // 10 second timeout
            return () => clearTimeout(timeout);
        }
    }, [showDocumentModal, documentLoading]);

    // Cleanup blob URL on unmount or modal close (if using blob URLs)
    useEffect(() => {
        return () => {
            if (documentUrl && documentUrl.startsWith('blob:')) {
                window.URL.revokeObjectURL(documentUrl);
            }
        };
    }, [documentUrl]);

    const handleViewCertificate = async (crewId, docType) => {
        try {
            // Check if document exists
            if (!selectedCrew || !selectedCrew.documents || !selectedCrew.documents[docType]) {
                toast.error('Document not available');
                return;
            }

            // Allowed document types for viewing
            const allowedDocs = ['cv', 'passport', 'cdc', 'stcw', 'coc', 'seamanBook', 'visa', 'photo'];
            const additionalAllowedDocs = ['aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];

            // Check if document type is allowed
            if (!allowedDocs.includes(docType) && !additionalAllowedDocs.includes(docType)) {
                toast.error('This document type is not available for viewing. Please contact admin.');
                return;
            }

            // For CV, use different endpoint - ensure no download parameter for viewing
            const endpoint = docType === 'cv'
                ? `/client/crew/${crewId}/cv`
                : `/client/crew/${crewId}/certificate/${docType}`;

            // Show loading toast
            toast.loading('Loading document...', { id: 'view-document' });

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

    const formatDate = (date) => {
        if (!date) return 'N/A';
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const isShortlisted = (crewId) => {
        return shortlistedCrew.some(crew => crew._id === crewId);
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
                key="client-sidebar-portal"
            />

            {/* Main Content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
                } overflow-x-hidden`} style={{ minHeight: '100vh' }}>
                {/* Header */}
                <header className="bg-white shadow">
                    <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
                        <div className="flex items-center py-3">
                            <img
                                src="/Crewdex.png?v=1"
                                alt="Crewdex Logo"
                                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
                            />
                            <h1 className="text-xl font-bold text-gray-900">Client Portal</h1>
                        </div>
                    </div>
                </header>

                <div className="flex-1 py-4">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Stats Bar */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                            <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="p-1.5 bg-blue-100 rounded-lg">
                                            <Users className="h-4 w-4 text-blue-600" />
                                        </div>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-xs font-medium text-gray-500">Available Crew</p>
                                        <p className="text-xl font-semibold text-gray-900">{total}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="p-1.5 bg-pink-100 rounded-lg">
                                            <Heart className="h-4 w-4 text-pink-600" />
                                        </div>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-xs font-medium text-gray-500">Shortlisted</p>
                                        <p className="text-xl font-semibold text-gray-900">{shortlistedCrew.length}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="p-1.5 bg-green-100 rounded-lg">
                                            <MessageSquare className="h-4 w-4 text-green-600" />
                                        </div>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-xs font-medium text-gray-500">Requests Sent</p>
                                        <p className="text-xl font-semibold text-gray-900">{Array.isArray(requestHistory) ? requestHistory.length : 0}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="p-1.5 bg-purple-100 rounded-lg">
                                            <CheckCircle className="h-4 w-4 text-purple-600" />
                                        </div>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-xs font-medium text-gray-500">Approved</p>
                                        <p className="text-xl font-semibold text-gray-900">
                                            {Array.isArray(requestHistory) ? requestHistory.filter(r => r.status === 'approved').length : 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Search and Actions */}
                        <div className="bg-white rounded-lg shadow mb-3">
                            <div className="p-3">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0">
                                    {/* Search */}
                                    <div className="flex-1 max-w-md">
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search by name, rank, or nationality..."
                                                value={filters.search}
                                                onChange={(e) => handleFilterChange('search', e.target.value)}
                                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                                            />
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={fetchApprovedCrew}
                                            className="flex items-center px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
                                        >
                                            <RefreshCw className="h-4 w-4 mr-2" />
                                            Refresh
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="bg-white rounded-lg shadow mb-3">
                            <div className="p-3">
                                <div className="flex flex-wrap gap-3 items-center">
                                    <select
                                        value={filters.rank}
                                        onChange={(e) => handleFilterChange('rank', e.target.value)}
                                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 min-w-[140px]"
                                    >
                                        <option value="">All Ranks</option>
                                        {RANKS.map(rank => (
                                            <option key={rank} value={rank}>{rank}</option>
                                        ))}
                                    </select>

                                    <input
                                        type="text"
                                        placeholder="Nationality"
                                        value={filters.nationality}
                                        onChange={(e) => handleFilterChange('nationality', e.target.value)}
                                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 min-w-[120px]"
                                    />

                                    <select
                                        value={filters.vesselType}
                                        onChange={(e) => handleFilterChange('vesselType', e.target.value)}
                                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 min-w-[140px]"
                                    >
                                        <option value="">All Vessel Types</option>
                                        {VESSEL_TYPES.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>

                                    <input
                                        type="date"
                                        placeholder="Availability Date"
                                        value={filters.availabilityDate}
                                        onChange={(e) => handleFilterChange('availabilityDate', e.target.value)}
                                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 min-w-[160px]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Crew Table */}
                        <div className="mb-3">
                            {/* Tab Switcher */}
                            <div className="bg-white rounded-lg shadow mb-3">
                                <div className="border-b border-gray-200">
                                    <nav className="flex -mb-px">
                                        <button
                                            onClick={() => {
                                                setSearchParams({});
                                                setCurrentPage(1);
                                            }}
                                            className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${activeTab === 'all'
                                                    ? 'border-primary-500 text-primary-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                                }`}
                                        >
                                            All Crew ({total})
                                        </button>
                                        <button
                                            onClick={() => {
                                                setSearchParams({ tab: 'shortlisted' });
                                                setCurrentPage(1);
                                            }}
                                            className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${activeTab === 'shortlisted'
                                                    ? 'border-primary-500 text-primary-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                                }`}
                                        >
                                            Shortlisted ({shortlistedCrew.length})
                                        </button>
                                        <button
                                            onClick={() => {
                                                setSearchParams({ tab: 'requests' });
                                                setCurrentPage(1);
                                            }}
                                            className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${activeTab === 'requests'
                                                    ? 'border-primary-500 text-primary-600'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                                }`}
                                        >
                                            My Requests ({requestHistory.length})
                                        </button>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Content */}
                            <div className="w-full">
                                {loading ? (
                                    <div className="bg-white rounded-lg shadow">
                                        <div className="p-12 text-center">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
                                                <p className="text-gray-600 font-medium">Loading crew data...</p>
                                                <p className="text-sm text-gray-500 mt-2">Please wait, this may take a few seconds</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : activeTab === 'requests' ? null : (() => {
                                    const displayedCrews = getDisplayedCrews();
                                    console.log('[RENDER CHECK]', {
                                        activeTab,
                                        loading,
                                        displayedCrewsLength: displayedCrews.length,
                                        crewsLength: crews.length,
                                        total,
                                        willShowEmpty: displayedCrews.length === 0
                                    });
                                    
                                    return displayedCrews.length === 0 ? (
                                        <div className="bg-white rounded-lg shadow">
                                            <div className="text-center py-12">
                                                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                                <p className="text-gray-500">
                                                    {activeTab === 'shortlisted'
                                                        ? 'No shortlisted crew members found'
                                                        : total > 0 
                                                            ? `Found ${total} crew members, but data is loading. Please refresh.`
                                                            : 'No crew found. Try adjusting filters or refresh.'}
                                                </p>
                                                {total > 0 && displayedCrews.length === 0 && (
                                                    <button
                                                        onClick={() => {
                                                            console.log('[MANUAL REFRESH] Triggering fetch...');
                                                            fetchApprovedCrew();
                                                        }}
                                                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                                    >
                                                        Refresh Data
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                    <div className="bg-white rounded-lg shadow overflow-hidden">
                                        <div className="px-4 py-2 border-b border-gray-200">
                                            <h3 className="text-sm font-medium text-gray-900">
                                                {activeTab === 'shortlisted' ? 'Shortlisted Crew Members' : 'Available Crew Members'}
                                            </h3>
                                        </div>
                                        <div className="overflow-x-auto max-h-96 overflow-y-auto">
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Crew Member
                                                        </th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Rank
                                                        </th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Nationality
                                                        </th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Available Date
                                                        </th>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Vessel Type
                                                        </th>
                                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                                                            Status
                                                        </th>
                                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">
                                                            Contract Document
                                                        </th>
                                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                                                            Assign Vessel
                                                        </th>
                                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                                                            Swap
                                                        </th>
                                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">
                                                            Actions
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white divide-y divide-gray-200">
                                                    {getDisplayedCrews().map((crew) => {
                                                        const crewIdStr = String(crew._id);
                                                        const highlightIdStr = highlightedCrewId ? String(highlightedCrewId) : null;
                                                        const isHighlighted = highlightIdStr === crewIdStr;

                                                        console.log(`[ROW RENDER] Crew ${crew.fullName}:`, {
                                                            crewId: crewIdStr,
                                                            highlightId: highlightIdStr,
                                                            isHighlighted
                                                        });

                                                        return (
                                                            <tr
                                                                key={crew._id}
                                                                id={`crew-row-${crew._id}`}
                                                                data-crew-id={crew._id}
                                                                className={`transition-all duration-500 ${isHighlighted
                                                                        ? 'bg-yellow-200 border-l-4 border-yellow-600 shadow-xl'
                                                                        : pendingContractUploads[crew._id]
                                                                            ? 'bg-red-50 border-l-4 border-red-500 hover:bg-red-100'
                                                                            : 'hover:bg-gray-50'
                                                                    }`}
                                                                style={isHighlighted ? {
                                                                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                                                                    backgroundColor: '#fef3c7',
                                                                    borderLeft: '6px solid #f59e0b',
                                                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                                                                    transform: 'scale(1.01)',
                                                                    zIndex: 10,
                                                                    position: 'relative'
                                                                } : {}}
                                                            >
                                                                <td className="px-4 py-1 whitespace-nowrap">
                                                                    <div className="flex items-center">
                                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center shadow-lg mr-4">
                                                                            <span className="text-sm font-bold text-white">
                                                                                {crew.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                                                                            </span>
                                                                        </div>
                                                                        <div>
                                                                            <div className="flex items-center gap-2">
                                                                                <div className="text-sm font-medium text-gray-900">{crew.fullName}</div>
                                                                                {pendingContractUploads[crew._id] && (
                                                                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white border border-red-700 animate-pulse" title="Contract document and flight booking request required">
                                                                                        ⚠️ URGENT
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                            <div className="text-sm text-gray-500">{crew.currentLocation}</div>
                                                                            {pendingContractUploads[crew._id] && (
                                                                                <div className="text-xs text-red-600 font-semibold mt-1">
                                                                                    📄 Contract & Flight Booking Required
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-1 whitespace-nowrap">
                                                                    <div className="flex items-center">
                                                                        <User className="h-4 w-4 mr-2 text-blue-500" />
                                                                        <span className="text-sm text-gray-900 font-medium">{crew.rank}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-1 whitespace-nowrap">
                                                                    <div className="flex items-center">
                                                                        <Globe className="h-4 w-4 mr-2 text-green-500" />
                                                                        <span className="text-sm text-gray-900">{crew.nationality}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-1 whitespace-nowrap">
                                                                    <div className="flex items-center">
                                                                        <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                                                                        <span className="text-sm text-gray-900">{formatDate(crew.availabilityDate)}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-1 whitespace-nowrap">
                                                                    <div className="flex items-center">
                                                                        <Ship className="h-4 w-4 mr-2 text-orange-500" />
                                                                        <span className="text-sm text-gray-900">{crew.preferredVesselType || 'Any'}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-4 whitespace-nowrap text-center">
                                                                    <div className="flex items-center justify-center">
                                                                        {isCrewAssigned(crew._id) ? (
                                                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
                                                                                <Anchor className="h-3 w-3 mr-1" />
                                                                                Assigned
                                                                            </span>
                                                                        ) : isShortlisted(crew._id) ? (
                                                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">
                                                                                <Heart className="h-3 w-3 mr-1 fill-current" />
                                                                                Shortlisted
                                                                            </span>
                                                                        ) : (
                                                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                                                                                Available
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-4 whitespace-nowrap text-center">
                                                                    <div className="flex flex-col items-center justify-center gap-2">
                                                                        {(() => {
                                                                            const hasContract = crew.documents?.contract;
                                                                            const crewIdStr = String(crew._id);
                                                                            const highlightIdStr = highlightedCrewId ? String(highlightedCrewId) : null;
                                                                            const isHighlighted = highlightIdStr === crewIdStr;

                                                                            if (isHighlighted) {
                                                                                console.log(`[CONTRACT COLUMN] HIGHLIGHTED Crew ${crew.fullName}:`, {
                                                                                    crewId: crewIdStr,
                                                                                    highlightId: highlightIdStr,
                                                                                    hasContract
                                                                                });
                                                                            }

                                                                            if (isHighlighted && !hasContract) {
                                                                                const existingBooking = hasBookingRequest(crew._id);
                                                                                return (
                                                                                    <div className="flex flex-col items-center gap-2">
                                                                                        <div className="px-3 py-1.5 bg-yellow-500 text-white rounded-lg text-xs font-bold animate-pulse">
                                                                                            ⚠️ Contract Upload Required
                                                                                        </div>
                                                                                        <div className="flex flex-col items-center gap-1">
                                                                                            <label
                                                                                                htmlFor={`contract-upload-${crew._id}`}
                                                                                                className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
                                                                                                    existingBooking
                                                                                                        ? 'text-white bg-blue-600 hover:bg-blue-700 cursor-pointer'
                                                                                                        : 'text-gray-400 bg-gray-300 cursor-not-allowed'
                                                                                                }`}
                                                                                                title={existingBooking ? 'Upload contract document' : 'Please send booking request first'}
                                                                                            >
                                                                                                <Upload className="h-3 w-3 mr-1" />
                                                                                                Upload Contract
                                                                                            </label>
                                                                                            <input
                                                                                                id={`contract-upload-${crew._id}`}
                                                                                                type="file"
                                                                                                accept=".pdf,.jpg,.jpeg,.png"
                                                                                                onChange={(e) => handleContractFileChange(crew._id, e)}
                                                                                                disabled={!existingBooking}
                                                                                                className="hidden"
                                                                                            />
                                                                                            {contractFileInputs[crew._id] && (
                                                                                                <div className="flex flex-col items-center gap-1">
                                                                                                    <span className="text-xs text-gray-600 truncate max-w-[120px]">
                                                                                                        {contractFileInputs[crew._id].name}
                                                                                                    </span>
                                                                                                    <button
                                                                                                        onClick={() => handleUploadContract(crew._id)}
                                                                                                        disabled={uploadingContract[crew._id] || !existingBooking}
                                                                                                        className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                                                                                                    >
                                                                                                        {uploadingContract[crew._id] ? 'Uploading...' : 'Submit'}
                                                                                                    </button>
                                                                                                </div>
                                                                                            )}
                                                                                        </div>
                                                                                    </div>
                                                                                );
                                                                            }

                                                                            // Always show Upload button only (no "Available" badge)
                                                                            // Button is disabled until booking request is sent
                                                                            const existingBooking = hasBookingRequest(crew._id);
                                                                            return (
                                                                                <div className="flex flex-col items-center gap-2">
                                                                                    <div className="flex flex-col items-center gap-1">
                                                                                        <label
                                                                                            htmlFor={`contract-upload-${crew._id}`}
                                                                                            className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
                                                                                                existingBooking
                                                                                                    ? 'text-white bg-blue-600 hover:bg-blue-700 cursor-pointer'
                                                                                                    : 'text-gray-400 bg-gray-300 cursor-not-allowed opacity-60'
                                                                                            }`}
                                                                                            title={existingBooking ? 'Upload contract document' : 'Please send booking request first'}
                                                                                        >
                                                                                            <Upload className="h-3 w-3 mr-1" />
                                                                                            Upload
                                                                                        </label>
                                                                                        <input
                                                                                            id={`contract-upload-${crew._id}`}
                                                                                            type="file"
                                                                                            accept=".pdf,.jpg,.jpeg,.png"
                                                                                            onChange={(e) => handleContractFileChange(crew._id, e)}
                                                                                            disabled={!existingBooking}
                                                                                            className="hidden"
                                                                                        />
                                                                                        {contractFileInputs[crew._id] && (
                                                                                            <div className="flex flex-col items-center gap-1">
                                                                                                <span className="text-xs text-gray-600 truncate max-w-[120px]">
                                                                                                    {contractFileInputs[crew._id].name}
                                                                                                </span>
                                                                                                <button
                                                                                                    onClick={() => handleUploadContract(crew._id)}
                                                                                                    disabled={uploadingContract[crew._id] || !existingBooking}
                                                                                                    className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                                                                                                >
                                                                                                    {uploadingContract[crew._id] ? 'Uploading...' : 'Submit'}
                                                                                                </button>
                                                                                            </div>
                                                                                        )}
                                                                                    </div>
                                                                                </div>
                                                                            );
                                                                        })()}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-4 whitespace-nowrap text-center">
                                                                    <div className="flex items-center justify-center">
                                                                        {!isCrewAssigned(crew._id) && (() => {
                                                                            const hasContract = crew.documents?.contract;
                                                                            const existingBooking = hasBookingRequest(crew._id);
                                                                            // Always disable until booking request is sent AND contract is uploaded AND admin approval
                                                                            // For now, keep it disabled - will be enabled through proper workflow
                                                                            const shouldDisable = true; // Always disabled - enabled only after proper approval workflow
                                                                            console.log(`Rendering Assign Vessel button for ${crew.fullName} (${crew._id}):`, shouldDisable ? 'DISABLED' : 'ENABLED', { hasContract, existingBooking });
                                                                            return (
                                                                                <button
                                                                                    onClick={() => handleAssignVessel(crew)}
                                                                                    disabled={shouldDisable}
                                                                                    className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md transition-colors ${shouldDisable
                                                                                            ? 'text-gray-400 bg-gray-300 cursor-not-allowed opacity-60'
                                                                                            : 'text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
                                                                                        }`}
                                                                                    title={existingBooking ? 'Booking request sent - wait for admin approval' : 'Send booking request first to assign vessel'}
                                                                                >
                                                                                    <Plus className="h-3 w-3 mr-1" />
                                                                                    Assign Vessel
                                                                                </button>
                                                                            );
                                                                        })()}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-4 whitespace-nowrap text-center">
                                                                    <div className="flex items-center justify-center">
                                                                        {isCrewAssigned(crew._id) && (
                                                                            <button
                                                                                onClick={() => handleSwapCrew(crew)}
                                                                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
                                                                            >
                                                                                <ArrowRightLeft className="h-3 w-3 mr-1" />
                                                                                Swap
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-4 whitespace-nowrap text-center">
                                                                    <div className="flex items-center justify-center gap-2 flex-wrap">
                                                                        <button
                                                                            onClick={() => handleViewDetails(crew._id)}
                                                                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                                                                        >
                                                                            <Eye className="h-3 w-3 mr-1" />
                                                                            View
                                                                        </button>
                                                                        <button
                                                                            onClick={() => handleShortlist(crew._id)}
                                                                            className={`inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded-md transition-colors ${isShortlisted(crew._id)
                                                                                    ? 'border-red-300 text-red-700 bg-red-50 hover:bg-red-100'
                                                                                    : 'border-gray-300 text-gray-700 bg-gray-50 hover:bg-gray-100'
                                                                                }`}
                                                                        >
                                                                            <Heart className={`h-3 w-3 mr-1 ${isShortlisted(crew._id) ? 'fill-current' : ''}`} />
                                                                            {isShortlisted(crew._id) ? 'Remove' : 'Shortlist'}
                                                                        </button>
                                                                        {(() => {
                                                                            const existingBooking = hasBookingRequest(crew._id);
                                                                            return (
                                                                                <button
                                                                                    onClick={() => handleBooking(crew._id)}
                                                                                    disabled={!!existingBooking}
                                                                                    className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md transition-colors ${existingBooking
                                                                                            ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                                                            : 'text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
                                                                                        }`}
                                                                                    title={existingBooking ? `Booking request already sent (Status: ${existingBooking.status})` : 'Book this candidate'}
                                                                                >
                                                                                    <Calendar className="h-3 w-3 mr-1" />
                                                                                    {existingBooking ? 'Booking Sent' : 'Booking'}
                                                                                </button>
                                                                            );
                                                                        })()}
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    );
                                })()}

                                {/* Requests Tab View */}
                                {activeTab === 'requests' && (
                                    <div className="bg-white rounded-lg shadow overflow-hidden">
                                        <div className="px-4 py-2 border-b border-gray-200">
                                            <h3 className="text-sm font-medium text-gray-900">My Requests</h3>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crew Member</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Request Type</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Meeting Link</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Flight Ticket</th>
                                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white divide-y divide-gray-200">
                                                    {Array.isArray(requestHistory) && requestHistory.length > 0 ? (
                                                        requestHistory.map((request) => (
                                                            <tr key={request._id} className="hover:bg-gray-50">
                                                                <td className="px-4 py-3 whitespace-nowrap">
                                                                    <div className="text-sm font-medium text-gray-900">
                                                                        {request.crew?.fullName || request.crewName || 'N/A'}
                                                                    </div>
                                                                    <div className="text-xs text-gray-500">
                                                                        {request.crew?.rank || 'N/A'}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-3 whitespace-nowrap">
                                                                    <div className="text-sm text-gray-900">{request.requestType || 'N/A'}</div>
                                                                </td>
                                                                <td className="px-4 py-3 whitespace-nowrap">
                                                                    <div className={`text-xs px-2 py-1 rounded inline-block ${request.status === 'approved' || request.status === 'approved_to_view' ? 'bg-green-100 text-green-800' :
                                                                            request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                                request.status === 'hold' ? 'bg-orange-100 text-orange-800' :
                                                                                    request.status === 'interview_scheduled' ? 'bg-purple-100 text-purple-800' :
                                                                                        request.status === 'hired' ? 'bg-blue-100 text-blue-800' :
                                                                                            request.status === 'contract_requested' ? 'bg-yellow-100 text-yellow-800' :
                                                                                                request.status === 'contract_uploaded' ? 'bg-blue-100 text-blue-800' :
                                                                                                    request.status === 'onboarded' ? 'bg-green-100 text-green-800' :
                                                                                                        'bg-red-100 text-red-800'
                                                                        }`}>
                                                                        {request.status === 'approved_to_view' ? 'Approved to View' :
                                                                            request.status === 'interview_scheduled' ? 'Interview Scheduled' :
                                                                                request.status === 'contract_requested' ? 'Contract Requested' :
                                                                                    request.status === 'contract_uploaded' ? 'Contract Uploaded' :
                                                                                        request.status === 'onboarded' ? 'Successfully Onboarded' :
                                                                                            request.status || 'Unknown'}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-3 whitespace-nowrap">
                                                                    <div className="text-sm text-gray-900">
                                                                        {formatDate(request.requestedAt || request.createdAt)}
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-3 whitespace-nowrap">
                                                                    {request.meetingLink ? (
                                                                        <div className="flex flex-col gap-1">
                                                                            <a
                                                                                href={request.meetingLink}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="text-sm text-blue-600 hover:text-blue-800 underline flex items-center"
                                                                            >
                                                                                <Calendar className="h-3 w-3 mr-1" />
                                                                                Join Meeting
                                                                            </a>
                                                                            {request.meetingNotes && (
                                                                                <div className="text-xs text-gray-600 mt-1" title={request.meetingNotes}>
                                                                                    <span className="font-medium">Notes: </span>
                                                                                    <span className="truncate max-w-[200px] block">{request.meetingNotes}</span>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-sm text-gray-400">-</span>
                                                                    )}
                                                                </td>
                                                                <td className="px-4 py-3 whitespace-nowrap">
                                                                    {request.status === 'onboarded' && request.flightTicket ? (
                                                                        <div className="text-sm">
                                                                            {request.flightTicket.documentUrl ? (
                                                                                <button
                                                                                    onClick={() => handleDownloadFlightTicket(request._id)}
                                                                                    className="text-green-600 hover:text-green-800 underline flex items-center"
                                                                                >
                                                                                    <Download className="h-3 w-3 mr-1" />
                                                                                    Download
                                                                                </button>
                                                                            ) : (
                                                                                <span className="text-gray-400 text-xs">Available</span>
                                                                            )}
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-sm text-gray-400">-</span>
                                                                    )}
                                                                </td>
                                                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                                                    <div className="flex items-center justify-center gap-2 flex-wrap">
                                                                        {request.status === 'approved_to_view' && (
                                                                            <>
                                                                                <button
                                                                                    onClick={() => handleHoldCandidate(request._id)}
                                                                                    className="px-2 py-1 text-xs bg-orange-600 text-white rounded hover:bg-orange-700"
                                                                                >
                                                                                    Hold
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => handleScheduleInterview(request._id)}
                                                                                    className="px-2 py-1 text-xs bg-purple-600 text-white rounded hover:bg-purple-700"
                                                                                >
                                                                                    Schedule Interview
                                                                                </button>
                                                                            </>
                                                                        )}
                                                                        {request.status === 'interview_scheduled' && (
                                                                            <>
                                                                                <button
                                                                                    onClick={() => handleMarkHired(request._id)}
                                                                                    className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                                                                                >
                                                                                    Mark as Hired
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => handleMarkRejected(request._id)}
                                                                                    className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                                                                                >
                                                                                    Mark as Rejected
                                                                                </button>
                                                                            </>
                                                                        )}
                                                                        {request.status === 'contract_requested' && (
                                                                            <span className="text-xs text-yellow-600 font-medium">
                                                                                Upload Contract Required
                                                                            </span>
                                                                        )}
                                                                        {request.status === 'onboarded' && (
                                                                            <>
                                                                                {request.flightTicket && request.flightTicket.documentUrl && (
                                                                                    <button
                                                                                        onClick={() => handleDownloadFlightTicket(request._id)}
                                                                                        className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-1"
                                                                                        title="Download Flight Ticket"
                                                                                    >
                                                                                        <Download className="h-3 w-3" />
                                                                                        Download Ticket
                                                                                    </button>
                                                                                )}
                                                                                {(request.vesselAssignmentRequested || !request.vesselAssigned) && (
                                                                                    <button
                                                                                        onClick={() => handleAssignVesselFromRequest(request._id)}
                                                                                        className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                                                                                        title="Assign Vessel"
                                                                                    >
                                                                                        Assign Vessel
                                                                                    </button>
                                                                                )}
                                                                                {request.vesselAssigned && (
                                                                                    <span className="text-xs text-green-600 font-medium">
                                                                                        ✓ Vessel Assigned
                                                                                    </span>
                                                                                )}
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="7" className="px-4 py-8 text-center">
                                                                <MessageSquare className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                                                <p className="text-sm text-gray-500">No requests found</p>
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Actions & Info - Bottom Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                            {/* Quick Actions */}
                            <div className="lg:col-span-2 bg-white rounded-lg shadow">
                                <div className="px-4 py-2 border-b border-gray-200">
                                    <h3 className="text-sm font-medium text-gray-900">Quick Actions & Info</h3>
                                </div>
                                <div className="p-3">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="space-y-2">
                                            <h4 className="text-xs font-medium text-gray-700">Your Stats</h4>
                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg">
                                                    <span className="text-xs text-gray-600">Available Crew:</span>
                                                    <span className="font-bold text-blue-600 text-sm">{total}</span>
                                                </div>
                                                <div className="flex justify-between items-center p-2 bg-red-50 rounded-lg">
                                                    <span className="text-xs text-gray-600">Shortlisted:</span>
                                                    <span className="font-bold text-red-600 text-sm">{shortlistedCrew.length}</span>
                                                </div>
                                                <div className="flex justify-between items-center p-2 bg-green-50 rounded-lg">
                                                    <span className="text-xs text-gray-600">Requests Sent:</span>
                                                    <span className="font-bold text-green-600 text-sm">{Array.isArray(requestHistory) ? requestHistory.length : 0}</span>
                                                </div>
                                                <div className="flex justify-between items-center p-2 bg-purple-50 rounded-lg">
                                                    <span className="text-xs text-gray-600">Approved:</span>
                                                    <span className="font-bold text-purple-600 text-sm">
                                                        {Array.isArray(requestHistory) ? requestHistory.filter(r => r.status === 'approved').length : 0}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <h4 className="text-xs font-medium text-gray-700">Quick Filters</h4>
                                            <div className="space-y-2">
                                                <button
                                                    onClick={() => handleFilterChange('rank', 'Master / Captain')}
                                                    className="w-full text-left px-3 py-2 text-xs bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-200 border border-blue-200 font-medium"
                                                >
                                                    Show Captains Only
                                                </button>
                                                <button
                                                    onClick={() => handleFilterChange('rank', 'Chief Engineer')}
                                                    className="w-full text-left px-3 py-2 text-xs bg-gradient-to-r from-green-50 to-green-100 text-green-700 rounded-lg hover:from-green-100 hover:to-green-200 transition-all duration-200 border border-green-200 font-medium"
                                                >
                                                    Show Engineers Only
                                                </button>
                                                <button
                                                    onClick={() => setFilters({
                                                        search: '',
                                                        rank: '',
                                                        nationality: '',
                                                        vesselType: '',
                                                        availabilityDate: ''
                                                    })}
                                                    className="w-full text-left px-3 py-2 text-xs text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200 border border-gray-200 font-medium"
                                                >
                                                    Clear All Filters
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Shortlisted & Recent Requests */}
                            <div className="bg-white rounded-lg shadow">
                                <div className="px-4 py-2 border-b border-gray-200">
                                    <h3 className="text-sm font-medium text-gray-900">Shortlisted & Recent</h3>
                                </div>
                                <div className="p-3">
                                    {/* Shortlisted Crew */}
                                    <div className="mb-3">
                                        <h4 className="text-xs font-medium text-gray-700 mb-2">Shortlisted Crew</h4>
                                        <div className="space-y-1.5 max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                                            {shortlistedCrew.slice(0, 5).map((crew) => (
                                                <div key={crew._id} className="text-xs text-gray-600 border-b border-gray-200 pb-1.5">
                                                    <div className="font-medium text-gray-900">{crew.fullName}</div>
                                                    <div className="text-gray-500">{crew.rank} • {formatDate(crew.availabilityDate)}</div>
                                                </div>
                                            ))}
                                            {shortlistedCrew.length === 0 && (
                                                <div className="text-xs text-gray-500">No shortlisted crew</div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Recent Requests */}
                                    <div>
                                        <h4 className="text-xs font-medium text-gray-700 mb-2">Recent Requests</h4>
                                        <div className="space-y-1.5 max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                                            {Array.isArray(requestHistory) ? requestHistory.slice(0, 5).map((request) => (
                                                <div key={request._id} className="text-xs text-gray-600 border-b border-gray-200 pb-1.5">
                                                    <div className="font-medium text-gray-900">{request.crewName}</div>
                                                    <div className="text-gray-500">{request.requestType} • {formatDate(request.createdAt)}</div>
                                                    <div className={`text-xs px-1 py-0.5 rounded inline-block ${request.status === 'approved' || request.status === 'approved_to_view' ? 'bg-green-100 text-green-800' :
                                                            request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                request.status === 'hold' ? 'bg-orange-100 text-orange-800' :
                                                                    request.status === 'interview_scheduled' ? 'bg-purple-100 text-purple-800' :
                                                                        request.status === 'hired' ? 'bg-blue-100 text-blue-800' :
                                                                            request.status === 'contract_requested' ? 'bg-yellow-100 text-yellow-800' :
                                                                                request.status === 'contract_uploaded' ? 'bg-blue-100 text-blue-800' :
                                                                                    request.status === 'onboarded' ? 'bg-green-100 text-green-800' :
                                                                                        'bg-red-100 text-red-800'
                                                        }`}>
                                                        {request.status === 'approved_to_view' ? 'Approved to View' :
                                                            request.status === 'interview_scheduled' ? 'Interview Scheduled' :
                                                                request.status === 'contract_requested' ? 'Contract Requested' :
                                                                    request.status === 'contract_uploaded' ? 'Contract Uploaded' :
                                                                        request.status || 'Unknown'}
                                                    </div>
                                                    {request.meetingLink && (
                                                        <a
                                                            href={request.meetingLink}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-xs text-blue-600 hover:text-blue-800 underline ml-1"
                                                        >
                                                            Join Meeting
                                                        </a>
                                                    )}
                                                </div>
                                            )) : null}
                                            {(!Array.isArray(requestHistory) || requestHistory.length === 0) && (
                                                <div className="text-xs text-gray-500">No requests sent</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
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
                    </div>
                </div>
            </div>

            {/* Crew Detail Modal */}
            {showDetailModal && (
                <div
                    className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            setShowDetailModal(false);
                            setSidebarOpen(true);
                        }
                    }}
                >
                    <div className="relative mx-auto  pb-5 border w-full max-w-4xl shadow-2xl rounded-xl bg-white max-h-[90vh] overflow-y-auto">
                        <div className="">
                            <div className="bg-gradient-to-r from-blue-300 to-blue-700 rounded-lg p-4 mb-6">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-semibold text-white text-center flex-1">Crew Profile</h3>
                                    <button
                                        onClick={() => {
                                            setShowDetailModal(false);
                                            // Restore sidebar when modal closes
                                            setSidebarOpen(true);
                                        }}
                                        className="text-white hover:text-gray-200 ml-4"
                                    >
                                        <X className="h-6 w-6" />
                                    </button>
                                </div>
                            </div>

                            {!selectedCrew ? (
                                <div className="flex flex-col items-center justify-center gap-3 py-16 min-h-[320px] text-center">
                                    <svg className="animate-spin h-12 w-12 text-blue-600" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                    </svg>
                                    <p className="text-sm font-medium text-blue-700">Loading crew profile...</p>
                                </div>
                            ) : (
                                <>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-5">
                                {/* Personal Information */}
                                <div>
                                    <h4 className="text-md font-semibold text-gray-900 mb-3">Personal Information</h4>
                                    <div className="space-y-2">
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Name:</span>
                                            <span className="text-gray-900">{selectedCrew.fullName}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Rank:</span>
                                            <span className="text-gray-900">{selectedCrew.rank}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Nationality:</span>
                                            <span className="text-gray-900">{selectedCrew.nationality}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Location:</span>
                                            <span className="text-gray-900">{selectedCrew.currentLocation}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Available:</span>
                                            <span className="text-gray-900">{formatDate(selectedCrew.availabilityDate)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Professional Information */}
                                <div className=''>
                                    <h4 className="text-md font-semibold text-gray-900 mb-3">Professional Information</h4>
                                    <div className="space-y-2">
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Vessel Type:</span>
                                            <span className="text-gray-900">{selectedCrew.preferredVesselType || 'Not specified'}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-medium text-gray-700 w-32">Status:</span>
                                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Approved</span>
                                        </div>
                                    </div>

                                    {/* Assignment Information */}
                                    {isCrewAssigned(selectedCrew._id) && (() => {
                                        const assignment = getCrewAssignment(selectedCrew._id);
                                        return (
                                            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                                <h5 className="font-semibold text-blue-900 mb-2 flex items-center">
                                                    <Anchor className="h-4 w-4 mr-2" />
                                                    Current Assignment
                                                </h5>
                                                <div className="space-y-1 text-sm">
                                                    <div className="flex">
                                                        <span className="font-medium text-blue-700 w-24">Vessel:</span>
                                                        <span className="text-blue-900">{assignment.vessel?.name || 'N/A'}</span>
                                                    </div>
                                                    <div className="flex">
                                                        <span className="font-medium text-blue-700 w-24">Joining Date:</span>
                                                        <span className="text-blue-900">{formatDate(assignment.joiningDate)}</span>
                                                    </div>
                                                    {assignment.joiningPort && (
                                                        <div className="flex">
                                                            <span className="font-medium text-blue-700 w-24">Port:</span>
                                                            <span className="text-blue-900">{assignment.joiningPort}</span>
                                                        </div>
                                                    )}
                                                    {assignment.joiningLocation && (
                                                        <div className="flex">
                                                            <span className="font-medium text-blue-700 w-24">Location:</span>
                                                            <span className="text-blue-900">{assignment.joiningLocation}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex">
                                                        <span className="font-medium text-blue-700 w-24">Status:</span>
                                                        <span className={`px-2 py-0.5 text-xs rounded-full ${assignment.status === 'Active' ? 'bg-green-100 text-green-800' :
                                                                assignment.status === 'Pending Joining' ? 'bg-yellow-100 text-yellow-800' :
                                                                    'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {assignment.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })()}

                                    {selectedCrew.seaTimeSummary && (
                                        <div className="mt-4">
                                            <h5 className="font-medium text-gray-700 mb-2">Experience:</h5>
                                            <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedCrew.seaTimeSummary}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Documents Section */}
                            <div className="mt-6 px-5">
                                <h4 className="text-md font-semibold text-gray-900 mb-4">Available Documents</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(selectedCrew.documents || {})
                                        .filter(([docType]) => {
                                            // Filter to show only viewable documents
                                            const allowedDocs = ['cv', 'passport', 'cdc', 'stcw', 'coc', 'seamanBook', 'visa', 'photo'];
                                            const additionalAllowedDocs = ['aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];
                                            return allowedDocs.includes(docType) || additionalAllowedDocs.includes(docType);
                                        })
                                        .map(([docType, doc]) => {
                                            // Required documents: only cv and passport
                                            const requiredDocs = ['cv', 'passport'];
                                            const isRequired = requiredDocs.includes(docType);

                                            return (
                                                <div key={docType} className={`border-2 rounded-xl p-4 transition-all duration-200 hover:shadow-md ${doc ? 'border-green-200 bg-gradient-to-br from-green-50 to-green-100' : 'border-red-200 bg-gradient-to-br from-red-50 to-red-100'}`}>
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex-1">
                                                            <div className="flex items-center space-x-3 mb-2">
                                                                <div className={`p-2 rounded-lg ${doc ? 'bg-green-200' : 'bg-red-200'}`}>
                                                                    {doc ? (
                                                                        <CheckCircle className="h-5 w-5 text-green-700" />
                                                                    ) : (
                                                                        <AlertCircle className="h-5 w-5 text-red-700" />
                                                                    )}
                                                                </div>
                                                                <div>
                                                                    {isRequired ? (
                                                                        <>
                                                                            <p className="text-sm font-semibold text-gray-900 capitalize">{docType.replace(/([A-Z])/g, ' $1').trim()}</p>
                                                                            <p className="text-xs text-gray-600">
                                                                                {doc ? 'Available' : 'Not Available'}
                                                                            </p>
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <p className="text-sm font-semibold text-gray-900 break-all">{doc ? doc.name : 'Not Available'}</p>
                                                                            <p className="text-xs text-gray-600">
                                                                                {doc ? 'Optional Document' : 'Not Available'}
                                                                            </p>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {!doc && (
                                                                <div className="ml-11">
                                                                    <p className="text-xs text-red-600 bg-red-100/50 px-2 py-1 rounded-md inline-block">
                                                                        Missing Document
                                                                    </p>
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="flex flex-col items-end space-y-2">
                                                            {docType === 'cv' ? (
                                                                doc ? (
                                                                    <div className="flex flex-col space-y-2">
                                                                        <button
                                                                            onClick={() => handleViewCertificate(selectedCrew._id, docType)}
                                                                            className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs font-medium"
                                                                            title="View CV (Watermarked)"
                                                                        >
                                                                            <Eye className="h-3 w-3" />
                                                                            <span>View CV</span>
                                                                        </button>
                                                                        {(hasApprovedRequest(selectedCrew._id) || (selectedCrew?.approvedForClients && selectedCrew?.priority)) && selectedCrew?.documents?.cv?.canDownload !== false ? (
                                                                            <button
                                                                                onClick={() => handleDownloadCV(selectedCrew._id)}
                                                                                className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium"
                                                                                title="Download CV (Watermarked)"
                                                                            >
                                                                                <Download className="h-3 w-3" />
                                                                                <span>Download CV</span>
                                                                            </button>
                                                                        ) : (
                                                                            <button
                                                                                disabled
                                                                                className="flex items-center space-x-1 px-3 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed text-xs font-medium"
                                                                                title={hasApprovedRequest(selectedCrew._id) ? "CV download available after admin approval" : "CV download requires admin approval of your request or 'Approve for Client View' and 'Mark as Priority' to be enabled by admin"}
                                                                            >
                                                                                <Download className="h-3 w-3" />
                                                                                <span>Download CV</span>
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-center">
                                                                        <div className="text-red-500 text-xs bg-red-100 px-2 py-1 rounded-md">
                                                                            ❌ Not Available
                                                                        </div>
                                                                        <p className="text-xs text-red-500 mt-1">Missing Document</p>
                                                                    </div>
                                                                )
                                                            ) : doc ? (
                                                                <button
                                                                    onClick={() => handleViewCertificate(selectedCrew._id, docType)}
                                                                    className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium"
                                                                    title="View Document (Watermarked)"
                                                                >
                                                                    <Eye className="h-3 w-3" />
                                                                    <span>View</span>
                                                                </button>
                                                            ) : (
                                                                <div className="text-center">
                                                                    <div className="text-red-500 text-xs bg-red-100 px-2 py-1 rounded-md">
                                                                        ❌ Not Available
                                                                    </div>
                                                                    <p className="text-xs text-red-500 mt-1">Missing Document</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                </div>

                                {/* Document Access Notice */}
                                {/* <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                    <div className="flex items-start space-x-2">
                                        <div className="p-1 bg-blue-100 rounded-full">
                                            <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-blue-800">Document Access Policy</p>
                                            <p className="text-xs text-blue-700 mt-1">
                                                Documents are available for viewing information only. For full document access or downloads, please contact the admin team.
                                            </p>
                                        </div>
                                    </div>
                                </div> */}
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-6 flex justify-end space-x-3 flex-wrap gap-2">
                                <button
                                    onClick={() => handleShortlist(selectedCrew._id)}
                                    className={`px-4 py-2 rounded-lg ${isShortlisted(selectedCrew._id)
                                            ? 'bg-red-100 text-red-600 hover:bg-red-200'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    <Heart className={`h-4 w-4 inline mr-2 ${isShortlisted(selectedCrew._id) ? 'fill-current' : ''}`} />
                                    {isShortlisted(selectedCrew._id) ? 'Remove from Shortlist' : 'Add to Shortlist'}
                                </button>
                                {(() => {
                                    const existingBooking = hasBookingRequest(selectedCrew._id);
                                    return (
                                        <button
                                            onClick={() => handleBooking(selectedCrew._id)}
                                            disabled={!!existingBooking}
                                            className={`px-4 py-2 rounded-lg transition-colors ${existingBooking
                                                    ? 'bg-gray-400 text-white cursor-not-allowed opacity-60'
                                                    : 'bg-green-600 text-white hover:bg-green-700'
                                                }`}
                                            title={existingBooking ? `Booking request already sent (Status: ${existingBooking.status})` : 'Book this candidate'}
                                        >
                                            <Calendar className="h-4 w-4 inline mr-2" />
                                            {existingBooking ? 'Booking Sent' : 'Booking'}
                                        </button>
                                    );
                                })()}
                                <button
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        // Restore sidebar when modal closes
                                        setSidebarOpen(true);
                                    }}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                >
                                    Close
                                </button>
                            </div>
                        </>
                    )}
                        </div>
                    </div>
                </div>
            )}

            {/* Request Modal */}
            {showRequestModal && selectedCrew && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
                    <div className="relative mx-auto p-5 border w-full max-w-md shadow-2xl rounded-xl bg-white">
                        <div className="mt-3">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Send Request</h3>
                                <button
                                    onClick={() => {
                                        setShowRequestModal(false);
                                        // Close View Details modal as well
                                        setShowDetailModal(false);
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="mb-4">
                                <p className="text-sm text-gray-600">Requesting for: <strong>{selectedCrew.fullName}</strong></p>
                                <p className="text-sm text-gray-600">Rank: <strong>{selectedCrew.rank}</strong></p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Request Type</label>
                                    <select
                                        value={requestForm.requestType}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, requestType: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                    >
                                        <option value="">Select request type</option>
                                        {REQUEST_TYPES.map(type => {
                                            const existingRequest = hasExistingRequest(selectedCrew._id, type);
                                            
                                            // Check if Interview Request or Booking Request already exists (for backward compatibility with old requests)
                                            const hasInterview = hasInterviewRequest(selectedCrew._id);
                                            const hasBooking = hasBookingRequest(selectedCrew._id);
                                            
                                            // Disable "Booking and Interview Request" if either Interview or Booking request already exists
                                            let isDisabled = !!existingRequest;
                                            if (type === 'Booking and Interview Request' && (hasInterview || hasBooking)) {
                                                isDisabled = true;
                                            }
                                            
                                            return (
                                                <option
                                                    key={type}
                                                    value={type}
                                                    disabled={isDisabled}
                                                    className={isDisabled ? 'bg-gray-100 text-gray-500' : ''}
                                                >
                                                    {type}
                                                    {existingRequest ? ` (Already sent - ${existingRequest.status})` : ''}
                                                    {!existingRequest && isDisabled && type === 'Booking and Interview Request' ? ' (Another request already sent)' : ''}
                                                </option>
                                            );
                                        })}
                                    </select>
                                    {requestForm.requestType && (() => {
                                        const hasInterview = hasInterviewRequest(selectedCrew._id);
                                        const hasBooking = hasBookingRequest(selectedCrew._id);
                                        const existingRequest = hasExistingRequest(selectedCrew._id, requestForm.requestType);
                                        
                                        // Show warning if trying to select "Booking and Interview Request" when Interview or Booking already exists
                                        if (requestForm.requestType === 'Booking and Interview Request' && (hasInterview || hasBooking)) {
                                            return (
                                                <p className="mt-1 text-xs text-red-600">
                                                    You have already sent a {hasInterview ? 'Interview' : 'Booking'} Request for this crew member. Only one request can be sent at a time.
                                                </p>
                                            );
                                        }
                                        
                                        if (existingRequest) {
                                            return (
                                                <p className="mt-1 text-xs text-red-600">
                                                    You have already sent a {requestForm.requestType} request for this crew member. Please select a different request type.
                                                </p>
                                            );
                                        }
                                        
                                        return null;
                                    })()}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
                                    <select
                                        value={requestForm.urgency}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, urgency: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                    >
                                        <option value="normal">Normal</option>
                                        <option value="urgent">Urgent</option>
                                        <option value="asap">ASAP</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                    <textarea
                                        value={requestForm.message}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, message: e.target.value }))}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        placeholder="Please provide details about your request..."
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    onClick={() => {
                                        setShowRequestModal(false);
                                        // Close View Details modal as well
                                        setShowDetailModal(false);
                                    }}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitRequest}
                                    disabled={(() => {
                                        if (!requestForm.requestType) return true;
                                        const hasInterview = hasInterviewRequest(selectedCrew._id);
                                        const hasBooking = hasBookingRequest(selectedCrew._id);
                                        const existingRequest = hasExistingRequest(selectedCrew._id, requestForm.requestType);
                                        
                                        // Disable if exact request type already exists
                                        if (existingRequest) return true;
                                        
                                        // Disable "Booking and Interview Request" if Interview or Booking already exists
                                        if (requestForm.requestType === 'Booking and Interview Request' && (hasInterview || hasBooking)) return true;
                                        
                                        return false;
                                    })()}
                                    className={`px-4 py-2 rounded-lg transition-colors ${(() => {
                                        if (!requestForm.requestType) return 'bg-gray-400 text-white cursor-not-allowed opacity-60';
                                        const hasInterview = hasInterviewRequest(selectedCrew._id);
                                        const hasBooking = hasBookingRequest(selectedCrew._id);
                                        const existingRequest = hasExistingRequest(selectedCrew._id, requestForm.requestType);
                                        
                                        if (existingRequest) return 'bg-gray-400 text-white cursor-not-allowed opacity-60';
                                        if (requestForm.requestType === 'Booking and Interview Request' && (hasInterview || hasBooking)) return 'bg-gray-400 text-white cursor-not-allowed opacity-60';
                                        
                                        return 'bg-primary-600 text-white hover:bg-primary-700';
                                    })()}`}
                                >
                                    Send Request
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Assign Vessel Modal */}
            {showAssignModal && selectedCrew && (
                <div className={styles.modalOverlay} onClick={(e) => {
                    if (e.target === e.currentTarget) {
                        setShowAssignModal(false);
                    }
                }}>
                    <div className={styles.modalContainer}>
                        <div className={styles.modalContent}>
                            <div className={styles.modalHeader}>
                                <div className={styles.modalHeaderTitle}>
                                    <Anchor className="h-5 w-5 text-primary-600" />
                                    <h3 className={styles.modalTitle}>Assign Vessel</h3>
                                </div>
                                <button
                                    onClick={() => setShowAssignModal(false)}
                                    className={styles.modalCloseButton}
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>
                            <div className={styles.crewInfoBox}>
                                <p className={styles.crewInfoText}>
                                    <span className={styles.crewInfoLabel}>Crew:</span> {selectedCrew.fullName}
                                </p>
                                <p className={styles.crewInfoText}>
                                    <span className={styles.crewInfoLabel}>Rank:</span> {selectedCrew.rank}
                                </p>
                            </div>
                            <div className={styles.formFields}>
                                <div className={styles.formField}>
                                    <label className={styles.formLabel}>
                                        Vessel Name <span className={styles.requiredStar}>*</span>
                                    </label>
                                    {vessels.length === 0 ? (
                                        <div className={styles.warningBox}>
                                            <div className={styles.warningContent}>
                                                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                                                <div className={styles.warningText}>
                                                    <p className={styles.warningTitle}>
                                                        No Vessels Available
                                                    </p>
                                                    <p className={styles.warningMessage}>
                                                        Please contact admin to create and assign vessels to your account. Vessels must be created by admin first.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <select
                                                value={assignForm.vesselId}
                                                onChange={(e) => setAssignForm({ ...assignForm, vesselId: e.target.value })}
                                                className={styles.formSelect}
                                            >
                                                <option value="" disabled>-- Select Vessel --</option>
                                                {vessels.map(vessel => (
                                                    <option key={vessel._id} value={vessel._id}>
                                                        {vessel.name} {vessel.fleet?.name ? `(${vessel.fleet.name})` : ''} {vessel.vesselId ? `- ${vessel.vesselId}` : ''}
                                                    </option>
                                                ))}
                                            </select>
                                            <p className={styles.vesselInfo}>
                                                <Ship className="h-3 w-3" />
                                                <span>{vessels.length} active vessel(s) available for assignment</span>
                                            </p>
                                        </>
                                    )}
                                </div>
                                <div className={styles.formField}>
                                    <label className={styles.formLabel}>
                                        Joining Date <span className={styles.requiredStar}>*</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={assignForm.joiningDate}
                                        onChange={(e) => setAssignForm({ ...assignForm, joiningDate: e.target.value })}
                                        className={styles.formInput}
                                    />
                                </div>
                                <div className={styles.formField}>
                                    <label className={styles.formLabel}>
                                        Joining Port
                                        <span className={styles.optionalText}>(optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={assignForm.joiningPort}
                                        onChange={(e) => setAssignForm({ ...assignForm, joiningPort: e.target.value })}
                                        placeholder="Enter port name"
                                        className={styles.formInput}
                                    />
                                </div>
                                <div className={styles.formField}>
                                    <label className={styles.formLabel}>
                                        Joining Location
                                        <span className={styles.optionalText}>(optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={assignForm.joiningLocation}
                                        onChange={(e) => setAssignForm({ ...assignForm, joiningLocation: e.target.value })}
                                        placeholder="Enter location/city"
                                        className={styles.formInput}
                                    />
                                </div>
                                <div className={styles.formField}>
                                    <label className={styles.formLabel}>
                                        Joining Time
                                        <span className={styles.optionalText}>(optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={assignForm.joiningTime}
                                        onChange={(e) => setAssignForm({ ...assignForm, joiningTime: e.target.value })}
                                        placeholder="e.g., 10:00 AM"
                                        className={styles.formInput}
                                    />
                                </div>
                                <div className={styles.formField}>
                                    <label className={styles.formLabel}>
                                        Notes
                                        <span className={styles.optionalText}>(optional)</span>
                                    </label>
                                    <textarea
                                        value={assignForm.joiningNotes}
                                        onChange={(e) => setAssignForm({ ...assignForm, joiningNotes: e.target.value })}
                                        placeholder="Additional notes or instructions"
                                        rows="3"
                                        className={styles.formTextarea}
                                    />
                                </div>
                            </div>
                            <div className={styles.modalActions}>
                                <button
                                    onClick={() => setShowAssignModal(false)}
                                    className={`${styles.actionButton} ${styles.cancelButton}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitAssign}
                                    disabled={vessels.length === 0}
                                    className={`${styles.actionButton} ${styles.submitButton}`}
                                >
                                    <Anchor className="h-4 w-4" />
                                    Assign Vessel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Swap Crew Modal */}
            {showSwapModal && selectedCrew && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
                    <div className="relative mx-auto p-5 border w-full max-w-md shadow-2xl rounded-xl bg-white">
                        <div className="mt-3">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Swap Crew</h3>
                                <button
                                    onClick={() => setShowSwapModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>
                            <div className="mb-4">
                                <p className="text-sm text-gray-600">
                                    Swapping: <span className="font-semibold">{selectedCrew.fullName}</span> ({selectedCrew.rank})
                                </p>
                                {getCrewAssignment(selectedCrew._id) && (
                                    <p className="text-xs text-gray-500 mt-1">
                                        Current Vessel: {getCrewAssignment(selectedCrew._id).vessel?.name}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">New Vessel *</label>
                                    {vessels.length === 0 ? (
                                        <div className="w-full px-3 py-2 border border-yellow-300 rounded-lg bg-yellow-50">
                                            <p className="text-sm text-yellow-800">
                                                No vessels available. Please contact admin to create vessels for your account.
                                            </p>
                                        </div>
                                    ) : (
                                        <select
                                            value={swapForm.newVesselId}
                                            onChange={(e) => setSwapForm({ ...swapForm, newVesselId: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                                            style={{ minHeight: '40px' }}
                                        >
                                            <option value="">Select New Vessel</option>
                                            {vessels
                                                .filter(v => v._id !== getCrewAssignment(selectedCrew._id)?.vessel?._id)
                                                .map(vessel => (
                                                    <option key={vessel._id} value={vessel._id}>
                                                        {vessel.name} {vessel.fleet?.name ? `(${vessel.fleet.name})` : ''} {vessel.vesselId ? `- ${vessel.vesselId}` : ''}
                                                    </option>
                                                ))}
                                        </select>
                                    )}
                                    {vessels.length > 0 && (
                                        <p className="mt-1 text-xs text-gray-500">
                                            {vessels.filter(v => v._id !== getCrewAssignment(selectedCrew._id)?.vessel?._id).length} vessel(s) available
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Effective Date
                                        <span className="text-gray-500 text-xs font-normal ml-1">(optional)</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={swapForm.effectiveDate}
                                        onChange={(e) => setSwapForm({ ...swapForm, effectiveDate: e.target.value })}
                                        className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white cursor-pointer"
                                        style={{ minHeight: '44px' }}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Swap Reason
                                        <span className="text-gray-500 text-xs font-normal ml-1">(optional)</span>
                                    </label>
                                    <textarea
                                        value={swapForm.swapReason}
                                        onChange={(e) => setSwapForm({ ...swapForm, swapReason: e.target.value })}
                                        placeholder="Reason for swap (e.g., operational requirements, vessel rotation)"
                                        rows="3"
                                        className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    onClick={() => setShowSwapModal(false)}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitSwap}
                                    disabled={(() => {
                                        const currentVesselId = getCrewAssignment(selectedCrew._id)?.vessel?._id;
                                        const availableVessels = vessels.filter(v => v._id !== currentVesselId);
                                        return availableVessels.length === 0 || !swapForm.newVesselId;
                                    })()}
                                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                                >
                                    <ArrowRightLeft className="h-4 w-4" />
                                    Swap Crew
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Document Viewer Modal - View Only (No Download/Print) */}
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
                                <span className="font-medium"></span>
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
                                        {/* Check if document is an image or PDF */}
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
                                                    // For Word documents, try multiple viewing methods
                                                    const token = localStorage.getItem('token');
                                                    const endpoint = documentType === 'cv'
                                                        ? `/client/crew/${currentCrewId}/cv`
                                                        : `/client/crew/${currentCrewId}/certificate/${documentType}`;
                                                    
                                                    const backendUrl = getFullApiUrl(endpoint);
                                                    const isLocalhost = window.location.origin.includes('localhost');
                                                    
                                                    // For production, use Office Online Viewer
                                                    // For localhost, try Google Docs Viewer or direct blob
                                                    let viewerUrl = '';
                                                    if (!isLocalhost) {
                                                        // Production: Use Microsoft Office Online Viewer
                                                        const fullUrl = `${window.location.origin}${backendUrl}${token ? `?token=${encodeURIComponent(token)}` : ''}`;
                                                        viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fullUrl)}`;
                                                    } else {
                                                        // Localhost: Try Google Docs Viewer with the blob URL
                                                        // Convert blob URL to a format Google Docs can use
                                                        // Note: Google Docs Viewer works better with publicly accessible URLs
                                                        // For localhost, we'll use the blob URL directly and let browser handle it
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
                                                                // Localhost: Try blob URL directly (browser may handle it)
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
                                                                    <div className="flex gap-3">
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
    );
};

export default ClientPortal;
