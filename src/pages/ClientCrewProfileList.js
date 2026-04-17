import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, FileUp, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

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

  const sortedRows = useMemo(
    () => [...crewRows].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()),
    [crewRows]
  );
  const dashboardStats = useMemo(() => {
    const total = sortedRows.length;
    const withEmail = sortedRows.filter((row) => String(row.email || '').trim()).length;
    const withPassport = sortedRows.filter((row) => String(row.passportNo || '').trim()).length;
    const withPhone = sortedRows.filter((row) => String(row.phone || '').trim()).length;

    return [
      { label: 'Total Crew', value: total },
      { label: 'With Email', value: withEmail },
      { label: 'With Passport', value: withPassport },
      { label: 'With Phone', value: withPhone }
    ];
  }, [sortedRows]);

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
      toast.error(error?.response?.data?.message || 'Failed to save crew profile');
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
      <div className="mx-auto w-full max-w-[1500px] space-y-4 px-3 text-slate-100 sm:px-4">
        <div className="rounded-2xl border border-[#1b3557] bg-gradient-to-r from-[#0a213b] to-[#0b2a4a] p-4 md:p-5 text-slate-100 shadow-[0_14px_35px_rgba(3,10,20,0.35)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">Crew List</h2>
              <p className="text-sm text-slate-300">Add crew manually, then open profile using View action.</p>
            </div>
            <button
              onClick={openAddForm}
              className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold shadow hover:bg-cyan-500"
            >
              <Plus className="h-3.5 w-3.5" /> Add Crew
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-[#1b3557] bg-[#0a213b] px-4 py-3 shadow-[0_10px_20px_rgba(3,10,20,0.25)]">
              <p className="text-2xl font-bold text-cyan-300">{stat.value}</p>
              <p className="text-xs text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#1b3557] bg-[#0a213b] shadow-[0_10px_25px_rgba(3,10,20,0.25)]">
          <table className="w-full min-w-[1120px] text-left text-xs text-slate-200">
            <thead className="bg-[#102b49] text-slate-300">
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Rank</th>
                <th className="px-4 py-3 font-semibold">Nationality</th>
                <th className="px-4 py-3 font-semibold">DOB</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Passport</th>
                <th className="px-4 py-3 font-semibold">Joining Airport</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-slate-300">
                    Loading crew data...
                  </td>
                </tr>
              ) : sortedRows.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-slate-400">
                    No crew added yet.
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
        <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center overflow-y-auto bg-[#03101f]/75 p-4 backdrop-blur-[2px] sm:p-6">
          <div className="my-auto flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-slate-900 shadow-[0_25px_80px_-12px_rgba(15,23,42,0.35)]">
            <div className="shrink-0 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#113252] sm:text-2xl">
                    {editingCrewId ? 'Edit Crew Profile' : 'Add Crew'}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">Step {step} of {steps.length} — complete all steps, then save.</p>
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
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {steps.map((s) => (
                  <div
                    key={s.id}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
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

            <div className="max-h-[min(68vh,580px)] overflow-y-auto overscroll-contain px-6 py-6">
            {step === 1 && (
              <div className="space-y-2">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wide text-[#113252]">Personal Details</h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <label className="text-xs font-semibold text-slate-700">
                      First Name
                      <input value={form.firstName} onChange={(e) => onChangeField('firstName', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Last Name
                      <input value={form.lastName} onChange={(e) => onChangeField('lastName', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Date of Birth
                      <input type="date" value={form.dateOfBirth} onChange={(e) => onChangeField('dateOfBirth', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Place of Birth
                      <input value={form.placeOfBirth} onChange={(e) => onChangeField('placeOfBirth', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Nationality
                      <input value={form.nationality} onChange={(e) => onChangeField('nationality', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Religion
                      <input value={form.religion} onChange={(e) => onChangeField('religion', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Marital Status
                      <select value={form.maritalStatus} onChange={(e) => onChangeField('maritalStatus', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500">
                        <option value="">Select</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Divorced</option>
                      </select>
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Blood Group
                      <select value={form.bloodGroup} onChange={(e) => onChangeField('bloodGroup', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500">
                        <option value="">Select</option>
                        {BLOOD_GROUPS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                      Home Address
                      <input value={form.homeAddress} onChange={(e) => onChangeField('homeAddress', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Mobile Phone
                      <input type="tel" inputMode="numeric" value={form.phone} onChange={(e) => onChangeField('phone', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700">
                      Personal Email
                      <input type="email" value={form.email} onChange={(e) => onChangeField('email', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
                    <label className="text-xs font-semibold text-slate-700 md:col-span-2">
                      Joining Airport
                      <input value={form.joiningAirport} onChange={(e) => onChangeField('joiningAirport', e.target.value)} placeholder="e.g. Mumbai International Airport" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" />
                    </label>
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
                  <label className="text-xs font-semibold text-slate-700">
                    Link to crew member
                    <select
                      value={form.linkedCrewMemberId}
                      onChange={(e) => onChangeField('linkedCrewMemberId', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500"
                    >
                      <option value="auto">Auto-detect from scan</option>
                      <option value="">No link</option>
                      {sortedRows
                        .filter((r) => String(r.id || r._id) !== editingCrewId)
                        .map((r) => (
                          <option key={r.id || r._id} value={String(r.id || r._id)}>
                            {r.fullName || 'Crew'}
                          </option>
                        ))}
                    </select>
                  </label>
                  <label className="text-xs font-semibold text-slate-700">
                    Document Type
                    <select value={form.documentType} onChange={(e) => onChangeField('documentType', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500">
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
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wide text-[#113252]">Professional &amp; assignment</h4>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <label className="text-xs font-semibold text-slate-700">RANK<input value={form.rank} onChange={(e) => onChangeField('rank', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">LICENSE / TITLE<input value={form.masterMarinerLicense} onChange={(e) => onChangeField('masterMarinerLicense', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">YEARS EXPERIENCE<input value={form.yearsExperience} onChange={(e) => onChangeField('yearsExperience', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">CDC NO<input value={form.cdcNo} onChange={(e) => onChangeField('cdcNo', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">IMO NO<input value={form.imoNumber} onChange={(e) => onChangeField('imoNumber', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">SIGN-ON DATE<input type="date" value={form.signOnDate} onChange={(e) => onChangeField('signOnDate', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">CONTRACT END DATE<input type="date" value={form.contractEndDate} onChange={(e) => onChangeField('contractEndDate', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">CONTRACT DURATION<input value={form.contractDuration} onChange={(e) => onChangeField('contractDuration', e.target.value)} placeholder="e.g. 6 months" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">RELIEF CREW<input value={form.reliefCrew} onChange={(e) => onChangeField('reliefCrew', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">WAGE RATE<input value={form.wageRate} onChange={(e) => onChangeField('wageRate', e.target.value)} placeholder="e.g. $8,500 / month" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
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
