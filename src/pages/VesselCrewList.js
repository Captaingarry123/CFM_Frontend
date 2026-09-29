import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import { usePortal } from '../contexts/PortalContext';
import { useAuth } from '../contexts/AuthContext';
import '../components/PageLayout.css';
import { Ship, ArrowLeft, Download, FileSpreadsheet, UserPlus, X, ChevronDown, Calendar, LogOut, Plane, Eye, CheckCircle, AlertCircle, Menu, DollarSign, Upload, FileCheck, FileText, Plus, Edit, Trash2, Users, UserCheck, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import { Loading, Card, Badge, Table, ViewModal, Modal, Input, Dropdown, Button } from '../components/common';
import { getPayrollCountries, getPayrollProfileByCrew, createPayrollProfile, createClientPayrollProfile } from '../modules/payroll/services/payrollApi';
import EmployeeProfileForm from '../modules/payroll/components/EmployeeProfileForm';
import { appConfirm } from '../utils/appDialog';

const normalizeSignOffText = (value) =>
  String(value || '').trim().toLowerCase().replace(/[_-]/g, ' ');

const isRelieverText = (value) => {
  const normalizedValue = normalizeSignOffText(value);
  return normalizedValue.includes('reliever') || normalizedValue.includes('reliver');
};

const isRelieverMember = (member = {}) =>
  Boolean(member.isReliever) ||
  isRelieverText(member.crew?.crewType) ||
  isRelieverText(member.crewStatus) ||
  isRelieverText(member.status) ||
  isRelieverText(member.assignmentStatus) ||
  isRelieverText(member.statusLabel);

const RETURNEE_SIGN_OFF_REASONS = new Set([
  'leave',
  'vacation',
  'medical leave'
]);

const STRICT_SIGN_OFF_REASONS = new Set([
  'contract completed',
  'terminated from work'
]);

const ONBOARD_STATUS_KEYWORDS = [
  'active',
  'pending joining',
  'waiting to onboard',
  'waiting to on board',
  'onboard',
  'on board',
  'completed'
];

const getNormalizedSignOffReason = (member = {}) =>
  normalizeSignOffText(member.signOffReason || member.offSignReason || member.reason);

const isSignedOffMember = (member = {}) => {
  const status = normalizeSignOffText(member.crewStatus || member.status || member.assignmentStatus);
  const reason = getNormalizedSignOffReason(member);
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);
  const signOffStatusKeywords = [
    'signed off',
    'sign off',
    'off sign',
    'contract complete',
    'contract completed',
    'terminated',
    'termination'
  ];
  const signOffReasonKeywords = [
    'contract complete',
    'contract completed',
    'terminated',
    'termination',
    'other'
  ];

  const signOffStatusMatch = signOffStatusKeywords.some((keyword) => status.includes(keyword));
  if (signOffStatusMatch) return true;
  if (RETURNEE_SIGN_OFF_REASONS.has(reason)) return false;
  if (hasSignOffDate) return true;

  // Without sign-off date, require explicit signed-off status.
  return signOffStatusMatch ||
    (hasSignOffDate && signOffReasonKeywords.some((keyword) => reason.includes(keyword)));
};

const isReturneeMember = (member = {}) => {
  if (member.isRelieverEntry) {
    return false;
  }

  const status = normalizeSignOffText(
    member.crewStatus || member.status || member.assignmentStatus || member.statusLabel
  );
  const hasSignedOffStatus = ['signed off', 'sign off', 'off sign', 'contract complete', 'contract completed', 'terminated', 'termination']
    .some((keyword) => status.includes(keyword));
  const reason = getNormalizedSignOffReason(member);
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);

  // Explicit signed-off status should never appear in returnees.
  if (hasSignedOffStatus) {
    return false;
  }

  // Returnee classification requires sign-off to prevent active crew misclassification.
  if (!hasSignOffDate) {
    return status === 'returnee';
  }

  return status === 'returnee' || RETURNEE_SIGN_OFF_REASONS.has(reason);
};

const isStrictSignedOffMember = (member = {}) => {
  if (member.isRelieverEntry) {
    return false;
  }

  const status = normalizeSignOffText(
    member.crewStatus || member.status || member.assignmentStatus || member.statusLabel
  );
  const hasExplicitSignedOffStatus = [
    'signed off',
    'sign off',
    'off sign',
    'contract complete',
    'contract completed',
    'terminated',
    'termination'
  ].some((keyword) => status.includes(keyword));
  const reason = getNormalizedSignOffReason(member);

  if (hasExplicitSignedOffStatus) {
    return true;
  }

  if (RETURNEE_SIGN_OFF_REASONS.has(reason)) {
    return false;
  }

  if (STRICT_SIGN_OFF_REASONS.has(reason)) {
    return true;
  }

  return !isReturneeMember(member) && isSignedOffMember(member);
};

const isOnboardStatusMember = (member = {}) => {
  const status = normalizeSignOffText(
    member.status || member.assignmentStatus || member.crewStatus || member.statusLabel
  );

  return ONBOARD_STATUS_KEYWORDS.some((keyword) => status.includes(keyword));
};

const isActiveInVesselMember = (member = {}) => {
  const hasVesselAssignment = Boolean(member.vesselId || member.vessel?._id);
  const hasAnySignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);

  if (!hasVesselAssignment) return false;
  if (isReturneeMember(member) || isStrictSignedOffMember(member)) return false;
  if (isOnboardStatusMember(member)) return true;

  return !hasAnySignOffDate;
};

const getFleetMemberKey = (member = {}) => {
  if (member.isRelieverEntry) {
    return String(
      member.originalCrewId ||
      member.originalCrewName ||
      member.assignmentId ||
      member._id ||
      `${member.crewId || member.crew?._id || member.crew || 'unknown'}-reliever`
    );
  }

  return String(member._id || member.assignmentId || member.crewId || member.crew?._id || member.crew || '');
};

const dedupeFleetMembers = (crewList = []) =>
  crewList.filter((member, index, self) => {
    const memberKey = getFleetMemberKey(member);
    if (!memberKey) {
      return true;
    }

    return index === self.findIndex((entry) => getFleetMemberKey(entry) === memberKey);
  });

const getCrewRowPriority = (member = {}) => {
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);
  const normalizedStatus = normalizeSignOffText(
    member.statusLabel || member.status || member.assignmentStatus || member.crewStatus
  );

  let score = hasSignOffDate ? 0 : 100;
  if (normalizedStatus.includes('active')) score += 30;
  else if (normalizedStatus.includes('pending joining') || normalizedStatus.includes('waiting to onboard')) score += 20;
  else if (normalizedStatus.includes('completed')) score += 10;

  if (!member.isRelieverEntry) score += 5;
  return score;
};

const dedupeByCrewIdKeepBest = (crewList = []) => {
  const bestByCrewId = new Map();
  const withoutCrewId = [];

  crewList.forEach((member) => {
    const crewId = String(getFleetCrewId(member) || '').trim();
    if (!crewId) {
      withoutCrewId.push(member);
      return;
    }

    const existing = bestByCrewId.get(crewId);
    if (!existing || getCrewRowPriority(member) > getCrewRowPriority(existing)) {
      bestByCrewId.set(crewId, member);
    }
  });

  return [...withoutCrewId, ...Array.from(bestByCrewId.values())];
};

const dedupeByCrewIdPreferSignedOff = (crewList = []) => {
  const bestByCrewId = new Map();
  const withoutCrewId = [];

  crewList.forEach((member) => {
    const crewId = String(getFleetCrewId(member) || '').trim();
    if (!crewId) {
      withoutCrewId.push(member);
      return;
    }

    const existing = bestByCrewId.get(crewId);
    if (!existing) {
      bestByCrewId.set(crewId, member);
      return;
    }

    const candidateSignedOff = isStrictSignedOffMember(member);
    const existingSignedOff = isStrictSignedOffMember(existing);

    // If this crew appears in Signed Off card, keep signed-off row in Total Crew as well.
    if (candidateSignedOff && !existingSignedOff) {
      bestByCrewId.set(crewId, member);
      return;
    }
    if (!candidateSignedOff && existingSignedOff) {
      return;
    }

    if (getCrewRowPriority(member) > getCrewRowPriority(existing)) {
      bestByCrewId.set(crewId, member);
    }
  });

  return [...withoutCrewId, ...Array.from(bestByCrewId.values())];
};

const getFleetStatusLabel = (member = {}) => {
  if (isReturneeMember(member)) {
    return 'Returnee';
  }

  if (isStrictSignedOffMember(member)) {
    return 'Signed Off';
  }

  const rawStatus = member.statusLabel || member.crewStatus || member.status || member.assignmentStatus;

  if (!rawStatus) {
    return 'N/A';
  }

  // In crew list view, completed without any sign-off date should be treated as active.
  // This keeps UI aligned with actual onboard state.
  const hasSignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);
  if (!hasSignOffDate && normalizeSignOffText(rawStatus) === 'completed') {
    return 'Active';
  }

  return rawStatus === 'Pending Joining' ? 'Waiting to Onboard' : rawStatus;
};

