import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import profileStructure from './portalCrewProfileStructure.json';
import {
  getPortalCrewProfile,
  mapApiCrewToPortalProfile,
  PORTAL_CREW_PROFILES,
} from './portalCrewProfiles';
import { getSharedCrewProfile, updateSharedCrewProfile } from '../../services/sharedCrewApi';
import { isLiveReferenceId } from '../../utils/entityReferenceIds';
import { api } from '../../utils/api';
import {
  isDirectS3Url,
  openAuthenticatedProtectedFile,
  openPreviewWindow,
} from '../../utils/filePreview';
import {
  listCertificates,
  openCertificateScan,
  uploadCertificate,
  updateCertificate,
} from '../../services/certificatesApi';
import {
  crewDocumentFileLabel,
  crewDocumentHasFile,
  crewDocumentTypeLabel,
  CrewProfileEditIconButton,
  CrewProfilePdfIconButton,
  CrewProfileViewIconButton,
} from './crewProfileDocumentUi';
/* CSS loaded once via App.js (fixed order) to avoid mini-css-extract conflicts */

import { findPortalHost, isLightPortal } from '../../utils/portalTheme';

const resolveCertTypeForForm = (cert = {}) =>
  String(cert.certificateTypeLabel || cert.certificateName || cert.certificateType || '').trim();

const resolveCertificateEditKey = (cert = {}, index = 0) => {
  const originalNumber = String(cert.certificateNumber || '').trim();
  const recordId = cert._id ? String(cert._id) : String(index);
  const collectionId = [cert.certificateId, cert.certificate_id]
    .map((v) => String(v || '').trim())
    .find((v) => /^[a-f\d]{24}$/i.test(v));
  const key = collectionId || recordId;
  return { key, originalNumber, collectionId: collectionId || '', recordId };
};

const emptyCertForm = () => ({
  certificateType: '',
  certificateNumber: '',
  issuingAuthority: '',
  countryOfIssue: '',
  issueDate: '',
  expiryDate: '',
  stcwRegulation: 'N/A',
  scanFile: null,
});

const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const dash = (value) => {
  if (value == null || value === '') return '—';
  return String(value);
};

const formatDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
};

const maskAccount = (value) => {
  const s = String(value || '').replace(/\s+/g, '');
  if (!s) return '—';
  if (s.length <= 4) return `****${s}`;
  return `****${s.slice(-4)}`;
};

const certStatus = (expiryDate) => {
  if (!expiryDate) return { label: 'Unknown', className: 'gray' };
  const exp = new Date(expiryDate);
  if (Number.isNaN(exp.getTime())) return { label: 'Unknown', className: 'gray' };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.ceil((exp - today) / 86400000);
  if (days < 0) return { label: 'Expired', className: 'danger' };
  if (days <= 90) return { label: `Expiring ${days}d`, className: 'gold' };
  return { label: 'Valid', className: 'green' };
};

const toInputDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    const s = String(value);
    return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : '';
  }
  return d.toISOString().slice(0, 10);
};

const getStoredTabIndex = (storageKey, screenId, fallback = 0) => {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return typeof parsed?.[screenId] === 'number' ? parsed[screenId] : fallback;
  } catch {
    return fallback;
  }
};

const storeTabIndex = (storageKey, screenId, index) => {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[screenId] = index;
    localStorage.setItem(storageKey, JSON.stringify(parsed));
  } catch {
    // ignore
  }
};

const ProfileRow = ({ label, children }) => (
  <tr>
    <td className="co-profile-label">{label}</td>
    <td className="co-profile-field">{children}</td>
  </tr>
);

const buildEditFormFromApi = (apiCrew, crewSummary = {}) => {
  const general = apiCrew?.profile?.generalInfo || {};
  const nok = apiCrew?.profile?.nextOfKin || apiCrew?.nextOfKin || {};
  const bank = apiCrew?.profile?.bankDetails || apiCrew?.bankAccount || {};
  return {
    fullName: general.fullName || apiCrew?.fullName || crewSummary.fullName || '',
    rank: general.rank || apiCrew?.rank || crewSummary.rank || '',
    nationality: general.nationality || apiCrew?.nationality || crewSummary.nationality || '',
    dateOfBirth: toInputDate(general.dateOfBirth || apiCrew?.dateOfBirth || crewSummary.dob),
    phone: general.phone || apiCrew?.phone || crewSummary.phone || '',
    phoneCountryCode: general.phoneCountryCode || apiCrew?.phoneCountryCode || '',
    email: general.email || apiCrew?.email || crewSummary.email || '',
    operationalStatus: general.operationalStatus || apiCrew?.operationalStatus || '',
    nextOfKinFullName: nok.fullName || '',
    nextOfKinRelationship: nok.relationship || '',
    nextOfKinPhone: nok.phone || '',
    nextOfKinEmail: nok.email || '',
    nextOfKinAddress: nok.address || '',
    nextOfKinEmergencyPriority: nok.emergencyPriority || '',
    nextOfKinAllotmentBeneficiary: nok.allotmentBeneficiary || '',
    bankName: bank.bankName || '',
    bankAccountHolderName: bank.holderName || '',
    bankAccountNumber: bank.accountNumber || '',
    bankSwiftCode: bank.swiftCode || '',
    bankAddress: bank.bankAddress || '',
  };
};

const Field = ({ label, children }) => (
  <div className="fi">
    <label>{label}</label>
    {children}
  </div>
);

