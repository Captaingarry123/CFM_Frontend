import React, { useState, useEffect, useCallback } from 'react';
import { Search, Bell, Plus, AlertTriangle, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api } from '../utils/api';

const RANK_OPTIONS = [
  'Master',
  'Chief Officer',
  '2nd Officer',
  '3rd Officer',
  'Chief Engineer',
  '2nd Engineer',
  '3rd Engineer',
  'AB Seaman',
  'Bosun',
  'Cook'
];

const statusClass = (status) => {
  if (status === 'active') return 'bg-emerald-500/20 text-emerald-200';
  if (status === 'expiring') return 'bg-amber-500/20 text-amber-200';
  return 'bg-rose-500/20 text-rose-200';
};

const positionPriorityClass = (priority) => {
  if (priority === 'Urgent') return 'bg-rose-500/20 text-rose-200';
  if (priority === 'High') return 'bg-amber-500/20 text-amber-200';
  return 'bg-sky-500/20 text-sky-200';
};

const fmtDate = (d) => {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return '—';
  }
};

const currentMonthKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

const monthLabelFromKey = (key) => {
  const m = String(key || '').match(/^(\d{4})-(\d{2})$/);
  if (!m) return key || '—';
  return new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric'
  });
};

const CrewingDashboard = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [activeTab, setActiveTab] = useState('Contracts');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [summary, setSummary] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [embarkEvents, setEmbarkEvents] = useState([]);
  const [manningPool, setManningPool] = useState([]);
  const [allotments, setAllotments] = useState([]);
  const [openPositions, setOpenPositions] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [vesselsLoading, setVesselsLoading] = useState(false);
  const [pendingAssignments, setPendingAssignments] = useState([]);
  const [onboardAssignments, setOnboardAssignments] = useState([]);
  const [replacingOptions, setReplacingOptions] = useState([]);

  const [isNewContractModalOpen, setIsNewContractModalOpen] = useState(false);
  const [isAddToPoolModalOpen, setIsAddToPoolModalOpen] = useState(false);
  const [isRecordSignOnModalOpen, setIsRecordSignOnModalOpen] = useState(false);
  const [isRecordSignOffModalOpen, setIsRecordSignOffModalOpen] = useState(false);
  const [isAddPositionModalOpen, setIsAddPositionModalOpen] = useState(false);
  const [isProcessAllModalOpen, setIsProcessAllModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedAssignCrew, setSelectedAssignCrew] = useState(null);
  const [processingAll, setProcessingAll] = useState(false);
  const [processSummary, setProcessSummary] = useState({
    crewOnPayroll: 0,
    totalAllotments: 0,
    pendingApproval: 0,
    monthLabel: monthLabelFromKey(currentMonthKey())
  });
  const [processResult, setProcessResult] = useState(null);

  const [contractForm, setContractForm] = useState({
    crewSource: 'pool',
    crewId: '',
    walkInFullName: '',
    walkInEmail: '',
    walkInPhone: '',
    walkInRank: '',
    walkInNationality: '',
    vesselId: '',
    assignAsRank: 'Chief Officer',
    contractType: 'Standard SEA',
    contractStartDate: '',
    durationMonths: '8',
    signOnPort: '',
    replacingAssignmentId: '',
    basicWage: '2200',
    leavePayRate: '',
    overtimeRate: '',
    cbaAgreement: 'Company CBA 2024',
    allotmentPercent: '80',
    allotmentBankAccount: '',
    autoCreateSeaContract: true,
    generateSeaPdf: true,
    autoAddVisualPlanner: true,
    setupAllotmentSchedule: true,
    arrangeFlightTicket: false,
    notifyCrew: true
  });

  const [poolForm, setPoolForm] = useState({
    entryType: 'new',
    existingCrewId: '',
    firstName: '',
    lastName: '',
    rank: 'Master',
    nationality: 'Filipino',
    dateOfBirth: '',
    bloodGroup: 'A+',
    phone: '',
    email: '',
    passportNo: '',
    seamanBookNo: '',
    homePort: '',
    yearsExperience: '',
    lastVessel: '',
    availableFrom: '',
    sourceAgency: 'Direct Application',
    poolStatus: 'Available',
    notes: '',
    attachDocs: null
  });

  const [signOnForm, setSignOnForm] = useState({
    assignmentId: '',
    signOnDate: '',
    port: '',
    flightOrTransport: ''
  });

  const [signOffForm, setSignOffForm] = useState({
    assignmentId: '',
    signOffDate: '',
    port: '',
    signOffReason: 'Contract Completed'
  });

  const [positionForm, setPositionForm] = useState({
    vesselId: '',
    rankRequired: '',
    requiredBy: '',
    priority: 'Urgent',
    stcwRequirement: 'STCW II/1 — OOW Deck',
    vesselTypeExperience: 'Bulk Carrier',
    flagEndorsementRequired: 'Panama',
    nationalityPreference: '',
    contractDurationMonths: '4',
    cbaStandard: 'ITF CBA',
    minSeaServiceMonths: '',
    budgetUsd: '',
    reasonForOpening: 'Contract expiry — relief',
    additionalNotes: '',
    autoRunAiMatching: true,
    notifyManningAgents: true
  });

  const [processAllForm, setProcessAllForm] = useState({
    month: currentMonthKey(),
    vesselId: 'all',
    paymentMethod: 'bank_transfer',
    processingDate: '',
    sendEmailNotifications: true,
    sendSmsToCrew: false,
    generateReportPdf: true,
    generateBankFile: true
  });

  const loadCore = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const [
        sumRes,
        vRes,
        pendRes,
        onbRes
      ] = await Promise.all([
        api.get('/client/crewing/dashboard-summary').catch(() => ({ data: null })),
        api.get('/client/vessels', { params: { status: 'active' } }).catch(() => ({ data: { vessels: [] } })),
        api.get('/client/crewing/pending-assignments').catch(() => ({ data: { assignments: [] } })),
        api.get('/client/crewing/onboard-assignments').catch(() => ({ data: { assignments: [] } }))
      ]);
      setSummary(sumRes.data);
      setVessels(vRes.data?.vessels || []);
      setPendingAssignments(pendRes.data?.assignments || []);
      setOnboardAssignments(onbRes.data?.assignments || []);
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTabData = useCallback(async () => {
    setError(null);
    try {
      if (activeTab === 'Contracts') {
        const r = await api.get('/client/crewing/contracts');
        setContracts(r.data?.contracts || []);
      } else if (activeTab === 'Sign-On / Off') {
        const r = await api.get('/client/crewing/embarkation-events');
        setEmbarkEvents(r.data?.events || []);
        const [p, o] = await Promise.all([
          api.get('/client/crewing/pending-assignments'),
          api.get('/client/crewing/onboard-assignments')
        ]);
        setPendingAssignments(p.data?.assignments || []);
        setOnboardAssignments(o.data?.assignments || []);
      } else if (activeTab === 'Manning Pool') {
        const r = await api.get('/client/crewing/pool', { params: { status: 'available' } });
        setManningPool(r.data?.crew || []);
      } else if (activeTab === 'Allotments') {
        const r = await api.get('/client/crewing/allotments');
        setAllotments(r.data?.allotments || []);
      } else if (activeTab === 'Open Positions') {
        const r = await api.get('/client/crewing/open-positions');
        setOpenPositions(r.data?.positions || []);
      }
    } catch (e) {
      if (e.response?.status === 403) {
        setError('You may need assignment / crewing permissions for this tab.');
      } else {
        setError(e.response?.data?.message || e.message || 'Failed to load tab');
      }
    }
  }, [activeTab]);

  useEffect(() => {
    loadCore();
  }, [loadCore]);

  useEffect(() => {
    loadTabData();
  }, [loadTabData]);

  useEffect(() => {
    if (!isNewContractModalOpen) return;
    (async () => {
      try {
        const r = await api.get('/client/crewing/pool', { params: { status: 'available' } });
        setManningPool(r.data?.crew || []);
      } catch {
        /* ignore */
      }

      setVesselsLoading(true);
      try {
        const vesselRes = await api.get('/vessels');
        const list = Array.isArray(vesselRes.data) ? vesselRes.data : (vesselRes.data?.vessels || []);
        setVessels(list);
      } catch (err) {
        console.error('Failed to fetch vessels:', err);
      } finally {
        setVesselsLoading(false);
      }
    })();
  }, [isNewContractModalOpen]);

  const handleContractFormChange = (field, value) => {
    setContractForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleVesselChange = async (vesselId) => {
    setContractForm((prev) => ({
      ...prev,
      vesselId,
      replacingAssignmentId: ''
    }));

    if (!vesselId) {
      setReplacingOptions([]);
      return;
    }

    try {
      // Preferred route as requested
      const res = await api.get(`/vessels/${vesselId}/crew`);
      const rows = Array.isArray(res.data) ? res.data : (res.data?.crew || res.data?.members || []);
      setReplacingOptions(rows);
    } catch (error) {
      try {
        // Fallback to existing client-scoped route
        const fallback = await api.get(`/client/vessels/${vesselId}/crew`);
        const rows = Array.isArray(fallback.data) ? fallback.data : (fallback.data?.crew || fallback.data?.members || []);
        setReplacingOptions(rows);
      } catch (fallbackError) {
        console.error('Failed to fetch replacing crew:', fallbackError);
        setReplacingOptions([]);
      }
      console.error('Primary vessel crew fetch failed:', error);
    }
  };

  const submitContract = async () => {
    // Client-side validation
    if (contractForm.crewSource === 'pool' && !contractForm.crewId) {
      setError('Please select a crew member from the manning pool.');
      return;
    }
    if (contractForm.crewSource === 'walk_in' && !contractForm.walkInFullName) {
      setError('Please enter the full name for the walk-in crew member.');
      return;
    }
    if (!contractForm.vesselId) {
      setError('Please select a vessel.');
      return;
    }
    if (!contractForm.contractStartDate) {
      setError('Please select a sign-on date.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await api.post('/client/crewing/contracts', {
        crewSource: contractForm.crewSource,
        crewId: contractForm.crewSource === 'pool' ? contractForm.crewId : undefined,
        walkInCrew: contractForm.crewSource === 'walk_in' ? {
          fullName: contractForm.walkInFullName,
          email: contractForm.walkInEmail,
          phone: contractForm.walkInPhone,
          rank: contractForm.walkInRank,
          nationality: contractForm.walkInNationality
        } : undefined,
        vesselId: contractForm.vesselId,
        contractType: contractForm.contractType,
        startDate: contractForm.contractStartDate,
        durationMonths: parseInt(contractForm.durationMonths, 10) || 8,
        basicWageUsd: parseFloat(contractForm.basicWage || '0'),
        signOnPort: contractForm.signOnPort,
        leavePayRateNote: contractForm.leavePayRate,
        overtimeHourlyUsd: contractForm.overtimeRate ? parseFloat(contractForm.overtimeRate) : undefined,
        cbaStandard: contractForm.cbaAgreement,
        allotmentPercent: parseFloat(contractForm.allotmentPercent || '80'),
        allotmentBankRef: contractForm.allotmentBankAccount,
        generatePdf: contractForm.autoCreateSeaContract && contractForm.generateSeaPdf,
        autoAddVisualPlanner: contractForm.autoAddVisualPlanner,
        setupAllotmentSchedule: contractForm.setupAllotmentSchedule
      });
      setIsNewContractModalOpen(false);
      setSelectedAssignCrew(null);
      await loadCore();
      await loadTabData();
    } catch (e) {
      const backendErrors = e.response?.data?.errors;
      if (Array.isArray(backendErrors)) {
        const msg = backendErrors.map(err => `${err.path || err.param}: ${err.msg}`).join(', ');
        setError(`Validation failed: ${msg}`);
      } else {
        setError(e.response?.data?.message || e.message || 'Contract failed');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const submitPool = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await api.post('/client/crew/manual', {
        firstName: poolForm.firstName,
        lastName: poolForm.lastName,
        email: poolForm.email,
        phone: poolForm.phone,
        rank: poolForm.rank,
        nationality: poolForm.nationality,
        dateOfBirth: poolForm.dateOfBirth,
        signOnDate: poolForm.availableFrom || poolForm.dateOfBirth,
        bloodGroup: poolForm.bloodGroup,
        passportNo: poolForm.passportNo,
        seamanBookNo: poolForm.seamanBookNo,
        cdcNo: poolForm.seamanBookNo,
        homeAddress: poolForm.homePort,
        yearsExperience: poolForm.yearsExperience,
        additionalNotes: JSON.stringify({
          sourceAgency: poolForm.sourceAgency,
          poolStatus: poolForm.poolStatus,
          lastVessel: poolForm.lastVessel,
          notes: poolForm.notes
        })
      });
      setIsAddToPoolModalOpen(false);
      await loadTabData();
      if (activeTab === 'Manning Pool') await loadTabData();
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Add to pool failed');
    } finally {
      setSubmitting(false);
    }
  };

  const submitSignOn = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const sel = pendingAssignments.find((a) => String(a._id) === String(signOnForm.assignmentId));
      if (!sel) throw new Error('Select a pending assignment');
      await api.post('/client/crewing/sign-on', {
        crewId: sel.crewId,
        vesselId: sel.vesselId,
        assignmentId: sel._id,
        seaContractId: sel.seaContractId,
        signOnDate: signOnForm.signOnDate,
        port: signOnForm.port,
        flightOrTransport: signOnForm.flightOrTransport,
        visaValid: true
      });
      setIsRecordSignOnModalOpen(false);
      await loadCore();
      await loadTabData();
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Sign-on failed');
    } finally {
      setSubmitting(false);
    }
  };

  const submitSignOff = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const sel = onboardAssignments.find((a) => String(a._id) === String(signOffForm.assignmentId));
      if (!sel) throw new Error('Select an onboard assignment');
      await api.post('/client/crewing/sign-off', {
        crewId: sel.crewId,
        vesselId: sel.vesselId,
        assignmentId: sel._id,
        signOffDate: signOffForm.signOffDate,
        port: signOffForm.port,
        signOffReason: signOffForm.signOffReason
      });
      setIsRecordSignOffModalOpen(false);
      await loadCore();
      await loadTabData();
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Sign-off failed');
    } finally {
      setSubmitting(false);
    }
  };

  const submitPosition = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await api.post('/client/crewing/open-positions', {
        vesselId: positionForm.vesselId,
        rankRequired: positionForm.rankRequired,
        requiredBy: positionForm.requiredBy || undefined,
        priority: positionForm.priority,
        stcwRequirement: positionForm.stcwRequirement,
        vesselTypeExperience: positionForm.vesselTypeExperience,
        flagEndorsementRequired: positionForm.flagEndorsementRequired,
        nationalityPreference: positionForm.nationalityPreference,
        contractDurationMonths: positionForm.contractDurationMonths ? parseInt(positionForm.contractDurationMonths, 10) : undefined,
        cbaStandard: positionForm.cbaStandard,
        minSeaServiceMonths: positionForm.minSeaServiceMonths ? parseFloat(positionForm.minSeaServiceMonths, 10) : undefined,
        budgetUsd: positionForm.budgetUsd ? parseFloat(positionForm.budgetUsd, 10) : undefined,
        reasonForOpening: positionForm.reasonForOpening,
        additionalNotes: positionForm.additionalNotes,
        autoRunAiMatching: positionForm.autoRunAiMatching,
        notifyManningAgents: positionForm.notifyManningAgents
      });
      setIsAddPositionModalOpen(false);
      await loadTabData();
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Create position failed');
    } finally {
      setSubmitting(false);
    }
  };

  const fetchProcessSummary = useCallback(async (month, vesselId) => {
    try {
      const res = await api.get('/client/crewing/allotments/process-summary', {
        params: { month, vesselId }
      });
      setProcessSummary({
        crewOnPayroll: res.data?.crewOnPayroll || 0,
        totalAllotments: res.data?.totalAllotments || 0,
        pendingApproval: res.data?.pendingApproval || 0,
        monthLabel: res.data?.monthLabel || monthLabelFromKey(month)
      });
    } catch (e) {
      console.error('Failed to load process summary:', e);
      setProcessSummary({
        crewOnPayroll: 0,
        totalAllotments: 0,
        pendingApproval: 0,
        monthLabel: monthLabelFromKey(month)
      });
    }
  }, []);

  useEffect(() => {
    if (!isProcessAllModalOpen) return;
    fetchProcessSummary(processAllForm.month, processAllForm.vesselId);
  }, [isProcessAllModalOpen, processAllForm.month, processAllForm.vesselId, fetchProcessSummary]);

  const handleProcessAll = async () => {
    setProcessingAll(true);
    setError(null);
    setProcessResult(null);
    try {
      const res = await api.post('/client/crewing/allotments/process', {
        month: processAllForm.month,
        vesselId: processAllForm.vesselId,
        paymentMethod: processAllForm.paymentMethod,
        processingDate: processAllForm.processingDate || undefined,
        sendEmailNotifications: processAllForm.sendEmailNotifications,
        sendSmsToCrew: processAllForm.sendSmsToCrew,
        generateBankFile: processAllForm.generateBankFile,
        generateReportPdf: processAllForm.generateReportPdf
      });
      setProcessResult(res.data);
      await loadTabData();
      await fetchProcessSummary(processAllForm.month, processAllForm.vesselId);
    } catch (err) {
      setError(err.response?.data?.message || 'Allotment processing failed');
    } finally {
      setProcessingAll(false);
    }
  };

  const summaryCards = [
    { label: 'Active Contracts', value: summary ? String(summary.activeContracts ?? '—') : '—', valueClass: 'text-white' },
    { label: 'Expiring <14 days', value: summary ? String(summary.expiringWithin14Days ?? '—') : '—', valueClass: 'text-rose-400' },
    { label: 'Open Positions', value: summary ? String(summary.openPositions ?? '—') : '—', valueClass: 'text-amber-300' },
    { label: 'Signed This Month', value: summary ? String(summary.signedThisMonth ?? '—') : '—', valueClass: 'text-emerald-300' }
  ];

  const renderContractsView = () => (
    <>
      <div className="mb-3 flex items-center justify-end">
        <button
          type="button"
          onClick={() => {
            setSelectedAssignCrew(null);
            setIsNewContractModalOpen(true);
          }}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold inline-flex items-center gap-1 hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> New Contract
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 mb-3">
        {summaryCards.map((card) => (
          <div key={card.label} className="rounded-xl border border-[#1b3557] bg-[#0a213b] px-4 py-3">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">{card.label}</p>
            <p className={`text-4xl font-extrabold ${card.valueClass}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          readOnly
          className="xl:col-span-12 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-400 outline-none"
          placeholder="Search contracts (coming soon)"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Contract #', 'Crew Member', 'Rank', 'Vessel', 'Start', 'End', 'Days Left', 'Wage/Mo', 'CBA', 'Status', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {contracts.length === 0 && (
              <tr>
                <td colSpan={11} className="px-3 py-6 text-center text-slate-400">
                  {loading ? 'Loading…' : 'No contracts yet — create a SEA from New Contract.'}
                </td>
              </tr>
            )}
            {contracts.map((row, idx) => (
              <tr key={row._id} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{row.contractRef}</td>
                <td className="px-3 py-2 text-slate-200">{row.crewName}</td>
                <td className="px-3 py-2 text-slate-200">{row.rank}</td>
                <td className="px-3 py-2 text-slate-200">{row.vesselName}</td>
                <td className="px-3 py-2 text-slate-200">{fmtDate(row.startDate)}</td>
                <td className="px-3 py-2 text-slate-200">{fmtDate(row.endDate)}</td>
                <td className="px-3 py-2 text-rose-300">{row.daysLeft}</td>
                <td className="px-3 py-2 text-slate-200">{row.basicWageUsd != null ? `$${row.basicWageUsd}` : '—'}</td>
                <td className="px-3 py-2 text-slate-200">{row.cbaStandard || '—'}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusClass(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-3 py-2">
                  {row.pdfUrl ? (
                    <a
                      href={row.pdfUrl}
                      download={`sea-${row.contractRef}.pdf`}
                      className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e]"
                    >
                      PDF
                    </a>
                  ) : (
                    <span className="text-slate-500">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderSignOnOffView = () => (
    <>
      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          readOnly
          className="xl:col-span-6 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-400 outline-none"
          placeholder="Search events (coming soon)"
        />
        <button
          type="button"
          onClick={() => setIsRecordSignOnModalOpen(true)}
          className="xl:col-span-3 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          Record Sign-On
        </button>
        <button
          type="button"
          onClick={() => setIsRecordSignOffModalOpen(true)}
          className="xl:col-span-3 rounded-lg bg-amber-600/90 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-500"
        >
          Record Sign-Off
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Date', 'Event', 'Crew Member', 'Rank', 'Vessel', 'Port', 'Transport', 'Visa', 'Recorded By'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {embarkEvents.length === 0 && (
              <tr>
                <td colSpan={9} className="px-3 py-6 text-center text-slate-400">
                  {loading ? 'Loading…' : 'No sign-on/off events yet.'}
                </td>
              </tr>
            )}
            {embarkEvents.map((row, idx) => (
              <tr key={row._id || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{fmtDate(row.date)}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row.eventType === 'sign_on' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'
                  }`}>
                    {row.eventType === 'sign_on' ? 'Sign On' : 'Sign Off'}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-200">{row.crewName}</td>
                <td className="px-3 py-2 text-slate-200">{row.rank}</td>
                <td className="px-3 py-2 text-slate-200">{row.vesselName}</td>
                <td className="px-3 py-2 text-slate-200">{row.port || '—'}</td>
                <td className="px-3 py-2 text-slate-200">{row.flightOrTransport || '—'}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row.visaValid ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row.visaValid ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-200">{row.recordedByLabel || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderManningPoolView = () => (
    <>
      <div className="mb-3 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setIsAddToPoolModalOpen(true)}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          + Add to Pool
        </button>
      </div>

      <div className="mb-3 rounded-xl border border-[#1b3557] bg-[#0a213b] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
          Crew Data Flow - How crew moves through CrewDex
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
          {[
            ['Manning Pool', 'Add seafarers here first'],
            ['SEA Contract', 'Assign & create contract'],
            ['Sign-On', 'Record embarkation'],
            ['Vessel Crew List', 'Auto-updated on sign-on'],
            ['Visual Planner', 'Gantt rotation chart'],
            ['Rest Hours', 'MLC 2006 tracking starts']
          ].map(([step, subtitle], index) => (
            <React.Fragment key={step}>
              <div className="min-w-[120px] rounded-lg border border-[#1d3d62] bg-[#102b49] px-3 py-2 text-slate-200">
                <p className="font-semibold">{step}</p>
                <p className="text-[10px] text-slate-400">{subtitle}</p>
              </div>
              {index < 5 && <span className="text-slate-500">-&gt;</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Name', 'Rank', 'Nationality', 'Experience', 'Last Vessel', 'Certificate Status', 'Availability', 'AI Score', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {manningPool.length === 0 && (
              <tr>
                <td colSpan={9} className="px-3 py-6 text-center text-slate-400">
                  {loading ? 'Loading…' : 'No crew in pool for current filters.'}
                </td>
              </tr>
            )}
            {manningPool.map((row, idx) => (
              <tr key={row._id || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 font-semibold text-slate-100">{row.fullName}</td>
                <td className="px-3 py-2 text-slate-200">{row.rank}</td>
                <td className="px-3 py-2 text-slate-200">{row.nationality}</td>
                <td className="px-3 py-2 text-slate-200">{row.experienceLabel}</td>
                <td className="px-3 py-2 text-slate-200">{row.lastVessel}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row.certStatus === 'All Valid' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row.certStatus}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-200">{row.availabilityLabel}</td>
                <td className="px-3 py-2 font-semibold text-cyan-300">{row.matchScore != null ? `${row.matchScore}%` : '—'}</td>
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAssignCrew(row);
                      setContractForm((f) => ({
                        ...f,
                        crewSource: 'pool',
                        crewId: row._id,
                        assignAsRank: row.rank || f.assignAsRank,
                        contractStartDate: '',
                        signOnPort: '',
                        replacingAssignmentId: ''
                      }));
                      setIsNewContractModalOpen(true);
                    }}
                    className="rounded-md bg-cyan-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-cyan-500"
                  >
                    Assign
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderAllotmentsView = () => (
    <>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-100">Monthly Allotments</h3>
        <button
          type="button"
          onClick={() => setIsProcessAllModalOpen(true)}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          Process All
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Crew Member', 'Vessel', 'Base Wage', 'Allotment Amount', 'Beneficiary', 'Bank / Account', 'Due Date', 'Status'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allotments.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-center text-slate-400">
                  {loading ? 'Loading…' : 'No allotment rows — they are created when you add a SEA contract.'}
                </td>
              </tr>
            )}
            {allotments.map((row, idx) => (
              <tr key={row._id || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{row.crewName}</td>
                <td className="px-3 py-2 text-slate-200">{row.vesselName}</td>
                <td className="px-3 py-2 text-slate-200">{row.baseWageUsd != null ? `$${row.baseWageUsd}` : '—'}</td>
                <td className="px-3 py-2 text-slate-200">{row.allotmentAmountUsd != null ? `$${row.allotmentAmountUsd}` : '—'}</td>
                <td className="px-3 py-2 text-slate-200">{row.beneficiaryName}</td>
                <td className="px-3 py-2 text-slate-200">{row.bankMask}</td>
                <td className="px-3 py-2 text-slate-200">{fmtDate(row.dueDate)}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row.status === 'sent' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderOpenPositionsView = () => (
    <>
      <div className="mb-3">
        <button
          type="button"
          onClick={() => setIsAddPositionModalOpen(true)}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          + Add Open Position
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Position #', 'Rank Required', 'Vessel', 'Required By', 'STCW Req.', 'Vessel Type', 'Nationality Pref.', 'AI Matches', 'Status', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {openPositions.length === 0 && (
              <tr>
                <td colSpan={10} className="px-3 py-6 text-center text-slate-400">
                  {loading ? 'Loading…' : 'No open positions.'}
                </td>
              </tr>
            )}
            {openPositions.map((row, idx) => (
              <tr key={row._id || idx} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{row.positionRef}</td>
                <td className="px-3 py-2 font-semibold text-slate-100">{row.rankRequired}</td>
                <td className="px-3 py-2 text-slate-200">{row.vesselName}</td>
                <td className={`px-3 py-2 ${row.requiredBy && new Date(row.requiredBy) < new Date(Date.now() + 86400000) ? 'text-rose-300 font-semibold' : 'text-slate-200'}`}>
                  {row.requiredBy ? fmtDate(row.requiredBy) : 'ASAP'}
                </td>
                <td className="px-3 py-2 text-slate-200">{row.stcwRequirement || '—'}</td>
                <td className="px-3 py-2 text-slate-200">{row.vesselType || '—'}</td>
                <td className="px-3 py-2 text-slate-200">{row.nationalityPreference || 'Any'}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-cyan-500/20 px-2 py-0.5 text-[11px] font-semibold text-cyan-200">
                    {row.matchCount ?? 0} matches
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${positionPriorityClass(row.priority)}`}>
                    {row.priority}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <button type="button" className="rounded-md bg-cyan-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-cyan-500">
                    AI Match
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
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
      <div className="min-h-screen bg-[#071a2f] text-slate-100 p-4 md:p-6">
      <div className="mx-auto max-w-[1500px] space-y-4">
        {error && (
          <div className="rounded-lg border border-rose-700/50 bg-rose-950/40 px-3 py-2 text-sm text-rose-100 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <section className="rounded-xl border border-[#1b3557] bg-[#0c2644] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold">Crewing</h1>
              <p className="text-xs text-slate-400">
                Contracts — Sign-On/Off — Manning pool — Allotments — Open positions (live data)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  className="w-72 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                  placeholder="Search (use tab tables)"
                  readOnly
                />
              </div>
              <button type="button" className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs inline-flex items-center gap-1">
                <Bell className="h-3.5 w-3.5" /> Alerts
              </button>
              <button
                type="button"
                onClick={() => setIsAddToPoolModalOpen(true)}
                className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold inline-flex items-center gap-1 hover:bg-cyan-500"
              >
                <Plus className="h-3.5 w-3.5" /> Quick Add
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#1b3557] bg-[#0c2644] p-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex gap-1 overflow-x-auto w-full">
              {['Contracts', 'Sign-On / Off', 'Manning Pool', 'Allotments', 'Open Positions'].map((tab) => (
                <button
                  type="button"
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold ${
                    activeTab === tab ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-[#143255]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'Contracts' && renderContractsView()}
          {activeTab === 'Sign-On / Off' && renderSignOnOffView()}
          {activeTab === 'Manning Pool' && renderManningPoolView()}
          {activeTab === 'Allotments' && renderAllotmentsView()}
          {activeTab === 'Open Positions' && renderOpenPositionsView()}
        </section>
      </div>

      {isNewContractModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-xl border border-[#1a426f] bg-[#081a30] p-4 md:p-5 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="mb-3 flex items-center justify-between border-b border-[#1a426f] pb-2">
              <h3 className="text-xl font-bold text-slate-100">
                {selectedAssignCrew ? 'Assign Crew to Vessel' : 'New SEA Contract'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setSelectedAssignCrew(null);
                  setIsNewContractModalOpen(false);
                  setError(null);
                }}
                className="rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                x
              </button>
            </div>

            {error && (
              <div className="mb-3 rounded-lg border border-rose-700/50 bg-rose-950/40 px-3 py-2 text-sm text-rose-100 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {selectedAssignCrew && (
              <div className="mb-3 rounded-lg border border-[#2a4f79] bg-[#183455] px-3 py-2">
                <p className="text-xs text-slate-300">Selected Crew Member</p>
                <div className="mt-1 grid grid-cols-1 gap-1 text-sm text-slate-100 md:grid-cols-3">
                  <p>Name: <span className="font-semibold">{selectedAssignCrew.fullName || selectedAssignCrew.name}</span></p>
                  <p>Rank: <span className="font-semibold">{selectedAssignCrew.rank || '—'}</span></p>
                  <p>Available: <span className="font-semibold text-emerald-300">Yes</span></p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {!selectedAssignCrew && (
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                  Crew Source
                  <select
                    value={contractForm.crewSource}
                    onChange={(e) => handleContractFormChange('crewSource', e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                  >
                    <option value="pool">From Manning Pool</option>
                    <option value="walk_in">New Joiner (walk-in)</option>
                  </select>
                </label>
              )}

              {contractForm.crewSource === 'pool' && !selectedAssignCrew && (
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                  Crew Member *
                  <select
                    value={contractForm.crewId}
                    onChange={(e) => handleContractFormChange('crewId', e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                  >
                    <option value="">Select crew (from manning pool)</option>
                    {manningPool.map((c) => (
                      <option key={c._id} value={c._id}>
                      {c.fullName || c.name} — {c.rank} — {c.nationality}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {contractForm.crewSource === 'walk_in' && !selectedAssignCrew && (
                <>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                    Crew Member Name *
                    <input
                      value={contractForm.walkInFullName}
                      onChange={(e) => handleContractFormChange('walkInFullName', e.target.value)}
                      placeholder="e.g. dela Cruz, Juan"
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Walk-in Email *
                    <input
                      value={contractForm.walkInEmail}
                      onChange={(e) => handleContractFormChange('walkInEmail', e.target.value)}
                      placeholder="crew@email.com"
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Walk-in Phone *
                    <input
                      value={contractForm.walkInPhone}
                      onChange={(e) => handleContractFormChange('walkInPhone', e.target.value)}
                      placeholder="+63..."
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Walk-in Rank *
                    <input
                      value={contractForm.walkInRank}
                      onChange={(e) => handleContractFormChange('walkInRank', e.target.value)}
                      placeholder="Chief Officer"
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Walk-in Nationality *
                    <input
                      value={contractForm.walkInNationality}
                      onChange={(e) => handleContractFormChange('walkInNationality', e.target.value)}
                      placeholder="Filipino"
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                    />
                  </label>
                </>
              )}

              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Vessel *
                <select
                  value={contractForm.vesselId}
                  onChange={(e) => handleVesselChange(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                >
                  <option value="">Select vessel</option>
                  {vesselsLoading && <option value="" disabled>Loading vessels...</option>}
                  {vessels.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.name} — {v.imo || 'N/A'}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Assign as Rank *
                <select
                  value={contractForm.assignAsRank}
                  onChange={(e) => handleContractFormChange('assignAsRank', e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                >
                  {RANK_OPTIONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Sign-On Date *
                <input
                  type="date"
                  value={contractForm.contractStartDate}
                  onChange={(e) => handleContractFormChange('contractStartDate', e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                />
              </label>

              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Sign-On Port *
                <input
                  value={contractForm.signOnPort}
                  onChange={(e) => handleContractFormChange('signOnPort', e.target.value)}
                  placeholder="e.g. Manila, Philippines"
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Contract Duration (months) *
                <select
                  value={contractForm.durationMonths}
                  onChange={(e) => handleContractFormChange('durationMonths', e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                >
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Replacing (Sign-Off Crew)
                <select
                  value={contractForm.replacingAssignmentId}
                  onChange={(e) => handleContractFormChange('replacingAssignmentId', e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                >
                  <option value="">-- None / New Position --</option>
                  {replacingOptions.map((c) => (
                    <option key={c._id} value={c._id}>
                      {(c.name || c.fullName || c.crewName || 'Unknown')} — {(c.rank || c.crew?.rank || 'N/A')}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Basic Wage (USD/month) *
                <input
                  value={contractForm.basicWage}
                  onChange={(e) => handleContractFormChange('basicWage', e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                CBA / ITF Agreement
                <input
                  value={contractForm.cbaAgreement}
                  onChange={(e) => handleContractFormChange('cbaAgreement', e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                />
              </label>
              {!selectedAssignCrew && (
                <>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Leave Pay Rate
                    <input
                      value={contractForm.leavePayRate}
                      onChange={(e) => handleContractFormChange('leavePayRate', e.target.value)}
                      placeholder="e.g. 50% of basic"
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Overtime Rate (USD/hr)
                    <input
                      value={contractForm.overtimeRate}
                      onChange={(e) => handleContractFormChange('overtimeRate', e.target.value)}
                      placeholder="e.g. 4.50"
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
                    />
                  </label>
                </>
              )}

              {!selectedAssignCrew && (
                <>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Allotment % (to family)
                    <input
                      value={contractForm.allotmentPercent}
                      onChange={(e) => handleContractFormChange('allotmentPercent', e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Allotment Bank Account
                    <input
                      value={contractForm.allotmentBankAccount}
                      onChange={(e) => handleContractFormChange('allotmentBankAccount', e.target.value)}
                      placeholder="Bank account or remittance ref."
                      className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
                    />
                  </label>
                </>
              )}
            </div>

            <div className="mt-3 space-y-1.5 text-xs font-medium text-slate-200">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.autoCreateSeaContract}
                  onChange={(e) => handleContractFormChange('autoCreateSeaContract', e.target.checked)}
                  className="h-4 w-4"
                />
                Auto-create SEA Contract
              </label>
              {!selectedAssignCrew && (
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={contractForm.generateSeaPdf}
                    onChange={(e) => handleContractFormChange('generateSeaPdf', e.target.checked)}
                    className="h-4 w-4"
                  />
                  Generate SEA PDF for e-signature
                </label>
              )}
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.autoAddVisualPlanner}
                  onChange={(e) => handleContractFormChange('autoAddVisualPlanner', e.target.checked)}
                  className="h-4 w-4"
                />
                Auto-add to Visual Planner on Sign-On
              </label>
              {!selectedAssignCrew && (
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={contractForm.setupAllotmentSchedule}
                    onChange={(e) => handleContractFormChange('setupAllotmentSchedule', e.target.checked)}
                    className="h-4 w-4"
                  />
                  Set up monthly allotment schedule
                </label>
              )}
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.arrangeFlightTicket}
                  onChange={(e) => handleContractFormChange('arrangeFlightTicket', e.target.checked)}
                  className="h-4 w-4"
                />
                Arrange flight ticket
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.notifyCrew}
                  onChange={(e) => handleContractFormChange('notifyCrew', e.target.checked)}
                  className="h-4 w-4"
                />
                Notify crew by email/SMS
              </label>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#1a426f] pt-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedAssignCrew(null);
                  setIsNewContractModalOpen(false);
                }}
                className="rounded-md bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-md border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs font-semibold text-slate-100 hover:bg-[#12345c]"
              >
                Preview
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={submitContract}
                className="rounded-md bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
              >
                {submitting ? 'Saving…' : (selectedAssignCrew ? 'Assign & Create Contract' : 'Create Contract')}
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddToPoolModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-4xl rounded-xl border border-[#1d4267] bg-[#071a2f] shadow-2xl max-h-[84vh] overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1a426f] bg-[#071a2f]/95 px-4 py-3 backdrop-blur">
              <h3 className="text-xl font-bold text-slate-100">Add to Manning Pool</h3>
              <button type="button" onClick={() => setIsAddToPoolModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 md:p-5">
              <div className="rounded-xl border border-[#1b3557] bg-[#0a213b] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">Entry Type</p>
                <div className="flex items-center gap-4 text-sm text-slate-100">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="entryType"
                      checked={poolForm.entryType === 'new'}
                      onChange={() => setPoolForm((p) => ({ ...p, entryType: 'new' }))}
                    />
                    New Seafarer
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="entryType"
                      checked={poolForm.entryType === 'existing'}
                      onChange={() => setPoolForm((p) => ({ ...p, entryType: 'existing' }))}
                    />
                    Existing Crew Profile
                  </label>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {poolForm.entryType === 'existing' && (
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                    Existing Crew Profile
                    <select value={poolForm.existingCrewId} onChange={(e) => setPoolForm((p) => ({ ...p, existingCrewId: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40">
                      <option value="">Select existing crew</option>
                      {manningPool.map((c) => (
                        <option key={c._id} value={c._id}>{c.fullName || c.name} — {c.rank} — {c.nationality}</option>
                      ))}
                    </select>
                  </label>
                )}

                {[
                  { k: 'firstName', l: 'First Name *', p: 'First name' },
                  { k: 'lastName', l: 'Last Name *', p: 'Last name' },
                  { k: 'nationality', l: 'Nationality *', p: 'Filipino' },
                  { k: 'phone', l: 'Phone / WhatsApp', p: '+63 9xx xxx xxxx' },
                  { k: 'email', l: 'Email', p: 'email@example.com' },
                  { k: 'passportNo', l: 'Passport No.', p: 'Passport number' },
                  { k: 'seamanBookNo', l: 'Seaman Book No.', p: 'CDC / SB number' },
                  { k: 'homePort', l: 'Home Port / City', p: 'City, Country' },
                  { k: 'yearsExperience', l: 'Years Experience', p: 'Years at sea' },
                  { k: 'lastVessel', l: 'Last Vessel', p: 'Vessel name' },
                  { k: 'sourceAgency', l: 'Source / Agency', p: 'Direct Application' }
                ].map((f) => (
                  <label key={f.k} className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    {f.l}
                    <input
                      value={poolForm[f.k]}
                      onChange={(e) => setPoolForm((p) => ({ ...p, [f.k]: e.target.value }))}
                      className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-500/40"
                      placeholder={f.p}
                    />
                  </label>
                ))}

                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Rank *
                  <select value={poolForm.rank} onChange={(e) => setPoolForm((p) => ({ ...p, rank: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40">
                    {RANK_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Date of Birth *
                  <input type="date" value={poolForm.dateOfBirth} onChange={(e) => setPoolForm((p) => ({ ...p, dateOfBirth: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40" />
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Blood Group
                  <select value={poolForm.bloodGroup} onChange={(e) => setPoolForm((p) => ({ ...p, bloodGroup: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40">
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Available From
                  <input type="date" value={poolForm.availableFrom} onChange={(e) => setPoolForm((p) => ({ ...p, availableFrom: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40" />
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Pool Status
                  <select value={poolForm.poolStatus} onChange={(e) => setPoolForm((p) => ({ ...p, poolStatus: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40">
                    <option value="Available">Available</option>
                    <option value="Standby">Standby</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </label>

                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                  Notes / Remarks
                  <textarea value={poolForm.notes} onChange={(e) => setPoolForm((p) => ({ ...p, notes: e.target.value }))} className="mt-1 w-full rounded-md border border-[#2b4d74] bg-[#173454] px-2.5 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-400 min-h-[80px] focus:ring-2 focus:ring-cyan-500/40" placeholder="Any special skills, notes or restrictions..." />
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                  Attach Documents (passport, CDC, STCW certs)
                  <input type="file" multiple onChange={(e) => setPoolForm((p) => ({ ...p, attachDocs: e.target.files }))} className="mt-1 block w-full rounded-lg border border-[#2b4d74] bg-[#173454] px-3 py-2 text-sm text-slate-200 file:mr-3 file:rounded-md file:border-0 file:bg-cyan-700 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white hover:file:bg-cyan-600" />
                </label>
              </div>
            </div>
            <div className="sticky bottom-0 border-t border-[#1a426f] bg-[#071a2f]/95 px-4 py-2.5 backdrop-blur">
              <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setIsAddToPoolModalOpen(false)} className="rounded-md bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button type="button" disabled={submitting} onClick={submitPool} className="rounded-md bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-50">{submitting ? 'Saving…' : 'Add to Pool'}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isRecordSignOnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Record Sign-On</h3>
              <button type="button" onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-xs text-slate-400 mb-3">Creates embarkation log, activates assignment, Visual Planner bar, and rest-hours voyage in one transaction.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-xs text-slate-300 md:col-span-2">
                Pending assignment (after SEA)
                <select value={signOnForm.assignmentId} onChange={(e) => setSignOnForm((s) => ({ ...s, assignmentId: e.target.value }))} className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none">
                  <option value="">Select…</option>
                  {pendingAssignments.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.crewName} — {a.vesselName}
                    </option>
                  ))}
                </select>
              </label>
              <input type="date" value={signOnForm.signOnDate} onChange={(e) => setSignOnForm((s) => ({ ...s, signOnDate: e.target.value }))} className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input value={signOnForm.port} onChange={(e) => setSignOnForm((s) => ({ ...s, port: e.target.value }))} className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Sign-On Port" />
              <input value={signOnForm.flightOrTransport} onChange={(e) => setSignOnForm((s) => ({ ...s, flightOrTransport: e.target.value }))} className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 md:col-span-2" placeholder="Flight / transport ref." />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button type="button" disabled={submitting} onClick={submitSignOn} className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-50">{submitting ? 'Saving…' : 'Confirm Sign-On'}</button>
            </div>
          </div>
        </div>
      )}

      {isRecordSignOffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Record Sign-Off</h3>
              <button type="button" onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-xs text-slate-300 md:col-span-2">
                Onboard assignment
                <select value={signOffForm.assignmentId} onChange={(e) => setSignOffForm((s) => ({ ...s, assignmentId: e.target.value }))} className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none">
                  <option value="">Select…</option>
                  {onboardAssignments.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.crewName} — {a.vesselName}
                    </option>
                  ))}
                </select>
              </label>
              <input type="date" value={signOffForm.signOffDate} onChange={(e) => setSignOffForm((s) => ({ ...s, signOffDate: e.target.value }))} className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input value={signOffForm.port} onChange={(e) => setSignOffForm((s) => ({ ...s, port: e.target.value }))} className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Sign-Off Port" />
              <select value={signOffForm.signOffReason} onChange={(e) => setSignOffForm((s) => ({ ...s, signOffReason: e.target.value }))} className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none md:col-span-2">
                <option value="Contract Completed">Contract Completed</option>
                <option value="Leave">Leave</option>
                <option value="Vacation">Vacation</option>
                <option value="Medical Leave">Medical Leave</option>
                <option value="Terminated from Work">Terminated from Work</option>
                <option value="Others">Others</option>
              </select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button type="button" disabled={submitting} onClick={submitSignOff} className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 disabled:opacity-50">{submitting ? 'Saving…' : 'Confirm Sign-Off'}</button>
            </div>
          </div>
        </div>
      )}

      {isAddPositionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-[44rem] rounded-xl border border-[#1a426f] bg-[#081a30] p-3.5 md:p-4 shadow-2xl max-h-[82vh] overflow-y-auto">
            <div className="mb-3 flex items-center justify-between border-b border-[#1a426f] pb-2">
              <h3 className="text-lg font-bold text-slate-100">Add Open Position</h3>
              <button type="button" onClick={() => setIsAddPositionModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                Vessel *
                <select value={positionForm.vesselId} onChange={(e) => setPositionForm((p) => ({ ...p, vesselId: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full">
                <option value="">Select vessel...</option>
                {vessels.map((v) => (
                  <option key={v._id} value={v._id}>{v.name}</option>
                ))}
              </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Rank Required *
                <select value={positionForm.rankRequired} onChange={(e) => setPositionForm((p) => ({ ...p, rankRequired: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full">
                  <option value="">Select rank...</option>
                  {RANK_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Required By *
                <input type="date" value={positionForm.requiredBy} onChange={(e) => setPositionForm((p) => ({ ...p, requiredBy: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Priority
                <select value={positionForm.priority} onChange={(e) => setPositionForm((p) => ({ ...p, priority: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full">
                <option>Urgent</option>
                <option>High</option>
                <option>Normal</option>
                <option>Low</option>
              </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                STCW Requirement
                <input value={positionForm.stcwRequirement} onChange={(e) => setPositionForm((p) => ({ ...p, stcwRequirement: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="STCW II/1 — OOW Deck" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Vessel Type Experience
                <input value={positionForm.vesselTypeExperience} onChange={(e) => setPositionForm((p) => ({ ...p, vesselTypeExperience: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="Bulk Carrier" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Flag Endorsement Required
                <input value={positionForm.flagEndorsementRequired} onChange={(e) => setPositionForm((p) => ({ ...p, flagEndorsementRequired: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="Panama" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Nationality Preference
                <input value={positionForm.nationalityPreference} onChange={(e) => setPositionForm((p) => ({ ...p, nationalityPreference: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="Any" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Contract Duration
                <input value={positionForm.contractDurationMonths} onChange={(e) => setPositionForm((p) => ({ ...p, contractDurationMonths: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="4 months" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                CBA Standard
                <input value={positionForm.cbaStandard} onChange={(e) => setPositionForm((p) => ({ ...p, cbaStandard: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="ITF CBA" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Min. Sea Service (months)
                <input value={positionForm.minSeaServiceMonths} onChange={(e) => setPositionForm((p) => ({ ...p, minSeaServiceMonths: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="e.g. 24" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Budget (Wage/month)
                <input value={positionForm.budgetUsd} onChange={(e) => setPositionForm((p) => ({ ...p, budgetUsd: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="e.g. $4,500" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                Reason for Opening
                <input value={positionForm.reasonForOpening} onChange={(e) => setPositionForm((p) => ({ ...p, reasonForOpening: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full" placeholder="Contract expiry — relief" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300 md:col-span-2">
                Additional Notes
                <textarea value={positionForm.additionalNotes} onChange={(e) => setPositionForm((p) => ({ ...p, additionalNotes: e.target.value }))} className="mt-1 rounded-md border border-[#24466d] bg-[#1a3557] px-2 py-1.5 text-sm text-slate-100 outline-none w-full min-h-[72px]" placeholder="Special requirements, tanker endorsements, etc." />
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 md:col-span-2">
                <input type="checkbox" checked={positionForm.autoRunAiMatching} onChange={(e) => setPositionForm((p) => ({ ...p, autoRunAiMatching: e.target.checked }))} className="h-4 w-4" />
                Auto-run AI Crew Matching
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 md:col-span-2">
                <input type="checkbox" checked={positionForm.notifyManningAgents} onChange={(e) => setPositionForm((p) => ({ ...p, notifyManningAgents: e.target.checked }))} className="h-4 w-4" />
                Notify Manning Agents
              </label>
            </div>
            <div className="mt-3 flex justify-end gap-2 border-t border-[#1a426f] pt-2.5">
              <button type="button" onClick={() => setIsAddPositionModalOpen(false)} className="rounded-md bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button type="button" disabled={submitting} onClick={submitPosition} className="rounded-md bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-50">{submitting ? 'Saving…' : 'Create Position'}</button>
            </div>
          </div>
        </div>
      )}

      {isProcessAllModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-xl border border-[#1a426f] bg-[#081a30] p-4 md:p-5 shadow-2xl max-h-[86vh] overflow-y-auto">
            <div className="mb-3 flex items-center justify-between border-b border-[#1a426f] pb-2">
              <h3 className="text-xl font-bold text-slate-100">Process Monthly Allotment</h3>
              <button
                type="button"
                onClick={() => setIsProcessAllModalOpen(false)}
                className="rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                x
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Month *
                <input
                  type="month"
                  value={processAllForm.month}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, month: e.target.value }))}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                />
                <span className="mt-1 block text-[11px] text-slate-400">{monthLabelFromKey(processAllForm.month)}</span>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Vessel
                <select
                  value={processAllForm.vesselId}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, vesselId: e.target.value }))}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                >
                  <option value="all">All Vessels</option>
                  {vessels.map((v) => (
                    <option key={v._id} value={v._id}>{v.name} — {v.imo || 'N/A'}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Payment Method
                <select
                  value={processAllForm.paymentMethod}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, paymentMethod: e.target.value }))}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                >
                  <option value="bank_transfer">Bank Transfer</option>
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Processing Date
                <input
                  type="date"
                  value={processAllForm.processingDate}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, processingDate: e.target.value }))}
                  className="mt-1 w-full rounded-md border border-[#24466d] bg-[#1a3557] px-2.5 py-2 text-sm text-slate-100 outline-none"
                />
              </label>
            </div>

            <div className="mt-4 rounded-lg border border-[#1d3d62] bg-[#0b2745] p-3">
              <p className="text-sm font-semibold text-slate-100">Allotment Summary — {processSummary.monthLabel}</p>
              <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-2">
                <div className="rounded-md border border-[#24466d] bg-[#102f52] px-3 py-2">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wide">Crew on Payroll</p>
                  <p className="text-lg font-bold text-slate-100">{processSummary.crewOnPayroll}</p>
                </div>
                <div className="rounded-md border border-[#24466d] bg-[#102f52] px-3 py-2">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wide">Total Allotments</p>
                  <p className="text-lg font-bold text-slate-100">${Number(processSummary.totalAllotments || 0).toLocaleString()}</p>
                </div>
                <div className="rounded-md border border-[#24466d] bg-[#102f52] px-3 py-2">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wide">Pending Approval</p>
                  <p className="text-lg font-bold text-amber-300">{processSummary.pendingApproval}</p>
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 text-xs font-medium text-slate-200">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={processAllForm.sendEmailNotifications}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, sendEmailNotifications: e.target.checked }))}
                  className="h-4 w-4"
                />
                Send email notification to crew families
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={processAllForm.sendSmsToCrew}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, sendSmsToCrew: e.target.checked }))}
                  className="h-4 w-4"
                />
                Send SMS to crew on board
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={processAllForm.generateReportPdf}
                  onChange={(e) => setProcessAllForm((p) => ({ ...p, generateReportPdf: e.target.checked }))}
                  className="h-4 w-4"
                />
                Generate allotment report PDF
              </label>
            </div>

            {processResult && (
              <div className="mt-3 rounded-md border border-emerald-600/40 bg-emerald-950/30 px-3 py-2 text-xs text-emerald-200">
                Processed {processResult.totalProcessed} allotments — ${Number(processResult.totalAmount || 0).toLocaleString()}.
                {processResult.bankFileGenerated && processResult.bankFileUrl && (
                  <a
                    href={processResult.bankFileUrl}
                    download={`allotments-${processAllForm.month}.csv`}
                    className="ml-2 underline text-emerald-100"
                  >
                    Download bank file
                  </a>
                )}
              </div>
            )}

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#1a426f] pt-3">
              <button
                type="button"
                onClick={() => setIsProcessAllModalOpen(false)}
                className="rounded-md bg-[#24466d] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={processingAll}
                onClick={handleProcessAll}
                className="rounded-md bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
              >
                {processingAll ? 'Processing...' : 'Process Allotments'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </PageLayout>
  );
};

export default CrewingDashboard;
