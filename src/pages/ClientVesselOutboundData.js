import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Ship, FileText, ClipboardList, Package, Calendar, Download, Eye, Lock, Users, ChevronDown, ChevronUp, Printer } from 'lucide-react';
import { Card } from '../components/common';
import ViewModal from '../components/common/ViewModal';

const CLIENT_VESSEL_RANK_ORDER = [
  'Master (Captain)',
  'Chief Engineer',
  'Chief Officer',
  'Second Engineer',
  'Second Officer',
  'Third Engineer',
  'Third Officer',
  'Bosun',
  'AB (Able Seaman)',
  'Oiler',
  'Fitter',
  'Welder',
  'Deck Cadet'
];

const CLIENT_VESSEL_RANK_INDEX = new Map(
  CLIENT_VESSEL_RANK_ORDER.map((rank, index) => [rank, index])
);

const RANK_LABEL_ALIASES = {
  'master': 'Master (Captain)',
  'captain': 'Master (Captain)',
  'master (captain)': 'Master (Captain)',
  'chief engineer': 'Chief Engineer',
  'chief officer': 'Chief Officer',
  'chief mate': 'Chief Officer',
  'second engineer': 'Second Engineer',
  '2nd engineer': 'Second Engineer',
  'second officer': 'Second Officer',
  '2nd officer': 'Second Officer',
  'second mate': 'Second Officer',
  'third engineer': 'Third Engineer',
  '3rd engineer': 'Third Engineer',
  'third officer': 'Third Officer',
  '3rd officer': 'Third Officer',
  'third mate': 'Third Officer',
  'bosun': 'Bosun',
  'ab': 'AB (Able Seaman)',
  'able seaman': 'AB (Able Seaman)',
  'ab (able seaman)': 'AB (Able Seaman)',
  'oiler': 'Oiler',
  'fitter': 'Fitter',
  'welder': 'Welder',
  'deck cadet': 'Deck Cadet'
};

const normalizeRank = (value) => String(value || '').trim().toLowerCase().replace(/[_-]/g, ' ').replace(/\s+/g, ' ');

const getCrewRankLabel = (crew = {}) => {
  const rawRank = String(crew.rankOrRating || crew.rank || '').trim();

  if (!rawRank) {
    return 'N/A';
  }

  return RANK_LABEL_ALIASES[normalizeRank(rawRank)] || rawRank;
};

const getCrewDisplayName = (crew = {}) =>
  `${crew.givenNames || ''} ${crew.familyName || ''}`.trim();

const sortCrewByRankOrder = (crewList = []) => [...crewList].sort((firstCrew, secondCrew) => {
  const firstRank = getCrewRankLabel(firstCrew);
  const secondRank = getCrewRankLabel(secondCrew);
  const firstRankIndex = CLIENT_VESSEL_RANK_INDEX.get(firstRank) ?? Number.MAX_SAFE_INTEGER;
  const secondRankIndex = CLIENT_VESSEL_RANK_INDEX.get(secondRank) ?? Number.MAX_SAFE_INTEGER;

  if (firstRankIndex !== secondRankIndex) {
    return firstRankIndex - secondRankIndex;
  }

  if (firstRankIndex === Number.MAX_SAFE_INTEGER && secondRankIndex === Number.MAX_SAFE_INTEGER) {
    const rankCompare = firstRank.localeCompare(secondRank);
    if (rankCompare !== 0) {
      return rankCompare;
    }
  }

  return getCrewDisplayName(firstCrew).localeCompare(getCrewDisplayName(secondCrew));
});

