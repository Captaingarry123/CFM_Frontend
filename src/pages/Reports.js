import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, Input } from '../components/common';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Users, 
  FileText, 
  Download,
  Calendar,
  MapPin,
  Ship,
  CheckCircle,
  AlertTriangle,
  Clock,
  Filter,
  X,
  Anchor,
  Waves,
  Compass,
  Zap,
  ChevronDown
} from 'lucide-react';

const ReportsContent = () => {
  const { user, userType, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    console.log('useEffect triggered for period:', selectedPeriod);
    fetchAnalyticsData();
  }, [selectedPeriod]);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      console.log('Fetching analytics data for period:', selectedPeriod);
      console.log('User authenticated:', !!user);
      console.log('User type:', userType);
      const response = await api.get(`/admin/analytics/overview?period=${selectedPeriod}`);
      console.log('Analytics response:', response.data);
      setAnalyticsData(response.data);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      console.error('Error details:', error.response?.data);
      console.error('Error status:', error.response?.status);
    } finally {
      setLoading(false);
    }
  };


  const handleExportReport = async (format = 'csv') => {
    try {
      const response = await api.get(`/admin/export/crew?format=${format}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `crew-report-${selectedPeriod}.${format === 'excel' ? 'xlsx' : 'csv'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting report:', error);
    }
  };

  const formatNumber = (num) => {
    return num ? num.toLocaleString() : '0';
  };

  const getPeriodLabel = (period) => {
    const labels = {
      '7d': 'Last 7 Days',
      '30d': 'Last 30 Days',
      '90d': 'Last 90 Days',
      '1y': 'Last Year'
    };
    return labels[period] || 'Last 30 Days';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reports...</p>
        </div>
      </div>
    );
  }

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
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        </div>
      }
      className="page-layout-stable"
    >
            {/* Tab Navigation */}
            <div className="mb-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'overview'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('crew')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'crew'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Crew Analytics
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'documents'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Document Status
                </button>
              </nav>
                
                {/* Period Selector and Export Buttons */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="relative">
                    <Dropdown
                      value={selectedPeriod}
                      onChange={(value) => {
                        console.log('Period changed to:', value);
                        setSelectedPeriod(value);
                      }}
                      placeholder="Select period"
                      options={[
                        { label: 'Last 7 Days', value: '7d' },
                        { label: 'Last 30 Days', value: '30d' },
                        { label: 'Last 90 Days', value: '90d' },
                        { label: 'Last Year', value: '1y' }
                      ]}
                      className="w-full sm:w-auto min-w-[150px]"
                    />
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 pointer-events-none" />
                  </div>
                  <button
                    onClick={() => handleExportReport('csv')}
                    className="flex items-center justify-center px-3 sm:px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors text-sm sm:text-base"
                  >
                    <Download className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Export CSV</span>
                    <span className="sm:hidden">CSV</span>
                  </button>
                  <button
                    onClick={() => handleExportReport('excel')}
                    className="flex items-center justify-center px-3 sm:px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base"
                  >
                    <Download className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Export Excel</span>
                    <span className="sm:hidden">Excel</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && analyticsData && (
              <div className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
                  <Card className="hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-center">
                      <div className="p-1 bg-blue-100 rounded-lg">
                        <Users className="h-3 w-3 text-blue-600" />
                      </div>
                      <div className="ml-2">
                        <p className="text-xs font-medium text-gray-600">Total Crew</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {formatNumber(analyticsData.crewStats.total)}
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
                          {formatNumber(analyticsData.crewStats.approved)}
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
                          {formatNumber(analyticsData.crewStats.pending)}
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-center">
                      <div className="p-1 bg-red-100 rounded-lg">
                        <AlertTriangle className="h-3 w-3 text-red-600" />
                      </div>
                      <div className="ml-2">
                        <p className="text-xs font-medium text-gray-600">Missing Docs</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {formatNumber(analyticsData.crewStats.missingDocs)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {/* Nationality Distribution */}
                  <Card title="Top Nationalities" className="hover:shadow-lg transition-shadow duration-200">
                    <div className="space-y-2 -mt-4">
                      {analyticsData.nationalityStats.slice(0, 10).map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-2 h-2 rounded-full bg-primary-500 mr-2"></div>
                            <span className="text-xs font-medium text-gray-700">{item._id}</span>
                          </div>
                          <span className="text-xs font-semibold text-gray-900">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Rank Distribution */}
                  <Card title="Top Ranks" className="hover:shadow-lg transition-shadow duration-200">
                    <div className="space-y-2 -mt-4">
                      {analyticsData.rankStats.slice(0, 10).map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                            <span className="text-xs font-medium text-gray-700">{item._id}</span>
                          </div>
                          <span className="text-xs font-semibold text-gray-900">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Vessel Type Preferences */}
                <Card title="Vessel Type Preferences" padding={false} className="p-3">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {analyticsData.vesselStats.map((item, index) => {
                      // Get appropriate icon based on vessel type
                      const getVesselIcon = (vesselType) => {
                        const type = vesselType?.toLowerCase() || '';
                        if (type.includes('ahts') || type.includes('tug')) return <Anchor className="h-5 w-5 text-blue-600" />;
                        if (type.includes('container') || type.includes('cargo')) return <Ship className="h-5 w-5 text-green-600" />;
                        if (type.includes('barge') || type.includes('flat')) return <Waves className="h-5 w-5 text-purple-600" />;
                        if (type.includes('tanker') || type.includes('oil')) return <Zap className="h-5 w-5 text-orange-600" />;
                        if (type.includes('cruise') || type.includes('passenger')) return <Compass className="h-5 w-5 text-pink-600" />;
                        return <Ship className="h-5 w-5 text-primary-600" />;
                      };

                      return (
                        <div key={index} className="text-center p-2 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex justify-center mb-1">
                            {getVesselIcon(item._id)}
                          </div>
                          <p className="text-xs font-medium text-gray-900 mb-1">{item._id}</p>
                          <p className="text-sm font-bold text-primary-600">{item.count}</p>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            )}

            {/* Crew Analytics Tab */}
            {activeTab === 'crew' && analyticsData && (
              <div className="space-y-6">
                {/* Crew Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Card title="Status Distribution" className="hover:shadow-lg transition-shadow duration-200">
                    <div className="space-y-2 -mt-4">
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">Approved</span>
                        <span className="text-xs font-semibold text-green-600">
                          {analyticsData.crewStats.approved}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">Pending</span>
                        <span className="text-xs font-semibold text-yellow-600">
                          {analyticsData.crewStats.pending}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">Rejected</span>
                        <span className="text-xs font-semibold text-red-600">
                          {analyticsData.crewStats.rejected}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">Missing Docs</span>
                        <span className="text-xs font-semibold text-orange-600">
                          {analyticsData.crewStats.missingDocs}
                        </span>
                      </div>
                    </div>
                  </Card>

                  <Card title="Priority & Visa Status" className="hover:shadow-lg transition-shadow duration-200">
                    <div className="space-y-2 -mt-4">
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">High Priority</span>
                        <span className="text-xs font-semibold text-red-600">
                          {analyticsData.crewStats.priority}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">With Visa</span>
                        <span className="text-xs font-semibold text-blue-600">
                          {analyticsData.crewStats.withVisa}
                        </span>
                      </div>
                    </div>
                  </Card>

                  <Card title="Client Assignment" className="hover:shadow-lg transition-shadow duration-200">
                    <div className="space-y-2 -mt-4">
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">Assigned to Clients</span>
                        <span className="text-xs font-semibold text-green-600">
                          {analyticsData.clientStats.assigned}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-600">Unassigned</span>
                        <span className="text-xs font-semibold text-gray-600">
                          {analyticsData.clientStats.unassigned}
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* Document Status Tab */}
            {activeTab === 'documents' && analyticsData && (
              <div className="space-y-3">
                <Card title="Document Completion Rates" padding={false} className="p-3">
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(analyticsData.documentStats).map(([key, value]) => {
                      if (key === 'total') return null;
                      const docName = key.replace('Complete', '').toUpperCase();
                      const percentage = analyticsData.documentStats.total > 0 
                        ? Math.round((value / analyticsData.documentStats.total) * 100) 
                        : 0;
                      
                      return (
                        <div key={key} className="text-center p-2 bg-gray-50 rounded-lg">
                          <FileText className="h-5 w-5 text-primary-600 mx-auto mb-1" />
                          <p className="text-xs font-medium text-gray-900">{docName}</p>
                          <p className="text-sm font-bold text-primary-600">{percentage}%</p>
                          <p className="text-xs text-gray-500">{value} of {analyticsData.documentStats.total}</p>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            )}
    </PageLayout>
  );
};

const Reports = () => {
  return <ReportsContent />;
};

export default Reports;