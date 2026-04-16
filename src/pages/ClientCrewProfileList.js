import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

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
  documentStatus: 'Valid'
};

const steps = [
  { id: 1, title: 'Personal Info' },
  { id: 2, title: 'Professional & Assignment' },
  { id: 3, title: 'Documents & Contact' }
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
  };

  const openAddForm = () => {
    setEditingCrewId('');
    setForm(initialForm);
    setStep(1);
    setShowForm(true);
  };

  const openEditForm = (row) => {
    setEditingCrewId(String(row.id || row._id || ''));
    setForm({
      ...initialForm,
      ...row
    });
    setStep(1);
    setShowForm(true);
  };

  const submitForm = async () => {
    const fullName = `${form.firstName || ''} ${form.lastName || ''}`.trim() || form.fullName.trim();
    if (!fullName) {
      toast.error('First name and last name are required');
      return;
    }
    try {
      setSaving(true);
      const payload = {
        ...form,
        fullName
      };

      if (editingCrewId) {
        await api.put(`/client/crew/manual/${editingCrewId}`, payload);
        toast.success('Crew profile updated');
      } else {
        await api.post('/client/crew/manual', payload);
        toast.success('Crew profile created');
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
      <div className="mx-auto max-w-[1500px] space-y-4 text-slate-100">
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
                    <td className="px-4 py-3">{row.dateOfBirth || '—'}</td>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-2xl text-slate-900">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-[#113252]">{editingCrewId ? 'Edit Crew Profile' : 'Add Crew Profile'}</h3>
              <button onClick={resetForm} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-6 flex items-center gap-2">
              {steps.map((s) => (
                <div
                  key={s.id}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    s.id === step ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {s.id}. {s.title}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="text-xs font-semibold text-slate-700">FIRST NAME<input value={form.firstName} onChange={(e) => onChangeField('firstName', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">LAST NAME<input value={form.lastName} onChange={(e) => onChangeField('lastName', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">DATE OF BIRTH<input type="date" value={form.dateOfBirth} onChange={(e) => onChangeField('dateOfBirth', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">PLACE OF BIRTH<input value={form.placeOfBirth} onChange={(e) => onChangeField('placeOfBirth', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">NATIONALITY<input value={form.nationality} onChange={(e) => onChangeField('nationality', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">RELIGION<input value={form.religion} onChange={(e) => onChangeField('religion', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">MARITAL STATUS
                  <select value={form.maritalStatus} onChange={(e) => onChangeField('maritalStatus', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500">
                    <option value="">Select</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                  </select>
                </label>
                <label className="text-xs font-semibold text-slate-700">BLOOD GROUP<input value={form.bloodGroup} onChange={(e) => onChangeField('bloodGroup', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700 md:col-span-2">HOME ADDRESS<input value={form.homeAddress} onChange={(e) => onChangeField('homeAddress', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <label className="text-xs font-semibold text-slate-700">RANK<input value={form.rank} onChange={(e) => onChangeField('rank', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">LICENSE / TITLE<input value={form.masterMarinerLicense} onChange={(e) => onChangeField('masterMarinerLicense', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">YEARS EXPERIENCE<input value={form.yearsExperience} onChange={(e) => onChangeField('yearsExperience', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">CDC NO<input value={form.cdcNo} onChange={(e) => onChangeField('cdcNo', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">IMO NO<input value={form.imoNumber} onChange={(e) => onChangeField('imoNumber', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">JOINING AIRPORT<input value={form.joiningAirport} onChange={(e) => onChangeField('joiningAirport', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">SIGN-ON DATE<input type="date" value={form.signOnDate} onChange={(e) => onChangeField('signOnDate', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">CONTRACT END DATE<input type="date" value={form.contractEndDate} onChange={(e) => onChangeField('contractEndDate', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">CONTRACT DURATION<input value={form.contractDuration} onChange={(e) => onChangeField('contractDuration', e.target.value)} placeholder="e.g. 6 months" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">RELIEF CREW<input value={form.reliefCrew} onChange={(e) => onChangeField('reliefCrew', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">WAGE RATE<input value={form.wageRate} onChange={(e) => onChangeField('wageRate', e.target.value)} placeholder="e.g. $8,500 / month" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <label className="text-xs font-semibold text-slate-700">PHONE<input value={form.phone} onChange={(e) => onChangeField('phone', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">EMAIL<input value={form.email} onChange={(e) => onChangeField('email', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">PASSPORT NO<input value={form.passportNo} onChange={(e) => onChangeField('passportNo', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">PASSPORT EXPIRY<input type="date" value={form.passportExpiry} onChange={(e) => onChangeField('passportExpiry', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">SEAMAN BOOK NO<input value={form.seamanBookNo} onChange={(e) => onChangeField('seamanBookNo', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">DOCUMENT TYPE
                  <select value={form.documentType} onChange={(e) => onChangeField('documentType', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500">
                    <option value="Auto-detect">Auto-detect</option>
                    <option value="Passport">Passport</option>
                    <option value="CDC">CDC</option>
                    <option value="Seaman's Book">Seaman's Book</option>
                    <option value="STCW Certificate">STCW Certificate</option>
                    <option value="Medical Certificate">Medical Certificate</option>
                    <option value="Flag Endorsement">Flag Endorsement</option>
                    <option value="CoC">CoC</option>
                  </select>
                </label>
                <label className="text-xs font-semibold text-slate-700">DOCUMENT NUMBER<input value={form.documentNumber} onChange={(e) => onChangeField('documentNumber', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">DOCUMENT EXPIRY<input type="date" value={form.documentExpiry} onChange={(e) => onChangeField('documentExpiry', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500" /></label>
                <label className="text-xs font-semibold text-slate-700">DOCUMENT STATUS
                  <select value={form.documentStatus} onChange={(e) => onChangeField('documentStatus', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-sky-500">
                    <option value="Valid">Valid</option>
                    <option value="Expiring">Expiring</option>
                    <option value="Expired">Expired</option>
                  </select>
                </label>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                disabled={step === 1}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              {step < steps.length ? (
                <button onClick={() => setStep((prev) => Math.min(steps.length, prev + 1))} className="rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">
                  Next
                </button>
              ) : (
                <button disabled={saving} onClick={submitForm} className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60">
                  {saving ? 'Saving...' : 'Save Crew'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default ClientCrewProfileList;
