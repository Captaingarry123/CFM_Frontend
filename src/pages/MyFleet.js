import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { usePortal } from '../contexts/PortalContext';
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

const SIGNED_OFF_STATUS_KEYWORDS = [
  'signed off',
  'sign off',
  'off sign',
  'contract complete',
  'contract completed',
  'terminated',
  'termination'
];

const ONBOARD_STATUS_KEYWORDS = [
  'active',
  'pending joining',
  'waiting to onboard',
  'waiting to on board',
  'onboard',
  'on board',
  'completed'
];

const getMemberKey = (member = {}) =>
  String(member._id || member.assignmentId || member.crewId || member.crew?._id || member.crew || '');

const getMemberCrewKey = (member = {}) =>
  String(
    member.crewId ||
    member.crew?._id ||
    (typeof member.crew === 'string' ? member.crew : '') ||
    member.originalCrewId ||
    member.member?.crewId ||
    member.member?.crew?._id ||
    member.assignment?.crewId ||
    member.assignment?.crew?._id ||
    member._id ||
    member.assignmentId ||
    ''
  );

const getOnboardIdentityKey = (member = {}) =>
  String(getMemberCrewKey(member) || getMemberKey(member) || '').trim();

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
  const hasSignedOffStatus = SIGNED_OFF_STATUS_KEYWORDS.some((keyword) => status.includes(keyword));
  const reason = getNormalizedSignOffReason(member);
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);

  // Explicit signed-off status must always stay in signed-off bucket.
  if (hasSignedOffStatus) {
    return false;
  }

  // Returnee must be a signed-off record; reason alone is not enough.
  if (!hasSignOffDate) {
    return status === 'returnee';
  }

  return status === 'returnee' || RETURNEE_SIGN_OFF_REASONS.has(reason);
};

const isSignedOffMember = (member = {}) => {
  const status = normalizeFleetText(
    member.crewStatus || member.status || member.assignmentStatus || member.statusLabel
  );
  const reason = getNormalizedSignOffReason(member);
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);
  const signOffStatusMatch = SIGNED_OFF_STATUS_KEYWORDS.some((keyword) => status.includes(keyword));
  const signOffReasonMatch = ['contract complete', 'contract completed', 'terminated', 'termination', 'other']
    .some((keyword) => reason.includes(keyword));

  if (signOffStatusMatch) {
    return true;
  }

  if (RETURNEE_SIGN_OFF_REASONS.has(reason)) {
    return false;
  }

  if (hasSignOffDate && STRICT_SIGN_OFF_REASONS.has(reason)) {
    return true;
  }

  if (hasSignOffDate) {
    return true;
  }

  // Without sign-off date, only explicit signed-off status should classify as signed-off.
  return signOffStatusMatch || (signOffReasonMatch && hasSignOffDate);
};

const isRelieverText = (value) => {
  const normalizedValue = normalizeFleetText(value);
  return normalizedValue.includes('reliever') || normalizedValue.includes('reliver');
};

const isRelieverMember = (member = {}) =>
  Boolean(member.isReliever) ||
  isRelieverText(member.crew?.crewType) ||
  isRelieverText(member.crewStatus) ||
  isRelieverText(member.status) ||
  isRelieverText(member.assignmentStatus) ||
  isRelieverText(member.statusLabel);

const isGeneralCrewMember = (member = {}) =>
  Boolean(member.isGeneralCrew) || normalizeFleetText(member.crewStatus) === 'general crew';

const isOnboardStatusMember = (member = {}) => {
  const status = normalizeFleetText(
    member.status || member.assignmentStatus || member.crewStatus || member.statusLabel
  );

  return ONBOARD_STATUS_KEYWORDS.some((keyword) => status.includes(keyword));
};

const isActiveInVesselMember = (member = {}) => {
  const hasVesselAssignment = Boolean(member.vesselId || member.vessel?._id);
  const hasAnySignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);

  if (!hasVesselAssignment) return false;
  if (isReturneeMember(member) || isSignedOffMember(member)) return false;
  if (isOnboardStatusMember(member)) return true;

  // Fallback for legacy/inconsistent status values.
  return !hasAnySignOffDate;
};

