import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import ClientSidebar from '../components/ClientSidebar';
import { usePortal } from '../contexts/PortalContext';
import PageLayout from '../components/PageLayout';
import toast from 'react-hot-toast';
import { Card } from '../components/common';
import { Loading } from '../components/common';
import { Calendar, Ship, User, Clock, AlertTriangle, ArrowLeft } from 'lucide-react';

const CrewSchedule = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { basePath = '/client', Sidebar = ClientSidebar } = usePortal();
  const [loading, setLoading] = useState(true);
  const [rotations, setRotations] = useState([]);
  const [crewInfo, setCrewInfo] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)); // 6 months
  const [selectedCrewId, setSelectedCrewId] = useState(null);
  const [availableCrew, setAvailableCrew] = useState([]);
  const [loadingCrewList, setLoadingCrewList] = useState(false);

  // Get crew ID from query params, selected crew, or user
  const urlParams = new URLSearchParams(window.location.search);
  const crewIdFromUrl = urlParams.get('crewId');
  const crewId = crewIdFromUrl || selectedCrewId || user?.crewId;

  const fetchSchedule = useCallback(async () => {
    if (!crewId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await api.get('/client/planner/crew-schedule', {
        params: {
          crewId,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString()
        }
      });
      
      setRotations(response.data.rotations || []);
      setCrewInfo(response.data.crew);
    } catch (error) {
      console.error('Error fetching crew schedule:', error);
      toast.error('Failed to load schedule');
    } finally {
      setLoading(false);
    }
  }, [crewId, startDate, endDate]);

  // Fetch available crew list if no crewId
  const fetchAvailableCrew = useCallback(async () => {
    if (crewId) return; // Don't fetch if crewId already exists
    
    try {
      setLoadingCrewList(true);
      const response = await api.get('/client/planner/crew-pool');
      setAvailableCrew(response.data.crew || []);
    } catch (error) {
      console.error('Error fetching crew list:', error);
      toast.error('Failed to load crew list');
    } finally {
      setLoadingCrewList(false);
    }
  }, [crewId]);

  useEffect(() => {
    if (!crewId) {
      fetchAvailableCrew();
      setLoading(false);
    } else {
      fetchSchedule();
    }
  }, [crewId, fetchSchedule, fetchAvailableCrew]);

  // Update URL when crew is selected
  useEffect(() => {
    if (selectedCrewId && selectedCrewId !== crewIdFromUrl) {
      const newUrl = `/client/crew/schedule?crewId=${selectedCrewId}`;
      window.history.pushState({}, '', newUrl);
    }
  }, [selectedCrewId, crewIdFromUrl]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'planned': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'on_leave': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getComplianceColor = (compliance) => {
    if (!compliance) return '';
    if (compliance.status === 'error') return 'border-red-500';
    if (compliance.status === 'warning') return 'border-yellow-500';
    return 'border-green-500';
  };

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
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(`${basePath}/my-fleet/planner`)}
                className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors"
                title="Back to Crew Visual Planner"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <Calendar className="h-6 w-6 text-blue-600" />
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                {crewInfo ? `${crewInfo.fullName}'s Schedule` : 'Crew Schedule'}
              </h1>
            </div>
          </div>
        }
      >
        <Card>
          <Loading message="Loading schedule..." />
        </Card>
      </PageLayout>
    );
  }

  if (!crewId) {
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
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(`${basePath}/my-fleet/planner`)}
                className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors"
                title="Back to Crew Visual Planner"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <Calendar className="h-6 w-6 text-blue-600" />
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Crew Schedule</h1>
            </div>
          </div>
        }
      >
        <Card>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Crew Member to View Schedule</h2>
            
            {loadingCrewList ? (
              <Loading message="Loading crew members..." />
            ) : availableCrew.length === 0 ? (
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">No crew members available</p>
                <p className="text-sm text-gray-400">
                  Crew members will appear here once they are added to your crew pool.
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Crew Member
                </label>
                <select
                  value={selectedCrewId || ''}
                  onChange={(e) => {
                    setSelectedCrewId(e.target.value);
                    setLoading(true);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">-- Select a crew member --</option>
                  {availableCrew.map(crew => (
                    <option key={crew._id} value={crew._id}>
                      {crew.fullName} - {crew.rank} {crew.nationality ? `(${crew.nationality})` : ''}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-sm text-gray-500">
                  Or click on a crew rotation bar in the Crew Visual Planner and select "View Crew Schedule"
                </p>
              </div>
            )}
          </div>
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
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`${basePath}/my-fleet/planner`)}
              className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors"
              title="Back to Crew Visual Planner"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600" />
            </button>
            <Calendar className="h-6 w-6 text-blue-600" />
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">My Schedule</h1>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Crew Info Card */}
        {crewInfo && (
          <Card>
            <div className="p-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{crewInfo.fullName}</h2>
                  <p className="text-sm text-gray-600">Rank: {crewInfo.rank}</p>
                  {crewInfo.nationality && (
                    <p className="text-sm text-gray-600">Nationality: {crewInfo.nationality}</p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Schedule Timeline */}
        <Card>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Rotations</h3>
            
            {rotations.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No rotations scheduled</p>
              </div>
            ) : (
              <div className="space-y-4">
                {rotations.map((rotation) => {
                  const start = new Date(rotation.startDate);
                  const end = new Date(rotation.endDate);
                  const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
                  const compliance = rotation.compliance;
                  
                  return (
                    <div
                      key={rotation._id}
                      className={`border-2 rounded-lg p-4 ${getComplianceColor(compliance)}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Ship className="h-5 w-5 text-gray-600" />
                            <h4 className="text-lg font-semibold text-gray-900">
                              {rotation.vessel?.name || 'Unknown Vessel'}
                            </h4>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(rotation.status)}`}>
                              {rotation.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span><strong>Rank:</strong> {rotation.rank}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span><strong>Duration:</strong> {duration} days</span>
                            </div>
                            <div>
                              <strong>Start:</strong> {start.toLocaleDateString()}
                            </div>
                            <div>
                              <strong>End:</strong> {end.toLocaleDateString()}
                            </div>
                          </div>

                          {rotation.reliefCrew && (
                            <div className="mt-2 text-sm text-gray-600">
                              <strong>Relief Crew:</strong> {rotation.reliefCrew.fullName}
                            </div>
                          )}

                          {compliance && compliance.alerts && compliance.alerts.length > 0 && (
                            <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                              <div className="flex items-center gap-2 mb-1">
                                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                                <span className="text-sm font-medium text-yellow-800">Compliance Alerts:</span>
                              </div>
                              <ul className="list-disc list-inside text-xs text-yellow-700 space-y-1">
                                {compliance.alerts.map((alert, idx) => (
                                  <li key={idx}>{alert.message}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default CrewSchedule;
