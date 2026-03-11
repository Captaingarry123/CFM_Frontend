import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, Input } from '../components/common';

import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  AlertTriangle, 
  TrendingUp,
  FileText,
  Building,
  MessageSquare,
  LogOut,
  Ship,
  X,
  Settings,
  User,
  Shield,
  Home,
  Menu,
  Bell,
  Search,
  Filter,
  Download,
  Printer,
  Tag,
  Eye,
  Edit,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Calendar,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const AdminDashboardContent = () => {
  const { user, userType, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reminders, setReminders] = useState([]);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [reminderForm, setReminderForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  });
  const lineChartData = [
    { name: 'Monday', thisWeek: 0.8, lastWeek: 0.6 },
    { name: 'Tuesday', thisWeek: 0.9, lastWeek: 0.7 },
    { name: 'Wednesday', thisWeek: 0.7, lastWeek: 0.8 },
    { name: 'Thursday', thisWeek: 0.9, lastWeek: 0.5 },
    { name: 'Friday', thisWeek: 1.0, lastWeek: 0.9 },
    { name: 'Saturday', thisWeek: 0.6, lastWeek: 0.4 },
    { name: 'Sunday', thisWeek: 0.5, lastWeek: 0.3 }
  ];
  const [activeTab, setActiveTab] = useState('overview');
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  
  // Screening data states
  const [screeningData, setScreeningData] = useState({
    recentSubmissions: [],
    statusDistribution: {},
    countryDistribution: {},
    monthlyTrends: []
  });
  const [screeningLoading, setScreeningLoading] = useState(false);

  useEffect(() => {
    if (user) {
      console.log('User authenticated:', user);
      console.log('User type:', userType);
      fetchDashboardData();
      fetchReminders();
    } else {
      console.log('No user authenticated');
    }
  }, [user]); // Remove userType from dependencies to prevent infinite loop

  useEffect(() => {
    if (activeTab === 'screening') {
      fetchScreeningData();
    }
  }, [activeTab]);

  // Handle URL parameters for tabs
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tab = urlParams.get('tab');
    console.log('URL changed, tab parameter:', tab);
    if (tab && ['overview', 'recent-crew', 'urgent-crew', 'screening', 'reminders', 'pending-requests'].includes(tab)) {
      console.log('Setting active tab to:', tab);
      setActiveTab(tab);
    } else if (!tab) {
      console.log('No tab parameter, setting to overview');
      setActiveTab('overview');
    }
  }, [location.search]);



  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      console.log('Dashboard data received:', response.data);
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      if (error.response?.status === 401) {
        console.error('Authentication failed - please login again');
        // Don't redirect automatically, let the user handle it
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchScreeningData = async () => {
    try {
      setScreeningLoading(true);
      const response = await api.get('/admin/screening-analytics');
      setScreeningData(response.data);
    } catch (error) {
      console.error('Error fetching screening data:', error);
    } finally {
      setScreeningLoading(false);
    }
  };

  const fetchReminders = async () => {
    try {
      const response = await api.get('/admin/reminders?status=pending');
      setReminders(response.data);
    } catch (error) {
      console.error('Error fetching reminders:', error);
      if (error.response?.status === 401) {
        console.error('Authentication failed - please login again');
      }
    }
  };

  const handleCreateReminder = async () => {
    try {
      await api.post('/admin/reminders', reminderForm);
      setShowReminderModal(false);
      setReminderForm({ title: '', description: '', dueDate: '', priority: 'medium' });
      fetchReminders();
    } catch (error) {
      console.error('Error creating reminder:', error);
    }
  };

  const handleCompleteReminder = async (reminderId) => {
    try {
      await api.patch(`/admin/reminders/${reminderId}/status`, { status: 'completed' });
      fetchReminders();
    } catch (error) {
      console.error('Error completing reminder:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleRefreshData = () => {
    console.log('Refreshing dashboard data...');
    fetchDashboardData();
    fetchReminders();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = dashboardData?.crewStats || {};
  const recentCrew = dashboardData?.recentCrew || [];
  const pendingRequests = dashboardData?.pendingRequests || [];
  // Filter urgent crew (next 7 days) from actual data
  const urgentCrew = dashboardData?.urgentCrew || [];
  
  console.log('Extracted data:', {
    stats,
    recentCrew,
    pendingRequests,
    urgentCrew,
    reminders
  });

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img 
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">CFM Group Admin</h1>
        </div>
      }
    >
        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
          <button
            onClick={() => navigate('/admin/crew')}
            className="group w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-2xl"
            tabIndex={0}
          >
            <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-blue-50/40 to-blue-100/70 shadow-sm ring-1 ring-blue-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-blue-200/40 blur-2xl transition-transform duration-300 group-hover:scale-125" />
              <div className="relative flex h-full items-center justify-between">
                <div className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-blue-100">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="ml-2.5">
                    <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Total Crew</p>
                    <p className="text-xl font-bold leading-tight text-slate-900">{stats.total || 0}</p>
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-full bg-blue-600/10 px-2 py-1 text-[11px] font-semibold text-blue-700">Profiles</span>
              </div>
            </Card>
          </button>

          <button
            onClick={() => navigate('/admin/crew?status=pending')}
            className="group w-full text-left focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 rounded-2xl"
            tabIndex={0}
          >
            <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-yellow-50/40 to-amber-100/80 shadow-sm ring-1 ring-yellow-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-yellow-200/40 blur-2xl transition-transform duration-300 group-hover:scale-125" />
              <div className="relative flex h-full items-center justify-between">
                <div className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-yellow-100">
                    <Clock className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-sm font-semibold leading-tight text-slate-700 whitespace-nowrap">Pending Review</p>
                    <p className="text-xl font-bold leading-tight text-slate-900">{stats.pending || 0}</p>
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-full bg-yellow-600/10 px-1.5 py-1 text-[10px] font-semibold text-yellow-700">Review</span>
              </div>
            </Card>
          </button>

          <button
            onClick={() => navigate('/admin/crew?status=approved')}
            className="group w-full text-left focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-2xl"
            tabIndex={0}
          >
            <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-emerald-50/40 to-green-100/80 shadow-sm ring-1 ring-green-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-green-200/40 blur-2xl transition-transform duration-300 group-hover:scale-125" />
              <div className="relative flex h-full items-center justify-between">
                <div className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-green-100">
                    <UserCheck className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="ml-2.5">
                    <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Approved</p>
                    <p className="text-xl font-bold leading-tight text-slate-900">{stats.approved || 0}</p>
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-full bg-green-600/10 px-2 py-1 text-[11px] font-semibold text-green-700">Ready</span>
              </div>
            </Card>
          </button>

          <button
            onClick={() => navigate('/admin/crew?filter=missingDocs')}
            className="group w-full text-left focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-2xl"
            tabIndex={0}
          >
            <Card className="relative h-[92px] overflow-hidden border-0 bg-gradient-to-br from-white via-rose-50/40 to-red-100/80 shadow-sm ring-1 ring-red-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full bg-red-200/40 blur-2xl transition-transform duration-300 group-hover:scale-125" />
              <div className="relative flex h-full items-center justify-between">
                <div className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-red-100">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-sm font-semibold leading-tight text-slate-700 whitespace-nowrap">Missing Docs</p>
                    <p className="text-xl font-bold leading-tight text-slate-900">{stats.missingDocs || 0}</p>
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-full bg-red-600/10 px-1.5 py-1 text-[10px] font-semibold text-red-700">Alert</span>
              </div>
            </Card>
          </button>
        </div>

            {/* Quick Actions */}
            <Card className="mb-4 overflow-hidden border-0 bg-gradient-to-br from-slate-50 via-white to-primary-50/40 shadow-sm ring-1 ring-slate-200/70">
              <div className="relative">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-primary-100/70 blur-3xl" />
                <div className="relative mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Quick Actions</h3>
                    <p className="text-xs text-slate-500">Jump into the most used admin tools.</p>
                  </div>
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">Admin shortcuts</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button
                  onClick={() => navigate('/admin/crew')}
                  className="group flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-primary-50/60 hover:shadow-lg hover:shadow-primary-100/60"
                >
                  <div className="flex items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary-200">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="text-left ml-3">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-primary-700">Manage Crew</p>
                      <p className="text-xs text-slate-500">View and manage crew profiles</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors group-hover:bg-primary-100 group-hover:text-primary-700">Open</span>
                </button>

                <button
                  onClick={() => navigate('/admin/clients')}
                  className="group flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-primary-50/60 hover:shadow-lg hover:shadow-primary-100/60"
                >
                  <div className="flex items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 transition-colors group-hover:bg-sky-200">
                      <Building className="h-5 w-5" />
                    </div>
                    <div className="text-left ml-3">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-primary-700">Manage Clients</p>
                      <p className="text-xs text-slate-500">View and manage client accounts</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors group-hover:bg-primary-100 group-hover:text-primary-700">Open</span>
                </button>

                <button
                  onClick={() => navigate('/admin/requests')}
                  className="group flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-primary-50/60 hover:shadow-lg hover:shadow-primary-100/60"
                >
                  <div className="flex items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition-colors group-hover:bg-indigo-200">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div className="text-left ml-3">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-primary-700">Client Requests</p>
                      <p className="text-xs text-slate-500">Review and respond to requests</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors group-hover:bg-primary-100 group-hover:text-primary-700">Open</span>
                </button>
              </div>
            </Card>
          </>
        )}

        {activeTab === 'recent-crew' && (
          <Card title="Recent Crew Submissions" padding={false}>
            <div className="p-3">
              {recentCrew.length > 0 ? (
                <div className="max-h-64 overflow-y-auto space-y-2 pr-2 border border-gray-100 rounded-lg p-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {recentCrew.map((crew, index) => (
                    <div key={index} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{crew.fullName}</p>
                        <p className="text-xs text-gray-600">{crew.rank} • {crew.nationality}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          crew.status === 'approved' ? 'bg-green-100 text-green-800' :
                          crew.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          crew.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {crew.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(crew.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4">
                  <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm mb-1">No recent submissions</p>
                  <p className="text-gray-400 text-xs">Crew members will appear here once they submit their applications</p>
                </div>
              )}
            </div>
            <div className="px-4 py-2 border-t border-gray-200">
              <button
                onClick={() => navigate('/admin/crew')}
                className="text-primary-600 hover:text-primary-500 text-sm font-medium"
              >
                View all crew →
              </button>
            </div>
          </Card>
        )}

        {/* Urgent Crew Section - Always Visible */}
        {/* <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              Urgent Crew (Next 7 Days)
            </h3>
          </div>
          <div className="p-6">
            {urgentCrew.length > 0 ? (
              <div className="max-h-96 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                {urgentCrew.map((crew, index) => {
                  const daysUntilAvailable = Math.ceil((new Date(crew.availabilityDate) - new Date()) / (1000 * 60 * 60 * 24));
                  return (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200 shadow-sm hover:shadow-md transition-all duration-200">
                      <div className="flex items-center flex-1">
                        <div className="mr-3">
                          <div className="text-xs font-medium text-gray-600">
                            ID: {crew.crewId || (crew._id ? crew._id.toString().substring(18, 24).toUpperCase() : 'N/A')}
                          </div>
                        </div>
                        <div className="ml-4 flex-1">
                          <p className="font-semibold text-gray-900 text-lg">{crew.fullName}</p>
                          <p className="text-sm text-gray-600 font-medium">{crew.rank} • {crew.nationality}</p>
                          <p className="text-xs text-red-600 font-medium">
                            Available: {new Date(crew.availabilityDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 flex-shrink-0">
                        {crew.priority && (
                          <span className="px-3 py-1 text-xs rounded-full bg-red-200 text-red-800 font-bold border border-red-300">
                            Priority
                          </span>
                        )}
                        <div className="text-right">
                          <span className="text-lg font-bold text-red-600">
                            {daysUntilAvailable} days
                          </span>
                          <p className="text-xs text-red-500">remaining</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-2">No urgent crew availableaaaaaaaaaa</p>
                <p className="text-gray-400 text-sm">Crew members available within the next 7 days will appear here</p>
              </div>
            )}
          </div>
          <div className="px-6 py-4 border-t border-gray-200">
            <button
              onClick={() => navigate('/admin/crew')}
              className="text-primary-600 hover:text-primary-500 font-medium"
            >
              View all crew →
            </button>
          </div>
        </div> */}

        {activeTab === 'reminders' && (
          <Card padding={false}>
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Internal Reminders</h3>
              <button
                onClick={() => setShowReminderModal(true)}
                className="text-primary-600 hover:text-primary-500 text-sm font-medium"
              >
                + Add Reminder
              </button>
            </div>
            <div className="p-6">
              {reminders.length > 0 ? (
                <div className="max-h-96 overflow-y-auto space-y-4 pr-2 border border-gray-100 rounded-lg p-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {reminders.map((reminder) => (
                    <div key={reminder._id} className={`p-3 rounded-lg border ${
                      reminder.priority === 'urgent' ? 'border-red-200 bg-red-50' :
                      reminder.priority === 'high' ? 'border-orange-200 bg-orange-50' :
                      'border-gray-200 bg-gray-50'
                    }`}>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{reminder.title}</p>
                          <p className="text-xs text-gray-600 mt-1">{reminder.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Due: {new Date(reminder.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleCompleteReminder(reminder._id)}
                          className="ml-2 text-green-600 hover:text-green-800 text-xs"
                        >
                          ✓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-2">No pending reminders</p>
                  <p className="text-gray-400 text-sm">Create reminders to track important tasks and deadlines</p>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => navigate('/admin/reminders')}
                className="text-primary-600 hover:text-primary-500 font-medium"
              >
                View all reminders →
              </button>
            </div>
          </Card>
        )}

        {activeTab === 'client-requests' && (
          <Card padding={false}>
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Pending Client Requests</h3>
            </div>
            <div className="p-6">
              {pendingRequests.length > 0 ? (
                <div className="max-h-96 overflow-y-auto space-y-4 pr-2 border border-gray-100 rounded-lg p-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {pendingRequests.map((request, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{request.crew.fullName}</p>
                        <p className="text-sm text-gray-600">
                          {request.client.companyName} • {request.requestType}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                          {request.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(request.requestedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-2">No pending requests</p>
                  <p className="text-gray-400 text-sm">Client requests will appear here once they are submitted</p>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => navigate('/admin/requests')}
                className="text-primary-600 hover:text-primary-500 font-medium"
              >
                View all requests →
              </button>
            </div>
          </Card>
        )}

        {activeTab === 'urgent-crew' && (
          <Card padding={false}>
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                Urgent Crew (Next 7 Days)
              </h3>
            </div>
            <div className="p-6">
              {urgentCrew.length > 0 ? (
                <div 
                  className="max-h-96 overflow-y-auto space-y-3 pr-2"
                  style={{
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                  }}
                >
                  <style>{`
                    div[class*="max-h-96"]::-webkit-scrollbar {
                      display: none;
                      width: 0;
                      height: 0;
                    }
                  `}</style>
                  {urgentCrew.map((crew, index) => {
                    const daysUntilAvailable = Math.ceil((new Date(crew.availabilityDate) - new Date()) / (1000 * 60 * 60 * 24));
                    return (
                      <div key={index} className="flex items-center justify-between p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200 shadow-sm hover:shadow-md transition-all duration-200">
                        <div className="flex items-center flex-1">
                          <div className="mr-3">
                            <div className="text-xs font-medium text-gray-600">
                              ID: {crew.crewId || (crew._id ? crew._id.toString().substring(18, 24).toUpperCase() : 'N/A')}
                            </div>
                          </div>
                          <div className="ml-4 flex-1">
                            <p className="font-semibold text-gray-900 text-lg">{crew.fullName}</p>
                            <p className="text-sm text-gray-600 font-medium">{crew.rank} • {crew.nationality}</p>
                            <p className="text-xs text-red-600 font-medium">
                              Available: {new Date(crew.availabilityDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 flex-shrink-0">
                          {crew.priority && (
                            <span className="px-3 py-1 text-xs rounded-full bg-red-200 text-red-800 font-bold border border-red-300">
                              Priority
                            </span>
                          )}
                          <div className="text-right">
                            <span className="text-lg font-bold text-red-600">
                              {daysUntilAvailable} days
                            </span>
                            <p className="text-xs text-red-500">remaining</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-2">No urgent crew available</p>
                  <p className="text-gray-400 text-sm">Crew members available within the next 7 days will appear here</p>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => navigate('/admin/crew')}
                className="text-primary-600 hover:text-primary-500 font-medium"
              >
                View all crew →
              </button>
            </div>
          </Card>
        )}

        {activeTab === 'screening' && (
          <div className="space-y-6">
            {/* Screening Overview Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1 bg-blue-100 rounded-lg">
                    <FileText className="h-3 w-3 text-blue-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-xs font-medium text-gray-600">Total Screenings</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {Object.values(screeningData.statusDistribution || {}).reduce((sum, count) => sum + count, 0)}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1 bg-green-100 rounded-lg">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-xs font-medium text-gray-600">Approved</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {screeningData.statusDistribution?.approved || 0}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1 bg-yellow-100 rounded-lg">
                    <Clock className="h-3 w-3 text-yellow-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-xs font-medium text-gray-600">Pending</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {screeningData.statusDistribution?.pending || 0}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-1 bg-red-100 rounded-lg">
                    <AlertCircle className="h-3 w-3 text-red-600" />
                  </div>
                  <div className="ml-2">
                    <p className="text-xs font-medium text-gray-600">Rejected</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {screeningData.statusDistribution?.rejected || 0}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* System Overview Section */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h5 className="text-lg font-semibold text-gray-900 mb-4 text-center sm:text-left">System Overview</h5>
              {screeningLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
                  {/* Donut Chart */}
                  <div className="w-full lg:w-1/2 flex justify-center">
                    <div className="relative w-full h-80 flex items-center justify-center max-w-sm">
                      <svg className="w-full h-full max-w-sm transform -rotate-90" viewBox="0 0 100 100">
                        {(() => {
                          // Sample data for the donut chart

                          const systemData = [
                            { label: 'Approved', value: 45, color: '#10B981' },
                            { label: 'Pending', value: 25, color: '#F59E0B' },
                            { label: 'Rejected', value: 15, color: '#EF4444' },
                            { label: 'Missing Docs', value: 10, color: '#8B5CF6' },
                            { label: 'Priority', value: 5, color: '#000000' }
                          ];
                          
                          let cumulativePercentage = 0;
                          
                          return systemData.map(({ label, value, color }) => {
                            const percentage = value;
                            const startAngle = (cumulativePercentage / 100) * 360;
                            const endAngle = ((cumulativePercentage + percentage) / 100) * 360;
                            
                            const radius = 35;
                            const innerRadius = 20;
                            const centerX = 50;
                            const centerY = 50;
                            
                            const startAngleRad = (startAngle * Math.PI) / 180;
                            const endAngleRad = (endAngle * Math.PI) / 180;
                            
                            // Outer arc
                            const x1 = centerX + radius * Math.cos(startAngleRad);
                            const y1 = centerY + radius * Math.sin(startAngleRad);
                            const x2 = centerX + radius * Math.cos(endAngleRad);
                            const y2 = centerY + radius * Math.sin(endAngleRad);
                            
                            // Inner arc
                            const x3 = centerX + innerRadius * Math.cos(endAngleRad);
                            const y3 = centerY + innerRadius * Math.sin(endAngleRad);
                            const x4 = centerX + innerRadius * Math.cos(startAngleRad);
                            const y4 = centerY + innerRadius * Math.sin(startAngleRad);
                            
                            const largeArcFlag = percentage > 50 ? 1 : 0;
                            
                            const pathData = [
                              `M ${x1} ${y1}`,
                              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                              `L ${x3} ${y3}`,
                              `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
                              'Z'
                            ].join(' ');
                            
                            cumulativePercentage += percentage;
                            
                            return (
                              <path
                                key={label}
                                d={pathData}
                                fill={color}
                                stroke="white"
                                strokeWidth="1"
                              />
                            );
                          });
                        })()}
                      </svg>
                      
                      {/* Center Text */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-lg font-bold text-gray-900">100</div>
                          <div className="text-xs text-gray-500">Total</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="w-full lg:w-1/2">
                    <div className="space-y-3">
                      {[
                        { label: 'Approved', value: 45, color: '#10B981' },
                        { label: 'Pending', value: 25, color: '#F59E0B' },
                        { label: 'Rejected', value: 15, color: '#EF4444' },
                        { label: 'Missing Docs', value: 10, color: '#8B5CF6' },
                        { label: 'Priority', value: 5, color: '#000000' }
                      ].map(({ label, value, color }) => (
                        <div key={label} className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-3" 
                            style={{ backgroundColor: color }}
                          ></div>
                          <span className="text-sm font-medium text-gray-700">{label}</span>
                          <span className="ml-auto text-sm font-semibold text-gray-900">{value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

           

            {/* Weekly Crew Registration Comparison Section */}
            {/* <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h5 className="text-lg font-semibold text-gray-900 mb-4">Weekly Crew Registration Comparison</h5>
              {screeningLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
              ) : (
                <div className="h-80">
                  <div className="w-full h-full">
                    <svg className="w-full h-full" viewBox="0 0 800 200">
                      <defs>
                        <pattern id="grid" width="80" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 80 0 L 0 0 0 20" fill="none" stroke="#f3f4f6" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      
                      {[0, 0.25, 0.5, 0.75, 1].map((value, index) => (
                        <text
                          key={index}
                          x="20"
                          y={180 - (value * 160)}
                          className="text-xs fill-gray-500"
                        >
                          {value}
                        </text>
                      ))}
                      
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                        <text
                          key={index}
                          x={120 + (index * 80)}
                          y="195"
                          className="text-xs fill-gray-500"
                        >
                          {day}
                        </text>
                      ))}
                      
                      <polyline
                        points="120,40 200,20 280,60 360,30 440,10 520,80 600,100"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="3"
                      />
                      
                      <polyline
                        points="120,80 200,60 280,50 360,100 440,30 520,120 600,140"
                        fill="none"
                        stroke="#8B5CF6"
                        strokeWidth="3"
                      />
                      
                      {[
                        { x: 120, y: 40 },
                        { x: 200, y: 20 },
                        { x: 280, y: 60 },
                        { x: 360, y: 30 },
                        { x: 440, y: 10 },
                        { x: 520, y: 80 },
                        { x: 600, y: 100 }
                      ].map((point, index) => (
                        <circle
                          key={`this-week-crew-${index}`}
                          cx={point.x}
                          cy={point.y}
                          r="4"
                          fill="#10B981"
                        />
                      ))}
                      
                      {[
                        { x: 120, y: 80 },
                        { x: 200, y: 60 },
                        { x: 280, y: 50 },
                        { x: 360, y: 100 },
                        { x: 440, y: 30 },
                        { x: 520, y: 120 },
                        { x: 600, y: 140 }
                      ].map((point, index) => (
                        <circle
                          key={`last-week-crew-${index}`}
                          cx={point.x}
                          cy={point.y}
                          r="4"
                          fill="#8B5CF6"
                        />
                      ))}
                    </svg>
                  </div>
                  
                  <div className="flex justify-center space-x-6 mt-4">
                    <div className="flex items-center">
                      <div className="w-4 h-0.5 bg-green-500 mr-2"></div>
                      <span className="text-sm text-gray-600">This Week Crew Registrations</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-0.5 bg-purple-500 mr-2"></div>
                      <span className="text-sm text-gray-600">Last Week Crew Registrations</span>
                    </div>
                  </div>
                </div>
              )}
            </div> */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h5 className="text-lg font-semibold text-gray-900 mb-4 text-center sm:text-left">Weekly Crew Registration Comparison</h5>
                    <div className="h-80 flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={lineChartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis domain={[0, 1]} />
                          <Tooltip />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="thisWeek" 
                            stroke="#10B981" 
                            strokeWidth={3}
                            name="This Week Payments"
                            dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="lastWeek" 
                            stroke="#8B5CF6" 
                            strokeWidth={3}
                            name="Last Week Payments"
                            dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
 {/* Screening Status Distribution Section */}
 <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h5 className="text-lg font-semibold text-gray-900 mb-4 text-center sm:text-left">Screening Status Distribution</h5>
              {screeningLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center">
                  {/* Pie Chart Visualization */}
                  <div className="flex items-center justify-center mb-6 w-full">
                    <div className="relative w-48 h-48">
                      {/* Pie Chart Circle */}
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {(() => {
                          const statusData = Object.entries(screeningData.statusDistribution || {});
                          const total = statusData.reduce((sum, [, count]) => sum + count, 0);
                          let cumulativePercentage = 0;
                          
                          const statusColors = {
                            'approved': '#10B981',    // Green
                            'pending': '#F59E0B',     // Yellow
                            'rejected': '#EF4444',   // Red
                            'under_review': '#3B82F6', // Blue
                            'on_hold': '#8B5CF6'      // Purple
                          };
                          
                          return statusData.map(([status, count]) => {
                            const percentage = (count / total) * 100;
                            const startAngle = (cumulativePercentage / 100) * 360;
                            const endAngle = ((cumulativePercentage + percentage) / 100) * 360;
                            
                            const radius = 40;
                            const centerX = 50;
                            const centerY = 50;
                            
                            const startAngleRad = (startAngle * Math.PI) / 180;
                            const endAngleRad = (endAngle * Math.PI) / 180;
                            
                            const x1 = centerX + radius * Math.cos(startAngleRad);
                            const y1 = centerY + radius * Math.sin(startAngleRad);
                            const x2 = centerX + radius * Math.cos(endAngleRad);
                            const y2 = centerY + radius * Math.sin(endAngleRad);
                            
                            const largeArcFlag = percentage > 50 ? 1 : 0;
                            
                            const pathData = [
                              `M ${centerX} ${centerY}`,
                              `L ${x1} ${y1}`,
                              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                              'Z'
                            ].join(' ');
                            
                            cumulativePercentage += percentage;
                            
                            return (
                              <path
                                key={status}
                                d={pathData}
                                fill={statusColors[status] || '#6B7280'}
                                stroke="white"
                                strokeWidth="0.5"
                              />
                            );
                          });
                        })()}
                      </svg>
                      
                      {/* Center Text */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-lg font-bold text-gray-900">
                            {Object.values(screeningData.statusDistribution || {}).reduce((sum, count) => sum + count, 0)}
                          </div>
                          <div className="text-xs text-gray-500">Total</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {Object.entries(screeningData.statusDistribution || {}).map(([status, count]) => {
                      const statusColors = {
                        'approved': '#10B981',    // Green
                        'pending': '#F59E0B',     // Yellow
                        'rejected': '#EF4444',   // Red
                        'under_review': '#3B82F6', // Blue
                        'on_hold': '#8B5CF6'      // Purple
                      };
                      const total = Object.values(screeningData.statusDistribution || {}).reduce((sum, count) => sum + count, 0);
                      const percentage = ((count / total) * 100).toFixed(1);
                      
                      return (
                        <div key={status} className="flex items-center justify-between text-sm">
                          <div className="flex items-center">
                            <div 
                              className="w-3 h-3 rounded-full mr-2" 
                              style={{ backgroundColor: statusColors[status] || '#6B7280' }}
                            ></div>
                            <span className="capitalize text-gray-600">{status.replace('_', ' ')}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-gray-900">{count}</span>
                            <span className="text-gray-500 text-xs">({percentage}%)</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      {/* Reminder Modal - Using EditModal */}
      <EditModal
        isOpen={showReminderModal}
        onClose={() => {
          setShowReminderModal(false);
          setReminderForm({ title: '', description: '', dueDate: '', priority: 'medium' });
        }}
        onSave={handleCreateReminder}
        title="Add Internal Reminder"
        size="md"
        saveLabel="Create Reminder"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={reminderForm.title}
              onChange={(e) => setReminderForm(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter reminder title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={reminderForm.description}
              onChange={(e) => setReminderForm(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              rows="3"
              placeholder="Enter reminder description"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
            <input
              type="datetime-local"
              value={reminderForm.dueDate}
              onChange={(e) => setReminderForm(prev => ({ ...prev, dueDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <Dropdown
              value={reminderForm.priority}
              onChange={(value) => setReminderForm(prev => ({ ...prev, priority: value }))}
              placeholder="Select priority"
              options={[
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' },
                { label: 'Urgent', value: 'urgent' }
              ]}
              className="w-full"
            />
          </div>
        </div>
      </EditModal>
    </PageLayout>
  );
};

const AdminDashboard = () => {
  return <AdminDashboardContent />;
};

export default AdminDashboard;
  