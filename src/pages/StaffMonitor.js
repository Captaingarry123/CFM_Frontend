import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Download,
  Plus,
  Users,
  CheckCircle,
  Clock,
  Calendar,
  UserCheck,
  FileText,
  X,
  ChevronDown,
  MessageSquare,
  Eye,
  MoreVertical,
  CheckSquare,
  Square,
  AlertTriangle,
  ChevronUp,
  Save,
  Ship,
  LogOut,
  RotateCcw,
  UserPlus,
  BarChart3,
  Layers,
  TrendingUp,
  Settings,
  Plane,
  Briefcase
} from 'lucide-react';
import toast from 'react-hot-toast';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import StaffDetailPanel from '../components/StaffDetailPanel';
import TaskAssignmentModal from '../components/TaskAssignmentModal';
import MessageModal from '../components/MessageModal';
import NotificationWidget from '../components/NotificationWidget';
import ExportModal from '../components/ExportModal';
import ColumnVisibilityModal from '../components/ColumnVisibilityModal';
import MenuDropdown from '../components/MenuDropdown';
import OverdueTasksModal from '../components/OverdueTasksModal';
import EscalationAlertsModal from '../components/EscalationAlertsModal';
import AdvancedSearchModal from '../components/AdvancedSearchModal';
import PerformanceChart from '../components/PerformanceChart';
import ActivityChart from '../components/ActivityChart';
import TaskCompletionChart from '../components/TaskCompletionChart';
import ResponseTimeChart from '../components/ResponseTimeChart';
import ClientVesselOutboundData from './ClientVesselOutboundData';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { useStaffMonitorAccess } from '../hooks/useStaffMonitorAccess';
import {
  getStaffList,
  getKPIs,
  exportStaffCSV,
  createTask,
  createBulkTasks,
  bulkExportStaff,
  getEscalations,
  getSavedViews,
  createSavedView,
  updateSavedView,
  deleteSavedView,
  getCrewStats
} from '../services/staffMonitorApi';
import { api } from '../utils/api';
import { Loading, Table, TableFooter, Button, Dropdown, Badge, Modal, Input, Card } from '../components/common';
import '../components/PageLayout.css';
import { appConfirm } from '../utils/appDialog';

