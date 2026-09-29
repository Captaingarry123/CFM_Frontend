import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Button, Input, Loading, Dropdown, Modal, Table } from '../../../components/common';
import { Plus, Edit, Trash2, Save, X, ArrowLeft } from 'lucide-react';
import { 
  getSalaryStructures,
  createSalaryStructure,
  updateSalaryStructure,
  deleteSalaryStructure,
  getPayrollCountries,
  getAllowances
} from '../services/payrollApi';
import { formatCurrency } from '../utils/payrollConstants';
import toast from 'react-hot-toast';
import { appConfirm } from '../../../utils/appDialog';

const RANK_OPTIONS = [
  'Master',
  'Chief officer',
  'Chief engineer',
  'Second engineer',
  'Second officer',
  'Third engineer',
  'Third officer',
  'Welder',
  'Fitter',
  'Oiler',
  'Bosun',
  'Ab',
  'Deck cadet'
];

const SalaryStructures = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const navigate = useNavigate();
  const isClient = userType === 'client';
  const isAdmin = userType === 'admin';
  
  const [loading, setLoading] = useState(false);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [allowances, setAllowances] = useState([]);
  const [structures, setStructures] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingStructure, setEditingStructure] = useState(null);
  const [formData, setFormData] = useState({
    name: '', // Rank (replaces employeePosition)
    payrollCountry: '',
    basicSalary: '',
    description: '',
    isDefault: false,
    allowances: []
  });

  useEffect(() => {
    fetchPayrollCountries();
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      fetchStructures();
      fetchAllowances();
    }
  }, [selectedCountry]);

  const fetchPayrollCountries = async () => {
    try {
      setLoadingCountries(true);
      const response = await getPayrollCountries();
      const countries = response.data || [];
      setPayrollCountries(countries);
      
      if (countries.length > 0 && !selectedCountry) {
        setSelectedCountry(countries[0]._id || countries[0].id);
      }
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
      toast.error('Failed to load payroll countries');
    } finally {
      setLoadingCountries(false);
    }
  };

  const fetchStructures = async () => {
    if (!selectedCountry) return;
    
    try {
      setLoading(true);
      const response = await getSalaryStructures({ payrollCountry: selectedCountry });
      setStructures(response.data || []);
    } catch (error) {
      console.error('Error fetching salary structures:', error);
      toast.error('Failed to load salary structures');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllowances = async () => {
    if (!selectedCountry) return;
    
    try {
      const response = await getAllowances({ payrollCountry: selectedCountry });
      setAllowances(response.data || []);
    } catch (error) {
      console.error('Error fetching allowances:', error);
    }
  };

  const handleCreate = () => {
    if (!selectedCountry) {
      toast.error('Please select a payroll country first');
      return;
    }
    setFormData({
      name: '',
      payrollCountry: selectedCountry,
      basicSalary: '',
      description: '',
      isDefault: false,
      allowances: []
    });
    setShowCreateModal(true);
  };

  const handleEdit = (structure) => {
    setEditingStructure(structure);
    setFormData({
      name: structure.name,
      name: structure.employeePosition || structure.name, // Use employeePosition or name for backward compatibility
      payrollCountry: structure.payrollCountry._id || structure.payrollCountry,
      basicSalary: structure.basicSalary,
      description: structure.description || '',
      isDefault: structure.isDefault || false,
      allowances: structure.allowances || []
    });
    setShowEditModal(true);
  };

  const handleDelete = async (id) => {
    if (!await appConfirm('Are you sure you want to delete this salary structure?')) {
      return;
    }

    try {
      await deleteSalaryStructure(id);
      toast.success('Salary structure deleted successfully');
      fetchStructures();
    } catch (error) {
      console.error('Error deleting salary structure:', error);
      toast.error(error.response?.data?.message || 'Failed to delete salary structure');
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    // Validation with specific error messages
    console.log('[SALARY STRUCTURE] Form data before validation:', formData);
    console.log('[SALARY STRUCTURE] Selected country:', selectedCountry);
    
    if (!formData.name || formData.name.trim() === '') {
      toast.error('Please select a Rank');
      return;
    }
    
    // Use selectedCountry if payrollCountry is not set in formData
    const countryToUse = formData.payrollCountry || selectedCountry;
    if (!countryToUse || countryToUse.trim() === '') {
      toast.error('Please select a Payroll Country from the dropdown above');
      return;
    }
    
    if (!formData.basicSalary || formData.basicSalary === '' || parseFloat(formData.basicSalary) <= 0) {
      toast.error('Please enter a valid Basic Salary (must be greater than 0)');
      return;
    }
    
    // Ensure payrollCountry is set in formData
    if (!formData.payrollCountry && selectedCountry) {
      formData.payrollCountry = selectedCountry;
    }

    try {
      const payload = {
        name: formData.name, // Use name (rank) as name
        employeePosition: formData.name, // Keep for backward compatibility
        payrollCountry: formData.payrollCountry,
        basicSalary: parseFloat(formData.basicSalary),
        description: formData.description || '',
        isDefault: formData.isDefault || false,
        allowances: formData.allowances.filter(a => a.allowance && a.amount)
      };

      if (editingStructure) {
        await updateSalaryStructure(editingStructure._id, payload);
        toast.success('Salary structure updated successfully');
      } else {
        await createSalaryStructure(payload);
        toast.success('Salary structure created successfully');
      }

      setShowCreateModal(false);
      setShowEditModal(false);
      setEditingStructure(null);
      fetchStructures();
    } catch (error) {
      console.error('Error saving salary structure:', error);
      const errorMessage = error.response?.data?.errors?.[0]?.msg || error.response?.data?.message || 'Failed to save salary structure';
      toast.error(errorMessage);
    }
  };

  const addAllowance = () => {
    setFormData({
      ...formData,
      allowances: [...formData.allowances, { allowance: '', amount: '' }]
    });
  };

  const removeAllowance = (index) => {
    setFormData({
      ...formData,
      allowances: formData.allowances.filter((_, i) => i !== index)
    });
  };

  const updateAllowance = (index, field, value) => {
    const updated = [...formData.allowances];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, allowances: updated });
  };

  const structureColumns = [
    {
      key: 'name',
      label: 'Employee Position',
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          {row.isDefault && (
            <span className="text-xs text-blue-600 font-semibold">(Default)</span>
          )}
        </div>
      )
    },
    {
      key: 'basicSalary',
      label: 'Basic Salary',
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'allowances',
      label: 'Allowances',
      render: (value) => {
        if (!value || value.length === 0) return <span className="text-gray-400">-</span>;
        return (
          <div className="text-sm">
            {value.map((a, i) => (
              <div key={i}>
                {a.allowance?.name || 'N/A'}: {formatCurrency(a.amount || 0)}
              </div>
            ))}
          </div>
        );
      }
    },
    {
      key: 'description',
      label: 'Description',
      render: (value) => value || <span className="text-gray-400">-</span>
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(row)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(row._id)}
          >
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      )
    }
  ];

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
            <h1 className="text-2xl font-bold text-gray-900">Salary Structures</h1>
          </div>
          <Button onClick={handleCreate} variant="primary">
            <Plus className="h-4 w-4 mr-2" />
            Create Structure
          </Button>
        </div>

        <Card>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Payroll Country
            </label>
            {loadingCountries ? (
              <Loading />
            ) : (
              <Dropdown
                value={selectedCountry}
                onChange={(value) => setSelectedCountry(value)}
                options={payrollCountries.map(c => ({
                  label: `${c.name} (${c.code})`,
                  value: c._id || c.id
                }))}
              />
            )}
          </div>

          {loading ? (
            <Loading />
          ) : (
            <Table
              data={structures}
              columns={structureColumns}
              emptyMessage="No salary structures found. Create one to get started."
            />
          )}
        </Card>

        {/* Create Modal */}
        <Modal
          isOpen={showCreateModal}
          title="Create Salary Structure"
          onClose={() => {
            setShowCreateModal(false);
            setFormData({
              name: '',
              payrollCountry: selectedCountry,
              basicSalary: '',
              description: '',
              isDefault: false,
              allowances: []
            });
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rank *
              </label>
              <Dropdown
                value={formData.name}
                onChange={(value) => setFormData({ ...formData, name: value })}
                options={[
                  { label: 'Select Rank', value: '' },
                  ...RANK_OPTIONS.map(rank => ({ label: rank, value: rank }))
                ]}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Basic Salary *
              </label>
              <Input
                type="number"
                value={formData.basicSalary}
                onChange={(e) => setFormData({ ...formData, basicSalary: e.target.value })}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={3}
                placeholder="Optional description"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
              />
              <label className="text-sm text-gray-700">
                Set as default structure for this country
              </label>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Allowances
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={addAllowance}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Allowance
                </Button>
              </div>
              
              {formData.allowances.map((allowance, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Dropdown
                    value={allowance.allowance}
                    onChange={(value) => updateAllowance(index, 'allowance', value)}
                    options={[
                      { label: 'Select Allowance', value: '' },
                      ...allowances.map(a => ({
                        label: `${a.name} (${a.code})`,
                        value: a._id || a.id
                      }))
                    ]}
                    className="flex-1"
                  />
                  <Input
                    type="number"
                    value={allowance.amount}
                    onChange={(e) => updateAllowance(index, 'amount', parseFloat(e.target.value) || '')}
                    placeholder="Amount"
                    min="0"
                    step="0.01"
                    className="w-32"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAllowance(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowCreateModal(false);
                  setFormData({
                    name: '',
                    payrollCountry: selectedCountry,
                    basicSalary: '',
                    description: '',
                    isDefault: false,
                    allowances: []
                  });
                }}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                <Save className="h-4 w-4 mr-2" />
                Create
              </Button>
            </div>
          </form>
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={showEditModal}
          title="Edit Salary Structure"
          onClose={() => {
            setShowEditModal(false);
            setEditingStructure(null);
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rank *
              </label>
              <Dropdown
                value={formData.name}
                onChange={(value) => setFormData({ ...formData, name: value })}
                options={[
                  { label: 'Select Rank', value: '' },
                  ...RANK_OPTIONS.map(rank => ({ label: rank, value: rank }))
                ]}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Basic Salary *
              </label>
              <Input
                type="number"
                value={formData.basicSalary}
                onChange={(e) => setFormData({ ...formData, basicSalary: e.target.value })}
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={3}
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
              />
              <label className="text-sm text-gray-700">
                Set as default structure for this country
              </label>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Allowances
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={addAllowance}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Allowance
                </Button>
              </div>
              
              {formData.allowances.map((allowance, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Dropdown
                    value={allowance.allowance}
                    onChange={(value) => updateAllowance(index, 'allowance', value)}
                    options={[
                      { label: 'Select Allowance', value: '' },
                      ...allowances.map(a => ({
                        label: `${a.name} (${a.code})`,
                        value: a._id || a.id
                      }))
                    ]}
                    className="flex-1"
                  />
                  <Input
                    type="number"
                    value={allowance.amount}
                    onChange={(e) => updateAllowance(index, 'amount', parseFloat(e.target.value) || '')}
                    placeholder="Amount"
                    min="0"
                    step="0.01"
                    className="w-32"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAllowance(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingStructure(null);
                }}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                <Save className="h-4 w-4 mr-2" />
                Update
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageLayout>
  );
};

export default SalaryStructures;