const PortalCrewProfileDetail = ({
  crewId,
  profileRow,
  backScreenId,
  screenId = 'portal-crew-profile-detail',
  tabStorageKey = 'portal-crew-profile-tab-state',
  structure = profileStructure,
  viewOnly = false,
  onNavigate,
  onOpenModal,
}) => {
  const panelRef = useRef(null);
  const [liveProfile, setLiveProfile] = useState(null);
  const [apiCrew, setApiCrew] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState(() => buildEditFormFromApi(null));
  const [editSection, setEditSection] = useState('general');
  const [saving, setSaving] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [certModalMode, setCertModalMode] = useState('add'); // add | edit | view
  const [certViewScanName, setCertViewScanName] = useState('');
  const [certEditKey, setCertEditKey] = useState(null);
  const [certEditMeta, setCertEditMeta] = useState(null);
  const [certForm, setCertForm] = useState(() => emptyCertForm());
  const [certSaving, setCertSaving] = useState(false);
  const [docUploadingKey, setDocUploadingKey] = useState('');
  const docUploadInputRefs = useRef({});
  const [portalHost, setPortalHost] = useState(null);

  useEffect(() => {
    setPortalHost(findPortalHost());
  }, []);

  const light = isLightPortal(portalHost);

  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    getStoredTabIndex(tabStorageKey, screenId, structure?.defaultTabIndex ?? 0)
  );

  const applyLoadedCrew = useCallback((data, requestedId) => {
    const mapped = mapApiCrewToPortalProfile(data);
    if (!mapped) {
      setLoadError('Crew profile not found');
      return false;
    }
    const req = String(requestedId || '').trim();
    const returnedMongo = String(mapped.mongoId || data._id || '').trim();
    const returnedCode = String(mapped.crewCode || data.crewCode || '').trim();
    const idsMatch = !req
      || req === returnedMongo
      || (returnedCode && req.toUpperCase() === returnedCode.toUpperCase())
      || (isLiveReferenceId(req) && returnedCode && req.toUpperCase() === returnedCode.toUpperCase());

    if (req && returnedMongo && !idsMatch) {
      setLoadError('Profile mismatch — wrong crew returned');
      return false;
    }
    setApiCrew(data);
    setLiveProfile({ ...mapped, id: returnedMongo || req });
    setLoadError('');
    return true;
  }, []);

  useEffect(() => {
    const id = String(crewId || '').trim();
    setLiveProfile(null);
    setApiCrew(null);
    setLoadError('');
    setEditOpen(false);

    if (!id || PORTAL_CREW_PROFILES[id]) {
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const data = await getSharedCrewProfile(id);
        if (cancelled) return;
        applyLoadedCrew(data, id);
      } catch (err) {
        if (cancelled) return;
        setLoadError(err?.response?.data?.message || err?.message || 'Failed to load crew profile');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [crewId, applyLoadedCrew]);

  const crew = useMemo(() => {
    if (liveProfile) return liveProfile;
    if (apiCrew) {
      const mapped = mapApiCrewToPortalProfile(apiCrew);
      if (mapped) {
        return { ...mapped, id: String(crewId || mapped.id || mapped.mongoId || '') };
      }
    }
    if (profileRow) return getPortalCrewProfile(crewId, profileRow);
    return getPortalCrewProfile(crewId, null);
  }, [liveProfile, apiCrew, crewId, profileRow]);

  const crewProfileTitleName = useMemo(() => {
    const raw = String(crew?.displayName || crew?.fullName || '').trim();
    if (raw && raw !== 'Loading…') return raw;
    const fromApi = apiCrew?.profile?.generalInfo?.fullName || apiCrew?.fullName;
    const fromRow = profileRow?.fullName || profileRow?.name;
    return String(fromApi || fromRow || '').trim();
  }, [apiCrew, crew?.displayName, crew?.fullName, profileRow]);

  const sections = useMemo(() => {
    const p = apiCrew?.profile || {};
    return {
      nextOfKin: p.nextOfKin || apiCrew?.nextOfKin || {},
      bankDetails: p.bankDetails || apiCrew?.bankAccount || {},
      certificates:
        p.personalAndDocuments?.certificateRecords
        || apiCrew?.certificateRecords
        || [],
      travel: apiCrew?.travelHistory || [],
      documents: p.documentFiles || apiCrew?.documents || {},
      serviceHistory: p.serviceHistory || apiCrew?.seaServiceRecords || [],
      certifications: p.personalAndDocuments?.certifications || apiCrew?.certifications || {},
    };
  }, [apiCrew]);

  const openEditModal = useCallback((section = 'general') => {
    if (viewOnly) return;
    const id = String(crewId || '').trim();
    if (!id || PORTAL_CREW_PROFILES[id]) {
      toast.error('Demo profile cannot be edited');
      return;
    }
    setEditForm(buildEditFormFromApi(apiCrew, crew));
    setEditSection(section);
    setEditOpen(true);
  }, [apiCrew, crew, crewId, viewOnly]);

  useEffect(() => {
    if (viewOnly || loading) return undefined;
    let shouldOpen = false;
    try {
      shouldOpen = sessionStorage.getItem('co-profile-open-edit') === '1';
      if (shouldOpen) sessionStorage.removeItem('co-profile-open-edit');
    } catch {
      // ignore
    }
    if (shouldOpen && crewId && !PORTAL_CREW_PROFILES[String(crewId)]) {
      const t = window.setTimeout(() => openEditModal(
        activeTabIndex === 1 ? 'nok' : activeTabIndex === 2 ? 'bank' : 'general'
      ), 100);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [crewId, loading, openEditModal, viewOnly, apiCrew, activeTabIndex]);

  const handleEditField = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveEdit = async () => {
    const id = String(crewId || liveProfile?.id || '').trim();
    if (!id) {
      toast.error('Crew id missing');
      return;
    }
    if (!editForm.fullName?.trim()) {
      toast.error('Full name is required');
      return;
    }
    if (!editForm.phone?.trim()) {
      toast.error('Phone is required');
      return;
    }
    if (!editForm.email?.trim()) {
      toast.error('Email is required');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        id,
        fullName: editForm.fullName.trim(),
        rank: editForm.rank.trim(),
        nationality: editForm.nationality.trim(),
        dateOfBirth: editForm.dateOfBirth || undefined,
        phone: editForm.phone.trim(),
        phoneCountryCode: editForm.phoneCountryCode.trim(),
        email: editForm.email.trim(),
        operationalStatus: editForm.operationalStatus || undefined,
        nextOfKin: {
          fullName: editForm.nextOfKinFullName.trim(),
          relationship: editForm.nextOfKinRelationship.trim(),
          phone: editForm.nextOfKinPhone.trim(),
          email: editForm.nextOfKinEmail.trim(),
          address: editForm.nextOfKinAddress.trim(),
          emergencyPriority: editForm.nextOfKinEmergencyPriority.trim(),
          allotmentBeneficiary: editForm.nextOfKinAllotmentBeneficiary.trim(),
        },
        bankAccount: {
          bankName: editForm.bankName.trim(),
          holderName: editForm.bankAccountHolderName.trim(),
          accountNumber: editForm.bankAccountNumber.trim(),
          swiftCode: editForm.bankSwiftCode.trim(),
          bankAddress: editForm.bankAddress.trim(),
        },
      };
      const res = await updateSharedCrewProfile(payload);
      const updated = res.data?.crew || res.data;
      if (updated) applyLoadedCrew(updated, id);
      else {
        const fresh = await getSharedCrewProfile(id);
        applyLoadedCrew(fresh, id);
      }
      toast.success('Crew profile updated');
      setEditOpen(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const maxTabIndex = 5;

  useEffect(() => {
    const stored = getStoredTabIndex(tabStorageKey, screenId, structure?.defaultTabIndex ?? 0);
    setActiveTabIndex(stored > maxTabIndex ? 0 : stored);
  }, [crewId, screenId, structure?.defaultTabIndex, tabStorageKey]);

  useEffect(() => {
    storeTabIndex(tabStorageKey, screenId, activeTabIndex);
  }, [activeTabIndex, screenId, tabStorageKey]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = (event) => {
      const navTarget = event.target.closest('[data-nav-screen]');
      if (navTarget) {
        const nextScreen = navTarget.getAttribute('data-nav-screen');
        if (nextScreen && onNavigate) {
          event.preventDefault();
          onNavigate(nextScreen);
        }
        return;
      }

      const modalBtn = event.target.closest('[data-open-modal]');
      if (modalBtn && onOpenModal) {
        event.preventDefault();
        onOpenModal(modalBtn.getAttribute('data-open-modal'));
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onNavigate, onOpenModal]);

  const reloadCrewProfile = useCallback(async () => {
    const id = String(crewId || '').trim();
    if (!id || PORTAL_CREW_PROFILES[id]) return;
    const data = await getSharedCrewProfile(id);
    applyLoadedCrew(data, id);
  }, [applyLoadedCrew, crewId]);

  const certificateHasDocument = (cert = {}) =>
    Boolean(cert.scan?.url || cert.scanUrl || cert.scan?.fileName || cert.scan?.s3Key);

  const handleViewCertificate = useCallback(async (cert, rowIndex, previewWindowInput = null) => {
    const crewIdStr = String(apiCrew?._id || liveProfile?.mongoId || crewId || liveProfile?.id || '').trim();
    const previewWindow = previewWindowInput || openPreviewWindow();

    const tryOpenCollectionScan = async (certificateId) => {
      await openCertificateScan(certificateId, previewWindow);
    };

    const openCrewRecordScan = async (recordKey) => {
      if (!crewIdStr || recordKey == null || recordKey === '') return false;
      await openAuthenticatedProtectedFile(
        `/crew/${crewIdStr}/certificate-record/${encodeURIComponent(String(recordKey))}/scan`,
        {
          errorMessage: 'Could not open certificate PDF',
          silent: true,
          previewWindow,
        }
      );
      return true;
    };

    const recordId = cert._id || cert.id;
    const recordIdStr = String(recordId || '');
    if (recordId) {
      try {
        if (await openCrewRecordScan(recordId)) return;
      } catch {
        // try other strategies
      }
    }

    if (Number.isInteger(rowIndex)) {
      try {
        if (await openCrewRecordScan(rowIndex)) return;
      } catch {
        // try other strategies
      }
    }

    const collectionIds = [cert.certificateId, cert.certificate_id]
      .filter(Boolean)
      .map(String)
      .filter((id) => /^[a-f\d]{24}$/i.test(id))
      .filter((id) => !recordIdStr || id !== recordIdStr);

    for (const id of collectionIds) {
      try {
        await tryOpenCollectionScan(id);
        return;
      } catch {
        // not a valid collection id with scan
      }
    }

    try {
      if (crewIdStr) {
        const res = await listCertificates({ crewMemberId: crewIdStr, limit: 500 });
        const rows = res.data?.data || res.data?.certificates || res.data || [];
        const list = Array.isArray(rows) ? rows : [];
        const num = String(cert.certificateNumber || '').trim();
        const type = resolveCertTypeForForm(cert).toLowerCase();
        const match = list.find((row) => {
          const rowNum = String(row.certificateNumber || '').trim();
          const rowType = String(
            row.certificateTypeLabel || row.certificateName || row.certificateType || ''
          ).trim().toLowerCase();
          if (num && rowNum && num === rowNum) return true;
          return type && rowType && type === rowType;
        });
        const matchId = match?._id || match?.id;
        if (matchId && String(matchId) !== String(recordId || '')) {
          try {
            await tryOpenCollectionScan(String(matchId));
            return;
          } catch {
            // fall through
          }
        }
      }
    } catch (err) {
      console.warn('[PortalCrewProfileDetail] certificate lookup failed', err);
    }

    const directUrl = cert.scan?.url || cert.scanUrl;
    if (directUrl && !isDirectS3Url(directUrl)) {
      window.open(directUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    toast.error('No document uploaded for this certificate');
  }, [apiCrew?._id, crewId, liveProfile?.id]);

  const handleViewCrewDocument = useCallback(async (docKey, meta = {}, previewWindow = null) => {
    const crewMongoId = String(apiCrew?._id || liveProfile?.mongoId || crewId || liveProfile?.id || '').trim();
    const url = String(meta?.url || meta?.fileUrl || '').trim();
    const win = previewWindow || openPreviewWindow();

    if (crewMongoId && docKey && crewDocumentHasFile(meta)) {
      try {
        await openAuthenticatedProtectedFile(`/crew/${crewMongoId}/document/${encodeURIComponent(docKey)}`, {
          errorMessage: 'Could not open this document',
          previewWindow: win,
          silent: true,
        });
        return;
      } catch (err) {
        if (url && !isDirectS3Url(url)) {
          window.open(url, '_blank', 'noopener,noreferrer');
          return;
        }
        toast.error(err?.message || 'Could not open this document');
        return;
      }
    }

    if (url && /^https?:\/\//i.test(url) && !isDirectS3Url(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    toast.error('No file uploaded yet — use Upload to add a PDF');
  }, [apiCrew?._id, crewId, liveProfile?.id]);

  const handleUploadCrewDocument = useCallback(async (docKey, file) => {
    if (viewOnly) return;
    const id = String(crewId || liveProfile?.id || apiCrew?._id || '').trim();
    if (!id || PORTAL_CREW_PROFILES[id]) {
      toast.error('Demo profile cannot upload documents');
      return;
    }
    if (!file) return;

    const allowed = /\.(pdf|jpe?g|png)$/i.test(file.name || '')
      || /^(application\/pdf|image\/(jpeg|png))$/i.test(file.type || '');
    if (!allowed) {
      toast.error('Only PDF, JPG, or PNG files are allowed');
      return;
    }

    setDocUploadingKey(docKey);
    try {
      const fd = new FormData();
      fd.append(docKey, file);
      await api.put(`/crew/${id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(`${crewDocumentTypeLabel(docKey)} uploaded`);
      await reloadCrewProfile();
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Upload failed');
    } finally {
      setDocUploadingKey('');
    }
  }, [apiCrew?._id, crewId, liveProfile?.id, reloadCrewProfile, viewOnly]);

  const openCertModalAdd = useCallback(() => {
    if (viewOnly) return;
    const id = String(crewId || '').trim();
    if (!id || PORTAL_CREW_PROFILES[id]) {
      toast.error('Demo profile cannot be edited');
      return;
    }
    setCertModalMode('add');
    setCertEditKey(null);
    setCertEditMeta(null);
    setCertViewScanName('');
    setCertForm(emptyCertForm());
    setCertModalOpen(true);
  }, [crewId, viewOnly]);

  const certFormFromRecord = useCallback((cert = {}) => ({
    certificateType: resolveCertTypeForForm(cert),
    certificateNumber: cert.certificateNumber || '',
    issuingAuthority: cert.issuingAuthority || '',
    countryOfIssue: cert.countryOfIssue || '',
    issueDate: toInputDate(cert.issueDate),
    expiryDate: toInputDate(cert.expiryDate),
    stcwRegulation: cert.stcwRegulation || 'N/A',
    scanFile: null,
  }), []);

  const openCertModalView = useCallback((cert) => {
    setCertModalMode('view');
    setCertEditKey(null);
    setCertEditMeta(null);
    setCertForm(certFormFromRecord(cert));
    const scanName = String(cert.scan?.fileName || cert.scan?.name || '').trim();
    setCertViewScanName(scanName);
    setCertModalOpen(true);
  }, [certFormFromRecord]);

  const openCertModalEdit = useCallback((cert, index) => {
    if (viewOnly) return;
    const meta = resolveCertificateEditKey(cert, index);
    setCertModalMode('edit');
    setCertEditKey(meta.key);
    setCertEditMeta(meta);
    setCertForm(certFormFromRecord(cert));
    setCertViewScanName('');
    setCertModalOpen(true);
  }, [certFormFromRecord, viewOnly]);

  const handleSaveCertificate = async () => {
    const id = String(crewId || liveProfile?.id || '').trim();
    if (!id) {
      toast.error('Crew id missing');
      return;
    }
    const typeLabel = certForm.certificateType.trim();
    if (!typeLabel) {
      toast.error('Certificate type is required');
      return;
    }
    if (!certForm.certificateNumber.trim()) {
      toast.error('Certificate number is required');
      return;
    }
    if (!certForm.issuingAuthority.trim()) {
      toast.error('Issuing authority is required');
      return;
    }
    if (!certForm.issueDate || !certForm.expiryDate) {
      toast.error('Issue and expiry dates are required');
      return;
    }

    const fd = new FormData();
    fd.append('crewId', id);
    fd.append('certificateType', typeLabel);
    fd.append('certificateTypeLabel', typeLabel);
    fd.append('certificateName', typeLabel);
    fd.append('certificateNumber', certForm.certificateNumber.trim());
    fd.append('issuingAuthority', certForm.issuingAuthority.trim());
    fd.append('countryOfIssue', certForm.countryOfIssue.trim());
    fd.append('issueDate', certForm.issueDate);
    fd.append('expiryDate', certForm.expiryDate);
    fd.append('stcwRegulation', certForm.stcwRegulation.trim() || 'N/A');
    fd.append('crewMemberOrVessel', liveProfile?.fullName || crew.fullName || '');
    if (certForm.scanFile) fd.append('scan', certForm.scanFile);
    if (certModalMode === 'edit' && certEditMeta?.originalNumber) {
      fd.append('originalCertificateNumber', certEditMeta.originalNumber);
    }
    if (certModalMode === 'edit' && certEditMeta?.collectionId) {
      fd.append('certificateId', certEditMeta.collectionId);
    }

    setCertSaving(true);
    try {
      if (certModalMode === 'edit' && certEditKey != null) {
        await updateCertificate(id, certEditKey, fd);
        toast.success('Certificate updated');
      } else {
        await uploadCertificate(id, fd);
        toast.success('Certificate added');
      }
      setCertModalOpen(false);
      await reloadCrewProfile();
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Failed to save certificate');
    } finally {
      setCertSaving(false);
    }
  };

  const certModalReadOnly = certModalMode === 'view';

  const vesselDisplay = crew.vessel === '—' ? '—' : crew.vessel;
  const roleLine = crew.vessel === '—' ? crew.rank : `${crew.rank} — ${crew.vessel}`;

  /** Empty → Add; after data → Edit */
  const sectionActionBtn = (hasData, { addLabel, editLabel, onAdd, onEdit, section }) => {
    if (viewOnly) return null;
    const label = hasData ? editLabel : addLabel;
    const onClick = hasData
      ? (onEdit || (() => openEditModal(section)))
      : (onAdd || (() => openEditModal(section)));
    return (
      <button type="button" className="tbtn pri" onClick={onClick}>
        <i className={`fa-solid ${hasData ? 'fa-pen-to-square' : 'fa-plus'}`} aria-hidden="true" style={{ marginRight: 6 }} />
        {label}
      </button>
    );
  };

  const generalInfoRowsLeft = [
    { label: 'Full Name:', content: <span className="co-profile-value co-profile-value-strong">{crew.fullName}</span> },
    { label: 'Rank:', content: <span className="co-profile-value">{crew.rank}</span> },
    { label: 'CDC / Seaman Book:', content: <span className="co-profile-value">{crew.cdc}</span> },
    { label: 'Nationality:', content: <span className="co-profile-value">{crew.nationality}</span> },
    {
      label: 'Date of Birth:',
      content: (
        <span className="co-profile-value">
          {crew.dob} (Age: {crew.age})
        </span>
      ),
    },
    {
      label: 'Passport:',
      content: (
        <span className="co-profile-value">
          {crew.passport} (Exp: {crew.passportExp})
        </span>
      ),
    },
    { label: 'Phone:', content: <span className="co-profile-value">{crew.phone}</span> },
  ];

  const generalInfoRowsRight = [
    { label: 'Email:', content: <span className="co-profile-value">{crew.email}</span> },
    {
      label: 'Current Vessel:',
      content: <span className="co-profile-value co-profile-value-accent">{vesselDisplay}</span>,
    },
    {
      label: 'Status:',
      content: <span className={`b ${crew.statusClass}`}>{crew.status}</span>,
    },
    { label: 'Contract Period:', content: <span className="co-profile-value">{crew.contractPeriod}</span> },
    { label: 'Sea Experience:', content: <span className="co-profile-value">{crew.seaExperience}</span> },
    {
      label: 'Oil Major Approvals:',
      content: Array.isArray(crew.approvals) && crew.approvals.length ? (
        crew.approvals.map((item) => (
          <span key={item.label} className={`b ${item.className}`} style={{ marginRight: '6px' }}>
            {item.label}
          </span>
        ))
      ) : (
        <span className="co-profile-value">—</span>
      ),
    },
    { label: 'Manning Agent:', content: <span className="co-profile-value">{crew.manningAgent}</span> },
  ];

  const renderProfileTable = (rows) => (
    <table className="co-profile-details-table">
      <tbody>
        {rows.map((row) => (
          <ProfileRow key={row.label} label={row.label}>
            {row.content}
          </ProfileRow>
        ))}
      </tbody>
    </table>
  );

  const renderPairedProfileTable = (leftRows, rightRows) => {
    const rowCount = Math.max(leftRows.length, rightRows.length);
    return (
      <table className="co-profile-details-table co-profile-details-table-paired">
        <tbody>
          {Array.from({ length: rowCount }, (_, index) => {
            const left = leftRows[index];
            const right = rightRows[index];
            return (
              <tr key={left?.label || right?.label || index}>
                {left ? (
                  <>
                    <td className="co-profile-label">{left.label}</td>
                    <td className="co-profile-field">{left.content}</td>
                  </>
                ) : (
                  <>
                    <td className="co-profile-label" aria-hidden="true">&nbsp;</td>
                    <td className="co-profile-field" aria-hidden="true">&nbsp;</td>
                  </>
                )}
                {right ? (
                  <>
                    <td className="co-profile-label co-profile-label-right">{right.label}</td>
                    <td className="co-profile-field">{right.content}</td>
                  </>
                ) : (
                  <>
                    <td className="co-profile-label co-profile-label-right" aria-hidden="true">&nbsp;</td>
                    <td className="co-profile-field" aria-hidden="true">&nbsp;</td>
                  </>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  const generalInfoPanel = (
    <div className="co-profile-layout">
      <div className="co-profile-details-panel card">
        {renderPairedProfileTable(generalInfoRowsLeft, generalInfoRowsRight)}
      </div>
      <div className="card co-profile-summary">
        <div className="co-profile-ava">{crew.initials}</div>
        <h3 className="co-profile-name">{crew.displayName}</h3>
        <p className="co-profile-role">{roleLine}</p>
        <p className="co-profile-updated">Last Updated: {crew.lastUpdated}</p>
        {!viewOnly && (
          <div className="co-profile-actions">
            {sectionActionBtn(true, {
              addLabel: 'Add Details',
              editLabel: 'Edit Profile',
              section: 'general',
            })}
            <button type="button" className="tbtn blue" onClick={() => window.print()}>
              Print Card
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const nok = sections.nextOfKin || {};
  const hasNok = Boolean(String(nok.fullName || '').trim());
  const nextOfKinPanel = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <h4 style={{ margin: 0 }}>Next of Kin Details</h4>
        {sectionActionBtn(hasNok, {
          addLabel: 'Add NOK',
          editLabel: 'Edit NOK',
          section: 'nok',
        })}
      </div>
      {hasNok ? (
        <table style={{ fontSize: 12 }}>
          <tbody>
            <ProfileRow label="Primary NOK:">
              <span className="co-profile-value co-profile-value-strong">
                {`${nok.fullName}${nok.relationship ? ` (${nok.relationship})` : ''}`}
              </span>
            </ProfileRow>
            <ProfileRow label="Contact:">
              <span className="co-profile-value">
                {[nok.phoneCountryCode, nok.phone].filter(Boolean).join(' ') || '—'}
              </span>
            </ProfileRow>
            <ProfileRow label="Email:">
              <span className="co-profile-value">{dash(nok.email)}</span>
            </ProfileRow>
            <ProfileRow label="Address:">
              <span className="co-profile-value">{dash(nok.address)}</span>
            </ProfileRow>
            <ProfileRow label="Relationship:">
              <span className="co-profile-value">{dash(nok.relationship)}</span>
            </ProfileRow>
            <ProfileRow label="Emergency Priority:">
              <span className="co-profile-value">{dash(nok.emergencyPriority)}</span>
            </ProfileRow>
          </tbody>
        </table>
      ) : (
        <div className="card" style={{ padding: 16, textAlign: 'center' }}>
          <p style={{ color: 'var(--text2)', margin: '0 0 12px' }}>No next of kin yet.</p>
          {sectionActionBtn(false, { addLabel: 'Add NOK', editLabel: 'Edit NOK', section: 'nok' })}
        </div>
      )}
    </div>
  );

  const bank = sections.bankDetails || {};
  const hasBank = Boolean(String(bank.bankName || bank.accountNumber || bank.holderName || '').trim());
  const bankPanel = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <h4 style={{ margin: 0 }}>Bank Account Details</h4>
        {sectionActionBtn(hasBank, {
          addLabel: 'Add Bank Details',
          editLabel: 'Edit Bank Details',
          section: 'bank',
        })}
      </div>
      {hasBank ? (
        <table style={{ fontSize: 12 }}>
          <tbody>
            <ProfileRow label="Bank Name:">
              <span className="co-profile-value">{dash(bank.bankName)}</span>
            </ProfileRow>
            <ProfileRow label="Account Name:">
              <span className="co-profile-value">{dash(bank.holderName)}</span>
            </ProfileRow>
            <ProfileRow label="Account No.:">
              <span className="co-profile-value">{maskAccount(bank.accountNumber)}</span>
            </ProfileRow>
            <ProfileRow label="SWIFT/BIC:">
              <span className="co-profile-value">{dash(bank.swiftCode)}</span>
            </ProfileRow>
            <ProfileRow label="Bank Address:">
              <span className="co-profile-value">{dash(bank.bankAddress)}</span>
            </ProfileRow>
            <ProfileRow label="Allotment Beneficiary:">
              <span className="co-profile-value">{dash(nok.allotmentBeneficiary)}</span>
            </ProfileRow>
          </tbody>
        </table>
      ) : (
        <div className="card" style={{ padding: 16, textAlign: 'center' }}>
          <p style={{ color: 'var(--text2)', margin: '0 0 12px' }}>No bank details yet.</p>
          {sectionActionBtn(false, {
            addLabel: 'Add Bank Details',
            editLabel: 'Edit Bank Details',
            section: 'bank',
          })}
        </div>
      )}
    </div>
  );

  const certRows = Array.isArray(sections.certificates) ? sections.certificates : [];
  const certFromLegacy = sections.certifications || {};
  const legacyCertRows = Object.entries(certFromLegacy)
    .filter(([, v]) => v && (v.issueDate || v.expiryDate))
    .map(([key, v]) => ({
      certificateTypeLabel: key.toUpperCase(),
      certificateNumber: '—',
      issuingAuthority: '—',
      issueDate: v.issueDate,
      expiryDate: v.expiryDate,
    }));
  const allCerts = certRows.length ? certRows : legacyCertRows;
  const hasCerts = allCerts.length > 0;

  const certificatesPanel = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <h4 style={{ margin: 0 }}>Certificates</h4>
        {!viewOnly && (
          <button type="button" className="tbtn pri" onClick={openCertModalAdd}>
            <i className="fa-solid fa-plus" aria-hidden="true" style={{ marginRight: 6 }} />
            {hasCerts ? 'Add more' : 'Add Certificate'}
          </button>
        )}
      </div>
      {hasCerts ? (
        <table className="co-profile-docs-table">
          <thead>
            <tr>
              <th>Certificate</th>
              <th>Number</th>
              <th>Issued By</th>
              <th>Issue Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allCerts.map((c, idx) => {
              const st = certStatus(c.expiryDate);
              return (
                <tr key={`${c._id || c.certificateNumber || c.certificateType || idx}`}>
                  <td style={{ fontWeight: 600 }}>
                    {c.certificateTypeLabel || c.certificateType || c.crewMemberOrVessel || 'Certificate'}
                  </td>
                  <td>{dash(c.certificateNumber)}</td>
                  <td>{dash(c.issuingAuthority || c.countryOfIssue)}</td>
                  <td>{formatDate(c.issueDate)}</td>
                  <td>{formatDate(c.expiryDate)}</td>
                  <td><span className={`b ${st.className}`}>{st.label}</span></td>
                  <td>
                    <div className="co-doc-actions co-cert-row-actions">
                      {!viewOnly ? (
                        <CrewProfileEditIconButton
                          onClick={() => openCertModalEdit(c, idx)}
                          title="Edit certificate"
                        />
                      ) : null}
                      <CrewProfileViewIconButton
                        onClick={() => openCertModalView(c)}
                        title="View certificate details"
                      />
                      <CrewProfilePdfIconButton
                        onClick={() => {
                          const previewWindow = openPreviewWindow();
                          void handleViewCertificate(c, idx, previewWindow);
                        }}
                        disabled={!certificateHasDocument(c)}
                        title={certificateHasDocument(c) ? 'View PDF' : 'No PDF uploaded'}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <div className="card" style={{ padding: 20, textAlign: 'center' }}>
          <p style={{ color: 'var(--text2)', margin: '0 0 14px' }}>
            No certificates on this crew yet.
          </p>
          {!viewOnly && (
            <button type="button" className="tbtn pri" onClick={openCertModalAdd}>
              <i className="fa-solid fa-plus" aria-hidden="true" style={{ marginRight: 6 }} />
              Add Certificate
            </button>
          )}
        </div>
      )}
    </div>
  );

  const travelRows = Array.isArray(sections.travel) ? sections.travel : [];
  const hasTravel = travelRows.length > 0;
  const travelPanel = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <h4 style={{ margin: 0 }}>Travel & Visas</h4>
        {sectionActionBtn(hasTravel, {
          addLabel: 'Add Travel',
          editLabel: 'Edit Travel',
          onAdd: () => toast('Add travel from crew registration / client profile editor for now'),
          onEdit: () => toast('Edit travel from crew registration / client profile editor for now'),
        })}
      </div>
      {hasTravel ? (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Purpose</th>
              <th>Visa</th>
              <th>Flight</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {travelRows.map((t, idx) => (
              <tr key={`travel-${idx}`}>
                <td>{formatDate(t.travelDate)}</td>
                <td>{dash(t.origin)}</td>
                <td>{dash(t.destination)}</td>
                <td>{dash(t.purpose)}</td>
                <td>{dash(t.visaType)}</td>
                <td>{dash(t.carrierFlight)}</td>
                <td>{dash(t.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="card" style={{ padding: 20, textAlign: 'center' }}>
          <p style={{ color: 'var(--text2)', margin: '0 0 14px' }}>No travel / visa history yet.</p>
          {sectionActionBtn(false, {
            addLabel: 'Add Travel',
            editLabel: 'Edit Travel',
            onAdd: () => toast('Add travel from crew registration / client profile editor for now'),
            onEdit: () => toast('Edit travel from crew registration / client profile editor for now'),
          })}
        </div>
      )}
    </div>
  );

  const docs = sections.documents || {};
  const documentRows = Object.entries(docs).map(([key, meta]) => ({
    key,
    label: crewDocumentTypeLabel(key),
    meta: meta || {},
  }));
  const hasDocs = documentRows.length > 0;
  const documentsPanel = (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <h4 style={{ margin: 0 }}>Document Files</h4>
      </div>
      {hasDocs ? (
        <table className="co-profile-docs-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>File</th>
              <th>Status</th>
              <th>Uploaded</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documentRows.map(({ key, label, meta }) => {
              const hasFile = crewDocumentHasFile(meta);
              const uploading = docUploadingKey === key;
              return (
                <tr key={key}>
                  <td style={{ fontWeight: 600 }}>{label}</td>
                  <td>{crewDocumentFileLabel(meta)}</td>
                  <td>
                    <span className={`b ${hasFile && meta.status !== 'pending' ? 'green' : 'gray'}`}>
                      {dash(meta.status || (hasFile ? 'available' : 'pending'))}
                    </span>
                  </td>
                  <td>{formatDate(meta.uploadedAt)}</td>
                  <td>
                    <div className="co-doc-actions">
                      {!viewOnly ? (
                        <>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                            style={{ display: 'none' }}
                            ref={(el) => {
                              docUploadInputRefs.current[key] = el;
                            }}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void handleUploadCrewDocument(key, file);
                              e.target.value = '';
                            }}
                          />
                          <button
                            type="button"
                            className="tbtn co-doc-upload-btn"
                            disabled={uploading}
                            onClick={() => docUploadInputRefs.current[key]?.click()}
                          >
                            <i className="fa-solid fa-upload" aria-hidden="true" />
                            {uploading ? 'Uploading…' : 'Upload'}
                          </button>
                        </>
                      ) : null}
                      <CrewProfilePdfIconButton
                        onClick={() => {
                          const previewWindow = openPreviewWindow();
                          void handleViewCrewDocument(key, meta, previewWindow);
                        }}
                        disabled={!hasFile}
                        title={hasFile ? 'View PDF' : 'Upload a file first'}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <div className="card" style={{ padding: 20, textAlign: 'center' }}>
          <p style={{ color: 'var(--text2)', margin: '0 0 14px' }}>No document slots on this crew profile yet.</p>
        </div>
      )}
    </div>
  );

  const tabPanels = {
    0: generalInfoPanel,
    1: nextOfKinPanel,
    2: bankPanel,
    3: certificatesPanel,
    4: travelPanel,
    5: documentsPanel,
  };

  const tabs = (structure?.tabs || []).filter(
    (tab) => !/employment|service history/i.test(String(tab.label || ''))
  );

  const headerAction = (() => {
    if (viewOnly) return null;
    if (activeTabIndex === 1) {
      return sectionActionBtn(hasNok, { addLabel: 'Add NOK', editLabel: 'Edit NOK', section: 'nok' });
    }
    if (activeTabIndex === 2) {
      return sectionActionBtn(hasBank, {
        addLabel: 'Add Bank Details',
        editLabel: 'Edit Bank Details',
        section: 'bank',
      });
    }
    if (activeTabIndex === 3) {
      return (
        <button type="button" className="tbtn pri" onClick={openCertModalAdd}>
          <i className="fa-solid fa-plus" aria-hidden="true" style={{ marginRight: 6 }} />
          {hasCerts ? 'Add more' : 'Add Certificate'}
        </button>
      );
    }
    if (activeTabIndex === 4) {
      return sectionActionBtn(hasTravel, {
        addLabel: 'Add Travel',
        editLabel: 'Edit Travel',
        onAdd: () => toast('Add travel from crew registration / client profile editor for now'),
        onEdit: () => toast('Edit travel from crew registration / client profile editor for now'),
      });
    }
    if (activeTabIndex === 5) {
      return null;
    }
    return sectionActionBtn(true, {
      addLabel: 'Add Details',
      editLabel: 'Edit Profile',
      section: 'general',
    });
  })();

  const certModal = certModalOpen && portalHost ? createPortal(
    <div
      className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget && !certSaving) setCertModalOpen(false);
      }}
    >
      <div className="co-modal-panel" style={{ maxWidth: 640 }}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i
                className={`fa-solid ${
                  certModalMode === 'view'
                    ? 'fa-eye'
                    : certModalMode === 'edit'
                      ? 'fa-pen-to-square'
                      : 'fa-plus'
                }`}
                aria-hidden="true"
              />
              {certModalMode === 'view'
                ? 'View Certificate'
                : certModalMode === 'edit'
                  ? 'Edit Certificate'
                  : 'Add Certificate'}
              {' — '}
              {crewProfileTitleName || crew.displayName}
            </h3>
            <button
              type="button"
              className="co-modal-close"
              aria-label="Close"
              disabled={certSaving}
              onClick={() => setCertModalOpen(false)}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body co-profile-form">
            <div className="form-row">
              <Field label="Certificate Type">
                <input
                  type="text"
                  value={certForm.certificateType}
                  placeholder="e.g. STCW Training Certificate, CoC, GMDSS"
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, certificateType: e.target.value }))}
                />
              </Field>
              <Field label="Certificate Number">
                <input
                  value={certForm.certificateNumber}
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, certificateNumber: e.target.value }))}
                />
              </Field>
            </div>
            <div className="form-row">
              <Field label="Issued By">
                <input
                  value={certForm.issuingAuthority}
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, issuingAuthority: e.target.value }))}
                />
              </Field>
              <Field label="Country of Issue">
                <input
                  value={certForm.countryOfIssue}
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, countryOfIssue: e.target.value }))}
                />
              </Field>
            </div>
            <div className="form-row">
              <Field label="Issue Date">
                <input
                  type="date"
                  value={certForm.issueDate}
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, issueDate: e.target.value }))}
                />
              </Field>
              <Field label="Expiry Date">
                <input
                  type="date"
                  value={certForm.expiryDate}
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, expiryDate: e.target.value }))}
                />
              </Field>
            </div>
            <div className="form-row">
              <Field label="STCW Regulation">
                <input
                  value={certForm.stcwRegulation}
                  readOnly={certModalReadOnly}
                  onChange={(e) => setCertForm((p) => ({ ...p, stcwRegulation: e.target.value }))}
                />
              </Field>
              {certModalReadOnly ? (
                <Field label="Uploaded Scan">
                  <input type="text" value={certViewScanName || '—'} readOnly />
                </Field>
              ) : (
                <Field label={certModalMode === 'edit' ? 'Replace Scan (optional)' : 'Scan / File (optional)'}>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => setCertForm((p) => ({ ...p, scanFile: e.target.files?.[0] || null }))}
                  />
                </Field>
              )}
            </div>
          </div>
          <div className="co-modal-footer">
            {certModalReadOnly ? (
              <button type="button" className="tbtn tbtn-primary" onClick={() => setCertModalOpen(false)}>
                Close
              </button>
            ) : (
              <>
                <button type="button" className="tbtn" disabled={certSaving} onClick={() => setCertModalOpen(false)}>
                  Cancel
                </button>
                <button type="button" className="tbtn tbtn-primary" disabled={certSaving} onClick={handleSaveCertificate}>
                  {certSaving ? 'Saving…' : (certModalMode === 'edit' ? 'Save Changes' : 'Add Certificate')}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    portalHost
  ) : null;

  const editModal = editOpen && portalHost ? createPortal(
    <div
      className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) setEditOpen(false);
      }}
    >
      <div className="co-modal-panel" style={{ maxWidth: 760 }}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
              Edit Crew Profile — {crew.displayName}
            </h3>
            <button
              type="button"
              className="co-modal-close"
              aria-label="Close"
              disabled={saving}
              onClick={() => setEditOpen(false)}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body">
            <div className="tabs" style={{ marginBottom: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { id: 'general', label: 'General / Contact' },
                { id: 'nok', label: 'Next of Kin' },
                { id: 'bank', label: 'Bank Details' },
              ].map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  className={`tb${editSection === sec.id ? ' active' : ''}`}
                  onClick={() => setEditSection(sec.id)}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            {editSection === 'general' && (
              <>
                <div className="form-row">
                  <Field label="Full Name">
                    <input value={editForm.fullName} onChange={(e) => handleEditField('fullName', e.target.value)} />
                  </Field>
                  <Field label="Rank">
                    <input value={editForm.rank} onChange={(e) => handleEditField('rank', e.target.value)} />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Nationality">
                    <input value={editForm.nationality} onChange={(e) => handleEditField('nationality', e.target.value)} />
                  </Field>
                  <Field label="Date of Birth">
                    <input type="date" value={editForm.dateOfBirth} onChange={(e) => handleEditField('dateOfBirth', e.target.value)} />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Phone">
                    <input value={editForm.phone} onChange={(e) => handleEditField('phone', e.target.value)} />
                  </Field>
                  <Field label="Country Code">
                    <input value={editForm.phoneCountryCode} onChange={(e) => handleEditField('phoneCountryCode', e.target.value)} placeholder="+91" />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Email">
                    <input type="email" value={editForm.email} onChange={(e) => handleEditField('email', e.target.value)} />
                  </Field>
                  <Field label="Status">
                    <select value={editForm.operationalStatus} onChange={(e) => handleEditField('operationalStatus', e.target.value)}>
                      <option value="">Keep current</option>
                      <option value="available">Available</option>
                      <option value="onboard">On Board</option>
                      <option value="on_leave">On Leave</option>
                    </select>
                  </Field>
                </div>
              </>
            )}

            {editSection === 'nok' && (
              <>
                <div className="form-row">
                  <Field label="NOK Full Name">
                    <input value={editForm.nextOfKinFullName} onChange={(e) => handleEditField('nextOfKinFullName', e.target.value)} />
                  </Field>
                  <Field label="Relationship">
                    <input value={editForm.nextOfKinRelationship} onChange={(e) => handleEditField('nextOfKinRelationship', e.target.value)} />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="NOK Phone">
                    <input value={editForm.nextOfKinPhone} onChange={(e) => handleEditField('nextOfKinPhone', e.target.value)} />
                  </Field>
                  <Field label="NOK Email">
                    <input value={editForm.nextOfKinEmail} onChange={(e) => handleEditField('nextOfKinEmail', e.target.value)} />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Address">
                    <input value={editForm.nextOfKinAddress} onChange={(e) => handleEditField('nextOfKinAddress', e.target.value)} />
                  </Field>
                  <Field label="Emergency Priority">
                    <input value={editForm.nextOfKinEmergencyPriority} onChange={(e) => handleEditField('nextOfKinEmergencyPriority', e.target.value)} placeholder="Primary" />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Allotment Beneficiary">
                    <input value={editForm.nextOfKinAllotmentBeneficiary} onChange={(e) => handleEditField('nextOfKinAllotmentBeneficiary', e.target.value)} />
                  </Field>
                </div>
              </>
            )}

            {editSection === 'bank' && (
              <>
                <div className="form-row">
                  <Field label="Bank Name">
                    <input value={editForm.bankName} onChange={(e) => handleEditField('bankName', e.target.value)} />
                  </Field>
                  <Field label="Account Holder">
                    <input value={editForm.bankAccountHolderName} onChange={(e) => handleEditField('bankAccountHolderName', e.target.value)} />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Account Number">
                    <input value={editForm.bankAccountNumber} onChange={(e) => handleEditField('bankAccountNumber', e.target.value)} />
                  </Field>
                  <Field label="SWIFT / BIC">
                    <input value={editForm.bankSwiftCode} onChange={(e) => handleEditField('bankSwiftCode', e.target.value)} />
                  </Field>
                </div>
                <div className="form-row">
                  <Field label="Bank Address">
                    <input value={editForm.bankAddress} onChange={(e) => handleEditField('bankAddress', e.target.value)} />
                  </Field>
                </div>
              </>
            )}
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn" disabled={saving} onClick={() => setEditOpen(false)}>
              Cancel
            </button>
            <button type="button" className="tbtn tbtn-primary" disabled={saving} onClick={handleSaveEdit}>
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  ) : null;

  return (
    <div className="screen active portal-crew-profile-detail" id={screenId} ref={panelRef}>
      <div className="card co-screen-card">
        <div className="co-screen-header">
          <div className="sh co-profile-detail-header">
            <div className="co-profile-detail-header-content">
              <button
                type="button"
                className="tbtn co-profile-back-btn"
                data-nav-screen={backScreenId}
              >
                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                Back
              </button>
              <h2>
                <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }} aria-hidden="true" />
                Crew Profile{crewProfileTitleName ? ` — ${crewProfileTitleName}` : ''}
              </h2>
            </div>
            {!viewOnly && (
              <div className="sh-actions">
                {headerAction}
                <button type="button" className="tbtn blue" onClick={() => window.print()}>
                  Print Card
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="co-screen-tabs tabs">
          {tabs.map((tab) => (
            <button
              key={`${tab.group}-${tab.index}`}
              type="button"
              className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
              onClick={() => setActiveTabIndex(tab.index)}
            >
              {decodeHtml(tab.label)}
            </button>
          ))}
        </div>

        <div className="co-screen-body">
          {loadError ? (
            <div className="card" style={{ padding: 16, color: 'var(--danger)' }}>
              {loadError}
            </div>
          ) : null}
          {loading && !liveProfile && !profileRow ? (
            <div className="card" style={{ padding: 16, color: 'var(--text2)' }}>
              Loading crew profile…
            </div>
          ) : (
            Object.keys(tabPanels).map((key) => {
              const index = Number(key);
              return (
                <div
                  key={`live-tab-${index}`}
                  className={`tp${activeTabIndex === index ? ' active' : ''}`}
                  id={`cpf-${index}`}
                >
                  {tabPanels[index]}
                </div>
              );
            })
          )}
        </div>
      </div>
      {certModal}
      {editModal}
    </div>
  );
};

export default PortalCrewProfileDetail;
