import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Button, Input, Loading, Dropdown, Modal } from '../../../components/common';
import { Plus, ArrowLeft } from 'lucide-react';
import { 
  getPayrollCountries,
  createPayrollCountry
} from '../services/payrollApi';
import toast from 'react-hot-toast';

const PayrollCountryManagement = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const navigate = useNavigate();
  
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [payrollCountries, setPayrollCountries] = useState([]);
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
    if (userType !== 'admin') {
      navigate('/admin/dashboard');
    }
  }, [userType, navigate]);

  useEffect(() => {
    if (userType === 'admin') {
      fetchPayrollCountries();
    }
  }, [userType]);

  const fetchPayrollCountries = async () => {
    try {
      setLoadingCountries(true);
      const response = await getPayrollCountries();
      const countries = response.data || [];
      setPayrollCountries(countries);
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
      toast.error('Failed to load payroll countries');
    } finally {
      setLoadingCountries(false);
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

  if (userType !== 'admin') {
    return null;
  }

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
      sidebarOpen={sidebarOpen}
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/payroll')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Payroll Country Management</h1>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-blue-900 mb-1">Admin - Payroll Country Management</h3>
              <p className="text-sm text-blue-700">
                Manage payroll countries. Clients can configure payroll settings (GOSI, Waiting Days, etc.) for their selected countries in their dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Payroll Country List */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Payroll Countries</h2>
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
            {loadingCountries ? (
              <Loading />
            ) : (
              <>
                {payrollCountries.length === 0 ? (
                  <p className="text-sm text-amber-600">
                    No payroll countries found. Click "Create Country" to add one.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Currency</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">GOSI</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">EOS</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">WPS</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {payrollCountries.map((country) => (
                          <tr key={country._id || country.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{country.code}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{country.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{country.currency}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {country.gosiEnabled ? '✓' : '✗'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {country.eosEnabled ? '✓' : '✗'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {country.wpsRequired ? '✓' : '✗'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        </Card>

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

export default PayrollCountryManagement;

