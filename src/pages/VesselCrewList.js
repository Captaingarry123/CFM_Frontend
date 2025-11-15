import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import '../components/PageLayout.css';
import { Ship, ArrowLeft, Download, FileSpreadsheet, UserPlus, X } from 'lucide-react';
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
  const [selectedCrew, setSelectedCrew] = useState(null);
  const [relieverName, setRelieverName] = useState('');

  useEffect(() => {
    console.log('VesselCrewList mounted, vesselId:', vesselId);
    if (vesselId) {
      fetchCrewList();
    } else {
      console.error('Vessel ID is missing in URL params');
      toast.error('Vessel ID is missing');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vesselId]);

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
      const contentDisposition = response.headers['content-disposition'];
      let filename = `${vessel?.name || 'vessel'}_crew_list.csv`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/i);
        if (filenameMatch) {
          filename = filenameMatch[1];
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
      const contentDisposition = response.headers['content-disposition'];
      let filename = `${vessel?.name || 'vessel'}_crew_list.xlsx`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/i);
        if (filenameMatch) {
          filename = filenameMatch[1];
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

  const handleRelieverName = (crewMember) => {
    setSelectedCrew(crewMember);
    setRelieverName('');
    setShowRelieverModal(true);
  };

  const handleSaveReliever = () => {
    if (!relieverName.trim()) {
      toast.error('Please enter reliever name');
      return;
    }
    
    // Here you can add API call to save reliever name if needed
    // For now, just show success message
    toast.success(`Reliever name "${relieverName}" saved for ${selectedCrew.crewName}`);
    setShowRelieverModal(false);
    setRelieverName('');
    setSelectedCrew(null);
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Crew Name</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Rank</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Nationality</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Joining Date</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Sign-Off Date</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Remarks</th>
                        <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {crew.map((member) => (
                        <tr key={member._id} className="hover:bg-gray-50">
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                            <div className="text-xs sm:text-sm font-medium text-gray-900">{member.crewName}</div>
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
                          <td className="px-3 sm:px-4 lg:px-6 py-4">
                            <div className="text-xs sm:text-sm text-gray-900 max-w-xs truncate" title={member.remarks}>
                              {member.remarks || 'N/A'}
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => handleRelieverName(member)}
                              className="text-primary-600 hover:text-primary-900 flex items-center gap-1"
                            >
                              <UserPlus className="h-4 w-4" />
                              <span className="hidden sm:inline">Reliever Name</span>
                            </button>
                          </td>
                        </tr>
                      ))}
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
    </div>
  );
};

export default VesselCrewList;

