import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Ship, FileText, ClipboardList, Package, Calendar, Download, Eye, Lock, Printer, Trash2 } from 'lucide-react';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { useSidebar } from '../contexts/SidebarContext';
import ViewModal from '../components/common/ViewModal';
import { appConfirm } from '../utils/appDialog';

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

const StaffVesselOutboundData = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    dailyCrewLists: [],
    timesheets: [],
    crewReports: [],
    provisionsLists: []
  });
  const [activeTab, setActiveTab] = useState('daily-crew-list');
  const [selectedVessel, setSelectedVessel] = useState('all');
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [viewType, setViewType] = useState(null); // 'daily-crew-list', 'timesheet', 'crew-report', 'provisions'
  const [tableSearch, setTableSearch] = useState('');
  const [tablePage, setTablePage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/client/vessel-outbound-data');
      setData(response.data);
    } catch (error) {
      console.error('Load outbound data error:', error);
      toast.error('Failed to load vessel outbound data');
    } finally {
      setLoading(false);
    }
  };

  const getVessels = () => {
    const vessels = new Set();
    [...data.dailyCrewLists, ...data.timesheets, ...data.crewReports, ...data.provisionsLists].forEach(item => {
      if (item.vessel) {
        vessels.add(JSON.stringify({ _id: item.vessel._id, name: item.vessel.name }));
      }
    });
    return Array.from(vessels).map(v => JSON.parse(v));
  };

  const filterByVessel = (items) => {
    if (selectedVessel === 'all') return items;
    return items.filter(item => item.vessel?._id === selectedVessel);
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  };

  const formatDateTime = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  };

  const getAppraisalReports = (reports = []) =>
    reports.filter((item) => item.reportType === 'Appraisal');

  const getIncidentAccidentReports = (reports = []) =>
    reports.filter((item) => item.reportType === 'Incident' || item.reportType === 'Accident');

  const getCrewReportMeta = (item) => {
    const detailedForm = item.incident?.detailedIncidentForm || item.accident?.detailedIncidentForm || {};
    const appraisalForm = item.appraisal?.detailedAppraisalForm || {};
    const reportType = item.reportType || 'N/A';
    const crewNames =
      reportType === 'Appraisal'
        ? item.appraisal?.crew?.fullName || appraisalForm.crewFullName || 'N/A'
        : reportType === 'Incident'
          ? (item.incident?.crewInvolved || []).map((c) => c.fullName || c.name || '').filter(Boolean).join(', ') || detailedForm.crewNamesText || 'N/A'
          : (item.accident?.affectedCrew || []).map((c) => c.fullName || c.name || '').filter(Boolean).join(', ') || detailedForm.crewNamesText || 'N/A';

    const reportDate =
      reportType === 'Appraisal'
        ? item.appraisal?.appraisalDate || item.createdAt
        : reportType === 'Incident'
          ? item.incident?.incidentDate || item.createdAt
          : item.accident?.accidentDate || item.createdAt;

    const reportFile =
      item.appraisal?.reportFile || item.incident?.reportFile || item.accident?.reportFile || null;

    return {
      crewNames,
      reportTypeLabel:
        reportType === 'Appraisal'
          ? 'Appraisal Report'
          : reportType === 'Incident'
            ? 'Incident Report'
            : reportType === 'Accident'
              ? 'Accident Report'
              : 'N/A',
      reportDate,
      reportFile,
      reportReferenceNo:
        reportType === 'Appraisal'
          ? appraisalForm.reportReferenceNo || 'Pending Ref'
          : detailedForm.reportReferenceNo || 'Pending Ref',
      reportedByName:
        reportType === 'Appraisal'
          ? appraisalForm.appraiserFullName || item.submittedBy?.fullName || 'N/A'
          : detailedForm.reportedByName || item.submittedBy?.fullName || 'N/A',
      severityLevel:
        reportType === 'Appraisal'
          ? appraisalForm.overallPerformanceRating || '3 — Satisfactory'
          : detailedForm.severityLevel || 'MEDIUM — MTC / Minor Damage / Near-Miss'
    };
  };

  const buildIncidentAccidentTrend = (sourceReports, monthsCount = 6) => {
    const trendMap = new Map();
    const monthKeys = [];
    for (let index = monthsCount - 1; index >= 0; index -= 1) {
      const cursor = new Date();
      cursor.setDate(1);
      cursor.setHours(0, 0, 0, 0);
      cursor.setMonth(cursor.getMonth() - index);
      const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}`;
      monthKeys.push(key);
      trendMap.set(key, {
        month: cursor.toLocaleString('default', { month: 'short' }),
        incident: 0,
        accident: 0
      });
    }

    sourceReports.forEach((report) => {
      const reportDate =
        report.reportType === 'Incident'
          ? report.incident?.incidentDate || report.createdAt
          : report.accident?.accidentDate || report.createdAt;
      const dateObj = new Date(reportDate);
      if (Number.isNaN(dateObj.getTime())) return;
      const key = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
      if (!trendMap.has(key)) return;
      const current = trendMap.get(key);
      if (report.reportType === 'Incident') current.incident += 1;
      if (report.reportType === 'Accident') current.accident += 1;
    });

    return monthKeys.map((key) => trendMap.get(key));
  };

  const handleView = (item, type) => {
    console.log('[VIEW] Opening modal for:', type, item);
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

  const handleDeleteReport = async (item) => {
    const reportTypeLabel = item?.reportType || 'report';
    if (!await appConfirm(`Delete this ${reportTypeLabel}? This action cannot be undone.`)) return;

    try {
      await api.delete(`/client/vessel-outbound-data/crew-reports/${item._id}`);
      toast.success(`${reportTypeLabel} deleted successfully`);
      await loadData();
    } catch (error) {
      console.error('Delete report error:', error);
      toast.error(error?.response?.data?.message || 'Failed to delete report');
    }
  };

  const handleCloseModal = () => {
    setViewModalOpen(false);
    setSelectedItem(null);
    setViewType(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const vessels = getVessels();
  const incidentAccidentForTable = getIncidentAccidentReports(filterByVessel(data.crewReports));
  const trendData = buildIncidentAccidentTrend(incidentAccidentForTable);
  const trendMax = Math.max(1, ...trendData.map((point) => Math.max(point.incident, point.accident)));
  const chartWidth = 500;
  const chartHeight = 250;
  const chartPadding = 32;
  const chartInnerWidth = chartWidth - chartPadding * 2;
  const chartInnerHeight = chartHeight - chartPadding * 2;
  const pointGap = trendData.length > 1 ? chartInnerWidth / (trendData.length - 1) : chartInnerWidth;
  const getX = (index) => chartPadding + index * pointGap;
  const getY = (value) => chartPadding + chartInnerHeight - (value / trendMax) * chartInnerHeight;
  const incidentPoints = trendData.map((point, index) => `${getX(index)},${getY(point.incident)}`).join(' ');
  const accidentPoints = trendData.map((point, index) => `${getX(index)},${getY(point.accident)}`).join(' ');
  const incidentAreaPoints = `${chartPadding},${chartPadding + chartInnerHeight} ${incidentPoints} ${chartPadding + chartInnerWidth},${chartPadding + chartInnerHeight}`;
  const accidentAreaPoints = `${chartPadding},${chartPadding + chartInnerHeight} ${accidentPoints} ${chartPadding + chartInnerWidth},${chartPadding + chartInnerHeight}`;
  const incidentTotal = incidentAccidentForTable.filter((item) => item.reportType === 'Incident').length;
  const accidentTotal = incidentAccidentForTable.filter((item) => item.reportType === 'Accident').length;

  useEffect(() => {
    setTablePage(1);
  }, [activeTab, selectedVessel, tableSearch]);

  const getTabItems = () => {
    if (activeTab === 'daily-crew-list') return filterByVessel(data.dailyCrewLists);
    if (activeTab === 'timesheet') return filterByVessel(data.timesheets);
    if (activeTab === 'appraisal-reports') return getAppraisalReports(filterByVessel(data.crewReports));
    if (activeTab === 'crew-reports') return getIncidentAccidentReports(filterByVessel(data.crewReports));
    if (activeTab === 'provisions') return filterByVessel(data.provisionsLists);
    return [];
  };

  const getSearchableText = (item) => {
    if (activeTab === 'daily-crew-list') {
      return `${item.vessel?.name || ''} ${item.submittedBy?.fullName || ''} ${item.formType || ''}`;
    }
    if (activeTab === 'timesheet') {
      return `${item.vessel?.name || ''} ${item.crew?.fullName || ''} ${item.periodType || ''}`;
    }
    if (activeTab === 'appraisal-reports' || activeTab === 'crew-reports') {
      const meta = getCrewReportMeta(item);
      return `${item.vessel?.name || ''} ${meta.crewNames || ''} ${meta.reportTypeLabel || ''} ${meta.reportReferenceNo || ''} ${meta.reportedByName || ''}`;
    }
    if (activeTab === 'provisions') {
      return `${item.vessel?.name || ''} ${item.month || ''}/${item.year || ''} ${item.submittedBy?.fullName || ''}`;
    }
    return '';
  };

  const searchedItems = getTabItems().filter((item) =>
    getSearchableText(item).toLowerCase().includes(tableSearch.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(searchedItems.length / rowsPerPage));
  const safePage = Math.min(tablePage, totalPages);
  const startIndex = (safePage - 1) * rowsPerPage;
  const paginatedItems = searchedItems.slice(startIndex, startIndex + rowsPerPage);

  return (
    <PageLayout
      sidebarComponent={ClientSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      header={null}
    >
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Ship className="h-6 w-6 mr-2" />
              Vessel Outbound Data
            </h1>
            <p className="text-gray-600 mt-1">View all submitted outbound data from your vessels</p>
          </div>

          {/* Vessel Filter */}
          {vessels.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Vessel:</label>
              <select
                value={selectedVessel}
                onChange={(e) => setSelectedVessel(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="all">All Vessels</option>
                {vessels.map(vessel => (
                  <option key={vessel._id} value={vessel._id}>{vessel.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <div className="flex items-center justify-between gap-4">
              <nav className="flex space-x-8">
                {[
                  { id: 'daily-crew-list', label: 'Daily Crew List', icon: ClipboardList },
                  { id: 'timesheet', label: 'Timesheet', icon: FileText },
                  { id: 'appraisal-reports', label: 'Appraisal Report', icon: FileText },
                  { id: 'crew-reports', label: 'Crew Reports', icon: FileText },
                  { id: 'provisions', label: 'Provisions List', icon: Package }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`
                        flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm
                        ${isActive
                          ? 'border-blue-600 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }
                      `}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
              <div className="pb-2">
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Search in table..."
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm min-w-[220px]"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading data...</p>
            </div>
          ) : (
            <>
              {/* Daily Crew List Tab */}
              {activeTab === 'daily-crew-list' && (
                <div className="bg-white rounded-lg shadow">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crew Count</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted By</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedItems.map((item) => (
                          <tr key={item._id}>
                            <td className="px-6 py-4 whitespace-nowrap">{item.vessel?.name || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{formatDate(item.date)}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{item.crewList?.length || 0}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {item.isLocked ? (
                                <span className="flex items-center text-red-600">
                                  <Lock className="h-4 w-4 mr-1" />
                                  Locked
                                </span>
                              ) : (
                                <span className="text-green-600">Active</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">{item.submittedBy?.fullName || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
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
                    {searchedItems.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <ClipboardList className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                        <p>No daily crew lists found</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Timesheet Tab */}
              {activeTab === 'timesheet' && (
                <div className="bg-white rounded-lg shadow">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crew</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Range</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedItems.map((item) => (
                          <tr key={item._id}>
                            <td className="px-6 py-4 whitespace-nowrap">{item.vessel?.name || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{item.crew?.fullName || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap capitalize">{item.periodType || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {item.dateRange?.startDate && item.dateRange?.endDate
                                ? `${formatDate(item.dateRange.startDate)} - ${formatDate(item.dateRange.endDate)}`
                                : 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {item.isLocked ? (
                                <span className="flex items-center text-red-600">
                                  <Lock className="h-4 w-4 mr-1" />
                                  Locked
                                </span>
                              ) : (
                                <span className="text-green-600">Active</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap flex items-center gap-2">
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
                    {searchedItems.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                        <p>No timesheets found</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Appraisal Reports Tab */}
              {activeTab === 'appraisal-reports' && (
                <div className="bg-white rounded-lg shadow">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crew</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedItems.map((item) => {
                          const meta = getCrewReportMeta(item);
                          return (
                            <tr key={item._id}>
                              <td className="px-6 py-4 whitespace-nowrap">{item.vessel?.name || 'N/A'}</td>
                              <td className="px-6 py-4 whitespace-nowrap">{meta.crewNames}</td>
                              <td className="px-6 py-4 whitespace-nowrap">{meta.reportTypeLabel}</td>
                              <td className="px-6 py-4 whitespace-nowrap">{formatDate(meta.reportDate)}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                {item.isLocked ? (
                                  <span className="flex items-center text-red-600">
                                    <Lock className="h-4 w-4 mr-1" />
                                    Locked
                                  </span>
                                ) : (
                                  <span className="text-green-600">Active</span>
                                )}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap flex items-center gap-2">
                                <button 
                                  onClick={() => handleView(item, 'crew-report')}
                                  className="text-blue-600 hover:text-blue-800"
                                  title="View Details"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteReport(item)}
                                  className="text-red-600 hover:text-red-800"
                                  title="Delete Report"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                                {meta.reportFile?.url && (
                                  <a href={meta.reportFile.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800" title="Download">
                                    <Download className="h-4 w-4" />
                                  </a>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    {searchedItems.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                        <p>No appraisal reports found</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Crew Reports Tab */}
              {activeTab === 'crew-reports' && (
                <div className="space-y-4">
                  <div className="bg-white rounded-lg shadow">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crew</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {paginatedItems.map((item) => {
                            const meta = getCrewReportMeta(item);
                            return (
                              <tr key={item._id}>
                                <td className="px-6 py-4 whitespace-nowrap">{item.vessel?.name || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{meta.crewNames}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{meta.reportTypeLabel}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{formatDate(meta.reportDate)}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {item.isLocked ? (
                                    <span className="flex items-center text-red-600">
                                      <Lock className="h-4 w-4 mr-1" />
                                      Locked
                                    </span>
                                  ) : (
                                    <span className="text-green-600">Active</span>
                                  )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap flex items-center gap-2">
                                  <button 
                                    onClick={() => handleView(item, 'crew-report')}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="View Details"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteReport(item)}
                                    className="text-red-600 hover:text-red-800"
                                    title="Delete Report"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                  {meta.reportFile?.url && (
                                    <a href={meta.reportFile.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800" title="Download">
                                      <Download className="h-4 w-4" />
                                    </a>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {searchedItems.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                          <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                          <p>No crew reports found</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg shadow border border-slate-100">
                      <div className="px-4 py-3 border-b border-slate-100">
                        <h4 className="text-sm font-semibold text-slate-900">Report Feed</h4>
                      </div>
                      <div className="max-h-[360px] overflow-y-auto divide-y divide-slate-100">
                        {paginatedItems.map((item) => {
                          const meta = getCrewReportMeta(item);
                          return (
                            <div key={`feed-${item._id}`} className="p-3">
                              <p className="text-sm font-semibold text-slate-900">{meta.reportTypeLabel}</p>
                              <p className="text-xs text-slate-600 mt-1">{meta.crewNames}</p>
                              <p className="text-[11px] text-slate-500 mt-1">{formatDate(meta.reportDate)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="rounded-lg shadow border border-slate-800 bg-slate-950 text-white">
                      <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                        <h4 className="text-sm font-semibold">Incident/Accident Analysis</h4>
                        <span className="text-xs text-slate-400">Last 6 months</span>
                      </div>
                      <div className="p-4">
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div className="rounded-lg bg-sky-500/10 border border-sky-400/30 p-2">
                            <p className="text-[11px] text-sky-200">Incident</p>
                            <p className="text-xl font-bold text-sky-100">{incidentTotal}</p>
                          </div>
                          <div className="rounded-lg bg-rose-500/10 border border-rose-400/30 p-2">
                            <p className="text-[11px] text-rose-200">Accident</p>
                            <p className="text-xl font-bold text-rose-100">{accidentTotal}</p>
                          </div>
                        </div>
                        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-[220px]">
                          <defs>
                            <linearGradient id="staffIncidentArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                            </linearGradient>
                            <linearGradient id="staffAccidentArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <polygon points={incidentAreaPoints} fill="url(#staffIncidentArea)" />
                          <polygon points={accidentAreaPoints} fill="url(#staffAccidentArea)" />
                          <polyline points={incidentPoints} fill="none" stroke="#38bdf8" strokeWidth="4" />
                          <polyline points={accidentPoints} fill="none" stroke="#fb7185" strokeWidth="4" />
                          {trendData.map((point, index) => (
                            <text key={`staff-label-${point.month}`} x={getX(index)} y={chartHeight - 6} textAnchor="middle" fill="#94a3b8" fontSize="11">
                              {point.month}
                            </text>
                          ))}
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Provisions List Tab */}
              {activeTab === 'provisions' && (
                <div className="bg-white rounded-lg shadow">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vessel</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month/Year</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items Count</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted By</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedItems.map((item) => (
                          <tr key={item._id}>
                            <td className="px-6 py-4 whitespace-nowrap">{item.vessel?.name || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {item.month}/{item.year}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">{item.items?.length || 0}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {item.isLocked ? (
                                <span className="flex items-center text-red-600">
                                  <Lock className="h-4 w-4 mr-1" />
                                  Locked
                                </span>
                              ) : (
                                <span className="text-green-600">Active</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">{item.submittedBy?.fullName || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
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
                    {searchedItems.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <Package className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                        <p>No provisions lists found</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {!loading && searchedItems.length > rowsPerPage && (
            <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
              <p>
                Showing {startIndex + 1}-{Math.min(startIndex + rowsPerPage, searchedItems.length)} of {searchedItems.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTablePage((prev) => Math.max(1, prev - 1))}
                  disabled={safePage === 1}
                  className="px-3 py-1.5 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span>
                  Page {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setTablePage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={safePage === totalPages}
                  className="px-3 py-1.5 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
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
                {/* Vessel Info */}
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

                {/* Crew List */}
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
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Submitted At</label>
                    <p className="mt-1 text-sm text-gray-900">{formatDateTime(selectedItem.createdAt)}</p>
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
                    <p className="mt-1 text-sm text-gray-900">{getCrewReportMeta(selectedItem).reportTypeLabel}</p>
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
                      {selectedItem.appraisal.remarks && (
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Remarks</label>
                          <p className="mt-1 text-sm text-gray-900">{selectedItem.appraisal.remarks}</p>
                        </div>
                      )}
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
                    <label className="block text-sm font-medium text-gray-700">Report Ref</label>
                    <p className="mt-1 text-sm text-gray-900">{getCrewReportMeta(selectedItem).reportReferenceNo}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Reported By</label>
                    <p className="mt-1 text-sm text-gray-900">{getCrewReportMeta(selectedItem).reportedByName}</p>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Severity</label>
                    <p className="mt-1 text-sm text-gray-900">{getCrewReportMeta(selectedItem).severityLevel}</p>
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
        </div>
      </div>
    </PageLayout>
  );
};

export default StaffVesselOutboundData;
