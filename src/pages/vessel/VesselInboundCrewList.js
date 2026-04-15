import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Search, Info, AlertTriangle, CheckCircle, Award, Eye, Calendar, X, Upload, FileUp } from 'lucide-react';
import './VesselFleetScreens.css';

function seamanBookLabel(crew) {
  const sb = crew?.documents?.seamanBook;
  if (!sb) return '—';
  if (typeof sb === 'string') return sb;
  return sb.fileName || sb.name || '—';
}

function departmentLabel(crew) {
  if (crew?.employeePosition) return crew.employeePosition;
  const rank = (crew?.rank || '').toLowerCase();
  if (/(cook|steward|galley|mess)/i.test(rank)) return 'Catering';
  if (/(engine|oiler|wiper|e\/r|electrician|motorman)/i.test(rank)) return 'Engine';
  if (rank) return 'Deck';
  return '—';
}

function daysUntil(date) {
  if (!date) return null;
  const end = new Date(date);
  if (Number.isNaN(end.getTime())) return null;
  return Math.ceil((end.getTime() - Date.now()) / 86400000);
}

function expiryBadge(expiryDate) {
  if (!expiryDate) return { label: '—', cls: 'vfp-b-gray' };
  const d = new Date(expiryDate);
  if (Number.isNaN(d.getTime())) return { label: '—', cls: 'vfp-b-gray' };
  const days = Math.ceil((d.getTime() - Date.now()) / 86400000);
  if (days < 0) return { label: 'Expired', cls: 'vfp-b-red' };
  if (days <= 45) return { label: 'Due', cls: 'vfp-b-gold' };
  return { label: 'Valid', cls: 'vfp-b-green' };
}

function matchesSearch(assignment, q) {
  if (!q) return true;
  const c = assignment.crew || {};
  const blob = [c.fullName, c.rank, c.nationality, c.email, seamanBookLabel(c)].join(' ').toLowerCase();
  return blob.includes(q);
}

const RANK_FILTER_OPTIONS = [
  'All Ranks',
  'Master',
  'Chief Officer',
  '2nd Officer',
  '3rd Officer',
  'Chief Engineer',
  '2nd Engineer',
  '3rd Engineer',
  'Electrician',
  'Bosun',
  'AB Seaman',
  'OS',
  'Cook',
  'Steward'
];

const ADD_CREW_RANK_OPTIONS = RANK_FILTER_OPTIONS.filter((r) => r !== 'All Ranks');

const BLOOD_OPTIONS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

const ADD_CREW_INITIAL = () => ({
  fullName: '',
  rank: 'Master',
  nationality: 'Filipino',
  dateOfBirth: '',
  passportNo: '',
  seamanBookNo: '',
  bloodGroup: 'A+',
  mobile: '',
  email: '',
  homePort: '',
  placeOfBirth: '',
  cdcNumber: '',
  stcwCapacity: '',
  signOnDate: '',
  contractEndDate: '',
  nextOfKinName: '',
  nextOfKinPhone: '',
  emergencyContact: '',
  remarks: ''
});

function buildLocalAssignment(form) {
  const id = `local-${Date.now()}`;
  const signOn = form.signOnDate ? new Date(form.signOnDate + 'T12:00:00').toISOString() : new Date().toISOString();
  const contractEnd = form.contractEndDate ? new Date(form.contractEndDate + 'T12:00:00').toISOString() : null;
  const cocExpiry = contractEnd;
  const medExpiry = contractEnd;
  return {
    _id: id,
    status: 'Active',
    joiningDate: signOn,
    signOffDate: contractEnd,
    crew: {
      _id: `crew-${id}`,
      fullName: form.fullName.trim(),
      rank: form.rank,
      nationality: form.nationality,
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      homePort: form.homePort.trim(),
      dateOfBirth: form.dateOfBirth,
      bloodGroup: form.bloodGroup,
      placeOfBirth: form.placeOfBirth.trim(),
      cdcNumber: form.cdcNumber.trim(),
      stcwCapacity: form.stcwCapacity.trim(),
      nextOfKinName: form.nextOfKinName.trim(),
      nextOfKinPhone: form.nextOfKinPhone.trim(),
      emergencyContact: form.emergencyContact.trim(),
      remarks: form.remarks.trim(),
      documents: {
        passport: { passportNumber: form.passportNo.trim() },
        seamanBook: { fileName: form.seamanBookNo.trim() || '—' },
        localUploads: []
      },
      certifications: {
        coc: { expiryDate: cocExpiry },
        medicalCertificate: { expiryDate: medExpiry }
      }
    }
  };
}

function downloadTextFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportCrewListCsv(assignments) {
  const headers = [
    'Name',
    'Rank',
    'Department',
    'Nationality',
    'Seaman book',
    'Passport',
    'Sign-on',
    'Contract end',
    'Email',
    'Mobile',
    'Home port',
    'CoC status',
    'Medical status'
  ];
  const rows = assignments.map((a) => {
    const c = a.crew || {};
    const coc = expiryBadge(c.certifications?.coc?.expiryDate);
    const med = expiryBadge(c.certifications?.medicalCertificate?.expiryDate);
    const fmt = (d) => {
      if (!d) return '';
      try {
        return new Date(d).toLocaleDateString();
      } catch {
        return '';
      }
    };
    return [
      c.fullName || '',
      c.rank || '',
      departmentLabel(c),
      c.nationality || '',
      seamanBookLabel(c),
      c.documents?.passport?.passportNumber || '',
      fmt(a.joiningDate),
      fmt(a.signOffDate),
      c.email || '',
      c.mobile || '',
      c.homePort || '',
      coc.label,
      med.label
    ];
  });
  const esc = (cell) => `"${String(cell).replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\r\n');
  downloadTextFile(`crew-list-${new Date().toISOString().slice(0, 10)}.csv`, '\ufeff' + csv, 'text/csv;charset=utf-8');
}

function openCrewListPrintWindow(vesselName, imo, assignments) {
  const rowsHtml = assignments
    .map((a, idx) => {
      const c = a.crew || {};
      const coc = expiryBadge(c.certifications?.coc?.expiryDate);
      const med = expiryBadge(c.certifications?.medicalCertificate?.expiryDate);
      const fmt = (d) => {
        if (!d) return '—';
        try {
          return new Date(d).toLocaleDateString();
        } catch {
          return '—';
        }
      };
      return `<tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(c.fullName || '—')}</td>
        <td>${escapeHtml(c.rank || '—')}</td>
        <td>${escapeHtml(departmentLabel(c))}</td>
        <td>${escapeHtml(c.nationality || '—')}</td>
        <td>${escapeHtml(seamanBookLabel(c))}</td>
        <td>${fmt(a.joiningDate)}</td>
        <td>${fmt(a.signOffDate)}</td>
        <td>${escapeHtml(coc.label)}</td>
        <td>${escapeHtml(med.label)}</td>
      </tr>`;
    })
    .join('');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"/><title>Crew List</title>
  <style>
    body { font-family: system-ui, sans-serif; font-size: 11px; padding: 16px; color: #0f172a; }
    h1 { font-size: 16px; margin: 0 0 4px; }
    .sub { color: #64748b; margin-bottom: 16px; font-size: 12px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #e2e8f0; padding: 6px 8px; text-align: left; }
    th { background: #f1f5f9; font-size: 10px; text-transform: uppercase; }
  </style></head><body>
  <h1>Crew List — ${escapeHtml(vesselName)}</h1>
  <div class="sub">IMO ${escapeHtml(String(imo))} · Generated ${new Date().toLocaleString()}</div>
  <table><thead><tr>
    <th>#</th><th>Name</th><th>Rank</th><th>Dept.</th><th>Nationality</th><th>Seaman book</th>
    <th>Sign-on</th><th>Contract end</th><th>CoC</th><th>Medical</th>
  </tr></thead><tbody>${rowsHtml}</tbody></table>
  <script>window.onload=function(){ window.print(); }</script>
  </body></html>`;
  const w = window.open('', '_blank');
  if (w) {
    w.document.write(html);
    w.document.close();
  }
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VCL_LOCAL_STORAGE_KEY = 'vessel-inbound-crew-local-v1';

function complianceCategory(assignment) {
  const c = assignment.crew || {};
  const coc = expiryBadge(c.certifications?.coc?.expiryDate);
  const med = expiryBadge(c.certifications?.medicalCertificate?.expiryDate);
  const bad = coc.label === 'Expired' || med.label === 'Expired';
  const warn = coc.label === 'Due' || med.label === 'Due';
  if (bad) return 'non';
  if (warn) return 'exp';
  return 'ok';
}

