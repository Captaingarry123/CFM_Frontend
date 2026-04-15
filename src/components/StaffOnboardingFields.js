import { Eye, EyeOff } from 'lucide-react';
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
  // IMPORTANT:
  // "Lifetime access" must be an explicit choice, not inferred from an empty Validity-To.
  // Otherwise selecting "Active" but leaving Validity-To empty would incorrectly behave as lifetime.
  const inferPreset = () => {
    if (staffForm.accountStatusKind === 'inactive_pending') return 'inactive_pending';
    if (staffForm.accountAccessPreset === 'lifetime') return 'lifetime';
    if (staffForm.accountAccessPreset === 'active') return 'active';
    // Backward compatibility for existing staff records: if Validity-To is empty, treat as lifetime.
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

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3">
          Staff / Requestor Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              required
              value={staffForm.fullName}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, fullName: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Employee ID</label>
            <input
              type="text"
              value={staffForm.employeeId}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, employeeId: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="Employee ID"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
            <input
              type="text"
              value={staffForm.department}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, department: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="e.g. Technical, Operations"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Designation / Role *</label>
            <input
              type="text"
              required
              value={staffForm.designation}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, designation: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="Designation"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Direct Supervisor</label>
            <input
              type="text"
              value={staffForm.directSupervisor}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, directSupervisor: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="Supervisor name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Supervisor Email</label>
            <input
              type="email"
              value={staffForm.supervisorEmail}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, supervisorEmail: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="supervisor@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Request</label>
            <input
              type="date"
              value={staffForm.dateOfRequest}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, dateOfRequest: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Go-Live Date</label>
            <input
              type="date"
              value={staffForm.expectedGoLiveDate}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, expectedGoLiveDate: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Official Email (for login) *</label>
            <input
              type="email"
              required
              value={staffForm.email}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="name@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
            <input
              type="tel"
              required
              value={staffForm.phone}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, phone: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="Phone"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Department portal *</label>
            <div className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-700">
              {departmentLabel}
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Department is fixed from the card where Add is clicked.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3">
          Crewdex Login Credentials Setup
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {passwordRequired ? 'Initial password *' : 'New password (optional)'}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required={passwordRequired}
                minLength={passwordRequired ? 8 : undefined}
                value={staffForm.password}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, password: e.target.value }))}
                className="w-full px-3 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
                placeholder={passwordRequired ? 'Set initial password' : 'Leave blank to keep current'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <p className="mt-1 text-xs text-gray-500">{PASSWORD_POLICY_DESCRIPTION}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Temporary Password Set By</label>
            <input
              type="text"
              value={staffForm.temporaryPasswordSetBy}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, temporaryPasswordSetBy: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="e.g. Admin name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password Communicated Via</label>
            <input
              type="text"
              value={staffForm.passwordCommunicatedVia}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, passwordCommunicatedVia: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
              placeholder="e.g. Email, HR handover"
            />
          </div>

          <div className="md:col-span-2">
            <span className="block text-sm font-semibold text-gray-700 mb-2">Account Status</span>
            <div className="flex flex-wrap items-center gap-5">
              {[
                { value: 'active', label: 'Active' },
                { value: 'inactive_pending', label: 'Inactive (pending approval)' },
                { value: 'lifetime', label: 'Lifetime access' },
              ].map((opt) => (
                <label key={opt.value} className="inline-flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                  <input
                    type="radio"
                    name="staffAccountStatusPreset"
                    checked={accessPreset === opt.value}
                    onChange={() => {
                      if (opt.value === 'lifetime') {
                        setStaffForm((prev) => ({
                          ...prev,
                          accountStatusKind: 'active',
                          accountAccessPreset: 'lifetime',
                          loginValidityTo: ''
                        }));
                        return;
                      }
                      if (opt.value === 'active') {
                        setStaffForm((prev) => ({
                          ...prev,
                          accountStatusKind: 'active',
                          accountAccessPreset: 'active'
                        }));
                        return;
                      }
                      setStaffForm((prev) => ({
                        ...prev,
                        accountStatusKind: opt.value,
                        accountAccessPreset: undefined
                      }));
                    }}
                    className="h-4 w-4 text-primary-600 border-gray-300"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Login Validity From</label>
            <input
              type="date"
              value={staffForm.loginValidityFrom}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, loginValidityFrom: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Login Validity To</label>
            <input
              type="date"
              value={staffForm.loginValidityTo}
              onChange={(e) => setStaffForm((prev) => ({ ...prev, loginValidityTo: e.target.value }))}
              disabled={lifetimeAccess}
              className={`w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-700 ${
                lifetimeAccess ? 'opacity-60 cursor-not-allowed bg-gray-50' : ''
              }`}
            />
            <p className="mt-1 text-xs text-gray-500">
              If set, staff can login until end of that day. If Lifetime access is enabled, there is no expiry.
            </p>
          </div>

          <div className="md:col-span-2">
            <span className="block text-sm font-semibold text-gray-700 mb-2">
              Password reset required on first login
            </span>
            <div className="flex gap-6">
              <label className="inline-flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <input
                  type="radio"
                  name="staffMustChangePw"
                  checked={staffForm.mustChangePassword === true}
                  onChange={() => setStaffForm((prev) => ({ ...prev, mustChangePassword: true }))}
                  className="h-4 w-4 text-primary-600 border-gray-300"
                />
                Yes
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <input
                  type="radio"
                  name="staffMustChangePw"
                  checked={staffForm.mustChangePassword === false}
                  onChange={() => setStaffForm((prev) => ({ ...prev, mustChangePassword: false }))}
                  className="h-4 w-4 text-primary-600 border-gray-300"
                />
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Assign vessel</label>
        <div className="max-h-44 overflow-y-auto border border-gray-300 rounded-lg bg-white p-2.5 space-y-2">
          {vessels.map((v) => {
            const checked =
              Array.isArray(staffForm.responsibilityVessel) && staffForm.responsibilityVessel.includes(String(v._id));
            return (
              <label key={v._id} className="flex items-start gap-2 cursor-pointer">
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
                  className="mt-1 h-4 w-4 text-primary-600 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">
                  {v.name}
                  {v.fleetName ? ` · ${v.fleetName}` : ''}
                </span>
              </label>
            );
          })}
          {vessels.length === 0 && <p className="text-xs text-gray-500">No vessels available.</p>}
        </div>
      </div>
    </div>
  );
}
