import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import './Reports.css';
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
            src="/logo_dex.png?v=2" 
            alt="DexCentral Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        </div>
      }
      className="reports-container page-layout-stable"
    >
            {/* Tab Navigation */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <nav className="reports-tab-nav">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`reports-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('crew')}
                  className={`reports-tab-btn ${activeTab === 'crew' ? 'active' : ''}`}
                >
                  Crew Analytics
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`reports-tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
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
                <div className="reports-stats-grid">
                  <div className="reports-stats-card card-blue">
                    <div className="reports-stats-icon-wrapper icon-blue">
                      <Users className="h-5 w-5" />
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Total Crew</div>
                    <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {formatNumber(analyticsData.crewStats.total)}
                    </div>
                  </div>

                  <div className="reports-stats-card card-green">
                    <div className="reports-stats-icon-wrapper icon-green">
                      <CheckCircle className="h-5 w-5" />
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Approved</div>
                    <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {formatNumber(analyticsData.crewStats.approved)}
                    </div>
                  </div>

                  <div className="reports-stats-card card-yellow">
                    <div className="reports-stats-icon-wrapper icon-yellow">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Pending</div>
                    <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {formatNumber(analyticsData.crewStats.pending)}
                    </div>
                  </div>

                  <div className="reports-stats-card card-red">
                    <div className="reports-stats-icon-wrapper icon-red">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Missing Docs</div>
                    <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {formatNumber(analyticsData.crewStats.missingDocs)}
                    </div>
                  </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Nationality Distribution */}
                  <div className="premium-chart-card">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <Compass className="h-5 w-5 text-blue-500" />
                      Top Nationalities
                    </h3>
                    <div className="space-y-1">
                      {analyticsData.nationalityStats.slice(0, 8).map((item, index) => (
                        <div key={index} className="chart-item-row">
                          <div className="flex items-center">
                            <div className="chart-dot bg-blue-500"></div>
                            <span className="text-sm font-semibold text-slate-700">{item._id}</span>
                          </div>
                          <span className="text-sm font-bold text-slate-900">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rank Distribution */}
                  <div className="premium-chart-card">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-green-500" />
                      Top Ranks
                    </h3>
                    <div className="space-y-1">
                      {analyticsData.rankStats.slice(0, 8).map((item, index) => (
                        <div key={index} className="chart-item-row">
                          <div className="flex items-center">
                            <div className="chart-dot bg-green-500"></div>
                            <span className="text-sm font-semibold text-slate-700">{item._id}</span>
                          </div>
                          <span className="text-sm font-bold text-slate-900">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Vessel Type Preferences */}
                <div className="premium-chart-card">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Ship className="h-5 w-5 text-primary-500" />
                    Vessel Type Preferences
                  </h3>
                  <div className="vessel-type-grid">
                    {analyticsData.vesselStats.map((item, index) => {
                      const getVesselIcon = (vesselType) => {
                        const type = vesselType?.toLowerCase() || '';
                        if (type.includes('ahts') || type.includes('tug')) return <Anchor className="h-6 w-6 text-blue-600" />;
                        if (type.includes('container') || type.includes('cargo')) return <Ship className="h-6 w-6 text-green-600" />;
                        if (type.includes('barge') || type.includes('flat')) return <Waves className="h-6 w-6 text-purple-600" />;
                        if (type.includes('tanker') || type.includes('oil')) return <Zap className="h-6 w-6 text-orange-600" />;
                        if (type.includes('cruise') || type.includes('passenger')) return <Compass className="h-6 w-6 text-pink-600" />;
                        return <Ship className="h-6 w-6 text-primary-600" />;
                      };

                      return (
                        <div key={index} className="vessel-type-pill">
                          <div className="vessel-type-icon">
                            {getVesselIcon(item._id)}
                          </div>
                          <p className="text-xs font-bold text-slate-500 mb-1">{item._id}</p>
                          <p className="vessel-type-count">{item.count}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Crew Analytics Tab */}
            {activeTab === 'crew' && analyticsData && (
              <div className="space-y-8">
                {/* Crew Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="premium-chart-card">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-emerald-500" />
                      Status Distribution
                    </h3>
                    <div className="space-y-1">
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-green-500"></div>
                          <span className="text-sm font-semibold text-slate-700">Approved</span>
                        </div>
                        <span className="text-sm font-bold text-green-600">{analyticsData.crewStats.approved}</span>
                      </div>
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-yellow-500"></div>
                          <span className="text-sm font-semibold text-slate-700">Pending</span>
                        </div>
                        <span className="text-sm font-bold text-yellow-600">{analyticsData.crewStats.pending}</span>
                      </div>
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-red-500"></div>
                          <span className="text-sm font-semibold text-slate-700">Rejected</span>
                        </div>
                        <span className="text-sm font-bold text-red-600">{analyticsData.crewStats.rejected}</span>
                      </div>
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-orange-500"></div>
                          <span className="text-sm font-semibold text-slate-700">Missing Docs</span>
                        </div>
                        <span className="text-sm font-bold text-orange-600">{analyticsData.crewStats.missingDocs}</span>
                      </div>
                    </div>
                  </div>

                  <div className="premium-chart-card">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                      Priority & Visa Status
                    </h3>
                    <div className="space-y-1">
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-red-500"></div>
                          <span className="text-sm font-semibold text-slate-700">High Priority</span>
                        </div>
                        <span className="text-sm font-bold text-red-600">{analyticsData.crewStats.priority}</span>
                      </div>
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-blue-500"></div>
                          <span className="text-sm font-semibold text-slate-700">With Visa</span>
                        </div>
                        <span className="text-sm font-bold text-blue-600">{analyticsData.crewStats.withVisa}</span>
                      </div>
                    </div>
                  </div>

                  <div className="premium-chart-card">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-500" />
                      Client Assignment
                    </h3>
                    <div className="space-y-1">
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-green-500"></div>
                          <span className="text-sm font-semibold text-slate-700">Assigned to Clients</span>
                        </div>
                        <span className="text-sm font-bold text-green-600">{analyticsData.clientStats.assigned}</span>
                      </div>
                      <div className="chart-item-row">
                        <div className="flex items-center">
                          <div className="chart-dot bg-slate-400"></div>
                          <span className="text-sm font-semibold text-slate-700">Unassigned</span>
                        </div>
                        <span className="text-sm font-bold text-slate-600">{analyticsData.clientStats.unassigned}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Document Status Tab */}
            {activeTab === 'documents' && analyticsData && (
              <div className="premium-chart-card">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" />
                  Document Completion Rates
                </h3>
                  <div className="doc-stats-grid">
                    {Object.entries(analyticsData.documentStats).map(([key, value]) => {
                      if (key === 'total') return null;
                      const docName = key.replace('Complete', '').toUpperCase();
                      const percentage = analyticsData.documentStats.total > 0 
                        ? Math.round((value / analyticsData.documentStats.total) * 100) 
                        : 0;
                      
                      return (
                        <div key={key} className="doc-stat-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 mx-auto mb-4">
                            <FileText className="h-6 w-6 text-primary-600" />
                          </div>
                          <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">{docName}</p>
                          <p className="text-2xl font-bold text-primary-600 mb-1">{percentage}%</p>
                          <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
                            <div className="bg-primary-500 h-full rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
                          </div>
                          <p className="text-[11px] font-semibold text-slate-400 mt-2">{value} of {analyticsData.documentStats.total} completed</p>
                        </div>
                      );
                    })}
                  </div>
              </div>
            )}
    </PageLayout>
  );
};

const Reports = () => {
  return <ReportsContent />;
};

export default Reports;