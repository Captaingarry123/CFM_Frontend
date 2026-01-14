import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from '../components/PageLayout';
import { Ship, Eye, Users, ChevronRight, UserCheck, LogOut, RotateCcw, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, Button } from '../components/common';

const MyFleet = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [crewStats, setCrewStats] = useState({
    totalCrew: 0,
    onboardCrew: 0,
    activeCrew: 0,
    pendingJoining: 0,
    relieverCrew: 0,
    returneesCrew: 0,
    signedOffCrew: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    fetchVessels();
    fetchCrewStats();
  }, []);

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
        signedOffCrew: 0
      });
    } catch (error) {
      console.error('Error fetching crew stats:', error);
      // Don't show error toast for stats, just use defaults
    } finally {
      setStatsLoading(false);
    }
  };

  const handleViewCrew = (vesselId) => {
    console.log('View Crew clicked for vessel:', vesselId);
    if (!vesselId) {
      toast.error('Vessel ID is missing');
      return;
    }
    navigate(`/client/my-fleet/vessel/${vesselId}`);
  };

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
        <div className="flex items-center py-3">
          <img 
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">My Fleet</h1>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Crew Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Total Crew Card */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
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

          {/* Onboard Crew Card */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Ship className="h-5 w-5 text-green-600" />
                </div>
                <div className="ml-3">
                  <p className="text-xs font-medium text-gray-600">Onboard Crew</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {statsLoading ? '...' : crewStats.onboardCrew}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Active Crew Card */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                </div>
                <div className="ml-3">
                  <p className="text-xs font-medium text-gray-600">Active Crew</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {statsLoading ? '...' : crewStats.activeCrew}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Second Row - Reliever, Returnees, Signed Off */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Reliever Crew Card */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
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

          {/* Returnees Crew Card */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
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

          {/* Signed Off Crew Card */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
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
                { key: 'crewCount', label: 'Crew Onboard', sortable: true },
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