const MyFleet = () => {
  const { user, userType, logout } = useAuth();
  const { basePath = '/client', Sidebar = ClientSidebar } = usePortal();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [crewCounts, setCrewCounts] = useState({});
  const [crewCountsLoading, setCrewCountsLoading] = useState(true);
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
    if (!vessels || vessels.length === 0) {
      setCrewCountsLoading(false);
      return;
    }

    const fetchCrewCounts = async () => {
      try {
        setCrewCountsLoading(true);
        setCrewCounts({});

        const counts = {};
        const onboardCrewIdsAcrossVessels = new Set();

        await Promise.all(
          vessels.map(async (vessel) => {
            if (!vessel?._id) return;
            try {
              const res = await api.get(`/client/vessels/${vessel._id}/crew`);
              const activeCrewRows = res.data?.crew || [];
              const signedOffCrewRows = res.data?.signedOffCrew || [];
              const relieverCrewRows = res.data?.relieverCrew || [];
              const returneesCrewRows = res.data?.returneesCrew || [];
              const allCrewRows = dedupeMembers([
                ...activeCrewRows,
                ...signedOffCrewRows,
                ...relieverCrewRows,
                ...returneesCrewRows
              ]);
              const returneeCrewIds = new Set(
                allCrewRows
                  .filter((member) => isReturneeMember(member))
                  .map((member) => getOnboardIdentityKey(member))
                  .filter(Boolean)
              );
              const visibleOnboardCrew = dedupeMembers(activeCrewRows).filter((member) =>
                isActiveInVesselMember(member) &&
                !returneeCrewIds.has(getOnboardIdentityKey(member))
              );
              const uniqueOnboardCrewIdsForVessel = new Set(
                visibleOnboardCrew
                  .map((member) => getOnboardIdentityKey(member))
                  .filter(Boolean)
              );

              uniqueOnboardCrewIdsForVessel.forEach((crewId) => onboardCrewIdsAcrossVessels.add(crewId));
              // Keep vessel onboard count exactly aligned with rows visible
              // inside vessel crew list endpoint.
              counts[vessel._id] = uniqueOnboardCrewIdsForVessel.size;
            } catch (error) {
              console.error('Error fetching crew count for vessel', vessel._id, error);
              // Do not fall back to backend summary count because it can include
              // rows hidden in vessel view (e.g., returnees), causing mismatch.
              counts[vessel._id] = 0;
            }
          })
        );

        setCrewCounts(counts);

        // Keep onboard dashboard card aligned with "Crew Onboard" column
        // by counting unique crew identities across all vessels.
        const totalOnboardFromVessels = onboardCrewIdsAcrossVessels.size;
        setCrewStats((prev) => ({
          ...prev,
          onboardCrew: totalOnboardFromVessels
        }));
      } catch (error) {
        console.error('Error fetching crew counts for vessels:', error);
      } finally {
        setCrewCountsLoading(false);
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
      const onboardCrewIds = new Set(
        allCrew
          .filter((member) => isActiveInVesselMember(member))
          .map((member) => getMemberCrewKey(member))
          .filter(Boolean)
      );

      const signedOffCrew = allCrew.filter(
        (member) => isSignedOffMember(member) && !onboardCrewIds.has(getMemberCrewKey(member))
      );
      const signedOffCrewIds = new Set(
        signedOffCrew
          .map((member) => getMemberCrewKey(member))
          .filter(Boolean)
      );
      const returneesCrew = allCrew.filter(
        (member) =>
          isReturneeMember(member) &&
          !isSignedOffMember(member) &&
          !signedOffCrewIds.has(getMemberCrewKey(member)) &&
          !onboardCrewIds.has(getMemberCrewKey(member))
      );
      // Reliever card should only show currently available reliever crew.
      // Once reliever is signed off/marked returnee, it must move to the respective card.
      const relieverCrew = allCrew.filter(
        (member) =>
          isRelieverMember(member) &&
          !isReturneeMember(member) &&
          !isSignedOffMember(member)
      );
      const uniqueRelieverCrewCount = new Set(
        relieverCrew
          .map((member) => getOnboardIdentityKey(member))
          .filter(Boolean)
      ).size;
      const onboardCrew = allCrew.filter((member) => {
        if (isRelieverMember(member) || isGeneralCrewMember(member) || isReturneeMember(member) || isSignedOffMember(member)) {
          return false;
        }
        return isActiveInVesselMember(member);
      });
      const promotionCrew = allCrew.filter((member) =>
        !isSignedOffMember(member) &&
        member.promotionDate &&
        parseFloat(member.promotionExtraSalary || 0) > 0
      );
      const uniqueCrewCount = new Set(
        allCrew
          .map((member) => getMemberCrewKey(member))
          .filter(Boolean)
      ).size;

      setCrewStats((prev) => ({
        totalCrew: uniqueCrewCount,
        // Keep onboard count sourced from per-vessel exact fetch to avoid blink/mismatch.
        onboardCrew: prev.onboardCrew,
        activeCrew: allCrew.filter((member) => String(member.status || '').trim() === 'Active').length,
        pendingJoining: allCrew.filter((member) => String(member.status || '').trim() === 'Pending Joining').length,
        relieverCrew: uniqueRelieverCrewCount,
        returneesCrew: returneesCrew.length,
        signedOffCrew: signedOffCrew.length,
        promotionCrew: promotionCrew.length
      }));
    } catch (error) {
      console.error('Error fetching crew stats:', error);
      // Don't show error toast for stats, just use defaults
    } finally {
      setStatsLoading(false);
    }
  };

  const handleViewCrew = (vesselId, filter = null) => {
    if (!vesselId) {
      toast.error('Vessel ID is missing');
      return;
    }
    const url = filter
      ? `${basePath}/my-fleet/vessel/${vesselId}?filter=${filter}`
      : `${basePath}/my-fleet/vessel/${vesselId}`;
    navigate(url);
  };

  const handleStatCardClick = (filter) => {
    navigate(`${basePath}/my-fleet/vessel/all?filter=${filter}`);
  };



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
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">My Fleet</h1>
          </div>
          {userType !== 'operation' && (
            <button
              onClick={() => navigate(`${basePath}/crew/register`)}
              className="px-3 sm:px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base transition-colors"
            >
              <UserPlus className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="hidden sm:inline">Add New Crew</span>
              <span className="sm:hidden">Add</span>
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Crew Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Total Crew Card */}
          <button
            onClick={() => {
              navigate(`${basePath}/my-fleet/vessel/all?filter=all`);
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
              navigate(`${basePath}/my-fleet/vessel/all?filter=onboard`);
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
                      {statsLoading || crewCountsLoading ? '...' : crewStats.onboardCrew}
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
              variant="client"
              columns={[
                {
                  key: 'name',
                  label: 'Vessel Name',
                  sortable: true,
                  render: (value) => (
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                        <Ship className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{value || 'N/A'}</div>
                        <div className="text-xs text-slate-500">Client fleet vessel</div>
                      </div>
                    </div>
                  )
                },
                {
                  key: 'vesselType',
                  label: 'Vessel Type',
                  sortable: true,
                  render: (value) => (
                    <span className="client-table-theme-badge client-table-theme-badge-info">
                      {value || 'N/A'}
                    </span>
                  )
                },
                {
                  key: 'vesselId',
                  label: 'Vessel ID',
                  sortable: true,
                  render: (value) => (
                    <span className="client-table-theme-badge client-table-theme-badge-info">
                      {value || '-'}
                    </span>
                  )
                },
                {
                  key: 'status',
                  label: 'Status',
                  sortable: true,
                  render: (value) => (
                    <span
                      className={`client-table-theme-badge ${
                        value === 'Active'
                          ? 'client-table-theme-badge-success'
                          : value === 'In Maintenance'
                            ? 'client-table-theme-badge-warning'
                            : 'client-table-theme-badge-info'
                      }`}
                    >
                      {value}
                    </span>
                  )
                },
                {
                  key: 'crewCount',
                  label: 'Crew Onboard',
                  sortable: true,
                  render: (value, row) => {
                    if (crewCountsLoading) {
                      return <span className="text-sm font-medium text-slate-400">...</span>;
                    }
                    const exactCount = crewCounts[row._id];
                    if (typeof exactCount === 'number') {
                      return (
                        <span className="client-table-theme-badge client-table-theme-badge-success">
                          <Users className="h-3.5 w-3.5" />
                          {exactCount}
                        </span>
                      );
                    }
                    return (
                      <span className="client-table-theme-badge client-table-theme-badge-info">
                        <Users className="h-3.5 w-3.5" />
                        0
                      </span>
                    );
                  }
                },
                {
                  key: 'actions',
                  label: 'Actions',
                  sortable: false,
                  render: (value, row) => (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleViewCrew(row._id);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:-translate-y-px"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Crew List
                    </button>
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