const StaffMonitor = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { hasAccess, isCrewingManager } = useStaffMonitorAccess();

  // Debug: Log user and access details
  useEffect(() => {
    if (user) {
      console.log('[StaffMonitor] User object:', user);
      console.log('[StaffMonitor] User isStaff:', user.isStaff);
      console.log('[StaffMonitor] User designation:', user.designation);
      console.log('[StaffMonitor] User staffDesignation:', user.staffDesignation);
      console.log('[StaffMonitor] Has Access:', hasAccess);
      console.log('[StaffMonitor] Is Crewing Manager:', isCrewingManager);
    }
  }, [user, hasAccess, isCrewingManager]);

  // Redirect if no access
  useEffect(() => {
    if (user && !hasAccess) {
      console.log('[StaffMonitor] Access denied - redirecting');
      console.log('[StaffMonitor] User details:', {
        isStaff: user.isStaff,
        designation: user.designation || user.staffDesignation,
        fullUser: user
      });
      toast.error('Access denied. Staff Monitor requires Crewing Manager or Admin role.');
      navigate('/client/dashboard');
    }
  }, [user, hasAccess, navigate]);

  // State
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState({
    active_staff: 0,
    tasks_completed_today: 0,
    pending_tasks: 0,
    interviews_scheduled: 0,
    shortlists_created: 0,
    bookings_created: 0,
    docs_requested: 0,
    flight_requests_created: 0,
    overdue_tasks: 0
  });
  const [kpisLoading, setKpisLoading] = useState(true);

  // Crew Stats (My Fleet)
  const [crewStats, setCrewStats] = useState({
    totalCrew: 0,
    onboardCrew: 0,
    activeCrew: 0,
    pendingJoining: 0,
    relieverCrew: 0,
    returneesCrew: 0,
    signedOffCrew: 0
  });
  const [crewStatsLoading, setCrewStatsLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage] = useState(20);

  // Filters
  const [filters, setFilters] = useState({
    q: '',
    role: '',
    status: '',
    activity_type: '',
    performance_bucket: '',
    task_priority: '',
    task_type: '',
    date_from: '',
    date_to: ''
  });
  const filtersRef = useRef(filters);

  // Keep filtersRef updated
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);
  const [showFilters, setShowFilters] = useState(false);
  const [showQuickFilters, setShowQuickFilters] = useState(true); // Quick filters panel visibility
  const [datePreset, setDatePreset] = useState(''); // 'today', 'this_week', 'this_month', 'custom'

  // Selected staff for detail panel
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [showDetailPanel, setShowDetailPanel] = useState(false);
  const [refreshDetailPanel, setRefreshDetailPanel] = useState(null); // Ref to refresh function

  // Task assignment modal
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskAssignmentStaff, setTaskAssignmentStaff] = useState(null);

  // Message modal
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageStaff, setMessageStaff] = useState(null);

  // Selected rows for bulk actions
  const [selectedRows, setSelectedRows] = useState([]);

  // Escalations
  const [escalations, setEscalations] = useState([]);
  const [showEscalations, setShowEscalations] = useState(false);
  const [escalationsLoading, setEscalationsLoading] = useState(false);

  // System Notes
  const [systemNotes, setSystemNotes] = useState([]);
  const [showSystemNotes, setShowSystemNotes] = useState(false);
  const [systemNotesLoading, setSystemNotesLoading] = useState(false);

  // Saved views
  const [savedViews, setSavedViews] = useState([]);
  const [showSaveViewModal, setShowSaveViewModal] = useState(false);
  const [viewName, setViewName] = useState('');

  // Export modal
  const [showExportModal, setShowExportModal] = useState(false);

  // Search debounce
  const [searchValue, setSearchValue] = useState('');

  // Overdue tasks
  const [overdueTasksCount, setOverdueTasksCount] = useState(0);

  // Column visibility state - Default to show required columns per requirements
  const [visibleColumns, setVisibleColumns] = useState([
    'select', 'photo', 'name', 'role', 'email', 'last_login',
    'today_count', 'actions_completed', 'pending_tasks', 'status', 'performance_bucket', 'actions'
    // Optional columns (can be shown/hidden via Column Visibility modal):
    // 'department', 'task_priority', 'task_type',
    // 'last_activity_date', 'avg_response_time', 'completion_rate', 'performance_score'
  ]);
  const [showColumnVisibilityModal, setShowColumnVisibilityModal] = useState(false);

  // Sort state
  const [sortConfig, setSortConfig] = useState({
    column: null,
    direction: 'asc'
  });

  // Handle table sort
  const handleTableSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  // Handle column visibility save
  const handleColumnVisibilitySave = (newVisibleColumns) => {
    setVisibleColumns(newVisibleColumns);
    toast.success('Column visibility updated');
  };

  // Editing view state
  const [editingViewId, setEditingViewId] = useState(null);

  // Modals
  const [showOverdueTasksModal, setShowOverdueTasksModal] = useState(false);
  const [showEscalationAlertsModal, setShowEscalationAlertsModal] = useState(false);
  const [showAdvancedSearchModal, setShowAdvancedSearchModal] = useState(false);

  // Active Tab State
  const [activeTab, setActiveTab] = useState('activity');

  // Handle update existing view
  const handleUpdateView = (view) => {
    setViewName(view.name);
    if (view.filters) {
      setFilters(view.filters);
      if (view.filters.q) {
        setSearchValue(view.filters.q);
      }
    }
    if (view.column_prefs && view.column_prefs.length > 0) {
      setVisibleColumns(view.column_prefs);
    }
    if (view.sort) {
      setSortConfig(view.sort);
    }
    setEditingViewId(view._id);
    setShowSaveViewModal(true);
  };

  // Fetch KPIs
  const fetchKPIs = useCallback(async () => {
    const userId = user?._id || user?.id;
    if (!userId) return;

    try {
      setKpisLoading(true);
      const data = await getKPIs(userId, {
        date_from: filters.date_from,
        date_to: filters.date_to
      });
      setKpis(data);
    } catch (error) {
      console.error('Error fetching KPIs:', error);
      toast.error('Failed to load KPIs');
    } finally {
      setKpisLoading(false);
    }
  }, [user, filters.date_from, filters.date_to]);

  // Fetch Crew Stats (My Fleet)
  const fetchCrewStats = useCallback(async () => {
    const userId = user?._id || user?.id;
    if (!userId) return;

    try {
      setCrewStatsLoading(true);
      const data = await getCrewStats(userId);
      setCrewStats(data || {
        totalCrew: 0,
        onboardCrew: 0,
        activeCrew: 0,
        pendingJoining: 0,
        relieverCrew: 0,
        returneesCrew: 0,
        signedOffCrew: 0
      });
    } catch (error) {
      console.error('Error fetching crew stats:', error);
      // Don't show error toast for crew stats, just use defaults
    } finally {
      setCrewStatsLoading(false);
    }
  }, [user]);

  // Fetch staff list
  const fetchStaffList = useCallback(async () => {
    const userId = user?._id || user?.id;
    if (!userId) return;

    try {
      setLoading(true);
      // Use current filters from state
      const currentFilters = {
        q: filters.q,
        role: filters.role,
        status: filters.status,
        performance_bucket: filters.performance_bucket,
        task_priority: filters.task_priority,
        task_type: filters.task_type,
        activity_type: filters.activity_type,
        date_from: filters.date_from,
        date_to: filters.date_to
      };
      const response = await getStaffList(userId, currentFilters, {
        page: currentPage,
        per_page: perPage
      });

      // Filter out any undefined/null entries and remove duplicates by staff_id
      const validStaffList = (response.data || []).filter(staff => staff != null);

      // Remove duplicates based on staff_id
      const uniqueStaffMap = new Map();
      validStaffList.forEach(staff => {
        const staffId = staff.staff_id?.toString() || staff._id?.toString();
        if (staffId && !uniqueStaffMap.has(staffId)) {
          uniqueStaffMap.set(staffId, staff);
        }
      });
      const uniqueStaffList = Array.from(uniqueStaffMap.values());

      setStaffList(uniqueStaffList);
      setTotalPages(response.meta?.total_pages || 1);
      setTotal(response.meta?.total || 0);

      // Force loading to false explicitly
      setLoading(false);

      // Show info message if no staff found
      if (validStaffList.length === 0 && response.meta?.total === 0 && !currentFilters.q && !currentFilters.role && !currentFilters.status) {
      }
    } catch (error) {
      console.error('Error fetching staff list:', error);
      toast.error('Failed to load staff list');
    } finally {
      setLoading(false);
    }
  }, [user, filters.role, filters.status, filters.performance_bucket, filters.task_priority, filters.task_type, filters.activity_type, filters.date_from, filters.date_to, filters.q, currentPage, perPage]);

  // Fetch escalations (must be defined before useEffect that uses it)
  const fetchEscalations = useCallback(async () => {
    const userId = user?._id || user?.id;
    if (!userId) return;

    try {
      setEscalationsLoading(true);
      const response = await getEscalations(userId, 10);
      setEscalations(response.data || []);
    } catch (error) {
      console.error('Error fetching escalations:', error);
    } finally {
      setEscalationsLoading(false);
    }
  }, [user]);

  // Refetch when filters or page changes
  useEffect(() => {
    if (user && hasAccess) {
      // Reset to first page on filter change (except when page itself changes)
      setCurrentPage(1);
    }
  }, [
    filters.role,
    filters.status,
    filters.performance_bucket,
    filters.task_priority,
    filters.task_type,
    filters.activity_type,
    filters.date_from,
    filters.date_to,
    filters.q,
    user,
    hasAccess
  ]);

  // Fetch staff list when filters or page changes
  useEffect(() => {
    if (user && hasAccess) {
      fetchStaffList();
    } else {
    }
  }, [
    filters.role,
    filters.status,
    filters.performance_bucket,
    filters.task_priority,
    filters.task_type,
    filters.activity_type,
    filters.date_from,
    filters.date_to,
    filters.q,
    currentPage,
    perPage,
    user,
    hasAccess,
    fetchStaffList
  ]);

  // Initial load - only once on mount (for data NOT dependent on filters)
  useEffect(() => {
    const userId = user?._id || user?.id;
    if (userId && hasAccess) {
      // KPIs depend on date filters, handled below
      fetchCrewStats();
      fetchEscalations();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?._id, hasAccess]); // Only depend on user ID and access

  // Fetch KPIs when user/access or date filters change
  useEffect(() => {
    const userId = user?._id || user?.id;
    if (userId && hasAccess) {
      fetchKPIs();
    }
  }, [user, hasAccess, filters.date_from, filters.date_to, fetchKPIs]);

  // Enhanced realtime updates with polling (DISABLED - No automatic polling)
  // useEffect(() => {
  //   if (!user || !hasAccess) return;

  //   // Set up polling interval (every 30 seconds to reduce API calls)
  //   const interval = setInterval(() => {
  //     fetchKPIs();
  //     fetchCrewStats();
  //     // Only refetch staff list if no filters applied (to avoid disrupting user)
  //     const currentFilters = filtersRef.current;
  //     const hasActiveFilters = currentFilters.q || currentFilters.role || currentFilters.status || 
  //                              currentFilters.activity_type || currentFilters.performance_bucket;
  //     if (!hasActiveFilters) {
  //       fetchStaffList();
  //     }
  //     fetchEscalations();
  //   }, 30000); // 30 seconds polling interval

  //   return () => clearInterval(interval);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [user?._id, hasAccess]); // Only depend on user ID and access, not callbacks or filters

  // Fetch overdue tasks count
  const fetchOverdueTasks = useCallback(async () => {
    if (!user?._id) return;

    try {
      const response = await api.get(`/v1/clients/${user._id}/tasks`, {
        params: {
          status: 'in_progress,assigned',
          overdue: true
        }
      });
      setOverdueTasksCount(response.data?.meta?.overdue_count || 0);
    } catch (error) {
      console.error('Error fetching overdue tasks:', error);
    }
  }, [user]);

  // Overdue tasks polling (DISABLED - No automatic polling)
  // useEffect(() => {
  //   if (user && hasAccess && isCrewingManager) {
  //     fetchOverdueTasks();
  //     const interval = setInterval(fetchOverdueTasks, 30000);
  //     return () => clearInterval(interval);
  //   }
  // }, [user, hasAccess, isCrewingManager, fetchOverdueTasks]);

  // Load overdue tasks only once on mount
  useEffect(() => {
    if (user && hasAccess && isCrewingManager) {
      fetchOverdueTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id, hasAccess, isCrewingManager]);

  // Handle filter change
  const handleFilterChange = (key, value) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      console.log('[Filter Change]', key, ':', value, 'New filters:', newFilters);
      return newFilters;
    });
    if (key === 'date_from' || key === 'date_to') {
      setDatePreset('custom'); // Switch to custom when manually changing dates
    }
  };

  // Handle date preset change
  const handleDatePresetChange = (preset) => {
    setDatePreset(preset);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let dateFrom = '';
    let dateTo = new Date().toISOString().split('T')[0]; // Today as default end date

    switch (preset) {
      case 'today':
        dateFrom = today.toISOString().split('T')[0];
        break;
      case 'this_week':
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
        dateFrom = weekStart.toISOString().split('T')[0];
        break;
      case 'this_month':
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        dateFrom = monthStart.toISOString().split('T')[0];
        break;
      case 'custom':
        // Keep existing dates, just show custom inputs
        return;
      case '':
        // Clear dates
        dateFrom = '';
        dateTo = '';
        break;
      default:
        dateFrom = '';
        dateTo = '';
    }

    setFilters(prev => ({
      ...prev,
      date_from: dateFrom,
      date_to: dateTo
    }));
  };

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      handleFilterChange('q', searchValue);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchValue]);

  // Handle search input change
  const handleSearch = (value) => {
    setSearchValue(value);
  };

  // Handle export with modal
  const handleExport = async (format, includeHeaders) => {
    await handleExportWithFormat(format);
  };

  // Handle export with format (for selected rows or all)
  const handleExportWithFormat = async (format) => {
    try {
      if (selectedRows.length > 0) {
        // Export selected rows
        await bulkExportStaff(user._id, selectedRows.map(row => row.staff_id), format);
        toast.success(`Exported ${selectedRows.length} staff members as ${format.toUpperCase()}`);
        setSelectedRows([]);
      } else {
        // Export all with filters
        await exportStaffCSV(user._id, filters, format);
        toast.success(`Exported staff data as ${format.toUpperCase()}`);
      }
      setShowExportModal(false);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export staff data');
    }
  };

  // Handle export CSV (opens modal)
  const handleExportCSV = () => {
    setShowExportModal(true);
  };

  // Handle row click - open detail panel
  const handleRowClick = (staff) => {
    setSelectedStaff(staff);
    setShowDetailPanel(true);
  };

  // Handle assign task
  const handleAssignTask = (staff = null) => {
    setTaskAssignmentStaff(staff);
    setShowTaskModal(true);
  };

  // Handle task creation with optimistic UI and realtime updates
  const handleTaskCreated = async (taskData) => {
    const staffId = taskAssignmentStaff?.staff_id;

    // Optimistic update - increment pending tasks count
    if (staffId) {
      setStaffList(prev => prev.map(staff =>
        staff.staff_id === staffId
          ? { ...staff, pending_tasks: (staff.pending_tasks || 0) + 1 }
          : staff
      ));
    }

    // Optimistic KPI update
    setKpis(prev => ({
      ...prev,
      pending_tasks: prev.pending_tasks + 1
    }));

    try {
      await createTask({
        ...taskData,
        client_id: user._id,
        staff_id: staffId || null
      });
      toast.success('Task assigned successfully');
      setShowTaskModal(false);
      setTaskAssignmentStaff(null);
      // Refresh data to get accurate counts (realtime update)
      fetchStaffList();
      fetchKPIs();
      fetchOverdueTasks();
      // Refresh detail panel if open and task was assigned to the selected staff
      if (refreshDetailPanel && staffId && selectedStaff && selectedStaff.staff_id === staffId) {
        refreshDetailPanel();
      }
    } catch (error) {
      console.error('Task creation error:', error);
      // Rollback optimistic updates
      if (staffId) {
        setStaffList(prev => prev.map(staff =>
          staff.staff_id === staffId
            ? { ...staff, pending_tasks: Math.max(0, (staff.pending_tasks || 1) - 1) }
            : staff
        ));
      }
      setKpis(prev => ({
        ...prev,
        pending_tasks: Math.max(0, prev.pending_tasks - 1)
      }));
      toast.error('Failed to create task');
    }
  };

  // Handle bulk task assignment with optimistic UI
  const handleBulkAssignTask = async (taskData) => {
    if (selectedRows.length === 0) {
      toast.error('Please select at least one staff member');
      return;
    }

    const staffIds = selectedRows.map(row => row.staff_id);

    // Optimistic update - increment pending tasks for all selected staff
    setStaffList(prev => prev.map(staff =>
      staffIds.includes(staff.staff_id)
        ? { ...staff, pending_tasks: (staff.pending_tasks || 0) + 1 }
        : staff
    ));

    try {
      await createBulkTasks({
        ...taskData,
        client_id: user._id,
        staff_ids: staffIds
      });
      toast.success(`Task assigned to ${selectedRows.length} staff members`);
      setSelectedRows([]);
      setShowTaskModal(false);
      // Refresh data to get accurate counts
      fetchStaffList();
      fetchKPIs();
    } catch (error) {
      console.error('Bulk task creation error:', error);
      // Rollback optimistic update
      setStaffList(prev => prev.map(staff =>
        staffIds.includes(staff.staff_id)
          ? { ...staff, pending_tasks: Math.max(0, (staff.pending_tasks || 1) - 1) }
          : staff
      ));
      toast.error('Failed to assign tasks');
    }
  };

  // Handle bulk export
  const handleBulkExport = async () => {
    if (selectedRows.length === 0) {
      toast.error('Please select at least one staff member');
      return;
    }

    try {
      // Open export modal for format selection
      setShowExportModal(true);
    } catch (error) {
      console.error('Bulk export error:', error);
      toast.error('Failed to export staff data');
    }
  };

  // Handle task status change from detail panel - refresh table and KPIs
  const handleTaskStatusChange = useCallback((taskId, newStatus, staffId) => {
    // Refresh data immediately to get accurate counts from backend
    // This ensures accurate pending/completed counts
    fetchStaffList();
    fetchKPIs();
    fetchOverdueTasks();
  }, []);

  // Handle bulk task status update
  const handleBulkTaskStatusUpdate = async (newStatus) => {
    if (selectedRows.length === 0) {
      toast.error('Please select at least one staff member');
      return;
    }

    try {
      const staffIds = selectedRows.map(row => row.staff_id);
      const tasksToUpdate = [];

      // Get all tasks for selected staff
      for (const staffId of staffIds) {
        try {
          const response = await api.get(`/v1/clients/${user._id}/tasks`, {
            params: { assigned_to: staffId, status: 'assigned,in_progress' }
          });
          if (response.data?.data) {
            tasksToUpdate.push(...response.data.data.map(t => t._id));
          }
        } catch (error) {
          console.error(`Error fetching tasks for staff ${staffId}:`, error);
        }
      }

      // Update all tasks
      if (tasksToUpdate.length > 0) {
        await Promise.all(
          tasksToUpdate.map(taskId =>
            api.patch(`/v1/tasks/${taskId}`, { status: newStatus })
          )
        );
        toast.success(`Updated ${tasksToUpdate.length} task(s) to ${newStatus}`);
        fetchStaffList();
        fetchKPIs();
        fetchOverdueTasks();
      } else {
        toast.info('No tasks found to update');
      }
      setSelectedRows([]);
    } catch (error) {
      console.error('Bulk status update error:', error);
      toast.error('Failed to update task status');
    }
  };

  // Handle row selection
  const handleRowSelect = (staff, isSelected) => {
    if (isSelected) {
      setSelectedRows(prev => [...prev, staff]);
    } else {
      setSelectedRows(prev => prev.filter(row => row.staff_id !== staff.staff_id));
    }
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedRows.length === staffList.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows([...staffList]);
    }
  };

  // Fetch system notes
  const fetchSystemNotes = useCallback(async () => {
    if (!user?._id) return;

    try {
      setSystemNotesLoading(true);
      // For now, we'll use activity log as system notes
      // In future, this can be a dedicated endpoint
      const response = await api.get(`/v1/clients/${user._id}/activity`, {
        params: { limit: 20, type: 'system' }
      });
      setSystemNotes(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching system notes:', error);
      // Don't show error, just use empty array
      setSystemNotes([]);
    } finally {
      setSystemNotesLoading(false);
    }
  }, [user]);

  // Load escalations and system notes on mount
  useEffect(() => {
    if (user && hasAccess) {
      fetchEscalations();
      fetchSystemNotes();
    }
  }, [user, hasAccess, fetchEscalations, fetchSystemNotes]);

  // Fetch saved views
  const fetchSavedViews = useCallback(async () => {
    if (!user?._id) return;

    try {
      const response = await getSavedViews(user._id);
      setSavedViews(response.data || []);
    } catch (error) {
      console.error('Error fetching saved views:', error);
    }
  }, [user]);

  // Load saved views on mount
  useEffect(() => {
    if (user && hasAccess) {
      fetchSavedViews();
    }
  }, [user, hasAccess, fetchSavedViews]);

  // Handle save view
  const handleSaveView = async () => {
    if (!viewName.trim()) {
      toast.error('Please enter a view name');
      return;
    }

    try {
      if (editingViewId) {
        // Update existing view using proper API
        await updateSavedView(user._id, editingViewId, {
          name: viewName.trim(),
          filters,
          column_prefs: visibleColumns,
          sort: sortConfig
        });
        toast.success('View updated successfully');
      } else {
        await createSavedView(user._id, {
          name: viewName.trim(),
          filters,
          column_prefs: visibleColumns,
          sort: sortConfig
        });
        toast.success('View saved successfully');
      }
      setShowSaveViewModal(false);
      setViewName('');
      setEditingViewId(null);
      fetchSavedViews();
    } catch (error) {
      console.error('Error saving view:', error);
      toast.error(error.response?.data?.message || 'Failed to save view');
    }
  };

  // Handle load view with column prefs and sort
  const handleLoadView = (view) => {
    if (view.filters) {
      setFilters(view.filters);
      // Update search value if filter has q
      if (view.filters.q) {
        setSearchValue(view.filters.q);
      }
    }
    if (view.column_prefs && view.column_prefs.length > 0) {
      setVisibleColumns(view.column_prefs);
    }
    if (view.sort) {
      setSortConfig(view.sort);
    }
    toast.success(`Loaded view: ${view.name}`);
  };

  // Handle delete view
  const handleDeleteView = async (viewId, viewName) => {
    if (!await appConfirm(`Are you sure you want to delete "${viewName}"?`)) {
      return;
    }

    try {
      await deleteSavedView(user._id, viewId);
      toast.success('View deleted successfully');
      fetchSavedViews();
    } catch (error) {
      console.error('Error deleting view:', error);
      toast.error('Failed to delete view');
    }
  };

  // All available columns
  const allColumns = [
    {
      key: 'select',
      label: (
        <div className="flex items-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSelectAll();
            }}
            className="p-1 hover:bg-gray-100 rounded"
          >
            {selectedRows.length === staffList.length && staffList.length > 0 ? (
              <CheckSquare className="h-4 w-4 text-blue-600" />
            ) : (
              <Square className="h-4 w-4 text-gray-400" />
            )}
          </button>
        </div>
      ),
      sortable: false,
      render: (value, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleRowSelect(row, !selectedRows.find(r => r.staff_id === row.staff_id));
          }}
          className="p-1 hover:bg-gray-100 rounded"
        >
          {selectedRows.find(r => r.staff_id === row.staff_id) ? (
            <CheckSquare className="h-4 w-4 text-blue-600" />
          ) : (
            <Square className="h-4 w-4 text-gray-400" />
          )}
        </button>
      )
    },
    {
      key: 'photo',
      label: 'Photo',
      sortable: false,
      render: (value, row) => {
        if (!row) return null;
        return (
          <div className="flex items-center justify-center">
            {row.photoUrl ? (
              <img
                src={row.photoUrl}
                alt={row.name || 'Staff'}
                className="h-10 w-10 rounded-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = 'flex';
                  }
                }}
              />
            ) : null}
            <div className={`h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center ${row.photoUrl ? 'hidden' : ''}`}>
              <Users className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        );
      }
    },
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (value, row) => {
        if (!row) return <span className="font-medium">N/A</span>;
        return <span className="font-medium">{row.name || value || 'N/A'}</span>;
      }
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (value, row) => (row?.role || value || 'N/A')
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (value, row) => (row?.email || value || 'N/A')
    },
    {
      key: 'last_login',
      label: 'Last Login',
      sortable: true,
      render: (value, row) => {
        if (!row) return 'Never';
        const loginDate = row.last_login || value;
        return loginDate
          ? new Date(loginDate).toLocaleDateString()
          : 'Never';
      }
    },
    {
      key: 'today_count',
      label: "Today's Activity",
      sortable: true,
      render: (value, row) => {
        if (!row) return <Badge variant="default">0</Badge>;
        const count = row.today_count ?? value ?? 0;
        return (
          <Badge variant={count > 0 ? 'success' : 'default'}>
            {count}
          </Badge>
        );
      }
    },
    {
      key: 'actions_completed',
      label: 'Completed',
      sortable: true,
      render: (value, row) => {
        if (!row) return <span className="text-green-600 font-medium">0</span>;
        const completed = row.actions_completed ?? value ?? 0;
        return (
          <span className="text-green-600 font-medium">{completed}</span>
        );
      }
    },
    {
      key: 'pending_tasks',
      label: 'Pending Tasks',
      sortable: true,
      render: (value, row) => {
        if (!row) return <Badge variant="default">0</Badge>;
        const pending = row.pending_tasks ?? value ?? 0;
        return (
          <Badge variant={pending > 0 ? 'warning' : 'default'}>
            {pending}
          </Badge>
        );
      }
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value, row) => {
        if (!row) return <Badge variant="danger">Unknown</Badge>;
        const status = row.status || value || 'inactive';
        return (
          <Badge variant={status === 'active' ? 'success' : 'danger'}>
            {status}
          </Badge>
        );
      }
    },
    {
      key: 'performance_bucket',
      label: 'Performance',
      sortable: true,
      render: (value, row) => {
        if (!row) return <Badge variant="default">N/A</Badge>;
        const bucket = row.performance_bucket || value || 'medium';
        const variantMap = {
          high: 'success',
          medium: 'default',
          low: 'warning'
        };
        return (
          <Badge variant={variantMap[bucket] || 'default'}>
            {bucket.charAt(0).toUpperCase() + bucket.slice(1)}
          </Badge>
        );
      }
    },
    {
      key: 'department',
      label: 'Department',
      sortable: true,
      render: (value, row) => (row?.department || value || 'N/A')
    },
    {
      key: 'task_priority',
      label: 'Task Priority',
      sortable: true,
      render: (value, row) => {
        if (!row) return <Badge variant="default">N/A</Badge>;
        const priority = row.task_priority || value;
        if (!priority) return <Badge variant="default">N/A</Badge>;
        const variantMap = {
          urgent: 'danger',
          high: 'warning',
          normal: 'default',
          low: 'success'
        };
        return (
          <Badge variant={variantMap[priority] || 'default'}>
            {priority.charAt(0).toUpperCase() + priority.slice(1)}
          </Badge>
        );
      }
    },
    {
      key: 'task_type',
      label: 'Task Type',
      sortable: true,
      render: (value, row) => {
        if (!row) return <span className="text-gray-500">N/A</span>;
        const type = row.task_type || value;
        if (!type) return <span className="text-gray-500">N/A</span>;
        const typeLabels = {
          shortlist: 'Shortlist',
          book: 'Booking',
          interview: 'Interview',
          request_doc: 'Document Request',
          other: 'Other'
        };
        return <span>{typeLabels[type] || type}</span>;
      }
    },
    {
      key: 'last_activity_date',
      label: 'Last Activity',
      sortable: true,
      render: (value, row) => {
        if (!row) return <span className="text-gray-500">Never</span>;
        const dateValue = row.last_activity_date || value;
        if (!dateValue) return <span className="text-gray-500">Never</span>;
        const date = new Date(dateValue);
        const now = new Date();
        const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return <span className="text-green-600">Today</span>;
        if (diffDays === 1) return <span className="text-yellow-600">Yesterday</span>;
        if (diffDays < 7) return <span>{diffDays} days ago</span>;
        return <span>{date.toLocaleDateString()}</span>;
      }
    },
    {
      key: 'avg_response_time',
      label: 'Avg Response',
      sortable: true,
      render: (value, row) => {
        if (!row) return <span className="text-gray-500">N/A</span>;
        const ms = row.avg_response_time || value;
        if (!ms) return <span className="text-gray-500">N/A</span>;
        const hours = ms / (1000 * 60 * 60);
        if (hours < 1) {
          const minutes = Math.round(ms / (1000 * 60));
          return <span>{minutes}m</span>;
        }
        return <span>{hours.toFixed(1)}h</span>;
      }
    },
    {
      key: 'completion_rate',
      label: 'Completion Rate',
      sortable: true,
      render: (value, row) => {
        if (!row) return <span className="text-gray-500">N/A</span>;
        const rate = row.completion_rate ?? value;
        if (rate === undefined || rate === null) return <span className="text-gray-500">N/A</span>;
        const color = rate >= 80 ? 'text-green-600' : rate >= 50 ? 'text-yellow-600' : 'text-red-600';
        return <span className={color}>{rate.toFixed(0)}%</span>;
      }
    },
    {
      key: 'performance_score',
      label: 'Performance Score',
      sortable: true,
      render: (value, row) => {
        if (!row) return <Badge variant="default">N/A</Badge>;
        const score = row.performance_score ?? value;
        if (score === undefined || score === null) return <Badge variant="default">N/A</Badge>;
        const variant = score >= 80 ? 'success' : score >= 60 ? 'default' : 'warning';
        return <Badge variant={variant}>{score}</Badge>;
      }
    },
    {
      key: 'actions',
      label: 'Quick Actions',
      sortable: false,
      render: (value, row) => {
        if (!row) return null;
        return (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                handleRowClick(row);
              }}
              title="View Timeline"
            >
              <Eye className="h-4 w-4" />
            </Button>
            {isCrewingManager && (
              <>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAssignTask(row);
                  }}
                  title="Assign Task"
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMessageStaff(row);
                    setShowMessageModal(true);
                  }}
                  title="Message"
                >
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        );
      }
    }
  ];

  // Filter columns based on visibleColumns
  const columns = useMemo(() => {
    return allColumns.filter(col => {
      // Always show actions column
      if (col.key === 'actions') return true;
      return visibleColumns.includes(col.key);
    });
  }, [visibleColumns]);

  if (!user || !hasAccess) {
    return <Loading />;
  }

  return (
    <PageLayout
      sidebarComponent={ClientSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      header={null}
    >
      <div className="space-y-6">
        {/* Header with Greeting - Payroll Style */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Staff Monitor
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Monitor your staff activity, performance, and tasks in real-time.
            </p>
          </div>
        </div>

        {/* Horizontal Tabs Navigation - Payroll Style */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              { id: 'activity', label: 'Staff Activity', icon: Users },
              { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 },
              { id: 'fleet', label: 'My Fleet - Crew Statistics', icon: Ship },
              { id: 'vessel-outbound', label: 'Vessel Outbound Data', icon: Ship }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm
                    ${isActive
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'activity' && (
          <>
            {/* Header Row */}
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex-1 w-full sm:w-auto">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search staff by name, email, or role..."
                      value={searchValue}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto flex-wrap">
                  {selectedRows.length > 0 && (
                    <div className="flex gap-2 items-center">
                      <span className="text-sm text-gray-600">{selectedRows.length} selected</span>
                      {isCrewingManager && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setTaskAssignmentStaff(null);
                            setShowTaskModal(true);
                          }}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Assign to Selected
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleBulkExport}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Export Selected
                      </Button>
                      {isCrewingManager && (
                        <MenuDropdown
                          trigger={
                            <Button size="sm" variant="outline">
                              Update Task Status
                              <ChevronDown className="h-4 w-4 ml-1" />
                            </Button>
                          }
                          options={[
                            {
                              label: 'Mark as Done',
                              onClick: () => handleBulkTaskStatusUpdate('done')
                            },
                            {
                              label: 'Mark as In Progress',
                              onClick: () => handleBulkTaskStatusUpdate('in_progress')
                            },
                            {
                              label: 'Mark as Blocked',
                              onClick: () => handleBulkTaskStatusUpdate('blocked')
                            }
                          ]}
                        />
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedRows([])}
                      >
                        Clear
                      </Button>
                    </div>
                  )}
                  {/* Saved Views Dropdown */}
                  {savedViews.length > 0 && (
                    <MenuDropdown
                      trigger={
                        <Button variant="outline">
                          <Save className="h-4 w-4 mr-2" />
                          Saved Views
                          <ChevronDown className="h-4 w-4 ml-2" />
                        </Button>
                      }
                      options={[
                        ...savedViews.map(view => ({
                          label: `📂 ${view.name}`,
                          onClick: () => handleLoadView(view)
                        })),
                        { label: '---', disabled: true },
                        ...savedViews.map(view => ({
                          label: `✏️ Update: ${view.name}`,
                          onClick: () => handleUpdateView(view)
                        })),
                        ...savedViews.map(view => ({
                          label: `🗑️ Delete: ${view.name}`,
                          onClick: () => handleDeleteView(view._id, view.name)
                        })),
                        { label: '---', disabled: true },
                        {
                          label: '💾 Save Current View',
                          onClick: () => {
                            setEditingViewId(null);
                            setViewName('');
                            setShowSaveViewModal(true);
                          }
                        }
                      ]}
                    />
                  )}
                  {savedViews.length === 0 && (
                    <Button
                      variant="outline"
                      onClick={() => setShowSaveViewModal(true)}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save View
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => setShowColumnVisibilityModal(true)}
                    title="Manage Column Visibility"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Columns
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowQuickFilters(!showQuickFilters)}
                    title="Toggle Quick Filters"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Quick Filters
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleExportCSV}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                  {/* Notification Widget */}
                  <NotificationWidget />
                  {/* Overdue Tasks Alert */}
                  {isCrewingManager && (kpis.overdue_tasks || 0) > 0 && (
                    <Button
                      variant="outline"
                      onClick={() => setShowOverdueTasksModal(true)}
                      className="text-red-600 border-red-300 hover:bg-red-50"
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      {kpis.overdue_tasks || 0} Overdue
                    </Button>
                  )}
                  {/* Escalation Alerts */}
                  {isCrewingManager && escalations.length > 0 && (
                    <Button
                      variant="outline"
                      onClick={() => setShowEscalationAlertsModal(true)}
                      className="text-yellow-600 border-yellow-300 hover:bg-yellow-50"
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      {escalations.length} Escalation{escalations.length > 1 ? 's' : ''}
                    </Button>
                  )}
                  {isCrewingManager && (
                    <Button
                      onClick={() => handleAssignTask()}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Task
                    </Button>
                  )}
                </div>
              </div>

              {/* Quick Filters - Toggleable */}
              {showQuickFilters && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Quick Filters
                    </label>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowFilters(!showFilters)}
                    >
                      {showFilters ? 'Hide' : 'Show'} Advanced Filters
                    </Button>
                  </div>
                  {/* Date Range Presets - Always Visible */}
                  <div className="mb-3">
                    <label className="block text-xs text-gray-600 mb-2">
                      Date Range
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant={datePreset === 'today' ? 'default' : 'outline'}
                        onClick={() => handleDatePresetChange('today')}
                      >
                        Today
                      </Button>
                      <Button
                        size="sm"
                        variant={datePreset === 'this_week' ? 'default' : 'outline'}
                        onClick={() => handleDatePresetChange('this_week')}
                      >
                        This Week
                      </Button>
                      <Button
                        size="sm"
                        variant={datePreset === 'this_month' ? 'default' : 'outline'}
                        onClick={() => handleDatePresetChange('this_month')}
                      >
                        This Month
                      </Button>
                      <Button
                        size="sm"
                        variant={datePreset === 'custom' || datePreset === '' ? 'default' : 'outline'}
                        onClick={() => handleDatePresetChange('custom')}
                      >
                        Custom
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDatePresetChange('')}
                      >
                        Clear
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Active Filter Chips */}
              {(filters.role || filters.status || filters.activity_type || filters.performance_bucket || filters.task_priority || filters.task_type || filters.date_from || filters.date_to || filters.q) && (
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm text-gray-600 font-medium">Active filters:</span>
                    {filters.q && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Search: {filters.q}
                        <button
                          onClick={() => {
                            setSearchValue('');
                            handleFilterChange('q', '');
                          }}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.role && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Role: {filters.role}
                        <button
                          onClick={() => handleFilterChange('role', '')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.status && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Status: {filters.status}
                        <button
                          onClick={() => handleFilterChange('status', '')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.activity_type && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Activity: {filters.activity_type}
                        <button
                          onClick={() => handleFilterChange('activity_type', '')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.performance_bucket && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Performance: {filters.performance_bucket}
                        <button
                          onClick={() => handleFilterChange('performance_bucket', '')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.task_priority && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Priority: {filters.task_priority}
                        <button
                          onClick={() => handleFilterChange('task_priority', '')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.task_type && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Task Type: {filters.task_type}
                        <button
                          onClick={() => handleFilterChange('task_type', '')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {(filters.date_from || filters.date_to) && (
                      <Badge variant="default" className="flex items-center gap-1">
                        Date: {filters.date_from || '...'} to {filters.date_to || '...'}
                        <button
                          onClick={() => {
                            handleFilterChange('date_from', '');
                            handleFilterChange('date_to', '');
                            setDatePreset('');
                          }}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setFilters({
                          q: '',
                          role: '',
                          status: '',
                          activity_type: '',
                          performance_bucket: '',
                          task_priority: '',
                          task_type: '',
                          date_from: '',
                          date_to: ''
                        });
                        setSearchValue('');
                        setDatePreset('');
                      }}
                    >
                      Clear all
                    </Button>
                  </div>
                </div>
              )}

              {/* Advanced Filters Panel */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Role
                      </label>
                      <select
                        value={filters.role}
                        onChange={(e) => handleFilterChange('role', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Roles</option>
                        <option value="recruiter">Recruiter</option>
                        <option value="hr">HR</option>
                        <option value="ops">Ops</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Status
                      </label>
                      <select
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Performance
                      </label>
                      <select
                        value={filters.performance_bucket}
                        onChange={(e) => handleFilterChange('performance_bucket', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Performance</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Task Priority
                      </label>
                      <select
                        value={filters.task_priority || ''}
                        onChange={(e) => handleFilterChange('task_priority', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Priorities</option>
                        <option value="urgent">Urgent</option>
                        <option value="high">High</option>
                        <option value="normal">Normal</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Task Type
                      </label>
                      <select
                        value={filters.task_type || ''}
                        onChange={(e) => handleFilterChange('task_type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Types</option>
                        <option value="shortlist">Shortlist</option>
                        <option value="book">Booking</option>
                        <option value="interview">Interview</option>
                        <option value="request_doc">Document Request</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    {(datePreset === 'custom' || datePreset === '') && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date From
                          </label>
                          <input
                            type="date"
                            value={filters.date_from}
                            onChange={(e) => handleFilterChange('date_from', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date To
                          </label>
                          <input
                            type="date"
                            value={filters.date_to}
                            onChange={(e) => handleFilterChange('date_to', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </>
                    )}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Activity Type
                      </label>
                      <select
                        value={filters.activity_type}
                        onChange={(e) => handleFilterChange('activity_type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All Activities</option>
                        <option value="shortlist">Shortlists</option>
                        <option value="book">Bookings</option>
                        <option value="interview">Interviews</option>
                        <option value="request_doc">Document Requests</option>
                        <option value="flight_request">Flight Requests</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* KPI Cards - Payroll Style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Active Staff</p>
                    <Users className="h-5 w-5 text-blue-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : kpis.active_staff}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Tasks Completed Today</p>
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : kpis.tasks_completed_today}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Pending Tasks</p>
                    <Clock className="h-5 w-5 text-yellow-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : kpis.pending_tasks}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Interviews Scheduled</p>
                    <Calendar className="h-5 w-5 text-purple-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : kpis.interviews_scheduled}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-indigo-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Shortlists Created</p>
                    <FileText className="h-5 w-5 text-indigo-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : kpis.shortlists_created}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-teal-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Bookings Created</p>
                    <Briefcase className="h-5 w-5 text-teal-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : (kpis.bookings_created || 0)}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Docs Requested</p>
                    <FileText className="h-5 w-5 text-cyan-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : (kpis.docs_requested || 0)}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-sky-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Flight Requests</p>
                    <Plane className="h-5 w-5 text-sky-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : (kpis.flight_requests_created || 0)}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-600"></div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Overdue Tasks</p>
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {kpisLoading ? '...' : (kpis.overdue_tasks || 0)}
                  </p>
                </div>
              </div>
            </div>

            {/* Main Content Grid - Payroll Style */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Staff Activity Table */}
              <div className={`lg:col-span-2 ${showDetailPanel && selectedStaff ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
                <Card className="h-full flex flex-col" padding={false}>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3 px-4 pt-4">
                    <h2 className="text-lg font-semibold text-gray-900">Staff Activity</h2>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleExportCSV}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>

                  {total === 0 && !loading && !filters.q && !filters.role && !filters.status ? (
                    <div className="p-8 text-center">
                      <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No Staff Records Found</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Staff members need to be created by Admin in the Client Management section.
                      </p>
                      <p className="text-xs text-gray-500">
                        Once staff records are created, they will appear here with their activity data, tasks, and KPIs.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="px-4">
                        <Table
                          columns={columns}
                          data={staffList}
                          loading={loading}
                          emptyMessage={filters.q || filters.role || filters.status
                            ? "No staff found matching your filters"
                            : "No staff found"}
                          onRowClick={handleRowClick}
                          onSort={handleTableSort}
                        />
                      </div>
                      <div className="px-4 pb-4">
                        <TableFooter
                          currentPage={currentPage}
                          totalPages={totalPages}
                          totalItems={total}
                          itemsPerPage={perPage}
                          onPageChange={setCurrentPage}
                        />
                      </div>
                    </>
                  )}
                </Card>
              </div>

              {/* Right Column - Staff Detail Panel */}
              {showDetailPanel && selectedStaff && (
                <div className="lg:col-span-1">
                  <Card className="h-full" padding={false}>
                    <StaffDetailPanel
                      staffId={selectedStaff.staff_id}
                      isOpen={showDetailPanel}
                      onClose={() => {
                        setShowDetailPanel(false);
                        setSelectedStaff(null);
                        setRefreshDetailPanel(null);
                      }}
                      onAssignTask={handleAssignTask}
                      isCrewingManager={isCrewingManager}
                      isSidePanel={true}
                      onRefresh={setRefreshDetailPanel}
                      onTaskStatusChange={handleTaskStatusChange}
                    />
                  </Card>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'analytics' && (
          <Card>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Performance Analytics</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Metrics Chart */}
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                <PerformanceChart
                  data={staffList.map(staff => ({
                    date: staff.name?.substring(0, 10) || 'N/A',
                    score: staff.performance_score || 0,
                    completion_rate: staff.completion_rate || 0
                  })).slice(0, 10)}
                />
              </div>

              {/* Staff Activity Chart */}
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-4">Staff Activity Overview</h3>
                <ActivityChart
                  data={staffList.map(staff => ({
                    date: staff.name?.substring(0, 10) || 'N/A',
                    shortlists: staff.today_count || 0,
                    bookings: 0,
                    interviews: 0,
                    docs_requested: 0
                  })).slice(0, 10)}
                />
              </div>

              {/* Task Completion Rate Chart */}
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-4">Task Completion Rate</h3>
                <TaskCompletionChart
                  completed={staffList.reduce((sum, s) => sum + (s.actions_completed || 0), 0)}
                  pending={staffList.reduce((sum, s) => sum + (s.pending_tasks || 0), 0)}
                  inProgress={0}
                />
              </div>

              {/* Response Time Chart */}
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-4">Average Response Time</h3>
                <ResponseTimeChart
                  data={staffList
                    .filter(s => s.avg_response_time)
                    .map(staff => ({
                      date: staff.name?.substring(0, 10) || 'N/A',
                      avg_response_time: (staff.avg_response_time / (1000 * 60 * 60)).toFixed(2)
                    }))
                    .slice(0, 10)}
                />
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'fleet' && (
          <Card>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <h2 className="text-lg font-semibold text-gray-900">My Fleet - Crew Statistics</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Total Crew Card */}
              <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-xs font-medium text-gray-600">Total Crew</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {crewStatsLoading ? '...' : crewStats.totalCrew}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Onboard Crew Card */}
              <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Ship className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-xs font-medium text-gray-600">Onboard Crew</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {crewStatsLoading ? '...' : crewStats.onboardCrew}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Crew Card */}
              <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <UserCheck className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-xs font-medium text-gray-600">Active Crew</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {crewStatsLoading ? '...' : crewStats.activeCrew}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reliever Crew Card */}
              <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <UserPlus className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-xs font-medium text-gray-600">Reliever Crew</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {crewStatsLoading ? '...' : crewStats.relieverCrew}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Returnees Crew Card */}
              <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <RotateCcw className="h-5 w-5 text-orange-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-xs font-medium text-gray-600">Returnees</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {crewStatsLoading ? '...' : crewStats.returneesCrew}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Signed Off Crew Card */}
              <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <LogOut className="h-5 w-5 text-gray-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-xs font-medium text-gray-600">Signed Off</p>
                      <p className="text-xl font-semibold text-gray-900">
                        {crewStatsLoading ? '...' : crewStats.signedOffCrew}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'vessel-outbound' && (
          <ClientVesselOutboundData />
        )}

        {/* Footer Section - Recent Escalations & System Notes (Hidden for Vessel Outbound Data tab) */}
        {activeTab !== 'vessel-outbound' && (
          <div className="space-y-4">
            {/* Recent Escalations */}
            <div className="bg-white rounded-lg shadow">
              <button
                onClick={() => setShowEscalations(!showEscalations)}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  <span className="font-semibold text-gray-900">
                    Recent Escalations ({escalations.length})
                  </span>
                </div>
                {showEscalations ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              {showEscalations && (
                <div className="border-t border-gray-200 p-4">
                  {escalationsLoading ? (
                    <div className="text-center py-4">
                      <Loading />
                    </div>
                  ) : escalations.length > 0 ? (
                    <div className="space-y-2">
                      {escalations.map((escalation) => (
                        <div
                          key={escalation._id}
                          className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200"
                        >
                          <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {escalation.type} - {escalation.staff_id?.fullName || escalation.staff_name || 'Unassigned'}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {escalation.meta?.escalated_reason || escalation.reason || 'No reason provided'}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(escalation.meta?.escalated_at || escalation.createdAt || escalation.created_at).toLocaleString()}
                            </p>
                          </div>
                          <Badge variant="warning">Urgent</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No recent escalations
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* System Notes */}
            <div className="bg-white rounded-lg shadow">
              <button
                onClick={() => setShowSystemNotes(!showSystemNotes)}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-gray-900">
                    System Notes ({systemNotes.length})
                  </span>
                </div>
                {showSystemNotes ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              {showSystemNotes && (
                <div className="border-t border-gray-200 p-4">
                  {systemNotesLoading ? (
                    <div className="text-center py-4">
                      <Loading />
                    </div>
                  ) : systemNotes.length > 0 ? (
                    <div className="space-y-3">
                      {systemNotes.map((note, index) => (
                        <div
                          key={note._id || note.id || index}
                          className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <div className="flex-shrink-0">
                            <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {note.title || note.type || 'System Note'}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {note.content || note.message || note.description || 'No content'}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(note.createdAt || note.created_at || note.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No system notes available
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Task Assignment Modal */}
      {showTaskModal && (
        <TaskAssignmentModal
          isOpen={showTaskModal}
          onClose={() => {
            setShowTaskModal(false);
            setTaskAssignmentStaff(null);
          }}
          staff={taskAssignmentStaff}
          clientId={user._id}
          isBulk={selectedRows.length > 0 && !taskAssignmentStaff}
          onTaskCreated={selectedRows.length > 0 && !taskAssignmentStaff
            ? handleBulkAssignTask
            : handleTaskCreated}
        />
      )}

      {/* Overdue Tasks Modal */}
      {showOverdueTasksModal && (
        <OverdueTasksModal
          isOpen={showOverdueTasksModal}
          onClose={() => setShowOverdueTasksModal(false)}
          clientId={user?._id}
        />
      )}

      {/* Escalation Alerts Modal */}
      {showEscalationAlertsModal && (
        <EscalationAlertsModal
          isOpen={showEscalationAlertsModal}
          onClose={() => setShowEscalationAlertsModal(false)}
          clientId={user?._id}
        />
      )}

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          onExport={handleExport}
          exportType="staff"
        />
      )}

      {/* Advanced Search Modal */}
      {showAdvancedSearchModal && (
        <AdvancedSearchModal
          isOpen={showAdvancedSearchModal}
          onClose={() => setShowAdvancedSearchModal(false)}
          onSearch={(searchFilters) => {
            // Apply advanced search filters
            setFilters(prev => ({
              ...prev,
              ...searchFilters
            }));
            if (searchFilters.name) setSearchValue(searchFilters.name);
          }}
          initialFilters={filters}
        />
      )}

      {/* Column Visibility Modal */}
      {showColumnVisibilityModal && (
        <ColumnVisibilityModal
          isOpen={showColumnVisibilityModal}
          onClose={() => setShowColumnVisibilityModal(false)}
          columns={allColumns}
          visibleColumns={visibleColumns}
          onSave={handleColumnVisibilitySave}
        />
      )}

      {/* Save View Modal */}
      {showSaveViewModal && (
        <Modal
          isOpen={showSaveViewModal}
          onClose={() => {
            setShowSaveViewModal(false);
            setViewName('');
          }}
          title="Save Current View"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                View Name
              </label>
              <Input
                type="text"
                value={viewName}
                onChange={(e) => setViewName(e.target.value)}
                placeholder="Enter view name..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveView();
                  }
                }}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowSaveViewModal(false);
                  setViewName('');
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleSaveView}>
                Save View
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Message Modal */}
      {showMessageModal && messageStaff && (
        <MessageModal
          isOpen={showMessageModal}
          onClose={() => {
            setShowMessageModal(false);
            setMessageStaff(null);
          }}
          staffId={messageStaff.staff_id}
          staffName={messageStaff.name || 'Staff'}
        />
      )}
    </PageLayout>
  );
};

export default StaffMonitor;
