import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import {
  Upload,
  Plus,
  Search,
  Users,
  Info,
  CalendarDays,
  Download,
  Pencil,
  X,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import './VesselFleetScreens.css';

/** Fields a fleet superintendent normally registers once per ship (ISM / DOC / charterer records). */
const ADD_VESSEL_INITIAL = {
  vesselName: '',
  imoNumber: '',
  callSign: '',
  mmsi: '',
  vesselType: '',
  flagState: '',
  portOfRegistry: '',
  builtYear: '',
  grossTonnage: '',
  dwt: '',
  classificationSociety: '',
  piClub: '',
  registeredOwner: '',
  technicalManager: '',
  safeManning: '',
  tradingArea: ''
};

const VESSEL_TYPES = [
  'Bulk Carrier',
  'Container',
  'Tanker (VLCC)',
  'Chemical Tanker',
  'Gas Carrier',
  'RORO',
  'Offshore',
  'Other'
];

const FLAG_STATES = ['Panama', 'Marshall Islands', 'Bahamas', 'Cyprus', 'Liberia', 'Singapore', 'Malta', 'India'];

const CLASS_SOCIETIES = ["Lloyd's Register", 'DNV', 'Bureau Veritas', 'ABS', 'Class NK', 'RINA', 'KR'];

const PI_CLUBS = ['UK P&I Club', 'Gard', 'Skuld', 'American Club', 'West of England', 'Japan P&I', 'Shipowners Club'];

const TRADING_AREAS = ['Worldwide', 'Middle East — India', 'Far East', 'Europe — Med', 'US Gulf — Carib', 'Coastal India'];

const ADD_VESSEL_STEP_LABELS = ['Registration', 'Tonnage & build', 'Class & insurance', 'Owner / operator'];

/** Flag → list label / filter (single source, no duplicate strings) */
const FLAG_META = {
  Panama: { short: 'Panama', listFlag: '🇵🇦 Panama', flagFilter: 'Panama' },
  'Marshall Islands': { short: 'Marshall Is.', listFlag: '🇲🇭 Marshall Is.', flagFilter: 'Marshall Islands' },
  Bahamas: { short: 'Bahamas', listFlag: '🇧🇸 Bahamas', flagFilter: 'Bahamas' },
  Cyprus: { short: 'Cyprus', listFlag: '🇨🇾 Cyprus', flagFilter: 'Cyprus' },
  Liberia: { short: 'Liberia', listFlag: '🇱🇷 Liberia', flagFilter: 'Liberia' },
  Singapore: { short: 'Singapore', listFlag: '🇸🇬 Singapore', flagFilter: 'Singapore' },
  Malta: { short: 'Malta', listFlag: '🇲🇹 Malta', flagFilter: 'Malta' },
  India: { short: 'India', listFlag: '🇮🇳 India', flagFilter: 'India' }
};

/** Default safe-manning style matrix (per vessel; editable via Edit Manning Scale) */
const DEFAULT_MANNING_ROWS = [
  { rank: 'Master', stcw: 'STCW II/2', minRequired: 1, currentOnboard: 1, names: 'Anand Sharma', signOffDue: 'Apr 12, 2026', issueType: 'none' },
  { rank: 'Chief Officer', stcw: 'STCW II/2', minRequired: 1, currentOnboard: 1, names: 'Ivan Petrenko', signOffDue: 'May 3, 2026', issueType: 'none' },
  { rank: '2nd Officer', stcw: 'STCW II/1', minRequired: 1, currentOnboard: 1, names: 'Rajesh Kumar', signOffDue: 'Apr 14, 2026', issueType: 'coc' },
  { rank: '3rd Officer', stcw: 'STCW II/1', minRequired: 1, currentOnboard: 1, names: 'Carlos Mendoza', signOffDue: 'Jul 7, 2026', issueType: 'none' },
  { rank: 'Chief Engineer', stcw: 'STCW III/2', minRequired: 1, currentOnboard: 1, names: 'Zhang Wei', signOffDue: 'Jun 1, 2026', issueType: 'none' },
  { rank: '2nd Engineer', stcw: 'STCW III/2', minRequired: 1, currentOnboard: 1, names: 'Dmitri Volkov', signOffDue: 'Mar 18, 2026 (Overdue)', issueType: 'cert' },
  { rank: '3rd Engineer', stcw: 'STCW III/1', minRequired: 1, currentOnboard: 1, names: 'Hyun-Soo Park', signOffDue: 'Aug 5, 2026', issueType: 'none' },
  { rank: 'AB Seaman', stcw: 'STCW II/5', minRequired: 4, currentOnboard: 3, names: 'Garcia, Kim, Santos', signOffDue: 'Various', issueType: 'none' },
  { rank: 'Bosun', stcw: 'STCW II/5', minRequired: 1, currentOnboard: 1, names: 'M. Diaz', signOffDue: 'Sep 1, 2026', issueType: 'none' },
  { rank: 'Cook', stcw: 'MLC Reg. 3.2', minRequired: 1, currentOnboard: 1, names: 'S. Cruz', signOffDue: 'Oct 5, 2026', issueType: 'none' }
];

function cloneManningRows() {
  return DEFAULT_MANNING_ROWS.map((r) => ({ ...r }));
}

function manningStatusBadge(row) {
  const min = Math.max(0, parseInt(String(row.minRequired), 10) || 0);
  const cur = Math.max(0, parseInt(String(row.currentOnboard), 10) || 0);
  if (min > 0 && cur < min) {
    const short = min - cur;
    return { label: short === 1 ? 'Short 1' : `Short ${short}`, tone: 'r' };
  }
  if (row.issueType === 'coc') return { label: 'CoC Expired', tone: 'r' };
  if (row.issueType === 'cert') return { label: 'Cert Expiring', tone: 'o' };
  return { label: 'OK', tone: 'g' };
}

function defaultComplianceCells(toneMix = 'green') {
  const t = toneMix;
  return [
    ['92%', t],
    ['88%', t],
    ['85%', t],
    ['82%', t],
    ['90%', t],
    ['87%', t],
    ['89%', t],
    ['88%', t],
    ['Ready', t]
  ];
}

/** Initial seed — 4 distinct ships; compliance lives on each row (no separate duplicate table source) */
const INITIAL_FLEET = [
  {
    id: '1',
    emoji: '🚢',
    name: 'MV Atlantic Pioneer',
    vesselType: 'Bulk Carrier',
    imo: '9234567',
    callSign: '3EAB9',
    mmsi: '636014729',
    status: 'At Sea',
    statusClass: 'vfp-b-blue',
    crew: 26,
    safeManning: 24,
    certExp: 3,
    compliant: '78%',
    compBar: 'o',
    compW: '78%',
    flagShort: 'Panama',
    flagFilter: 'Panama',
    yearBuilt: '2018',
    dwt: '82,000',
    grossTonnage: '43,671',
    portOfRegistry: 'Panama City',
    vesselClass: "Lloyd's Register",
    owner: 'Atlantic Shipping Ltd',
    technicalManager: 'DexCentral Maritime Mgmt',
    tradingArea: 'Middle East — India',
    listFlag: '🇵🇦 Panama',
    complianceTone: 'o',
    dangerBtn: false,
    nextPort: 'Jebel Ali, UAE',
    etaShort: 'Apr 17 · 08:00',
    aisAsOf: '15 Apr 2026, 08:40 UTC',
    complianceCells: [
      ['92%', 'gold'],
      ['78%', 'red'],
      ['80%', 'gold'],
      ['65%', 'red'],
      ['95%', 'green'],
      ['88%', 'green'],
      ['90%', 'green'],
      ['78%', 'gold'],
      ['Conditional', 'gold']
    ],
    manningScaleRows: cloneManningRows()
  },
  {
    id: '2',
    emoji: '🛳️',
    name: 'MV Nordic Star',
    vesselType: 'Container',
    imo: '9345678',
    callSign: 'C6PB2',
    mmsi: '311000987',
    status: 'In Port',
    statusClass: 'vfp-b-teal',
    crew: 22,
    safeManning: 20,
    certExp: 1,
    compliant: '91%',
    compBar: 'g',
    compW: '91%',
    flagShort: 'Bahamas',
    flagFilter: 'Bahamas',
    yearBuilt: '2019',
    dwt: '45,000',
    grossTonnage: '52,400',
    portOfRegistry: 'Nassau',
    vesselClass: 'DNV',
    owner: 'Nordic Maritime AS',
    technicalManager: 'Wilhelmsen Ship Mgmt',
    tradingArea: 'Far East',
    listFlag: '🇧🇸 Bahamas',
    complianceTone: 'g',
    dangerBtn: false,
    nextPort: 'Singapore (at berth)',
    etaShort: 'Alongside',
    aisAsOf: '15 Apr 2026, 08:38 UTC',
    complianceCells: [
      ['100%', 'green'],
      ['95%', 'green'],
      ['98%', 'green'],
      ['100%', 'green'],
      ['100%', 'green'],
      ['92%', 'green'],
      ['96%', 'green'],
      ['97%', 'green'],
      ['Ready', 'green']
    ],
    manningScaleRows: cloneManningRows()
  },
  {
    id: '3',
    emoji: '⛴️',
    name: 'MV Pacific Voyager',
    vesselType: 'VLCC Tanker',
    imo: '9456789',
    callSign: 'V7AB1',
    mmsi: '538009421',
    status: 'At Sea',
    statusClass: 'vfp-b-blue',
    crew: 28,
    safeManning: 26,
    certExp: 8,
    compliant: '62%',
    compBar: 'r',
    compW: '62%',
    flagShort: 'Marshall Is.',
    flagFilter: 'Marshall Islands',
    yearBuilt: '2020',
    dwt: '299,000',
    grossTonnage: '156,000',
    portOfRegistry: 'Majuro',
    vesselClass: 'Bureau Veritas',
    owner: 'Pacific Tankers Pte Ltd',
    technicalManager: 'V Ships Tanker',
    tradingArea: 'Middle East — India',
    listFlag: '🇲🇭 Marshall Is.',
    complianceTone: 'r',
    dangerBtn: true,
    nextPort: 'Fujairah STS',
    etaShort: 'Apr 19 · 14:00',
    aisAsOf: '15 Apr 2026, 08:35 UTC',
    complianceCells: [
      ['71%', 'red'],
      ['58%', 'red'],
      ['62%', 'red'],
      ['52%', 'red'],
      ['80%', 'gold'],
      ['85%', 'green'],
      ['78%', 'gold'],
      ['62%', 'red'],
      ['Not Ready', 'red']
    ],
    manningScaleRows: cloneManningRows()
  },
  {
    id: '4',
    emoji: '🧪',
    name: 'MV Chem Express',
    vesselType: 'Chemical Tanker',
    imo: '9788123',
    callSign: '9HA4567',
    mmsi: '249123456',
    status: 'Drydock',
    statusClass: 'vfp-b-purple',
    crew: 8,
    safeManning: 22,
    certExp: 2,
    compliant: '74%',
    compBar: 'o',
    compW: '74%',
    flagShort: 'Malta',
    flagFilter: 'Malta',
    yearBuilt: '2016',
    dwt: '29,500',
    grossTonnage: '18,100',
    portOfRegistry: 'Valletta',
    vesselClass: 'DNV',
    owner: 'ChemSea Holdings',
    technicalManager: 'Bernhard Schulte Shipmgmt',
    tradingArea: 'Worldwide',
    listFlag: '🇲🇹 Malta',
    complianceTone: 'o',
    dangerBtn: false,
    nextPort: 'Zhoushan (yard)',
    etaShort: 'DD until Jun 2',
    aisAsOf: '14 Apr 2026, 18:00 UTC',
    complianceCells: [
      ['82%', 'gold'],
      ['70%', 'gold'],
      ['76%', 'gold'],
      ['68%', 'red'],
      ['88%', 'green'],
      ['80%', 'gold'],
      ['72%', 'gold'],
      ['74%', 'gold'],
      ['Review', 'gold']
    ],
    manningScaleRows: cloneManningRows()
  }
];

function typeMatchesFilter(vesselType, filterType) {
  if (!filterType || filterType === 'All Types') return true;
  if (filterType === 'Tanker (VLCC)') return vesselType === 'VLCC Tanker';
  return vesselType === filterType;
}

function fleetMatchesFilters(v, { search, filterType, filterStatus, filterFlag, filterClass }) {
  const q = search.trim().toLowerCase();
  if (q) {
    const blob = [v.name, v.imo, v.callSign, v.mmsi, v.vesselType, v.flagShort, v.flagFilter, v.owner, v.vesselClass, v.technicalManager, v.nextPort]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    if (!blob.includes(q)) return false;
  }
  if (!typeMatchesFilter(v.vesselType, filterType)) return false;
  if (filterStatus && filterStatus !== 'All Status' && v.status !== filterStatus) return false;
  if (filterFlag && filterFlag !== 'All Flags' && v.flagFilter !== filterFlag) return false;
  if (filterClass && filterClass !== 'All Class' && v.vesselClass !== filterClass) return false;
  return true;
}

function formatUtcNow() {
  try {
    return new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  } catch {
    return '—';
  }
}

/** Build a fleet row from Add Vessel form — appears immediately in cards / list / compliance */
function vesselFromAddForm(form, id) {
  const imo = form.imoNumber.replace(/\D/g, '');
  const meta = FLAG_META[form.flagState] || {
    short: form.flagState,
    listFlag: form.flagState,
    flagFilter: form.flagState
  };
  const safe = Math.max(1, parseInt(String(form.safeManning).replace(/\D/g, ''), 10) || 22);
  const gt = String(form.grossTonnage || '').trim() || '—';
  const dwt = String(form.dwt || '').trim() || '—';
  const yr = String(form.builtYear || '').trim() || '—';
  const vType = form.vesselType === 'Tanker (VLCC)' ? 'VLCC Tanker' : form.vesselType;
  const docPct = 85;
  return {
    id,
    emoji: '🚢',
    name: form.vesselName.trim(),
    vesselType: vType,
    imo,
    callSign: String(form.callSign || '').trim() || '—',
    mmsi: String(form.mmsi || '').trim() || '—',
    status: 'In Port',
    statusClass: 'vfp-b-teal',
    crew: safe,
    safeManning: safe,
    certExp: 0,
    compliant: `${docPct}%`,
    compBar: 'g',
    compW: `${docPct}%`,
    flagShort: meta.short,
    flagFilter: meta.flagFilter,
    yearBuilt: yr,
    dwt,
    grossTonnage: gt,
    portOfRegistry: String(form.portOfRegistry || '').trim() || '—',
    vesselClass: form.classificationSociety || '—',
    owner: String(form.registeredOwner || '').trim() || '—',
    technicalManager: String(form.technicalManager || '').trim() || '—',
    tradingArea: form.tradingArea || 'Worldwide',
    listFlag: meta.listFlag,
    complianceTone: 'g',
    dangerBtn: false,
    nextPort: 'Awaiting first voyage',
    etaShort: '—',
    aisAsOf: formatUtcNow(),
    complianceCells: defaultComplianceCells('green'),
    addedFromForm: true,
    manningScaleRows: cloneManningRows()
  };
}

const VesselMyFleet = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [fleetTab, setFleetTab] = useState(0);
  const [modal, setModal] = useState(null);
  const [addVesselForm, setAddVesselForm] = useState(() => ({ ...ADD_VESSEL_INITIAL }));
  const [addVesselStep, setAddVesselStep] = useState(0);
  const [fleetSearch, setFleetSearch] = useState('');
  const [filterType, setFilterType] = useState('All Types');
  const [filterStatus, setFilterStatus] = useState('All Status');
  const [filterFlag, setFilterFlag] = useState('All Flags');
  const [filterClass, setFilterClass] = useState('All Class');
  const [vessels, setVessels] = useState(() => INITIAL_FLEET.map((v) => ({ ...v })));
  const [manningVesselId, setManningVesselId] = useState(() => INITIAL_FLEET[0].id);
  const [manningEditDraft, setManningEditDraft] = useState(() => cloneManningRows());

  const vesselLabel = user?.vessel?.name || 'Your vessel';

  const selectedManningVessel = useMemo(() => vessels.find((v) => v.id === manningVesselId), [vessels, manningVesselId]);

  const manningTableRows = useMemo(() => {
    const rows = selectedManningVessel?.manningScaleRows;
    return Array.isArray(rows) && rows.length ? rows : cloneManningRows();
  }, [selectedManningVessel]);

  useEffect(() => {
    if (!vessels.length) return;
    if (!vessels.some((x) => x.id === manningVesselId)) {
      setManningVesselId(vessels[0].id);
    }
  }, [vessels, manningVesselId]);

  const filterCtx = useMemo(
    () => ({
      search: fleetSearch,
      filterType,
      filterStatus,
      filterFlag,
      filterClass
    }),
    [fleetSearch, filterType, filterStatus, filterFlag, filterClass]
  );

  const filteredFleet = useMemo(
    () => vessels.filter((v) => fleetMatchesFilters(v, filterCtx)),
    [vessels, filterCtx]
  );

  const filteredComplianceRows = useMemo(() => {
    const rows = vessels.map((v) => ({ v: v.name, cells: v.complianceCells || defaultComplianceCells('gold') }));
    const q = fleetSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => row.v.toLowerCase().includes(q));
  }, [vessels, fleetSearch]);

  const closeAddVesselModal = useCallback(() => {
    setModal(null);
    setAddVesselStep(0);
  }, []);

  const openManningEdit = useCallback(() => {
    const v = vessels.find((x) => x.id === manningVesselId);
    if (!v) {
      toast.error('Select a vessel');
      return;
    }
    const rows = v.manningScaleRows?.length ? v.manningScaleRows : cloneManningRows();
    setManningEditDraft(rows.map((r) => ({ ...r })));
    setModal('editManning');
  }, [vessels, manningVesselId]);

  const saveManningEdit = (e) => {
    e.preventDefault();
    setVessels((prev) =>
      prev.map((v) => (v.id === manningVesselId ? { ...v, manningScaleRows: manningEditDraft.map((r) => ({ ...r })) } : v))
    );
    toast.success('Manning scale updated for ' + (selectedManningVessel?.name || 'vessel'));
    setModal(null);
  };

  const setManningField = (index, key, value) => {
    setManningEditDraft((draft) => {
      const next = [...draft];
      next[index] = { ...next[index], [key]: value };
      return next;
    });
  };

  const openAddVesselModal = useCallback(() => {
    setAddVesselForm({ ...ADD_VESSEL_INITIAL });
    setAddVesselStep(0);
    setModal('addVessel');
  }, []);

  const setAddField = (field, value) => {
    setAddVesselForm((prev) => ({ ...prev, [field]: value }));
  };

  const validateAddVesselStep0 = () => {
    const name = addVesselForm.vesselName.trim();
    const imo = addVesselForm.imoNumber.replace(/\D/g, '');
    if (!name) {
      toast.error('Enter the vessel name');
      return false;
    }
    if (imo.length !== 7) {
      toast.error('IMO must be exactly 7 digits');
      return false;
    }
    if (!addVesselForm.vesselType) {
      toast.error('Select ship type');
      return false;
    }
    if (!addVesselForm.flagState) {
      toast.error('Select flag state');
      return false;
    }
    return true;
  };

  const goAddVesselNext = () => {
    if (addVesselStep === 0 && !validateAddVesselStep0()) return;
    setAddVesselStep((s) => Math.min(ADD_VESSEL_STEP_LABELS.length - 1, s + 1));
  };

  const goAddVesselBack = () => setAddVesselStep((s) => Math.max(0, s - 1));

  const handleAddVesselSubmit = (e) => {
    e.preventDefault();
    if (addVesselStep < ADD_VESSEL_STEP_LABELS.length - 1) {
      goAddVesselNext();
      return;
    }
    const name = addVesselForm.vesselName.trim();
    const imo = addVesselForm.imoNumber.replace(/\D/g, '');
    if (!name) {
      toast.error('Enter the vessel name (as on registry certificate)');
      return;
    }
    if (imo.length !== 7) {
      toast.error('IMO must be exactly 7 digits (SOLAS / company registry)');
      return;
    }
    if (!addVesselForm.vesselType) {
      toast.error('Select ship type (charter & manning rules depend on it)');
      return;
    }
    if (!addVesselForm.flagState) {
      toast.error('Select flag state (determines certificates & surveys)');
      return;
    }
    if (vessels.some((x) => x.imo === imo)) {
      toast.error('This IMO is already in your fleet');
      return;
    }
    const newId = `u-${Date.now()}`;
    const created = vesselFromAddForm(addVesselForm, newId);
    setVessels((prev) => [...prev, created]);
    closeAddVesselModal();
    setAddVesselForm({ ...ADD_VESSEL_INITIAL });
    toast.success(`Added to fleet: ${name} · IMO ${imo}`);
  };

  const go = (key) => {
    if (key === 'vessel') navigate('/vessel/dashboard/vessel-particulars');
    else if (key === 'vcrewlist') navigate('/vessel/dashboard/crew-list');
    else if (key === 'planner') navigate('/vessel/dashboard/timesheet');
  };

  return (
    <div className="vfp-root bg-slate-50 min-h-full">
      <div className="vfp-screen">
        <div className="vfp-sh">
          <div>
            <h2>My Fleet</h2>
            <div className="vfp-sub">
              {vessels.length} vessel{vessels.length === 1 ? '' : 's'} · Add via form appears live in Card / List / Compliance (save to API later)
              {user?.vessel?.name ? ` · Logged in: ${vesselLabel}` : ''}
            </div>
          </div>
          <div className="vfp-sh-actions">
            <button type="button" className="vfp-tbtn" onClick={() => setModal('importVessel')}>
              <Upload className="vfp-icon" /> Import
            </button>
            <button type="button" className="vfp-tbtn pri" onClick={openAddVesselModal}>
              <Plus className="vfp-icon" /> Add Vessel
            </button>
          </div>
        </div>

        <div className="vfp-tabs">
          {['Card View', 'List View', 'Compliance View', 'Manning Scale'].map((label, i) => (
            <button
              key={label}
              type="button"
              className={`vfp-tb${fleetTab === i ? ' active' : ''}`}
              onClick={() => setFleetTab(i)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="vfp-fbar">
          <div className="vfp-sb2">
            <Search className="vfp-icon text-slate-400" />
            <input
              placeholder="Search name, IMO, call sign, MMSI, manager, next port..."
              value={fleetSearch}
              onChange={(e) => setFleetSearch(e.target.value)}
            />
          </div>
          <select className="vfp-fsel" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option>All Types</option>
            <option>Bulk Carrier</option>
            <option>Container</option>
            <option>Tanker (VLCC)</option>
            <option>RORO</option>
            <option>Chemical Tanker</option>
            <option>Gas Carrier</option>
          </select>
          <select className="vfp-fsel" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option>All Status</option>
            <option>At Sea</option>
            <option>In Port</option>
            <option>Drydock</option>
            <option>Lay-up</option>
          </select>
          <select className="vfp-fsel" value={filterFlag} onChange={(e) => setFilterFlag(e.target.value)}>
            <option>All Flags</option>
            <option>Panama</option>
            <option>Marshall Islands</option>
            <option>Bahamas</option>
            <option>Cyprus</option>
            <option>Liberia</option>
            <option>Malta</option>
          </select>
          <select className="vfp-fsel" value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
            <option>All Class</option>
            <option>Lloyd&apos;s Register</option>
            <option>DNV</option>
            <option>Bureau Veritas</option>
            <option>ABS</option>
          </select>
        </div>

        {fleetTab === 0 && (
          <div className="vfp-row" style={{ flexWrap: 'wrap' }}>
            {filteredFleet.map((v) => (
              <div
                key={v.id}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && go('vessel')}
                onClick={() => go('vessel')}
                style={{
                  flex: '0 0 calc(33.33% - 10px)',
                  minWidth: 260,
                  background: 'var(--vfp-card)',
                  border: '1px solid var(--vfp-border)',
                  borderRadius: 11,
                  padding: 16,
                  cursor: 'pointer',
                  transition: 'all .14s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--vfp-accent)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--vfp-border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 24,
                      lineHeight: 1
                    }}
                  >
                    {v.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{v.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--vfp-text2)', lineHeight: 1.45 }}>
                      {v.vesselType === 'Container' ? 'Container ship' : v.vesselType} · IMO {v.imo}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--vfp-text2)', marginTop: 3 }}>
                      Call {v.callSign} · MMSI {v.mmsi}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--vfp-text2)', marginTop: 2 }}>
                      {v.technicalManager} · {v.tradingArea}
                    </div>
                  </div>
                  <span className={`vfp-b ${v.statusClass}`}>{v.status}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  {[
                    [`${v.crew} / ${v.safeManning}`, 'Crew / min', 'inherit'],
                    [v.certExp, 'Cert alerts (90d)', v.certExp >= 3 ? 'var(--vfp-danger)' : v.certExp > 1 ? 'var(--vfp-gold)' : 'inherit'],
                    [v.compliant, 'Doc health', v.compliant.includes('6') ? 'var(--vfp-danger)' : v.compliant.includes('9') ? 'var(--vfp-success)' : 'var(--vfp-gold)'],
                    [v.grossTonnage, 'GT', 'inherit']
                  ].map(([val, lab, col]) => (
                    <div
                      key={lab}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        background: 'var(--vfp-card2)',
                        borderRadius: 7,
                        padding: 6
                      }}
                    >
                      <div style={{ fontSize: 15, fontWeight: 800, color: col || 'inherit' }}>{val}</div>
                      <div style={{ fontSize: 9, color: 'var(--vfp-text2)' }}>{lab}</div>
                    </div>
                  ))}
                </div>
                <div className="vfp-pb">
                  <div className={`vfp-pf ${v.compBar}`} style={{ width: v.compW }} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--vfp-text2)', marginTop: 10, lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 700, color: 'var(--vfp-text)' }}>Next:</span> {v.nextPort} · {v.etaShort}
                  <br />
                  <span style={{ opacity: 0.9 }}>Last update: {v.aisAsOf}</span>
                </div>
                <div style={{ display: 'flex', gap: 5, marginTop: 10 }}>
                  <button
                    type="button"
                    className="vfp-tbtn"
                    style={{ flex: 1, justifyContent: 'center', fontSize: 10 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      go('vcrewlist');
                    }}
                  >
                    <Users className="vfp-icon" /> Crew
                  </button>
                  {v.dangerBtn ? (
                    <button
                      type="button"
                      className="vfp-tbtn danger"
                      style={{ flex: 1, justifyContent: 'center', fontSize: 10 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Action
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="vfp-tbtn"
                      style={{ flex: 1, justifyContent: 'center', fontSize: 10 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        go('vessel');
                      }}
                    >
                      <Info className="vfp-icon" /> Details
                    </button>
                  )}
                  <button
                    type="button"
                    className="vfp-tbtn"
                    style={{ flex: 1, justifyContent: 'center', fontSize: 10 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      go('planner');
                    }}
                  >
                    <CalendarDays className="vfp-icon" /> Plan
                  </button>
                </div>
              </div>
            ))}
            <div
              role="button"
              tabIndex={0}
              onClick={openAddVesselModal}
              onKeyDown={(e) => e.key === 'Enter' && openAddVesselModal()}
              style={{
                flex: '0 0 calc(33.33% - 10px)',
                minWidth: 260,
                background: 'var(--vfp-card)',
                border: '2px dashed var(--vfp-border)',
                borderRadius: 11,
                padding: 16,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 180,
                transition: 'border-color .14s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--vfp-accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--vfp-border)';
              }}
            >
              <Plus className="h-7 w-7 text-slate-400" />
              <div style={{ fontSize: 12, color: 'var(--vfp-text2)', marginTop: 8 }}>Add New Vessel</div>
            </div>
          </div>
        )}

        {fleetTab === 1 && (
          <div className="vfp-card">
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>IMO</th>
                    <th>Vessel</th>
                    <th>Type</th>
                    <th>Flag</th>
                    <th>GT</th>
                    <th>DWT</th>
                    <th>Crew</th>
                    <th>Status</th>
                    <th>Next / ETA</th>
                    <th>Technical mgr.</th>
                    <th>Doc health</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFleet.length === 0 && (
                    <tr>
                      <td colSpan={12} style={{ textAlign: 'center', padding: 24, color: 'var(--vfp-text2)' }}>
                        No vessels match the current filters.
                      </td>
                    </tr>
                  )}
                  {filteredFleet.map((v) => (
                    <tr key={v.id}>
                      <td style={{ fontFamily: 'ui-monospace, monospace' }}>{v.imo}</td>
                      <td>
                        <strong>{v.name}</strong>
                        <div style={{ fontSize: 10, color: 'var(--vfp-text2)', fontWeight: 500, marginTop: 2 }}>{v.owner}</div>
                      </td>
                      <td>{v.vesselType === 'VLCC Tanker' ? 'VLCC' : v.vesselType}</td>
                      <td>{v.listFlag}</td>
                      <td>{v.grossTonnage}</td>
                      <td>{v.dwt}</td>
                      <td>
                        {v.crew} / {v.safeManning}
                      </td>
                      <td>
                        <span
                          className={`vfp-b ${
                            v.status === 'In Port'
                              ? 'vfp-b-teal'
                              : v.status === 'Drydock'
                              ? 'vfp-b-purple'
                              : 'vfp-b-blue'
                          }`}
                        >
                          {v.status}
                        </span>
                      </td>
                      <td style={{ maxWidth: 200, whiteSpace: 'normal' }}>
                        <span style={{ fontWeight: 600 }}>{v.nextPort}</span>
                        <div style={{ fontSize: 10, color: 'var(--vfp-text2)', marginTop: 2 }}>{v.etaShort}</div>
                      </td>
                      <td style={{ maxWidth: 140, whiteSpace: 'normal', fontSize: 11 }}>{v.technicalManager}</td>
                      <td>
                        <span
                          className={`vfp-b ${
                            v.complianceTone === 'g'
                              ? 'vfp-b-green'
                              : v.complianceTone === 'r'
                              ? 'vfp-b-red'
                              : v.complianceTone === 't'
                              ? 'vfp-b-teal'
                              : 'vfp-b-gold'
                          }`}
                        >
                          {v.compliant}
                        </span>
                      </td>
                      <td>
                        <button type="button" className="vfp-tbtn" style={{ fontSize: 10 }} onClick={() => go('vessel')}>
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

        {fleetTab === 2 && (
          <div className="vfp-card">
            <div className="vfp-ch">
              <h3>Fleet Compliance Scorecard</h3>
              <button type="button" className="vfp-tbtn">
                <Download className="vfp-icon" /> Export Report
              </button>
            </div>
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Vessel</th>
                    <th>STCW</th>
                    <th>MLC 2006</th>
                    <th>Certificates</th>
                    <th>Rest Hours</th>
                    <th>Medical</th>
                    <th>MRV/DCS</th>
                    <th>ISM/ISPS</th>
                    <th>Overall Score</th>
                    <th>PSC Ready</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComplianceRows.map((row) => (
                    <tr key={row.v}>
                      <td>
                        <strong>{row.v}</strong>
                      </td>
                      {row.cells.map(([text, tone], ci) => (
                        <td key={`${row.v}-${ci}`}>
                          <span className={`vfp-b vfp-b-${tone}`}>{text}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {fleetTab === 3 && (
          <>
            <div className="vfp-fbar">
              <select className="vfp-fsel" value={manningVesselId} onChange={(e) => setManningVesselId(e.target.value)}>
                {vessels.filter((x) => x.status !== 'Drydock').map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
              <button type="button" className="vfp-tbtn pri" onClick={openManningEdit}>
                <Pencil className="vfp-icon" /> Edit Manning Scale
              </button>
            </div>
            <div className="vfp-card">
              <div className="vfp-tw">
                <table>
                  <thead>
                    <tr>
                      <th>Rank / Position</th>
                      <th>STCW Reg.</th>
                      <th>Min. Required</th>
                      <th>Currently Onboard</th>
                      <th>Names</th>
                      <th>Status</th>
                      <th>Sign-Off Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manningTableRows.map((row) => {
                      const badge = manningStatusBadge(row);
                      return (
                        <tr key={row.rank}>
                          <td>
                            <strong>{row.rank}</strong>
                          </td>
                          <td>{row.stcw}</td>
                          <td>{row.minRequired}</td>
                          <td>{row.currentOnboard}</td>
                          <td style={{ maxWidth: 200 }}>{row.names}</td>
                          <td>
                            <span
                              className={`vfp-b ${
                                badge.tone === 'g' ? 'vfp-b-green' : badge.tone === 'r' ? 'vfp-b-red' : 'vfp-b-gold'
                              }`}
                            >
                              {badge.label}
                            </span>
                          </td>
                          <td>{row.signOffDue}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {modal === 'addVessel' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={closeAddVesselModal}>
          <div
            className="vfp-modal vfp-modal-add-vessel"
            role="dialog"
            aria-labelledby="add-vessel-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vfp-add-vessel-header">
              <div>
                <h4 id="add-vessel-title">Add New Vessel</h4>
                <div className="vfp-add-vessel-step-meta">
                  Step {addVesselStep + 1} of {ADD_VESSEL_STEP_LABELS.length} — {ADD_VESSEL_STEP_LABELS[addVesselStep]}
                </div>
              </div>
              <button type="button" className="vfp-add-vessel-close" onClick={closeAddVesselModal} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="vfp-add-vessel-progress" aria-hidden>
              {ADD_VESSEL_STEP_LABELS.map((_, i) => (
                <div
                  key={i}
                  className={`vfp-add-vessel-progress-seg${i <= addVesselStep ? ' active' : ''}${i < addVesselStep ? ' done' : ''}`}
                />
              ))}
            </div>
            <form onSubmit={handleAddVesselSubmit} autoComplete="off">
              <div className="vfp-add-vessel-body">
                <p className="vfp-add-vessel-intro">
                  Save on the last step adds this ship to <strong>Card</strong>, <strong>List</strong>, and <strong>Compliance</strong> (API later).
                </p>

                {addVesselStep === 0 && (
                  <div className="vfp-add-vessel-grid">
                    <div className="vfp-add-vessel-field" style={{ gridColumn: '1 / -1' }}>
                      <span className="vfp-add-vessel-section-label">REGISTRATION &amp; IDENTITY</span>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-name">Vessel name *</label>
                      <input
                        id="av-name"
                        name="vesselName"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. MV Indian Prosperity"
                        value={addVesselForm.vesselName}
                        onChange={(e) => setAddField('vesselName', e.target.value)}
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-imo">IMO number * (7 digits)</label>
                      <input
                        id="av-imo"
                        name="imoNumber"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. 9876543"
                        value={addVesselForm.imoNumber}
                        onChange={(e) => setAddField('imoNumber', e.target.value)}
                        inputMode="numeric"
                        maxLength={11}
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-callsign">Call sign</label>
                      <input
                        id="av-callsign"
                        name="callSign"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. V7AB4"
                        value={addVesselForm.callSign}
                        onChange={(e) => setAddField('callSign', e.target.value.toUpperCase())}
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-mmsi">MMSI</label>
                      <input
                        id="av-mmsi"
                        name="mmsi"
                        className="vfp-add-vessel-input"
                        placeholder="9 digits, e.g. 538009123"
                        value={addVesselForm.mmsi}
                        onChange={(e) => setAddField('mmsi', e.target.value)}
                        inputMode="numeric"
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-type">Ship type *</label>
                      <select
                        id="av-type"
                        name="vesselType"
                        className="vfp-add-vessel-select"
                        value={addVesselForm.vesselType}
                        onChange={(e) => setAddField('vesselType', e.target.value)}
                        autoComplete="off"
                      >
                        <option value="" disabled>
                          Select type
                        </option>
                        {VESSEL_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-flag">Flag state *</label>
                      <select
                        id="av-flag"
                        name="flagState"
                        className="vfp-add-vessel-select"
                        value={addVesselForm.flagState}
                        onChange={(e) => setAddField('flagState', e.target.value)}
                        autoComplete="off"
                      >
                        <option value="" disabled>
                          Select flag
                        </option>
                        {FLAG_STATES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-por">Port of registry</label>
                      <input
                        id="av-por"
                        name="portOfRegistry"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. Panama City, Singapore"
                        value={addVesselForm.portOfRegistry}
                        onChange={(e) => setAddField('portOfRegistry', e.target.value)}
                        autoComplete="off"
                      />
                    </div>
                  </div>
                )}

                {addVesselStep === 1 && (
                  <div className="vfp-add-vessel-grid">
                    <div className="vfp-add-vessel-field" style={{ gridColumn: '1 / -1' }}>
                      <span className="vfp-add-vessel-section-label">TONNAGE &amp; BUILD</span>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-year">Keel laid / built year</label>
                      <input
                        id="av-year"
                        name="builtYear"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. 2019"
                        value={addVesselForm.builtYear}
                        onChange={(e) => setAddField('builtYear', e.target.value)}
                        inputMode="numeric"
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-gt">Gross tonnage (GT)</label>
                      <input
                        id="av-gt"
                        name="grossTonnage"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. 43,671"
                        value={addVesselForm.grossTonnage}
                        onChange={(e) => setAddField('grossTonnage', e.target.value)}
                        inputMode="decimal"
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-dwt">DWT (summer, MT)</label>
                      <input
                        id="av-dwt"
                        name="dwt"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. 82,000"
                        value={addVesselForm.dwt}
                        onChange={(e) => setAddField('dwt', e.target.value)}
                        inputMode="decimal"
                        autoComplete="off"
                      />
                    </div>
                  </div>
                )}

                {addVesselStep === 2 && (
                  <div className="vfp-add-vessel-grid">
                    <div className="vfp-add-vessel-field" style={{ gridColumn: '1 / -1' }}>
                      <span className="vfp-add-vessel-section-label">CLASS &amp; INSURANCE</span>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-class">Classification society</label>
                      <select
                        id="av-class"
                        name="classificationSociety"
                        className="vfp-add-vessel-select"
                        value={addVesselForm.classificationSociety}
                        onChange={(e) => setAddField('classificationSociety', e.target.value)}
                        autoComplete="off"
                      >
                        <option value="" disabled>
                          Select class
                        </option>
                        {CLASS_SOCIETIES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-pi">P&amp;I Club</label>
                      <select
                        id="av-pi"
                        name="piClub"
                        className="vfp-add-vessel-select"
                        value={addVesselForm.piClub}
                        onChange={(e) => setAddField('piClub', e.target.value)}
                        autoComplete="off"
                      >
                        <option value="" disabled>
                          Select P&amp;I
                        </option>
                        {PI_CLUBS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {addVesselStep === 3 && (
                  <div className="vfp-add-vessel-grid">
                    <div className="vfp-add-vessel-field" style={{ gridColumn: '1 / -1' }}>
                      <span className="vfp-add-vessel-section-label">OWNER / OPERATOR</span>
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-owner">Registered owner</label>
                      <input
                        id="av-owner"
                        name="registeredOwner"
                        className="vfp-add-vessel-input"
                        placeholder="Legal entity on registry"
                        value={addVesselForm.registeredOwner}
                        onChange={(e) => setAddField('registeredOwner', e.target.value)}
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-tm">Technical / ship manager</label>
                      <input
                        id="av-tm"
                        name="technicalManager"
                        className="vfp-add-vessel-input"
                        placeholder="e.g. Anglo-Eastern, V.Ships"
                        value={addVesselForm.technicalManager}
                        onChange={(e) => setAddField('technicalManager', e.target.value)}
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-safe">Safe manning (total)</label>
                      <input
                        id="av-safe"
                        name="safeManning"
                        className="vfp-add-vessel-input"
                        placeholder="Min crew per flag / ITF"
                        value={addVesselForm.safeManning}
                        onChange={(e) => setAddField('safeManning', e.target.value)}
                        inputMode="numeric"
                        autoComplete="off"
                      />
                    </div>
                    <div className="vfp-add-vessel-field">
                      <label htmlFor="av-trade">Trading area</label>
                      <select
                        id="av-trade"
                        name="tradingArea"
                        className="vfp-add-vessel-select"
                        value={addVesselForm.tradingArea}
                        onChange={(e) => setAddField('tradingArea', e.target.value)}
                        autoComplete="off"
                      >
                        <option value="" disabled>
                          Select primary area
                        </option>
                        {TRADING_AREAS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>
              <div className="vfp-add-vessel-footer">
                <button type="button" className="vfp-add-vessel-btn-cancel" onClick={closeAddVesselModal}>
                  Cancel
                </button>
                {addVesselStep > 0 && (
                  <button type="button" className="vfp-add-vessel-btn-back" onClick={goAddVesselBack}>
                    <ChevronLeft className="vfp-icon" style={{ marginRight: 4 }} />
                    Back
                  </button>
                )}
                <span className="vfp-add-vessel-footer-spacer" />
                {addVesselStep < ADD_VESSEL_STEP_LABELS.length - 1 ? (
                  <button type="button" className="vfp-add-vessel-btn-submit" onClick={goAddVesselNext}>
                    Next
                    <ChevronRight className="vfp-icon" style={{ marginLeft: 4 }} />
                  </button>
                ) : (
                  <button type="submit" className="vfp-add-vessel-btn-submit">
                    Add vessel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'editManning' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={() => setModal(null)}>
          <div
            className="vfp-modal vfp-modal-doc-upload vfp-modal-manning-edit"
            role="dialog"
            aria-labelledby="edit-manning-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vfp-modal-doc-head">
              <div>
                <h4 id="edit-manning-title">Edit Manning Scale</h4>
                <div style={{ fontSize: 12, color: 'var(--vfp-text2)', marginTop: 4 }}>
                  {selectedManningVessel?.name || 'Vessel'} — align with flag state safe manning / MLC manning levels. Status column updates from
                  numbers (short-handed) and certificate flags.
                </div>
              </div>
              <button type="button" className="vfp-modal-doc-close" onClick={() => setModal(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveManningEdit}>
              <div className="vfp-modal-doc-body vfp-manning-edit-body">
                <div className="vfp-manning-edit-table-wrap">
                  <table className="vfp-manning-edit-table">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>STCW / ref.</th>
                        <th>Min. req.</th>
                        <th>Onboard</th>
                        <th>Names (planning)</th>
                        <th>Sign-off / note</th>
                        <th>Cert. flag</th>
                      </tr>
                    </thead>
                    <tbody>
                      {manningEditDraft.map((row, idx) => (
                        <tr key={row.rank}>
                          <td>
                            <strong>{row.rank}</strong>
                          </td>
                          <td>
                            <input
                              className="vfp-fc"
                              style={{ minWidth: 120, fontSize: 11 }}
                              value={row.stcw}
                              onChange={(e) => setManningField(idx, 'stcw', e.target.value)}
                              aria-label={`STCW ${row.rank}`}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              min={0}
                              className="vfp-fc"
                              style={{ width: 56 }}
                              value={row.minRequired}
                              onChange={(e) => setManningField(idx, 'minRequired', e.target.value)} 
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              min={0}
                              className="vfp-fc"
                              style={{ width: 56 }}
                              value={row.currentOnboard}
                              onChange={(e) => setManningField(idx, 'currentOnboard', e.target.value)}
                            />
                          </td>
                          <td>
                            <input
                              className="vfp-fc"
                              style={{ minWidth: 140, fontSize: 11 }}
                              value={row.names}
                              onChange={(e) => setManningField(idx, 'names', e.target.value)}
                            />
                          </td>
                          <td>
                            <input
                              className="vfp-fc"
                              style={{ minWidth: 120, fontSize: 11 }}
                              value={row.signOffDue}
                              onChange={(e) => setManningField(idx, 'signOffDue', e.target.value)}
                            />
                          </td>
                          <td>
                            <select
                              className="vfp-fc"
                              style={{ fontSize: 11, minWidth: 120 }}
                              value={row.issueType || 'none'}
                              onChange={(e) => setManningField(idx, 'issueType', e.target.value)}
                            >
                              <option value="none">OK (no cert issue)</option>
                              <option value="coc">CoC / licence issue</option>
                              <option value="cert">Cert. expiring</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="vfp-modal-doc-hint" style={{ marginBottom: 0 }}>
                  If onboard &lt; minimum required, the list shows <strong>Short N</strong>. CoC / cert flags override only when fully staffed.
                </p>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={() => setModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri">
                  Save manning scale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal && modal !== 'addVessel' && modal !== 'editManning' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={() => setModal(null)}>
          <div className="vfp-modal" role="dialog" onClick={(e) => e.stopPropagation()}>
            <h4>{modal === 'importVessel' && 'Import vessels'}</h4>
            <p>This is a demo shell. Connect to your fleet API when ready.</p>
            <button type="button" className="vfp-tbtn pri" onClick={() => setModal(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VesselMyFleet;
