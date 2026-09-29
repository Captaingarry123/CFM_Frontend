import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Ship, FileText, ClipboardList, Package, Calendar, Download, Eye, Lock, Users, ChevronDown, ChevronUp, Printer, Trash2 } from 'lucide-react';
import { Card } from '../components/common';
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
  const [tableSearchByStaff, setTableSearchByStaff] = useState({});
  const [tablePageByStaff, setTablePageByStaff] = useState({});
  const rowsPerPage = 10;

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
    setTablePageByStaff((prev) => ({
      ...prev,
      [`${staffId}-${tab}`]: 1
    }));
  };

  const getTableStateKey = (staffId, tabId) => `${staffId}-${tabId}`;

  const getSearchForStaffTab = (staffId, tabId) =>
    tableSearchByStaff[getTableStateKey(staffId, tabId)] || '';

  const setSearchForStaffTab = (staffId, tabId, value) => {
    const key = getTableStateKey(staffId, tabId);
    setTableSearchByStaff((prev) => ({ ...prev, [key]: value }));
    setTablePageByStaff((prev) => ({ ...prev, [key]: 1 }));
  };

  const getPageForStaffTab = (staffId, tabId) => tablePageByStaff[getTableStateKey(staffId, tabId)] || 1;

  const setPageForStaffTab = (staffId, tabId, page) => {
    const key = getTableStateKey(staffId, tabId);
    setTablePageByStaff((prev) => ({ ...prev, [key]: page }));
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
      <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '60px 24px', textAlign: 'center' }}>
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
        <p style={{ marginTop: '16px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Loading data...</p>
      </div>
    );
  }

  const allVessels = getAllVessels();
  const filteredStaffData = getFilteredStaffData();

  return (
    <div>
      {/* Professional Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0f1e3c 0%, #1e3a5f 50%, #2563eb 100%)',
        borderRadius: '16px',
        padding: '28px 32px',
        marginBottom: '24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-30px', right: '-10px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: '-40px', right: '100px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }} />
        <div className="flex items-center justify-between relative" style={{ zIndex: 1 }}>
          <div className="flex items-center gap-4">
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}>
              <Ship className="h-6 w-6" style={{ color: '#ffffff' }} />
            </div>
            <div>
              <h2 style={{ color: '#ffffff', fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>Vessel Outbound Data</h2>
              <p style={{ color: '#94b4d4', fontSize: '14px' }}>View all submitted outbound data from your vessels</p>
            </div>
          </div>
        </div>
      </div>

      {/* Vessel Filter */}
      {allVessels.length > 0 && (
        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <label style={{ fontSize: '14px', fontWeight: '600', color: '#475569', whiteSpace: 'nowrap' }}>Filter by Vessel:</label>
          <select
            value={selectedVessel}
            onChange={(e) => setSelectedVessel(e.target.value)}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '10px 16px',
              minWidth: '220px',
              fontSize: '14px',
              color: '#1e293b',
              background: '#ffffff',
              outline: 'none',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
              appearance: 'auto'
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
          >
            <option value="all">All Vessels</option>
            {allVessels.map(vessel => (
              <option key={vessel._id} value={vessel._id}>{vessel.name}</option>
            ))}
          </select>
        </div>
      )}

      {filteredStaffData.length === 0 ? (
        <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '60px 24px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Ship className="h-7 w-7" style={{ color: '#94a3b8' }} />
          </div>
          <p style={{ fontSize: '16px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>No vessel outbound data found</p>
          <p style={{ fontSize: '13px', color: '#94a3b8' }}>Data will appear here when submitted by staff</p>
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
            const staffTabItems =
              currentTab === 'daily-crew-list'
                ? staff.dailyCrewLists || []
                : currentTab === 'timesheet'
                  ? staff.timesheets || []
                  : currentTab === 'appraisal-reports'
                    ? getAppraisalReports(staff.crewReports || [])
                    : currentTab === 'crew-reports'
                      ? getIncidentAccidentReports(staff.crewReports || [])
                      : staff.provisionsLists || [];
            const staffSearch = getSearchForStaffTab(staff.staffId, currentTab).toLowerCase();
            const getStaffSearchText = (item) => {
              if (currentTab === 'daily-crew-list') {
                return `${item.vessel?.name || ''} ${item.submittedBy?.fullName || ''} ${item.formType || ''}`.toLowerCase();
              }
              if (currentTab === 'timesheet') {
                return `${item.vessel?.name || ''} ${item.crew?.fullName || ''} ${item.periodType || ''}`.toLowerCase();
              }
              if (currentTab === 'appraisal-reports' || currentTab === 'crew-reports') {
                const meta = getCrewReportMeta(item);
                return `${item.vessel?.name || ''} ${meta.crewNames || ''} ${meta.reportTypeLabel || ''} ${meta.reportReferenceNo || ''} ${meta.reportedByName || ''}`.toLowerCase();
              }
              return `${item.vessel?.name || ''} ${item.month || ''}/${item.year || ''} ${item.submittedBy?.fullName || ''}`.toLowerCase();
            };
            const searchedStaffItems = staffTabItems.filter((item) => getStaffSearchText(item).includes(staffSearch));
            const staffTotalPages = Math.max(1, Math.ceil(searchedStaffItems.length / rowsPerPage));
            const staffSafePage = Math.min(getPageForStaffTab(staff.staffId, currentTab), staffTotalPages);
            const staffStartIndex = (staffSafePage - 1) * rowsPerPage;
            const paginatedStaffItems = searchedStaffItems.slice(staffStartIndex, staffStartIndex + rowsPerPage);

            return (
              <div key={staff.staffId} style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden', transition: 'box-shadow 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                <button
                  onClick={() => toggleStaff(staff.staffId)}
                  style={{ width: '100%', padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: isExpanded ? '#f8fafc' : 'transparent', border: 'none', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => { if (!isExpanded) e.currentTarget.style.background = '#f8fafc'; }}
                  onMouseLeave={(e) => { if (!isExpanded) e.currentTarget.style.background = 'transparent'; }}
                >
                  <div className="flex items-center gap-3">
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Users className="h-5 w-5" style={{ color: '#2563eb' }} />
                    </div>
                    <div className="text-left">
                      <h3 style={{ fontWeight: '600', color: '#1e293b', fontSize: '15px' }}>{staff.staffName}</h3>
                      <p style={{ fontSize: '13px', color: '#94a3b8' }}>
                        {staff.vessels?.length || 0} Vessel(s) • {totalItems} Total Items
                      </p>
                    </div>
                  </div>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: isExpanded ? '#eff6ff' : '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" style={{ color: '#2563eb' }} />
                    ) : (
                      <ChevronDown className="h-4 w-4" style={{ color: '#64748b' }} />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div style={{ borderTop: '1px solid #f1f5f9', padding: '20px 22px' }}>
                    {/* Vessel Tags */}
                    {staff.vessels && staff.vessels.length > 0 && (
                      <div style={{ marginBottom: '20px' }}>
                        <p style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Vessels</p>
                        <div className="flex flex-wrap gap-2">
                          {staff.vessels.map(vessel => (
                            <span key={vessel._id} style={{ padding: '5px 14px', background: '#eff6ff', color: '#2563eb', borderRadius: '20px', fontSize: '13px', fontWeight: '500', border: '1px solid #bfdbfe' }}>
                              {vessel.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tabs */}
                    <div style={{ marginBottom: '20px', borderBottom: '2px solid #f1f5f9', display: 'flex', gap: '4px', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {[
                          { id: 'daily-crew-list', label: 'Daily Crew List', icon: ClipboardList, count: staff.dailyCrewLists?.length || 0 },
                          { id: 'timesheet', label: 'Timesheet', icon: FileText, count: staff.timesheets?.length || 0 },
                          { id: 'appraisal-reports', label: 'Appraisal Report', icon: FileText, count: getAppraisalReports(staff.crewReports || []).length },
                          { id: 'crew-reports', label: 'Crew Reports', icon: FileText, count: getIncidentAccidentReports(staff.crewReports || []).length },
                          { id: 'provisions', label: 'Provisions List', icon: Package, count: staff.provisionsLists?.length || 0 }
                        ].map((tab) => {
                          const Icon = tab.icon;
                          const isActive = currentTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              onClick={() => setActiveTabForStaff(staff.staffId, tab.id)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '10px 16px',
                                fontSize: '13px',
                                fontWeight: isActive ? '600' : '500',
                                color: isActive ? '#2563eb' : '#64748b',
                                background: isActive ? '#eff6ff' : 'transparent',
                                border: 'none',
                                borderBottom: isActive ? '2px solid #2563eb' : '2px solid transparent',
                                marginBottom: '-2px',
                                cursor: 'pointer',
                                borderRadius: '8px 8px 0 0',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.color = '#2563eb'; e.currentTarget.style.background = '#f8fafc'; }}}
                              onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}}
                            >
                              <Icon className="h-4 w-4" />
                              {tab.label}
                              <span style={{ padding: '1px 7px', borderRadius: '10px', fontSize: '11px', fontWeight: '600', background: isActive ? '#dbeafe' : '#f1f5f9', color: isActive ? '#2563eb' : '#94a3b8' }}>{tab.count}</span>
                            </button>
                          );
                        })}
                      </div>
                      <input
                        type="text"
                        value={getSearchForStaffTab(staff.staffId, currentTab)}
                        onChange={(e) => setSearchForStaffTab(staff.staffId, currentTab, e.target.value)}
                        placeholder="Search in table..."
                        style={{
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          padding: '8px 12px',
                          minWidth: '220px',
                          fontSize: '13px',
                          marginBottom: '8px'
                        }}
                      />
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
                            {paginatedStaffItems.map((item) => (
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
                        {searchedStaffItems.length === 0 && (
                          <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                              <ClipboardList className="h-5 w-5" style={{ color: '#94a3b8' }} />
                            </div>
                            <p style={{ fontSize: '14px', fontWeight: '500', color: '#64748b' }}>No daily crew lists found</p>
                          </div>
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
                            {paginatedStaffItems.map((item) => (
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
                        {searchedStaffItems.length === 0 && (
                          <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                              <FileText className="h-5 w-5" style={{ color: '#94a3b8' }} />
                            </div>
                            <p style={{ fontSize: '14px', fontWeight: '500', color: '#64748b' }}>No timesheets found</p>
                          </div>
                        )}
                      </div>
                    )}

                    {currentTab === 'appraisal-reports' && (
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
                            {paginatedStaffItems.map((item) => {
                              const meta = getCrewReportMeta(item);
                              return (
                                <tr key={item._id}>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{item.vessel?.name || 'N/A'}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{meta.crewNames}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{meta.reportTypeLabel}</td>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm">{formatDate(meta.reportDate)}</td>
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
                        {searchedStaffItems.length === 0 && (
                          <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                              <FileText className="h-5 w-5" style={{ color: '#94a3b8' }} />
                            </div>
                            <p style={{ fontSize: '14px', fontWeight: '500', color: '#64748b' }}>No appraisal reports found</p>
                          </div>
                        )}
                      </div>
                    )}

                    {currentTab === 'crew-reports' && (() => {
                      const staffIncidentAccidentReports = getIncidentAccidentReports(staff.crewReports || []);
                      const trendData = buildIncidentAccidentTrend(staffIncidentAccidentReports);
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
                      const incidentTotal = staffIncidentAccidentReports.filter((item) => item.reportType === 'Incident').length;
                      const accidentTotal = staffIncidentAccidentReports.filter((item) => item.reportType === 'Accident').length;

                      return (
                        <div className="space-y-4">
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
                                {paginatedStaffItems.map((item) => {
                                  const meta = getCrewReportMeta(item);
                                  return (
                                    <tr key={item._id}>
                                      <td className="px-4 py-2 whitespace-nowrap text-sm">{item.vessel?.name || 'N/A'}</td>
                                      <td className="px-4 py-2 whitespace-nowrap text-sm">{meta.crewNames}</td>
                                      <td className="px-4 py-2 whitespace-nowrap text-sm">{meta.reportTypeLabel}</td>
                                      <td className="px-4 py-2 whitespace-nowrap text-sm">{formatDate(meta.reportDate)}</td>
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
                            {searchedStaffItems.length === 0 && (
                              <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                                  <FileText className="h-5 w-5" style={{ color: '#94a3b8' }} />
                                </div>
                                <p style={{ fontSize: '14px', fontWeight: '500', color: '#64748b' }}>No crew reports found</p>
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                            <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                              <div style={{ padding: '10px 14px', borderBottom: '1px solid #f1f5f9' }}>
                                <p style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>Report Feed</p>
                              </div>
                              <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                                {paginatedStaffItems.map((item) => {
                                  const meta = getCrewReportMeta(item);
                                  return (
                                    <div key={`feed-${item._id}`} style={{ padding: '10px 14px', borderBottom: '1px solid #f8fafc' }}>
                                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{meta.reportTypeLabel}</p>
                                      <p style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>{meta.crewNames}</p>
                                      <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{formatDate(meta.reportDate)}</p>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            <div style={{ border: '1px solid #1e293b', borderRadius: '12px', background: '#020617', color: '#fff' }}>
                              <div style={{ padding: '10px 14px', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p style={{ fontSize: '13px', fontWeight: '600' }}>Incident/Accident Analysis</p>
                                <span style={{ fontSize: '11px', color: '#94a3b8' }}>Last 6 months</span>
                              </div>
                              <div style={{ padding: '12px 14px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '10px' }}>
                                  <div style={{ border: '1px solid rgba(56,189,248,0.3)', borderRadius: '8px', padding: '8px', background: 'rgba(14,165,233,0.12)' }}>
                                    <p style={{ fontSize: '11px', color: '#bae6fd' }}>Incident</p>
                                    <p style={{ fontSize: '22px', fontWeight: '700', color: '#e0f2fe' }}>{incidentTotal}</p>
                                  </div>
                                  <div style={{ border: '1px solid rgba(251,113,133,0.3)', borderRadius: '8px', padding: '8px', background: 'rgba(244,63,94,0.12)' }}>
                                    <p style={{ fontSize: '11px', color: '#fecdd3' }}>Accident</p>
                                    <p style={{ fontSize: '22px', fontWeight: '700', color: '#ffe4e6' }}>{accidentTotal}</p>
                                  </div>
                                </div>
                                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-[220px]">
                                  <defs>
                                    <linearGradient id={`clientIncidentArea-${staff.staffId}`} x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                                    </linearGradient>
                                    <linearGradient id={`clientAccidentArea-${staff.staffId}`} x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="0%" stopColor="#fb7185" stopOpacity="0.4" />
                                      <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
                                    </linearGradient>
                                  </defs>
                                  <polygon points={incidentAreaPoints} fill={`url(#clientIncidentArea-${staff.staffId})`} />
                                  <polygon points={accidentAreaPoints} fill={`url(#clientAccidentArea-${staff.staffId})`} />
                                  <polyline points={incidentPoints} fill="none" stroke="#38bdf8" strokeWidth="4" />
                                  <polyline points={accidentPoints} fill="none" stroke="#fb7185" strokeWidth="4" />
                                  {trendData.map((point, index) => (
                                    <text key={`client-label-${staff.staffId}-${point.month}`} x={getX(index)} y={chartHeight - 6} textAnchor="middle" fill="#94a3b8" fontSize="11">
                                      {point.month}
                                    </text>
                                  ))}
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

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
                            {paginatedStaffItems.map((item) => (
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
                        {searchedStaffItems.length === 0 && (
                          <div style={{ textAlign: 'center', padding: '40px 16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                              <Package className="h-5 w-5" style={{ color: '#94a3b8' }} />
                            </div>
                            <p style={{ fontSize: '14px', fontWeight: '500', color: '#64748b' }}>No provisions lists found</p>
                          </div>
                        )}
                      </div>
                    )}

                    {searchedStaffItems.length > rowsPerPage && (
                      <div className="mt-3 flex items-center justify-between" style={{ fontSize: '12px', color: '#64748b' }}>
                        <p>
                          Showing {staffStartIndex + 1}-{Math.min(staffStartIndex + rowsPerPage, searchedStaffItems.length)} of {searchedStaffItems.length}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setPageForStaffTab(staff.staffId, currentTab, Math.max(1, staffSafePage - 1))}
                            disabled={staffSafePage === 1}
                            style={{
                              padding: '6px 10px',
                              border: '1px solid #cbd5e1',
                              borderRadius: '8px',
                              opacity: staffSafePage === 1 ? 0.6 : 1,
                              cursor: staffSafePage === 1 ? 'not-allowed' : 'pointer',
                              background: '#fff'
                            }}
                          >
                            Previous
                          </button>
                          <span>
                            Page {staffSafePage} / {staffTotalPages}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setPageForStaffTab(
                                staff.staffId,
                                currentTab,
                                Math.min(staffTotalPages, staffSafePage + 1)
                              )
                            }
                            disabled={staffSafePage === staffTotalPages}
                            style={{
                              padding: '6px 10px',
                              border: '1px solid #cbd5e1',
                              borderRadius: '8px',
                              opacity: staffSafePage === staffTotalPages ? 0.6 : 1,
                              cursor: staffSafePage === staffTotalPages ? 'not-allowed' : 'pointer',
                              background: '#fff'
                            }}
                          >
                            Next
                          </button>
                        </div>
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
  );
};

export default ClientVesselOutboundData;