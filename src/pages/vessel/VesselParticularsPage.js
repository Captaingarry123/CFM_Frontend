import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { Users, CalendarDays, Pencil, Plus, Search, Download, Upload, X, FileUp, Paperclip } from 'lucide-react';
import './VesselFleetScreens.css';

const VP_DEFAULT = {
  vesselName: 'MV Atlantic Pioneer',
  imoNumber: '9234567',
  mmsi: '636014729',
  callSign: '3E4827',
  flagState: 'Panama',
  portOfRegistry: 'Panama City',
  vesselType: 'Bulk Carrier',
  classSociety: "Lloyd's Register",
  yearBuilt: '2018',
  placeBuilt: 'Hyundai Heavy Industries, Korea',
  registeredOwner: 'Atlantic Shipping Ltd',
  technicalManager: 'DexCentral Maritime Management',
  liveStatus: 'At Sea',
  positionAis: '24.8°N, 56.2°E — Arabian Sea',
  sog: '12.4 knots',
  courseHeading: '128° (SE)',
  draftFa: '11.2m / 12.4m',
  nextPort: 'Jebel Ali, UAE',
  etaNextPort: 'Apr 17, 2026 08:00 UTC',
  portAgent: 'GAC Shipping UAE',
  lastPsc: 'Feb 2026 — 0 deficiencies',
  ciiRating: 'A',
  stcwPct: '92',
  mlcPct: '78',
  certValidPct: '80',
  restPct: '65',
  overallPct: '78',
  loa: '229 m',
  beam: '32.26 m',
  depth: '20.05 m',
  draftSummer: '14.43 m',
  dwtSummer: '82,000 MT',
  grossTonnage: '43,671 GT',
  netTonnage: '28,840 NT',
  cargoCapacity: '91,400 m³',
  mainEngine: 'MAN B&W 6G60ME-C10.5',
  mcrPower: '10,200 kW',
  serviceSpeed: '14.0 knots',
  fuelType: 'vlsfo',
  dailyFuel: '28.5 MT/day (full speed)',
  auxEngines: '3× Yanmar 6N21AL (900 kW each)',
  scrubber: 'open',
  eediNote: 'EEDI Phase II compliant',
  certSearch: '',
  certStatusFilter: 'All Status',
  docSearch: '',
  docCategory: 'All Categories'
};

const CERT_ROWS = [
  ['Safety Management Certificate (SMC)', 'SMC-PAN-2024-8832', 'Panama Maritime Authority', 'Apr 2024', 'Apr 2029', '1,095d', 'Valid', 'green'],
  ['Document of Compliance (DOC)', 'DOC-LR-2024-4412', "Lloyd's Register", 'Jan 2024', 'Jan 2029', '1,004d', 'Valid', 'green'],
  ['Class Certificate (Load Line)', 'LR-LL-2023-7821', "Lloyd's Register", 'May 2023', 'May 2028', '762d', 'Valid', 'green'],
  ['International Oil Pollution Prevention (IOPP)', 'IOPP-PAN-2024-9910', 'Panama Maritime', 'Apr 2024', 'Apr 2029', '1,095d', 'Valid', 'green'],
  ['Ship Sanitation Control Certificate', 'SSCC-WHO-2025-1102', 'Port Health Authority', 'Mar 2025', 'Sep 2025', 'Overdue', 'Expired', 'red'],
  ['ISM Interim / Full Certificate', 'ISM-LR-2024-3301', "Lloyd's Register", 'Jan 2024', 'Jan 2029', '1,004d', 'Valid', 'green'],
  ['ISPS Ship Security Certificate', 'ISPS-PAN-2023-5521', 'Panama Maritime', 'Jun 2023', 'Jun 2028', '792d', 'Valid', 'green']
];

const DOC_ROWS = [
  ['Ship Stability Booklet', 'Technical', 'v3.2', 'Fleet Manager', 'Jan 2024', '4.2 MB'],
  ['SMS Manual', 'Safety', 'Rev 8', 'DPA', 'Mar 2025', '12.8 MB'],
  ['Muster List', 'Safety', 'Apr 2026', 'Master', 'Apr 1, 2026', '0.8 MB'],
  ['Cargo Plan — VOY-041', 'Voyage', 'v1.0', 'Chief Officer', 'Apr 8, 2026', '1.4 MB']
];

const EQUIPMENT_ROWS_INITIAL = [
  ['ECDIS (Primary)', 'Furuno FEA-2807', 'FE280712345', '2018', 'Feb 2026', 'Feb 2027', 'OK', 'green'],
  ['ECDIS (Backup)', 'JRC JAN-901M', 'JAN9012891', '2018', 'Feb 2026', 'Feb 2027', 'OK', 'green'],
  ['GMDSS Station', 'Furuno FM-8900S', 'FM890041122', '2018', 'Jan 2026', 'Jan 2027', 'OK', 'green'],
  ['Radar (X-Band)', 'Furuno FAR-2228', 'FAR22281122', '2018', 'Mar 2026', 'Mar 2027', 'OK', 'green'],
  ['AIS (Class A)', 'Furuno FA-170', 'FA1709923', '2018', 'Jan 2026', 'Jan 2027', 'OK', 'green'],
  ['VDR (Voyage Data Recorder)', 'Furuno VR-3000S', 'VR3000-889', '2018', 'Apr 2025', 'Apr 2026', 'Due Soon', 'gold'],
  ['EPIRB (406 MHz)', 'McMurdo Smartfind E8', 'SMF-E8-2819', '2021', 'Jun 2024', 'Jun 2025', 'Overdue', 'red']
];

const PORT_CALLS_INITIAL = [
  {
    id: 'pc-1',
    port: 'Jebel Ali',
    country: '🇦🇪 UAE',
    arrival: 'Apr 17, 2026 (ETA)',
    departure: 'Apr 19, 2026 (ETD)',
    purpose: 'Discharge + Crew Change',
    agent: 'GAC Shipping UAE',
    crewChange: '3 crew',
    crewTone: 'gold',
    psc: 'None Sched.',
    pscTone: 'gray'
  },
  {
    id: 'pc-2',
    port: 'Rotterdam',
    country: '🇳🇱 Netherlands',
    arrival: 'Mar 28, 2026',
    departure: 'Apr 1, 2026',
    purpose: 'Load',
    agent: 'Transmar BV',
    crewChange: 'None',
    crewTone: 'gray',
    psc: 'Passed (0)',
    pscTone: 'green'
  },
  {
    id: 'pc-3',
    port: 'Port Hedland',
    country: '🇦🇺 Australia',
    arrival: 'Feb 10, 2026',
    departure: 'Feb 14, 2026',
    purpose: 'Load (Iron Ore)',
    agent: 'Svitzer Australia',
    crewChange: 'None',
    crewTone: 'gray',
    psc: 'Not Inspected',
    pscTone: 'gray'
  }
];

const DOC_CATEGORY_OPTIONS = [
  'Technical',
  'Safety',
  'ISM / SMS',
  'Certificates',
  'Manuals',
  'Plans & Drawings',
  'Voyage / Charter',
  'Cargo / Stowage',
  'Correspondence',
  'Crew / HR',
  'Other'
];

