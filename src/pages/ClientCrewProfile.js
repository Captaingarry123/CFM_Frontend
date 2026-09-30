import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api, getFullApiUrl } from '../utils/api';
import { getAuthToken } from '../utils/authStorage';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Download,
  Edit3,
  Eye,
  FileBadge2,
  Filter,
  ArrowLeft,
  Plus,
  Printer,
  ScanSearch,
  ShieldCheck,
  Upload,
  FileUp,
  X,
  XCircle
} from 'lucide-react';

const tabs = [
  'Certificates',
  'Sea Service',
  'Contracts',
  'Training',
  'Medical',
  'Appraisals',
  'Documents',
  'Notes'
];

function formatDateLikeCard(value) {
  if (!value) return '';
  // Accepts YYYY-MM-DD or any Date-parsable string.
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd} - ${mm} - ${yyyy}`;
}

function getNameParts(fullName) {
  const cleaned = (fullName || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) return { firstName: '', lastName: '' };
  const [firstName, ...rest] = cleaned.split(' ');
  return { firstName, lastName: rest.join(' ') };
}

function mergeNonEmpty(prev, next) {
  const out = { ...prev };
  Object.keys(next || {}).forEach((key) => {
    const v = next[key];
    if (typeof v === 'string') {
      if (v.trim() !== '') out[key] = v;
      return;
    }
    if (v !== undefined && v !== null) out[key] = v;
  });
  return out;
}

function formatShortDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

function daysBetween(from, to = new Date()) {
  if (!from) return null;
  const a = new Date(from);
  const b = new Date(to);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return null;
  return Math.max(0, Math.floor((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24)));
}

const DOC_LABELS = {
  passport: 'Passport',
  cdc: 'CDC',
  pan: 'PAN Card',
  visa: 'Visa',
  stcw: 'STCW',
  coc: 'COC',
  seamanBook: "Seaman's Book",
  cv: 'CV',
  photo: 'Photo',
  contract: 'Contract'
};

function daysUntil(dateValue) {
  if (!dateValue) return null;
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  return Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function scoreTone(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 'text-slate-200';
  if (n < 50) return 'text-rose-300';
  if (n < 70) return 'text-amber-300';
  return 'text-emerald-300';
}

const MAX_ID_SCAN_BYTES = 10 * 1024 * 1024;
const SCAN_EXT_REGEX = /\.(pdf|jpe?g|png)$/i;
const CREW_DOCUMENT_FIELDS = new Set([
  'cv',
  'passport',
  'stcw',
  'coc',
  'seamanBook',
  'visa',
  'photo',
  'aramcoApproveLetter',
  'lastAppraisals',
  'additionalVisas',
  'adnocApproveLetter',
  'marlinsScoreCard',
  'nebosh',
  'poshSafety',
  'contract'
]);

function isAllowedIdScanFile(file) {
  const mime = file?.type || '';
  const mimeOk = /^(application\/pdf|image\/(jpeg|png))$/i.test(mime);
  const extOk = SCAN_EXT_REGEX.test(file?.name || '');
  return mimeOk || extOk;
}

/** Expiry + optional profile documentStatus (Valid/Expiring/Expired from Add Crew). */
function identificationValidity(expiryRaw, profileDocStatus) {
  const st = String(profileDocStatus || '').trim();
  if (st === 'Expired') {
    return { key: 'expired', label: 'Expired', tone: 'rose' };
  }
  if (st === 'Expiring') {
    return { key: 'expiring', label: 'Expiring', tone: 'amber' };
  }
  if (st === 'Valid' && !expiryRaw) {
    return { key: 'valid', label: 'Valid', tone: 'emerald' };
  }
  if (!expiryRaw) {
    return { key: 'pending', label: 'Pending', tone: 'amber' };
  }
  const d = new Date(expiryRaw);
  if (Number.isNaN(d.getTime())) {
    return { key: 'pending', label: 'Pending', tone: 'amber' };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(d);
  exp.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((exp.getTime() - today.getTime()) / 86400000);
  if (diffDays < 0) {
    return { key: 'expired', label: 'Expired', tone: 'rose' };
  }
  if (diffDays <= 30) {
    return { key: 'expiring', label: 'Expiring', tone: 'amber' };
  }
  return { key: 'valid', label: 'Valid', tone: 'emerald' };
}

const CERT_TYPE_OPTIONS = [
  { key: 'cdc', label: 'CDC' },
  { key: 'stcw', label: 'STCW' },
  { key: 'coc', label: 'CoC' },
  { key: 'gmdss', label: 'GMDSS' },
  { key: 'medicalCertificate', label: 'Medical Certificate' },
  { key: 'passport', label: 'Passport' },
  { key: 'huet', label: 'HUET' },
  { key: 'h2s', label: 'H2S' }
];

const CERTIFICATE_MODAL_TYPES = [
  { key: 'coc', label: 'Certificate of Competency (CoC)' },
  { key: 'stcwTraining', label: 'STCW Training Certificate' },
  { key: 'flagStateEndorsement', label: 'Flag State Endorsement' },
  { key: 'medicalFitness', label: 'Medical Fitness Certificate' },
  { key: 'gmdss', label: 'GMDSS Certificate' },
  { key: 'tankerEndorsement', label: 'Tanker Endorsement' },
  { key: 'vesselClass', label: 'Vessel Class Certificate' },
  { key: 'safetyEquipment', label: 'Safety Equipment Certificate' },
  { key: 'iopp', label: 'IOPP Certificate' },
  { key: 'smc', label: 'SMC Certificate' }
];

const STCW_REGULATION_OPTIONS = [
  'N/A',
  'STCW II/1',
  'STCW II/2',
  'STCW III/1',
  'STCW III/2',
  'STCW IV/2',
  'STCW VI/1',
  'STCW VI/6'
];

// NOTE: All data below must be live (no hardcoded tables).

const ClientCrewProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { crewId } = useParams();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [activeTab, setActiveTab] = useState('Certificates');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddCertificateModalOpen, setIsAddCertificateModalOpen] = useState(false);
  const [isAddTrainingModalOpen, setIsAddTrainingModalOpen] = useState(false);
  const [isAddMedicalEntryModalOpen, setIsAddMedicalEntryModalOpen] = useState(false);
  const [isEditNextOfKinModalOpen, setIsEditNextOfKinModalOpen] = useState(false);
  const [isUploadDocumentModalOpen, setIsUploadDocumentModalOpen] = useState(false);
  const [isAddTravelModalOpen, setIsAddTravelModalOpen] = useState(false);
  const [isAddSeaServiceModalOpen, setIsAddSeaServiceModalOpen] = useState(false);
  const [isExportPreviewOpen, setIsExportPreviewOpen] = useState(false);
  const [exportPreviewHtml, setExportPreviewHtml] = useState('');

  // Table pagination (client-side)
  const [seaServicePage, setSeaServicePage] = useState(1);
  const [seaServicePageSize, setSeaServicePageSize] = useState(10);
  const [trainingPage, setTrainingPage] = useState(1);
  const [trainingPageSize, setTrainingPageSize] = useState(10);
  const [medicalPage, setMedicalPage] = useState(1);
  const [medicalPageSize, setMedicalPageSize] = useState(10);
  const [payrollPage, setPayrollPage] = useState(1);
  const [payrollPageSize, setPayrollPageSize] = useState(10);
  const [documentsPage, setDocumentsPage] = useState(1);
  const [documentsPageSize, setDocumentsPageSize] = useState(10);
  const [travelPage, setTravelPage] = useState(1);
  const [travelPageSize, setTravelPageSize] = useState(10);
  const [visasPage, setVisasPage] = useState(1);
  const [visasPageSize, setVisasPageSize] = useState(10);
  const [identificationPage, setIdentificationPage] = useState(1);
  const [identificationPageSize, setIdentificationPageSize] = useState(10);

  const [liveLoading, setLiveLoading] = useState(false);
  const [liveCrew, setLiveCrew] = useState(null);
  const [liveAssignment, setLiveAssignment] = useState(null);
  const [selectedCrewId, setSelectedCrewId] = useState(null);
  const [fleetCrewList, setFleetCrewList] = useState([]);
  const [manualCrew, setManualCrew] = useState(null);
  const isManualProfileRoute = Boolean(crewId);
  const activeCrewId = selectedCrewId || liveCrew?._id || manualCrew?.id || crewId || null;
  const normalizedNextOfKin = useMemo(() => {
    const sourceCrew = liveCrew || manualCrew || {};
    const next = sourceCrew?.nextOfKin || {};
    return {
      fullName: String(next.fullName ?? sourceCrew?.nextOfKinFullName ?? '').trim(),
      phone: String(next.phone ?? sourceCrew?.nextOfKinPhone ?? '').trim(),
      address: String(next.address ?? sourceCrew?.nextOfKinAddress ?? '').trim(),
      relationship: String(next.relationship ?? sourceCrew?.nextOfKinRelationship ?? '').trim(),
      email: String(next.email ?? sourceCrew?.nextOfKinEmail ?? '').trim(),
      emergencyPriority: String(next.emergencyPriority ?? sourceCrew?.nextOfKinEmergencyPriority ?? '').trim() || 'Primary',
      allotmentBeneficiary: String(next.allotmentBeneficiary ?? sourceCrew?.nextOfKinAllotmentBeneficiary ?? '').trim() || 'Yes'
    };
  }, [liveCrew, manualCrew]);
  const hasNextOfKinData = useMemo(() => (
    Boolean(
      normalizedNextOfKin.fullName ||
      normalizedNextOfKin.phone ||
      normalizedNextOfKin.address ||
      normalizedNextOfKin.relationship ||
      normalizedNextOfKin.email
    )
  ), [normalizedNextOfKin]);

  // Ensure we always have a selected crew once data is loaded.
  useEffect(() => {
    if (liveCrew?._id) {
      setSelectedCrewId((prev) => prev || liveCrew._id);
    }
  }, [liveCrew]);

  const clampPage = (page, totalPages) => Math.min(Math.max(1, Number(page) || 1), Math.max(1, Number(totalPages) || 1));
  const getPagedRows = (rows, page, pageSize) => {
    const safeRows = Array.isArray(rows) ? rows : [];
    const size = Math.max(1, Number(pageSize) || 10);
    const total = safeRows.length;
    const totalPages = Math.max(1, Math.ceil(total / size));
    const safePage = clampPage(page, totalPages);
    const start = (safePage - 1) * size;
    const end = Math.min(start + size, total);
    return {
      page: safePage,
      pageSize: size,
      total,
      totalPages,
      from: total === 0 ? 0 : start + 1,
      to: end,
      rows: safeRows.slice(start, end)
    };
  };

  const TablePagination = ({ meta, onPageChange, onPageSizeChange }) => {
    if (!meta || meta.total <= meta.pageSize) return null;
    return (
      <div className="flex flex-col gap-2 border-t border-[#153357] bg-[#0a213b] px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-[11px] text-slate-400">
          Showing <span className="font-semibold text-slate-200">{meta.from}</span>–<span className="font-semibold text-slate-200">{meta.to}</span>{' '}
          of <span className="font-semibold text-slate-200">{meta.total}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={meta.pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value) || 10)}
            className="rounded-md border border-[#24466d] bg-[#112f50] px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-cyan-400"
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}/page
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onPageChange(1)}
            disabled={meta.page <= 1}
            className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            First
          </button>
          <button
            type="button"
            onClick={() => onPageChange(meta.page - 1)}
            disabled={meta.page <= 1}
            className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-[11px] text-slate-300">
            Page <span className="font-semibold text-slate-100">{meta.page}</span> /{' '}
            <span className="font-semibold text-slate-100">{meta.totalPages}</span>
          </span>
          <button
            type="button"
            onClick={() => onPageChange(meta.page + 1)}
            disabled={meta.page >= meta.totalPages}
            className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
          <button
            type="button"
            onClick={() => onPageChange(meta.totalPages)}
            disabled={meta.page >= meta.totalPages}
            className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Last
          </button>
        </div>
      </div>
    );
  };

  const placeholderProfile = {
    fullName: 'e.g. Rohan Mehta',
    nationality: 'e.g. Indian',
    passportNo: 'e.g. A1234567',
    rank: 'Select rank…',
    dateOfBirth: 'YYYY-MM-DD',
    seamanBookNo: 'e.g. CDC-IND-2024-009812',
    phone: 'e.g. +91 91234 56789',
    bloodGroup: 'Select blood group…',
    homeAddress: 'e.g. Andheri West, Mumbai 400053',
    email: 'e.g. rohan.mehta@example.com',
    imoNumber: 'e.g. IMO 7654321'
  };

  const placeholderNok = {
    fullName: 'e.g. Neha Mehta',
    phone: 'e.g. +91 90000 11111',
    address: 'e.g. Pune, Maharashtra, India',
    relationship: 'Select…',
    email: 'e.g. neha.mehta@example.com'
  };

  const placeholderTravel = {
    crewMember: 'Select crew…',
    origin: 'e.g. Mumbai, India',
    destination: 'e.g. Rotterdam, NL',
    flightTransport: 'e.g. EK 512 / KLM 874',
    bookingRef: 'e.g. PNR X1Y2Z3',
    estimatedCost: 'e.g. 680'
  };

  const [profile, setProfile] = useState({
    fullName: '',
    dateOfBirth: '',
    placeOfBirth: '',
    nationality: '',
    religion: '',
    maritalStatus: '',
    bloodGroup: '',
    homeAddress: '',
    phone: '',
    email: '',
    joiningAirport: '',
    passportNo: '',
    imoNumber: '',
    rankHeadline: ''
  });

  useEffect(() => {
    if (!crewId) {
      setManualCrew(null);
      return;
    }

    const stateCrew = location.state?.manualCrew;
    if (stateCrew && String(stateCrew.id || stateCrew._id) === String(crewId)) {
      setManualCrew(stateCrew);
    }

    const run = async () => {
      try {
        const response = await api.get('/client/crew/manual');
        const crews = Array.isArray(response.data?.crews) ? response.data.crews : [];
        const found = crews.find((row) => String(row.id || row._id) === String(crewId));
        if (!found) {
          toast.error('Crew record not found. Please open it again from crew list.');
          window.setTimeout(() => {
            window.location.assign('/client/crew/profile');
          }, 200);
          return;
        }
        setManualCrew(found);
      } catch (error) {
        setManualCrew(null);
      }
    };
    run();
  }, [crewId, location.state]);

  useEffect(() => {
    if (!manualCrew) return;
    setLiveCrew(null);
    setLiveAssignment(null);
    setSelectedCrewId(null);
    setFleetCrewList([]);
    setProfile((prev) =>
      mergeNonEmpty(prev, {
        fullName: manualCrew.fullName || '',
        dateOfBirth: manualCrew.dateOfBirth || '',
        placeOfBirth: manualCrew.placeOfBirth || '',
        nationality: manualCrew.nationality || '',
        religion: manualCrew.religion || '',
        maritalStatus: manualCrew.maritalStatus || '',
        bloodGroup: manualCrew.bloodGroup || '',
        homeAddress: manualCrew.homeAddress || '',
        phone: manualCrew.phone || '',
        email: manualCrew.email || '',
        joiningAirport: manualCrew.joiningAirport || '',
        passportNo: manualCrew.passportNo || '',
        imoNumber: manualCrew.imoNumber || '',
        rankHeadline: manualCrew.rank ? `${manualCrew.rank} - Crew Profile` : 'Crew Profile'
      })
    );
  }, [manualCrew]);

  useEffect(() => {
    if (isManualProfileRoute) return;
    const run = async () => {
      try {
        setLiveLoading(true);
        const urlParams = new URLSearchParams(window.location.search || '');
        const crewIdFromUrl = urlParams.get('crewId');

        const fleetRes = await api.get('/client/my-fleet/all-crew');
        let crewList = Array.isArray(fleetRes.data?.crew) ? fleetRes.data.crew : [];

        // Fallback: if no fleet crew exists, show client crew browse list
        if (crewList.length === 0) {
          try {
            const browseRes = await api.get('/client/crew', {
              params: { limit: 200, skipOnboardedFilter: true, includeClientCreated: true }
            });
            const browseCrew = Array.isArray(browseRes.data?.crews) ? browseRes.data.crews : [];
            crewList = browseCrew.map((c) => ({
              crewId: c?._id,
              crewName: c?.fullName,
              rank: c?.rank,
              nationality: c?.nationality,
              vesselName: ''
            }));
          } catch (e) {
            // If browse fallback fails, keep list empty.
          }
        }
        setFleetCrewList(crewList);

        const selected =
          (crewIdFromUrl
            ? crewList.find((c) => String(c.crewId) === String(crewIdFromUrl))
            : null) || crewList[0] || null;

        setLiveAssignment(selected);

        const crewIdToFetch = selected?.crewId || crewIdFromUrl;
        setSelectedCrewId(crewIdToFetch || null);
        if (!crewIdToFetch) {
          setLiveCrew(null);
          return;
        }

        const crewRes = await api.get(`/client/crew/${crewIdToFetch}`);
        setLiveCrew(crewRes.data || null);
        if (crewRes.data?._id) {
          setSelectedCrewId(crewRes.data._id);
        }

        setProfile((prev) =>
          mergeNonEmpty(prev, {
            fullName: crewRes.data?.fullName,
            nationality: crewRes.data?.nationality,
            dateOfBirth: crewRes.data?.dateOfBirth,
            // Keep headline minimal if we don't have full resume data
            rankHeadline: selected?.rank ? `${selected.rank} - Crew Profile` : 'Crew Profile'
          })
        );
      } catch (e) {
        // Keep UI usable even if API fails.
        setLiveCrew(null);
        setLiveAssignment(null);
        toast.error('Failed to load crew list');
      } finally {
        setLiveLoading(false);
      }
    };
    run();
  }, [isManualProfileRoute]);

  const loadCrewById = async (crewId) => {
    if (!crewId) return;
    try {
      setLiveLoading(true);
      const selected = fleetCrewList.find((c) => String(c.crewId) === String(crewId)) || null;
      setLiveAssignment(selected);
      setSelectedCrewId(crewId);
      const crewRes = await api.get(`/client/crew/${crewId}`);
      setLiveCrew(crewRes.data || null);
      if (crewRes.data?._id) setSelectedCrewId(crewRes.data._id);
      setProfile((prev) =>
        mergeNonEmpty(prev, {
          fullName: crewRes.data?.fullName,
          nationality: crewRes.data?.nationality,
          dateOfBirth: crewRes.data?.dateOfBirth,
          rankHeadline: selected?.rank ? `${selected.rank} - Crew Profile` : 'Crew Profile'
        })
      );
    } catch (e) {
      toast.error('Failed to load selected crew');
    } finally {
      setLiveLoading(false);
    }
  };

  const detailFields = useMemo(() => {
    const parts = getNameParts(profile.fullName);
    return [
      ['First Name', parts.firstName || '—'],
      ['Last Name', parts.lastName || '—'],
      ['Date of Birth', formatDateLikeCard(profile.dateOfBirth) || '—'],
      ['Place of Birth', profile.placeOfBirth || '—'],
      ['Nationality', profile.nationality || '—'],
      ['Religion', profile.religion || '—'],
      ['Marital Status', profile.maritalStatus || '—'],
      ['Blood Group', profile.bloodGroup || '—'],
      ['Home Address', profile.homeAddress || '—'],
      ['Mobile Phone', profile.phone || '—'],
      ['Personal Email', profile.email || '—'],
      ['Joining Airport', profile.joiningAirport || '—']
    ];
  }, [
    profile.bloodGroup,
    profile.dateOfBirth,
    profile.email,
    profile.fullName,
    profile.homeAddress,
    profile.joiningAirport,
    profile.maritalStatus,
    profile.nationality,
    profile.phone,
    profile.placeOfBirth,
    profile.religion
  ]);

  const [editForm, setEditForm] = useState({
    fullName: '',
    nationality: '',
    passportNo: '',
    rank: '',
    dateOfBirth: '',
    seamanBookNo: '',
    phone: '',
    bloodGroup: '',
    homeAddress: '',
    email: '',
    imoNumber: ''
  });
  const [certificateForm, setCertificateForm] = useState({
    certificateFor: 'Vessel',
    crewMemberOrVessel: '',
    issuingAuthority: '',
    certificateType: 'coc',
    certificateNumber: '',
    countryOfIssue: 'India',
    issueDate: '',
    stcwRegulation: 'N/A',
    expiryDate: '',
    autoAlert: true,
    aiVerify: false
  });
  const [certificateScanFile, setCertificateScanFile] = useState(null);
  const [certificateModalError, setCertificateModalError] = useState('');
  const [certificateModalWarning, setCertificateModalWarning] = useState('');
  const [certificateSaving, setCertificateSaving] = useState(false);
  const [certificateStatusFilter, setCertificateStatusFilter] = useState('all');
  const [selectedCertificateDetail, setSelectedCertificateDetail] = useState(null);
  const [selectedTrainingDetail, setSelectedTrainingDetail] = useState(null);
  const [trainingCertificateFile, setTrainingCertificateFile] = useState(null);
  const [scheduleRenewalItem, setScheduleRenewalItem] = useState(null);
  const [seaServiceForm, setSeaServiceForm] = useState({
    vesselName: '',
    vesselType: '',
    rank: '',
    fromDate: '',
    toDate: '',
    grt: '',
    flag: '',
    company: '',
    imoNumber: ''
  });
  const [trainingForm, setTrainingForm] = useState({
    crewMember: '',
    courseName: '',
    startDate: '',
    trainingType: 'STCW Mandatory',
    providerInstitute: '',
    endDate: '',
    certificateNumber: '',
    result: 'Pass',
    certificateExpiry: ''
  });
  const [medicalForm, setMedicalForm] = useState({
    vessel: 'MV Atlantic Pioneer',
    dateTime: '',
    complaint: '',
    crewMember: '',
    category: 'Injury',
    diagnosis: '',
    treatmentGiven: '',
    medicationsAdministered: '',
    daysOffDuty: '0',
    treatedBy: 'Master',
    followUpDate: '',
    attachReport: '',
    evacuationRequired: 'No',
    fitnessForDuty: 'Fit - Full Duties',
    notifyDpa: false,
    arrangeTelemedicine: false
  });
  const [nextOfKinForm, setNextOfKinForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    relationship: '',
    email: '',
    emergencyPriority: 'Primary',
    allotmentBeneficiary: 'Yes'
  });
  const [uploadDocumentForm, setUploadDocumentForm] = useState({
    linkedCrewMemberId: 'auto',
    documentType: 'Auto-detect'
  });
  const [idDocModalFiles, setIdDocModalFiles] = useState([]);
  const idDocScanInputRef = useRef(null);
  const printSheetRef = useRef(null);
  const exportPreviewFrameRef = useRef(null);
  const [idDocCrewOptions, setIdDocCrewOptions] = useState([]);
  const [idDocUploading, setIdDocUploading] = useState(false);
  const [travelForm, setTravelForm] = useState({
    crewMember: '',
    origin: '',
    travelDate: '',
    travelType: 'Join Vessel',
    destination: '',
    arrivalDate: '',
    flightTransport: '',
    visaRequired: 'No',
    bookingRef: '',
    estimatedCost: ''
  });

  const currentCertificateCrewName = useMemo(
    () =>
      String(
        manualCrew?.fullName ||
        liveCrew?.fullName ||
        profile.fullName ||
        ''
      ).trim(),
    [liveCrew?.fullName, manualCrew?.fullName, profile.fullName]
  );

  const currentCertificateVesselName = useMemo(
    () => String(liveAssignment?.vesselName || '').trim(),
    [liveAssignment?.vesselName]
  );
  const assignedVesselNameSet = useMemo(() => {
    const names = Array.isArray(user?.assignedVessels)
      ? user.assignedVessels
        .map((v) => String(v?.name || '').trim().toLowerCase())
        .filter(Boolean)
      : [];
    return new Set(names);
  }, [user?.assignedVessels]);
  const assignedVesselNames = useMemo(
    () =>
      Array.isArray(user?.assignedVessels)
        ? user.assignedVessels
          .map((v) => String(v?.name || '').trim())
          .filter(Boolean)
        : [],
    [user?.assignedVessels]
  );
  const roleHint = String(
    user?.role ||
    user?.designation ||
    user?.staffDesignation ||
    user?.userType ||
    ''
  ).toLowerCase();
  const isCrewReadOnlyUser = /(^|\s)(crew|seafarer)(\s|$)/i.test(roleHint);
  const isMasterOrCrewingOfficer = /(master|crewing officer|crewing)/i.test(roleHint);
  const isStaffWithAssignedVessels = Boolean(user?.isStaff) && assignedVesselNames.length > 0;

  const certificateTargetOptions = useMemo(() => {
    const limitedFleetCrew = isStaffWithAssignedVessels && assignedVesselNameSet.size
      ? fleetCrewList.filter((c) =>
        assignedVesselNameSet.has(String(c?.vesselName || '').trim().toLowerCase())
      )
      : fleetCrewList;

    const crewNames = limitedFleetCrew
      .map((c) => c.crewName || c.crew?.fullName || '')
      .filter((v, i, arr) => v && arr.indexOf(v) === i);
    const vesselNames = (isStaffWithAssignedVessels
      ? assignedVesselNames
      : limitedFleetCrew.map((c) => c.vesselName || '')
    ).filter((v, i, arr) => v && arr.indexOf(v) === i);

    if (certificateForm.certificateFor === 'Vessel') {
      const fromCurrent = currentCertificateVesselName ? [currentCertificateVesselName] : [];
      return [...new Set([...fromCurrent, ...vesselNames])];
    }
    const fromCurrent = currentCertificateCrewName ? [currentCertificateCrewName] : [];
    return [...new Set([...fromCurrent, ...crewNames])];
  }, [
    certificateForm.certificateFor,
    assignedVesselNameSet,
    currentCertificateCrewName,
    currentCertificateVesselName,
    fleetCrewList,
    isStaffWithAssignedVessels,
    assignedVesselNames
  ]);

  const handleEditFormChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleCertificateFormChange = (field, value) => {
    setCertificateForm((prev) => {
      if (field === 'certificateFor') {
        if (isStaffWithAssignedVessels) {
          return { ...prev, certificateFor: 'Vessel', crewMemberOrVessel: value };
        }
        return { ...prev, certificateFor: value, crewMemberOrVessel: '' };
      }
      return { ...prev, [field]: value };
    });
  };
  const handleTrainingFormChange = (field, value) => {
    setTrainingForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleMedicalFormChange = (field, value) => {
    setMedicalForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleNextOfKinFormChange = (field, value) => {
    setNextOfKinForm((prev) => ({ ...prev, [field]: value }));
  };
  const openNextOfKinEditor = () => {
    setNextOfKinForm({
      fullName: normalizedNextOfKin.fullName,
      phone: normalizedNextOfKin.phone,
      address: normalizedNextOfKin.address,
      relationship: normalizedNextOfKin.relationship,
      email: normalizedNextOfKin.email,
      emergencyPriority: normalizedNextOfKin.emergencyPriority,
      allotmentBeneficiary: normalizedNextOfKin.allotmentBeneficiary
    });
    setIsEditNextOfKinModalOpen(true);
  };
  const handleUploadDocumentFormChange = (field, value) => {
    setUploadDocumentForm((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (!isAddCertificateModalOpen) return;
    setCertificateForm((prev) => {
      const defaultTarget = certificateTargetOptions[0] || currentCertificateCrewName || currentCertificateVesselName || prev.crewMemberOrVessel || '';
      return {
        ...prev,
        certificateFor: isStaffWithAssignedVessels ? 'Vessel' : 'Crew Member',
        crewMemberOrVessel: defaultTarget
      };
    });
    setCertificateModalError('');
    setCertificateModalWarning('');
    setCertificateScanFile(null);
  }, [
    certificateTargetOptions,
    currentCertificateCrewName,
    currentCertificateVesselName,
    isAddCertificateModalOpen,
    isStaffWithAssignedVessels
  ]);

  useEffect(() => {
    if (!isAddCertificateModalOpen) return;
    setCertificateForm((prev) => {
      const currentTarget = String(prev.crewMemberOrVessel || '').trim();
      if (currentTarget && certificateTargetOptions.includes(currentTarget)) {
        return prev;
      }
      return { ...prev, crewMemberOrVessel: certificateTargetOptions[0] || '' };
    });
  }, [certificateTargetOptions, isAddCertificateModalOpen]);

  useEffect(() => {
    if (!isAddTrainingModalOpen) return;
    setTrainingForm((prev) => ({
      ...prev,
      crewMember: currentCertificateCrewName || prev.crewMember || ''
    }));
  }, [currentCertificateCrewName, isAddTrainingModalOpen]);

  useEffect(() => {
    const issue = certificateForm.issueDate ? new Date(certificateForm.issueDate) : null;
    const expiry = certificateForm.expiryDate ? new Date(certificateForm.expiryDate) : null;
    if (!issue || !expiry || Number.isNaN(issue.getTime()) || Number.isNaN(expiry.getTime())) {
      setCertificateModalWarning('');
      return;
    }
    if (expiry <= issue) {
      setCertificateModalWarning('Expiry Date must be after Issue Date.');
      return;
    }
    const days = Math.ceil((expiry.getTime() - new Date().getTime()) / 86400000);
    if (days < 0) {
      setCertificateModalWarning('This certificate is already expired. Please select a valid future expiry date.');
      return;
    }
    if (days <= 90) {
      setCertificateModalWarning(`Warning: This certificate will expire in ${days} days.`);
      return;
    }
    setCertificateModalWarning('');
  }, [certificateForm.expiryDate, certificateForm.issueDate]);

  const safeYmd = (v) => {
    if (v === undefined || v === null || v === '') return '';
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return '';
    return d.toISOString().slice(0, 10);
  };

  const buildManualCrewPutPayload = (crew, overrides = {}) => {
    const parts = getNameParts(crew.fullName || '');
    const first = String(crew.firstName || parts.firstName || '').trim();
    const last = String(crew.lastName || parts.lastName || '').trim();
    const dob = safeYmd(crew.dateOfBirth);
    const pe = safeYmd(crew.passportExpiry);
    const sod = safeYmd(crew.signOnDate);
    const ced = safeYmd(crew.contractEndDate);
    const dex = safeYmd(crew.documentExpiry);
    return {
      firstName: first,
      lastName: last,
      fullName: crew.fullName || `${first} ${last}`.trim(),
      email: crew.email,
      phone: crew.phone,
      rank: crew.rank,
      nationality: crew.nationality,
      dateOfBirth: dob,
      placeOfBirth: crew.placeOfBirth || '',
      religion: crew.religion || '',
      maritalStatus: crew.maritalStatus || '',
      bloodGroup: crew.bloodGroup || '',
      homeAddress: crew.homeAddress || '',
      joiningAirport: crew.joiningAirport || '',
      passportNo: crew.passportNo || '',
      passportExpiry: pe,
      seamanBookNo: crew.seamanBookNo || '',
      cdcNo: crew.cdcNo || '',
      contractDuration: crew.contractDuration || '',
      signOnDate: sod,
      contractEndDate: ced,
      reliefCrew: crew.reliefCrew || '',
      wageRate: crew.wageRate || '',
      imoNumber: crew.imoNumber || '',
      masterMarinerLicense: crew.masterMarinerLicense || '',
      yearsExperience: crew.yearsExperience || '',
      documentType: crew.documentType || 'Auto-detect',
      documentNumber: crew.documentNumber || '',
      documentExpiry: dex,
      documentStatus: crew.documentStatus || 'Valid',
      linkedCrewMemberId:
        crew.linkedCrewMemberId === undefined || crew.linkedCrewMemberId === null ? 'auto' : String(crew.linkedCrewMemberId),
      aiScanDocuments: Array.isArray(crew.aiScanDocuments) ? crew.aiScanDocuments : [],
      ...overrides
    };
  };

  const resolveCrewDocumentField = (documentType) => {
    const raw = String(documentType || '').trim();
    const normalized = raw.toLowerCase();
    if (CREW_DOCUMENT_FIELDS.has(raw)) return raw;
    const mapping = {
      passport: 'passport',
      cdc: 'seamanBook',
      "seaman's book": 'seamanBook',
      'stcw certificate': 'stcw',
      'medical certificate': 'additionalVisas',
      'flag endorsement': 'additionalVisas',
      coc: 'coc',
      cv: 'cv',
      visa: 'visa',
      photo: 'photo'
    };
    return mapping[normalized] || '';
  };

  const getCrewDocumentEndpoint = (crewDocId, documentType) => {
    if (!crewDocId) return '';
    const key = String(documentType || '').trim();
    if (!key) return '';
    if (key === 'cv') return `/client/crew/${crewDocId}/cv`;
    if (!CREW_DOCUMENT_FIELDS.has(key)) return '';
    return `/client/crew/${crewDocId}/certificate/${key}`;
  };

  const addIdDocModalFiles = (fileList) => {
    const next = Array.from(fileList || []);
    const added = [];
    const bad = [];
    for (const f of next) {
      if (!isAllowedIdScanFile(f)) {
        bad.push(f.name);
        continue;
      }
      if (f.size > MAX_ID_SCAN_BYTES) {
        bad.push(`${f.name} (too large)`);
        continue;
      }
      added.push(f);
    }
    if (bad.length) {
      toast.error(`Skipped: ${bad.slice(0, 2).join(' · ')}${bad.length > 2 ? '…' : ''}`);
    }
    if (!added.length) return;
    setIdDocModalFiles((prev) => {
      const seen = new Set(prev.map((p) => `${p.name}::${p.size}`));
      const unique = added.filter((f) => {
        const s = `${f.name}::${f.size}`;
        if (seen.has(s)) return false;
        seen.add(s);
        return true;
      });
      return [...prev, ...unique];
    });
  };

  const openIdentificationUploadModal = () => {
    const manualCrewId = manualCrew?.id || manualCrew?._id || null;
    const liveCrewId = activeCrewId || liveCrew?._id || null;
    if (!manualCrewId && !liveCrewId) {
      toast.error('No crew selected for document upload.');
      return;
    }
    setUploadDocumentForm({
      linkedCrewMemberId:
        manualCrew?.linkedCrewMemberId === undefined || manualCrew?.linkedCrewMemberId === null
          ? 'auto'
          : String(manualCrew.linkedCrewMemberId),
      documentType: manualCrew?.documentType || 'Passport'
    });
    setIdDocModalFiles([]);
    setIsUploadDocumentModalOpen(true);
  };

  const submitIdentificationUpload = async () => {
    const manualCrewId = manualCrew?.id || manualCrew?._id || null;
    const liveCrewId = activeCrewId || liveCrew?._id || null;
    setIdDocUploading(true);
    try {
      if (manualCrewId) {
        const oid = String(manualCrewId);
        if (idDocModalFiles.length > 0) {
          const fd = new FormData();
          idDocModalFiles.forEach((f) => fd.append('files', f));
          await api.post(`/client/crew/manual/${oid}/ai-scans`, fd);
        }
        const refreshed = await api.get('/client/crew/manual');
        const rows = Array.isArray(refreshed.data?.crews) ? refreshed.data.crews : [];
        const latest = rows.find((r) => String(r.id || r._id) === oid) || manualCrew;
        const payload = buildManualCrewPutPayload(latest, {
          documentType: uploadDocumentForm.documentType,
          linkedCrewMemberId: uploadDocumentForm.linkedCrewMemberId || 'auto'
        });
        await api.put(`/client/crew/manual/${oid}`, payload);
        const again = await api.get('/client/crew/manual');
        const found = again.data?.crews?.find((r) => String(r.id || r._id) === oid);
        if (found) setManualCrew(found);
        toast.success(
          idDocModalFiles.length ? 'Documents uploaded and saved.' : 'Document settings saved.'
        );
      } else {
        if (!liveCrewId) {
          toast.error('No crew selected');
          return;
        }
        if (!idDocModalFiles.length) {
          toast.error('Please select at least one document file.');
          return;
        }
        const field = resolveCrewDocumentField(uploadDocumentForm.documentType);
        if (!field) {
          toast.error('Please select a valid document type for this upload.');
          return;
        }
        const fd = new FormData();
        fd.append(field, idDocModalFiles[0]);
        if (idDocModalFiles.length > 1) {
          toast('Only first file was uploaded for selected document type.');
        }
        await api.put(`/crew/${liveCrewId}`, fd);
        const crewRes = await api.get(`/client/crew/${liveCrewId}`);
        setLiveCrew(crewRes.data || null);
        toast.success('Document uploaded and saved.');
      }
      setIsUploadDocumentModalOpen(false);
      setIdDocModalFiles([]);
    } catch (e) {
      toast.error(e?.response?.data?.message || e?.message || 'Upload failed');
    } finally {
      setIdDocUploading(false);
    }
  };

  useEffect(() => {
    if (!isUploadDocumentModalOpen) return;
    (async () => {
      try {
        const res = await api.get('/client/crew/manual');
        setIdDocCrewOptions(Array.isArray(res.data?.crews) ? res.data.crews : []);
      } catch {
        setIdDocCrewOptions([]);
      }
    })();
  }, [isUploadDocumentModalOpen]);
  const handleTravelFormChange = (field, value) => {
    setTravelForm((prev) => ({ ...prev, [field]: value }));
  };
  const getCurrentTravelCrewName = () =>
    String(manualCrew?.fullName || liveCrew?.fullName || profile.fullName || '').trim();
  const openAddTravelModal = () => {
    const crewName = getCurrentTravelCrewName();
    setTravelForm({
      crewMember: crewName,
      origin: '',
      travelDate: '',
      travelType: 'Join Vessel',
      destination: '',
      arrivalDate: '',
      flightTransport: '',
      visaRequired: 'No',
      bookingRef: '',
      estimatedCost: ''
    });
    setIsAddTravelModalOpen(true);
  };

  const handleSaveProfile = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }

    try {
      // Manual crew profiles must be saved via /client/crew/manual/:id
      if (manualCrew?.id) {
        const oid = String(manualCrew.id || manualCrew._id);
        const nextCrew = {
          ...manualCrew,
          fullName: editForm.fullName ?? manualCrew.fullName,
          nationality: editForm.nationality ?? manualCrew.nationality,
          rank: editForm.rank ?? manualCrew.rank,
          dateOfBirth: editForm.dateOfBirth ?? manualCrew.dateOfBirth,
          phone: editForm.phone ?? manualCrew.phone,
          email: editForm.email ?? manualCrew.email,
          passportNo: editForm.passportNo ?? manualCrew.passportNo,
          seamanBookNo: editForm.seamanBookNo ?? manualCrew.seamanBookNo,
          imoNumber: editForm.imoNumber ?? manualCrew.imoNumber,
          bloodGroup: editForm.bloodGroup ?? manualCrew.bloodGroup,
          homeAddress: editForm.homeAddress ?? manualCrew.homeAddress
        };
        const manualPayload = buildManualCrewPutPayload(nextCrew);
        await api.put(`/client/crew/manual/${oid}`, manualPayload);
        const again = await api.get('/client/crew/manual');
        const found = (Array.isArray(again.data?.crews) ? again.data.crews : []).find((r) => String(r.id || r._id) === oid);
        if (found) setManualCrew(found);

        setProfile((prev) =>
          mergeNonEmpty(prev, {
            fullName: manualPayload.fullName,
            nationality: manualPayload.nationality,
            dateOfBirth: manualPayload.dateOfBirth,
            phone: manualPayload.phone,
            email: manualPayload.email,
            rankHeadline: manualPayload.rank ? `${manualPayload.rank} - Crew Profile` : prev.rankHeadline
          })
        );

        toast.success('Profile saved');
        setIsEditModalOpen(false);
        return;
      }

      // Regular crew profiles
      const payload = {};
      if (editForm.fullName?.trim()) payload.fullName = editForm.fullName.trim();
      if (editForm.nationality?.trim()) payload.nationality = editForm.nationality.trim();
      if (editForm.rank?.trim()) payload.rank = editForm.rank.trim();
      if (editForm.dateOfBirth) payload.dateOfBirth = editForm.dateOfBirth;
      if (editForm.phone?.trim()) payload.phone = editForm.phone.trim();
      if (editForm.email?.trim()) payload.email = editForm.email.trim();

      if (Object.keys(payload).length === 0) {
        toast.error('Nothing to save');
        return;
      }

      await api.put(`/crew/${crewIdToSave}`, payload);
      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);

      setProfile((prev) =>
        mergeNonEmpty(prev, {
          fullName: crewRes.data?.fullName,
          nationality: crewRes.data?.nationality,
          dateOfBirth: crewRes.data?.dateOfBirth,
          phone: crewRes.data?.phone,
          email: crewRes.data?.email,
          rankHeadline: payload.rank ? `${payload.rank} - Crew Profile` : prev.rankHeadline
        })
      );

      toast.success('Profile saved');
      setIsEditModalOpen(false);
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save profile';
      toast.error(message);
    }
  };

  const identificationRows = useMemo(() => {
    const rows = [];

    if (manualCrew) {
      const m = manualCrew;
      const docType = String(m.documentType || '').trim();
      if (String(m.passportNo || '').trim()) {
        rows.push({
          key: 'manual-passport',
          label: 'Passport',
          number: String(m.passportNo).trim(),
          expiry: m.passportExpiry ? formatShortDate(m.passportExpiry) : '—',
          status: 'available',
          uploadedAt: null,
          viewUrl: null,
          validity: identificationValidity(m.passportExpiry, null)
        });
      }
      if (String(m.seamanBookNo || '').trim()) {
        const expRaw = /seaman/i.test(docType) ? m.documentExpiry : null;
        rows.push({
          key: 'manual-seaman',
          label: DOC_LABELS.seamanBook,
          number: String(m.seamanBookNo).trim(),
          expiry: expRaw ? formatShortDate(expRaw) : '—',
          status: 'available',
          uploadedAt: null,
          viewUrl: null,
          validity: identificationValidity(expRaw, null)
        });
      }
      const docNum = String(m.documentNumber || '').trim();
      if (docNum && docType && docType !== 'Auto-detect') {
        rows.push({
          key: 'manual-doc',
          label: docType,
          number: docNum,
          expiry: m.documentExpiry ? formatShortDate(m.documentExpiry) : '—',
          status: 'available',
          uploadedAt: null,
          viewUrl: null,
          validity: identificationValidity(m.documentExpiry, m.documentStatus)
        });
      } else if (docNum && (!docType || docType === 'Auto-detect')) {
        rows.push({
          key: 'manual-doc-generic',
          label: 'Document',
          number: docNum,
          expiry: m.documentExpiry ? formatShortDate(m.documentExpiry) : '—',
          status: 'available',
          uploadedAt: null,
          viewUrl: null,
          validity: identificationValidity(m.documentExpiry, m.documentStatus)
        });
      }
      (Array.isArray(m.aiScanDocuments) ? m.aiScanDocuments : []).forEach((doc, i) => {
        if (!doc?.name) return;
        const scanExpiry = doc.expiryDate || (docType && docType !== 'Auto-detect' ? m.documentExpiry : null);
        rows.push({
          key: `manual-ai-${i}-${doc.name}`,
          label: docType && docType !== 'Auto-detect' ? `${docType} (AI scan)` : 'AI scan upload',
          number: doc.name,
          expiry: scanExpiry ? formatShortDate(scanExpiry) : '—',
          status: 'available',
          uploadedAt: null,
          viewUrl: doc.url || null,
          validity: identificationValidity(scanExpiry, null)
        });
      });
    }

    const docs = liveCrew?.documents || {};
    const fromLive = Object.entries(docs)
      .filter(([, meta]) => meta && (meta.url || meta.name))
      .map(([key, meta]) => {
        const label = DOC_LABELS[key] || key;
        const number = meta.number || meta.documentNumber || '—';
        const rawExp = meta.expiryDate || meta.expiry;
        const expiry = rawExp ? formatShortDate(rawExp) : '—';
        const status = meta.url ? 'available' : 'missing';
        const uploadedAt = meta.uploadedAt ? formatShortDate(meta.uploadedAt) : null;
        const viewUrl = meta.url || meta.fileUrl || null;
        const validity = identificationValidity(rawExp || null, null);
        return { key, label, number, expiry, status, uploadedAt, viewUrl, validity };
      });

    const combined = [...rows, ...fromLive];

    return combined.map((e) => ({
      ...e,
      viewUrl: e.viewUrl || null,
      validity: e.validity || identificationValidity(null, null),
      expiry: e.expiry !== '—' ? e.expiry : e.uploadedAt ? `Uploaded ${e.uploadedAt}` : '—'
    }));
  }, [liveCrew, manualCrew]);

  const openIdentificationDocument = (url) => {
    if (!url || typeof url !== 'string') {
      toast.error('No file is stored for this row. Edit the crew profile and upload the document again to open it here.');
      return;
    }
    const trimmed = String(url).trim();
    const isAbsolute = /^https?:\/\//i.test(trimmed);
    if (isAbsolute) {
      window.open(trimmed, '_blank', 'noopener,noreferrer');
      return;
    }
    const token = getAuthToken();
    const apiUrl = getFullApiUrl(trimmed);
    const fullUrl = token
      ? `${apiUrl}${apiUrl.includes('?') ? '&' : '?'}token=${encodeURIComponent(token)}`
      : apiUrl;
    window.open(fullUrl, '_blank', 'noopener,noreferrer');
  };

  const getPrintCss = () => `
    body {
      color: #0f172a;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 12px;
      line-height: 1.35;
      margin: 0;
      padding: 14mm;
      background: #fff;
    }
    .print-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0f2f55;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }
    .print-logo {
      height: 44px;
      width: auto;
      object-fit: contain;
    }
    .print-title {
      margin: 0;
      color: #0f2f55;
      font-size: 20px;
      font-weight: 700;
    }
    .print-subtitle {
      margin: 2px 0 0;
      color: #334155;
      font-size: 12px;
    }
    .print-meta {
      text-align: right;
      color: #334155;
      font-size: 11px;
    }
    .print-section {
      margin-top: 12px;
      page-break-inside: avoid;
    }
    .print-section h3 {
      margin: 0 0 6px;
      font-size: 13px;
      color: #0f2f55;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 4px;
    }
    .print-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px 10px;
    }
    .print-item {
      border: 1px solid #dbe3ee;
      border-radius: 6px;
      padding: 6px 8px;
    }
    .print-label {
      color: #475569;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 2px;
    }
    .print-value {
      color: #0f172a;
      font-size: 12px;
      font-weight: 600;
      word-break: break-word;
    }
    .print-table {
      width: 100%;
      border-collapse: collapse;
    }
    .print-table th,
    .print-table td {
      border: 1px solid #d4deea;
      padding: 6px 7px;
      text-align: left;
      vertical-align: top;
    }
    .print-table th {
      background: #eff5fb;
      color: #0f2f55;
      font-size: 11px;
    }
    .print-link {
      color: #0f2f55;
      text-decoration: underline;
      word-break: break-all;
    }
  `;

  const buildPrintableDocumentHtml = (printHtml, withToolbar = false) => `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Crew Profile Report</title>
        <base href="${window.location.origin}/" />
        <style>
          ${getPrintCss()}
          ${withToolbar ? `
            body {
              background: #eef2f7;
              padding: 16px;
            }
            .export-toolbar {
              position: sticky;
              top: 0;
              z-index: 5;
              margin-bottom: 12px;
              display: flex;
              gap: 8px;
              align-items: center;
              justify-content: space-between;
              background: #ffffff;
              border: 1px solid #d4deea;
              border-radius: 10px;
              padding: 10px 12px;
              box-shadow: 0 6px 14px rgba(15, 23, 42, 0.08);
            }
            .export-toolbar h2 {
              margin: 0;
              font: 600 14px/1.2 Arial, Helvetica, sans-serif;
              color: #0f2f55;
            }
            .export-toolbar p {
              margin: 2px 0 0;
              font: 400 12px/1.2 Arial, Helvetica, sans-serif;
              color: #475569;
            }
            .export-actions {
              display: inline-flex;
              gap: 8px;
            }
            .export-btn {
              border: 1px solid #1f4b77;
              background: #0f2f55;
              color: #fff;
              border-radius: 7px;
              padding: 7px 10px;
              font: 600 12px/1 Arial, Helvetica, sans-serif;
              cursor: pointer;
            }
            .export-btn.secondary {
              background: #fff;
              color: #0f2f55;
            }
            .print-sheet {
              display: block !important;
              background: #fff;
              border: 1px solid #d4deea;
              border-radius: 10px;
              padding: 14mm;
              max-width: 210mm;
              margin: 0 auto;
              box-shadow: 0 8px 22px rgba(15, 23, 42, 0.10);
            }
            @media print {
              body {
                background: #fff;
                padding: 0;
              }
              .export-toolbar {
                display: none !important;
              }
              .print-sheet {
                border: none;
                border-radius: 0;
                box-shadow: none;
                max-width: none;
                margin: 0;
              }
            }
          ` : ''}
        </style>
      </head>
      <body>
        ${withToolbar ? `
          <div class="export-toolbar">
            <div>
              <h2>PDF Preview</h2>
              <p>Same layout as print. Use Download to save PDF.</p>
            </div>
            <div class="export-actions">
              <button class="export-btn secondary" onclick="window.print()">Download PDF</button>
              <button class="export-btn" onclick="window.close()">Close</button>
            </div>
          </div>
        ` : ''}
        ${printHtml}
      </body>
    </html>
  `;

  const handlePrintProfile = () => {
    const printHtml = printSheetRef.current?.innerHTML;
    if (!printHtml) {
      toast.error('Printable data is not ready yet.');
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(iframe);

    const frameDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!frameDoc) {
      document.body.removeChild(iframe);
      toast.error('Unable to open print preview.');
      return;
    }

    frameDoc.open();
    frameDoc.write(buildPrintableDocumentHtml(printHtml, false));
    frameDoc.close();

    const clean = () => {
      window.setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 800);
    };

    iframe.onload = () => {
      const fw = iframe.contentWindow;
      if (!fw) {
        clean();
        return;
      }
      fw.focus();
      fw.print();
      if ('onafterprint' in fw) {
        fw.onafterprint = clean;
      } else {
        clean();
      }
    };
  };

  const handleExportPdf = () => {
    const printHtml = printSheetRef.current?.innerHTML;
    if (!printHtml) {
      toast.error('Export preview is not ready yet.');
      return;
    }
    setExportPreviewHtml(buildPrintableDocumentHtml(printHtml, false));
    setIsExportPreviewOpen(true);
  };

  const handleBackNavigation = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/client/crew/profile');
  };

  const handleDownloadFromPreview = () => {
    const frameWin = exportPreviewFrameRef.current?.contentWindow;
    if (!frameWin) {
      toast.error('Preview not ready yet.');
      return;
    }
    frameWin.focus();
    frameWin.print();
  };

  const certificateRows = useMemo(() => {
    const sourceCrew = liveCrew || manualCrew || null;
    const fromRecords = Array.isArray(sourceCrew?.certificateRecords) ? sourceCrew.certificateRecords : [];
    if (fromRecords.length > 0) {
      return fromRecords.map((r, idx) => {
        const expRaw = r.expiryDate || null;
        const expDate = expRaw ? new Date(expRaw) : null;
        const daysLeft = expDate && !Number.isNaN(expDate.getTime()) ? daysUntil(expDate) : null;
        let status = 'valid';
        if (typeof daysLeft === 'number') {
          if (daysLeft < 0) status = 'expired';
          else if (daysLeft <= 90) status = 'expiring';
        }
        return {
          key: r._id || `record-${idx}`,
          name: r.certificateTypeLabel || r.certificateType || `Certificate ${idx + 1}`,
          certificateFor: r.certificateFor || 'Crew Member',
          targetName: r.crewMemberOrVessel || '—',
          issuedBy: r.issuingAuthority || '—',
          countryOfIssue: r.countryOfIssue || '—',
          number: r.certificateNumber || '—',
          issueDate: r.issueDate ? formatShortDate(r.issueDate) : '—',
          issueDateRaw: r.issueDate || null,
          expiry: r.expiryDate
            ? `${formatShortDate(r.expiryDate)}${typeof daysLeft === 'number' && daysLeft >= 0 ? ` (${daysLeft} days)` : ''}`
            : '—',
          expiryDateRaw: r.expiryDate || null,
          status,
          statusText: status === 'valid' ? 'Valid' : status === 'expiring' ? 'Expiring' : 'Expired',
          stcwRegulation: r.stcwRegulation || 'N/A',
          autoAlert: Boolean(r.autoAlert),
          aiVerifyRequested: Boolean(r.aiVerify),
          aiVerified: Boolean(r.aiVerified),
          scanUrl: r?.scan?.url || '',
          daysLeft
        };
      });
    }

    const certs = sourceCrew?.certifications || {};
    const entries = Object.entries(certs)
      .filter(([, v]) => v && (v.issueDate || v.expiryDate))
      .map(([key, v]) => {
        const opt = CERT_TYPE_OPTIONS.find((o) => o.key === key);
        const title = opt?.label || key;
        const expiryDate = v.expiryDate ? new Date(v.expiryDate) : null;
        const daysLeft = expiryDate ? daysUntil(expiryDate) : null;
        let status = 'valid';
        if (typeof daysLeft === 'number') {
          if (daysLeft < 0) status = 'expired';
          else if (daysLeft <= 90) status = 'expiring';
        }
        const expiryText = v.expiryDate
          ? `${formatShortDate(v.expiryDate)}${typeof daysLeft === 'number' && daysLeft >= 0 ? ` (${daysLeft} days)` : ''}`
          : '—';
        return {
          key,
          name: title,
          certificateFor: 'Crew Member',
          targetName: currentCertificateCrewName || '—',
          issuedBy: '—',
          countryOfIssue: '—',
          number: '—',
          issueDate: v.issueDate ? formatShortDate(v.issueDate) : '—',
          issueDateRaw: v.issueDate || null,
          expiry: expiryText,
          expiryDateRaw: v.expiryDate || null,
          status,
          statusText: status === 'valid' ? 'Valid' : status === 'expiring' ? 'Expiring' : 'Expired',
          stcwRegulation: 'N/A',
          autoAlert: false,
          aiVerifyRequested: false,
          aiVerified: false,
          scanUrl: '',
          daysLeft
        };
      });
    return entries;
  }, [currentCertificateCrewName, liveCrew, manualCrew]);

  const seaServiceRowsLive = useMemo(() => {
    const records = Array.isArray(liveCrew?.seaServiceRecords) ? liveCrew.seaServiceRecords : [];
    return records.map((r, idx) => {
      const from = r.fromDate ? formatShortDate(r.fromDate) : '—';
      const to = r.toDate ? formatShortDate(r.toDate) : '—';
      const duration =
        r.fromDate && r.toDate
          ? `${Math.max(0, Math.ceil((new Date(r.toDate) - new Date(r.fromDate)) / (1000 * 60 * 60 * 24 * 30)))} mo`
          : '—';
      return [
        r.vesselName || `Record ${idx + 1}`,
        r.vesselType || '—',
        r.rank || '—',
        from,
        to,
        duration,
        r.grt || '—',
        r.flag || '—'
      ];
    });
  }, [liveCrew]);

  const saveSeaService = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }

    if (!seaServiceForm.vesselName.trim() || !seaServiceForm.rank.trim()) {
      toast.error('Vessel name and rank are required');
      return;
    }

    try {
      const existing = Array.isArray(liveCrew?.seaServiceRecords) ? liveCrew.seaServiceRecords : [];
      const next = [
        ...existing,
        {
          imoNumber: seaServiceForm.imoNumber || '',
          vesselName: seaServiceForm.vesselName,
          rank: seaServiceForm.rank,
          vesselType: seaServiceForm.vesselType || '',
          flag: seaServiceForm.flag || '',
          company: seaServiceForm.company || '',
          fromDate: seaServiceForm.fromDate || undefined,
          toDate: seaServiceForm.toDate || undefined,
          grt: seaServiceForm.grt || ''
        }
      ];

      await api.put(`/crew/${crewIdToSave}`, {
        seaServiceRecords: JSON.stringify(next)
      });

      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);
      toast.success('Sea service saved');
      setIsAddSeaServiceModalOpen(false);
      setSeaServiceForm({
        vesselName: '',
        vesselType: '',
        rank: '',
        fromDate: '',
        toDate: '',
        grt: '',
        flag: '',
        company: '',
        imoNumber: ''
      });
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save sea service';
      toast.error(message);
    }
  };

  const profileSummary = liveCrew?.profileSummary || null;
  const ruleFlags = liveCrew?.ruleFlags || profileSummary?.rules || {};

  const trainingRowsLive = useMemo(() => {
    const sourceCrew = liveCrew || manualCrew || null;
    const records = Array.isArray(sourceCrew?.trainingRecords) ? sourceCrew.trainingRecords : [];
    return records.map((r, idx) => ({
      key: r._id || `training-${idx}`,
      courseName: r.courseName || `Training ${idx + 1}`,
      providerInstitute: r.providerInstitute || '—',
      completedOn: r.endDate ? formatShortDate(r.endDate) : (r.startDate ? formatShortDate(r.startDate) : '—'),
      validUntil: r.certificateExpiry ? formatShortDate(r.certificateExpiry) : '—',
      certificateNumber: r.certificateNumber || '—',
      status: r.result || r.trainingType || '—',
      trainingType: r.trainingType || '—',
      startDate: r.startDate ? formatShortDate(r.startDate) : '—',
      endDate: r.endDate ? formatShortDate(r.endDate) : '—',
      result: r.result || '—',
      documentUrl: r.documentUrl || ''
    }));
  }, [liveCrew, manualCrew]);
  const medicalRowsLive = useMemo(() => {
    const records = Array.isArray(liveCrew?.medicalRecords) ? liveCrew.medicalRecords : [];
    return records.map((r, idx) => ([
      r.dateTime ? formatShortDate(r.dateTime) : `Entry ${idx + 1}`,
      r.complaint || '—',
      r.diagnosis || '—',
      r.treatmentGiven || '—',
      r.fitnessForDuty || '—',
      r.treatedBy || '—'
    ]));
  }, [liveCrew]);
  const payrollRowsLive = useMemo(() => [], []);
  const contractsRowsLive = useMemo(() => {
    const contractId = liveAssignment?._id || liveCrew?.contractId || liveCrew?.contractNumber || '—';
    const vessel = assignmentView?.vessel || liveCrew?.vesselName || '—';
    const startDate = assignmentView?.signOn || formatShortDate(liveCrew?.signOnDate) || '—';
    const endDate = assignmentView?.signOffDue || formatShortDate(liveCrew?.contractEndDate) || '—';
    const duration = assignmentView?.contractDuration || liveCrew?.contractDuration || '—';
    const wage = assignmentView?.wageRate || liveCrew?.wage || '—';
    const status = assignmentView?.statusLabel || 'Active';

    const hasContractData = [contractId, vessel, startDate, endDate, duration, wage].some((v) => v && v !== '—');
    if (!hasContractData) return [];
    return [[contractId, vessel, duration, startDate, endDate, wage, 'SEA', status]];
  }, [assignmentView, liveAssignment, liveCrew]);
  const appraisalRowsLive = useMemo(() => {
    const records = Array.isArray(liveCrew?.appraisals)
      ? liveCrew.appraisals
      : Array.isArray(liveCrew?.performanceAppraisals)
        ? liveCrew.performanceAppraisals
        : [];
    return records.map((r, idx) => ([
      r.period || r.appraisalPeriod || `Appraisal ${idx + 1}`,
      r.vessel || r.vesselName || assignmentView?.vessel || '—',
      r.appraiser || r.reviewedBy || r.by || '—',
      r.technical ?? r.technicalScore ?? '—',
      r.leadership ?? r.leadershipScore ?? '—',
      r.safety ?? r.safetyScore ?? '—',
      r.overall ?? r.overallScore ?? '—',
      r.recommendation || r.result || '—'
    ]));
  }, [assignmentView?.vessel, liveCrew]);
  const notesRowsLive = useMemo(() => {
    const source = Array.isArray(liveCrew?.notes)
      ? liveCrew.notes
      : Array.isArray(liveCrew?.crewNotes)
        ? liveCrew.crewNotes
        : [];
    return source.map((n, idx) => ({
      key: n?._id || `note-${idx}`,
      text: typeof n === 'string' ? n : (n?.text || n?.note || n?.remarks || '—'),
      createdBy: (typeof n === 'object' ? (n?.createdBy || n?.author || n?.addedBy) : '') || 'System',
      createdAt: typeof n === 'object' ? formatShortDate(n?.createdAt || n?.date || n?.updatedAt) : '—'
    }));
  }, [liveCrew]);
  const crewDocumentsRowsLive = useMemo(() => {
    const crewDocId = activeCrewId || liveCrew?._id || manualCrew?.id || manualCrew?._id || null;
    const manualRows = Array.isArray(manualCrew?.aiScanDocuments)
      ? manualCrew.aiScanDocuments
        .filter((doc) => doc && (doc.url || doc.name))
        .map((doc, idx) => ([
          doc.name || `AI Scan ${idx + 1}`,
          'manual-ai-scan',
          '—',
          doc.expiryDate ? identificationValidity(doc.expiryDate, null).label : 'Pending',
          doc.url ? 'Available' : 'Missing',
          doc.url || ''
        ]))
      : [];
    const fromSummary = Array.isArray(profileSummary?.documentsSummary)
      ? profileSummary.documentsSummary.map((d) => ([
        DOC_LABELS[d.key] || d.key || d.name || 'Document',
        d.key || 'document',
        d.uploadedAt ? formatShortDate(d.uploadedAt) : '—',
        d.status || 'Pending',
        d.url ? 'Available' : 'Missing',
        d.url || getCrewDocumentEndpoint(crewDocId, d.key) || ''
      ]))
      : [];
    if (fromSummary.length > 0) return [...fromSummary, ...manualRows];

    const docs = liveCrew?.documents || {};
    const liveRows = Object.entries(docs)
      .filter(([, meta]) => meta && (meta.url || meta.name || meta.fileName))
      .map(([key, meta]) => ([
        DOC_LABELS[key] || key,
        key,
        meta.uploadedAt ? formatShortDate(meta.uploadedAt) : '—',
        meta.status || 'Pending',
        (meta.url || getCrewDocumentEndpoint(crewDocId, key)) ? 'Available' : 'Missing',
        meta.url || getCrewDocumentEndpoint(crewDocId, key) || ''
      ]));
    return [...liveRows, ...manualRows];
  }, [activeCrewId, getCrewDocumentEndpoint, liveCrew, manualCrew, profileSummary?.documentsSummary]);
  const travelRowsLive = useMemo(() => {
    const records = Array.isArray(liveCrew?.travelHistory) ? liveCrew.travelHistory : [];
    return records.map((r, idx) => ([
      r.travelDate ? formatShortDate(r.travelDate) : `Record ${idx + 1}`,
      r.origin || '—',
      r.destination || '—',
      r.purpose || '—',
      r.visaType || '—',
      r.carrierFlight || '—',
      r.costUsd || '—',
      r.paidBy || '—',
      r.status || '—'
    ]));
  }, [liveCrew]);
  const activeVisasLive = useMemo(() => {
    const visaDocs = identificationRows
      .filter((row) => /visa/i.test(String(row.label || '')))
      .map((row) => ([
        row.label || 'Visa',
        row.country || '—',
        row.number || '—',
        row.issueDate || '—',
        row.expiry || '—',
        '—',
        row.validity?.label || 'Pending'
      ]));
    return visaDocs;
  }, [identificationRows]);

  const travelStats = useMemo(() => {
    const rows = Array.isArray(liveCrew?.travelHistory) ? liveCrew.travelHistory : [];
    const countries = new Set();
    let totalCost = 0;
    rows.forEach((r) => {
      if (r?.destination) countries.add(String(r.destination).trim().toLowerCase());
      const parsed = Number(String(r?.costUsd || '').replace(/[^0-9.-]/g, ''));
      if (Number.isFinite(parsed)) totalCost += parsed;
    });
    return {
      countriesVisited: countries.size,
      totalFlights: rows.length,
      totalTravelCost: totalCost
    };
  }, [liveCrew]);

  const saveTravel = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }
    if (!travelForm.origin.trim() || !travelForm.destination.trim() || !travelForm.travelDate) {
      toast.error('Origin, Destination and Travel Date are required');
      return;
    }

    try {
      const existing = Array.isArray(liveCrew?.travelHistory) ? liveCrew.travelHistory : [];
      const next = [
        ...existing,
        {
          travelDate: travelForm.travelDate,
          origin: travelForm.origin,
          destination: travelForm.destination,
          purpose: travelForm.travelType,
          visaType: travelForm.visaRequired === 'Yes' ? 'Required' : '—',
          carrierFlight: travelForm.flightTransport || '',
          costUsd: travelForm.estimatedCost || '',
          paidBy: '—',
          status: 'Completed'
        }
      ];

      await api.put(`/crew/${crewIdToSave}`, {
        travelHistory: JSON.stringify(next)
      });

      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);
      toast.success('Travel saved');
      setIsAddTravelModalOpen(false);
      setTravelForm({
        crewMember: '',
        origin: '',
        travelDate: '',
        travelType: 'Join Vessel',
        destination: '',
        arrivalDate: '',
        flightTransport: '',
        visaRequired: 'No',
        bookingRef: '',
        estimatedCost: ''
      });
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save travel';
      toast.error(message);
    }
  };

  const saveNextOfKin = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }
    if (!nextOfKinForm.fullName.trim()) {
      toast.error('Next of Kin name is required');
      return;
    }

    try {
      await api.put(`/crew/${crewIdToSave}`, {
        nextOfKinFullName: nextOfKinForm.fullName,
        nextOfKinRelationship: nextOfKinForm.relationship,
        nextOfKinPhone: nextOfKinForm.phone,
        nextOfKinEmail: nextOfKinForm.email,
        nextOfKinAddress: nextOfKinForm.address,
        nextOfKinEmergencyPriority: nextOfKinForm.emergencyPriority,
        nextOfKinAllotmentBeneficiary: nextOfKinForm.allotmentBeneficiary
      });

      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);
      toast.success('Next of Kin saved');
      setIsEditNextOfKinModalOpen(false);
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save Next of Kin';
      toast.error(message);
    }
  };

  const saveMedicalEntry = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }
    if (!medicalForm.complaint.trim()) {
      toast.error('Complaint is required');
      return;
    }

    try {
      const existing = Array.isArray(liveCrew?.medicalRecords) ? liveCrew.medicalRecords : [];
      const next = [
        ...existing,
        {
          dateTime: medicalForm.dateTime || undefined,
          category: medicalForm.category || '',
          complaint: medicalForm.complaint,
          diagnosis: medicalForm.diagnosis || '',
          treatmentGiven: medicalForm.treatmentGiven || '',
          fitnessForDuty: medicalForm.fitnessForDuty || '',
          treatedBy: medicalForm.treatedBy || ''
        }
      ];

      await api.put(`/crew/${crewIdToSave}`, {
        medicalRecords: JSON.stringify(next)
      });

      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);
      toast.success('Medical entry saved');
      setIsAddMedicalEntryModalOpen(false);
      setMedicalForm((prev) => ({
        ...prev,
        dateTime: '',
        complaint: '',
        diagnosis: '',
        treatmentGiven: '',
        medicationsAdministered: '',
        daysOffDuty: '0',
        followUpDate: '',
        attachReport: '',
        notifyDpa: false,
        arrangeTelemedicine: false
      }));
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save medical entry';
      toast.error(message);
    }
  };

  const saveTraining = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }
    if (!trainingForm.courseName.trim()) {
      toast.error('Course name is required');
      return;
    }

    try {
      if (trainingCertificateFile) {
        const mime = String(trainingCertificateFile.type || '').toLowerCase();
        const allowedMime = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedMime.includes(mime)) {
          toast.error('Upload certificate must be PDF, JPG, or PNG.');
          return;
        }
      }

      const fd = new FormData();
      fd.append('trainingType', trainingForm.trainingType || '');
      fd.append('courseName', trainingForm.courseName || '');
      fd.append('providerInstitute', trainingForm.providerInstitute || '');
      fd.append('startDate', trainingForm.startDate || '');
      fd.append('endDate', trainingForm.endDate || '');
      fd.append('certificateNumber', trainingForm.certificateNumber || '');
      fd.append('certificateExpiry', trainingForm.certificateExpiry || '');
      fd.append('result', trainingForm.result || '');
      if (trainingCertificateFile) fd.append('certificate', trainingCertificateFile);

      const saveRes = await api.post(`/crew/${crewIdToSave}/training-records`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (saveRes?.data?.crew) {
        setLiveCrew(saveRes.data.crew);
      } else {
        const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
        setLiveCrew(crewRes.data || null);
      }
      toast.success('Training saved');
      setIsAddTrainingModalOpen(false);
      setTrainingForm({
        crewMember: currentCertificateCrewName || '',
        courseName: '',
        startDate: '',
        trainingType: 'STCW Mandatory',
        providerInstitute: '',
        endDate: '',
        certificateNumber: '',
        result: 'Pass',
        certificateExpiry: ''
      });
      setTrainingCertificateFile(null);
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save training';
      toast.error(message);
    }
  };

  const saveCertificate = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }

    if (isCrewReadOnlyUser) {
      setCertificateModalError('Crew users can only view certificates.');
      return;
    }
    const typeKey = String(certificateForm.certificateType || '').trim();
    const issueDate = certificateForm.issueDate;
    const expiryDate = certificateForm.expiryDate;
    const certificateNumber = String(certificateForm.certificateNumber || '').trim();
    const issuingAuthority = String(certificateForm.issuingAuthority || '').trim();
    const targetName = String(certificateForm.crewMemberOrVessel || '').trim();

    const allowed = new Set(CERTIFICATE_MODAL_TYPES.map((o) => o.key));
    if (!allowed.has(typeKey)) {
      setCertificateModalError('Please select a valid certificate type.');
      return;
    }
    if (!targetName || !certificateNumber || !issuingAuthority || !issueDate || !expiryDate) {
      setCertificateModalError('Certificate For target, Certificate Number, Issuing Authority, Issue Date and Expiry Date are required.');
      return;
    }

    const issue = new Date(issueDate);
    const expiry = new Date(expiryDate);
    if (Number.isNaN(issue.getTime()) || Number.isNaN(expiry.getTime()) || expiry <= issue) {
      setCertificateModalError('Expiry Date must be after Issue Date.');
      return;
    }
    const expDays = Math.ceil((expiry.getTime() - new Date().getTime()) / 86400000);
    if (expDays < 0) {
      setCertificateModalError('Certificate expiry date is already in the past.');
      return;
    }

    if (!certificateScanFile) {
      setCertificateModalError('Certificate scan upload is required.');
      return;
    }

    const mime = String(certificateScanFile.type || '').toLowerCase();
    const allowedMime = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedMime.includes(mime)) {
      setCertificateModalError('Upload scan must be PDF, JPG, or PNG.');
      return;
    }

    setCertificateModalError('');
    setCertificateSaving(true);
    try {
      const fd = new FormData();
      fd.append('certificateFor', certificateForm.certificateFor || 'Crew Member');
      fd.append('crewMemberOrVessel', targetName || currentCertificateCrewName || '');
      fd.append('certificateType', typeKey);
      fd.append('certificateNumber', certificateNumber);
      fd.append('issuingAuthority', issuingAuthority);
      fd.append('countryOfIssue', certificateForm.countryOfIssue || '');
      fd.append('issueDate', issueDate);
      fd.append('expiryDate', expiryDate);
      fd.append('stcwRegulation', certificateForm.stcwRegulation || 'N/A');
      fd.append('autoAlert', String(Boolean(certificateForm.autoAlert)));
      fd.append('aiVerify', String(Boolean(certificateForm.aiVerify)));
      if (certificateScanFile) {
        fd.append('scan', certificateScanFile);
      }

      const saveRes = await api.post(`/crew/${crewIdToSave}/certificates`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (saveRes?.data?.crew) {
        setLiveCrew(saveRes.data.crew);
      } else {
        const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
        setLiveCrew(crewRes.data || null);
      }

      toast.success('Certificate saved');
      setIsAddCertificateModalOpen(false);
      setCertificateForm((prev) => ({
        ...prev,
        issuingAuthority: '',
        certificateNumber: '',
        countryOfIssue: 'India',
        issueDate: '',
        expiryDate: '',
        stcwRegulation: 'N/A',
        autoAlert: true,
        aiVerify: false
      }));
      setCertificateScanFile(null);
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save certificate';
      setCertificateModalError(message);
    } finally {
      setCertificateSaving(false);
    }
  };

  const assignmentView = useMemo(() => {
    if (manualCrew) {
      const m = manualCrew;
      const signOnRaw = m.signOnDate;
      const endRaw = m.contractEndDate;
      const signOn = signOnRaw ? formatShortDate(signOnRaw) : '—';
      const daysOnboard = signOnRaw ? daysBetween(signOnRaw) : null;
      const signOff = endRaw ? formatShortDate(endRaw) : '—';

      const signOffDueText =
        endRaw && !Number.isNaN(new Date(endRaw).getTime())
          ? (() => {
            const diff = daysBetween(new Date(), new Date(endRaw));
            return `${signOff}${typeof diff === 'number' ? ` (${diff} days)` : ''}`;
          })()
          : '—';

      return {
        vessel: '—',
        rank: m.rank || '—',
        signOn,
        contractDuration: m.contractDuration || '—',
        daysOnboard: typeof daysOnboard === 'number' ? `${daysOnboard} days` : '—',
        signOffDue: signOffDueText,
        reliefCrew: m.reliefCrew || '—',
        wageRate: m.wageRate || '—',
        statusLabel: m.rank ? 'Manual profile' : '—'
      };
    }

    const a = liveAssignment || liveCrew?.currentAssignmentSummary;
    if (!a) return null;

    const signOn = a.joiningDate ? formatShortDate(a.joiningDate) : '—';
    const daysOnboard = a.joiningDate ? daysBetween(a.joiningDate) : null;
    const signOff = a.signOffDate ? formatShortDate(a.signOffDate) : '—';
    const statusLabel = a.statusLabel || a.crewStatus || a.status || '—';

    const signOffDueText =
      a.signOffDate && !Number.isNaN(new Date(a.signOffDate).getTime())
        ? (() => {
          const diff = daysBetween(new Date(), new Date(a.signOffDate));
          return `${signOff}${typeof diff === 'number' ? ` (${diff} days)` : ''}`;
        })()
        : '—';

    return {
      vessel: a.vesselName || '—',
      rank: a.rank || '—',
      signOn,
      contractDuration: '—',
      daysOnboard: typeof daysOnboard === 'number' ? `${daysOnboard} days` : '—',
      signOffDue: signOffDueText,
      reliefCrew: a.relieverName ? `${a.relieverName} - Confirmed` : '—',
      wageRate: '—',
      statusLabel
    };
  }, [liveAssignment, liveCrew, manualCrew]);

  const statCards = useMemo(() => {
    const aiValue = Number(profileSummary?.aiFitScore);
    const welfareValue = Number(profileSummary?.welfareScore);
    const complianceValue = Number(profileSummary?.compliancePercent);
    return [
      {
        label: 'AI Fit Score',
        value: Number.isFinite(aiValue) ? `${Math.round(aiValue)}` : '—',
        tone: scoreTone(aiValue)
      },
      {
        label: 'Welfare Score',
        value: Number.isFinite(welfareValue) ? `${Math.round(welfareValue)}` : '—',
        tone: scoreTone(welfareValue)
      },
      {
        label: 'Compliance',
        value: Number.isFinite(complianceValue) ? `${Math.round(complianceValue)}%` : '—',
        tone: scoreTone(complianceValue)
      }
    ];
  }, [profileSummary]);

  const headerBadges = useMemo(() => {
    const a = assignmentView;
    if (!a) {
      return [];
    }

    const normalizedStatus = String(a.statusLabel || '').trim().toLowerCase();
    const statusTone =
      normalizedStatus === 'onboard'
        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
        : normalizedStatus === 'manual profile'
          ? 'bg-slate-500/20 text-slate-200 border-slate-400/40'
          : 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30';

    const aiRaw =
      profileSummary?.aiFitScore ??
      liveAssignment?.aiMatch ??
      liveAssignment?.aiFit ??
      liveAssignment?.aiFitScore ??
      manualCrew?.aiMatch ??
      manualCrew?.aiFit ??
      manualCrew?.aiFitScore;
    const aiNum = Number(aiRaw);
    const aiBadge =
      Number.isFinite(aiNum) && aiNum > 0
        ? {
          key: 'ai-match',
          label: `AI Match: ${Math.round(aiNum)}%`,
          tone: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
        }
        : null;

    return [
      a.statusLabel && a.statusLabel !== '—'
        ? { key: 'status', label: a.statusLabel, tone: statusTone }
        : null,
      a.vessel && a.vessel !== '—'
        ? { key: 'vessel', label: a.vessel, tone: 'bg-blue-500/20 text-blue-200 border-blue-400/40' }
        : null,
      a.daysOnboard && a.daysOnboard !== '—'
        ? {
          key: 'days',
          label: a.daysOnboard,
          tone: ruleFlags?.daysOnboardExceeded
            ? 'bg-rose-500/20 text-rose-200 border-rose-400/40'
            : 'bg-amber-500/20 text-amber-200 border-amber-400/40'
        }
        : null,
      aiBadge
    ].filter(Boolean);
  }, [assignmentView, liveAssignment, manualCrew, profileSummary?.aiFitScore, ruleFlags?.daysOnboardExceeded]);

  const renderCertificatesView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {!isCrewReadOnlyUser && (
          <button
            onClick={() => setIsAddCertificateModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
          >
            <Plus className="h-3.5 w-3.5" /> Add Certificate
          </button>
        )}
        <button
          onClick={() => {
            setActiveTab('Documents');
            setIsUploadDocumentModalOpen(true);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-200 hover:bg-[#12345c]"
        >
          <ScanSearch className="h-3.5 w-3.5" /> AI Scan
        </button>
        <label className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-2 py-1 text-xs text-slate-200">
          <Filter className="h-3.5 w-3.5" />
          <select
            value={certificateStatusFilter}
            onChange={(e) => setCertificateStatusFilter(e.target.value)}
            className="bg-transparent px-1 py-0.5 text-xs text-slate-100 outline-none"
          >
            <option value="all">All</option>
            <option value="valid">Valid</option>
            <option value="expiring">Expiring</option>
            <option value="expired">Expired</option>
          </select>
        </label>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#1a385f] bg-[#0a213b]">
        {liveLoading ? (
          <div className="px-4 py-6 text-sm text-slate-300">Loading certificates…</div>
        ) : certificateRows.filter((c) => certificateStatusFilter === 'all' ? true : c.status === certificateStatusFilter).length > 0 ? (
          certificateRows
            .filter((c) => (certificateStatusFilter === 'all' ? true : c.status === certificateStatusFilter))
            .map((item) => {
              const isValid = item.status === 'valid';
              const isExpiring = item.status === 'expiring';
              const isExpired = item.status === 'expired';
              const borderTone = isExpired
                ? 'border-l-rose-400'
                : isExpiring
                  ? 'border-l-amber-400'
                  : 'border-l-emerald-400';
              return (
                <div
                  key={item.key || item.name}
                  className={`flex items-center justify-between gap-3 border-b border-[#153357] border-l-4 ${borderTone} px-4 py-3 last:border-b-0`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {isValid && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                      {isExpiring && <AlertTriangle className="h-4 w-4 text-amber-300" />}
                      {isExpired && <XCircle className="h-4 w-4 text-rose-300" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                      <p className="text-xs text-slate-400">
                        {item.stcwRegulation || 'N/A'} · {item.issuedBy || '—'} · No: {item.number}
                      </p>
                      <p className="text-[11px] text-slate-500">Issue: {item.issueDate || '—'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Expiry: {item.expiry}</p>
                    <div className="mt-1 flex flex-wrap items-center justify-end gap-1">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${isExpired
                            ? 'bg-rose-500/20 text-rose-200'
                            : isExpiring
                              ? 'bg-amber-500/20 text-amber-200'
                              : 'bg-emerald-500/20 text-emerald-200'
                          }`}
                      >
                        {item.statusText || (isExpired ? 'Expired' : isExpiring ? 'Expiring' : 'Valid')}
                      </span>
                      {item.aiVerified ? (
                        <span className="inline-flex rounded-full bg-cyan-500/20 px-2 py-0.5 text-[11px] font-semibold text-cyan-200">
                          AI Verified
                        </span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setSelectedCertificateDetail(item)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#2d527d] bg-[#0b2745] px-2 py-0.5 text-[11px] text-slate-100 hover:bg-[#12345c]"
                      >
                        <Eye className="h-3 w-3" /> View
                      </button>
                      {(isExpiring || isExpired) ? (
                        <button
                          type="button"
                          onClick={() => setScheduleRenewalItem(item)}
                          className="rounded-md border border-[#2d527d] bg-[#0b2745] px-2 py-0.5 text-[11px] text-slate-100 hover:bg-[#12345c]"
                        >
                          Schedule Renewal
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })
        ) : (
          <div className="px-4 py-6 text-sm text-slate-300">No certificates found.</div>
        )}
      </div>
    </section>
  );

  const renderSeaServiceView = () => {
    const seaMeta = getPagedRows(seaServiceRowsLive, seaServicePage, seaServicePageSize);
    return (
      <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Sea Service Record</h2>
        <button
          onClick={() => setIsAddSeaServiceModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500 disabled:opacity-60"
        >
          <Plus className="h-3.5 w-3.5" /> Add Service
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">VESSEL</th>
              <th className="px-3 py-2 text-left font-semibold">TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">RANK</th>
              <th className="px-3 py-2 text-left font-semibold">FROM</th>
              <th className="px-3 py-2 text-left font-semibold">TO</th>
              <th className="px-3 py-2 text-left font-semibold">DURATION</th>
              <th className="px-3 py-2 text-left font-semibold">GROSS TONS</th>
              <th className="px-3 py-2 text-left font-semibold">FLAG</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-slate-300">
                  Loading sea service…
                </td>
              </tr>
            ) : seaMeta.total > 0 ? (
              seaMeta.rows.map((row, idx) => (
                <tr key={`${row[0]}-${idx}`} className={idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'}>
                  <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[5]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[6]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[7]}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-slate-300">
                  No sea service records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        meta={seaMeta}
        onPageChange={setSeaServicePage}
        onPageSizeChange={(n) => {
          setSeaServicePageSize(n);
          setSeaServicePage(1);
        }}
      />

      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#22456f] bg-[#112f50] px-3 py-2">
          <p className="text-3xl font-extrabold text-slate-100">—</p>
          <p className="text-[11px] text-slate-400">Total Sea Service</p>
        </div>
        <div className="rounded-xl border border-[#1c5d66] bg-[#0f3342] px-3 py-2">
          <p className="text-3xl font-extrabold text-emerald-300">—</p>
          <p className="text-[11px] text-slate-400">As Master</p>
        </div>
        <div className="rounded-xl border border-[#225066] bg-[#0f3142] px-3 py-2">
          <p className="text-3xl font-extrabold text-cyan-300">—</p>
          <p className="text-[11px] text-slate-400">Countries Visited</p>
        </div>
        <div className="rounded-xl border border-[#5f4c1f] bg-[#3a3015] px-3 py-2">
          <p className="text-3xl font-extrabold text-amber-300">—</p>
          <p className="text-[11px] text-slate-400">PSC Inspections (0 detention)</p>
        </div>
      </div>
    </section>
    );
  };

  const renderTrainingView = () => {
    const trainingMeta = getPagedRows(trainingRowsLive, trainingPage, trainingPageSize);
    return (
      <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Training Records</h2>
        <button
          onClick={() => setIsAddTrainingModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Training
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">COURSE</th>
              <th className="px-3 py-2 text-left font-semibold">TRAINING CENTRE</th>
              <th className="px-3 py-2 text-left font-semibold">COMPLETED</th>
              <th className="px-3 py-2 text-left font-semibold">VALID UNTIL</th>
              <th className="px-3 py-2 text-left font-semibold">CERTIFICATE NO.</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
              <th className="px-3 py-2 text-left font-semibold">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-slate-300">
                  Loading training records…
                </td>
              </tr>
            ) : trainingRowsLive.length > 0 ? (
              trainingRowsLive.map((row, idx) => (
                <tr key={row.key || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  <td className="px-3 py-2 text-slate-100">{row.courseName}</td>
                  <td className="px-3 py-2 text-slate-200">{row.providerInstitute}</td>
                  <td className="px-3 py-2 text-slate-200">{row.completedOn}</td>
                  <td className="px-3 py-2 text-slate-200">{row.validUntil}</td>
                  <td className="px-3 py-2 text-slate-200">{row.certificateNumber}</td>
                  <td className="px-3 py-2 text-slate-200">{row.status}</td>
                  <td className="px-3 py-2 text-slate-200">
                    <button
                      type="button"
                      onClick={() => setSelectedTrainingDetail(row)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#2d527d] bg-[#0b2745] px-2 py-1 text-[11px] text-slate-100 hover:bg-[#12345c]"
                    >
                      <Eye className="h-3 w-3" /> View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-slate-300">
                  No training records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        meta={trainingMeta}
        onPageChange={setTrainingPage}
        onPageSizeChange={(n) => {
          setTrainingPageSize(n);
          setTrainingPage(1);
        }}
      />
    </section>
    );
  };

  const renderMedicalView = () => {
    const medicalMeta = getPagedRows(medicalRowsLive, medicalPage, medicalPageSize);
    return (
      <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Medical History</h2>
        <button
          onClick={() => setIsAddMedicalEntryModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Entry
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">DATE</th>
              <th className="px-3 py-2 text-left font-semibold">COMPLAINT</th>
              <th className="px-3 py-2 text-left font-semibold">DIAGNOSIS</th>
              <th className="px-3 py-2 text-left font-semibold">TREATMENT</th>
              <th className="px-3 py-2 text-left font-semibold">FIT FOR DUTY</th>
              <th className="px-3 py-2 text-left font-semibold">PHYSICIAN</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-slate-300">
                  Loading medical history…
                </td>
              </tr>
            ) : medicalMeta.total > 0 ? (
              medicalMeta.rows.map((row, idx) => (
                <tr key={row[0] || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  {row.slice(0, 6).map((col, colIdx) => (
                    <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                      {col}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-slate-300">
                  No medical history found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        meta={medicalMeta}
        onPageChange={setMedicalPage}
        onPageSizeChange={(n) => {
          setMedicalPageSize(n);
          setMedicalPage(1);
        }}
      />

      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Blood Group</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">B+</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Known Allergies</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Penicillin</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Chronic Conditions</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Hypertension (controlled)</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Regular Medications</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Amlodipine 5mg</div>
        </div>
      </div>
    </section>
    );
  };

  const renderPayrollView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <h2 className="mb-3 text-sm md:text-base font-semibold text-slate-100">Payroll Summary</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-3 rounded-lg border border-[#1a385f] bg-[#0a213b] p-3">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Base Wage</span>
              <span className="font-semibold text-slate-100">—</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">CBA Standard</span>
              <span className="text-slate-200">—</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Monthly Overtime (Avg)</span>
              <span className="text-slate-200">—</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Bank Account</span>
              <span className="text-slate-200">—</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Allotment</span>
              <span className="text-slate-200">—</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">P&I Contribution</span>
              <span className="text-slate-200">—</span>
            </div>
          </div>

          <div className="mt-5 rounded-md border border-[#1f4f3b] bg-[#0f3342] px-3 py-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Total Voyage Earnings</p>
            <p className="text-3xl font-extrabold text-emerald-300">—</p>
          </div>
        </div>

        <div className="lg:col-span-9 overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
          <table className="min-w-full text-xs">
            <thead className="bg-[#102f52] text-slate-300">
              <tr>
                <th className="px-3 py-2 text-left font-semibold">MONTH</th>
                <th className="px-3 py-2 text-left font-semibold">BASE</th>
                <th className="px-3 py-2 text-left font-semibold">OT</th>
                <th className="px-3 py-2 text-left font-semibold">BONUS</th>
                <th className="px-3 py-2 text-left font-semibold">ALLOTMENT SENT</th>
                <th className="px-3 py-2 text-left font-semibold">NET PAY</th>
                <th className="px-3 py-2 text-left font-semibold">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {liveLoading ? (
                <tr>
                  <td colSpan={7} className="px-3 py-6 text-slate-300">
                    Loading payroll…
                  </td>
                </tr>
              ) : getPagedRows(payrollRowsLive, payrollPage, payrollPageSize).total > 0 ? (
                getPagedRows(payrollRowsLive, payrollPage, payrollPageSize).rows.map((row, idx) => (
                  <tr key={row[0] || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                    {row.slice(0, 7).map((col, colIdx) => (
                      <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                        {col}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-3 py-6 text-slate-300">
                    No payroll data found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <TablePagination
            meta={getPagedRows(payrollRowsLive, payrollPage, payrollPageSize)}
            onPageChange={setPayrollPage}
            onPageSizeChange={(n) => {
              setPayrollPageSize(n);
              setPayrollPage(1);
            }}
          />
        </div>
      </div>
    </section>
  );

  const renderContractsView = () => {
    const contractsMeta = getPagedRows(contractsRowsLive, payrollPage, payrollPageSize);
    return (
      <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
        <h2 className="mb-3 text-sm md:text-base font-semibold text-slate-100">Contracts (View)</h2>
        <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
          <table className="min-w-full text-xs">
            <thead className="bg-[#102f52] text-slate-300">
              <tr>
                <th className="px-3 py-2 text-left font-semibold">CONTRACT ID</th>
                <th className="px-3 py-2 text-left font-semibold">VESSEL</th>
                <th className="px-3 py-2 text-left font-semibold">DURATION</th>
                <th className="px-3 py-2 text-left font-semibold">START</th>
                <th className="px-3 py-2 text-left font-semibold">END</th>
                <th className="px-3 py-2 text-left font-semibold">WAGE</th>
                <th className="px-3 py-2 text-left font-semibold">TYPE</th>
                <th className="px-3 py-2 text-left font-semibold">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {liveLoading ? (
                <tr>
                  <td colSpan={8} className="px-3 py-6 text-slate-300">Loading contracts…</td>
                </tr>
              ) : contractsMeta.total > 0 ? (
                contractsMeta.rows.map((row, idx) => (
                  <tr key={`${row[0] || 'contract'}-${idx}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                    {row.slice(0, 8).map((col, colIdx) => (
                      <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">{col}</td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-3 py-6 text-slate-300">No contracts found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    );
  };

  const renderAppraisalsView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <h2 className="mb-3 text-sm md:text-base font-semibold text-slate-100">Appraisals (View)</h2>
      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">PERIOD</th>
              <th className="px-3 py-2 text-left font-semibold">VESSEL</th>
              <th className="px-3 py-2 text-left font-semibold">APPRAISER</th>
              <th className="px-3 py-2 text-left font-semibold">TECHNICAL</th>
              <th className="px-3 py-2 text-left font-semibold">LEADERSHIP</th>
              <th className="px-3 py-2 text-left font-semibold">SAFETY</th>
              <th className="px-3 py-2 text-left font-semibold">OVERALL</th>
              <th className="px-3 py-2 text-left font-semibold">RECOMMENDATION</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-slate-300">Loading appraisals…</td>
              </tr>
            ) : appraisalRowsLive.length > 0 ? (
              appraisalRowsLive.map((row, idx) => (
                <tr key={`${row[0] || 'appraisal'}-${idx}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  {row.slice(0, 8).map((col, colIdx) => (
                    <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">{col}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-slate-300">No appraisals found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderNotesView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <h2 className="mb-3 text-sm md:text-base font-semibold text-slate-100">Notes (View)</h2>
      <div className="overflow-hidden rounded-lg border border-[#1a385f] bg-[#0a213b]">
        {liveLoading ? (
          <div className="px-4 py-6 text-sm text-slate-300">Loading notes…</div>
        ) : notesRowsLive.length > 0 ? (
          notesRowsLive.map((note, idx) => (
            <div key={note.key} className={`border-b border-[#153357] px-4 py-3 ${idx % 2 === 1 ? 'bg-[#113153]' : ''}`}>
              <p className="text-xs leading-relaxed text-slate-100">{note.text || '—'}</p>
              <p className="mt-1 text-[11px] text-slate-400">
                {note.createdBy || 'System'}{note.createdAt && note.createdAt !== '—' ? ` · ${note.createdAt}` : ''}
              </p>
            </div>
          ))
        ) : (
          <div className="px-4 py-6 text-sm text-slate-300">No notes found.</div>
        )}
      </div>
    </section>
  );

  const renderNextOfKinView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Next of Kin Details</h2>
        <button
          onClick={openNextOfKinEditor}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          {hasNextOfKinData ? <Edit3 className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {hasNextOfKinData ? 'Edit' : 'Add'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Name</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {normalizedNextOfKin.fullName || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Relationship</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {normalizedNextOfKin.relationship || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Mobile</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {normalizedNextOfKin.phone || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Email</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {normalizedNextOfKin.email || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Address</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {normalizedNextOfKin.address || '—'}
          </div>
        </div>
      </div>

      <div className="mt-3 max-w-sm">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Priority</p>
        <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
          {normalizedNextOfKin.emergencyPriority || '—'}
        </div>
      </div>
    </section>
  );

  const renderWelfareAiView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Welfare Score</p>
          <p className={`mt-1 text-5xl font-extrabold ${scoreTone(profileSummary?.welfareScore)}`}>
            {Number.isFinite(Number(profileSummary?.welfareScore)) ? Math.round(Number(profileSummary?.welfareScore)) : '—'}
          </p>
          <div className="mt-3 h-2 rounded-full bg-[#17385e]">
            <div
              className="h-2 rounded-full bg-amber-400"
              style={{ width: `${Math.max(0, Math.min(100, Number(profileSummary?.welfareScore || 0)))}%` }}
            />
          </div>
        </div>
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Fatigue Risk</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">{profileSummary?.fatigueRisk || '—'}</p>
        </div>
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Days Onboard</p>
          <p className={`mt-1 text-5xl font-extrabold ${ruleFlags?.daysOnboardExceeded ? 'text-rose-300' : 'text-emerald-300'}`}>
            {Number.isFinite(Number(ruleFlags?.daysOnboard)) ? Number(ruleFlags.daysOnboard) : '—'}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#1f446a] bg-[#0a213b] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">AI Analysis</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">
          {ruleFlags?.daysOnboardExceeded
            ? `Days onboard (${ruleFlags.daysOnboard || '—'}) has crossed contract duration (${ruleFlags.contractDurationDays || '—'} days).`
            : `Crew welfare is tracked from assignment duration and compliance signals. Current welfare score is ${Number.isFinite(Number(profileSummary?.welfareScore)) ? Math.round(Number(profileSummary?.welfareScore)) : 'N/A'}.`}{' '}
          {ruleFlags?.signOffDueCritical
            ? `Sign-off is due in ${typeof ruleFlags?.signOffDaysLeft === 'number' ? ruleFlags.signOffDaysLeft : 'few'} days. Plan relief urgently.`
            : 'No immediate sign-off red-flag detected.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500">
            Log Welfare Call
          </button>
          <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs text-slate-200 hover:bg-[#12345c]">
            Plan Early Relief
          </button>
        </div>
      </div>
    </section>
  );

  const renderDocumentsView = () => {
    const docsMeta = getPagedRows(crewDocumentsRowsLive, documentsPage, documentsPageSize);
    return (
      <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex flex-col md:flex-row md:items-center gap-2">
        <div className="flex-1">
          <input
            placeholder="Search documents..."
            className="w-full rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none focus:border-cyan-400"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={openIdentificationUploadModal}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold hover:bg-cyan-500"
          >
            <Plus className="h-3.5 w-3.5" /> Upload
          </button>
          <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs text-slate-200 hover:bg-[#12345c]">
            <ScanSearch className="h-3.5 w-3.5" /> AI Scan Doc
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">DOCUMENT</th>
              <th className="px-3 py-2 text-left font-semibold">TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">UPLOADED</th>
              <th className="px-3 py-2 text-left font-semibold">VERIFIED</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
              <th className="px-3 py-2 text-left font-semibold">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-slate-300">
                  Loading documents…
                </td>
              </tr>
            ) : docsMeta.total > 0 ? (
              docsMeta.rows.map((row, idx) => (
                <tr key={row[0] || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  {row.slice(0, 5).map((col, colIdx) => {
                    if (colIdx === 3) {
                      const statusLower = String(col || '').toLowerCase();
                      const tone =
                        statusLower.includes('expired')
                          ? 'bg-rose-500/20 text-rose-200 border-rose-400/40'
                          : statusLower.includes('expiring')
                            ? 'bg-amber-500/20 text-amber-200 border-amber-400/40'
                            : statusLower.includes('valid')
                              ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                              : 'bg-slate-500/20 text-slate-200 border-slate-400/40';
                      return (
                        <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                          <span className={`rounded-full border px-2 py-0.5 text-[11px] ${tone}`}>{col || 'Pending'}</span>
                        </td>
                      );
                    }
                    return (
                      <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                        {col}
                      </td>
                    );
                  })}
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openIdentificationDocument(row[5])}
                        disabled={!row[5]}
                        className="rounded-md border border-[#2a4b72] bg-[#133458] p-1.5 text-slate-200 hover:bg-[#1b436e] disabled:opacity-60"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => openIdentificationDocument(row[5])}
                        disabled={!row[5]}
                        className="rounded-md border border-[#2a4b72] bg-[#133458] p-1.5 text-slate-200 hover:bg-[#1b436e] disabled:opacity-60"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-slate-300">
                  No documents uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        meta={docsMeta}
        onPageChange={setDocumentsPage}
        onPageSizeChange={(n) => {
          setDocumentsPageSize(n);
          setDocumentsPage(1);
        }}
      />
    </section>
    );
  };

  const renderTravelHistoryView = () => {
    const travelMeta = getPagedRows(travelRowsLive, travelPage, travelPageSize);
    const visasMeta = getPagedRows(activeVisasLive, visasPage, visasPageSize);
    return (
      <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Travel History &amp; Visa Records</h2>
        <button
          onClick={openAddTravelModal}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Entry
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">DATE</th>
              <th className="px-3 py-2 text-left font-semibold">FROM</th>
              <th className="px-3 py-2 text-left font-semibold">TO</th>
              <th className="px-3 py-2 text-left font-semibold">PURPOSE</th>
              <th className="px-3 py-2 text-left font-semibold">VISA TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">CARRIER / FLIGHT</th>
              <th className="px-3 py-2 text-left font-semibold">COST (USD)</th>
              <th className="px-3 py-2 text-left font-semibold">PAID BY</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={9} className="px-3 py-6 text-slate-300">
                  Loading travel history…
                </td>
              </tr>
            ) : travelMeta.total > 0 ? (
              travelMeta.rows.map((row, idx) => (
                <tr key={`${row[0] || 'row'}-${idx}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  {row.slice(0, 9).map((col, colIdx) => (
                    <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                      {col}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="px-3 py-6 text-slate-300">
                  No travel records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        meta={travelMeta}
        onPageChange={setTravelPage}
        onPageSizeChange={(n) => {
          setTravelPageSize(n);
          setTravelPage(1);
        }}
      />

      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#225066] bg-[#0f3142] px-3 py-2">
          <p className="text-3xl font-extrabold text-cyan-300">{travelStats.countriesVisited}</p>
          <p className="text-[11px] text-slate-400">Countries Visited</p>
        </div>
        <div className="rounded-xl border border-[#1c5d66] bg-[#0f3342] px-3 py-2">
          <p className="text-3xl font-extrabold text-emerald-300">{travelStats.totalFlights}</p>
          <p className="text-[11px] text-slate-400">Total Flights</p>
        </div>
        <div className="rounded-xl border border-[#5f4c1f] bg-[#3a3015] px-3 py-2">
          <p className="text-3xl font-extrabold text-amber-300">
            ${Number(travelStats.totalTravelCost || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400">Total Travel Cost</p>
        </div>
      </div>

      <h3 className="mt-4 mb-2 text-sm font-semibold text-slate-100">Active Visas</h3>
      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">VISA TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">COUNTRY</th>
              <th className="px-3 py-2 text-left font-semibold">VISA NO.</th>
              <th className="px-3 py-2 text-left font-semibold">ISSUE DATE</th>
              <th className="px-3 py-2 text-left font-semibold">EXPIRY DATE</th>
              <th className="px-3 py-2 text-left font-semibold">ENTRIES</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-slate-300">
                  Loading visas…
                </td>
              </tr>
            ) : visasMeta.total > 0 ? (
              visasMeta.rows.map((row, idx) => (
                <tr key={`${row[2] || 'visa'}-${idx}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  {row.slice(0, 7).map((col, colIdx) => (
                    <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                      {col}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-slate-300">
                  No active visas found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        meta={visasMeta}
        onPageChange={setVisasPage}
        onPageSizeChange={(n) => {
          setVisasPageSize(n);
          setVisasPage(1);
        }}
      />
    </section>
    );
  };

  const renderPersonalInfoView = () => (
    <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <article className="xl:col-span-7 rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm md:text-base font-semibold">Personal Details</h2>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-700/90 px-2.5 py-1 text-xs font-semibold hover:bg-cyan-600"
          >
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {detailFields.map(([label, value]) => (
            <div key={label}>
              <p className="text-[11px] uppercase tracking-wide text-slate-400 mb-1">{label}</p>
              <div className="rounded-lg border border-[#22446c] bg-[#0b2240] px-3 py-2 text-sm text-slate-100">
                {value}
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="xl:col-span-5 space-y-4">
        <div className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm md:text-base font-semibold">Identification Documents</h2>
            <button
              type="button"
              onClick={openIdentificationUploadModal}
              disabled={!manualCrew?.id}
              title={!manualCrew?.id ? 'Only available for manually added crew profiles' : 'Add document scans'}
              className="inline-flex items-center gap-1 rounded-lg bg-cyan-700/90 px-2.5 py-1 text-xs font-semibold hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
          <div className="overflow-x-auto rounded-lg border border-[#24466d]">
            <table className="min-w-full text-xs">
              <thead className="bg-[#102f52] text-slate-300">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold">Document</th>
                  <th className="px-3 py-2 text-left font-semibold">Number</th>
                  <th className="px-3 py-2 text-left font-semibold">Expiry</th>
                  <th className="px-3 py-2 text-left font-semibold">Status</th>
                  <th className="px-3 py-2 text-right font-semibold">View</th>
                </tr>
              </thead>
              <tbody>
                {liveLoading && !manualCrew ? (
                  <tr className="border-t border-[#1d3d62]">
                    <td className="px-3 py-3 text-slate-300" colSpan={5}>
                      Loading documents…
                    </td>
                  </tr>
                ) : getPagedRows(identificationRows, identificationPage, identificationPageSize).total > 0 ? (
                  getPagedRows(identificationRows, identificationPage, identificationPageSize).rows.map((row) => (
                    <tr key={row.key} className="border-t border-[#1d3d62]">
                      <td className="px-3 py-2 text-slate-200">{row.label}</td>
                      <td className="px-3 py-2 text-slate-300">{row.number}</td>
                      <td className="px-3 py-2 text-slate-300">{row.expiry}</td>
                      <td className="px-3 py-2">
                        {row.status === 'missing' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 text-rose-200 px-2 py-0.5">
                            <XCircle className="h-3 w-3" /> Missing
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${row.validity?.tone === 'emerald'
                                ? 'bg-emerald-500/20 text-emerald-200'
                                : row.validity?.tone === 'rose'
                                  ? 'bg-rose-500/20 text-rose-200'
                                  : row.validity?.tone === 'amber'
                                    ? 'bg-amber-500/20 text-amber-200'
                                    : 'bg-slate-500/20 text-slate-300'
                              }`}
                          >
                            {row.validity?.key === 'expired' || row.validity?.key === 'valid' ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <AlertTriangle className="h-3 w-3" />
                            )}
                            {row.validity?.label || '—'}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-right">
                        <button
                          type="button"
                          disabled={!row.viewUrl}
                          onClick={() => openIdentificationDocument(row.viewUrl)}
                          className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/50 bg-cyan-500/10 px-2 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-cyan-500/10"
                        >
                          <Eye className="h-3.5 w-3.5" /> View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="border-t border-[#1d3d62]">
                    <td className="px-3 py-3 text-slate-300" colSpan={5}>
                      No documents found for this crew.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <TablePagination
            meta={getPagedRows(identificationRows, identificationPage, identificationPageSize)}
            onPageChange={setIdentificationPage}
            onPageSizeChange={(n) => {
              setIdentificationPageSize(n);
              setIdentificationPage(1);
            }}
          />
        </div>

        <div className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5">
          <h2 className="mb-3 text-sm md:text-base font-semibold">Current Assignment</h2>
          <div className="space-y-2 text-sm">
            <p className="flex justify-between text-slate-300">
              <span>Vessel</span>{' '}
              <span className="font-semibold text-slate-100">{assignmentView?.vessel || '—'}</span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Rank</span>{' '}
              <span className="font-semibold text-slate-100">{assignmentView?.rank || '—'}</span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Sign-On Date</span>{' '}
              <span className="font-semibold text-slate-100">{assignmentView?.signOn || '—'}</span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Contract Duration</span>{' '}
              <span className="font-semibold text-slate-100">{assignmentView?.contractDuration || '—'}</span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Days Onboard</span>{' '}
              <span className={`font-semibold ${ruleFlags?.daysOnboardExceeded ? 'text-rose-300' : 'text-amber-300'}`}>
                {assignmentView?.daysOnboard || '—'}
              </span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Sign-Off Due</span>{' '}
              <span className={`font-semibold ${ruleFlags?.signOffDueCritical ? 'text-rose-300' : 'text-slate-100'}`}>
                {assignmentView?.signOffDue || '—'}
              </span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Relief Crew</span>{' '}
              <span className="font-semibold text-emerald-300">{assignmentView?.reliefCrew || '—'}</span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Wage Rate</span>{' '}
              <span className="font-semibold text-slate-100">{assignmentView?.wageRate || '—'}</span>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
            <span className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2 py-1 text-cyan-200 inline-flex items-center justify-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" /> {assignmentView?.statusLabel || '—'}
            </span>
            <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-emerald-200 inline-flex items-center justify-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> {Number.isFinite(Number(profileSummary?.compliancePercent)) ? `${Math.round(Number(profileSummary?.compliancePercent))}% compliant` : 'Compliant'}
            </span>
            <span className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-2 py-1 text-indigo-200 inline-flex items-center justify-center gap-1">
              <FileBadge2 className="h-3.5 w-3.5" /> Audited
            </span>
          </div>
        </div>
      </article>
    </section>
  );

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
      className="bg-[#071a2f]"
      showStaffVesselPicker={false}
    >
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          .modal-overlay {
            position: fixed;
            inset: 0;
            z-index: 5000;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background: rgba(3,16,31,0.82);
            backdrop-filter: blur(3px);
            padding: 10px;
          }
          @media (min-width: 1024px) {
            .modal-overlay {
              left: ${sidebarOpen ? 256 : 64}px;
              width: calc(100% - ${sidebarOpen ? 256 : 64}px);
            }
          }
          .modal-shell {
            width: 100%;
            max-height: 82vh;
            overflow: hidden;
            border-radius: 16px;
            box-shadow: 0 30px 80px -20px rgba(15,23,42,0.55);
          }
          @media (max-width: 640px) {
            .modal-shell { max-height: 90vh; }
          }
          .modal-body-scroll {
            flex: 1;
            overflow-y: auto;
          }
          .modal-compact input,
          .modal-compact select,
          .modal-compact textarea {
            font-size: 13px;
          }
          .print-sheet { display: none; }
          @media print {
            @page {
              size: A4;
              margin: 12mm;
            }
            body {
              background: #fff !important;
            }
            .screen-only {
              display: none !important;
            }
            .print-sheet {
              display: block !important;
              color: #0f172a;
              font-family: Arial, Helvetica, sans-serif;
              font-size: 12px;
              line-height: 1.35;
            }
            .print-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              border-bottom: 2px solid #0f2f55;
              padding-bottom: 10px;
              margin-bottom: 12px;
            }
            .print-logo {
              height: 44px;
              width: auto;
              object-fit: contain;
            }
            .print-title {
              margin: 0;
              color: #0f2f55;
              font-size: 20px;
              font-weight: 700;
            }
            .print-subtitle {
              margin: 2px 0 0;
              color: #334155;
              font-size: 12px;
            }
            .print-meta {
              text-align: right;
              color: #334155;
              font-size: 11px;
            }
            .print-section {
              margin-top: 12px;
              page-break-inside: avoid;
            }
            .print-section h3 {
              margin: 0 0 6px;
              font-size: 13px;
              color: #0f2f55;
              border-bottom: 1px solid #cbd5e1;
              padding-bottom: 4px;
            }
            .print-grid {
              display: grid;
              grid-template-columns: repeat(3, minmax(0, 1fr));
              gap: 6px 10px;
            }
            .print-item {
              border: 1px solid #dbe3ee;
              border-radius: 6px;
              padding: 6px 8px;
            }
            .print-label {
              color: #475569;
              font-size: 10px;
              text-transform: uppercase;
              letter-spacing: 0.04em;
              margin-bottom: 2px;
            }
            .print-value {
              color: #0f172a;
              font-size: 12px;
              font-weight: 600;
              word-break: break-word;
            }
            .print-table {
              width: 100%;
              border-collapse: collapse;
            }
            .print-table th,
            .print-table td {
              border: 1px solid #d4deea;
              padding: 6px 7px;
              text-align: left;
              vertical-align: top;
            }
            .print-table th {
              background: #eff5fb;
              color: #0f2f55;
              font-size: 11px;
            }
            .print-link {
              color: #0f2f55;
              text-decoration: underline;
              word-break: break-all;
            }
          }
        `}
      </style>

      <div className="screen-only mx-auto max-w-[1500px] space-y-4 text-slate-100">
        <div className="flex items-center">
          <button
            onClick={handleBackNavigation}
            className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs font-semibold hover:bg-[#12345c]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
        </div>
        <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5 shadow-[0_20px_45px_rgba(3,10,20,0.45)]">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex gap-4">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-2xl md:text-3xl font-extrabold text-white">
                {getNameParts(profile.fullName).firstName?.[0] || 'C'}
                {getNameParts(profile.fullName).lastName?.[0] || 'P'}
              </div>
              <div className="space-y-2">
                <div>
                  <h1 className="text-xl md:text-2xl font-bold">{profile.fullName || 'Crew Profile'}</h1>
                  <p className="text-sm text-cyan-300 font-medium">
                    {profile.rankHeadline || '—'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {headerBadges.length > 0 ? (
                    headerBadges.map((b) => (
                      <span
                        key={b.key}
                        className={`rounded-full border px-2 py-1 ${b.tone}`}
                      >
                        {b.label}
                      </span>
                    ))
                  ) : (
                    <span className="rounded-full bg-slate-500/20 text-slate-200 border border-slate-400/30 px-2 py-1">
                      No assignment found
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {profile.dateOfBirth ? `DOB: ${formatDateLikeCard(profile.dateOfBirth).replaceAll(' - ', ' ')}` : 'DOB: —'}
                  {' | '}
                  {profile.nationality ? `Nationality: ${profile.nationality}` : 'Nationality: —'}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Contact: {profile.phone || '—'} | Email: {profile.email || '—'}
                  {assignmentView?.signOn && assignmentView.signOn !== '—' ? (
                    <>
                      {' | '}Sign-On: {assignmentView.signOn}
                    </>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row xl:flex-col gap-2 xl:min-w-[170px]">
              {statCards.map((card) => (
                <div key={card.label} className="rounded-xl border border-[#24466d] bg-[#0a213b] px-4 py-3">
                  <p className={`text-2xl font-bold ${card.tone}`}>{card.value}</p>
                  <p className="text-[11px] text-slate-400">{card.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 justify-end">
            <button
              type="button"
              onClick={handlePrintProfile}
              className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs hover:bg-[#12345c]"
            >
              <Printer className="h-3.5 w-3.5" /> Print
            </button>
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs hover:bg-[#12345c]"
            >
              <ClipboardList className="h-3.5 w-3.5" /> Export PDF
            </button>
            <button
              type="button"
              onClick={() => setIsEditModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
            >
              <Edit3 className="h-3.5 w-3.5" /> Edit Profile
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-[#1b3557] bg-[#0a213b] px-2 py-2">
          <div className="flex gap-1 overflow-x-auto scrollbar-thin">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold ${activeTab === tab
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-[#143255]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {activeTab === 'Certificates' && renderCertificatesView()}
        {activeTab === 'Sea Service' && renderSeaServiceView()}
        {activeTab === 'Contracts' && renderContractsView()}
        {activeTab === 'Training' && renderTrainingView()}
        {activeTab === 'Medical' && renderMedicalView()}
        {activeTab === 'Appraisals' && renderAppraisalsView()}
        {activeTab === 'Payroll' && renderPayrollView()}
        {activeTab === 'Welfare AI' && renderWelfareAiView()}
        {activeTab === 'Next of Kin' && renderNextOfKinView()}
        {activeTab === 'Documents' && renderDocumentsView()}
        {activeTab === 'Notes' && renderNotesView()}
        {activeTab === 'Travel History' && renderTravelHistoryView()}
        {activeTab !== 'Certificates' && activeTab !== 'Sea Service' && activeTab !== 'Contracts' && activeTab !== 'Training' && activeTab !== 'Medical' && activeTab !== 'Appraisals' && activeTab !== 'Payroll' && activeTab !== 'Welfare AI' && activeTab !== 'Next of Kin' && activeTab !== 'Documents' && activeTab !== 'Notes' && activeTab !== 'Travel History' && renderPersonalInfoView()}
      </div>

      <div ref={printSheetRef} className="print-sheet">
        <div className="print-header">
          <div>
            <img src="/logo_dex.png?v=2" alt="DexCentral Logo" className="print-logo" />
            <h1 className="print-title">Crew Profile Report</h1>
            <p className="print-subtitle">{profile.fullName || 'Crew Profile'}</p>
          </div>
          <div className="print-meta">
            <div><strong>Date:</strong> {new Date().toLocaleDateString()}</div>
            <div><strong>Generated:</strong> {new Date().toLocaleTimeString()}</div>
            <div><strong>Rank:</strong> {assignmentView?.rank || '—'}</div>
          </div>
        </div>

        <section className="print-section">
          <h3>Personal Information</h3>
          <div className="print-grid">
            {detailFields.map(([label, value]) => (
              <div key={`print-${label}`} className="print-item">
                <div className="print-label">{label}</div>
                <div className="print-value">{value || '—'}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="print-section">
          <h3>Current Assignment</h3>
          <div className="print-grid">
            {[
              ['Vessel', assignmentView?.vessel || '—'],
              ['Rank', assignmentView?.rank || '—'],
              ['Sign-On Date', assignmentView?.signOn || '—'],
              ['Contract Duration', assignmentView?.contractDuration || '—'],
              ['Days Onboard', assignmentView?.daysOnboard || '—'],
              ['Sign-Off Due', assignmentView?.signOffDue || '—'],
              ['Relief Crew', assignmentView?.reliefCrew || '—'],
              ['Wage Rate', assignmentView?.wageRate || '—'],
              ['Status', assignmentView?.statusLabel || '—']
            ].map(([label, value]) => (
              <div key={`assign-${label}`} className="print-item">
                <div className="print-label">{label}</div>
                <div className="print-value">{value || '—'}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="print-section">
          <h3>Identification Documents</h3>
          <table className="print-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Number</th>
                <th>Expiry</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {identificationRows.length > 0 ? (
                identificationRows.map((row) => (
                  <tr key={`pid-${row.key}`}>
                    <td>{row.label || '—'}</td>
                    <td>{row.number || '—'}</td>
                    <td>{row.expiry || '—'}</td>
                    <td>{row.validity?.label || 'Pending'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No identification documents found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        <section className="print-section">
          <h3>Certificates</h3>
          <table className="print-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Number</th>
                <th>Expiry</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {certificateRows.length > 0 ? (
                certificateRows.map((item) => (
                  <tr key={`pc-${item.name}`}>
                    <td>{item.name || '—'}</td>
                    <td>{item.number || '—'}</td>
                    <td>{item.expiry || '—'}</td>
                    <td>{item.statusText || item.status || '—'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No certificate records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        <section className="print-section">
          <h3>Uploaded Document Links</h3>
          <table className="print-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Open File</th>
              </tr>
            </thead>
            <tbody>
              {identificationRows.filter((row) => row.viewUrl).length > 0 ? (
                identificationRows
                  .filter((row) => row.viewUrl)
                  .map((row) => (
                    <tr key={`plink-${row.key}`}>
                      <td>{`${row.label || 'Document'} (${row.number || 'No number'})`}</td>
                      <td>
                        <a className="print-link" href={row.viewUrl} target="_blank" rel="noreferrer">
                          {row.viewUrl}
                        </a>
                      </td>
                    </tr>
                  ))
              ) : (
                <tr>
                  <td colSpan={2}>No uploaded document links available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>

      {isExportPreviewOpen && (
        <div className="modal-overlay">
          <div className="modal-shell flex w-full max-w-4xl flex-col border border-[#2d527d] bg-[#0a213b]">
            <div className="flex items-center justify-between border-b border-[#24466d] px-4 py-3">
              <div>
                <h3 className="text-base font-semibold text-white">PDF Preview</h3>
                <p className="text-xs text-slate-300">Same style as print report</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadFromPreview}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-100 hover:bg-[#12345c]"
                >
                  <Download className="h-3.5 w-3.5" /> Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => setIsExportPreviewOpen(false)}
                  className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-500"
                >
                  <X className="h-3.5 w-3.5" /> Close
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-slate-200 p-2 md:p-3">
              <iframe
                ref={exportPreviewFrameRef}
                title="Export PDF Preview"
                srcDoc={exportPreviewHtml}
                className="h-full w-full rounded-lg border border-slate-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-slate-200 bg-white p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#113252] inline-flex items-center gap-2">
                <Edit3 className="h-7 w-7 text-sky-600" />
                Edit Crew Profile
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="no-scrollbar modal-body-scroll grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold text-slate-700">
                FULL NAME
                <input
                  value={editForm.fullName}
                  onChange={(e) => handleEditFormChange('fullName', e.target.value)}
                  placeholder={placeholderProfile.fullName}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                NATIONALITY
                <input
                  value={editForm.nationality}
                  onChange={(e) => handleEditFormChange('nationality', e.target.value)}
                  placeholder={placeholderProfile.nationality}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                PASSPORT NO.
                <input
                  value={editForm.passportNo}
                  onChange={(e) => handleEditFormChange('passportNo', e.target.value)}
                  placeholder={placeholderProfile.passportNo}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-700">
                RANK
                <select
                  value={editForm.rank}
                  onChange={(e) => handleEditFormChange('rank', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="">{placeholderProfile.rank}</option>
                  <option>Master</option>
                  <option>Chief Officer</option>
                  <option>Second Officer</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                DATE OF BIRTH
                <input
                  type="date"
                  value={editForm.dateOfBirth}
                  onChange={(e) => handleEditFormChange('dateOfBirth', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                SEAMAN BOOK NO.
                <input
                  value={editForm.seamanBookNo}
                  onChange={(e) => handleEditFormChange('seamanBookNo', e.target.value)}
                  placeholder={placeholderProfile.seamanBookNo}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-700">
                PHONE
                <input
                  value={editForm.phone}
                  onChange={(e) => handleEditFormChange('phone', e.target.value)}
                  placeholder={placeholderProfile.phone}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                BLOOD GROUP
                <select
                  value={editForm.bloodGroup}
                  onChange={(e) => handleEditFormChange('bloodGroup', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="">{placeholderProfile.bloodGroup}</option>
                  <option>O+</option>
                  <option>A+</option>
                  <option>B+</option>
                  <option>AB+</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                HOME ADDRESS
                <textarea
                  value={editForm.homeAddress}
                  onChange={(e) => handleEditFormChange('homeAddress', e.target.value)}
                  placeholder={placeholderProfile.homeAddress}
                  rows={2}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-700">
                EMAIL
                <input
                  value={editForm.email}
                  onChange={(e) => handleEditFormChange('email', e.target.value)}
                  placeholder={placeholderProfile.email}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                IMO NUMBER
                <input
                  value={editForm.imoNumber}
                  onChange={(e) => handleEditFormChange('imoNumber', e.target.value)}
                  placeholder={placeholderProfile.imoNumber}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                disabled={liveLoading}
                className="rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-500"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddCertificateModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-slate-200 bg-white p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-xl font-bold text-[#113252] inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-sky-600" />
                Add Certificate
              </h3>
              <button
                onClick={() => setIsAddCertificateModalOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {certificateModalError ? (
              <div className="mb-3 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {certificateModalError}
              </div>
            ) : null}
            {isStaffWithAssignedVessels ? (
              <div className="mb-3 rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 text-sm text-sky-800">
                Assigned vessel{assignedVesselNames.length === 1 ? '' : 's'}: {assignedVesselNames.join(', ') || 'Not assigned'}
              </div>
            ) : null}
            {certificateModalWarning ? (
              <div className={`mb-3 rounded-lg border px-3 py-2 text-sm ${certificateModalWarning.toLowerCase().includes('already expired')
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-amber-300 bg-amber-50 text-amber-700'
                }`}>
                {certificateModalWarning}
              </div>
            ) : null}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-700">
                {isStaffWithAssignedVessels ? 'PROFILE NAME *' : 'CERTIFICATE FOR *'}
                {isStaffWithAssignedVessels ? (
                  <input
                    value={currentCertificateCrewName || 'N/A'}
                    readOnly
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none"
                  />
                ) : (
                  <select
                    value={certificateForm.certificateFor}
                    onChange={(e) => handleCertificateFormChange('certificateFor', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                  >
                    <option value="Crew Member">Crew Member</option>
                    <option value="Vessel">Vessel</option>
                  </select>
                )}
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                CREW MEMBER / VESSEL *
                <select
                  value={certificateForm.crewMemberOrVessel}
                  onChange={(e) => handleCertificateFormChange('crewMemberOrVessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="" disabled>Select one</option>
                  {(isStaffWithAssignedVessels ? assignedVesselNames : certificateTargetOptions).map((name) => (
                    <option key={`cert-target-${name}`} value={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                ISSUING AUTHORITY *
                <input
                  value={certificateForm.issuingAuthority}
                  onChange={(e) => handleCertificateFormChange('issuingAuthority', e.target.value)}
                  placeholder="e.g. DG Shipping India, MARINA"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-700">
                CERTIFICATE TYPE *
                <select
                  value={certificateForm.certificateType}
                  onChange={(e) => handleCertificateFormChange('certificateType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  {CERTIFICATE_MODAL_TYPES.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                CERTIFICATE NUMBER *
                <input
                  value={certificateForm.certificateNumber}
                  onChange={(e) => handleCertificateFormChange('certificateNumber', e.target.value)}
                  placeholder="Document number"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                COUNTRY OF ISSUE
                <select
                  value={certificateForm.countryOfIssue}
                  onChange={(e) => handleCertificateFormChange('countryOfIssue', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>India</option>
                  <option>UAE</option>
                  <option>Singapore</option>
                  <option>Qatar</option>
                  <option>Saudi Arabia</option>
                  <option>United Kingdom</option>
                </select>
              </label>

              <label className="text-[11px] font-semibold text-slate-700">
                ISSUE DATE *
                <input
                  type="date"
                  value={certificateForm.issueDate}
                  onChange={(e) => handleCertificateFormChange('issueDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700">
                STCW REGULATION
                <select
                  value={certificateForm.stcwRegulation}
                  onChange={(e) => handleCertificateFormChange('stcwRegulation', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  {STCW_REGULATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
              <div className="flex flex-col justify-end gap-2 pb-1 text-[11px] font-semibold text-slate-700">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={certificateForm.autoAlert}
                    onChange={(e) => handleCertificateFormChange('autoAlert', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600"
                  />
                  AUTO-ALERT 90 DAYS BEFORE EXPIRY
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={certificateForm.aiVerify}
                    onChange={(e) => handleCertificateFormChange('aiVerify', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600"
                  />
                  AI-VERIFY DOCUMENT AUTHENTICITY
                </label>
              </div>

              <label className="text-[11px] font-semibold text-slate-700">
                EXPIRY DATE *
                <input
                  type="date"
                  value={certificateForm.expiryDate}
                  onChange={(e) => handleCertificateFormChange('expiryDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700 md:col-span-2">
                UPLOAD SCAN *
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setCertificateScanFile(e.target.files?.[0] || null)}
                  className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-900 file:mr-3 file:rounded-md file:border-0 file:bg-slate-200 file:px-3 file:py-1.5 file:text-slate-700"
                />
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddCertificateModalOpen(false)}
                className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={saveCertificate}
                disabled={certificateSaving || isCrewReadOnlyUser}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {certificateSaving ? 'Saving...' : 'Save Certificate'}
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedCertificateDetail && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-2xl font-bold text-[#113252] inline-flex items-center gap-2">
                <Eye className="h-6 w-6 text-sky-600" />
                Certificate Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedCertificateDetail(null)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 text-sm text-slate-700 md:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Certificate Type:</span> {selectedCertificateDetail.name || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Certificate For:</span> {selectedCertificateDetail.certificateFor || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Crew Member / Vessel:</span> {selectedCertificateDetail.targetName || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Certificate Number:</span> {selectedCertificateDetail.number || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Issuing Authority:</span> {selectedCertificateDetail.issuedBy || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Country Of Issue:</span> {selectedCertificateDetail.countryOfIssue || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Issue Date:</span> {selectedCertificateDetail.issueDate || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Expiry Date:</span> {selectedCertificateDetail.expiry || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">STCW Regulation:</span> {selectedCertificateDetail.stcwRegulation || 'N/A'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Status:</span> {selectedCertificateDetail.statusText || '—'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">Auto Alert:</span> {selectedCertificateDetail.autoAlert ? 'Enabled' : 'Disabled'}</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><span className="font-semibold">AI Verify Requested:</span> {selectedCertificateDetail.aiVerifyRequested ? 'Yes' : 'No'}</div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              {selectedCertificateDetail.scanUrl ? (
                <a
                  href={selectedCertificateDetail.scanUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
                >
                  <Download className="h-3.5 w-3.5" /> View Scan
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setSelectedCertificateDetail(null)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {scheduleRenewalItem && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-xl flex-col border border-[#1a426f] bg-[#081a30] p-4">
            <div className="mb-3 flex items-center justify-between border-b border-[#1a426f] pb-2">
              <h3 className="text-xl font-bold text-slate-100">Schedule Renewal</h3>
              <button
                type="button"
                onClick={() => setScheduleRenewalItem(null)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-slate-200">
              {scheduleRenewalItem.name} is {scheduleRenewalItem.statusText?.toLowerCase() || 'expiring'}.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Open training scheduler to plan renewal course.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setScheduleRenewalItem(null)}
                className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-200 hover:bg-[#12345c]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setScheduleRenewalItem(null);
                  setTrainingForm((prev) => ({ ...prev, courseName: `${scheduleRenewalItem.name} Renewal` }));
                  setIsAddTrainingModalOpen(true);
                }}
                className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-500"
              >
                Schedule Course
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedTrainingDetail && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-[#1a426f] pb-2">
              <h3 className="text-xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Eye className="h-5 w-5 text-cyan-300" />
                Training Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedTrainingDetail(null)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 text-sm text-slate-200 md:grid-cols-2">
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Course:</span> {selectedTrainingDetail.courseName}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Training Type:</span> {selectedTrainingDetail.trainingType}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Provider:</span> {selectedTrainingDetail.providerInstitute}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Certificate No:</span> {selectedTrainingDetail.certificateNumber}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Start Date:</span> {selectedTrainingDetail.startDate}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">End Date:</span> {selectedTrainingDetail.endDate}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Certificate Expiry:</span> {selectedTrainingDetail.validUntil}</div>
              <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2"><span className="font-semibold">Result/Status:</span> {selectedTrainingDetail.result}</div>
            </div>
            <div className="mt-4 flex justify-end">
              {selectedTrainingDetail.documentUrl ? (
                <a
                  href={selectedTrainingDetail.documentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mr-2 inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-[#12345c]"
                >
                  <Download className="h-4 w-4" /> View Certificate
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setSelectedTrainingDetail(null)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddTrainingModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-[#1a426f] bg-[#081a30] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-cyan-400" />
                Add Training Record
              </h3>
              <button
                onClick={() => setIsAddTrainingModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="no-scrollbar modal-body-scroll grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold text-slate-200">
                CREW MEMBER *
                <input
                  value={trainingForm.crewMember || currentCertificateCrewName || 'N/A'}
                  readOnly
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                COURSE NAME *
                <input
                  value={trainingForm.courseName}
                  onChange={(e) => handleTrainingFormChange('courseName', e.target.value)}
                  placeholder="e.g. Advanced Fire Fighting"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                START DATE
                <input
                  type="date"
                  value={trainingForm.startDate}
                  onChange={(e) => handleTrainingFormChange('startDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                TRAINING TYPE *
                <select
                  value={trainingForm.trainingType}
                  onChange={(e) => handleTrainingFormChange('trainingType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>STCW Mandatory</option>
                  <option>Refresher</option>
                  <option>Advanced Course</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                PROVIDER / INSTITUTE
                <input
                  value={trainingForm.providerInstitute}
                  onChange={(e) => handleTrainingFormChange('providerInstitute', e.target.value)}
                  placeholder="Training center name"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                END DATE
                <input
                  type="date"
                  value={trainingForm.endDate}
                  onChange={(e) => handleTrainingFormChange('endDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                CERTIFICATE NUMBER
                <input
                  value={trainingForm.certificateNumber}
                  onChange={(e) => handleTrainingFormChange('certificateNumber', e.target.value)}
                  placeholder="Certificate No."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                RESULT
                <select
                  value={trainingForm.result}
                  onChange={(e) => handleTrainingFormChange('result', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Pass</option>
                  <option>Merit</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                CERTIFICATE EXPIRY
                <input
                  type="date"
                  value={trainingForm.certificateExpiry}
                  onChange={(e) => handleTrainingFormChange('certificateExpiry', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200 md:col-span-2">
                UPLOAD CERTIFICATE
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setTrainingCertificateFile(e.target.files?.[0] || null)}
                  className="mt-1 block w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 file:mr-3 file:rounded-md file:border-0 file:bg-[#274f79] file:px-3 file:py-1.5 file:text-slate-100"
                />
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddTrainingModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveTraining}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
              >
                Save Training
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddMedicalEntryModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-[#1a426f] bg-[#081a30] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-rose-400" />
                New Medical Entry
              </h3>
              <button
                onClick={() => setIsAddMedicalEntryModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="no-scrollbar modal-body-scroll grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold text-slate-200">
                VESSEL *
                <select
                  value={medicalForm.vessel}
                  onChange={(e) => handleMedicalFormChange('vessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>MV Atlantic Pioneer</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                DATE & TIME *
                <input
                  type="datetime-local"
                  value={medicalForm.dateTime}
                  onChange={(e) => handleMedicalFormChange('dateTime', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                COMPLAINT / SYMPTOMS *
                <textarea
                  rows={2}
                  value={medicalForm.complaint}
                  onChange={(e) => handleMedicalFormChange('complaint', e.target.value)}
                  placeholder="Describe the complaint or symptoms..."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                CREW MEMBER *
                <select
                  value={medicalForm.crewMember}
                  onChange={(e) => handleMedicalFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="">Select crew...</option>
                  <option>Anand Kumar Sharma</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                CATEGORY *
                <select
                  value={medicalForm.category}
                  onChange={(e) => handleMedicalFormChange('category', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Injury</option>
                  <option>Illness</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                DIAGNOSIS
                <input
                  value={medicalForm.diagnosis}
                  onChange={(e) => handleMedicalFormChange('diagnosis', e.target.value)}
                  placeholder="Diagnosis or preliminary assessment"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                TREATMENT GIVEN *
                <textarea
                  rows={2}
                  value={medicalForm.treatmentGiven}
                  onChange={(e) => handleMedicalFormChange('treatmentGiven', e.target.value)}
                  placeholder="Treatment administered, medications, dosage..."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                MEDICATIONS ADMINISTERED
                <input
                  value={medicalForm.medicationsAdministered}
                  onChange={(e) => handleMedicalFormChange('medicationsAdministered', e.target.value)}
                  placeholder="e.g. Amoxicillin 500mg x3/day"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                DAYS OFF DUTY
                <input
                  type="number"
                  value={medicalForm.daysOffDuty}
                  onChange={(e) => handleMedicalFormChange('daysOffDuty', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                CASE TREATED BY
                <select
                  value={medicalForm.treatedBy}
                  onChange={(e) => handleMedicalFormChange('treatedBy', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Master</option>
                  <option>Ship's Officer</option>
                  <option>Doctor</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                FOLLOW-UP DATE
                <input
                  type="date"
                  value={medicalForm.followUpDate}
                  onChange={(e) => handleMedicalFormChange('followUpDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                ATTACH PHOTOS / REPORT
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 file:mr-3 file:rounded-md file:border-0 file:bg-[#274f79] file:px-3 file:py-1.5 file:text-slate-100"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                EVACUATION REQUIRED
                <select
                  value={medicalForm.evacuationRequired}
                  onChange={(e) => handleMedicalFormChange('evacuationRequired', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                FITNESS FOR DUTY
                <select
                  value={medicalForm.fitnessForDuty}
                  onChange={(e) => handleMedicalFormChange('fitnessForDuty', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Fit - Full Duties</option>
                  <option>Fit - Restricted Duties</option>
                  <option>Unfit</option>
                </select>
              </label>
              <div className="flex flex-col justify-end gap-2 pb-1 text-[11px] font-semibold text-slate-200">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={medicalForm.notifyDpa}
                    onChange={(e) => handleMedicalFormChange('notifyDpa', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-cyan-500"
                  />
                  NOTIFY DPA / CREWING OFFICE
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={medicalForm.arrangeTelemedicine}
                    onChange={(e) => handleMedicalFormChange('arrangeTelemedicine', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-cyan-500"
                  />
                  ARRANGE TELEMEDICINE FOLLOW-UP
                </label>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddMedicalEntryModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveMedicalEntry}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
              >
                Save Medical Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditNextOfKinModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-[#1a426f] bg-[#081a30] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
                {hasNextOfKinData ? <Edit3 className="h-7 w-7 text-rose-400" /> : <Plus className="h-7 w-7 text-cyan-300" />}
                {hasNextOfKinData ? 'Edit Next of Kin' : 'Add Next of Kin'}
              </h3>
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="no-scrollbar modal-body-scroll grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold text-slate-200">
                FULL NAME *
                <input
                  value={nextOfKinForm.fullName}
                  onChange={(e) => handleNextOfKinFormChange('fullName', e.target.value)}
                  placeholder={placeholderNok.fullName}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                PHONE
                <input
                  value={nextOfKinForm.phone}
                  onChange={(e) => handleNextOfKinFormChange('phone', e.target.value)}
                  placeholder={placeholderNok.phone}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                ADDRESS
                <textarea
                  rows={2}
                  value={nextOfKinForm.address}
                  onChange={(e) => handleNextOfKinFormChange('address', e.target.value)}
                  placeholder={placeholderNok.address}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                RELATIONSHIP
                <select
                  value={nextOfKinForm.relationship}
                  onChange={(e) => handleNextOfKinFormChange('relationship', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="">{placeholderNok.relationship}</option>
                  <option>Wife</option>
                  <option>Husband</option>
                  <option>Father</option>
                  <option>Mother</option>
                  <option>Brother</option>
                  <option>Sister</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                EMAIL
                <input
                  value={nextOfKinForm.email}
                  onChange={(e) => handleNextOfKinFormChange('email', e.target.value)}
                  placeholder={placeholderNok.email}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <div />

              <label className="text-[11px] font-semibold text-slate-200">
                EMERGENCY CONTACT PRIORITY
                <select
                  value={nextOfKinForm.emergencyPriority}
                  onChange={(e) => handleNextOfKinFormChange('emergencyPriority', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Primary</option>
                  <option>Secondary</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                ALLOTMENT BENEFICIARY
                <select
                  value={nextOfKinForm.allotmentBeneficiary}
                  onChange={(e) => handleNextOfKinFormChange('allotmentBeneficiary', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveNextOfKin}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isUploadDocumentModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-lg flex-col border border-slate-200 bg-white p-4">
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-[#113252]">Upload document for AI scan</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Expiry dates show as Valid / Expiring / Expired when a date exists on the profile or when AI attaches
                  dates to scans.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsUploadDocumentModalOpen(false);
                  setIdDocModalFiles([]);
                }}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  idDocScanInputRef.current?.click();
                }
              }}
              onClick={() => idDocScanInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addIdDocModalFiles(e.dataTransfer?.files);
              }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition hover:border-sky-400"
            >
              <Upload className="mb-2 h-8 w-8 text-sky-500" />
              <span className="text-sm font-semibold text-slate-800">Drag &amp; drop files or click to browse</span>
              <span className="mt-1 text-xs text-slate-500">PDF, JPG, PNG — max 10MB per file · add multiple rounds</span>
              <input
                ref={idDocScanInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                multiple
                onChange={(e) => {
                  addIdDocModalFiles(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>

            {idDocModalFiles.length > 0 && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">{idDocModalFiles.length} file(s)</span>
                  <button
                    type="button"
                    onClick={() => idDocScanInputRef.current?.click()}
                    className="text-xs font-semibold text-sky-700 hover:underline"
                  >
                    + Add more
                  </button>
                </div>
                <ul className="max-h-36 space-y-1.5 overflow-y-auto rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-700">
                  {idDocModalFiles.map((f, idx) => (
                    <li key={`${f.name}-${idx}`} className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-1.5 truncate">
                        <FileUp className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                        {f.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIdDocModalFiles((p) => p.filter((_, i) => i !== idx))}
                        className="shrink-0 text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-700">
                Link to crew member
                <select
                  value={uploadDocumentForm.linkedCrewMemberId}
                  onChange={(e) => handleUploadDocumentFormChange('linkedCrewMemberId', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="auto">Auto-detect from scan</option>
                  <option value="">No link</option>
                  {idDocCrewOptions
                    .filter((r) => String(r.id || r._id) !== String(manualCrew?.id))
                    .map((r) => (
                      <option key={r.id || r._id} value={String(r.id || r._id)}>
                        {r.fullName || 'Crew'}
                      </option>
                    ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Document type
                <select
                  value={uploadDocumentForm.documentType}
                  onChange={(e) => handleUploadDocumentFormChange('documentType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="Auto-detect">Auto-detect</option>
                  <option value="Passport">Passport</option>
                  <option value="CDC">CDC</option>
                  <option value="Seaman's Book">Seaman&apos;s Book</option>
                  <option value="STCW Certificate">STCW Certificate</option>
                  <option value="Medical Certificate">Medical Certificate</option>
                  <option value="Flag Endorsement">Flag Endorsement</option>
                  <option value="CoC">CoC</option>
                </select>
              </label>
            </div>

            <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={idDocUploading}
                onClick={() => {
                  setIsUploadDocumentModalOpen(false);
                  setIdDocModalFiles([]);
                }}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={idDocUploading}
                onClick={submitIdentificationUpload}
                className="rounded-xl bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-60"
              >
                {idDocUploading ? 'Uploading…' : 'Upload'}
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddTravelModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-[#1a426f] bg-[#081a30] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-sky-400" />
                Add Travel Record
              </h3>
              <button
                onClick={() => setIsAddTravelModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="no-scrollbar modal-body-scroll grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold text-slate-200">
                CREW MEMBER
                <select
                  value={travelForm.crewMember}
                  disabled
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value={travelForm.crewMember || ''}>
                    {travelForm.crewMember || placeholderTravel.crewMember}
                  </option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                ORIGIN
                <input
                  value={travelForm.origin}
                  onChange={(e) => handleTravelFormChange('origin', e.target.value)}
                  placeholder={placeholderTravel.origin}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                TRAVEL DATE
                <input
                  type="date"
                  value={travelForm.travelDate}
                  onChange={(e) => handleTravelFormChange('travelDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                TRAVEL TYPE *
                <select
                  value={travelForm.travelType}
                  onChange={(e) => handleTravelFormChange('travelType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Join Vessel</option>
                  <option>Sign-Off</option>
                  <option>Transit</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                DESTINATION
                <input
                  value={travelForm.destination}
                  onChange={(e) => handleTravelFormChange('destination', e.target.value)}
                  placeholder={placeholderTravel.destination}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                ARRIVAL DATE
                <input
                  type="date"
                  value={travelForm.arrivalDate}
                  onChange={(e) => handleTravelFormChange('arrivalDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                FLIGHT / TRANSPORT
                <input
                  value={travelForm.flightTransport}
                  onChange={(e) => handleTravelFormChange('flightTransport', e.target.value)}
                  placeholder={placeholderTravel.flightTransport}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                VISA REQUIRED
                <select
                  value={travelForm.visaRequired}
                  onChange={(e) => handleTravelFormChange('visaRequired', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                BOOKING REF
                <input
                  value={travelForm.bookingRef}
                  onChange={(e) => handleTravelFormChange('bookingRef', e.target.value)}
                  placeholder={placeholderTravel.bookingRef}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                ESTIMATED COST
                <input
                  value={travelForm.estimatedCost}
                  onChange={(e) => handleTravelFormChange('estimatedCost', e.target.value)}
                  placeholder={placeholderTravel.estimatedCost}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddTravelModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveTravel}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
              >
                Save Travel
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddSeaServiceModalOpen && (
        <div className="modal-overlay">
          <div className="modal-shell modal-compact flex w-full max-w-3xl flex-col border border-[#1a426f] bg-[#081a30] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-cyan-400" />
                Add Sea Service
              </h3>
              <button
                onClick={() => setIsAddSeaServiceModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="no-scrollbar modal-body-scroll grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold text-slate-200">
                VESSEL NAME *
                <input
                  value={seaServiceForm.vesselName}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, vesselName: e.target.value }))}
                  placeholder="e.g. MV Atlantic Pioneer"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                VESSEL TYPE
                <input
                  value={seaServiceForm.vesselType}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, vesselType: e.target.value }))}
                  placeholder="e.g. Bulk / Container / Tanker"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                RANK *
                <input
                  value={seaServiceForm.rank}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, rank: e.target.value }))}
                  placeholder="e.g. Master / Chief Officer"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                FROM DATE
                <input
                  type="date"
                  value={seaServiceForm.fromDate}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, fromDate: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                TO DATE
                <input
                  type="date"
                  value={seaServiceForm.toDate}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, toDate: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                GRT
                <input
                  value={seaServiceForm.grt}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, grt: e.target.value }))}
                  placeholder="e.g. 43671"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-[11px] font-semibold text-slate-200">
                FLAG
                <input
                  value={seaServiceForm.flag}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, flag: e.target.value }))}
                  placeholder="e.g. Panama"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                COMPANY
                <input
                  value={seaServiceForm.company}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, company: e.target.value }))}
                  placeholder="e.g. CFM Group"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-200">
                IMO NUMBER
                <input
                  value={seaServiceForm.imoNumber}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, imoNumber: e.target.value }))}
                  placeholder="e.g. IMO 1234567"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddSeaServiceModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveSeaService}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-60"
              >
                Save Service
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default ClientCrewProfile;