const ClientVesselOutboundData = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [staffData, setStaffData] = useState([]);
  const [expandedStaff, setExpandedStaff] = useState({});
  const [activeTab, setActiveTab] = useState({});
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [viewType, setViewType] = useState(null);
  const [selectedVessel, setSelectedVessel] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      console.log('[CLIENT VESSEL OUTBOUND DATA] Loading data...');
      const response = await api.get('/client/staff-vessel-outbound-data');
      console.log('[CLIENT VESSEL OUTBOUND DATA] Response:', response.data);
      const staffData = response.data.staffData || [];
      console.log('[CLIENT VESSEL OUTBOUND DATA] Staff data count:', staffData.length);
      staffData.forEach((staff, idx) => {
        console.log(`[CLIENT VESSEL OUTBOUND DATA] Staff ${idx + 1}:`, {
          name: staff.staffName,
          vessels: staff.vessels?.length || 0,
          dailyCrewLists: staff.dailyCrewLists?.length || 0,
          timesheets: staff.timesheets?.length || 0,
          crewReports: staff.crewReports?.length || 0,
          provisionsLists: staff.provisionsLists?.length || 0
        });
      });
      setStaffData(staffData);
    } catch (error) {
      console.error('[CLIENT VESSEL OUTBOUND DATA] Load error:', error);
      console.error('[CLIENT VESSEL OUTBOUND DATA] Error response:', error.response?.data);
      toast.error('Failed to load vessel outbound data');
    } finally {
      setLoading(false);
    }
  };

  const toggleStaff = (staffId) => {
    setExpandedStaff(prev => ({
      ...prev,
      [staffId]: !prev[staffId]
    }));
  };

  const setActiveTabForStaff = (staffId, tab) => {
    setActiveTab(prev => ({
      ...prev,
      [staffId]: tab
    }));
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  };

  const formatDateTime = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  };

  const handleView = (item, type) => {
    if (type === 'daily-crew-list') {
      setSelectedItem({
        ...item,
        crewList: sortCrewByRankOrder(item.crewList || [])
      });
    } else {
      setSelectedItem(item);
    }
    setViewType(type);
    setViewModalOpen(true);
  };

  const handleCloseModal = () => {
    setViewModalOpen(false);
    setSelectedItem(null);
    setViewType(null);
  };

  const handlePrint = () => {
    window.print();
  };

  // Get all unique vessels from all staff
  const getAllVessels = () => {
    const vesselsSet = new Set();
    staffData.forEach(staff => {
      (staff.vessels || []).forEach(vessel => {
        vesselsSet.add(JSON.stringify({ _id: vessel._id, name: vessel.name }));
      });
    });
    return Array.from(vesselsSet).map(v => JSON.parse(v));
  };

  // Filter staff data based on selected vessel
  const getFilteredStaffData = () => {
    if (selectedVessel === 'all') {
      return staffData;
    }

    return staffData.map(staff => {
      // Check if this staff has the selected vessel
      const hasVessel = (staff.vessels || []).some(v => v._id === selectedVessel);
      
      if (!hasVessel) {
        return null; // Skip this staff if they don't have the selected vessel
      }

      // Filter data items for the selected vessel
      return {
        ...staff,
        dailyCrewLists: (staff.dailyCrewLists || []).filter(item => 
          item.vessel?._id === selectedVessel
        ),
        timesheets: (staff.timesheets || []).filter(item => 
          item.vessel?._id === selectedVessel
        ),
        crewReports: (staff.crewReports || []).filter(item => 
          item.vessel?._id === selectedVessel
        ),
        provisionsLists: (staff.provisionsLists || []).filter(item => 
          item.vessel?._id === selectedVessel
        ),
        vessels: (staff.vessels || []).filter(v => v._id === selectedVessel)
      };
    }).filter(Boolean); // Remove null entries
  };

  if (loading) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading data...</p>
        </div>
      </Card>
    );
  }

  const allVessels = getAllVessels();
  const filteredStaffData = getFilteredStaffData();

  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Vessel Outbound Data</h2>
        <p className="text-sm text-gray-600 mt-1">View outbound data from all staff members' vessels</p>
      </div>

      {/* Vessel Filter Dropdown */}
      {allVessels.length > 0 && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Vessel:
          </label>
          <select
            value={selectedVessel}
            onChange={(e) => setSelectedVessel(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Vessels</option>
            {allVessels.map(vessel => (
              <option key={vessel._id} value={vessel._id}>
                {vessel.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {filteredStaffData.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Ship className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <p>No vessel outbound data found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredStaffData.map((staff) => {
            const isExpanded = expandedStaff[staff.staffId];
            const currentTab = activeTab[staff.staffId] || 'daily-crew-list';
            const totalItems = 
              (staff.dailyCrewLists?.length || 0) +
              (staff.timesheets?.length || 0) +
              (staff.crewReports?.length || 0) +
              (staff.provisionsLists?.length || 0);

            return (
              <div key={staff.staffId} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleStaff(staff.staffId)}
                  className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-blue-600" />
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">{staff.staffName}</h3>
                      <p className="text-sm text-gray-600">
                        {staff.vessels?.length || 0} Vessel(s) • {totalItems} Total Items
                      </p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t border-gray-200 p-4">
                    {/* Vessel List */}
                    {staff.vessels && staff.vessels.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Vessels:</h4>
                        <div className="flex flex-wrap gap-2">
                          {staff.vessels.map(vessel => (
                            <span key={vessel._id} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                              {vessel.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tabs */}
                    <div className="border-b border-gray-200 mb-4">
                      <nav className="flex space-x-4">
                        {[
                          { id: 'daily-crew-list', label: 'Daily Crew List', icon: ClipboardList, count: staff.dailyCrewLists?.length || 0 },
                          { id: 'timesheet', label: 'Timesheet', icon: FileText, count: staff.timesheets?.length || 0 },
                          { id: 'crew-reports', label: 'Crew Reports', icon: FileText, count: staff.crewReports?.length || 0 },
                          { id: 'provisions', label: 'Provisions List', icon: Package, count: staff.provisionsLists?.length || 0 }
                        ].map((tab) => {
                          const Icon = tab.icon;
                          const isActive = currentTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              onClick={() => setActiveTabForStaff(staff.staffId, tab.id)}
                              className={`
                                flex items-center gap-2 py-2 px-3 border-b-2 text-sm font-medium
                                ${isActive
                                  ? 'border-blue-600 text-blue-600'
                                  : 'border-transparent text-gray-500 hover:text-gray-700'
                                }
                              `}
                            >
                              <Icon className="h-4 w-4" />
                              {tab.label} ({tab.count})
                            </button>
                          );
                        })}
                      </nav>
                    </div>

                    {/* Tab Content */}
                    {currentTab === 'daily-crew-list' && (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Crew Count</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Submitted By</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {(staff.dailyCrewLists || []).map((item) => (
                              <tr key={item._id}>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.vessel?.name || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{formatDate(item.date)}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.crewList?.length || 0}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                  {item.isLocked ? (
                                    <span className="flex items-center text-red-600">
                                      <Lock className="h-3 w-3 mr-1" />
                                      Locked
                                    </span>
                                  ) : (
                                    <span className="text-green-600">Active</span>
                                  )}
                                </td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.submittedBy?.fullName || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                  <button 
                                    onClick={() => handleView(item, 'daily-crew-list')}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Details"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {(staff.dailyCrewLists || []).length === 0 && (
                          <div className="text-center py-8 text-gray-500 text-sm">No daily crew lists found</div>
                        )}
                      </div>
                    )}

                    {currentTab === 'timesheet' && (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Crew</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Period Type</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date Range</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {(staff.timesheets || []).map((item) => (
                              <tr key={item._id}>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.vessel?.name || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.crew?.fullName || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm capitalize">{item.periodType || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                  {item.dateRange?.startDate && item.dateRange?.endDate
                                    ? `${formatDate(item.dateRange.startDate)} - ${formatDate(item.dateRange.endDate)}`
                                    : 'N/A'}
                                </td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                  {item.isLocked ? (
                                    <span className="flex items-center text-red-600">
                                      <Lock className="h-3 w-3 mr-1" />
                                      Locked
                                    </span>
                                  ) : (
                                    <span className="text-green-600">Active</span>
                                  )}
                                </td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm flex items-center gap-2">
                                  <button 
                                    onClick={() => handleView(item, 'timesheet')}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Details"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </button>
                                  {item.file?.url && (
                                    <a href={item.file.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800" title="Download">
                                      <Download className="h-4 w-4" />
                                    </a>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {(staff.timesheets || []).length === 0 && (
                          <div className="text-center py-8 text-gray-500 text-sm">No timesheets found</div>
                        )}
                      </div>
                    )}

                    {currentTab === 'crew-reports' && (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Crew</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Report Type</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {(staff.crewReports || []).map((item) => {
                              // Get crew name based on report type
                              let crewName = 'N/A';
                              let reportDate = item.createdAt;
                              let reportFile = null;
                              
                              if (item.reportType === 'Appraisal' && item.appraisal) {
                                crewName = item.appraisal.crew?.fullName || 'N/A';
                                reportDate = item.appraisal.appraisalDate || item.createdAt;
                                reportFile = item.appraisal.reportFile;
                              } else if (item.reportType === 'Incident' && item.incident) {
                                const crewNames = item.incident.crewInvolved?.map(c => c.fullName).filter(Boolean) || [];
                                crewName = crewNames.length > 0 ? crewNames.join(', ') : 'N/A';
                                reportDate = item.incident.incidentDate || item.createdAt;
                                reportFile = item.incident.reportFile;
                              } else if (item.reportType === 'Accident' && item.accident) {
                                const crewNames = item.accident.affectedCrew?.map(c => c.fullName).filter(Boolean) || [];
                                crewName = crewNames.length > 0 ? crewNames.join(', ') : 'N/A';
                                reportDate = item.accident.accidentDate || item.createdAt;
                                reportFile = item.accident.reportFile;
                              }
                              
                              return (
                                <tr key={item._id}>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{item.vessel?.name || 'N/A'}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{crewName}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm capitalize">{item.reportType || 'N/A'}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{formatDate(reportDate)}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">
                                    {item.isLocked ? (
                                      <span className="flex items-center text-red-600">
                                        <Lock className="h-3 w-3 mr-1" />
                                        Locked
                                      </span>
                                    ) : (
                                      <span className="text-green-600">Active</span>
                                    )}
                                  </td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm flex items-center gap-2">
                                    <button 
                                      onClick={() => handleView(item, 'crew-report')}
                                      className="text-blue-600 hover:text-blue-800"
                                      title="View Details"
                                    >
                                      <Eye className="h-4 w-4" />
                                    </button>
                                    {reportFile?.url && (
                                      <a href={reportFile.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800" title="Download">
                                        <Download className="h-4 w-4" />
                                      </a>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                        {(staff.crewReports || []).length === 0 && (
                          <div className="text-center py-8 text-gray-500 text-sm">No crew reports found</div>
                        )}
                      </div>
                    )}

                    {currentTab === 'provisions' && (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Month/Year</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Items Count</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Submitted By</th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {(staff.provisionsLists || []).map((item) => (
                              <tr key={item._id}>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.vessel?.name || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.month}/{item.year}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.items?.length || 0}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                  {item.isLocked ? (
                                    <span className="flex items-center text-red-600">
                                      <Lock className="h-3 w-3 mr-1" />
                                      Locked
                                    </span>
                                  ) : (
                                    <span className="text-green-600">Active</span>
                                  )}
                                </td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{item.submittedBy?.fullName || 'N/A'}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                  <button 
                                    onClick={() => handleView(item, 'provisions')}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Details"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {(staff.provisionsLists || []).length === 0 && (
                          <div className="text-center py-8 text-gray-500 text-sm">No provisions lists found</div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* View Modals */}
      {/* Daily Crew List View Modal */}
      <ViewModal
        isOpen={viewModalOpen && viewType === 'daily-crew-list'}
        onClose={handleCloseModal}
        title="Daily Crew List Details"
        size="xl"
        footer={
          <div className="flex justify-end gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors flex items-center gap-2"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
            <button
              onClick={handleCloseModal}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Close
            </button>
          </div>
        }
      >
        {selectedItem && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Vessel</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.vessel?.name || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <p className="mt-1 text-sm text-gray-900">{formatDate(selectedItem.date)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Form Type</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.formType || 'N/A'}</p>
              </div>
              {selectedItem.vesselInfo && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">1.1 Name of ship</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.name || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">1.2 IMO Number</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.imoNumber || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">1.3 Call Sign</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.callSign || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">1.4 Voyage Number</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.voyageNumber || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">2. Port of Arrival/Departure</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.portOfArrivalDeparture || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">3. Date of Arrival/Departure</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.dateOfArrivalDeparture ? formatDate(selectedItem.vesselInfo.dateOfArrivalDeparture) : 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">4. Flag State of ship</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.flagState || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">5. Last port of call</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.vesselInfo.lastPortOfCall || 'N/A'}</p>
                  </div>
                </>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className="mt-1 text-sm">
                  {selectedItem.isLocked ? (
                    <span className="flex items-center text-red-600">
                      <Lock className="h-4 w-4 mr-1" />
                      Locked
                    </span>
                  ) : (
                    <span className="text-green-600">Active</span>
                  )}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Submitted By</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.submittedBy?.fullName || 'N/A'}</p>
              </div>
            </div>
            {selectedItem.crewList && selectedItem.crewList.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Crew List ({selectedItem.crewList.length} members)</label>
                <div className="overflow-x-auto border border-gray-300 rounded-lg" style={{ maxHeight: '600px' }}>
                  <table className="min-w-full divide-y divide-gray-200" style={{ minWidth: '2160px' }}>
                    <thead className="bg-gray-50 sticky top-0 z-10">
                      <tr>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '60px' }}>No.</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>Family Name</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>Given Names</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>Rank or Rating</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>Nationality</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>Date of Birth</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>Place of Birth</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '100px' }}>Gender</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '180px' }}>Nature of ID</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '180px' }}>ID Number</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '130px' }}>Issuing State</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>Expiry Date</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>Onboard Status</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>Signing On Date</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>Signing Off Date</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>Working Hours</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap" style={{ minWidth: '180px' }}>Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedItem.crewList.map((crew, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-3 py-2 text-sm text-center border-r border-gray-300">{crew.sequenceNumber || idx + 1}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.familyName || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.givenNames || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{getCrewRankLabel(crew)}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.nationality || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.dateOfBirth ? formatDate(crew.dateOfBirth) : 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.placeOfBirth || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.gender || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.identityDocument?.nature || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.identityDocument?.number || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.identityDocument?.issuingState || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.identityDocument?.expiryDate ? formatDate(crew.identityDocument.expiryDate) : 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.onboardStatus || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.signingOnDate ? formatDate(crew.signingOnDate) : 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.signingOffDate ? formatDate(crew.signingOffDate) : 'N/A'}</td>
                          <td className="px-3 py-2 text-sm border-r border-gray-300 whitespace-nowrap">{crew.workingHours || 0}</td>
                          <td className="px-3 py-2 text-sm whitespace-nowrap">{crew.remarks || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </ViewModal>

      {/* Timesheet View Modal */}
      <ViewModal
        isOpen={viewModalOpen && viewType === 'timesheet'}
        onClose={handleCloseModal}
        title="Timesheet Details"
        size="lg"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Vessel</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.vessel?.name || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Crew</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.crew?.fullName || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Period Type</label>
                <p className="mt-1 text-sm text-gray-900 capitalize">{selectedItem.periodType || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date Range</label>
                <p className="mt-1 text-sm text-gray-900">
                  {selectedItem.dateRange?.startDate && selectedItem.dateRange?.endDate
                    ? `${formatDate(selectedItem.dateRange.startDate)} - ${formatDate(selectedItem.dateRange.endDate)}`
                    : 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className="mt-1 text-sm">
                  {selectedItem.isLocked ? (
                    <span className="flex items-center text-red-600">
                      <Lock className="h-4 w-4 mr-1" />
                      Locked
                    </span>
                  ) : (
                    <span className="text-green-600">Active</span>
                  )}
                </p>
              </div>
            </div>
            {selectedItem.file?.url && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File</label>
                <a 
                  href={selectedItem.file.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center text-blue-600 hover:text-blue-800"
                >
                  <Download className="h-4 w-4 mr-2" />
                  {selectedItem.file.fileName || 'Download File'}
                </a>
              </div>
            )}
          </div>
        )}
      </ViewModal>

      {/* Crew Report View Modal */}
      <ViewModal
        isOpen={viewModalOpen && viewType === 'crew-report'}
        onClose={handleCloseModal}
        title="Crew Report Details"
        size="lg"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Vessel</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.vessel?.name || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Report Type</label>
                <p className="mt-1 text-sm text-gray-900 capitalize">{selectedItem.reportType || 'N/A'}</p>
              </div>
              {selectedItem.reportType === 'Appraisal' && selectedItem.appraisal && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Crew</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedItem.appraisal.crew?.fullName || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Appraisal Date</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedItem.appraisal.appraisalDate)}</p>
                  </div>
                </>
              )}
              {selectedItem.reportType === 'Incident' && selectedItem.incident && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Incident Date</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedItem.incident.incidentDate)}</p>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Crew Involved</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {selectedItem.incident.crewInvolved?.map(c => c.fullName).filter(Boolean).join(', ') || 'N/A'}
                    </p>
                  </div>
                </>
              )}
              {selectedItem.reportType === 'Accident' && selectedItem.accident && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Accident Date</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(selectedItem.accident.accidentDate)}</p>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Affected Crew</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {selectedItem.accident.affectedCrew?.map(c => c.fullName).filter(Boolean).join(', ') || 'N/A'}
                    </p>
                  </div>
                </>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className="mt-1 text-sm">
                  {selectedItem.isLocked ? (
                    <span className="flex items-center text-red-600">
                      <Lock className="h-4 w-4 mr-1" />
                      Locked
                    </span>
                  ) : (
                    <span className="text-green-600">Active</span>
                  )}
                </p>
              </div>
            </div>
            {((selectedItem.appraisal?.reportFile?.url) || 
              (selectedItem.incident?.reportFile?.url) || 
              (selectedItem.accident?.reportFile?.url)) && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report File</label>
                <a 
                  href={selectedItem.appraisal?.reportFile?.url || selectedItem.incident?.reportFile?.url || selectedItem.accident?.reportFile?.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center text-blue-600 hover:text-blue-800"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </a>
              </div>
            )}
          </div>
        )}
      </ViewModal>

      {/* Provisions List View Modal */}
      <ViewModal
        isOpen={viewModalOpen && viewType === 'provisions'}
        onClose={handleCloseModal}
        title="Provisions List Details"
        size="xl"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Vessel</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.vessel?.name || 'N/A'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Month/Year</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.month}/{selectedItem.year}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className="mt-1 text-sm">
                  {selectedItem.isLocked ? (
                    <span className="flex items-center text-red-600">
                      <Lock className="h-4 w-4 mr-1" />
                      Locked
                    </span>
                  ) : (
                    <span className="text-green-600">Active</span>
                  )}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Submitted By</label>
                <p className="mt-1 text-sm text-gray-900">{selectedItem.submittedBy?.fullName || 'N/A'}</p>
              </div>
            </div>
            {selectedItem.items && selectedItem.items.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Items ({selectedItem.items.length})</label>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 border border-gray-300">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Opening Qty</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Used Qty</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Balance</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Ordered Qty</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedItem.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2 text-sm">{item.item || 'N/A'}</td>
                          <td className="px-3 py-2 text-sm">{item.openingQuantity || 0}</td>
                          <td className="px-3 py-2 text-sm">{item.usedQuantity || 0}</td>
                          <td className={`px-3 py-2 text-sm ${item.balance < 0 ? 'text-red-600' : ''}`}>
                            {item.balance || 0}
                          </td>
                          <td className="px-3 py-2 text-sm">{item.orderedQuantity || 0}</td>
                          <td className="px-3 py-2 text-sm">{item.remarks || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </ViewModal>
    </Card>
  );
};

export default ClientVesselOutboundData;
