import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import { 
  Ship, 
  Search, 
  Eye, 
  X, 
  Building,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  MoreVertical,
  UserCheck,
  UserX,
  Calendar,
  MessageSquare,
  Users,
  Plus,
  Edit,
  Trash2,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Shield,
  Plane,
  ArrowRight,
  Download
} from 'lucide-react';
import toast from 'react-hot-toast';

const ClientManagementContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isApiCallInProgress, setIsApiCallInProgress] = useState(false);
  const [lastRefreshTime, setLastRefreshTime] = useState(0);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [expandedClients, setExpandedClients] = useState(new Set());
  const [clientStaff, setClientStaff] = useState({});
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [selectedStaffClient, setSelectedStaffClient] = useState(null);
  const [staffForm, setStaffForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    designation: '',
    department: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showClientPassword, setShowClientPassword] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [selectedStaffForPermissions, setSelectedStaffForPermissions] = useState(null);
  const [staffPermissions, setStaffPermissions] = useState({});
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  
  // Filters
  const [filters, setFilters] = useState({
    search: '',
    isActive: ''
  });
  
  // Create client form
  const [createForm, setCreateForm] = useState({
    companyName: '',
    email: '',
    password: '',
    contactPerson: '',
    phone: '',
    address: '',
    industry: ''
  });

  // Edit client form
  const [editForm, setEditForm] = useState({
    companyName: '',
    email: '',
    password: '',
    contactPerson: '',
    phone: '',
    address: '',
    industry: ''
  });
  
  // Client Fleets and Vessels
  const [clientFleets, setClientFleets] = useState({});
  const [showFleetModal, setShowFleetModal] = useState(false);
  const [showVesselModal, setShowVesselModal] = useState(false);
  const [selectedFleetClient, setSelectedFleetClient] = useState(null);
  const [selectedFleetForVessel, setSelectedFleetForVessel] = useState(null);
  const [shouldReopenVesselModal, setShouldReopenVesselModal] = useState(false);
  
  // Delete confirmation modals
  const [showDeleteClientModal, setShowDeleteClientModal] = useState(false);
  const [showDeleteStaffModal, setShowDeleteStaffModal] = useState(false);
  const [showDeleteFleetModal, setShowDeleteFleetModal] = useState(false);
  const [showDeleteVesselModal, setShowDeleteVesselModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [countries, setCountries] = useState([]);
  const [countrySearch, setCountrySearch] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [fleetForm, setFleetForm] = useState({
    country: ''
  });
  const [vesselForm, setVesselForm] = useState({
    name: '',
    mmsi: '',
    imo: '',
    vesselType: '',
    status: 'Active',
    selectedFleetId: ''
  });    

  // All vessel types from crew registration form
  const ALL_VESSEL_TYPES = [
    // Offshore Support Vessels
    'AHT', 'AHTS', 'PSV', 'FSV', 'OSV', 'MSV', 'MPSV', 'CSV', 'DSV', 'ROVSV', 'ERRV', 'SOV', 'SPMV', 'IMR', 'CLV', 'CWV', 'CB', 'UV', 'TUG',
    // Tankers & Energy Transport Vessels
    'VLCC', 'ULCC', 'Aframax', 'Suezmax', 'Panamax', 'LR1', 'LR2', 'MR', 'SR', 'LNGC', 'LPGC', 'FSO', 'FPSO', 'FLNG', 'FPU', 'FSRU', 'COT', 'CT', 'OBO',
    // Cargo, Container & Bulk Vessels
    'BC', 'OBC', 'GBC', 'GCV', 'MPP', 'CON', 'RORO', 'ROPAX', 'LOLO', 'HC', 'HLCV', 'PC', 'LASH', 'FEEDER', 'PCC', 'PCTC', 'REEFER',
    // Special Purpose & Research Vessels
    'RV', 'SV', 'SSV', 'DSRV', 'ASV', 'USV', 'DPV', 'PLSV', 'SRV', 'HYV', 'POLV', 'T-ATF', 'T-ARS',
    // Passenger & Service Vessels
    'FERRY', 'CRS', 'HSC', 'CAT', 'YACHT', 'MEV'
  ];
  const [editingFleet, setEditingFleet] = useState(null);
  const [editingVessel, setEditingVessel] = useState(null);
  const [transferringVessel, setTransferringVessel] = useState(null);
  const [transferFleetId, setTransferFleetId] = useState('');

  // Reset search when modal opens/closes
  useEffect(() => {
    if (!showCreateModal) {
      setFilters(prev => ({ ...prev, search: '' }));
    }
  }, [showCreateModal]);

  // Fetch countries on component mount
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await api.get('/admin/countries');
        setCountries(response.data.countries || []);
      } catch (error) {
        console.error('Error fetching countries:', error);
        // Fallback to hardcoded list if API fails
        const fallbackCountries = [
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
        setCountries(fallbackCountries);
      }
    };
    fetchCountries();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showCountryDropdown && !event.target.closest('.country-dropdown-container')) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCountryDropdown]);

  const fetchClients = useCallback(async (customFilters = null, customPage = null) => {
    try {
      setIsApiCallInProgress(true);
      setLoading(true);
      const filtersToUse = customFilters !== null ? customFilters : filters;
      const pageToUse = customPage !== null ? customPage : currentPage;
      
      const params = new URLSearchParams({
        page: pageToUse,
        limit: limit
      });
      
      // Only add filters if they have values
      if (filtersToUse.search && filtersToUse.search.trim()) {
        params.append('search', filtersToUse.search.trim());
      }
      if (filtersToUse.isActive) {
        params.append('isActive', filtersToUse.isActive);
      }
      
      const response = await api.get(`/admin/clients?${params}`);
      setClients(response.data.clients || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching clients:', error);
      toast.error('Failed to fetch clients');
      // Set empty state on error
      setClients([]);
      setTotalPages(1);
      setTotal(0);
    } finally {
      setLoading(false);
      setIsApiCallInProgress(false);
    }
  }, [currentPage, limit, filters]);
  
  // Force refresh function that uses current state
  const forceRefreshClients = useCallback(async () => {
    try {
      setIsApiCallInProgress(true);
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: limit
      });
      
      // Only add filters if they have values
      if (filters.search && filters.search.trim()) {
        params.append('search', filters.search.trim());
      }
      if (filters.isActive) {
        params.append('isActive', filters.isActive);
      }
      
      console.log('🔄 Force refreshing clients with params:', params.toString());
      const response = await api.get(`/admin/clients?${params}`);
      console.log('✅ Clients fetched:', response.data.clients?.length || 0, 'clients');
      
      setClients(response.data.clients || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching clients:', error);
      toast.error('Failed to fetch clients');
      // Set empty state on error
      setClients([]);
      setTotalPages(1);
      setTotal(0);
    } finally {
      setLoading(false);
      setIsApiCallInProgress(false);
    }
  }, [currentPage, limit, filters.search, filters.isActive]);

  // Initial fetch on mount
  useEffect(() => {
    fetchClients();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  // Combined effect for filters, search, and pagination to prevent multiple API calls
  useEffect(() => {
    // Skip initial render (already handled by mount effect)
    const isInitialRender = filters.search === undefined && currentPage === 1;
    if (isInitialRender) return;
    
    const timeoutId = setTimeout(() => {
      fetchClients();
    }, 300); // 300ms delay to prevent rapid API calls

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.isActive, currentPage]);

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
    fetchClients();
  }, [lastRefreshTime, fetchClients]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleCreateClient = async () => {
    try {
      // Validate form before submitting
      if (!createForm.companyName.trim()) {
        toast.error('Please enter company name');
        return;
      }
      if (!createForm.email.trim()) {
        toast.error('Please enter email');
        return;
      }
      if (!createForm.password.trim() || createForm.password.length < 6) {
        toast.error('Password must be at least 6 characters long');
        return;
      }
      if (!createForm.contactPerson.trim()) {
        toast.error('Please enter contact person');
        return;
      }
      if (!createForm.phone.trim()) {
        toast.error('Please enter phone number');
        return;
      }
      if (!createForm.address.trim()) {
        toast.error('Please enter address');
        return;
      }
      if (!createForm.industry.trim()) {
        toast.error('Please enter industry');
        return;
      }

      console.log('Creating client with data:', createForm);
      const response = await api.post('/admin/clients', createForm);
      console.log('Client creation response:', response.data);
      
      toast.success('Client created successfully!');
      setShowCreateModal(false);
      setCreateForm({
        companyName: '',
        email: '',
        password: '',
        contactPerson: '',
        phone: '',
        address: '',
        industry: ''
      });
      // Reset search filter when creating new client
      setFilters(prev => ({ ...prev, search: '' }));
      fetchClients();
    } catch (error) {
      console.error('Error creating client:', error);
      console.error('Error response:', error.response?.data);
      
      // Show specific error messages
      if (error.response?.data?.message) {
        toast.error(`Error: ${error.response.data.message}`);
      } else if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => err.msg || err.message).join(', ');
        toast.error(`Validation Error: ${errorMessages}`);
      } else if (error.response?.status === 400) {
        toast.error('Bad Request: Please check your input data');
      } else if (error.response?.status === 401) {
        toast.error('Unauthorized: Please login again');
      } else if (error.response?.status === 403) {
        toast.error('Forbidden: You do not have permission to create clients');
      } else if (error.response?.status === 500) {
        toast.error('Server Error: Please try again later');
      } else if (error.message === 'Network Error') {
        toast.error('Network Error: Please check your connection');
      } else {
        toast.error(`Error creating client: ${error.message || 'Unknown error'}`);
      }
    }
  };

  const handleEditClient = async (clientId) => {
    try {
      const response = await api.get(`/admin/clients/${clientId}`);
      const client = response.data;
      setEditingClient(client);
      setShowClientPassword(false);
      
      // Explicitly set password to empty to prevent browser autofill
      setEditForm({
        companyName: client.companyName || '',
        email: client.email || '',
        password: '', // Always empty - never pre-fill password for security
        contactPerson: client.contactPerson || '',
        phone: client.phone || '',
        address: client.address || '',
        industry: client.industry || ''
      });
      
      setShowEditModal(true);
      
      // Force clear password field after a small delay to override browser autofill
      setTimeout(() => {
        setEditForm(prev => ({ ...prev, password: '' }));
      }, 100);
    } catch (error) {
      console.error('Error fetching client for edit:', error);
      toast.error('Failed to load client details');
    }
  };

  const handleUpdateClient = async () => {
    try {
      if (!editingClient) return;

      // Validate form before submitting
      if (!editForm.companyName.trim()) {
        toast.error('Please enter company name');
        return;
      }
      if (!editForm.email.trim()) {
        toast.error('Please enter email');
        return;
      }
      if (editForm.password && editForm.password.length < 6) {
        toast.error('Password must be at least 6 characters long');
        return;
      }
      if (!editForm.contactPerson.trim()) {
        toast.error('Please enter contact person');
        return;
      }
      if (!editForm.phone.trim()) {
        toast.error('Please enter phone number');
        return;
      }
      if (!editForm.industry.trim()) {
        toast.error('Please enter industry');
        return;
      }

      // Prepare update data (exclude password if not provided)
      const updateData = {
        companyName: editForm.companyName,
        email: editForm.email,
        contactPerson: editForm.contactPerson,
        phone: editForm.phone,
        address: editForm.address || '',
        industry: editForm.industry
      };

      // Only include password if it's been changed
      if (editForm.password && editForm.password.trim()) {
        updateData.password = editForm.password;
      }

      console.log('Updating client with data:', updateData);
      const response = await api.put(`/admin/clients/${editingClient._id}`, updateData);
      console.log('Client update response:', response.data);
      
      toast.success('Client updated successfully!');
      setShowEditModal(false);
      setEditingClient(null);
      setShowClientPassword(false);
      setEditForm({
        companyName: '',
        email: '',
        password: '',
        contactPerson: '',
        phone: '',
        address: '',
        industry: ''
      });
      
      // Force refresh immediately using current state values
      await forceRefreshClients();
    } catch (error) {
      console.error('Error updating client:', error);
      console.error('Error response:', error.response?.data);
      
      // Show specific error messages
      if (error.response?.data?.message) {
        toast.error(`Error: ${error.response.data.message}`);
      } else if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => err.msg || err.message).join(', ');
        toast.error(`Validation Error: ${errorMessages}`);
      } else if (error.response?.status === 400) {
        toast.error('Bad Request: Please check your input data');
      } else if (error.response?.status === 401) {
        toast.error('Unauthorized: Please login again');
      } else if (error.response?.status === 403) {
        toast.error('Forbidden: You do not have permission to edit clients');
      } else if (error.response?.status === 404) {
        toast.error('Client not found');
      } else if (error.response?.status === 500) {
        toast.error('Server Error: Please try again later');
      } else if (error.message === 'Network Error') {
        toast.error('Network Error: Please check your connection');
      } else {
        toast.error(`Error updating client: ${error.message || 'Unknown error'}`);
      }
    }
  };

  const handleDeleteClient = (clientId, companyName) => {
    setItemToDelete({ type: 'client', id: clientId, name: companyName });
    setShowDeleteClientModal(true);
  };

  const confirmDeleteClient = async () => {
    if (!itemToDelete || itemToDelete.type !== 'client') return;

    try {
      setIsDeleting(true);
      await api.delete(`/admin/clients/${itemToDelete.id}`);
      toast.success('Client deleted successfully!');
      setShowDeleteClientModal(false);
      setItemToDelete(null);
      fetchClients();
    } catch (error) {
      console.error('Error deleting client:', error);
      if (error.response?.data?.message) {
        toast.error(`Error: ${error.response.data.message}`);
      } else if (error.response?.status === 404) {
        toast.error('Client not found');
      } else if (error.response?.status === 403) {
        toast.error('Forbidden: You do not have permission to delete clients');
      } else if (error.response?.status === 500) {
        toast.error('Server Error: Please try again later');
      } else {
        toast.error(`Error deleting client: ${error.message || 'Unknown error'}`);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  const handleStatusUpdate = async (clientId, isActive) => {
    try {
      await api.patch(`/admin/clients/${clientId}/status`, { isActive });
      fetchClients();
    } catch (error) {
      console.error('Error updating client status:', error);
    }
  };

  const handleViewDetails = async (clientId) => {
    try {
      const response = await api.get(`/admin/clients/${clientId}`);
      setSelectedClient(response.data);
      setShowDetailModal(true);
    } catch (error) {
      console.error('Error fetching client details:', error);
    }
  };

  // Download all clients data as Excel
  const handleDownloadData = async () => {
    try {
      toast.loading('Downloading client data...', { id: 'download' });
      
      console.log('Starting Excel export for clients...');
      const response = await api.get('/admin/clients/export/excel', {
        responseType: 'blob',
        timeout: 30000 // 30 seconds timeout
      });
      
      console.log('Excel response received:', {
        status: response.status,
        headers: response.headers,
        dataType: typeof response.data,
        dataSize: response.data?.size
      });
      
      // Check if response is actually an error (JSON error in blob)
      if (response.data.type === 'application/json') {
        const text = await response.data.text();
        const errorData = JSON.parse(text);
        throw new Error(errorData.message || 'Export failed');
      }
      
      // Create blob URL and trigger download
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from Content-Disposition header or use default
      const contentDisposition = response.headers['content-disposition'] || 
                                  response.headers['Content-Disposition'] ||
                                  response.headers.get?.('content-disposition');
      let filename = `clients_data_${new Date().toISOString().split('T')[0]}.xlsx`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/i);
        if (filenameMatch && filenameMatch[1]) {
          // Remove quotes if present
          filename = filenameMatch[1].replace(/^["']|["']$/g, '');
        }
      }
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }, 100);
      
      toast.success('Excel downloaded successfully', { id: 'download' });
    } catch (error) {
      console.error('Error exporting Excel:', error);
      
      // Handle blob error responses
      if (error.response?.data instanceof Blob) {
        try {
          const text = await error.response.data.text();
          const errorData = JSON.parse(text);
          toast.error(errorData.message || 'Failed to export Excel', { id: 'download' });
        } catch (parseError) {
          toast.error('Failed to export Excel. Please check your connection and try again.', { id: 'download' });
        }
      } else {
        toast.error(error.response?.data?.message || error.message || 'Failed to export Excel', { id: 'download' });
      }
    }
  };

  const toggleClientRow = async (clientId) => {
    const newExpanded = new Set(expandedClients);
    if (newExpanded.has(clientId)) {
      newExpanded.delete(clientId);
    } else {
      newExpanded.add(clientId);
      // Fetch staff when expanding
      if (!clientStaff[clientId]) {
        await fetchClientStaff(clientId);
      }
      // Fetch fleets when expanding
      if (!clientFleets[clientId]) {
        await fetchClientFleets(clientId);
      }
    }
    setExpandedClients(newExpanded);
  };

  const fetchClientStaff = async (clientId) => {
    try {
      const response = await api.get(`/admin/clients/${clientId}/staff`);
      setClientStaff(prev => ({
        ...prev,
        [clientId]: response.data.staff || []
      }));
    } catch (error) {
      console.error('Error fetching staff:', error);
      toast.error('Failed to fetch staff');
    }
  };

  const fetchClientFleets = async (clientId) => {
    try {
      const response = await api.get(`/admin/fleets?clientId=${clientId}`);
      const fleets = response.data.fleets || [];
      // For each fleet, fetch its vessels
      const fleetsWithVessels = await Promise.all(
        fleets.map(async (fleet) => {
          try {
            const vesselsResponse = await api.get(`/admin/vessels?fleetId=${fleet._id}`);
            return {
              ...fleet,
              vessels: vesselsResponse.data.vessels || []
            };
          } catch (error) {
            console.error(`Error fetching vessels for fleet ${fleet._id}:`, error);
            return { ...fleet, vessels: [] };
          }
        })
      );
      setClientFleets(prev => ({
        ...prev,
        [clientId]: fleetsWithVessels
      }));
    } catch (error) {
      console.error('Error fetching fleets:', error);
      toast.error('Failed to fetch fleets');
    }
  };

  const handleOpenStaffModal = (client) => {
    setSelectedStaffClient(client);
    setEditingStaff(null);
    setStaffForm({
      fullName: '',
      email: '',
      password: '',
      phone: '',
      designation: '',
      department: ''
    });
    setShowPassword(false);
    setShowStaffModal(true);
  };

  const handleEditStaff = (staff, client) => {
    setSelectedStaffClient(client);
    setEditingStaff(staff);
    setStaffForm({
      fullName: staff.fullName,
      email: staff.email,
      password: '', // Don't pre-fill password for security
      phone: staff.phone,
      designation: staff.designation,
      department: staff.department || ''
    });
    setShowPassword(false);
    setShowStaffModal(true);
  };

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    try {
      // Validate password
      if (!editingStaff && (!staffForm.password || staffForm.password.length < 6)) {
        toast.error('Password must be at least 6 characters');
        return;
      }
      
      // Prepare form data - only include password if it's provided (for edit) or required (for create)
      const formData = { ...staffForm };
      if (editingStaff && !formData.password) {
        // Remove password if not provided during edit
        delete formData.password;
      }
      
      if (editingStaff) {
        await api.put(`/admin/clients/${selectedStaffClient._id}/staff/${editingStaff._id}`, formData);
        toast.success('Staff updated successfully');
      } else {
        await api.post(`/admin/clients/${selectedStaffClient._id}/staff`, formData);
        toast.success('Staff created successfully');
      }
      setShowStaffModal(false);
      // Refresh staff list
      await fetchClientStaff(selectedStaffClient._id);
      setStaffForm({
        fullName: '',
        email: '',
        password: '',
        phone: '',
        designation: '',
        department: ''
      });
      setEditingStaff(null);
      setShowPassword(false);
    } catch (error) {
      console.error('Error saving staff:', error);
      toast.error(error.response?.data?.message || 'Failed to save staff');
    }
  };

  const handleDeleteStaff = (staffId, clientId, staffName) => {
    setItemToDelete({ type: 'staff', id: staffId, clientId, name: staffName || 'Staff Member' });
    setShowDeleteStaffModal(true);
  };

  const confirmDeleteStaff = async () => {
    if (!itemToDelete || itemToDelete.type !== 'staff') return;

    try {
      setIsDeleting(true);
      await api.delete(`/admin/clients/${itemToDelete.clientId}/staff/${itemToDelete.id}`);
      toast.success('Staff deleted successfully');
      setShowDeleteStaffModal(false);
      setItemToDelete(null);
      await fetchClientStaff(itemToDelete.clientId);
    } catch (error) {
      console.error('Error deleting staff:', error);
      toast.error('Failed to delete staff');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleOpenPermissions = (staff, client) => {
    setSelectedStaffForPermissions({ staff, client });
    // Initialize permissions with existing values or defaults
    const existingPerms = staff.permissions || {};
    setStaffPermissions({
      crewView: existingPerms.crewView !== undefined ? existingPerms.crewView : true,
      crewShortlist: existingPerms.crewShortlist !== undefined ? existingPerms.crewShortlist : true,
      crewRequest: existingPerms.crewRequest !== undefined ? existingPerms.crewRequest : true,
      crewDownloadCV: existingPerms.crewDownloadCV !== undefined ? existingPerms.crewDownloadCV : true,
      fleetView: existingPerms.fleetView !== undefined ? existingPerms.fleetView : true,
      fleetManage: existingPerms.fleetManage !== undefined ? existingPerms.fleetManage : false,
      vesselView: existingPerms.vesselView !== undefined ? existingPerms.vesselView : true,
      vesselManage: existingPerms.vesselManage !== undefined ? existingPerms.vesselManage : false,
      assignmentView: existingPerms.assignmentView !== undefined ? existingPerms.assignmentView : true,
      assignmentCreate: existingPerms.assignmentCreate !== undefined ? existingPerms.assignmentCreate : false,
      assignmentEdit: existingPerms.assignmentEdit !== undefined ? existingPerms.assignmentEdit : false,
      assignmentExport: existingPerms.assignmentExport !== undefined ? existingPerms.assignmentExport : false,
      requestView: existingPerms.requestView !== undefined ? existingPerms.requestView : true,
      requestCreate: existingPerms.requestCreate !== undefined ? existingPerms.requestCreate : true,
      flightRequestView: existingPerms.flightRequestView !== undefined ? existingPerms.flightRequestView : true,
      flightRequestCreate: existingPerms.flightRequestCreate !== undefined ? existingPerms.flightRequestCreate : false
    });
    setShowPermissionsModal(true);
  };

  const handleUpdatePermissions = async (e) => {
    e.preventDefault();
    try {
      const clientId = selectedStaffForPermissions.client._id;
      await api.put(
        `/admin/clients/${clientId}/staff/${selectedStaffForPermissions.staff._id}/permissions`,
        { permissions: staffPermissions }
      );
      toast.success('Permissions updated successfully');
      setShowPermissionsModal(false);
      setSelectedStaffForPermissions(null);
      // Refresh staff list
      await fetchClientStaff(clientId);
    } catch (error) {
      console.error('Error updating permissions:', error);
      toast.error('Failed to update permissions');
    }
  };

  // Fleet & Vessel Handlers
  const handleOpenFleetModal = (client) => {
    setSelectedFleetClient(client);
    setEditingFleet(null);
    setFleetForm({ country: '' });
    setCountrySearch('');
    setShowCountryDropdown(false);
    setShowFleetModal(true);
  };

  const handleEditFleet = (fleet, client) => {
    setSelectedFleetClient(client);
    setEditingFleet(fleet);
    setFleetForm({ country: fleet.country || '' });
    setCountrySearch(fleet.country || '');
    setShowCountryDropdown(false);
    setShowFleetModal(true);
  };

  const handleCreateFleet = async (e) => {
    e.preventDefault();
    try {
      if (!fleetForm.country || !fleetForm.country.trim()) {
        toast.error('Please select a country');
        return;
      }
      
      if (!selectedFleetClient || !selectedFleetClient._id) {
        toast.error('Please select a client');
        return;
      }
      
      let newFleet = null;
      if (editingFleet) {
        await api.patch(`/admin/fleets/${editingFleet._id}`, fleetForm);
        toast.success('Fleet updated successfully');
      } else {
        const payload = {
          country: fleetForm.country.trim(),
          clientId: selectedFleetClient._id
        };
        
        console.log('Creating fleet with payload:', payload);
        
        const response = await api.post('/admin/fleets', payload);
        newFleet = response.data.fleet || response.data;
        toast.success('Fleet created successfully');
      }
      setShowFleetModal(false);
      await fetchClientFleets(selectedFleetClient._id);
      
      // If we should reopen vessel modal, do so with the newly created fleet
      if (shouldReopenVesselModal && !editingFleet && newFleet) {
        setSelectedFleetForVessel(newFleet);
        setVesselForm(prev => ({ ...prev, selectedFleetId: newFleet._id }));
        setShowVesselModal(true);
        setShouldReopenVesselModal(false);
      } else {
        setShouldReopenVesselModal(false);
      }
      
      setFleetForm({ country: '' });
      setCountrySearch('');
      setShowCountryDropdown(false);
      setEditingFleet(null);
    } catch (error) {
      console.error('Error saving fleet:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        errors: error.response?.data?.errors
      });
      
      // Log full error response for debugging
      if (error.response?.data) {
        console.error('Full error response:', JSON.stringify(error.response.data, null, 2));
      }
      
      // Show detailed error message
      if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
        const errorMessages = error.response.data.errors.map(err => {
          console.error('Validation error item:', err);
          return err.msg || err.message || JSON.stringify(err);
        }).join(', ');
        toast.error(`Validation error: ${errorMessages}`);
      } else {
        toast.error(error.response?.data?.message || 'Failed to save fleet');
      }
    }
  };

  const handleDeleteFleet = (fleetId, clientId, fleetCountry) => {
    setItemToDelete({ type: 'fleet', id: fleetId, clientId, name: fleetCountry || 'Fleet' });
    setShowDeleteFleetModal(true);
  };

  const confirmDeleteFleet = async () => {
    if (!itemToDelete || itemToDelete.type !== 'fleet') return;

    try {
      setIsDeleting(true);
      await api.delete(`/admin/fleets/${itemToDelete.id}`);
      toast.success('Fleet deleted successfully');
      setShowDeleteFleetModal(false);
      setItemToDelete(null);
      await fetchClientFleets(itemToDelete.clientId);
    } catch (error) {
      console.error('Error deleting fleet:', error);
      toast.error('Failed to delete fleet');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleOpenVesselModal = (fleet, client) => {
    setSelectedFleetForVessel(fleet);
    setSelectedFleetClient(client);
    setEditingVessel(null);
    setVesselForm({ 
      name: '', 
      mmsi: '', 
      imo: '', 
      vesselType: '', 
      status: 'Active',
      selectedFleetId: fleet ? fleet._id : ''
    });
    setShowVesselModal(true);
  };

  const handleOpenVesselModalForStaff = (staff, client) => {
    // Open vessel modal - user can select fleet from dropdown or add new one
    setSelectedFleetForVessel(null);
    setSelectedFleetClient(client);
    setEditingVessel(null);
    setVesselForm({ 
      name: '', 
      mmsi: '', 
      imo: '', 
      vesselType: '', 
      status: 'Active',
      selectedFleetId: ''
    });
    setShowVesselModal(true);
  };

  const handleEditVessel = (vessel, fleet, client) => {
    setSelectedFleetForVessel(fleet);
    setSelectedFleetClient(client);
    setEditingVessel(vessel);
    setVesselForm({
      name: vessel.name,
      mmsi: vessel.mmsi || '',
      imo: vessel.imo || '',
      vesselType: vessel.vesselType || '',
      status: vessel.status || 'Active',
      selectedFleetId: fleet._id
    });
    setShowVesselModal(true);
  };

  const handleCreateVessel = async (e) => {
    e.preventDefault();
    try {
      if (!vesselForm.name.trim()) {
        toast.error('Please enter vessel name');
        return;
      }
      
      // Get the selected fleet ID from form or from selectedFleetForVessel
      const fleetId = vesselForm.selectedFleetId || (selectedFleetForVessel ? selectedFleetForVessel._id : null);
      
      if (!fleetId) {
        toast.error('Please select a fleet');
        return;
      }
      
      if (editingVessel) {
        await api.patch(`/admin/vessels/${editingVessel._id}`, vesselForm);
        toast.success('Vessel updated successfully');
      } else {
        const { selectedFleetId, ...vesselData } = vesselForm;
        await api.post('/admin/vessels', {
          ...vesselData,
          fleetId: fleetId
        });
        toast.success('Vessel created successfully');
      }
      setShowVesselModal(false);
      await fetchClientFleets(selectedFleetClient._id);
      setVesselForm({ name: '', mmsi: '', imo: '', vesselType: '', status: 'Active', selectedFleetId: '' });
      setEditingVessel(null);
    } catch (error) {
      console.error('Error saving vessel:', error);
      toast.error(error.response?.data?.message || 'Failed to save vessel');
    }
  };

  const handleDeleteVessel = (vesselId, clientId, vesselName) => {
    setItemToDelete({ type: 'vessel', id: vesselId, clientId, name: vesselName || 'Vessel' });
    setShowDeleteVesselModal(true);
  };

  const confirmDeleteVessel = async () => {
    if (!itemToDelete || itemToDelete.type !== 'vessel') return;

    try {
      setIsDeleting(true);
      await api.delete(`/admin/vessels/${itemToDelete.id}`);
      toast.success('Vessel deleted successfully');
      setShowDeleteVesselModal(false);
      setItemToDelete(null);
      await fetchClientFleets(itemToDelete.clientId);
    } catch (error) {
      console.error('Error deleting vessel:', error);
      toast.error('Failed to delete vessel');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleTransferVessel = async (vessel, currentFleet, client) => {
    if (!transferFleetId) {
      toast.error('Please select a fleet to transfer to');
      return;
    }
    if (transferFleetId === currentFleet._id) {
      toast.error('Vessel is already in this fleet');
      return;
    }
    try {
      await api.patch(`/admin/vessels/${vessel._id}`, {
        fleetId: transferFleetId
      });
      toast.success('Vessel transferred successfully');
      setTransferringVessel(null);
      setTransferFleetId('');
      await fetchClientFleets(client._id);
    } catch (error) {
      console.error('Error transferring vessel:', error);
      toast.error(error.response?.data?.message || 'Failed to transfer vessel');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="client-management-container min-h-screen bg-gray-50 flex page-layout-stable">
      {/* Sidebar */}
      <FixedSidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
        reminders={[]}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      } transition-all duration-300 overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center py-3">
              <div className="flex items-center">
              <img 
                src="/Crewdex.png?v=1" 
                alt="Crewdex Logo" 
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
              />
                <h1 className="text-lg sm:text-xl ml-2 sm:ml-3 font-bold text-gray-900">Client Management</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 py-3 sm:py-4 overflow-x-hidden overflow-y-auto">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 overflow-x-hidden">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-blue-100 rounded-lg">
                <Building className="h-4 w-4 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Total Clients</p>
                <p className="text-xl font-bold text-gray-900">{total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-green-100 rounded-lg">
                <UserCheck className="h-4 w-4 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Active</p>
                <p className="text-xl font-bold text-gray-900">
                  {clients.filter(c => c.isActive).length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className="p-1.5 bg-red-100 rounded-lg">
                <UserX className="h-4 w-4 text-red-600" />
              </div>
              <div className="ml-3">
                <p className="text-xs font-medium text-gray-600">Inactive</p>
                <p className="text-xl font-bold text-gray-900">
                  {clients.filter(c => !c.isActive).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-lg shadow mb-3">
          <div className="p-3">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0">
              {/* Search */}
              <div className="w-full sm:w-64 lg:w-80">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by company name, contact person, or email..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
                  />
                  {filters.search && (
                    <button
                      onClick={() => handleFilterChange('search', '')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filters and Actions */}
              <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
                <select
                  value={filters.isActive}
                  onChange={(e) => handleFilterChange('isActive', e.target.value)}
                  className="px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base w-full sm:w-auto"
                >
                  <option value="">All Status</option>
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
                
                {/* Download Data Button */}
                <button
                  onClick={handleDownloadData}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto"
                >
                  <Download className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Download Data</span>
                  <span className="sm:hidden">Download</span>
                </button>
                
                {/* Add Client Button */}
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto"
                >
                  <Building className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Add Client</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Clients Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden stable-table">
          <div className="table-container overflow-x-auto overflow-y-visible" style={{ maxWidth: '100%' }}>
            <table className="client-table min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact Person
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Industry
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <>
                    {[...Array(5)].map((_, index) => (
                      <tr key={index} className="animate-pulse">
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="flex items-center">
                            <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gray-200 rounded-full"></div>
                            <div className="ml-2 sm:ml-4">
                              <div className="h-3 sm:h-4 bg-gray-200 rounded w-24 sm:w-32 mb-2"></div>
                              <div className="h-2 sm:h-3 bg-gray-200 rounded w-20 sm:w-24"></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="h-3 sm:h-4 bg-gray-200 rounded w-20 sm:w-24"></div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="h-3 sm:h-4 bg-gray-200 rounded w-24 sm:w-32"></div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="h-3 sm:h-4 bg-gray-200 rounded w-20 sm:w-28"></div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="h-3 sm:h-4 bg-gray-200 rounded w-16 sm:w-20"></div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="h-5 sm:h-6 bg-gray-200 rounded-full w-12 sm:w-16"></div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <div className="h-6 sm:h-8 bg-gray-200 rounded w-12 sm:w-16"></div>
                            <div className="h-6 sm:h-8 bg-gray-200 rounded w-12 sm:w-16"></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </>
                ) : clients.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-3 sm:px-4 lg:px-6 py-8 sm:py-12 text-center text-xs sm:text-sm text-gray-500">
                      No clients found
                    </td>
                  </tr>
                ) : (
                  clients.map((client) => (
                    <React.Fragment key={client._id}>
                      <tr 
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleClientRow(client._id)}
                      >
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleClientRow(client._id);
                              }}
                              className="mr-2 text-gray-400 hover:text-gray-600"
                            >
                              {expandedClients.has(client._id) ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </button>
                            <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary-100 flex items-center justify-center">
                                <Building className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600" />
                              </div>
                            </div>
                            <div className="ml-2 sm:ml-4">
                              <div className="text-xs sm:text-sm font-medium text-gray-900">{client.companyName}</div>
                              <div className="text-xs sm:text-sm text-gray-500">{client.phone}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <div className="text-xs sm:text-sm text-gray-900">{client.contactPerson}</div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <div className="text-xs sm:text-sm text-gray-900">{client.email}</div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <div className="text-xs sm:text-sm text-gray-900">{client.industry}</div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            client.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {client.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500">
                          {formatDate(client.createdAt)}
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-right text-xs sm:text-sm font-medium">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewDetails(client._id);
                              }}
                              className="text-primary-600 hover:text-primary-900"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditClient(client._id);
                              }}
                              className="text-blue-600 hover:text-blue-900"
                              title="Edit Client"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteClient(client._id, client.companyName);
                              }}
                              className="text-red-600 hover:text-red-900"
                              title="Delete Client"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStatusUpdate(client._id, !client.isActive);
                              }}
                              className={client.isActive ? "text-red-600 hover:text-red-900" : "text-green-600 hover:text-green-900"}
                              title={client.isActive ? "Deactivate" : "Activate"}
                            >
                              {client.isActive ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {expandedClients.has(client._id) && (
                        <tr>
                          <td colSpan="7" className="px-3 sm:px-4 lg:px-6 py-4 bg-gray-50">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-sm font-semibold text-gray-900 flex items-center">
                                  <Users className="h-4 w-4 mr-2" />
                                  Staff Members ({clientStaff[client._id]?.length || 0})
                                </h4>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenStaffModal(client);
                                  }}
                                  className="flex items-center px-3 py-1.5 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700 transition-colors"
                                >
                                  <Plus className="h-3 w-3 mr-1" />
                                  Add Staff
                                </button>
                              </div>
                              {clientStaff[client._id] && clientStaff[client._id].length > 0 ? (
                                <div className="overflow-x-auto">
                                  <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-100">
                                      <tr>
                                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">Name</th>
                                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">Email</th>
                                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">Phone</th>
                                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">Designation</th>
                                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">Department</th>
                                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                                        <th className="px-3 py-2 text-right text-xs font-medium text-gray-700 uppercase">Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                      {clientStaff[client._id].map((staff) => (
                                        <tr key={staff._id} className="hover:bg-gray-50">
                                          <td className="px-3 py-2 text-xs text-gray-900">{staff.fullName}</td>
                                          <td className="px-3 py-2 text-xs text-gray-900">{staff.email}</td>
                                          <td className="px-3 py-2 text-xs text-gray-900">{staff.phone}</td>
                                          <td className="px-3 py-2 text-xs text-gray-900">{staff.designation}</td>
                                          <td className="px-3 py-2 text-xs text-gray-900">{staff.department || 'N/A'}</td>
                                          <td className="px-3 py-2 text-xs">
                                            <span className={`px-2 py-1 rounded-full ${
                                              staff.isActive 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-red-100 text-red-800'
                                            }`}>
                                              {staff.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                          </td>
                                          <td className="px-3 py-2 text-right text-xs font-medium">
                                            <div className="flex justify-end space-x-2">
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleOpenVesselModalForStaff(staff, client);
                                                }}
                                                className="text-green-600 hover:text-green-900"
                                                title="Add Vessel"
                                              >
                                                <Ship className="h-3 w-3" />
                                              </button>
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleEditStaff(staff, client);
                                                }}
                                                className="text-blue-600 hover:text-blue-900"
                                                title="Edit"
                                              >
                                                <Edit className="h-3 w-3" />
                                              </button>
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleOpenPermissions(staff, client);
                                                }}
                                                className="text-purple-600 hover:text-purple-900"
                                                title="Manage Permissions"
                                              >
                                                <Shield className="h-3 w-3" />
                                              </button>
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleDeleteStaff(staff._id, client._id, staff.fullName);
                                                }}
                                                className="text-red-600 hover:text-red-900"
                                                title="Delete"
                                              >
                                                <Trash2 className="h-3 w-3" />
                                              </button>
                                            </div>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              ) : (
                                <div className="text-center py-4 text-sm text-gray-500">
                                  No staff members found. Click "Add Staff" to create one.
                                </div>
                              )}

                            {/* Fleet & Vessel Section */}
                            <div className="mt-6 pt-4 border-t border-gray-300">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-sm font-semibold text-gray-900 flex items-center">
                                  <Ship className="h-4 w-4 mr-2" />
                                  Fleet & Vessel ({clientFleets[client._id]?.length || 0})
                                </h4>
                              </div>
                              {clientFleets[client._id] && clientFleets[client._id].length > 0 ? (
                                <div className="space-y-4">
                                  {clientFleets[client._id].map((fleet) => (
                                    <div key={fleet._id} className="border border-gray-200 rounded-lg p-3 bg-white">
                                      <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                          <h5 className="font-semibold text-sm text-gray-900">{fleet.country}</h5>
                                          <p className="text-xs text-gray-400 mt-1">
                                            {fleet.vessels?.length || 0} vessel{fleet.vessels?.length !== 1 ? 's' : ''}
                                          </p>
                                        </div>
                                        {/* <div className="flex items-center space-x-2">
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleOpenVesselModal(fleet, client);
                                            }}
                                            className="flex items-center px-2 py-1 bg-primary-500 text-white text-xs rounded hover:bg-primary-600"
                                            title="Add Vessel"
                                          >
                                            <Plus className="h-3 w-3 mr-1" />
                                            Vessel
                                          </button>
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleEditFleet(fleet, client);
                                            }}
                                            className="text-blue-600 hover:text-blue-900"
                                            title="Edit Fleet"
                                          >
                                            <Edit className="h-3 w-3" />
                                          </button>
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleDeleteFleet(fleet._id, client._id, fleet.country);
                                            }}
                                            className="text-red-600 hover:text-red-900"
                                            title="Delete Fleet"
                                          >
                                            <Trash2 className="h-3 w-3" />
                                          </button>
                                        </div> */}
                                      </div>
                                      
                                      {/* Vessels List */}
                                      {fleet.vessels && fleet.vessels.length > 0 && (
                                        <div className="mt-3 pt-3 border-t border-gray-100">
                                          <div className="overflow-x-auto">
                                            <table className="min-w-full divide-y divide-gray-200">
                                              <thead className="bg-gray-50">
                                                <tr>
                                                  <th className="px-2 py-1.5 text-left text-xs font-medium text-gray-700 uppercase">Vessel Name</th>
                                                  <th className="px-2 py-1.5 text-left text-xs font-medium text-gray-700 uppercase">Vessel Type</th>
                                                  <th className="px-2 py-1.5 text-left text-xs font-medium text-gray-700 uppercase">MMSI</th>
                                                  <th className="px-2 py-1.5 text-left text-xs font-medium text-gray-700 uppercase">IMO</th>
                                                  <th className="px-2 py-1.5 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                                                  <th className="px-2 py-1.5 text-right text-xs font-medium text-gray-700 uppercase">Actions</th>
                                                </tr>
                                              </thead>
                                              <tbody className="bg-white divide-y divide-gray-200">
                                                {fleet.vessels.map((vessel) => (
                                                  <tr key={vessel._id} className="hover:bg-gray-50">
                                                    <td className="px-2 py-1.5 text-xs text-gray-900">{vessel.name}</td>
                                                    <td className="px-2 py-1.5 text-xs text-gray-900">{vessel.vesselType || 'N/A'}</td>
                                                    <td className="px-2 py-1.5 text-xs text-gray-900">{vessel.mmsi || 'N/A'}</td>
                                                    <td className="px-2 py-1.5 text-xs text-gray-900">{vessel.imo || 'N/A'}</td>
                                                    <td className="px-2 py-1.5 text-xs">
                                                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                                                        vessel.status === 'Active' 
                                                          ? 'bg-green-100 text-green-800' 
                                                          : vessel.status === 'In Maintenance'
                                                          ? 'bg-yellow-100 text-yellow-800'
                                                          : 'bg-gray-100 text-gray-800'
                                                      }`}>
                                                        {vessel.status}
                                                      </span>
                                                    </td>
                                                    <td className="px-2 py-1.5 text-right text-xs font-medium">
                                                      <div className="flex justify-end space-x-2">
                                                        {transferringVessel?._id === vessel._id ? (
                                                          <div className="flex items-center space-x-2">
                                                            <select
                                                              value={transferFleetId}
                                                              onChange={(e) => setTransferFleetId(e.target.value)}
                                                              onClick={(e) => e.stopPropagation()}
                                                              className="px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-primary-500 bg-white"
                                                              autoFocus
                                                            >
                                                              <option value="">Select Fleet</option>
                                                              {(() => {
                                                                const allFleets = clientFleets[client._id] || [];
                                                                const currentFleetId = fleet._id?.toString() || String(fleet._id);
                                                                const otherFleets = allFleets.filter(f => {
                                                                  if (!f || !f._id) return false;
                                                                  const fId = f._id?.toString() || String(f._id);
                                                                  return fId && fId !== currentFleetId;
                                                                });
                                                                
                                                                if (otherFleets.length === 0) {
                                                                  return <option value="" disabled>No other fleets available</option>;
                                                                }
                                                                
                                                                return otherFleets.map((f) => (
                                                                  <option key={f._id} value={f._id}>
                                                                    {f.country}
                                                                  </option>
                                                                ));
                                                              })()}
                                                            </select>
                                                            <button
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleTransferVessel(vessel, fleet, client);
                                                              }}
                                                              className="text-green-600 hover:text-green-900"
                                                              title="Confirm Transfer"
                                                              disabled={!transferFleetId}
                                                            >
                                                              <ArrowRight className="h-3 w-3" />
                                                            </button>
                                                            <button
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                setTransferringVessel(null);
                                                                setTransferFleetId('');
                                                              }}
                                                              className="text-gray-600 hover:text-gray-900"
                                                              title="Cancel"
                                                            >
                                                              <X className="h-3 w-3" />
                                                            </button>
                                                          </div>
                                                        ) : (
                                                          <>
                                                            <button
                                                              onClick={async (e) => {
                                                                e.stopPropagation();
                                                                // Always refresh fleets to ensure we have latest data
                                                                await fetchClientFleets(client._id);
                                                                setTransferringVessel(vessel);
                                                                setTransferFleetId('');
                                                              }}
                                                              className="text-purple-600 hover:text-purple-900"
                                                              title="Transfer Vessel"
                                                            >
                                                              <ArrowRight className="h-3 w-3" />
                                                            </button>
                                                            <button
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleEditVessel(vessel, fleet, client);
                                                              }}
                                                              className="text-blue-600 hover:text-blue-900"
                                                              title="Edit"
                                                            >
                                                              <Edit className="h-3 w-3" />
                                                            </button>
                                                            <button
                                                              onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleDeleteVessel(vessel._id, client._id, vessel.name);
                                                              }}
                                                              className="text-red-600 hover:text-red-900"
                                                              title="Delete"
                                                            >
                                                              <Trash2 className="h-3 w-3" />
                                                            </button>
                                                          </>
                                                        )}
                                                      </div>
                                                    </td>
                                                  </tr>
                                                ))}
                                              </tbody>
                                            </table>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="text-center py-4 text-sm text-gray-500">
                                  No fleets found. Click "Add Fleet" to create one.
                                </div>
                              )}
                            </div>
                          </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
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

      {/* Client Detail Modal */}
      {showDetailModal && selectedClient && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-medium text-gray-900">Client Details</h3>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Company Name</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedClient.companyName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Industry</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedClient.industry}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Contact Person</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedClient.contactPerson}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedClient.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedClient.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`mt-1 inline-flex px-2 py-1 text-xs rounded-full ${
                      selectedClient.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedClient.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedClient.address}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Created At</label>
                  <p className="mt-1 text-sm text-gray-900">{formatDate(selectedClient.createdAt)}</p>
                </div>
                {selectedClient.lastLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Last Login</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedClient.lastLogin)}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => handleStatusUpdate(selectedClient._id, !selectedClient.isActive)}
                  className={`px-4 py-2 rounded-lg ${
                    selectedClient.isActive
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {selectedClient.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Client Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="flex items-center space-x-3">
                <Building className="h-6 w-6" />
                <h3 className="text-xl font-bold">Create New Client</h3>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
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
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name *</label>
                    <input
                      type="text"
                      value={createForm.companyName}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, companyName: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter company name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      value={createForm.email}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                    <input
                      type="password"
                      value={createForm.password}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter password"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person *</label>
                    <input
                      type="text"
                      value={createForm.contactPerson}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, contactPerson: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter contact person name"
                      required
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      value={createForm.phone}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Industry *</label>
                    <input
                      type="text"
                      value={createForm.industry}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, industry: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter industry"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Full Width Address Field */}
              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                <textarea
                  value={createForm.address}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 resize-none"
                  placeholder="Enter company address"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateClient}
                  className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium shadow-lg hover:shadow-xl"
                >
                  Create Client
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Client Modal */}
      {showEditModal && editingClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="flex items-center space-x-3">
                <Edit className="h-6 w-6" />
                <h3 className="text-xl font-bold">Edit Client</h3>
              </div>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingClient(null);
                  setShowClientPassword(false);
                  setEditForm({
                    companyName: '',
                    email: '',
                    password: '',
                    contactPerson: '',
                    phone: '',
                    address: '',
                    industry: ''
                  });
                }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Form Content */}
            <div className="p-6">
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Editing:</span> {editingClient.companyName}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name *</label>
                    <input
                      type="text"
                      value={editForm.companyName}
                      onChange={(e) => setEditForm(prev => ({ ...prev, companyName: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter company name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Password (Leave blank to keep current)</label>
                    <div className="relative">
                      <input
                        key={`password-${editingClient?._id || 'new'}`}
                        type={showClientPassword ? 'text' : 'password'}
                        value={editForm.password}
                        onChange={(e) => setEditForm(prev => ({ ...prev, password: e.target.value }))}
                        className="w-full px-3 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                        placeholder="Enter new password (optional)"
                        autoComplete="new-password"
                        autoSave="off"
                      />
                      <button
                        type="button"
                        onClick={() => setShowClientPassword(!showClientPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showClientPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person *</label>
                    <input
                      type="text"
                      value={editForm.contactPerson}
                      onChange={(e) => setEditForm(prev => ({ ...prev, contactPerson: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter contact person name"
                      required
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Industry *</label>
                    <input
                      type="text"
                      value={editForm.industry}
                      onChange={(e) => setEditForm(prev => ({ ...prev, industry: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter industry"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Full Width Address Field */}
              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                <textarea
                  value={editForm.address}
                  onChange={(e) => setEditForm(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 resize-none"
                  placeholder="Enter company address"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingClient(null);
                    setEditForm({
                      companyName: '',
                      email: '',
                      password: '',
                      contactPerson: '',
                      phone: '',
                      address: '',
                      industry: ''
                    });
                  }}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateClient}
                  className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium shadow-lg hover:shadow-xl"
                >
                  Update Client
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Staff Modal */}
      {showStaffModal && selectedStaffClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6" />
                <h3 className="text-xl font-bold">
                  {editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowStaffModal(false);
                  setSelectedStaffClient(null);
                  setEditingStaff(null);
                  setStaffForm({
                    fullName: '',
                    email: '',
                    password: '',
                    phone: '',
                    designation: '',
                    department: ''
                  });
                  setShowPassword(false);
                }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Form Content */}
            <div className="p-6">
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Client:</span> {selectedStaffClient.companyName}
                </p>
              </div>

              <form onSubmit={handleCreateStaff} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={staffForm.fullName}
                      onChange={(e) => setStaffForm(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={staffForm.email}
                      onChange={(e) => setStaffForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter email address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Password {editingStaff ? '(leave blank to keep current)' : '*'}
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required={!editingStaff}
                        minLength={6}
                        value={staffForm.password}
                        onChange={(e) => setStaffForm(prev => ({ ...prev, password: e.target.value }))}
                        className="w-full px-3 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                        placeholder={editingStaff ? "Enter new password (optional)" : "Enter password (min 6 characters)"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {editingStaff && (
                      <p className="mt-1 text-xs text-gray-500">Leave blank to keep current password</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={staffForm.phone}
                      onChange={(e) => setStaffForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Designation *</label>
                    <input
                      type="text"
                      required
                      value={staffForm.designation}
                      onChange={(e) => setStaffForm(prev => ({ ...prev, designation: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter designation"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                    <input
                      type="text"
                      value={staffForm.department}
                      onChange={(e) => setStaffForm(prev => ({ ...prev, department: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter department (optional)"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowStaffModal(false);
                      setSelectedStaffClient(null);
                      setEditingStaff(null);
                      setStaffForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        designation: '',
                        department: ''
                      });
                    }}
                    className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    {editingStaff ? 'Update Staff' : 'Create Staff'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Staff Permissions Modal */}
      {showPermissionsModal && selectedStaffForPermissions && (
        <div className="fixed inset-0 bg-black bg-opacity-60 overflow-y-auto h-full w-full z-[9999]" onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowPermissionsModal(false);
            setSelectedStaffForPermissions(null);
          }
        }}>
          <div className="relative top-10 mx-auto p-5 border w-full max-w-3xl shadow-2xl rounded-lg bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-purple-600" />
                  <h3 className="text-lg font-medium text-gray-900">Manage Staff Permissions</h3>
                </div>
                <button
                  onClick={() => {
                    setShowPermissionsModal(false);
                    setSelectedStaffForPermissions(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Staff:</span> {selectedStaffForPermissions.staff.fullName}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Email:</span> {selectedStaffForPermissions.staff.email}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Designation:</span> {selectedStaffForPermissions.staff.designation}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Client:</span> {selectedStaffForPermissions.client.companyName}
                </p>
              </div>

              <form onSubmit={handleUpdatePermissions}>
                <div className="space-y-6">
                  {/* Crew Management */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      Crew Management
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.crewView || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, crewView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Crew</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.crewShortlist || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, crewShortlist: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Shortlist Crew</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.crewRequest || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, crewRequest: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Make Requests</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.crewDownloadCV || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, crewDownloadCV: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Download CV</span>
                      </label>
                    </div>
                  </div>

                  {/* Fleet Management */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Ship className="h-5 w-5 text-green-600" />
                      Fleet Management
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.fleetView || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, fleetView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Fleet</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.fleetManage || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, fleetManage: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Manage Fleet</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.vesselView || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, vesselView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Vessels</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.vesselManage || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, vesselManage: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Manage Vessels</span>
                      </label>
                    </div>
                  </div>

                  {/* Crew Assignments */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-600" />
                      Crew Assignments
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.assignmentView || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, assignmentView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Assignments</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.assignmentCreate || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, assignmentCreate: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Create Assignments</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.assignmentEdit || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, assignmentEdit: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Edit Assignments</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.assignmentExport || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, assignmentExport: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Export Assignments</span>
                      </label>
                    </div>
                  </div>

                  {/* Requests */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-orange-600" />
                      Requests
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.requestView || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, requestView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Requests</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.requestCreate || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, requestCreate: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Create Requests</span>
                      </label>
                    </div>
                  </div>

                  {/* Flight Requests */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Plane className="h-5 w-5 text-indigo-600" />
                      Flight Requests
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.flightRequestView || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, flightRequestView: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">View Flight Requests</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={staffPermissions.flightRequestCreate || false}
                          onChange={(e) => setStaffPermissions({ ...staffPermissions, flightRequestCreate: e.target.checked })}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Create Flight Requests</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPermissionsModal(false);
                      setSelectedStaffForPermissions(null);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Update Permissions
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Fleet Modal */}
      {showFleetModal && selectedFleetClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="flex items-center space-x-3">
                <Ship className="h-6 w-6" />
                <h3 className="text-xl font-bold">
                  {editingFleet ? 'Edit Fleet' : 'Add Fleet'}
                </h3>
              </div>
              <button
                  onClick={() => {
                    setShowFleetModal(false);
                    setSelectedFleetClient(null);
                    setEditingFleet(null);
                    setFleetForm({ country: '' });
                    setCountrySearch('');
                    setShowCountryDropdown(false);
                  }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleCreateFleet} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country *</label>
                  <div className="relative country-dropdown-container">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={showCountryDropdown ? countrySearch : fleetForm.country}
                        onChange={(e) => {
                          setCountrySearch(e.target.value);
                          setShowCountryDropdown(true);
                        }}
                        onFocus={() => {
                          setCountrySearch(fleetForm.country);
                          setShowCountryDropdown(true);
                        }}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                        placeholder="Search and select country"
                      />
                    </div>
                    {showCountryDropdown && (
                      <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        <div className="py-1">
                          {countries
                            .filter(country => 
                              country.toLowerCase().includes(countrySearch.toLowerCase())
                            )
                            .map((country) => (
                              <div
                                key={country}
                                onClick={() => {
                                  setFleetForm(prev => ({ ...prev, country }));
                                  setCountrySearch('');
                                  setShowCountryDropdown(false);
                                }}
                                className={`px-4 py-2 cursor-pointer hover:bg-primary-50 transition-colors ${
                                  fleetForm.country === country ? 'bg-primary-100 font-medium' : ''
                                }`}
                              >
                                {country}
                              </div>
                            ))}
                          {countries.filter(country => 
                            country.toLowerCase().includes(countrySearch.toLowerCase())
                          ).length === 0 && (
                            <div className="px-4 py-2 text-gray-500 text-sm text-center">
                              No country found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowFleetModal(false);
                    setSelectedFleetClient(null);
                    setEditingFleet(null);
                    setFleetForm({ country: '' });
                    setCountrySearch('');
                    setShowCountryDropdown(false);
                  }}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium shadow-lg hover:shadow-xl"
                >
                  {editingFleet ? 'Update Fleet' : 'Create Fleet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Vessel Modal */}
      {showVesselModal && selectedFleetClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
              <div className="flex items-center space-x-3">
                <Ship className="h-6 w-6" />
                <h3 className="text-xl font-bold">
                  {editingVessel ? 'Edit Vessel' : 'Add Vessel'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowVesselModal(false);
                  setSelectedFleetForVessel(null);
                  setSelectedFleetClient(null);
                  setEditingVessel(null);
                  setVesselForm({ name: '', mmsi: '', imo: '', vesselType: '', status: 'Active', selectedFleetId: '' });
                }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleCreateVessel} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Fleet *</label>
                  <div className="flex gap-2">
                    <select
                      required
                      value={vesselForm.selectedFleetId || (selectedFleetForVessel ? selectedFleetForVessel._id : '')}
                      disabled={editingVessel}
                      onChange={(e) => {
                        const selectedId = e.target.value;
                        if (selectedId === 'add_new') {
                          // Mark that we should reopen vessel modal after fleet creation
                          setShouldReopenVesselModal(true);
                          // Open fleet modal
                          setShowVesselModal(false);
                          handleOpenFleetModal(selectedFleetClient);
                        } else {
                          // Find and set the selected fleet
                          const fleets = clientFleets[selectedFleetClient._id] || [];
                          const selectedFleet = fleets.find(f => f._id === selectedId);
                          if (selectedFleet) {
                            setSelectedFleetForVessel(selectedFleet);
                            setVesselForm(prev => ({ ...prev, selectedFleetId: selectedId }));
                          }
                        }
                      }}
                      className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    >
                      <option value="">Select Fleet</option>
                      {clientFleets[selectedFleetClient._id]?.map((fleet) => (
                        <option key={fleet._id} value={fleet._id}>
                          {fleet.country}
                        </option>
                      ))}
                      <option value="add_new" className="font-semibold text-primary-600">
                        + Add New Fleet
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Vessel Name *</label>
                  <input
                    type="text"
                    required
                    value={vesselForm.name}
                    onChange={(e) => setVesselForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    placeholder="Enter vessel name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Vessel Type</label>
                  <select
                    value={vesselForm.vesselType}
                    onChange={(e) => setVesselForm(prev => ({ ...prev, vesselType: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                  >
                    <option value="">Select Vessel Type</option>
                    {ALL_VESSEL_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">MMSI</label>
                    <input
                      type="text"
                      value={vesselForm.mmsi}
                      onChange={(e) => setVesselForm(prev => ({ ...prev, mmsi: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter MMSI (optional)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">IMO</label>
                    <input
                      type="text"
                      value={vesselForm.imo}
                      onChange={(e) => setVesselForm(prev => ({ ...prev, imo: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                      placeholder="Enter IMO (optional)"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select
                    value={vesselForm.status}
                    onChange={(e) => setVesselForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                  >
                    <option value="Active">Active</option>
                    <option value="In Maintenance">In Maintenance</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowVesselModal(false);
                    setSelectedFleetForVessel(null);
                    setSelectedFleetClient(null);
                    setEditingVessel(null);
                    setVesselForm({ name: '', mmsi: '', imo: '', vesselType: '', status: 'Active', selectedFleetId: '' });
                  }}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium shadow-lg hover:shadow-xl"
                >
                  {editingVessel ? 'Update Vessel' : 'Create Vessel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </div>
      </div>

      {/* Delete Confirmation Modals */}
      <DeleteConfirmationModal
        isOpen={showDeleteClientModal}
        onClose={() => {
          if (!isDeleting) {
            setShowDeleteClientModal(false);
            setItemToDelete(null);
          }
        }}
        onConfirm={confirmDeleteClient}
        title="Delete Client"
        itemName={itemToDelete?.name || 'Client'}
        warningMessage="This action cannot be undone."
        isLoading={isDeleting}
      />

      <DeleteConfirmationModal
        isOpen={showDeleteStaffModal}
        onClose={() => {
          if (!isDeleting) {
            setShowDeleteStaffModal(false);
            setItemToDelete(null);
          }
        }}
        onConfirm={confirmDeleteStaff}
        title="Delete Staff Member"
        itemName={itemToDelete?.name || 'Staff Member'}
        warningMessage="This action cannot be undone."
        isLoading={isDeleting}
      />

      <DeleteConfirmationModal
        isOpen={showDeleteFleetModal}
        onClose={() => {
          if (!isDeleting) {
            setShowDeleteFleetModal(false);
            setItemToDelete(null);
          }
        }}
        onConfirm={confirmDeleteFleet}
        title="Delete Fleet"
        itemName={itemToDelete?.name || 'Fleet'}
        warningMessage="All vessels in this fleet will also be deleted. This action cannot be undone."
        isLoading={isDeleting}
      />

      <DeleteConfirmationModal
        isOpen={showDeleteVesselModal}
        onClose={() => {
          if (!isDeleting) {
            setShowDeleteVesselModal(false);
            setItemToDelete(null);
          }
        }}
        onConfirm={confirmDeleteVessel}
        title="Delete Vessel"
        itemName={itemToDelete?.name || 'Vessel'}
        warningMessage="This action cannot be undone."
        isLoading={isDeleting}
      />
    </div>
  );
};

const ClientManagement = () => {
  return <ClientManagementContent />;
};

export default ClientManagement;