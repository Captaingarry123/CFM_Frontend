import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Bell, Plus, AlertTriangle, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api } from '../utils/api';

const signOnOffRows = [
  ['Apr 14, 2026', 'sign-on', 'Pedro Santos', '2nd Officer', 'MV Atlantic Pioneer', 'Jebel Ali, UAE', 'MH 234 (Apr 13)', 'Yes', 'Crewing Officer'],
  ['Apr 14, 2026', 'sign-off', 'Rajesh Kumar', '2nd Officer', 'MV Atlantic Pioneer', 'Jebel Ali, UAE', 'EK 512 (Apr 14)', 'Yes', 'Master'],
  ['Feb 14, 2026', 'sign-on', 'Carlos Mendoza', '3rd Officer', 'MV Atlantic Pioneer', 'Rotterdam, NL', 'PR 782 (Feb 13)', 'Yes', 'Crewing Officer'],
  ['Jan 15, 2026', 'sign-on', 'Jose Garcia', 'AB Seaman', 'MV Atlantic Pioneer', 'Singapore', 'PR 882 (Jan 14)', 'Yes', 'Crewing Officer']
];

const allotmentRows = [
  ['Anand Sharma', 'MV Atlantic Pioneer', '$8,500', '$5,000', 'Priya Sharma (Wife)', 'HDFC **** 4521', 'Apr 15', 'Sent'],
  ['Ivan Petrenko', 'MV Atlantic Pioneer', '$5,200', '$3,500', 'Olena Petrenko (Wife)', 'PrivatBank **** 8812', 'Apr 15', 'Sent'],
  ['Zhang Wei', 'MV Atlantic Pioneer', '$6,800', '$4,200', 'Zhang Min (Wife)', 'ICBC **** 3301', 'Apr 15', 'Pending'],
  ['Carlos Mendoza', 'MV Atlantic Pioneer', '$3,400', '$2,000', 'Rosa Mendoza (Mother)', 'BDO **** 7712', 'Apr 15', 'Sent']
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

const DEFAULT_MANNING_POOL_FORM = {
  entryType: 'new_seafarer',
  linkedPortalCrewId: '',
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
  homePortCity: '',
  yearsExperience: '',
  lastVessel: '',
  availableFrom: '',
  sourceAgency: 'Direct Application',
  poolStatus: 'Available',
  notes: ''
};

const MANNING_RANK_OPTIONS = [
  'Master',
  'Chief Officer',
  '2nd Officer',
  '3rd Officer',
  'Chief Engineer',
  '2nd Engineer',
  '3rd Engineer',
  '4th Engineer',
  'Electrician',
  'Bosun',
  'AB Seaman',
  'Oiler',
  'Wiper',
  'Cook',
  'Steward',
  'Other'
];

const NATIONALITY_OPTIONS = [
  'Filipino',
  'Indian',
  'Ukrainian',
  'Chinese',
  'Russian',
  'Indonesian',
  'Myanmar',
  'Romanian',
  'Croatian',
  'Greek',
  'Turkish',
  'Polish',
  'British',
  'Other'
];

const BLOOD_GROUP_OPTIONS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-', 'Unknown'];

const SOURCE_AGENCY_OPTIONS = [
  'Direct Application',
  'Crewing Agent',
  'Referral',
  'Social / Job board',
  'Other'
];

const POOL_STATUS_OPTIONS = ['Available', 'On Hold', 'Shortlisted', 'Assigned'];

const DEFAULT_OPEN_POSITION_FORM = {
  vesselName: '',
  rankRequired: '2nd Engineer',
  requiredByMode: 'asap',
  requiredByDate: '',
  stcwRequirement: '',
  vesselType: 'Bulk Carrier',
  nationalityPreference: 'Any',
  priority: 'Normal',
  vacancies: '1',
  aiMatchCount: '0',
  notes: ''
};

const VESSEL_TYPE_OPTIONS = [
  'Bulk Carrier',
  'Tanker VLCC',
  'Tanker Product / Chemical',
  'Container',
  'General Cargo',
  'MPP / Heavy lift',
  'Offshore / OSV',
  'Passenger / Cruise',
  'Other'
];

const POSITION_PRIORITY_OPTIONS = ['Urgent', 'High', 'Normal'];

const OPEN_POSITION_NAT_OPTIONS = [
  'Any',
  'PHL preferred',
  'IND preferred',
  'UKR preferred',
  'EU preferred',
  ...NATIONALITY_OPTIONS
];

const toIsoDateInput = (val) => {
  if (!val) return '';
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
};

const poolInputClass =
  'mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none';
const poolLabelClass = 'text-sm font-semibold text-slate-200';

const CrewingDashboard = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [activeTab, setActiveTab] = useState('Contracts');
  const [isNewContractModalOpen, setIsNewContractModalOpen] = useState(false);
  const [isAddToPoolModalOpen, setIsAddToPoolModalOpen] = useState(false);
  const [isRecordSignOnModalOpen, setIsRecordSignOnModalOpen] = useState(false);
  const [isRecordSignOffModalOpen, setIsRecordSignOffModalOpen] = useState(false);
  const [isAddPositionModalOpen, setIsAddPositionModalOpen] = useState(false);
  const [contractForm, setContractForm] = useState({
    crewSource: 'From Manning Pool',
    crewMember: 'dela Cruz, Juan - C/O (Available)',
    vessel: 'MV Pacific Star',
    contractType: 'Standard SEA',
    contractStartDate: '',
    durationMonths: '8',
    signOnPort: '',
    basicWage: '2200',
    leavePayRate: '',
    overtimeRate: '',
    cbaAgreement: 'Company CBA 2024',
    allotmentPercent: '',
    allotmentBankAccount: '',
    generateSeaPdf: true,
    autoAddVisualPlanner: true,
    setupAllotmentSchedule: true
  });

  const [crewingContracts, setCrewingContracts] = useState([]);
  const [contractsLoading, setContractsLoading] = useState(true);
  const [contractSaveError, setContractSaveError] = useState('');
  const [savingContract, setSavingContract] = useState(false);

  const [manningPoolEntries, setManningPoolEntries] = useState([]);
  const [manningPoolLoading, setManningPoolLoading] = useState(true);
  const [poolForm, setPoolForm] = useState(() => ({ ...DEFAULT_MANNING_POOL_FORM }));
  const [poolFiles, setPoolFiles] = useState([]);
  const [poolFileInputKey, setPoolFileInputKey] = useState(0);
  const [poolSaveError, setPoolSaveError] = useState('');
  const [savingPool, setSavingPool] = useState(false);
  const [profileCrewList, setProfileCrewList] = useState([]);
  const [openPositions, setOpenPositions] = useState([]);
  const [openPositionsLoading, setOpenPositionsLoading] = useState(true);
  const [positionForm, setPositionForm] = useState(() => ({ ...DEFAULT_OPEN_POSITION_FORM }));
  const [positionSaveError, setPositionSaveError] = useState('');
  const [savingPosition, setSavingPosition] = useState(false);

  const contractSummary = useMemo(() => {
    const list = crewingContracts;
    const active = list.filter((c) => c.status === 'active').length;
    const expiring = list.filter((c) => c.status === 'expiring').length;
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const addedThisMonth = list.filter((c) => {
      if (!c.createdAt) return false;
      return new Date(c.createdAt) >= monthStart;
    }).length;
    return [
      { label: 'Active Contracts', value: String(active), valueClass: 'text-white' },
      { label: 'Expiring <14 days', value: String(expiring), valueClass: 'text-rose-400' },
      { label: 'Total Contracts', value: String(list.length), valueClass: 'text-amber-300' },
      { label: 'Added This Month', value: String(addedThisMonth), valueClass: 'text-emerald-300' }
    ];
  }, [crewingContracts]);

  const fetchCrewingContracts = useCallback(async () => {
    setContractsLoading(true);
    try {
      const { data } = await api.get('/client/crewing-contracts');
      setCrewingContracts(Array.isArray(data.contracts) ? data.contracts : []);
    } catch (e) {
      console.error(e);
      setCrewingContracts([]);
    } finally {
      setContractsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCrewingContracts();
  }, [fetchCrewingContracts]);

  const fetchManningPoolEntries = useCallback(async () => {
    setManningPoolLoading(true);
    try {
      const { data } = await api.get('/client/manning-pool-entries');
      setManningPoolEntries(Array.isArray(data.entries) ? data.entries : []);
    } catch (e) {
      console.error(e);
      setManningPoolEntries([]);
    } finally {
      setManningPoolLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchManningPoolEntries();
  }, [fetchManningPoolEntries]);

  const fetchOpenPositions = useCallback(async () => {
    setOpenPositionsLoading(true);
    try {
      const { data } = await api.get('/client/open-positions');
      setOpenPositions(Array.isArray(data.positions) ? data.positions : []);
    } catch (e) {
      console.error(e);
      setOpenPositions([]);
    } finally {
      setOpenPositionsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOpenPositions();
  }, [fetchOpenPositions]);

  useEffect(() => {
    if (!isAddToPoolModalOpen) return;
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/client/profile-crew-entries');
        const crew = Array.isArray(data.crew) ? data.crew : [];
        if (!cancelled) setProfileCrewList(crew);
      } catch (e) {
        console.error(e);
        if (!cancelled) setProfileCrewList([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isAddToPoolModalOpen]);

  const handlePoolFormChange = (field, value) => {
    setPoolForm((prev) => ({ ...prev, [field]: value }));
  };

  const applyPortalCrewToPoolForm = (crew) => {
    if (!crew) return;
    setPoolForm((prev) => ({
      ...prev,
      linkedPortalCrewId: crew._id,
      firstName: crew.firstName || '',
      lastName: crew.lastName || '',
      rank: crew.rank || prev.rank,
      nationality: crew.nationality || prev.nationality,
      dateOfBirth: toIsoDateInput(crew.dateOfBirth),
      phone: crew.mobilePhone || '',
      email: crew.personalEmail || '',
      passportNo: crew.passportNo || '',
      seamanBookNo: crew.seamanBookNo || '',
      homePortCity: crew.homeAddress || ''
    }));
  };

  const handlePositionFormChange = (field, value) => {
    setPositionForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitOpenPosition = async () => {
    setPositionSaveError('');
    if (!String(positionForm.vesselName || '').trim()) {
      setPositionSaveError('Vessel name is required.');
      return;
    }
    if (!String(positionForm.stcwRequirement || '').trim()) {
      setPositionSaveError('STCW requirement is required.');
      return;
    }
    if (positionForm.requiredByMode === 'date' && !positionForm.requiredByDate) {
      setPositionSaveError('Pick a required-by date or choose ASAP.');
      return;
    }
    setSavingPosition(true);
    try {
      const vacancies = Math.max(1, parseInt(String(positionForm.vacancies), 10) || 1);
      const aiMatchCount = Math.max(0, parseInt(String(positionForm.aiMatchCount), 10) || 0);
      const { data } = await api.post('/client/open-positions', {
        vesselName: String(positionForm.vesselName).trim(),
        rankRequired: positionForm.rankRequired,
        requiredByAsap: positionForm.requiredByMode === 'asap',
        requiredByDate:
          positionForm.requiredByMode === 'date' && positionForm.requiredByDate
            ? positionForm.requiredByDate
            : undefined,
        stcwRequirement: String(positionForm.stcwRequirement).trim(),
        vesselType: positionForm.vesselType,
        nationalityPreference: positionForm.nationalityPreference,
        priority: positionForm.priority,
        vacancies,
        aiMatchCount,
        notes: positionForm.notes || ''
      });
      if (data?.position) {
        setOpenPositions((prev) => [data.position, ...prev]);
      }
      setPositionForm({ ...DEFAULT_OPEN_POSITION_FORM });
      setIsAddPositionModalOpen(false);
    } catch (e) {
      const msg = e.response?.data?.message || e.message || 'Could not create position';
      setPositionSaveError(msg);
    } finally {
      setSavingPosition(false);
    }
  };

  const handleSubmitManningPool = async () => {
    setPoolSaveError('');
    if (poolForm.entryType === 'existing_crew' && !poolForm.linkedPortalCrewId) {
      setPoolSaveError('Select an existing crew profile.');
      return;
    }
    setSavingPool(true);
    try {
      const fd = new FormData();
      fd.append('entryType', poolForm.entryType === 'existing_crew' ? 'existing_crew' : 'new_seafarer');
      if (poolForm.entryType === 'existing_crew' && poolForm.linkedPortalCrewId) {
        fd.append('linkedPortalCrewId', poolForm.linkedPortalCrewId);
      }
      const fields = [
        'firstName',
        'lastName',
        'rank',
        'nationality',
        'dateOfBirth',
        'bloodGroup',
        'phone',
        'email',
        'passportNo',
        'seamanBookNo',
        'homePortCity',
        'yearsExperience',
        'lastVessel',
        'availableFrom',
        'sourceAgency',
        'poolStatus',
        'notes'
      ];
      fields.forEach((k) => {
        const v = poolForm[k];
        if (v != null && v !== '') fd.append(k, typeof v === 'string' ? v : String(v));
      });
      poolFiles.forEach((file) => fd.append('documents', file));

      const { data } = await api.post('/client/manning-pool-entries', fd, { timeout: 120000 });
      if (data?.entry) {
        setManningPoolEntries((prev) => [data.entry, ...prev]);
      }
      setPoolForm({ ...DEFAULT_MANNING_POOL_FORM });
      setPoolFiles([]);
      setPoolFileInputKey((k) => k + 1);
      setIsAddToPoolModalOpen(false);
    } catch (e) {
      const msg = e.response?.data?.message || e.message || 'Could not add to pool';
      setPoolSaveError(msg);
    } finally {
      setSavingPool(false);
    }
  };

  const handleContractFormChange = (field, value) => {
    setContractForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreateContract = async () => {
    setContractSaveError('');
    if (!contractForm.contractStartDate) {
      setContractSaveError('Contract start date is required.');
      return;
    }
    const dm = parseInt(String(contractForm.durationMonths), 10);
    if (Number.isNaN(dm) || dm < 1) {
      setContractSaveError('Duration (months) must be at least 1.');
      return;
    }
    setSavingContract(true);
    try {
      const { data } = await api.post('/client/crewing-contracts', {
        crewSource: contractForm.crewSource,
        crewMember: contractForm.crewMember,
        vessel: contractForm.vessel,
        contractType: contractForm.contractType,
        contractStartDate: contractForm.contractStartDate,
        durationMonths: dm,
        signOnPort: contractForm.signOnPort,
        basicWage: contractForm.basicWage,
        leavePayRate: contractForm.leavePayRate,
        overtimeRate: contractForm.overtimeRate,
        cbaAgreement: contractForm.cbaAgreement,
        allotmentPercent: contractForm.allotmentPercent,
        allotmentBankAccount: contractForm.allotmentBankAccount,
        generateSeaPdf: contractForm.generateSeaPdf,
        autoAddVisualPlanner: contractForm.autoAddVisualPlanner,
        setupAllotmentSchedule: contractForm.setupAllotmentSchedule
      });
      if (data?.contract) {
        setCrewingContracts((prev) => [data.contract, ...prev]);
      }
      setIsNewContractModalOpen(false);
    } catch (e) {
      const msg = e.response?.data?.message || e.message || 'Could not create contract';
      setContractSaveError(msg);
    } finally {
      setSavingContract(false);
    }
  };

  const renderContractsView = () => (
    <>
      <div className="mb-3 flex items-center justify-end">
        <button
          onClick={() => {
            setContractSaveError('');
            setIsNewContractModalOpen(true);
          }}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold inline-flex items-center gap-1 hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> New Contract
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 mb-3">
        {contractSummary.map((card) => (
          <div key={card.label} className="rounded-xl border border-[#1b3557] bg-[#0a213b] px-4 py-3">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">{card.label}</p>
            <p className={`text-4xl font-extrabold ${card.valueClass}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          className="xl:col-span-9 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
          placeholder="Search contracts..."
        />
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Vessels</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Status</option>
          <option>Active</option>
          <option>Expiring</option>
          <option>Expired</option>
          <option>Draft</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Types</option>
          <option>Fixed Term</option>
          <option>CBA Standard</option>
          <option>Relief</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Contract #', 'Crew Member', 'Rank', 'Vessel', 'Type', 'Start', 'End', 'Days Left', 'Wage/Mo', 'CBA', 'Status', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {contractsLoading ? (
              <tr>
                <td colSpan={12} className="px-3 py-8 text-center text-slate-400 text-sm">
                  Loading contracts…
                </td>
              </tr>
            ) : crewingContracts.length === 0 ? (
              <tr>
                <td colSpan={12} className="px-3 py-8 text-center text-slate-400 text-sm">
                  No contracts yet. Use <span className="text-cyan-300 font-semibold">New Contract</span> to add one — it will be saved to your account.
                </td>
              </tr>
            ) : (
              crewingContracts.map((c, idx) => (
                <tr
                  key={c._id}
                  className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}
                >
                  <td className="px-3 py-2 text-slate-200">{c.contractNumber}</td>
                  <td className="px-3 py-2 text-slate-200">{c.crewName || '—'}</td>
                  <td className="px-3 py-2 text-slate-200">{c.crewRank || '—'}</td>
                  <td className="px-3 py-2 text-slate-200">{c.vesselName}</td>
                  <td className="px-3 py-2 text-slate-200">{c.contractType}</td>
                  <td className="px-3 py-2 text-slate-200">{c.startDisplay}</td>
                  <td className="px-3 py-2 text-slate-200">{c.endDisplay}</td>
                  <td className="px-3 py-2 text-rose-300">{c.daysLeftLabel}</td>
                  <td className="px-3 py-2 text-slate-200">{c.wageDisplay}</td>
                  <td className="px-3 py-2 text-slate-200 max-w-[140px] truncate" title={c.cbaAgreement || ''}>
                    {c.cbaAgreement && String(c.cbaAgreement).trim() !== '' ? c.cbaAgreement : '—'}
                  </td>
                  <td className="px-3 py-2">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusClass(c.status)}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e] inline-flex items-center gap-1"
                    >
                      {c.status === 'expired' && <AlertTriangle className="h-3 w-3" />}
                      {c.actionLabel}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderSignOnOffView = () => (
    <>
      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          className="xl:col-span-6 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
          placeholder="Search sign-on/off records..."
        />
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Events</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Vessels</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>Apr 2026</option>
        </select>
        <button
          onClick={() => setIsRecordSignOnModalOpen(true)}
          className="xl:col-span-1 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          Record Sign-On
        </button>
        <button
          onClick={() => setIsRecordSignOffModalOpen(true)}
          className="xl:col-span-1 rounded-lg bg-amber-600/90 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-500"
        >
          Record Sign-Off
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Date', 'Event', 'Crew Member', 'Rank', 'Vessel', 'Port', 'Flight/Transport', 'Visa Valid', 'Recorded By'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {signOnOffRows.map((row, idx) => (
              <tr key={`${row[0]}-${row[2]}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{row[0]}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[1] === 'sign-on' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'
                  }`}>
                    {row[1] === 'sign-on' ? 'Sign On' : 'Sign Off'}
                  </span>
                </td>
                {row.slice(2, 7).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    {row[7]}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-200">{row[8]}</td>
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
          onClick={() => {
            setPoolSaveError('');
            setIsAddToPoolModalOpen(true);
          }}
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
        <p className="text-xs text-slate-400">
          Quick start: Click <span className="text-cyan-300 font-semibold">+ Add to Pool</span> below to add a new seafarer - then click <span className="text-cyan-300 font-semibold">Assign</span> to assign them to a vessel and auto-create their contract.
        </p>
      </div>

      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          className="xl:col-span-9 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
          placeholder="Search available crew..."
        />
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Ranks</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Nationalities</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Availability</option>
        </select>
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
            {manningPoolLoading ? (
              <tr>
                <td colSpan={9} className="px-3 py-8 text-center text-slate-400 text-sm">
                  Loading manning pool…
                </td>
              </tr>
            ) : manningPoolEntries.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-3 py-8 text-center text-slate-400 text-sm">
                  No pool entries yet. Use <span className="text-cyan-300 font-semibold">+ Add to Pool</span> with full seafarer details and documents.
                </td>
              </tr>
            ) : (
              manningPoolEntries.map((row, idx) => (
                <tr
                  key={row._id}
                  className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}
                >
                  <td className="px-3 py-2 font-semibold text-slate-100">{row.displayName}</td>
                  <td className="px-3 py-2 text-slate-200">{row.rank || '—'}</td>
                  <td className="px-3 py-2 text-slate-200">{row.nationality || '—'}</td>
                  <td className="px-3 py-2 text-slate-200">{row.experienceLabel}</td>
                  <td className="px-3 py-2 text-slate-200">{row.lastVessel || '—'}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        row.certStatusLabel === 'Docs on file'
                          ? 'bg-emerald-500/20 text-emerald-200'
                          : 'bg-amber-500/20 text-amber-200'
                      }`}
                    >
                      {row.certStatusLabel}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                      {row.availabilityDisplay}
                    </span>
                  </td>
                  <td className="px-3 py-2 font-semibold text-cyan-300">{row.aiScoreDisplay}</td>
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      className="rounded-md bg-cyan-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-cyan-500"
                    >
                      Assign
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderAllotmentsView = () => (
    <>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-100">Monthly Allotments - Apr 2026</h3>
        <div className="flex gap-2">
          <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs text-slate-200 hover:bg-[#12345c]">
            Export
          </button>
          <button className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500">
            Process All
          </button>
        </div>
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
            {allotmentRows.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                {row.slice(0, 7).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[7] === 'Sent' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row[7]}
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
          onClick={() => {
            setPositionSaveError('');
            setIsAddPositionModalOpen(true);
          }}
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
            {openPositionsLoading ? (
              <tr>
                <td colSpan={10} className="px-3 py-8 text-center text-slate-400 text-sm">
                  Loading open positions…
                </td>
              </tr>
            ) : openPositions.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-3 py-8 text-center text-slate-400 text-sm">
                  No open positions yet. Use <span className="text-cyan-300 font-semibold">+ Add Open Position</span> to publish rank, vessel, STCW, and dates.
                </td>
              </tr>
            ) : (
              openPositions.map((row, idx) => (
                <tr
                  key={row._id}
                  className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}
                >
                  <td className="px-3 py-2 text-slate-200">{row.positionNumber}</td>
                  <td className="px-3 py-2 font-semibold text-slate-100">{row.rankRequired}</td>
                  <td className="px-3 py-2 text-slate-200">{row.vesselName}</td>
                  <td
                    className={`px-3 py-2 ${
                      row.requiredByDisplay === 'ASAP' ? 'text-rose-300 font-semibold' : 'text-slate-200'
                    }`}
                  >
                    {row.requiredByDisplay}
                  </td>
                  <td className="px-3 py-2 text-slate-200">{row.stcwRequirement}</td>
                  <td className="px-3 py-2 text-slate-200">{row.vesselType}</td>
                  <td className="px-3 py-2 text-slate-200">{row.nationalityPreference}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex rounded-full bg-cyan-500/20 px-2 py-0.5 text-[11px] font-semibold text-cyan-200">
                      {row.aiMatchesDisplay}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${positionPriorityClass(row.priority)}`}
                    >
                      {row.priority}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      className="rounded-md bg-cyan-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-cyan-500"
                    >
                      {row.actionLabel}
                    </button>
                  </td>
                </tr>
              ))
            )}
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
        <section className="rounded-xl border border-[#1b3557] bg-[#0c2644] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold">Crewing</h1>
              <p className="text-xs text-slate-400">
                Contracts - Sign-On/Off management - Manning pool
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  className="w-72 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                  placeholder="Global search - crew, vessel, cert..."
                />
              </div>
              <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs inline-flex items-center gap-1">
                <Bell className="h-3.5 w-3.5" /> Alerts
              </button>
              <button className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold inline-flex items-center gap-1 hover:bg-cyan-500">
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
          <div className="w-full max-w-5xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100">New SEA Contract</h3>
              <button
                type="button"
                onClick={() => {
                  setContractSaveError('');
                  setIsNewContractModalOpen(false);
                }}
                className="rounded-md px-2 py-1 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                x
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                Crew Source
                <select
                  value={contractForm.crewSource}
                  onChange={(e) => handleContractFormChange('crewSource', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>From Manning Pool</option>
                  <option>New Joiner (walk-in)</option>
                </select>
              </label>
              <div />

              <label className="text-sm font-semibold text-slate-200">
                Crew Member *
                <select
                  value={contractForm.crewMember}
                  onChange={(e) => handleContractFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>dela Cruz, Juan - C/O (Available)</option>
                  <option>Anand Sharma - Master (Available)</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Vessel *
                <select
                  value={contractForm.vessel}
                  onChange={(e) => handleContractFormChange('vessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>MV Pacific Star</option>
                  <option>MV Atlantic Pioneer</option>
                </select>
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Contract Type
                <select
                  value={contractForm.contractType}
                  onChange={(e) => handleContractFormChange('contractType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>Standard SEA</option>
                  <option>Short Term SEA</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Contract Start Date *
                <input
                  type="date"
                  value={contractForm.contractStartDate}
                  onChange={(e) => handleContractFormChange('contractStartDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Duration (months) *
                <input
                  value={contractForm.durationMonths}
                  onChange={(e) => handleContractFormChange('durationMonths', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Sign-On Port
                <input
                  value={contractForm.signOnPort}
                  onChange={(e) => handleContractFormChange('signOnPort', e.target.value)}
                  placeholder="Port of embarkation"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Basic Wage (USD/month) *
                <input
                  value={contractForm.basicWage}
                  onChange={(e) => handleContractFormChange('basicWage', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Leave Pay Rate
                <input
                  value={contractForm.leavePayRate}
                  onChange={(e) => handleContractFormChange('leavePayRate', e.target.value)}
                  placeholder="e.g. 50% of basic"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Overtime Rate (USD/hr)
                <input
                  value={contractForm.overtimeRate}
                  onChange={(e) => handleContractFormChange('overtimeRate', e.target.value)}
                  placeholder="e.g. 4.50"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                CBA / ITF Agreement
                <input
                  value={contractForm.cbaAgreement}
                  onChange={(e) => handleContractFormChange('cbaAgreement', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Allotment % (to family)
                <input
                  value={contractForm.allotmentPercent}
                  onChange={(e) => handleContractFormChange('allotmentPercent', e.target.value)}
                  placeholder="e.g. 80"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Allotment Bank Account
                <input
                  value={contractForm.allotmentBankAccount}
                  onChange={(e) => handleContractFormChange('allotmentBankAccount', e.target.value)}
                  placeholder="Bank account or remittance ref."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
            </div>

            {contractSaveError ? (
              <p className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                {contractSaveError}
              </p>
            ) : null}

            <div className="mt-4 space-y-2 text-sm font-semibold text-slate-200">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.generateSeaPdf}
                  onChange={(e) => handleContractFormChange('generateSeaPdf', e.target.checked)}
                  className="h-4 w-4"
                />
                Generate SEA PDF for e-signature
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.autoAddVisualPlanner}
                  onChange={(e) => handleContractFormChange('autoAddVisualPlanner', e.target.checked)}
                  className="h-4 w-4"
                />
                Auto-add to Visual Planner on Sign-On
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.setupAllotmentSchedule}
                  onChange={(e) => handleContractFormChange('setupAllotmentSchedule', e.target.checked)}
                  className="h-4 w-4"
                />
                Set up monthly allotment schedule
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setContractSaveError('');
                  setIsNewContractModalOpen(false);
                }}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-[#12345c]"
              >
                Preview
              </button>
              <button
                type="button"
                disabled={savingContract}
                onClick={handleCreateContract}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-60"
              >
                {savingContract ? 'Saving…' : 'Create Contract'}
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddToPoolModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Add to Manning Pool</h3>
              <button
                type="button"
                onClick={() => {
                  setPoolSaveError('');
                  setIsAddToPoolModalOpen(false);
                }}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className={`${poolLabelClass} mb-2`}>Entry Type</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPoolForm((prev) => ({ ...prev, entryType: 'new_seafarer', linkedPortalCrewId: '' }));
                  }}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                    poolForm.entryType === 'new_seafarer'
                      ? 'bg-cyan-600 text-white'
                      : 'border border-[#24466d] bg-[#112f50] text-slate-300 hover:bg-[#143255]'
                  }`}
                >
                  New Seafarer
                </button>
                <button
                  type="button"
                  onClick={() => setPoolForm((prev) => ({ ...prev, entryType: 'existing_crew' }))}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                    poolForm.entryType === 'existing_crew'
                      ? 'bg-cyan-600 text-white'
                      : 'border border-[#24466d] bg-[#112f50] text-slate-300 hover:bg-[#143255]'
                  }`}
                >
                  Existing Crew Profile
                </button>
              </div>
            </div>

            {poolForm.entryType === 'existing_crew' ? (
              <div className="mb-4 md:col-span-2">
                <label className={poolLabelClass}>
                  Select from Crew Profile *
                  <select
                    value={poolForm.linkedPortalCrewId}
                    onChange={(e) => {
                      const id = e.target.value;
                      handlePoolFormChange('linkedPortalCrewId', id);
                      const crew = profileCrewList.find((c) => String(c._id) === id);
                      if (crew) applyPortalCrewToPoolForm(crew);
                    }}
                    className={poolInputClass}
                  >
                    <option value="">— Choose profile —</option>
                    {profileCrewList.map((c) => (
                      <option key={c._id} value={c._id}>
                        {[c.firstName, c.lastName].filter(Boolean).join(' ') || 'Unnamed'} — {c.rank || 'Rank N/A'}
                      </option>
                    ))}
                  </select>
                </label>
                {profileCrewList.length === 0 ? (
                  <p className="mt-1 text-xs text-amber-200/90">
                    No crew profiles yet. Add crew under Crew Profile, or switch to New Seafarer.
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={poolLabelClass}>
                First Name *
                <input
                  value={poolForm.firstName}
                  onChange={(e) => handlePoolFormChange('firstName', e.target.value)}
                  placeholder="First name"
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Last Name *
                <input
                  value={poolForm.lastName}
                  onChange={(e) => handlePoolFormChange('lastName', e.target.value)}
                  placeholder="Last name"
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                Rank *
                <select
                  value={poolForm.rank}
                  onChange={(e) => handlePoolFormChange('rank', e.target.value)}
                  className={poolInputClass}
                >
                  {MANNING_RANK_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
              <label className={poolLabelClass}>
                Nationality *
                <select
                  value={poolForm.nationality}
                  onChange={(e) => handlePoolFormChange('nationality', e.target.value)}
                  className={poolInputClass}
                >
                  {NATIONALITY_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>

              <label className={poolLabelClass}>
                Date of Birth * <span className="text-slate-500 font-normal">(calendar — dd/mm/yyyy)</span>
                <input
                  type="date"
                  value={poolForm.dateOfBirth}
                  onChange={(e) => handlePoolFormChange('dateOfBirth', e.target.value)}
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Blood Group
                <select
                  value={poolForm.bloodGroup}
                  onChange={(e) => handlePoolFormChange('bloodGroup', e.target.value)}
                  className={poolInputClass}
                >
                  {BLOOD_GROUP_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>

              <label className={poolLabelClass}>
                Phone / WhatsApp
                <input
                  value={poolForm.phone}
                  onChange={(e) => handlePoolFormChange('phone', e.target.value)}
                  placeholder="+63 9xx xxx xxxx"
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Email
                <input
                  type="email"
                  value={poolForm.email}
                  onChange={(e) => handlePoolFormChange('email', e.target.value)}
                  placeholder="email@example.com"
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                Passport No.
                <input
                  value={poolForm.passportNo}
                  onChange={(e) => handlePoolFormChange('passportNo', e.target.value)}
                  placeholder="Passport number"
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Seaman Book No.
                <input
                  value={poolForm.seamanBookNo}
                  onChange={(e) => handlePoolFormChange('seamanBookNo', e.target.value)}
                  placeholder="CDC / SB number"
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                Home Port / City
                <input
                  value={poolForm.homePortCity}
                  onChange={(e) => handlePoolFormChange('homePortCity', e.target.value)}
                  placeholder="City, Country"
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Years Experience
                <input
                  value={poolForm.yearsExperience}
                  onChange={(e) => handlePoolFormChange('yearsExperience', e.target.value)}
                  placeholder="Years at sea"
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                Last Vessel
                <input
                  value={poolForm.lastVessel}
                  onChange={(e) => handlePoolFormChange('lastVessel', e.target.value)}
                  placeholder="Vessel name"
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Available From
                <input
                  type="date"
                  value={poolForm.availableFrom}
                  onChange={(e) => handlePoolFormChange('availableFrom', e.target.value)}
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                Source / Agency
                <select
                  value={poolForm.sourceAgency}
                  onChange={(e) => handlePoolFormChange('sourceAgency', e.target.value)}
                  className={poolInputClass}
                >
                  {SOURCE_AGENCY_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className={poolLabelClass}>
                Pool Status
                <select
                  value={poolForm.poolStatus}
                  onChange={(e) => handlePoolFormChange('poolStatus', e.target.value)}
                  className={poolInputClass}
                >
                  {POOL_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className={`md:col-span-2 ${poolLabelClass}`}>
                Notes / Remarks
                <textarea
                  value={poolForm.notes}
                  onChange={(e) => handlePoolFormChange('notes', e.target.value)}
                  placeholder="Any special skills, notes or restrictions..."
                  rows={3}
                  className={`${poolInputClass} min-h-[88px] resize-y`}
                />
              </label>

              <div className="md:col-span-2">
                <label className={poolLabelClass}>
                  Attach Documents (passport, CDC, STCW certs)
                  <input
                    key={poolFileInputKey}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={(e) => {
                      const list = e.target.files ? Array.from(e.target.files) : [];
                      setPoolFiles(list);
                    }}
                    className="mt-1 block w-full text-sm text-slate-300 file:mr-3 file:rounded-md file:border-0 file:bg-[#24466d] file:px-3 file:py-2 file:text-sm file:font-semibold file:text-slate-100 hover:file:bg-[#2d527d]"
                  />
                </label>
                {poolFiles.length > 0 ? (
                  <p className="mt-1 text-xs text-slate-400">
                    {poolFiles.length} file(s): {poolFiles.map((f) => f.name).join(', ')}
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">No file chosen</p>
                )}
              </div>
            </div>

            {poolSaveError ? (
              <p className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                {poolSaveError}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setPoolSaveError('');
                  setIsAddToPoolModalOpen(false);
                }}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingPool}
                onClick={handleSubmitManningPool}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-60"
              >
                {savingPool ? 'Saving…' : 'Add to Pool'}
              </button>
            </div>
          </div>
        </div>
      )}

      {isRecordSignOnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Record Sign-On</h3>
              <button onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Crew Member</option><option>Pedro Santos</option></select>
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Vessel</option><option>MV Atlantic Pioneer</option></select>
              <input type="date" className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Sign-On Port" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500">Confirm Sign-On</button>
            </div>
          </div>
        </div>
      )}

      {isRecordSignOffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Record Sign-Off</h3>
              <button onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Crew Member</option><option>Rajesh Kumar</option></select>
              <input type="date" className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Sign-Off Port" />
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Contract Completed</option><option>Medical</option></select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500">Confirm Sign-Off</button>
            </div>
          </div>
        </div>
      )}

      {isAddPositionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <div>
                <h3 className="text-2xl font-bold text-slate-100">Add Open Position</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Vessel, rank, STCW, required-by date (or ASAP), nationality preference, and priority — saved to your account.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPositionSaveError('');
                  setIsAddPositionModalOpen(false);
                }}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={poolLabelClass}>
                Vessel name *
                <input
                  value={positionForm.vesselName}
                  onChange={(e) => handlePositionFormChange('vesselName', e.target.value)}
                  placeholder="e.g. MV Atlantic Pioneer"
                  className={poolInputClass}
                />
              </label>
              <label className={poolLabelClass}>
                Rank required *
                <select
                  value={positionForm.rankRequired}
                  onChange={(e) => handlePositionFormChange('rankRequired', e.target.value)}
                  className={poolInputClass}
                >
                  {MANNING_RANK_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <div className="md:col-span-2">
                <p className={`${poolLabelClass} mb-2`}>Required by *</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="radio"
                      name="reqBy"
                      checked={positionForm.requiredByMode === 'asap'}
                      onChange={() => handlePositionFormChange('requiredByMode', 'asap')}
                      className="h-4 w-4"
                    />
                    ASAP
                  </label>
                  <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                    <input
                      type="radio"
                      name="reqBy"
                      checked={positionForm.requiredByMode === 'date'}
                      onChange={() => handlePositionFormChange('requiredByMode', 'date')}
                      className="h-4 w-4"
                    />
                    By date
                  </label>
                  {positionForm.requiredByMode === 'date' ? (
                    <input
                      type="date"
                      value={positionForm.requiredByDate}
                      onChange={(e) => handlePositionFormChange('requiredByDate', e.target.value)}
                      className={`${poolInputClass} mt-0 max-w-[200px]`}
                    />
                  ) : null}
                </div>
              </div>

              <label className={`md:col-span-2 ${poolLabelClass}`}>
                STCW / licence requirement *
                <input
                  value={positionForm.stcwRequirement}
                  onChange={(e) => handlePositionFormChange('stcwRequirement', e.target.value)}
                  placeholder="e.g. STCW III/1, STCW II/5"
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                Vessel type *
                <select
                  value={positionForm.vesselType}
                  onChange={(e) => handlePositionFormChange('vesselType', e.target.value)}
                  className={poolInputClass}
                >
                  {VESSEL_TYPE_OPTIONS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label className={poolLabelClass}>
                Nationality preference
                <select
                  value={positionForm.nationalityPreference}
                  onChange={(e) => handlePositionFormChange('nationalityPreference', e.target.value)}
                  className={poolInputClass}
                >
                  {OPEN_POSITION_NAT_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>

              <label className={poolLabelClass}>
                Priority *
                <select
                  value={positionForm.priority}
                  onChange={(e) => handlePositionFormChange('priority', e.target.value)}
                  className={poolInputClass}
                >
                  {POSITION_PRIORITY_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </label>
              <label className={poolLabelClass}>
                Vacancies
                <input
                  type="number"
                  min={1}
                  value={positionForm.vacancies}
                  onChange={(e) => handlePositionFormChange('vacancies', e.target.value)}
                  className={poolInputClass}
                />
              </label>

              <label className={poolLabelClass}>
                AI match count (optional)
                <input
                  type="number"
                  min={0}
                  value={positionForm.aiMatchCount}
                  onChange={(e) => handlePositionFormChange('aiMatchCount', e.target.value)}
                  placeholder="0 = show as — in table"
                  className={poolInputClass}
                />
              </label>
              <div />

              <label className={`md:col-span-2 ${poolLabelClass}`}>
                Notes / remarks
                <textarea
                  value={positionForm.notes}
                  onChange={(e) => handlePositionFormChange('notes', e.target.value)}
                  placeholder="Rotation, contract length, owner requirements…"
                  rows={3}
                  className={`${poolInputClass} min-h-[80px] resize-y`}
                />
              </label>
            </div>

            {positionSaveError ? (
              <p className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                {positionSaveError}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setPositionSaveError('');
                  setIsAddPositionModalOpen(false);
                }}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingPosition}
                onClick={handleSubmitOpenPosition}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-60"
              >
                {savingPosition ? 'Saving…' : 'Create Position'}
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