/** Standard cruise / passenger / merchant maritime certificates — multi-select in Add Certificate modal */
const CRUISE_MARITIME_CERTIFICATE_GROUPS = [
  {
    label: 'SOLAS — Safety & construction',
    items: [
      'Passenger Ship Safety Certificate',
      'Cargo Ship Safety Construction Certificate',
      'Cargo Ship Safety Equipment Certificate',
      'Cargo Ship Safety Radio Certificate',
      'International Load Line Certificate',
      'International Tonnage Certificate (1969)',
      'Minimum Safe Manning Document',
      'Record of Approved Cargo Ship Safety Equipment',
      'Exemption Certificate (SOLAS)'
    ]
  },
  {
    label: 'ISM / ISPS / SMS',
    items: [
      'Document of Compliance (DOC) — Company',
      'Safety Management Certificate (SMC)',
      'International Ship Security Certificate (ISPS)',
      'Continuous Synopsis Record (CSR)',
      'Ship Security Plan approval (reference)'
    ]
  },
  {
    label: 'MARPOL — Environment',
    items: [
      'IOPP — International Oil Pollution Prevention',
      'IAPP — International Air Pollution Prevention',
      'IEEC — International Energy Efficiency Certificate',
      'SEEMP / EEXI / CII documentation (as applicable)',
      'Garbage Management Plan / Annex V compliance',
      'Sewage — MARPOL Annex IV',
      'Ballast Water Management Certificate',
      'Anti-fouling System Certificate (AFS)'
    ]
  },
  {
    label: 'MLC 2006 — Labour',
    items: [
      'Maritime Labour Certificate (MLC)',
      'Declaration of Maritime Labour Compliance (DMLC) Part I & II',
      'On-board complaint procedures (MLC)'
    ]
  },
  {
    label: 'Passenger / cruise operations',
    items: [
      'Passenger Ship Safety Certificate (full)',
      'Stability / damage control booklet (approval)',
      'Mustermaster / passenger count procedures (flag)',
      'Cruise line / operator safety management endorsement',
      'Hotel & catering safety (ISM linkage)',
      'Public health / sanitation (USPH / EU SHIPSAN where applicable)',
      'Medical care — doctor / medical guide compliance'
    ]
  },
  {
    label: 'Navigation, radio & colregs',
    items: [
      'GMDSS — Radio installation certificate',
      'LRIT conformance test certificate',
      'AIS / VDR annual performance test',
      'ENC / ECDIS carriage compliance'
    ]
  },
  {
    label: 'Class & statutory (typical)',
    items: [
      'Class Certificate — Hull & Machinery',
      'Cargo Ship Safety Construction (class)',
      'Cargo Ship Safety Equipment (class)',
      'Cargo Ship Safety Radio (class)',
      'Cargo Ship Safety (combined, if issued)',
      'Dry-dock / bottom survey endorsement',
      'Tail shaft survey / boiler survey (as applicable)'
    ]
  },
  {
    label: 'Other common',
    items: [
      'International Sewage Pollution Prevention',
      'Ship Sanitation Control Exemption / Certificate',
      'Civil liability — Bunkers (BCLC)',
      'Wreck removal convention certificate (if applicable)',
      'Polar Ship Certificate (if operating in polar waters)'
    ]
  }
];

