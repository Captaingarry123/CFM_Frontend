import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { FileText, Upload, Lock, AlertCircle, AlertTriangle, Unlock, X } from 'lucide-react';
import './DailyCrewList.css';

const INCIDENT_TYPE_OPTIONS = [
  'Fatality',
  'Serious Injury / Lost Time Injury (LTI)',
  'Medical Treatment Case (MTC)',
  'First Aid Case (FAC)',
  'Near Miss (No Injury / Damage)',
  'Dangerous Occurrence',
  'Property / Equipment Damage',
  'Vessel Damage',
  'Environmental Incident / Pollution',
  'Fire / Explosion',
  'Collision / Allision / Grounding',
  'Cargo Incident',
  'Security Incident',
  'Welfare / Safeguarding Incident',
  'Unsafe Act Observed',
  'Unsafe Condition Identified',
  'Other'
];

const SEVERITY_OPTIONS = [
  'CRITICAL — Fatality / Major Injury / Pollution',
  'HIGH — LTI / Significant Damage / Near-Fatality',
  'MEDIUM — MTC / Minor Damage / Near-Miss',
  'LOW — First Aid / Minor Observation'
];

const NOTIFICATION_OPTIONS = [
  'Master — Immediately',
  'DPA (Designated Person Ashore) — Immediately',
  'Flag State Authority',
  'Port State Control',
  'P&I Club',
  'Class Society',
  'MLC Compliance Officer',
  'Next of Kin (if injury)'
];