const MY_FLEET_RANK_ORDER = [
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

const MY_FLEET_RANK_INDEX = new Map(
  MY_FLEET_RANK_ORDER.map((rank, index) => [rank, index])
);

const MY_FLEET_RANK_LABEL_ALIASES = {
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

const normalizeFleetRank = (value) =>
  String(value || '').trim().toLowerCase().replace(/[_-]/g, ' ').replace(/\s+/g, ' ');

const getFleetRankLabel = (member = {}) => {
  const rawRank = String(
    member.rank ||
    member.rankOrRating ||
    member.promotedRank ||
    member.crew?.rank ||
    ''
  ).trim();

  if (!rawRank) {
    return 'N/A';
  }

  return MY_FLEET_RANK_LABEL_ALIASES[normalizeFleetRank(rawRank)] || rawRank;
};

const getFleetCrewName = (member = {}) =>
  String(member.crewName || member.crew?.fullName || '').trim();

const getFleetJoiningDate = (member = {}) =>
  member.joiningDate ||
  member.member?.joiningDate ||
  member.assignment?.joiningDate ||
  member.crew?.joiningDate ||
  member.joinDate ||
  member.dateOfJoining ||
  member.dateJoined ||
  member.signOnDate ||
  null;

const getFleetCrewId = (member = {}) =>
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
    ''
  );

const sortFleetCrewByRankOrder = (crewList = []) => [...crewList].sort((firstMember, secondMember) => {
  const firstRank = getFleetRankLabel(firstMember);
  const secondRank = getFleetRankLabel(secondMember);
  const firstRankIndex = MY_FLEET_RANK_INDEX.get(firstRank) ?? Number.MAX_SAFE_INTEGER;
  const secondRankIndex = MY_FLEET_RANK_INDEX.get(secondRank) ?? Number.MAX_SAFE_INTEGER;

  if (firstRankIndex !== secondRankIndex) {
    return firstRankIndex - secondRankIndex;
  }

  if (firstRankIndex === Number.MAX_SAFE_INTEGER && secondRankIndex === Number.MAX_SAFE_INTEGER) {
    const rankCompare = firstRank.localeCompare(secondRank);
    if (rankCompare !== 0) {
      return rankCompare;
    }
  }

  return getFleetCrewName(firstMember).localeCompare(getFleetCrewName(secondMember));
});

const VesselCrewList = () => {
  const { user, logout, userType } = useAuth();
  const navigate = useNavigate();
  const { vesselId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { basePath = '/client', Sidebar = ClientSidebar } = usePortal();
  const isViewOnly = userType === 'operation';
  const [vessel, setVessel] = useState(null);
  const [crew, setCrew] = useState([]);
  const [signedOffCrew, setSignedOffCrew] = useState([]);
  const [relieverCrew, setRelieverCrew] = useState([]);
  const [returneesCrew, setReturneesCrew] = useState([]);
  const [promotionCrew, setPromotionCrew] = useState([]);


  // Initialize filter states from URL parameter
  const filterParam = searchParams.get('filter');
  const [showSignOffList, setShowSignOffList] = useState(filterParam === 'signedoff');
  const [showRelieverList, setShowRelieverList] = useState(filterParam === 'reliever');
  const [showReturneesList, setShowReturneesList] = useState(filterParam === 'returnees');
  const [showPromotionList, setShowPromotionList] = useState(filterParam === 'promotion');
  const [showOnboardList, setShowOnboardList] = useState(filterParam === 'onboard');
  const [showAllCrewList, setShowAllCrewList] = useState(filterParam === 'all' || vesselId === 'all');
  const [loading, setLoading] = useState(true);

  // Check payroll permissions
  // Default to true if undefined (backward compatibility), but respect explicit false
  const hasPayrollView = user?.permissions?.payrollView !== undefined
    ? user.permissions.payrollView
    : true;
  const hasPayrollManage = user?.permissions?.payrollManage !== undefined
    ? user.permissions.payrollManage
    : true; // Default to true so all clients can create payroll
  const [showRelieverModal, setShowRelieverModal] = useState(false);
  const [showWorkExtendedModal, setShowWorkExtendedModal] = useState(false);
  const [showSignOffModal, setShowSignOffModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showPromotionModal, setShowPromotionModal] = useState(false);
  const [selectedCrew, setSelectedCrew] = useState(null);
  const [showCrewDetailModal, setShowCrewDetailModal] = useState(false);
  const [crewDetailLoading, setCrewDetailLoading] = useState(false);
  const [viewedCrewDetails, setViewedCrewDetails] = useState(null);
  const [crewDetailPhotoUrl, setCrewDetailPhotoUrl] = useState(null); // blob URL for fetched profile photo
  const [crewDetailSection, setCrewDetailSection] = useState('personal');
  const [relieverName, setRelieverName] = useState('');
  const [relieverJoiningDate, setRelieverJoiningDate] = useState('');
  const [workExtendedDate, setWorkExtendedDate] = useState('');
  const [signOffDate, setSignOffDate] = useState('');
  const [signOffReason, setSignOffReason] = useState('');
  const [signOffNote, setSignOffNote] = useState('');
  const [promotionDate, setPromotionDate] = useState('');
  const [promotionExtraSalary, setPromotionExtraSalary] = useState('');
  const [promotedRank, setPromotedRank] = useState('');
  const [vessels, setVessels] = useState([]);
  const [swapForm, setSwapForm] = useState({
    newVesselId: '',
    swapReason: '',
    effectiveDate: new Date().toISOString().split('T')[0]
  });
  const [showPayrollModal, setShowPayrollModal] = useState(false);
  const [showUpdateCrewModal, setShowUpdateCrewModal] = useState(false);
  const [updatingCrew, setUpdatingCrew] = useState(false);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [crewPayrollProfiles, setCrewPayrollProfiles] = useState({}); // Map of crewId -> payroll profile
  const [payrollFormData, setPayrollFormData] = useState({
    crew: '',
    payrollCountry: '',
    nationality: 'Saudi',
    iqamaNumber: '',
    passportNumber: '',
    iban: '',
    basicSalary: '',
    joinDate: '',
    eosEligible: true,
    allowances: []
  });
  const [showSeaServiceModal, setShowSeaServiceModal] = useState(false);
  const [editingSeaServiceIndex, setEditingSeaServiceIndex] = useState(null);
  const [seaServiceRecords, setSeaServiceRecords] = useState([]);
  const signOffStatusTimerRef = useRef(null);

  const getAvailableRelieverChecker = useCallback(() => {
    const assignedRelieverIds = new Set();
    const assignedRelieverNames = new Set();
    const selectedAssignmentId = String(selectedCrew?._id || selectedCrew?.assignmentId || '');
    const selectedRelieverId = String(selectedCrew?.relieverCrewId || '').trim();
    const selectedRelieverName = String(selectedCrew?.relieverName || '').trim().toLowerCase();

    [...crew, ...signedOffCrew, ...returneesCrew].forEach((member) => {
      const relieverNameText = String(member?.relieverName || '').trim();
      if (!relieverNameText) {
        return;
      }

      const memberAssignmentId = String(member?._id || member?.assignmentId || '');
      // Allow currently assigned reliever for same row so edit flow works.
      if (selectedAssignmentId && memberAssignmentId && selectedAssignmentId === memberAssignmentId) {
        return;
      }

      const relieverIdText = String(member?.relieverCrewId || '').trim();
      if (relieverIdText) {
        assignedRelieverIds.add(relieverIdText);
      }
      assignedRelieverNames.add(relieverNameText.toLowerCase());
    });

    return (memberOption) => {
      const optionName = String(memberOption?.crewName || memberOption?.crew?.fullName || '').trim().toLowerCase();
      const optionId = String(getFleetCrewId(memberOption) || '').trim();
      const currentCrewName = String(selectedCrew?.crewName || selectedCrew?.crew?.fullName || '').trim().toLowerCase();

      if (!optionName || optionName === currentCrewName) {
        return false;
      }

      const isSelectedRowsCurrentReliever =
        (selectedRelieverId && optionId && selectedRelieverId === optionId) ||
        (selectedRelieverName && optionName === selectedRelieverName);

      if (isSelectedRowsCurrentReliever) {
        return true;
      }

      const isAlreadyAssignedElsewhere =
        (optionId && assignedRelieverIds.has(optionId)) ||
        assignedRelieverNames.has(optionName);

      return !isAlreadyAssignedElsewhere;
    };
  }, [crew, signedOffCrew, returneesCrew, selectedCrew]);
  const isRelieverOptionAvailable = getAvailableRelieverChecker();

  useEffect(() => {
    return () => {
      if (signOffStatusTimerRef.current) {
        clearTimeout(signOffStatusTimerRef.current);
      }
    };
  }, []);

  const applyOneTimeSignOffStatusTransition = useCallback((signedOffCrewRow) => {
    const relieverCrewId = String(signedOffCrewRow?.relieverCrewId || '').trim();
    const relieverName = String(signedOffCrewRow?.relieverName || '').trim().toLowerCase();

    if (!relieverCrewId && !relieverName) {
      return;
    }

    const isTargetRelieverRow = (member = {}) => {
      if (member.signOffDate) {
        return false;
      }
      const memberCrewId = String(getFleetCrewId(member) || '').trim();
      const memberCrewName = String(member.crewName || member.crew?.fullName || '').trim().toLowerCase();
      if (relieverCrewId && memberCrewId && memberCrewId === relieverCrewId) {
        return true;
      }
      if (relieverName && memberCrewName && memberCrewName === relieverName) {
        return true;
      }
      return false;
    };

    // Show Completed once for 5 seconds right after sign-off, then turn Active.
    setCrew((prev) =>
      prev.map((member) =>
        isTargetRelieverRow(member)
          ? { ...member, status: 'Completed', statusLabel: 'Completed', crewStatus: 'Completed', _tempSignOffTransition: true }
          : member
      )
    );

    if (signOffStatusTimerRef.current) {
      clearTimeout(signOffStatusTimerRef.current);
    }
    signOffStatusTimerRef.current = setTimeout(() => {
      setCrew((prev) =>
        prev.map((member) =>
          member._tempSignOffTransition
            ? { ...member, status: 'Active', statusLabel: 'Active', crewStatus: 'Active', _tempSignOffTransition: false }
            : member
        )
      );
      signOffStatusTimerRef.current = null;
    }, 5000);
  }, []);

  useEffect(() => {
    console.log('VesselCrewList mounted, vesselId:', vesselId);
    const filterParam = searchParams.get('filter');
    console.log('[MOUNT] Initial filter param:', filterParam);
    if (vesselId) {
      fetchCrewList();
      if (vesselId !== 'all') {
        fetchVessels();
        fetchPayrollCountries();
      }
    } else {
      console.error('Vessel ID is missing in URL params');
      toast.error('Vessel ID is missing');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vesselId, filterParam]);

  useEffect(() => {
    // Check payroll profiles for all crew members
    if (crew.length > 0 && payrollCountries.length > 0) {
      checkPayrollProfiles();
    }
  }, [crew, payrollCountries]);

  // Sync filter state with URL parameter
  useEffect(() => {
    const filterParam = searchParams.get('filter');
    console.log('[FILTER SYNC] Filter param from URL:', filterParam);
    if (filterParam === 'all' || vesselId === 'all' && filterParam === 'all') {
      console.log('[FILTER SYNC] Setting all crew filter active');
      setShowAllCrewList(true);
      setShowOnboardList(false);
      setShowReturneesList(false);
      setShowRelieverList(false);
      setShowSignOffList(false);
      setShowPromotionList(false);
    } else if (filterParam === 'onboard' || vesselId === 'all' && filterParam === 'onboard') {
      console.log('[FILTER SYNC] Setting onboard crew filter active (all vessels)');
      setShowAllCrewList(true);
      setShowOnboardList(true);
      setShowReturneesList(false);
      setShowRelieverList(false);
      setShowSignOffList(false);
      setShowPromotionList(false);
    } else if (filterParam === 'returnees' || vesselId === 'all' && filterParam === 'returnees') {
      console.log('[FILTER SYNC] Setting returnees filter active');
      setShowAllCrewList(vesselId === 'all');
      setShowOnboardList(false);
      setShowReturneesList(true);
      setShowRelieverList(false);
      setShowSignOffList(false);
      setShowPromotionList(false);
    } else if (filterParam === 'reliever' || vesselId === 'all' && filterParam === 'reliever') {
      console.log('[FILTER SYNC] Setting reliever filter active');
      setShowAllCrewList(vesselId === 'all');
      setShowOnboardList(false);
      setShowRelieverList(true);
      setShowSignOffList(false);
      setShowReturneesList(false);
      setShowPromotionList(false);
    } else if (filterParam === 'signedoff' || vesselId === 'all' && filterParam === 'signedoff') {
      console.log('[FILTER SYNC] Setting signedoff filter active');
      setShowAllCrewList(vesselId === 'all');
      setShowOnboardList(false);
      setShowSignOffList(true);
      setShowRelieverList(false);
      setShowReturneesList(false);
      setShowPromotionList(false);
    } else if (filterParam === 'promotion' || vesselId === 'all' && filterParam === 'promotion') {
      console.log('[FILTER SYNC] Setting promotion filter active');
      setShowAllCrewList(vesselId === 'all');
      setShowOnboardList(false);
      setShowPromotionList(true);
      setShowRelieverList(false);
      setShowSignOffList(false);
      setShowReturneesList(false);
    } else {
      // No filter or invalid filter - show onboard crew for specific vessel
      console.log('[FILTER SYNC] No filter param, showing onboard crew');
      setShowAllCrewList(vesselId === 'all');
      setShowOnboardList(vesselId === 'all');
      setShowRelieverList(false);
      setShowSignOffList(false);
      setShowReturneesList(false);
      setShowPromotionList(false);
    }
  }, [searchParams, vesselId]);

  // Fetch profile photo for View Crew popup: use direct URL if present, else try API (so Add New Crew upload always shows)
  const crewDetailPhotoUrlRef = useRef(null);
  useEffect(() => {
    const details = viewedCrewDetails;
    const photoDoc = details?.documents?.photo;
    const hasDirectUrl = !!photoDoc?.url;

    if (!details?._id) {
      setCrewDetailPhotoUrl(null);
      return;
    }
    // If we have direct URL we don't need to fetch
    if (hasDirectUrl) {
      setCrewDetailPhotoUrl(null);
      return;
    }
    // Clear any previous blob URL before creating new one
    if (crewDetailPhotoUrlRef.current) {
      try { window.URL.revokeObjectURL(crewDetailPhotoUrlRef.current); } catch (_) {}
      crewDetailPhotoUrlRef.current = null;
    }

    let cancelled = false;
    (async () => {
      try {
        const response = await api.get(`/client/crew/${details._id}/certificate/photo`, {
          responseType: 'blob',
          timeout: 15000
        });
        const contentType = response.headers['content-type'] || 'image/jpeg';
        if (contentType.includes('application/json')) {
          if (!cancelled) setCrewDetailPhotoUrl(null);
          return;
        }
        const blob = new Blob([response.data], { type: contentType });
        const url = window.URL.createObjectURL(blob);
        if (crewDetailPhotoUrlRef.current) {
          try { window.URL.revokeObjectURL(crewDetailPhotoUrlRef.current); } catch (_) {}
        }
        crewDetailPhotoUrlRef.current = url;
        if (!cancelled) setCrewDetailPhotoUrl(url);
      } catch (_) {
        if (!cancelled) setCrewDetailPhotoUrl(null);
      }
    })();
    return () => {
      cancelled = true;
      if (crewDetailPhotoUrlRef.current) {
        try { window.URL.revokeObjectURL(crewDetailPhotoUrlRef.current); } catch (_) {}
        crewDetailPhotoUrlRef.current = null;
      }
    };
  }, [viewedCrewDetails]);

  const fetchPayrollCountries = async () => {
    try {
      const response = await getPayrollCountries();
      setPayrollCountries(response.data || []);
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
    }
  };

  const checkPayrollProfiles = async (crewListToCheck = null) => {
    // Use provided crew list or fall back to state
    const crewToCheck = crewListToCheck || crew;
    const profilesMap = {};
    for (const crewMember of crewToCheck) {
      const crewId = crewMember.crew?._id || crewMember.crewId || crewMember.crew;
      if (crewId) {
        try {
          // Try to get payroll profile for this crew
          const saudiCountry = payrollCountries.find(c => c.code === 'SA');
          if (saudiCountry) {
            const profileRes = await getPayrollProfileByCrew(crewId, saudiCountry._id).catch((error) => {
              // 404 is expected if payroll profile doesn't exist - silently ignore
              if (error.response?.status !== 404) {
                console.error(`Error fetching payroll profile for crew ${crewId}:`, error);
              }
              return null;
            });
            if (profileRes?.data) {
              profilesMap[crewId] = profileRes.data;
            }
          }
        } catch (error) {
          // Profile doesn't exist, that's okay
        }
      }
    }
    setCrewPayrollProfiles(profilesMap);
  };

  const fetchVessels = async () => {
    try {
      const response = await api.get('/client/vessels');
      setVessels(response.data?.vessels || []);
    } catch (error) {
      console.error('Error fetching vessels:', error);
    }
  };

  const fetchCrewList = async () => {
    try {
      setLoading(true);

      // If showing all vessels view, always fetch from all-crew endpoint
      if (vesselId === 'all' || showAllCrewList) {
        console.log('Fetching all crew across all vessels');
        const filterParam = searchParams.get('filter');
        console.log('[FETCH ALL] Filtering combined list by:', filterParam);

        // Hard sync onboard list with My Fleet onboard card source:
        // card uses per-vessel `/client/vessels/:id/crew` counts, so onboard rows
        // should come from the same endpoint for exact count/data parity.
        if (filterParam === 'onboard') {
          const fleetResponse = await api.get('/client/my-fleet');
          const fleetVessels = fleetResponse.data?.vessels || [];
          const vesselOnboardRows = await Promise.all(
            fleetVessels
              .filter((vessel) => Boolean(vessel?._id))
              .map(async (vessel) => {
                try {
                  const vesselCrewResponse = await api.get(`/client/vessels/${vessel._id}/crew`);
                  const vesselCrewList = vesselCrewResponse.data?.crew || [];
                  return vesselCrewList.map((member) => ({
                    ...member,
                    vesselId: member.vesselId || vessel._id,
                    vesselName: member.vesselName || vessel.name || 'N/A',
                    vesselType: member.vesselType || vessel.vesselType || 'N/A',
                    joiningDate: getFleetJoiningDate(member),
                    statusLabel: member.statusLabel || (member.status === 'Pending Joining' ? 'Waiting to Onboard' : member.status || 'Active')
                  }));
                } catch (error) {
                  console.error('[FETCH ONBOARD ALL] Failed for vessel:', vessel?._id, error);
                  return [];
                }
              })
          );

          const onboardFromVessels = sortFleetCrewByRankOrder(
            dedupeByCrewIdKeepBest(
              dedupeFleetMembers(vesselOnboardRows.flat()).filter(
                (member) => !isReturneeMember(member) && !isStrictSignedOffMember(member)
              )
            )
          );

          setCrew(onboardFromVessels);
          setSignedOffCrew([]);
          setRelieverCrew([]);
          setReturneesCrew([]);
          setPromotionCrew([]);
          setLoading(false);
          return;
        }

        const response = await api.get('/client/my-fleet/all-crew');
        console.log('All crew response:', response.data);

        let allCrewList = dedupeFleetMembers(response.data?.crew || []);
        const onboardCrewIdentityIds = new Set(
          allCrewList
            .filter((member) => isActiveInVesselMember(member))
            .map((member) => String(getFleetCrewId(member) || '').trim())
            .filter(Boolean)
        );
        const relieverOnlyList = sortFleetCrewByRankOrder(
          dedupeByCrewIdKeepBest(
            dedupeFleetMembers(
              allCrewList.filter((member) => {
                const isReliever = isRelieverMember(member);

                // Keep reliever filter aligned with dashboard cards:
                // signed-off/returnee crew should move to their own buckets.
                // Relievers moved from crew (with vessel assignment) should still
                // appear in reliever card/list.
                return isReliever &&
                  !isReturneeMember(member) &&
                  !isStrictSignedOffMember(member);
              })
            )
          )
        );
        const signedOffOnlyList = sortFleetCrewByRankOrder(
          dedupeFleetMembers(
            allCrewList.filter((member) => {
              const crewIdentity = String(getFleetCrewId(member) || '').trim();
              return isStrictSignedOffMember(member) && !onboardCrewIdentityIds.has(crewIdentity);
            })
          )
        );
        const signedOffCrewIdentityIds = new Set(
          signedOffOnlyList
            .map((member) => String(getFleetCrewId(member) || '').trim())
            .filter(Boolean)
        );
        const returneesOnlyList = sortFleetCrewByRankOrder(
          dedupeFleetMembers(
            allCrewList.filter((member) => {
              const crewIdentity = String(getFleetCrewId(member) || '').trim();
              return isReturneeMember(member) &&
                !isStrictSignedOffMember(member) &&
                !signedOffCrewIdentityIds.has(crewIdentity) &&
                !onboardCrewIdentityIds.has(crewIdentity);
            })
          )
        );

        if (filterParam === 'onboard') {
          // Match backend onboard card logic:
          // include Active/Pending Joining/Completed and exclude relievers.
          allCrewList = allCrewList.filter((member) => {
            const isReliever = isRelieverMember(member);
            const isGeneralCrew = Boolean(member.isGeneralCrew) || String(member.crewStatus || '').trim() === 'General Crew';
            const isReturnee = isReturneeMember(member);
            const isSignedOff = isStrictSignedOffMember(member);
            const hasVesselAssignment = Boolean(member.vesselId || member.vessel?._id || member.vessel?._id?.toString?.());
            const hasAnySignOffDate = Boolean(member.signOffDate || member.offSignDate || member.signedOffDate);

            if (isReliever || isGeneralCrew || isReturnee || isSignedOff) return false;

            // Primary check: known onboard statuses.
            if (isOnboardStatusMember(member)) {
              return true;
            }

            // Fallback for inconsistent legacy data:
            // if assignment exists and no sign-off date, treat as onboard.
            return hasVesselAssignment && !hasAnySignOffDate;
          });
          allCrewList = dedupeByCrewIdKeepBest(allCrewList);
        } else if (filterParam === 'all') {
          // In "All" view, include every crew row with live status labels.
          allCrewList = dedupeByCrewIdPreferSignedOff(dedupeFleetMembers(response.data?.crew || []));
        } else if (filterParam === 'reliever') {
          allCrewList = relieverOnlyList;
        } else if (filterParam === 'returnees') {
          allCrewList = returneesOnlyList;
        } else if (filterParam === 'signedoff') {
          allCrewList = signedOffOnlyList;
        } else if (filterParam === 'promotion') {
          allCrewList = allCrewList.filter(
            (member) => !isStrictSignedOffMember(member) &&
              member.promotionDate &&
              member.promotionExtraSalary > 0
          );
        } else {
          allCrewList = allCrewList.filter((member) =>
            !isStrictSignedOffMember(member) && !isReturneeMember(member)
          );
        }

        const sortedAllCrewList = sortFleetCrewByRankOrder(allCrewList);

        // Keep the filter-specific state in sync for the "all vessels" view,
        // otherwise the card count can show correctly while the table stays empty.
        setCrew(sortedAllCrewList);
        setSignedOffCrew(filterParam === 'signedoff' ? signedOffOnlyList : []);
        setRelieverCrew(filterParam === 'reliever' ? relieverOnlyList : []);
        setReturneesCrew(filterParam === 'returnees' ? returneesOnlyList : []);
        setPromotionCrew(filterParam === 'promotion' ? sortedAllCrewList : []);

        setLoading(false);
        return;
      }

      console.log('Fetching crew list for vessel:', vesselId);
      const response = await api.get(`/client/vessels/${vesselId}/crew`);
      console.log('Crew list response:', response.data);
      setVessel(response.data?.vessel);

      // Handle both old and new response formats
      const crewList = response.data?.crew || [];
      const rawSignedOffList = response.data?.signedOffCrew || [];
      const relieverList = response.data?.relieverCrew || [];
      const rawReturneesList = response.data?.returneesCrew || [];

      // Debug: Log relieverName and signOffDate for each crew member
      console.log('[FETCH CREW] Checking relieverName and signOffDate in crew list:');
      crewList.forEach((member, index) => {
        console.log(`[FETCH CREW] Crew ${index + 1}:`, {
          crewName: member.crewName || member.crew?.fullName,
          crewId: member.crewId || member.crew?._id,
          relieverName: member.relieverName,
          hasRelieverName: !!member.relieverName,
          signOffDate: member.signOffDate,
          signOffDateType: typeof member.signOffDate,
          signOffReason: member.signOffReason,
          assignmentId: member._id,
          status: member.status,
          fullMemberData: member
        });
      });

      // Also check raw signed-off list for sign-off dates
      console.log('[FETCH CREW] Checking signOffDate in signedOffCrew list:');
      rawSignedOffList.forEach((member, index) => {
        console.log(`[FETCH CREW] Signed-off Crew ${index + 1}:`, {
          crewName: member.crewName || member.crew?.fullName,
          signOffDate: member.signOffDate,
          signOffDateType: typeof member.signOffDate,
          signOffReason: member.signOffReason,
          assignmentId: member._id,
          status: member.status
        });
      });

      // Filter promotion crew from ALL lists (has promotionDate and promotionExtraSalary > 0)
      const allCrewMembers = dedupeFleetMembers([...crewList, ...rawSignedOffList, ...relieverList, ...rawReturneesList]);

      console.log(`[VESSEL CREW] Total crew members to check:`, allCrewMembers.length);
      console.log(`[VESSEL CREW] Sample member data:`, allCrewMembers[0] ? {
        name: allCrewMembers[0].crewName || allCrewMembers[0].crew?.fullName,
        promotionDate: allCrewMembers[0].promotionDate,
        promotionExtraSalary: allCrewMembers[0].promotionExtraSalary,
        hasPromotionDate: !!allCrewMembers[0].promotionDate,
        hasPromotionSalary: !!allCrewMembers[0].promotionExtraSalary
      } : 'No members');

      const promotionList = allCrewMembers.filter(member => {
        if (isStrictSignedOffMember(member)) {
          return false;
        }
        const hasPromotionDate = member.promotionDate !== null && member.promotionDate !== undefined;
        const hasPromotionSalary = member.promotionExtraSalary !== null &&
          member.promotionExtraSalary !== undefined &&
          parseFloat(member.promotionExtraSalary) > 0;
        return hasPromotionDate && hasPromotionSalary;
      });

      // Remove duplicates based on crew ID
      const uniquePromotionCrew = promotionList.filter((member, index, self) =>
        index === self.findIndex(m => {
          const mId = m.crewId || m.crew?._id || m.crew;
          const memberId = member.crewId || member.crew?._id || member.crew;
          return mId && memberId && mId.toString() === memberId.toString();
        })
      );

      console.log(`[VESSEL CREW] Promotion crew filtered:`, uniquePromotionCrew.length, 'out of', allCrewMembers.length);
      console.log(`[VESSEL CREW] Promotion crew details:`, uniquePromotionCrew.map(m => ({
        name: m.crewName || m.crew?.fullName,
        promotionDate: m.promotionDate,
        promotionExtraSalary: m.promotionExtraSalary,
        crewId: m.crewId || m.crew?._id
      })));

      // MERGE FIX: Merge sign-off metadata from signedOffCrew into active crew members.
      // IMPORTANT: merge by assignment ID only to avoid leaking one crew's action into
      // another row that happens to share a crewId in reliever/replacement scenarios.
      const signedOffMap = new Map();
      console.log('[MERGE] Building signedOffMap from signedOffList:', rawSignedOffList.length, 'members');
      rawSignedOffList.forEach((member, index) => {
        const assignmentId = member._id || member.assignmentId;
        const crewId = member.crewId || member.crew?._id || member.crew;
        const crewName = member.crewName || member.crew?.fullName;

        console.log(`[MERGE] Signed-off member ${index + 1}:`, {
          crewName,
          assignmentId: assignmentId?.toString(),
          crewId: crewId?.toString(),
          relieverName: member.relieverName,
          signOffDate: member.signOffDate
        });

        if (assignmentId) {
          signedOffMap.set(assignmentId.toString(), member);
          console.log(`[MERGE] Added to map by assignmentId: ${assignmentId.toString()}`);
        }
      });
      console.log('[MERGE] signedOffMap size:', signedOffMap.size);

      // Merge only safe metadata from signed-off records into active crew list.
      // Never merge sign-off date into active rows, otherwise active crew can look signed-off.
      const mergedCrewList = crewList.map((member) => {
        const assignmentId = member._id || member.assignmentId;
        const crewId = member.crewId || member.crew?._id || member.crew;
        const crewName = member.crewName || member.crew?.fullName;

        // Try to find matching signed-off entry by assignment ID only.
        let signedOffEntry = null;
        if (assignmentId) {
          signedOffEntry = signedOffMap.get(assignmentId.toString());
          if (signedOffEntry) {
            console.log(`[MERGE MATCH] Found match by assignmentId for ${crewName}:`, assignmentId.toString());
          }
        }

        if (signedOffEntry) {
          // Merge joining date and reliever name only when current row is missing those values.
          const mergedMember = { ...member };

          // IMPORTANT: Merge joining date from signed-off entry to preserve it
          // This ensures joining date is never lost when crew is signed off
          if (signedOffEntry.joiningDate) {
            const oldJoiningDate = mergedMember.joiningDate;
            mergedMember.joiningDate = signedOffEntry.joiningDate;
            console.log(`[MERGE JOINING DATE] Merged joining date for ${member.crewName || member.crew?.fullName}:`, {
              oldJoiningDate: oldJoiningDate || 'null/undefined',
              newJoiningDate: signedOffEntry.joiningDate,
              assignmentId: assignmentId?.toString(),
              crewId: crewId?.toString()
            });
          } else {
            console.log(`[MERGE JOINING DATE] No joining date in signed-off entry for ${member.crewName || member.crew?.fullName}:`, {
              signedOffEntryJoiningDate: signedOffEntry.joiningDate,
              currentJoiningDate: mergedMember.joiningDate
            });
          }

          // Preserve the reliever selected from action flow.
          // Only backfill from signed-off entry if current row does not already have a reliever.
          if (
            (!mergedMember.relieverName || mergedMember.relieverName.trim() === '') &&
            signedOffEntry.relieverName &&
            signedOffEntry.relieverName.trim() !== ''
          ) {
            const oldRelieverName = mergedMember.relieverName;
            mergedMember.relieverName = signedOffEntry.relieverName;
            console.log(`[MERGE RELIEVER] Merged reliever name for ${member.crewName || member.crew?.fullName}:`, {
              oldRelieverName: oldRelieverName || 'null/undefined',
              newRelieverName: signedOffEntry.relieverName,
              assignmentId: assignmentId?.toString(),
              crewId: crewId?.toString()
            });
          } else {
            console.log(`[MERGE RELIEVER] No reliever name in signed-off entry for ${member.crewName || member.crew?.fullName}:`, {
              signedOffEntryRelieverName: signedOffEntry.relieverName,
              currentRelieverName: mergedMember.relieverName
            });
          }

          // Also merge sign-off reason and note if available
          if ((!mergedMember.signOffReason || mergedMember.signOffReason === null) && signedOffEntry.signOffReason) {
            mergedMember.signOffReason = signedOffEntry.signOffReason;
          }
          if ((!mergedMember.signOffNote || mergedMember.signOffNote === null) && signedOffEntry.signOffNote) {
            mergedMember.signOffNote = signedOffEntry.signOffNote;
          }

          return mergedMember;
        }

        return member;
      });

      console.log('[MERGE] Merged crew list with sign-off dates, joining dates, and reliever names');
      mergedCrewList.forEach((member) => {
        if (member.signOffDate || member.relieverName || member.joiningDate) {
          console.log(`[MERGE] Crew: ${member.crewName || member.crew?.fullName}`, {
            hasSignOffDate: !!member.signOffDate,
            signOffDate: member.signOffDate,
            hasJoiningDate: !!member.joiningDate,
            joiningDate: member.joiningDate,
            hasRelieverName: !!member.relieverName,
            relieverName: member.relieverName
          });
        }
      });

      const classifiedReturnees = dedupeFleetMembers(allCrewMembers.filter((member) => isReturneeMember(member)));
      const classifiedReturneeCrewIdentityIds = new Set(
        classifiedReturnees
          .map((member) => String(getFleetCrewId(member) || '').trim())
          .filter(Boolean)
      );
      const classifiedSignedOff = dedupeFleetMembers(allCrewMembers.filter((member) => isStrictSignedOffMember(member)));
      const classifiedSignedOffCrewIdentityIds = new Set(
        classifiedSignedOff
          .map((member) => String(getFleetCrewId(member) || '').trim())
          .filter(Boolean)
      );
      const classifiedActiveCrew = mergedCrewList.filter(
        (member) => {
          const crewIdentity = String(getFleetCrewId(member) || '').trim();
          return !isReturneeMember(member) &&
            !isStrictSignedOffMember(member) &&
            !classifiedReturneeCrewIdentityIds.has(crewIdentity);
        }
      );
      const classifiedRelieverEntries = relieverList.filter(
        (member) => {
          const crewIdentity = String(getFleetCrewId(member) || '').trim();
          return !isReturneeMember(member) &&
            !isStrictSignedOffMember(member) &&
            !classifiedReturneeCrewIdentityIds.has(crewIdentity);
        }
      );
      const visibleCrewRows = dedupeByCrewIdKeepBest(dedupeFleetMembers(classifiedActiveCrew));
      const activeCrewIdentityIds = new Set(
        visibleCrewRows
          .map((member) => String(getFleetCrewId(member) || '').trim())
          .filter(Boolean)
      );
      const filteredReturnees = sortFleetCrewByRankOrder(
        dedupeFleetMembers(
          classifiedReturnees.filter((member) => {
            const crewIdentity = String(getFleetCrewId(member) || '').trim();
            return !isStrictSignedOffMember(member) &&
              !classifiedSignedOffCrewIdentityIds.has(crewIdentity) &&
              !activeCrewIdentityIds.has(crewIdentity);
          })
        )
      );
      const filteredRelieverEntries = sortFleetCrewByRankOrder(
        dedupeByCrewIdKeepBest(
          dedupeFleetMembers(
            classifiedRelieverEntries.filter((member) => {
              const crewIdentity = String(getFleetCrewId(member) || '').trim();
              return !activeCrewIdentityIds.has(crewIdentity);
            })
          )
        )
      );

      setCrew(sortFleetCrewByRankOrder(visibleCrewRows));
      setSignedOffCrew(sortFleetCrewByRankOrder(classifiedSignedOff));

      // Debug: Verify signedOffCrew state after update
      console.log('[FETCH CREW] Signed-off crew state after update:', classifiedSignedOff.map(m => ({
        crewName: m.crewName,
        signOffDate: m.signOffDate,
        signOffDateType: typeof m.signOffDate,
        hasSignOffDate: !!m.signOffDate,
        allKeys: Object.keys(m),
        fullObject: m // Include full object for inspection
      })));

      setRelieverCrew(filteredRelieverEntries);
      setReturneesCrew(filteredReturnees);
      setPromotionCrew(sortFleetCrewByRankOrder(uniquePromotionCrew));

      // IMPORTANT FIX: If URL doesn't have filter parameter but user is viewing signed-off crew list,
      // preserve the view by updating URL parameter. This handles cases where navigation loses the filter.
      const currentFilter = searchParams.get('filter');
      if (!currentFilter && showSignOffList && classifiedSignedOff.length > 0) {
        // User is viewing signed-off crew list but URL doesn't have filter - update URL to preserve state
        console.log('[FETCH CREW] Preserving signed-off list view - updating URL parameter');
        setSearchParams({ filter: 'signedoff' }, { replace: true });
      }

      // Don't reset filter states here - let URL parameter control it
      // Filter states are managed by useEffect that watches searchParams

      console.log(`[VESSEL CREW] Active crew: ${visibleCrewRows.length}, Signed-off crew: ${classifiedSignedOff.length}, Reliever crew: ${classifiedRelieverEntries.length}, Promotion crew: ${promotionList.length}`);

      // Debug: Verify relieverName is in state after setting
      console.log('[FETCH CREW] State updated. Checking crew with relieverName:');
      mergedCrewList.forEach((member) => {
        if (member.relieverName) {
          console.log('[FETCH CREW] Found relieverName in state:', {
            crewName: member.crewName,
            relieverName: member.relieverName,
            assignmentId: member._id
          });
        }
      });

      // Check payroll profiles after fetching crew list
      // Pass the mergedCrewList directly to avoid state timing issues
      // This ensures payroll options are updated immediately without needing a refresh
      if (mergedCrewList.length > 0 && payrollCountries.length > 0) {
        await checkPayrollProfiles(mergedCrewList);
      }

      // Debug: Log clientCreated status for each crew member
      console.log('[VESSEL CREW] Crew members with clientCreated status:');
      mergedCrewList.forEach((member, index) => {
        const crewId = member.crew?._id || member.crewId || member.crew;
        console.log(`[VESSEL CREW] Crew ${index + 1}:`, {
          name: member.crew?.fullName || member.crewName,
          crewId: crewId,
          clientCreated: member.crew?.clientCreated,
          hasClientCreated: member.crew?.clientCreated === true
        });
      });

      if (!mergedCrewList || mergedCrewList.length === 0) {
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
      // Try both lowercase and original case (headers can be case-sensitive)
      const contentDisposition = response.headers['content-disposition'] ||
        response.headers['Content-Disposition'] ||
        response.headers.get?.('content-disposition');
      let filename = `${vessel?.name || 'vessel'}_crew_list.csv`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/i);
        if (filenameMatch && filenameMatch[1]) {
          // Remove quotes if present
          filename = filenameMatch[1].replace(/^["']|["']$/g, '');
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
      // Try both lowercase and original case (headers can be case-sensitive)
      const contentDisposition = response.headers['content-disposition'] ||
        response.headers['Content-Disposition'] ||
        response.headers.get?.('content-disposition');
      let filename = `${vessel?.name || 'vessel'}_crew_list.xlsx`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/i);
        if (filenameMatch && filenameMatch[1]) {
          // Remove quotes if present
          filename = filenameMatch[1].replace(/^["']|["']$/g, '');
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

  const handleActionClick = async (crewMember, action) => {
    setSelectedCrew(crewMember);

    if (action === 'viewCrew') {
      handleViewCrew(crewMember);
    } else if (action === 'moveToReliever' || action === 'moveToReturnees') {
      const assignmentId = crewMember?._id;
      const targetVesselId = crewMember?.vesselId || vesselId;

      if (!assignmentId || !targetVesselId || targetVesselId === 'all' || targetVesselId === 'N/A') {
        toast.error('This crew row cannot be moved from total crew view');
        return;
      }

      try {
        const actionLabel = action === 'moveToReliever' ? 'Reliever' : 'Returnees';
        await api.patch(`/client/vessels/${targetVesselId}/crew/${assignmentId}`, {
          action
        });
        toast.success(`Crew moved to ${actionLabel}`);
        await fetchCrewList();
      } catch (error) {
        console.error(`[TOTAL CREW MOVE] Failed action ${action}:`, error);
        toast.error(error.response?.data?.message || `Failed to move crew to ${action === 'moveToReliever' ? 'Reliever' : 'Returnees'}`);
      }
    } else if (action === 'relieverName') {
      setRelieverName(crewMember.relieverName || '');
      setShowRelieverModal(true);
    } else if (action === 'workExtended') {
      setWorkExtendedDate(crewMember.workExtendedDate ? new Date(crewMember.workExtendedDate).toISOString().split('T')[0] : '');
      setShowWorkExtendedModal(true);
    } else if (action === 'signOff') {
      setSignOffDate(crewMember.signOffDate ? new Date(crewMember.signOffDate).toISOString().split('T')[0] : '');
      setSignOffReason(crewMember.signOffReason || '');
      setSignOffNote(crewMember.signOffNote || '');
      setShowSignOffModal(true);
    } else if (action === 'swap') {
      const availableVessels = vessels.filter(v => v._id !== vesselId);
      if (availableVessels.length === 0) {
        toast.error('No other vessels available for swap');
        return;
      }
      setSwapForm({
        newVesselId: '',
        swapReason: '',
        effectiveDate: new Date().toISOString().split('T')[0]
      });
      setShowSwapModal(true);
    } else if (action === 'createPayroll') {
      // Check permissions
      if (!hasPayrollManage) {
        toast.error('You do not have permission to create payroll profiles');
        return;
      }

      // Removed clientCreated check - all clients can create payroll for any crew
      console.log('Create Payroll Profile clicked for crew:', crewMember);
      const crewId = crewMember.crew?._id || crewMember.crewId || crewMember.crew;
      console.log('Crew ID:', crewId, 'Payroll Countries:', payrollCountries);

      if (!crewId) {
        toast.error('Crew ID not found');
        return;
      }

      // If payroll countries not loaded yet, fetch them first
      if (payrollCountries.length === 0) {
        const loadingToast = toast.loading('Loading payroll countries...');
        try {
          const response = await getPayrollCountries();
          const countries = response.data || [];
          setPayrollCountries(countries);
          const saudiCountry = countries.find(c => c.code === 'SA');

          setPayrollFormData({
            crew: crewId,
            payrollCountry: saudiCountry?._id || '',
            nationality: crewMember.crew?.nationality === 'Saudi Arabia' ? 'Saudi' : 'Expat',
            iqamaNumber: '',
            passportNumber: crewMember.crew?.documents?.passport?.name || '',
            iban: '',
            basicSalary: '',
            joinDate: crewMember.joiningDate ? new Date(crewMember.joiningDate).toISOString().split('T')[0] : '',
            terminationDate: crewMember.signOffDate ? new Date(crewMember.signOffDate).toISOString().split('T')[0] : '',
            eosEligible: true,
            allowances: []
          });
          toast.dismiss(loadingToast);
          setShowPayrollModal(true);
        } catch (error) {
          console.error('Error fetching payroll countries:', error);
          toast.dismiss(loadingToast);
          toast.error('Failed to load payroll countries');
        }
      } else {
        const saudiCountry = payrollCountries.find(c => c.code === 'SA');
        setPayrollFormData({
          crew: crewId,
          payrollCountry: saudiCountry?._id || '',
          nationality: crewMember.crew?.nationality === 'Saudi Arabia' ? 'Saudi' : 'Expat',
          iqamaNumber: '',
          passportNumber: crewMember.crew?.documents?.passport?.name || '',
          iban: '',
          basicSalary: '',
          joinDate: crewMember.joiningDate ? new Date(crewMember.joiningDate).toISOString().split('T')[0] : '',
          terminationDate: crewMember.signOffDate ? new Date(crewMember.signOffDate).toISOString().split('T')[0] : '',
          eosEligible: true,
          allowances: []
        });
        console.log('Setting showPayrollModal to true');
        setShowPayrollModal(true);
      }
    } else if (action === 'viewPayroll') {
      const crewId = crewMember.crew?._id || crewMember.crewId || crewMember.crew;
      navigate(`/client/payroll/profiles?crew=${crewId}`);
    } else if (action === 'promotion') {
      setPromotionDate(crewMember.promotionDate ? new Date(crewMember.promotionDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
      setPromotionExtraSalary(crewMember.promotionExtraSalary || '');
      setPromotedRank(crewMember.promotedRank || crewMember.crew?.rank || '');
      setShowPromotionModal(true);
    }
  };

  const handleSaveReliever = async () => {
    if (!relieverName.trim()) {
      toast.error('Please enter reliever name');
      return;
    }
    if (!relieverJoiningDate) {
      toast.error('Please select joining date');
      return;
    }

    const [relieverCrewIdRaw = '', relieverDisplayNameRaw = ''] = String(relieverName || '').split('::');
    const parsedRelieverName = (relieverDisplayNameRaw || relieverName || '').trim();
    const parsedRelieverCrewId = relieverDisplayNameRaw ? relieverCrewIdRaw.trim() : '';

    if (!parsedRelieverName) {
      toast.error('Please select reliever crew member');
      return;
    }

    const selectedCrewName = String(selectedCrew?.crewName || selectedCrew?.crew?.fullName || '').trim().toLowerCase();
    const selectedRelieverName = parsedRelieverName.toLowerCase();
    if (selectedCrewName && selectedRelieverName && selectedCrewName === selectedRelieverName) {
      toast.error('Crew member cannot be selected as their own reliever');
      return;
    }

    const targetVesselId = selectedCrew?.vesselId || vesselId;
    if (!targetVesselId || targetVesselId === 'all' || targetVesselId === 'N/A') {
      toast.error('Unable to determine vessel for this crew row');
      return;
    }

    try {
      console.log('[RELIEVER SAVE] Starting reliever save:', {
        assignmentId: selectedCrew._id,
        vesselId: targetVesselId,
        relieverName: parsedRelieverName,
        relieverCrewId: parsedRelieverCrewId || null,
        joiningDate: relieverJoiningDate,
        crewName: selectedCrew.crewName
      });

      const response = await api.patch(`/client/vessels/${targetVesselId}/crew/${selectedCrew._id}`, {
        action: 'relieverName',
        relieverName: parsedRelieverName,
        relieverCrewId: parsedRelieverCrewId || undefined,
        joiningDate: relieverJoiningDate
      });

      console.log('[RELIEVER SAVE] Backend response:', response.data);

      toast.success(`Reliever name "${parsedRelieverName}" saved for ${selectedCrew.crewName}`);
      if (showCrewDetailModal) {
        closeActionPanel();
      } else {
        setShowRelieverModal(false);
        setRelieverName('');
        setRelieverJoiningDate('');
        setSelectedCrew(null);
      }

      // Apply immediate UI update so reliever appears on first save.
      setCrew((prev) => prev.map((member) => {
        if (String(member?._id || '') !== String(selectedCrew?._id || '')) {
          return member;
        }

        return {
          ...member,
          relieverName: response.data?.assignment?.relieverName || parsedRelieverName,
          relieverCrewId: parsedRelieverCrewId || member.relieverCrewId || null,
          joiningDate: relieverJoiningDate || member.joiningDate
        };
      }));

      console.log('[RELIEVER SAVE] Refreshing crew list...');
      await fetchCrewList(); // Refresh the list
      console.log('[RELIEVER SAVE] Crew list refreshed');
      // Payroll profiles will be checked automatically in fetchCrewList
    } catch (error) {
      console.error('[RELIEVER SAVE] Error saving reliever name:', error);
      toast.error(error.response?.data?.message || 'Failed to save reliever name');
    }
  };

  const handleSaveWorkExtended = async () => {
    if (!workExtendedDate) {
      toast.error('Please select work extended date');
      return;
    }

    try {
      const response = await api.patch(`/client/vessels/${vesselId}/crew/${selectedCrew._id}`, {
        action: 'workExtended',
        workExtendedDate: workExtendedDate
      });

      toast.success(`Work extended date saved for ${selectedCrew.crewName}`);
      if (showCrewDetailModal) {
        closeActionPanel();
      } else {
        setShowWorkExtendedModal(false);
        setWorkExtendedDate('');
        setSelectedCrew(null);
      }
      await fetchCrewList(); // Refresh the list
      // Payroll profiles will be checked automatically in fetchCrewList
    } catch (error) {
      console.error('Error saving work extended:', error);
      toast.error(error.response?.data?.message || 'Failed to save work extended date');
    }
  };

  const handleSaveSignOff = async () => {
    if (!signOffDate) {
      toast.error('Please select sign off date');
      return;
    }
    if (!signOffReason) {
      toast.error('Please select reason of sign off');
      return;
    }

    try {
      console.log('[SIGN OFF SAVE] Sending sign-off request:', {
        assignmentId: selectedCrew._id,
        signOffDate: signOffDate,
        signOffReason: signOffReason,
        signOffNote: signOffNote || '',
        crewName: selectedCrew.crewName
      });

      const response = await api.patch(`/client/vessels/${vesselId}/crew/${selectedCrew._id}`, {
        action: 'signOff',
        signOffDate: signOffDate,
        signOffReason: signOffReason,
        signOffNote: signOffNote || ''
      });

      console.log('[SIGN OFF SAVE] Backend response:', response.data);

      toast.success(`Sign off date saved for ${selectedCrew.crewName}`);
      const savedCrew = selectedCrew;
      if (showCrewDetailModal) {
        closeActionPanel();
      } else {
        setShowSignOffModal(false);
        setSignOffDate('');
        setSignOffReason('');
        setSignOffNote('');
        setSelectedCrew(null);
      }

      console.log('[SIGN OFF SAVE] Refreshing crew list...');
      await fetchCrewList(); // Refresh the list
      console.log('[SIGN OFF SAVE] Crew list refreshed');
      applyOneTimeSignOffStatusTransition(savedCrew);
      // Payroll profiles will be checked automatically in fetchCrewList

      // Show option to create flight request
      if (await appConfirm('Would you like to create a flight request for this crew member?')) {
        handleCreateFlightRequest(savedCrew);
      }
    } catch (error) {
      console.error('Error saving sign off:', error);
      toast.error(error.response?.data?.message || 'Failed to save sign off date');
    }
  };

  const handleSavePromotion = async () => {
    if (!promotionDate) {
      toast.error('Please select promotion date');
      return;
    }
    if (!promotedRank) {
      toast.error('Please select promoted rank');
      return;
    }
    if (!promotionExtraSalary || parseFloat(promotionExtraSalary) <= 0) {
      toast.error('Please enter valid extra salary amount');
      return;
    }

    try {
      const assignmentId = selectedCrew._id || selectedCrew.assignmentId;
      console.log('[PROMOTION] Saving promotion:', {
        assignmentId,
        crewName: selectedCrew.crewName,
        promotionDate,
        promotedRank,
        promotionExtraSalary: parseFloat(promotionExtraSalary)
      });

      const response = await api.patch(`/client/vessels/${vesselId}/crew/${assignmentId}`, {
        action: 'promotion',
        promotionDate: promotionDate,
        promotedRank: promotedRank,
        promotionExtraSalary: parseFloat(promotionExtraSalary)
      });

      console.log('[PROMOTION] Promotion saved successfully:', response.data);

      toast.success(`Promotion saved for ${selectedCrew.crewName} to ${promotedRank}`);
      if (showCrewDetailModal) {
        closeActionPanel();
      } else {
        setShowPromotionModal(false);
        setPromotionDate('');
        setPromotionExtraSalary('');
        setPromotedRank('');
        setSelectedCrew(null);
      }
      await fetchCrewList(); // Refresh the list
    } catch (error) {
      console.error('[PROMOTION] Error saving promotion:', error);
      console.error('[PROMOTION] Error response:', error.response?.data);
      toast.error(error.response?.data?.message || 'Failed to save promotion');
    }
  };

  const handleCreateFlightRequest = (crewMember) => {
    // Navigate to flight request form with crew data
    const crewData = {
      crewName: crewMember.crewName || crewMember.crew?.fullName || '',
      passportNumber: crewMember.crew?.documents?.passport?.name || '',
      passportExpiryDate: crewMember.crew?.documents?.passport?.expiryDate || '',
      crewId: crewMember.crew?._id || crewMember.crewId || '',
      crewAssignment: crewMember._id || ''
    };

    // Store crew data in sessionStorage to pre-fill form
    sessionStorage.setItem('flightRequestCrewData', JSON.stringify(crewData));
    navigate(`${basePath}/flight-requests?action=create`);
  };

  const handleViewCrew = async (crewMember) => {
    try {
      setCrewDetailLoading(true);
      setViewedCrewDetails(null);
      setCrewDetailSection('personal');
      setShowCrewDetailModal(true);

      // Get crew ID from member
      const crewId = crewMember.crew?._id || crewMember.crewId || crewMember.crew;
      if (!crewId) {
        toast.error('Crew ID not found');
        setShowCrewDetailModal(false);
        return;
      }

      const response = await api.get(`/client/crew/${crewId}`);
      setViewedCrewDetails(response.data);
      // Initialize sea service records state
      setSeaServiceRecords(response.data.seaServiceRecords || []);
    } catch (error) {
      console.error('Error fetching crew details:', error);
      toast.error(error.response?.data?.message || 'Failed to load crew details');
      setShowCrewDetailModal(false);
    } finally {
      setCrewDetailLoading(false);
    }
  };

  // Close View Crew popup and trigger action (used only for viewPayroll which navigates)
  const handleViewCrewPopupAction = (action) => {
    setShowCrewDetailModal(false);
    setViewedCrewDetails(null);
    if (selectedCrew) handleActionClick(selectedCrew, action);
  };

  // Open action form in right panel (same as section click – show form on right instead of popup)
  const openActionInPanel = async (action) => {
    if (!selectedCrew) return;
    const member = selectedCrew;
    if (action === 'relieverName') {
      setRelieverName(member.relieverName || '');
      setRelieverJoiningDate('');
      setCrewDetailSection('relieverName');
    } else if (action === 'workExtended') {
      setWorkExtendedDate(member.workExtendedDate ? new Date(member.workExtendedDate).toISOString().split('T')[0] : '');
      setCrewDetailSection('workExtended');
    } else if (action === 'signOff') {
      setSignOffDate(member.signOffDate ? new Date(member.signOffDate).toISOString().split('T')[0] : '');
      setSignOffReason(member.signOffReason || '');
      setSignOffNote(member.signOffNote || '');
      setCrewDetailSection('signOff');
    } else if (action === 'swap') {
      const availableVessels = vessels.filter(v => v._id !== vesselId);
      if (availableVessels.length === 0) {
        toast.error('No other vessels available for swap');
        return;
      }
      setSwapForm({ newVesselId: '', swapReason: '', effectiveDate: new Date().toISOString().split('T')[0] });
      setCrewDetailSection('swap');
    } else if (action === 'promotion') {
      setPromotionDate(member.promotionDate ? new Date(member.promotionDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
      setPromotionExtraSalary(member.promotionExtraSalary || '');
      setPromotedRank(member.promotedRank || member.crew?.rank || '');
      setCrewDetailSection('promotion');
    } else if (action === 'createPayroll') {
      if (!hasPayrollManage) {
        toast.error('You do not have permission to create payroll profiles');
        return;
      }
      const crewId = member.crew?._id || member.crewId || member.crew;
      if (!crewId) {
        toast.error('Crew ID not found');
        return;
      }
      if (payrollCountries.length === 0) {
        const loadingToast = toast.loading('Loading payroll countries...');
        try {
          const response = await getPayrollCountries();
          const countries = response.data || [];
          setPayrollCountries(countries);
          const saudiCountry = countries.find(c => c.code === 'SA');
          setPayrollFormData({
            crew: crewId,
            payrollCountry: saudiCountry?._id || '',
            nationality: member.crew?.nationality === 'Saudi Arabia' ? 'Saudi' : 'Expat',
            iqamaNumber: '',
            passportNumber: member.crew?.documents?.passport?.name || '',
            iban: '',
            basicSalary: '',
            joinDate: member.joiningDate ? new Date(member.joiningDate).toISOString().split('T')[0] : '',
            terminationDate: member.signOffDate ? new Date(member.signOffDate).toISOString().split('T')[0] : '',
            eosEligible: true,
            allowances: []
          });
          toast.dismiss(loadingToast);
          setCrewDetailSection('createPayroll');
        } catch (error) {
          console.error('Error fetching payroll countries:', error);
          toast.dismiss(loadingToast);
          toast.error('Failed to load payroll countries');
        }
      } else {
        const saudiCountry = payrollCountries.find(c => c.code === 'SA');
        setPayrollFormData({
          crew: crewId,
          payrollCountry: saudiCountry?._id || '',
          nationality: member.crew?.nationality === 'Saudi Arabia' ? 'Saudi' : 'Expat',
          iqamaNumber: '',
          passportNumber: member.crew?.documents?.passport?.name || '',
          iban: '',
          basicSalary: '',
          joinDate: member.joiningDate ? new Date(member.joiningDate).toISOString().split('T')[0] : '',
          terminationDate: member.signOffDate ? new Date(member.signOffDate).toISOString().split('T')[0] : '',
          eosEligible: true,
          allowances: []
        });
        setCrewDetailSection('createPayroll');
      }
    }
  };

  const closeActionPanel = () => {
    setRelieverName('');
    setRelieverJoiningDate('');
    setWorkExtendedDate('');
    setSignOffDate('');
    setSignOffReason('');
    setSignOffNote('');
    setSwapForm({ newVesselId: '', swapReason: '', effectiveDate: new Date().toISOString().split('T')[0] });
    setPromotionDate('');
    setPromotionExtraSalary('');
    setPromotedRank('');
    setCrewDetailSection('personal');
  };

  const handleSaveSwap = async () => {
    if (!swapForm.newVesselId) {
      toast.error('Please select a vessel');
      return;
    }

    const crewId = selectedCrew?.crewId || selectedCrew?.crew?._id || selectedCrew?.crew;
    if (!crewId) {
      toast.error('Crew information is missing');
      return;
    }

    try {
      const response = await api.post(`/client/crew/${crewId}/swap-vessel`, {
        newVesselId: swapForm.newVesselId,
        swapReason: swapForm.swapReason || undefined,
        effectiveDate: swapForm.effectiveDate || undefined
      });

      toast.success(`Crew swapped successfully`);
      if (showCrewDetailModal) {
        closeActionPanel();
      } else {
        setShowSwapModal(false);
        setSwapForm({
          newVesselId: '',
          swapReason: '',
          effectiveDate: new Date().toISOString().split('T')[0]
        });
        setSelectedCrew(null);
      }

      if (response.data.assignment?.vessel?._id && response.data.assignment.vessel._id !== vesselId) {
        navigate(`/client/my-fleet/vessel/${response.data.assignment.vessel._id}`);
      } else {
        await fetchCrewList();
      }
    } catch (error) {
      console.error('Error swapping crew:', error);
      toast.error(error.response?.data?.message || 'Failed to swap crew');
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateWorkExtendedDays = (workExtendedDate) => {
    if (!workExtendedDate) return null;
    const extendedDate = new Date(workExtendedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    extendedDate.setHours(0, 0, 0, 0);
    const diffTime = today - extendedDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Calculate expiry status with color coding
  const getExpiryStatus = (expiryDate, isPassport = false) => {
    if (!expiryDate) return { status: 'unknown', color: 'gray', days: null };

    const expiry = new Date(expiryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (isPassport) {
      // Passport: Red if < 6 months (180 days) - all cases before 6 months should be red
      const sixMonthsInDays = 180;
      if (diffDays < 0) {
        return { status: 'expired', color: 'red', days: diffDays };
      } else if (diffDays < sixMonthsInDays) {
        // All passports expiring before 6 months should be red
        return { status: 'expiring', color: 'red', days: diffDays };
      } else {
        return { status: 'valid', color: 'green', days: diffDays };
      }
    } else {
      // Other certifications: Green if > 45 days, Yellow if 10-45 days, Red if < 10 days
      if (diffDays < 0) {
        return { status: 'expired', color: 'red', days: diffDays };
      } else if (diffDays < 10) {
        return { status: 'expiring', color: 'red', days: diffDays };
      } else if (diffDays < 45) {
        return { status: 'warning', color: 'yellow', days: diffDays };
      } else {
        return { status: 'valid', color: 'green', days: diffDays };
      }
    }
  };

  // Get certification details with expiry status
  const getCertificationDetails = (member) => {
    if (!member || !member.certifications) return [];

    const certs = [];
    const certTypes = [
      { key: 'cdc', label: 'CDC', isPassport: false },
      { key: 'coc', label: 'COC', isPassport: false },
      { key: 'huet', label: 'HUET', isPassport: false },
      { key: 'h2s', label: 'H2S', isPassport: false },
      { key: 'stcw', label: 'STCW', isPassport: false },
      { key: 'medicalCertificate', label: 'Medical', isPassport: false },
      { key: 'gmdss', label: 'GMDSS', isPassport: false },
      { key: 'passport', label: 'Passport', isPassport: true }
    ];

    certTypes.forEach(({ key, label, isPassport }) => {
      const cert = member.certifications[key];
      if (cert && cert.expiryDate) {
        const status = getExpiryStatus(cert.expiryDate, isPassport);
        certs.push({ label, status, expiryDate: cert.expiryDate });
      }
    });

    return certs;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex page-layout-stable">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
      />

      <div className={`flex-1 flex flex-col ${sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
        } transition-all duration-300 overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-2 sm:px-3 md:px-4">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <button
                  onClick={() => navigate(`${basePath}/my-fleet`)}
                  className="mr-3 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Back to My Fleet"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
                <img
                  src="/logo_dex.png?v=2"
                  alt="DexCentral Logo"
                  className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
                />
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                    {showOnboardList ? 'Onboard Crew List (All Vessels)' :
                      showAllCrewList ? 'All Crew (All Vessels)' :
                        showRelieverList ? (vesselId === 'all' ? 'Reliever List (All Vessels)' : 'Reliever List') :
                          showReturneesList ? (vesselId === 'all' ? 'Returnees List (All Vessels)' : 'Returnees List') :
                            showSignOffList ? (vesselId === 'all' ? 'Sign Off List (All Vessels)' : 'Sign Off List') :
                              showPromotionList ? (vesselId === 'all' ? 'Promotion List (All Vessels)' : 'Promotion List') :
                                'Crew List'}
                  </h1>
                  {vesselId === 'all' ? (
                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                      Results from all vessels in your fleet
                    </p>
                  ) : vessel && !showRelieverList && !showReturneesList && !showSignOffList && !showAllCrewList && !showPromotionList && (
                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                      {vessel.vesselType} {vessel.vesselId && `• ID: ${vessel.vesselId}`}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                title="Toggle Sidebar"
              >
                <Menu className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 py-3 sm:py-4 overflow-x-hidden overflow-y-auto">
          <div className="w-full overflow-x-hidden">
            {/* Action Buttons */}
            <div className="px-2 sm:px-3 md:px-4 mb-4">
              <div className="flex items-center flex-wrap gap-2 sm:gap-3 justify-end">
                {/* Filter buttons removed - navigation happens from dashboard stats cards */}
                <button
                  onClick={handleExportCSV}
                  className="px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base transition-colors"
                >
                  <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Download CSV</span>
                  <span className="sm:hidden">CSV</span>
                </button>
                <button
                  onClick={handleExportExcel}
                  className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1 sm:gap-2 text-sm sm:text-base transition-colors"
                >
                  <FileSpreadsheet className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Download Excel</span>
                  <span className="sm:hidden">Excel</span>
                </button>
              </div>
            </div>

            {/* Crew Table */}
            {loading ? (
              <div className="text-center py-12 bg-white rounded-lg shadow mx-2 sm:mx-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading crew list...</p>
              </div>
            ) : (
              showRelieverList
                ? relieverCrew.length === 0
                : showReturneesList
                  ? returneesCrew.length === 0
                  : showSignOffList
                    ? signedOffCrew.length === 0
                    : showPromotionList
                      ? promotionCrew.length === 0
                      : crew.length === 0
            ) ? (
              <div className="text-center py-12 bg-white rounded-lg shadow mx-2 sm:mx-4">
                <img
                  src="/logo_dex.png?v=2"
                  alt="DexCentral Logo"
                  className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
                />
                <p className="text-gray-600">
                  {showSignOffList ? 'No signed-off crew' : 'No crew assigned'}
                </p>
              </div>
            ) : (() => {
              const currentFilter = searchParams.get('filter');
              // IMPORTANT FIX: If signedOffCrew has data but URL doesn't have filter=signedoff,
              // automatically use signed-off columns. This handles cases where user navigates
              // to signed-off crew list but URL parameter is missing.
              const shouldUseSignedOffColumns = !showRelieverList && !showReturneesList && !showPromotionList &&
                (showSignOffList || (signedOffCrew.length > 0 && !currentFilter && crew.length === 0));

              console.log('[TABLE COLUMNS DEBUG] State values:', {
                showRelieverList,
                showSignOffList,
                showReturneesList,
                showPromotionList,
                currentFilterParam: currentFilter,
                willUseSignedOffColumns: shouldUseSignedOffColumns,
                willUseActiveColumns: !showRelieverList && !shouldUseSignedOffColumns && !showReturneesList && !showPromotionList,
                signedOffCrewCount: signedOffCrew.length,
                crewCount: crew.length,
                autoDetectedSignedOff: signedOffCrew.length > 0 && !currentFilter && crew.length === 0
              });

              const useAllCrewColumns = showAllCrewList &&
                !showRelieverList &&
                !showReturneesList &&
                !showPromotionList &&
                !shouldUseSignedOffColumns;
              const signedOffCrewIdentitySet = new Set(
                signedOffCrew
                  .map((member) => String(getFleetCrewId(member) || '').trim())
                  .filter(Boolean)
              );
              const getSyncedStatusLabel = (row) => {
                const crewIdentity = String(getFleetCrewId(row) || '').trim();
                if (crewIdentity && signedOffCrewIdentitySet.has(crewIdentity)) {
                  return 'Signed Off';
                }
                return getFleetStatusLabel(row);
              };

              const displayedData = (showRelieverList
                ? relieverCrew
                : showReturneesList
                  ? returneesCrew
                  : shouldUseSignedOffColumns
                    ? signedOffCrew
                    : showPromotionList
                      ? promotionCrew
                      : crew
              );

              const displayedEmptyMessage = showRelieverList
                ? 'No reliever crew'
                : showReturneesList
                  ? 'No returnees'
                  : shouldUseSignedOffColumns
                    ? 'No signed-off crew'
                    : showPromotionList
                      ? 'No promoted crew'
                      : showAllCrewList
                        ? 'No crew found'
                        : 'No crew assigned';

              return (
                <Card className="mx-0 sm:mx-2 md:mx-4" padding={false}>
                  <div className="overflow-x-auto px-2 py-2">
                    <Table
                      variant="client"
                      columns={useAllCrewColumns ? [
                        // All Crew List Columns (across all vessels)
                        {
                          key: 'crewId',
                          label: 'Crew ID',
                          sortable: true,
                          render: (value, row) => {
                            const crewId = row.crew?._id || row.crewId || row.crew;
                            return (
                              <div className="text-xs sm:text-sm font-medium text-gray-900 font-mono">
                                {crewId ? crewId.toString().slice(-8) : 'N/A'}
                              </div>
                            );
                          }
                        },
                        {
                          key: 'vesselName',
                          label: 'Vessel Name',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-xs sm:text-sm font-medium text-gray-900">
                              {row.vesselName || 'N/A'}
                            </div>
                          )
                        },
                        {
                          key: 'crewName',
                          label: 'Crew Name',
                          sortable: true,
                          render: (value, row) => {
                            const hasReliever = row.relieverName && row.relieverName.trim() !== '';
                            const showRelieverLabel = hasReliever &&
                              currentFilter !== 'all' &&
                              currentFilter !== 'signedoff' &&
                              currentFilter !== 'returnees';
                            return (
                              <div>
                                <div className="text-xs sm:text-sm font-medium text-gray-900">{value || 'N/A'}</div>
                                {showRelieverLabel && (
                                  <div className="text-xs text-gray-600 mt-1">
                                    Reliever: {row.relieverName}
                                  </div>
                                )}
                              </div>
                            );
                          }
                        },
                        {
                          key: 'rank',
                          label: 'Rank',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-xs sm:text-sm text-gray-900">{getFleetRankLabel(row)}</div>
                          )
                        },
                        {
                          key: 'nationality',
                          label: 'Nationality',
                          sortable: true,
                          render: (value) => (
                            <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'joiningDate',
                          label: 'Joining Date',
                          sortable: true,
                          render: (value, row) => {
                            const joiningDate = value || getFleetJoiningDate(row);
                            if (!joiningDate) {
                              return <div className="text-xs sm:text-sm text-gray-900">N/A</div>;
                            }
                            try {
                              return (
                                <div className="text-xs sm:text-sm text-gray-900">{formatDate(joiningDate)}</div>
                              );
                            } catch (error) {
                              return <div className="text-xs sm:text-sm text-gray-900">N/A</div>;
                            }
                          }
                        },
                        {
                          key: 'signOffDate',
                          label: 'Sign-Off Date',
                          sortable: true,
                          render: (value, row) => {
                            const signOffDate = value || row?.signOffDate;
                            if (!signOffDate || signOffDate === 'N/A' || signOffDate === null || signOffDate === '') {
                              return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                            }
                            try {
                              return (
                                <div className="text-xs sm:text-sm text-gray-900">{formatDate(signOffDate)}</div>
                              );
                            } catch (error) {
                              return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                            }
                          }
                        },
                        {
                          key: 'status',
                          label: 'Status',
                          sortable: true,
                          render: (value, row) => {
                            const statusLabel = getSyncedStatusLabel(row);
                            const statusValue = statusLabel;
                            return (
                              <span className={`px-2 py-1 rounded text-xs ${statusValue === 'Active' ? 'bg-green-100 text-green-800' :
                                statusValue === 'Pending Joining' || statusLabel === 'Waiting to Onboard' ? 'bg-yellow-100 text-yellow-800' :
                                  statusValue === 'Completed' || statusValue === 'Signed Off' ? 'bg-gray-100 text-gray-800' :
                                    statusValue === 'Returnee' ? 'bg-orange-100 text-orange-800' :
                                      'bg-blue-100 text-blue-800'
                                }`}>
                                {statusLabel === 'Waiting to Onboard' ? 'Waiting to Onboard' : statusLabel}
                              </span>
                            );
                          }
                        },
                        {
                          key: 'actions',
                          label: 'Action',
                          sortable: false,
                          align: 'right',
                          render: (value, row) => (
                            <button
                              type="button"
                              onClick={() => handleActionClick(row, 'viewCrew')}
                              className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200 whitespace-nowrap"
                            >
                              View Crew
                            </button>
                          )
                        }
                      ] : showRelieverList ? [
                        // Reliever Crew List Columns (same as active crew)
                        {
                          key: 'crewId',
                          label: 'ID',
                          sortable: true,
                          render: (value) => (
                            <div className="text-xs sm:text-sm font-mono text-gray-600">
                              {value ? value.toString().slice(-6) : 'N/A'}
                            </div>
                          )
                        },
                        {
                          key: 'vesselName',
                          label: 'Vessel Name',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-xs sm:text-sm font-medium text-gray-900">
                              {row.vesselName || 'N/A'}
                            </div>
                          )
                        },
                        {
                          key: 'crewName',
                          label: 'Crew Name',
                          sortable: true,
                          render: (value) => (
                            <div className="text-xs sm:text-sm font-medium text-gray-900">
                              {value || 'N/A'}
                            </div>
                          )
                        },
                        {
                          key: 'rank',
                          label: 'Rank',
                          sortable: true,
                          render: (value, row) => getFleetRankLabel(row)
                        },
                        {
                          key: 'nationality',
                          label: 'Nationality',
                          sortable: true
                        },
                        {
                          key: 'joiningDate',
                          label: 'Joining Date',
                          sortable: true,
                          render: (value) => value ? formatDate(value) : 'N/A'
                        },
                        {
                          key: 'signOffDate',
                          label: 'Sign-Off Date',
                          sortable: true,
                          render: (value, row) => {
                            const signOffDate = value || row?.signOffDate;
                            if (!signOffDate || signOffDate === 'N/A' || signOffDate === null || signOffDate === '') {
                              return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                            }
                            return (
                              <div className="text-xs sm:text-sm text-gray-900">{formatDate(signOffDate)}</div>
                            );
                          }
                        },
                        {
                          key: 'status',
                          label: 'Status',
                          sortable: true,
                          render: (value, row) => {
                            const statusLabel = getSyncedStatusLabel(row);
                            const statusValue = statusLabel === 'Waiting to Onboard' ? 'Pending Joining' : statusLabel;
                            return (
                              <span className={`px-2 py-1 rounded text-xs ${statusValue === 'Active' ? 'bg-green-100 text-green-800' :
                                statusValue === 'Pending Joining' ? 'bg-yellow-100 text-yellow-800' :
                                  statusValue === 'Completed' || statusValue === 'Signed Off' ? 'bg-gray-100 text-gray-800' :
                                    statusValue === 'Returnee' ? 'bg-orange-100 text-orange-800' :
                                      'bg-blue-100 text-blue-800'
                                }`}>
                                {statusLabel}
                              </span>
                            );
                          }
                        },
                        {
                          key: 'actions',
                          label: 'Action',
                          sortable: false,
                          align: 'right',
                          render: (value, row) => (
                            <button
                              type="button"
                              onClick={() => handleActionClick(row, 'viewCrew')}
                              className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200 whitespace-nowrap"
                            >
                              View Crew
                            </button>
                          )
                        }
                      ] : shouldUseSignedOffColumns ? [
                        // Sign Off List Columns
                        {
                          key: 'crewId',
                          label: 'Crew ID',
                          sortable: true,
                          render: (value, row) => {
                            const crewId = row.crew?._id || row.crewId || row.crew;
                            return (
                              <div className="text-xs sm:text-sm font-medium text-gray-900 font-mono">
                                {crewId ? crewId.toString().slice(-8) : 'N/A'}
                              </div>
                            );
                          }
                        },
                        {
                          key: 'crewName',
                          label: 'Crew Name',
                          sortable: true,
                          render: (value, row) => {
                            const primaryCrewName =
                              value ||
                              row?.crewName ||
                              row?.crew?.fullName ||
                              row?.originalCrewName ||
                              'N/A';

                            return (
                              <div>
                                <div className="text-xs sm:text-sm font-medium text-gray-900">{primaryCrewName}</div>
                              </div>
                            );
                          }
                        },
                        {
                          key: 'rank',
                          label: 'Rank',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-xs sm:text-sm text-gray-900">{getFleetRankLabel(row)}</div>
                          )
                        },
                        {
                          key: 'nationality',
                          label: 'Nationality',
                          sortable: true,
                          render: (value, row) => (
                            <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'joiningDate',
                          label: 'Joining Date',
                          sortable: true,
                          render: (value, row) => {
                            // Debug: Log joining date for signed-off crew list
                            console.log('[JOINING DATE RENDER - SIGNED OFF LIST] Debug:', {
                              crewName: row?.crewName,
                              value: value,
                              rowJoiningDate: row?.joiningDate,
                              memberJoiningDate: row?.member?.joiningDate,
                              finalJoiningDate: value || row?.joiningDate || row?.member?.joiningDate,
                              rowData: row
                            });

                            // Check multiple possible locations for joiningDate (similar to signOffDate)
                            const joiningDate = value || row?.joiningDate || row?.member?.joiningDate;

                            if (!joiningDate) {
                              console.warn('[JOINING DATE RENDER - SIGNED OFF LIST] No joining date found for:', row?.crewName);
                              return <div className="text-xs sm:text-sm text-gray-900">N/A</div>;
                            }

                            try {
                              const formattedDate = formatDate(joiningDate);
                              console.log('[JOINING DATE RENDER - SIGNED OFF LIST] Successfully formatted date:', formattedDate);
                              return (
                                <div className="text-xs sm:text-sm text-gray-900">{formattedDate}</div>
                              );
                            } catch (error) {
                              console.error('[JOINING DATE RENDER - SIGNED OFF LIST] Error formatting date:', error, joiningDate);
                              return <div className="text-xs sm:text-sm text-gray-900">N/A</div>;
                            }
                          }
                        },
                        {
                          key: 'signOffDate',
                          label: 'Sign-Off Date',
                          sortable: true,
                          render: (value, row) => {
                            // ALWAYS log for signed-off crew list to debug the issue
                            console.log('[SIGN OFF DATE RENDER - SIGNED OFF LIST] Row data:', {
                              crewName: row?.crewName,
                              value: value,
                              rowSignOffDate: row?.signOffDate,
                              rowDataKeys: Object.keys(row || {}),
                              rowDataValues: Object.values(row || {}).slice(0, 10), // First 10 values to see structure
                              fullRowData: row // Use row directly, JSON.stringify might fail on circular refs
                            });

                            // Check multiple possible locations for signOffDate
                            // Try value first (from Table component: row[column.key])
                            // Then check row.signOffDate directly
                            // Then check nested paths
                            const signOffDate = value || row?.signOffDate || row?.member?.signOffDate || row?.assignment?.signOffDate;

                            console.log('[SIGN OFF DATE RENDER - SIGNED OFF LIST] Final signOffDate:', {
                              crewName: row?.crewName,
                              value: value,
                              rowSignOffDate: row?.signOffDate,
                              memberSignOffDate: row?.member?.signOffDate,
                              assignmentSignOffDate: row?.assignment?.signOffDate,
                              finalSignOffDate: signOffDate,
                              signOffDateType: typeof signOffDate
                            });

                            if (!signOffDate || signOffDate === 'N/A' || signOffDate === null || signOffDate === '') {
                              console.log('[SIGN OFF DATE RENDER - SIGNED OFF LIST] No signOffDate found, returning "-"');
                              return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                            }

                            // Handle both Date objects and ISO strings
                            try {
                              const dateToFormat = signOffDate instanceof Date ? signOffDate : new Date(signOffDate);
                              // Check if date is valid
                              if (isNaN(dateToFormat.getTime())) {
                                console.warn('[SIGN OFF DATE RENDER - SIGNED OFF LIST] Invalid date:', signOffDate);
                                return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                              }
                              const formattedDate = formatDate(dateToFormat);
                              console.log('[SIGN OFF DATE RENDER - SIGNED OFF LIST] Successfully formatted date:', formattedDate);
                              return (
                                <div className="text-xs sm:text-sm text-gray-900">{formattedDate}</div>
                              );
                            } catch (error) {
                              console.error('[SIGN OFF DATE RENDER - SIGNED OFF LIST] Error formatting date:', error, signOffDate);
                              return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                            }
                          }
                        },
                        {
                          key: 'status',
                          label: 'Status',
                          sortable: true,
                          render: () => (
                            <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full w-fit bg-gray-100 text-gray-800">
                              Signed Off
                            </span>
                          )
                        },
                        {
                          key: 'actions',
                          label: 'Action',
                          sortable: false,
                          align: 'right',
                          render: (value, row) => {
                            const isReturnee = getSyncedStatusLabel(row) === 'Returnee';
                            if (isReturnee || isViewOnly) {
                              return (
                                <button
                                  onClick={() => handleActionClick(row, 'viewCrew')}
                                  className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                                >
                                  View Crew
                                </button>
                              );
                            }
                            return (
                              <button
                                onClick={() => handleCreateFlightRequest(row)}
                                className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200 whitespace-nowrap"
                              >
                                Flight Request
                              </button>
                            );
                          }
                        }
                      ] : [
                        {
                          key: 'crewId',
                          label: 'Crew ID',
                          sortable: true,
                          render: (value, row) => {
                            const crewId = row.crew?._id || row.crewId || row.crew;
                            return (
                              <div className="text-xs sm:text-sm font-medium text-gray-900 font-mono">
                                {crewId ? crewId.toString().slice(-8) : 'N/A'}
                              </div>
                            );
                          }
                        },
                        {
                          key: 'crewName',
                          label: 'Crew Name',
                          sortable: true,
                          render: (value, row) => {
                            // If this is a reliever entry (isRelieverEntry flag)
                            if (row.isRelieverEntry) {
                              // Check if this reliever entry itself has a relieverName
                              const hasReliever = row.relieverName && row.relieverName.trim() !== '';
                              const shouldHideRelieverLabel = showReturneesList || shouldUseSignedOffColumns;
                              const hasSignOffDate = row.signOffDate && row.signOffDate !== null && row.signOffDate !== 'N/A';

                              // Debug logging for reliever entry
                              if (hasReliever || hasSignOffDate) {
                                console.log('[RENDER CREW NAME - RELIEVER ENTRY] Debug:', {
                                  crewName: row.crewName,
                                  relieverName: row.relieverName,
                                  hasReliever,
                                  signOffDate: row.signOffDate,
                                  hasSignOffDate,
                                  willShowReliever: hasReliever,
                                  assignmentId: row._id || row.assignmentId
                                });
                              }

                              // Show reliever name if it exists, regardless of sign-off status
                              // Both sign-off date and reliever name should display together
                              return (
                                <div>
                                  <div className="text-xs sm:text-sm font-medium text-gray-900">
                                    {value || row.crewName || row.crew?.fullName || row.relieverName || row.originalCrewName || 'N/A'}
                                  </div>
                                  {hasReliever && !shouldHideRelieverLabel && (
                                    <div className="text-xs text-gray-600 mt-1">
                                      Reliever: {row.relieverName}
                                    </div>
                                  )}
                                </div>
                              );
                            }

                            // Regular crew member (not a reliever entry)
                            // Show reliever name if it exists, regardless of sign-off status
                            // Both sign-off date and reliever name should display together
                            const hasReliever = row.relieverName && row.relieverName.trim() !== '';
                            const showRelieverLabel = hasReliever && !showReturneesList && !shouldUseSignedOffColumns;
                            const hasSignOffDate = row.signOffDate && row.signOffDate !== null && row.signOffDate !== 'N/A';

                            // Debug logging for reliever display - log for all crew with reliever or sign-off
                            if (hasReliever || hasSignOffDate) {
                              console.log('[RENDER CREW NAME] Debug for crew:', {
                                crewName: row.crewName,
                                relieverName: row.relieverName,
                                hasReliever,
                                signOffDate: row.signOffDate,
                                hasSignOffDate,
                                willShowReliever: hasReliever,
                                assignmentId: row._id || row.assignmentId,
                                rowData: row
                              });
                            }

                            return (
                              <div>
                                <div className="text-xs sm:text-sm font-medium text-gray-900">
                                  {value || row.crewName || row.crew?.fullName || row.originalCrewName || 'N/A'}
                                </div>
                                {showRelieverLabel && (
                                  <div className="text-xs text-gray-600 mt-1">
                                    Reliever: {row.relieverName}
                                  </div>
                                )}
                              </div>
                            );
                          }
                        },
                        {
                          key: 'rank',
                          label: 'Rank',
                          sortable: true,
                          render: (value) => (
                            <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'nationality',
                          label: 'Nationality',
                          sortable: true,
                          render: (value) => (
                            <div className="text-xs sm:text-sm text-gray-900">{value || 'N/A'}</div>
                          )
                        },
                        {
                          key: 'joiningDate',
                          label: 'Joining Date',
                          sortable: true,
                          render: (value, row) => {
                            // Debug: Log joining date for active crew list (including signed-off crew shown in active list)
                            console.log('[JOINING DATE RENDER - ACTIVE CREW LIST] Debug:', {
                              crewName: row?.crewName,
                              value: value,
                              rowJoiningDate: row?.joiningDate,
                              memberJoiningDate: row?.member?.joiningDate,
                              finalJoiningDate: value || row?.joiningDate || row?.member?.joiningDate,
                              hasSignOffDate: !!row?.signOffDate,
                              signOffDate: row?.signOffDate,
                              rowData: row
                            });

                            // Check multiple possible locations for joiningDate (similar to signOffDate)
                            const joiningDate = value || row?.joiningDate || row?.member?.joiningDate;

                            if (!joiningDate) {
                              console.warn('[JOINING DATE RENDER - ACTIVE CREW LIST] No joining date found for:', row?.crewName);
                              return <div className="text-xs sm:text-sm text-gray-900">N/A</div>;
                            }

                            try {
                              const formattedDate = formatDate(joiningDate);
                              console.log('[JOINING DATE RENDER - ACTIVE CREW LIST] Successfully formatted date:', formattedDate);
                              return (
                                <div className="text-xs sm:text-sm text-gray-900">{formattedDate}</div>
                              );
                            } catch (error) {
                              console.error('[JOINING DATE RENDER - ACTIVE CREW LIST] Error formatting date:', error, joiningDate);
                              return <div className="text-xs sm:text-sm text-gray-900">N/A</div>;
                            }
                          }
                        },
                        {
                          key: 'signOffDate',
                          label: 'Sign-Off Date',
                          sortable: true,
                          render: (value, row) => {
                            // Check multiple possible locations for signOffDate
                            const signOffDate = value || row?.signOffDate || row?.member?.signOffDate;

                            // Debug logging for sign-off date display
                            if (row?.crewName === 'Daniel Müller' || row?.crewName === selectedCrew?.crewName || row?.signOffDate) {
                              console.log('[SIGN OFF DATE RENDER] Debug:', {
                                crewName: row?.crewName,
                                value: value,
                                rowSignOffDate: row?.signOffDate,
                                memberSignOffDate: row?.member?.signOffDate,
                                finalSignOffDate: signOffDate,
                                signOffDateType: typeof signOffDate,
                                rowData: row
                              });
                            }

                            if (!signOffDate || signOffDate === 'N/A' || signOffDate === null || signOffDate === '') {
                              return <div className="text-xs sm:text-sm text-gray-900">-</div>;
                            }
                            return (
                              <div className="text-xs sm:text-sm text-gray-900">{formatDate(signOffDate)}</div>
                            );
                          }
                        },
                        {
                          key: 'status',
                          label: 'Status',
                          sortable: true,
                          render: (value, row) => {
                            const statusLabel = getSyncedStatusLabel(row);
                            const statusValue = statusLabel === 'Waiting to Onboard' ? 'Pending Joining' : statusLabel;
                            return (
                              <div className="flex flex-col gap-1">
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full w-fit ${statusValue === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : statusValue === 'Pending Joining'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : statusValue === 'Completed' || statusValue === 'Signed Off'
                                      ? 'bg-gray-100 text-gray-800'
                                      : statusValue === 'Returnee'
                                        ? 'bg-orange-100 text-orange-800'
                                        : 'bg-blue-100 text-blue-800'
                                  }`}>
                                  {statusLabel}
                                </span>
                                {row.workExtended && row.workExtendedDate && (
                                  <div className="text-xs text-gray-600">
                                    Work Extended: {calculateWorkExtendedDays(row.workExtendedDate)} days
                                  </div>
                                )}
                              </div>
                            );
                          }
                        },
                        ...(!showReturneesList && hasPayrollView ? [{
                          key: 'payrollStatus',
                          label: 'Payroll',
                          sortable: false,
                          render: (value, row) => {
                            // Don't show payroll for reliever entries (unless they're active and have crew data)
                            if (row.isRelieverEntry && row.status !== 'Active') {
                              return <span className="text-xs text-gray-400">-</span>;
                            }
                            // For active reliever entries, check if they have crew data
                            if (row.isRelieverEntry && row.status === 'Active' && !row.crew) {
                              return <span className="text-xs text-gray-400">-</span>;
                            }
                            // Removed clientCreated check - show payroll status for all crew

                            const crewId = row.crew?._id || row.crewId || row.crew;
                            const hasProfile = crewPayrollProfiles[crewId];
                            return (
                              <div className="flex items-center gap-2">
                                {hasProfile ? (
                                  <Badge variant="success" className="text-xs">
                                    <DollarSign className="h-3 w-3 mr-1 inline" />
                                    Profile
                                  </Badge>
                                ) : (
                                  <Badge variant="default" className="text-xs">
                                    No Profile
                                  </Badge>
                                )}
                              </div>
                            );
                          }
                        }] : []),
                        ...(crew.some(m => !m.signOffDate && !m.isRelieverEntry) ? [{
                          key: 'certifications',
                          label: 'Certification Details',
                          sortable: false,
                          render: (value, row) => {
                            // Don't show certifications for signed-off crew or pending reliever entries
                            if (row.signOffDate || (row.isRelieverEntry && row.status !== 'Active')) {
                              return <span className="text-xs text-gray-400">-</span>;
                            }
                            // For active reliever entries, show certifications if crew data exists
                            if (row.isRelieverEntry && row.status === 'Active' && !row.crew) {
                              return <span className="text-xs text-gray-400">-</span>;
                            }
                            const certs = getCertificationDetails(row);
                            return (
                              <div className="flex flex-wrap gap-1 max-w-xs">
                                {certs.length > 0 ? (
                                  certs.map((cert, idx) => {
                                    const bgColor = cert.status.color === 'red' ? 'bg-red-400 text-red-800 border-red-200' :
                                      cert.status.color === 'yellow' ? 'bg-yellow-400 text-yellow-800 border-yellow-200' :
                                        'bg-green-400 text-green-800 border-green-200';
                                    return (
                                      <span
                                        key={idx}
                                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${bgColor}`}
                                        title={`${cert.label}: ${formatDate(cert.expiryDate)} (${cert.status.days} days)`}
                                      >
                                        {cert.label}
                                      </span>
                                    );
                                  })
                                ) : (
                                  <span className="text-xs text-gray-400">No certifications</span>
                                )}
                              </div>
                            );
                          }
                        }] : []),
                        {
                          key: 'actions',
                          label: 'Action',
                          sortable: false,
                          align: 'right',
                          render: (value, row) => {
                            const member = row;
                            // For "Pending Joining" (Waiting to Onboard) status, always show action dropdown with all options
                            // This ensures crew members waiting to onboard can access all actions
                            if (member.status === 'Pending Joining') {
                              // Continue to show actions dropdown - don't return early
                            } else if (member.isRelieverEntry) {
                              // If this is a reliever entry, only show actions if status is Active
                              if (member.status === 'Active') {
                                // Continue to show actions dropdown
                              } else {
                                // Don't show actions for pending reliever entries (unless they're "Pending Joining")
                                return (
                                  <span className="text-xs text-gray-400">-</span>
                                );
                              }
                            }
                            // Show action dropdown for all crew members except signed-off crew (unless they're reliever entries)
                            // For "Pending Joining" (Waiting to Onboard) status, show all action options
                            // Direct View Crew button (no dropdown)
                            const isReturnee = getSyncedStatusLabel(member) === 'Returnee';
                            if (member.signOffDate && !member.isRelieverEntry && !isViewOnly) {
                              if (isReturnee) {
                                return (
                                  <button
                                    type="button"
                                    onClick={() => handleActionClick(member, 'viewCrew')}
                                    className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200"
                                  >
                                    View Crew
                                  </button>
                                );
                              }
                              return (
                                <button
                                  type="button"
                                  onClick={() => handleCreateFlightRequest(member)}
                                  className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200 whitespace-nowrap"
                                >
                                  Flight Request
                                </button>
                              );
                            }
                            return (
                              <button
                                type="button"
                                onClick={() => handleActionClick(member, 'viewCrew')}
                                className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200 whitespace-nowrap"
                              >
                                View Crew
                              </button>
                            );
                          }
                        }
                      ]}
                      data={displayedData}
                      emptyMessage={
                        <div className="flex flex-col items-center py-8">
                          <UserPlus className="h-8 w-8 text-gray-400 mb-2" />
                          <p className="text-sm text-gray-500">
                            {displayedEmptyMessage}
                          </p>
                        </div>
                      }
                      loading={loading}
                    />
                  </div>
                </Card>
              );
            })()}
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
                  setRelieverJoiningDate('');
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Reliever Crew *</label>
                <select
                  value={relieverName}
                  onChange={(e) => setRelieverName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors"
                  autoFocus
                >
                  <option value="">Select a reliever crew member</option>
                  {/* Reliever Crew Options */}
                  {relieverCrew.length > 0 && (
                    <optgroup label="Reliever Crew">
                      {relieverCrew
                        .filter((reliever) => isRelieverOptionAvailable(reliever))
                        .map((reliever) => (
                          <option
                            key={`reliever-${reliever.crewId || reliever._id}`}
                            value={`${getFleetCrewId(reliever)}::${reliever.crewName || reliever.crew?.fullName || 'N/A'}`}
                          >
                            {reliever.crewName || reliever.crew?.fullName || 'N/A'}
                            {reliever.rank && reliever.rank !== 'N/A' ? ` - ${reliever.rank}` : ''}
                            {reliever.nationality && reliever.nationality !== 'N/A' ? ` (${reliever.nationality})` : ''}
                          </option>
                        ))}
                    </optgroup>
                  )}
                  {/* Returnees Crew Options */}
                  {returneesCrew.length > 0 && (
                    <optgroup label="Returnees Crew">
                      {returneesCrew
                        .filter((returnee) => isRelieverOptionAvailable(returnee))
                        .map((returnee) => (
                          <option
                            key={`returnee-${returnee.crewId || returnee._id}`}
                            value={`${getFleetCrewId(returnee)}::${returnee.crewName || returnee.crew?.fullName || 'N/A'}`}
                          >
                            {returnee.crewName || returnee.crew?.fullName || 'N/A'}
                            {returnee.rank && returnee.rank !== 'N/A' ? ` - ${returnee.rank}` : ''}
                            {returnee.nationality && returnee.nationality !== 'N/A' ? ` (${returnee.nationality})` : ''}
                          </option>
                        ))}
                    </optgroup>
                  )}
                  {relieverCrew.length === 0 && returneesCrew.length === 0 && (
                    <option value="" disabled>No reliever or returnee crew available</option>
                  )}
                </select>
                {relieverCrew.length === 0 && returneesCrew.length === 0 && (
                  <p className="mt-1 text-xs text-red-500">
                    No reliever crew members or returnees found. Please add reliever crew members or returnees first.
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Joining Date *</label>
                <input
                  type="date"
                  value={relieverJoiningDate}
                  onChange={(e) => setRelieverJoiningDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowRelieverModal(false);
                  setRelieverName('');
                  setRelieverJoiningDate('');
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

      {/* Work Extended Modal */}
      {showWorkExtendedModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Work Extended</h2>
              <button
                onClick={() => {
                  setShowWorkExtendedModal(false);
                  setWorkExtendedDate('');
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Work Extended Date *</label>
                <input
                  type="date"
                  value={workExtendedDate}
                  onChange={(e) => setWorkExtendedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowWorkExtendedModal(false);
                  setWorkExtendedDate('');
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveWorkExtended}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign Off Modal */}
      {showSignOffModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Sign Off</h2>
              <button
                onClick={() => {
                  setShowSignOffModal(false);
                  setSignOffDate('');
                  setSignOffReason('');
                  setSignOffNote('');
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Sign Off Date *</label>
                <input
                  type="date"
                  value={signOffDate}
                  onChange={(e) => setSignOffDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason of Sign Off *</label>
                <select
                  value={signOffReason}
                  onChange={(e) => setSignOffReason(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors"
                >
                  <option value="">Select reason</option>
                  <option value="Leave">Leave</option>
                  <option value="Vacation">Vacation</option>
                  <option value="Contract Completed">Contract Completed</option>
                  <option value="Terminated from Work">Terminated from Work</option>
                  <option value="Medical Leave">Medical Leave</option>
                  <option value="Others">Others</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
                <textarea
                  value={signOffNote}
                  onChange={(e) => setSignOffNote(e.target.value)}
                  rows={3}
                  placeholder="Add any additional notes..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowSignOffModal(false);
                  setSignOffDate('');
                  setSignOffReason('');
                  setSignOffNote('');
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSignOff}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Swap Modal */}
      {showSwapModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Swap Crew</h2>
              <button
                onClick={() => {
                  setShowSwapModal(false);
                  setSwapForm({
                    newVesselId: '',
                    swapReason: '',
                    effectiveDate: new Date().toISOString().split('T')[0]
                  });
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
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Current Vessel:</span> {vessel?.name || 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Vessel *</label>
                <div className="relative">
                  <select
                    value={swapForm.newVesselId}
                    onChange={(e) => setSwapForm({ ...swapForm, newVesselId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors duration-200 text-sm"
                    style={{ minHeight: '44px', fontSize: '16px' }}
                  >
                    <option value="">Select vessel</option>
                    {vessels
                      .filter(v => v._id !== vesselId)
                      .map(v => (
                        <option key={v._id} value={v._id}>
                          {v.name}{v.vesselId ? ` (${v.vesselId})` : ''}
                        </option>
                      ))
                    }
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date *</label>
                <input
                  type="date"
                  value={swapForm.effectiveDate}
                  onChange={(e) => setSwapForm({ ...swapForm, effectiveDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Swap Reason (Optional)</label>
                <textarea
                  value={swapForm.swapReason}
                  onChange={(e) => setSwapForm({ ...swapForm, swapReason: e.target.value })}
                  placeholder="Enter reason for swap"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowSwapModal(false);
                  setSwapForm({
                    newVesselId: '',
                    swapReason: '',
                    effectiveDate: new Date().toISOString().split('T')[0]
                  });
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSwap}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Swap
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Promotion Modal */}
      {showPromotionModal && selectedCrew && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Promotion</h2>
              <button
                onClick={() => {
                  setShowPromotionModal(false);
                  setPromotionDate('');
                  setPromotionExtraSalary('');
                  setPromotedRank('');
                  setSelectedCrew(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Crew Name</label>
                <input
                  type="text"
                  value={selectedCrew.crewName || selectedCrew.crew?.fullName || ''}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Promotion Date *</label>
                <input
                  type="date"
                  value={promotionDate}
                  onChange={(e) => setPromotionDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Promoted Rank *</label>
                <div className="relative">
                  <select
                    value={promotedRank}
                    onChange={(e) => setPromotedRank(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700 appearance-none cursor-pointer hover:border-gray-400 transition-colors"
                  >
                    <option value="">Select rank</option>
                    <option value="Master (Captain)">Master (Captain)</option>
                    <option value="Chief Engineer">Chief Engineer</option>
                    <option value="Chief Officer">Chief Officer</option>
                    <option value="Second Engineer">Second Engineer</option>
                    <option value="Second Officer">Second Officer</option>
                    <option value="Third Engineer">Third Engineer</option>
                    <option value="Third Officer">Third Officer</option>
                    <option value="Bosun">Bosun</option>
                    <option value="AB (Able Seaman)">AB (Able Seaman)</option>
                    <option value="Oiler">Oiler</option>
                    <option value="Fitter">Fitter</option>
                    <option value="Welder">Welder</option>
                    <option value="Deck Cadet">Deck Cadet</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Extra Salary (Amount) *</label>
                <input
                  type="number"
                  value={promotionExtraSalary}
                  onChange={(e) => setPromotionExtraSalary(e.target.value)}
                  placeholder="Enter extra salary amount"
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">This amount will be added to the payslip</p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowPromotionModal(false);
                  setPromotionDate('');
                  setPromotionExtraSalary('');
                  setPromotedRank('');
                  setSelectedCrew(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePromotion}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save Promotion
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Crew Detail Modal - larger size, professional layout with colour theme */}
      <ViewModal
        isOpen={showCrewDetailModal}
        onClose={() => {
          setShowCrewDetailModal(false);
          setViewedCrewDetails(null);
        }}
        title="Crew Profile"
        size="2xl"
      >
        <div className="px-0 crew-profile-modal bg-sky-50">
          {crewDetailLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20 min-h-[360px] text-center bg-sky-50">
              <svg className="animate-spin h-14 w-14 text-indigo-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <p className="text-sm font-medium text-slate-600">Loading crew profile...</p>
            </div>
          ) : viewedCrewDetails ? (
            <div className="flex min-h-[560px] max-h-[calc(90vh-8rem)] overflow-hidden bg-sky-50">
              {/* Sidebar - fixed; only content area scrolls */}
              <nav className="w-56 flex-shrink-0 bg-sky-100/80 border-r border-sky-200 py-5 pl-5 pr-4 space-y-0.5 overflow-y-auto modal-scroll-light">
                {viewedCrewDetails.fullName && (
                  <div className="mb-4 pb-4 border-b border-slate-200">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Crew Member</p>
                    <p className="text-sm font-semibold text-slate-900 truncate" title={viewedCrewDetails.fullName}>{viewedCrewDetails.fullName}</p>
                    {viewedCrewDetails.rank && <p className="text-xs text-slate-500 mt-0.5">{viewedCrewDetails.rank}</p>}
                  </div>
                )}
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 mt-2">Sections</p>
                <button type="button" onClick={() => setCrewDetailSection('personal')} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${crewDetailSection === 'personal' ? 'bg-indigo-600 text-white font-medium shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200'}`}>Personal Information</button>
                <button type="button" onClick={() => setCrewDetailSection('bankAccount')} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${crewDetailSection === 'bankAccount' ? 'bg-indigo-600 text-white font-medium shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200'}`}>Bank Account Details</button>
                <button type="button" onClick={() => setCrewDetailSection('documents')} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${crewDetailSection === 'documents' ? 'bg-indigo-600 text-white font-medium shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200'}`}>Available Documents</button>
                <button type="button" onClick={() => setCrewDetailSection('certificates')} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${crewDetailSection === 'certificates' ? 'bg-indigo-600 text-white font-medium shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200'}`}>Certificates</button>
                <button type="button" onClick={() => setCrewDetailSection('seaService')} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${crewDetailSection === 'seaService' ? 'bg-indigo-600 text-white font-medium shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200'}`}>Sea Service Records</button>
                {selectedCrew && !showReturneesList && !(selectedCrew.signOffDate && !selectedCrew.isRelieverEntry) && (
                  <>
                    <div className="my-4 border-t border-slate-200" />
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Actions</p>
                    <div className="flex flex-col gap-1.5">
                      {(() => {
                        const crewId = selectedCrew.crew?._id || selectedCrew.crewId || selectedCrew.crew;
                        const hasProfile = crewPayrollProfiles[crewId];
                        if (hasPayrollView) {
                          if (hasProfile) {
                            return (
                              <button type="button" onClick={() => handleViewCrewPopupAction('viewPayroll')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100">View Payroll Profile</button>
                            );
                          }
                          if (hasPayrollManage) {
                            return (
                              <button type="button" onClick={() => openActionInPanel('createPayroll')} className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-100 ${crewDetailSection === 'createPayroll' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'text-slate-700 bg-slate-50'}`}>Create Payroll Profile</button>
                            );
                          }
                        }
                        return null;
                      })()}
                      {!isViewOnly && (
                        <>
                      <button type="button" onClick={() => openActionInPanel('relieverName')} className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${crewDetailSection === 'relieverName' ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}>Reliever Name</button>
                      <button type="button" onClick={() => openActionInPanel('workExtended')} className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${crewDetailSection === 'workExtended' ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}>Work Extended</button>
                      <button type="button" onClick={() => openActionInPanel('promotion')} className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${crewDetailSection === 'promotion' ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}>Promotion</button>
                      <button type="button" onClick={() => openActionInPanel('swap')} className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${crewDetailSection === 'swap' ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}>Swap</button>
                      <button type="button" onClick={() => openActionInPanel('signOff')} className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${crewDetailSection === 'signOff' ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}>Sign Off</button>
                        </>
                      )}
                    </div>
                  </>
                )}
              </nav>
              {/* Main content: show selected section */}
              <div className="flex-1 overflow-auto min-w-0 bg-sky-50 py-6 px-6 modal-scroll-light">
                {crewDetailSection === 'personal' && (
                  <div className="max-w-3xl space-y-8">
                    {/* Personal Information */}
                    <div>
                      <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">
                        Personal Information
                      </h4>
                      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-white">
                        <table className="min-w-full text-sm">
                          <tbody>
                            <tr className="border-b border-slate-100">
                              <td className="w-52 px-4 py-2 font-medium text-slate-500">Name</td>
                              <td className="px-4 py-2 text-slate-900">{viewedCrewDetails.fullName}</td>
                            </tr>
                            <tr className="border-b border-slate-100">
                              <td className="px-4 py-2 font-medium text-slate-500">Rank</td>
                              <td className="px-4 py-2 text-slate-900">{viewedCrewDetails.rank}</td>
                            </tr>
                            {viewedCrewDetails.employeePosition && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Employee Position</td>
                                <td className="px-4 py-2 text-slate-900">{viewedCrewDetails.employeePosition}</td>
                              </tr>
                            )}
                            <tr className="border-b border-slate-100">
                              <td className="px-4 py-2 font-medium text-slate-500">Nationality</td>
                              <td className="px-4 py-2 text-slate-900">{viewedCrewDetails.nationality}</td>
                            </tr>
                            {viewedCrewDetails.dateOfBirth && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Date of Birth</td>
                                <td className="px-4 py-2 text-slate-900">
                                  {formatDate(viewedCrewDetails.dateOfBirth)}
                                </td>
                              </tr>
                            )}
                            {viewedCrewDetails.bloodType && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Blood Type</td>
                                <td className="px-4 py-2 text-slate-900">{viewedCrewDetails.bloodType}</td>
                              </tr>
                            )}
                            {viewedCrewDetails.religion && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Religion</td>
                                <td className="px-4 py-2 text-slate-900">{viewedCrewDetails.religion}</td>
                              </tr>
                            )}
                            <tr className="border-b border-slate-100">
                              <td className="px-4 py-2 font-medium text-slate-500">Joining Date</td>
                              <td className="px-4 py-2 text-slate-900">
                                {formatDate(viewedCrewDetails.availabilityDate)}
                              </td>
                            </tr>
                            {viewedCrewDetails.email && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Email</td>
                                <td className="px-4 py-2 text-slate-900 break-all">
                                  {viewedCrewDetails.email}
                                </td>
                              </tr>
                            )}
                            {viewedCrewDetails.phone && (
                              <tr>
                                <td className="px-4 py-2 font-medium text-slate-500">Phone</td>
                                <td className="px-4 py-2 text-slate-900">
                                  {viewedCrewDetails.phoneCountryCode} {viewedCrewDetails.phone}
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    {/* Professional Information - inside Personal */}
                    <div>
                      <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Professional Information</h4>
                      <div className="mt-4 space-y-3">
                        <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-40 shrink-0">Vessel Type</span><span className="text-slate-900">{viewedCrewDetails.preferredVesselType || viewedCrewDetails.vesselType || 'Not specified'}</span></div>
                        <div className="flex py-2 border-b border-slate-100 items-center gap-2"><span className="font-medium text-slate-500 w-40 shrink-0">Status</span>
                          <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${viewedCrewDetails.status === 'approved' || viewedCrewDetails.status === 'onboarded' ? 'bg-emerald-100 text-emerald-800' : viewedCrewDetails.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>
                            {viewedCrewDetails.status === 'approved' || viewedCrewDetails.status === 'onboarded' ? 'Onboard' : viewedCrewDetails.status || 'Pending'}
                          </span>
                        </div>
                        {viewedCrewDetails.clientCreated && <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-40 shrink-0">Source</span><span className="text-slate-900">Client Created</span></div>}
                      </div>
                      {viewedCrewDetails.seaTimeSummary && <div className="mt-5"><h5 className="text-sm font-medium text-slate-500 mb-2">Experience</h5><p className="text-sm text-slate-900 bg-slate-50 p-4 rounded-lg border border-slate-100">{viewedCrewDetails.seaTimeSummary}</p></div>}
                      {viewedCrewDetails.additionalNotes && <div className="mt-5"><h5 className="text-sm font-medium text-slate-500 mb-2">Additional Notes</h5><p className="text-sm text-slate-900 bg-slate-50 p-4 rounded-lg border border-slate-100">{viewedCrewDetails.additionalNotes}</p></div>}
                    </div>
                    {/* Next of Kin Details - inside Personal */}
                    <div>
                      <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Next of Kin Details</h4>
                      {viewedCrewDetails.nextOfKin ? (
                        <div className="mt-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-36 shrink-0">Full Name</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.fullName || 'N/A'}</span></div>
                            <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-36 shrink-0">Relationship</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.relationship || 'N/A'}</span></div>
                            <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-36 shrink-0">Phone</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.phoneCountryCode || ''} {viewedCrewDetails.nextOfKin.phone || 'N/A'}</span></div>
                            {viewedCrewDetails.nextOfKin.email && <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-36 shrink-0">Email</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.email}</span></div>}
                            {viewedCrewDetails.nextOfKin.bloodType && <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-36 shrink-0">Blood Type</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.bloodType}</span></div>}
                            {viewedCrewDetails.nextOfKin.religion && <div className="flex py-2 border-b border-slate-100"><span className="font-medium text-slate-500 w-36 shrink-0">Religion</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.religion}</span></div>}
                            <div className="flex py-2 md:col-span-2"><span className="font-medium text-slate-500 w-36 shrink-0">Address</span><span className="text-slate-900">{viewedCrewDetails.nextOfKin.address || 'N/A'}</span></div>
                          </div>
                        </div>
                      ) : (
                        <p className="mt-4 text-sm text-slate-500">No next of kin details available.</p>
                      )}
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Uniform Details</h4>
                      {viewedCrewDetails.uniformDetails ? (
                        <div className="mt-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="flex justify-between items-center py-2 border-b border-slate-100"><span className="font-medium text-slate-500 shrink-0">Coverall/Boiler suit - size</span><span className="text-slate-900 text-right">{viewedCrewDetails.uniformDetails.coverallSize || 'N/A'}</span></div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-100"><span className="font-medium text-slate-500 shrink-0">Shoe size</span><span className="text-slate-900 text-right">{viewedCrewDetails.uniformDetails.shoeSize || 'N/A'}</span></div>
                          </div>
                        </div>
                      ) : (
                        <p className="mt-4 text-sm text-slate-500">No uniform details available.</p>
                      )}
                    </div>
                  </div>
                )}
                {/* Action forms – right side (no popup) */}
                {crewDetailSection === 'relieverName' && selectedCrew && (
                  <div className="max-w-xl rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                    <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Reliever Name</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1"><span className="font-medium">Crew Member:</span> {selectedCrew.crewName}</p>
                        <p className="text-sm text-gray-600"><span className="font-medium">Rank:</span> {selectedCrew.rank}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Reliever Crew *</label>
                        <select value={relieverName} onChange={(e) => setRelieverName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700" autoFocus>
                          <option value="">Select a reliever crew member</option>
                          {relieverCrew.length > 0 && <optgroup label="Reliever Crew">{relieverCrew.filter((r) => isRelieverOptionAvailable(r)).map((reliever) => (<option key={`reliever-${reliever.crewId || reliever._id}`} value={`${getFleetCrewId(reliever)}::${reliever.crewName || reliever.crew?.fullName || 'N/A'}`}>{reliever.crewName || reliever.crew?.fullName || 'N/A'}{reliever.rank && reliever.rank !== 'N/A' ? ` - ${reliever.rank}` : ''}{reliever.nationality && reliever.nationality !== 'N/A' ? ` (${reliever.nationality})` : ''}</option>))}</optgroup>}
                          {returneesCrew.length > 0 && <optgroup label="Returnees Crew">{returneesCrew.filter((r) => isRelieverOptionAvailable(r)).map((returnee) => (<option key={`returnee-${returnee.crewId || returnee._id}`} value={`${getFleetCrewId(returnee)}::${returnee.crewName || returnee.crew?.fullName || 'N/A'}`}>{returnee.crewName || returnee.crew?.fullName || 'N/A'}{returnee.rank && returnee.rank !== 'N/A' ? ` - ${returnee.rank}` : ''}{returnee.nationality && returnee.nationality !== 'N/A' ? ` (${returnee.nationality})` : ''}</option>))}</optgroup>}
                          {relieverCrew.length === 0 && returneesCrew.length === 0 && <option value="" disabled>No reliever or returnee crew available</option>}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Joining Date *</label>
                        <input type="date" value={relieverJoiningDate} onChange={(e) => setRelieverJoiningDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700" required />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button type="button" onClick={closeActionPanel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                      <button type="button" onClick={handleSaveReliever} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Save</button>
                    </div>
                  </div>
                )}
                {crewDetailSection === 'workExtended' && selectedCrew && (
                  <div className="max-w-xl rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                    <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Work Extended</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1"><span className="font-medium">Crew Member:</span> {selectedCrew.crewName}</p>
                        <p className="text-sm text-gray-600"><span className="font-medium">Rank:</span> {selectedCrew.rank}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Work Extended Date *</label>
                        <input type="date" value={workExtendedDate} onChange={(e) => setWorkExtendedDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" autoFocus />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button type="button" onClick={closeActionPanel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                      <button type="button" onClick={handleSaveWorkExtended} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Save</button>
                    </div>
                  </div>
                )}
                {crewDetailSection === 'signOff' && selectedCrew && (
                  <div className="max-w-xl rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                    <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Sign Off</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1"><span className="font-medium">Crew Member:</span> {selectedCrew.crewName}</p>
                        <p className="text-sm text-gray-600"><span className="font-medium">Rank:</span> {selectedCrew.rank}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sign Off Date *</label>
                        <input type="date" value={signOffDate} onChange={(e) => setSignOffDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" autoFocus />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Reason of Sign Off *</label>
                        <select value={signOffReason} onChange={(e) => setSignOffReason(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700">
                          <option value="">Select reason</option>
                          <option value="Leave">Leave</option>
                          <option value="Vacation">Vacation</option>
                          <option value="Contract Completed">Contract Completed</option>
                          <option value="Terminated from Work">Terminated from Work</option>
                          <option value="Medical Leave">Medical Leave</option>
                          <option value="Others">Others</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
                        <textarea value={signOffNote} onChange={(e) => setSignOffNote(e.target.value)} rows={3} placeholder="Add any additional notes..." className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none" />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button type="button" onClick={closeActionPanel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                      <button type="button" onClick={handleSaveSignOff} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Save</button>
                    </div>
                  </div>
                )}
                {crewDetailSection === 'swap' && selectedCrew && (
                  <div className="max-w-xl rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                    <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Swap Crew</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1"><span className="font-medium">Crew Member:</span> {selectedCrew.crewName}</p>
                        <p className="text-sm text-gray-600"><span className="font-medium">Rank:</span> {selectedCrew.rank}</p>
                        <p className="text-sm text-gray-600"><span className="font-medium">Current Vessel:</span> {vessel?.name || 'N/A'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">New Vessel *</label>
                        <select value={swapForm.newVesselId} onChange={(e) => setSwapForm({ ...swapForm, newVesselId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700">
                          <option value="">Select vessel</option>
                          {vessels.filter(v => v._id !== vesselId).map(v => (<option key={v._id} value={v._id}>{v.name}{v.vesselId ? ` (${v.vesselId})` : ''}</option>))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date *</label>
                        <input type="date" value={swapForm.effectiveDate} onChange={(e) => setSwapForm({ ...swapForm, effectiveDate: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Swap Reason (Optional)</label>
                        <textarea value={swapForm.swapReason} onChange={(e) => setSwapForm({ ...swapForm, swapReason: e.target.value })} placeholder="Enter reason for swap" rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button type="button" onClick={closeActionPanel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                      <button type="button" onClick={handleSaveSwap} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Swap</button>
                    </div>
                  </div>
                )}
                {crewDetailSection === 'promotion' && selectedCrew && (
                  <div className="max-w-xl rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                    <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Promotion</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Crew Name</label>
                        <input type="text" value={selectedCrew.crewName || selectedCrew.crew?.fullName || ''} disabled className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Promotion Date *</label>
                        <input type="date" value={promotionDate} onChange={(e) => setPromotionDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Promoted Rank *</label>
                        <select value={promotedRank} onChange={(e) => setPromotedRank(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-gray-700">
                          <option value="">Select rank</option>
                          <option value="Master (Captain)">Master (Captain)</option>
                          <option value="Chief Engineer">Chief Engineer</option>
                          <option value="Chief Officer">Chief Officer</option>
                          <option value="Second Engineer">Second Engineer</option>
                          <option value="Second Officer">Second Officer</option>
                          <option value="Third Engineer">Third Engineer</option>
                          <option value="Third Officer">Third Officer</option>
                          <option value="Bosun">Bosun</option>
                          <option value="AB (Able Seaman)">AB (Able Seaman)</option>
                          <option value="Oiler">Oiler</option>
                          <option value="Fitter">Fitter</option>
                          <option value="Welder">Welder</option>
                          <option value="Deck Cadet">Deck Cadet</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Extra Salary (Amount) *</label>
                        <input type="number" value={promotionExtraSalary} onChange={(e) => setPromotionExtraSalary(e.target.value)} placeholder="Enter extra salary amount" min="0" step="0.01" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                        <p className="text-xs text-gray-500 mt-1">This amount will be added to the payslip</p>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button type="button" onClick={closeActionPanel} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
                      <button type="button" onClick={handleSavePromotion} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Save Promotion</button>
                    </div>
                  </div>
                )}
                {crewDetailSection === 'createPayroll' && selectedCrew && payrollFormData.crew && (
                  <div className="max-w-2xl rounded-xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm">
                    <h4 className="text-base font-semibold text-slate-900 mb-1 pb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3">Create Payroll Profile</h4>
                    <EmployeeProfileForm
                      profile={payrollFormData}
                      onSubmit={async (data) => {
                        try {
                          if (userType === 'client') await createClientPayrollProfile(data);
                          else await createPayrollProfile(data);
                          toast.success('Payroll profile created successfully');
                          closeActionPanel();
                          await fetchCrewList();
                        } catch (error) {
                          console.error('Error creating payroll profile:', error);
                          const errorMessage = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'Failed to create payroll profile';
                          toast.error(errorMessage);
                        }
                      }}
                      onCancel={closeActionPanel}
                    />
                  </div>
                )}
                {crewDetailSection === 'certificates' && (
                <div>
                  <h4 className="text-md font-semibold text-slate-900 mb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3 pb-2">Certificates</h4>
                  {viewedCrewDetails.certifications && Object.keys(viewedCrewDetails.certifications).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(viewedCrewDetails.certifications).map(([certType, cert]) => {
                      if (!cert || (!cert.issueDate && !cert.expiryDate)) return null;

                      const certLabels = {
                        cdc: 'CDC',
                        coc: 'COC',
                        huet: 'HUET',
                        h2s: 'H2S',
                        stcw: 'STCW',
                        medicalCertificate: 'Medical Certificate',
                        gmdss: 'GMDSS',
                        passport: 'Passport'
                      };

                      return (
                        <div key={certType} className="border border-gray-200 rounded-lg p-3 bg-white">
                          <div className="font-medium text-gray-900 mb-2">{certLabels[certType] || certType}</div>
                          {cert.issueDate && (
                            <div className="text-sm text-gray-600">
                              <span className="font-medium">Issue:</span> {formatDate(cert.issueDate)}
                            </div>
                          )}
                          {cert.expiryDate && (
                            <div className="text-sm text-gray-600">
                              <span className="font-medium">Expiry:</span> {formatDate(cert.expiryDate)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  ) : (
                    <p className="text-sm text-gray-500">No certificates available.</p>
                  )}
                </div>
                )}
                {crewDetailSection === 'bankAccount' && (
                  <div className="max-w-3xl">
                    <h4 className="text-md font-semibold text-slate-900 mb-3 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3 pb-2">
                      Bank Account Details
                    </h4>
                    {viewedCrewDetails.bankAccount ? (
                      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                        <table className="min-w-full text-sm">
                          <tbody>
                            {viewedCrewDetails.bankAccount.holderName && (
                              <tr className="border-b border-slate-100">
                                <td className="w-56 px-4 py-2 font-medium text-slate-500">
                                  Account Holder Name
                                </td>
                                <td className="px-4 py-2 text-slate-900">
                                  {viewedCrewDetails.bankAccount.holderName}
                                </td>
                              </tr>
                            )}
                            {viewedCrewDetails.bankAccount.accountNumber && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">
                                  Account Number
                                </td>
                                <td className="px-4 py-2 text-slate-900">
                                  {viewedCrewDetails.bankAccount.accountNumber}
                                </td>
                              </tr>
                            )}
                            {viewedCrewDetails.bankAccount.swiftCode && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Swift Code</td>
                                <td className="px-4 py-2 text-slate-900">
                                  {viewedCrewDetails.bankAccount.swiftCode}
                                </td>
                              </tr>
                            )}
                            {viewedCrewDetails.bankAccount.bankName && (
                              <tr className="border-b border-slate-100">
                                <td className="px-4 py-2 font-medium text-slate-500">Bank Name</td>
                                <td className="px-4 py-2 text-slate-900">
                                  {viewedCrewDetails.bankAccount.bankName}
                                </td>
                              </tr>
                            )}
                            {viewedCrewDetails.bankAccount.bankAddress && (
                              <tr>
                                <td className="px-4 py-2 font-medium text-slate-500 align-top">
                                  Bank Address
                                </td>
                                <td className="px-4 py-2 text-slate-900 whitespace-pre-line">
                                  {viewedCrewDetails.bankAccount.bankAddress}
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">No bank account details available.</p>
                    )}
                  </div>
                )}
                {crewDetailSection === 'documents' && (
              <div>
                <h4 className="text-md font-semibold text-slate-900 mb-4 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3 pb-2">Available Documents</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {viewedCrewDetails.documents && Object.keys(viewedCrewDetails.documents).length > 0 ? (
                    Object.entries(viewedCrewDetails.documents)
                      .filter(([docType, doc]) => {
                        // Show documents that exist and have data/url/fileName/name
                        // Support both old format (data, name) and new format (url, fileName)
                        return doc && (
                          doc.data ||
                          doc.url ||
                          doc.name ||
                          doc.fileName ||
                          (doc.fileType && doc.fileSize)
                        );
                      })
                      .map(([docType, doc]) => {
                        // Document type labels
                        const docLabels = {
                          cv: 'CV',
                          passport: 'Passport',
                          stcw: 'STCW',
                          coc: 'COC',
                          seamanBook: 'Seaman Book',
                          visa: 'Visa',
                          photo: 'Photo',
                          cdc: 'CDC',
                          aramcoApproveLetter: 'Aramco Approve Letter',
                          lastAppraisals: 'Last Appraisals',
                          additionalVisas: 'Additional Visas',
                          adnocApproveLetter: 'ADNOC Approve Letter',
                          marlinsScoreCard: 'Marlins Score Card',
                          nebosh: 'NEBOSH',
                          poshSafety: 'POSH Safety'
                        };

                        const label = docLabels[docType] || docType.replace(/([A-Z])/g, ' $1').trim();
                        const requiredDocs = ['cv', 'passport'];
                        const isRequired = requiredDocs.includes(docType);

                        // Get document name (support both old and new format)
                        const docName = doc.fileName || doc.name || 'Document';

                        // Check if document has URL (S3) or can be viewed via API
                        const hasUrl = !!doc.url;
                        const canView = !!(doc.data || doc.url || doc.fileName || doc.name);

                        const handleViewDocument = async () => {
                          if (!canView) {
                            toast.error('Document not available for viewing');
                            return;
                          }

                          try {
                            // If document has direct URL (S3), open it directly
                            if (hasUrl) {
                              window.open(doc.url, '_blank', 'noopener,noreferrer');
                              return;
                            }

                            // Otherwise, fetch via API endpoint
                            const allowedDocs = ['cv', 'passport', 'cdc', 'stcw', 'coc', 'seamanBook', 'visa', 'photo'];
                            const additionalAllowedDocs = ['aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];

                            if (!allowedDocs.includes(docType) && !additionalAllowedDocs.includes(docType)) {
                              toast.error('This document type is not available for viewing');
                              return;
                            }

                            toast.loading('Loading document...', { id: 'view-document' });

                            const endpoint = docType === 'cv'
                              ? `/client/crew/${viewedCrewDetails._id}/cv`
                              : `/client/crew/${viewedCrewDetails._id}/certificate/${docType}`;

                            const response = await api.get(endpoint, {
                              responseType: 'blob',
                              timeout: 60000
                            });

                            const contentType = response.headers['content-type'] || 'application/pdf';

                            // Quick validation - check if it's JSON error
                            if (contentType.includes('application/json')) {
                              const text = await response.data.text();
                              const errorData = JSON.parse(text);
                              toast.error(errorData.message || 'Failed to load document', { id: 'view-document' });
                              return;
                            }

                            // Create blob URL and open in new tab
                            const blob = new Blob([response.data], { type: contentType });
                            const url = window.URL.createObjectURL(blob);
                            window.open(url, '_blank', 'noopener,noreferrer');

                            // Clean up blob URL after a delay
                            setTimeout(() => window.URL.revokeObjectURL(url), 100);

                            toast.success('Document opened', { id: 'view-document' });
                          } catch (error) {
                            console.error('Error viewing document:', error);
                            toast.error(error.response?.data?.message || 'Failed to load document', { id: 'view-document' });
                          }
                        };

                        return (
                          <div key={docType} className="border-2 rounded-xl p-4 border-green-200 bg-gradient-to-br from-green-50 to-green-100 transition-all duration-200 hover:shadow-md">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-3 mb-2">
                                  <div className="p-1.5 rounded-lg flex flex-col items-center justify-center bg-red-50 border border-red-100 shadow-sm flex-shrink-0">
                                    <FileText className="h-5 w-5 text-red-500 mb-0.5" strokeWidth={1.5} />
                                    <span className="text-[8px] font-bold text-red-600 leading-none uppercase tracking-wider">PDF</span>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-900">{label}</p>
                                    <p className="text-xs text-gray-600">
                                      {isRequired ? 'Required Document' : 'Optional Document'}
                                    </p>
                                    {docName && docName !== 'Document' && (
                                      <p className="text-xs text-gray-500 mt-1 truncate">{docName}</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                              {canView && (
                                <div className="flex-shrink-0 self-start">
                                  <button
                                    onClick={handleViewDocument}
                                    className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-center"
                                    title="View Document"
                                    data-doc-type={docType}
                                    style={{ minWidth: '40px', minHeight: '40px' }}
                                  >
                                    <Eye className="h-5 w-5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })
                  ) : (
                    <div className="col-span-2 text-center py-4">
                      <p className="text-sm text-gray-500">No documents available</p>
                    </div>
                  )}
                </div>
              </div>
                )}

                {crewDetailSection === 'seaService' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-md font-semibold text-slate-900 border-b-2 border-slate-200 border-l-4 border-l-indigo-500 pl-3 pb-2">Sea Service Records</h4>
                  {!isViewOnly && (
                  <button
                    onClick={() => {
                      setEditingSeaServiceIndex(null);
                      setShowSeaServiceModal(true);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-md hover:bg-indigo-100 transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                    Add Record
                  </button>
                  )}
                </div>
                {seaServiceRecords && seaServiceRecords.length > 0 ? (
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="overflow-x-auto max-h-96 overflow-y-auto client-table-theme client-table-theme-compact">
                      <table className="min-w-full divide-y divide-gray-200 client-table-theme-table">
                        <thead className="bg-gray-50 sticky top-0 client-table-theme-head">
                          <tr>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">IMO Number</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Vessel Name</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Rank</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Vessel Type</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Flag</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Company</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Date of Joined</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Date of Signed Off</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Total Days</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Trading Area</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Reason for Sign-off</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">GRT</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">DWT</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Engine Type</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Engine Power</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">DP Class</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Status</th>
                            <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 client-table-theme-body">
                          {seaServiceRecords.map((record, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-2 py-2 text-xs text-gray-900">{record.imoNumber || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.vesselName || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.rank || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.vesselType || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.flag || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.company || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">
                                {record.fromDate ? formatDate(record.fromDate) : '-'}
                              </td>
                              <td className="px-2 py-2 text-xs text-gray-900">
                                {record.toDate ? formatDate(record.toDate) : '-'}
                              </td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.totalDays || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.tradingArea || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.reasonSignOff || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.grt || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.dwt || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.engineType || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.enginePower || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.dpClass || '-'}</td>
                              <td className="px-2 py-2 text-xs text-gray-900">{record.status || '-'}</td>
                              <td className="px-2 py-2 text-xs">
                                {!isViewOnly && (
                                <div className="flex gap-1">
                                  <button
                                    onClick={() => {
                                      setEditingSeaServiceIndex(index);
                                      setShowSeaServiceModal(true);
                                    }}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Edit"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={async () => {
                                      if (await appConfirm('Are you sure you want to delete this record?')) {
                                        const updatedRecords = seaServiceRecords.filter((_, i) => i !== index);
                                        setSeaServiceRecords(updatedRecords);
                                        try {
                                          await api.put(`/crew/${viewedCrewDetails._id}`, {
                                            seaServiceRecords: updatedRecords
                                          });
                                          toast.success('Sea Service Record deleted successfully');
                                          const response = await api.get(`/client/crew/${viewedCrewDetails._id}`);
                                          setViewedCrewDetails(response.data);
                                        } catch (error) {
                                          console.error('Error deleting sea service record:', error);
                                          toast.error('Failed to delete sea service record');
                                          setSeaServiceRecords(seaServiceRecords);
                                        }
                                      }
                                    }}
                                    className="text-red-600 hover:text-red-800"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500 border border-gray-200 rounded-lg">
                    <p className="text-sm">No sea service records added yet.</p>
                    <p className="text-xs mt-1">Click "Add Record" to add a new record.</p>
                  </div>
                )}
              </div>
                )}

              {/* Update Button - show in all sections */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={async () => {
                    try {
                      // Fetch full crew data (with email and phone) for update form
                      if (viewedCrewDetails?._id) {
                        const response = await api.get(`/crew/${viewedCrewDetails._id}`);
                        setViewedCrewDetails(response.data);
                      }
                      setShowCrewDetailModal(false);
                      setShowUpdateCrewModal(true);
                    } catch (error) {
                      console.error('Error fetching full crew data:', error);
                      toast.error('Failed to load crew data for update');
                    }
                  }}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Update Crew Details
                </button>
              </div>
              </div>
              {/* Profile photo - right side (uploaded photo: direct URL or fetched via API) */}
              <div className="w-40 flex-shrink-0 bg-sky-100/80 border-l border-sky-200 py-5 px-4 flex flex-col items-center justify-start">
                {(viewedCrewDetails.documents?.photo?.url || crewDetailPhotoUrl) ? (
                  <img
                    src={viewedCrewDetails.documents?.photo?.url || crewDetailPhotoUrl}
                    alt={`${viewedCrewDetails.fullName || 'Crew'} profile`}
                    className="w-28 h-28 rounded-full object-cover border-2 border-slate-200 shadow-sm ring-2 ring-indigo-100"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-indigo-100 border-2 border-slate-200 flex items-center justify-center shadow-sm">
                    <span className="text-2xl font-semibold text-indigo-700">
                      {(viewedCrewDetails.fullName || '?').trim().split(/\s+/).map(n => n[0]).slice(0, 2).join('').toUpperCase()}
                    </span>
                  </div>
                )}
                <p className="text-xs text-slate-600 mt-3 text-center font-medium truncate w-full" title={viewedCrewDetails.fullName}>{viewedCrewDetails.fullName}</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 bg-sky-50">
              <p className="text-slate-600">No crew details available</p>
            </div>
          )}
        </div>
      </ViewModal>
      <style>{`
        /* Action Dropdown Styling */
        .action-dropdown-wrapper {
          position: relative !important;
          z-index: 10 !important;
        }
        
        .action-dropdown {
          min-width: 120px;
          max-width: 100%;
          position: relative;
        }
        
        .action-dropdown button {
          padding: 0.375rem 0.75rem !important;
          font-size: 0.75rem !important;
          border-color: #374151 !important;
          color: #111827 !important;
          background-color: white !important;
        }
        
        .action-dropdown button:hover {
          background-color: #f3f4f6 !important;
          color: #000000 !important;
          border-color: #111827 !important;
        }
        
        .action-dropdown button:focus {
          outline: none !important;
          ring: 2px !important;
          ring-color: #111827 !important;
        }
        
        /* Dropdown menu options styling */
        .action-dropdown [role="listbox"] {
          border-color: #e5e7eb !important;
        }
        
        .action-dropdown [role="option"] {
          color: #111827 !important;
        }
        
        .action-dropdown [role="option"]:hover {
          background-color: #f3f4f6 !important;
          color: #000000 !important;
        }
        
        .action-dropdown [role="option"][aria-selected="true"] {
          background-color: #e5e7eb !important;
          color: #000000 !important;
          font-weight: 600 !important;
        }
        
        /* Ensure dropdown menu doesn't overflow on mobile */
        @media (max-width: 768px) {
          .action-dropdown-wrapper {
            z-index: 100 !important;
          }
          
          .action-dropdown [role="listbox"] {
            position: fixed !important;
            max-width: calc(100vw - 2rem) !important;
            min-width: 200px !important;
            width: auto !important;
            z-index: 99999 !important;
          }

        }
        
        @media (max-width: 640px) {
          .action-dropdown {
            min-width: 100px;
          }
          
          .action-dropdown button {
            padding: 0.25rem 0.5rem !important;
            font-size: 0.7rem !important;
          }
        }
      `}</style>

      {/* Create Payroll Profile Modal */}
      <Modal
        isOpen={showPayrollModal && !!selectedCrew}
        title="Create Payroll Profile"
        size="xl"
        onClose={() => {
          setShowPayrollModal(false);
          setSelectedCrew(null);
          setPayrollFormData({
            crew: '',
            payrollCountry: '',
            nationality: 'Saudi',
            iqamaNumber: '',
            passportNumber: '',
            iban: '',
            basicSalary: '',
            joinDate: '',
            terminationDate: '',
            eosEligible: true,
            allowances: [],
            deductions: []
          });
        }}
      >
        <EmployeeProfileForm
          profile={payrollFormData}
          onSubmit={async (data) => {
            try {
              if (userType === 'client') {
                await createClientPayrollProfile(data);
              } else {
                await createPayrollProfile(data);
              }
              toast.success('Payroll profile created successfully');
              setShowPayrollModal(false);
              setSelectedCrew(null);
              // Refresh crew list to update payroll status
              await fetchCrewList();
              // Payroll profiles are already checked in fetchCrewList
            } catch (error) {
              console.error('Error creating payroll profile:', error);
              const errorMessage = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'Failed to create payroll profile';
              const errorDetails = error.response?.data?.errors || error.response?.data?.details;
              if (errorDetails) {
                console.error('Validation errors:', errorDetails);
              }
              toast.error(errorMessage);
            }
          }}
          onCancel={() => {
            setShowPayrollModal(false);
            setSelectedCrew(null);
          }}
        />
      </Modal>

      {/* Update Crew Modal */}
      <Modal
        isOpen={showUpdateCrewModal && !!viewedCrewDetails}
        title="Update Crew Details"
        onClose={() => {
          setShowUpdateCrewModal(false);
        }}
        size="xl"
      >
        {viewedCrewDetails && (
          <UpdateCrewForm
            crew={viewedCrewDetails}
            onUpdate={async (updatedData) => {
              try {
                setUpdatingCrew(true);
                // Check if updatedData is FormData (has files) or regular object
                const config = updatedData instanceof FormData
                  ? { headers: { 'Content-Type': 'multipart/form-data' } }
                  : {};
                await api.put(`/crew/${viewedCrewDetails._id}`, updatedData, config);
                toast.success('Crew details updated successfully');
                setShowUpdateCrewModal(false);
                // Refresh crew details
                if (viewedCrewDetails._id) {
                  const response = await api.get(`/crew/${viewedCrewDetails._id}`);
                  setViewedCrewDetails(response.data);
                }
                // Refresh crew list
                await fetchCrewList();
              } catch (error) {
                console.error('Error updating crew:', error);
                const errorMessage = error.response?.data?.message || 'Failed to update crew details';
                toast.error(errorMessage);
              } finally {
                setUpdatingCrew(false);
              }
            }}
            onCancel={() => setShowUpdateCrewModal(false)}
            updating={updatingCrew}
          />
        )}
      </Modal>

      {/* Sea Service Records Modal */}
      <Modal
        isOpen={showSeaServiceModal}
        title={editingSeaServiceIndex !== null ? "Edit Sea Service Record" : "Add Sea Service Record"}
        onClose={() => {
          setShowSeaServiceModal(false);
          setEditingSeaServiceIndex(null);
        }}
        size="lg"
      >
        <SeaServiceRecordForm
          record={editingSeaServiceIndex !== null ? seaServiceRecords[editingSeaServiceIndex] : null}
          onSave={async (recordData) => {
            try {
              let updatedRecords;
              if (editingSeaServiceIndex !== null) {
                // Update existing record
                updatedRecords = [...seaServiceRecords];
                updatedRecords[editingSeaServiceIndex] = recordData;
              } else {
                // Add new record
                updatedRecords = [...seaServiceRecords, recordData];
              }

              setSeaServiceRecords(updatedRecords);

              // Update in database
              await api.put(`/crew/${viewedCrewDetails._id}`, {
                seaServiceRecords: updatedRecords
              });

              toast.success(editingSeaServiceIndex !== null ? 'Sea Service Record updated successfully' : 'Sea Service Record added successfully');

              // Refresh crew details
              const response = await api.get(`/client/crew/${viewedCrewDetails._id}`);
              setViewedCrewDetails(response.data);

              setShowSeaServiceModal(false);
              setEditingSeaServiceIndex(null);
            } catch (error) {
              console.error('Error saving sea service record:', error);
              toast.error('Failed to save sea service record');
            }
          }}
          onCancel={() => {
            setShowSeaServiceModal(false);
            setEditingSeaServiceIndex(null);
          }}
        />
      </Modal>
    </div>
  );
};

// Sea Service Record Form Component
const SeaServiceRecordForm = ({ record, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    imoNumber: record?.imoNumber || '',
    vesselName: record?.vesselName || '',
    vesselType: record?.vesselType || '',
    rank: record?.rank || '',
    flag: record?.flag || '',
    fromDate: record?.fromDate ? (typeof record.fromDate === 'string' ? record.fromDate.split('T')[0] : new Date(record.fromDate).toISOString().split('T')[0]) : '',
    toDate: record?.toDate ? (typeof record.toDate === 'string' ? record.toDate.split('T')[0] : new Date(record.toDate).toISOString().split('T')[0]) : '',
    company: record?.company || '',
    totalDays: record?.totalDays || '',
    tradingArea: record?.tradingArea || '',
    reasonSignOff: record?.reasonSignOff || '',
    grt: record?.grt || '',
    dwt: record?.dwt || '',
    engineType: record?.engineType || '',
    enginePower: record?.enginePower || '',
    dpClass: record?.dpClass || '',
    status: record?.status || ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">IMO Number</label>
          <Input
            value={formData.imoNumber}
            onChange={(e) => handleChange('imoNumber', e.target.value)}
            placeholder="IMO Number"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Name</label>
          <Input
            value={formData.vesselName}
            onChange={(e) => handleChange('vesselName', e.target.value)}
            placeholder="Vessel Name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rank</label>
          <Input
            value={formData.rank}
            onChange={(e) => handleChange('rank', e.target.value)}
            placeholder="Rank"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Type</label>
          <Input
            value={formData.vesselType}
            onChange={(e) => handleChange('vesselType', e.target.value)}
            placeholder="Vessel Type"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Flag</label>
          <Input
            value={formData.flag}
            onChange={(e) => handleChange('flag', e.target.value)}
            placeholder="Flag"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company / Operator</label>
          <Input
            value={formData.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Company / Operator"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Joined</label>
          <Input
            type="date"
            value={formData.fromDate}
            onChange={(e) => handleChange('fromDate', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Signed Off</label>
          <Input
            type="date"
            value={formData.toDate}
            onChange={(e) => handleChange('toDate', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Days (Auto)</label>
          <Input
            value={formData.totalDays}
            onChange={(e) => handleChange('totalDays', e.target.value)}
            placeholder="Total Days"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Trading Area</label>
          <Input
            value={formData.tradingArea}
            onChange={(e) => handleChange('tradingArea', e.target.value)}
            placeholder="Trading Area"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Sign-off</label>
          <Input
            value={formData.reasonSignOff}
            onChange={(e) => handleChange('reasonSignOff', e.target.value)}
            placeholder="Reason for Sign-off"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GRT</label>
          <Input
            value={formData.grt}
            onChange={(e) => handleChange('grt', e.target.value)}
            placeholder="GRT"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">DWT</label>
          <Input
            value={formData.dwt}
            onChange={(e) => handleChange('dwt', e.target.value)}
            placeholder="DWT"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Engine Type</label>
          <Input
            value={formData.engineType}
            onChange={(e) => handleChange('engineType', e.target.value)}
            placeholder="Engine Type"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Engine Power</label>
          <Input
            value={formData.enginePower}
            onChange={(e) => handleChange('enginePower', e.target.value)}
            placeholder="Engine Power"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">DP Class</label>
          <Input
            value={formData.dpClass}
            onChange={(e) => handleChange('dpClass', e.target.value)}
            placeholder="DP Class"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <Input
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            placeholder="Status"
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Save
        </Button>
      </div>
    </form>
  );
};

// Update Crew Form Component
const UpdateCrewForm = ({ crew, onUpdate, onCancel, updating }) => {
  // Helper function to initialize form data from crew object
  const initializeFormData = (crewData) => {
    if (!crewData) return {};

    return {
      fullName: crewData.fullName || '',
      email: crewData.email || '',
      phone: crewData.phone || '',
      phoneCountryCode: crewData.phoneCountryCode || '+91',
      rank: crewData.rank || '',
      employeePosition: crewData.employeePosition || '',
      nationality: crewData.nationality || '',
      dateOfBirth: crewData.dateOfBirth ? new Date(crewData.dateOfBirth).toISOString().split('T')[0] : '',
      availabilityDate: crewData.availabilityDate ? new Date(crewData.availabilityDate).toISOString().split('T')[0] : '',
      vesselType: crewData.vesselType || '',
      preferredVesselType: crewData.preferredVesselType || '',
      seaTimeSummary: crewData.seaTimeSummary || '',
      additionalNotes: crewData.additionalNotes || '',
      // Next of Kin
      nextOfKinFullName: crewData.nextOfKin?.fullName || '',
      nextOfKinRelationship: crewData.nextOfKin?.relationship || '',
      nextOfKinPhone: crewData.nextOfKin?.phone || '',
      nextOfKinPhoneCountryCode: crewData.nextOfKin?.phoneCountryCode || '+91',
      nextOfKinEmail: crewData.nextOfKin?.email || '',
      nextOfKinAddress: crewData.nextOfKin?.address || '',
      // Uniform Details
      coverallSize: crewData.uniformDetails?.coverallSize || '',
      shoeSize: crewData.uniformDetails?.shoeSize || '',
      // Bank Account
      bankAccountHolderName: crewData.bankAccount?.holderName || '',
      bankAccountNumber: crewData.bankAccount?.accountNumber || '',
      bankSwiftCode: crewData.bankAccount?.swiftCode || '',
      bankName: crewData.bankAccount?.bankName || '',
      bankAddress: crewData.bankAccount?.bankAddress || ''
    };
  };

  const [formData, setFormData] = useState(() => initializeFormData(crew));
  const [uploadedFiles, setUploadedFiles] = useState({});

  // Update formData when crew prop changes
  useEffect(() => {
    if (crew) {
      setFormData(initializeFormData(crew));
      setUploadedFiles({}); // Reset uploaded files when crew changes
    }
  }, [crew]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const onDrop = useCallback((acceptedFiles, fileRejections, fieldName) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      // Validate file type for CV field - Word format only
      if (fieldName === 'cv') {
        const validExtensions = ['.doc', '.docx'];
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (!validExtensions.includes(fileExtension)) {
          toast.error(`CV file must be Word format (DOC or DOCX) only.`);
          return;
        }
      }
      // Validate file type for PDF-only documents
      const pdfOnlyDocuments = ['passport', 'stcw', 'seamanBook', 'visa', 'photo', 'coc', 'aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];
      if (pdfOnlyDocuments.includes(fieldName)) {
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (fileExtension !== '.pdf') {
          const docName = fieldName === 'passport' ? 'Passport' : fieldName === 'stcw' ? 'STCW' : fieldName === 'seamanBook' ? 'Seaman Book' : 'document';
          toast.error(`${docName} must be PDF format only.`);
          return;
        }
      }
      setUploadedFiles(prev => ({
        ...prev,
        [fieldName]: file
      }));
    }
    if (fileRejections && fileRejections.length > 0) {
      const rejection = fileRejections[0];
      if (rejection.errors.some(e => e.code === 'file-too-large')) {
        toast.error('File size must be less than 5MB');
      } else if (rejection.errors.some(e => e.code === 'file-invalid-type')) {
        toast.error('Invalid file type');
      }
    }
  }, []);

  // Create dropzones for each document type
  const cvDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'cv'),
    accept: {
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024 // 5MB
  });

  const passportDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'passport'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const stcwDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'stcw'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const cocDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'coc'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const seamanBookDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'seamanBook'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const visaDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'visa'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const photoDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'photo'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const aramcoApproveLetterDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'aramcoApproveLetter'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const lastAppraisalsDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'lastAppraisals'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const additionalVisasDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'additionalVisas'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const adnocApproveLetterDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'adnocApproveLetter'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const marlinsScoreCardDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'marlinsScoreCard'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const neboshDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'nebosh'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const poshSafetyDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'poshSafety'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const renderDropzone = (dropzone, fieldName, required = false, compact = false) => {
    const { getRootProps, getInputProps, isDragActive } = dropzone;

    const pdfOnlyFields = ['passport', 'stcw', 'seamanBook', 'visa', 'photo', 'coc', 'aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];
    const acceptedFormats = fieldName === 'cv'
      ? 'DOC, DOCX'
      : pdfOnlyFields.includes(fieldName)
        ? 'PDF only'
        : 'PDF, JPG, PNG';

    if (compact) {
      return (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-2 text-center cursor-pointer transition-colors ${isDragActive
            ? 'border-blue-400 bg-blue-50'
            : uploadedFiles[fieldName]
              ? 'border-green-500 bg-green-50'
              : 'border-gray-300 hover:border-gray-400'
            }`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto h-4 w-4 text-gray-400 mb-0.5" />
          {uploadedFiles[fieldName] ? (
            <div className="text-green-600">
              <FileCheck className="mx-auto h-3 w-3 mb-0.5" />
              <p className="text-[10px] font-medium truncate">{uploadedFiles[fieldName].name}</p>
            </div>
          ) : (
            <div>
              <p className="text-[10px] text-gray-600">
                {isDragActive ? 'Drop' : 'Upload'}
              </p>
            </div>
          )}
        </div>
      );
    }
    return (
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors ${isDragActive
          ? 'border-blue-400 bg-blue-50'
          : uploadedFiles[fieldName]
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 hover:border-gray-400'
          }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-6 w-6 text-gray-400 mb-1" />
        {uploadedFiles[fieldName] ? (
          <div className="text-green-600">
            <FileCheck className="mx-auto h-5 w-5 mb-1" />
            <p className="text-xs font-medium">{uploadedFiles[fieldName].name}</p>
          </div>
        ) : (
          <div>
            <p className="text-xs text-gray-600">
              {isDragActive ? 'Drop file here' : 'Click or drag'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {acceptedFormats} {required && '*'}
            </p>
          </div>
        )}
      </div>
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create FormData for file upload
    const formDataToSend = new FormData();

    // Add form fields
    Object.keys(formData).forEach(key => {
      if (formData[key] !== undefined && formData[key] !== '') {
        formDataToSend.append(key, formData[key]);
      }
    });

    // Add uploaded files
    Object.keys(uploadedFiles).forEach(fieldName => {
      if (uploadedFiles[fieldName]) {
        formDataToSend.append(fieldName, uploadedFiles[fieldName]);
      }
    });

    onUpdate(formDataToSend);
  };

  const RANKS = [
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

  const EMPLOYEE_POSITIONS = [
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

  const COUNTRIES = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia',
    'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
    'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
    'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic', 'Chad',
    'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic',
    'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea',
    'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana',
    'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland',
    'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan',
    'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya',
    'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta',
    'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia',
    'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
    'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau',
    'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
    'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
    'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone',
    'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan',
    'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania',
    'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu',
    'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu',
    'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ];

  const COVERALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
  const SHOE_SIZES = [
    '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13',
    '13.5', '14', '14.5', '15'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto px-1">
      {/* Personal Information */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <Input
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
            <div className="flex gap-2">
              <Input
                value={formData.phoneCountryCode}
                onChange={(e) => handleChange('phoneCountryCode', e.target.value)}
                className="w-24"
                placeholder="+91"
              />
              <Input
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="flex-1"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rank *</label>
            <Dropdown
              options={RANKS.map(r => ({ label: r, value: r }))}
              value={formData.rank}
              onChange={(value) => handleChange('rank', value)}
              placeholder="Select rank"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee Position</label>
            <Dropdown
              options={EMPLOYEE_POSITIONS.map(p => ({ label: p, value: p }))}
              value={formData.employeePosition}
              onChange={(value) => handleChange('employeePosition', value)}
              placeholder="Select employee position"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nationality *</label>
            <Dropdown
              options={COUNTRIES.map(c => ({ label: c, value: c }))}
              value={formData.nationality}
              onChange={(value) => handleChange('nationality', value)}
              placeholder="Select nationality"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
            <Input
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleChange('dateOfBirth', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Availability Date *</label>
            <Input
              type="date"
              value={formData.availabilityDate}
              onChange={(e) => handleChange('availabilityDate', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Type</label>
            <Input
              value={formData.vesselType}
              onChange={(e) => handleChange('vesselType', e.target.value)}
              placeholder="Vessel Type (Optional)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Vessel Type</label>
            <Dropdown
              options={[
                { label: 'Select Preferred Vessel Type', value: '' },
                { label: 'Tanker', value: 'Tanker' },
                { label: 'AHTS', value: 'AHTS' },
                { label: 'Yacht', value: 'Yacht' },
                { label: 'Barge', value: 'Barge' },
                { label: 'Container', value: 'Container' },
                { label: 'Bulk Carrier', value: 'Bulk Carrier' },
                { label: 'Offshore', value: 'Offshore' },
                { label: 'Other', value: 'Other' }
              ]}
              value={formData.preferredVesselType}
              onChange={(value) => handleChange('preferredVesselType', value)}
              placeholder="Select preferred vessel type"
            />
          </div>
        </div>
      </div>

      {/* Professional Information */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sea Time Summary / Work Experience</label>
            <textarea
              value={formData.seaTimeSummary}
              onChange={(e) => handleChange('seaTimeSummary', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows={5}
              placeholder="Describe sea time experience and work experience"
            />
          </div>
        </div>
      </div>

      {/* Next of Kin */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Next of Kin Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <Input
              value={formData.nextOfKinFullName}
              onChange={(e) => handleChange('nextOfKinFullName', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Relationship *</label>
            <Input
              value={formData.nextOfKinRelationship}
              onChange={(e) => handleChange('nextOfKinRelationship', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
            <div className="flex gap-2">
              <Input
                value={formData.nextOfKinPhoneCountryCode}
                onChange={(e) => handleChange('nextOfKinPhoneCountryCode', e.target.value)}
                className="w-24"
                placeholder="+91"
              />
              <Input
                value={formData.nextOfKinPhone}
                onChange={(e) => handleChange('nextOfKinPhone', e.target.value)}
                className="flex-1"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <Input
              type="email"
              value={formData.nextOfKinEmail}
              onChange={(e) => handleChange('nextOfKinEmail', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
            <textarea
              value={formData.nextOfKinAddress}
              onChange={(e) => handleChange('nextOfKinAddress', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows={3}
              required
            />
          </div>
        </div>
      </div>

      {/* Uniform Details */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Uniform Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Coverall Size *</label>
            <Dropdown
              options={COVERALL_SIZES.map(s => ({ label: s, value: s }))}
              value={formData.coverallSize}
              onChange={(value) => handleChange('coverallSize', value)}
              placeholder="Select size"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Shoe Size *</label>
            <Dropdown
              options={SHOE_SIZES.map(s => ({ label: s, value: s }))}
              value={formData.shoeSize}
              onChange={(value) => handleChange('shoeSize', value)}
              placeholder="Select size"
            />
          </div>
        </div>
      </div>

      {/* Bank Account Details */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bank Account Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Account Holder Name *</label>
            <Input
              value={formData.bankAccountHolderName}
              onChange={(e) => handleChange('bankAccountHolderName', e.target.value)}
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Account Number *</label>
            <Input
              value={formData.bankAccountNumber}
              onChange={(e) => handleChange('bankAccountNumber', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Swift Code (Optional)</label>
            <Input
              value={formData.bankSwiftCode}
              onChange={(e) => handleChange('bankSwiftCode', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name *</label>
            <Input
              value={formData.bankName}
              onChange={(e) => handleChange('bankName', e.target.value)}
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Bank Address *</label>
            <textarea
              value={formData.bankAddress}
              onChange={(e) => handleChange('bankAddress', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows={3}
              required
            />
          </div>
        </div>
      </div>

      {/* Documents Upload Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2 text-blue-600" />
          Upload Documents
        </h3>

        {/* Required Documents */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Required Documents</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CV *</label>
              {renderDropzone(cvDropzone, 'cv', true)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passport *</label>
              {renderDropzone(passportDropzone, 'passport', true)}
            </div>
          </div>
        </div>

        {/* Optional Documents */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Optional Documents</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">STCW</label>
              {renderDropzone(stcwDropzone, 'stcw', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">COC</label>
              {renderDropzone(cocDropzone, 'coc', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Seaman Book</label>
              {renderDropzone(seamanBookDropzone, 'seamanBook', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Visa</label>
              {renderDropzone(visaDropzone, 'visa', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Photo</label>
              {renderDropzone(photoDropzone, 'photo', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Aramco Approval</label>
              {renderDropzone(aramcoApproveLetterDropzone, 'aramcoApproveLetter', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Last Appraisals</label>
              {renderDropzone(lastAppraisalsDropzone, 'lastAppraisals', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Additional Visas</label>
              {renderDropzone(additionalVisasDropzone, 'additionalVisas', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">ADNOC Approval</label>
              {renderDropzone(adnocApproveLetterDropzone, 'adnocApproveLetter', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Marlins Score</label>
              {renderDropzone(marlinsScoreCardDropzone, 'marlinsScoreCard', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">NEBOSH</label>
              {renderDropzone(neboshDropzone, 'nebosh', false, true)}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">POSH Safety</label>
              {renderDropzone(poshSafetyDropzone, 'poshSafety', false, true)}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea
          value={formData.additionalNotes}
          onChange={(e) => handleChange('additionalNotes', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          rows={3}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4 border-t">
        <Button
          type="button"
          onClick={onCancel}
          variant="secondary"
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          className="flex-1"
          disabled={updating}
        >
          {updating ? 'Updating...' : 'Update Crew'}
        </Button>
      </div>
    </form>
  );
};
 
export default VesselCrewList;


