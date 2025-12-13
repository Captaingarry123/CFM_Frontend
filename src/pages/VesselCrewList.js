import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import '../components/PageLayout.css';
import { Ship, ArrowLeft, Download, FileSpreadsheet, UserPlus, X, ChevronDown, Calendar, LogOut, Plane, Eye, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const VesselCrewList = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { vesselId } = useParams();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [vessel, setVessel] = useState(null);
  const [crew, setCrew] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRelieverModal, setShowRelieverModal] = useState(false);
  const [showWorkExtendedModal, setShowWorkExtendedModal] = useState(false);
  const [showSignOffModal, setShowSignOffModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [selectedCrew, setSelectedCrew] = useState(null);
  const [showCrewDetailModal, setShowCrewDetailModal] = useState(false);
  const [crewDetailLoading, setCrewDetailLoading] = useState(false);
  const [viewedCrewDetails, setViewedCrewDetails] = useState(null);
  const [relieverName, setRelieverName] = useState('');
  const [workExtendedDate, setWorkExtendedDate] = useState('');
  const [signOffDate, setSignOffDate] = useState('');
  const [vessels, setVessels] = useState([]);
  const [swapForm, setSwapForm] = useState({
    newVesselId: '',
    swapReason: '',
    effectiveDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    console.log('VesselCrewList mounted, vesselId:', vesselId);
    if (vesselId) {
      fetchCrewList();
      fetchVessels();
    } else {
      console.error('Vessel ID is missing in URL params');
      toast.error('Vessel ID is missing');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vesselId]);

  const fetchVessels = async () => {
    try {
      const response = await api.get('/client/vessels');
      setVessels(response.data?.vessels || []);
    } catch (error) {
      console.error('Error fetching vessels:', error);
    }
  };

  const fetchCrewList = async () => {
    try {
      setLoading(true);
      console.log('Fetching crew list for vessel:', vesselId);
      const response = await api.get(`/client/vessels/${vesselId}/crew`);
      console.log('Crew list response:', response.data);
      setVessel(response.data?.vessel);
      setCrew(response.data?.crew || []);
      
      if (!response.data?.crew || response.data.crew.length === 0) {
        console.log('No crew found for this vessel');
      }
    } catch (error) {
      console.error('Error fetching crew list:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      toast.error(error.response?.data?.message || 'Failed to load crew list');
      setCrew([]);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = async () => {
    try {
      console.log('Starting CSV export for vessel:', vesselId);
      const response = await api.get(`/client/vessels/${vesselId}/crew/export/csv`, {
        responseType: 'blob',
        timeout: 30000 // 30 seconds timeout
      });
      
      console.log('CSV response received:', {
        status: response.status,
        headers: response.headers,
        dataType: typeof response.data,
        dataSize: response.data?.size
      });
      
      // Check if response is actually an error (JSON error in blob)
      if (response.data.type === 'application/json') {
        const text = await response.data.text();
        const errorData = JSON.parse(text);
        throw new Error(errorData.message || 'Export failed');
      }
      
      // Create blob URL and trigger download
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from Content-Disposition header or use default
      // Try both lowercase and original case (headers can be case-sensitive)
      const contentDisposition = response.headers['content-disposition'] || 
                                  response.headers['Content-Disposition'] ||
                                  response.headers.get?.('content-disposition');
      let filename = `${vessel?.name || 'vessel'}_crew_list.csv`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/i);
        if (filenameMatch && filenameMatch[1]) {
          // Remove quotes if present
          filename = filenameMatch[1].replace(/^["']|["']$/g, '');
        }
      }
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('CSV downloaded successfully');
    } catch (error) {
      console.error('Error exporting CSV:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        response: error.response,
        status: error.response?.status
      });
      
      // Try to parse error message from blob if it's a JSON error
      if (error.response?.data && error.response.data instanceof Blob) {
        try {
          const text = await error.response.data.text();
          const errorData = JSON.parse(text);
          toast.error(errorData.message || 'Failed to export CSV');
        } catch {
          toast.error('Failed to export CSV. Please check your connection and try again.');
        }
      } else {
        toast.error(error.response?.data?.message || error.message || 'Failed to export CSV');
      }
    }
  };

  const handleExportExcel = async () => {
    try {
      console.log('Starting Excel export for vessel:', vesselId);
      const response = await api.get(`/client/vessels/${vesselId}/crew/export/excel`, {
        responseType: 'blob',
        timeout: 30000 // 30 seconds timeout
      });
      
      console.log('Excel response received:', {
        status: response.status,
        headers: response.headers,
        dataType: typeof response.data,
        dataSize: response.data?.size
      });
      
      // Check if response is actually an error (JSON error in blob)
      if (response.data.type === 'application/json') {
        const text = await response.data.text();
        const errorData = JSON.parse(text);
        throw new Error(errorData.message || 'Export failed');
      }
      
      // Create blob URL and trigger download
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from Content-Disposition header or use default
      // Try both lowercase and original case (headers can be case-sensitive)
      const contentDisposition = response.headers['content-disposition'] || 
                                  response.headers['Content-Disposition'] ||
                                  response.headers.get?.('content-disposition');
      let filename = `${vessel?.name || 'vessel'}_crew_list.xlsx`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/i);
        if (filenameMatch && filenameMatch[1]) {
          // Remove quotes if present
          filename = filenameMatch[1].replace(/^["']|["']$/g, '');
        }
      }
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Excel downloaded successfully');
    } catch (error) {
      console.error('Error exporting Excel:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        response: error.response,
        status: error.response?.status
      });
      
      // Try to parse error message from blob if it's a JSON error
      if (error.response?.data && error.response.data instanceof Blob) {
        try {
          const text = await error.response.data.text();
          const errorData = JSON.parse(text);
          toast.error(errorData.message || 'Failed to export Excel');
        } catch {
          toast.error('Failed to export Excel. Please check your connection and try again.');
        }
      } else {
        toast.error(error.response?.data?.message || error.message || 'Failed to export Excel');
      }
    }
  };

  const handleActionClick = (crewMember, action) => {
    setSelectedCrew(crewMember);
    
    if (action === 'viewCrew') {
      handleViewCrew(crewMember);
    } else if (action === 'relieverName') {
      setRelieverName(crewMember.relieverName || '');
      setShowRelieverModal(true);
    } else if (action === 'workExtended') {
      setWorkExtendedDate(crewMember.workExtendedDate ? new Date(crewMember.workExtendedDate).toISOString().split('T')[0] : '');
      setShowWorkExtendedModal(true);
    } else if (action === 'signOff') {
      setSignOffDate(crewMember.signOffDate ? new Date(crewMember.signOffDate).toISOString().split('T')[0] : '');
      setShowSignOffModal(true);
    } else if (action === 'swap') {
      const availableVessels = vessels.filter(v => v._id !== vesselId);
      if (availableVessels.length === 0) {
        toast.error('No other vessels available for swap');
        return;
      }
      setSwapForm({
        newVesselId: '',
        swapReason: '',
        effectiveDate: new Date().toISOString().split('T')[0]
      });
      setShowSwapModal(true);
    }
  };

  const handleSaveReliever = async () => {
    if (!relieverName.trim()) {
      toast.error('Please enter reliever name');
      return;
    }
    
    try {
      const response = await api.patch(`/client/vessels/${vesselId}/crew/${selectedCrew._id}`, {
        action: 'relieverName',
        relieverName: relieverName.trim()
      });
      
      toast.success(`Reliever name "${relieverName}" saved for ${selectedCrew.crewName}`);
      setShowRelieverModal(false);
      setRelieverName('');
      setSelectedCrew(null);
      fetchCrewList(); // Refresh the list
    } catch (error) {
      console.error('Error saving reliever name:', error);
      toast.error(error.response?.data?.message || 'Failed to save reliever name');
    }
  };

  const handleSaveWorkExtended = async () => {
    if (!workExtendedDate) {
      toast.error('Please select work extended date');
      return;
    }
    
    try {
      const response = await api.patch(`/client/vessels/${vesselId}/crew/${selectedCrew._id}`, {
        action: 'workExtended',
        workExtendedDate: workExtendedDate
      });
      
      toast.success(`Work extended date saved for ${selectedCrew.crewName}`);
      setShowWorkExtendedModal(false);
      setWorkExtendedDate('');
      setSelectedCrew(null);
      fetchCrewList(); // Refresh the list
    } catch (error) {
      console.error('Error saving work extended:', error);
      toast.error(error.response?.data?.message || 'Failed to save work extended date');
    }
  };

  const handleSaveSignOff = async () => {
    if (!signOffDate) {
      toast.error('Please select sign off date');
      return;
    }
    
    try {
      const response = await api.patch(`/client/vessels/${vesselId}/crew/${selectedCrew._id}`, {
        action: 'signOff',
        signOffDate: signOffDate
      });
      
      toast.success(`Sign off date saved for ${selectedCrew.crewName}`);
      setShowSignOffModal(false);
      setSignOffDate('');
      const savedCrew = selectedCrew;
      setSelectedCrew(null);
      fetchCrewList(); // Refresh the list
      
      // Show option to create flight request
      if (window.confirm('Would you like to create a flight request for this crew member?')) {
        handleCreateFlightRequest(savedCrew);
      }
    } catch (error) {
      console.error('Error saving sign off:', error);
      toast.error(error.response?.data?.message || 'Failed to save sign off date');
    }
  };

  const handleCreateFlightRequest = (crewMember) => {
    // Navigate to flight request form with crew data
    const crewData = {
      crewName: crewMember.crewName || crewMember.crew?.fullName || '',
      passportNumber: crewMember.crew?.documents?.passport?.name || '',
      passportExpiryDate: crewMember.crew?.documents?.passport?.expiryDate || '',
      crewId: crewMember.crew?._id || crewMember.crewId || '',
      crewAssignment: crewMember._id || ''
    };
    
    // Store crew data in sessionStorage to pre-fill form
    sessionStorage.setItem('flightRequestCrewData', JSON.stringify(crewData));
    navigate('/client/flight-requests?action=create');
  };

  const handleViewCrew = async (crewMember) => {
    try {
      setCrewDetailLoading(true);
      setViewedCrewDetails(null);
      setShowCrewDetailModal(true);
      
      // Get crew ID from member
      const crewId = crewMember.crew?._id || crewMember.crewId || crewMember.crew;
      if (!crewId) {
        toast.error('Crew ID not found');
        setShowCrewDetailModal(false);
        return;
      }

      const response = await api.get(`/client/crew/${crewId}`);
      setViewedCrewDetails(response.data);
    } catch (error) {
      console.error('Error fetching crew details:', error);
      toast.error(error.response?.data?.message || 'Failed to load crew details');
      setShowCrewDetailModal(false);
    } finally {
      setCrewDetailLoading(false);
    }
  };

  const handleSaveSwap = async () => {
    if (!swapForm.newVesselId) {
      toast.error('Please select a vessel');
      return;
    }
    
    const crewId = selectedCrew?.crewId || selectedCrew?.crew?._id || selectedCrew?.crew;
    if (!crewId) {
      toast.error('Crew information is missing');
      return;
    }
    
    try {
      const response = await api.post(`/client/crew/${crewId}/swap-vessel`, {
        newVesselId: swapForm.newVesselId,
        swapReason: swapForm.swapReason || undefined,
        effectiveDate: swapForm.effectiveDate || undefined
      });
      
      toast.success(`Crew swapped successfully`);
      setShowSwapModal(false);
      setSwapForm({
        newVesselId: '',
        swapReason: '',
        effectiveDate: new Date().toISOString().split('T')[0]
      });
      setSelectedCrew(null);
      
      if (response.data.assignment?.vessel?._id && response.data.assignment.vessel._id !== vesselId) {
        navigate(`/client/my-fleet/vessel/${response.data.assignment.vessel._id}`);
      } else {
        fetchCrewList();
      }
    } catch (error) {
      console.error('Error swapping crew:', error);
      toast.error(error.response?.data?.message || 'Failed to swap crew');
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateWorkExtendedDays = (workExtendedDate) => {
    if (!workExtendedDate) return null;
    const extendedDate = new Date(workExtendedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    extendedDate.setHours(0, 0, 0, 0);
    const diffTime = today - extendedDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Calculate expiry status with color coding
  const getExpiryStatus = (expiryDate, isPassport = false) => {
    if (!expiryDate) return { status: 'unknown', color: 'gray', days: null };
    
    const expiry = new Date(expiryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (isPassport) {
      // Passport: Red if < 6 months (180 days) - all cases before 6 months should be red
      const sixMonthsInDays = 180;
      if (diffDays < 0) {
        return { status: 'expired', color: 'red', days: diffDays };
      } else if (diffDays < sixMonthsInDays) {
        // All passports expiring before 6 months should be red
        return { status: 'expiring', color: 'red', days: diffDays };
      } else {
        return { status: 'valid', color: 'green', days: diffDays };
      }
    } else {
      // Other certifications: Green if > 45 days, Yellow if 10-45 days, Red if < 10 days
      if (diffDays < 0) {
        return { status: 'expired', color: 'red', days: diffDays };
      } else if (diffDays < 10) {
        return { status: 'expiring', color: 'red', days: diffDays };
      } else if (diffDays < 45) {
        return { status: 'warning', color: 'yellow', days: diffDays };
      } else {
        return { status: 'valid', color: 'green', days: diffDays };
      }
    }
  };

  // Get certification details with expiry status
  const getCertificationDetails = (member) => {
    if (!member || !member.certifications) return [];
    
    const certs = [];
    const certTypes = [
      { key: 'cdc', label: 'CDC', isPassport: false },
      { key: 'coc', label: 'COC', isPassport: false },
      { key: 'huet', label: 'HUET', isPassport: false },
      { key: 'h2s', label: 'H2S', isPassport: false },
      { key: 'stcw', label: 'STCW', isPassport: false },
      { key: 'medicalCertificate', label: 'Medical', isPassport: false },
      { key: 'gmdss', label: 'GMDSS', isPassport: false },
      { key: 'passport', label: 'Passport', isPassport: true }
    ];

    certTypes.forEach(({ key, label, isPassport }) => {
      const cert = member.certifications[key];
      if (cert && cert.expiryDate) {
        const status = getExpiryStatus(cert.expiryDate, isPassport);
        certs.push({ label, status, expiryDate: cert.expiryDate });
      }
    });

    return certs;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex page-layout-stable">
      <ClientSidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
      />
      
      <div className={`flex-1 flex flex-col ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      } transition-all duration-300 overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 py-3">
              <div className="flex items-center">
                <button
                  onClick={() => navigate('/client/my-fleet')}
                  className="mr-3 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Back to My Fleet"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
                <img 
                src="/Crewdex.png?v=1" 
                alt="Crewdex Logo" 
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
              />
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900">{vessel?.name || 'Vessel Crew List'}</h1>
                  {vessel && (
                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                      {vessel.vesselType} {vessel.vesselId && `• ID: ${vessel.vesselId}`}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <button
                  onClick={() => navigate('/client/crew/register', { state: { vesselId } })}
                  className="px-3 sm:px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  <UserPlus className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Add New Crew</span>
                  <span className="sm:hidden">Add</span>
                </button>
                <button
                  onClick={handleExportCSV}
                  className="px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Download CSV</span>
                  <span className="sm:hidden">CSV</span>
                </button>
                <button
                  onClick={handleExportExcel}
                  className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  <FileSpreadsheet className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Download Excel</span>
                  <span className="sm:hidden">Excel</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 py-3 sm:py-4 overflow-x-hidden overflow-y-auto">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 overflow-x-hidden">
            {/* Crew Table */}
            {loading ? (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading crew list...</p>
              </div>
            ) : crew.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow">
               <img 
                src="/Crewdex.png?v=1" 
                alt="Crewdex Logo" 
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
              />
                <p className="text-gray-600">No crew assigned</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-primary-600">
                      <tr>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Crew ID</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Crew Name</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Rank</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Nationality</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Joining Date</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Sign-Off Date</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Status</th>
                        {/* Only show Certification Details header if at least one crew member is not signed off */}
                        {crew.some(m => !m.signOffDate) && (
                          <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider min-w-[200px]">Certification Details</th>
                        )}
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {crew.map((member) => {
                        const crewId = member.crew?._id || member.crewId || member.crew;
                        return (
                        <tr key={member._id} className="hover:bg-gray-50">
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm font-medium text-gray-900 font-mono">
                              {crewId ? crewId.toString().slice(-8) : 'N/A'}
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm font-medium text-gray-900">{member.crewName}</div>
                            {member.relieverName && (
                              <div className="text-xs text-gray-600 mt-1">
                                Reliever: {member.relieverName}
                              </div>
                            )}
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{member.rank}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{member.nationality}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{formatDate(member.joiningDate)}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm text-gray-900">{formatDate(member.signOffDate)}</div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col gap-1">
                              <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full w-fit ${
                                member.status === 'Active' 
                                  ? 'bg-green-100 text-green-800'
                                  : member.status === 'Pending Joining'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : member.status === 'Completed'
                                  ? 'bg-gray-100 text-gray-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {member.status}
                              </span>
                              {member.workExtended && member.workExtendedDate && (
                                <div className="text-xs text-gray-600">
                                  Work Extended: {calculateWorkExtendedDays(member.workExtendedDate)} days
                                </div>
                              )}
                            </div>
                          </td>
                          {/* Certification Details - Only show if NOT signed off */}
                          {!member.signOffDate && (
                            <td className="px-3 sm:px-4 lg:px-6 py-4">
                              <div className="flex flex-wrap gap-1 max-w-xs">
                                {getCertificationDetails(member).length > 0 ? (
                                  getCertificationDetails(member).map((cert, idx) => {
                                    const bgColor = cert.status.color === 'red' ? 'bg-red-400 text-red-800 border-red-200' :
                                                    cert.status.color === 'yellow' ? 'bg-yellow-400 text-yellow-800 border-yellow-200' :
                                                    'bg-green-400 text-green-800 border-green-200';
                                    return (
                                      <span
                                        key={idx}
                                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${bgColor}`}
                                        title={`${cert.label}: ${formatDate(cert.expiryDate)} (${cert.status.days} days)`}
                                      >
                                        {cert.label}
                                      </span>
                                    );
                                  })
                                ) : (
                                  <span className="text-xs text-gray-400">No certifications</span>
                                )}
                              </div>
                            </td>
                          )}
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {member.signOffDate ? (
                              // If signed off: Only show Flight Request button
                              <button
                                onClick={() => handleCreateFlightRequest(member)}
                                className="flex items-center justify-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs w-full"
                                title="Create Flight Request"
                              >
                                <Plane className="h-3 w-3" />
                                <span>Flight Request</span>
                              </button>
                            ) : (
                              // If NOT signed off: Show action dropdown with View option
                              <div className="relative inline-block">
                                <select
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      handleActionClick(member, e.target.value);
                                      e.target.value = ''; // Reset after selection
                                    }
                                  }}
                                  className="text-primary-600 hover:text-primary-900 px-3 py-1 border border-primary-300 rounded-lg hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer appearance-none bg-white pr-8 text-xs"
                                  defaultValue=""
                                >
                                  <option value="" disabled hidden>Select Action</option>
                                  <option value="viewCrew">View Crew</option>
                                  <option value="relieverName">Reliever Name</option>
                                  <option value="workExtended">Work Extended</option>
                                  <option value="swap">Swap</option>
                                  <option value="signOff">Sign Off</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-600 pointer-events-none" />
                              </div>
                            )}
                          </td>
                        </tr>
                      )})}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reliever Name Modal */}
      {showRelieverModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Add Reliever Name</h2>
              <button 
                onClick={() => {
                  setShowRelieverModal(false);
                  setRelieverName('');
                  setSelectedCrew(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Crew Member:</span> {selectedCrew.crewName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Rank:</span> {selectedCrew.rank}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reliever Name *</label>
                <input
                  type="text"
                  value={relieverName}
                  onChange={(e) => setRelieverName(e.target.value)}
                  placeholder="Enter reliever name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowRelieverModal(false);
                  setRelieverName('');
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveReliever}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Work Extended Modal */}
      {showWorkExtendedModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Work Extended</h2>
              <button 
                onClick={() => {
                  setShowWorkExtendedModal(false);
                  setWorkExtendedDate('');
                  setSelectedCrew(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Crew Member:</span> {selectedCrew.crewName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Rank:</span> {selectedCrew.rank}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Work Extended Date *</label>
                <input
                  type="date"
                  value={workExtendedDate}
                  onChange={(e) => setWorkExtendedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowWorkExtendedModal(false);
                  setWorkExtendedDate('');
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveWorkExtended}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign Off Modal */}
      {showSignOffModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Sign Off</h2>
              <button 
                onClick={() => {
                  setShowSignOffModal(false);
                  setSignOffDate('');
                  setSelectedCrew(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Crew Member:</span> {selectedCrew.crewName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Rank:</span> {selectedCrew.rank}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sign Off Date *</label>
                <input
                  type="date"
                  value={signOffDate}
                  onChange={(e) => setSignOffDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowSignOffModal(false);
                  setSignOffDate('');
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSignOff}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Swap Modal */}
      {showSwapModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Swap Crew</h2>
              <button 
                onClick={() => {
                  setShowSwapModal(false);
                  setSwapForm({
                    newVesselId: '',
                    swapReason: '',
                    effectiveDate: new Date().toISOString().split('T')[0]
                  });
                  setSelectedCrew(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Crew Member:</span> {selectedCrew.crewName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Rank:</span> {selectedCrew.rank}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Current Vessel:</span> {vessel?.name || 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Vessel *</label>
                <select
                  value={swapForm.newVesselId}
                  onChange={(e) => setSwapForm({ ...swapForm, newVesselId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                >
                  <option value="">Select vessel</option>
                  {vessels
                    .filter(v => v._id !== vesselId)
                    .map(v => (
                      <option key={v._id} value={v._id}>
                        {v.name} {v.vesselId ? `(${v.vesselId})` : ''}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date *</label>
                <input
                  type="date"
                  value={swapForm.effectiveDate}
                  onChange={(e) => setSwapForm({ ...swapForm, effectiveDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Swap Reason (Optional)</label>
                <textarea
                  value={swapForm.swapReason}
                  onChange={(e) => setSwapForm({ ...swapForm, swapReason: e.target.value })}
                  placeholder="Enter reason for swap"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowSwapModal(false);
                  setSwapForm({
                    newVesselId: '',
                    swapReason: '',
                    effectiveDate: new Date().toISOString().split('T')[0]
                  });
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSwap}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Swap
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Crew Detail Modal */}
      {showCrewDetailModal && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowCrewDetailModal(false);
              setViewedCrewDetails(null);
            }
          }}
        >
          <div className="relative mx-auto pb-5 border w-full max-w-4xl shadow-2xl rounded-xl bg-white max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-300 to-blue-700 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-white text-center flex-1">Crew Profile</h3>
                <button
                  onClick={() => {
                    setShowCrewDetailModal(false);
                    setViewedCrewDetails(null);
                  }}
                  className="text-white hover:text-gray-200 ml-4"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {crewDetailLoading ? (
              <div className="flex flex-col items-center justify-center gap-3 py-16 min-h-[320px] text-center">
                <svg className="animate-spin h-12 w-12 text-blue-600" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
                <p className="text-sm font-medium text-blue-700">Loading crew profile...</p>
              </div>
            ) : viewedCrewDetails ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-5">
                  {/* Personal Information */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Personal Information</h4>
                    <div className="space-y-2">
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Name:</span>
                        <span className="text-gray-900">{viewedCrewDetails.fullName}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Rank:</span>
                        <span className="text-gray-900">{viewedCrewDetails.rank}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Nationality:</span>
                        <span className="text-gray-900">{viewedCrewDetails.nationality}</span>
                      </div>
                      {viewedCrewDetails.dateOfBirth && (
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-32">Date of Birth:</span>
                          <span className="text-gray-900">{formatDate(viewedCrewDetails.dateOfBirth)}</span>
                        </div>
                      )}
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Available:</span>
                        <span className="text-gray-900">{formatDate(viewedCrewDetails.availabilityDate)}</span>
                      </div>
                      {viewedCrewDetails.email && (
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-32">Email:</span>
                          <span className="text-gray-900">{viewedCrewDetails.email}</span>
                        </div>
                      )}
                      {viewedCrewDetails.phone && (
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-32">Phone:</span>
                          <span className="text-gray-900">{viewedCrewDetails.phoneCountryCode} {viewedCrewDetails.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Professional Information */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Professional Information</h4>
                    <div className="space-y-2">
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Vessel Type:</span>
                        <span className="text-gray-900">{viewedCrewDetails.preferredVesselType || viewedCrewDetails.vesselType || 'Not specified'}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Status:</span>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          viewedCrewDetails.status === 'approved' ? 'bg-green-100 text-green-800' :
                          viewedCrewDetails.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {viewedCrewDetails.status || 'Pending'}
                        </span>
                      </div>
                      {viewedCrewDetails.clientCreated && (
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-32">Source:</span>
                          <span className="text-gray-900">Client Created</span>
                        </div>
                      )}
                    </div>

                    {viewedCrewDetails.seaTimeSummary && (
                      <div className="mt-4">
                        <h5 className="font-medium text-gray-700 mb-2">Experience:</h5>
                        <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{viewedCrewDetails.seaTimeSummary}</p>
                      </div>
                    )}

                    {viewedCrewDetails.additionalNotes && (
                      <div className="mt-4">
                        <h5 className="font-medium text-gray-700 mb-2">Additional Notes:</h5>
                        <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded">{viewedCrewDetails.additionalNotes}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Next of Kin Details */}
                {viewedCrewDetails.nextOfKin && (
                  <div className="mt-6 px-5">
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Next of Kin Details</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-40">Full Name:</span>
                          <span className="text-gray-900">{viewedCrewDetails.nextOfKin.fullName || 'N/A'}</span>
                        </div>
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-40">Relationship:</span>
                          <span className="text-gray-900">{viewedCrewDetails.nextOfKin.relationship || 'N/A'}</span>
                        </div>
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-40">Phone:</span>
                          <span className="text-gray-900">
                            {viewedCrewDetails.nextOfKin.phoneCountryCode || ''} {viewedCrewDetails.nextOfKin.phone || 'N/A'}
                          </span>
                        </div>
                        {viewedCrewDetails.nextOfKin.email && (
                          <div className="flex">
                            <span className="font-medium text-gray-700 w-40">Email:</span>
                            <span className="text-gray-900">{viewedCrewDetails.nextOfKin.email}</span>
                          </div>
                        )}
                        <div className="flex md:col-span-2">
                          <span className="font-medium text-gray-700 w-40">Address:</span>
                          <span className="text-gray-900">{viewedCrewDetails.nextOfKin.address || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Uniform Details */}
                {viewedCrewDetails.uniformDetails && (
                  <div className="mt-6 px-5">
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Uniform Details</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-40">Coverall/Boiler suit - size:</span>
                          <span className="text-gray-900">{viewedCrewDetails.uniformDetails.coverallSize || 'N/A'}</span>
                        </div>
                        <div className="flex">
                          <span className="font-medium text-gray-700 w-40">Shoe size:</span>
                          <span className="text-gray-900">{viewedCrewDetails.uniformDetails.shoeSize || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Certifications */}
                {viewedCrewDetails.certifications && (
                  <div className="mt-6 px-5">
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Certifications</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(viewedCrewDetails.certifications).map(([certType, cert]) => {
                        if (!cert || (!cert.issueDate && !cert.expiryDate)) return null;
                        
                        const certLabels = {
                          cdc: 'CDC',
                          coc: 'COC',
                          huet: 'HUET',
                          h2s: 'H2S',
                          stcw: 'STCW',
                          medicalCertificate: 'Medical Certificate',
                          gmdss: 'GMDSS',
                          passport: 'Passport'
                        };

                        return (
                          <div key={certType} className="border border-gray-200 rounded-lg p-3 bg-white">
                            <div className="font-medium text-gray-900 mb-2">{certLabels[certType] || certType}</div>
                            {cert.issueDate && (
                              <div className="text-sm text-gray-600">
                                <span className="font-medium">Issue:</span> {formatDate(cert.issueDate)}
                              </div>
                            )}
                            {cert.expiryDate && (
                              <div className="text-sm text-gray-600">
                                <span className="font-medium">Expiry:</span> {formatDate(cert.expiryDate)}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Documents Section */}
                {viewedCrewDetails.documents && Object.keys(viewedCrewDetails.documents).length > 0 && (
                  <div className="mt-6 px-5">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Available Documents</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(viewedCrewDetails.documents)
                        .filter(([docType, doc]) => {
                          // Only show documents that actually exist and have data
                          return doc && (doc.data || doc.url || doc.name);
                        })
                        .map(([docType, doc]) => {
                          // Document type labels
                          const docLabels = {
                            cv: 'CV',
                            passport: 'Passport',
                            stcw: 'STCW',
                            coc: 'COC',
                            seamanBook: 'Seaman Book',
                            visa: 'Visa',
                            photo: 'Photo',
                            cdc: 'CDC',
                            aramcoApproveLetter: 'Aramco Approve Letter',
                            lastAppraisals: 'Last Appraisals',
                            additionalVisas: 'Additional Visas',
                            adnocApproveLetter: 'ADNOC Approve Letter',
                            marlinsScoreCard: 'Marlins Score Card',
                            nebosh: 'NEBOSH',
                            poshSafety: 'POSH Safety'
                          };

                          const label = docLabels[docType] || docType.replace(/([A-Z])/g, ' $1').trim();
                          const requiredDocs = ['cv', 'passport'];
                          const isRequired = requiredDocs.includes(docType);

                          return (
                            <div key={docType} className="border-2 rounded-xl p-4 border-green-200 bg-gradient-to-br from-green-50 to-green-100 transition-all duration-200 hover:shadow-md">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-2">
                                    <div className="p-2 rounded-lg bg-green-200">
                                      <CheckCircle className="h-5 w-5 text-green-700" />
                                    </div>
                                    <div>
                                      <p className="text-sm font-semibold text-gray-900">{label}</p>
                                      <p className="text-xs text-gray-600">
                                        {isRequired ? 'Required Document' : 'Optional Document'}
                                      </p>
                                      {doc.name && (
                                        <p className="text-xs text-gray-500 mt-1">{doc.name}</p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      {Object.entries(viewedCrewDetails.documents).filter(([docType, doc]) => doc && (doc.data || doc.url || doc.name)).length === 0 && (
                        <div className="col-span-2 text-center py-4">
                          <p className="text-sm text-gray-500">No documents available</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-6 flex justify-end space-x-3 flex-wrap gap-2 px-5">
                  <button
                    onClick={() => {
                      setShowCrewDetailModal(false);
                      setViewedCrewDetails(null);
                    }}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                  >
                    Close
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">No crew details available</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VesselCrewList;