const CrewReports = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('Appraisal');
  const [reportType, setReportType] = useState('Appraisal');
  const [formData, setFormData] = useState({
    crew: '',
    appraisalDate: '',
    incidentDate: '',
    accidentDate: '',
    crewInvolved: [],
    affectedCrew: [],
    remarks: '',
    reportFile: null,
    supportingDocuments: [],
    appraisalReferenceNo: '',
    appraiserRole: 'Master',
    crewFullName: '',
    crewRankRating: '',
    crewNationality: '',
    crewDateOfBirth: '',
    crewPassportNo: '',
    crewCdcNo: '',
    appraisalVesselName: '',
    appraisalFlagState: '',
    signOnDate: '',
    signOffDate: '',
    contractDuration: '',
    appraisalDateDetailed: '',
    appraiserFullName: '',
    appraiserRankDesignation: '',
    appraiserVessel: '',
    dateOfAppraisal: '',
    performanceAssessmentDetails: '',
    overallPerformanceRating: '',
    recommendation: '',
    generalComments: '',
    appraiserNameDate: '',
    crewAcknowledgementNameDate: '',
    hrReviewNameDate: '',
    appraiserSignatureFile: null,
    crewAcknowledgementSignatureFile: null,
    mlcComplianceSignatureFile: null,
    reportReferenceNo: '',
    dateTimeOfReport: '',
    reportedByName: '',
    reportedByRank: '',
    incidentDateTime: '',
    locationOnVessel: '',
    vesselName: '',
    imoNumber: '',
    flagState: '',
    positionAtIncident: '',
    portSeaArea: '',
    weatherConditions: '',
    seaState: '',
    visibility: '',
    vesselSpeed: '',
    vesselActivity: '',
    incidentTypes: [],
    incidentTypeOther: '',
    severityLevel: '',
    notifications: [],
    detailedDescription: '',
    unsafeActs: '',
    unsafeConditions: '',
    why1: '',
    why2: '',
    why3: '',
    why4: '',
    why5: '',
    rootCause: '',
    contributingFactors: '',
    correctiveActions: '',
    witnessStatements: '',
    evidenceSummary: '',
    notificationLog: '',
    mastersSummary: '',
    lessonsLearned: '',
    immediateActionsTaken: '',
    mastersAssessment: '',
    investigationComplete: '',
    reportSubmittedToDpa: '',
    crewNamesText: '',
    personReportingName: '',
    personReportingDate: '',
    masterName: '',
    masterSignDate: '',
    dpaName: '',
    dpaSignDate: '',
    personReportingSignature: null,
    masterSignature: null,
    dpaSignature: null
  });
  const [crewList, setCrewList] = useState([]);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [unlockReason, setUnlockReason] = useState('');
  const [tablePage, setTablePage] = useState(1);
  const [activeFormSection, setActiveFormSection] = useState('basic');
  const [activeAppraisalSection, setActiveAppraisalSection] = useState('a');
  const [showCrewDropdown, setShowCrewDropdown] = useState(false);
  const rowsPerPage = 10;
  const sectionKeys = ['basic', 'classification', 'persons', 'causes', 'actions', 'files', 'signature'];
  const appraisalSectionKeys = ['a', 'b', 'c', 'd', 'e'];
  const formScrollRef = useRef(null);
  const sectionRefs = useRef({});
  const appraisalFormScrollRef = useRef(null);
  const appraisalSectionRefs = useRef({});
  const crewDropdownRef = useRef(null);

  useEffect(() => {
    loadReports();
    loadCrewList();
  }, []);

  useEffect(() => {
    if (!showModal) return;
    if (reportType !== 'Incident' && reportType !== 'Accident') return;

    setFormData((prev) => ({
      ...prev,
      reportReferenceNo: getNextIncidentReference()
    }));
  }, [showModal, reportType, reports]);

  useEffect(() => {
    if (!showCrewDropdown) return undefined;
    const handleClickOutside = (event) => {
      if (crewDropdownRef.current && !crewDropdownRef.current.contains(event.target)) {
        setShowCrewDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showCrewDropdown]);

  const loadCrewList = async () => {
    try {
      const toIsoDate = (value) => {
        if (!value) return '';
        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().split('T')[0];
      };
      const normalizeDailyCrew = (item) => {
        const baseCrew = item?.crew || {};
        const id = baseCrew._id || item?.crewId || item?._id;
        if (!id) return null;
        return {
          _id: String(id),
          fullName: baseCrew.fullName || item?.fullName || '',
          rank: item?.rankOrRating || baseCrew.rank || item?.rank || '',
          nationality: baseCrew.nationality || item?.nationality || '',
          dateOfBirth: toIsoDate(baseCrew.dateOfBirth || item?.dateOfBirth)
        };
      };

      let mergedCrew = [];
      try {
        const savedDatesRes = await api.get('/vessel/daily-crew-list-dates');
        const savedDates = savedDatesRes?.data?.dates || [];
        const latestDate = savedDates?.[0]?.date;
        if (latestDate) {
          const dailyListRes = await api.get(`/vessel/daily-crew-list/${latestDate}`);
          const dailyCrew = (dailyListRes?.data?.crewList || [])
            .map(normalizeDailyCrew)
            .filter(Boolean);
          mergedCrew = [...dailyCrew];
        }
      } catch (dailyCrewError) {
        console.error('Load daily crew list for appraisal error:', dailyCrewError);
      }

      const fallbackRes = await api.get('/vessel/crew-list');
      const fallbackCrew = (fallbackRes?.data || [])
        .map((assignment) => assignment?.crew)
        .filter(Boolean)
        .map((crew) => ({
          _id: String(crew._id),
          fullName: crew.fullName || '',
          rank: crew.rank || '',
          nationality: crew.nationality || '',
          dateOfBirth: toIsoDate(crew.dateOfBirth)
        }));
      mergedCrew = [...mergedCrew, ...fallbackCrew];

      const uniqueById = mergedCrew.filter(
        (crew, index, arr) => arr.findIndex((item) => item._id === crew._id) === index
      );
      setCrewList(uniqueById);
    } catch (error) {
      console.error('Load crew list error:', error);
    }
  };

  const handleAppraisalCrewChange = (selectedCrewId) => {
    const selectedCrew = crewList.find((crew) => String(crew._id) === String(selectedCrewId));
    setFormData((prev) => ({
      ...prev,
      crew: selectedCrewId,
      crewFullName: selectedCrew?.fullName || prev.crewFullName,
      crewRankRating: selectedCrew?.rank || prev.crewRankRating,
      crewNationality: selectedCrew?.nationality || prev.crewNationality,
      crewDateOfBirth: selectedCrew?.dateOfBirth || prev.crewDateOfBirth
    }));
    setShowCrewDropdown(false);
  };

  const loadReports = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vessel/crew-reports');
      setReports(response.data);
    } catch (error) {
      console.error('Load reports error:', error);
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e, type) => {
    if (type === 'reportFile') {
      setFormData({ ...formData, reportFile: e.target.files[0] });
    } else if (type === 'supportingDocuments') {
      setFormData({
        ...formData,
        supportingDocuments: Array.from(e.target.files)
      });
    } else if (type === 'evidence') {
      setFormData({
        ...formData,
        supportingDocuments: Array.from(e.target.files) // Use same field for evidence
      });
    } else if (type === 'personReportingSignature') {
      setFormData({ ...formData, personReportingSignature: e.target.files[0] });
    } else if (type === 'masterSignature') {
      setFormData({ ...formData, masterSignature: e.target.files[0] });
    } else if (type === 'dpaSignature') {
      setFormData({ ...formData, dpaSignature: e.target.files[0] });
    } else if (type === 'appraiserSignatureFile') {
      setFormData({ ...formData, appraiserSignatureFile: e.target.files[0] });
    } else if (type === 'crewAcknowledgementSignatureFile') {
      setFormData({ ...formData, crewAcknowledgementSignatureFile: e.target.files[0] });
    } else if (type === 'mlcComplianceSignatureFile') {
      setFormData({ ...formData, mlcComplianceSignatureFile: e.target.files[0] });
    }
  };

  const handleMultiCheckbox = (key, value) => {
    const currentValues = formData[key] || [];
    const exists = currentValues.includes(value);
    const nextValues = exists
      ? currentValues.filter((item) => item !== value)
      : [...currentValues, value];
    setFormData({ ...formData, [key]: nextValues });
  };

  const getNextIncidentReference = () => {
    const maxRefNumber = reports.reduce((max, report) => {
      const reportRef =
        report.incident?.detailedIncidentForm?.reportReferenceNo ||
        report.accident?.detailedIncidentForm?.reportReferenceNo ||
        '';
      const match = reportRef.match(/CDX-RPT-INC-(\d+)/i);
      if (!match) return max;
      const currentNumber = Number(match[1]);
      if (Number.isNaN(currentNumber)) return max;
      return Math.max(max, currentNumber);
    }, 0);

    return `CDX-RPT-INC-${String(maxRefNumber + 1).padStart(3, '0')}`;
  };

  const buildIncidentDetailsPayload = () => ({
    reportReferenceNo: formData.reportReferenceNo,
    dateTimeOfReport: formData.dateTimeOfReport,
    reportedByName: formData.reportedByName,
    reportedByRank: formData.reportedByRank,
    incidentDateTime: formData.incidentDateTime,
    locationOnVessel: formData.locationOnVessel,
    vesselName: formData.vesselName,
    imoNumber: formData.imoNumber,
    flagState: formData.flagState,
    positionAtIncident: formData.positionAtIncident,
    portSeaArea: formData.portSeaArea,
    weatherConditions: formData.weatherConditions,
    seaState: formData.seaState,
    visibility: formData.visibility,
    vesselSpeed: formData.vesselSpeed,
    vesselActivity: formData.vesselActivity,
    incidentTypes: formData.incidentTypes,
    incidentTypeOther: formData.incidentTypeOther,
    severityLevel: formData.severityLevel,
    notifications: formData.notifications,
    detailedDescription: formData.detailedDescription,
    unsafeActs: formData.unsafeActs,
    unsafeConditions: formData.unsafeConditions,
    why1: formData.why1,
    why2: formData.why2,
    why3: formData.why3,
    why4: formData.why4,
    why5: formData.why5,
    rootCause: formData.rootCause,
    contributingFactors: formData.contributingFactors,
    correctiveActions: formData.correctiveActions,
    witnessStatements: formData.witnessStatements,
    evidenceSummary: formData.evidenceSummary,
    notificationLog: formData.notificationLog,
    mastersSummary: formData.mastersSummary,
    lessonsLearned: formData.lessonsLearned,
    immediateActionsTaken: formData.immediateActionsTaken,
    mastersAssessment: formData.mastersAssessment,
    investigationComplete: formData.investigationComplete,
    reportSubmittedToDpa: formData.reportSubmittedToDpa,
    crewNamesText: formData.crewNamesText,
    personReportingName: formData.personReportingName,
    personReportingDate: formData.personReportingDate,
    masterName: formData.masterName,
    masterSignDate: formData.masterSignDate,
    dpaName: formData.dpaName,
    dpaSignDate: formData.dpaSignDate
  });

  const buildAppraisalDetailsPayload = () => ({
    reportReferenceNo: formData.appraisalReferenceNo,
    appraiserRole: formData.appraiserRole,
    crewFullName: formData.crewFullName,
    crewRankRating: formData.crewRankRating,
    crewNationality: formData.crewNationality,
    crewDateOfBirth: formData.crewDateOfBirth,
    crewPassportNo: formData.crewPassportNo,
    crewCdcNo: formData.crewCdcNo,
    appraisalVesselName: formData.appraisalVesselName,
    appraisalFlagState: formData.appraisalFlagState,
    signOnDate: formData.signOnDate,
    signOffDate: formData.signOffDate,
    contractDuration: formData.contractDuration,
    appraisalDate: formData.appraisalDateDetailed || formData.appraisalDate,
    appraiserFullName: formData.appraiserFullName,
    appraiserRankDesignation: formData.appraiserRankDesignation,
    appraiserVessel: formData.appraiserVessel,
    dateOfAppraisal: formData.dateOfAppraisal,
    performanceAssessmentDetails: formData.performanceAssessmentDetails,
    overallPerformanceRating: formData.overallPerformanceRating,
    recommendation: formData.recommendation,
    generalComments: formData.generalComments,
    appraiserNameDate: formData.appraiserNameDate,
    crewAcknowledgementNameDate: formData.crewAcknowledgementNameDate,
    hrReviewNameDate: formData.hrReviewNameDate
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formDataToSend = new FormData();
      const selectedCategory =
        reportType === 'Accident' ? 'Accident' : reportType === 'Incident' ? 'Incident' : 'Appraisal';
      
      if (selectedCategory === 'Appraisal') {
        if (!formData.crew) {
          toast.error('Please select crew member');
          setLoading(false);
          return;
        }
        formDataToSend.append('crew', formData.crew);
        formDataToSend.append('appraisalDate', formData.appraisalDateDetailed || formData.appraisalDate);
        formDataToSend.append('remarks', formData.remarks);
        formDataToSend.append(
          'detailedAppraisalForm',
          JSON.stringify(buildAppraisalDetailsPayload())
        );
        formData.appraiserSignatureFile &&
          formDataToSend.append('appraiserSignatureFile', formData.appraiserSignatureFile);
        formData.crewAcknowledgementSignatureFile &&
          formDataToSend.append(
            'crewAcknowledgementSignatureFile',
            formData.crewAcknowledgementSignatureFile
          );
        formData.mlcComplianceSignatureFile &&
          formDataToSend.append('mlcComplianceSignatureFile', formData.mlcComplianceSignatureFile);
        
        await api.post('/vessel/crew-reports/appraisal', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else if (selectedCategory === 'Incident') {
        const crewInvolvedSelection = formData.crewInvolved;
        formDataToSend.append('incidentDate', formData.incidentDate);
        formDataToSend.append('crewInvolved', JSON.stringify(crewInvolvedSelection));
        formData.reportFile && formDataToSend.append('reportFile', formData.reportFile);
        formDataToSend.append(
          'detailedIncidentForm',
          JSON.stringify(buildIncidentDetailsPayload())
        );
        formData.personReportingSignature &&
          formDataToSend.append('personReportingSignature', formData.personReportingSignature);
        formData.masterSignature && formDataToSend.append('masterSignature', formData.masterSignature);
        formData.dpaSignature && formDataToSend.append('dpaSignature', formData.dpaSignature);
        formData.supportingDocuments.forEach((file, index) => {
          formDataToSend.append('supportingDocuments', file);
        });
        
        await api.post('/vessel/crew-reports/incident', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else if (selectedCategory === 'Accident') {
        const affectedCrewSelection = formData.affectedCrew;
        formDataToSend.append('accidentDate', formData.accidentDate);
        formDataToSend.append('affectedCrew', JSON.stringify(affectedCrewSelection));
        formData.reportFile && formDataToSend.append('reportFile', formData.reportFile);
        formDataToSend.append(
          'detailedIncidentForm',
          JSON.stringify(buildIncidentDetailsPayload())
        );
        formData.personReportingSignature &&
          formDataToSend.append('personReportingSignature', formData.personReportingSignature);
        formData.masterSignature && formDataToSend.append('masterSignature', formData.masterSignature);
        formData.dpaSignature && formDataToSend.append('dpaSignature', formData.dpaSignature);
        formData.supportingDocuments.forEach((file, index) => {
          formDataToSend.append('evidence', file);
        });
        
        await api.post('/vessel/crew-reports/accident', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      toast.success(`${reportType} report submitted successfully`);
      setShowModal(false);
      resetForm();
      loadReports();
    } catch (error) {
      console.error('Submit error:', error);
      toast.error(`Failed to submit ${reportType} report`);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      crew: '',
      appraisalDate: '',
      incidentDate: '',
      accidentDate: '',
      crewInvolved: [],
      affectedCrew: [],
      remarks: '',
      reportFile: null,
      supportingDocuments: [],
      appraisalReferenceNo: '',
      appraiserRole: 'Master',
      crewFullName: '',
      crewRankRating: '',
      crewNationality: '',
      crewDateOfBirth: '',
      crewPassportNo: '',
      crewCdcNo: '',
      appraisalVesselName: '',
      appraisalFlagState: '',
      signOnDate: '',
      signOffDate: '',
      contractDuration: '',
      appraisalDateDetailed: '',
      appraiserFullName: '',
      appraiserRankDesignation: '',
      appraiserVessel: '',
      dateOfAppraisal: '',
      performanceAssessmentDetails: '',
      overallPerformanceRating: '',
      recommendation: '',
      generalComments: '',
      appraiserNameDate: '',
      crewAcknowledgementNameDate: '',
      hrReviewNameDate: '',
      appraiserSignatureFile: null,
      crewAcknowledgementSignatureFile: null,
      mlcComplianceSignatureFile: null,
      reportReferenceNo: '',
      dateTimeOfReport: '',
      reportedByName: '',
      reportedByRank: '',
      incidentDateTime: '',
      locationOnVessel: '',
      vesselName: '',
      imoNumber: '',
      flagState: '',
      positionAtIncident: '',
      portSeaArea: '',
      weatherConditions: '',
      seaState: '',
      visibility: '',
      vesselSpeed: '',
      vesselActivity: '',
      incidentTypes: [],
      incidentTypeOther: '',
      severityLevel: '',
      notifications: [],
      detailedDescription: '',
      unsafeActs: '',
      unsafeConditions: '',
      why1: '',
      why2: '',
      why3: '',
      why4: '',
      why5: '',
      rootCause: '',
      contributingFactors: '',
      correctiveActions: '',
      witnessStatements: '',
      evidenceSummary: '',
      notificationLog: '',
      mastersSummary: '',
      lessonsLearned: '',
      immediateActionsTaken: '',
      mastersAssessment: '',
      investigationComplete: '',
      reportSubmittedToDpa: '',
      crewNamesText: '',
      personReportingName: '',
      personReportingDate: '',
      masterName: '',
      masterSignDate: '',
      dpaName: '',
      dpaSignDate: '',
      personReportingSignature: null,
      masterSignature: null,
      dpaSignature: null
    });
  };

  const getReportIcon = (type) => {
    switch (type) {
      case 'Appraisal':
        return <FileText className="h-5 w-5" />;
      case 'Incident':
        return <AlertCircle className="h-5 w-5" />;
      case 'Accident':
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const handleUnlockRequest = async () => {
    if (!unlockReason.trim()) {
      toast.error('Please provide a reason for unlock request');
      return;
    }
    if (!selectedReport) {
      toast.error('No report selected');
      return;
    }
    try {
      setLoading(true);
      await api.post('/vessel/unlock-request', {
        documentType: 'CrewReport',
        documentId: selectedReport._id,
        reason: unlockReason
      });
      
      toast.success('Unlock request submitted successfully');
      setShowUnlockModal(false);
      setSelectedReport(null);
      setUnlockReason('');
    } catch (error) {
      console.error('Unlock request error:', error);
      toast.error('Failed to submit unlock request');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredReports = () => {
    if (activeTab === 'Incident & Accident') {
      return reports.filter((r) => r.reportType === 'Incident' || r.reportType === 'Accident');
    }
    return reports.filter((r) => r.reportType === 'Appraisal');
  };

  const filteredReports = getFilteredReports();
  const incidentAccidentReports = reports.filter(
    (r) => r.reportType === 'Incident' || r.reportType === 'Accident'
  );
  const totalPages = Math.max(1, Math.ceil(filteredReports.length / rowsPerPage));
  const tableStartIndex = (tablePage - 1) * rowsPerPage;
  const paginatedReports = filteredReports.slice(tableStartIndex, tableStartIndex + rowsPerPage);

  useEffect(() => {
    setTablePage(1);
  }, [activeTab, reports.length]);

  useEffect(() => {
    if (tablePage > totalPages) {
      setTablePage(totalPages);
    }
  }, [tablePage, totalPages]);

  const handleFormScroll = () => {
    const container = formScrollRef.current;
    if (!container) return;

    let currentSection = 'basic';
    for (const key of sectionKeys) {
      const element = sectionRefs.current[key];
      if (!element) continue;
      const top = element.offsetTop - container.scrollTop;
      if (top <= 120) {
        currentSection = key;
      }
    }
    setActiveFormSection(currentSection);
  };

  const scrollToSection = (key) => {
    const target = sectionRefs.current[key];
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveFormSection(key);
  };

  const handleAppraisalFormScroll = () => {
    const container = appraisalFormScrollRef.current;
    if (!container) return;

    let currentSection = 'a';
    for (const key of appraisalSectionKeys) {
      const element = appraisalSectionRefs.current[key];
      if (!element) continue;
      const top = element.offsetTop - container.scrollTop;
      if (top <= 120) {
        currentSection = key;
      }
    }
    setActiveAppraisalSection(currentSection);
  };

  const scrollToAppraisalSection = (key) => {
    const target = appraisalSectionRefs.current[key];
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveAppraisalSection(key);
  };

  const getCrewReportMeta = (report) => {
    const detailedForm = report.incident?.detailedIncidentForm || report.accident?.detailedIncidentForm || {};
    const crewArray =
      report.reportType === 'Incident'
        ? report.incident?.crewInvolved || []
        : report.reportType === 'Accident'
          ? report.accident?.affectedCrew || []
          : [];

    return {
      crewNames:
        report.reportType === 'Appraisal'
          ? report.appraisal?.crew?.fullName ||
            report.appraisal?.detailedAppraisalForm?.crewFullName ||
            'N/A'
          : crewArray.length > 0
            ? crewArray.map((c) => c.fullName || c.name || '').filter(Boolean).join(', ')
            : detailedForm.crewNamesText || 'N/A',
      reportDate:
        report.reportType === 'Appraisal'
          ? report.appraisal?.appraisalDate || report.createdAt
          : report.reportType === 'Incident'
            ? report.incident?.incidentDate || report.createdAt
            : report.accident?.accidentDate || report.createdAt,
      reportReferenceNo:
        report.reportType === 'Appraisal'
          ? report.appraisal?.detailedAppraisalForm?.reportReferenceNo || 'Pending Ref'
          : detailedForm.reportReferenceNo || 'Pending Ref',
      reportedByName:
        report.reportType === 'Appraisal'
          ? report.appraisal?.detailedAppraisalForm?.appraiserFullName || report.submittedBy?.fullName || 'N/A'
          : detailedForm.reportedByName || report.submittedBy?.fullName || 'N/A',
      severityLevel:
        report.reportType === 'Appraisal'
          ? report.appraisal?.detailedAppraisalForm?.overallPerformanceRating || '3 — Satisfactory'
          : detailedForm.severityLevel || 'MEDIUM — MTC / Minor Damage / Near-Miss'
    };
  };

  const buildIncidentAccidentTrend = (sourceReports, monthsCount = 6) => {
    const trendMap = new Map();
    const monthKeys = [];

    for (let index = monthsCount - 1; index >= 0; index -= 1) {
      const cursor = new Date();
      cursor.setDate(1);
      cursor.setHours(0, 0, 0, 0);
      cursor.setMonth(cursor.getMonth() - index);
      const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}`;
      monthKeys.push(key);
      trendMap.set(key, {
        month: cursor.toLocaleString('default', { month: 'short' }),
        incident: 0,
        accident: 0
      });
    }

    sourceReports.forEach((report) => {
      const reportDate =
        report.reportType === 'Incident'
          ? report.incident?.incidentDate || report.createdAt
          : report.accident?.accidentDate || report.createdAt;
      const dateObj = new Date(reportDate);
      if (Number.isNaN(dateObj.getTime())) return;
      const key = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
      if (!trendMap.has(key)) return;
      const current = trendMap.get(key);
      if (report.reportType === 'Incident') {
        current.incident += 1;
      } else if (report.reportType === 'Accident') {
        current.accident += 1;
      }
    });

    return monthKeys.map((key) => trendMap.get(key));
  };

  const buildAppraisalTrend = (sourceReports, monthsCount = 6) => {
    const trendMap = new Map();
    const monthKeys = [];

    for (let index = monthsCount - 1; index >= 0; index -= 1) {
      const cursor = new Date();
      cursor.setDate(1);
      cursor.setHours(0, 0, 0, 0);
      cursor.setMonth(cursor.getMonth() - index);
      const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}`;
      monthKeys.push(key);
      trendMap.set(key, {
        month: cursor.toLocaleString('default', { month: 'short' }),
        appraisal: 0
      });
    }

    sourceReports.forEach((report) => {
      const reportDate = report.appraisal?.appraisalDate || report.createdAt;
      const dateObj = new Date(reportDate);
      if (Number.isNaN(dateObj.getTime())) return;
      const key = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
      if (!trendMap.has(key)) return;
      const current = trendMap.get(key);
      current.appraisal += 1;
    });

    return monthKeys.map((key) => trendMap.get(key));
  };

  const trendData = buildIncidentAccidentTrend(incidentAccidentReports);
  const appraisalReports = reports.filter((r) => r.reportType === 'Appraisal');
  const appraisalTrendData = buildAppraisalTrend(appraisalReports);
  const trendMax = Math.max(1, ...trendData.map((point) => Math.max(point.incident, point.accident)));
  const appraisalTrendMax = Math.max(1, ...appraisalTrendData.map((point) => point.appraisal));
  const chartWidth = 520;
  const chartHeight = 260;
  const chartPadding = 34;
  const chartInnerWidth = chartWidth - chartPadding * 2;
  const chartInnerHeight = chartHeight - chartPadding * 2;
  const pointGap = trendData.length > 1 ? chartInnerWidth / (trendData.length - 1) : chartInnerWidth;
  const getX = (index) => chartPadding + index * pointGap;
  const getY = (value) =>
    chartPadding + chartInnerHeight - (value / trendMax) * chartInnerHeight;
  const incidentPoints = trendData.map((point, index) => `${getX(index)},${getY(point.incident)}`).join(' ');
  const accidentPoints = trendData.map((point, index) => `${getX(index)},${getY(point.accident)}`).join(' ');
  const incidentAreaPoints = `${chartPadding},${chartPadding + chartInnerHeight} ${incidentPoints} ${
    chartPadding + chartInnerWidth
  },${chartPadding + chartInnerHeight}`;
  const accidentAreaPoints = `${chartPadding},${chartPadding + chartInnerHeight} ${accidentPoints} ${
    chartPadding + chartInnerWidth
  },${chartPadding + chartInnerHeight}`;
  const incidentTotal = incidentAccidentReports.filter((item) => item.reportType === 'Incident').length;
  const accidentTotal = incidentAccidentReports.filter((item) => item.reportType === 'Accident').length;
  const appraisalPoints = appraisalTrendData
    .map((point, index) => `${getX(index)},${chartPadding + chartInnerHeight - (point.appraisal / appraisalTrendMax) * chartInnerHeight}`)
    .join(' ');
  const appraisalAreaPoints = `${chartPadding},${chartPadding + chartInnerHeight} ${appraisalPoints} ${
    chartPadding + chartInnerWidth
  },${chartPadding + chartInnerHeight}`;
  const appraisalTotal = appraisalReports.length;
  const appraisalRatings = appraisalReports
    .map((report) => {
      const ratingValue = report.appraisal?.detailedAppraisalForm?.overallPerformanceRating || '';
      const match = String(ratingValue).match(/(\d+)/);
      return match ? Number(match[1]) : null;
    })
    .filter((value) => Number.isFinite(value));
  const appraisalAverageRating = appraisalRatings.length
    ? (appraisalRatings.reduce((sum, value) => sum + value, 0) / appraisalRatings.length).toFixed(1)
    : 'N/A';

  return (
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
      <div className="max-w-[1600px] mx-auto">
        {/* Premium Header */}
        <div className="premium-vessel-header mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="header-title-section">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                  <FileText className="h-7 w-7 text-sky-400" />
                </div>
                <h1 className="text-white">CREW REPORTS</h1>
              </div>
              <p className="text-slate-400 font-medium">
                Submit appraisal and incident/accident reports
              </p>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => {
                  setReportType(activeTab === 'Incident & Accident' ? 'Incident' : 'Appraisal');
                  setActiveFormSection('basic');
                  setActiveAppraisalSection('a');
                  setShowModal(true);
                }}
                className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold text-sm shadow-lg shadow-sky-500/30"
              >
                <Upload className="h-5 w-5" />
                SUBMIT REPORT
              </button>
            </div>
          </div>
        </div>

        {/* Segmented control */}
        <div className="mb-6 inline-flex bg-slate-100 rounded-xl p-1">
          {['Appraisal', 'Incident & Accident'].map((type) => (
            <button
              key={type}
              onClick={() => {
                setActiveTab(type);
                setReportType(type === 'Appraisal' ? 'Appraisal' : 'Incident');
                loadReports();
              }}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === type
                  ? 'bg-white text-sky-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Table view for quick verification */}
        <div className="mt-6 bg-white rounded-3xl shadow-[0_12px_35px_rgba(15,23,42,0.06)] border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Submitted Reports (Table View)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crew</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report Ref</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reported By</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Severity</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedReports.map((report) => {
                  const meta = getCrewReportMeta(report);
                  return (
                    <tr key={`table-${report._id}`}>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-800">{report.reportType}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-700">{meta.crewNames}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-700">
                        {new Date(meta.reportDate).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-700">{meta.reportReferenceNo}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-700">{meta.reportedByName}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-700">{meta.severityLevel}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">
                        {report.isLocked ? (
                          <span className="text-red-600 font-medium">Locked</span>
                        ) : (
                          <span className="text-green-600 font-medium">Active</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredReports.length === 0 && (
              <div className="text-center py-10 text-gray-500 text-sm">No rows to display</div>
            )}
          </div>
          {filteredReports.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-600">
                Showing {tableStartIndex + 1}-{Math.min(tableStartIndex + rowsPerPage, filteredReports.length)} of {filteredReports.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTablePage((p) => Math.max(1, p - 1))}
                  disabled={tablePage === 1}
                  className="px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
                >
                  Previous
                </button>
                <span className="text-xs font-medium text-slate-700">
                  Page {tablePage} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setTablePage((p) => Math.min(totalPages, p + 1))}
                  disabled={tablePage === totalPages}
                  className="px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">Report Feed</h3>
            </div>
            {loading && reports.length === 0 ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
                <p className="mt-4 text-gray-600 font-medium">Loading reports...</p>
              </div>
            ) : (
              <div className="space-y-4 p-6 max-h-[520px] overflow-y-auto">
                {filteredReports.map((report) => (
                  <div
                    key={report._id}
                    className="border border-slate-100 rounded-2xl p-4 lg:p-5 hover:border-sky-200 hover:shadow-md transition-all bg-slate-50/60"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="p-1.5 rounded-lg bg-white shadow-sm">{getReportIcon(report.reportType)}</div>
                          <h3 className="font-semibold text-slate-900 text-sm">{report.reportType} Report</h3>
                          {report.isLocked && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-600">
                              <Lock className="h-3 w-3 mr-1" />
                              Locked
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-2">
                          Submitted: {new Date(report.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {report.reportType === 'Appraisal' && report.appraisal?.reportFile?.url && (
                          <a href={report.appraisal.reportFile.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-sky-600 hover:text-sky-700">
                            View Report
                          </a>
                        )}
                        {(report.incident?.reportFile?.url || report.accident?.reportFile?.url) && (
                          <a href={report.incident?.reportFile?.url || report.accident?.reportFile?.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-sky-600 hover:text-sky-700">
                            View Report
                          </a>
                        )}
                        {report.isLocked && (
                          <button
                            onClick={() => {
                              setSelectedReport(report);
                              setShowUnlockModal(true);
                            }}
                            className="mt-1 inline-flex items-center px-3 py-1.5 bg-amber-500 text-white rounded-lg hover:bg-amber-600 text-xs font-semibold shadow-sm"
                          >
                            <Unlock className="h-3 w-3 mr-1" />
                            Request Unlock
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {filteredReports.length === 0 && (
                  <div className="text-center py-16 text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="font-medium">No {activeTab.toLowerCase()} reports submitted yet</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-slate-950 text-white rounded-3xl shadow-[0_20px_50px_rgba(2,6,23,0.45)] border border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-100">
                {activeTab === 'Appraisal' ? 'Appraisal Analysis' : 'Incident & Accident Analysis'}
              </h3>
              <div className="text-xs text-slate-400">Last 6 months</div>
            </div>
            <div className="p-5 space-y-4">
              {activeTab === 'Appraisal' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-violet-500/10 border border-violet-400/30 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-violet-200">Total Appraisals</p>
                    <p className="text-2xl font-bold text-violet-100">{appraisalTotal}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-emerald-200">Avg Rating</p>
                    <p className="text-2xl font-bold text-emerald-100">{appraisalAverageRating}</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-sky-500/10 border border-sky-400/30 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-sky-200">Total Incidents</p>
                    <p className="text-2xl font-bold text-sky-100">{incidentTotal}</p>
                  </div>
                  <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-rose-200">Total Accidents</p>
                    <p className="text-2xl font-bold text-rose-100">{accidentTotal}</p>
                  </div>
                </div>
              )}
              <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-3">
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-[280px]">
                  <defs>
                    <linearGradient id="incidentArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="accidentArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fb7185" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="appraisalArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                    </linearGradient>
                    <filter id="lineGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#0ea5e9" floodOpacity="0.7" />
                    </filter>
                  </defs>
                  {[0, 1, 2, 3, 4].map((tick) => {
                    const y = chartPadding + (chartInnerHeight / 4) * tick;
                    return <line key={`grid-${tick}`} x1={chartPadding} y1={y} x2={chartPadding + chartInnerWidth} y2={y} stroke="rgba(148,163,184,0.2)" strokeWidth="1" />;
                  })}
                  {activeTab === 'Appraisal' ? (
                    <>
                      <polygon points={appraisalAreaPoints} fill="url(#appraisalArea)" />
                      <polyline points={appraisalPoints} fill="none" stroke="#a78bfa" strokeWidth="4" filter="url(#lineGlow)" strokeLinejoin="round" strokeLinecap="round" />
                      {appraisalTrendData.map((point, index) => {
                        const y =
                          chartPadding +
                          chartInnerHeight -
                          (point.appraisal / appraisalTrendMax) * chartInnerHeight;
                        return (
                          <g key={`dot-appraisal-${point.month}`}>
                            <circle cx={getX(index)} cy={y} r="5" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
                            <text x={getX(index)} y={chartHeight - 8} textAnchor="middle" fill="#94a3b8" fontSize="12">
                              {point.month}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  ) : (
                    <>
                      <polygon points={incidentAreaPoints} fill="url(#incidentArea)" />
                      <polygon points={accidentAreaPoints} fill="url(#accidentArea)" />
                      <polyline points={incidentPoints} fill="none" stroke="#38bdf8" strokeWidth="4" filter="url(#lineGlow)" strokeLinejoin="round" strokeLinecap="round" />
                      <polyline points={accidentPoints} fill="none" stroke="#fb7185" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
                      {trendData.map((point, index) => (
                        <g key={`dot-${point.month}`}>
                          <circle cx={getX(index)} cy={getY(point.incident)} r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                          <circle cx={getX(index)} cy={getY(point.accident)} r="5" fill="#0f172a" stroke="#fb7185" strokeWidth="2" />
                          <text x={getX(index)} y={chartHeight - 8} textAnchor="middle" fill="#94a3b8" fontSize="12">
                            {point.month}
                          </text>
                        </g>
                      ))}
                    </>
                  )}
                </svg>
              </div>
              {activeTab === 'Appraisal' ? (
                <div className="flex items-center gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-violet-400"></span> Appraisal Trend
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-400"></span> Incident Trend
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-400"></span> Accident Trend
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showModal && (
        <div className="crew-report-modal-overlay fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="crew-report-submit-modal custom-scrollbar bg-white rounded-2xl p-6 max-w-5xl w-full max-h-[92vh] overflow-y-auto">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Submit {reportType} Report</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <form className="crew-report-submit-form" onSubmit={handleSubmit}>
              <div className="space-y-4">
                {activeTab === 'Incident & Accident' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Report Category *
                    </label>
                    <select
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                      className="report-category-select w-full border border-gray-300 rounded-lg px-3 py-2"
                      required
                    >
                      <option value="Incident">Incident</option>
                      <option value="Accident">Accident</option>
                    </select>
                  </div>
                )}
                {reportType === 'Appraisal' && (
                  <div className="archive-form-shell">
                    <aside className="archive-form-nav">
                      <p className="archive-nav-title">Select Section</p>
                      <ul className="archive-nav-list">
                        {[
                          { key: 'a', label: 'A. Crew Member Details' },
                          { key: 'b', label: 'B. Appraiser Details' },
                          { key: 'c', label: 'C. Performance Assessment' },
                          { key: 'd', label: 'D. Assessment & Recommendation' },
                          { key: 'e', label: 'E. Signatures' }
                        ].map((item) => (
                          <li key={item.key}>
                            <button
                              type="button"
                              onClick={() => scrollToAppraisalSection(item.key)}
                              className={`archive-nav-btn ${activeAppraisalSection === item.key ? 'active' : ''}`}
                            >
                              {item.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </aside>
                    <div
                      ref={appraisalFormScrollRef}
                      onScroll={handleAppraisalFormScroll}
                      className="archive-form-content custom-scrollbar space-y-5"
                    >
                      <div
                        ref={(el) => {
                          appraisalSectionRefs.current.a = el;
                        }}
                        className="report-section-card border rounded-lg p-4 space-y-3"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">Section A — Crew Member Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <select
                          <div className="relative" ref={crewDropdownRef}>
                            <button
                              type="button"
                              onClick={() => setShowCrewDropdown((prev) => !prev)}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-left text-sm bg-white hover:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                            >
                              {formData.crew
                                ? `${crewList.find((crew) => String(crew._id) === String(formData.crew))?.fullName || 'Selected Crew'} - ${crewList.find((crew) => String(crew._id) === String(formData.crew))?.rank || ''}`
                                : 'Select crew member'}
                            </button>
                            {showCrewDropdown && (
                              <div className="absolute z-50 mt-1 w-full rounded-lg border border-slate-200 bg-white shadow-xl max-h-56 overflow-y-auto custom-scrollbar">
                                {crewList.length === 0 ? (
                                  <div className="px-3 py-2 text-sm text-slate-500">No crew available</div>
                                ) : (
                                  crewList.map((crew) => (
                                    <button
                                      key={crew._id}
                                      type="button"
                                      onClick={() => handleAppraisalCrewChange(crew._id)}
                                      className={`w-full px-3 py-2 text-left text-sm hover:bg-sky-50 ${
                                        String(formData.crew) === String(crew._id)
                                          ? 'bg-sky-100 text-sky-700 font-medium'
                                          : 'text-slate-700'
                                      }`}
                                    >
                                      {crew.fullName} - {crew.rank || 'N/A'}
                                    </button>
                                  ))
                                )}
                              </div>
                            )}
                          </div>
                          <input
                            type="text"
                            placeholder="Report Reference No. (Auto allowed)"
                            value={formData.appraisalReferenceNo}
                            onChange={(e) =>
                              setFormData({ ...formData, appraisalReferenceNo: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={formData.crewFullName}
                            onChange={(e) => setFormData({ ...formData, crewFullName: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Rank / Rating"
                            value={formData.crewRankRating}
                            onChange={(e) => setFormData({ ...formData, crewRankRating: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Nationality"
                            value={formData.crewNationality}
                            onChange={(e) =>
                              setFormData({ ...formData, crewNationality: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.crewDateOfBirth}
                            onChange={(e) =>
                              setFormData({ ...formData, crewDateOfBirth: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Passport Number"
                            value={formData.crewPassportNo}
                            onChange={(e) =>
                              setFormData({ ...formData, crewPassportNo: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="CDC / Seaman's Book No."
                            value={formData.crewCdcNo}
                            onChange={(e) => setFormData({ ...formData, crewCdcNo: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Vessel Name"
                            value={formData.appraisalVesselName}
                            onChange={(e) =>
                              setFormData({ ...formData, appraisalVesselName: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Flag State"
                            value={formData.appraisalFlagState}
                            onChange={(e) =>
                              setFormData({ ...formData, appraisalFlagState: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.signOnDate}
                            onChange={(e) => setFormData({ ...formData, signOnDate: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.signOffDate}
                            onChange={(e) => setFormData({ ...formData, signOffDate: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Contract Duration"
                            value={formData.contractDuration}
                            onChange={(e) =>
                              setFormData({ ...formData, contractDuration: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.appraisalDateDetailed || formData.appraisalDate}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                appraisalDateDetailed: e.target.value,
                                appraisalDate: e.target.value
                              })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                        </div>
                      </div>

                      <div
                        ref={(el) => {
                          appraisalSectionRefs.current.b = el;
                        }}
                        className="report-section-card border rounded-lg p-4 space-y-3"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">Section B — Appraiser Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <select
                            value={formData.appraiserRole}
                            onChange={(e) => setFormData({ ...formData, appraiserRole: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          >
                            <option value="Master">Master</option>
                            <option value="Chief Officer">Chief Officer</option>
                            <option value="Chief Engineer">Chief Engineer</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Appraiser Full Name"
                            value={formData.appraiserFullName}
                            onChange={(e) =>
                              setFormData({ ...formData, appraiserFullName: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Rank / Designation"
                            value={formData.appraiserRankDesignation}
                            onChange={(e) =>
                              setFormData({ ...formData, appraiserRankDesignation: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="text"
                            placeholder="Vessel"
                            value={formData.appraiserVessel}
                            onChange={(e) =>
                              setFormData({ ...formData, appraiserVessel: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.dateOfAppraisal}
                            onChange={(e) =>
                              setFormData({ ...formData, dateOfAppraisal: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 md:col-span-2"
                          />
                        </div>
                      </div>

                      <div
                        ref={(el) => {
                          appraisalSectionRefs.current.c = el;
                        }}
                        className="report-section-card border rounded-lg p-4 space-y-3"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">
                          Section C — Performance Assessment (1 to 5 Rating Scale)
                        </h4>
                        <textarea
                          value={formData.performanceAssessmentDetails}
                          onChange={(e) =>
                            setFormData({ ...formData, performanceAssessmentDetails: e.target.value })
                          }
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          rows="7"
                          placeholder="Add performance assessment details (category-wise criteria, ratings and remarks)..."
                        />
                      </div>

                      <div
                        ref={(el) => {
                          appraisalSectionRefs.current.d = el;
                        }}
                        className="report-section-card border rounded-lg p-4 space-y-3"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">
                          Section D — Overall Assessment & Recommendation
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <select
                            value={formData.overallPerformanceRating}
                            onChange={(e) =>
                              setFormData({ ...formData, overallPerformanceRating: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          >
                            <option value="">Overall Performance Rating</option>
                            <option value="5 — Outstanding">5 — Outstanding</option>
                            <option value="4 — Above Average">4 — Above Average</option>
                            <option value="3 — Satisfactory">3 — Satisfactory</option>
                            <option value="2 — Needs Improvement">2 — Needs Improvement</option>
                            <option value="1 — Unsatisfactory">1 — Unsatisfactory</option>
                          </select>
                          <select
                            value={formData.recommendation}
                            onChange={(e) => setFormData({ ...formData, recommendation: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          >
                            <option value="">Recommendation</option>
                            <option value="Highly Recommended for Promotion">
                              Highly Recommended for Promotion
                            </option>
                            <option value="Recommended for Re-engagement">
                              Recommended for Re-engagement
                            </option>
                            <option value="Recommended with Conditions">
                              Recommended with Conditions
                            </option>
                            <option value="Not Recommended for Re-engagement">
                              Not Recommended for Re-engagement
                            </option>
                            <option value="Referred for Training / Development Plan">
                              Referred for Training / Development Plan
                            </option>
                          </select>
                        </div>
                        <textarea
                          value={formData.generalComments}
                          onChange={(e) => setFormData({ ...formData, generalComments: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          rows="4"
                          placeholder="General remarks / additional comments..."
                        />
                        <textarea
                          value={formData.remarks}
                          onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          rows="2"
                          placeholder="Short office remarks..."
                        />
                      </div>

                      <div
                        ref={(el) => {
                          appraisalSectionRefs.current.e = el;
                        }}
                        className="report-section-card border rounded-lg p-4 space-y-3"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">
                          Section E — Signatures & Acknowledgement
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="space-y-2">
                            <input
                              type="text"
                              placeholder="Appraiser Print Name & Date"
                              value={formData.appraiserNameDate}
                              onChange={(e) =>
                                setFormData({ ...formData, appraiserNameDate: e.target.value })
                              }
                              className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, 'appraiserSignatureFile')}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                          </div>
                          <div className="space-y-2">
                            <input
                              type="text"
                              placeholder="Crew Member Print Name & Date"
                              value={formData.crewAcknowledgementNameDate}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  crewAcknowledgementNameDate: e.target.value
                                })
                              }
                              className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, 'crewAcknowledgementSignatureFile')}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                          </div>
                          <div className="space-y-2">
                            <input
                              type="text"
                              placeholder="MLC Compliance Officer Name & Date"
                              value={formData.hrReviewNameDate}
                              onChange={(e) =>
                                setFormData({ ...formData, hrReviewNameDate: e.target.value })
                              }
                              className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, 'mlcComplianceSignatureFile')}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {(reportType === 'Incident' || reportType === 'Accident') && (
                  <div className="archive-form-shell">
                    <aside className="archive-form-nav">
                      <p className="archive-nav-title">Select Section</p>
                      <ul className="archive-nav-list">
                        {[
                          { key: 'basic', label: '1. Basic Report Details' },
                          { key: 'classification', label: '2. Incident Classification' },
                          { key: 'persons', label: '3. Persons & Injury' },
                          { key: 'causes', label: '4. Causes & Root Cause' },
                          { key: 'actions', label: '5. Actions & Sign-off' },
                          { key: 'files', label: '6. Core Files' },
                          { key: 'signature', label: '7. Signature Upload' }
                        ].map((item) => (
                          <li key={item.key}>
                            <button
                              type="button"
                              onClick={() => scrollToSection(item.key)}
                              className={`archive-nav-btn ${activeFormSection === item.key ? 'active' : ''}`}
                            >
                              {item.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </aside>
                    <div
                      ref={formScrollRef}
                      onScroll={handleFormScroll}
                      className="archive-form-content custom-scrollbar space-y-5"
                    >
                    <div className="incident-report-banner rounded-lg border border-amber-200 bg-amber-50 p-4">
                      <h3 className="text-sm font-bold text-slate-900">
                        VESSEL ONBOARD INCIDENT & ACCIDENT REPORT
                      </h3>
                      <p className="text-xs text-slate-700 mt-1">
                        Form Ref: CDX-RPT-INC-001 | Version 1.0 | MLC 2006 & ISM Code Compliant
                      </p>
                      <p className="text-xs text-red-600 font-medium mt-2">
                        IMPORTANT: Complete for all incidents, accidents, near-misses, unsafe acts and
                        unsafe conditions. Submit to Master and DPA immediately.
                      </p>
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.basic = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">Part A - Basic Report Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Report Reference No. (Auto)"
                          value={formData.reportReferenceNo}
                          readOnly
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="datetime-local"
                          value={formData.dateTimeOfReport}
                          onChange={(e) => setFormData({ ...formData, dateTimeOfReport: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Reported By (Name)"
                          value={formData.reportedByName}
                          onChange={(e) => setFormData({ ...formData, reportedByName: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Rank / Position"
                          value={formData.reportedByRank}
                          onChange={(e) => setFormData({ ...formData, reportedByRank: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="datetime-local"
                          value={formData.incidentDateTime}
                          onChange={(e) => setFormData({ ...formData, incidentDateTime: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Location on Vessel"
                          value={formData.locationOnVessel}
                          onChange={(e) => setFormData({ ...formData, locationOnVessel: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Vessel Name"
                          value={formData.vesselName}
                          onChange={(e) => setFormData({ ...formData, vesselName: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="IMO Number"
                          value={formData.imoNumber}
                          onChange={(e) => setFormData({ ...formData, imoNumber: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Flag State"
                          value={formData.flagState}
                          onChange={(e) => setFormData({ ...formData, flagState: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Position at Time (Lat/Long)"
                          value={formData.positionAtIncident}
                          onChange={(e) => setFormData({ ...formData, positionAtIncident: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Port / Sea Area"
                          value={formData.portSeaArea}
                          onChange={(e) => setFormData({ ...formData, portSeaArea: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Weather Conditions"
                          value={formData.weatherConditions}
                          onChange={(e) => setFormData({ ...formData, weatherConditions: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Sea State"
                          value={formData.seaState}
                          onChange={(e) => setFormData({ ...formData, seaState: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Visibility"
                          value={formData.visibility}
                          onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Vessel Speed at Time"
                          value={formData.vesselSpeed}
                          onChange={(e) => setFormData({ ...formData, vesselSpeed: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Vessel Activity at Time"
                          value={formData.vesselActivity}
                          onChange={(e) => setFormData({ ...formData, vesselActivity: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.classification = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">Part B - Incident Classification</h4>
                      <div>
                        <p className="text-xs font-medium text-slate-700 mb-2">Type of Incident</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {INCIDENT_TYPE_OPTIONS.map((option) => (
                            <label key={option} className="text-xs text-slate-700 flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={formData.incidentTypes.includes(option)}
                                onChange={() => handleMultiCheckbox('incidentTypes', option)}
                              />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                        {formData.incidentTypes.includes('Other') && (
                          <input
                            type="text"
                            placeholder="Other incident type"
                            value={formData.incidentTypeOther}
                            onChange={(e) => setFormData({ ...formData, incidentTypeOther: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-2"
                          />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-700 mb-2">Severity Level</p>
                        <div className="grid grid-cols-1 gap-2">
                          {SEVERITY_OPTIONS.map((option) => (
                            <label key={option} className="text-xs text-slate-700 flex items-center gap-2">
                              <input
                                type="radio"
                                name="severityLevel"
                                checked={formData.severityLevel === option}
                                onChange={() => setFormData({ ...formData, severityLevel: option })}
                              />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-700 mb-2">Notification Required</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {NOTIFICATION_OPTIONS.map((option) => (
                            <label key={option} className="text-xs text-slate-700 flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={formData.notifications.includes(option)}
                                onChange={() => handleMultiCheckbox('notifications', option)}
                              />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.persons = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">
                        Part C & D - Persons Involved and Injury Details
                      </h4>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          {reportType === 'Incident' ? 'Crew Involved *' : 'Affected Crew *'}
                        </label>
                        <input
                          type="text"
                          value={formData.crewNamesText}
                          onChange={(e) => setFormData({ ...formData, crewNamesText: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          placeholder="Enter crew name(s), e.g. Rajesh Gupta, Manoj Kumar"
                        />
                        <p className="text-xs text-gray-500 mt-1">Bas naam type karo, simple text field</p>
                      </div>
                      <textarea
                        value={formData.witnessStatements}
                        onChange={(e) => setFormData({ ...formData, witnessStatements: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="3"
                        placeholder="Names, roles, injuries, first-aid details, witness summaries..."
                      />
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.causes = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">
                        Part E, F & G - Description, Causes and Root Cause (5 Whys)
                      </h4>
                      <textarea
                        value={formData.detailedDescription}
                        onChange={(e) => setFormData({ ...formData, detailedDescription: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="4"
                        placeholder="Detailed chronological incident description..."
                      />
                      <textarea
                        value={formData.unsafeActs}
                        onChange={(e) => setFormData({ ...formData, unsafeActs: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Unsafe acts (tick-list notes / details)"
                      />
                      <textarea
                        value={formData.unsafeConditions}
                        onChange={(e) => setFormData({ ...formData, unsafeConditions: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Unsafe conditions (tick-list notes / details)"
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Why 1"
                          value={formData.why1}
                          onChange={(e) => setFormData({ ...formData, why1: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Why 2"
                          value={formData.why2}
                          onChange={(e) => setFormData({ ...formData, why2: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Why 3"
                          value={formData.why3}
                          onChange={(e) => setFormData({ ...formData, why3: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Why 4"
                          value={formData.why4}
                          onChange={(e) => setFormData({ ...formData, why4: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Why 5"
                          value={formData.why5}
                          onChange={(e) => setFormData({ ...formData, why5: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Root Cause"
                          value={formData.rootCause}
                          onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                      <textarea
                        value={formData.contributingFactors}
                        onChange={(e) => setFormData({ ...formData, contributingFactors: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Contributing factors..."
                      />
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.actions = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">
                        Part H to L - Actions, Evidence, Notifications and Sign-off
                      </h4>
                      <textarea
                        value={formData.correctiveActions}
                        onChange={(e) => setFormData({ ...formData, correctiveActions: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="3"
                        placeholder="Corrective & preventive actions, responsible person and due dates..."
                      />
                      <textarea
                        value={formData.evidenceSummary}
                        onChange={(e) => setFormData({ ...formData, evidenceSummary: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Photographs, video, evidence storage reference..."
                      />
                      <textarea
                        value={formData.notificationLog}
                        onChange={(e) => setFormData({ ...formData, notificationLog: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Notification log (Master, DPA, Flag, P&I, Class etc.)"
                      />
                      <textarea
                        value={formData.mastersSummary}
                        onChange={(e) => setFormData({ ...formData, mastersSummary: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Master summary/comments..."
                      />
                      <textarea
                        value={formData.lessonsLearned}
                        onChange={(e) => setFormData({ ...formData, lessonsLearned: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Lessons learned..."
                      />
                      <textarea
                        value={formData.immediateActionsTaken}
                        onChange={(e) => setFormData({ ...formData, immediateActionsTaken: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="2"
                        placeholder="Actions taken immediately..."
                      />
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Master Assessment"
                          value={formData.mastersAssessment}
                          onChange={(e) => setFormData({ ...formData, mastersAssessment: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Investigation Complete Status"
                          value={formData.investigationComplete}
                          onChange={(e) => setFormData({ ...formData, investigationComplete: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                        <input
                          type="text"
                          placeholder="Report Submitted to DPA"
                          value={formData.reportSubmittedToDpa}
                          onChange={(e) => setFormData({ ...formData, reportSubmittedToDpa: e.target.value })}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.files = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">Core Submission Files</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-slate-700">
                            Incident / Accident Date
                          </label>
                          <input
                            type="date"
                            value={reportType === 'Incident' ? formData.incidentDate : formData.accidentDate}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                [reportType === 'Incident' ? 'incidentDate' : 'accidentDate']: e.target.value
                              })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-slate-700">
                            Upload Injury Images
                          </label>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) =>
                              handleFileChange(
                                e,
                                reportType === 'Incident' ? 'supportingDocuments' : 'evidence'
                              )
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div
                      ref={(el) => {
                        sectionRefs.current.signature = el;
                      }}
                      className="report-section-card border rounded-lg p-4 space-y-3"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">Signature & Date Upload</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="Person Reporting (Name)"
                            value={formData.personReportingName}
                            onChange={(e) =>
                              setFormData({ ...formData, personReportingName: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.personReportingDate}
                            onChange={(e) =>
                              setFormData({ ...formData, personReportingDate: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, 'personReportingSignature')}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                          <p className="text-[11px] text-slate-500">Upload signature image (single file).</p>
                        </div>
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="Master (Name)"
                            value={formData.masterName}
                            onChange={(e) => setFormData({ ...formData, masterName: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.masterSignDate}
                            onChange={(e) => setFormData({ ...formData, masterSignDate: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, 'masterSignature')}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                          <p className="text-[11px] text-slate-500">Upload signature image (single file).</p>
                        </div>
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="DPA (Name)"
                            value={formData.dpaName}
                            onChange={(e) => setFormData({ ...formData, dpaName: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={formData.dpaSignDate}
                            onChange={(e) => setFormData({ ...formData, dpaSignDate: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, 'dpaSignature')}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            required
                          />
                          <p className="text-[11px] text-slate-500">Upload signature image (single file).</p>
                        </div>
                      </div>
                    </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-action-bar mt-6 flex space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="cancel-btn flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="submit-btn flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit & Lock'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Unlock Request Modal */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Request Unlock</h2>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for unlocking this crew report. The request will be sent to the office for review.
            </p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason *
              </label>
              <textarea
                value={unlockReason}
                onChange={(e) => setUnlockReason(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                rows="4"
                placeholder="Enter reason for unlock request..."
                required
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowUnlockModal(false);
                  setSelectedReport(null);
                  setUnlockReason('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUnlockRequest}
                disabled={loading || !unlockReason.trim()}
                className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrewReports;
