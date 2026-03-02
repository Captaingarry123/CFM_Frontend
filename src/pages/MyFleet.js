import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from '../components/PageLayout';
import { Ship, Eye, Users, ChevronRight, UserCheck, LogOut, RotateCcw, UserPlus, Award } from 'lucide-react';
import toast from 'react-hot-toast';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, Button } from '../components/common';

const MyFleet = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [crewCounts, setCrewCounts] = useState({});
  const [crewStats, setCrewStats] = useState({
    totalCrew: 0,
    onboardCrew: 0,
    activeCrew: 0,
    pendingJoining: 0,
    relieverCrew: 0,
    returneesCrew: 0,
    signedOffCrew: 0,
    promotionCrew: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    fetchVessels();
    fetchCrewStats();
  }, []);

  // After vessels load, fetch exact onboard crew count per vessel
  useEffect(() => {
    if (!vessels || vessels.length === 0) return;

    const fetchCrewCounts = async () => {
      try {
        const counts = {};

        await Promise.all(
          vessels.map(async (vessel) => {
            if (!vessel?._id) return;
            try {
              const res = await api.get(`/client/vessels/${vessel._id}/crew`);
              const crewList = res.data?.crew || [];
              counts[vessel._id] = crewList.length;
            } catch (error) {
              console.error('Error fetching crew count for vessel', vessel._id, error);
              // Fallback to backend-provided count if available
              if (typeof vessel.crewCount === 'number') {
                counts[vessel._id] = vessel.crewCount;
              }
            }
          })
        );

        setCrewCounts((prev) => ({ ...prev, ...counts }));
      } catch (error) {
        console.error('Error fetching crew counts for vessels:', error);
      }
    };

    fetchCrewCounts();
  }, [vessels]);

  const fetchVessels = async () => {
    try {
      setLoading(true);
      const response = await api.get('/client/my-fleet');
      setVessels(response.data?.vessels || []);
    } catch (error) {
      console.error('Error fetching vessels:', error);
      toast.error('Failed to load vessels');
      setVessels([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCrewStats = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get('/client/my-fleet/crew-stats');
      setCrewStats(response.data || {
        totalCrew: 0,
        onboardCrew: 0,
        activeCrew: 0,
        pendingJoining: 0,
        relieverCrew: 0,
        returneesCrew: 0,
        signedOffCrew: 0,
        promotionCrew: 0
      });
    } catch (error) {
      console.error('Error fetching crew stats:', error);
      // Don't show error toast for stats, just use defaults
    } finally {
      setStatsLoading(false);
    }
  };

  const handleViewCrew = (vesselId, filter = null) => {
    console.log('View Crew clicked for vessel:', vesselId, 'filter:', filter);
    if (!vesselId) {
      toast.error('Vessel ID is missing');
      return;
    }
    const url = filter
      ? `/client/my-fleet/vessel/${vesselId}?filter=${filter}`
      : `/client/my-fleet/vessel/${vesselId}`;
    navigate(url);
  };

  const handleStatCardClick = (filter) => {
    // Navigate to first vessel's crew list with filter
    if (vessels.length === 0) {
      toast.error('No vessels available');
      return;
    }
    const firstVesselId = vessels[0]._id;
    handleViewCrew(firstVesselId, filter);
  };

  // Total onboard crew = sum of onboard crew of all vessels (matches table/view crew list)
  const totalOnboardFromTable = vessels.reduce((sum, vessel) => {
    const perVesselCount =
      typeof crewCounts[vessel._id] === 'number'
        ? crewCounts[vessel._id]
        : typeof vessel.crewCount === 'number'
          ? vessel.crewCount
          : 0;
    return sum + perVesselCount;
  }, 0);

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
      header={
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center">
            <img
              src="/Crewdex.png?v=1"
              alt="Crewdex Logo"
              className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
            />
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">My Fleet</h1>
          </div>
          <button
            onClick={() => {
              // Pass first vessel's ID if available, otherwise navigate without vesselId
              if (vessels.length > 0) {
                navigate('/client/crew/register', { state: { vesselId: vessels[0]._id } });
              } else {
                navigate('/client/crew/register');
              }
            }}
            className="px-3 sm:px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base transition-colors"
          >
            <UserPlus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Add New Crew</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Crew Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Total Crew Card */}
          <button
            onClick={() => {
              if (vessels.length === 0) {
                toast.error('No vessels available');
                return;
              }
              const firstVesselId = vessels[0]._id;
              navigate(`/client/my-fleet/vessel/${firstVesselId}?filter=all`);
            }}
            className="w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
          >
            <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Total Crew</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {statsLoading ? '...' : crewStats.totalCrew}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </button>

          {/* Onboard Crew Card */}
          <button
            onClick={() => {
              if (vessels.length === 0) {
                toast.error('No vessels available');
                return;
              }
              const firstVesselId = vessels[0]._id;
              navigate(`/client/my-fleet/vessel/${firstVesselId}`);
            }}
            className="w-full text-left focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-lg"
          >
            <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Ship className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Onboard Crew</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {vessels.length === 0
                        ? (statsLoading ? '...' : crewStats.onboardCrew)
                        : totalOnboardFromTable}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </button>

          {/* Promotion Crew Card */}
          <button
            onClick={() => handleStatCardClick('promotion')}
            className="w-full text-left focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 rounded-lg"
          >
            <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Award className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Promotion</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {statsLoading ? '...' : crewStats.promotionCrew}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </button>
        </div>

        {/* Second Row - Reliever, Returnees, Signed Off */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Reliever Crew Card */}
          <button
            onClick={() => handleStatCardClick('reliever')}
            className="w-full text-left focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-lg"
          >
            <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <UserPlus className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Reliever Crew</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {statsLoading ? '...' : crewStats.relieverCrew}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </button>

          {/* Returnees Crew Card */}
          <button
            onClick={() => handleStatCardClick('returnees')}
            className="w-full text-left focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 rounded-lg"
          >
            <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <RotateCcw className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Returnees</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {statsLoading ? '...' : crewStats.returneesCrew}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </button>

          {/* Signed Off Crew Card */}
          <button
            onClick={() => handleStatCardClick('signedoff')}
            className="w-full text-left focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded-lg"
          >
            <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <LogOut className="h-5 w-5 text-gray-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-medium text-gray-600">Signed Off</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {statsLoading ? '...' : crewStats.signedOffCrew}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </button>
        </div>

        {/* Vessels Table - Using Common Components */}
        <Card>
          {/* <TableHeader
            title="My Fleet"
          /> */}
          {loading ? (
            <Loading message="Loading vessels..." />
          ) : (
            <Table
              columns={[
                { key: 'name', label: 'Vessel Name', sortable: true },
                { key: 'vesselType', label: 'Vessel Type', sortable: true },
                { key: 'vesselId', label: 'Vessel ID', sortable: true, render: (value) => value || '-' },
                {
                  key: 'status',
                  label: 'Status',
                  sortable: true,
                  render: (value) => (
                    <Badge
                      variant={
                        value === 'Active' ? 'success' :
                          value === 'In Maintenance' ? 'warning' : 'default'
                      }
                      size="sm"
                    >
                      {value}
                    </Badge>
                  )
                },
                {
                  key: 'crewCount',
                  label: 'Crew Onboard',
                  sortable: true,
                  render: (value, row) => {
                    const exactCount = crewCounts[row._id];
                    return typeof exactCount === 'number' ? exactCount : value ?? 0;
                  }
                },
                {
                  key: 'actions',
                  label: 'Actions',
                  sortable: false,
                  render: (value, row) => (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleViewCrew(row._id);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View Crew List
                    </Button>
                  )
                }
              ]}
              data={vessels}
              emptyMessage="No vessels found"
            />
          )}
        </Card>
      </div>
    </PageLayout>
  );
};

export default MyFleet;

