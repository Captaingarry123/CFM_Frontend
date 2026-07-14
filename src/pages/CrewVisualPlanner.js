import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import ClientSidebar from '../components/ClientSidebar';
import { usePortal } from '../contexts/PortalContext';
import PageLayout from '../components/PageLayout';
import toast from 'react-hot-toast';
import TimelineTable from '../components/planner/TimelineTable';
import CrewPool from '../components/planner/CrewPool';
import TimelineFilters from '../components/planner/TimelineFilters';
import RotationModal from '../components/planner/RotationModal';
import PlannerLegend from '../components/planner/PlannerLegend';
import { Card } from '../components/common';
import { Loading } from '../components/common';
import { Calendar } from 'lucide-react';

const CrewVisualPlanner = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [loading, setLoading] = useState(true);
  const [vessels, setVessels] = useState([]);
  const [ranks, setRanks] = useState([]);
  const [rotations, setRotations] = useState([]);
  const [compliance, setCompliance] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [crewPool, setCrewPool] = useState([]);
  const [crewPoolLoading, setCrewPoolLoading] = useState(true);
  const [rotationConflicts, setRotationConflicts] = useState(new Map());

  // Filters - Multi-select support
  const [selectedVessels, setSelectedVessels] = useState([]);
  const [selectedRanks, setSelectedRanks] = useState([]);
  const [crewSearch, setCrewSearch] = useState('');
  const [showAlertsOnly, setShowAlertsOnly] = useState(false);
  const [timelineZoom, setTimelineZoom] = useState(6); // months
  const [periodFilter, setPeriodFilter] = useState('monthly'); // daily, weekly, monthly, yearly

  // Date range
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)); // 6 months

  // Modal state
  const [selectedRotation, setSelectedRotation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Permissions - Use useMemo to ensure it updates when user changes
  const canEdit = useMemo(() => {
    // Wait for user to be loaded before checking permissions
    if (!user) return false;
    return user.permissions?.assignmentEdit === true;
  }, [user]);

  const canView = useMemo(() => {
    if (!user) return false;
    return user.permissions?.assignmentView !== false;
  }, [user]);

  const canExport = useMemo(() => {
    if (!user) return false;
    return user.permissions?.assignmentExport === true || user.permissions?.assignmentEdit === true;
  }, [user]);

  // Fetch planner data
  const fetchPlannerData = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const response = await api.get('/client/planner/data', {
        params: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString()
        }
      });

      setVessels(response.data.vessels || []);
      setRanks(response.data.ranks || []);
      const fetchedRotations = response.data.rotations || [];
      const virtualRotations = fetchedRotations.filter(r => r.isVirtual);
      console.log(`[Planner Data] Fetched ${fetchedRotations.length} total rotations. (${virtualRotations.length} onboard crew rotations)`);
      if (virtualRotations.length > 0) {
        console.log('[Planner Data] Onboard Crew (Virtual Rotations):', virtualRotations.map(r => ({
          crew: r.crew?.fullName,
          vessel: r.vessel?.name,
          rank: r.rank,
          status: r.status
        })));
      }
      setRotations(fetchedRotations);
      const complianceData = response.data.compliance || [];
      setCompliance(complianceData);
      setVacancies(response.data.vacancies || []);

      // Check conflicts for all rotations
      const conflictsMap = new Map();
      const conflictChecks = (response.data.rotations || []).map(async (rotation) => {
        try {
          const conflictResponse = await api.get('/client/planner/conflicts', {
            params: {
              crewId: rotation.crew._id,
              vesselId: rotation.vessel._id,
              rank: rotation.rank,
              startDate: rotation.startDate,
              endDate: rotation.endDate,
              excludeRotationId: rotation._id
            }
          });
          if (conflictResponse.data.hasConflict) {
            return { id: rotation._id.toString(), data: conflictResponse.data };
          }
        } catch (error) {
          console.error('Error checking conflicts for rotation:', rotation._id, error);
        }
        return null;
      });

      const conflictResults = await Promise.all(conflictChecks);
      for (const res of conflictResults) {
        if (res) conflictsMap.set(res.id, res.data);
      }
      setRotationConflicts(conflictsMap);
    } catch (error) {
      console.error('Error fetching planner data:', error);
      toast.error('Failed to load planner data');
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [startDate, endDate]);

  // Fetch crew pool - support multiple ranks
  const fetchCrewPool = useCallback(async () => {
    try {
      setCrewPoolLoading(true);
      const response = await api.get('/client/planner/crew-pool', {
        params: {
          ranks: selectedRanks.length > 0 ? selectedRanks.join(',') : undefined
        }
      });
      console.log('Crew Pool Response:', response.data); // Debug log
      setCrewPool(response.data.crew || []);
    } catch (error) {
      console.error('Error fetching crew pool:', error);
      console.error('Error details:', error.response?.data); // Debug log
      setCrewPool([]);
    } finally {
      setCrewPoolLoading(false);
    }
  }, [selectedRanks]);

  useEffect(() => {
    if (canView) {
      fetchPlannerData();
    }
  }, [fetchPlannerData, canView]);

  useEffect(() => {
    // Always fetch crew pool immediately on mount and when filters change
    fetchCrewPool();
  }, [fetchCrewPool]);

  // Update date range when zoom changes
  useEffect(() => {
    const newEndDate = new Date(startDate);
    newEndDate.setMonth(newEndDate.getMonth() + timelineZoom);
    setEndDate(newEndDate);
  }, [timelineZoom, startDate]);

  // Update date range when start date changes
  useEffect(() => {
    if (startDate && endDate && startDate > endDate) {
      // If start date is after end date, adjust end date
      const newEndDate = new Date(startDate);
      newEndDate.setMonth(newEndDate.getMonth() + timelineZoom);
      setEndDate(newEndDate);
    }
  }, [startDate, timelineZoom]);

  // Filter rotations based on filters (multi-select support)
  const filteredRotations = rotations.filter(rotation => {
    // Date range filter - Check if rotation overlaps with selected date range
    if (startDate && endDate) {
      const rotationStart = new Date(rotation.startDate);
      const rotationEnd = new Date(rotation.endDate);
      const filterStart = new Date(startDate);
      const filterEnd = new Date(endDate);

      // Rotation must overlap with date range (not completely outside)
      // Rotation overlaps if: rotationStart <= filterEnd AND rotationEnd >= filterStart
      if (rotationStart > filterEnd || rotationEnd < filterStart) {
        return false;
      }
    }

    // Multi-select vessel filter
    if (selectedVessels.length > 0 && !selectedVessels.includes(rotation.vessel._id.toString())) {
      return false;
    }

    // Multi-select rank filter
    if (selectedRanks.length > 0 && !selectedRanks.includes(rotation.rank)) {
      return false;
    }

    // Crew search filter
    if (crewSearch && !rotation.crew.fullName.toLowerCase().includes(crewSearch.toLowerCase())) {
      return false;
    }

    // Alerts only filter
    if (showAlertsOnly) {
      const rotationCompliance = compliance.find(c => c.rotationId === rotation._id.toString());
      if (!rotationCompliance || rotationCompliance.status === 'compliant') {
        return false;
      }
    }

    return true;
  });

  // Filter vessels and ranks for display based on selections
  const filteredVessels = selectedVessels.length > 0
    ? vessels.filter(v => selectedVessels.includes(v._id.toString()))
    : vessels;

  const filteredRanks = selectedRanks.length > 0
    ? ranks.filter(r => selectedRanks.includes(r))
    : ranks;

  // Handle rotation bar click
  const handleRotationClick = (rotation) => {
    // If it's a new rotation (clicked on empty cell), set up new rotation data
    if (rotation.isNew) {
      setSelectedRotation({
        vessel: rotation.vessel,
        rank: rotation.rank,
        startDate: rotation.startDate,
        endDate: new Date(new Date(rotation.startDate).getTime() + 180 * 24 * 60 * 60 * 1000).toISOString(), // Default 6 months
        status: 'planned'
      });
    } else {
      setSelectedRotation(rotation);
    }
    setIsModalOpen(true);
  };

  // Handle rotation save
  const handleRotationSave = async (rotationData) => {
    try {
      const isVirtual = rotationData._id && rotationData._id.toString().startsWith('onboard-');

      if (rotationData._id && !isVirtual) {
        // Update existing rotation
        await api.put(`/client/planner/rotation/${rotationData._id}`, rotationData);
        toast.success('Rotation updated successfully');
      } else {
        // Create new rotation (from scratch or from virtual)
        const dataToSave = { ...rotationData };
        if (isVirtual) delete dataToSave._id; // Remove virtual ID so backend creates a new real one

        await api.post('/client/planner/rotation', dataToSave);
        toast.success(isVirtual ? 'Rotation confirmed and saved successfully' : 'Rotation created successfully');
      }
      setIsModalOpen(false);
      setSelectedRotation(null);
      fetchPlannerData(false);
    } catch (error) {
      console.error('Error saving rotation:', error);
      toast.error(error.response?.data?.message || 'Failed to save rotation');
    }
  };

  // Handle rotation delete
  const handleRotationDelete = async (rotationId) => {
    try {
      await api.delete(`/client/planner/rotation/${rotationId}`);
      toast.success('Rotation deleted successfully');
      setIsModalOpen(false);
      setSelectedRotation(null);
      fetchPlannerData(false);
    } catch (error) {
      console.error('Error deleting rotation:', error);
      toast.error('Failed to delete rotation');
    }
  };

  // Handle rotation drag move (reschedule and/or reassign vessel/rank)
  const handleRotationDragMove = async (rotation, newStartDate, newEndDate, newVesselId = null, newRank = null) => {
    if (!canEdit) {
      toast.error('You do not have permission to edit rotations');
      return;
    }

    try {
      // Check if vessel or rank changed
      const vesselChanged = newVesselId && newVesselId !== rotation.vessel?._id?.toString() && newVesselId !== rotation.vessel?._id;
      const rankChanged = newRank && newRank !== rotation.rank;

      const updatedRotation = {
        ...rotation,
        startDate: newStartDate.toISOString(),
        endDate: newEndDate.toISOString()
      };

      // Update vessel if changed
      if (vesselChanged) {
        const targetVessel = vessels.find(v => {
          const vId = v._id?.toString() || v._id;
          return vId === newVesselId;
        });
        if (targetVessel) {
          updatedRotation.vessel = targetVessel._id || targetVessel._id?.toString();
          updatedRotation.vesselName = targetVessel.name;
        }
      }

      // Update rank if changed
      if (rankChanged) {
        updatedRotation.rank = newRank;
      }

      await api.put(`/client/planner/rotation/${rotation._id}`, updatedRotation);

      // Show appropriate success message
      if (vesselChanged && rankChanged) {
        toast.success('Rotation moved to new vessel and rank successfully');
      } else if (vesselChanged) {
        toast.success('Rotation moved to new vessel successfully');
      } else if (rankChanged) {
        toast.success('Rotation moved to new rank successfully');
      } else {
        toast.success('Rotation rescheduled successfully');
      }

      // Refresh data to show updated rotation
      await fetchPlannerData(false);
    } catch (error) {
      console.error('Error moving/rescheduling rotation:', error);
      toast.error(error.response?.data?.message || 'Failed to move/reschedule rotation');
      // Refresh data to revert visual changes
      await fetchPlannerData(false);
    }
  };

  // Handle drag-drop assignment
  const handleDrop = async (crewId, vesselId, rank, date) => {
    console.log('handleDrop called:', { crewId, vesselId, rank, date, canEdit, userPermissions: user?.permissions });

    if (!canEdit) {
      console.warn('Permission denied - canEdit is false');
      toast.error('You do not have permission to assign crew. Please contact admin to enable assignmentEdit permission.');
      return;
    }

    if (!crewId || !vesselId || !rank || !date) {
      console.error('Missing data:', { crewId, vesselId, rank, date });
      toast.error('Missing information for assignment');
      return;
    }

    try {
      console.log('handleDrop API call starting:', { crewId, vesselId, rank, date: date.toISOString() });

      // Calculate end date (default 6 months)
      const endDate = new Date(date);
      endDate.setMonth(endDate.getMonth() + 6);

      const requestData = {
        crewId,
        vesselId,
        rank,
        startDate: date.toISOString(),
        endDate: endDate.toISOString()
      };

      console.log('Sending API request:', requestData);

      const response = await api.post('/client/planner/assign', requestData);

      console.log('API Response:', response.data);

      if (response.data.conflicts?.hasConflict) {
        const conflictMessages = response.data.conflicts?.conflicts?.map(c => c.message).join(', ') || 'Conflicts detected';
        toast.error(`Conflicts detected: ${conflictMessages}`, { duration: 5000 });
        // Still open modal to show conflicts if rotation was created
        if (response.data.rotation) {
          setSelectedRotation(response.data.rotation);
          setIsModalOpen(true);
        }
      } else {
        toast.success('Crew assigned successfully');
        // Force refresh data to show new rotation
        console.log('Refreshing planner data after successful assignment...');
        await fetchPlannerData(false);
        // Also refresh crew pool in case assignment status changed
        await fetchCrewPool();
        console.log('Planner data refreshed');
      }
    } catch (error) {
      console.error('Error assigning crew:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);

      // Handle conflict errors (400 status with conflicts)
      if (error.response?.status === 400 && error.response?.data?.conflicts) {
        const conflicts = error.response.data.conflicts;

        // Build detailed conflict message
        let conflictMessage = 'Cannot assign crew due to conflicts:\n';
        if (Array.isArray(conflicts)) {
          conflicts.forEach((conflict, index) => {
            conflictMessage += `\n${index + 1}. ${conflict.message || conflict.type}`;
            if (conflict.details && Array.isArray(conflict.details)) {
              conflict.details.forEach(detail => {
                if (detail.vessel?.name) {
                  conflictMessage += `\n   - Vessel: ${detail.vessel.name}`;
                }
                if (detail.startDate && detail.endDate) {
                  const start = new Date(detail.startDate).toLocaleDateString();
                  const end = new Date(detail.endDate).toLocaleDateString();
                  conflictMessage += `\n   - Period: ${start} to ${end}`;
                }
              });
            }
          });
        } else {
          conflictMessage += conflicts.message || 'Conflicts detected';
        }

        toast.error(conflictMessage, {
          duration: 8000,
          style: { whiteSpace: 'pre-line' }
        });

        // Show detailed conflict info in console
        console.warn('Conflicts detected:', conflicts);

        // If rotation was created despite conflicts, open modal
        if (error.response?.data?.rotation) {
          setSelectedRotation(error.response.data.rotation);
          setIsModalOpen(true);
        }
      } else {
        const errorMsg = error.response?.data?.message || error.message || 'Failed to assign crew';
        toast.error(errorMsg);
      }
    }
  };

  // Handle export
  const handleExport = async (format) => {
    try {
      const response = await api.post(`/client/planner/export/${format}`, {
        filters: {
          vessel: selectedVessels.length > 0 ? selectedVessels : undefined,
          rank: selectedRanks.length > 0 ? selectedRanks : undefined,
          crewSearch,
          showAlertsOnly,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString()
        }
      }, {
        responseType: 'blob'
      });

      // Determine MIME type and file extension based on format
      let mimeType, fileExtension;
      if (format === 'pdf') {
        mimeType = 'application/pdf';
        fileExtension = 'pdf';
      } else if (format === 'excel') {
        mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        fileExtension = 'xlsx';
      } else {
        mimeType = 'application/octet-stream';
        fileExtension = format;
      }

      // Create blob with correct MIME type
      const blob = new Blob([response.data], { type: mimeType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      // Get filename from Content-Disposition header if available
      const contentDisposition = response.headers['content-disposition'] ||
        response.headers['Content-Disposition'] ||
        response.headers.get?.('content-disposition');
      let filename = `crew-planner-${new Date().toISOString().split('T')[0]}.${fileExtension}`;

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/i);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1].replace(/^["']|["']$/g, '');
        }
      }

      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success(`Exported to ${format.toUpperCase()} successfully`);
    } catch (error) {
      console.error('Error exporting:', error);
      toast.error(error.response?.data?.message || 'Failed to export planner');
    }
  };

  if (!canView) {
    return (
      <PageLayout
        sidebarComponent={Sidebar}
        sidebarProps={{
          sidebarOpen,
          setSidebarOpen,
          user,
          logout
        }}
        sidebarOpen={sidebarOpen}
        header={
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center">
              <img
                src="/logo_dex.png?v=2"
                alt="DexCentral Logo"
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
              />
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Crew Visual Planner</h1>
            </div>
          </div>
        }
      >
        <Card>
          <div className="p-8 text-center">
            <p className="text-gray-500">You do not have permission to view the crew visual planner.</p>
          </div>
        </Card>
      </PageLayout>
    );
  }

  if (loading) {
    return (
      <PageLayout
        sidebarComponent={Sidebar}
        sidebarProps={{
          sidebarOpen,
          setSidebarOpen,
          user,
          logout
        }}
        sidebarOpen={sidebarOpen}
        header={
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center">
              <img
                src="/logo_dex.png?v=2"
                alt="DexCentral Logo"
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
              />
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Crew Visual Planner</h1>
            </div>
          </div>
        }
      >
        <Card>
          <Loading message="Loading planner data..." />
        </Card>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      sidebarComponent={Sidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center">
            <img
              src="/logo_dex.png?v=2"
              alt="DexCentral Logo"
              className="h-8 w-8 sm:h-10 sm:w-10 bg-white rounded-xl shadow-sm mr-2 sm:mr-3 p-1"
            />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-sky-500">Client Planning Workspace</p>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Crew Visual Planner</h1>
            </div>
          </div>
          <div className="hidden md:inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
            <Calendar className="h-4 w-4" />
            Live crew rotation planning
          </div>
        </div>
      }
    >
      <div className="space-y-5" style={{ width: '100%', minWidth: 0, overflowX: 'hidden' }}>
        <div className="rounded-[24px] border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-cyan-50 px-5 py-5 shadow-[0_18px_40px_rgba(14,165,233,0.08)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-500">Crew Operations</p>
              <h2 className="text-2xl font-bold text-slate-900">Plan vessel rotations with a cleaner visual workflow.</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                Filter vessels, review available crew, and manage timeline assignments from one client-friendly planner dashboard.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Vessels</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{vessels.length}</p>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Ranks</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{ranks.length}</p>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Rotations</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{filteredRotations.length}</p>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Crew Pool</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{crewPool.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-end">
          <PlannerLegend />
        </div>

        {/* Filters and Controls */}
        <TimelineFilters
          vessels={vessels}
          ranks={ranks}
          selectedVessels={selectedVessels}
          selectedRanks={selectedRanks}
          crewSearch={crewSearch}
          showAlertsOnly={showAlertsOnly}
          timelineZoom={timelineZoom}
          periodFilter={periodFilter}
          startDate={startDate}
          endDate={endDate}
          onVesselsChange={setSelectedVessels}
          onRanksChange={setSelectedRanks}
          onCrewSearchChange={setCrewSearch}
          onShowAlertsOnlyChange={setShowAlertsOnly}
          onTimelineZoomChange={setTimelineZoom}
          onPeriodFilterChange={setPeriodFilter}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onExportExcel={() => handleExport('excel')}
        />

        {/* Available Crew Pool - Top Section */}
        {crewPoolLoading ? (
          <Card className="border border-sky-100 shadow-[0_16px_36px_rgba(14,165,233,0.08)]">
            <div className="p-4 text-center">
              <Loading />
              <p className="text-sm text-gray-500 mt-2">Loading crew pool...</p>
            </div>
          </Card>
        ) : crewPool.length > 0 ? (
          <CrewPool
            crew={crewPool}
            ranks={ranks}
            selectedRank={selectedRanks.length === 1 ? selectedRanks[0] : null}
            onRankFilterChange={(rank) => {
              if (rank) {
                setSelectedRanks([rank]);
              } else {
                setSelectedRanks([]);
              }
            }}
            canEdit={canEdit}
          />
        ) : (
          <Card className="border border-sky-100 shadow-[0_16px_36px_rgba(14,165,233,0.08)]">
            <div className="p-4 text-center">
              <p className="text-sm text-gray-500 mb-2">
                {canEdit ? 'No crew members available' : 'No crew members found'}
              </p>
              <p className="text-xs text-gray-400">
                {canEdit
                  ? 'Add crew members to your pool to assign them to rotations.'
                  : 'You can view crew members but cannot create or edit rotations.'}
              </p>
            </div>
          </Card>
        )}

        {/* Timeline Table - Full Width */}
        <div style={{ minWidth: 0, width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
          <TimelineTable
            vessels={filteredVessels}
            ranks={filteredRanks}
            rotations={filteredRotations}
            compliance={compliance}
            vacancies={vacancies}
            rotationConflicts={rotationConflicts}
            startDate={startDate}
            endDate={endDate}
            periodFilter={periodFilter}
            onRotationClick={handleRotationClick}
            onDrop={handleDrop}
            onDragMove={handleRotationDragMove}
            canEdit={canEdit}
          />
        </div>

        {/* Rotation Modal */}
        {isModalOpen && (
          <RotationModal
            rotation={selectedRotation}
            vessels={vessels}
            ranks={ranks}
            crewPool={crewPool}
            compliance={compliance.find(c => c.rotationId === selectedRotation?._id?.toString())}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedRotation(null);
            }}
            onSave={handleRotationSave}
            onDelete={handleRotationDelete}
            canEdit={canEdit}
          />
        )}
      </div>
    </PageLayout>
  );
};

export default CrewVisualPlanner;