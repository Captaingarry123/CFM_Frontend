import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUp, Eye, FileUp, Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import { Dropdown } from '../components/common';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

const RANKS = [
  'Master (Captain)',
  'Chief Engineer',
  'Chief Officer',
  'Second Engineer',
  'Second Officer',
  'Third Engineer',
  'Third Officer',
  'Electronic Officer',
  'Electrical Officer',
  'Pumpman',
  'Bosun',
  'AB (Able Seaman)',
  'OS (Ordinary Seaman)',
  'Oiler',
  'Wiper',
  'Fitter',
  'Welder',
  'Deck Cadet',
  'Engine Cadet',
  'Cook',
  'Steward',
  'Messman'
];

const MAX_SCAN_FILE_BYTES = 10 * 1024 * 1024;

const SCAN_EXT_REGEX = /\.(pdf|jpe?g|png)$/i;

const isAllowedScanFile = (file) => {
  const mime = file?.type || '';
  const mimeOk = /^(application\/pdf|image\/(jpeg|png))$/i.test(mime);
  const extOk = SCAN_EXT_REGEX.test(file?.name || '');
  return mimeOk || extOk;
};

const formatDateOnly = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

const isDateExpired = (value) => {
  if (!value) return false;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime();
};

const normalizeText = (v) => String(v || '').trim().toLowerCase();

const initialForm = {
  firstName: '',
  lastName: '',
  fullName: '',
  rank: '',
  masterMarinerLicense: '',
  yearsExperience: '',
  nationality: '',
  dateOfBirth: '',
  placeOfBirth: '',
  religion: '',
  maritalStatus: '',
  bloodGroup: '',
  phone: '',
  email: '',
  homeAddress: '',
  joiningAirport: '',
  passportNo: '',
  passportExpiry: '',
  seamanBookNo: '',
  cdcNo: '',
  contractDuration: '',
  signOnDate: '',
  contractEndDate: '',
  reliefCrew: '',
  wageRate: '',
  imoNumber: '',
  documentType: 'Auto-detect',
  documentNumber: '',
  documentExpiry: '',
  documentStatus: 'Valid',
  linkedCrewMemberId: 'auto',
  aiScanDocuments: []
};

const steps = [
  { id: 1, title: 'Personal Details' },
  { id: 2, title: 'AI document scan' },
  { id: 3, title: 'Professional' }
];

