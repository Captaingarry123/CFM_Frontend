import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Badge, Button, Loading, Table, Input, Dropdown, Modal } from '../../../components/common';
import { 
  DollarSign, 
  Users, 
  FileText, 
  TrendingUp,
  Calendar,
  Settings,
  Search,
  Download,
  Eye,
  Calculator,
  CheckCircle,
  Lock,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Plus,
  UserPlus,
  BarChart3,
  Edit,
  Trash2,
  Layers
} from 'lucide-react';
import { 
  getClientPayrollRuns, 
  getClientPayrollProfiles, 
  getClientPayrollSummary,
  getPayrollRuns,
  getPayrollProfiles,
  calculatePayrollRun,
  approvePayrollRun,
  lockPayrollRun,
  downloadWPS,
  getPayrollRunEmployees,
  createClientPayrollProfile,
  updatePayrollProfile,
  deletePayrollProfile,
  createPayrollRun,
  getPayrollCountries,
  getAllPayslips,
  downloadPayslip,
  getPayslip,
  getPayrollSummary,
  getGOSIReport,
  getEOSProvisionReport,
  getNetSalaryReport,
  exportReport
} from '../services/payrollApi';
import EmployeeProfileForm from '../components/EmployeeProfileForm';
import { formatCurrency, formatDate, getStatusBadgeVariant, MONTHS } from '../utils/payrollConstants';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import toast from 'react-hot-toast';
import { appConfirm } from '../../../utils/appDialog';

