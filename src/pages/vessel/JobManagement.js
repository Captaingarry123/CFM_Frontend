import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { 
  Plus, Calendar, List, 
  CheckCircle, AlertCircle, Clock, 
  Info, ChevronLeft, ChevronRight, 
  Send, Briefcase, Wrench, Shield, Hourglass, Anchor, Bug, FileText, Eye, ImageIcon,
  ArrowLeft
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Select from 'react-select';
import { SFI } from '../../data/vesselPmsEquipmentData';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import './JobManagement.css';
import '../../components/pms/JobManagementModal.css'; // Reuse some modal styles for buttons/pills

const deferredJobsSeed = [
  {
    id: 'DEFJ-1001',
    sfiCode: '231.1',
    title: 'Sea Water Cooling Pump Seal Change',
    priority: 'Medium',
    deferredOn: '2026-04-03',
    targetDate: '2026-04-14',
    reason: 'Seal kit awaited from shore logistics. Job safely postponed.',
    isDmo: false
  },
  {
    id: 'DEFJ-1002',
    sfiCode: '622.3',
    title: 'Stern Tube Bearing Clearance Check',
    priority: 'High',
    deferredOn: '2026-04-04',
    targetDate: 'Jun 2026 (Drydock)',
    reason: 'Inspection requires drydock access and class attendance.',
    isDmo: true
  }
];

const dmoJobsSeed = [
  {
    id: 'DMO-2026-021',
    title: 'Stern Tube Bearing Clearance Check',
    sfiCode: '622.3',
    priority: 'High',
    source: 'Deferred',
    estimatedCost: 38000,
    drydockPeriod: 'Jun 2026',
    status: 'Planned'
  },
  {
    id: 'DMO-2026-022',
    title: 'Hull Sea Chest Grating Renewal',
    sfiCode: '621.5',
    priority: 'Medium',
    source: 'New Job',
    estimatedCost: 21000,
    drydockPeriod: 'Jun 2026',
    status: 'Planned'
  }
];

const openDefectsSeed = [
  {
    id: 'DEF-2026-101',
    equipment: 'Main Engine - Jacket Water Pump',
    description: 'Minor leakage observed at gland packing during standby run.',
    severity: 'Major',
    reportedBy: 'Chief Engineer',
    dateFound: '2026-04-04',
    linkedJob: 'JOB-3101'
  },
  {
    id: 'DEF-2026-102',
    equipment: 'Emergency Generator - Fuel Line',
    description: 'Intermittent vibration marks near clamp point. Needs immediate securing.',
    severity: 'Critical',
    reportedBy: '2nd Eng.',
    dateFound: '2026-04-04',
    linkedJob: 'JOB-3102'
  }
];

const closedDefectsSeed = [
  {
    id: 'DEF-2026-R101',
    equipment: 'Main Engine - L.O. Filter Housing',
    description: 'Housing gasket renewed and pressure test passed after reassembly.',
    severity: 'Major',
    closedOn: '2026-04-03',
    closedBy: 'Chief Engineer',
    hasReport: true,
    photos: 2,
    evidenceImages: [
      'https://picsum.photos/id/1060/120/80',
      'https://picsum.photos/id/1025/120/80'
    ]
  },
  {
    id: 'DEF-2026-R102',
    equipment: 'Emergency Generator - Starter Motor',
    description: 'Loose terminal corrected, cable lug replaced, successful trial start completed.',
    severity: 'Critical',
    closedOn: '2026-04-02',
    closedBy: '2nd Eng.',
    hasReport: true,
    photos: 2,
    evidenceImages: [
      'https://picsum.photos/id/1044/120/80',
      'https://picsum.photos/id/1059/120/80'
    ]
  }
];

const formatPriorityLabel = (priority) =>
  priority === 'High' ? 'CRITICAL' : priority === 'Medium' ? 'ESSENTIAL' : 'ROUTINE';

export const JobManagementContent = ({ vesselIdParam, embedded = false }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const vesselRaw = vesselIdParam || user?.vessel;
  const vesselId = !vesselRaw
    ? ''
    : typeof vesselRaw === 'string'
      ? vesselRaw
      : vesselRaw._id || '';

  const [activeTab, setActiveTab] = useState('create');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [workOrders, setWorkOrders] = useState([]);
  const [selectedDateJobs, setSelectedDateJobs] = useState(null);
  const [viewingJob, setViewingJob] = useState(null);
  const [reportUploadJob, setReportUploadJob] = useState(null);
  const [reportPhotoFiles, setReportPhotoFiles] = useState([]);
  const [reportPdfFiles, setReportPdfFiles] = useState([]);
  const [deferredJobs, setDeferredJobs] = useState(deferredJobsSeed);
  const [dmoJobs, setDmoJobs] = useState(dmoJobsSeed);
  const [openDefects, setOpenDefects] = useState(openDefectsSeed);
  const [closedDefects, setClosedDefects] = useState(closedDefectsSeed);
  const [closedJobs, setClosedJobs] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [closeAction, setCloseAction] = useState('complete');
  const [isDeferToDmo, setIsDeferToDmo] = useState(false);
  const [selectedClosingJob, setSelectedClosingJob] = useState(null);
  const [completedBy, setCompletedBy] = useState('Chief Engineer Raju');
  const [completionDate, setCompletionDate] = useState(new Date().toISOString().split('T')[0]);
  const [completionNotes, setCompletionNotes] = useState('');
  const [closeJobPhotos, setCloseJobPhotos] = useState([]);
  const [selectedRescheduleJob, setSelectedRescheduleJob] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleNotes, setRescheduleNotes] = useState('');
  const [deferReason, setDeferReason] = useState('');
  const [deferTargetDate, setDeferTargetDate] = useState('');
  const [deferDmoRef, setDeferDmoRef] = useState('');
  const [deferDrydockPeriod, setDeferDrydockPeriod] = useState('');
  const [hiddenWorkOrderIds, setHiddenWorkOrderIds] = useState([]);
  const [defectSeverity, setDefectSeverity] = useState('major');
  const [defectLocation, setDefectLocation] = useState('');
  const [defectDescription, setDefectDescription] = useState('');
  const [defectReportedBy, setDefectReportedBy] = useState('Chief Engineer Raju');
  const [defectDateFound, setDefectDateFound] = useState(new Date().toISOString().split('T')[0]);
  const [createDefectPhotos, setCreateDefectPhotos] = useState([]);
  const [closeDefectPhotos, setCloseDefectPhotos] = useState([]);
  const [selectedDefect, setSelectedDefect] = useState(null);
  const [closeDefectReport, setCloseDefectReport] = useState('');
  const [rectifiedBy, setRectifiedBy] = useState('Chief Engineer');
  const [closeDefectDate, setCloseDefectDate] = useState(new Date().toISOString().split('T')[0]);
  const [closeDefectSupervisor, setCloseDefectSupervisor] = useState('Master / Superintendent');
  const [createDmoSfi, setCreateDmoSfi] = useState('');
  const [createDmoTitle, setCreateDmoTitle] = useState('');
  const [createDmoRef, setCreateDmoRef] = useState('');
  const [createDmoPriority, setCreateDmoPriority] = useState('Medium');
  const [createDmoPeriod, setCreateDmoPeriod] = useState('');
  const [createDmoCost, setCreateDmoCost] = useState('');
  const [createDmoShipyard, setCreateDmoShipyard] = useState('');
  const [createDmoNotes, setCreateDmoNotes] = useState('');
  
  // Sub-tab for Due Jobs section
  const [dueSubTab, setDueSubTab] = useState('due'); // 'due' or 'deferred'
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // Form State
  const [form, setForm] = useState({
    sfi: '',
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    notes: '',
    assignedTo: []
  });

  // Reset pagination when tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  // Pre-fill SFI from query param if present
  useEffect(() => {
    const sfiParam = searchParams.get('sfi');
    if (sfiParam) {
      setForm(prev => ({ ...prev, sfi: sfiParam }));
    }
  }, [searchParams]);

  // Data Fetching
  const loadWorkOrders = useCallback(async () => {
    if (!vesselId) return;
    setIsLoading(true);
    try {
      const { data } = await api.get(`/maintenance/vessel/${vesselId}/work-orders`);
      setWorkOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('[JobManagement] Failed to load work orders', e);
      toast.error('Failed to load maintenance schedule');
    } finally {
      setIsLoading(false);
    }
  }, [vesselId]);

  useEffect(() => {
    loadWorkOrders();
  }, [loadWorkOrders]);

  // SFI Options
  const sfiOptions = useMemo(() => {
    const uniqueCodes = new Set();
    return SFI
      .filter((item) => item?.c && item?.n)
      .sort((a, b) => a.c.localeCompare(b.c, undefined, { numeric: true }))
      .filter((item) => {
        if (uniqueCodes.has(item.c)) return false;
        uniqueCodes.add(item.c);
        return true;
      })
      .map((item) => ({
        value: item.c,
        label: `${item.c} - ${item.n}`
      }));
  }, []);

  const selectMenuPortalTarget = typeof document !== 'undefined' ? document.body : null;

  const handleSfiChange = (option) => {
    setForm(prev => ({ ...prev, sfi: option ? option.value : '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.sfi || !form.title) {
      toast.error('SFI Code and Title are required');
      return;
    }

    setIsSubmitting(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      await api.post('/maintenance/work-orders', {
        vessel: vesselId,
        pmsSfiCode: form.sfi,
        title: form.title,
        description: form.description || form.title,
        priority: form.priority,
        dueDate: form.dueDate,
        plannedDate: today,
        assignedTo: form.assignedTo,
        pmsMetadata: {
          source: 'manual',
          jobType: 'Maintenance',
          triggerReason: 'Manual job creation from Management Page',
          remarks: form.notes,
          uiPriorityLabel: form.priority === 'High' ? 'Critical' : form.priority === 'Medium' ? 'Essential' : 'Routine',
          evidenceRequired: 'As per vessel PMS',
          responsibleRole: 'Chief Engineer',
          accountableRole: 'Master'
        }
      });
      
      toast.success('Job created successfully');
      await loadWorkOrders();
      setForm({
        sfi: '',
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
        notes: '',
        assignedTo: []
      });
      setActiveTab('due');
    } catch (error) {
      console.error('Error creating job:', error);
      toast.error(error.response?.data?.message || 'Failed to create job');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calendar Logic
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, month: 'prev', date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, month: 'current', date: new Date(year, month, i) });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, month: 'next', date: new Date(year, month + 1, i) });
    }
    return days;
  }, [currentDate]);

  const changeMonth = (offset) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const getJobsForDate = (date) => {
    const dStr = date.toISOString().split('T')[0];
    return workOrders.filter(wo => {
      const woDate = wo.dueDate ? new Date(wo.dueDate).toISOString().split('T')[0] : '';
      return woDate === dStr && wo.status !== 'Closed' && !hiddenWorkOrderIds.includes(wo._id);
    });
  };

  const activeWorkOrders = useMemo(() => {
    return workOrders
      .filter((wo) => wo.status !== 'Closed' && !hiddenWorkOrderIds.includes(wo._id))
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }, [workOrders, hiddenWorkOrderIds]);

  // Pagination Logic
  const totalPages = Math.ceil(activeWorkOrders.length / itemsPerPage) || 1;
  const paginatedWorkOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return activeWorkOrders.slice(start, start + itemsPerPage);
  }, [activeWorkOrders, currentPage, itemsPerPage]);

  const deferredCount = deferredJobs.length || 8;
  const dmoCount = dmoJobs.length || 12;
  const defectCount = openDefects.length || 5;
  const completedCount = closedDefects.length + closedJobs.length;

  const openReportUpload = useCallback((job, options = {}) => {
    if (!job) return;
    const { prefillPhotos = [] } = options;
    setViewingJob(null);
    setReportPhotoFiles(prefillPhotos);
    setReportPdfFiles([]);
    setReportUploadJob(job);
  }, []);

  const closeReportUpload = useCallback(() => {
    setReportUploadJob(null);
    setReportPhotoFiles([]);
    setReportPdfFiles([]);
  }, []);

  const handleUploadReport = useCallback(() => {
    const total = reportPhotoFiles.length + reportPdfFiles.length;
    if (!total) {
      toast.error('Please upload photo or PDF before submit');
      return;
    }
    toast.success(`Report uploaded with ${total} file(s)`);
    closeReportUpload();
  }, [reportPhotoFiles, reportPdfFiles, closeReportUpload]);

  const openReadOnlyView = useCallback((payload) => {
    setViewingJob({ ...payload, enableReportUpload: false });
  }, []);

  const closeViewingJobModal = useCallback(() => {
    setViewingJob(null);
  }, []);

  const openModal = useCallback((name) => {
    setActiveModal(name);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    setCloseAction('complete');
    setIsDeferToDmo(false);
    setSelectedClosingJob(null);
    setSelectedRescheduleJob(null);
    setCompletedBy('Chief Engineer Raju');
    setCompletionDate(new Date().toISOString().split('T')[0]);
    setCompletionNotes('');
    setCloseJobPhotos([]);
    setRescheduleDate('');
    setRescheduleNotes('');
    setDeferReason('');
    setDeferTargetDate('');
    setDeferDmoRef('');
    setDeferDrydockPeriod('');
    setDefectLocation('');
    setDefectDescription('');
    setDefectSeverity('major');
    setDefectReportedBy('Chief Engineer Raju');
    setDefectDateFound(new Date().toISOString().split('T')[0]);
    setCreateDefectPhotos([]);
    setSelectedDefect(null);
    setCloseDefectReport('');
    setCloseDefectPhotos([]);
    setRectifiedBy('Chief Engineer');
    setCloseDefectDate(new Date().toISOString().split('T')[0]);
    setCloseDefectSupervisor('Master / Superintendent');
    setCreateDmoSfi('');
    setCreateDmoTitle('');
    setCreateDmoRef('');
    setCreateDmoPriority('Medium');
    setCreateDmoPeriod('');
    setCreateDmoCost('');
    setCreateDmoShipyard('');
    setCreateDmoNotes('');
  }, []);

  const handleCloseJobAction = useCallback(() => {
    if (!selectedClosingJob?._id) {
      toast.error('Please select a job to close');
      return;
    }

    if (closeAction === 'complete') {
      if (!completionNotes.trim()) {
        toast.error('Completion notes are required');
        return;
      }
      if (!completedBy.trim()) {
        toast.error('Completed By is required');
        return;
      }
      if (!completionDate) {
        toast.error('Completion date is required');
        return;
      }
      const isCriticalJob = selectedClosingJob.priority === 'High';
      if (isCriticalJob && !closeJobPhotos.length) {
        toast.error('Evidence photo is required for critical jobs');
        return;
      }

      const closedItem = {
        id: `CJOB-${Date.now().toString().slice(-6)}`,
        sourceJobId: selectedClosingJob._id,
        title: selectedClosingJob.title || 'Untitled job',
        sfiCode: selectedClosingJob.pmsSfiCode || selectedClosingJob.sfiCode || 'N/A',
        priority: selectedClosingJob.priority || 'Medium',
        status: 'Completed',
        completedOn: completionDate,
        completedBy: completedBy.trim(),
        completionNotes: completionNotes.trim(),
        dueDate: selectedClosingJob.dueDate || null,
        evidenceImages: closeJobPhotos.map((file) => URL.createObjectURL(file))
      };
      setClosedJobs((prev) => [closedItem, ...prev]);
      setHiddenWorkOrderIds((prev) => [...prev, selectedClosingJob._id]);
      toast.success('Job completed and moved out of Due Jobs');
      closeModal();
      openReportUpload(selectedClosingJob, { prefillPhotos: closeJobPhotos });
      return;
    }

    if (!deferReason.trim() || !deferTargetDate) {
      toast.error('Deferral reason and target date are required');
      return;
    }

    const deferredItem = {
      id: `DEFJ-${Date.now()}`,
      sourceJobId: selectedClosingJob._id,
      sfiCode: selectedClosingJob.pmsSfiCode || selectedClosingJob.sfiCode || 'N/A',
      title: selectedClosingJob.title || 'Untitled job',
      priority: selectedClosingJob.priority || 'Medium',
      deferredOn: new Date().toISOString().split('T')[0],
      targetDate: new Date(deferTargetDate).toLocaleDateString(),
      reason: deferReason.trim(),
      isDmo: isDeferToDmo
    };

    setDeferredJobs((prev) => [deferredItem, ...prev]);
    if (isDeferToDmo) {
      const dmoItem = {
        id: deferDmoRef.trim() || `DMO-${Date.now().toString().slice(-4)}`,
        title: deferredItem.title,
        sfiCode: deferredItem.sfiCode,
        priority: deferredItem.priority,
        source: 'Deferred',
        estimatedCost: 0,
        drydockPeriod: deferDrydockPeriod.trim() || 'TBD',
        status: 'Planned'
      };
      setDmoJobs((prev) => [dmoItem, ...prev]);
    }

    setHiddenWorkOrderIds((prev) => [...prev, selectedClosingJob._id]);
    toast.success(isDeferToDmo ? 'Job deferred and moved to DMO log' : 'Job deferred and moved to Deferred list');
    closeModal();
  }, [
    closeAction,
    completionNotes,
    completedBy,
    completionDate,
    closeJobPhotos,
    deferReason,
    deferTargetDate,
    isDeferToDmo,
    selectedClosingJob,
    deferDmoRef,
    deferDrydockPeriod,
    closeModal,
    openReportUpload
  ]);

  const handleRescheduleDeferred = useCallback(() => {
    if (!selectedRescheduleJob) {
      toast.error('Please select a deferred job');
      return;
    }
    if (!rescheduleDate) {
      toast.error('Please choose a reschedule date');
      return;
    }

    if (selectedRescheduleJob.sourceJobId) {
      setDeferredJobs((prev) => prev.filter((job) => job.id !== selectedRescheduleJob.id));
      setHiddenWorkOrderIds((prev) => prev.filter((id) => id !== selectedRescheduleJob.sourceJobId));
      setWorkOrders((prev) =>
        prev.map((wo) =>
          wo._id === selectedRescheduleJob.sourceJobId
            ? {
                ...wo,
                dueDate: rescheduleDate,
                status: wo.status === 'Closed' ? 'Open' : wo.status,
                description: rescheduleNotes.trim()
                  ? `${wo.description || wo.title || ''}\n\nReschedule note: ${rescheduleNotes.trim()}`
                  : wo.description
              }
            : wo
        )
      );
      toast.success('Job rescheduled and moved back to Due Jobs');
      closeModal();
      return;
    }

    setDeferredJobs((prev) =>
      prev.map((job) =>
        job.id === selectedRescheduleJob.id
          ? {
              ...job,
              targetDate: new Date(rescheduleDate).toLocaleDateString(),
              reason: rescheduleNotes.trim() ? `${job.reason} | Reschedule: ${rescheduleNotes.trim()}` : job.reason
            }
          : job
      )
    );
    toast.success('Deferred job target date updated');
    closeModal();
  }, [selectedRescheduleJob, rescheduleDate, rescheduleNotes, closeModal]);

  const handleCreateDmoAction = useCallback(() => {
    if (!createDmoSfi || !createDmoTitle.trim() || !createDmoRef.trim() || !createDmoPeriod.trim()) {
      toast.error('SFI, Job Description, DMO Reference, and Drydock Period are required');
      return;
    }

    const parsedCost = Number(createDmoCost);
    const normalizedCost = Number.isFinite(parsedCost) && parsedCost > 0 ? parsedCost : 0;

    const dmoItem = {
      id: createDmoRef.trim(),
      title: createDmoTitle.trim(),
      sfiCode: createDmoSfi,
      priority: createDmoPriority,
      source: 'New Job',
      estimatedCost: normalizedCost,
      drydockPeriod: createDmoPeriod.trim(),
      status: 'Planned',
      shipyardPort: createDmoShipyard.trim(),
      scopeNotes: createDmoNotes.trim()
    };

    setDmoJobs((prev) => [dmoItem, ...prev]);
    toast.success('DMO job saved to log');
    closeModal();
  }, [
    createDmoSfi,
    createDmoTitle,
    createDmoRef,
    createDmoPriority,
    createDmoPeriod,
    createDmoCost,
    createDmoShipyard,
    createDmoNotes,
    closeModal
  ]);

  const handleCloseDefectAction = useCallback(() => {
    if (!selectedDefect) {
      toast.error('Please select a defect');
      return;
    }
    if (!closeDefectReport.trim()) {
      toast.error('Closing / Rectification report is required');
      return;
    }
    if (!closeDefectPhotos.length) {
      toast.error('At least one evidence photo is required');
      return;
    }

    const closedEntry = {
      id: selectedDefect.id.replace('DEF-', 'DEF-') + '-C',
      equipment: selectedDefect.equipment,
      description: closeDefectReport.trim(),
      severity: selectedDefect.severity,
      closedOn: closeDefectDate,
      closedBy: rectifiedBy,
      hasReport: true,
      photos: closeDefectPhotos.length,
      evidenceImages: closeDefectPhotos.slice(0, 2).map((file) => URL.createObjectURL(file))
    };
    setOpenDefects((prev) => prev.filter((d) => d.id !== selectedDefect.id));
    setClosedDefects((prev) => [closedEntry, ...prev]);
    toast.success('Defect closed and saved to evidence log');
    closeModal();
  }, [selectedDefect, closeDefectReport, closeDefectPhotos, closeDefectDate, rectifiedBy, closeModal]);

  const handleCreateDefectAction = useCallback(() => {
    if (!defectLocation.trim() || !defectDescription.trim()) {
      toast.error('Defect location and description are required');
      return;
    }
    if (!createDefectPhotos.length) {
      toast.error('Minimum 1 photo is required');
      return;
    }

    const now = Date.now().toString().slice(-4);
    const severityLabel = defectSeverity === 'critical' ? 'Critical' : defectSeverity === 'major' ? 'Major' : 'Minor';
    const newDefect = {
      id: `DEF-2026-${now}`,
      equipment: defectLocation.trim(),
      description: defectDescription.trim(),
      severity: severityLabel,
      reportedBy: defectReportedBy,
      dateFound: defectDateFound,
      linkedJob: `JOB-${now}`
    };

    setOpenDefects((prev) => [newDefect, ...prev]);
    toast.success('Defect report created and linked job generated');
    closeModal();
  }, [defectLocation, defectDescription, createDefectPhotos, defectSeverity, defectReportedBy, defectDateFound, closeModal]);

  const content = (
    <div className="job-management-page">
      {!embedded && (
        <div className="jm-page-header">
          <div className="jm-page-title">
            <div className="icon-bg">
              <Briefcase size={22} />
            </div>
            <div>
              <h1>Job Management Module</h1>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.85)', fontWeight: 700, letterSpacing: '0.12em', marginTop: '3px', textTransform: 'uppercase' }}>
                Centralized Maintenance Engine
              </div>
            </div>
          </div>
          <button className="jm-back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} /> Back to PMS
          </button>
        </div>
      )}

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div className="jm-page-tabs">
          <button 
            className={`jm-page-tab ${activeTab === 'create' ? 'active' : ''}`} 
            onClick={() => setActiveTab('create')}
          >
            <Plus size={18} /> Create a Job
          </button>
          <button 
            className={`jm-page-tab ${activeTab === 'due' ? 'active' : ''}`} 
            onClick={() => setActiveTab('due')}
          >
            <List size={18} /> Due Jobs
            {activeWorkOrders.length > 0 && (
              <span style={{ background: '#ef4444', color: 'white', fontSize: '9px', padding: '1px 6px', borderRadius: '8px', fontWeight: 800, letterSpacing: '0.02em' }}>
                {activeWorkOrders.length}
              </span>
            )}
          </button>
          <button 
            className={`jm-page-tab ${activeTab === 'schedule' ? 'active' : ''}`} 
            onClick={() => setActiveTab('schedule')}
          >
            <Calendar size={18} /> Maintainance Planner
          </button>
          <button
            className={`jm-page-tab ${activeTab === 'dmo' ? 'active' : ''}`}
            onClick={() => setActiveTab('dmo')}
          >
            <Anchor size={18} /> DMO Log
            <span className="jm-pill-count blue">{dmoCount}</span>
          </button>
          <button
            className={`jm-page-tab ${activeTab === 'defects' ? 'active' : ''}`}
            onClick={() => setActiveTab('defects')}
          >
            <Bug size={18} /> Defect Reports
            <span className="jm-pill-count">{defectCount}</span>
          </button>
          <button
            className={`jm-page-tab ${activeTab === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveTab('completed')}
          >
            <CheckCircle size={18} /> Completed
            <span className="jm-pill-count green">{completedCount}</span>
          </button>
        </div>
      </div>

      <div className="jm-page-content">
        {isLoading ? (
          <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyCenter: 'center', flexDirection: 'column', gap: '16px' }}>
             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
             <p style={{ color: '#64748b', fontWeight: 600 }}>Syncing Engine Data...</p>
          </div>
        ) : (
          <>
            {activeTab === 'create' && (
              <div className="jm-page-create-grid">
                <form className="jm-form-section" onSubmit={handleSubmit}>
                  <div className="jm-input-group">
                    <label className="jm-label">Equipment / SFI Code</label>
                    <Select
                      className="jm-select-container"
                      classNamePrefix="jm-select"
                      options={sfiOptions}
                      value={sfiOptions.find(opt => opt.value === form.sfi)}
                      onChange={handleSfiChange}
                      placeholder="Select or search SFI Code..."
                      isClearable
                      menuPortalTarget={selectMenuPortalTarget}
                      maxMenuHeight={320}
                      styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
                    />
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Job Title / Routine Name</label>
                    <input 
                      className="jm-input" 
                      placeholder="e.g. Main Engine Injector Performance Test" 
                      value={form.title}
                      onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Priority Level</label>
                    <div className="jm-priority-row">
                      <div 
                        className={`jm-priority-pill routine ${form.priority === 'Low' ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, priority: 'Low' }))}
                      >
                        <Clock size={16} />
                        <span>Routine</span>
                      </div>
                      <div 
                        className={`jm-priority-pill essential ${form.priority === 'Medium' ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, priority: 'Medium' }))}
                      >
                        <Shield size={16} />
                        <span>Essential</span>
                      </div>
                      <div 
                        className={`jm-priority-pill critical ${form.priority === 'High' ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, priority: 'High' }))}
                      >
                        <AlertCircle size={16} />
                        <span>Critical</span>
                      </div>
                    </div>
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Target Completion Date</label>
                    <input 
                      type="date" 
                      className="jm-input" 
                      value={form.dueDate}
                      onChange={(e) => setForm(prev => ({ ...prev, dueDate: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Technical Notes & Instructions</label>
                    <textarea 
                      className="jm-textarea" 
                      placeholder="Add clear and proper notes for this job..."
                      style={{ minHeight: '120px' }}
                      value={form.notes}
                      onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                    />
                  </div>

                  <div className="jm-form-actions" style={{ marginTop: '20px' }}>
                    <button className="jm-submit-btn" type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Processing...' : (
                        <>
                          <Send size={18} /> Schedule & Dispatch Job to Vessel
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <div className="jm-info-card">
                  <h3 className="jm-info-title">
                    <Info size={16} color="#0ea5e9" /> 
                    Maintenance Guidelines
                  </h3>
                  
                  <div className="jm-info-item">
                    <div className="jm-info-icon"><CheckCircle size={14} color="#10b981" /></div>
                    <div className="jm-info-text">
                      <h4>Audit Compliance</h4>
                      <p>All jobs created here are logged in the Vessel Audit Trail. Ensure SFI codes are correct.</p>
                    </div>
                  </div>

                  <div className="jm-info-item">
                    <div className="jm-info-icon"><Wrench size={14} color="#2563eb" /></div>
                    <div className="jm-info-text">
                      <h4>Evidence Collection</h4>
                      <p>Critical jobs will require photo evidence from the vessel engineer upon completion.</p>
                    </div>
                  </div>

                  <div className="jm-info-item">
                    <div className="jm-info-icon"><Calendar size={14} color="#f59e0b" /></div>
                    <div className="jm-info-text">
                      <h4>Calendar Sync</h4>
                      <p>Scheduled jobs automatically sync with the Vessel's master calendar once dispatched.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'due' && (
              <div className="jm-section-stack">
                <div className="jm-sub-tabs-container">
                  <div className="jm-sub-tabs">
                    <button 
                      className={`jm-sub-tab ${dueSubTab === 'due' ? 'active' : ''}`}
                      onClick={() => setDueSubTab('due')}
                    >
                      <List size={16} />
                      Due Maintenance Jobs
                      <span className={`jm-pill-count ${dueSubTab === 'due' ? 'white' : 'blue'}`}>{activeWorkOrders.length}</span>
                    </button>
                    <button 
                      className={`jm-sub-tab ${dueSubTab === 'deferred' ? 'active' : ''}`}
                      onClick={() => setDueSubTab('deferred')}
                    >
                      <Hourglass size={16} />
                      Deferred Jobs
                      <span className={`jm-pill-count ${dueSubTab === 'deferred' ? 'white' : 'orange'}`}>{deferredCount}</span>
                    </button>
                  </div>
                </div>

                {dueSubTab === 'due' ? (
                  <>
                    <div className="jm-section-header">
                      <div>
                        <h3 style={{ marginBottom: '4px' }}>
                          Due Maintenance Jobs
                        </h3>
                        <p>Current active work orders requiring vessel attention and completion.</p>
                      </div>
                    </div>
                    <div className="jm-due-table-wrapper">
                      <table className="jm-due-table">
                      <thead>
                        <tr>
                          <th>SFI Code</th>
                          <th>Job Description</th>
                          <th>Priority</th>
                          <th>Status</th>
                          <th>Due Date</th>
                          <th style={{ textAlign: 'right' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginatedWorkOrders.length === 0 ? (
                          <tr>
                            <td colSpan="6" style={{ textAlign: 'center', padding: '100px 0', color: '#94a3b8' }}>
                              <CheckCircle size={48} style={{ marginBottom: '16px', opacity: 0.2 }} />
                              <p>No pending jobs at this moment.</p>
                            </td>
                          </tr>
                        ) : (
                          paginatedWorkOrders.map(wo => (
                            <tr key={wo._id} className="jm-due-row">
                              <td>
                                <div className="jm-due-tag"><Wrench size={12} /> {wo.pmsSfiCode}</div>
                              </td>
                              <td className="jm-due-title" style={{ fontWeight: 700 }}>{wo.title}</td>
                              <td>
                                <span style={{ 
                                  padding: '4px 10px', 
                                  borderRadius: '6px', 
                                  fontSize: '11px', 
                                  fontWeight: 700,
                                  background: wo.priority === 'High' ? '#fee2e2' : wo.priority === 'Medium' ? '#fef3c7' : '#ecfdf5',
                                  color: wo.priority === 'High' ? '#991b1b' : wo.priority === 'Medium' ? '#92400e' : '#065f46'
                                }}>
                                  {wo.priority === 'High' ? 'CRITICAL' : wo.priority === 'Medium' ? 'ESSENTIAL' : 'ROUTINE'}
                                </span>
                              </td>
                              <td>
                                <div className="jm-due-tag">{wo.status}</div>
                              </td>
                              <td style={{ fontWeight: 700, color: '#334155' }}>
                                {wo.dueDate ? new Date(wo.dueDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '---'}
                              </td>
                              <td style={{ textAlign: 'right' }}>
                                <div className="jm-action-cell">
                                  <button className="jm-view-btn" onClick={(e) => { e.stopPropagation(); setViewingJob({ ...wo, enableReportUpload: true }); }}>
                                    View
                                  </button>
                                  <button
                                    className="jm-view-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedClosingJob(wo);
                                      openModal('closeJob');
                                    }}
                                  >
                                    Close Job
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>

                      {activeWorkOrders.length > itemsPerPage && (
                        <div className="jm-pagination">
                          <button
                            className="jm-pg-btn"
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <div className="jm-pg-number">
                            Page {currentPage} of {totalPages}
                          </div>
                          <button
                            className="jm-pg-btn"
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                          >
                            <ChevronRight size={20} />
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="jm-section-header">
                      <div>
                        <h3 style={{ marginBottom: '4px' }}>
                          Deferred Jobs
                        </h3>
                        <p>Subcomponent of Due Jobs: postponed work requiring review and reschedule.</p>
                      </div>
                    </div>
                    <div className="jm-due-table-wrapper">
                      <table className="jm-due-table">
                        <thead>
                          <tr>
                            <th>SFI Code</th>
                            <th>Job Description</th>
                            <th>Priority</th>
                            <th>Deferred On</th>
                            <th>New Target Date</th>
                            <th>Reason</th>
                            <th>DMO?</th>
                            <th style={{ textAlign: 'right' }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {deferredJobs.length === 0 ? (
                            <tr>
                              <td colSpan="8" style={{ textAlign: 'center', padding: '100px 0', color: '#94a3b8' }}>
                                <Hourglass size={48} style={{ marginBottom: '16px', opacity: 0.2 }} />
                                <p>No deferred jobs at this moment.</p>
                              </td>
                            </tr>
                          ) : (
                            deferredJobs.map((job) => (
                              <tr key={job.id} className="jm-due-row">
                                <td>{job.sfiCode}</td>
                                <td className="jm-due-title">{job.title}</td>
                                <td><span className={`jm-status-badge ${job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'}`}>{formatPriorityLabel(job.priority)}</span></td>
                                <td>{new Date(job.deferredOn).toLocaleDateString()}</td>
                                <td>{job.targetDate}</td>
                                <td className="jm-clamp">{job.reason}</td>
                                <td>{job.isDmo ? <span className="jm-status-badge blue">DMO</span> : '-'}</td>
                                <td style={{ textAlign: 'right' }}>
                                  <div className="jm-action-cell">
                                    <button
                                      className="jm-view-btn"
                                      onClick={() =>
                                        openReadOnlyView({
                                          title: job.title,
                                          priority: job.priority,
                                          status: job.isDmo ? 'Deferred (DMO)' : 'Deferred',
                                          dueDate: null,
                                          dueDateLabel: job.targetDate,
                                          description: job.reason,
                                          pmsSfiCode: job.sfiCode,
                                          assignedTo: ['Chief Engineer']
                                        })
                                      }
                                    >
                                      View
                                    </button>
                                    <button
                                      className="jm-view-btn"
                                      onClick={() => {
                                        setSelectedRescheduleJob(job);
                                        setRescheduleDate(new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]);
                                        setRescheduleNotes('');
                                        openModal('rescheduleDeferred');
                                      }}
                                    >
                                      Reschedule
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="jm-page-calendar-container">
                <div className="jm-cal-header">
                  <div className="jm-cal-month" style={{ fontSize: '18px', fontWeight: 800 }}>
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </div>
                  <div className="jm-cal-nav">
                    <button className="jm-cal-nav-btn" onClick={() => changeMonth(-1)}><ChevronLeft size={18} /></button>
                    <button className="jm-cal-nav-btn" onClick={() => setCurrentDate(new Date())}>Current Month</button>
                    <button className="jm-cal-nav-btn" onClick={() => changeMonth(1)}><ChevronRight size={18} /></button>
                  </div>
                </div>
                
                <div className="jm-page-cal-grid">
                  {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                    <div key={day} className="jm-cal-weekday" style={{ padding: '16px' }}>{day}</div>
                  ))}
                  {calendarDays.map((d, index) => {
                    const jobs = getJobsForDate(d.date);
                    const isToday = d.date.toDateString() === today.toDateString();
                    const maxVisible = 3;
                    const visibleJobs = jobs.slice(0, maxVisible);
                    const hiddenJobsCount = jobs.length - maxVisible;
                    
                    return (
                      <div 
                        key={index} 
                        className={`jm-page-cal-day ${d.month !== 'current' ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                        onClick={() => {
                          if (jobs.length > 0) {
                            setSelectedDateJobs({ date: d.date, jobs });
                          }
                        }}
                      >
                        <div className="jm-cal-date-wrap">
                          <span className="jm-cal-date">{d.day}</span>
                        </div>
                        <div className="jm-cal-events">
                          {visibleJobs.map((job, jIdx) => (
                            <div key={job._id || jIdx} className={`jm-cal-event ${
                              job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'
                            }`} title={job.title}>
                              {job.title}
                            </div>
                          ))}
                          {hiddenJobsCount > 0 && (
                            <div className="jm-cal-more">
                              +{hiddenJobsCount} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}


            {activeTab === 'dmo' && (
              <div className="jm-section-stack">
                <div className="jm-section-header">
                  <div>
                    <h3>Drydock Maintenance Order (DMO) Log</h3>
                    <p>Track all drydock-planned maintenance from manual DMO creation and deferred-to-DMO actions.</p>
                  </div>
                  <button className="jm-submit-btn" style={{ width: 'auto', padding: '10px 16px' }} onClick={() => openModal('createDmo')}>
                    <Plus size={16} /> Create DMO Job
                  </button>
                </div>
                <div className="jm-flow-grid two">
                  <div className="jm-flow-card">
                    <h4>Source 1 - Create Job with DMO Tag</h4>
                    <p>Use create flow and enable DMO so it enters drydock register directly.</p>
                  </div>
                  <div className="jm-flow-card">
                    <h4>Source 2 - Deferred Job to DMO</h4>
                    <p>Deferred jobs marked for drydock are auto-listed here for period planning and costing.</p>
                  </div>
                </div>
                <div className="jm-due-table-wrapper">
                  <table className="jm-due-table">
                    <thead>
                      <tr>
                        <th>DMO Ref</th>
                        <th>Job Description</th>
                        <th>SFI Code</th>
                        <th>Priority</th>
                        <th>Source</th>
                        <th>Est. Cost (USD)</th>
                        <th>Drydock Period</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dmoJobs.map((job) => (
                        <tr key={job.id} className="jm-due-row">
                          <td style={{ fontWeight: 800, color: '#1d4ed8' }}>{job.id}</td>
                          <td className="jm-due-title">{job.title}</td>
                          <td>{job.sfiCode}</td>
                          <td><span className={`jm-status-badge ${job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'}`}>{formatPriorityLabel(job.priority)}</span></td>
                          <td><span className={`jm-status-badge ${job.source === 'Deferred' ? 'orange' : 'blue'}`}>{job.source}</span></td>
                          <td>${job.estimatedCost.toLocaleString()}</td>
                          <td>{job.drydockPeriod}</td>
                          <td><span className="jm-status-badge neutral">{job.status}</span></td>
                          <td style={{ textAlign: 'right' }}>
                            <button
                              className="jm-view-btn"
                              onClick={() =>
                                openReadOnlyView({
                                  title: job.title,
                                  priority: job.priority,
                                  status: `DMO - ${job.status}`,
                                  dueDate: null,
                                  dueDateLabel: job.drydockPeriod,
                                  description: job.scopeNotes || `Source: ${job.source}. Estimated Cost: $${job.estimatedCost.toLocaleString()}`,
                                  pmsSfiCode: job.sfiCode,
                                  assignedTo: ['Chief Engineer'],
                                  dmoDetails: {
                                    dmoRef: job.id,
                                    source: job.source,
                                    estimatedCost: job.estimatedCost,
                                    drydockPeriod: job.drydockPeriod,
                                    shipyardPort: job.shipyardPort || 'TBD',
                                    scopeNotes: job.scopeNotes || 'No additional scope notes provided.'
                                  }
                                })
                              }
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'defects' && (
              <div className="jm-section-stack">
                <div className="jm-section-header">
                  <div>
                    <h3>Defect Reports</h3>
                    <p>Defect lifecycle from discovery to closure with report and evidence tracking.</p>
                  </div>
                  <button className="jm-submit-btn" style={{ width: 'auto', padding: '10px 16px', background: '#dc2626' }} onClick={() => openModal('createDefect')}>
                    <Plus size={16} /> Create Defect Report
                  </button>
                </div>
                <div className="jm-flow-grid four">
                  <div className="jm-flow-card"><h4>1. Defect Found</h4><p>Create defect with SFI, details, severity and photo.</p></div>
                  <div className="jm-flow-card"><h4>2. Job Linked</h4><p>System auto-generates linked maintenance job in Due Jobs.</p></div>
                  <div className="jm-flow-card"><h4>3. Close with Evidence</h4><p>Rectification report and photos are required to close.</p></div>
                  <div className="jm-flow-card"><h4>4. Logged</h4><p>Closed defects move to evidence log with timestamps.</p></div>
                </div>

                <div className="jm-due-table-wrapper">
                  <table className="jm-due-table">
                    <thead>
                      <tr>
                        <th>Defect No.</th>
                        <th>Equipment / Location</th>
                        <th>Description</th>
                        <th>Severity</th>
                        <th>Reported By</th>
                        <th>Date Found</th>
                        <th>Linked Job</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openDefects.map((d) => (
                        <tr key={d.id} className="jm-due-row">
                          <td style={{ fontWeight: 800, color: '#b91c1c' }}>{d.id}</td>
                          <td>{d.equipment}</td>
                          <td className="jm-clamp">{d.description}</td>
                          <td><span className={`jm-status-badge ${d.severity === 'Critical' ? 'critical' : d.severity === 'Major' ? 'orange' : 'essential'}`}>{d.severity.toUpperCase()}</span></td>
                          <td>{d.reportedBy}</td>
                          <td>{new Date(d.dateFound).toLocaleDateString()}</td>
                          <td><span className="jm-status-badge neutral">{d.linkedJob}</span></td>
                          <td style={{ textAlign: 'right' }}>
                            <button
                              className="jm-view-btn"
                              style={{ marginRight: '6px' }}
                              onClick={() =>
                                openReadOnlyView({
                                  title: d.id,
                                  priority: d.severity === 'Critical' ? 'High' : d.severity === 'Major' ? 'Medium' : 'Low',
                                  status: 'Open Defect',
                                  dueDate: d.dateFound,
                                  description: d.description,
                                  pmsSfiCode: d.equipment,
                                  assignedTo: [d.reportedBy]
                                })
                              }
                            >
                              View
                            </button>
                            <button
                              className="jm-view-btn"
                              onClick={() => {
                                setSelectedDefect(d);
                                openModal('closeDefect');
                              }}
                            >
                              Close
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {activeTab === 'completed' && (
              <div className="jm-section-stack">
                <div className="jm-section-header">
                  <div>
                    <h3>Completed Maintenance Jobs</h3>
                    <p>Jobs closed from Due Jobs with completion report details and evidence.</p>
                  </div>
                </div>
                <div className="jm-due-table-wrapper">
                  <table className="jm-due-table">
                    <thead>
                      <tr>
                        <th>Job Ref</th>
                        <th>Job Description</th>
                        <th>SFI Code</th>
                        <th>Priority</th>
                        <th>Completed On</th>
                        <th>Completed By</th>
                        <th>Evidence</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {closedJobs.length === 0 ? (
                        <tr>
                          <td colSpan="8" style={{ textAlign: 'center', color: '#94a3b8', padding: '28px 0' }}>
                            No completed maintenance jobs yet.
                          </td>
                        </tr>
                      ) : (
                        closedJobs.map((j) => (
                          <tr key={j.id} className="jm-due-row">
                            <td style={{ fontWeight: 800, color: '#15803d' }}>{j.id}</td>
                            <td className="jm-due-title">{j.title}</td>
                            <td>{j.sfiCode}</td>
                            <td><span className={`jm-status-badge ${j.priority === 'High' ? 'critical' : j.priority === 'Medium' ? 'essential' : 'routine'}`}>{formatPriorityLabel(j.priority)}</span></td>
                            <td>{new Date(j.completedOn).toLocaleDateString()}</td>
                            <td>{j.completedBy}</td>
                            <td><span className="jm-status-badge blue">{j.evidenceImages?.length || 0} PHOTOS</span></td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                className="jm-view-btn"
                                onClick={() =>
                                  openReadOnlyView({
                                    title: j.title,
                                    priority: j.priority,
                                    status: 'Completed Job',
                                    dueDate: j.dueDate,
                                    description: j.completionNotes,
                                    pmsSfiCode: j.sfiCode,
                                    assignedTo: [j.completedBy],
                                    evidenceImages: Array.isArray(j.evidenceImages) ? j.evidenceImages : [],
                                    closureDetails: {
                                      completedOn: j.completedOn,
                                      completedBy: j.completedBy,
                                      completionNotes: j.completionNotes
                                    }
                                  })
                                }
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="jm-section-header">
                  <div>
                    <h3>Completed Defects</h3>
                    <p>Closed defect reports with uploaded evidence and closure details.</p>
                  </div>
                </div>
                <div className="jm-due-table-wrapper">
                  <table className="jm-due-table">
                    <thead>
                      <tr>
                        <th>Defect No.</th>
                        <th>Equipment</th>
                        <th>Description</th>
                        <th>Severity</th>
                        <th>Closed On</th>
                        <th>Closed By</th>
                        <th>Evidence</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {closedDefects.map((d) => (
                        <tr key={d.id} className="jm-due-row">
                          <td style={{ fontWeight: 800, color: '#15803d' }}>{d.id}</td>
                          <td>{d.equipment}</td>
                          <td className="jm-clamp">{d.description}</td>
                          <td><span className={`jm-status-badge ${d.severity === 'Critical' ? 'critical' : d.severity === 'Major' ? 'orange' : 'essential'}`}>{d.severity.toUpperCase()}</span></td>
                          <td>{new Date(d.closedOn).toLocaleDateString()}</td>
                          <td>{d.closedBy}</td>
                          <td>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {d.hasReport && <span className="jm-status-badge routine">REPORT</span>}
                              <span className="jm-status-badge blue">{d.photos} PHOTOS</span>
                            </div>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <button
                              className="jm-view-btn"
                              onClick={() =>
                                openReadOnlyView({
                                  title: d.id,
                                  priority: d.severity === 'Critical' ? 'High' : d.severity === 'Major' ? 'Medium' : 'Low',
                                  status: 'Closed Defect',
                                  dueDate: d.closedOn,
                                  description: d.description,
                                  pmsSfiCode: d.equipment,
                                  assignedTo: [d.closedBy],
                                  evidenceImages: Array.isArray(d.evidenceImages) ? d.evidenceImages : []
                                })
                              }
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {selectedDateJobs && (
        <div className="job-management-overlay show" onClick={() => setSelectedDateJobs(null)}>
          <div className="job-management-modal" style={{ width: '400px', height: 'auto', maxHeight: '80vh' }} onClick={e => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '16px 20px' }}>
              <div className="jm-header-title">
                <h2>Jobs on {selectedDateJobs.date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</h2>
              </div>
              <button className="jm-close-btn" onClick={() => setSelectedDateJobs(null)}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '16px 20px', overflowY: 'auto' }}>
              {selectedDateJobs.jobs.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#64748b', margin: '20px 0' }}>No jobs scheduled for this date.</p>
              ) : (
                <div className="jm-due-list">
                  {selectedDateJobs.jobs.map(job => (
                    <div key={job._id} className="jm-due-item" style={{ padding: '10px 14px', gap: '12px' }} onClick={() => { setSelectedDateJobs(null); setViewingJob({ ...job, enableReportUpload: true }); }}>
                      <div className={`jm-due-priority ${job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'}`}></div>
                      <div className="jm-due-main">
                        <div className="jm-due-title" style={{ fontSize: '13px' }}>{job.title}</div>
                        <div className="jm-due-meta">
                          <span className="jm-due-tag">{job.pmsSfiCode}</span>
                          <span style={{ fontWeight: 700, color: job.priority === 'High' ? '#ef4444' : job.priority === 'Medium' ? '#f59e0b' : '#10b981' }}>{job.priority}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {viewingJob && (
        <div className="job-management-overlay show" onClick={closeViewingJobModal}>
          <div className="job-management-modal" style={{ width: '760px', height: 'auto', maxHeight: '92vh' }} onClick={e => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px', background: 'linear-gradient(135deg, #0f172a, #1e40af)' }}>
              <div className="jm-header-title">
                <h2 style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Info size={18} /> Job Details
                </h2>
              </div>
              <button className="jm-close-btn" style={{ color: '#94a3b8' }} onClick={closeViewingJobModal}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '24px', overflowY: 'auto' }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: 0, paddingRight: '20px' }}>{viewingJob.title}</h3>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '6px', 
                    fontSize: '11px', 
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    background: viewingJob.priority === 'High' ? '#fee2e2' : viewingJob.priority === 'Medium' ? '#fef3c7' : '#ecfdf5',
                    color: viewingJob.priority === 'High' ? '#991b1b' : viewingJob.priority === 'Medium' ? '#92400e' : '#065f46'
                  }}>
                    {viewingJob.priority === 'High' ? 'CRITICAL' : viewingJob.priority === 'Medium' ? 'ESSENTIAL' : 'ROUTINE'}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
                  <div className="jm-due-tag"><Wrench size={14} /> SFI: {viewingJob.pmsSfiCode || viewingJob.sfiCode || 'N/A'}</div>
                  <div className="jm-due-tag"><Clock size={14} /> Due: {viewingJob.dueDateLabel || (viewingJob.dueDate ? new Date(viewingJob.dueDate).toLocaleDateString() : 'N/A')}</div>
                </div>

                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Description</h4>
                  <p style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', margin: 0 }}>
                    {viewingJob.description || 'No detailed description provided.'}
                  </p>
                </div>

                {Array.isArray(viewingJob.evidenceImages) && viewingJob.evidenceImages.length > 0 && (
                  <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
                    <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                      Evidence Images
                    </h4>
                    <div className="jm-evidence-strip">
                      {viewingJob.evidenceImages.slice(0, 4).map((src, idx) => (
                        <img key={`view-evidence-${idx}`} src={src} alt={`Evidence ${idx + 1}`} className="jm-evidence-img" />
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ background: '#f0f4f8', padding: '12px 16px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>Status</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>{viewingJob.status}</div>
                  </div>
                  <div style={{ background: '#f0f4f8', padding: '12px 16px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>Assigned To</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>
                      {viewingJob.assignedTo && viewingJob.assignedTo.length > 0 ? viewingJob.assignedTo.join(', ') : 'Unassigned'}
                    </div>
                  </div>
                </div>

                {viewingJob.closureDetails && (
                  <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginTop: '16px' }}>
                    <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                      Closure Details
                    </h4>
                    <p style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', margin: 0 }}>
                      <strong>Completed By:</strong> {viewingJob.closureDetails.completedBy}<br />
                      <strong>Completion Date:</strong> {new Date(viewingJob.closureDetails.completedOn).toLocaleDateString()}<br />
                      <strong>Notes:</strong> {viewingJob.closureDetails.completionNotes}
                    </p>
                  </div>
                )}

                {viewingJob.dmoDetails && (
                  <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginTop: '16px' }}>
                    <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                      DMO Details
                    </h4>
                    <p style={{ fontSize: '13px', color: '#334155', lineHeight: '1.7', margin: 0 }}>
                      <strong>DMO Ref:</strong> {viewingJob.dmoDetails.dmoRef}<br />
                      <strong>Source:</strong> {viewingJob.dmoDetails.source}<br />
                      <strong>Drydock Period:</strong> {viewingJob.dmoDetails.drydockPeriod}<br />
                      <strong>Estimated Cost:</strong> ${Number(viewingJob.dmoDetails.estimatedCost || 0).toLocaleString()}<br />
                      <strong>Shipyard / Port:</strong> {viewingJob.dmoDetails.shipyardPort}<br />
                      <strong>Scope Notes:</strong> {viewingJob.dmoDetails.scopeNotes}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div style={{ padding: '16px 24px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', borderRadius: '0 0 16px 16px' }}>
              <button 
                onClick={closeViewingJobModal}
                style={{ padding: '8px 20px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: 700, color: '#475569', cursor: 'pointer' }}
              >
                 Close
              </button>
            </div>
          </div>
        </div>
      )}

      {reportUploadJob && (
        <div className="job-management-overlay show" onClick={closeReportUpload}>
          <div className="job-management-modal" style={{ width: '560px', maxHeight: '85vh' }} onClick={e => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px', background: 'linear-gradient(135deg, #0f172a, #1e40af)' }}>
              <div className="jm-header-title">
                <h2 style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={18} /> Report Upload
                </h2>
              </div>
              <button className="jm-close-btn" style={{ color: '#94a3b8' }} onClick={closeReportUpload}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '20px 24px', overflowY: 'auto' }}>
              <div className="jm-report-head">
                <p>
                  Upload completion evidence for <strong>{reportUploadJob.title}</strong>
                </p>
                <div className="jm-report-meta">
                  <span className="jm-status-badge neutral">SFI {reportUploadJob.pmsSfiCode || reportUploadJob.sfiCode || 'N/A'}</span>
                  <span className="jm-status-badge blue">Due {reportUploadJob.dueDate ? new Date(reportUploadJob.dueDate).toLocaleDateString() : 'N/A'}</span>
                </div>
              </div>

              <div className="jm-upload-box">
                <div className="jm-upload-label"><ImageIcon size={15} /> Upload Photos</div>
                <label className="jm-upload-zone compact">
                  <span className="jm-upload-zone-title">Select or drag photo files</span>
                  <span className="jm-upload-zone-sub">JPG, PNG, WEBP supported</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      if (files.length) setReportPhotoFiles((prev) => [...prev, ...files]);
                      e.target.value = '';
                    }}
                  />
                </label>
                {reportPhotoFiles.length > 0 && (
                  <ul className="jm-upload-list modern">
                    {reportPhotoFiles.map((file, idx) => (
                      <li key={`photo-${file.name}-${idx}`}>
                        <span className="jm-file-pill">Photo</span>
                        <span className="jm-file-name">{file.name}</span>
                        <button type="button" onClick={() => setReportPhotoFiles((prev) => prev.filter((_, i) => i !== idx))}>Remove</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="jm-upload-box">
                <div className="jm-upload-label"><FileText size={15} /> Upload PDF Reports</div>
                <label className="jm-upload-zone compact">
                  <span className="jm-upload-zone-title">Select report documents</span>
                  <span className="jm-upload-zone-sub">PDF files only</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      if (files.length) setReportPdfFiles((prev) => [...prev, ...files]);
                      e.target.value = '';
                    }}
                  />
                </label>
                {reportPdfFiles.length > 0 && (
                  <ul className="jm-upload-list modern">
                    {reportPdfFiles.map((file, idx) => (
                      <li key={`pdf-${file.name}-${idx}`}>
                        <span className="jm-file-pill pdf">PDF</span>
                        <span className="jm-file-name">{file.name}</span>
                        <button type="button" onClick={() => setReportPdfFiles((prev) => prev.filter((_, i) => i !== idx))}>Remove</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div style={{ padding: '16px 24px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', borderRadius: '0 0 16px 16px' }}>
              <div className="jm-upload-summary">
                {reportPhotoFiles.length} photo(s), {reportPdfFiles.length} pdf(s)
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={closeReportUpload} className="jm-footer-btn muted">Cancel</button>
              <button onClick={handleUploadReport} className="jm-footer-btn primary">Upload Report</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'closeJob' && (
        <div className="job-management-overlay show" onClick={closeModal}>
          <div className="job-management-modal" style={{ width: '620px', height: 'auto', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px' }}>
              <div className="jm-header-title">
                <h2>Close Job</h2>
              </div>
              <button className="jm-close-btn" onClick={closeModal}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '20px 24px' }}>
              {selectedClosingJob ? (
                <div style={{ marginBottom: '12px', fontSize: '12px', color: '#64748b', fontWeight: 700 }}>
                  PMS: {selectedClosingJob.title} · SFI {selectedClosingJob.pmsSfiCode || selectedClosingJob.sfiCode || 'N/A'}
                </div>
              ) : null}
              <div className="jm-choice-grid">
                <button className={`jm-choice-card ${closeAction === 'complete' ? 'active' : ''}`} onClick={() => setCloseAction('complete')} type="button">
                  <CheckCircle size={18} /> Mark as Completed
                  <small style={{ display: 'block', marginTop: '6px', color: '#64748b', fontWeight: 600 }}>Job done successfully</small>
                </button>
                <button className={`jm-choice-card ${closeAction === 'defer' ? 'active' : ''}`} onClick={() => setCloseAction('defer')} type="button">
                  <Hourglass size={18} /> Defer Job
                  <small style={{ display: 'block', marginTop: '6px', color: '#64748b', fontWeight: 600 }}>Postpone to later date</small>
                </button>
              </div>

              {closeAction === 'complete' ? (
                <div className="jm-form-section" style={{ gap: '12px' }}>
                  <div className="jm-input-group">
                    <label className="jm-label">Completion Notes</label>
                    <textarea
                      className="jm-textarea"
                      placeholder="Describe what was done, parts used, findings..."
                      value={completionNotes}
                      onChange={(e) => setCompletionNotes(e.target.value)}
                    />
                  </div>
                  <div className="jm-input-group">
                    <label className="jm-label">Evidence Photo</label>
                    <label className="jm-upload-zone">
                      <div style={{ display: 'inline-flex', width: '36px', height: '36px', borderRadius: '10px', background: '#e0e7ff', alignItems: 'center', justifyContent: 'center', color: '#3730a3' }}>
                        <ImageIcon size={18} />
                      </div>
                      <p>Click to upload or drag photo here</p>
                      <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>Required for critical jobs</p>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          setCloseJobPhotos((prev) => [...prev, ...files].slice(0, 5));
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {closeJobPhotos.length > 0 && (
                      <small style={{ color: '#64748b', fontSize: '11px' }}>{closeJobPhotos.length} evidence photo(s) selected</small>
                    )}
                  </div>
                  <div className="jm-two-col">
                    <div className="jm-input-group">
                      <label className="jm-label">Completed By</label>
                      <input className="jm-input" value={completedBy} onChange={(e) => setCompletedBy(e.target.value)} />
                    </div>
                    <div className="jm-input-group">
                      <label className="jm-label">Completion Date</label>
                      <input className="jm-input" type="date" value={completionDate} onChange={(e) => setCompletionDate(e.target.value)} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="jm-form-section" style={{ gap: '12px' }}>
                  <div className="jm-input-group">
                    <label className="jm-label">Reason for Deferral</label>
                    <textarea
                      className="jm-textarea"
                      placeholder="Reason for postponement..."
                      value={deferReason}
                      onChange={(e) => setDeferReason(e.target.value)}
                    />
                  </div>
                  <div className="jm-input-group">
                    <label className="jm-label">New Target Date</label>
                    <input className="jm-input" type="date" value={deferTargetDate} onChange={(e) => setDeferTargetDate(e.target.value)} />
                  </div>
                  <label className={`jm-toggle-box ${isDeferToDmo ? 'active' : ''}`}>
                    <input type="checkbox" checked={isDeferToDmo} onChange={(e) => setIsDeferToDmo(e.target.checked)} />
                    <span>Defer to Drydock (DMO)</span>
                  </label>
                  {isDeferToDmo && (
                    <div className="jm-two-col">
                      <div className="jm-input-group">
                        <label className="jm-label">DMO Reference No.</label>
                        <input className="jm-input" placeholder="e.g. DMO-2026-015" value={deferDmoRef} onChange={(e) => setDeferDmoRef(e.target.value)} />
                      </div>
                      <div className="jm-input-group">
                        <label className="jm-label">Drydock Period</label>
                        <input className="jm-input" placeholder="e.g. Jun 2026" value={deferDrydockPeriod} onChange={(e) => setDeferDrydockPeriod(e.target.value)} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="jm-modal-footer">
              <button className="jm-footer-btn muted" onClick={closeModal}>Cancel</button>
              <button
                className={`jm-footer-btn ${closeAction === 'complete' ? 'success' : 'warning'}`}
                onClick={handleCloseJobAction}
              >
                {closeAction === 'complete' ? 'Confirm Completion' : 'Save as Deferred'}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'rescheduleDeferred' && (
        <div className="job-management-overlay show" onClick={closeModal}>
          <div className="job-management-modal" style={{ width: '560px', height: 'auto', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px' }}>
              <div className="jm-header-title">
                <h2>Reschedule Deferred Job</h2>
              </div>
              <button className="jm-close-btn" onClick={closeModal}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '20px 24px' }}>
              {selectedRescheduleJob ? (
                <div style={{ marginBottom: '12px', fontSize: '12px', color: '#64748b', fontWeight: 700 }}>
                  {selectedRescheduleJob.title} · SFI {selectedRescheduleJob.sfiCode || 'N/A'}
                </div>
              ) : null}
              <div className="jm-form-section" style={{ gap: '12px' }}>
                <div className="jm-input-group">
                  <label className="jm-label">New Scheduled Date</label>
                  <input
                    className="jm-input"
                    type="date"
                    value={rescheduleDate}
                    onChange={(e) => setRescheduleDate(e.target.value)}
                  />
                </div>
                <div className="jm-input-group">
                  <label className="jm-label">Reschedule Notes (optional)</label>
                  <textarea
                    className="jm-textarea"
                    placeholder="Reason or instruction for this reschedule..."
                    value={rescheduleNotes}
                    onChange={(e) => setRescheduleNotes(e.target.value)}
                  />
                </div>
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '12px 14px', fontSize: '12px', color: '#1d4ed8' }}>
                  {selectedRescheduleJob?.sourceJobId
                    ? 'This will move the deferred job back to Due Jobs with the new date.'
                    : 'This will update the target date in Deferred list for this item.'}
                </div>
              </div>
            </div>
            <div className="jm-modal-footer">
              <button className="jm-footer-btn muted" onClick={closeModal}>Cancel</button>
              <button className="jm-footer-btn primary" onClick={handleRescheduleDeferred}>Confirm Reschedule</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'createDmo' && (
        <div className="job-management-overlay show" onClick={closeModal}>
          <div className="job-management-modal" style={{ width: '640px', height: 'auto', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px' }}>
              <div className="jm-header-title">
                <h2>⚓ Create DMO Job</h2>
              </div>
              <button className="jm-close-btn" onClick={closeModal}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '12px', fontWeight: 600 }}>
                Add a new job to the Drydock Maintenance Order register
              </div>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '12px 14px', fontSize: '12px', color: '#1d4ed8', marginBottom: '12px' }}>
                ℹ️ DMO jobs are planned specifically for the drydock period and will not appear in regular Due Jobs.
              </div>
                <div className="jm-form-section" style={{ gap: '12px' }}>
                <div className="jm-input-group">
                  <label className="jm-label">Equipment / SFI Code</label>
                  <Select
                    className="jm-select-container"
                    classNamePrefix="jm-select"
                    options={sfiOptions}
                    value={sfiOptions.find((opt) => opt.value === createDmoSfi) || null}
                    onChange={(option) => setCreateDmoSfi(option ? option.value : '')}
                    placeholder="Select or search SFI Code..."
                    isClearable
                    menuPortalTarget={selectMenuPortalTarget}
                    maxMenuHeight={320}
                    styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
                  />
                </div>
                <div className="jm-input-group"><label className="jm-label">Job Description</label><input className="jm-input" placeholder="e.g. Underwater Hull Cleaning and Inspection" value={createDmoTitle} onChange={(e) => setCreateDmoTitle(e.target.value)} /></div>
                <div className="jm-two-col">
                  <div className="jm-input-group"><label className="jm-label">DMO Reference No.</label><input className="jm-input" placeholder="e.g. DMO-2026-016" value={createDmoRef} onChange={(e) => setCreateDmoRef(e.target.value)} /></div>
                  <div className="jm-input-group"><label className="jm-label">Priority</label><select className="jm-input" value={createDmoPriority} onChange={(e) => setCreateDmoPriority(e.target.value)}><option value="Medium">Essential</option><option value="High">Critical</option><option value="Low">Routine</option></select></div>
                </div>
                <div className="jm-two-col">
                  <div className="jm-input-group"><label className="jm-label">Drydock Period</label><input className="jm-input" placeholder="e.g. Jun 2026" value={createDmoPeriod} onChange={(e) => setCreateDmoPeriod(e.target.value)} /></div>
                  <div className="jm-input-group"><label className="jm-label">Estimated Cost (USD) (optional)</label><input className="jm-input" type="number" placeholder="e.g. 25000" value={createDmoCost} onChange={(e) => setCreateDmoCost(e.target.value)} /></div>
                </div>
                <div className="jm-input-group"><label className="jm-label">Shipyard / Port (if known)</label><input className="jm-input" placeholder="e.g. Sembcorp Marine, Singapore" value={createDmoShipyard} onChange={(e) => setCreateDmoShipyard(e.target.value)} /></div>
                <div className="jm-input-group">
                  <label className="jm-label">Scope of Work / Notes</label>
                  <textarea className="jm-textarea" placeholder="Detailed scope, specifications, or special instructions..." value={createDmoNotes} onChange={(e) => setCreateDmoNotes(e.target.value)} />
                </div>
              </div>
            </div>
            <div className="jm-modal-footer">
              <button className="jm-footer-btn muted" onClick={closeModal}>Cancel</button>
              <button className="jm-footer-btn primary" onClick={handleCreateDmoAction}>⚓ Save to DMO Log</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'createDefect' && (
        <div className="job-management-overlay show" onClick={closeModal}>
          <div className="job-management-modal" style={{ width: '640px', height: 'auto', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px' }}>
              <div className="jm-header-title">
                <h2>Create Defect Report</h2>
              </div>
              <button className="jm-close-btn" onClick={closeModal}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '20px 24px' }}>
              <div className="jm-form-section" style={{ gap: '12px' }}>
                <div className="jm-input-group">
                  <label className="jm-label">Defect Location (Specific) *</label>
                  <input
                    className="jm-input"
                    placeholder="e.g. Main Engine — Cylinder No. 3, Port Side"
                    value={defectLocation}
                    onChange={(e) => setDefectLocation(e.target.value)}
                  />
                </div>
                <div className="jm-input-group">
                  <label className="jm-label">Defect Description *</label>
                  <textarea
                    className="jm-textarea"
                    placeholder="Describe the defect clearly: what was observed, when, under what conditions..."
                    value={defectDescription}
                    onChange={(e) => setDefectDescription(e.target.value)}
                  />
                </div>
                <div className="jm-input-group">
                  <label className="jm-label">Severity Level *</label>
                <div className="jm-severity-row">
                    <button type="button" className={`jm-severity-btn ${defectSeverity === 'minor' ? 'active' : ''}`} onClick={() => setDefectSeverity('minor')}>
                      ⚠️ Minor
                      <small>No immediate risk</small>
                    </button>
                    <button type="button" className={`jm-severity-btn ${defectSeverity === 'major' ? 'active' : ''}`} onClick={() => setDefectSeverity('major')}>
                      🔶 Major
                      <small>Operational impact</small>
                    </button>
                    <button type="button" className={`jm-severity-btn ${defectSeverity === 'critical' ? 'active' : ''}`} onClick={() => setDefectSeverity('critical')}>
                      🔴 Critical
                      <small>Safety concern</small>
                    </button>
                  </div>
                </div>
                <div className="jm-input-group">
                  <label className="jm-label">Photo Evidence *</label>
                  <label className="jm-upload-zone">
                    <div style={{ display: 'inline-flex', width: '36px', height: '36px', borderRadius: '10px', background: '#e0e7ff', alignItems: 'center', justifyContent: 'center', color: '#3730a3' }}>
                      <ImageIcon size={18} />
                    </div>
                    <p>Click to upload defect photo(s)</p>
                    <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>Min. 1 photo required. Max 5 photos.</p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        setCreateDefectPhotos((prev) => [...prev, ...files].slice(0, 5));
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {createDefectPhotos.length > 0 && (
                    <small style={{ color: '#64748b', fontSize: '11px' }}>{createDefectPhotos.length} photo(s) selected</small>
                  )}
                </div>
                <div className="jm-two-col">
                  <div className="jm-input-group">
                    <label className="jm-label">Reported By *</label>
                    <select className="jm-input" value={defectReportedBy} onChange={(e) => setDefectReportedBy(e.target.value)}>
                      <option>Chief Engineer Raju</option>
                      <option>2nd Eng. Kumar</option>
                    </select>
                  </div>
                  <div className="jm-input-group">
                    <label className="jm-label">Date Found *</label>
                    <input className="jm-input" type="date" value={defectDateFound} onChange={(e) => setDefectDateFound(e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
            <div className="jm-modal-footer">
              <button className="jm-footer-btn muted" onClick={closeModal}>Cancel</button>
              <button className="jm-footer-btn danger" onClick={handleCreateDefectAction}>🔴 Create Defect + Auto-Generate Job</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'closeDefect' && (
        <div className="job-management-overlay show" onClick={closeModal}>
          <div className="job-management-modal" style={{ width: '640px', height: 'auto', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px' }}>
              <div className="jm-header-title">
                <h2>Close Defect Job — {selectedDefect?.id || 'DEF-2026-001'}</h2>
              </div>
              <button className="jm-close-btn" onClick={closeModal}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '12px', fontWeight: 600 }}>
                {selectedDefect?.equipment || 'Main Engine — Cylinder 3'} · {selectedDefect?.description?.split('.')[0] || 'Abnormal vibration'}
              </div>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '12px 14px', fontSize: '12px', color: '#1d4ed8', marginBottom: '12px' }}>
                📋 Closing this job will close the linked Defect Report. Both Closing Report text and Photo evidence are mandatory.
              </div>
              <div className="jm-form-section" style={{ gap: '12px' }}>
                <div className="jm-input-group">
                  <label className="jm-label">Closing / Rectification Report *</label>
                  <textarea
                    className="jm-textarea"
                    style={{ minHeight: '100px' }}
                    placeholder="Describe what was done to rectify the defect. Parts used, procedure followed, test results after repair..."
                    value={closeDefectReport}
                    onChange={(e) => setCloseDefectReport(e.target.value)}
                  />
                </div>
                <div className="jm-input-group">
                  <label className="jm-label">Evidence Photos * (before & after)</label>
                  <label className="jm-upload-zone">
                    <div style={{ display: 'inline-flex', width: '36px', height: '36px', borderRadius: '10px', background: '#e0e7ff', alignItems: 'center', justifyContent: 'center', color: '#3730a3' }}>
                      <ImageIcon size={18} />
                    </div>
                    <p>Upload before &amp; after photos of the repair</p>
                    <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
                      Minimum 1 photo required. These will be stored in the Defect Closing Log.
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        setCloseDefectPhotos((prev) => [...prev, ...files]);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {closeDefectPhotos.length > 0 && (
                    <small style={{ color: '#64748b', fontSize: '11px' }}>{closeDefectPhotos.length} evidence photo(s) selected</small>
                  )}
                </div>
                <div className="jm-two-col">
                  <div className="jm-input-group">
                    <label className="jm-label">Rectified By *</label>
                    <select className="jm-input" value={rectifiedBy} onChange={(e) => setRectifiedBy(e.target.value)}>
                      <option>Chief Engineer</option>
                      <option>2nd Eng.</option>
                    </select>
                  </div>
                  <div className="jm-input-group">
                    <label className="jm-label">Closing Date *</label>
                    <input className="jm-input" type="date" value={closeDefectDate} onChange={(e) => setCloseDefectDate(e.target.value)} />
                  </div>
                </div>
                <div className="jm-input-group">
                  <label className="jm-label">Supervisor / Approved By</label>
                  <select className="jm-input" value={closeDefectSupervisor} onChange={(e) => setCloseDefectSupervisor(e.target.value)}>
                    <option>Master / Superintendent</option>
                    <option>Chief Engineer</option>
                    <option>Technical Superintendent</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="jm-modal-footer">
              <button className="jm-footer-btn muted" onClick={closeModal}>Cancel</button>
              <button className="jm-footer-btn success" onClick={handleCloseDefectAction}>✅ Close Defect + Save to Evidence Log</button>
            </div>
          </div>
        </div>
      )}


    </div>
  );

  return content;
};

const JobManagement = () => {
    return <JobManagementContent embedded={false} />;
};

export default JobManagement;
