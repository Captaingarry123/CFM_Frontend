import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import { Loading, Card, Badge, Table, Dropdown } from '../components/common';
import './Settings.css';
import toast from 'react-hot-toast';
import { 
  Settings as SettingsIcon,
  Users,
  FileText,
  Download,
  Upload,
  Edit,
  Eye,
  Tag,
  CheckCircle,
  Clock,
  AlertTriangle,
  X,
  Search,
  Filter,
  Printer,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  Shield,
  Bell,
  Plus,
  MoreVertical,
  ChevronDown,
  ChevronUp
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
  { value: 'approved', label: 'Approved for Client View', color: 'green' },
  { value: 'rejected', label: 'Rejected', color: 'red' },
  { value: 'missing_docs', label: 'Missing Documents', color: 'orange' },
  { value: 'priority', label: 'Priority / Urgent', color: 'red' }
];

const PRIORITY_TAGS = [
  'Yacht', 'Barge', 'AHTS', 'Tanker', 'Urgent', 'Fast-track', 'High Priority', 'Offshore'
];

const SettingsContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [crews, setCrews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCrew, setSelectedCrew] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  const [showClientAssignmentModal, setShowClientAssignmentModal] = useState(false);
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState('');
  
  // Status Management Data
  const [statusCounts, setStatusCounts] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    missingDocs: 0,
    priority: 0
  });
  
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
    tags: ''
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

  // Dashboard stats
  const [dashboardStats, setDashboardStats] = useState({
    totalCrew: 0,
    approved: 0,
    pending: 0,
    missingDocs: 0,
    urgent: 0
  });

  useEffect(() => {
    fetchCrews();
    fetchClients();
    fetchDashboardStats();
    fetchStatusCounts();
  }, []);

  const fetchCrews = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams(filters);
      const response = await api.get(`/admin/crew?${params}`);
      setCrews(response.data.crews || []);
    } catch (error) {
      console.error('Error fetching crews:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      const response = await api.get('/admin/clients');
      setClients(response.data.clients || []);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setDashboardStats(response.data.crewStats || {});
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  // Fetch status counts for Status Management
  const fetchStatusCounts = async () => {
    try {
      const response = await api.get('/admin/crew/status-counts');
      setStatusCounts(response.data);
    } catch (error) {
      console.error('Error fetching status counts:', error);
      // Fallback: calculate from crews data
      if (crews.length > 0) {
        const counts = {
          pending: crews.filter(crew => crew.status === 'pending').length,
          approved: crews.filter(crew => crew.status === 'approved').length,
          rejected: crews.filter(crew => crew.status === 'rejected').length,
          missingDocs: crews.filter(crew => crew.status === 'missing_docs').length,
          priority: crews.filter(crew => crew.priority === 'high').length
        };
        setStatusCounts(counts);
      }
    }
  };

  const handleViewDetails = async (crewId) => {
    try {
      const response = await api.get(`/crew/${crewId}`);
      setSelectedCrew(response.data);
      setShowDetailModal(true);
      setSidebarOpen(false);
    } catch (error) {
      console.error('Error fetching crew details:', error);
    }
  };

  const handleStatusUpdate = async () => {
    try {
      await api.patch(`/admin/crew/${selectedCrew._id}/status`, statusForm);
      setShowStatusModal(false);
      setShowDetailModal(false);
      setSidebarOpen(true);
      fetchCrews();
      fetchDashboardStats();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleAssignToClient = async () => {
    if (!selectedClientId) {
      toast('Please select a client');
      return;
    }

    try {
      await api.post(`/admin/crew/${selectedCrew._id}/assign-client`, {
        clientId: selectedClientId
      });
      setShowClientAssignmentModal(false);
      setSelectedClientId('');
      fetchCrews();
      toast('Crew assigned to client shortlist successfully');
    } catch (error) {
      console.error('Error assigning crew to client:', error);
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams(filters);
      const response = await api.get(`/admin/export/crew?${params}`, {
        responseType: 'blob'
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

  const handlePrintProfile = () => {
    if (!selectedCrew) return;
    
    const printWindow = window.open('', '_blank');
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Crew Profile - ${selectedCrew.fullName}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
          .section { margin-bottom: 20px; }
          .section h3 { background-color: #f0f0f0; padding: 8px; margin: 0 0 10px 0; }
          .info-row { display: flex; margin-bottom: 5px; }
          .label { font-weight: bold; width: 150px; }
          .value { flex: 1; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>CFM Group - Crew Profile</h1>
          <h2>${selectedCrew.fullName}</h2>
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

  const tabs = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: Users }
  ];

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders: []
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img 
            src="/logo_dex.png?v=2" 
            alt="DexCentral Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Admin Settings & Management</h1>
        </div>
      }
    >
      <div className="settings-container py-4 sm:py-6">
        {/* Premium Header */}
        <div className="settings-header-card mb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 shadow-sm ring-1 ring-blue-100">
              <SettingsIcon className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Control Panel</h1>
              <p className="text-slate-500 text-sm">Manage system configurations and crew approvals</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-medium text-slate-600 flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-500" />
              {new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}
            </div>
          </div>
        </div>
            {/* Tab Navigation */}
            <div className="settings-tabs-container mb-6">
              <div className="border-b border-gray-100/50">
                <nav className="-mb-px flex space-x-2 px-2" aria-label="Tabs">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`settings-tab-button flex items-center gap-2 py-3 px-6 text-sm font-semibold transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'active text-blue-600'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className={`h-4.5 w-4.5 ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'}`} />
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Stats Overview */}
                <div className="settings-stats-grid">
                  <div className="settings-stats-card stats-blue">
                    <div className="flex items-center">
                      <div className="settings-stats-icon">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-xs font-bold text-blue-900/60 uppercase tracking-wider">Total Crew</p>
                        <p className="text-2xl font-bold text-blue-900">{dashboardStats.totalCrew || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="settings-stats-card stats-green">
                    <div className="flex items-center">
                      <div className="settings-stats-icon">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-xs font-bold text-green-900/60 uppercase tracking-wider">Approved</p>
                        <p className="text-2xl font-bold text-green-900">{dashboardStats.approved || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="settings-stats-card stats-yellow">
                    <div className="flex items-center">
                      <div className="settings-stats-icon">
                        <Clock className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-xs font-bold text-yellow-900/60 uppercase tracking-wider">Pending</p>
                        <p className="text-2xl font-bold text-yellow-900">{dashboardStats.pending || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="settings-stats-card stats-red">
                    <div className="flex items-center">
                      <div className="settings-stats-icon">
                        <AlertTriangle className="h-6 w-6 text-red-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-xs font-bold text-red-900/60 uppercase tracking-wider">Missing Docs</p>
                        <p className="text-2xl font-bold text-red-900">{dashboardStats.missingDocs || 0}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-[24px] border border-slate-200/60 p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Governance Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => setActiveTab('status-management')}
                      className="quick-action-button flex items-center p-4"
                    >
                      <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <div className="text-left ml-4">
                        <p className="text-sm font-bold text-slate-900">Status Governance</p>
                        <p className="text-xs text-slate-500">Global crew status & approval workflows</p>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('export-download')}
                      className="quick-action-button flex items-center p-4"
                    >
                      <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                        <Download className="h-5 w-5" />
                      </div>
                      <div className="text-left ml-4">
                        <p className="text-sm font-bold text-slate-900">Export Intelligence</p>
                        <p className="text-xs text-slate-500">Generate and download composite crew reports</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Status Management Tab */}
            {activeTab === 'status-management' && (
              <div className="space-y-6">
                {/* Status Overview */}
                <div className="bg-white rounded-[24px] border border-slate-200/60 p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-800 mb-6">Crew Status Overview</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl flex items-center">
                      <div className="p-2.5 bg-amber-100 rounded-xl text-amber-600 mr-3">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Pending Review</p>
                        <p className="text-2xl font-bold text-amber-900">{statusCounts.pending}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex items-center">
                      <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600 mr-3">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Approved</p>
                        <p className="text-2xl font-bold text-emerald-900">{statusCounts.approved}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl flex items-center">
                      <div className="p-2.5 bg-rose-100 rounded-xl text-rose-600 mr-3">
                        <X className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">Rejected</p>
                        <p className="text-2xl font-bold text-rose-900">{statusCounts.rejected}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-2xl flex items-center">
                      <div className="p-2.5 bg-orange-100 rounded-xl text-orange-600 mr-3">
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-orange-800 uppercase tracking-wider">Missing Docs</p>
                        <p className="text-2xl font-bold text-orange-900">{statusCounts.missingDocs}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Rules */}
                <div className="bg-white rounded-[24px] border border-slate-200/60 p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-800 mb-6">Status Rules & Governance</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rule-card rule-pending transition-all">
                      <h4 className="font-bold text-slate-900">Pending Review</h4>
                      <p className="text-sm text-slate-500">Newly submitted profiles awaiting initial administrative screening.</p>
                    </div>
                    <div className="rule-card rule-approved transition-all">
                      <h4 className="font-bold text-slate-900">Approved for Client View</h4>
                      <p className="text-sm text-slate-500">Vetted crew members available for shortlisting and deployment.</p>
                    </div>
                    <div className="rule-card rule-rejected transition-all">
                      <h4 className="font-bold text-slate-900">Rejected</h4>
                      <p className="text-sm text-slate-500">Profiles that do not meet organizational standards or compliance requirements.</p>
                    </div>
                    <div className="rule-card rule-missing transition-all">
                      <h4 className="font-bold text-slate-900">Missing Documents</h4>
                      <p className="text-sm text-slate-500">Incomplete submissions requiring further documentation from the crew.</p>
                    </div>
                    <div className="rule-card rule-priority transition-all col-span-full">
                      <h4 className="font-bold text-slate-900">Priority / Urgent</h4>
                      <p className="text-sm text-slate-500">High-priority profiles requiring expedited review for immediate placement needs.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'export-download' && (
              <div className="bg-white rounded-[24px] border border-slate-200/60 p-8 shadow-sm text-center max-w-2xl mx-auto">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-6">
                  <Download className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Export Crew Intelligence</h3>
                <p className="text-slate-500 mb-8 px-4">Generate a comprehensive CSV export containing all filtered crew data, professional details, and current status indicators.</p>
                
                <button
                  onClick={handleExport}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center mx-auto"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Initiate CSV Export
                </button>
              </div>
            )}

      {/* Crew Detail Modal */}
      {showDetailModal && selectedCrew && (
        <div className="fixed inset-0 settings-modal-backdrop flex items-center justify-center p-4 z-50">
          <div className="bg-white settings-modal-content w-full max-w-5xl max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="modal-header-gradient flex justify-between items-center p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <User className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Crew Intelligence Dossier</h3>
              </div>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSidebarOpen(true);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Personal Information */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Personal Information</h4>
                  <div className="space-y-1.5">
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
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Professional Information</h4>
                  <div className="space-y-1.5">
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
                  </div>
                </div>
              </div>

              {/* Documents Section */}
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Documents</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(selectedCrew.documents || {}).map(([docType, doc]) => (
                    <div key={docType} className={`border rounded-lg p-3 ${doc ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <p className="text-sm font-medium text-gray-900 capitalize">{docType}</p>
                            {doc ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <X className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                          {doc ? (
                            <p className="text-xs text-gray-500">{doc.name}</p>
                          ) : (
                            <p className="text-xs text-red-500">Missing</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="flex flex-wrap justify-end gap-3 p-6 border-t border-slate-100 bg-slate-50/50">
              <button
                onClick={handlePrintProfile}
                className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center shadow-sm font-semibold transition-all duration-200"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print Profile
              </button>
              <button
                onClick={() => setShowClientAssignmentModal(true)}
                className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 flex items-center shadow-md font-semibold transition-all duration-200"
              >
                <Users className="h-4 w-4 mr-2" />
                Assign to Client
              </button>
              <button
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
                className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-md font-semibold transition-all duration-200"
              >
                Update Status
              </button>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSidebarOpen(true);
                }}
                className="px-5 py-2.5 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 font-semibold transition-all duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {showStatusModal && selectedCrew && (
        <div className="fixed inset-0 settings-modal-backdrop flex items-center justify-center p-4 z-[60]">
          <div className="bg-white settings-modal-content w-full max-w-md shadow-2xl">
            <div className="modal-header-gradient p-6 flex justify-between items-center border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Update Governance Status</h3>
              </div>
              <button
                onClick={() => {
                  setShowStatusModal(false);
                  setSidebarOpen(true);
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Target Status</label>
                <Dropdown
                  value={statusForm.status}
                  onChange={(value) => setStatusForm(prev => ({ ...prev, status: value }))}
                  placeholder="Select status"
                  options={STATUS_OPTIONS.map(status => ({
                    label: status.label,
                    value: status.value
                  }))}
                  className="w-full"
                />
              </div>

              <div className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100 transition-colors hover:bg-slate-100/50">
                <input
                  type="checkbox"
                  id="priority"
                  checked={statusForm.priority}
                  onChange={(e) => setStatusForm(prev => ({ ...prev, priority: e.target.checked }))}
                  className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-slate-300 rounded transition-all cursor-pointer"
                />
                <label htmlFor="priority" className="ml-3 block text-sm font-semibold text-slate-700 cursor-pointer select-none">
                  Escalate to High Priority
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Internal Observations</label>
                <textarea
                  value={statusForm.internalComments}
                  onChange={(e) => setStatusForm(prev => ({ ...prev, internalComments: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none text-sm"
                  placeholder="Record internal-only team observations..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Public Admin Notes</label>
                <textarea
                  value={statusForm.adminNotes}
                  onChange={(e) => setStatusForm(prev => ({ ...prev, adminNotes: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none text-sm"
                  placeholder="Notes visible to the crew member..."
                />
              </div>
            </div>

            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowStatusModal(false);
                  setSidebarOpen(true);
                }}
                className="px-5 py-2.5 text-sm font-bold bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleStatusUpdate}
                className="px-6 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
              >
                Execute Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Client Assignment Modal */}
      {showClientAssignmentModal && selectedCrew && (
        <div className="fixed inset-0 settings-modal-backdrop flex items-center justify-center p-4 z-[70]">
          <div className="bg-white settings-modal-content w-full max-w-md shadow-2xl">
            <div className="modal-header-gradient p-6 flex justify-between items-center border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Deployment Shortlist</h3>
              </div>
              <button
                onClick={() => {
                  setShowClientAssignmentModal(false);
                  setSidebarOpen(true);
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 mb-6">
                <p className="text-sm text-emerald-800">Assigning <strong>{selectedCrew.fullName}</strong> ({selectedCrew.rank}) to a client shortlist for prospective deployment.</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Target Client Organization</label>
                  <Dropdown
                    value={selectedClientId}
                    onChange={(value) => setSelectedClientId(value)}
                    placeholder="Choose a client..."
                    options={clients && clients.length > 0 ? [
                      { label: 'Choose a client...', value: '' },
                      ...clients.map(client => ({
                        label: `${client.companyName} - ${client.contactPerson}`,
                        value: client._id
                      }))
                    ] : [
                      { label: 'No clients available', value: '', disabled: true }
                    ]}
                    className="w-full"
                    disabled={!clients || clients.length === 0}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowClientAssignmentModal(false);
                  setSidebarOpen(true);
                }}
                className="px-5 py-2.5 text-sm font-bold bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignToClient}
                className="px-6 py-2.5 text-sm font-bold bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
              >
                Confirm Assignment
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </PageLayout>
  );
};

const Settings = () => {
  return <SettingsContent />;
};

export default Settings;
