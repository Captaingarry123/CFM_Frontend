import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api } from '../utils/api';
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

const statCards = [
  { label: 'AI Fit Score', value: '—', tone: 'text-slate-200' },
  { label: 'Welfare Score', value: '—', tone: 'text-slate-200' },
  { label: 'Compliance', value: '—', tone: 'text-slate-200' }
];

const tabs = [
  'Personal Info',
  'Certificates',
  'Sea Service',
  'Training',
  'Medical',
  'Payroll',
  'Welfare AI',
  'Next of Kin',
  'Documents',
  'Travel History'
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

const MAX_ID_SCAN_BYTES = 10 * 1024 * 1024;
const SCAN_EXT_REGEX = /\.(pdf|jpe?g|png)$/i;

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

// NOTE: All data below must be live (no hardcoded tables).

const ClientCrewProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { crewId } = useParams();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [activeTab, setActiveTab] = useState('Personal Info');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddCertificateModalOpen, setIsAddCertificateModalOpen] = useState(false);
  const [isAddTrainingModalOpen, setIsAddTrainingModalOpen] = useState(false);
  const [isAddMedicalEntryModalOpen, setIsAddMedicalEntryModalOpen] = useState(false);
  const [isEditNextOfKinModalOpen, setIsEditNextOfKinModalOpen] = useState(false);
  const [isUploadDocumentModalOpen, setIsUploadDocumentModalOpen] = useState(false);
  const [isAddTravelModalOpen, setIsAddTravelModalOpen] = useState(false);
  const [isAddSeaServiceModalOpen, setIsAddSeaServiceModalOpen] = useState(false);

  const [liveLoading, setLiveLoading] = useState(false);
  const [liveCrew, setLiveCrew] = useState(null);
  const [liveAssignment, setLiveAssignment] = useState(null);
  const [selectedCrewId, setSelectedCrewId] = useState(null);
  const [fleetCrewList, setFleetCrewList] = useState([]);
  const [manualCrew, setManualCrew] = useState(null);
  const isManualProfileRoute = Boolean(crewId);
  const activeCrewId = selectedCrewId || liveCrew?._id || manualCrew?.id || crewId || null;

  // Ensure we always have a selected crew once data is loaded.
  useEffect(() => {
    if (liveCrew?._id) {
      setSelectedCrewId((prev) => prev || liveCrew._id);
    }
  }, [liveCrew]);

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
    certificateFor: 'Crew Member',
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

  const handleEditFormChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleCertificateFormChange = (field, value) => {
    setCertificateForm((prev) => ({ ...prev, [field]: value }));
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
  const handleUploadDocumentFormChange = (field, value) => {
    setUploadDocumentForm((prev) => ({ ...prev, [field]: value }));
  };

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
    if (!manualCrew?.id) {
      toast.error('Open this profile from the crew list to add documents.');
      return;
    }
    setUploadDocumentForm({
      linkedCrewMemberId:
        manualCrew.linkedCrewMemberId === undefined || manualCrew.linkedCrewMemberId === null
          ? 'auto'
          : String(manualCrew.linkedCrewMemberId),
      documentType: manualCrew.documentType || 'Auto-detect'
    });
    setIdDocModalFiles([]);
    setIsUploadDocumentModalOpen(true);
  };

  const submitIdentificationUpload = async () => {
    if (!manualCrew?.id) return;
    const oid = String(manualCrew.id);
    setIdDocUploading(true);
    try {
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

  const handleSaveProfile = async () => {
    const crewIdToSave = activeCrewId;
    if (!crewIdToSave) {
      toast.error('No crew selected');
      return;
    }

    const payload = {};
    if (editForm.fullName?.trim()) payload.fullName = editForm.fullName.trim();
    if (editForm.nationality?.trim()) payload.nationality = editForm.nationality.trim();
    if (editForm.rank?.trim()) payload.rank = editForm.rank.trim();
    if (editForm.dateOfBirth) payload.dateOfBirth = editForm.dateOfBirth;
    if (editForm.phone?.trim()) payload.phone = editForm.phone.trim();
    if (editForm.email?.trim()) payload.email = editForm.email.trim();

    // Only attempt save if there's something to persist.
    if (Object.keys(payload).length === 0) {
      toast.error('Nothing to save');
      return;
    }

    try {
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
      if (String(m.cdcNo || '').trim()) {
        const expRaw = docType === 'CDC' || docType === 'Auto-detect' ? m.documentExpiry : null;
        rows.push({
          key: 'manual-cdc',
          label: 'CDC',
          number: String(m.cdcNo).trim(),
          expiry: expRaw ? formatShortDate(expRaw) : '—',
          status: 'available',
          uploadedAt: null,
          viewUrl: null,
          validity: identificationValidity(expRaw, docType === 'CDC' ? m.documentStatus : null)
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
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const certificateRows = useMemo(() => {
    const certs = liveCrew?.certifications || {};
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
          else if (daysLeft <= 10) status = 'due-soon';
          else if (daysLeft <= 45) status = 'expiring';
        }
        const expiryText = v.expiryDate
          ? `${formatShortDate(v.expiryDate)}${typeof daysLeft === 'number' && daysLeft >= 0 ? ` (${daysLeft} days)` : ''}`
          : '—';
        return {
          key,
          name: title,
          issuedBy: '—',
          number: '—',
          expiry: expiryText,
          status
        };
      });
    return entries;
  }, [liveCrew]);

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

  const trainingRowsLive = useMemo(() => {
    const records = Array.isArray(liveCrew?.trainingRecords) ? liveCrew.trainingRecords : [];
    return records.map((r, idx) => ([
      r.courseName || `Training ${idx + 1}`,
      r.providerInstitute || '—',
      r.endDate ? formatShortDate(r.endDate) : (r.startDate ? formatShortDate(r.startDate) : '—'),
      r.certificateExpiry ? formatShortDate(r.certificateExpiry) : '—',
      r.certificateNumber || '—',
      r.result || r.trainingType || '—'
    ]));
  }, [liveCrew]);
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
  const crewDocumentsRowsLive = useMemo(() => {
    const docs = liveCrew?.documents || {};
    return Object.entries(docs)
      .filter(([, meta]) => meta && (meta.url || meta.name || meta.fileName))
      .map(([key, meta]) => ([
        DOC_LABELS[key] || key,
        key,
        meta.uploadedAt ? formatShortDate(meta.uploadedAt) : '—',
        '—',
        meta.url ? 'Available' : 'Missing',
        meta.url || ''
      ]));
  }, [liveCrew]);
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
  const activeVisasLive = useMemo(() => [], []);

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
      const existing = Array.isArray(liveCrew?.trainingRecords) ? liveCrew.trainingRecords : [];
      const next = [
        ...existing,
        {
          trainingType: trainingForm.trainingType || '',
          courseName: trainingForm.courseName,
          providerInstitute: trainingForm.providerInstitute || '',
          startDate: trainingForm.startDate || undefined,
          endDate: trainingForm.endDate || undefined,
          certificateNumber: trainingForm.certificateNumber || '',
          certificateExpiry: trainingForm.certificateExpiry || undefined,
          result: trainingForm.result || ''
        }
      ];

      await api.put(`/crew/${crewIdToSave}`, {
        trainingRecords: JSON.stringify(next)
      });

      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);
      toast.success('Training saved');
      setIsAddTrainingModalOpen(false);
      setTrainingForm({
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

    const typeKey = certificateForm.certificateType;
    const issueDate = certificateForm.issueDate;
    const expiryDate = certificateForm.expiryDate;

    const allowed = new Set(CERT_TYPE_OPTIONS.map((o) => o.key));
    if (!allowed.has(typeKey)) {
      toast.error('Invalid certificate type');
      return;
    }
    if (!issueDate || !expiryDate) {
      toast.error('Please select Issue Date and Expiry Date');
      return;
    }

    try {
      const payload = {
        [`${typeKey}IssueDate`]: issueDate,
        [`${typeKey}ExpiryDate`]: expiryDate
      };

      await api.put(`/crew/${crewIdToSave}`, payload);
      const crewRes = await api.get(`/client/crew/${crewIdToSave}`);
      setLiveCrew(crewRes.data || null);

      toast.success('Certificate saved');
      setIsAddCertificateModalOpen(false);
      setCertificateForm((prev) => ({
        ...prev,
        issuingAuthority: '',
        certificateNumber: '',
        countryOfIssue: 'India',
        issueDate: '',
        expiryDate: '',
        stcwRegulation: 'N/A'
      }));
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Failed to save certificate';
      toast.error(message);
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

    const a = liveAssignment;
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
  }, [liveAssignment, manualCrew]);

  const headerBadges = useMemo(() => {
    const a = assignmentView;
    if (!a) {
      return [];
    }
    return [
      a.statusLabel && a.statusLabel !== '—' ? a.statusLabel : null,
      a.vessel && a.vessel !== '—' ? a.vessel : null,
      a.daysOnboard && a.daysOnboard !== '—' ? a.daysOnboard : null
    ].filter(Boolean);
  }, [assignmentView]);

  const renderCertificatesView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setIsAddCertificateModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Certificate
        </button>
        <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-200 hover:bg-[#12345c]">
          <ScanSearch className="h-3.5 w-3.5" /> AI Scan
        </button>
        <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-200 hover:bg-[#12345c]">
          <Filter className="h-3.5 w-3.5" /> All Status
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#1a385f] bg-[#0a213b]">
        {liveLoading ? (
          <div className="px-4 py-6 text-sm text-slate-300">Loading certificates…</div>
        ) : certificateRows.length > 0 ? (
          certificateRows.map((item) => {
          const isValid = item.status === 'valid';
          const isExpiring = item.status === 'expiring';
          const isDueSoon = item.status === 'due-soon';
          const isExpired = item.status === 'expired';
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 border-b border-[#153357] px-4 py-3 last:border-b-0"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {isValid && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  {isExpiring && <AlertTriangle className="h-4 w-4 text-amber-300" />}
                  {isDueSoon && <CalendarDays className="h-4 w-4 text-yellow-300" />}
                  {isExpired && <XCircle className="h-4 w-4 text-rose-300" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                  <p className="text-xs text-slate-400">
                    Issued: {item.issuedBy} - No: {item.number}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Expiry: {item.expiry}</p>
                {isValid && (
                  <span className="mt-1 inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    Valid
                  </span>
                )}
                {isExpiring && (
                  <span className="mt-1 inline-flex rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                    Expiring
                  </span>
                )}
                {isDueSoon && (
                  <span className="mt-1 inline-flex rounded-full bg-yellow-500/20 px-2 py-0.5 text-[11px] font-semibold text-yellow-200">
                    Due Soon
                  </span>
                )}
                {isExpired && (
                  <span className="mt-1 inline-flex rounded-full bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-200">
                    Expired
                  </span>
                )}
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

  const renderSeaServiceView = () => (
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
            ) : seaServiceRowsLive.length > 0 ? (
              seaServiceRowsLive.map((row, idx) => (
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

  const renderTrainingView = () => (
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
            </tr>
          </thead>
          <tbody>
            {liveLoading ? (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-slate-300">
                  Loading training records…
                </td>
              </tr>
            ) : trainingRowsLive.length > 0 ? (
              trainingRowsLive.map((row, idx) => (
                <tr key={row[4] || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[5]}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-slate-300">
                  No training records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderMedicalView = () => (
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
            ) : medicalRowsLive.length > 0 ? (
              medicalRowsLive.map((row, idx) => (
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
              ) : payrollRowsLive.length > 0 ? (
                payrollRowsLive.map((row, idx) => (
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
        </div>
      </div>
    </section>
  );

  const renderNextOfKinView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Next of Kin Details</h2>
        <button
          onClick={() => setIsEditNextOfKinModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Edit3 className="h-3.5 w-3.5" /> Edit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Name</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {liveCrew?.nextOfKin?.fullName || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Relationship</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {liveCrew?.nextOfKin?.relationship || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Mobile</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {liveCrew?.nextOfKin?.phone || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Email</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {liveCrew?.nextOfKin?.email || '—'}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Address</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
            {liveCrew?.nextOfKin?.address || '—'}
          </div>
        </div>
      </div>

      <div className="mt-3 max-w-sm">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Priority</p>
        <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
          {liveCrew?.nextOfKin?.emergencyPriority || '—'}
        </div>
      </div>
    </section>
  );

  const renderWelfareAiView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Welfare Score</p>
          <p className="mt-1 text-5xl font-extrabold text-amber-300">72</p>
          <div className="mt-3 h-2 rounded-full bg-[#17385e]">
            <div className="h-2 w-[72%] rounded-full bg-amber-400" />
          </div>
        </div>
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Fatigue Risk</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">Moderate</p>
        </div>
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Days Onboard</p>
          <p className="mt-1 text-5xl font-extrabold text-rose-300">182</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#1f446a] bg-[#0a213b] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">AI Analysis</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">
          Crew member approaching maximum contract length (182 days). Rest hours compliant but trending toward limits.
          Isolation signals from reduced communication frequency. Recommendation: schedule welfare call within 48 hours and
          prioritize relief planning.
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

  const renderDocumentsView = () => (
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
            onClick={() => setIsUploadDocumentModalOpen(true)}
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
            ) : crewDocumentsRowsLive.length > 0 ? (
              crewDocumentsRowsLive.map((row, idx) => (
                <tr key={row[0] || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  {row.slice(0, 5).map((col, colIdx) => (
                    <td key={`${idx}-${colIdx}`} className="px-3 py-2 text-slate-200">
                      {col}
                    </td>
                  ))}
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => row[5] && window.open(row[5], '_blank', 'noopener,noreferrer')}
                        disabled={!row[5]}
                        className="rounded-md border border-[#2a4b72] bg-[#133458] p-1.5 text-slate-200 hover:bg-[#1b436e] disabled:opacity-60"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => row[5] && window.open(row[5], '_blank', 'noopener,noreferrer')}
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
    </section>
  );

  const renderTravelHistoryView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Travel History &amp; Visa Records</h2>
        <button
          onClick={() => setIsAddTravelModalOpen(true)}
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
            ) : travelRowsLive.length > 0 ? (
              travelRowsLive.map((row, idx) => (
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

      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#225066] bg-[#0f3142] px-3 py-2">
          <p className="text-3xl font-extrabold text-cyan-300">47</p>
          <p className="text-[11px] text-slate-400">Countries Visited</p>
        </div>
        <div className="rounded-xl border border-[#1c5d66] bg-[#0f3342] px-3 py-2">
          <p className="text-3xl font-extrabold text-emerald-300">28</p>
          <p className="text-[11px] text-slate-400">Total Flights</p>
        </div>
        <div className="rounded-xl border border-[#5f4c1f] bg-[#3a3015] px-3 py-2">
          <p className="text-3xl font-extrabold text-amber-300">$18,400</p>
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
            ) : activeVisasLive.length > 0 ? (
              activeVisasLive.map((row, idx) => (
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
    </section>
  );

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
                ) : identificationRows.length > 0 ? (
                  identificationRows.map((row) => (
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
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${
                              row.validity?.tone === 'emerald'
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
              <span className="font-semibold text-amber-300">{assignmentView?.daysOnboard || '—'}</span>
            </p>
            <p className="flex justify-between text-slate-300">
              <span>Sign-Off Due</span>{' '}
              <span className="font-semibold text-rose-300">{assignmentView?.signOffDue || '—'}</span>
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
              <ShieldCheck className="h-3.5 w-3.5" /> Compliant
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
    >
      <div className="mx-auto max-w-[1500px] space-y-4 text-slate-100">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/client/crew/profile')}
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
                        key={b}
                        className="rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 px-2 py-1"
                      >
                        {b}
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
            <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs hover:bg-[#12345c]">
              <Printer className="h-3.5 w-3.5" /> Print
            </button>
            <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs hover:bg-[#12345c]">
              <ClipboardList className="h-3.5 w-3.5" /> Export PDF
            </button>
            <button className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500">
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
                className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold ${
                  activeTab === tab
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
        {activeTab === 'Training' && renderTrainingView()}
        {activeTab === 'Medical' && renderMedicalView()}
        {activeTab === 'Payroll' && renderPayrollView()}
        {activeTab === 'Welfare AI' && renderWelfareAiView()}
        {activeTab === 'Next of Kin' && renderNextOfKinView()}
        {activeTab === 'Documents' && renderDocumentsView()}
        {activeTab === 'Travel History' && renderTravelHistoryView()}
        {activeTab !== 'Certificates' && activeTab !== 'Sea Service' && activeTab !== 'Training' && activeTab !== 'Medical' && activeTab !== 'Payroll' && activeTab !== 'Welfare AI' && activeTab !== 'Next of Kin' && activeTab !== 'Documents' && activeTab !== 'Travel History' && renderPersonalInfoView()}
      </div>

      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-3xl font-bold text-[#113252] inline-flex items-center gap-2">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-700">
                FULL NAME
                <input
                  value={editForm.fullName}
                  onChange={(e) => handleEditFormChange('fullName', e.target.value)}
                  placeholder={placeholderProfile.fullName}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                NATIONALITY
                <input
                  value={editForm.nationality}
                  onChange={(e) => handleEditFormChange('nationality', e.target.value)}
                  placeholder={placeholderProfile.nationality}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                PASSPORT NO.
                <input
                  value={editForm.passportNo}
                  onChange={(e) => handleEditFormChange('passportNo', e.target.value)}
                  placeholder={placeholderProfile.passportNo}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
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
              <label className="text-sm font-semibold text-slate-700">
                DATE OF BIRTH
                <input
                  type="date"
                  value={editForm.dateOfBirth}
                  onChange={(e) => handleEditFormChange('dateOfBirth', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                SEAMAN BOOK NO.
                <input
                  value={editForm.seamanBookNo}
                  onChange={(e) => handleEditFormChange('seamanBookNo', e.target.value)}
                  placeholder={placeholderProfile.seamanBookNo}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                PHONE
                <input
                  value={editForm.phone}
                  onChange={(e) => handleEditFormChange('phone', e.target.value)}
                  placeholder={placeholderProfile.phone}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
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
              <label className="text-sm font-semibold text-slate-700">
                HOME ADDRESS
                <textarea
                  value={editForm.homeAddress}
                  onChange={(e) => handleEditFormChange('homeAddress', e.target.value)}
                  placeholder={placeholderProfile.homeAddress}
                  rows={2}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                EMAIL
                <input
                  value={editForm.email}
                  onChange={(e) => handleEditFormChange('email', e.target.value)}
                  placeholder={placeholderProfile.email}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                IMO NUMBER
                <input
                  value={editForm.imoNumber}
                  onChange={(e) => handleEditFormChange('imoNumber', e.target.value)}
                  placeholder={placeholderProfile.imoNumber}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                disabled={liveLoading}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddCertificateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-3xl font-bold text-[#113252] inline-flex items-center gap-2">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-700">
                CERTIFICATE FOR *
                <select
                  value={certificateForm.certificateFor}
                  onChange={(e) => handleCertificateFormChange('certificateFor', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>Crew Member</option>
                  <option>Vessel</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                CREW MEMBER / VESSEL *
                <select
                  value={certificateForm.crewMemberOrVessel}
                  onChange={(e) => handleCertificateFormChange('crewMemberOrVessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="">Select...</option>
                  {fleetCrewList.map((c) => (
                    <option key={`${c.crewId || c._id}-crew`} value={c.crewName || c.crew?.fullName || ''}>
                      {c.crewName || c.crew?.fullName || 'Unknown Crew'}
                    </option>
                  ))}
                  {liveAssignment?.vesselName ? (
                    <option value={liveAssignment.vesselName}>{liveAssignment.vesselName}</option>
                  ) : null}
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                ISSUING AUTHORITY *
                <input
                  value={certificateForm.issuingAuthority}
                  onChange={(e) => handleCertificateFormChange('issuingAuthority', e.target.value)}
                  placeholder="e.g. DG Shipping India, MARINA"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                CERTIFICATE TYPE *
                <select
                  value={certificateForm.certificateType}
                  onChange={(e) => handleCertificateFormChange('certificateType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  {CERT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                CERTIFICATE NUMBER *
                <input
                  value={certificateForm.certificateNumber}
                  onChange={(e) => handleCertificateFormChange('certificateNumber', e.target.value)}
                  placeholder="Document number"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                COUNTRY OF ISSUE
                <select
                  value={certificateForm.countryOfIssue}
                  onChange={(e) => handleCertificateFormChange('countryOfIssue', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>India</option>
                  <option>UAE</option>
                  <option>Singapore</option>
                </select>
              </label>

              <label className="text-sm font-semibold text-slate-700">
                ISSUE DATE *
                <input
                  type="date"
                  value={certificateForm.issueDate}
                  onChange={(e) => handleCertificateFormChange('issueDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                STCW REGULATION
                <select
                  value={certificateForm.stcwRegulation}
                  onChange={(e) => handleCertificateFormChange('stcwRegulation', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>N/A</option>
                  <option>II/2</option>
                  <option>II/1</option>
                </select>
              </label>
              <div className="flex flex-col justify-end gap-2 pb-1 text-sm font-semibold text-slate-700">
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

              <label className="text-sm font-semibold text-slate-700">
                EXPIRY DATE *
                <input
                  type="date"
                  value={certificateForm.expiryDate}
                  onChange={(e) => handleCertificateFormChange('expiryDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700 md:col-span-2">
                UPLOAD SCAN *
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-900 file:mr-3 file:rounded-md file:border-0 file:bg-slate-200 file:px-3 file:py-1.5 file:text-slate-700"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddCertificateModalOpen(false)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={saveCertificate}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Save Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddTrainingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                CREW MEMBER *
                <select
                  value={trainingForm.crewMember}
                  onChange={(e) => handleTrainingFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="">Select crew...</option>
                  <option>Anand Kumar Sharma</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                COURSE NAME *
                <input
                  value={trainingForm.courseName}
                  onChange={(e) => handleTrainingFormChange('courseName', e.target.value)}
                  placeholder="e.g. Advanced Fire Fighting"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                START DATE
                <input
                  type="date"
                  value={trainingForm.startDate}
                  onChange={(e) => handleTrainingFormChange('startDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
                PROVIDER / INSTITUTE
                <input
                  value={trainingForm.providerInstitute}
                  onChange={(e) => handleTrainingFormChange('providerInstitute', e.target.value)}
                  placeholder="Training center name"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                END DATE
                <input
                  type="date"
                  value={trainingForm.endDate}
                  onChange={(e) => handleTrainingFormChange('endDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                CERTIFICATE NUMBER
                <input
                  value={trainingForm.certificateNumber}
                  onChange={(e) => handleTrainingFormChange('certificateNumber', e.target.value)}
                  placeholder="Certificate No."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
                CERTIFICATE EXPIRY
                <input
                  type="date"
                  value={trainingForm.certificateExpiry}
                  onChange={(e) => handleTrainingFormChange('certificateExpiry', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200 md:col-span-2">
                UPLOAD CERTIFICATE
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 file:mr-3 file:rounded-md file:border-0 file:bg-[#274f79] file:px-3 file:py-1.5 file:text-slate-100"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddTrainingModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveTraining}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save Training
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddMedicalEntryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                VESSEL *
                <select
                  value={medicalForm.vessel}
                  onChange={(e) => handleMedicalFormChange('vessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>MV Atlantic Pioneer</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                DATE & TIME *
                <input
                  type="datetime-local"
                  value={medicalForm.dateTime}
                  onChange={(e) => handleMedicalFormChange('dateTime', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                COMPLAINT / SYMPTOMS *
                <textarea
                  rows={2}
                  value={medicalForm.complaint}
                  onChange={(e) => handleMedicalFormChange('complaint', e.target.value)}
                  placeholder="Describe the complaint or symptoms..."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
                DIAGNOSIS
                <input
                  value={medicalForm.diagnosis}
                  onChange={(e) => handleMedicalFormChange('diagnosis', e.target.value)}
                  placeholder="Diagnosis or preliminary assessment"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                TREATMENT GIVEN *
                <textarea
                  rows={2}
                  value={medicalForm.treatmentGiven}
                  onChange={(e) => handleMedicalFormChange('treatmentGiven', e.target.value)}
                  placeholder="Treatment administered, medications, dosage..."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                MEDICATIONS ADMINISTERED
                <input
                  value={medicalForm.medicationsAdministered}
                  onChange={(e) => handleMedicalFormChange('medicationsAdministered', e.target.value)}
                  placeholder="e.g. Amoxicillin 500mg x3/day"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                DAYS OFF DUTY
                <input
                  type="number"
                  value={medicalForm.daysOffDuty}
                  onChange={(e) => handleMedicalFormChange('daysOffDuty', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
                FOLLOW-UP DATE
                <input
                  type="date"
                  value={medicalForm.followUpDate}
                  onChange={(e) => handleMedicalFormChange('followUpDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ATTACH PHOTOS / REPORT
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 file:mr-3 file:rounded-md file:border-0 file:bg-[#274f79] file:px-3 file:py-1.5 file:text-slate-100"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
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
              <div className="flex flex-col justify-end gap-2 pb-1 text-sm font-semibold text-slate-200">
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

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddMedicalEntryModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveMedicalEntry}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save Medical Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditNextOfKinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Edit3 className="h-7 w-7 text-rose-400" />
                Edit Next of Kin
              </h3>
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                FULL NAME *
                <input
                  value={nextOfKinForm.fullName}
                  onChange={(e) => handleNextOfKinFormChange('fullName', e.target.value)}
                  placeholder={placeholderNok.fullName}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                PHONE
                <input
                  value={nextOfKinForm.phone}
                  onChange={(e) => handleNextOfKinFormChange('phone', e.target.value)}
                  placeholder={placeholderNok.phone}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ADDRESS
                <textarea
                  rows={2}
                  value={nextOfKinForm.address}
                  onChange={(e) => handleNextOfKinFormChange('address', e.target.value)}
                  placeholder={placeholderNok.address}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
                EMAIL
                <input
                  value={nextOfKinForm.email}
                  onChange={(e) => handleNextOfKinFormChange('email', e.target.value)}
                  placeholder={placeholderNok.email}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <div />

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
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

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveNextOfKin}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isUploadDocumentModalOpen && (
        <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center overflow-y-auto bg-[#03101f]/80 p-4 backdrop-blur-[1px]">
          <div className="my-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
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
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-sky-400"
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

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={idDocUploading}
                onClick={() => {
                  setIsUploadDocumentModalOpen(false);
                  setIdDocModalFiles([]);
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={idDocUploading}
                onClick={submitIdentificationUpload}
                className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-60"
              >
                {idDocUploading ? 'Uploading…' : 'Upload'}
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddTravelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                CREW MEMBER
                <select
                  value={travelForm.crewMember}
                  onChange={(e) => handleTravelFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="">{placeholderTravel.crewMember}</option>
                  <option>Anand Sharma</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ORIGIN
                <input
                  value={travelForm.origin}
                  onChange={(e) => handleTravelFormChange('origin', e.target.value)}
                  placeholder={placeholderTravel.origin}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                TRAVEL DATE
                <input
                  type="date"
                  value={travelForm.travelDate}
                  onChange={(e) => handleTravelFormChange('travelDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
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
              <label className="text-sm font-semibold text-slate-200">
                DESTINATION
                <input
                  value={travelForm.destination}
                  onChange={(e) => handleTravelFormChange('destination', e.target.value)}
                  placeholder={placeholderTravel.destination}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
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

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddTravelModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveTravel}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save Travel
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddSeaServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                VESSEL NAME *
                <input
                  value={seaServiceForm.vesselName}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, vesselName: e.target.value }))}
                  placeholder="e.g. MV Atlantic Pioneer"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                VESSEL TYPE
                <input
                  value={seaServiceForm.vesselType}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, vesselType: e.target.value }))}
                  placeholder="e.g. Bulk / Container / Tanker"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                RANK *
                <input
                  value={seaServiceForm.rank}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, rank: e.target.value }))}
                  placeholder="e.g. Master / Chief Officer"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                FROM DATE
                <input
                  type="date"
                  value={seaServiceForm.fromDate}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, fromDate: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                TO DATE
                <input
                  type="date"
                  value={seaServiceForm.toDate}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, toDate: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                GRT
                <input
                  value={seaServiceForm.grt}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, grt: e.target.value }))}
                  placeholder="e.g. 43671"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                FLAG
                <input
                  value={seaServiceForm.flag}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, flag: e.target.value }))}
                  placeholder="e.g. Panama"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                COMPANY
                <input
                  value={seaServiceForm.company}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, company: e.target.value }))}
                  placeholder="e.g. CFM Group"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                IMO NUMBER
                <input
                  value={seaServiceForm.imoNumber}
                  onChange={(e) => setSeaServiceForm((p) => ({ ...p, imoNumber: e.target.value }))}
                  placeholder="e.g. IMO 1234567"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddSeaServiceModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={saveSeaService}
                disabled={liveLoading}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-60"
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
