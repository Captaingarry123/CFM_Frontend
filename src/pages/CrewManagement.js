import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api, getFullApiUrl } from '../utils/api';
import NotificationService from '../services/notificationService';
import FixedSidebar from '../components/FixedSidebar';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import { useSidebar } from '../contexts/SidebarContext';
import toast from 'react-hot-toast';
import '../components/PageLayout.css';
import { 
  Ship, 
  LogOut, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Check, 
  X, 
  AlertTriangle,
  Tag,
  Calendar,
  MapPin,
  Phone,
  Mail,
  FileText,
  Users,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Plus,
  Upload,
  MoreVertical,
  Printer,
  CheckCircle,
  AlertCircle,
  Trash2
} from 'lucide-react';

const RANKS = [
  'Master / Captain', 'Chief Officer', '2nd Officer', '3rd Officer',
  'Chief Engineer', '2nd Engineer', 'ETO', 'AB (Able Seaman)',
  'OS (Ordinary Seaman)', 'Bosun', 'Motorman', 'Oiler',
  'Cook / Chief Cook', 'Messman', 'Deck Cadet', 'Engine Cadet',
  'Welder / Fitter', 'Rigger', 'Crane Operator', 'HLO / HDA',
  'Marine Electrician', 'Safety Officer', 'Yacht Skipper / Delivery Crew',
  'Project Engineer', 'Marine Surveyor', 'Others'
];

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending Review', color: 'yellow' },
  { value: 'approved', label: 'Approved', color: 'green' },
  { value: 'rejected', label: 'Rejected', color: 'red' },
  { value: 'missing_docs', label: 'Missing Documents', color: 'orange' }
];

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia',
  'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
  'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
  'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic', 'Chad',
  'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic',
  'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea',
  'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana',
  'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland',
  'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan',
  'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya',
  'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta',
  'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia',
  'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
  'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau',
  'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
  'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
  'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone',
  'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan',
  'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania',
  'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu',
  'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu',
  'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
];

const PRIORITY_TAGS = [
  'Yacht', 'Barge', 'AHTS', 'Tanker', 'Urgent', 'Fast-track', 'High Priority', 'Offshore'
];

const CrewManagementContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [crews, setCrews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isApiCallInProgress, setIsApiCallInProgress] = useState(false);
  const [lastRefreshTime, setLastRefreshTime] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [maxRetries] = useState(3);
  const [connectionStatus, setConnectionStatus] = useState('connected'); // 'connected', 'disconnected', 'retrying'
  const fetchCrewsRef = useRef(false);
  const [approvedCount, setApprovedCount] = useState(0); // Total approved count from dashboard (includes all approved crew)
  const [pendingCount, setPendingCount] = useState(0); // Total pending count from dashboard
  const [missingDocsCount, setMissingDocsCount] = useState(0); // Total missing docs count from dashboard
  const [selectedCrew, setSelectedCrew] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [crewToDelete, setCrewToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  const [showCVReuploadModal, setShowCVReuploadModal] = useState(false);
  const [cvFile, setCvFile] = useState(null);
  const [showClientAssignmentModal, setShowClientAssignmentModal] = useState(false);
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState('');
  const [showPriorityModal, setShowPriorityModal] = useState(false);
  const [showCVFormatModal, setShowCVFormatModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [showBulkStatusModal, setShowBulkStatusModal] = useState(false);
  const [showBulkTagsModal, setShowBulkTagsModal] = useState(false);
  const [showBulkAssignModal, setShowBulkAssignModal] = useState(false);
  const [selectedCrewIds, setSelectedCrewIds] = useState([]);
  const [bulkOperation, setBulkOperation] = useState('');
  const [bulkStatusForm, setBulkStatusForm] = useState({
    status: '',
    priority: false,
    tags: [],
    internalComments: '',
    adminNotes: ''
  });
  const [bulkTagsForm, setBulkTagsForm] = useState({
    tags: []
  });
  const [bulkAssignForm, setBulkAssignForm] = useState({
    clientId: ''
  });
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [cvFormatOptions, setCvFormatOptions] = useState({
    template: 'cfm-branded',
    includeLogo: true,
    addWatermark: true,
    includeContactInfo: true,
    includeCompanyDetails: true
  });
  const [cvTemplates, setCvTemplates] = useState([
    { 
      id: 'cfm-branded', 
      name: 'CFM Branded Template', 
      description: 'Professional template with CFM Group branding, watermarks, and company details',
      features: ['Company branding', 'Watermark protection', 'Professional layout', 'Contact information'],
      color: '#3B82F6',
      category: 'professional'
    },
    { 
      id: 'minimal', 
      name: 'Minimal Template', 
      description: 'Clean and simple design without branding',
      features: ['Clean layout', 'No branding', 'Simple format', 'Easy to read'],
      color: '#6B7280',
      category: 'simple'
    },
    { 
      id: 'modern', 
      name: 'Modern Template', 
      description: 'Contemporary design with colors and modern styling',
      features: ['Modern styling', 'Color accents', 'Professional look', 'Contemporary layout'],
      color: '#10B981',
      category: 'modern'
    },
    { 
      id: 'executive', 
      name: 'Executive Template', 
      description: 'High-level executive format with premium styling',
      features: ['Executive layout', 'Premium styling', 'Professional headers', 'Detailed sections'],
      color: '#8B5CF6',
      category: 'executive'
    },
    { 
      id: 'technical', 
      name: 'Technical Template', 
      description: 'Technical format optimized for engineering and technical roles',
      features: ['Technical sections', 'Skills matrix', 'Project details', 'Certifications'],
      color: '#F59E0B',
      category: 'technical'
    }
  ]);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  
  // Filters
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    rank: '',
    nationality: '',
    submissionDateFrom: '',
    submissionDateTo: '',
    vesselExperience: '',
    visaAvailability: '',
    priority: '',
    tags: '',
    hasVisa: '',
    assignedClients: '',
    sortBy: 'submittedAt',
    sortOrder: 'desc'
  });
  
  // Status update form
  const [statusForm, setStatusForm] = useState({
    status: '',
    priority: false,
    approvedForClients: false,
    tags: [],
    internalComments: '',
    adminNotes: ''
  });

  // Debounced refresh function to prevent rapid clicks
  const debouncedRefresh = useCallback(() => {
    const now = Date.now();
    const timeSinceLastRefresh = now - lastRefreshTime;
    
    // Prevent refresh if called within 2 seconds
    if (timeSinceLastRefresh < 2000) {
      console.log('⏳ Refresh too soon, please wait...');
      return;
    }
    
    setLastRefreshTime(now);
    fetchCrews();
  }, [lastRefreshTime]);

  const fetchCrews = useCallback(async () => {
    // Prevent multiple simultaneous API calls
    if (fetchCrewsRef.current) {
      console.log('⏳ API call already in progress, skipping...');
      return;
    }

    try {
      fetchCrewsRef.current = true;
      setIsApiCallInProgress(true);
      // Only set loading to true if not already loading to prevent rapid state changes
      if (!loading) {
        setLoading(true);
      }
      const params = new URLSearchParams({
        page: currentPage,
        limit: limit,
        ...filters
      });
      
      console.log('🔍 Fetching crews...');
      const response = await api.get(`/admin/crew?${params}`, {
        timeout: 15000 // 15 seconds timeout for crew data
      });
      console.log('📊 API Response:', response.data);
      console.log('👥 Crews array:', response.data.crews);
      console.log('📈 Crews count:', response.data.crews?.length);
      
      setCrews(response.data.crews || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
      setConnectionStatus('connected');
      setRetryCount(0); // Reset retry count on success
      
      console.log('✅ State updated successfully');
    } catch (error) {
      console.error('❌ Error fetching crews:', error);
      
      // Retry logic for network errors
      if (retryCount < maxRetries && (error.code === 'ECONNABORTED' || error.message.includes('timeout'))) {
        console.log(`🔄 Retrying API call (${retryCount + 1}/${maxRetries})...`);
        setConnectionStatus('retrying');
        setRetryCount(prev => prev + 1);
        setTimeout(() => {
          fetchCrews();
        }, 2000 * (retryCount + 1)); // Exponential backoff
        return;
      }
      
      // Set connection status and empty state on error
      setConnectionStatus('disconnected');
      setCrews([]);
      setTotalPages(1);
      setTotal(0);
      setRetryCount(0); // Reset retry count
    } finally {
      setLoading(false);
      setIsApiCallInProgress(false);
      fetchCrewsRef.current = false;
    }
  }, [currentPage, limit, filters]);

  const fetchClients = useCallback(async () => {
    try {
      const response = await api.get('/admin/clients', {
        timeout: 10000 // 10 seconds timeout for clients
      });
      setClients(response.data.clients || []);
    } catch (error) {
      console.error('Error fetching clients:', error);
      setClients([]); // Set empty array on error
    }
  }, []);

  // Fetch dashboard stats to get all crew counts (not affected by pagination)
  const fetchDashboardStats = useCallback(async () => {
    try {
      const response = await api.get('/admin/dashboard', {
        timeout: 10000
      });
      if (response.data?.crewStats) {
        const stats = response.data.crewStats;
        setApprovedCount(stats.approved || 0);
        setPendingCount(stats.pending || 0);
        setMissingDocsCount(stats.missingDocs || 0);
        console.log('📊 Dashboard stats:', {
          approved: stats.approved,
          pending: stats.pending,
          missingDocs: stats.missingDocs,
          total: stats.total
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Fallback to counting from crews array (only if API fails)
      setApprovedCount(crews.filter(c => c.status === 'approved').length);
      setPendingCount(crews.filter(c => c.status === 'pending').length);
      setMissingDocsCount(crews.filter(c => c.status === 'missing_docs').length);
    }
  }, [crews]);

  useEffect(() => {
    console.log('🚀 CrewManagement mounted, fetching crews...');
    fetchCrews();
    fetchClients();
    fetchDashboardStats();
  }, []); // Only run on mount

  // Auto-rotate carousel for Recent Submissions
  useEffect(() => {
    const recentCrews = crews.slice(0, Math.min(5, crews.length));
    if (recentCrews.length <= 1) return;

    const interval = setInterval(() => {
      setCarouselIndex((prevIndex) => (prevIndex + 1) % recentCrews.length);
    }, 4000); // Rotate every 4 seconds

    return () => clearInterval(interval);
  }, [crews]);

  // Update approved count periodically and when crews change
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDashboardStats();
    }, 30000); // Refresh every 30 seconds

    // Also fetch when crews change (as fallback)
    if (crews.length > 0) {
      fetchDashboardStats();
    }

    return () => clearInterval(interval);
  }, [crews.length, fetchDashboardStats]);

  // Combined effect for filters, search, and pagination to prevent multiple API calls
  useEffect(() => {
    // Skip initial render
    if (filters.search === undefined && currentPage === 1) return;
    
    const timeoutId = setTimeout(() => {
      fetchCrews();
    }, 300); // 300ms delay to prevent rapid API calls

    return () => clearTimeout(timeoutId);
  }, [
    filters.status, 
    filters.rank, 
    filters.nationality, 
    filters.vesselExperience, 
    filters.submissionDateFrom, 
    filters.submissionDateTo,
    filters.search,
    currentPage
  ]);
  const [documentLoading, setDocumentLoading] = useState(null);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [documentUrl, setDocumentUrl] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [documentContentType, setDocumentContentType] = useState(''); // Store content type for proper rendering
  const [documentModalLoading, setDocumentModalLoading] = useState(false);
  const [documentError, setDocumentError] = useState(false);
  
  // Cleanup blob URL on unmount or modal close
  useEffect(() => {
    return () => {
      if (documentUrl && documentUrl.startsWith('blob:')) {
        window.URL.revokeObjectURL(documentUrl);
      }
    };
  }, [documentUrl]);

  // Debug crews state changes (commented out to prevent performance issues)
  // useEffect(() => {
  //   console.log('🔄 Crews state changed:', crews.length, crews);
  // }, [crews]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleStatusUpdate = async () => {
    try {
      // Validate status is selected
      if (!statusForm.status) {
        alert('Please select a status');
        return;
      }

      // Prepare request data - only send defined fields
      const requestData = {
        status: statusForm.status,
        priority: statusForm.priority || false,
        approvedForClients: statusForm.approvedForClients || false
      };

      // Only include optional fields if they have values
      if (statusForm.tags && statusForm.tags.length > 0) {
        requestData.tags = statusForm.tags;
      }
      if (statusForm.internalComments) {
        requestData.internalComments = statusForm.internalComments;
      }
      if (statusForm.adminNotes) {
        requestData.adminNotes = statusForm.adminNotes;
      }

      console.log('Sending status update:', requestData);

      await api.patch(`/admin/crew/${selectedCrew._id}/status`, requestData, {
        timeout: 10000 // 10 seconds timeout
      });
      
      // Send notification to crew about status update
      try {
        await NotificationService.notifyCrewStatusUpdate(
          selectedCrew,
          statusForm.status,
          statusForm.adminNotes
        );
      } catch (notificationError) {
        console.error('Status notification failed:', notificationError);
        // Don't fail the status update if notification fails
      }

      setShowStatusModal(false);
      setShowDetailModal(false);
      // Restore sidebar when modal closes
      setSidebarOpen(true);
      fetchCrews();
      // Reset form
      setStatusForm({
        status: '',
        priority: false,
        approvedForClients: false,
        tags: [],
        internalComments: '',
        adminNotes: ''
      });
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleViewDetails = async (crewId) => {
    try {
      setDetailLoading(true);
      setSelectedCrew(null);
      setShowDetailModal(true);
      setSidebarOpen(false);

      const response = await api.get(`/crew/${crewId}`, {
        timeout: 10000 // 10 seconds timeout
      });
      console.log('[FRONTEND] Crew details received:', response.data);
      console.log('[FRONTEND] Documents in response:', Object.keys(response.data.documents || {}));
      console.log('[FRONTEND] Total documents:', Object.keys(response.data.documents || {}).length);
      console.log('[FRONTEND] Document details:', response.data.documents);
      setSelectedCrew(response.data);
    } catch (error) {
      console.error('Error fetching crew details:', error);
      setShowDetailModal(false);
      setSidebarOpen(true);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleDeleteCrew = (crewId, crewName) => {
    setCrewToDelete({ id: crewId, name: crewName });
    setShowDeleteModal(true);
  };

  const confirmDeleteCrew = async () => {
    if (!crewToDelete) return;

    try {
      setIsDeleting(true);
      toast.loading('Deleting crew member...', { id: 'delete-crew' });

      await api.delete(`/admin/crew/${crewToDelete.id}`);

      toast.success('Crew member deleted successfully', { id: 'delete-crew' });

      // Close modal and refresh the crew list
      setShowDeleteModal(false);
      setCrewToDelete(null);
      await fetchCrews();
    } catch (error) {
      console.error('Error deleting crew:', error);
      const errorMessage = error.response?.data?.message || 'Failed to delete crew member';
      toast.error(errorMessage, { id: 'delete-crew' });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams(filters);
      const response = await api.get(`/admin/export/crew?${params}`, {
        responseType: 'blob',
        timeout: 20000 // 20 seconds timeout for export
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'crew-data.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  const handleCVFormat = async () => {
    try {
      const response = await api.post(`/crew/${selectedCrew._id}/format-cv`, cvFormatOptions);
      // Download formatted CV
      const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${selectedCrew.fullName}-CFM-Formatted-CV.docx`;
      link.click();
      window.URL.revokeObjectURL(url);
      setShowCVFormatModal(false);
      // Restore sidebar when modal closes
      setSidebarOpen(true);
    } catch (error) {
      console.error('Error formatting CV:', error);
    }
  };

  const handlePriorityUpdate = async () => {
    try {
      await api.patch(`/crew/${selectedCrew._id}/priority`, {
        isPriority: true,
        priorityTags: statusForm.tags,
        priorityReason: statusForm.internalComments
      });
      setShowPriorityModal(false);
      fetchCrews();
    } catch (error) {
      console.error('Error updating priority:', error);
    }
  };


  const handleDownloadCV = async (crewId) => {
    try {
      const response = await api.get(`/crew/${crewId}/cv`, {
        responseType: 'blob',
        timeout: 120000 // 2 minute timeout for large CV files
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CV_${selectedCrew.fullName.replace(/\s+/g, '_')}.rtf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading CV:', error);
    }
  };

  const handleDownloadRawCV = async (crewId) => {
    try {
      const response = await api.get(`/crew/${crewId}/cv/raw`, {
        responseType: 'blob',
        timeout: 120000
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', selectedCrew.documents.cv.name);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading raw CV:', error);
    }
  };

  const handleCVFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setCvFile(file);
    }
  };

  const handleCVReupload = async () => {
    if (!cvFile) {
      alert('Please select a file to upload');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('cv', cvFile);

      await api.post(`/crew/${selectedCrew._id}/cv/reupload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setShowCVReuploadModal(false);
      setCvFile(null);
      // Restore sidebar when modal closes
      setSidebarOpen(true);
      fetchCrews(); // Refresh the crew list
      alert('CV reuploaded successfully');
    } catch (error) {
      console.error('Error reuploading CV:', error);
      alert('Error reuploading CV');
    }
  };

  const handleDownloadFormattedCV = async (crewId) => {
    try {
      const response = await api.post(`/crew/${crewId}/cv/format`, {
        template: cvFormatOptions.template,
        includeLogo: cvFormatOptions.includeLogo,
        addWatermark: cvFormatOptions.addWatermark,
        includeContactInfo: cvFormatOptions.includeContactInfo,
        includeCompanyDetails: cvFormatOptions.includeCompanyDetails
      }, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Formatted_CV_${selectedCrew.fullName.replace(/\s+/g, '_')}_${cvFormatOptions.template}.rtf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading formatted CV:', error);
    }
  };

  const handleAssignToClient = async () => {
    if (!selectedClientId) {
      alert('Please select a client');
      return;
    }

    try {
      await api.post(`/admin/crew/${selectedCrew._id}/assign-client`, {
        clientId: selectedClientId   
      });

      setShowClientAssignmentModal(false);
      setShowDetailModal(false); // Close details modal as well
      setSelectedClientId('');
      // Restore sidebar when modal closes
      setSidebarOpen(true);
      fetchCrews(); // Refresh the crew list
      alert('Crew assigned to client shortlist successfully');
    } catch (error) {
      console.error('Error assigning crew to client:', error);
      alert('Error assigning crew to client');
    }
  };

  const handleRemoveFromClient = async (clientId) => {
    if (!window.confirm('Are you sure you want to remove this crew member from the client shortlist?')) {
      return;
    }

    try {
      await api.delete(`/admin/crew/${selectedCrew._id}/remove-client/${clientId}`);
      fetchCrews(); // Refresh the crew list
      alert('Crew removed from client shortlist successfully');
    } catch (error) {
      console.error('Error removing crew from client:', error);
      alert('Error removing crew from client');
    }
  };

  // Bulk operation handlers
  const handleBulkOperation = (operation) => {
    if (selectedCrewIds.length === 0) {
      alert('Please select crew members first');
      return;
    }
    
    setBulkOperation(operation);
    
    switch (operation) {
      case 'status':
        setShowBulkStatusModal(true);
        break;
      case 'tags':
        setShowBulkTagsModal(true);
        break;
      case 'assign':
        setShowBulkAssignModal(true);
        break;
      default:
        setShowBulkModal(true);
    }
  };

  const handleBulkStatusUpdate = async () => {
    try {
      const response = await api.patch('/admin/crew/bulk-status', {
        crewIds: selectedCrewIds,
        ...bulkStatusForm
      });
      
      alert(`Bulk status update completed: ${response.data.summary.successful} successful, ${response.data.summary.failed} failed`);
      setShowBulkStatusModal(false);
      setSelectedCrewIds([]);
      fetchCrews();
    } catch (error) {
      console.error('Bulk status update error:', error);
      alert('Error updating crew status');
    }
  };

  const handleBulkTagsUpdate = async () => {
    try {
      const response = await api.patch('/admin/crew/bulk-tags', {
        crewIds: selectedCrewIds,
        tags: bulkTagsForm.tags
      });
      
      alert(`Bulk tag assignment completed: ${response.data.summary.successful} successful, ${response.data.summary.failed} failed`);
      setShowBulkTagsModal(false);
      setSelectedCrewIds([]);
      fetchCrews();
    } catch (error) {
      console.error('Bulk tags update error:', error);
      alert('Error updating crew tags');
    }
  };

  const handleBulkClientAssign = async () => {
    try {
      const response = await api.post('/admin/crew/bulk-assign-client', {
        crewIds: selectedCrewIds,
        clientId: bulkAssignForm.clientId
      });
      
      alert(`Bulk assignment completed: ${response.data.summary.successful} successful, ${response.data.summary.failed} failed`);
      setShowBulkAssignModal(false);
      setSelectedCrewIds([]);
      fetchCrews();
    } catch (error) {
      console.error('Bulk assignment error:', error);
      alert('Error assigning crew to client');
    }
  };

  const handleBulkExport = async (format = 'csv') => {
    try {
      const response = await api.post('/admin/crew/bulk-export', {
        crewIds: selectedCrewIds,
        format
      }, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `crew-data.${format === 'excel' ? 'xlsx' : 'csv'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      setSelectedCrewIds([]);
    } catch (error) {
      console.error('Bulk export error:', error);
      alert('Error exporting crew data');
    }
  };

  const handleCrewSelection = (crewId, isSelected) => {
    if (isSelected) {
      setSelectedCrewIds(prev => [...prev, crewId]);
    } else {
      setSelectedCrewIds(prev => prev.filter(id => id !== crewId));
    }
  };

  const handleSelectAll = () => {
    if (selectedCrewIds.length === crews.length) {
      setSelectedCrewIds([]);
    } else {
      setSelectedCrewIds(crews.map(crew => crew._id));
    }
  };

  const handlePrintProfile = async () => {
    if (!selectedCrew) return;
    
    // Get logo as base64 for embedding
    const getLogoBase64 = () => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function() {
          try {
            const canvas = document.createElement('canvas');
            canvas.width = this.naturalWidth || this.width;
            canvas.height = this.naturalHeight || this.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(this, 0, 0);
            const base64 = canvas.toDataURL('image/png');
            console.log('Logo converted to base64 successfully');
            resolve(base64);
          } catch (e) {
            console.error('Error converting logo to base64:', e);
            resolve(null);
          }
        };
        img.onerror = (e) => {
          console.error('Logo image failed to load:', e);
          // Try alternative path
          const img2 = new Image();
          img2.crossOrigin = 'anonymous';
          img2.onload = function() {
            try {
              const canvas = document.createElement('canvas');
              canvas.width = this.naturalWidth || this.width;
              canvas.height = this.naturalHeight || this.height;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(this, 0, 0);
              const base64 = canvas.toDataURL('image/png');
              resolve(base64);
            } catch (err) {
              resolve(null);
            }
          };
          img2.onerror = () => resolve(null);
          img2.src = window.location.origin + '/logo-main1.png';
        };
        // Try multiple paths
        img.src = '/logo-main1.png';
      });
    };
    
    // Get logo base64
    const logoBase64 = await getLogoBase64();
    // Use base64 if available, otherwise try direct path
    const logoImg = logoBase64 
      ? `<img src="${logoBase64}" alt="CFM Logo" style="height: 60px; width: auto; display: block; object-fit: contain; margin-bottom: 10px;" onerror="this.style.display='none';" />`
      : `<img src="${window.location.origin}/logo-main1.png" alt="CFM Logo" style="height: 60px; width: auto; display: block; object-fit: contain; margin-bottom: 10px;" onerror="this.style.display='none'; console.error('Logo failed to load');" />`;
    
    const printWindow = window.open('', '_blank');
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Crew Profile - ${selectedCrew.fullName}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { display: flex; align-items: flex-start; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
          .header-logo { margin-right: 20px; flex-shrink: 0; min-width: 80px; }
          .header-logo img { height: 60px; width: auto; display: block; max-width: 150px; }
          .header-content { flex: 1; }
          .header-content h1 { margin: 0; font-size: 24px; font-weight: bold; }
          .header-content h2 { margin: 5px 0 0 0; font-size: 18px; color: #666; }
          .header-address { text-align: left; font-size: 12px; color: #666; margin-top: 8px; }
          .header-address div { margin: 2px 0; line-height: 1.4; }
          .section { margin-bottom: 20px; }
          .section h3 { background-color: #f0f0f0; padding: 8px; margin: 0 0 10px 0; }
          .info-row { display: flex; margin-bottom: 5px; }
          .label { font-weight: bold; width: 150px; }
          .value { flex: 1; }
          .documents-list { display: flex; flex-direction: column; gap: 5px; }
          .doc-row { display: flex; padding: 5px 0; border-bottom: 1px solid #eee; }
          .doc-label { font-weight: bold; width: 150px; }
          .doc-value { flex: 1; }
          @media print { 
            body { margin: 0; }
            .header-logo img { height: 60px !important; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="header-logo">
            ${logoImg}
            <div style="font-size: 12px; font-weight: bold; margin-top: 8px; color: #333;">CHARTER FLEET MARINE</div>
            <div style="font-size: 11px; margin-top: 3px; color: #666;">12 MARONOA ST, PARAMATTA PARK,</div>
            <div style="font-size: 11px; margin-top: 2px; color: #666;">CAIRNS, AUSTRALIA 4870.</div>
          </div>
          <div class="header-content">
            <h1>CFM Group - Crew Profile</h1>
            <h2>${selectedCrew.fullName}</h2>
          </div>
        </div>
        
        <div class="section">
          <h3>Personal Information</h3>
          <div class="info-row"><span class="label">Full Name:</span><span class="value">${selectedCrew.fullName}</span></div>
          <div class="info-row"><span class="label">Email:</span><span class="value">${selectedCrew.email}</span></div>
          <div class="info-row"><span class="label">Phone:</span><span class="value">${selectedCrew.phone}</span></div>
          <div class="info-row"><span class="label">Rank:</span><span class="value">${selectedCrew.rank}</span></div>
          <div class="info-row"><span class="label">Nationality:</span><span class="value">${selectedCrew.nationality}</span></div>
          <div class="info-row"><span class="label">Current Location:</span><span class="value">${selectedCrew.currentLocation}</span></div>
          <div class="info-row"><span class="label">Date of Birth:</span><span class="value">${new Date(selectedCrew.dateOfBirth).toLocaleDateString()}</span></div>
          <div class="info-row"><span class="label">Availability Date:</span><span class="value">${new Date(selectedCrew.availabilityDate).toLocaleDateString()}</span></div>
        </div>
        
        <div class="section">
          <h3>Professional Information</h3>
          <div class="info-row"><span class="label">Preferred Vessel Type:</span><span class="value">${selectedCrew.preferredVesselType || 'Not specified'}</span></div>
          <div class="info-row"><span class="label">Status:</span><span class="value">${selectedCrew.status}</span></div>
          ${selectedCrew.priority ? '<div class="info-row"><span class="label">Priority:</span><span class="value">High Priority</span></div>' : ''}
          ${selectedCrew.seaTimeSummary ? `<div class="info-row"><span class="label">Experience:</span><span class="value">${selectedCrew.seaTimeSummary}</span></div>` : ''}
          ${selectedCrew.additionalNotes ? `<div class="info-row"><span class="label">Additional Notes:</span><span class="value">${selectedCrew.additionalNotes}</span></div>` : ''}
        </div>
        
        <div class="section">
          <h3>Documents Status</h3>
          <div class="documents-list">
            ${Object.entries(selectedCrew.documents || {}).map(([docType, doc]) => `
              <div class="doc-row">
                <span class="doc-label">${docType.charAt(0).toUpperCase() + docType.slice(1)}:</span>
                <span class="doc-value">${doc ? doc.name : 'Missing'}</span>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div class="section">
          <h3>Admin Notes</h3>
          ${selectedCrew.internalComments ? `<div class="info-row"><span class="label">Internal Comments:</span><span class="value">${selectedCrew.internalComments}</span></div>` : ''}
          ${selectedCrew.adminNotes ? `<div class="info-row"><span class="label">Admin Notes:</span><span class="value">${selectedCrew.adminNotes}</span></div>` : ''}
        </div>
        
        <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #666;">
          Printed on ${new Date().toLocaleString()}
        </div>
      </body>
      </html>
      `;
      
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const getStatusBadge = (status) => {
    const statusConfig = STATUS_OPTIONS.find(s => s.value === status);
    if (!statusConfig) return null;
    
    const colorClasses = {
      yellow: 'bg-yellow-100 text-yellow-800',
      green: 'bg-green-100 text-green-800',
      red: 'bg-red-100 text-red-800',
      orange: 'bg-orange-100 text-orange-800'
    };
    
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${colorClasses[statusConfig.color]}`}>
        {statusConfig.label}
      </span>
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="crew-management-container min-h-screen bg-gray-50 flex page-layout-stable">
      {/* Sidebar */}
      <FixedSidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
        reminders={[]}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300`} style={{ minWidth: sidebarOpen ? 'calc(100vw - 256px)' : 'calc(100vw - 64px)', maxWidth: 'none' }}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center py-3">
              <div className="flex items-center">
              <div className="flex items-center justify-center rounded-full shadow-lg">
              <img 
                src="/Crewdex.png?v=1" 
                alt="Crewdex Logo" 
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
              />
            </div>
                {/* <Ship className="h-8 w-8 text-primary-600 mr-2" /> */}
                <h1 className="text-xl ml-3 font-bold text-gray-900">Crew Management</h1>
              </div>
              {/* <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    connectionStatus === 'connecteda' ? 'bg-green-500' :
                    connectionStatus === 'retrying' ? 'bg-yellow-500 animate-pulse' :
                    'bg-red-500'
                  }`}></div>
                  <span className="text-xs text-gray-500">
                    {connectionStatus === 'connected' ? 'Connected' :
                     connectionStatus === 'retrying' ? 'Retrying...' :
                     'Disconnected'}
                  </span>
                </div>
                
                <button
                  onClick={() => navigate('/admin/dashboard')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </button>
              </div> */}
            </div>
          </div>
        </header>

        <div className="flex-1 py-4">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-blue-100 rounded-lg">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Total Crew</p>
                <p className="text-xl font-bold text-gray-900">{total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-yellow-100 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Pending</p>
                <p className="text-xl font-bold text-gray-900">
                  {pendingCount}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-green-100 rounded-lg">
                <Check className="h-4 w-4 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Approved</p>
                <p className="text-xl font-bold text-gray-900">
                  {approvedCount || crews.filter(c => c.status === 'approved').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-red-100 rounded-lg">
                <X className="h-4 w-4 text-red-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Missing Docs</p>
                <p className="text-xl font-bold text-gray-900">
                  {missingDocsCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-lg shadow mb-3">
          <div className="p-3">
            {/* Top Row - Search and Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 mb-3">
              {/* Search */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, email, or phone..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full hover:border-gray-400 transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                {/* <button
                  onClick={debouncedRefresh}
                  disabled={isApiCallInProgress}
                  className={`refresh-button flex items-center px-3 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 text-sm ${
                    isApiCallInProgress ? 'opacity-50 cursor-not-allowed loading' : ''
                  }`}
                >
                  <RefreshCw className={`h-4 w-4 mr-1 ${isApiCallInProgress ? 'refresh-spin' : ''}`} />
                  {isApiCallInProgress ? 'Refreshing...' : 'Refresh'}
                </button> */}
                <button
                  onClick={handleExport}
                  className="flex items-center px-3 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors duration-200 text-sm"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </button>
              </div>
            </div>

            {/* Bulk Operations */}
            {selectedCrewIds.length > 0 && (
              <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-blue-800">
                      {selectedCrewIds.length} crew member{selectedCrewIds.length > 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleBulkOperation('status')}
                      className="flex items-center px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Update Status
                    </button>
                    <button
                      onClick={() => handleBulkOperation('tags')}
                      className="flex items-center px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    >
                      <Tag className="h-4 w-4 mr-1" />
                      Assign Tags
                    </button>
                    <button
                      onClick={() => handleBulkOperation('assign')}
                      className="flex items-center px-3 py-1 text-sm bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
                    >
                      <Users className="h-4 w-4 mr-1" />
                      Assign to Client
                    </button>
                    <button
                      onClick={() => handleBulkExport('csv')}
                      className="flex items-center px-3 py-1 text-sm bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Export CSV
                    </button>
                    <button
                      onClick={() => handleBulkExport('excel')}
                      className="flex items-center px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Export Excel
                    </button>
                    <button
                      onClick={() => setSelectedCrewIds([])}
                      className="flex items-center px-3 py-1 text-sm bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                    >
                      <X className="h-4 w-4 mr-1" />
                      Clear Selection
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Row - Filters */}
            <div className="flex flex-wrap gap-2">
              <div className="relative min-w-[120px]">
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors duration-200 text-sm"
                >
                  <option value="">All Status</option>
                  {STATUS_OPTIONS.map(status => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative min-w-[130px]">
                <select
                  value={filters.rank}
                  onChange={(e) => handleFilterChange('rank', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors duration-200 text-sm"
                >
                  <option value="">All Ranks</option>
                  {RANKS.map(rank => (
                    <option key={rank} value={rank}>{rank}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative min-w-[150px]">
                <select
                  value={filters.nationality}
                  onChange={(e) => handleFilterChange('nationality', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors duration-200 text-sm"
                >
                  <option value="">All Nationality</option>
                  {COUNTRIES.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="relative min-w-[130px]">
                <select
                  value={filters.vesselExperience}
                  onChange={(e) => handleFilterChange('vesselExperience', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors duration-200 text-sm"
                >
                  <option value="">All Vessel Types</option>
                  <option value="Tanker">Tanker</option>
                  <option value="AHTS">AHTS</option>
                  <option value="Yacht">Yacht</option>
                  <option value="Barge">Barge</option>
                  <option value="Container">Container</option>
                  <option value="Bulk Carrier">Bulk Carrier</option>
                  <option value="Offshore">Offshore</option>
                  <option value="Other">Other</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crew Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div 
            className="table-container overflow-x-auto overflow-y-auto border border-gray-200 rounded-lg"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#6B7280 #F3F4F6',
              maxHeight: '400px' // 4 rows + pagination space
            }}
          >
            <table className="crew-table min-w-full divide-y divide-gray-200" style={{ minWidth: '1200px' }}>
              <thead className="bg-gray-50 sticky top-0 z-10">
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
                    Availability
                  </th>
                  {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th> */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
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
                ) : crews.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      No crew members found (Debug: crews.length = {crews.length})
                    </td>
                  </tr>
                ) : (
                  crews.map((crew) => (
                    <tr key={crew._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                                <span className="text-sm font-medium text-primary-600">
                                  {crew.fullName ? crew.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : 'CR'}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{crew.fullName || 'Unknown'}</div>
                              <div className="text-sm text-gray-500">{crew.email || 'No email'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{crew.rank || 'Unknown'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{crew.nationality || 'Unknown'}</div>
                        </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(crew.availabilityDate)}</div>
                      </td>
                      {/* <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col space-y-1">
                        {getStatusBadge(crew.status)}
                        {crew.priority && (
                              <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                            Priority
                          </span>
                        )}
                            {crew.clientShortlists && crew.clientShortlists.length > 0 && (
                              <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                                {crew.clientShortlists.length} Client{crew.clientShortlists.length > 1 ? 's' : ''}
                              </span>
                            )}
                          </div>
                      </td> */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(crew.submittedAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium w-32">
                        <div className="flex justify-end space-x-3 pr-4">
                          <button
                            onClick={() => handleViewDetails(crew._id)}
                            className="text-primary-600 hover:text-primary-900 p-1 rounded hover:bg-primary-50 transition-colors"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCrew(crew._id, crew.fullName || 'Crew Member')}
                            className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                            title="Delete Crew Member"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            
            {/* Pagination - Inside Table Container */}
            {totalPages > 1 && (
              <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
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
                    <p className="text-sm text-gray-700">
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
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Submissions - Bottom Section with Auto-Rotate Carousel */}
        <div className="mt-3 bg-gradient-to-r from-blue-50 via-white to-blue-50 rounded-lg shadow-lg overflow-hidden border border-blue-100">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                Recent Submissions
              </h3>
              <div className="flex space-x-1">
                {crews.slice(0, Math.min(5, crews.length)).map((_, index) => (
                  <div
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === carouselIndex ? 'bg-blue-600 w-6' : 'bg-blue-300 w-1.5'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg">
              <div 
                className="flex transition-transform duration-500 ease-in-out" 
                style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
              >
                {crews.slice(0, Math.min(5, crews.length)).map((crew, index) => (
                  <div
                    key={crew._id}
                    className="min-w-full px-2"
                  >
                    <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm shadow-md">
                              {crew.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{crew.fullName}</div>
                              <div className="text-sm text-gray-500 flex items-center mt-1">
                                <Ship className="h-3 w-3 mr-1" />
                                {crew.rank} • <Calendar className="h-3 w-3 ml-2 mr-1" />
                                {formatDate(crew.submittedAt)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 mt-2">
                            {getStatusBadge(crew.status)}
                            {crew.priority && (
                              <span className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-red-100 to-red-200 text-red-800 font-medium animate-pulse">
                                ⚡ Priority
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleViewDetails(crew)}
                          className="ml-4 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        </div>
      </div>

      {/* Crew Detail Modal */}
      {showDetailModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-0 border w-11/12 max-w-5xl shadow-lg rounded-md bg-white flex flex-col max-h-[90vh]">
            {/* Modal Header - Fixed */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-white rounded-t-md">
              <h3 className="text-base font-medium text-gray-900">Crew Details</h3>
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
            
            {/* Modal Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {detailLoading || !selectedCrew ? (
                <div className="flex flex-col items-center justify-center gap-3 py-10 min-h-[320px] text-center">
                  <svg className="animate-spin h-12 w-12 text-blue-600" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  <p className="text-sm font-medium text-blue-700">Loading crew profile...</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Personal Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Personal Information</h4>
                  <div className="space-y-2">
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Name:</span>
                      <span className="text-gray-900">{selectedCrew.fullName}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Email:</span>
                      <span className="text-gray-900">{selectedCrew.email}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Phone:</span>
                      <span className="text-gray-900">{selectedCrew.phone}</span>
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
                      <span className="font-medium text-gray-700 w-32">DOB:</span>
                      <span className="text-gray-900">{formatDate(selectedCrew.dateOfBirth)}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Available:</span>
                      <span className="text-gray-900">{formatDate(selectedCrew.availabilityDate)}</span>
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Professional Information</h4>
                  <div className="space-y-2">
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Vessel Type:</span>
                      <span className="text-gray-900">{selectedCrew.preferredVesselType || 'Not specified'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Status:</span>
                      {getStatusBadge(selectedCrew.status)}
                    </div>
                    {selectedCrew.priority && (
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Priority:</span>
                        <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">High Priority</span>
                      </div>
                    )}
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-32">Tags:</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedCrew.tags && selectedCrew.tags.length > 0 ? selectedCrew.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                            {tag}
                          </span>
                        )) : (
                          <span className="text-gray-500 text-sm">No tags</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {selectedCrew.seaTimeSummary && (
                    <div className="mt-4">
                      <h5 className="font-medium text-gray-700 mb-2">Sea Time Summary:</h5>
                      <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedCrew.seaTimeSummary}</p>
                    </div>
                  )}
                  
                  {selectedCrew.additionalNotes && (
                    <div className="mt-4">
                      <h5 className="font-medium text-gray-700 mb-2">Additional Notes:</h5>
                      <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedCrew.additionalNotes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Next of Kin Details */}
              {selectedCrew.nextOfKin && (
                <div className="mt-6">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Next of Kin Details</h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-40">Full Name:</span>
                        <span className="text-gray-900">{selectedCrew.nextOfKin.fullName || 'N/A'}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-40">Relationship:</span>
                        <span className="text-gray-900">{selectedCrew.nextOfKin.relationship || 'N/A'}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-40">Phone:</span>
                        <span className="text-gray-900">{selectedCrew.nextOfKin.phone || 'N/A'}</span>
                      </div>
                      {selectedCrew.nextOfKin.email && (
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-40">Email:</span>
                          <span className="text-gray-900">{selectedCrew.nextOfKin.email}</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-40">Address:</span>
                        <span className="text-gray-900">{selectedCrew.nextOfKin.address || 'N/A'}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-40">City:</span>
                        <span className="text-gray-900">{selectedCrew.nextOfKin.city || 'N/A'}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-40">Country:</span>
                        <span className="text-gray-900">{selectedCrew.nextOfKin.country || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Uniform Details */}
              <div className="mt-6">
                <h4 className="text-md font-semibold text-gray-900 mb-3">Uniform Details</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-40">Coverall/Boiler suit - size:</span>
                      <span className="text-gray-900">{selectedCrew.uniformDetails?.coverallSize || 'N/A'}</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium text-gray-700 w-40">Shoe size:</span>
                      <span className="text-gray-900">{selectedCrew.uniformDetails?.shoeSize || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              {selectedCrew.certifications && (
                <div className="mt-6">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Certifications</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* CDC */}
                      {selectedCrew.certifications.cdc && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">CDC (Continuous Discharge Certificate)</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.cdc.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.cdc.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* HUET */}
                      {selectedCrew.certifications.huet && selectedCrew.certifications.huet.issueDate && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">HUET (Helicopter Underwater Escape Training)</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.huet.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.huet.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* H2S */}
                      {selectedCrew.certifications.h2s && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">H2S (Hydrogen Sulfide)</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.h2s.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.h2s.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STCW */}
                      {selectedCrew.certifications.stcw && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">STCW (Standards of Training, Certification and Watchkeeping)</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.stcw.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.stcw.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Medical Certificate */}
                      {selectedCrew.certifications.medicalCertificate && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">Medical Certificate</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.medicalCertificate.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.medicalCertificate.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* COC */}
                      {selectedCrew.certifications.coc && selectedCrew.certifications.coc.issueDate && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">COC (Certificate of Competency)</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.coc.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.coc.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* GMDSS */}
                      {selectedCrew.certifications.gmdss && selectedCrew.certifications.gmdss.issueDate && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">GMDSS (Global Maritime Distress and Safety System)</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.gmdss.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.gmdss.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Passport */}
                      {selectedCrew.certifications.passport && (
                        <div className="bg-white p-3 rounded border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">Passport</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Issue Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.passport.issueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expiry Date:</span>
                              <span className="text-gray-900">{formatDate(selectedCrew.certifications.passport.expiryDate)}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Vessel Experience Details */}
              {(selectedCrew.tankersEnergyVessels || selectedCrew.cargoContainerBulkVessels || selectedCrew.specialPurposeResearchVessels || selectedCrew.passengerServiceVessels) && (
                <div className="mt-6">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Vessel Experience Details</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-3">
                      {selectedCrew.tankersEnergyVessels && (
                        <div>
                          <h5 className="font-medium text-gray-700 mb-1">Tankers & Energy Vessels:</h5>
                          <p className="text-sm text-gray-900 bg-white p-3 rounded border border-gray-200">{selectedCrew.tankersEnergyVessels}</p>
                        </div>
                      )}
                      {selectedCrew.cargoContainerBulkVessels && (
                        <div>
                          <h5 className="font-medium text-gray-700 mb-1">Cargo, Container & Bulk Vessels:</h5>
                          <p className="text-sm text-gray-900 bg-white p-3 rounded border border-gray-200">{selectedCrew.cargoContainerBulkVessels}</p>
                        </div>
                      )}
                      {selectedCrew.specialPurposeResearchVessels && (
                        <div>
                          <h5 className="font-medium text-gray-700 mb-1">Special Purpose & Research Vessels:</h5>
                          <p className="text-sm text-gray-900 bg-white p-3 rounded border border-gray-200">{selectedCrew.specialPurposeResearchVessels}</p>
                        </div>
                      )}
                      {selectedCrew.passengerServiceVessels && (
                        <div>
                          <h5 className="font-medium text-gray-700 mb-1">Passenger & Service Vessels:</h5>
                          <p className="text-sm text-gray-900 bg-white p-3 rounded border border-gray-200">{selectedCrew.passengerServiceVessels}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Documents Section */}
              <div className="mt-6 px-5">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Documents</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(selectedCrew.documents || {})
                    .filter(([docType, doc]) => doc !== null && doc !== undefined) // Only show uploaded documents
                    .map(([docType, doc]) => {
                      // Required documents: cv, passport, stcw, seamanBook
                      const requiredDocs = ['cv', 'passport', 'stcw', 'seamanBook'];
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
                                  onClick={() => handleDownloadCV(selectedCrew._id)}
                                  className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium"
                                  title="Download CV (Word)"
                                >
                                  <Download className="h-3 w-3" />
                                  <span>Download</span>
                                </button>
                                <button
                                  onClick={() => handleDownloadRawCV(selectedCrew._id)}
                                  className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs font-medium"
                                  title="Download Raw CV"
                                >
                                  <FileText className="h-3 w-3" />
                                  <span>Raw CV</span>
                                </button>
                                <button
                                  onClick={() => setShowCVFormatModal(true)}
                                  className="flex items-center space-x-1 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-xs font-medium"
                                  title="Format CV"
                                >
                                  <FileText className="h-3 w-3" />
                                  <span>Format</span>
                                </button>
                                <button
                                  onClick={() => setShowCVReuploadModal(true)}
                                  className="flex items-center space-x-1 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-xs font-medium"
                                  title="Reupload CV"
                                >
                                  <Upload className="h-3 w-3" />
                                  <span>Reupload</span>
                                </button>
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
                              onClick={async () => {
                                const toastId = `view-${docType}`;
                                
                                try {
                                  setDocumentLoading(docType);
                                  toast.loading('Loading document...', { id: toastId });
                                  
                                  const endpoint = `/crew/${selectedCrew._id}/document/${docType}`;
                                  
                                  // Try blob URL approach first (works on localhost)
                                  try {
                                    const response = await api.get(endpoint, {
                                      responseType: 'blob',
                                      timeout: 120000 // 2 minute timeout for large docs
                                    });
                                    
                                    // Validate response
                                    if (!response.data || !(response.data instanceof Blob)) {
                                      throw new Error('Invalid document data received');
                                    }
                                    
                                    // Check if it's a JSON error
                                    const contentType = response.headers['content-type'] || 'application/pdf';
                                    if (contentType.includes('application/json')) {
                                      try {
                                        const text = await response.data.text();
                                        const errorData = JSON.parse(text);
                                        throw new Error(errorData.message || 'Failed to load document');
                                      } catch (parseError) {
                                        if (parseError.message) throw parseError;
                                        throw new Error('Server returned an error response');
                                      }
                                    }
                                    
                                    // Validate blob size
                                    if (response.data.size === 0) {
                                      throw new Error('Document is empty or corrupted');
                                    }
                                    
                                    // Check actual file content to determine if it's PDF or image
                                    // Peek at first bytes to detect file type
                                    let actualFileType = 'unknown';
                                    let detectedMimeType = contentType;
                                    
                                    try {
                                      const firstBytes = response.data.slice(0, 10);
                                      const arrayBuffer = await firstBytes.arrayBuffer();
                                      const uint8Array = new Uint8Array(arrayBuffer);
                                      
                                      // Check for PDF magic bytes
                                      if (uint8Array[0] === 0x25 && uint8Array[1] === 0x50 && uint8Array[2] === 0x44 && uint8Array[3] === 0x46) {
                                        actualFileType = 'pdf';
                                        detectedMimeType = 'application/pdf';
                                      } 
                                      // Check for JPEG magic bytes (FF D8)
                                      else if (uint8Array[0] === 0xFF && uint8Array[1] === 0xD8) {
                                        actualFileType = 'jpeg';
                                        detectedMimeType = 'image/jpeg';
                                      }
                                      // Check for PNG magic bytes (89 50 4E 47)
                                      else if (uint8Array[0] === 0x89 && uint8Array[1] === 0x50 && uint8Array[2] === 0x4E && uint8Array[3] === 0x47) {
                                        actualFileType = 'png';
                                        detectedMimeType = 'image/png';
                                      } else {
                                        // Use content-type from server
                                        if (contentType.includes('image')) {
                                          actualFileType = 'image';
                                          detectedMimeType = contentType;
                                        } else if (contentType.includes('pdf')) {
                                          actualFileType = 'pdf';
                                          detectedMimeType = 'application/pdf';
                                        }
                                      }
                                      
                                      console.log('[DEBUG] File type detection:', {
                                        docType,
                                        contentType,
                                        actualFileType,
                                        detectedMimeType,
                                        firstBytes: Array.from(uint8Array.slice(0, 4))
                                      });
                                    } catch (detectError) {
                                      console.warn('[DEBUG] Could not detect file type:', detectError);
                                      // Fallback to content-type
                                      if (contentType.includes('image')) {
                                        actualFileType = 'image';
                                        detectedMimeType = contentType;
                                      } else {
                                        actualFileType = 'pdf';
                                        detectedMimeType = 'application/pdf';
                                      }
                                    }
                                    
                                    // Use detected MIME type for blob
                                    const blobType = detectedMimeType;
                                    
                                    const blob = new Blob([response.data], { type: blobType });
                                    const blobUrl = window.URL.createObjectURL(blob);
                                    
                                    console.log('[DEBUG] Final blob creation:', {
                                      docType,
                                      contentType,
                                      actualFileType,
                                      blobType,
                                      blobSize: blob.size
                                    });
                                    
                                    console.log('[DEBUG] Document blob created:', {
                                      docType,
                                      contentType,
                                      blobType,
                                      size: blob.size
                                    });
                                    
                                    // Verify blob URL was created successfully
                                    if (!blobUrl || !blobUrl.startsWith('blob:')) {
                                      throw new Error('Failed to create document URL');
                                    }
                                    
                                    // Use modal instead of popup (no popup blocker issues)
                                    toast.dismiss(toastId);
                                    setDocumentUrl(blobUrl);
                                    setDocumentType(docType);
                                    setDocumentContentType(blobType); // Store content type for proper rendering
                                    setDocumentModalLoading(false);
                                    setDocumentError(false);
                                    setShowDocumentModal(true);
                                    
                                    console.log('[DEBUG] Modal opened with:', {
                                      docType,
                                      blobType,
                                      contentType,
                                      blobUrl: blobUrl.substring(0, 50)
                                    });
                                  } catch (blobError) {
                                    // Re-throw the error to be handled by outer catch
                                    console.error('Blob URL creation/opening failed:', blobError);
                                    throw blobError;
                                  }
                                } catch (error) {
                                  console.error(`[ERROR] Error viewing ${docType} document:`, error);
                                  console.error('[ERROR] Error details:', {
                                    docType,
                                    endpoint,
                                    status: error.response?.status,
                                    contentType: error.response?.headers?.['content-type'],
                                    message: error.message
                                  });
                                  
                                  toast.dismiss(toastId);
                                  
                                  // Try to extract error message from blob if it's a JSON error
                                  let errorMsg = error.message || 'Unknown error';
                                  if (error.response?.data instanceof Blob) {
                                    try {
                                      const text = await error.response.data.text();
                                      const errorData = JSON.parse(text);
                                      errorMsg = errorData.message || errorMsg;
                                    } catch (e) {
                                      // Not JSON, use default message
                                    }
                                  } else if (error.response?.data?.message) {
                                    errorMsg = error.response.data.message;
                                  }
                                  
                                  // Special message for passport
                                  if (docType === 'passport') {
                                    toast.error(`Error viewing passport: ${errorMsg}. Please check if the passport document is properly uploaded.`);
                                  } else {
                                    toast.error(`Error viewing document: ${errorMsg}`);
                                  }
                                } finally {
                                  setDocumentLoading(null);
                                }
                              }}
                              disabled={documentLoading === docType}
                              className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                              title="View Document"
                            >
                              {documentLoading === docType ? (
                                <>
                                  <span className="inline-block h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>Loading...</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="h-3 w-3" />
                                  <span>View</span>
                                </>
                              )}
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
              </div>

              {/* Admin Comments */}
              {(selectedCrew.internalComments || selectedCrew.adminNotes) && (
                <div className="mt-6">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Admin Notes</h4>
                  <div className="space-y-3">
                    {selectedCrew.internalComments && (
                      <div>
                        <h5 className="font-medium text-gray-700 mb-1">Internal Comments:</h5>
                        <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedCrew.internalComments}</p>
                      </div>
                    )}
                    {selectedCrew.adminNotes && (
                      <div>
                        <h5 className="font-medium text-gray-700 mb-1">Admin Notes:</h5>
                        <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{selectedCrew.adminNotes}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
                </>
              )}
            </div>
            
            {/* Modal Footer - Fixed at Bottom */}
            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-md">
              <button
                onClick={handlePrintProfile}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center transition-colors duration-200"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print Profile
              </button>
              {/* <button
                onClick={() => setShowClientAssignmentModal(true)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-700 flex items-center transition-colors duration-200"
              >
                <Users className="h-4 w-4 mr-2" />
                Assign to Client
              </button> */}
              {/* <button
                onClick={() => {
                  setStatusForm({
                    status: selectedCrew.status,
                    priority: selectedCrew.priority || false,
                    tags: selectedCrew.tags || [],
                    internalComments: selectedCrew.internalComments || '',
                    adminNotes: selectedCrew.adminNotes || ''
                  });
                  setShowStatusModal(true);
                }}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                Update Status
              </button> */}
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  // Restore sidebar when modal closes
                  setSidebarOpen(true);
                }}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {showStatusModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="flex items-center space-x-3">
                <Tag className="h-6 w-6" />
                <h3 className="text-xl font-bold">Update Status</h3>
              </div>
              <button
                onClick={() => {
                  setShowStatusModal(false);
                  // Restore sidebar when modal closes
                  setSidebarOpen(true);
                }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Form Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Status *</label>
                    <select
                      value={statusForm.status}
                      onChange={(e) => setStatusForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    >
                      {STATUS_OPTIONS.map(status => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <input
                        type="checkbox"
                        id="priority"
                        checked={statusForm.priority}
                        onChange={(e) => setStatusForm(prev => ({ ...prev, priority: e.target.checked }))}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor="priority" className="ml-3 block text-sm font-medium text-gray-900">
                        Mark as Priority
                      </label>
                    </div>

                    <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <input
                        type="checkbox"
                        id="approvedForClients"
                        checked={statusForm.approvedForClients}
                        onChange={(e) => setStatusForm(prev => ({ ...prev, approvedForClients: e.target.checked }))}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor="approvedForClients" className="ml-3 block text-sm font-medium text-gray-900">
                        Approve for Client View
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tags (comma-separated)</label>
                    <input
                      type="text"
                      value={statusForm.tags.join(', ')}
                      onChange={(e) => setStatusForm(prev => ({ 
                        ...prev, 
                        tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag) 
                      }))}
                      placeholder="e.g., Yacht, Urgent, Experienced"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Internal Comments</label>
                    <textarea
                      value={statusForm.internalComments}
                      onChange={(e) => setStatusForm(prev => ({ ...prev, internalComments: e.target.value }))}
                      rows={5}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 resize-none"
                      placeholder="Internal notes for admin team..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Notes</label>
                    <textarea
                      value={statusForm.adminNotes}
                      onChange={(e) => setStatusForm(prev => ({ ...prev, adminNotes: e.target.value }))}
                      rows={5}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 resize-none"
                      placeholder="Notes visible to crew member..."
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowStatusModal(false);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleStatusUpdate}
                  className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium shadow-lg hover:shadow-xl"
                >
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CV Reupload Modal */}
      {showCVReuploadModal && selectedCrew && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Reupload CV</h3>
                <button
                  onClick={() => {
                    setShowCVReuploadModal(false);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-gray-600">Reuploading CV for: <strong>{selectedCrew.fullName}</strong></p>
                <p className="text-sm text-gray-600">Current CV: <strong>{selectedCrew.documents.cv?.name}</strong></p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select New CV File</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleCVFileChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                  {cvFile && (
                    <p className="text-sm text-green-600 mt-1">Selected: {cvFile.name}</p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowCVReuploadModal(false);
                    setSidebarOpen(true);
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCVReupload}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Reupload CV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CV Formatting Modal */}
      {showCVFormatModal && selectedCrew && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-0 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Format CV</h3>
                <button
                  onClick={() => {
                    setShowCVFormatModal(false);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">Formatting CV for:</p>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="font-medium text-gray-900">{selectedCrew.fullName}</p>
                  <p className="text-sm text-gray-600">{selectedCrew.rank} • {selectedCrew.nationality}</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {/* Template Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Choose Template</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cvTemplates.map(template => (
                      <div
                        key={template.id}
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                          cvFormatOptions.template === template.id
                            ? 'border-primary-500 bg-primary-50 shadow-md'
                            : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                        }`}
                        onClick={() => setCvFormatOptions(prev => ({ ...prev, template: template.id }))}
                      >
                        <div className="flex items-start">
                          <input
                            type="radio"
                            name="template"
                            value={template.id}
                            checked={cvFormatOptions.template === template.id}
                            onChange={() => setCvFormatOptions(prev => ({ ...prev, template: template.id }))}
                            className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                          />
                          <div className="ml-3 flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-medium text-gray-900">{template.name}</h4>
                              <div 
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: template.color }}
                              ></div>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {template.features.map((feature, index) => (
                                <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                                  {feature}
                                </span>
                              ))}
                            </div>
                            <div className="mt-2">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                template.category === 'professional' ? 'bg-blue-100 text-blue-800' :
                                template.category === 'simple' ? 'bg-gray-100 text-gray-800' :
                                template.category === 'modern' ? 'bg-green-100 text-green-800' :
                                template.category === 'executive' ? 'bg-purple-100 text-purple-800' :
                                'bg-orange-100 text-orange-800'
                              }`}>
                                {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Formatting Options */}
                <div className="border-t pt-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Formatting Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="includeLogo"
                          checked={cvFormatOptions.includeLogo}
                          onChange={(e) => setCvFormatOptions(prev => ({ ...prev, includeLogo: e.target.checked }))}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <label htmlFor="includeLogo" className="ml-2 block text-sm text-gray-700">
                          Include CFM Group Logo
                        </label>
                      </div>

                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="addWatermark"
                          checked={cvFormatOptions.addWatermark}
                          onChange={(e) => setCvFormatOptions(prev => ({ ...prev, addWatermark: e.target.checked }))}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <label htmlFor="addWatermark" className="ml-2 block text-sm text-gray-700">
                          Add Confidential Watermark
                        </label>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="includeContactInfo"
                          checked={cvFormatOptions.includeContactInfo}
                          onChange={(e) => setCvFormatOptions(prev => ({ ...prev, includeContactInfo: e.target.checked }))}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <label htmlFor="includeContactInfo" className="ml-2 block text-sm text-gray-700">
                          Include Contact Information
                        </label>
                      </div>

                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="includeCompanyDetails"
                          checked={cvFormatOptions.includeCompanyDetails}
                          onChange={(e) => setCvFormatOptions(prev => ({ ...prev, includeCompanyDetails: e.target.checked }))}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <label htmlFor="includeCompanyDetails" className="ml-2 block text-sm text-gray-700">
                          Include Company Details
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowCVFormatModal(false);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDownloadFormattedCV(selectedCrew._id)}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Formatted CV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Client Assignment Modal */}
      {showClientAssignmentModal && selectedCrew && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-0 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Assign to Client Shortlist</h3>
                <button
                  onClick={() => {
                    setShowClientAssignmentModal(false);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3">Assigning crew member:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
                      <span className="text-sm font-medium text-primary-600">
                        {selectedCrew.fullName ? selectedCrew.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : 'CR'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{selectedCrew.fullName}</p>
                      <p className="text-sm text-gray-600">{selectedCrew.rank} • {selectedCrew.nationality}</p>
                      <p className="text-xs text-gray-500">Available: {formatDate(selectedCrew.availabilityDate)}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                {/* Current Assignments */}
                {selectedCrew.clientShortlists && selectedCrew.clientShortlists.length > 0 && (
                <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Currently Assigned To:</h4>
                    <div className="space-y-2">
                      {selectedCrew.clientShortlists.map((client, index) => (
                        <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{client.companyName}</p>
                            <p className="text-xs text-gray-600">{client.contactPerson}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveFromClient(client._id)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* New Assignment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Assign to New Client</label>
                  <select
                    value={selectedClientId}
                    onChange={(e) => setSelectedClientId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Choose a client...</option>
                    {clients && clients.length > 0 ? clients.map(client => (
                      <option key={client._id} value={client._id}>
                        {client.companyName} - {client.contactPerson}
                      </option>
                    )) : (
                      <option value="" disabled>No clients available</option>
                    )}
                  </select>
                  
                  {selectedClientId && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-800">
                        This crew member will be added to the selected client's shortlist for future opportunities.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowClientAssignmentModal(false);
                    // Restore sidebar when modal closes
                    setSidebarOpen(true);
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssignToClient}
                  disabled={!selectedClientId}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Assign to Client
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Status Update Modal */}
      {showBulkStatusModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Bulk Status Update</h3>
                <button
                  onClick={() => setShowBulkStatusModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={bulkStatusForm.status}
                    onChange={(e) => setBulkStatusForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select status</option>
                    {STATUS_OPTIONS.map(status => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="bulkPriority"
                    checked={bulkStatusForm.priority}
                    onChange={(e) => setBulkStatusForm(prev => ({ ...prev, priority: e.target.checked }))}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="bulkPriority" className="ml-2 block text-sm text-gray-900">
                    Mark as Priority
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={bulkStatusForm.tags.join(', ')}
                    onChange={(e) => setBulkStatusForm(prev => ({ 
                      ...prev, 
                      tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag) 
                    }))}
                    placeholder="e.g., Yacht, Urgent, Experienced"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Internal Comments</label>
                  <textarea
                    value={bulkStatusForm.internalComments}
                    onChange={(e) => setBulkStatusForm(prev => ({ ...prev, internalComments: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Internal notes for admin team..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notes</label>
                  <textarea
                    value={bulkStatusForm.adminNotes}
                    onChange={(e) => setBulkStatusForm(prev => ({ ...prev, adminNotes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Notes visible to crew members..."
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowBulkStatusModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBulkStatusUpdate}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Update {selectedCrewIds.length} Crew Members
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Tags Modal */}
      {showBulkTagsModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Bulk Tag Assignment</h3>
                <button
                  onClick={() => setShowBulkTagsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={bulkTagsForm.tags.join(', ')}
                    onChange={(e) => setBulkTagsForm(prev => ({ 
                      ...prev, 
                      tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag) 
                    }))}
                    placeholder="e.g., Yacht, Urgent, Experienced"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowBulkTagsModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBulkTagsUpdate}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Assign Tags to {selectedCrewIds.length} Crew Members
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Client Assignment Modal */}
      {showBulkAssignModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Bulk Client Assignment</h3>
                <button
                  onClick={() => setShowBulkAssignModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Client</label>
                  <select
                    value={bulkAssignForm.clientId}
                    onChange={(e) => setBulkAssignForm(prev => ({ ...prev, clientId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Choose a client...</option>
                    {clients && clients.length > 0 ? clients.map(client => (
                      <option key={client._id} value={client._id}>
                        {client.companyName} - {client.contactPerson}
                      </option>
                    )) : (
                      <option value="" disabled>No clients available</option>
                    )}
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowBulkAssignModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBulkClientAssign}
                  disabled={!bulkAssignForm.clientId}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Assign {selectedCrewIds.length} Crew Members
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Viewer Modal */}
      {showDocumentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center" onClick={() => {
          if (documentUrl && documentUrl.startsWith('blob:')) {
            window.URL.revokeObjectURL(documentUrl);
          }
          setShowDocumentModal(false);
          setDocumentUrl('');
        }}>
          <div className="bg-white rounded-xl shadow-2xl w-[95%] h-[90%] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <h3 className="text-base font-bold capitalize">{documentType} Document</h3>
              </div>
              <button
                onClick={() => {
                  if (documentUrl && documentUrl.startsWith('blob:')) {
                    window.URL.revokeObjectURL(documentUrl);
                  }
                  setShowDocumentModal(false);
                  setDocumentUrl('');
                }}
                className="text-white hover:text-red-200 transition-colors p-1 rounded-lg hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Document Viewer */}
            <div className="flex-1 bg-gray-100 p-4 overflow-hidden">
              <div className="bg-white rounded-lg shadow-lg h-full overflow-hidden border border-gray-300 flex items-center justify-center relative">
                {documentModalLoading && !documentError && (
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
                      Unable to load the document. Please try again.
                    </p>
                    <button
                      onClick={() => {
                        setDocumentError(false);
                        setDocumentModalLoading(true);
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
                    {/* Check if document is an image or PDF - try both with fallback */}
                    {(() => {
                      // Determine if it's an image based on content type
                      const isImage = documentContentType.includes('image') || 
                                     (documentType === 'passport' && !documentContentType.includes('pdf')) ||
                                     (documentType === 'photo' && !documentContentType.includes('pdf'));
                      
                      console.log('[DEBUG] Rendering document:', {
                        documentType,
                        documentContentType,
                        isImage,
                        documentUrl: documentUrl.substring(0, 50)
                      });
                      
                      if (isImage) {
                        // Render as image
                        return (
                          <div className="w-full h-full flex items-center justify-center p-4">
                            <img
                              key={documentUrl}
                              src={documentUrl}
                              alt={`${documentType} document`}
                              className="max-w-full max-h-full object-contain"
                              onLoad={() => {
                                console.log('[DEBUG] Image loaded successfully');
                                setDocumentModalLoading(false);
                                setDocumentError(false);
                              }}
                              onError={(e) => {
                                console.error('[ERROR] Image load error:', e);
                                console.error('[ERROR] Image details:', {
                                  src: documentUrl.substring(0, 50),
                                  documentType,
                                  documentContentType
                                });
                                // If image fails and it's passport, try as PDF
                                if (documentType === 'passport') {
                                  console.log('[DEBUG] Passport image failed, trying as PDF');
                                  setDocumentContentType('application/pdf');
                                  setDocumentError(false);
                                  setDocumentModalLoading(true);
                                  // Force re-render
                                  const currentUrl = documentUrl;
                                  setDocumentUrl('');
                                  setTimeout(() => {
                                    setDocumentUrl(currentUrl);
                                    setDocumentModalLoading(false);
                                  }, 100);
                                } else {
                                  setDocumentModalLoading(false);
                                  setDocumentError(true);
                                }
                              }}
                            />
                          </div>
                        );
                      } else {
                        // Render as PDF in iframe
                        return (
                          <div className="w-full h-full relative">
                            <iframe
                              key={documentUrl}
                              src={documentUrl}
                              className="w-full h-full border-none"
                              style={{ minHeight: '600px' }}
                              title={`${documentType} document viewer`}
                              onLoad={() => {
                                console.log('[DEBUG] PDF iframe loaded successfully');
                                setDocumentModalLoading(false);
                                setDocumentError(false);
                              }}
                              onError={() => {
                                console.error('[ERROR] PDF iframe load error');
                                setDocumentModalLoading(false);
                                setDocumentError(true);
                              }}
                            />
                          </div>
                        );
                      }
                    })()}
                  </>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 border-t border-gray-200 px-4 py-2 flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-gray-600">
                <div className="flex items-center space-x-1">
                  <Check className="h-3 w-3 text-green-600" />
                  <span>Verified & Approved</span>
                </div>
              </div>
              <button
                onClick={() => {
                  if (documentUrl && documentUrl.startsWith('blob:')) {
                    window.URL.revokeObjectURL(documentUrl);
                  }
                  setShowDocumentModal(false);
                  setDocumentUrl('');
                }}
                className="px-3 py-1.5 bg-gray-600 text-white text-xs rounded-lg hover:bg-gray-700 transition-colors"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => {
          if (!isDeleting) {
            setShowDeleteModal(false);
            setCrewToDelete(null);
          }
        }}
        onConfirm={confirmDeleteCrew}
        title="Delete Crew Member"
        itemName={crewToDelete?.name || 'Crew Member'}
        warningMessage=""
        isLoading={isDeleting}
      />
      </div>
    </div>
  );
};

const CrewManagement = () => {
  return <CrewManagementContent />;
};

export default CrewManagement;
