import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Button, Input, Loading, Dropdown, Modal } from '../../../components/common';
import { Save, Settings, Plus } from 'lucide-react';
import { 
  getPayrollConfig, 
  getPayrollCountries,
  createPayrollCountry,
  updateGOSIConfig, 
  updateCutoffConfig, 
  updateWPSConfig, 
  updateEOSConfig,
  updateWaitingDaysConfig
} from '../services/payrollApi';
import toast from 'react-hot-toast';

const PayrollSettings = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const navigate = useNavigate();
  const isClient = userType === 'client';
  const isAdmin = userType === 'admin';
  
  // Payroll Settings is accessible to both clients and admins
  // Admins can configure payroll settings (waiting days, GOSI, etc.)
  // Clients can configure payroll settings for their own use
  const canConfigPayroll = isAdmin 
    ? (user?.permissions?.payrollConfig !== false) 
    : (user?.permissions?.payrollConfig !== false);
  
  const [loading, setLoading] = useState(false);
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
  const [waitingDaysConfig, setWaitingDaysConfig] = useState({
    enabled: false,
    officers: {
      payMode: 'unpaid',
      partialPercentage: 0,
      fixedDailyRate: 0
    },
    ratings: {
      payMode: 'unpaid',
      partialPercentage: 0,
      fixedDailyRate: 0
    }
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

  useEffect(() => {
    if (canConfigPayroll) {
      fetchPayrollCountries();
    }
  }, [canConfigPayroll]);

  useEffect(() => {
    if (config.payrollCountry) {
      fetchConfig();
    }
  }, [config.payrollCountry]);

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

      // Load waiting days configuration
      if (configData.config?.waitingDays) {
        setWaitingDaysConfig(configData.config.waitingDays);
      } else {
        setWaitingDaysConfig({
          enabled: false,
          officers: {
            payMode: 'unpaid',
            partialPercentage: 0,
            fixedDailyRate: 0
          },
          ratings: {
            payMode: 'unpaid',
            partialPercentage: 0,
            fixedDailyRate: 0
          }
        });
      }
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
      
      // Refresh countries list
      await fetchPayrollCountries();
      
      // Select the newly created country
      if (response.data?.country?._id) {
        setConfig(prev => ({ ...prev, payrollCountry: response.data.country._id }));
      }
      
      // Reset form and close modal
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
        case 'waiting-days':
          await updateWaitingDaysConfig({
            payrollCountry: config.payrollCountry,
            enabled: waitingDaysConfig.enabled,
            officers: waitingDaysConfig.officers,
            ratings: waitingDaysConfig.ratings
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

  // Check if user has permission
  if (!canConfigPayroll) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <div className="flex items-center justify-center h-64">
          <Card className="p-6 text-center text-red-600 bg-red-50 border border-red-200">
            <p className="font-semibold">Access Denied</p>
            <p className="text-sm">You do not have permission to access payroll settings.</p>
          </Card>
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
        <h1 className="text-2xl font-bold text-gray-900">Payroll Settings</h1>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Settings className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-blue-900 mb-1">Payroll Configuration</h3>
              <p className="text-sm text-blue-700">
                Configure payroll system settings including GOSI rates, payroll cutoff dates, WPS settings, and EOS configuration. 
                {isClient ? ' These settings apply to your payroll operations.' : ' These settings apply system-wide and affect all payroll calculations.'}
              </p>
            </div>
          </div>
        </div>

        {/* Payroll Country Selection */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Select Payroll Country</h2>
            <Button
              onClick={() => setShowCreateCountryModal(true)}
              className="flex items-center gap-2"
              variant="primary"
            >
              <Plus className="h-4 w-4" />
              Create Country
            </Button>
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
                  />
                  {payrollCountries.length === 0 && (
                    <p className="text-sm text-amber-600 mt-2">
                      No payroll countries found. Click "Create Country" to add one.
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </Card>

        {loading && config.payrollCountry ? (
          <Loading />
        ) : (
          <>
            {/* GOSI Settings */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">GOSI Configuration</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={config.gosiEnabled}
                onChange={(e) => setConfig({ ...config, gosiEnabled: e.target.checked })}
              />
              <label className="text-sm font-medium text-gray-700">
                Enable GOSI
              </label>
            </div>
            <Button onClick={() => handleSave('gosi')} variant="primary">
              <Save className="h-4 w-4 mr-2" />
              Save GOSI Settings
            </Button>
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
              />
            </div>
            <Button onClick={() => handleSave('cutoff')} variant="primary">
              <Save className="h-4 w-4 mr-2" />
              Save Cutoff Settings
            </Button>
          </div>
        </Card>

        {/* WPS Settings */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">WPS Configuration</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={config.wpsRequired}
                onChange={(e) => setConfig({ ...config, wpsRequired: e.target.checked })}
              />
              <label className="text-sm font-medium text-gray-700">
                WPS Required
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Employer ID
              </label>
              <Input
                type="text"
                value={config.wpsEmployerId}
                onChange={(e) => setConfig({ ...config, wpsEmployerId: e.target.value })}
                placeholder="WPS Employer ID"
              />
            </div>
            <Button onClick={() => handleSave('wps')} variant="primary">
              <Save className="h-4 w-4 mr-2" />
              Save WPS Settings
            </Button>
          </div>
        </Card>

        {/* EOS Settings */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">EOS Configuration</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={config.eosEnabled}
                onChange={(e) => setConfig({ ...config, eosEnabled: e.target.checked })}
              />
              <label className="text-sm font-medium text-gray-700">
                Enable EOS
              </label>
            </div>
            <Button onClick={() => handleSave('eos')} variant="primary">
              <Save className="h-4 w-4 mr-2" />
              Save EOS Settings
            </Button>
          </div>
        </Card>

        {/* Waiting Days Configuration */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Waiting Days Configuration</h2>
          <p className="text-sm text-gray-600 mb-4">
            Configure waiting days (Aramco ID / evaluation delays) payment rules. Some companies pay for waiting days, some do not.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={waitingDaysConfig.enabled}
                onChange={(e) => setWaitingDaysConfig({ ...waitingDaysConfig, enabled: e.target.checked })}
              />
              <label className="text-sm font-medium text-gray-700">
                Enable Waiting Days Calculation
              </label>
            </div>

            {waitingDaysConfig.enabled && (
              <>
                {/* Officers Configuration */}
                <div className="border border-gray-200 rounded-lg p-4 space-y-4">
                  <h3 className="font-semibold text-gray-900">Officers</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pay Mode
                      </label>
                      <Dropdown
                        value={waitingDaysConfig.officers.payMode}
                        onChange={(value) => setWaitingDaysConfig({
                          ...waitingDaysConfig,
                          officers: { ...waitingDaysConfig.officers, payMode: value }
                        })}
                        options={[
                          { label: 'Full Basic', value: 'full_basic' },
                          { label: 'Partial Basic (%)', value: 'partial_basic' },
                          { label: 'Fixed Daily Rate', value: 'fixed_daily_rate' },
                          { label: 'Unpaid (Count Days, Pay Zero)', value: 'unpaid' }
                        ]}
                      />
                    </div>

                    {waitingDaysConfig.officers.payMode === 'partial_basic' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Partial Percentage (%)
                        </label>
                        <Input
                          type="number"
                          value={waitingDaysConfig.officers.partialPercentage}
                          onChange={(e) => setWaitingDaysConfig({
                            ...waitingDaysConfig,
                            officers: { ...waitingDaysConfig.officers, partialPercentage: parseFloat(e.target.value) || 0 }
                          })}
                          min="0"
                          max="100"
                          step="0.01"
                        />
                      </div>
                    )}

                    {waitingDaysConfig.officers.payMode === 'fixed_daily_rate' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Fixed Daily Rate (SAR)
                        </label>
                        <Input
                          type="number"
                          value={waitingDaysConfig.officers.fixedDailyRate}
                          onChange={(e) => setWaitingDaysConfig({
                            ...waitingDaysConfig,
                            officers: { ...waitingDaysConfig.officers, fixedDailyRate: parseFloat(e.target.value) || 0 }
                          })}
                          min="0"
                          step="0.01"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Ratings Configuration */}
                <div className="border border-gray-200 rounded-lg p-4 space-y-4">
                  <h3 className="font-semibold text-gray-900">Ratings</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pay Mode
                      </label>
                      <Dropdown
                        value={waitingDaysConfig.ratings.payMode}
                        onChange={(value) => setWaitingDaysConfig({
                          ...waitingDaysConfig,
                          ratings: { ...waitingDaysConfig.ratings, payMode: value }
                        })}
                        options={[
                          { label: 'Full Basic', value: 'full_basic' },
                          { label: 'Partial Basic (%)', value: 'partial_basic' },
                          { label: 'Fixed Daily Rate', value: 'fixed_daily_rate' },
                          { label: 'Unpaid (Count Days, Pay Zero)', value: 'unpaid' }
                        ]}
                      />
                    </div>

                    {waitingDaysConfig.ratings.payMode === 'partial_basic' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Partial Percentage (%)
                        </label>
                        <Input
                          type="number"
                          value={waitingDaysConfig.ratings.partialPercentage}
                          onChange={(e) => setWaitingDaysConfig({
                            ...waitingDaysConfig,
                            ratings: { ...waitingDaysConfig.ratings, partialPercentage: parseFloat(e.target.value) || 0 }
                          })}
                          min="0"
                          max="100"
                          step="0.01"
                        />
                      </div>
                    )}

                    {waitingDaysConfig.ratings.payMode === 'fixed_daily_rate' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Fixed Daily Rate (SAR)
                        </label>
                        <Input
                          type="number"
                          value={waitingDaysConfig.ratings.fixedDailyRate}
                          onChange={(e) => setWaitingDaysConfig({
                            ...waitingDaysConfig,
                            ratings: { ...waitingDaysConfig.ratings, fixedDailyRate: parseFloat(e.target.value) || 0 }
                          })}
                          min="0"
                          step="0.01"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            <Button onClick={() => handleSave('waiting-days')} variant="primary">
              <Save className="h-4 w-4 mr-2" />
              Save Waiting Days Settings
            </Button>
          </div>
        </Card>
          </>
        )}

        {/* Create Country Modal */}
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
                  id="gosiEnabled"
                  checked={newCountry.gosiEnabled}
                  onChange={(e) => setNewCountry({ ...newCountry, gosiEnabled: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="gosiEnabled" className="text-sm text-gray-700">
                  Enable GOSI (Social Insurance)
                </label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="eosEnabled"
                  checked={newCountry.eosEnabled}
                  onChange={(e) => setNewCountry({ ...newCountry, eosEnabled: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="eosEnabled" className="text-sm text-gray-700">
                  Enable EOS (End of Service)
                </label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="wpsRequired"
                  checked={newCountry.wpsRequired}
                  onChange={(e) => setNewCountry({ ...newCountry, wpsRequired: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="wpsRequired" className="text-sm text-gray-700">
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
      </div>
    </PageLayout>
  );
};

export default PayrollSettings;

