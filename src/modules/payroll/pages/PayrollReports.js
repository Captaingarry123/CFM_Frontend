import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import { useNavigate } from 'react-router-dom';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Button, Dropdown, Loading, Input, Modal } from '../../../components/common';
import { Download, FileText, Settings, Plus, ArrowLeft } from 'lucide-react';
import { 
  getPayrollSummary, 
  getGOSIReport, 
  getEOSProvisionReport, 
  getNetSalaryReport,
  exportReport,
  getPayrollCountries,
  getPayrollConfig,
  createPayrollCountry,
  updateGOSIConfig,
  updateCutoffConfig,
  updateWPSConfig,
  updateEOSConfig
} from '../services/payrollApi';
import { formatCurrency, formatDate } from '../utils/payrollConstants';
import toast from 'react-hot-toast';

const PayrollReports = () => {
  const { user, userType, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const isClient = userType === 'client';
  
  // Check payroll permissions
  const hasPayrollView = user?.permissions?.payrollView !== undefined 
    ? user.permissions.payrollView 
    : true;
  
  // Redirect if no permission or if admin (admin can only view dashboard)
  useEffect(() => {
    if (!isClient) {
      // Admin - redirect to dashboard only
      toast.error('Admins can only view the payroll dashboard');
      navigate('/admin/payroll');
      return;
    }
    if (isClient && !hasPayrollView) {
      toast.error('You do not have permission to access payroll reports');
      navigate('/client/dashboard');
    }
  }, [isClient, hasPayrollView, navigate]);
  
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' or 'settings'
  const [loading, setLoading] = useState(false);
  const [reportType, setReportType] = useState('summary');
  const [reportData, setReportData] = useState(null);
  const [filters, setFilters] = useState({
    fromMonth: new Date().getMonth() + 1,
    fromYear: new Date().getFullYear(),
    toMonth: new Date().getMonth() + 1,
    toYear: new Date().getFullYear()
  });
  
  // Settings state
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [config, setConfig] = useState({
    payrollCountry: '',
    gosiEnabled: true,
    eosEnabled: true,
    wpsRequired: false,
    cutoffDay: 25,
    wpsEmployerId: ''
  });
  const [showCreateCountryModal, setShowCreateCountryModal] = useState(false);
  const [creatingCountry, setCreatingCountry] = useState(false);
  const [newCountry, setNewCountry] = useState({
    code: '',
    name: '',
    currency: 'SAR',
    gosiEnabled: true,
    eosEnabled: true,
    wpsRequired: false
  });
  
  const isAdmin = !isClient;

  const fetchReport = async () => {
    try {
      setLoading(true);
      let response;

      switch (reportType) {
        case 'summary':
          response = await getPayrollSummary(filters);
          break;
        case 'gosi':
          response = await getGOSIReport(filters);
          break;
        case 'eos':
          response = await getEOSProvisionReport(filters);
          break;
        case 'netsalary':
          response = await getNetSalaryReport(filters);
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

  useEffect(() => {
    if (reportType && activeTab === 'reports') {
      fetchReport();
    }
  }, [reportType, filters, activeTab]);

  // Fetch countries for settings
  useEffect(() => {
    if (activeTab === 'settings') {
      fetchPayrollCountries();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'settings' && config.payrollCountry) {
      fetchConfig();
    }
  }, [config.payrollCountry, activeTab]);

  const fetchPayrollCountries = async () => {
    try {
      setLoadingCountries(true);
      const response = await getPayrollCountries();
      const countries = response.data || [];
      setPayrollCountries(countries);
      
      // Auto-select first country if available
      if (countries.length > 0 && !config.payrollCountry) {
        setConfig(prev => ({ ...prev, payrollCountry: countries[0]._id || countries[0].id }));
      }
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
      toast.error('Failed to load payroll countries');
    } finally {
      setLoadingCountries(false);
    }
  };

  const fetchConfig = async () => {
    if (!config.payrollCountry) return;
    
    try {
      setLoading(true);
      const response = await getPayrollConfig({ payrollCountry: config.payrollCountry });
      const configData = response.data || {};
      
      setConfig(prev => ({
        ...prev,
        gosiEnabled: configData.gosiEnabled !== undefined ? configData.gosiEnabled : true,
        eosEnabled: configData.eosEnabled !== undefined ? configData.eosEnabled : true,
        wpsRequired: configData.wpsRequired !== undefined ? configData.wpsRequired : false,
        cutoffDay: configData.config?.payrollCutoffDay || 25,
        wpsEmployerId: configData.config?.wpsEmployerId || ''
      }));
    } catch (error) {
      console.error('Error fetching config:', error);
      toast.error('Failed to load configuration');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCountry = async () => {
    if (!newCountry.code || !newCountry.name || !newCountry.currency) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      setCreatingCountry(true);
      const response = await createPayrollCountry(newCountry);
      toast.success('Payroll country created successfully');
      
      await fetchPayrollCountries();
      
      if (response.data?.country?._id) {
        setConfig(prev => ({ ...prev, payrollCountry: response.data.country._id }));
      }
      
      setNewCountry({
        code: '',
        name: '',
        currency: 'SAR',
        gosiEnabled: true,
        eosEnabled: true,
        wpsRequired: false
      });
      setShowCreateCountryModal(false);
    } catch (error) {
      console.error('Error creating country:', error);
      const errorMessage = error.response?.data?.errors?.[0]?.msg || error.response?.data?.message || 'Failed to create country';
      toast.error(errorMessage);
    } finally {
      setCreatingCountry(false);
    }
  };

  const handleSave = async (section) => {
    if (!config.payrollCountry) {
      toast.error('Please select a payroll country first');
      return;
    }

    if (!isAdmin) {
      toast.error('Only administrators can modify settings');
      return;
    }

    try {
      switch (section) {
        case 'gosi':
          await updateGOSIConfig({
            payrollCountry: config.payrollCountry,
            enabled: config.gosiEnabled
          });
          break;
        case 'cutoff':
          await updateCutoffConfig({
            payrollCountry: config.payrollCountry,
            cutoffDay: config.cutoffDay
          });
          break;
        case 'wps':
          await updateWPSConfig({
            payrollCountry: config.payrollCountry,
            employerId: config.wpsEmployerId,
            wpsRequired: config.wpsRequired
          });
          break;
        case 'eos':
          await updateEOSConfig({
            payrollCountry: config.payrollCountry,
            enabled: config.eosEnabled
          });
          break;
      }
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      const errorMessage = error.response?.data?.errors?.[0]?.msg || error.response?.data?.message || 'Failed to save settings';
      toast.error(errorMessage);
    }
  };

  const handleExport = async () => {
    try {
      const response = await exportReport({
        type: reportType,
        ...filters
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
      console.error('Error exporting report:', error);
      toast.error('Failed to export report');
    }
  };

  const renderReport = () => {
    if (!reportData) return null;

    switch (reportType) {
      case 'summary':
        return (
          <div className="space-y-4">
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
            {reportData.runs && reportData.runs.length > 0 && (
              <Card>
                <h3 className="font-semibold mb-4">Payroll Runs</h3>
                <div className="space-y-2">
                  {reportData.runs.map((run, index) => (
                    <div key={index} className="flex justify-between p-2 border-b">
                      <span>{run.period}</span>
                      <span className="font-medium">{formatCurrency(run.net)}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        );

      case 'gosi':
        return (
          <Card>
            <h3 className="font-semibold mb-4">GOSI Report</h3>
            {Array.isArray(reportData) && reportData.length > 0 ? (
              <div className="space-y-2">
                {reportData.map((item, index) => (
                  <div key={index} className="flex justify-between p-2 border-b">
                    <span>{item.period}</span>
                    <span>{formatCurrency(item.totalGosi)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </Card>
        );

      case 'eos':
        return (
          <Card>
            <h3 className="font-semibold mb-4">EOS Provision Report</h3>
            {Array.isArray(reportData) && reportData.length > 0 ? (
              <div className="space-y-2">
                {reportData.map((item, index) => (
                  <div key={index} className="flex justify-between p-2 border-b">
                    <span>{item.employee?.crew?.fullName || 'Unknown'}</span>
                    <span>{formatCurrency(item.totalBalance || 0)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </Card>
        );

      case 'netsalary':
        return (
          <Card>
            <h3 className="font-semibold mb-4">Net Salary Report</h3>
            {Array.isArray(reportData) && reportData.length > 0 ? (
              <div className="space-y-2">
                {reportData.map((item, index) => (
                  <div key={index} className="flex justify-between p-2 border-b">
                    <span>{item.employee}</span>
                    <span>{formatCurrency(item.netSalary)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </Card>
        );

      default:
        return null;
    }
  };

  // Don't render if client doesn't have permission
  if (isClient && !hasPayrollView) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-gray-500">You do not have permission to access payroll reports</p>
          </div>
        </div>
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
            <h1 className="text-2xl font-bold text-gray-900">Payroll Reports & Settings</h1>
          </div>
          {activeTab === 'reports' && (
            <Button onClick={handleExport} variant="primary">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FileText className="h-4 w-4 inline mr-2" />
              Reports
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'settings'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Settings className="h-4 w-4 inline mr-2" />
              Settings
            </button>
          </nav>
        </div>

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <>
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report Type
                  </label>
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
            </Card>

            {loading ? (
              <Loading />
            ) : (
              renderReport()
            )}
          </>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {!isAdmin && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                  <strong>Note:</strong> You can view payroll settings here. Only administrators can modify settings.
                </p>
              </div>
            )}

            {/* Payroll Country Selection */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Select Payroll Country</h2>
                {isAdmin && (
                  <Button
                    onClick={() => setShowCreateCountryModal(true)}
                    className="flex items-center gap-2"
                    variant="primary"
                  >
                    <Plus className="h-4 w-4" />
                    Create Country
                  </Button>
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payroll Country *
                  </label>
                  {loadingCountries ? (
                    <div className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm">
                      Loading countries...
                    </div>
                  ) : (
                    <>
                      <Dropdown
                        value={config.payrollCountry}
                        onChange={(value) => setConfig({ ...config, payrollCountry: value })}
                        options={[
                          { label: 'Select Payroll Country', value: '' },
                          ...(payrollCountries.map(country => ({
                            label: `${country.name} (${country.code})`,
                            value: country._id || country.id
                          })))
                        ]}
                        required
                        disabled={!isAdmin}
                      />
                      {payrollCountries.length === 0 && (
                        <p className="text-sm text-amber-600 mt-2">
                          No payroll countries found. {isAdmin ? 'Click "Create Country" to add one.' : 'Please contact administrator.'}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </Card>

            {loading && config.payrollCountry ? (
              <Loading />
            ) : config.payrollCountry ? (
              <>
                {/* GOSI Settings */}
                <Card>
                  <h2 className="text-lg font-semibold mb-4">GOSI Configuration</h2>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="gosiEnabled"
                        checked={config.gosiEnabled}
                        onChange={(e) => setConfig({ ...config, gosiEnabled: e.target.checked })}
                        className="rounded border-gray-300"
                        disabled={!isAdmin}
                      />
                      <label htmlFor="gosiEnabled" className="text-sm text-gray-700">
                        Enable GOSI (Social Insurance)
                      </label>
                    </div>
                    {isAdmin && (
                      <Button onClick={() => handleSave('gosi')} variant="primary">
                        Save GOSI Settings
                      </Button>
                    )}
                  </div>
                </Card>

                {/* Payroll Cutoff */}
                <Card>
                  <h2 className="text-lg font-semibold mb-4">Payroll Cutoff Date</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cutoff Day (1-31)
                      </label>
                      <Input
                        type="number"
                        value={config.cutoffDay}
                        onChange={(e) => setConfig({ ...config, cutoffDay: parseInt(e.target.value) })}
                        min="1"
                        max="31"
                        disabled={!isAdmin}
                      />
                    </div>
                    {isAdmin && (
                      <Button onClick={() => handleSave('cutoff')} variant="primary">
                        Save Cutoff Settings
                      </Button>
                    )}
                  </div>
                </Card>

                {/* WPS Settings */}
                <Card>
                  <h2 className="text-lg font-semibold mb-4">WPS Settings</h2>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="wpsRequired"
                        checked={config.wpsRequired}
                        onChange={(e) => setConfig({ ...config, wpsRequired: e.target.checked })}
                        className="rounded border-gray-300"
                        disabled={!isAdmin}
                      />
                      <label htmlFor="wpsRequired" className="text-sm text-gray-700">
                        WPS Required (Wage Protection System)
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        WPS Employer ID
                      </label>
                      <Input
                        type="text"
                        value={config.wpsEmployerId}
                        onChange={(e) => setConfig({ ...config, wpsEmployerId: e.target.value })}
                        placeholder="Enter WPS Employer ID"
                        disabled={!isAdmin}
                      />
                    </div>
                    {isAdmin && (
                      <Button onClick={() => handleSave('wps')} variant="primary">
                        Save WPS Settings
                      </Button>
                    )}
                  </div>
                </Card>

                {/* EOS Settings */}
                <Card>
                  <h2 className="text-lg font-semibold mb-4">EOS Configuration</h2>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="eosEnabled"
                        checked={config.eosEnabled}
                        onChange={(e) => setConfig({ ...config, eosEnabled: e.target.checked })}
                        className="rounded border-gray-300"
                        disabled={!isAdmin}
                      />
                      <label htmlFor="eosEnabled" className="text-sm text-gray-700">
                        Enable EOS (End of Service)
                      </label>
                    </div>
                    {isAdmin && (
                      <Button onClick={() => handleSave('eos')} variant="primary">
                        Save EOS Settings
                      </Button>
                    )}
                  </div>
                </Card>
              </>
            ) : (
              <Card>
                <p className="text-gray-500 text-center py-8">
                  Please select a payroll country to view settings
                </p>
              </Card>
            )}
          </div>
        )}

        {/* Create Country Modal (Admin Only) */}
        {isAdmin && (
          <Modal
            isOpen={showCreateCountryModal}
            title="Create Payroll Country"
            onClose={() => {
              setShowCreateCountryModal(false);
              setNewCountry({
                code: '',
                name: '',
                currency: 'SAR',
                gosiEnabled: true,
                eosEnabled: true,
                wpsRequired: false
              });
            }}
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country Code * (e.g., SA, UAE, KWT)
                </label>
                <Input
                  type="text"
                  value={newCountry.code}
                  onChange={(e) => setNewCountry({ ...newCountry, code: e.target.value.toUpperCase() })}
                  placeholder="SA"
                  maxLength={3}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">2-3 character country code (ISO format)</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country Name *
                </label>
                <Input
                  type="text"
                  value={newCountry.name}
                  onChange={(e) => setNewCountry({ ...newCountry, name: e.target.value })}
                  placeholder="Saudi Arabia"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency Code * (e.g., SAR, USD, AED)
                </label>
                <Input
                  type="text"
                  value={newCountry.currency}
                  onChange={(e) => setNewCountry({ ...newCountry, currency: e.target.value.toUpperCase() })}
                  placeholder="SAR"
                  maxLength={3}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">3 character currency code (ISO format)</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="newGosiEnabled"
                    checked={newCountry.gosiEnabled}
                    onChange={(e) => setNewCountry({ ...newCountry, gosiEnabled: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="newGosiEnabled" className="text-sm text-gray-700">
                    Enable GOSI (Social Insurance)
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="newEosEnabled"
                    checked={newCountry.eosEnabled}
                    onChange={(e) => setNewCountry({ ...newCountry, eosEnabled: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="newEosEnabled" className="text-sm text-gray-700">
                    Enable EOS (End of Service)
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="newWpsRequired"
                    checked={newCountry.wpsRequired}
                    onChange={(e) => setNewCountry({ ...newCountry, wpsRequired: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="newWpsRequired" className="text-sm text-gray-700">
                    WPS Required (Wage Protection System)
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleCreateCountry}
                  variant="primary"
                  disabled={creatingCountry || !newCountry.code || !newCountry.name || !newCountry.currency}
                  className="flex-1"
                >
                  {creatingCountry ? 'Creating...' : 'Create Country'}
                </Button>
                <Button
                  onClick={() => {
                    setShowCreateCountryModal(false);
                    setNewCountry({
                      code: '',
                      name: '',
                      currency: 'SAR',
                      gosiEnabled: true,
                      eosEnabled: true,
                      wpsRequired: false
                    });
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </PageLayout>
  );
};

export default PayrollReports;