function formatFileSize(bytes) {
  if (bytes == null || Number.isNaN(bytes)) return '—';
  if (bytes === 0) return '0 B';
  const u = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < u.length - 1) {
    n /= 1024;
    i += 1;
  }
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${u[i]}`;
}

function todayInputDate() {
  return new Date().toISOString().slice(0, 10);
}

function formatDisplayDate(isoYmd) {
  if (!isoYmd) return '—';
  try {
    const d = new Date(isoYmd + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return isoYmd;
  }
}

/** Certificate row: legacy 8-tuple or 9-tuple with optional attachment metadata */
function normalizeCertificateRow(r) {
  if (Array.isArray(r) && r.length >= 8) {
    return {
      name: r[0],
      certNo: r[1],
      authority: r[2],
      issue: r[3],
      expiry: r[4],
      daysLeft: r[5],
      status: r[6],
      tone: r[7],
      attachments: Array.isArray(r[8]) ? r[8] : []
    };
  }
  if (r && typeof r === 'object' && !Array.isArray(r)) {
    return {
      name: r.name ?? '',
      certNo: r.certNo ?? '—',
      authority: r.authority ?? '—',
      issue: r.issue ?? '—',
      expiry: r.expiry ?? '—',
      daysLeft: r.daysLeft ?? '—',
      status: r.status ?? '—',
      tone: r.tone ?? 'green',
      attachments: Array.isArray(r.attachments) ? r.attachments : []
    };
  }
  return {
    name: '',
    certNo: '—',
    authority: '—',
    issue: '—',
    expiry: '—',
    daysLeft: '—',
    status: '—',
    tone: 'gray',
    attachments: []
  };
}

const UPLOAD_DOC_INITIAL = () => ({
  docName: '',
  category: 'Technical',
  version: '',
  uploadedBy: '',
  date: todayInputDate(),
  file: null,
  sizeLabel: '—'
});

const EQUIP_FORM_INITIAL = () => ({
  name: '',
  makeModel: '',
  serial: '',
  installed: '',
  lastService: '',
  nextService: '',
  status: 'OK'
});

const PORT_FORM_INITIAL = () => ({
  port: '',
  country: '',
  arrival: '',
  departure: '',
  purpose: '',
  agent: '',
  crewChange: '',
  psc: ''
});

const CERT_ADD_INITIAL = () => ({
  selectedNames: [],
  nameOther: '',
  pickerFilter: '',
  certNo: '',
  authority: '',
  issueDate: '',
  expiryDate: ''
});

const VesselParticularsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vpTab, setVpTab] = useState(0);
  const [modal, setModal] = useState(null);
  const [vpForm, setVpForm] = useState(() => ({ ...VP_DEFAULT }));
  const [documents, setDocuments] = useState(() =>
    DOC_ROWS.map((r, i) => ({
      id: `doc-${i}`,
      name: r[0],
      category: r[1],
      version: r[2],
      uploadedBy: r[3],
      date: r[4],
      size: r[5]
    }))
  );
  const [certificates, setCertificates] = useState(() => CERT_ROWS.map((r) => [...r]));
  const [uploadForm, setUploadForm] = useState(() => UPLOAD_DOC_INITIAL());
  const [certAddForm, setCertAddForm] = useState(() => CERT_ADD_INITIAL());
  const [certUploadFiles, setCertUploadFiles] = useState([]);
  const [certSubmitting, setCertSubmitting] = useState(false);
  const certFilesInputRef = useRef(null);
  const [equipmentRows, setEquipmentRows] = useState(() => EQUIPMENT_ROWS_INITIAL.map((r) => [...r]));
  const [portCalls, setPortCalls] = useState(() => PORT_CALLS_INITIAL.map((p) => ({ ...p })));
  const [equipForm, setEquipForm] = useState(() => EQUIP_FORM_INITIAL());
  const [portForm, setPortForm] = useState(() => PORT_FORM_INITIAL());
  const fileInputRef = useRef(null);
  const [savingParticulars, setSavingParticulars] = useState(false);

  const vName = vpForm.vesselName || user?.vessel?.name || 'MV Atlantic Pioneer';
  const imo = vpForm.imoNumber || user?.vessel?.imoNumber || '9234567';

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/vessel/particulars');
        if (cancelled || !data) return;
        if (data.particulars && typeof data.particulars === 'object') {
          setVpForm((prev) => ({
            ...prev,
            ...data.particulars,
            certSearch: prev.certSearch,
            certStatusFilter: prev.certStatusFilter,
            docSearch: prev.docSearch,
            docCategory: prev.docCategory
          }));
        }
        if (Array.isArray(data.documents)) setDocuments(data.documents);
        if (Array.isArray(data.certificates)) setCertificates(data.certificates);
        if (Array.isArray(data.equipment)) setEquipmentRows(data.equipment);
        if (Array.isArray(data.portCalls)) setPortCalls(data.portCalls);
      } catch {
        /* offline or non-vessel token — keep local demo seed */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setVpForm((p) => ({
      ...p,
      vesselName: user?.vessel?.name || p.vesselName || 'MV Atlantic Pioneer',
      imoNumber: user?.vessel?.imoNumber || p.imoNumber || '9234567'
    }));
  }, [user?.vessel?.name, user?.vessel?.imoNumber]);

  const setVpf = (key, value) => setVpForm((prev) => ({ ...prev, [key]: value }));

  const filteredCertRows = useMemo(() => {
    const q = vpForm.certSearch.trim().toLowerCase();
    let rows = certificates;
    if (q) {
      rows = rows.filter((r) => {
        const c = normalizeCertificateRow(r);
        return c.name.toLowerCase().includes(q) || String(c.certNo).toLowerCase().includes(q);
      });
    }
    const f = vpForm.certStatusFilter;
    if (f === 'Valid') rows = rows.filter((r) => normalizeCertificateRow(r).status === 'Valid');
    else if (f === 'Expired') rows = rows.filter((r) => normalizeCertificateRow(r).status === 'Expired');
    else if (f === 'Expiring ≤90d') {
      rows = rows.filter((r) => {
        const c = normalizeCertificateRow(r);
        return c.status === 'Valid' && (c.name.includes('Sanitation') || c.name.includes('VDR'));
      });
    }
    return rows;
  }, [certificates, vpForm.certSearch, vpForm.certStatusFilter]);

  const filteredDocRows = useMemo(() => {
    const q = vpForm.docSearch.trim().toLowerCase();
    let rows = documents;
    if (q) rows = rows.filter((r) => r.name.toLowerCase().includes(q));
    const c = vpForm.docCategory;
    if (c && c !== 'All Categories') rows = rows.filter((r) => r.category === c);
    return rows;
  }, [documents, vpForm.docSearch, vpForm.docCategory]);

  const openUploadModal = useCallback(() => {
    setUploadForm({
      ...UPLOAD_DOC_INITIAL(),
      uploadedBy: user?.fullName || user?.name || ''
    });
    setModal('upload');
  }, [user?.fullName, user?.name]);

  const onUploadFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) {
      setUploadForm((p) => ({ ...p, file: null, sizeLabel: '—' }));
      return;
    }
    setUploadForm((p) => ({ ...p, file: f, sizeLabel: formatFileSize(f.size) }));
  };

  const handleDocumentUpload = async (e) => {
    e.preventDefault();
    if (!uploadForm.docName.trim()) {
      toast.error('Enter document name (e.g. SOPEP, Loading Manual)');
      return;
    }
    if (!uploadForm.file) {
      toast.error('Choose a file to upload');
      return;
    }
    const uploader = uploadForm.uploadedBy.trim() || user?.fullName || user?.name || 'Master';
    const fd = new FormData();
    fd.append('file', uploadForm.file);
    fd.append('docName', uploadForm.docName.trim());
    fd.append('category', uploadForm.category);
    fd.append('version', uploadForm.version.trim() || 'v1.0');
    fd.append('uploadedBy', uploader);
    fd.append('date', uploadForm.date || '');
    try {
      const { data } = await api.post('/vessel/particulars/documents', fd);
      if (Array.isArray(data.documents)) setDocuments(data.documents);
      toast.success(`Document uploaded: ${uploadForm.docName.trim()}`);
      setModal(null);
      setUploadForm(UPLOAD_DOC_INITIAL());
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Upload failed');
    }
  };

  const persistPortalSnapshot = async (particularsOverride) => {
    await api.put('/vessel/particulars', {
      particulars: particularsOverride ?? vpForm,
      documents,
      certificates,
      equipment: equipmentRows,
      portCalls
    });
  };

  const handleSaveAllToServer = async () => {
    setSavingParticulars(true);
    try {
      await persistPortalSnapshot();
      toast.success('All particulars saved');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Save failed');
    } finally {
      setSavingParticulars(false);
    }
  };

  const handleSaveParticularsEdit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/vessel/particulars', { particulars: vpForm });
      toast.success('Vessel particulars saved');
      setModal(null);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Save failed');
    }
  };

  const openEquipModal = useCallback(() => {
    setEquipForm(EQUIP_FORM_INITIAL());
    setModal('equip');
  }, []);

  const openPortModal = useCallback(() => {
    setPortForm(PORT_FORM_INITIAL());
    setModal('port');
  }, []);

  const openCertModal = useCallback(() => {
    setCertAddForm(CERT_ADD_INITIAL());
    setCertUploadFiles([]);
    setModal('cert');
  }, []);

  const onCertFilesPick = (e) => {
    const picked = Array.from(e.target.files || []);
    if (picked.length) {
      setCertUploadFiles((prev) => [...prev, ...picked]);
    }
    e.target.value = '';
  };

  const removeCertUploadFile = (index) => {
    setCertUploadFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleCertPickerName = useCallback((name) => {
    setCertAddForm((p) => ({
      ...p,
      selectedNames: p.selectedNames.includes(name) ? p.selectedNames.filter((x) => x !== name) : [...p.selectedNames, name]
    }));
  }, []);

  const filteredCertGroups = useMemo(() => {
    const q = certAddForm.pickerFilter.trim().toLowerCase();
    if (!q) return CRUISE_MARITIME_CERTIFICATE_GROUPS;
    return CRUISE_MARITIME_CERTIFICATE_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((it) => it.toLowerCase().includes(q))
    })).filter((g) => g.items.length > 0);
  }, [certAddForm.pickerFilter]);

  const handleAddEquipment = async (e) => {
    e.preventDefault();
    if (!equipForm.name.trim()) {
      toast.error('Enter equipment name (e.g. ECDIS, EPIRB)');
      return;
    }
    const toneMap = { OK: 'green', 'Due Soon': 'gold', Overdue: 'red', 'Out of Service': 'red' };
    const tone = toneMap[equipForm.status] || 'gray';
    const row = [
      equipForm.name.trim(),
      equipForm.makeModel.trim() || '—',
      equipForm.serial.trim() || '—',
      equipForm.installed.trim() || '—',
      equipForm.lastService.trim() || '—',
      equipForm.nextService.trim() || '—',
      equipForm.status,
      tone
    ];
    const nextEq = [...equipmentRows, row];
    setEquipmentRows(nextEq);
    setModal(null);
    setEquipForm(EQUIP_FORM_INITIAL());
    try {
      await api.put('/vessel/particulars', {
        particulars: vpForm,
        documents,
        certificates,
        equipment: nextEq,
        portCalls
      });
      toast.success('Equipment added');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Saved locally; sync failed');
    }
  };

  const handleAddPortCall = async (e) => {
    e.preventDefault();
    if (!portForm.port.trim()) {
      toast.error('Enter port name');
      return;
    }
    const cc = portForm.crewChange.trim();
    const crewTone = !cc || /^none$/i.test(cc) ? 'gray' : 'gold';
    const psc = portForm.psc.trim() || '—';
    let pscTone = 'gray';
    if (/pass|approved|0 def/i.test(psc)) pscTone = 'green';
    else if (/overdue|detain|fail/i.test(psc)) pscTone = 'red';
    const newRow = {
      id: `pc-${Date.now()}`,
      port: portForm.port.trim(),
      country: portForm.country.trim() || '—',
      arrival: portForm.arrival.trim() || '—',
      departure: portForm.departure.trim() || '—',
      purpose: portForm.purpose.trim() || '—',
      agent: portForm.agent.trim() || '—',
      crewChange: cc || 'None',
      crewTone,
      psc,
      pscTone
    };
    const nextPorts = [...portCalls, newRow];
    setPortCalls(nextPorts);
    setModal(null);
    setPortForm(PORT_FORM_INITIAL());
    try {
      await api.put('/vessel/particulars', {
        particulars: vpForm,
        documents,
        certificates,
        equipment: equipmentRows,
        portCalls: nextPorts
      });
      toast.success('Port call added');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Saved locally; sync failed');
    }
  };

  const handleAddCertificate = async (e) => {
    e.preventDefault();
    const other = certAddForm.nameOther.trim();
    const names = [...certAddForm.selectedNames, ...(other ? [other] : [])];
    if (names.length === 0) {
      toast.error('Select one or more certificates from the list, or enter a name under Other');
      return;
    }
    const base = [
      certAddForm.certNo.trim() || '—',
      certAddForm.authority.trim() || '—',
      certAddForm.issueDate ? formatDisplayDate(certAddForm.issueDate) : '—',
      certAddForm.expiryDate ? formatDisplayDate(certAddForm.expiryDate) : '—',
      '—',
      'Valid',
      'green'
    ];
    setCertSubmitting(true);
    let attachmentMeta = [];
    try {
      if (certUploadFiles.length > 0) {
        const fd = new FormData();
        certUploadFiles.forEach((f) => fd.append('files', f));
        const { data } = await api.post('/vessel/particulars/certificate-files', fd);
        attachmentMeta = (data.files || []).map((f) => ({
          fileName: f.originalName || f.fileName,
          fileUrl: f.fileUrl,
          mimeType: f.mimeType
        }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Certificate file upload failed');
      setCertSubmitting(false);
      return;
    }
    const newRows = names.map((nm) => {
      const row = [nm, ...base];
      if (attachmentMeta.length) row.push(attachmentMeta);
      return row;
    });
    const nextCerts = [...certificates, ...newRows];
    setCertificates(nextCerts);
    setModal(null);
    setCertAddForm(CERT_ADD_INITIAL());
    setCertUploadFiles([]);
    try {
      await api.put('/vessel/particulars', {
        particulars: vpForm,
        documents,
        certificates: nextCerts,
        equipment: equipmentRows,
        portCalls
      });
      toast.success(names.length > 1 ? `${names.length} certificates added` : 'Certificate added to list');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Saved locally; sync failed');
    } finally {
      setCertSubmitting(false);
    }
  };

  const closeModal = () => setModal(null);

  return (
    <div className="vfp-root bg-slate-50 min-h-full">
      <div className="vfp-screen">
        <div className="vfp-sh">
          <div>
            <h2>
              {vpForm.vesselName || vName} — Vessel Particulars
            </h2>
            <div className="vfp-sub">
              {vpForm.vesselType} · IMO {vpForm.imoNumber || imo} · {vpForm.flagState}
            </div>
          </div>
          <div className="vfp-sh-actions">
            <button type="button" className="vfp-tbtn" onClick={() => navigate('/vessel/dashboard/crew-list')}>
              <Users className="vfp-icon" /> Crew List
            </button>
            <button type="button" className="vfp-tbtn" onClick={() => navigate('/vessel/dashboard/timesheet')}>
              <CalendarDays className="vfp-icon" /> Planner
            </button>
            <button
              type="button"
              className="vfp-tbtn"
              disabled={savingParticulars}
              onClick={handleSaveAllToServer}
              title="Save all particulars (forms, lists, documents index) to server"
            >
              {savingParticulars ? 'Saving…' : 'Save'}
            </button>
            <button type="button" className="vfp-tbtn pri" onClick={() => setModal('edit')}>
              <Pencil className="vfp-icon" /> Edit
            </button>
          </div>
        </div>

        <div className="vfp-tabs" style={{ flexWrap: 'wrap' }}>
          {[
            'General',
            'Dimensions & Tech',
            'Certificates',
            'Equipment',
            'Documents',
            'Port Calls',
            'Inspection History'
          ].map((t, i) => (
            <button key={t} type="button" className={`vfp-tb${vpTab === i ? ' active' : ''}`} onClick={() => setVpTab(i)}>
              {t}
            </button>
          ))}
        </div>

        {vpTab === 0 && (
          <div className="vfp-row" style={{ flexWrap: 'wrap' }}>
            <div className="vfp-c2">
              <div className="vfp-card" style={{ marginBottom: 14 }}>
                <div className="vfp-ch">
                  <h3>Vessel Identification</h3>
                  <button type="button" className="vfp-tbtn pri" style={{ fontSize: 10 }} onClick={() => setModal('edit')}>
                    <Pencil className="vfp-icon" /> Edit
                  </button>
                </div>
                <div className="vfp-fg">
                  <div className="vfp-fgroup">
                    <label>Vessel Name</label>
                    <input
                      className="vfp-fc"
                      value={vpForm.vesselName}
                      onChange={(e) => setVpf('vesselName', e.target.value)}
                      placeholder="As per registry & AIS"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label>IMO Number</label>
                    <input
                      className="vfp-fc"
                      inputMode="numeric"
                      maxLength={11}
                      value={vpForm.imoNumber}
                      onChange={(e) => setVpf('imoNumber', e.target.value.replace(/\D/g, '').slice(0, 7))}
                      placeholder="7 digits"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label>MMSI Number</label>
                    <input
                      className="vfp-fc"
                      inputMode="numeric"
                      value={vpForm.mmsi}
                      onChange={(e) => setVpf('mmsi', e.target.value.replace(/\D/g, '').slice(0, 9))}
                      placeholder="9 digits (GMDSS)"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Call Sign</label>
                    <input
                      className="vfp-fc"
                      value={vpForm.callSign}
                      onChange={(e) => setVpf('callSign', e.target.value.toUpperCase())}
                      placeholder="ITU call sign"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Flag State</label>
                    <select className="vfp-fc" value={vpForm.flagState} onChange={(e) => setVpf('flagState', e.target.value)}>
                      <option>Panama</option>
                      <option>Marshall Islands</option>
                      <option>Bahamas</option>
                      <option>Cyprus</option>
                      <option>Liberia</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Port of Registry</label>
                    <input className="vfp-fc" value={vpForm.portOfRegistry} onChange={(e) => setVpf('portOfRegistry', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Vessel Type</label>
                    <select className="vfp-fc" value={vpForm.vesselType} onChange={(e) => setVpf('vesselType', e.target.value)}>
                      <option>Bulk Carrier</option>
                      <option>Container</option>
                      <option>Tanker (VLCC)</option>
                      <option>RORO</option>
                      <option>Chemical Tanker</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Class Society</label>
                    <select className="vfp-fc" value={vpForm.classSociety} onChange={(e) => setVpf('classSociety', e.target.value)}>
                      <option>Lloyd&apos;s Register</option>
                      <option>DNV</option>
                      <option>Bureau Veritas</option>
                      <option>ABS</option>
                      <option>Class NK</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Year Built</label>
                    <input type="number" className="vfp-fc" value={vpForm.yearBuilt} onChange={(e) => setVpf('yearBuilt', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Place Built (Shipyard)</label>
                    <input className="vfp-fc" value={vpForm.placeBuilt} onChange={(e) => setVpf('placeBuilt', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Registered Owner</label>
                    <input className="vfp-fc" value={vpForm.registeredOwner} onChange={(e) => setVpf('registeredOwner', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Technical Manager</label>
                    <input className="vfp-fc" value={vpForm.technicalManager} onChange={(e) => setVpf('technicalManager', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="vfp-card">
                <div className="vfp-ch">
                  <h3>Manning Scale Summary</h3>
                </div>
                <div className="vfp-tw">
                  <table>
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Required</th>
                        <th>Current</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Master', '1', '1', 'OK', 'green'],
                        ['Deck Officers', '3', '3', 'OK', 'green'],
                        ['Chief Engineer', '1', '1', 'OK', 'green'],
                        ['Engine Officers', '3', '3', 'OK', 'green'],
                        ['AB Seaman', '4', '3', 'Short 1', 'red'],
                        ['Ratings (Other)', '8', '8', 'OK', 'green']
                      ].map(([a, b, c, d, tone]) => (
                        <tr key={a}>
                          <td>{a}</td>
                          <td>{b}</td>
                          <td>{c}</td>
                          <td>
                            <span className={`vfp-b vfp-b-${tone}`}>{d}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="vfp-c2">
              <div className="vfp-card" style={{ marginBottom: 14 }}>
                <div className="vfp-ch">
                  <h3>Live Vessel Status</h3>
                </div>
                <div className="vfp-fg" style={{ padding: 14 }}>
                  <div className="vfp-fgroup">
                    <label>Current Status</label>
                    <input className="vfp-fc" value={vpForm.liveStatus} onChange={(e) => setVpf('liveStatus', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Position (AIS)</label>
                    <input className="vfp-fc" value={vpForm.positionAis} onChange={(e) => setVpf('positionAis', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Speed Over Ground</label>
                    <input className="vfp-fc" value={vpForm.sog} onChange={(e) => setVpf('sog', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Course / Heading</label>
                    <input className="vfp-fc" value={vpForm.courseHeading} onChange={(e) => setVpf('courseHeading', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Draft F/A</label>
                    <input className="vfp-fc" value={vpForm.draftFa} onChange={(e) => setVpf('draftFa', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Next Port</label>
                    <input className="vfp-fc" value={vpForm.nextPort} onChange={(e) => setVpf('nextPort', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>ETA Next Port</label>
                    <input className="vfp-fc" value={vpForm.etaNextPort} onChange={(e) => setVpf('etaNextPort', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Port Agent</label>
                    <input className="vfp-fc" value={vpForm.portAgent} onChange={(e) => setVpf('portAgent', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Last PSC Inspection</label>
                    <input className="vfp-fc" value={vpForm.lastPsc} onChange={(e) => setVpf('lastPsc', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>CII Rating (2026)</label>
                    <input className="vfp-fc" value={vpForm.ciiRating} onChange={(e) => setVpf('ciiRating', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="vfp-card">
                <div className="vfp-ch">
                  <h3>Compliance Scores</h3>
                </div>
                <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    ['STCW Compliance', 'stcwPct', 'o'],
                    ['MLC 2006', 'mlcPct', 'r'],
                    ['Certificates Valid', 'certValidPct', 'o'],
                    ['Rest Hours', 'restPct', 'r'],
                    ['Overall Compliance', 'overallPct', 'o']
                  ].map(([label, key, bar]) => {
                    const n = Math.min(100, Math.max(0, parseInt(vpForm[key], 10) || 0));
                    return (
                      <div key={label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4, gap: 8 }}>
                          <span>{label}</span>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            className="vfp-fc"
                            style={{ width: 72, padding: '4px 8px', fontSize: 11 }}
                            value={vpForm[key]}
                            onChange={(e) => setVpf(key, e.target.value)}
                          />
                        </div>
                        <div className="vfp-pb">
                          <div className={`vfp-pf ${bar}`} style={{ width: `${n}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {vpTab === 1 && (
          <div className="vfp-row" style={{ flexWrap: 'wrap' }}>
            <div className="vfp-c2">
              <div className="vfp-card">
                <div className="vfp-ch">
                  <h3>Dimensions</h3>
                  <button type="button" className="vfp-tbtn pri" style={{ fontSize: 10 }} onClick={() => setModal('edit')}>
                    <Pencil className="vfp-icon" /> Edit
                  </button>
                </div>
                <div className="vfp-fg">
                  {[
                    ['Length Overall (LOA)', 'loa'],
                    ['Breadth (Beam)', 'beam'],
                    ['Depth', 'depth'],
                    ['Draft (Summer Loaded)', 'draftSummer'],
                    ['DWT (Summer)', 'dwtSummer'],
                    ['Gross Tonnage (GT)', 'grossTonnage'],
                    ['Net Tonnage (NT)', 'netTonnage'],
                    ['Cargo Capacity', 'cargoCapacity']
                  ].map(([l, k]) => (
                    <div key={k} className="vfp-fgroup">
                      <label>{l}</label>
                      <input className="vfp-fc" value={vpForm[k]} onChange={(e) => setVpf(k, e.target.value)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="vfp-c2">
              <div className="vfp-card">
                <div className="vfp-ch">
                  <h3>Propulsion & Machinery</h3>
                </div>
                <div className="vfp-fg">
                  <div className="vfp-fgroup">
                    <label>Main Engine Type</label>
                    <input className="vfp-fc" value={vpForm.mainEngine} onChange={(e) => setVpf('mainEngine', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>MCR Power (kW)</label>
                    <input className="vfp-fc" value={vpForm.mcrPower} onChange={(e) => setVpf('mcrPower', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Service Speed</label>
                    <input className="vfp-fc" value={vpForm.serviceSpeed} onChange={(e) => setVpf('serviceSpeed', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Fuel Type (Main)</label>
                    <select className="vfp-fc" value={vpForm.fuelType} onChange={(e) => setVpf('fuelType', e.target.value)}>
                      <option value="vlsfo">VLSFO (0.5%S)</option>
                      <option value="hfo">HFO</option>
                      <option value="mgo">MGO</option>
                      <option value="lng">LNG</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Daily Fuel Consumption</label>
                    <input className="vfp-fc" value={vpForm.dailyFuel} onChange={(e) => setVpf('dailyFuel', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Auxiliary Engines</label>
                    <input className="vfp-fc" value={vpForm.auxEngines} onChange={(e) => setVpf('auxEngines', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Scrubber Fitted</label>
                    <select className="vfp-fc" value={vpForm.scrubber} onChange={(e) => setVpf('scrubber', e.target.value)}>
                      <option value="no">No</option>
                      <option value="open">Yes — Open Loop</option>
                      <option value="closed">Yes — Closed Loop</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>ETA / EEDI</label>
                    <input className="vfp-fc" value={vpForm.eediNote} onChange={(e) => setVpf('eediNote', e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {vpTab === 2 && (
          <>
            <div className="vfp-fbar">
              <div className="vfp-sb2">
                <Search className="vfp-icon text-slate-400" />
                <input
                  placeholder="Search vessel certificates..."
                  value={vpForm.certSearch}
                  onChange={(e) => setVpf('certSearch', e.target.value)}
                />
              </div>
              <select className="vfp-fsel" value={vpForm.certStatusFilter} onChange={(e) => setVpf('certStatusFilter', e.target.value)}>
                <option>All Status</option>
                <option>Valid</option>
                <option>Expiring ≤90d</option>
                <option>Expired</option>
              </select>
              <button type="button" className="vfp-tbtn pri" onClick={openCertModal}>
                <Plus className="vfp-icon" /> Add Certificate
              </button>
            </div>
            <div className="vfp-card">
              <div className="vfp-tw">
                <table>
                  <thead>
                    <tr>
                      <th>Certificate</th>
                      <th>Cert No.</th>
                      <th>Issuing Authority</th>
                      <th>Issue Date</th>
                      <th>Expiry</th>
                      <th>Days Left</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCertRows.map((r, ri) => {
                      const c = normalizeCertificateRow(r);
                      return (
                        <tr key={`${c.name}-${c.certNo}-${ri}`}>
                          <td>{c.name}</td>
                          <td>{c.certNo}</td>
                          <td>{c.authority}</td>
                          <td>{c.issue}</td>
                          <td>{c.expiry}</td>
                          <td style={c.tone === 'red' ? { color: 'var(--vfp-danger)' } : undefined}>{c.daysLeft}</td>
                          <td>
                            <span className={`vfp-b vfp-b-${c.tone === 'red' ? 'red' : 'green'}`}>{c.status}</span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                              {c.attachments.length > 0 && (
                                <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 4 }}>
                                  {c.attachments.map((a, ai) => (
                                    <a
                                      key={`${a.fileUrl}-${ai}`}
                                      href={a.fileUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="vfp-tbtn"
                                      style={{ fontSize: 9, padding: '2px 6px', textDecoration: 'none' }}
                                      title={a.fileName || 'Open file'}
                                    >
                                      <Paperclip className="vfp-icon" style={{ width: 12, height: 12 }} /> {ai + 1}
                                    </a>
                                  ))}
                                </span>
                              )}
                              <button type="button" className={`vfp-tbtn${c.tone === 'red' ? ' danger' : ''}`} style={{ fontSize: 10 }}>
                                {c.tone === 'red' ? 'Renew Urgent' : 'View'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {vpTab === 3 && (
          <div className="vfp-card">
            <div className="vfp-ch">
              <h3>Navigation & Safety Equipment</h3>
              <button type="button" className="vfp-tbtn pri" onClick={openEquipModal}>
                <Plus className="vfp-icon" /> Add Equipment
              </button>
            </div>
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Equipment</th>
                    <th>Make / Model</th>
                    <th>Serial No.</th>
                    <th>Installed</th>
                    <th>Last Service</th>
                    <th>Next Service</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {equipmentRows.map((r, idx) => (
                    <tr key={`${r[0]}-${r[2]}-${idx}`}>
                      <td>{r[0]}</td>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                      <td>{r[3]}</td>
                      <td>{r[4]}</td>
                      <td style={r[7] === 'gold' ? { color: 'var(--vfp-gold)' } : undefined}>{r[5]}</td>
                      <td>
                        <span
                          className={`vfp-b vfp-b-${
                            r[7] === 'red' ? 'red' : r[7] === 'gold' ? 'gold' : r[7] === 'gray' ? 'gray' : 'green'
                          }`}
                        >
                          {r[6]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {vpTab === 4 && (
          <>
            <div className="vfp-fbar">
              <div className="vfp-sb2">
                <Search className="vfp-icon text-slate-400" />
                <input
                  placeholder="Search documents..."
                  value={vpForm.docSearch}
                  onChange={(e) => setVpf('docSearch', e.target.value)}
                />
              </div>
              <select className="vfp-fsel" value={vpForm.docCategory} onChange={(e) => setVpf('docCategory', e.target.value)}>
                <option>All Categories</option>
                {DOC_CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <button type="button" className="vfp-tbtn pri" onClick={openUploadModal}>
                <Upload className="vfp-icon" /> Upload document
              </button>
            </div>
            <div className="vfp-card">
              <div className="vfp-tw">
                <table>
                  <thead>
                    <tr>
                      <th>Document Name</th>
                      <th>Category</th>
                      <th>Version</th>
                      <th>Uploaded By</th>
                      <th>Date</th>
                      <th>Size</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocRows.map((r) => (
                      <tr key={r.id}>
                        <td>
                          <strong>{r.name}</strong>
                        </td>
                        <td>{r.category}</td>
                        <td>{r.version}</td>
                        <td>{r.uploadedBy}</td>
                        <td>{r.date}</td>
                        <td style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>{r.size}</td>
                        <td>
                          {r.fileUrl ? (
                            <a
                              href={r.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="vfp-tbtn"
                              style={{ fontSize: 10, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
                              title="Open / download file"
                            >
                              <Download className="vfp-icon" />
                            </a>
                          ) : (
                            <button type="button" className="vfp-tbtn" style={{ fontSize: 10 }} title="No file URL (demo row)">
                              <Download className="vfp-icon" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {vpTab === 5 && (
          <div className="vfp-card">
            <div className="vfp-ch">
              <h3>Port Call History & Schedule</h3>
              <button type="button" className="vfp-tbtn pri" onClick={openPortModal}>
                <Plus className="vfp-icon" /> Add Port Call
              </button>
            </div>
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Port</th>
                    <th>Country</th>
                    <th>Arrival</th>
                    <th>Departure</th>
                    <th>Purpose</th>
                    <th>Port Agent</th>
                    <th>Crew Change</th>
                    <th>PSC</th>
                  </tr>
                </thead>
                <tbody>
                  {portCalls.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.port}</strong>
                      </td>
                      <td>{p.country}</td>
                      <td>{p.arrival}</td>
                      <td>{p.departure}</td>
                      <td>{p.purpose}</td>
                      <td>{p.agent}</td>
                      <td>
                        <span className={`vfp-b vfp-b-${p.crewTone}`}>{p.crewChange}</span>
                      </td>
                      <td>
                        <span className={`vfp-b vfp-b-${p.pscTone}`}>{p.psc}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {vpTab === 6 && (
          <div className="vfp-card">
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Port</th>
                    <th>Date</th>
                    <th>Authority/Body</th>
                    <th>Result</th>
                    <th>Deficiencies</th>
                    <th>Detentions</th>
                    <th>Report</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="vfp-b vfp-b-purple">PSC</span>
                    </td>
                    <td>Rotterdam, NL</td>
                    <td>Feb 14, 2026</td>
                    <td>Paris MOU</td>
                    <td>
                      <span className="vfp-b vfp-b-green">Passed</span>
                    </td>
                    <td>0</td>
                    <td>0</td>
                    <td>
                      <button type="button" className="vfp-tbtn" style={{ fontSize: 10 }}>
                        PDF
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="vfp-b vfp-b-teal">Vetting</span>
                    </td>
                    <td>Ras Tanura, KSA</td>
                    <td>Nov 12, 2025</td>
                    <td>Saudi Aramco</td>
                    <td>
                      <span className="vfp-b vfp-b-green">Approved</span>
                    </td>
                    <td>2</td>
                    <td>0</td>
                    <td>
                      <button type="button" className="vfp-tbtn" style={{ fontSize: 10 }}>
                        PDF
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="vfp-b vfp-b-purple">PSC</span>
                    </td>
                    <td>Yokohama, JP</td>
                    <td>Jul 8, 2025</td>
                    <td>Tokyo MOU</td>
                    <td>
                      <span className="vfp-b vfp-b-green">Passed</span>
                    </td>
                    <td>1</td>
                    <td>0</td>
                    <td>
                      <button type="button" className="vfp-tbtn" style={{ fontSize: 10 }}>
                        PDF
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {modal === 'upload' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={closeModal}>
          <div className="vfp-modal vfp-modal-doc-upload" role="dialog" aria-labelledby="upload-doc-title" onClick={(e) => e.stopPropagation()}>
            <div className="vfp-modal-doc-head">
              <h4 id="upload-doc-title">Upload vessel document</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={closeModal} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleDocumentUpload}>
              <div className="vfp-modal-doc-body">
                <p className="vfp-modal-doc-hint">
                  Shipboard manuals, plans, certificates copy, SOPEP, cargo docs — size is taken from the selected file.
                </p>
                <div className="vfp-add-vessel-grid">
                  <div className="vfp-fgroup">
                    <label htmlFor="ud-name">Document name *</label>
                    <input
                      id="ud-name"
                      className="vfp-fc"
                      value={uploadForm.docName}
                      onChange={(e) => setUploadForm((p) => ({ ...p, docName: e.target.value }))}
                      placeholder="e.g. SOPEP, Loading manual, Stability book"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ud-cat">Category *</label>
                    <select
                      id="ud-cat"
                      className="vfp-fc"
                      value={uploadForm.category}
                      onChange={(e) => setUploadForm((p) => ({ ...p, category: e.target.value }))}
                    >
                      {DOC_CATEGORY_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ud-ver">Version / revision</label>
                    <input
                      id="ud-ver"
                      className="vfp-fc"
                      value={uploadForm.version}
                      onChange={(e) => setUploadForm((p) => ({ ...p, version: e.target.value }))}
                      placeholder="e.g. Rev 8, v2.1, Apr 2026"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ud-by">Uploaded by</label>
                    <input
                      id="ud-by"
                      className="vfp-fc"
                      value={uploadForm.uploadedBy}
                      onChange={(e) => setUploadForm((p) => ({ ...p, uploadedBy: e.target.value }))}
                      placeholder="Name / rank"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ud-date">Date</label>
                    <input
                      id="ud-date"
                      type="date"
                      className="vfp-fc"
                      value={uploadForm.date}
                      onChange={(e) => setUploadForm((p) => ({ ...p, date: e.target.value }))}
                    />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label>File * (size auto)</label>
                    <input ref={fileInputRef} type="file" className="vfp-modal-file-input" onChange={onUploadFileChange} />
                    <div className="vfp-modal-file-row">
                      <button type="button" className="vfp-tbtn pri" onClick={() => fileInputRef.current?.click()}>
                        <FileUp className="vfp-icon" /> Choose file
                      </button>
                      <span className="vfp-modal-file-meta">
                        {uploadForm.file ? (
                          <>
                            <strong>{uploadForm.file.name}</strong>
                            <span className="vfp-modal-size"> · {uploadForm.sizeLabel}</span>
                          </>
                        ) : (
                          <span className="vfp-text-muted">No file chosen</span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri">
                  <Upload className="vfp-icon" /> Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'edit' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={closeModal}>
          <div className="vfp-modal vfp-modal-doc-upload" role="dialog" aria-labelledby="edit-vp-title" onClick={(e) => e.stopPropagation()}>
            <div className="vfp-modal-doc-head">
              <h4 id="edit-vp-title">Edit vessel particulars</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={closeModal} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveParticularsEdit}>
              <div className="vfp-modal-doc-body">
                <div className="vfp-add-vessel-grid">
                  <div className="vfp-fgroup">
                    <label>Vessel name</label>
                    <input className="vfp-fc" value={vpForm.vesselName} onChange={(e) => setVpf('vesselName', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>IMO</label>
                    <input className="vfp-fc" value={vpForm.imoNumber} onChange={(e) => setVpf('imoNumber', e.target.value.replace(/\D/g, '').slice(0, 7))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>MMSI</label>
                    <input className="vfp-fc" value={vpForm.mmsi} onChange={(e) => setVpf('mmsi', e.target.value.replace(/\D/g, '').slice(0, 9))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Call sign</label>
                    <input className="vfp-fc" value={vpForm.callSign} onChange={(e) => setVpf('callSign', e.target.value.toUpperCase())} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Flag state</label>
                    <select className="vfp-fc" value={vpForm.flagState} onChange={(e) => setVpf('flagState', e.target.value)}>
                      <option>Panama</option>
                      <option>Marshall Islands</option>
                      <option>Bahamas</option>
                      <option>Cyprus</option>
                      <option>Liberia</option>
                      <option>Malta</option>
                      <option>Singapore</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Port of registry</label>
                    <input className="vfp-fc" value={vpForm.portOfRegistry} onChange={(e) => setVpf('portOfRegistry', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Vessel type</label>
                    <select className="vfp-fc" value={vpForm.vesselType} onChange={(e) => setVpf('vesselType', e.target.value)}>
                      <option>Bulk Carrier</option>
                      <option>Container</option>
                      <option>Tanker (VLCC)</option>
                      <option>RORO</option>
                      <option>Chemical Tanker</option>
                      <option>Gas Carrier</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Class society</label>
                    <select className="vfp-fc" value={vpForm.classSociety} onChange={(e) => setVpf('classSociety', e.target.value)}>
                      <option>Lloyd&apos;s Register</option>
                      <option>DNV</option>
                      <option>Bureau Veritas</option>
                      <option>ABS</option>
                      <option>Class NK</option>
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label>Registered owner</label>
                    <input className="vfp-fc" value={vpForm.registeredOwner} onChange={(e) => setVpf('registeredOwner', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Technical manager</label>
                    <input className="vfp-fc" value={vpForm.technicalManager} onChange={(e) => setVpf('technicalManager', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri">
                  Save particulars
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'cert' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={closeModal}>
          <div
            className="vfp-modal vfp-modal-doc-upload vfp-modal-cert-wide"
            role="dialog"
            aria-labelledby="add-cert-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vfp-modal-doc-head">
              <h4 id="add-cert-title">Add certificate record</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={closeModal} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddCertificate}>
              <div className="vfp-modal-doc-body">
                <div className="vfp-add-vessel-grid">
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="cert-ms-filter">Certificates (cruise / maritime) * — multi-select</label>
                    <input
                      id="cert-ms-filter"
                      className="vfp-fc"
                      type="search"
                      value={certAddForm.pickerFilter}
                      onChange={(e) => setCertAddForm((p) => ({ ...p, pickerFilter: e.target.value }))}
                      placeholder="Filter list…"
                      autoComplete="off"
                    />
                    <div className="vfp-cert-ms-wrap" role="group" aria-label="Certificate types">
                      {filteredCertGroups.length === 0 ? (
                        <p className="vfp-text-muted" style={{ margin: 0, padding: '8px 4px' }}>
                          No certificates match your filter. Clear the search or try another keyword.
                        </p>
                      ) : (
                        filteredCertGroups.map((group) => (
                          <div key={group.label} className="vfp-cert-ms-group">
                            <div className="vfp-cert-ms-group-title">{group.label}</div>
                            <div className="vfp-cert-ms-checks">
                              {group.items.map((item) => {
                                const id = `vfp-cert-${group.label}-${item}`.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 96);
                                return (
                                  <label key={`${group.label}-${item}`} className="vfp-cert-ms-row" htmlFor={id}>
                                    <input
                                      id={id}
                                      type="checkbox"
                                      checked={certAddForm.selectedNames.includes(item)}
                                      onChange={() => toggleCertPickerName(item)}
                                    />
                                    <span>{item}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    <p className="vfp-cert-ms-count">
                      Selected: <strong>{certAddForm.selectedNames.length}</strong>
                      {certAddForm.nameOther.trim() ? ' + 1 (Other)' : ''}
                    </p>
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="cert-other">Other certificate (optional)</label>
                    <input
                      id="cert-other"
                      className="vfp-fc"
                      value={certAddForm.nameOther}
                      onChange={(e) => setCertAddForm((p) => ({ ...p, nameOther: e.target.value }))}
                      placeholder="If not in list, type full certificate title here (adds one extra row)"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Certificate no.</label>
                    <input className="vfp-fc" value={certAddForm.certNo} onChange={(e) => setCertAddForm((p) => ({ ...p, certNo: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Issuing authority</label>
                    <input className="vfp-fc" value={certAddForm.authority} onChange={(e) => setCertAddForm((p) => ({ ...p, authority: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Issue date</label>
                    <input type="date" className="vfp-fc" value={certAddForm.issueDate} onChange={(e) => setCertAddForm((p) => ({ ...p, issueDate: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label>Expiry date</label>
                    <input type="date" className="vfp-fc" value={certAddForm.expiryDate} onChange={(e) => setCertAddForm((p) => ({ ...p, expiryDate: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label>Certificate scans (optional)</label>
                    <p className="vfp-modal-doc-hint" style={{ marginTop: 0 }}>
                      PDF, JPEG, PNG, GIF, WebP — multiple files. Same files are linked to each certificate row added in this step.
                    </p>
                    <input
                      ref={certFilesInputRef}
                      type="file"
                      className="vfp-modal-file-input"
                      accept=".pdf,application/pdf,image/jpeg,image/png,image/gif,image/webp"
                      multiple
                      onChange={onCertFilesPick}
                    />
                    <div className="vfp-modal-file-row">
                      <button type="button" className="vfp-tbtn pri" onClick={() => certFilesInputRef.current?.click()}>
                        <Upload className="vfp-icon" /> Upload files
                      </button>
                      <span className="vfp-modal-file-meta vfp-text-muted">
                        {certUploadFiles.length ? `${certUploadFiles.length} file(s) selected` : 'No files selected'}
                      </span>
                    </div>
                    {certUploadFiles.length > 0 && (
                      <ul className="vfp-cert-file-list">
                        {certUploadFiles.map((f, idx) => (
                          <li key={`${f.name}-${idx}-${f.size}`}>
                            <span className="vfp-cert-file-name">{f.name}</span>
                            <span className="vfp-text-muted"> · {formatFileSize(f.size)}</span>
                            <button type="button" className="vfp-cert-file-remove" onClick={() => removeCertUploadFile(idx)} aria-label="Remove file">
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={closeModal} disabled={certSubmitting}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri" disabled={certSubmitting}>
                  <Plus className="vfp-icon" />{' '}
                  {certSubmitting
                    ? 'Uploading…'
                    : certAddForm.selectedNames.length + (certAddForm.nameOther.trim() ? 1 : 0) > 1
                      ? `Add ${certAddForm.selectedNames.length + (certAddForm.nameOther.trim() ? 1 : 0)} certificates`
                      : 'Add certificate'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'equip' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={closeModal}>
          <div className="vfp-modal vfp-modal-doc-upload" role="dialog" aria-labelledby="add-equip-title" onClick={(e) => e.stopPropagation()}>
            <div className="vfp-modal-doc-head">
              <h4 id="add-equip-title">Add navigation / safety equipment</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={closeModal} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddEquipment}>
              <div className="vfp-modal-doc-body">
                <p className="vfp-modal-doc-hint">SOLAS Ch. V — bridge equipment, GMDSS, lifesaving; match class & flag requirements.</p>
                <div className="vfp-add-vessel-grid">
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="eq-name">Equipment *</label>
                    <input
                      id="eq-name"
                      className="vfp-fc"
                      value={equipForm.name}
                      onChange={(e) => setEquipForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g. ECDIS (Primary), EPIRB, SSAS"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="eq-mm">Make / model</label>
                    <input
                      id="eq-mm"
                      className="vfp-fc"
                      value={equipForm.makeModel}
                      onChange={(e) => setEquipForm((p) => ({ ...p, makeModel: e.target.value }))}
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="eq-ser">Serial no.</label>
                    <input
                      id="eq-ser"
                      className="vfp-fc"
                      value={equipForm.serial}
                      onChange={(e) => setEquipForm((p) => ({ ...p, serial: e.target.value }))}
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="eq-ins">Year installed</label>
                    <input id="eq-ins" className="vfp-fc" value={equipForm.installed} onChange={(e) => setEquipForm((p) => ({ ...p, installed: e.target.value }))} placeholder="e.g. 2018" />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="eq-ls">Last service / survey</label>
                    <input id="eq-ls" className="vfp-fc" value={equipForm.lastService} onChange={(e) => setEquipForm((p) => ({ ...p, lastService: e.target.value }))} placeholder="e.g. Feb 2026" />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="eq-ns">Next service due</label>
                    <input id="eq-ns" className="vfp-fc" value={equipForm.nextService} onChange={(e) => setEquipForm((p) => ({ ...p, nextService: e.target.value }))} placeholder="e.g. Feb 2027" />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="eq-st">Status</label>
                    <select
                      id="eq-st"
                      className="vfp-fc"
                      value={equipForm.status}
                      onChange={(e) => setEquipForm((p) => ({ ...p, status: e.target.value }))}
                    >
                      <option value="OK">OK</option>
                      <option value="Due Soon">Due Soon</option>
                      <option value="Overdue">Overdue</option>
                      <option value="Out of Service">Out of Service</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri">
                  <Plus className="vfp-icon" /> Add to list
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'port' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={closeModal}>
          <div className="vfp-modal vfp-modal-doc-upload" role="dialog" aria-labelledby="add-port-title" onClick={(e) => e.stopPropagation()}>
            <div className="vfp-modal-doc-head">
              <h4 id="add-port-title">Add port call</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={closeModal} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddPortCall}>
              <div className="vfp-modal-doc-body">
                <p className="vfp-modal-doc-hint">ETA / ETD, cargo or bunkers, crew change, PSC — as per voyage plan.</p>
                <div className="vfp-add-vessel-grid">
                  <div className="vfp-fgroup">
                    <label htmlFor="pc-port">Port *</label>
                    <input
                      id="pc-port"
                      className="vfp-fc"
                      value={portForm.port}
                      onChange={(e) => setPortForm((p) => ({ ...p, port: e.target.value }))}
                      placeholder="e.g. Singapore"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="pc-ct">Country</label>
                    <input
                      id="pc-ct"
                      className="vfp-fc"
                      value={portForm.country}
                      onChange={(e) => setPortForm((p) => ({ ...p, country: e.target.value }))}
                      placeholder="e.g. 🇸🇬 Singapore"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="pc-arr">Arrival (ETA)</label>
                    <input id="pc-arr" className="vfp-fc" value={portForm.arrival} onChange={(e) => setPortForm((p) => ({ ...p, arrival: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="pc-dep">Departure (ETD)</label>
                    <input id="pc-dep" className="vfp-fc" value={portForm.departure} onChange={(e) => setPortForm((p) => ({ ...p, departure: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="pc-pur">Purpose / operation</label>
                    <input
                      id="pc-pur"
                      className="vfp-fc"
                      value={portForm.purpose}
                      onChange={(e) => setPortForm((p) => ({ ...p, purpose: e.target.value }))}
                      placeholder="Load, discharge, bunkers, crew change…"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="pc-ag">Port agent</label>
                    <input id="pc-ag" className="vfp-fc" value={portForm.agent} onChange={(e) => setPortForm((p) => ({ ...p, agent: e.target.value }))} />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="pc-cc">Crew change</label>
                    <input
                      id="pc-cc"
                      className="vfp-fc"
                      value={portForm.crewChange}
                      onChange={(e) => setPortForm((p) => ({ ...p, crewChange: e.target.value }))}
                      placeholder="e.g. None, 3 crew"
                    />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="pc-psc">PSC / inspection</label>
                    <input
                      id="pc-psc"
                      className="vfp-fc"
                      value={portForm.psc}
                      onChange={(e) => setPortForm((p) => ({ ...p, psc: e.target.value }))}
                      placeholder="e.g. Passed (0), Not inspected, Scheduled"
                    />
                  </div>
                </div>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri">
                  <Plus className="vfp-icon" /> Add port call
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VesselParticularsPage;
