import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import { 
  Ship, 
  LogOut, 
  Users,
  Heart,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  Calendar,
  TrendingUp,
  Activity
} from 'lucide-react';
// Common Components
import { Loading, Card, Badge, Table, Button } from '../components/common';

const ClientDashboardContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [dashboardData, setDashboardData] = useState({
    availableCrewCount: 0,
    shortlistedCount: 0,
    requestsCount: 0,
    approvedRequestsCount: 0,
    recentRequests: []
  });
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      console.log('[CLIENT DASHBOARD] Fetching dashboard data...');
      
      // Add timeout to prevent hanging
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 10000)
      );
      
      const response = await Promise.race([
        api.get('/client/dashboard'),
        timeoutPromise
      ]);
      
      console.log('[CLIENT DASHBOARD] Dashboard API response:', response.data);
      
      // Ensure all required fields are present
      setDashboardData({
        availableCrewCount: response.data?.availableCrewCount || 0,
        shortlistedCount: response.data?.shortlistedCount || 0,
        requestsCount: response.data?.requestsCount || 0,
        approvedRequestsCount: response.data?.approvedRequestsCount || 0,
        recentRequests: response.data?.recentRequests || []
      });
    } catch (error) {
      console.error('[CLIENT DASHBOARD] Error fetching dashboard data:', error);
      console.error('[CLIENT DASHBOARD] Error details:', error.response?.data);
      
      // Set default values on error
      setDashboardData({
        availableCrewCount: 0,
        shortlistedCount: 0,
        requestsCount: 0,
        approvedRequestsCount: 0,
        recentRequests: []
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge variant
  const getStatusVariant = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      case 'completed': return 'info';
      default: return 'default';
    }
  };

  // Table columns for Recent Requests
  const recentRequestsColumns = [
    {
      key: 'crew',
      label: 'Crew Member',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="text-sm font-medium text-gray-900">{row.crew?.fullName || 'N/A'}</p>
          <p className="text-xs text-gray-600">{row.crew?.rank || ''} • {row.requestType || ''}</p>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <Badge variant={getStatusVariant(value)} size="sm">
          {value || 'N/A'}
        </Badge>
      )
    },
    {
      key: 'requestedAt',
      label: 'Date',
      sortable: true,
      render: (value) => (
        <span className="text-xs text-gray-500">{formatDate(value)}</span>
      )
    }
  ];

  if (loading) {
    return <Loading message="Loading dashboard..." fullScreen size="lg" />;
  }

  return (
    <PageLayout
      sidebarComponent={ClientSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        notifications
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img 
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Client Dashboard</h1>
        </div>
      }
    >
            {/* Welcome Section - Using Card Component */}
            <div className="mb-3">
              <Card className="p-3" shadow={true}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-gray-900 mb-0.5">
                      Welcome back, {user?.contactPerson}! 👋
                    </h2>
                    <p className="text-gray-600 text-xs">
                      Here's an overview of your crew management activities.
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
              <button
                onClick={() => navigate('/client/portal')}
                className="w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                tabIndex={0}
              >
                <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="flex items-center">
                    <div className="p-1 bg-blue-100 rounded-lg">
                      <Users className="h-3 w-3 text-blue-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Available Crew</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {dashboardData.availableCrewCount || 0}
                      </p>
                    </div>
                  </div>
                </Card>
              </button>

              <button
                onClick={() => navigate('/client/portal?tab=shortlisted')}
                className="w-full text-left focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
                tabIndex={0}
              >
                <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="flex items-center">
                    <div className="p-1 bg-pink-100 rounded-lg">
                      <Heart className="h-3 w-3 text-pink-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Shortlisted</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {dashboardData.shortlistedCount || 0}
                      </p>
                    </div>
                  </div>
                </Card>
              </button>

              <button
                onClick={() => navigate('/client/requests')}
                className="w-full text-left focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                tabIndex={0}
              >
                <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="flex items-center">
                    <div className="p-1 bg-green-100 rounded-lg">
                      <MessageSquare className="h-3 w-3 text-green-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Total Requests</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {dashboardData.requestsCount || 0}
                      </p>
                    </div>
                  </div>
                </Card>
              </button>

              <button
                onClick={() => navigate('/client/requests?status=approved')}
                className="w-full text-left focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                tabIndex={0}
              >
                <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="flex items-center">
                    <div className="p-1 bg-purple-100 rounded-lg">
                      <CheckCircle className="h-3 w-3 text-purple-600" />
                    </div>
                    <div className="ml-2">
                      <p className="text-xs font-medium text-gray-600">Approved</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {dashboardData.approvedRequestsCount || 0}
                      </p>
                    </div>
                  </div>
                </Card>
              </button>
            </div>

            {/* Quick Actions - Using Card Component */}
            <Card title="Quick Actions" className="mb-3" padding={true}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  onClick={() => navigate('/client/portal')}
                  className="flex items-center p-2.5 border border-gray-200 rounded-lg hover:bg-primary-50 hover:border-primary-300 transition-all duration-200 group"
                >
                  <div className="p-1.5 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                    <Users className="h-4 w-4 text-primary-600" />
                  </div>
                  <div className="text-left ml-2.5">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-primary-700">Browse Available Crew</p>
                    <p className="text-xs text-gray-600">Find qualified crew members</p>
                  </div>
                </button>

                <button
                  onClick={() => navigate('/client/portal')}
                  className="flex items-center p-2.5 border border-gray-200 rounded-lg hover:bg-primary-50 hover:border-primary-300 transition-all duration-200 group"
                >
                  <div className="p-1.5 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                    <Heart className="h-4 w-4 text-primary-600" />
                  </div>
                  <div className="text-left ml-2.5">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-primary-700">View Shortlisted Crew</p>
                    <p className="text-xs text-gray-600">Your saved crew members</p>
                  </div>
                </button>
              </div>
            </Card>

            {/* Recent Requests - Using Table Component */}
            <Card title="Recent Requests" className="overflow-hidden">
              {dashboardData.recentRequests && dashboardData.recentRequests.length > 0 ? (
                <div className="max-h-64 overflow-y-auto">
                  <Table
                    columns={recentRequestsColumns}
                    data={dashboardData.recentRequests}
                    onRowClick={(row) => {
                      // Navigate to requests page with filter
                      navigate(`/client/requests?requestId=${row._id}`);
                    }}
                    className="border-0"
                  />
                </div>
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">No requests yet</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Start browsing crew to make your first request
                  </p>
                </div>
              )}
            </Card>
    </PageLayout>
  );
};

const ClientDashboard = () => {
  return <ClientDashboardContent />;
};

export default ClientDashboard;