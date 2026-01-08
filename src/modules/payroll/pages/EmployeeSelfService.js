import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useSidebar } from '../../../contexts/SidebarContext';
import FixedSidebar from '../../../components/FixedSidebar';
import ClientSidebar from '../../../components/ClientSidebar';
import PageLayout from '../../../components/PageLayout';
import { Card, Badge, Button, Loading } from '../../../components/common';
import { 
  FileText, 
  Download,
  DollarSign,
  Calendar,
  User
} from 'lucide-react';
import { 
  getEmployeePayslips, 
  downloadEmployeePayslip, 
  getEmployeeEOSBalance,
  getEmployeeProfile 
} from '../services/payrollApi';
import { formatCurrency, formatDate } from '../utils/payrollConstants';
import toast from 'react-hot-toast';

const EmployeeSelfService = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const isClient = userType === 'client';
  const [loading, setLoading] = useState(true);
  const [payslips, setPayslips] = useState([]);
  const [eosBalance, setEosBalance] = useState(null);
  const [profile, setProfile] = useState(null);
  const [crewId, setCrewId] = useState(null);

  useEffect(() => {
    // Get crew ID from user or query params
    const crewIdFromUser = user?.crewId || user?._id;
    if (crewIdFromUser) {
      setCrewId(crewIdFromUser);
      fetchEmployeeData(crewIdFromUser);
    } else {
      toast.error('Crew ID not found. Please contact administrator.');
      setLoading(false);
    }
  }, [user]);

  const fetchEmployeeData = async (crewId) => {
    try {
      setLoading(true);
      
      const [payslipsRes, eosRes, profileRes] = await Promise.all([
        getEmployeePayslips(crewId),
        getEmployeeEOSBalance(crewId).catch(() => ({ data: null })),
        getEmployeeProfile(crewId).catch(() => ({ data: null }))
      ]);

      setPayslips(payslipsRes.data || []);
      setEosBalance(eosRes.data);
      setProfile(profileRes.data);
    } catch (error) {
      console.error('Error fetching employee data:', error);
      toast.error('Failed to load employee data');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPayslip = async (payslipId) => {
    try {
      const response = await downloadEmployeePayslip(payslipId, crewId);
      
      // Create blob and download
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Payslip_${payslipId}.pdf`;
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
          <h1 className="text-2xl font-bold text-gray-900">My Payroll</h1>
        </div>

        {/* Profile Summary */}
        {profile && (
          <Card>
            <div className="flex items-center gap-4 mb-4">
              <User className="h-6 w-6 text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-900">My Profile</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Basic Salary</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(profile.basicSalary)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nationality</p>
                <p className="text-lg font-semibold text-gray-900">
                  {profile.nationality}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Join Date</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatDate(profile.joinDate)}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* EOS Balance */}
        {eosBalance && (
          <Card>
            <div className="flex items-center gap-4 mb-4">
              <DollarSign className="h-6 w-6 text-green-500" />
              <h2 className="text-lg font-semibold text-gray-900">End of Service Balance</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Accrued Balance</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(eosBalance.accruedBalance || 0)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Years of Service</p>
                <p className="text-2xl font-bold text-gray-900">
                  {eosBalance.yearsOfService?.toFixed(2) || '0.00'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="text-lg font-semibold text-gray-900">
                  {eosBalance.lastUpdated ? formatDate(eosBalance.lastUpdated) : 'N/A'}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Payslips */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-4">
              <FileText className="h-6 w-6 text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-900">My Payslips</h2>
            </div>
          </div>

          {payslips.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No payslips found</p>
          ) : (
            <div className="space-y-3">
              {payslips.map((payslip) => (
                <div
                  key={payslip._id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <Calendar className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {payslip.payrollRunEmployee?.payrollRun?.periodMonth || 'N/A'}/
                        {payslip.payrollRunEmployee?.payrollRun?.periodYear || 'N/A'}
                      </p>
                      <p className="text-sm text-gray-500">
                        Generated: {formatDate(payslip.generatedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        {formatCurrency(payslip.netSalary || 0)}
                      </p>
                      <p className="text-sm text-gray-500">Net Salary</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadPayslip(payslip._id)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </PageLayout>
  );
};

export default EmployeeSelfService;