const PayrollDashboard = () => {
  const { user, userType, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const isClient = userType === 'client' || (!user?.role && userType !== 'admin') || window.location.pathname.startsWith('/client');
  
  // Check payroll permissions
  // For clients, default to true if permissions are not explicitly set
  // For admins, check permissions explicitly
  const hasPayrollView = user?.permissions?.payrollView !== undefined 
    ? user.permissions.payrollView 
    : (isClient ? true : true); // Default true for both
  
  // For clients, allow manage by default if they have payroll view access
  // For admins, check permissions explicitly
  const hasPayrollManage = user?.permissions?.payrollManage !== undefined 
    ? user.permissions.payrollManage 
    : (isClient ? hasPayrollView : false); // Clients can manage if they can view, admins need explicit permission
  
  // Redirect if no permission
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      toast.error('You do not have permission to access payroll');
      navigate('/client/dashboard');
    }
  }, [isClient, hasPayrollView, navigate]);
  
  // State management
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalRuns: 0,
    totalGross: 0,
    totalNet: 0,
    pendingApprovals: 0
  });
  
  // Payroll Runs Table
  const [runs, setRuns] = useState([]);
  const [runsPage, setRunsPage] = useState(1);
  const [runsTotal, setRunsTotal] = useState(0);
  const [runsSearch, setRunsSearch] = useState('');
  const [runsSort, setRunsSort] = useState({ field: 'periodYear', order: 'desc' });
  const [runsLimit] = useState(10);
  
  // Crew Breakdown Table
  const [crewProfiles, setCrewProfiles] = useState([]);
  const [crewPage, setCrewPage] = useState(1);
  const [crewTotal, setCrewTotal] = useState(0);
  const [crewSearch, setCrewSearch] = useState('');
  const [crewSort, setCrewSort] = useState({ field: 'crew.fullName', order: 'asc' });
  const [crewLimit] = useState(50); // Increased limit to show more crew members
  
  // Chart Data
  const [chartData, setChartData] = useState([]);
  const [monthlyChartData, setMonthlyChartData] = useState([]);
  const [chartFilter, setChartFilter] = useState('all');
  const [chartType, setChartType] = useState('composed'); // 'bar', 'line', 'area', 'composed'
  const [chartView, setChartView] = useState('quarterly'); // 'quarterly', 'monthly'
  
  // Active Tab - Main Navigation Tabs
  // Admin can view dashboard and settings
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Set active tab based on current route
  useEffect(() => {
    if (location.pathname.includes('/settings')) {
      setActiveTab('settings');
    } else {
      setActiveTab('dashboard');
    }
  }, [location.pathname]);
  
  // Employee Profiles Tab State
  const [profiles, setProfiles] = useState([]);
  const [profilesPage, setProfilesPage] = useState(1);
  const [profilesTotal, setProfilesTotal] = useState(0);
  const [profilesSearch, setProfilesSearch] = useState('');
  const [profilesLoading, setProfilesLoading] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [profileFilters, setProfileFilters] = useState({
    nationality: '',
    status: ''
  });
  // Employee Profiles Sub-tabs
  const [profilesSubTab, setProfilesSubTab] = useState('performance');
  
  // Payroll Runs Tab State (separate from dashboard)
  const [runsTabPage, setRunsTabPage] = useState(1);
  const [runsTabSearch, setRunsTabSearch] = useState('');
  const [showCreateRunModal, setShowCreateRunModal] = useState(false);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [createRunFormData, setCreateRunFormData] = useState({
    payrollCountry: '',
    periodMonth: new Date().getMonth() + 1,
    periodYear: new Date().getFullYear(),
    notes: ''
  });
  
  // Payslips Tab State
  const [payslips, setPayslips] = useState([]);
  const [payslipsPage, setPayslipsPage] = useState(1);
  const [payslipsTotal, setPayslipsTotal] = useState(0);
  const [payslipsSearch, setPayslipsSearch] = useState('');
  const [payslipsLoading, setPayslipsLoading] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [showPayslipModal, setShowPayslipModal] = useState(false);
  
  // Reports Tab State
  const [reportType, setReportType] = useState('summary');
  const [reportData, setReportData] = useState(null);
  const [reportFilters, setReportFilters] = useState({
    fromMonth: new Date().getMonth() + 1,
    fromYear: new Date().getFullYear(),
    toMonth: new Date().getMonth() + 1,
    toYear: new Date().getFullYear()
  });
  
  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Fetch dashboard data
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    fetchDashboardData();
  }, [isClient, hasPayrollView]);

  // Fetch payroll runs
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    fetchPayrollRuns();
  }, [runsPage, runsSearch, runsSort, isClient, hasPayrollView]);

  // Fetch crew profiles
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    fetchCrewProfiles();
  }, [crewPage, crewSearch, crewSort, isClient, hasPayrollView]);

  // Fetch chart data
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    if (activeTab === 'dashboard') {
      fetchChartData();
    }
  }, [chartFilter, isClient, hasPayrollView, activeTab]);
  
  // Fetch employee profiles for Profiles tab
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    if (activeTab === 'profiles') {
      fetchEmployeeProfiles();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profilesPage, profilesSearch, profileFilters, activeTab, isClient, hasPayrollView]);
  
  // Fetch payroll runs for Runs tab
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    console.log('[useEffect] Fetching payroll runs, activeTab:', activeTab, 'runsTabPage:', runsTabPage, 'runsTabSearch:', runsTabSearch);
    if (activeTab === 'runs') {
      fetchPayrollRuns();
    }
    if (activeTab === 'runs' || activeTab === 'dashboard') {
      fetchPayrollCountries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runsTabPage, runsTabSearch, activeTab, isClient, hasPayrollView]);
  
  // Fetch countries when Create Run modal opens
  useEffect(() => {
    if (showCreateRunModal && payrollCountries.length === 0) {
      fetchPayrollCountries();
    }
  }, [showCreateRunModal]);
  
  // Fetch payslips for Payslips tab
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    if (activeTab === 'payslips') {
      fetchPayslips();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payslipsPage, payslipsSearch, activeTab, isClient, hasPayrollView]);
  
  // Fetch reports for Reports tab
  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return;
    }
    if (activeTab === 'reports' && reportType) {
      fetchReport();
    }
  }, [reportType, reportFilters, activeTab, isClient, hasPayrollView]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Use different endpoints for admin vs client
      const [profilesRes, runsRes, summaryRes] = await Promise.all([
        isClient 
          ? getClientPayrollProfiles({ status: 'active', limit: 1 })
          : getPayrollProfiles({ status: 'active', limit: 1 }),
        isClient
          ? getClientPayrollRuns({ limit: 100 })
          : getPayrollRuns({ limit: 100 }),
        isClient
          ? getClientPayrollSummary()
          : getPayrollSummary({})
      ]);

      // Handle different response structures for admin vs client
      const allRuns = runsRes.data?.runs || runsRes.data?.data || (Array.isArray(runsRes.data) ? runsRes.data : []);
      const pendingCount = allRuns.filter(run => run.status === 'draft').length;

      // Handle profiles response structure - get total from API response
      const profilesData = profilesRes.data?.profiles || profilesRes.data?.data || (Array.isArray(profilesRes.data) ? profilesRes.data : []);
      const profilesTotal = profilesRes.data?.total || 0;

      // Handle summary response structure
      const summaryData = summaryRes.data || {};
      
      console.log('[DASHBOARD] Summary data:', summaryData);
      console.log('[DASHBOARD] Profiles total:', profilesTotal);
      console.log('[DASHBOARD] Profiles response:', profilesRes.data);
      
      // Use summary totalEmployees as primary source (most accurate), fallback to profiles total
      const totalEmployees = summaryData.totalEmployees !== undefined && summaryData.totalEmployees !== null 
        ? summaryData.totalEmployees 
        : (profilesTotal || 0);
      
      console.log('[DASHBOARD] Final totalEmployees:', totalEmployees);
      
      setStats({
        totalEmployees: totalEmployees,
        totalRuns: summaryData.totalRuns || runsRes.data?.total || allRuns.length,
        totalGross: summaryData.totalGross || 0,
        totalNet: summaryData.totalNet || 0,
        pendingApprovals: pendingCount
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Don't show error toast for admin - they might not have data yet
      if (isClient) {
        if (error.response?.status === 403) {
          toast.error('This endpoint is for clients only');
        } else {
          toast.error('Failed to load dashboard data');
        }
      }
      toast.error(error.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchPayrollRuns = async () => {
    try {
      // Use runs tab params when on runs tab, otherwise use dashboard params
      const isRunsTab = activeTab === 'runs';
      const page = isRunsTab ? runsTabPage : runsPage;
      const search = isRunsTab ? runsTabSearch : runsSearch;
      const limit = isRunsTab ? 50 : runsLimit; // Get more runs for runs tab
      
      const params = {
        page: page,
        limit: limit,
        ...(search && { search: search })
      };
      
      console.log('[fetchPayrollRuns] Fetching with params:', params, 'Active tab:', activeTab);
      
      const response = isClient 
        ? await getClientPayrollRuns(params)
        : await getPayrollRuns(params);
      console.log('[fetchPayrollRuns] API Response:', response);
      console.log('[fetchPayrollRuns] Response data:', response.data);
      
      // Handle different response structures
      let runsData = [];
      if (response.data) {
        if (Array.isArray(response.data)) {
          runsData = response.data;
        } else if (response.data.runs) {
          runsData = response.data.runs;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          runsData = response.data.data;
        }
      }
      
      console.log('[fetchPayrollRuns] Parsed runs data:', runsData, 'Count:', runsData.length);
      
      // Client-side sorting
      if (runsSort.field && runsData.length > 0) {
        runsData = [...runsData].sort((a, b) => {
          let aVal, bVal;
          
          if (runsSort.field === 'period') {
            aVal = `${a.periodYear}-${String(a.periodMonth).padStart(2, '0')}`;
            bVal = `${b.periodYear}-${String(b.periodMonth).padStart(2, '0')}`;
          } else {
            aVal = a[runsSort.field];
            bVal = b[runsSort.field];
          }
          
          if (runsSort.order === 'asc') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });
      }
      
      console.log('[fetchPayrollRuns] Setting runs state with:', runsData.length, 'items');
      setRuns(runsData);
      
      const total = response.data?.total || response.data?.count || runsData.length;
      console.log('[fetchPayrollRuns] Setting total:', total);
      setRunsTotal(total);
    } catch (error) {
      console.error('[fetchPayrollRuns] Error fetching payroll runs:', error);
      console.error('[fetchPayrollRuns] Error response:', error.response);
      // Only show error for clients
      if (isClient) {
        if (error.response?.status === 403) {
          toast.error('This endpoint is for clients only');
        } else {
          toast.error('Failed to load payroll runs', {
            position: 'top-right'
          });
        }
      }
      // Set empty state on error
      setRuns([]);
      setRunsTotal(0);
    }
  };

  const fetchCrewProfiles = async () => {
    try {
      // Remove status filter to show all crew members with payroll profiles
      const params = {
        page: crewPage,
        limit: crewLimit,
        // Don't filter by status - show all profiles
        ...(crewSearch && { search: crewSearch })
      };
      
      console.log('[CREW BREAKDOWN] Fetching crew profiles with params:', params);
      
      const response = isClient
        ? await getClientPayrollProfiles(params)
        : await getPayrollProfiles(params);
      
      console.log('[CREW BREAKDOWN] API Response:', response);
      console.log('[CREW BREAKDOWN] Response data:', response.data);
      
      // Handle different response structures
      let profilesData = [];
      if (response.data) {
        if (Array.isArray(response.data)) {
          profilesData = response.data;
        } else if (response.data.profiles && Array.isArray(response.data.profiles)) {
          profilesData = response.data.profiles;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          profilesData = response.data.data;
        }
      }
      
      console.log('[CREW BREAKDOWN] Parsed profiles data:', profilesData);
      console.log('[CREW BREAKDOWN] Profiles count:', profilesData.length);
      
      // Client-side sorting
      if (crewSort.field && profilesData.length > 0) {
        profilesData = [...profilesData].sort((a, b) => {
          let aVal, bVal;
          
          if (crewSort.field === 'crew.fullName') {
            aVal = a.crew?.fullName || '';
            bVal = b.crew?.fullName || '';
          } else if (crewSort.field === 'crew._id') {
            aVal = a.crew?._id || '';
            bVal = b.crew?._id || '';
          } else {
            aVal = a[crewSort.field];
            bVal = b[crewSort.field];
          }
          
          if (crewSort.order === 'asc') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });
      }
      
      setCrewProfiles(profilesData);
      setCrewTotal(response.data?.total ?? profilesData.length);
      
      console.log('[CREW BREAKDOWN] Set crew profiles:', profilesData.length, 'Total:', response.data?.total ?? profilesData.length);
    } catch (error) {
      console.error('[CREW BREAKDOWN] Error fetching crew profiles:', error);
      console.error('[CREW BREAKDOWN] Error response:', error.response?.data);
      // Only show error for clients
      if (isClient) {
        if (error.response?.status === 403) {
          toast.error('This endpoint is for clients only');
        } else {
          toast.error(error.response?.data?.message || 'Failed to load crew profiles');
        }
      }
      // Set empty array on error
      setCrewProfiles([]);
      setCrewTotal(0);
    }
  };

  const fetchChartData = async () => {
    try {
      const response = isClient
        ? await getClientPayrollRuns({ limit: 100 })
        : await getPayrollRuns({ limit: 100 });
      const allRuns = response.data.runs || [];
      
      // Group by quarter for last 4 quarters
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear();
      const currentMonth = currentDate.getMonth() + 1;
      
      const quarters = [];
      for (let i = 0; i < 4; i++) {
        const quarterMonth = currentMonth - (i * 3);
        let year = currentYear;
        let month = quarterMonth;
        
        if (month <= 0) {
          month += 12;
          year -= 1;
        }
        
        const quarter = Math.ceil(month / 3);
        const monthObj = MONTHS[month - 1];
        const endMonthObj = MONTHS[Math.min(month + 2, 12) - 1];
        const quarterLabel = `Q${quarter} (${monthObj?.label?.substring(0, 3)}-${endMonthObj?.label?.substring(0, 3)})`;
        
        // Calculate this year and last year totals based on filter
        let thisYearRuns = [];
        let lastYearRuns = [];
        
        if (chartFilter === 'all') {
          thisYearRuns = allRuns.filter(run => 
            run.periodYear === year && run.periodMonth >= month && run.periodMonth <= Math.min(month + 2, 12)
          );
          lastYearRuns = allRuns.filter(run => 
            run.periodYear === year - 1 && run.periodMonth >= month && run.periodMonth <= Math.min(month + 2, 12)
          );
        } else if (chartFilter === 'thisYear') {
          thisYearRuns = allRuns.filter(run => 
            run.periodYear === currentYear && run.periodMonth >= month && run.periodMonth <= Math.min(month + 2, 12)
          );
          lastYearRuns = [];
        } else if (chartFilter === 'lastYear') {
          thisYearRuns = [];
          lastYearRuns = allRuns.filter(run => 
            run.periodYear === currentYear - 1 && run.periodMonth >= month && run.periodMonth <= Math.min(month + 2, 12)
          );
        }
        
        const thisYearTotal = thisYearRuns.reduce((sum, run) => sum + (run.totalNet || 0), 0);
        const lastYearTotal = lastYearRuns.reduce((sum, run) => sum + (run.totalNet || 0), 0);
        const thisYearGross = thisYearRuns.reduce((sum, run) => sum + (run.totalGross || 0), 0);
        const lastYearGross = lastYearRuns.reduce((sum, run) => sum + (run.totalGross || 0), 0);
        
        quarters.unshift({
          name: quarterLabel,
          'This Year': Math.round(thisYearTotal / 1000),
          'Last Year': Math.round(lastYearTotal / 1000),
          'This Year Gross': Math.round(thisYearGross / 1000),
          'Last Year Gross': Math.round(lastYearGross / 1000)
        });
      }
      
      // Monthly Data (Last 6 months)
      const monthly = [];
      for (let i = 0; i < 6; i++) {
        let year = currentYear;
        let month = currentMonth - i;
        
        if (month <= 0) {
          month += 12;
          year -= 1;
        }
        
        const monthObj = MONTHS[month - 1];
        const monthLabel = `${monthObj?.label?.substring(0, 3)} ${year}`;
        
        let thisYearRuns = [];
        let lastYearRuns = [];
        
        if (chartFilter === 'all') {
          thisYearRuns = allRuns.filter(run => 
            run.periodYear === year && run.periodMonth === month
          );
          lastYearRuns = allRuns.filter(run => 
            run.periodYear === year - 1 && run.periodMonth === month
          );
        } else if (chartFilter === 'thisYear') {
          thisYearRuns = allRuns.filter(run => 
            run.periodYear === currentYear && run.periodMonth === month
          );
          lastYearRuns = [];
        } else if (chartFilter === 'lastYear') {
          thisYearRuns = [];
          lastYearRuns = allRuns.filter(run => 
            run.periodYear === currentYear - 1 && run.periodMonth === month
          );
        }
        
        const thisYearTotal = thisYearRuns.reduce((sum, run) => sum + (run.totalNet || 0), 0);
        const lastYearTotal = lastYearRuns.reduce((sum, run) => sum + (run.totalNet || 0), 0);
        const thisYearGross = thisYearRuns.reduce((sum, run) => sum + (run.totalGross || 0), 0);
        const lastYearGross = lastYearRuns.reduce((sum, run) => sum + (run.totalGross || 0), 0);
        
        monthly.unshift({
          name: monthLabel,
          'This Year': Math.round(thisYearTotal / 1000),
          'Last Year': Math.round(lastYearTotal / 1000),
          'This Year Gross': Math.round(thisYearGross / 1000),
          'Last Year Gross': Math.round(lastYearGross / 1000)
        });
      }
      
      setChartData(quarters);
      setMonthlyChartData(monthly);
    } catch (error) {
      console.error('Error fetching chart data:', error);
      setChartData([]);
      setMonthlyChartData([]);
    }
  };

  // Handle table sorting
  const handleRunsSort = (field) => {
    setRunsSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleCrewSort = (field) => {
    setCrewSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Handle actions
  const handleCalculate = async (id) => {
    try {
      await calculatePayrollRun(id);
      toast.success('Payroll calculated successfully', {
        position: 'top-right'
      });
      // Refresh data after a short delay to ensure backend has processed
      setTimeout(() => {
        fetchPayrollRuns();
        fetchDashboardData();
        if (activeTab === 'dashboard') {
          fetchChartData();
        }
        if (activeTab === 'payslips') {
          fetchPayslips();
        }
      }, 500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to calculate payroll', {
        position: 'top-right'
      });
    }
  };

  const handleApprove = async (id) => {
    if (!await appConfirm('Are you sure you want to approve this payroll run?')) {
      return;
    }
    try {
      await approvePayrollRun(id);
      toast.success('Payroll run approved successfully', {
        position: 'top-right'
      });
      // Refresh data after a short delay to ensure backend has processed
      setTimeout(() => {
        fetchPayrollRuns();
        fetchDashboardData();
        if (activeTab === 'dashboard') {
          fetchChartData();
        }
        if (activeTab === 'payslips') {
          fetchPayslips();
        }
      }, 500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to approve payroll run', {
        position: 'top-right'
      });
    }
  };

  const handleLock = async (id) => {
    if (!await appConfirm('Are you sure you want to lock this payroll run? This action cannot be undone.')) {
      return;
    }
    try {
      await lockPayrollRun(id);
      toast.success('Payroll run locked successfully', {
        position: 'top-right'
      });
      // Refresh data after a short delay to ensure backend has processed
      setTimeout(() => {
        fetchPayrollRuns();
        fetchDashboardData();
        if (activeTab === 'dashboard') {
          fetchChartData();
        }
        if (activeTab === 'payslips') {
          fetchPayslips();
        }
      }, 500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to lock payroll run', {
        position: 'top-right'
      });
    }
  };

  const handleExportWPS = async (id, periodMonth, periodYear) => {
    try {
      const response = await downloadWPS(id, 'csv');
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `wps_${periodMonth}_${periodYear}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('WPS file downloaded successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to export WPS file');
    }
  };

  // Download CSV/Excel functions
  const handleDownloadCSV = (data, filename) => {
    if (!data || data.length === 0) {
      toast.error('No data to export');
      return;
    }
    
    // Get headers from first object
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => {
        const value = row[header];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    toast.success('CSV file downloaded successfully');
  };

  const handleDownloadExcel = (data, filename) => {
    // For Excel, we'll use CSV format (can be opened in Excel)
    handleDownloadCSV(data, filename);
  };

  // Fetch functions for different tabs
  const fetchEmployeeProfiles = async () => {
    try {
      setProfilesLoading(true);
      const params = {
        page: profilesPage,
        limit: 20,
        ...(profilesSearch && { search: profilesSearch }),
        ...(profileFilters.status && { status: profileFilters.status }),
        ...(profileFilters.nationality && { nationality: profileFilters.nationality })
      };
      
      const response = isClient
        ? await getClientPayrollProfiles(params)
        : await getPayrollProfiles(params);
      setProfiles(response.data.profiles || []);
      setProfilesTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching employee profiles:', error);
      toast.error(error.response?.data?.message || 'Failed to load employee profiles');
      setProfiles([]);
      setProfilesTotal(0);
    } finally {
      setProfilesLoading(false);
    }
  };
  
  const fetchPayrollCountries = async () => {
    try {
      setLoadingCountries(true);
      const response = await getPayrollCountries();
      setPayrollCountries(response.data || []);
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
      toast.error('Failed to load payroll countries', {
        position: 'top-right'
      });
    } finally {
      setLoadingCountries(false);
    }
  };
  
  const fetchPayslips = async () => {
    try {
      setPayslipsLoading(true);
      const params = {
        page: payslipsPage,
        limit: 20,
        ...(payslipsSearch && { search: payslipsSearch })
      };
      const response = await getAllPayslips(params);
      setPayslips(response.data.payslips || []);
      setPayslipsTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching payslips:', error);
      toast.error('Failed to load payslips', {
        position: 'top-right'
      });
      setPayslips([]);
      setPayslipsTotal(0);
    } finally {
      setPayslipsLoading(false);
    }
  };
  
  const fetchReport = async () => {
    try {
      setLoading(true);
      let response;

      switch (reportType) {
        case 'summary':
          response = await getPayrollSummary(reportFilters);
          break;
        case 'gosi':
          response = await getGOSIReport(reportFilters);
          break;
        case 'eos':
          response = await getEOSProvisionReport(reportFilters);
          break;
        case 'netsalary':
          response = await getNetSalaryReport(reportFilters);
          break;
        default:
          return;
      }

      setReportData(response.data);
    } catch (error) {
      console.error('Error fetching report:', error);
      toast.error('Failed to load report');
    } finally {
      setLoading(false);
    }
  };
  
  // Get sort icon
  const getSortIcon = (field, currentSort) => {
    if (currentSort.field !== field) {
      return <ArrowUpDown className="h-4 w-4 text-gray-400" />;
    }
    return currentSort.order === 'asc' 
      ? <ArrowUp className="h-4 w-4 text-blue-600" />
      : <ArrowDown className="h-4 w-4 text-blue-600" />;
  };

  // Calculate progress percentage for KPI cards
  const getProgressPercentage = (value, max = 100) => {
    return Math.min((value / max) * 100, 100);
  };
  
  // Employee Profiles Handlers
  const handleCreateProfile = () => {
    setSelectedProfile(null);
    setShowProfileModal(true);
  };
  
  const handleEditProfile = (profile) => {
    setSelectedProfile(profile);
    setShowProfileModal(true);
  };
  
  const handleDeleteProfile = async (id) => {
    if (!await appConfirm('Are you sure you want to delete this profile?')) {
      return;
    }
    try {
      await deletePayrollProfile(id);
      toast.success('Profile deleted successfully', {
        position: 'top-right'
      });
      // Reset pagination and refresh data
      if (activeTab === 'profiles') {
        setProfilesPage(1);
      }
      // Refresh data after a short delay to ensure backend has processed
      setTimeout(() => {
        fetchEmployeeProfiles();
        fetchDashboardData();
      }, 500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete profile', {
        position: 'top-right'
      });
    }
  };
  
  const handleProfileSubmit = async (data) => {
    try {
      if (selectedProfile) {
        await updatePayrollProfile(selectedProfile._id, data);
        toast.success('Profile updated successfully', {
          position: 'top-right'
        });
      } else {
        await createClientPayrollProfile(data);
        toast.success('Profile created successfully', {
          position: 'top-right'
        });
      }
      setShowProfileModal(false);
      setSelectedProfile(null);
      // Reset pagination and refresh data
      if (activeTab === 'profiles') {
        setProfilesPage(1);
        setProfilesSearch('');
      }
      // Refresh data after a short delay to ensure backend has processed
      setTimeout(() => {
        fetchEmployeeProfiles();
        fetchDashboardData();
      }, 500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save profile', {
        position: 'top-right'
      });
    }
  };
  
  // Payroll Runs Handlers
  const handleCreateRun = async () => {
    if (!createRunFormData.payrollCountry) {
      toast.error('Please select a payroll country', {
        duration: 5000,
        position: 'top-right'
      });
      return;
    }
    try {
      await createPayrollRun({
        payrollCountry: createRunFormData.payrollCountry,
        periodMonth: typeof createRunFormData.periodMonth === 'number' ? createRunFormData.periodMonth : parseInt(createRunFormData.periodMonth),
        periodYear: parseInt(createRunFormData.periodYear),
        notes: createRunFormData.notes || ''
      });
      toast.success('Payroll run created successfully', {
        duration: 4000,
        position: 'top-right'
      });
      setShowCreateRunModal(false);
      setCreateRunFormData({
        payrollCountry: '',
        periodMonth: new Date().getMonth() + 1,
        periodYear: new Date().getFullYear(),
        notes: ''
      });
      
      // Reset pagination and search - this will trigger useEffect to refresh data
      if (activeTab === 'runs') {
        setRunsTabPage(1);
        setRunsTabSearch('');
      } else {
        setRunsPage(1);
        setRunsSearch('');
      }
      
      // Force immediate refresh with fresh data
      // Use a small delay to ensure backend has processed the creation
      setTimeout(async () => {
        try {
          console.log('[handleCreateRun] Refreshing data after creation, activeTab:', activeTab);
          const isRunsTab = activeTab === 'runs';
          const params = {
            page: 1,
            limit: isRunsTab ? 50 : runsLimit
          };
          
          console.log('[handleCreateRun] Fetching with params:', params);
          const response = isClient 
        ? await getClientPayrollRuns(params)
        : await getPayrollRuns(params);
          console.log('[handleCreateRun] API Response:', response);
          console.log('[handleCreateRun] Response data:', response.data);
          
          // Handle different response structures
          let runsData = [];
          if (response.data) {
            if (Array.isArray(response.data)) {
              runsData = response.data;
            } else if (response.data.runs) {
              runsData = response.data.runs;
            } else if (response.data.data && Array.isArray(response.data.data)) {
              runsData = response.data.data;
            }
          }
          
          console.log('[handleCreateRun] Parsed runs data:', runsData, 'Count:', runsData.length);
          
          // Client-side sorting
          if (runsSort.field && runsData.length > 0) {
            runsData = [...runsData].sort((a, b) => {
              let aVal, bVal;
              
              if (runsSort.field === 'period') {
                aVal = `${a.periodYear}-${String(a.periodMonth).padStart(2, '0')}`;
                bVal = `${b.periodYear}-${String(b.periodMonth).padStart(2, '0')}`;
              } else {
                aVal = a[runsSort.field];
                bVal = b[runsSort.field];
              }
              
              if (runsSort.order === 'asc') {
                return aVal > bVal ? 1 : -1;
              } else {
                return aVal < bVal ? 1 : -1;
              }
            });
          }
          
          console.log('[handleCreateRun] Setting runs state with:', runsData.length, 'items');
          // Update state directly
          setRuns(runsData);
          
          const total = response.data?.total || response.data?.count || runsData.length;
          console.log('[handleCreateRun] Setting total:', total);
          setRunsTotal(total);
          
          // Also refresh dashboard data
          fetchDashboardData();
        } catch (error) {
          console.error('[handleCreateRun] Error refreshing payroll runs:', error);
          console.error('[handleCreateRun] Error response:', error.response);
          toast.error('Failed to refresh payroll runs', {
            position: 'top-right'
          });
        }
      }, 1000);
    } catch (error) {
      console.error('Error creating payroll run:', error);
      
      // Check if payroll run already exists
      if (error.response?.data?.existingRunId) {
        const existingRunId = error.response.data.existingRunId;
        const errorMessage = error.response.data.error || error.response.data.message;
        
        toast.error(
          (t) => (
            <div className="flex flex-col gap-2">
              <div>{errorMessage}</div>
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  navigate(`/client/payroll/runs/${existingRunId}`);
                }}
                className="text-blue-600 hover:text-blue-800 underline text-sm font-semibold self-start"
              >
                Go to existing payroll run →
              </button>
            </div>
          ),
          {
            duration: 8000,
            position: 'top-right'
          }
        );
        return;
      }
      
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          (error.response?.data?.errors && Array.isArray(error.response.data.errors) 
                            ? error.response.data.errors.map(e => e.msg || e.message).join(', ')
                            : 'Failed to create payroll run');
      toast.error(errorMessage, {
        duration: 6000,
        position: 'top-right',
        style: {
          background: '#dc2626',
          color: '#fff',
          fontSize: '14px',
          padding: '16px',
          maxWidth: '500px'
        }
      });
    }
  };
  
  // Payslips Handlers
  const handleViewPayslip = async (id) => {
    try {
      const response = await getPayslip(id);
      setSelectedPayslip(response.data);
      setShowPayslipModal(true);
    } catch (error) {
      toast.error('Failed to load payslip details');
    }
  };
  
  const handleDownloadPayslip = async (id) => {
    try {
      const response = await downloadPayslip(id);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `payslip_${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Payslip downloaded successfully');
    } catch (error) {
      toast.error('Failed to download payslip');
    }
  };
  
  // Reports Handlers
  const handleExportReport = async () => {
    try {
      const response = await exportReport({
        type: reportType,
        ...reportFilters
      });
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `payroll_report_${reportType}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  if (loading) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <Loading />
      </PageLayout>
    );
  }

  if (isClient && !hasPayrollView) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-gray-500">You do not have permission to access payroll</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  // Prepare runs table data for export
  const runsExportData = runs.map(run => ({
    Period: `${MONTHS.find(m => m.value === run.periodMonth)?.label} ${run.periodYear}`,
    'Crew Count': run.totalEmployees || 0,
    'Gross Salary': formatCurrency(run.totalGross || 0),
    'Net Salary': formatCurrency(run.totalNet || 0),
    Status: run.status
  }));

  // Prepare crew export data
  const crewExportData = crewProfiles.map(profile => ({
    'Crew ID': profile.crew?._id?.substring(0, 8) || 'N/A',
    'Crew Name': profile.crew?.fullName || 'N/A',
    Rank: profile.crew?.rank || 'N/A',
    Nationality: profile.nationality || 'N/A',
    'Basic Salary': formatCurrency(profile.basicSalary || 0),
    'Net Salary': formatCurrency(profile.basicSalary || 0) // Approximate
  }));

  return (
    <PageLayout
      sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
      sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
      sidebarOpen={sidebarOpen}
    >
      <div className="space-y-6">
        {/* Header with Greeting */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {getGreeting()}, {user?.companyName || user?.name || 'User'}!
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Your payroll overview for your crew members is looking good!
            </p>
          </div>
          <div className="flex gap-2">
            {/* Show buttons for client users - they should have manage access by default if they can view */}
            {isClient && (hasPayrollManage || hasPayrollView) && (
              <>
            <Button
                  onClick={handleCreateProfile}
                  variant="ghost"
                  size="sm"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Crew Profile
                </Button>
                <Button
                  onClick={() => setShowCreateRunModal(true)}
              variant="primary"
                  size="sm"
            >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Run
            </Button>
              </>
          )}
          </div>
        </div>

        {/* Main Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              // Settings tab only for clients (admin uses country management separately)
              ...(isClient ? [
                { id: 'profiles', label: 'Employee Profiles', icon: Users },
                { id: 'salary-structures', label: 'Salary Structures', icon: Layers },
                { id: 'runs', label: 'Payroll Runs', icon: FileText },
                { id: 'payslips', label: 'Payslips', icon: Download },
                { id: 'reports', label: 'Reports', icon: TrendingUp },
                { id: 'settings', label: 'Payroll Settings', icon: Settings }
              ] : [])
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === 'settings') {
                      // Navigate to settings page (only for clients)
                      if (isClient) {
                        navigate('/client/payroll/settings');
                      } else {
                        // Admin should go to country management
                        navigate('/admin/payroll/countries');
                      }
                    } else if (tab.id === 'salary-structures') {
                      // Navigate to salary structures page
                      navigate(isClient ? '/client/payroll/salary-structures' : '/admin/payroll/salary-structures');
                    } else if (tab.id === 'dashboard') {
                      // Navigate to dashboard
                      navigate(isClient ? '/client/payroll' : '/admin/payroll');
                      setActiveTab('dashboard');
                    } else if (isClient) {
                      // Other tabs only for clients
                      setActiveTab(tab.id);
                    }
                  }}
                  className={`
                    flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm
                    ${isActive || (tab.id === 'settings' && location.pathname.includes('/settings')) || (tab.id === 'salary-structures' && location.pathname.includes('/salary-structures'))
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
        {activeTab === 'dashboard' && (
          <>
            {/* KPI Cards - 5 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* My Crew Members */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">My Crew Members</p>
                <Users className="h-5 w-5 text-blue-500" />
              </div>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEmployees}</p>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${getProgressPercentage(stats.totalEmployees, 100)}%` }}
                  ></div>
              </div>
                <p className="text-xs text-gray-500 mt-1">Active crew members</p>
              </div>
            </div>
          </Card>

          {/* Total Payroll Runs */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-600"></div>
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Payroll Runs</p>
                <FileText className="h-5 w-5 text-green-500" />
              </div>
                <p className="text-2xl font-bold text-gray-900">{stats.totalRuns}</p>
              <div className="mt-2">
                <Badge variant="success" size="sm">All Time</Badge>
              </div>
            </div>
          </Card>

          {/* Total Gross */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Gross</p>
                <TrendingUp className="h-5 w-5 text-purple-500" />
              </div>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalGross)}</p>
              <p className="text-xs text-gray-500 mt-1">Current month</p>
            </div>
          </Card>

          {/* Total Net */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600"></div>
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Net</p>
                <DollarSign className="h-5 w-5 text-orange-500" />
              </div>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalNet)}</p>
              <p className="text-xs text-gray-500 mt-1">Current month</p>
              </div>
          </Card>

          {/* Pending Approvals */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600"></div>
            <div className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Pending Approvals</p>
                <Calendar className="h-5 w-5 text-yellow-500" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingApprovals}</p>
              <div className="mt-2">
                <Badge variant={stats.pendingApprovals > 0 ? 'warning' : 'success'} size="sm">
                  {stats.pendingApprovals > 0 ? 'Action Required' : 'All Clear'}
                </Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid - Two Columns */}
        <style>{`
          .payroll-runs-scrollbar::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          .payroll-runs-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 4px;
          }
          .payroll-runs-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
          }
          .payroll-runs-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }
        `}</style>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Payroll Runs Table */}
          <div className="lg:col-span-2">
            <Card className="h-full flex flex-col" padding={false}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3 px-4 pt-4">
                <h2 className="text-lg font-semibold text-gray-900">My Payroll Runs</h2>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownloadCSV(runsExportData, 'payroll_runs')}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownloadExcel(runsExportData, 'payroll_runs')}
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Excel
                  </Button>
                </div>
              </div>

              {/* Search */}
              <div className="mb-3 px-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by period, status..."
                    value={runsSearch}
                    onChange={(e) => setRunsSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mb-3 px-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span>Draft</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>Approved</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                  <span>Locked</span>
                </div>
              </div>

              {/* Table with Scrollbar */}
              <div 
                className="overflow-x-auto overflow-y-auto flex-1 payroll-runs-scrollbar" 
                style={{ 
                  maxHeight: '300px',
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#cbd5e1 #f1f5f9',
                  margin: 0,
                  padding: 0
                }}
              >
                <table className="w-full border-collapse" style={{ margin: 0, borderSpacing: 0 }}>
                  <thead className="bg-blue-50">
                    <tr>
                      <th 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                        onClick={() => handleRunsSort('period')}
                      >
                        <div className="flex items-center gap-2">
                          Period
                          {getSortIcon('period', runsSort)}
                    </div>
                      </th>
                      <th 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                        onClick={() => handleRunsSort('totalEmployees')}
                      >
                        <div className="flex items-center gap-2">
                          Crew Count
                          {getSortIcon('totalEmployees', runsSort)}
                  </div>
                      </th>
                      <th 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                        onClick={() => handleRunsSort('totalGross')}
                      >
                        <div className="flex items-center gap-2">
                          Gross
                          {getSortIcon('totalGross', runsSort)}
                    </div>
                      </th>
                      <th 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                        onClick={() => handleRunsSort('totalNet')}
                      >
                        <div className="flex items-center gap-2">
                          Net
                          {getSortIcon('totalNet', runsSort)}
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {runs.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                          No payroll runs found
                        </td>
                      </tr>
                    ) : (
                      runs.map((run) => (
                        <tr key={run._id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {MONTHS.find(m => m.value === run.periodMonth)?.label} {run.periodYear}
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {run.totalEmployees || 0}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(run.totalGross || 0)}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                            {formatCurrency(run.totalNet || 0)}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                    <Badge variant={getStatusBadgeVariant(run.status)}>
                      {run.status}
                    </Badge>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate(`/client/payroll/runs/${run._id}`)}
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              {hasPayrollManage && run.status === 'draft' && (
                                <>
                                  {run.totalEmployees === 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleCalculate(run._id)}
                                      title="Calculate"
                                    >
                                      <Calculator className="h-4 w-4" />
                                    </Button>
                                  )}
                                  {run.totalEmployees > 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleApprove(run._id)}
                                      title="Approve"
                                    >
                                      <CheckCircle className="h-4 w-4 text-green-500" />
                                    </Button>
                                  )}
                                </>
                              )}
                              {hasPayrollManage && run.status === 'approved' && (
                                <>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleExportWPS(run._id, run.periodMonth, run.periodYear)}
                                    title="Export WPS"
                                  >
                                    <Download className="h-4 w-4 text-blue-500" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleLock(run._id)}
                                    title="Lock"
                                  >
                                    <Lock className="h-4 w-4 text-red-500" />
                                  </Button>
                                </>
                              )}
                  </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
                </div>

              {/* Pagination */}
              {runsTotal > runsLimit && (
                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    Showing {(runsPage - 1) * runsLimit + 1} to {Math.min(runsPage * runsLimit, runsTotal)} of {runsTotal}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setRunsPage(prev => Math.max(1, prev - 1))}
                      disabled={runsPage === 1}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setRunsPage(prev => prev + 1)}
                      disabled={runsPage * runsLimit >= runsTotal}
                    >
                      Next
                    </Button>
                  </div>
            </div>
          )}
        </Card>
          </div>

          {/* Right Column - Comparison Chart */}
          <div className="lg:col-span-1">
            <Card className="h-full flex flex-col">
              <div className="flex flex-col gap-3 mb-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">Payroll Comparison</h2>
                </div>
                
                {/* Controls */}
                <div className="flex flex-wrap gap-2">
                  <Dropdown
                    value={chartFilter}
                    onChange={setChartFilter}
                    options={[
                      { label: 'All Crew', value: 'all' },
                      { label: 'This Year', value: 'thisYear' },
                      { label: 'Last Year', value: 'lastYear' }
                    ]}
                  />
                  <div className="flex gap-1 border rounded-lg p-1">
                    <Button
                      variant={chartView === 'quarterly' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setChartView('quarterly')}
                      className="text-xs"
                    >
                      Quarterly
                    </Button>
                    <Button
                      variant={chartView === 'monthly' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setChartView('monthly')}
                      className="text-xs"
                    >
                      Monthly
                    </Button>
                  </div>
                  <div className="flex gap-1 border rounded-lg p-1">
                    <Button
                      variant={chartType === 'bar' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setChartType('bar')}
                      className="text-xs"
                      title="Bar Chart"
                    >
                      <BarChart3 className="h-3 w-3" />
                    </Button>
                    <Button
                      variant={chartType === 'line' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setChartType('line')}
                      className="text-xs"
                      title="Line Chart"
                    >
                      <TrendingUp className="h-3 w-3" />
                    </Button>
                    <Button
                      variant={chartType === 'composed' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setChartType('composed')}
                      className="text-xs"
                      title="Composed Chart"
                    >
                      <BarChart3 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-3 mb-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span>This Year Net</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <span>Last Year Net</span>
                </div>
                {chartType === 'composed' && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span>This Year Gross</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                      <span>Last Year Gross</span>
                    </div>
                  </>
                )}
              </div>

              {/* Chart */}
              <div className="flex-1" style={{ minHeight: '300px', height: '300px' }}>
                {(() => {
                  const data = chartView === 'quarterly' ? chartData : monthlyChartData;
                  
                  if (!data || data.length === 0) {
                    return (
                      <div className="flex items-center justify-center h-full text-gray-500">
                        <div className="text-center">
                          <p className="text-sm">No chart data available</p>
                          <p className="text-xs mt-1">Payroll runs will appear here</p>
                        </div>
                      </div>
                    );
                  }

                  const CustomTooltip = ({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                          <p className="font-semibold mb-2">{label}</p>
                          {payload.map((entry, index) => {
                            // Ensure value is a number, not an object
                            const value = typeof entry.value === 'number' ? entry.value : (entry.value?.value || 0);
                            return (
                              <p key={index} style={{ color: entry.color }} className="text-sm">
                                {entry.name}: <span className="font-semibold">{value}k SAR</span>
                              </p>
                            );
                          })}
                        </div>
                      );
                    }
                    return null;
                  };

                  if (chartType === 'bar') {
                    return (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis 
                            dataKey="name" 
                            tick={{ fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            label={{ value: 'Amount (k SAR)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                          <Bar dataKey="This Year" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="Last Year" fill="#9ca3af" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    );
                  } else if (chartType === 'line') {
                    return (
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis 
                            dataKey="name" 
                            tick={{ fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            label={{ value: 'Amount (k SAR)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                          <Line 
                            type="monotone" 
                            dataKey="This Year" 
                            stroke="#3b82f6" 
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="Last Year" 
                            stroke="#9ca3af" 
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    );
                  } else if (chartType === 'composed') {
                    return (
                      <ResponsiveContainer width="100%" height={300}>
                        <ComposedChart data={data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis 
                            dataKey="name" 
                            tick={{ fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            label={{ value: 'Amount (k SAR)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                          <Bar dataKey="This Year Gross" fill="#10b981" radius={[4, 4, 0, 0]} opacity={0.6} />
                          <Bar dataKey="Last Year Gross" fill="#fb923c" radius={[4, 4, 0, 0]} opacity={0.6} />
                          <Line 
                            type="monotone" 
                            dataKey="This Year" 
                            stroke="#3b82f6" 
                            strokeWidth={3}
                            dot={{ r: 5 }}
                            activeDot={{ r: 7 }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="Last Year" 
                            stroke="#6b7280" 
                            strokeWidth={3}
                            dot={{ r: 5 }}
                            activeDot={{ r: 7 }}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    );
                  }
                })()}
              </div>
              
              {/* Info Text */}
              <div className="mt-2 pt-2 border-t">
                <p className="text-xs text-gray-500 text-center">
                  {chartView === 'quarterly' ? 'Showing last 4 quarters' : 'Showing last 6 months'} • 
                  {chartType === 'composed' ? ' Bars: Gross Salary, Lines: Net Salary' : ' Net Salary comparison'}
                </p>
              </div>
          </Card>
          </div>
        </div>

        {/* Bottom Section - Crew Payroll Breakdown */}
        <Card>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <h2 className="text-lg font-semibold text-gray-900">My Crew Payroll Breakdown</h2>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDownloadCSV(crewExportData, 'crew_payroll')}
              >
                <Download className="h-4 w-4 mr-2" />
                CSV
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDownloadExcel(crewExportData, 'crew_payroll')}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Excel
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by crew name, ID, rank..."
                value={crewSearch}
                onChange={(e) => setCrewSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <span>Basic Salary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-400"></div>
              <span>Allowances</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>GOSI</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span>Net</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-50">
                <tr>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                    onClick={() => handleCrewSort('crew._id')}
                  >
                    <div className="flex items-center gap-2">
                      Crew ID
                      {getSortIcon('crew._id', crewSort)}
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                    onClick={() => handleCrewSort('crew.fullName')}
                  >
                    <div className="flex items-center gap-2">
                      Crew Name
                      {getSortIcon('crew.fullName', crewSort)}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Nationality
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100"
                    onClick={() => handleCrewSort('basicSalary')}
                  >
                    <div className="flex items-center gap-2">
                      Net Salary
                      {getSortIcon('basicSalary', crewSort)}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Payroll
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {crewProfiles.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                      No crew members found
                    </td>
                  </tr>
                ) : (
                  crewProfiles.map((profile) => (
                    <tr key={profile._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-sm font-mono text-gray-900">
                          {profile.crew?._id?.substring(0, 8) || 'N/A'}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {profile.crew?.fullName || 'N/A'}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                        {profile.crew?.rank || 'N/A'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                        {profile.nationality || 'N/A'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {formatCurrency(profile.basicSalary || 0)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={profile.status === 'active' ? 'success' : 'default'}>
                          {profile.status || 'N/A'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(`/client/payroll/profiles`)}
                        >
                          $ Profile
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {crewTotal > crewLimit && (
            <div className="flex justify-between items-center mt-4 pt-4 border-t">
              <div className="text-sm text-gray-600">
                Showing {(crewPage - 1) * crewLimit + 1} to {Math.min(crewPage * crewLimit, crewTotal)} of {crewTotal}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCrewPage(prev => Math.max(1, prev - 1))}
                  disabled={crewPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCrewPage(prev => prev + 1)}
                  disabled={crewPage * crewLimit >= crewTotal}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </Card>
          </>
        )}

        {/* Employee Profiles Tab */}
        {activeTab === 'profiles' && (
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">My Payroll</h2>
              {hasPayrollManage && (
                <Button onClick={handleCreateProfile} variant="primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Profile
                </Button>
              )}
            </div>

            {/* Sub-tabs Navigation */}
            <div className="border-b border-gray-200 mb-4">
              <nav className="flex space-x-8" aria-label="Sub Tabs">
                {[
                  { id: 'performance', label: 'Performance' },
                  { id: 'goals', label: 'Goals' },
                  { id: 'reports', label: 'Reports' },
                  { id: 'feedbacks', label: 'Feedbacks' }
                ].map((tab) => {
                  const isActive = profilesSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setProfilesSubTab(tab.id)}
                      className={`
                        py-2 px-1 border-b-2 font-medium text-sm
                        ${isActive
                          ? 'border-blue-600 text-blue-600 bg-blue-50'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }
                      `}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Performance Sub-tab */}
            {profilesSubTab === 'performance' && (
              <>
                {/* Score Legend */}
                <div className="flex flex-wrap gap-4 mb-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span>Perfect score</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span>Good score</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span>Average score</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>Bad score</span>
                  </div>
                </div>

                {/* Performance Table */}
                {profilesLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <Loading />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-blue-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase cursor-pointer hover:bg-blue-100">
                            <div className="flex items-center gap-2">
                              Team Members
                              <ArrowUpDown className="h-4 w-4 text-gray-400" />
                            </div>
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase cursor-pointer hover:bg-blue-100">
                            <div className="flex items-center gap-2">
                              Score
                              <ArrowUpDown className="h-4 w-4 text-gray-400" />
                            </div>
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase cursor-pointer hover:bg-blue-100">
                            <div className="flex items-center gap-2">
                              This month
                              <ArrowUpDown className="h-4 w-4 text-gray-400" />
                            </div>
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase cursor-pointer hover:bg-blue-100">
                            <div className="flex items-center gap-2">
                              Last month
                              <ArrowUpDown className="h-4 w-4 text-gray-400" />
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {profiles.length === 0 ? (
                          <tr>
                            <td colSpan="4" className="px-4 py-8 text-center text-gray-500">No employees found</td>
                          </tr>
                        ) : (
                          profiles.map((profile) => {
                            // Calculate performance scores (mock data for now - can be replaced with real data)
                            const currentMonthScore = Math.floor(Math.random() * 30) + 70; // 70-100%
                            const lastMonthScore = Math.floor(Math.random() * 30) + 70; // 70-100%
                            const totalScore = 240;
                            const currentScore = Math.floor((currentMonthScore / 100) * totalScore);
                            
                            // Determine score color
                            const getScoreColorClass = (score) => {
                              if (score >= 90) return 'bg-green-500';
                              if (score >= 80) return 'bg-blue-500';
                              if (score >= 70) return 'bg-yellow-500';
                              return 'bg-red-500';
                            };
                            
                            const currentColorClass = getScoreColorClass(currentMonthScore);
                            const lastColorClass = getScoreColorClass(lastMonthScore);
                            
                            return (
                              <tr key={profile._id} className="hover:bg-gray-50">
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                                      {profile.crew?.fullName?.charAt(0) || 'N'}
                                    </div>
              <div>
                                      <div className="font-medium text-gray-900">{profile.crew?.fullName || 'N/A'}</div>
                                      <div className="text-sm text-gray-500">
                                        {profile.crew?.rank || 'Employee'} - {profile.crew?._id?.substring(0, 8) || 'N/A'}
              </div>
            </div>
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="font-medium text-gray-900">{currentScore} / {totalScore}</div>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${currentColorClass}`}></div>
                                    <span className="font-medium">{currentMonthScore.toFixed(2)}%</span>
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${lastColorClass}`}></div>
                                    <span className="font-medium">{lastMonthScore.toFixed(2)}%</span>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Pagination */}
                {profilesTotal > 20 && (
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <div className="text-sm text-gray-600">
                      Showing {(profilesPage - 1) * 20 + 1} to {Math.min(profilesPage * 20, profilesTotal)} of {profilesTotal}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setProfilesPage(prev => Math.max(1, prev - 1))}
                        disabled={profilesPage === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setProfilesPage(prev => prev + 1)}
                        disabled={profilesPage * 20 >= profilesTotal}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Goals Sub-tab */}
            {profilesSubTab === 'goals' && (
              <div className="text-center py-12 text-gray-500">
                <p>Goals feature coming soon...</p>
              </div>
            )}

            {/* Reports Sub-tab */}
            {profilesSubTab === 'reports' && (
              <div className="text-center py-12 text-gray-500">
                <p>Reports feature coming soon...</p>
              </div>
            )}

            {/* Feedbacks Sub-tab */}
            {profilesSubTab === 'feedbacks' && (
              <div className="text-center py-12 text-gray-500">
                <p>Feedbacks feature coming soon...</p>
              </div>
            )}
          </Card>
        )}

        {/* Payroll Runs Tab */}
        {activeTab === 'runs' && (() => {
          // Client-side filtering for runs tab
          console.log('[Runs Tab Render] Current runs state:', runs, 'Count:', runs.length);
          console.log('[Runs Tab Render] Search term:', runsTabSearch);
          
          const filteredRuns = runs.filter(run => {
            if (!runsTabSearch) return true;
            const searchLower = runsTabSearch.toLowerCase();
            const period = `${MONTHS.find(m => m.value === run.periodMonth)?.label || run.periodMonth} ${run.periodYear}`.toLowerCase();
            const status = (run.status || '').toLowerCase();
            return period.includes(searchLower) || status.includes(searchLower);
          });
          
          console.log('[Runs Tab Render] Filtered runs:', filteredRuns, 'Count:', filteredRuns.length);

          return (
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Payroll Runs</h2>
                {hasPayrollManage && (
                  <Button onClick={() => setShowCreateRunModal(true)} variant="primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Run
                  </Button>
                )}
              </div>

              {/* Search */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by period, status..."
                    value={runsTabSearch}
                    onChange={(e) => setRunsTabSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Table - Reuse runs data */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Period</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Employees</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Total Net</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredRuns.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="px-4 py-8 text-center text-gray-500">No payroll runs found</td>
                      </tr>
                    ) : (
                      filteredRuns.map((run) => (
                      <tr key={run._id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          {MONTHS.find(m => m.value === run.periodMonth)?.label} {run.periodYear}
                        </td>
                        <td className="px-4 py-3">{run.totalEmployees || 0}</td>
                        <td className="px-4 py-3 font-semibold">{formatCurrency(run.totalNet || 0)}</td>
                        <td className="px-4 py-3">
                          <Badge variant={getStatusBadgeVariant(run.status)}>{run.status}</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => navigate(`/client/payroll/runs/${run._id}`)} title="View Details">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {/* Calculate/Recalculate button - Show for draft AND approved (but not locked) */}
                            {hasPayrollManage && (run.status === 'draft' || run.status === 'approved') && (
                              <Button variant="ghost" size="sm" onClick={() => handleCalculate(run._id)} title={run.status === 'draft' ? 'Calculate' : 'Recalculate'}>
                                <Calculator className="h-4 w-4" />
                              </Button>
                            )}
                            {hasPayrollManage && run.status === 'draft' && run.totalEmployees > 0 && (
                              <Button variant="ghost" size="sm" onClick={() => handleApprove(run._id)} title="Approve">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              </Button>
                            )}
                            {hasPayrollManage && run.status === 'approved' && (
                              <>
                                <Button variant="ghost" size="sm" onClick={() => handleExportWPS(run._id, run.periodMonth, run.periodYear)} title="Export WPS">
                                  <Download className="h-4 w-4 text-blue-500" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleLock(run._id)} title="Lock">
                                  <Lock className="h-4 w-4 text-red-500" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
          );
        })()}

        {/* Payslips Tab */}
        {activeTab === 'payslips' && (
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Payslips</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Employee</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Period</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Net Salary</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Generated</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {payslips.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-gray-500">No payslips found</td>
                    </tr>
                  ) : (
                    payslips.map((payslip) => (
                      <tr key={payslip._id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">
                            {payslip.employeeProfile?.crew?.fullName || 'N/A'}
                          </div>
                          <div className="text-sm text-gray-500">
                            {payslip.employeeProfile?.crew?.email || 'N/A'}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {payslip.payrollRunEmployee?.payrollRun 
                            ? `${payslip.payrollRunEmployee.payrollRun.periodMonth}/${payslip.payrollRunEmployee.payrollRun.periodYear}`
                            : 'N/A'}
                        </td>
                        <td className="px-4 py-3 font-semibold">
                          {formatCurrency(payslip.payrollRunEmployee?.netSalary || 0)}
                        </td>
                        <td className="px-4 py-3">{formatDate(payslip.generatedAt)}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewPayslip(payslip._id)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDownloadPayslip(payslip._id)}>
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {payslipsTotal > 20 && (
              <div className="flex justify-between items-center mt-4 pt-4 border-t">
                <div className="text-sm text-gray-600">
                  Showing {(payslipsPage - 1) * 20 + 1} to {Math.min(payslipsPage * 20, payslipsTotal)} of {payslipsTotal}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPayslipsPage(prev => Math.max(1, prev - 1))}
                    disabled={payslipsPage === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPayslipsPage(prev => prev + 1)}
                    disabled={payslipsPage * 20 >= payslipsTotal}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Payroll Reports</h2>
              <Button onClick={handleExportReport} variant="primary">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                <Dropdown
                  value={reportType}
                  onChange={setReportType}
                  options={[
                    { label: 'Summary', value: 'summary' },
                    { label: 'GOSI Report', value: 'gosi' },
                    { label: 'EOS Provision', value: 'eos' },
                    { label: 'Net Salary', value: 'netsalary' }
                  ]}
                />
                </div>
              </div>

            {loading ? (
              <Loading />
            ) : reportData && (
              <div className="space-y-4">
                {reportType === 'summary' && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card>
                      <p className="text-sm text-gray-600">Total Runs</p>
                      <p className="text-2xl font-bold">{reportData.totalRuns || 0}</p>
            </Card>
                    <Card>
                      <p className="text-sm text-gray-600">Total Employees</p>
                      <p className="text-2xl font-bold">{reportData.totalEmployees || 0}</p>
                    </Card>
                    <Card>
                      <p className="text-sm text-gray-600">Total Gross</p>
                      <p className="text-2xl font-bold">{formatCurrency(reportData.totalGross || 0)}</p>
                    </Card>
                    <Card>
                      <p className="text-sm text-gray-600">Total Net</p>
                      <p className="text-2xl font-bold">{formatCurrency(reportData.totalNet || 0)}</p>
                    </Card>
                  </div>
                )}
                {reportType === 'gosi' && Array.isArray(reportData) && (
                  <div className="space-y-2">
                    {reportData.map((item, index) => (
                      <div key={index} className="flex justify-between p-2 border-b">
                        <span>{item.period}</span>
                        <span>{formatCurrency(item.totalGosi)}</span>
        </div>
                    ))}
                  </div>
                )}
                {reportType === 'eos' && Array.isArray(reportData) && (
                  <div className="space-y-2">
                    {reportData.map((item, index) => (
                      <div key={index} className="flex justify-between p-2 border-b">
                        <span>{item.employee?.crew?.fullName || 'Unknown'}</span>
                        <span>{formatCurrency(item.totalBalance || 0)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {reportType === 'netsalary' && Array.isArray(reportData) && (
                  <div className="space-y-2">
                    {reportData.map((item, index) => (
                      <div key={index} className="flex justify-between p-2 border-b">
                        <span>{item.employee?.crew?.fullName || item.employee?.fullName || item.employeeName || 'Unknown'}</span>
                        <span>{formatCurrency(item.netSalary || 0)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Card>
        )}

        {/* Modals */}
        {/* Profile Modal */}
        <Modal
          isOpen={showProfileModal}
          title={selectedProfile ? 'Edit Profile' : 'Create Profile'}
          onClose={() => {
            setShowProfileModal(false);
            setSelectedProfile(null);
          }}
        >
          <EmployeeProfileForm
            profile={selectedProfile}
            onSubmit={handleProfileSubmit}
            onCancel={() => {
              setShowProfileModal(false);
              setSelectedProfile(null);
            }}
          />
        </Modal>

        {/* Create Run Modal */}
        {showCreateRunModal && (
          <Modal
            isOpen={showCreateRunModal}
            title="Create Payroll Run"
            onClose={() => {
              setShowCreateRunModal(false);
              setCreateRunFormData({
                payrollCountry: '',
                periodMonth: new Date().getMonth() + 1,
                periodYear: new Date().getFullYear(),
                notes: ''
              });
            }}
          >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payroll Country *</label>
              {loadingCountries ? (
                <div className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm">
                  Loading countries...
                </div>
              ) : (
                <Dropdown
                  value={createRunFormData.payrollCountry || ''}
                  onChange={(value) => setCreateRunFormData({ ...createRunFormData, payrollCountry: value || '' })}
                  options={[
                    { label: 'Select Payroll Country', value: '' },
                    ...(payrollCountries.map(country => ({
                      label: `${country.name} (${country.code})`,
                      value: country._id || country.id || ''
                    })))
                  ]}
                  placeholder="Select Payroll Country"
                  required
                />
              )}
              {payrollCountries.length === 0 && !loadingCountries && (
                <p className="text-xs text-red-500 mt-1">No payroll countries found. Please contact administrator.</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Month *</label>
                <Dropdown
                  value={String(createRunFormData.periodMonth || '')}
                  onChange={(value) => setCreateRunFormData({ ...createRunFormData, periodMonth: value ? parseInt(value) : new Date().getMonth() + 1 })}
                  options={MONTHS.map(m => ({ label: m.label, value: String(m.value) }))}
                  placeholder="Select Month"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year *</label>
                <Input
                  type="number"
                  value={createRunFormData.periodYear}
                  onChange={(e) => setCreateRunFormData({ ...createRunFormData, periodYear: parseInt(e.target.value) })}
                  min="2000"
                  max="2100"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={createRunFormData.notes}
                onChange={(e) => setCreateRunFormData({ ...createRunFormData, notes: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowCreateRunModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleCreateRun}>
                Create
              </Button>
            </div>
          </div>
          </Modal>
        )}

        {/* Payslip Details Modal */}
        <Modal
          isOpen={showPayslipModal}
          title="Payslip Details"
          onClose={() => {
            setShowPayslipModal(false);
            setSelectedPayslip(null);
          }}
        >
          {selectedPayslip && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
                  <p className="text-gray-900">{selectedPayslip.employeeProfile?.crew?.fullName || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
                  <p className="text-gray-900">
                    {selectedPayslip.payrollRunEmployee?.payrollRun 
                      ? `${selectedPayslip.payrollRunEmployee.payrollRun.periodMonth}/${selectedPayslip.payrollRunEmployee.payrollRun.periodYear}`
                      : 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Basic Salary</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.basicSalary || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.grossSalary || 0)}
                  </p>
                </div>
                {selectedPayslip.payrollRunEmployee?.waitingDays && selectedPayslip.payrollRunEmployee.waitingDays.days > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Waiting Days</label>
                    <div className="text-gray-900">
                      <div className="font-medium">{selectedPayslip.payrollRunEmployee.waitingDays.days} days</div>
                      <div className="text-sm text-gray-600">
                        {selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'full_basic' ? 'Full Basic' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'partial_basic' ? 'Partial Basic (%)' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'fixed_daily_rate' ? 'Fixed Daily Rate' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'unpaid' ? 'Unpaid (Count Days, Pay Zero)' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode}
                      </div>
                      <div className={`font-medium ${selectedPayslip.payrollRunEmployee.waitingDays.amount > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                        {formatCurrency(selectedPayslip.payrollRunEmployee.waitingDays.amount || 0)}
                      </div>
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GOSI Employee</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.gosiEmployee || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Deductions</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.totalDeductions || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Net Salary</label>
                  <p className="text-gray-900 font-semibold">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.netSalary || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Generated At</label>
                  <p className="text-gray-900">{formatDate(selectedPayslip.generatedAt)}</p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button
                  variant="primary"
                  onClick={() => handleDownloadPayslip(selectedPayslip._id)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </PageLayout>
  );
};

export default PayrollDashboard;