const ClientCrewProfileList = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();

  const [crewRows, setCrewRows] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingCrewId, setEditingCrewId] = useState('');
  const [scanFiles, setScanFiles] = useState([]);
  const scanInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [rankFilter, setRankFilter] = useState('all');
  const [onlyPassportExpired, setOnlyPassportExpired] = useState(false);
  const [onlyCertExpired, setOnlyCertExpired] = useState(false);
  const [sortBy, setSortBy] = useState({ key: 'createdAt', dir: 'desc' });

  const fetchCrewRows = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/client/crew/manual');
      const rows = Array.isArray(response.data?.crews) ? response.data.crews : [];
      setCrewRows(rows);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to load crew list');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCrewRows();
  }, [fetchCrewRows]);

  const filteredRows = useMemo(() => {
    const q = normalizeText(searchQuery);
    const rankQ = normalizeText(rankFilter);
    return (Array.isArray(crewRows) ? crewRows : []).filter((row) => {
      const name = normalizeText(row.fullName || `${row.firstName || ''} ${row.lastName || ''}`);
      const nationality = normalizeText(row.nationality);
      const rank = normalizeText(row.rank);
      const passportExpired = isDateExpired(row.passportExpiry);
      const certExpired = isDateExpired(row.documentExpiry) || normalizeText(row.documentStatus) === 'expired';

      const matchesQuery = !q || name.includes(q) || nationality.includes(q) || rank.includes(q);
      const matchesRank = rankQ === 'all' || rank === rankQ;
      const matchesPassport = !onlyPassportExpired || passportExpired;
      const matchesCert = !onlyCertExpired || certExpired;
      return matchesQuery && matchesRank && matchesPassport && matchesCert;
    });
  }, [crewRows, onlyCertExpired, onlyPassportExpired, rankFilter, searchQuery]);

  const sortedRows = useMemo(() => {
    const rows = [...filteredRows];
    const { key, dir } = sortBy || {};
    const mul = dir === 'asc' ? 1 : -1;
    const getVal = (r) => {
      if (key === 'fullName') return String(r.fullName || '').toLowerCase();
      if (key === 'rank') return String(r.rank || '').toLowerCase();
      if (key === 'nationality') return String(r.nationality || '').toLowerCase();
      if (key === 'dateOfBirth') return new Date(r.dateOfBirth || 0).getTime();
      if (key === 'passportExpiry') return new Date(r.passportExpiry || 0).getTime();
      return new Date(r.createdAt || 0).getTime();
    };
    rows.sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      if (av < bv) return -1 * mul;
      if (av > bv) return 1 * mul;
      return 0;
    });
    return rows;
  }, [filteredRows, sortBy]);
  const dashboardStats = useMemo(() => {
    const total = filteredRows.length;
    const passportExpired = filteredRows.filter((row) => isDateExpired(row.passportExpiry)).length;
    const certExpired = filteredRows.filter((row) => isDateExpired(row.documentExpiry) || normalizeText(row.documentStatus) === 'expired').length;
    return [
      { label: 'Total Crew', value: total },
      { label: 'Passport Expired', value: passportExpired },
      { label: 'Certificates Expired', value: certExpired }
    ];
  }, [filteredRows]);

  const rankOptions = useMemo(() => {
    const ranks = new Set((Array.isArray(crewRows) ? crewRows : []).map((r) => normalizeText(r.rank)).filter(Boolean));
    return ['all', ...Array.from(ranks).sort()];
  }, [crewRows]);

  const toggleSort = (key) => {
    setSortBy((prev) => {
      if (prev?.key === key) {
        return { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      }
      return { key, dir: 'asc' };
    });
  };

  const SortIcon = ({ columnKey }) => {
    if (sortBy.key !== columnKey) return <span className="opacity-40"><ArrowUp className="h-3 w-3" /></span>;
    return sortBy.dir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />;
  };

  const onChangeField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setStep(1);
    setShowForm(false);
    setEditingCrewId('');
    setScanFiles([]);
  };

  const openAddForm = () => {
    setEditingCrewId('');
    setForm(initialForm);
    setStep(1);
    setScanFiles([]);
    setShowForm(true);
  };

  const openEditForm = (row) => {
    setEditingCrewId(String(row.id || row._id || ''));
    setForm({
      ...initialForm,
      ...row,
      aiScanDocuments: Array.isArray(row.aiScanDocuments) ? row.aiScanDocuments : [],
      linkedCrewMemberId:
        row.linkedCrewMemberId === undefined || row.linkedCrewMemberId === null ? 'auto' : String(row.linkedCrewMemberId)
    });
    setScanFiles([]);
    setStep(1);
    setShowForm(true);
  };

  const fileSig = (f) => `${f.name}::${f.size}`;

  const addScanFiles = (fileList) => {
    const next = Array.from(fileList || []);
    const added = [];
    const errs = [];
    for (const f of next) {
      if (!isAllowedScanFile(f)) {
        errs.push(`${f.name}: only PDF, JPG, PNG`);
        continue;
      }
      if (f.size > MAX_SCAN_FILE_BYTES) {
        errs.push(`${f.name}: max 10MB`);
        continue;
      }
      added.push(f);
    }
    if (errs.length) {
      toast.error(errs.slice(0, 2).join(' · ') + (errs.length > 2 ? ` (+${errs.length - 2} more)` : ''));
    }
    if (!added.length) return;

    setScanFiles((prev) => {
      const existing = new Set(prev.map(fileSig));
      const unique = added.filter((f) => {
        const s = fileSig(f);
        if (existing.has(s)) return false;
        existing.add(s);
        return true;
      });
      if (unique.length < added.length) {
        toast('Duplicate file(s) were skipped — already in the list.', { duration: 3500 });
      }
      return [...prev, ...unique];
    });
  };

  const triggerScanFilePicker = () => {
    scanInputRef.current?.click();
  };

  const removeSavedScanDoc = (idx) => {
    setForm((prev) => ({
      ...prev,
      aiScanDocuments: (prev.aiScanDocuments || []).filter((_, i) => i !== idx)
    }));
  };

  const removePendingScanFile = (idx) => {
    setScanFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const submitForm = async () => {
    const fullName = `${form.firstName || ''} ${form.lastName || ''}`.trim() || form.fullName.trim();
    if (!fullName) {
      toast.error('First name and last name are required');
      return;
    }
    try {
      setSaving(true);
      const pendingNames = new Set(scanFiles.map((f) => f.name));
      const persistedScans = (Array.isArray(form.aiScanDocuments) ? form.aiScanDocuments : []).filter(
        (d) => d && !pendingNames.has(d.name)
      );
      const payload = {
        ...form,
        fullName,
        linkedCrewMemberId: form.linkedCrewMemberId || 'auto',
        aiScanDocuments: persistedScans
      };

      let savedId = editingCrewId;
      if (editingCrewId) {
        await api.put(`/client/crew/manual/${editingCrewId}`, payload);
        toast.success('Crew profile updated');
      } else {
        const createRes = await api.post('/client/crew/manual', payload);
        savedId = createRes.data?.crew?.id || createRes.data?.crew?._id || '';
        toast.success('Crew profile created');
      }

      if (scanFiles.length > 0 && savedId) {
        const fd = new FormData();
        scanFiles.forEach((f) => fd.append('files', f));
        await api.post(`/client/crew/manual/${savedId}/ai-scans`, fd);
        toast.success('Document scans uploaded');
      }

      await fetchCrewRows();
      resetForm();
    } catch (error) {
      const apiMessage = error?.response?.data?.message;
      const apiDetail = error?.response?.data?.detail;
      toast.error(apiDetail ? `${apiMessage || 'Failed to save crew profile'}: ${apiDetail}` : (apiMessage || 'Failed to save crew profile'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this crew profile?')) return;
    try {
      await api.delete(`/client/crew/manual/${id}`);
      toast.success('Crew deleted');
      await fetchCrewRows();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete crew');
    }
  };

  const handleView = (row) => {
    navigate(`/client/crew/profile/view/${row.id}`, { state: { manualCrew: row } });
  };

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
      <div className="w-full space-y-3 px-2 text-slate-100 sm:px-3 lg:px-4">
        <div className="rounded-2xl border border-[#1b3557] bg-[radial-gradient(1200px_500px_at_20%_-10%,rgba(34,211,238,0.18),transparent_60%),radial-gradient(900px_400px_at_90%_0%,rgba(56,189,248,0.12),transparent_55%),linear-gradient(180deg,#0a213b,#071a2f)] p-4 md:p-5 text-slate-100 shadow-[0_18px_45px_rgba(3,10,20,0.45)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">Crew List</h2>
              <p className="text-sm text-slate-300">Add crew manually, then open profile using View action.</p>
            </div>
            <button
              onClick={openAddForm}
              className="inline-flex items-center gap-1 rounded-lg bg-cyan-600/90 px-3 py-2 text-xs font-semibold shadow hover:bg-cyan-500"
            >
              <Plus className="h-3.5 w-3.5" /> Add Crew
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {dashboardStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#1b3557] bg-[linear-gradient(180deg,#0a213b,#081f36)] px-4 py-3 shadow-[0_12px_26px_rgba(3,10,20,0.35)]"
            >
              <p className="text-2xl font-extrabold text-cyan-200">{stat.value}</p>
              <p className="text-[11px] uppercase tracking-wide text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#1b3557] bg-[linear-gradient(180deg,#0a213b,#071a2f)] p-3 shadow-[0_12px_28px_rgba(3,10,20,0.35)]">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name / rank / nationality..."
                className="w-full rounded-lg border border-[#24466d] bg-[#0b2745] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-400 outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={rankFilter}
                onChange={(e) => setRankFilter(e.target.value)}
                className="rounded-lg border border-[#24466d] bg-[#0b2745] px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-400"
              >
                {rankOptions.map((r) => (
                  <option key={r} value={r}>
                    {r === 'all' ? 'All Ranks' : r}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setOnlyPassportExpired((p) => !p)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  onlyPassportExpired
                    ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                    : 'border-[#24466d] bg-[#0b2745] text-slate-200 hover:bg-[#12345c]'
                }`}
              >
                Passport Expired
              </button>
              <button
                type="button"
                onClick={() => setOnlyCertExpired((p) => !p)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  onlyCertExpired
                    ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                    : 'border-[#24466d] bg-[#0b2745] text-slate-200 hover:bg-[#12345c]'
                }`}
              >
                Certificates Expired
              </button>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRankFilter('all');
                  setOnlyPassportExpired(false);
                  setOnlyCertExpired(false);
                  setSortBy({ key: 'createdAt', dir: 'desc' });
                }}
                className="rounded-lg border border-[#24466d] bg-[#0b2745] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-[#12345c]"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#1b3557] bg-[linear-gradient(180deg,#0a213b,#071a2f)] shadow-[0_14px_34px_rgba(3,10,20,0.45)]">
          <table className="w-full min-w-[980px] text-left text-xs text-slate-200">
            <thead className="bg-[#102b49] text-slate-300">
              <tr>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => toggleSort('fullName')} className="inline-flex items-center gap-1 hover:text-white">
                    Name <SortIcon columnKey="fullName" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => toggleSort('rank')} className="inline-flex items-center gap-1 hover:text-white">
                    Rank <SortIcon columnKey="rank" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => toggleSort('nationality')} className="inline-flex items-center gap-1 hover:text-white">
                    Nationality <SortIcon columnKey="nationality" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => toggleSort('dateOfBirth')} className="inline-flex items-center gap-1 hover:text-white">
                    DOB <SortIcon columnKey="dateOfBirth" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Passport</th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => toggleSort('passportExpiry')} className="inline-flex items-center gap-1 hover:text-white">
                    Passport Expiry <SortIcon columnKey="passportExpiry" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">Joining Airport</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center text-slate-300">
                    Loading crew data...
                  </td>
                </tr>
              ) : sortedRows.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center text-slate-400">
                    No results found.
                  </td>
                </tr>
              ) : (
                sortedRows.map((row) => (
                  <tr key={row.id} className="border-t border-[#1b3557] transition-colors hover:bg-[#113052]">
                    <td className="px-4 py-3 font-semibold text-slate-100">{row.fullName || '—'}</td>
                    <td className="px-4 py-3">{row.rank || '—'}</td>
                    <td className="px-4 py-3">{row.nationality || '—'}</td>
                    <td className="px-4 py-3">{formatDateOnly(row.dateOfBirth)}</td>
                    <td className="px-4 py-3">{row.phone || '—'}</td>
                    <td className="px-4 py-3">{row.email || '—'}</td>
                    <td className="px-4 py-3">{row.passportNo || '—'}</td>
                    <td className={`px-4 py-3 ${isDateExpired(row.passportExpiry) ? 'text-rose-200 font-semibold' : ''}`}>
                      {formatDateOnly(row.passportExpiry)}
                    </td>
                    <td className="px-4 py-3">{row.joiningAirport || '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleView(row)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#2d527d] bg-[#0b2745] px-2.5 py-1.5 hover:bg-[#12345c]"
                        >
                          <Eye className="h-3.5 w-3.5" /> View
                        </button>
                        <button
                          onClick={() => openEditForm(row)}
                          className="inline-flex items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-emerald-200 hover:bg-emerald-500/20"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(row.id || row._id)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-500/40 bg-red-500/10 px-2.5 py-1.5 text-red-200 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center overflow-hidden bg-[#03101f]/80 p-3 backdrop-blur-[3px] sm:p-4">
          <style>{`
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
          <div className="flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-slate-900 shadow-[0_25px_80px_-12px_rgba(15,23,42,0.35)] max-h-[92vh]">
            <div className="shrink-0 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-[#113252] sm:text-xl">
                    {editingCrewId ? 'Edit Crew Profile' : 'Add Crew'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">Step {step} of {steps.length} — complete all steps, then save.</p>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {steps.map((s) => (
                  <div
                    key={s.id}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      s.id === step
                        ? 'bg-sky-600 text-white shadow-sm'
                        : s.id < step
                          ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                          : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {s.id}. {s.title}
                  </div>
                ))}
              </div>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            {step === 1 && (
              <div className="space-y-2">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wide text-[#113252]">Personal Details</h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">First Name</label>
                      <input 
                        value={form.firstName} 
                        onChange={(e) => onChangeField('firstName', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" 
                        placeholder="e.g. John" 
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Last Name</label>
                      <input 
                        value={form.lastName} 
                        onChange={(e) => onChangeField('lastName', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" 
                        placeholder="e.g. Doe"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Date of Birth</label>
                      <input 
                        type="date" 
                        value={form.dateOfBirth} 
                        onChange={(e) => onChangeField('dateOfBirth', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" 
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Place of Birth</label>
                      <input 
                        value={form.placeOfBirth} 
                        onChange={(e) => onChangeField('placeOfBirth', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" 
                        placeholder="e.g. Mumbai, India"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Nationality</label>
                      <input 
                        value={form.nationality} 
                        onChange={(e) => onChangeField('nationality', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" 
                        placeholder="e.g. Indian"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Religion</label>
                      <input 
                        value={form.religion} 
                        onChange={(e) => onChangeField('religion', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" 
                        placeholder="e.g. Hindu"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Marital Status</label>
                      <Dropdown
                        value={form.maritalStatus}
                        onChange={(val) => onChangeField('maritalStatus', val)}
                        options={[
                          { value: 'Single', label: 'Single' },
                          { value: 'Married', label: 'Married' },
                          { value: 'Divorced', label: 'Divorced' }
                        ]}
                        placeholder="Select status"
                        className="w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Blood Group</label>
                      <Dropdown
                        value={form.bloodGroup}
                        onChange={(val) => onChangeField('bloodGroup', val)}
                        options={BLOOD_GROUPS.map(b => ({ value: b, label: b }))}
                        placeholder="Select group"
                        className="w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Home Address</label>
                      <input 
                        value={form.homeAddress} 
                        onChange={(e) => onChangeField('homeAddress', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" 
                        placeholder="Street, City, State, ZIP"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Mobile Phone</label>
                      <input 
                        type="tel" 
                        inputMode="numeric" 
                        value={form.phone} 
                        onChange={(e) => onChangeField('phone', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" 
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Personal Email</label>
                      <input 
                        type="email" 
                        value={form.email} 
                        onChange={(e) => onChangeField('email', e.target.value)} 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" 
                        placeholder="example@mail.com"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Joining Airport</label>
                      <input 
                        value={form.joiningAirport} 
                        onChange={(e) => onChangeField('joiningAirport', e.target.value)} 
                        placeholder="e.g. Mumbai International Airport (BOM)" 
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wide text-[#113252]">Upload document for AI scan</h4>
                  <p className="mt-1 text-xs text-slate-500">
                    PDF, JPG, PNG — max 10MB per file. You can browse or drag again anytime to <span className="font-semibold text-slate-600">add more files</span>; the list grows until you save.
                  </p>
                  <div
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        triggerScanFilePicker();
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerScanFilePicker();
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addScanFiles(e.dataTransfer?.files);
                    }}
                    className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/80 px-4 py-10 text-center transition hover:border-sky-400 hover:bg-sky-50/50"
                  >
                    <Upload className="mb-2 h-9 w-9 text-sky-500" />
                    <span className="text-sm font-semibold text-slate-800">Drag &amp; drop files or click to browse</span>
                    <span className="mt-1 text-xs text-slate-500">PDF, JPG, PNG — max 10MB each · add as many rounds as you need</span>
                    <input
                      ref={scanInputRef}
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                      multiple
                      onChange={(e) => {
                        addScanFiles(e.target.files);
                        e.target.value = '';
                      }}
                    />
                  </div>

                  {(form.aiScanDocuments?.length > 0 || scanFiles.length > 0) && (
                    <div className="mt-3 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-600">
                          {scanFiles.length + (form.aiScanDocuments?.length || 0)} file(s) selected
                        </p>
                        <button
                          type="button"
                          onClick={triggerScanFilePicker}
                          className="inline-flex items-center gap-1 rounded-lg border border-sky-500/60 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add more files
                        </button>
                      </div>
                      <ul className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-sm">
                        {(form.aiScanDocuments || []).map((doc, idx) => (
                          <li key={`saved-${doc.name}-${idx}`} className="flex items-center justify-between gap-2 text-slate-700">
                            <span className="flex min-w-0 items-center gap-2">
                              <FileUp className="h-4 w-4 shrink-0 text-sky-600" />
                              <span className="truncate">{doc.name}</span>
                              <span className="shrink-0 text-xs text-slate-400">{doc.size ? `${(doc.size / 1024).toFixed(1)} KB` : ''}</span>
                            </span>
                            <button type="button" onClick={() => removeSavedScanDoc(idx)} className="shrink-0 rounded p-1 text-rose-600 hover:bg-rose-50">
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                        {scanFiles.map((f, idx) => (
                          <li key={`pending-${f.name}-${idx}`} className="flex items-center justify-between gap-2 text-slate-700">
                            <span className="flex min-w-0 items-center gap-2">
                              <FileUp className="h-4 w-4 shrink-0 text-emerald-600" />
                              <span className="truncate">{f.name}</span>
                              <span className="shrink-0 text-xs text-slate-400">{(f.size / 1024).toFixed(1)} KB</span>
                            </span>
                            <button type="button" onClick={() => removePendingScanFile(idx)} className="shrink-0 rounded p-1 text-rose-600 hover:bg-rose-50">
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 md:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Link to crew member</label>
                    <Dropdown
                      value={form.linkedCrewMemberId}
                      onChange={(val) => onChangeField('linkedCrewMemberId', val)}
                      options={[
                        { value: 'auto', label: 'Auto-detect from scan' },
                        { value: '', label: 'No link' },
                        ...sortedRows
                          .filter((r) => String(r.id || r._id) !== editingCrewId)
                          .map((r) => ({
                            value: String(r.id || r._id),
                            label: r.fullName || 'Crew'
                          }))
                      ]}
                      className="w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Document Type</label>
                    <Dropdown
                      value={form.documentType}
                      onChange={(val) => onChangeField('documentType', val)}
                      options={[
                        { value: 'Auto-detect', label: 'Auto-detect' },
                        { value: 'Passport', label: 'Passport' },
                        { value: 'CDC', label: 'CDC' },
                        { value: 'Seaman\'s Book', label: 'Seaman\'s Book' },
                        { value: 'STCW Certificate', label: 'STCW Certificate' },
                        { value: 'Medical Certificate', label: 'Medical Certificate' },
                        { value: 'Flag Endorsement', label: 'Flag Endorsement' },
                        { value: 'CoC', label: 'CoC' }
                      ]}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wide text-[#113252]">Professional &amp; assignment</h4>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">RANK</label>
                    <Dropdown
                      value={form.rank}
                      onChange={(val) => onChangeField('rank', val)}
                      options={RANKS.map(r => ({ value: r, label: r }))}
                      placeholder="Select Rank"
                      className="w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">LICENSE / TITLE</label>
                    <input value={form.masterMarinerLicense} onChange={(e) => onChangeField('masterMarinerLicense', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" placeholder="e.g. Master Mariner" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">YEARS EXPERIENCE</label>
                    <input value={form.yearsExperience} onChange={(e) => onChangeField('yearsExperience', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" placeholder="e.g. 10 years" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">CDC NO</label>
                    <input value={form.cdcNo} onChange={(e) => onChangeField('cdcNo', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" placeholder="e.g. CDC-12345" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">IMO NO</label>
                    <input value={form.imoNumber} onChange={(e) => onChangeField('imoNumber', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" placeholder="e.g. 9123456" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">SIGN-ON DATE</label>
                    <input type="date" value={form.signOnDate} onChange={(e) => onChangeField('signOnDate', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">CONTRACT END DATE</label>
                    <input type="date" value={form.contractEndDate} onChange={(e) => onChangeField('contractEndDate', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">CONTRACT DURATION</label>
                    <input value={form.contractDuration} onChange={(e) => onChangeField('contractDuration', e.target.value)} placeholder="e.g. 6 months" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">RELIEF CREW</label>
                    <input value={form.reliefCrew} onChange={(e) => onChangeField('reliefCrew', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10 placeholder:text-slate-400" placeholder="e.g. Name of relief" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">WAGE RATE</label>
                    <input value={form.wageRate} onChange={(e) => onChangeField('wageRate', e.target.value)} placeholder="e.g. $8,500 / month" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10" />
                  </div>
                </div>
              </div>
            )}
            </div>

            <div className="shrink-0 border-t border-slate-200 bg-slate-50/80 px-6 py-4">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                  disabled={step === 1}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                <div className="flex justify-end gap-3">
                  {step < steps.length ? (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => Math.min(steps.length, prev + 1))}
                      className="rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition hover:bg-sky-500"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={submitForm}
                      className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500 disabled:opacity-60"
                    >
                      {saving ? 'Saving...' : 'Save Crew'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default ClientCrewProfileList;
