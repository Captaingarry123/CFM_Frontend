import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Table, Button, Loading, Modal } from '../../../components/common';
import { Download, Eye, ArrowLeft } from 'lucide-react';
import { getAllPayslips, downloadPayslip, getPayslip } from '../services/payrollApi';
import { formatDate, formatCurrency } from '../utils/payrollConstants';
import toast from 'react-hot-toast';

const Payslips = () => {
  const { user, userType, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const isClient = userType === 'client';
  
  // Check payroll permissions
  const hasPayslipView = user?.permissions?.payslipView !== undefined 
    ? user.permissions.payslipView 
    : true;
  
  // Redirect if no permission or if admin (admin can only view dashboard)
  useEffect(() => {
    if (!isClient) {
      // Admin - redirect to dashboard only
      toast.error('Admins can only view the payroll dashboard');
      navigate('/admin/payroll');
      return;
    }
    if (isClient && !hasPayslipView) {
      toast.error('You do not have permission to view payslips');
      navigate('/client/dashboard');
    }
  }, [isClient, hasPayslipView, navigate]);
  
  const [loading, setLoading] = useState(true);
  const [payslips, setPayslips] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    if (isClient && !hasPayslipView) {
      return; // Don't fetch if no permission
    }
    // For now, fetch all payslips
    // In production, this would filter by employee if user is employee
    fetchPayslips();
  }, [currentPage, isClient, hasPayslipView]);

  const fetchPayslips = async () => {
    try {
      setLoading(true);
      // Fetch all payslips for scrollable table
      const response = await getAllPayslips({
        page: 1,
        limit: 1000 // Fetch all for scrollable view
      });
      setPayslips(response.data.payslips || []);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching payslips:', error);
      toast.error(error.response?.data?.message || 'Failed to load payslips');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (id) => {
    try {
      const response = await downloadPayslip(id);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `payslip_${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Payslip downloaded successfully');
    } catch (error) {
      console.error('Error downloading payslip:', error);
      toast.error('Failed to download payslip');
    }
  };

  const handleViewDetails = async (id) => {
    try {
      setLoadingDetails(true);
      const response = await getPayslip(id);
      setSelectedPayslip(response.data);
      setShowDetailsModal(true);
    } catch (error) {
      console.error('Error fetching payslip details:', error);
      toast.error('Failed to load payslip details');
    } finally {
      setLoadingDetails(false);
    }
  };

  // Don't render if client doesn't have permission
  if (isClient && !hasPayslipView) {
    return (
      <PageLayout
        sidebarComponent={isClient ? ClientSidebar : FixedSidebar}
        sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
        sidebarOpen={sidebarOpen}
      >
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-gray-500">You do not have permission to view payslips</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  const columns = [
    {
      key: 'employeeProfile',
      label: 'Employee',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">
            {value?.crew?.fullName || 'N/A'}
          </div>
          <div className="text-sm text-gray-500">
            {value?.crew?.email || 'N/A'}
          </div>
        </div>
      )
    },
    {
      key: 'period',
      label: 'Period',
      render: (value, row) => {
        const runEmployee = row.payrollRunEmployee;
        if (runEmployee?.payrollRun) {
          return `${runEmployee.payrollRun.periodMonth}/${runEmployee.payrollRun.periodYear}`;
        }
        return 'N/A';
      }
    },
    {
      key: 'netSalary',
      label: 'Net Salary',
      render: (value, row) => {
        const runEmployee = row.payrollRunEmployee;
        return formatCurrency(runEmployee?.netSalary || 0);
      }
    },
    {
      key: 'generatedAt',
      label: 'Generated',
      render: (value) => formatDate(value)
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleViewDetails(row._id)}
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDownload(row._id)}
            title="Download Payslip"
          >
            <Download className="h-4 w-4" />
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
      <style>{`
        .payslips-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .payslips-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .payslips-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .payslips-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate(isClient ? '/client/payroll' : '/admin/payroll')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Payslips</h1>
        </div>

        <Card>
          {loading ? (
            <Loading />
          ) : (
            <div 
              className="overflow-x-auto overflow-y-auto payslips-scrollbar" 
              style={{ 
                maxHeight: '550px', // Approximately 10 rows (50px per row + header)
                scrollbarWidth: 'thin',
                scrollbarColor: '#cbd5e1 #f1f5f9'
              }}
            >
              <Table
                columns={columns}
                data={payslips}
                emptyMessage="No payslips found"
              />
            </div>
          )}
        </Card>

        {/* Payslip Details Modal */}
        <Modal
          isOpen={showDetailsModal}
          title="Payslip Details"
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedPayslip(null);
          }}
        >
          {loadingDetails ? (
            <Loading />
          ) : selectedPayslip ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
                  <p className="text-gray-900">
                    {selectedPayslip.employeeProfile?.crew?.fullName || 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
                  <p className="text-gray-900">
                    {selectedPayslip.payrollRunEmployee?.payrollRun 
                      ? `${selectedPayslip.payrollRunEmployee.payrollRun.periodMonth}/${selectedPayslip.payrollRunEmployee.payrollRun.periodYear}`
                      : 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Basic Salary</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.basicSalary || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.grossSalary || 0)}
                  </p>
                </div>
                {selectedPayslip.payrollRunEmployee?.waitingDays && selectedPayslip.payrollRunEmployee.waitingDays.days > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Waiting Days</label>
                    <div className="text-gray-900">
                      <div className="font-medium">{selectedPayslip.payrollRunEmployee.waitingDays.days} days</div>
                      <div className="text-sm text-gray-600">
                        {selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'full_basic' ? 'Full Basic' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'partial_basic' ? 'Partial Basic (%)' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'fixed_daily_rate' ? 'Fixed Daily Rate' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode === 'unpaid' ? 'Unpaid (Count Days, Pay Zero)' :
                         selectedPayslip.payrollRunEmployee.waitingDays.payMode}
                      </div>
                      <div className={`font-medium ${selectedPayslip.payrollRunEmployee.waitingDays.amount > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                        {formatCurrency(selectedPayslip.payrollRunEmployee.waitingDays.amount || 0)}
                      </div>
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GOSI Employee</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.gosiEmployee || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Deductions</label>
                  <p className="text-gray-900">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.totalDeductions || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Net Salary</label>
                  <p className="text-gray-900 font-semibold">
                    {formatCurrency(selectedPayslip.payrollRunEmployee?.netSalary || 0)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Generated At</label>
                  <p className="text-gray-900">
                    {formatDate(selectedPayslip.generatedAt)}
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button
                  variant="primary"
                  onClick={() => handleDownload(selectedPayslip._id)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          ) : null}
        </Modal>
      </div>
    </PageLayout>
  );
};

export default Payslips;

