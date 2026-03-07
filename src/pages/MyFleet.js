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

const normalizeFleetText = (value) =>
  String(value || '').trim().toLowerCase().replace(/[_-]/g, ' ');

const RETURNEE_SIGN_OFF_REASONS = new Set([
  'leave',
  'vacation',
  'medical leave'
]);

const STRICT_SIGN_OFF_REASONS = new Set([
  'contract completed',
  'terminated from work'
]);

const getMemberKey = (member = {}) =>
  String(member._id || member.assignmentId || member.crewId || member.crew?._id || member.crew || '');

const dedupeMembers = (crewList = []) =>
  crewList.filter((member, index, self) => {
    const memberKey = getMemberKey(member);
    if (!memberKey) {
      return true;
    }

    return index === self.findIndex((entry) => getMemberKey(entry) === memberKey);
  });

const getNormalizedSignOffReason = (member = {}) =>
  normalizeFleetText(member.signOffReason || member.offSignReason || member.reason);

const isReturneeMember = (member = {}) => {
  const status = normalizeFleetText(
    member.crewStatus || member.status || member.assignmentStatus || member.statusLabel
  );
  const reason = getNormalizedSignOffReason(member);

  return status === 'returnee' || RETURNEE_SIGN_OFF_REASONS.has(reason);
};

const isSignedOffMember = (member = {}) => {
  const status = normalizeFleetText(member.crewStatus || member.status || member.assignmentStatus);
  const reason = getNormalizedSignOffReason(member);
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);

  if (RETURNEE_SIGN_OFF_REASONS.has(reason)) {
    return false;
  }

  if (STRICT_SIGN_OFF_REASONS.has(reason)) {
    return true;
  }

  if (hasSignOffDate) {
    return true;
  }

  return ['signed off', 'sign off', 'off sign', 'contract complete', 'contract completed', 'terminated', 'termination', 'leave']
    .some((keyword) => status.includes(keyword) || reason.includes(keyword));
};

const isRelieverMember = (member = {}) =>
  Boolean(member.isReliever) || normalizeFleetText(member.crew?.crewType) === 'reliever';

const isGeneralCrewMember = (member = {}) =>
  Boolean(member.isGeneralCrew) || normalizeFleetText(member.crewStatus) === 'general crew';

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
      const response = await api.get('/client/my-fleet/all-crew');
      const allCrew = dedupeMembers(response.data?.crew || []);

      const returneesCrew = allCrew.filter((member) => isReturneeMember(member));
      const signedOffCrew = allCrew.filter((member) => isSignedOffMember(member));
      const relieverCrew = allCrew.filter((member) => isRelieverMember(member));
      const onboardCrew = allCrew.filter((member) => {
        const assignmentStatus = String(member.status || '').trim();

        if (isRelieverMember(member) || isGeneralCrewMember(member) || isReturneeMember(member) || isSignedOffMember(member)) {
          return false;
        }

        return ['Active', 'Pending Joining', 'Completed'].includes(assignmentStatus);
      });
      const promotionCrew = allCrew.filter((member) =>
        member.promotionDate && parseFloat(member.promotionExtraSalary || 0) > 0
      );

      setCrewStats({
        totalCrew: allCrew.length,
        onboardCrew: onboardCrew.length,
        activeCrew: allCrew.filter((member) => String(member.status || '').trim() === 'Active').length,
        pendingJoining: allCrew.filter((member) => String(member.status || '').trim() === 'Pending Joining').length,
        relieverCrew: relieverCrew.length,
        returneesCrew: returneesCrew.length,
        signedOffCrew: signedOffCrew.length,
        promotionCrew: promotionCrew.length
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
    navigate(`/client/my-fleet/vessel/all?filter=${filter}`);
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
              navigate('/client/crew/register');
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
              navigate(`/client/my-fleet/vessel/all?filter=all`);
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
              navigate(`/client/my-fleet/vessel/all?filter=onboard`);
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
                      {statsLoading ? '...' : crewStats.onboardCrew}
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

