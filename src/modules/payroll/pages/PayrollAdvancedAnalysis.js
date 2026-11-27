import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Button, Loading, Dropdown, Input } from '../../../components/common';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar,
  Download,
  Filter,
  ArrowLeft
} from 'lucide-react';
import { 
  getClientPayrollRuns,
  getClientPayrollProfiles,
  getClientPayrollSummary,
  getPayrollRuns,
  getPayrollProfiles,
  getPayrollSummary,
  getPayrollCountries,
  getGOSIReport,
  getEOSProvisionReport,
  getNetSalaryReport
} from '../services/payrollApi';
import { formatCurrency, MONTHS } from '../utils/payrollConstants';
import { BarChart, Bar, LineChart, Line, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import toast from 'react-hot-toast';

const PayrollAdvancedAnalysis = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const navigate = useNavigate();
  const isClient = userType === 'client';
  
  const [loading, setLoading] = useState(true);
  const [analysisType, setAnalysisType] = useState('overview'); // 'overview', 'trends', 'comparison', 'breakdown'
  const [timeRange, setTimeRange] = useState('last12months'); // 'last3months', 'last6months', 'last12months', 'custom'
  const [selectedCountry, setSelectedCountry] = useState('');
  const [payrollCountries, setPayrollCountries] = useState([]);
  
  // Data states
  const [runsData, setRunsData] = useState([]);
  const [profilesData, setProfilesData] = useState([]);
  const [summaryData, setSummaryData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);

  useEffect(() => {
    fetchPayrollCountries();
    fetchAnalysisData();
  }, [timeRange, selectedCountry]);

  const fetchPayrollCountries = async () => {
    try {
      const response = await getPayrollCountries();
      setPayrollCountries(response.data || []);
      if (response.data && response.data.length > 0 && !selectedCountry) {
        setSelectedCountry(response.data[0]._id || response.data[0].id);
      }
    } catch (error) {
      console.error('Error fetching countries:', error);
    }
  };

  const fetchAnalysisData = async () => {
    try {
      setLoading(true);
      
      // Fetch all necessary data
      const [runsRes, profilesRes, summaryRes] = await Promise.all([
        isClient 
          ? getPayrollRuns({ limit: 1000 })
          : getPayrollRuns({ limit: 1000 }),
        isClient
          ? getPayrollProfiles({ limit: 1000 })
          : getPayrollProfiles({ limit: 1000 }),
        isClient
          ? getPayrollSummary({})
          : getPayrollSummary({})
      ]);

      const runs = runsRes.data?.runs || runsRes.data?.data || (Array.isArray(runsRes.data) ? runsRes.data : []);
      const profiles = profilesRes.data?.profiles || profilesRes.data?.data || (Array.isArray(profilesRes.data) ? profilesRes.data : []);
      const summary = summaryRes.data || {};

      setRunsData(runs);
      setProfilesData(profiles);
      setSummaryData(summary);

      // Process data for charts
      processChartData(runs);
      processComparisonData(runs);
    } catch (error) {
      console.error('Error fetching analysis data:', error);
      toast.error('Failed to load analysis data');
    } finally {
      setLoading(false);
    }
  };

  const processChartData = (runs) => {
    // Group by month
    const monthlyData = {};
    runs.forEach(run => {
      const key = `${run.periodYear}-${String(run.periodMonth).padStart(2, '0')}`;
      if (!monthlyData[key]) {
        monthlyData[key] = {
          month: `${MONTHS.find(m => m.value === run.periodMonth)?.label} ${run.periodYear}`,
          gross: 0,
          net: 0,
          employees: 0,
          runs: 0
        };
      }
      monthlyData[key].gross += run.totalGross || 0;
      monthlyData[key].net += run.totalNet || 0;
      monthlyData[key].employees += run.totalEmployees || 0;
      monthlyData[key].runs += 1;
    });

    const sortedData = Object.values(monthlyData)
      .sort((a, b) => {
        const aDate = new Date(a.month);
        const bDate = new Date(b.month);
        return aDate - bDate;
      })
      .slice(-12); // Last 12 months

    setChartData(sortedData);
  };

  const processComparisonData = (runs) => {
    // Compare by status
    const statusData = {
      draft: { count: 0, totalGross: 0, totalNet: 0 },
      approved: { count: 0, totalGross: 0, totalNet: 0 },
      locked: { count: 0, totalGross: 0, totalNet: 0 }
    };

    runs.forEach(run => {
      const status = run.status || 'draft';
      if (statusData[status]) {
        statusData[status].count += 1;
        statusData[status].totalGross += run.totalGross || 0;
        statusData[status].totalNet += run.totalNet || 0;
      }
    });

    setComparisonData([
      { name: 'Draft', value: statusData.draft.count, gross: statusData.draft.totalGross, net: statusData.draft.totalNet },
      { name: 'Approved', value: statusData.approved.count, gross: statusData.approved.totalGross, net: statusData.approved.totalNet },
      { name: 'Locked', value: statusData.locked.count, gross: statusData.locked.totalGross, net: statusData.locked.totalNet }
    ]);
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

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

  return (
    <PageLayout
      sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
      sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
      sidebarOpen={sidebarOpen}
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate(isClient ? '/client/payroll' : '/admin/payroll')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Advanced Payroll Analysis</h1>
          </div>
          <div className="flex gap-2">
            <Dropdown
              value={timeRange}
              onChange={setTimeRange}
              options={[
                { label: 'Last 3 Months', value: 'last3months' },
                { label: 'Last 6 Months', value: 'last6months' },
                { label: 'Last 12 Months', value: 'last12months' },
                { label: 'Custom Range', value: 'custom' }
              ]}
            />
            {payrollCountries.length > 0 && (
              <Dropdown
                value={selectedCountry}
                onChange={setSelectedCountry}
                options={[
                  { label: 'All Countries', value: '' },
                  ...payrollCountries.map(c => ({
                    label: `${c.name} (${c.code})`,
                    value: c._id || c.id
                  }))
                ]}
              />
            )}
          </div>
        </div>

        {/* Analysis Type Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'trends', label: 'Trends', icon: TrendingUp },
              { id: 'comparison', label: 'Comparison', icon: DollarSign },
              { id: 'breakdown', label: 'Breakdown', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = analysisType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setAnalysisType(tab.id)}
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

        {/* Overview Tab */}
        {analysisType === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-lg font-semibold mb-4">Monthly Payroll Trends</h2>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 11 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    label={{ value: 'Amount (k SAR)', angle: -90, position: 'insideLeft' }}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip 
                    formatter={(value) => `${(value / 1000).toFixed(1)}k SAR`}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="gross" fill="#10b981" radius={[4, 4, 0, 0]} opacity={0.6} name="Gross Salary" />
                  <Line 
                    type="monotone" 
                    dataKey="net" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Net Salary"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold mb-4">Payroll Status Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={comparisonData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {comparisonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold mb-4">Key Metrics</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Total Payroll Runs</span>
                  <span className="text-lg font-bold text-blue-600">{runsData.length}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Total Employees</span>
                  <span className="text-lg font-bold text-green-600">{profilesData.length}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Total Gross Salary</span>
                  <span className="text-lg font-bold text-purple-600">
                    {formatCurrency(summaryData?.totalGross || 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Total Net Salary</span>
                  <span className="text-lg font-bold text-orange-600">
                    {formatCurrency(summaryData?.totalNet || 0)}
                  </span>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold mb-4">Average Metrics</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Avg Gross per Run</span>
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(runsData.length > 0 ? (summaryData?.totalGross || 0) / runsData.length : 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Avg Net per Run</span>
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(runsData.length > 0 ? (summaryData?.totalNet || 0) / runsData.length : 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Avg Employees per Run</span>
                  <span className="text-lg font-bold text-gray-900">
                    {runsData.length > 0 
                      ? ((runsData.reduce((sum, r) => sum + (r.totalEmployees || 0), 0)) / runsData.length).toFixed(1)
                      : '0'}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Trends Tab */}
        {analysisType === 'trends' && (
          <Card>
            <h2 className="text-lg font-semibold mb-4">Payroll Trends Over Time</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 11 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis 
                  label={{ value: 'Amount (k SAR)', angle: -90, position: 'insideLeft' }}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip 
                  formatter={(value) => `${(value / 1000).toFixed(1)}k SAR`}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="gross" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Gross Salary"
                />
                <Line 
                  type="monotone" 
                  dataKey="net" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Net Salary"
                />
                <Line 
                  type="monotone" 
                  dataKey="employees" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Employees"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        )}

        {/* Comparison Tab */}
        {analysisType === 'comparison' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-lg font-semibold mb-4">Status Comparison</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis 
                    label={{ value: 'Amount (k SAR)', angle: -90, position: 'insideLeft' }}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip 
                    formatter={(value) => `${(value / 1000).toFixed(1)}k SAR`}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="gross" fill="#10b981" radius={[4, 4, 0, 0]} name="Gross Salary" />
                  <Bar dataKey="net" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Net Salary" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold mb-4">Status Breakdown</h2>
              <div className="space-y-3">
                {comparisonData.map((item, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{item.name}</span>
                      <span className="text-sm text-gray-500">{item.value} runs</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Gross:</span>
                        <span className="font-semibold text-green-600">{formatCurrency(item.gross)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Net:</span>
                        <span className="font-semibold text-blue-600">{formatCurrency(item.net)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Breakdown Tab */}
        {analysisType === 'breakdown' && (
          <Card>
            <h2 className="text-lg font-semibold mb-4">Employee Breakdown</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Total Active Profiles</div>
                <div className="text-2xl font-bold text-blue-600">
                  {profilesData.filter(p => p.status === 'active').length}
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Total Employees in Runs</div>
                <div className="text-2xl font-bold text-green-600">
                  {runsData.reduce((sum, r) => sum + (r.totalEmployees || 0), 0)}
                </div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Avg Salary per Employee</div>
                <div className="text-2xl font-bold text-purple-600">
                  {formatCurrency(
                    runsData.length > 0 && profilesData.length > 0
                      ? (summaryData?.totalNet || 0) / profilesData.length
                      : 0
                  )}
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 11 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis 
                  label={{ value: 'Employees', angle: -90, position: 'insideLeft' }}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="employees" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Employees" />
                <Bar dataKey="runs" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Runs" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>
    </PageLayout>
  );
};

export default PayrollAdvancedAnalysis;

