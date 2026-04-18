import { Eye, EyeOff, User, Lock, Ship, Building, Briefcase, Mail, Phone, Calendar, Hash, ShieldCheck, Link } from 'lucide-react';
import { PASSWORD_POLICY_DESCRIPTION } from '../utils/passwordPolicy';

/**
 * Add / Edit Staff: requestor details + Crewdex login credential setup (admin UI).
 */
export default function StaffOnboardingFields({
  staffForm,
  setStaffForm,
  showPassword,
  setShowPassword,
  passwordRequired,
  selectedStaffClient,
  flattenClientVessels,
}) {
  const vessels = selectedStaffClient ? flattenClientVessels(selectedStaffClient._id) : [];
  
  const inferPreset = () => {
    if (staffForm.accountStatusKind === 'inactive_pending') return 'inactive_pending';
    if (staffForm.accountAccessPreset === 'lifetime') return 'lifetime';
    if (staffForm.accountAccessPreset === 'active') return 'active';
    return staffForm.loginValidityTo ? 'active' : 'lifetime';
  };

  const accessPreset = inferPreset();
  const lifetimeAccess = accessPreset === 'lifetime';
  const departmentLabel =
    staffForm.departmentCategory === 'HR_Crewing'
      ? 'HR / Crewing'
      : staffForm.departmentCategory === 'Technical'
      ? 'Operational / Technical'
      : staffForm.departmentCategory === 'Finance'
      ? 'Finance'
      : staffForm.departmentCategory === 'Administration'
      ? 'QHSE Department'
      : staffForm.departmentCategory === 'Warehouse'
      ? 'Warehouse'
      : staffForm.departmentCategory === 'Purchasing'
      ? 'Purchasing Dept'
      : 'Not selected';

  const inputClass = "w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-[3px] focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm shadow-slate-100/50 hover:border-slate-300";
  const labelClass = "block text-[13px] font-bold text-slate-600 mb-1.5 ml-1 uppercase tracking-wider";

  return (
    <div className="space-y-8 bg-[#fbfbfe] p-2 rounded-2xl">
      {/* 1. Staff / Requestor Details section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-left">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-[15px] font-bold text-slate-900">
              Staff / Requestor Details
            </h4>
            <p className="text-xs font-medium text-slate-500">Provide personal and organizational details</p>
          </div>
        </div>
        
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <div>
            <label className={labelClass}>Full Name <span className="text-rose-500">*</span></label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                required
                value={staffForm.fullName}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, fullName: e.target.value }))}
                className={inputClass}
                placeholder="Full name"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Employee ID</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Hash className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={staffForm.employeeId}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, employeeId: e.target.value }))}
                className={inputClass}
                placeholder="Employee ID"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Department</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Building className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={staffForm.department}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, department: e.target.value }))}
                className={inputClass}
                placeholder="e.g. Technical, Operations"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Designation / Role <span className="text-rose-500">*</span></label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Briefcase className="h-4 w-4" />
              </div>
              <input
                type="text"
                required
                value={staffForm.designation}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, designation: e.target.value }))}
                className={inputClass}
                placeholder="Designation"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Direct Supervisor</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={staffForm.directSupervisor}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, directSupervisor: e.target.value }))}
                className={inputClass}
                placeholder="Supervisor name"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Supervisor Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                value={staffForm.supervisorEmail}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, supervisorEmail: e.target.value }))}
                className={inputClass}
                placeholder="supervisor@company.com"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Date of Request</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Calendar className="h-4 w-4" />
              </div>
              <input
                type="date"
                value={staffForm.dateOfRequest}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, dateOfRequest: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Expected Go-Live Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Calendar className="h-4 w-4" />
              </div>
              <input
                type="date"
                value={staffForm.expectedGoLiveDate}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, expectedGoLiveDate: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>
          
          <div className="md:col-span-2">
            <label className={labelClass}>Official Email (for login) <span className="text-rose-500">*</span></label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                required
                value={staffForm.email}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, email: e.target.value }))}
                className={inputClass}
                placeholder="name@company.com"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Phone <span className="text-rose-500">*</span></label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="h-4 w-4" />
              </div>
              <input
                type="tel"
                required
                value={staffForm.phone}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, phone: e.target.value }))}
                className={inputClass}
                placeholder="Phone number"
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Department Portal <span className="text-rose-500">*</span></label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-500">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className={`${inputClass} !bg-emerald-50/50 !border-emerald-100 !text-emerald-800 flex items-center`}>
                {departmentLabel}
              </div>
            </div>
            <p className="mt-1.5 ml-1 text-[11px] font-semibold text-slate-500">
              Fixed from the card where Add is clicked.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Login Credentials Setup */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-left">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-[15px] font-bold text-slate-900">
              Crewdex Login Credentials Setup
            </h4>
            <p className="text-xs font-medium text-slate-500">Configure account access, validity and security</p>
          </div>
        </div>
        
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          <div>
            <label className={labelClass}>
              {passwordRequired ? 'Initial password *' : 'New password (optional)'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-4 w-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required={passwordRequired}
                minLength={passwordRequired ? 8 : undefined}
                value={staffForm.password}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, password: e.target.value }))}
                className={inputClass}
                placeholder={passwordRequired ? 'Set initial password' : 'Leave blank to keep current'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                style={{ paddingRight: '2px' }}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <p className="mt-1.5 ml-1 text-[11px] font-medium text-slate-500">{PASSWORD_POLICY_DESCRIPTION}</p>
          </div>

          <div>
            <label className={labelClass}>Temporary Password Set By</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={staffForm.temporaryPasswordSetBy}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, temporaryPasswordSetBy: e.target.value }))}
                className={inputClass}
                placeholder="e.g. Admin name"
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Password Communicated Via</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Link className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={staffForm.passwordCommunicatedVia}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, passwordCommunicatedVia: e.target.value }))}
                className={inputClass}
                placeholder="e.g. Email, HR handover"
              />
            </div>
          </div>

          <div className="md:col-span-2 mt-2">
            <span className={labelClass}>Account Status</span>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
              {[
                { value: 'active', label: 'Active', activeBg: 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500 text-emerald-800' },
                { value: 'inactive_pending', label: 'Inactive (Pending)', activeBg: 'bg-amber-50 border-amber-500 ring-1 ring-amber-500 text-amber-800' },
                { value: 'lifetime', label: 'Lifetime Access', activeBg: 'bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500 text-indigo-800' },
              ].map((opt) => {
                const isSelected = accessPreset === opt.value;
                return (
                  <label 
                    key={opt.value} 
                    className={`flex-1 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200 cursor-pointer transition-all ${isSelected ? opt.activeBg : 'bg-white hover:bg-slate-50 text-slate-700'}`}
                  >
                    <input
                      type="radio"
                      name="staffAccountStatusPreset"
                      checked={isSelected}
                      onChange={() => {
                        if (opt.value === 'lifetime') {
                          setStaffForm((prev) => ({ ...prev, accountStatusKind: 'active', accountAccessPreset: 'lifetime', loginValidityTo: '' }));
                          return;
                        }
                        if (opt.value === 'active') {
                          setStaffForm((prev) => ({ ...prev, accountStatusKind: 'active', accountAccessPreset: 'active' }));
                          return;
                        }
                        setStaffForm((prev) => ({ ...prev, accountStatusKind: opt.value, accountAccessPreset: undefined }));
                      }}
                      className="h-4 w-4 cursor-pointer"
                      style={{ accentColor: isSelected ? 'inherit' : undefined }}
                    />
                    <span className="text-[13.5px] font-bold">{opt.label}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <div>
            <label className={labelClass}>Login Validity From</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Calendar className="h-4 w-4" />
              </div>
              <input
                type="date"
                value={staffForm.loginValidityFrom}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, loginValidityFrom: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Login Validity To</label>
            <div className="relative">
              <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none ${lifetimeAccess ? 'text-slate-300' : 'text-slate-400'}`}>
                <Calendar className="h-4 w-4" />
              </div>
              <input
                type="date"
                value={staffForm.loginValidityTo}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, loginValidityTo: e.target.value }))}
                disabled={lifetimeAccess}
                className={`${inputClass} ${lifetimeAccess ? 'opacity-60 !bg-slate-100 cursor-not-allowed !text-slate-400 border-dashed' : ''}`}
              />
            </div>
            <p className="mt-1.5 ml-1 text-[11px] font-medium text-slate-500">
              {lifetimeAccess ? 'No expiry for Lifetime Access.' : 'Valid until the end of the selected day.'}
            </p>
          </div>

          <div className="md:col-span-2 pt-2 border-t border-slate-100 mt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-[14px] font-bold text-slate-900 leading-tight">Password Reset Required</span>
                <span className="text-[12px] text-slate-500 font-medium mt-0.5 inline-block">Force user to change their password on first login</span>
              </div>
              <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                <label className={`cursor-pointer px-5 py-2 rounded-lg text-[13px] font-bold transition-all ${staffForm.mustChangePassword === true ? 'bg-white shadow-sm text-blue-700 ring-1 ring-slate-200/50' : 'text-slate-500 hover:text-slate-700'}`}>
                  <input
                    type="radio"
                    name="staffMustChangePw"
                    checked={staffForm.mustChangePassword === true}
                    onChange={() => setStaffForm((prev) => ({ ...prev, mustChangePassword: true }))}
                    className="sr-only"
                  />
                  Yes
                </label>
                <label className={`cursor-pointer px-5 py-2 rounded-lg text-[13px] font-bold transition-all ${staffForm.mustChangePassword === false ? 'bg-white shadow-sm text-slate-800 ring-1 ring-slate-200/50' : 'text-slate-500 hover:text-slate-700'}`}>
                  <input
                    type="radio"
                    name="staffMustChangePw"
                    checked={staffForm.mustChangePassword === false}
                    onChange={() => setStaffForm((prev) => ({ ...prev, mustChangePassword: false }))}
                    className="sr-only"
                  />
                  No
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Assign Vessel */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-left">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-teal-100 text-teal-600 p-2 rounded-lg">
              <Ship className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold text-slate-900">
                Assigned Vessels
              </h4>
              <p className="text-xs font-medium text-slate-500">Select which vessels this staff member can access</p>
            </div>
          </div>
          <span className="bg-white text-slate-700 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-200 shadow-sm">
            {vessels.length} available
          </span>
        </div>
        
        <div className="p-5">
          <div className="max-h-56 overflow-y-auto border border-slate-200 rounded-xl bg-slate-50/50 p-2 space-y-1.5">
            {vessels.map((v) => {
              const checked = Array.isArray(staffForm.responsibilityVessel) && staffForm.responsibilityVessel.includes(String(v._id));
              return (
                <label key={v._id} className={`flex items-center gap-3 cursor-pointer p-3 rounded-xl border transition-all ${checked ? 'bg-blue-50/80 border-blue-200/70 shadow-sm' : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50'}`}>
                  <div className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        const id = String(v._id);
                        setStaffForm((prev) => {
                          const selected = Array.isArray(prev.responsibilityVessel) ? [...prev.responsibilityVessel] : [];
                          if (e.target.checked) {
                            if (!selected.includes(id)) selected.push(id);
                            return { ...prev, responsibilityVessel: selected };
                          }
                          return { ...prev, responsibilityVessel: selected.filter((x) => x !== id) };
                        });
                      }}
                      className="peer h-[18px] w-[18px] cursor-pointer appearance-none rounded border-2 border-slate-300 bg-white checked:border-blue-600 checked:bg-blue-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                    <svg className={`absolute w-[12px] h-[12px] text-white pointer-events-none transition-opacity ${checked ? 'opacity-100' : 'opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-[14px] font-bold ${checked ? 'text-blue-900' : 'text-slate-700'}`}>
                      {v.name}
                    </span>
                    {v.fleetName && (
                      <span className="text-[11px] font-bold text-slate-400 mt-[2px] uppercase tracking-wide">
                        {v.fleetName}
                      </span>
                    )}
                  </div>
                </label>
              );
            })}
            {vessels.length === 0 && (
              <div className="py-8 flex flex-col items-center justify-center text-center">
                <div className="bg-slate-100 p-3 rounded-full mb-3">
                  <Ship className="h-6 w-6 text-slate-400" />
                </div>
                <p className="text-[14px] font-bold text-slate-600">No vessels available</p>
                <p className="text-xs font-medium text-slate-500 mt-1">Add vessels to this client first</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
