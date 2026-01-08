import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Table, Button, Badge, Loading, Modal } from '../../../components/common';
import { 
  ArrowLeft, 
  CheckCircle, 
  Lock, 
  FileText, 
  Download,
  Calculator,
  AlertCircle
} from 'lucide-react';
import { 
  getPayrollRun,
  getPayrollRunEmployees,
  calculatePayrollRun,
  approvePayrollRun,
  lockPayrollRun,
  generatePayslips,
  validateWPSExport,
  exportWPS,
  downloadWPS
} from '../services/payrollApi';
import { formatCurrency, formatDate, getStatusBadgeVariant } from '../utils/payrollConstants';
import { MONTHS } from '../utils/payrollConstants';
import toast from 'react-hot-toast';

const PayrollRunDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const isClient = userType === 'client';
  
  // Redirect admin to dashboard (admin can only view dashboard)
  useEffect(() => {
    if (!isClient) {
      toast.error('Admins can only view the payroll dashboard');
      navigate('/admin/payroll');
    }
  }, [isClient, navigate]);
  
  // Check payroll permissions for clients
  const hasPayrollManage = isClient && (user?.permissions?.payrollManage !== undefined 
    ? user.permissions.payrollManage 
    : false);
  
  const [loading, setLoading] = useState(true);
  const [run, setRun] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [showWPSModal, setShowWPSModal] = useState(false);
  const [wpsValidation, setWpsValidation] = useState(null);
  const [validationErrors, setValidationErrors] = useState(null);

  useEffect(() => {
    fetchRunDetails();
  }, [id]);

  const fetchRunDetails = async () => {
    try {
      setLoading(true);
      const [runResponse, employeesResponse] = await Promise.all([
        getPayrollRun(id),
        getPayrollRunEmployees(id)
      ]);
      setRun(runResponse.data);
      setEmployees(employeesResponse.data.employees || []);
      
      // Load validation errors from run if they exist
      if (runResponse.data?.validationErrors && runResponse.data.validationErrors.length > 0) {
        setValidationErrors({
          isValid: false,
          errors: runResponse.data.validationErrors
        });
      } else {
        setValidationErrors(null);
      }
    } catch (error) {
      console.error('Error fetching payroll run details:', error);
      toast.error('Failed to load payroll run details');
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = async () => {
    if (!window.confirm('Are you sure you want to calculate payroll for all employees?')) {
      return;
    }
    try {
      await calculatePayrollRun(id);
      toast.success('Payroll calculated successfully');
      setValidationErrors(null); // Clear validation errors on success
      fetchRunDetails();
    } catch (error) {
      console.error('Error calculating payroll:', error);
      const errorMessage = error.response?.data?.message || 'Failed to calculate payroll';
      toast.error(errorMessage);
      
      // Store validation errors if they exist
      if (error.response?.data?.validation && !error.response.data.validation.isValid) {
        setValidationErrors(error.response.data.validation);
      } else if (error.response?.data?.validationErrors) {
        // Also check for validationErrors directly in response
        setValidationErrors({
          isValid: false,
          errors: error.response.data.validationErrors
        });
      }
      
      // Refresh to get updated run with validationErrors
      fetchRunDetails();
    }
  };

  const handleApprove = async () => {
    if (!window.confirm('Are you sure you want to approve this payroll run? This will allow payslip generation.')) {
      return;
    }
    try {
      await approvePayrollRun(id);
      toast.success('Payroll run approved successfully');
      fetchRunDetails();
    } catch (error) {
      console.error('Error approving payroll run:', error);
      toast.error(error.response?.data?.message || 'Failed to approve payroll run');
    }
  };

  const handleLock = async () => {
    if (!window.confirm('Are you sure you want to lock this payroll run? This action cannot be undone and will prevent any further edits.')) {
      return;
    }
    try {
      await lockPayrollRun(id);
      toast.success('Payroll run locked successfully');
      fetchRunDetails();
    } catch (error) {
      console.error('Error locking payroll run:', error);
      toast.error(error.response?.data?.message || 'Failed to lock payroll run');
    }
  };

  const handleGeneratePayslips = async () => {
    if (!window.confirm('Generate payslips for all employees in this payroll run?')) {
      return;
    }
    try {
      await generatePayslips(id);
      toast.success('Payslips generated successfully');
      fetchRunDetails();
    } catch (error) {
      console.error('Error generating payslips:', error);
      toast.error(error.response?.data?.message || 'Failed to generate payslips');
    }
  };

  const handleValidateWPS = async () => {
    try {
      const response = await validateWPSExport(id);
      setWpsValidation(response.data);
      setShowWPSModal(true);
    } catch (error) {
      console.error('Error validating WPS export:', error);
      toast.error(error.response?.data?.message || 'Failed to validate WPS export');
    }
  };

  const handleExportWPS = async () => {
    try {
      const response = await downloadWPS(id, 'csv');
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `wps_${run.periodMonth}_${run.periodYear}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('WPS file downloaded successfully');
      setShowWPSModal(false);
    } catch (error) {
      console.error('Error exporting WPS:', error);
      toast.error(error.response?.data?.message || 'Failed to export WPS file');
    }
  };

  const employeeColumns = [
    {
      key: 'employeeProfile',
      label: 'Employee',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">
            {value?.crew?.fullName || 'N/A'}
          </div>
          <div className="text-sm text-gray-500">
            {value?.nationality || 'N/A'}
          </div>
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
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'grossSalary',
      label: 'Gross Salary',
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'gosiEmployee',
      label: 'GOSI Employee',
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'totalDeductions',
      label: 'Total Deductions',
      render: (value) => formatCurrency(value || 0)
    },
    {
      key: 'netSalary',
      label: 'Net Salary',
      render: (value) => (
        <span className="font-semibold text-green-600">
          {formatCurrency(value || 0)}
        </span>
      )
    }
  ];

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

  if (!run) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <div className="text-center py-12">
          <p className="text-gray-500">Payroll run not found</p>
          <Button onClick={() => navigate(isClient ? '/client/payroll/runs' : '/admin/payroll/runs')} className="mt-4">
            Back to Payroll Runs
          </Button>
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
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate(isClient ? '/client/payroll/runs' : '/admin/payroll/runs')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Payroll Run - {MONTHS.find(m => m.value === run.periodMonth)?.label} {run.periodYear}
              </h1>
              <p className="text-sm text-gray-500">
                {run.payrollCountry?.name || 'N/A'} • {run.totalEmployees || 0} employees
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={getStatusBadgeVariant(run.status)}>
              {run.status}
            </Badge>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <p className="text-sm text-gray-600">Total Employees</p>
            <p className="text-2xl font-bold">{run.totalEmployees || 0}</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600">Total Gross</p>
            <p className="text-2xl font-bold">{formatCurrency(run.totalGross || 0)}</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600">Total Deductions</p>
            <p className="text-2xl font-bold">{formatCurrency(run.totalDeductions || 0)}</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600">Total Net</p>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(run.totalNet || 0)}</p>
          </Card>
        </div>

        {/* Validation Errors Display */}
        {(validationErrors && !validationErrors.isValid) && (
          <Card className="border-red-200 bg-red-50">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-red-900 mb-2">Validation Errors</h3>
                <p className="text-sm text-red-700 mb-3">
                  Please fix the following errors before calculating payroll:
                </p>
                <div className="space-y-3">
                  {validationErrors.errors && validationErrors.errors.length > 0 ? (
                    validationErrors.errors.map((error, index) => {
                      // Handle different error formats
                      const errorMessage = typeof error === 'string' ? error : error.message || error.msg || 'Unknown error';
                      const employeeName = error.employeeName || error.crewName || 'Unknown Employee';
                      const field = error.field || 'General';
                      const employeeProfile = error.employeeProfile;
                      
                      return (
                        <div key={index} className="bg-white border border-red-200 rounded p-3">
                          <div className="font-medium text-red-900 text-sm mb-1">
                            {employeeName}
                          </div>
                          <div className="text-sm text-red-700">
                            <span className="font-medium">Field:</span> {field} - {errorMessage}
                          </div>
                          {employeeProfile && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="mt-2 text-xs"
                              onClick={() => navigate(`/client/payroll/profiles?profile=${employeeProfile}`)}
                            >
                              Edit Profile →
                            </Button>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-red-700">No specific errors found</p>
                  )}
                </div>
                {validationErrors.totalEmployees !== undefined && (
                  <div className="mt-3 text-sm text-red-700">
                    <span className="font-medium">Total Employees:</span> {validationErrors.totalEmployees} | 
                    <span className="font-medium ml-2">Valid:</span> {validationErrors.validEmployees || 0}
                  </div>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Admin Read-Only Info Banner */}
        {!isClient && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-blue-900 mb-1">Admin View - Read Only</h3>
                <p className="text-sm text-blue-700">
                  Payroll calculations are managed by clients. You can view payroll run details for monitoring and audit purposes. 
                  Clients calculate salaries, approve runs, and generate payslips.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons - Only for clients with payrollManage permission */}
        {isClient && hasPayrollManage && (
          <Card>
            <div className="flex flex-wrap gap-2">
              {/* Calculate button - Show for draft AND approved (but not locked) */}
              {(run.status === 'draft' || run.status === 'approved') && (
                <Button onClick={handleCalculate} variant="primary">
                  <Calculator className="h-4 w-4 mr-2" />
                  {run.status === 'draft' ? 'Calculate Payroll' : 'Recalculate Payroll'}
                </Button>
              )}
              
              {/* Draft status buttons */}
              {run.status === 'draft' && (
                <>
                  {run.totalEmployees > 0 && !validationErrors && (
                    <Button onClick={handleApprove} variant="primary">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                  )}
                </>
              )}
              
              {/* Approved status buttons */}
              {run.status === 'approved' && (
                <>
                  <Button onClick={handleGeneratePayslips} variant="primary">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Payslips
                  </Button>
                  <Button onClick={handleValidateWPS} variant="secondary">
                    <Download className="h-4 w-4 mr-2" />
                    Export WPS
                  </Button>
                  <Button onClick={handleLock} variant="danger">
                    <Lock className="h-4 w-4 mr-2" />
                    Lock Payroll
                  </Button>
                </>
              )}
              
              {/* Locked status */}
              {run.status === 'locked' && (
                <div className="flex items-center gap-2 text-gray-500">
                  <Lock className="h-4 w-4" />
                  <span>This payroll run is locked and cannot be modified</span>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Employees Table */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Employees</h2>
          {employees.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {run.status === 'draft' ? 'No employees added yet. Click "Calculate Payroll" to add employees.' : 'No employees found'}
            </div>
          ) : (
            <Table
              columns={employeeColumns}
              data={employees}
              emptyMessage="No employees found"
            />
          )}
        </Card>

        {/* WPS Validation Modal */}
        <Modal
          isOpen={showWPSModal}
          title="WPS Export Validation"
          onClose={() => setShowWPSModal(false)}
        >
          {wpsValidation && (
            <div className="space-y-4">
              {wpsValidation.isValid ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-semibold">Validation Passed</span>
                  </div>
                  <p className="text-sm text-green-700 mt-2">
                    All required fields are present. Ready to export WPS file.
                  </p>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-red-800">
                    <AlertCircle className="h-5 w-5" />
                    <span className="font-semibold">Validation Failed</span>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm text-red-700 mb-2">Please fix the following issues:</p>
                    <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                      {wpsValidation.errors?.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              
              {wpsValidation.warnings && wpsValidation.warnings.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-yellow-800 mb-2">Warnings:</p>
                  <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
                    {wpsValidation.warnings.map((warning, index) => (
                      <li key={index}>{warning}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setShowWPSModal(false)}>
                  Close
                </Button>
                {wpsValidation.isValid && (
                  <Button variant="primary" onClick={handleExportWPS}>
                    <Download className="h-4 w-4 mr-2" />
                    Download WPS File
                  </Button>
                )}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </PageLayout>
  );
};

export default PayrollRunDetail;


