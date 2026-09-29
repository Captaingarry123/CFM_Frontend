import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Table, Button, Badge, Modal, Loading, Dropdown, Input } from '../../../components/common';
import { Plus, Eye, CheckCircle, Lock, Calculator, FileText, ArrowLeft } from 'lucide-react';
import { 
  getPayrollRuns,
  getClientPayrollRuns,
  createPayrollRun, 
  calculatePayrollRun, 
  approvePayrollRun, 
  lockPayrollRun,
  getPayrollCountries
} from '../services/payrollApi';
import { formatCurrency, formatDate, getStatusBadgeVariant } from '../utils/payrollConstants';
import { MONTHS } from '../utils/payrollConstants';
import toast from 'react-hot-toast';
import { appConfirm } from '../../../utils/appDialog';

const PayrollRuns = () => {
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
      toast.error('You do not have permission to access payroll');
      navigate('/client/dashboard');
    }
  }, [isClient, hasPayrollView, navigate]);
  
  const [loading, setLoading] = useState(true);
  const [runs, setRuns] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [formData, setFormData] = useState({
    payrollCountry: '',
    periodMonth: new Date().getMonth() + 1,
    periodYear: new Date().getFullYear(),
    notes: ''
  });

  useEffect(() => {
    if (isClient && !hasPayrollView) {
      return; // Don't fetch if no permission
    }
    fetchRuns();
    fetchPayrollCountries();
  }, [currentPage, isClient, hasPayrollView]);

  const fetchPayrollCountries = async () => {
    try {
      setLoadingCountries(true);
      const response = await getPayrollCountries();
      setPayrollCountries(response.data || []);
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
      toast.error('Failed to load payroll countries');
    } finally {
      setLoadingCountries(false);
    }
  };

  const fetchRuns = async () => {
    try {
      setLoading(true);
      // Use client-specific API if client, otherwise use admin API
      const response = isClient 
        ? await getClientPayrollRuns({ page: currentPage, limit: 20 })
        : await getPayrollRuns({ page: currentPage, limit: 20 });
      
      setRuns(response.data.runs || []);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching payroll runs:', error);
      console.error('Error details:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to load payroll runs');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    // Validation
    if (!formData.payrollCountry) {
      toast.error('Please select a payroll country');
      return;
    }
    if (!formData.periodMonth || !formData.periodYear) {
      toast.error('Please select month and year');
      return;
    }

    // Ensure periodMonth and periodYear are integers
    const periodMonth = parseInt(formData.periodMonth);
    const periodYear = parseInt(formData.periodYear);

    if (isNaN(periodMonth) || periodMonth < 1 || periodMonth > 12) {
      toast.error('Invalid month. Please select a valid month (1-12)');
      return;
    }

    if (isNaN(periodYear) || periodYear < 2000 || periodYear > 2100) {
      toast.error('Invalid year. Please enter a valid year (2000-2100)');
      return;
    }

    try {
      await createPayrollRun({
        payrollCountry: formData.payrollCountry,
        periodMonth: periodMonth,
        periodYear: periodYear,
        notes: formData.notes || ''
      });
      toast.success('Payroll run created successfully');
      setShowCreateModal(false);
      // Reset form
      setFormData({
        payrollCountry: '',
        periodMonth: new Date().getMonth() + 1,
        periodYear: new Date().getFullYear(),
        notes: ''
      });
      fetchRuns();
    } catch (error) {
      console.error('Error creating payroll run:', error);
      console.error('Error response:', error.response?.data);
      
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
                  window.location.href = `/client/payroll/runs/${existingRunId}`;
                }}
                className="text-blue-600 hover:text-blue-800 underline text-sm font-semibold self-start"
              >
                Go to existing payroll run →
              </button>
            </div>
          ),
          {
            duration: 8000
          }
        );
        return;
      }
      
      // Show other validation errors
      if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
        const errorMessages = error.response.data.errors.map(e => e.msg || e.message).join(', ');
        toast.error(errorMessages || 'Validation failed');
      } else {
        toast.error(error.response?.data?.message || 'Failed to create payroll run');
      }
    }
  };

  const handleCalculate = async (id) => {
    try {
      await calculatePayrollRun(id);
      toast.success('Payroll calculated successfully');
      fetchRuns();
    } catch (error) {
      console.error('Error calculating payroll:', error);
      toast.error(error.response?.data?.message || 'Failed to calculate payroll');
    }
  };

  const handleApprove = async (id) => {
    if (!await appConfirm('Are you sure you want to approve this payroll run?')) {
      return;
    }
    try {
      await approvePayrollRun(id);
      toast.success('Payroll run approved successfully');
      fetchRuns();
    } catch (error) {
      console.error('Error approving payroll run:', error);
      toast.error(error.response?.data?.message || 'Failed to approve payroll run');
    }
  };

  const handleLock = async (id) => {
    if (!await appConfirm('Are you sure you want to lock this payroll run? This action cannot be undone.')) {
      return;
    }
    try {
      await lockPayrollRun(id);
      toast.success('Payroll run locked successfully');
      fetchRuns();
    } catch (error) {
      console.error('Error locking payroll run:', error);
      toast.error(error.response?.data?.message || 'Failed to lock payroll run');
    }
  };

  const columns = [
    {
      key: 'period',
      label: 'Period',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">
            {MONTHS.find(m => m.value === row.periodMonth)?.label} {row.periodYear}
          </div>
          <div className="text-sm text-gray-500">
            {row.payrollCountry?.name || 'N/A'}
          </div>
        </div>
      )
    },
    {
      key: 'totalEmployees',
      label: 'Employees',
      render: (value) => value || 0
    },
    {
      key: 'totalNet',
      label: 'Total Net',
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge variant={getStatusBadgeVariant(value)}>
          {value}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(isClient ? `/client/payroll/runs/${row._id}` : `/admin/payroll/runs/${row._id}`)}
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Button>
          {/* Calculate/Recalculate button - Show for draft AND approved (but not locked) */}
          {isClient && (row.status === 'draft' || row.status === 'approved') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleCalculate(row._id)}
              title={row.status === 'draft' ? 'Calculate' : 'Recalculate'}
            >
              <Calculator className="h-4 w-4" />
            </Button>
          )}
          {isClient && row.status === 'draft' && row.totalEmployees > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleApprove(row._id)}
              title="Approve"
            >
              <CheckCircle className="h-4 w-4 text-green-500" />
            </Button>
          )}
          {isClient && row.status === 'approved' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleLock(row._id)}
              title="Lock"
            >
              <Lock className="h-4 w-4 text-red-500" />
            </Button>
          )}
        </div>
      )
    }
  ];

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
            <p className="text-gray-500">You do not have permission to access payroll</p>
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
            <h1 className="text-2xl font-bold text-gray-900">Payroll Runs</h1>
          </div>
          {/* Only show create button for clients with payrollManage permission */}
          {isClient && user?.permissions?.payrollManage && (
            <Button onClick={() => setShowCreateModal(true)} variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Run
            </Button>
          )}
        </div>

        {/* Admin Read-Only Info Banner */}
        {!isClient && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-blue-900 mb-1">Admin View - Read Only</h3>
                <p className="text-sm text-blue-700">
                  Payroll runs and salary calculations are managed by clients. You can view payroll runs for monitoring and audit purposes. 
                  Clients create payroll runs and calculate salaries for their crew members.
                </p>
              </div>
            </div>
          </div>
        )}

        <Card>
          {loading ? (
            <Loading />
          ) : (
            <Table
              columns={columns}
              data={runs}
              emptyMessage="No payroll runs found"
            />
          )}
        </Card>

        {/* Create Modal */}
        <Modal
          isOpen={showCreateModal}
          title="Create Payroll Run"
          onClose={() => {
            setShowCreateModal(false);
            // Reset form
            setFormData({
              payrollCountry: '',
              periodMonth: new Date().getMonth() + 1,
              periodYear: new Date().getFullYear(),
              notes: ''
            });
          }}
        >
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
                  <Dropdown
                    value={formData.payrollCountry}
                    onChange={(value) => setFormData({ ...formData, payrollCountry: value })}
                    options={[
                      { label: 'Select Payroll Country', value: '' },
                      ...(payrollCountries.map(country => ({
                        label: `${country.name} (${country.code})`,
                        value: country._id
                      })))
                    ]}
                    required
                  />
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Month *
                  </label>
                  <Dropdown
                    value={formData.periodMonth}
                    onChange={(value) => setFormData({ ...formData, periodMonth: parseInt(value) })}
                    options={MONTHS.map(m => ({ label: m.label, value: m.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Year *
                  </label>
                  <Input
                    type="number"
                    value={formData.periodYear}
                    onChange={(e) => setFormData({ ...formData, periodYear: parseInt(e.target.value) })}
                    min="2000"
                    max="2100"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleCreate}>
                  Create
                </Button>
              </div>
            </div>
        </Modal>
      </div>
    </PageLayout>
  );
};

export default PayrollRuns;