function passesBarFilters(assignment, { dept, rank, nationality, compliance }) {
  const c = assignment.crew || {};
  if (dept && dept !== 'All Departments') {
    if (departmentLabel(c) !== dept) return false;
  }
  if (rank && rank !== 'All Ranks') {
    const r = (c.rank || '').trim();
    if (!r) return false;
    if (r !== rank && r.toLowerCase() !== rank.toLowerCase()) return false;
  }
  if (nationality && nationality !== 'All Nationalities') {
    if ((c.nationality || '').trim() !== nationality) return false;
  }
  if (compliance && compliance !== 'Compliance: All') {
    const cat = complianceCategory(assignment);
    if (compliance === 'Compliant' && cat !== 'ok') return false;
    if (compliance === 'Cert Expiring' && cat !== 'exp') return false;
    if (compliance === 'Non-Compliant' && cat !== 'non') return false;
  }
  return true;
}

const VesselInboundCrewList = () => {
  const { user } = useAuth();
  const [crewList, setCrewList] = useState([]);
  const [localCrewAssignments, setLocalCrewAssignments] = useState([]);
  const [relieverAssignments, setRelieverAssignments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [vclTab, setVclTab] = useState(0);
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All Departments');
  const [filterRank, setFilterRank] = useState('All Ranks');
  const [filterNationality, setFilterNationality] = useState('All Nationalities');
  const [filterCompliance, setFilterCompliance] = useState('Compliance: All');
  const [modal, setModal] = useState(null);
  const [addCrewForm, setAddCrewForm] = useState(() => ADD_CREW_INITIAL());
  const [lastAddedAssignmentId, setLastAddedAssignmentId] = useState(null);
  const [docFiles, setDocFiles] = useState([]);
  const docFileInputRef = useRef(null);

  const vesselName = user?.vessel?.name || 'MV Atlantic Pioneer';
  const imo = user?.vessel?.imoNumber || '9234567';

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [clRes, relRes] = await Promise.all([api.get('/vessel/crew-list'), api.get('/vessel/relievers')]);
      setCrewList(clRes.data || []);
      setRelieverAssignments(relRes.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load crew data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(VCL_LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLocalCrewAssignments(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(VCL_LOCAL_STORAGE_KEY, JSON.stringify(localCrewAssignments));
    } catch {
      /* ignore */
    }
  }, [localCrewAssignments]);

  const mergedCrewList = useMemo(() => [...crewList, ...localCrewAssignments], [crewList, localCrewAssignments]);

  const q = search.trim().toLowerCase();

  const barFilters = useMemo(
    () => ({
      dept: filterDept,
      rank: filterRank,
      nationality: filterNationality,
      compliance: filterCompliance
    }),
    [filterDept, filterRank, filterNationality, filterCompliance]
  );

  const nationalityOptions = useMemo(() => {
    const preset = ['Indian', 'Filipino', 'Ukrainian', 'Chinese', 'Russian'];
    const s = new Set(preset);
    mergedCrewList.forEach((a) => {
      if (a.crew?.nationality) s.add(a.crew.nationality);
    });
    return Array.from(s);
  }, [mergedCrewList]);

  const activeAssignments = useMemo(
    () => mergedCrewList.filter((a) => a.status === 'Active'),
    [mergedCrewList]
  );

  const filteredAll = useMemo(
    () => mergedCrewList.filter((a) => matchesSearch(a, q) && passesBarFilters(a, barFilters)),
    [mergedCrewList, q, barFilters]
  );

  const filteredOnboard = useMemo(
    () => activeAssignments.filter((a) => matchesSearch(a, q) && passesBarFilters(a, barFilters)),
    [activeAssignments, q, barFilters]
  );

  const relieverRows = useMemo(() => {
    const rows = relieverAssignments.filter((a) => a.relieverName || a.relieverCrew);
    if (!q) return rows;
    return rows.filter((a) => {
      const c = a.crew || {};
      const rc = a.relieverCrew || {};
      const blob = [a.relieverName, c.fullName, c.rank, rc.fullName, rc.rank].filter(Boolean).join(' ').toLowerCase();
      return blob.includes(q);
    });
  }, [relieverAssignments, q]);

  const dueSignOffRows = useMemo(() => {
    const rows = activeAssignments.filter((a) => {
      const days = daysUntil(a.signOffDate);
      return days !== null && (days < 0 || days <= 14);
    });
    return rows.filter((a) => matchesSearch(a, q) && passesBarFilters(a, barFilters));
  }, [activeAssignments, q, barFilters]);

  const tabCounts = useMemo(
    () => ({
      all: filteredAll.length,
      onboard: filteredOnboard.length,
      relievers: relieverRows.length,
      due: dueSignOffRows.length
    }),
    [filteredAll.length, filteredOnboard.length, relieverRows.length, dueSignOffRows.length]
  );

  const formatDate = (d) => {
    if (!d) return '—';
    try {
      return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return '—';
    }
  };

  const openAddCrewModal = useCallback(() => {
    setAddCrewForm(ADD_CREW_INITIAL());
    setModal('add');
  }, []);

  const handleAddCrewSubmit = (e, goDocs) => {
    e.preventDefault();
    if (!addCrewForm.fullName.trim()) {
      toast.error('Enter full name');
      return;
    }
    if (!addCrewForm.rank) {
      toast.error('Select rank');
      return;
    }
    const a = buildLocalAssignment(addCrewForm);
    setLocalCrewAssignments((prev) => [...prev, a]);
    setLastAddedAssignmentId(a._id);
    setAddCrewForm(ADD_CREW_INITIAL());
    if (goDocs) {
      setDocFiles([]);
      setModal('addDocs');
      toast.success('Crew added — attach scans (Passport, SBK, CoC, Medical, etc.)');
    } else {
      setModal(null);
      toast.success('Crew member added to list');
    }
  };

  const finalizeCrewDocuments = () => {
    if (!lastAddedAssignmentId) {
      setModal(null);
      setDocFiles([]);
      return;
    }
    const uploads = docFiles.map((f) => ({ name: f.name, size: f.size, type: f.type }));
    if (uploads.length) {
      setLocalCrewAssignments((prev) =>
        prev.map((assignment) => {
          if (assignment._id !== lastAddedAssignmentId) return assignment;
          const prevUp = assignment.crew?.documents?.localUploads || [];
          return {
            ...assignment,
            crew: {
              ...assignment.crew,
              documents: {
                ...assignment.crew.documents,
                localUploads: [...prevUp, ...uploads]
              }
            }
          };
        })
      );
    }
    setDocFiles([]);
    setModal(null);
    toast.success(uploads.length ? `${uploads.length} file(s) linked to this crew` : 'Closed — no files added');
  };

  const onDocFilesPick = (e) => {
    const picked = Array.from(e.target.files || []);
    if (picked.length) setDocFiles((prev) => [...prev, ...picked]);
    e.target.value = '';
  };

  const removeDocFile = (idx) => setDocFiles((prev) => prev.filter((_, i) => i !== idx));

  const getExportAssignments = () => {
    if (vclTab === 1) return filteredOnboard;
    return filteredAll;
  };

  const handleExportPdf = () => {
    if (vclTab >= 2) {
      toast('Switch to All or Onboard tab to export the main crew table.');
      return;
    }
    openCrewListPrintWindow(vesselName, imo, getExportAssignments());
  };

  const handleExportExcel = () => {
    if (vclTab >= 2) {
      toast('Switch to All or Onboard tab to export CSV.');
      return;
    }
    exportCrewListCsv(getExportAssignments());
    toast.success('CSV download started');
  };

  const setAcf = (key, value) => setAddCrewForm((prev) => ({ ...prev, [key]: value }));

  const renderMainCrewTable = (assignments) => (
    <div className="vfp-card">
      <div className="vfp-tw">
        <table id="crew-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Rank</th>
              <th>Dept.</th>
              <th>Nationality</th>
              <th>Seaman book</th>
              <th>Sign-On</th>
              <th>Contract End</th>
              <th>CoC</th>
              <th>Medical</th>
              <th>Welfare</th>
              <th>Compliance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={13} style={{ textAlign: 'center', padding: 24 }}>
                  Loading crew…
                </td>
              </tr>
            ) : (
              assignments.map((assignment, idx) => {
                const c = assignment.crew || {};
                const id = c._id || assignment.crew;
                const coc = expiryBadge(c.certifications?.coc?.expiryDate);
                const med = expiryBadge(c.certifications?.medicalCertificate?.expiryDate);
                const active = assignment.status === 'Active';
                const isLocalRow = assignment._id && String(assignment._id).startsWith('local');
                const docCount = c.documents?.localUploads?.length || 0;
                return (
                  <tr key={assignment._id || idx}>
                    <td style={{ color: 'var(--vfp-text2)' }}>{String(idx + 1).padStart(2, '0')}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{c.fullName || '—'}</div>
                      {isLocalRow && (
                        <span className="vfp-b vfp-b-gold" style={{ fontSize: 9, marginTop: 4, display: 'inline-block' }}>
                          Local (browser)
                        </span>
                      )}
                      {c.email && <div style={{ fontSize: 10, color: 'var(--vfp-text2)' }}>{c.email}</div>}
                      {docCount > 0 && (
                        <div style={{ fontSize: 10, color: 'var(--vfp-success)' }}>Attached: {docCount} file(s)</div>
                      )}
                    </td>
                    <td>
                      <span className="vfp-b vfp-b-blue">{c.rank || '—'}</span>
                    </td>
                    <td>{departmentLabel(c)}</td>
                    <td>{c.nationality || '—'}</td>
                    <td style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis' }}>{seamanBookLabel(c)}</td>
                    <td>{formatDate(assignment.joiningDate)}</td>
                    <td>{formatDate(assignment.signOffDate)}</td>
                    <td>
                      <span className={`vfp-b ${coc.cls}`}>{coc.label}</span>
                    </td>
                    <td>
                      <span className={`vfp-b ${med.cls}`}>{med.label}</span>
                    </td>
                    <td>
                      <div className="vfp-pb" style={{ width: 60 }}>
                        <div className="vfp-pf o" style={{ width: '72%' }} />
                      </div>
                    </td>
                    <td>
                      <div className="vfp-pb" style={{ width: 60 }}>
                        <div className={`vfp-pf ${active && coc.label === 'Valid' ? 'g' : 'o'}`} style={{ width: active ? '88%' : '55%' }} />
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {isLocalRow ? (
                          <button
                            type="button"
                            className="vfp-tbtn"
                            style={{ fontSize: 10, padding: '4px 8px' }}
                            title="Profile opens when crew is saved to server"
                            onClick={() => toast('This row is local-only. Sync with crew database for full profile.')}
                          >
                            <Eye className="vfp-icon" />
                          </button>
                        ) : (
                          <Link
                            to={id ? `/vessel/dashboard/onboard-profile/${id}` : '/vessel/dashboard/onboard-profile'}
                            className="vfp-tbtn"
                            style={{ fontSize: 10, padding: '4px 8px', textDecoration: 'none', display: 'inline-flex' }}
                          >
                            <Eye className="vfp-icon" />
                          </Link>
                        )}
                        <button type="button" className="vfp-tbtn" style={{ fontSize: 10, padding: '4px 8px' }}>
                          <Calendar className="vfp-icon" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
        {!loading && assignments.length === 0 && (
          <div style={{ textAlign: 'center', padding: 32, color: 'var(--vfp-text2)' }}>No rows for this tab.</div>
        )}
      </div>
    </div>
  );

  const tabAlerts = [
    null,
    <div key="a1" className="vfp-al vfp-al-i" style={{ marginBottom: 10 }}>
      <Info className="vfp-icon flex-shrink-0 mt-0.5" />
      <span>Assignments with status Active (onboard).</span>
    </div>,
    <div key="a2" className="vfp-al vfp-al-i" style={{ marginBottom: 10 }}>
      <Info className="vfp-icon flex-shrink-0 mt-0.5" />
      <span>Loaded from Relievers Update API: assignments with a reliever name or linked reliever crew.</span>
    </div>,
    <div key="a3" className="vfp-al vfp-al-w" style={{ marginBottom: 10 }}>
      <AlertTriangle className="vfp-icon flex-shrink-0 mt-0.5" />
      <span>Active crew whose sign-off is within 14 days or overdue.</span>
    </div>,
    <div key="a4" className="vfp-al vfp-al-s" style={{ marginBottom: 10 }}>
      <CheckCircle className="vfp-icon flex-shrink-0 mt-0.5" />
      <span>Returnees: crew who previously sailed on this vessel (pool placeholder).</span>
    </div>,
    <div key="a5" className="vfp-al vfp-al-i" style={{ marginBottom: 10 }}>
      <Award className="vfp-icon flex-shrink-0 mt-0.5" />
      <span>Promotion eligibility based on sea service and certificate upgrades (placeholder).</span>
    </div>
  ];

  const tabLabels = [
    ['All', tabCounts.all],
    ['Onboard', tabCounts.onboard],
    ['Relievers', tabCounts.relievers],
    ['Due Sign-Off', tabCounts.due],
    ['Returnees', null],
    ['Promotion Due', null]
  ];

  return (
    <div className="vfp-root bg-slate-50 min-h-full">
      <div className="vfp-screen">
        <div className="vfp-sh">
          <div>
            <h2>Crew List — {vesselName}</h2>
            <div className="vfp-sub">
              {loading ? 'Loading…' : `${tabCounts.all} in list (search)`} · IMO {imo}
            </div>
          </div>
          <div className="vfp-sh-actions" style={{ flexWrap: 'wrap' }}>
            <select className="vfp-fsel" style={{ minWidth: 180 }} defaultValue="">
              <option>{vesselName}</option>
            </select>
            <button type="button" className="vfp-tbtn" onClick={handleExportPdf}>
              Export PDF
            </button>
            <button type="button" className="vfp-tbtn" onClick={handleExportExcel}>
              Export Excel
            </button>
            <button type="button" className="vfp-tbtn pri" onClick={openAddCrewModal}>
              Add Crew
            </button>
          </div>
        </div>

        <div className="vfp-tabs" style={{ flexWrap: 'wrap' }}>
          {tabLabels.map(([label, count], i) => (
            <button key={label} type="button" className={`vfp-tb${vclTab === i ? ' active' : ''}`} onClick={() => setVclTab(i)}>
              {label}
              {count != null && !loading ? ` (${count})` : ''}
            </button>
          ))}
        </div>

        <div className="vfp-fbar">
          <div className="vfp-sb2">
            <Search className="vfp-icon text-slate-400" />
            <input
              placeholder="Search by name, rank, seaman book, nationality..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="vfp-fsel" value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
            <option>All Departments</option>
            <option>Deck</option>
            <option>Engine</option>
            <option>Catering</option>
          </select>
          <select className="vfp-fsel" value={filterRank} onChange={(e) => setFilterRank(e.target.value)}>
            {RANK_FILTER_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <select className="vfp-fsel" value={filterNationality} onChange={(e) => setFilterNationality(e.target.value)}>
            <option>All Nationalities</option>
            {nationalityOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <select className="vfp-fsel" value={filterCompliance} onChange={(e) => setFilterCompliance(e.target.value)}>
            <option>Compliance: All</option>
            <option>Compliant</option>
            <option>Cert Expiring</option>
            <option>Non-Compliant</option>
          </select>
        </div>

        {tabAlerts[vclTab]}

        {vclTab === 0 && renderMainCrewTable(filteredAll)}
        {vclTab === 1 && renderMainCrewTable(filteredOnboard)}

        {vclTab === 2 && (
          <div className="vfp-card" style={{ marginTop: 0 }}>
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Reliever</th>
                    <th>Rank</th>
                    <th>Relieving</th>
                    <th>Join / plan</th>
                    <th>Notes</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>
                        Loading…
                      </td>
                    </tr>
                  ) : (
                    relieverRows.map((a) => {
                      const c = a.crew || {};
                      const rc = a.relieverCrew || {};
                      const name = a.relieverName || rc.fullName || '—';
                      const rank = rc.rank || '—';
                      return (
                        <tr key={a._id}>
                          <td style={{ fontWeight: 600 }}>{name}</td>
                          <td>{rank}</td>
                          <td>
                            {c.fullName || '—'}
                            {c.rank ? <span style={{ color: 'var(--vfp-text2)', fontSize: 11 }}> · {c.rank}</span> : null}
                          </td>
                          <td>{formatDate(a.joiningDate)}</td>
                          <td style={{ maxWidth: 200, whiteSpace: 'normal' }}>{a.joiningNotes || a.signOffNote || '—'}</td>
                          <td>
                            <span className={`vfp-b ${a.status === 'Pending Joining' ? 'vfp-b-gold' : 'vfp-b-blue'}`}>
                              {a.status || '—'}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
              {!loading && relieverRows.length === 0 && (
                <div style={{ textAlign: 'center', padding: 32, color: 'var(--vfp-text2)' }}>
                  No reliever assignments. Set reliever on an assignment from office workflow.
                </div>
              )}
            </div>
          </div>
        )}

        {vclTab === 3 && (
          <div className="vfp-card">
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Rank</th>
                    <th>Sign-Off Date</th>
                    <th>Days Left</th>
                    <th>Relief Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>
                        Loading…
                      </td>
                    </tr>
                  ) : (
                    dueSignOffRows.map((a) => {
                      const c = a.crew || {};
                      const days = daysUntil(a.signOffDate);
                      const hasRelief = !!(a.relieverName || a.relieverCrew);
                      return (
                        <tr key={a._id}>
                          <td>{c.fullName || '—'}</td>
                          <td>{c.rank || '—'}</td>
                          <td>{formatDate(a.signOffDate)}</td>
                          <td style={{ color: days !== null && days <= 14 ? 'var(--vfp-danger)' : undefined }}>
                            {days === null ? '—' : days < 0 ? 'Overdue' : days}
                          </td>
                          <td>
                            {hasRelief ? (
                              <span className="vfp-b vfp-b-green">{a.relieverName || a.relieverCrew?.fullName || 'Assigned'}</span>
                            ) : (
                              <span className="vfp-b vfp-b-red">No relief</span>
                            )}
                          </td>
                          <td>
                            <Link
                              to={`/vessel/dashboard/relievers`}
                              className="vfp-tbtn"
                              style={{ fontSize: 10, textDecoration: 'none', display: 'inline-flex' }}
                            >
                              Relievers
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
              {!loading && dueSignOffRows.length === 0 && (
                <div style={{ textAlign: 'center', padding: 32, color: 'var(--vfp-text2)' }}>
                  No sign-offs within 14 days (or overdue) on active assignments.
                </div>
              )}
            </div>
          </div>
        )}

        {vclTab === 4 && (
          <div className="vfp-card">
            <div style={{ textAlign: 'center', padding: 20, color: 'var(--vfp-text2)' }}>
              Returnee pool — available on request (placeholder).
            </div>
          </div>
        )}

        {vclTab === 5 && (
          <div className="vfp-card">
            <div className="vfp-tw">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Current Rank</th>
                    <th>Eligible For</th>
                    <th>Sea Service</th>
                    <th>Required Cert</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', color: 'var(--vfp-text2)', padding: 16 }}>
                      Connect promotion rules to crew records when ready.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {modal === 'add' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={() => setModal(null)}>
          <div
            className="vfp-modal vfp-modal-doc-upload vfp-modal-crew-add"
            role="dialog"
            aria-labelledby="add-crew-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vfp-modal-doc-head">
              <h4 id="add-crew-title">Add New Crew Member</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={() => setModal(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => handleAddCrewSubmit(e, false)}
              className="vfp-crew-add-form"
            >
              <div className="vfp-modal-doc-body">
                <p className="vfp-modal-doc-hint">
                  Required: name &amp; rank. Marine fields support sign-on, contract, STCW capacity, next of kin — data is stored in this browser until synced to crew API.
                </p>
                <div className="vfp-add-vessel-grid">
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="ac-name">Full name *</label>
                    <input
                      id="ac-name"
                      className="vfp-fc"
                      value={addCrewForm.fullName}
                      onChange={(e) => setAcf('fullName', e.target.value)}
                      placeholder="First Middle Last"
                      required
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-rank">Rank *</label>
                    <select id="ac-rank" className="vfp-fc" value={addCrewForm.rank} onChange={(e) => setAcf('rank', e.target.value)}>
                      {ADD_CREW_RANK_OPTIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-nat">Nationality</label>
                    <input
                      id="ac-nat"
                      className="vfp-fc"
                      value={addCrewForm.nationality}
                      onChange={(e) => setAcf('nationality', e.target.value)}
                      placeholder="Filipino"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-dob">Date of birth</label>
                    <input id="ac-dob" type="date" className="vfp-fc" value={addCrewForm.dateOfBirth} onChange={(e) => setAcf('dateOfBirth', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-pass">Passport no.</label>
                    <input
                      id="ac-pass"
                      className="vfp-fc"
                      value={addCrewForm.passportNo}
                      onChange={(e) => setAcf('passportNo', e.target.value)}
                      placeholder="P1234567"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-sbk">Seaman book no.</label>
                    <input
                      id="ac-sbk"
                      className="vfp-fc"
                      value={addCrewForm.seamanBookNo}
                      onChange={(e) => setAcf('seamanBookNo', e.target.value)}
                      placeholder="SBK-2019-04821"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-blood">Blood group</label>
                    <select id="ac-blood" className="vfp-fc" value={addCrewForm.bloodGroup} onChange={(e) => setAcf('bloodGroup', e.target.value)}>
                      {BLOOD_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-mobile">Mobile / WhatsApp</label>
                    <input
                      id="ac-mobile"
                      className="vfp-fc"
                      value={addCrewForm.mobile}
                      onChange={(e) => setAcf('mobile', e.target.value)}
                      placeholder="+63 912 345 6789"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-email">Email</label>
                    <input
                      id="ac-email"
                      type="email"
                      className="vfp-fc"
                      value={addCrewForm.email}
                      onChange={(e) => setAcf('email', e.target.value)}
                      placeholder="crew@email.com"
                    />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="ac-home">Home port</label>
                    <input
                      id="ac-home"
                      className="vfp-fc"
                      value={addCrewForm.homePort}
                      onChange={(e) => setAcf('homePort', e.target.value)}
                      placeholder="Manila, Philippines"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-pob">Place of birth</label>
                    <input id="ac-pob" className="vfp-fc" value={addCrewForm.placeOfBirth} onChange={(e) => setAcf('placeOfBirth', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-cdc">CDC / continuous discharge no.</label>
                    <input id="ac-cdc" className="vfp-fc" value={addCrewForm.cdcNumber} onChange={(e) => setAcf('cdcNumber', e.target.value)} placeholder="Optional" />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="ac-stcw">STCW capacity / limitation (Reg II/1, II/2, III/1…)</label>
                    <input
                      id="ac-stcw"
                      className="vfp-fc"
                      value={addCrewForm.stcwCapacity}
                      onChange={(e) => setAcf('stcwCapacity', e.target.value)}
                      placeholder="e.g. Chief Mate — Unlimited (II/2)"
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-signon">Sign-on date</label>
                    <input id="ac-signon" type="date" className="vfp-fc" value={addCrewForm.signOnDate} onChange={(e) => setAcf('signOnDate', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-contract">Contract end</label>
                    <input
                      id="ac-contract"
                      type="date"
                      className="vfp-fc"
                      value={addCrewForm.contractEndDate}
                      onChange={(e) => setAcf('contractEndDate', e.target.value)}
                    />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-nok">Next of kin (name)</label>
                    <input id="ac-nok" className="vfp-fc" value={addCrewForm.nextOfKinName} onChange={(e) => setAcf('nextOfKinName', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup">
                    <label htmlFor="ac-nokp">Next of kin phone</label>
                    <input id="ac-nokp" className="vfp-fc" value={addCrewForm.nextOfKinPhone} onChange={(e) => setAcf('nextOfKinPhone', e.target.value)} />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="ac-em">Emergency contact (24/7)</label>
                    <input
                      id="ac-em"
                      className="vfp-fc"
                      value={addCrewForm.emergencyContact}
                      onChange={(e) => setAcf('emergencyContact', e.target.value)}
                      placeholder="Name + phone"
                    />
                  </div>
                  <div className="vfp-fgroup" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="ac-rem">Remarks / notes</label>
                    <input id="ac-rem" className="vfp-fc" value={addCrewForm.remarks} onChange={(e) => setAcf('remarks', e.target.value)} placeholder="Visa, flag endorsement, etc." />
                  </div>
                </div>
              </div>
              <div className="vfp-modal-doc-footer">
                <button type="button" className="vfp-tbtn" onClick={() => setModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="vfp-tbtn pri">
                  Save
                </button>
                <button type="button" className="vfp-tbtn pri" onClick={(e) => handleAddCrewSubmit(e, true)}>
                  Save &amp; Add Documents
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'addDocs' && (
        <div className="vfp-modal-overlay" role="presentation" onClick={() => setModal(null)}>
          <div className="vfp-modal vfp-modal-doc-upload" role="dialog" aria-labelledby="crew-docs-title" onClick={(e) => e.stopPropagation()}>
            <div className="vfp-modal-doc-head">
              <h4 id="crew-docs-title">Attach documents</h4>
              <button type="button" className="vfp-modal-doc-close" onClick={() => setModal(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="vfp-modal-doc-body">
              <p className="vfp-modal-doc-hint">
                PDF or images — Passport, Seaman book, CoC, STCW, Medical, GMDSS, etc. Multiple files are allowed. Files stay in this browser until uploaded to your document server.
              </p>
              <input
                ref={docFileInputRef}
                type="file"
                className="vfp-modal-file-input"
                accept=".pdf,application/pdf,image/jpeg,image/png,image/gif,image/webp"
                multiple
                onChange={onDocFilesPick}
              />
              <div className="vfp-modal-file-row">
                <button type="button" className="vfp-tbtn pri" onClick={() => docFileInputRef.current?.click()}>
                  <Upload className="vfp-icon" /> Choose files
                </button>
                <span className="vfp-modal-file-meta">
                  {docFiles.length ? `${docFiles.length} file(s)` : 'No files selected'}
                </span>
              </div>
              {docFiles.length > 0 && (
                <ul className="vfp-cert-file-list">
                  {docFiles.map((f, idx) => (
                    <li key={`${f.name}-${idx}`}>
                      <FileUp className="vfp-icon" style={{ width: 14, height: 14, flexShrink: 0 }} />
                      <span className="vfp-cert-file-name">{f.name}</span>
                      <span className="vfp-text-muted">{(f.size / 1024).toFixed(1)} KB</span>
                      <button type="button" className="vfp-cert-file-remove" onClick={() => removeDocFile(idx)} aria-label="Remove">
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="vfp-modal-doc-footer">
              <button type="button" className="vfp-tbtn" onClick={() => setModal(null)}>
                Skip
              </button>
              <button type="button" className="vfp-tbtn pri" onClick={finalizeCrewDocuments}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VesselInboundCrewList;
