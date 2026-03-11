import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, AddModal, Input } from '../components/common';
import { 
  Ship, 
  Search, 
  Eye, 
  X, 
  Building,
  ChevronLeft,
  ChevronRight,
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
  Download,
  ArrowUp,
  ArrowDown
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
  const [clientPayrollPermissions, setClientPayrollPermissions] = useState({
    payrollView: true,
    payrollManage: false,
    payrollExport: false,
    payslipView: true
  });
  const [clientAssignmentPermissions, setClientAssignmentPermissions] = useState({
    assignmentView: true,
    assignmentCreate: true,
    assignmentEdit: true,
    assignmentExport: true
  });
  const [clientMaintenancePermissions, setClientMaintenancePermissions] = useState({
    maintenanceDashboardView: true,
    downloadReports: true
  });
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  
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
  const [selectedStaffForVessel, setSelectedStaffForVessel] = useState(null);
  const [selectedStaffForFiltering, setSelectedStaffForFiltering] = useState(null);
  const [shouldReopenVesselModal, setShouldReopenVesselModal] = useState(false);
  
  // Delete confirmation modals
  const [showDeleteClientModal, setShowDeleteClientModal] = useState(false);
  const [showDeleteStaffModal, setShowDeleteStaffModal] = useState(false);
  const [showDeleteFleetModal, setShowDeleteFleetModal] = useState(false);
  const [showDeleteVesselModal, setShowDeleteVesselModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [fleetForm, setFleetForm] = useState({
    country: ''
  });
  const [vesselForm, setVesselForm] = useState({
    name: '',
    mmsi: '',
    imo: '',
    vesselType: '',
    status: 'Active',
    selectedFleetId: '',
    fleet: '',
    password: ''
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
      
      // Load payroll permissions
      if (client.permissions) {
        setClientPayrollPermissions({
          payrollView: client.permissions.payrollView !== undefined ? client.permissions.payrollView : true,
          payrollManage: client.permissions.payrollManage !== undefined ? client.permissions.payrollManage : false,
          payrollExport: client.permissions.payrollExport !== undefined ? client.permissions.payrollExport : false,
          payslipView: client.permissions.payslipView !== undefined ? client.permissions.payslipView : true
        });
        setClientAssignmentPermissions({
          assignmentView: client.permissions.assignmentView !== undefined ? client.permissions.assignmentView : true,
          assignmentCreate: client.permissions.assignmentCreate !== undefined ? client.permissions.assignmentCreate : true,
          assignmentEdit: client.permissions.assignmentEdit !== undefined ? client.permissions.assignmentEdit : true,
          assignmentExport: client.permissions.assignmentExport !== undefined ? client.permissions.assignmentExport : true
        });
        setClientMaintenancePermissions({
          maintenanceDashboardView: client.permissions.maintenanceDashboardView !== undefined ? client.permissions.maintenanceDashboardView : true,
          downloadReports: client.permissions.downloadReports !== undefined ? client.permissions.downloadReports : true
        });
      } else {
        // Default values if permissions don't exist
        setClientPayrollPermissions({
          payrollView: true,
          payrollManage: false,
          payrollExport: false,
          payslipView: true
        });
        setClientAssignmentPermissions({
          assignmentView: true,
          assignmentCreate: true,
          assignmentEdit: true,
          assignmentExport: true
        });
        setClientMaintenancePermissions({
          maintenanceDashboardView: true,
          downloadReports: true
        });
      }
      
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
      
      // Update payroll permissions separately
      try {
        await api.put(`/admin/clients/${editingClient._id}/payroll-permissions`, clientPayrollPermissions);
        console.log('Payroll permissions updated successfully');
      } catch (permError) {
        console.error('Error updating payroll permissions:', permError);
        toast.error('Client updated but failed to update payroll permissions');
      }

      // Update assignment permissions separately
      try {
        await api.put(`/admin/clients/${editingClient._id}/assignment-permissions`, clientAssignmentPermissions);
        console.log('Assignment permissions updated successfully');
      } catch (permError) {
        console.error('Error updating assignment permissions:', permError);
        toast.error('Client updated but failed to update assignment permissions');
      }
      try {
        await api.put(`/admin/clients/${editingClient._id}/maintenance-permissions`, clientMaintenancePermissions);
        console.log('Maintenance permissions updated successfully');
      } catch (permError) {
        console.error('Error updating maintenance permissions:', permError);
        toast.error('Client updated but failed to update maintenance permissions');
      }
      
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
      setClientPayrollPermissions({
        payrollView: true,
        payrollManage: false,
        payrollExport: false,
        payslipView: true
      });
      setClientAssignmentPermissions({
        assignmentView: true,
        assignmentCreate: true,
        assignmentEdit: true,
        assignmentExport: true
      });
      setClientMaintenancePermissions({
        maintenanceDashboardView: true,
        downloadReports: true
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
            const vessels = vesselsResponse.data.vessels || [];
            // Debug: Log vessels to check if createdBy is present
            if (vessels.length > 0) {
              console.log(`Fetched ${vessels.length} vessels for fleet ${fleet.country}:`, vessels.map(v => ({
                name: v.name,
                createdBy: v.createdBy,
                createdByType: typeof v.createdBy
              })));
            }
            return {
              ...fleet,
              vessels
            };
          } catch (error) {
            console.error(`Error fetching vessels for fleet ${fleet._id}:`, error);
            return { ...fleet, vessels: [] };
          }
        })
      );

      // Fetch vessels without fleet for this client
      try {
        const vesselsWithoutFleetResponse = await api.get(`/admin/vessels?clientId=${clientId}`);
        const allVessels = vesselsWithoutFleetResponse.data.vessels || [];
        // Filter vessels that don't have a fleet
        // When fleet is populated by backend: null/undefined = no fleet, object = fleet exists
        const vesselsWithoutFleet = allVessels.filter(vessel => {
          // Check if fleet is null, undefined, or if it's an object without _id
          return vessel.fleet === null || vessel.fleet === undefined || 
                 (typeof vessel.fleet === 'object' && !vessel.fleet._id);
        });
        
        if (vesselsWithoutFleet.length > 0) {
          console.log(`Fetched ${vesselsWithoutFleet.length} vessels without fleet for client:`, vesselsWithoutFleet.map(v => ({
            name: v.name,
            createdBy: v.createdBy,
            createdByType: typeof v.createdBy
          })));
          
          // Add a special "fleet" entry for vessels without fleet
          const noFleetGroup = {
            _id: 'no-fleet',
            country: 'Vessels without Fleet',
            client: clientId,
            vessels: vesselsWithoutFleet,
            isNoFleetGroup: true // Flag to identify this special group
          };
          fleetsWithVessels.push(noFleetGroup);
        }
      } catch (error) {
        console.error('Error fetching vessels without fleet:', error);
        // Don't show error toast, just log it
      }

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
    if (e && e.preventDefault) {
      e.preventDefault();
    }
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
      assignmentCreate: existingPerms.assignmentCreate !== undefined ? existingPerms.assignmentCreate : true,
      assignmentEdit: existingPerms.assignmentEdit !== undefined ? existingPerms.assignmentEdit : true,
      assignmentExport: existingPerms.assignmentExport !== undefined ? existingPerms.assignmentExport : true,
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
    setShowFleetModal(true);
  };

  const handleEditFleet = (fleet, client) => {
    setSelectedFleetClient(client);
    setEditingFleet(fleet);
    setFleetForm({ country: fleet.country || '' });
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
    setSelectedStaffForVessel(null); // Clear staff selection when opening from fleet
    setEditingVessel(null);
    setVesselForm({ 
      name: '', 
      mmsi: '', 
      imo: '', 
      vesselType: '', 
      status: 'Active',
      selectedFleetId: fleet ? fleet._id : '',
      fleet: fleet ? fleet.country : ''
    });
    setShowVesselModal(true);
  };

  const handleOpenVesselModalForStaff = async (staff, client) => {
    // Ensure staff list is loaded for this client
    if (!clientStaff[client._id]) {
      await fetchClientStaff(client._id);
    }
    // Open vessel modal - user can select fleet from dropdown or add new one
    setSelectedFleetForVessel(null);
    setSelectedFleetClient(client);
    setSelectedStaffForVessel(staff);
    console.log('[FRONTEND] Opening vessel modal for staff:', {
      staffName: staff.fullName,
      staffId: staff._id,
      clientId: client._id
    });
    setEditingVessel(null);
    setVesselForm({ 
      name: '', 
      mmsi: '', 
      imo: '', 
      vesselType: '', 
      status: 'Active', 
      selectedFleetId: '', 
      fleet: '',
      password: ''
    });
    setShowVesselModal(true);
  };

  const handleEditVessel = (vessel, fleet, client) => {
    setSelectedFleetForVessel(fleet);
    setSelectedFleetClient(client);
    // If vessel has createdBy, try to find the staff member to pre-select
    if (vessel.createdBy) {
      // Try to find staff member from client staff list
      const staffList = clientStaff[client._id] || [];
      const staffMember = staffList.find(s => {
        const staffId = normalizeIdForComparison(s._id);
        const createdById = normalizeIdForComparison(vessel.createdBy);
        return staffId === createdById;
      });
      setSelectedStaffForVessel(staffMember || null);
    } else {
      setSelectedStaffForVessel(null);
    }
    setEditingVessel(vessel);
    setVesselForm({
      name: vessel.name,
      mmsi: vessel.mmsi || '',
      imo: vessel.imo || '',
      vesselType: vessel.vesselType || '',
      status: vessel.status || 'Active',
      selectedFleetId: fleet._id,
      fleet: fleet.country || '',
      password: vessel.password || ''
    });
    setShowVesselModal(true);
  };

  const handleCreateVessel = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    try {
      if (!vesselForm.name.trim()) {
        toast.error('Please enter vessel name');
        return;
      }
      
      // Find fleet by name or use existing selectedFleetId (optional)
      let fleetId = vesselForm.selectedFleetId;
      
      // If fleet is provided, try to find or create it
      if (vesselForm.fleet && vesselForm.fleet.trim()) {
        // If no fleetId, try to find fleet by name
        if (!fleetId && selectedFleetClient) {
          const fleets = clientFleets[selectedFleetClient._id] || [];
          const foundFleet = fleets.find(f => f.country && f.country.toLowerCase() === vesselForm.fleet.trim().toLowerCase());
          if (foundFleet) {
            fleetId = foundFleet._id;
          } else {
            // Create new fleet if not found
            try {
              const fleetResponse = await api.post('/admin/fleets', {
                country: vesselForm.fleet.trim(),
                clientId: selectedFleetClient._id
              });
              fleetId = fleetResponse.data.fleet._id;
            } catch (error) {
              console.error('Error creating fleet:', error);
              toast.error('Failed to create fleet. Please try again.');
              return;
            }
          }
        }
      }
      
      if (editingVessel) {
        const updatePayload = { ...vesselForm };
        // Update createdBy based on staff selection
        if (selectedStaffForVessel && selectedStaffForVessel._id) {
          updatePayload.createdBy = selectedStaffForVessel._id;
          console.log('Updating vessel with createdBy:', {
            vesselId: editingVessel._id,
            staffName: selectedStaffForVessel.fullName,
            staffId: selectedStaffForVessel._id
          });
        } else {
          // If no staff is selected, set createdBy to null to clear it
          updatePayload.createdBy = null;
          console.log('Clearing createdBy for vessel:', editingVessel._id);
        }
        await api.patch(`/admin/vessels/${editingVessel._id}`, updatePayload);
        toast.success('Vessel updated successfully');
      } else {
        const { selectedFleetId, fleet, ...vesselData } = vesselForm;
        const vesselPayload = {
          ...vesselData
        };
        // Only include fleetId if it exists
        if (fleetId) {
          vesselPayload.fleetId = fleetId;
        } else if (selectedFleetClient && selectedFleetClient._id) {
          // If no fleetId, send clientId instead
          vesselPayload.clientId = selectedFleetClient._id;
        }
        // Add staff ID if vessel is being created by a staff member
        console.log('[FRONTEND] Before adding createdBy:', {
          selectedStaffForVessel: selectedStaffForVessel,
          hasSelectedStaff: !!selectedStaffForVessel,
          staffId: selectedStaffForVessel?._id
        });
        
        if (selectedStaffForVessel && selectedStaffForVessel._id) {
          vesselPayload.createdBy = selectedStaffForVessel._id;
          console.log('[FRONTEND] Creating vessel with createdBy:', {
            staffName: selectedStaffForVessel.fullName,
            staffId: selectedStaffForVessel._id,
            vesselPayload
          });
        } else {
          console.warn('[FRONTEND] No staff selected for vessel creation');
        }
        
        console.log('[FRONTEND] Final vessel payload being sent:', JSON.stringify(vesselPayload, null, 2));
        console.log('[FRONTEND] createdBy in payload:', vesselPayload.createdBy);
        const response = await api.post('/admin/vessels', vesselPayload);
        console.log('Vessel created response:', response.data);
        console.log('Vessel createdBy in response:', response.data?.vessel?.createdBy);
        console.log('Full vessel object:', JSON.stringify(response.data?.vessel, null, 2));
        toast.success('Vessel created successfully');
      }
      setShowVesselModal(false);
      await fetchClientFleets(selectedFleetClient._id);
      setVesselForm({ name: '', mmsi: '', imo: '', vesselType: '', status: 'Active', selectedFleetId: '', fleet: '' });
      setEditingVessel(null);
      setSelectedStaffForVessel(null);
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

  // Shared function to normalize IDs for comparison
  const normalizeIdForComparison = (id) => {
    if (!id && id !== 0) return null;
    // If it's an object with _id property (populated object)
    if (typeof id === 'object' && id !== null) {
      if (id._id) return String(id._id).trim().toLowerCase();
      // If it's an ObjectId with toString method
      if (typeof id.toString === 'function') {
        const str = id.toString();
        return str ? str.trim().toLowerCase() : null;
      }
      // Fallback - try to convert to string
      try {
        return String(id).trim().toLowerCase();
      } catch (e) {
        return null;
      }
    }
    // If it's already a string or primitive
    const str = String(id);
    return str ? str.trim().toLowerCase() : null;
  };

  const handleViewStaffFleet = (staff, client) => {
    // Set the staff member for filtering vessels
    if (selectedStaffForFiltering && selectedStaffForFiltering.staff._id === staff._id) {
      // If already filtering by this staff, clear the filter
      setSelectedStaffForFiltering(null);
    } else {
      // Set the staff member to filter vessels
      setSelectedStaffForFiltering({ staff, client });
      
      // Debug: Log all vessels to see which ones have createdBy
      const allVessels = [];
      if (clientFleets[client._id]) {
        clientFleets[client._id].forEach(fleet => {
          if (fleet.vessels) {
            fleet.vessels.forEach(vessel => {
              const createdByIdNormalized = normalizeIdForComparison(vessel.createdBy);
              allVessels.push({
                name: vessel.name,
                createdBy: vessel.createdBy,
                createdByType: typeof vessel.createdBy,
                createdByIdNormalized: createdByIdNormalized,
                createdByRaw: vessel.createdBy ? JSON.stringify(vessel.createdBy) : null,
                vesselId: vessel._id
              });
            });
          }
        });
      }
      const staffIdNormalized = normalizeIdForComparison(staff._id);
      console.log('=== VIEWING FLEET FOR STAFF ===');
      console.log('Staff Name:', staff.fullName);
      console.log('Staff ID (raw):', staff._id);
      console.log('Staff ID (normalized):', staffIdNormalized);
      console.log('Total vessels found:', allVessels.length);
      console.log('All vessels details:', allVessels);
      console.log('Vessels with createdBy:', allVessels.filter(v => v.createdBy).length);
      console.log('Vessels without createdBy:', allVessels.filter(v => !v.createdBy).length);
      console.log('Vessels with createdBy values (normalized):', allVessels.map(v => ({
        name: v.name,
        hasCreatedBy: !!v.createdBy,
        createdByIdNormalized: v.createdByIdNormalized,
        createdByType: v.createdByType,
        createdByRaw: v.createdByRaw,
        staffIdToMatch: staffIdNormalized,
        matches: v.createdByIdNormalized === staffIdNormalized
      })));
      const matchingVessels = allVessels.filter(v => v.createdByIdNormalized === staffIdNormalized);
      console.log('Vessels matching staff ID:', matchingVessels.length, matchingVessels);
      console.log('=== END FLEET VIEW ===');
    }
  };

  // Prepare table data
  const getTableData = () => {
    if (!clients || clients.length === 0) return [];
    
    // Apply sorting
    let sortedClients = [...clients];
    if (sortColumn) {
      sortedClients.sort((a, b) => {
        let aVal = a[sortColumn];
        let bVal = b[sortColumn];
        
        // Handle nested properties
        if (sortColumn === 'companyName') {
          aVal = a.companyName || '';
          bVal = b.companyName || '';
        } else if (sortColumn === 'contactPerson') {
          aVal = a.contactPerson || '';
          bVal = b.contactPerson || '';
        } else if (sortColumn === 'email') {
          aVal = a.email || '';
          bVal = b.email || '';
        } else if (sortColumn === 'industry') {
          aVal = a.industry || '';
          bVal = b.industry || '';
        } else if (sortColumn === 'isActive') {
          aVal = a.isActive ? 1 : 0;
          bVal = b.isActive ? 1 : 0;
        } else if (sortColumn === 'createdAt') {
          aVal = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          bVal = b.createdAt ? new Date(b.createdAt).getTime() : 0;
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
    
    return sortedClients;
  };

  // Table columns definition
  const clientTableColumns = [
    {
      key: 'companyName',
      label: 'Company',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleClientRow(row._id);
            }}
            className="mr-2 text-gray-400 hover:text-gray-600"
          >
            {expandedClients.has(row._id) ? (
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
            <div className="text-xs sm:text-sm font-medium text-gray-900">{value || 'N/A'}</div>
            <div className="text-xs sm:text-sm text-gray-500">{row.phone || 'N/A'}</div>
          </div>
        </div>
      )
    },
    {
      key: 'contactPerson',
      label: 'Contact Person',
      sortable: true,
      render: (value) => (
        <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (value) => (
        <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
      )
    },
    {
      key: 'industry',
      label: 'Industry',
      sortable: true,
      render: (value) => (
        <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
      )
    },
    {
      key: 'isActive',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      )
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (value) => (
        <span className="text-xs sm:text-sm text-gray-500">
          {value ? formatDate(value) : 'N/A'}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      align: 'right',
      render: (value, row) => (
        <div className="flex justify-end space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewDetails(row._id);
            }}
            className="text-primary-600 hover:text-primary-900"
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditClient(row._id);
            }}
            className="text-blue-600 hover:text-blue-900"
            title="Edit Client"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClient(row._id, row.companyName);
            }}
            className="text-red-600 hover:text-red-900"
            title="Delete Client"
          >
            <Trash2 className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusUpdate(row._id, !row.isActive);
            }}
            className={row.isActive ? "text-red-600 hover:text-red-900" : "text-green-600 hover:text-green-900"}
            title={row.isActive ? "Deactivate" : "Activate"}
          >
            {row.isActive ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
          </button>
        </div>
      )
    }
  ];

  // Handle sort for Table component
  const handleTableSort = (sortConfig) => {
    if (!sortConfig || !sortConfig.key) return;
    setSortColumn(sortConfig.key);
    setSortDirection(sortConfig.direction);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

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
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Client Management</h1>
        </div>
      }
      className="client-management-container page-layout-stable"
    >
        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-4">
          <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-blue-50/40 to-blue-100/70 shadow-sm ring-1 ring-blue-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-blue-200/40 blur-2xl" />
            <div className="relative flex h-full items-center justify-between">
              <div className="flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-blue-100">
                  <Building className="h-4 w-4 text-blue-600" />
                </div>
                <div className="ml-2.5">
                  <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Total Clients</p>
                  <p className="text-xl font-bold leading-tight text-slate-900">{total}</p>
                </div>
              </div>
              <span className="whitespace-nowrap rounded-full bg-blue-600/10 px-2 py-1 text-[11px] font-semibold text-blue-700">Clients</span>
            </div>
          </Card>

          <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-emerald-50/40 to-green-100/80 shadow-sm ring-1 ring-green-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-green-200/40 blur-2xl" />
            <div className="relative flex h-full items-center justify-between">
              <div className="flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-green-100">
                  <UserCheck className="h-4 w-4 text-green-600" />
                </div>
                <div className="ml-2.5">
                  <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Active</p>
                  <p className="text-xl font-bold leading-tight text-slate-900">
                    {clients.filter(c => c.isActive).length}
                  </p>
                </div>
              </div>
              <span className="whitespace-nowrap rounded-full bg-green-600/10 px-2 py-1 text-[11px] font-semibold text-green-700">Live</span>
            </div>
          </Card>

          <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-rose-50/40 to-red-100/80 shadow-sm ring-1 ring-red-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-red-200/40 blur-2xl" />
            <div className="relative flex h-full items-center justify-between">
              <div className="flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-red-100">
                  <UserX className="h-4 w-4 text-red-600" />
                </div>
                <div className="ml-2.5">
                  <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Inactive</p>
                  <p className="text-xl font-bold leading-tight text-slate-900">
                    {clients.filter(c => !c.isActive).length}
                  </p>
                </div>
              </div>
              <span className="whitespace-nowrap rounded-full bg-red-600/10 px-2 py-1 text-[11px] font-semibold text-red-700">Offline</span>
            </div>
          </Card>
        </div>

        {/* Filters and Actions */}
        <div className="mb-3 rounded-2xl border border-slate-200/70 bg-white/95 shadow-sm">
          <div className="p-3">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0 gap-3">

              {/* Filters and Search */}
              <div className="flex flex-wrap gap-3 items-center flex-1">
                <div className="relative w-full sm:w-auto min-w-[150px]">
                  <select
                    value={filters.isActive}
                    onChange={(e) => handleFilterChange('isActive', e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base appearance-none cursor-pointer hover:border-gray-400 transition-colors duration-200 bg-white"
                  >
                    <option value="">All Status</option>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  </div>
                </div>

                {/* Search */}
                <div className="w-full sm:w-64 lg:w-80 flex-1">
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
              </div>
              
              {/* Download and Add Buttons - Right Side */}
              <div className="flex gap-2 w-full sm:w-auto justify-end">
                {/* Download Data Button */}
                <button
                  onClick={handleDownloadData}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm sm:text-base flex-1 sm:flex-none"
                >
                  <Download className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Download Data</span>
                  <span className="sm:hidden">Download</span>
                </button>
                
                {/* Add Client Button */}
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 text-sm sm:text-base flex-1 sm:flex-none"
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
        <Card className="overflow-hidden">
          {loading ? (
            <div className="p-8">
              <Loading message="Loading clients..." />
            </div>
          ) : (
            <>
              <Table
                columns={clientTableColumns}
                data={getTableData()}
                emptyMessage={
                  <div className="flex flex-col items-center py-8">
                    <Building className="h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">No clients found</p>
                  </div>
                }
                onSort={handleTableSort}
                onRowClick={(row) => toggleClientRow(row._id)}
              />
              
              {/* Expandable Content */}
              {getTableData().map((client) => (
                expandedClients.has(client._id) && (
                  <div key={`expanded-${client._id}`} className="px-4 py-4 bg-gray-50 border-t border-gray-200">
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
                                <Table
                                  columns={[
                                    { key: 'fullName', label: 'Name', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value}</span> },
                                    { key: 'email', label: 'Email', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value}</span> },
                                    { key: 'phone', label: 'Phone', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value}</span> },
                                    { key: 'designation', label: 'Designation', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value}</span> },
                                    { key: 'department', label: 'Department', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value || 'N/A'}</span> },
                                    {
                                      key: 'isActive',
                                      label: 'Status',
                                      sortable: true,
                                      render: (value) => (
                                        <span className={`px-2 py-1 rounded-full text-xs ${
                                          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                          {value ? 'Active' : 'Inactive'}
                                        </span>
                                      )
                                    },
                                    {
                                      key: 'actions',
                                      label: 'Actions',
                                      sortable: false,
                                      align: 'right',
                                      render: (value, row) => {
                                        const staff = row;
                                        return (
                                          <div className="flex justify-end space-x-2">
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleViewStaffFleet(staff, client);
                                              }}
                                              className="text-cyan-600 hover:text-cyan-900"
                                              title="View Your Fleet"
                                            >
                                              <Eye className="h-3 w-3" />
                                            </button>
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
                                        );
                                      }
                                    }
                                  ]}
                                  data={clientStaff[client._id]}
                                  headerBgColor="#00AADB"
                                  emptyMessage="No staff members found. Click 'Add Staff' to create one."
                                />
                              ) : (
                                <div className="text-center py-4 text-sm text-gray-500">
                                  No staff members found. Click "Add Staff" to create one.
                                </div>
                              )}

                            {/* Fleet & Vessel Section - Only show when staff filter is active */}
                            {selectedStaffForFiltering && selectedStaffForFiltering.client._id === client._id ? (
                              <div className="mt-6 pt-4 border-t border-gray-300">
                                <div className="flex items-center justify-between mb-3">
                                  <h4 className="text-sm font-semibold text-gray-900 flex items-center">
                                    <Ship className="h-4 w-4 mr-2" />
                                    Vessels for {selectedStaffForFiltering.staff.fullName}
                                    <span className="ml-2 px-2 py-1 bg-cyan-100 text-cyan-800 text-xs rounded-full">
                                      <button
                                        onClick={() => setSelectedStaffForFiltering(null)}
                                        className="text-cyan-600 hover:text-cyan-800"
                                        title="Clear filter"
                                      >
                                        <X className="h-3 w-3 inline" />
                                      </button>
                                    </span>
                                  </h4>
                                </div>
                                {(() => {
                                  // Collect all vessels from all fleets and filter by staff
                                  const allVessels = [];
                                  const staffId = selectedStaffForFiltering.staff._id;
                                  const staffIdNormalized = normalizeIdForComparison(staffId);
                                  
                                  if (clientFleets[client._id]) {
                                    clientFleets[client._id].forEach((fleet) => {
                                      if (fleet.vessels) {
                                        fleet.vessels.forEach((vessel) => {
                                          if (vessel.createdBy) {
                                            const createdByIdNormalized = normalizeIdForComparison(vessel.createdBy);
                                            if (createdByIdNormalized === staffIdNormalized) {
                                              // Add fleet info to vessel for reference
                                              allVessels.push({
                                                ...vessel,
                                                fleetName: fleet.country || 'Vessels without Fleet',
                                                fleetId: fleet._id
                                              });
                                            }
                                          }
                                        });
                                      }
                                    });
                                  }
                                  
                                  if (allVessels.length === 0) {
                                    return (
                                      <div className="text-center py-8 text-sm text-gray-500">
                                        <Ship className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                        <p className="font-medium">No vessels found for {selectedStaffForFiltering.staff.fullName}</p>
                                        <p className="text-xs mt-2 text-gray-400">To create a vessel for this staff member, click the "Add Vessel" icon (ship) in their actions column.</p>
                                      </div>
                                    );
                                  }
                                  
                                  return (
                                    <Table
                                      columns={[
                                        { 
                                          key: 'name', 
                                          label: 'Vessel Name', 
                                          sortable: true, 
                                          render: (value, row) => (
                                            <span className="text-xs text-gray-900">
                                              {value}
                                              {row.fleetName && row.fleetName !== 'Vessels without Fleet' && (
                                                <span className="text-gray-500"> / {row.fleetName}</span>
                                              )}
                                            </span>
                                          )
                                        },
                                        { key: 'vesselType', label: 'Vessel Type', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value || 'N/A'}</span> },
                                        { key: 'mmsi', label: 'MMSI', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value || 'N/A'}</span> },
                                        { key: 'imo', label: 'IMO', sortable: true, render: (value) => <span className="text-xs text-gray-900">{value || 'N/A'}</span> },
                                        {
                                          key: 'status',
                                          label: 'Status',
                                          sortable: true,
                                          render: (value) => (
                                            <span className={`px-2 py-0.5 rounded-full text-xs ${
                                              value === 'Active' 
                                                ? 'bg-green-100 text-green-800' 
                                                : value === 'In Maintenance'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-gray-100 text-gray-800'
                                            }`}>
                                              {value || 'N/A'}
                                            </span>
                                          )
                                        },
                                        {
                                          key: 'actions',
                                          label: 'Actions',
                                          sortable: false,
                                          align: 'right',
                                          render: (value, row) => {
                                            const vessel = row;
                                            // Find the fleet for this vessel
                                            const vesselFleet = clientFleets[client._id]?.find(f => f._id === vessel.fleetId) || 
                                                              clientFleets[client._id]?.find(f => f.isNoFleetGroup);
                                            return (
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
                                                        const currentFleetId = vesselFleet?._id?.toString() || String(vesselFleet?._id || '');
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
                                                        handleTransferVessel(vessel, vesselFleet, client);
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
                                                        handleEditVessel(vessel, vesselFleet, client);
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
                                            );
                                          }
                                        }
                                      ]}
                                      data={allVessels}
                                      headerBgColor="#00AADB"
                                      emptyMessage="No vessels found"
                                    />
                                  );
                                })()}
                              </div>
                            ) : null}
                          </div>
                  </div>
                )
              ))}
            </>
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

      {/* Client Detail Modal - Using ViewModal */}
      <ViewModal
        isOpen={showDetailModal && !!selectedClient}
        onClose={() => {
          setShowDetailModal(false);
          setSidebarOpen(true);
        }}
        title="Client Details"
        size="xl"
        footer={
          selectedClient && (
            <div className="flex flex-col sm:flex-row justify-end gap-2 w-full">
              <div className="flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-end">
                <button
                  onClick={() => handleStatusUpdate(selectedClient._id, !selectedClient.isActive)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 w-full sm:w-auto ${
                    selectedClient.isActive
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {selectedClient.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    setSidebarOpen(true);
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium transition-all duration-200 w-full sm:w-auto"
                >
                  Close
                </button>
              </div>
            </div>
          )
        }
      >
        {selectedClient && (
          <div className="space-y-4">
            {/* Client Information */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Client Information</h4>
              <div className="space-y-1.5">
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Company Name:</span>
                  <span className="text-gray-900">{selectedClient.companyName || 'N/A'}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Contact Person:</span>
                  <span className="text-gray-900">{selectedClient.contactPerson || 'N/A'}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Email:</span>
                  <span className="text-gray-900">{selectedClient.email || 'N/A'}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Phone:</span>
                  <span className="text-gray-900">{selectedClient.phone || 'N/A'}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Industry:</span>
                  <span className="text-gray-900">{selectedClient.industry || 'N/A'}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Status:</span>
                  <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                    selectedClient.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedClient.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                {selectedClient.address && (
                  <div>
                    <span className="font-medium text-gray-700 block mb-2">Address:</span>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded">{selectedClient.address}</p>
                  </div>
                )}
                <div className="flex">
                  <span className="font-medium text-gray-700 w-32">Created At:</span>
                  <span className="text-gray-900">{formatDate(selectedClient.createdAt)}</span>
                </div>
                {selectedClient.lastLogin && (
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Last Login:</span>
                    <span className="text-gray-900">{formatDate(selectedClient.lastLogin)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </ViewModal>

      {/* Create Client Modal - Using AddModal */}
      <AddModal
        isOpen={showCreateModal}
        onClose={() => {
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
        }}
        onSave={handleCreateClient}
        title="Create New Client"
        size="xl"
        saveLabel="Create Client"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name *</label>
            <input
              type="text"
              value={createForm.companyName}
              onChange={(e) => setCreateForm(prev => ({ ...prev, companyName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter company name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              value={createForm.email}
              onChange={(e) => setCreateForm(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter email address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
            <input
              type="password"
              value={createForm.password}
              onChange={(e) => setCreateForm(prev => ({ ...prev, password: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter password"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person *</label>
            <input
              type="text"
              value={createForm.contactPerson}
              onChange={(e) => setCreateForm(prev => ({ ...prev, contactPerson: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter contact person name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
            <input
              type="tel"
              value={createForm.phone}
              onChange={(e) => setCreateForm(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Industry *</label>
            <input
              type="text"
              value={createForm.industry}
              onChange={(e) => setCreateForm(prev => ({ ...prev, industry: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter industry"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            <textarea
              value={createForm.address}
              onChange={(e) => setCreateForm(prev => ({ ...prev, address: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter company address"
            />
          </div>
        </div>
      </AddModal>

      {/* Edit Client Modal */}
      <Modal
        isOpen={showEditModal && !!editingClient}
        onClose={() => {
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
          setClientPayrollPermissions({
            payrollView: true,
            payrollManage: false,
            payrollExport: false,
            payslipView: true
          });
          setClientMaintenancePermissions({
            maintenanceDashboardView: true,
            downloadReports: true
          });
        }}
        title="Edit Client"
        size="lg"
        footer={
          <div className="flex justify-end gap-3">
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
              className="modal-button modal-button-cancel"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdateClient}
              className="modal-button modal-button-primary"
            >
              Update Client
              </button>
            </div>
        }
      >
        {editingClient && (
          <>
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Editing:</span> {editingClient.companyName}
                </p>
              </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
              <div className="space-y-5">
                  <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                    <input
                      type="text"
                      value={editForm.companyName}
                      onChange={(e) => setEditForm(prev => ({ ...prev, companyName: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all"
                      placeholder="Enter company name"
                      required
                    />
                  </div>

                  <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all"
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Password <span className="text-gray-400 text-xs normal-case">(Leave blank to keep current)</span>
                  </label>
                    <div className="relative">
                      <input
                        key={`password-${editingClient?._id || 'new'}`}
                        type={showClientPassword ? 'text' : 'password'}
                        value={editForm.password}
                        onChange={(e) => setEditForm(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all"
                        placeholder="Enter new password (optional)"
                        autoComplete="new-password"
                        autoSave="off"
                      />
                      <button
                        type="button"
                        onClick={() => setShowClientPassword(!showClientPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label={showClientPassword ? 'Hide password' : 'Show password'}
                      >
                        {showClientPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Contact Person <span className="text-red-500">*</span>
                  </label>
                    <input
                      type="text"
                      value={editForm.contactPerson}
                      onChange={(e) => setEditForm(prev => ({ ...prev, contactPerson: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all"
                      placeholder="Enter contact person name"
                      required
                    />
                  </div>
                </div>

                {/* Right Column */}
              <div className="space-y-5">
                  <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Phone <span className="text-red-500">*</span>
                  </label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all"
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Industry <span className="text-red-500">*</span>
                  </label>
                    <input
                      type="text"
                      value={editForm.industry}
                      onChange={(e) => setEditForm(prev => ({ ...prev, industry: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all"
                      placeholder="Enter industry"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Full Width Address Field */}
            <div className="mt-6">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Address
              </label>
                <textarea
                  value={editForm.address}
                  onChange={(e) => setEditForm(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 resize-none transition-all"
                  placeholder="Enter company address"
                />
              </div>

              {/* Payroll Permissions Section */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Payroll Permissions
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Control which payroll features this client can access. Payroll system is only available for client-created crew.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">View Payroll</label>
                      <p className="text-xs text-gray-500">Access payroll dashboard and view payroll data</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientPayrollPermissions.payrollView}
                      onChange={(e) => setClientPayrollPermissions(prev => ({ ...prev, payrollView: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Manage Payroll</label>
                      <p className="text-xs text-gray-500">Create and edit payroll profiles</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientPayrollPermissions.payrollManage}
                      onChange={(e) => setClientPayrollPermissions(prev => ({ ...prev, payrollManage: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Export Payroll</label>
                      <p className="text-xs text-gray-500">Export payroll reports and data</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientPayrollPermissions.payrollExport}
                      onChange={(e) => setClientPayrollPermissions(prev => ({ ...prev, payrollExport: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">View Payslips</label>
                      <p className="text-xs text-gray-500">View and download employee payslips</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientPayrollPermissions.payslipView}
                      onChange={(e) => setClientPayrollPermissions(prev => ({ ...prev, payslipView: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>

              {/* Assignment Permissions Section */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Crew Assignment Permissions
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Control which crew assignment features this client can access in the Crew Visual Planner.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">View Assignments</label>
                      <p className="text-xs text-gray-500">View crew rotations and timeline</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientAssignmentPermissions.assignmentView}
                      onChange={(e) => setClientAssignmentPermissions(prev => ({ ...prev, assignmentView: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Create Assignments</label>
                      <p className="text-xs text-gray-500">Create new crew rotations</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientAssignmentPermissions.assignmentCreate}
                      onChange={(e) => setClientAssignmentPermissions(prev => ({ ...prev, assignmentCreate: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Edit Assignments (Drag & Drop)</label>
                      <p className="text-xs text-gray-500">Edit rotations and use drag-drop functionality</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientAssignmentPermissions.assignmentEdit}
                      onChange={(e) => setClientAssignmentPermissions(prev => ({ ...prev, assignmentEdit: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Export Assignments</label>
                      <p className="text-xs text-gray-500">Export planner data to PDF/Excel</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientAssignmentPermissions.assignmentExport}
                      onChange={(e) => setClientAssignmentPermissions(prev => ({ ...prev, assignmentExport: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>

              {/* Maintenance (MOMS & PMS) Permissions Section */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Maintenance (MOMS & PMS) Permissions
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Control access to the Client Portal Maintenance Dashboard and report downloads. Clients get read-only summary and reports.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Maintenance Dashboard</label>
                      <p className="text-xs text-gray-500">View fleet compliance, safety score, incidents, surveys, uptime</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientMaintenancePermissions.maintenanceDashboardView}
                      onChange={(e) => setClientMaintenancePermissions(prev => ({ ...prev, maintenanceDashboardView: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Download Reports</label>
                      <p className="text-xs text-gray-500">Download PDF/Excel maintenance and compliance reports</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={clientMaintenancePermissions.downloadReports}
                      onChange={(e) => setClientMaintenancePermissions(prev => ({ ...prev, downloadReports: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>
          </>
        )}
      </Modal>

      {/* Staff Modal - Using AddModal for Add, EditModal for Edit */}
      {!editingStaff ? (
        <AddModal
          isOpen={showStaffModal && selectedStaffClient !== null}
          onClose={() => {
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
          onSave={() => {
            handleCreateStaff({ preventDefault: () => {} });
          }}
          title="Add Staff Member"
          size="lg"
          saveLabel="Create Staff"
        >
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-gray-900">Client:</span> {selectedStaffClient?.companyName}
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
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={staffForm.password}
                    onChange={(e) => setStaffForm(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-3 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    placeholder="Enter password (min 6 characters)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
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
          </form>
        </AddModal>
      ) : (
        <EditModal
          isOpen={showStaffModal && selectedStaffClient !== null}
          onClose={() => {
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
          onSave={() => {
            handleCreateStaff({ preventDefault: () => {} });
          }}
          title="Edit Staff Member"
          size="lg"
          saveButtonText="Update Staff"
        >
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-gray-900">Client:</span> {selectedStaffClient?.companyName}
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
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password (leave blank to keep current)</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    minLength={6}
                    value={staffForm.password}
                    onChange={(e) => setStaffForm(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-3 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    placeholder="Enter new password (optional)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">Leave blank to keep current password</p>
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
          </form>
        </EditModal>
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
                  }}
                className="text-white hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleCreateFleet} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">(optional)</label>
                  <input
                    type="text"
                    value={fleetForm.country}
                    onChange={(e) => {
                      setFleetForm(prev => ({ ...prev, country: e.target.value }));
                    }}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                    placeholder="Enter Fleet name"
                  />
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

      {/* Vessel Modal - Using AddModal for Add, EditModal for Edit */}
      {!editingVessel ? (
        <AddModal
          isOpen={showVesselModal && selectedFleetClient !== null}
          onClose={() => {
            setShowVesselModal(false);
            setSelectedFleetForVessel(null);
            setSelectedFleetClient(null);
            setEditingVessel(null);
            setSelectedStaffForVessel(null);
            setVesselForm({ name: '', mmsi: '', imo: '', vesselType: '', status: 'Active', selectedFleetId: '', fleet: '', password: '' });
          }}
          onSave={() => {
            handleCreateVessel({ preventDefault: () => {} });
          }}
          title="Add Vessel"
          size="lg"
          saveLabel="Create Vessel"
        >
          <form onSubmit={handleCreateVessel} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fleet</label>
              <input
                type="text"
                value={vesselForm.fleet || (selectedFleetForVessel ? selectedFleetForVessel.country : '')}
                onChange={(e) => setVesselForm(prev => ({ ...prev, fleet: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                placeholder="Enter fleet name (optional)"
              />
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
              <input
                type="text"
                value={vesselForm.vesselType}
                onChange={(e) => setVesselForm(prev => ({ ...prev, vesselType: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                placeholder="Enter vessel type (optional)"
              />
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

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={vesselForm.password}
                onChange={(e) => setVesselForm(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                placeholder="Enter password (optional)"
              />
            </div>

            {selectedFleetClient && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Assigned Staff Member <span className="text-gray-400 text-xs">(optional)</span>
                  {selectedStaffForVessel && (
                    <span className="ml-2 text-xs text-green-600 font-medium">
                      ✓ Pre-selected: {selectedStaffForVessel.fullName}
                    </span>
                  )}
                </label>
                <select
                  value={selectedStaffForVessel ? selectedStaffForVessel._id : ''}
                  onChange={(e) => {
                    const staffId = e.target.value;
                    console.log('[FRONTEND] Staff selection changed:', {
                      staffId,
                      selectedStaffForVessel: selectedStaffForVessel?._id
                    });
                    if (staffId) {
                      const staffList = clientStaff[selectedFleetClient._id] || [];
                      const staff = staffList.find(s => s._id === staffId);
                      setSelectedStaffForVessel(staff || null);
                      console.log('[FRONTEND] Staff selected:', staff);
                    } else {
                      setSelectedStaffForVessel(null);
                      console.log('[FRONTEND] Staff selection cleared');
                    }
                  }}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                >
                  <option value="">No staff member assigned</option>
                  {(clientStaff[selectedFleetClient._id] || []).map(staff => (
                    <option key={staff._id} value={staff._id}>
                      {staff.fullName} ({staff.email})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  Select a staff member to assign this vessel to. This allows filtering vessels by staff member.
                  {selectedStaffForVessel && (
                    <span className="block mt-1 text-green-600 font-medium">
                      ✓ Vessel will be assigned to: {selectedStaffForVessel.fullName}
                    </span>
                  )}
                </p>
              </div>
            )}
          </form>
        </AddModal>
      ) : (
        <EditModal
          isOpen={showVesselModal && selectedFleetClient !== null}
          onClose={() => {
            setShowVesselModal(false);
            setSelectedFleetForVessel(null);
            setSelectedFleetClient(null);
            setEditingVessel(null);
            setSelectedStaffForVessel(null);
            setVesselForm({ name: '', mmsi: '', imo: '', vesselType: '', status: 'Active', selectedFleetId: '', fleet: '', password: '' });
          }}
          onSave={() => {
            handleCreateVessel({ preventDefault: () => {} });
          }}
          title="Edit Vessel"
          size="lg"
          saveButtonText="Update Vessel"
        >
          <form onSubmit={handleCreateVessel} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fleet *</label>
              <input
                type="text"
                required
                value={vesselForm.fleet || (selectedFleetForVessel ? selectedFleetForVessel.country : '')}
                disabled={true}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-gray-100 text-gray-700 cursor-not-allowed"
                placeholder="Fleet name"
              />
              <p className="mt-1 text-xs text-gray-500">Fleet cannot be changed when editing</p>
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
              <input
                type="text"
                value={vesselForm.vesselType}
                onChange={(e) => setVesselForm(prev => ({ ...prev, vesselType: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                placeholder="Enter vessel type (optional)"
              />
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

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={vesselForm.password}
                onChange={(e) => setVesselForm(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                placeholder="Enter password (optional)"
              />
            </div>

            {selectedFleetClient && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Assigned Staff Member <span className="text-gray-400 text-xs">(optional)</span>
                </label>
                <select
                  value={selectedStaffForVessel ? selectedStaffForVessel._id : ''}
                  onChange={(e) => {
                    const staffId = e.target.value;
                    if (staffId) {
                      const staffList = clientStaff[selectedFleetClient._id] || [];
                      const staff = staffList.find(s => s._id === staffId);
                      setSelectedStaffForVessel(staff || null);
                    } else {
                      setSelectedStaffForVessel(null);
                    }
                  }}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                >
                  <option value="">No staff member assigned</option>
                  {(clientStaff[selectedFleetClient._id] || []).map(staff => (
                    <option key={staff._id} value={staff._id}>
                      {staff.fullName} ({staff.email})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  Select a staff member to assign this vessel to. This allows filtering vessels by staff member.
                  {selectedStaffForVessel && (
                    <span className="block mt-1 text-green-600">
                      Currently assigned to: {selectedStaffForVessel.fullName}
                    </span>
                  )}
                </p>
              </div>
            )}
          </form>
        </EditModal>
      )}

      {/* Delete Confirmation Modals */}
      {/* Delete Client Modal - Using DeleteModal */}
      <DeleteModal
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

      {/* Delete Staff Modal - Using DeleteModal */}
      <DeleteModal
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

      {/* Delete Fleet Modal - Using DeleteModal */}
      <DeleteModal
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

      {/* Delete Vessel Modal - Using DeleteModal */}
      <DeleteModal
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
    </PageLayout>
  );
};

const ClientManagement = () => {
  return <ClientManagementContent />;
};

export default ClientManagement;