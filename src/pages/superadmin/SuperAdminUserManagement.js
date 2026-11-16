import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  KeyRound,
  Edit2,
  Building,
  Ship,
  Lock,
  UserCheck,
  UserX,
  X,
  AlertTriangle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';

export default function SuperAdminUserManagement({ onReload }) {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals
  const [createModal, setCreateModal] = useState({
    open: false,
    form: {
      userType: 'Staff',
      fullName: '',
      email: '',
      password: '',
      role: 'crewing_officer',
      designation: 'Crewing Officer',
      departmentCategory: 'HR_Crewing',
    },
  });

  const [editModal, setEditModal] = useState({
    open: false,
    user: null,
    form: {
      fullName: '',
      email: '',
      role: '',
      designation: '',
      departmentCategory: '',
    },
  });

  const [resetModal, setResetModal] = useState({
    open: false,
    user: null,
    newPassword: '',
  });

  const [confirmToggleModal, setConfirmToggleModal] = useState({
    open: false,
    user: null,
  });

  const [saving, setSaving] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await superAdminService.getUsers({ q: search });
      setUsers(res.users || []);
    } catch (err) {
      toast.error('Failed to load user list');
    } finally {
      setLoading(false);
    }
  };

  const loadRoles = async () => {
    try {
      const res = await superAdminService.getRoles();
      setRoles(res || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadUsers();
    loadRoles();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadUsers();
  };

  const filteredUsers = users.filter((u) => {
    const matchesType = typeFilter === 'ALL' || u.userType?.toLowerCase() === typeFilter.toLowerCase();
    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && u.isActive) ||
      (statusFilter === 'INACTIVE' && !u.isActive);

    const matchesSearch =
      !search ||
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.designation?.toLowerCase().includes(search.toLowerCase()) ||
      u.role?.toLowerCase().includes(search.toLowerCase());

    return matchesType && matchesStatus && matchesSearch;
  });

  // Toggle user status
  const handleConfirmToggle = async () => {
    const { user } = confirmToggleModal;
    if (!user) return;
    setSaving(true);
    try {
      const res = await superAdminService.toggleUserStatus(user._id, user.userType);
      toast.success(res.message);
      setConfirmToggleModal({ open: false, user: null });
      loadUsers();
      if (onReload) onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to toggle status');
    } finally {
      setSaving(false);
    }
  };

  // Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    const { user, newPassword } = resetModal;
    if (!user || !newPassword) return;

    setSaving(true);
    try {
      const res = await superAdminService.resetPassword(user._id, newPassword, user.userType);
      toast.success(res.message);
      setResetModal({ open: false, user: null, newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setSaving(false);
    }
  };

  // Edit user
  const handleEditUser = async (e) => {
    e.preventDefault();
    const { user, form } = editModal;
    if (!user) return;

    setSaving(true);
    try {
      await superAdminService.updateUser(user._id, {
        userType: user.userType,
        ...form,
      });
      toast.success('User updated successfully');
      setEditModal({ open: false, user: null, form: {} });
      loadUsers();
      if (onReload) onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update user');
    } finally {
      setSaving(false);
    }
  };

  // Create user
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await superAdminService.createUser(createModal.form);
      toast.success('User account created successfully');
      setCreateModal({
        open: false,
        form: {
          userType: 'Staff',
          fullName: '',
          email: '',
          password: '',
          role: 'crewing_officer',
          designation: 'Crewing Officer',
          departmentCategory: 'HR_Crewing',
        },
      });
      loadUsers();
      if (onReload) onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create user');
    } finally {
      setSaving(false);
    }
  };

  const getUserTypeBadge = (type) => {
    switch (type) {
      case 'Admin':
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">ADMIN</span>;
      case 'Client':
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">CLIENT</span>;
      case 'Staff':
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">STAFF</span>;
      case 'VesselUser':
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-sky-500/20 text-sky-400 border border-sky-500/30">VESSEL</span>;
      default:
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-800 text-slate-300">{type}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" />
            Centralized User & Role Management
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage all registered administrators, corporate clients, staff members, and vessel accounts
          </p>
        </div>

        {/* Total Users Counter */}
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
            Total Users: <span className="text-amber-400 font-bold">{users.length}</span>
          </div>
        </div>
      </div>
          {/* Search & Filter Bar */}
          <form
            onSubmit={handleSearch}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center gap-4 justify-between"
          >
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users by name, email, role..."
                className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="ALL">All Account Types</option>
                <option value="ADMIN">Admins Only</option>
                <option value="CLIENT">Clients Only</option>
                <option value="STAFF">Staff Only</option>
                <option value="VESSELUSER">Vessel Logins Only</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active Only</option>
                <option value="INACTIVE">Deactivated Only</option>
              </select>
            </div>
          </form>

          {/* Users Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/60 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">User & Email</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Role / Designation</th>
                    <th className="py-3 px-4">Portal Category</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Last Login</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        No registered users match the search criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => (
                      <tr
                        key={`${u.userType}-${u._id}`}
                        className={`hover:bg-slate-800/40 transition-colors ${
                          !u.isActive ? 'bg-red-950/10 opacity-70' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="font-semibold text-white flex items-center gap-2">
                            <span>{u.name || 'Unnamed User'}</span>
                            {u.email === 'superadmin@gmail.com' && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold uppercase tracking-wider">
                                ROOT
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{u.email}</div>
                        </td>

                        <td className="py-3 px-4">{getUserTypeBadge(u.userType)}</td>

                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-200">{u.designation || u.role}</div>
                          {u.clientName && (
                            <div className="text-[10px] text-slate-500">Org: {u.clientName}</div>
                          )}
                          {u.vesselName && (
                            <div className="text-[10px] text-sky-400">Ship: {u.vesselName}</div>
                          )}
                        </td>

                        <td className="py-3 px-4">
                          <span className="text-[11px] text-slate-300 px-2 py-0.5 rounded bg-slate-800/80">
                            {u.portalCategory || 'General'}
                          </span>
                        </td>

                        <td className="py-3 px-4">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              u.isActive
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}
                          >
                            {u.isActive ? 'ACTIVE' : 'DEACTIVATED'}
                          </span>
                        </td>

                        <td className="py-3 px-4 text-slate-400 text-[11px]">
                          {u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : 'Never'}
                        </td>

                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {/* Edit */}
                            <button
                              onClick={() =>
                                setEditModal({
                                  open: true,
                                  user: u,
                                  form: {
                                    fullName: u.name,
                                    email: u.email,
                                    role: u.role,
                                    designation: u.designation,
                                    departmentCategory: u.portalCategory,
                                  },
                                })
                              }
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                              title="Edit User"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            {/* Reset Password */}
                            <button
                              onClick={() => setResetModal({ open: true, user: u, newPassword: '' })}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 transition-colors"
                              title="Reset Password"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                            </button>

                            {/* Activate / Deactivate */}
                            {u.canDelete && (
                              <button
                                onClick={() => setConfirmToggleModal({ open: true, user: u })}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  u.isActive
                                    ? 'bg-red-950/40 hover:bg-red-900/60 text-red-400'
                                    : 'bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-400'
                                }`}
                                title={u.isActive ? 'Deactivate User' : 'Activate User'}
                              >
                                {u.isActive ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

      {/* Confirmation Modal for Toggle Status */}
      {confirmToggleModal.open && confirmToggleModal.user && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="p-2 rounded-xl bg-amber-500/10">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">
                {confirmToggleModal.user.isActive ? 'Deactivate User Account' : 'Reactivate User Account'}
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {confirmToggleModal.user.isActive ? (
                <>
                  Are you sure you want to <strong>DEACTIVATE</strong> the account of{' '}
                  <strong className="text-white">{confirmToggleModal.user.name}</strong> ({confirmToggleModal.user.email})?
                  The user will be immediately logged out and blocked from logging in.
                </>
              ) : (
                <>
                  Are you sure you want to <strong>REACTIVATE</strong> the account of{' '}
                  <strong className="text-white">{confirmToggleModal.user.name}</strong>? They will regain access to their assigned portals.
                </>
              )}
            </p>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setConfirmToggleModal({ open: false, user: null })}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleConfirmToggle}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg ${
                  confirmToggleModal.user.isActive
                    ? 'bg-red-500 hover:bg-red-400 text-white shadow-red-500/20'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/20'
                }`}
              >
                {saving ? 'Processing...' : confirmToggleModal.user.isActive ? 'Deactivate User' : 'Activate User'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {resetModal.open && resetModal.user && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-400" />
                Reset Password for {resetModal.user.name}
              </h3>
              <button
                onClick={() => setResetModal({ open: false, user: null, newPassword: '' })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleResetPassword} className="p-6 space-y-4">
              <div className="text-xs text-slate-400">
                User Email: <strong className="text-white">{resetModal.user.email}</strong>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">New Secure Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={resetModal.newPassword}
                  onChange={(e) => setResetModal({ ...resetModal, newPassword: e.target.value })}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setResetModal({ open: false, user: null, newPassword: '' })}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg"
                >
                  {saving ? 'Resetting...' : 'Save New Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editModal.open && editModal.user && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Edit2 className="w-4 h-4 text-amber-400" />
                Edit User: {editModal.user.name}
              </h3>
              <button
                onClick={() => setEditModal({ open: false, user: null, form: {} })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditUser} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={editModal.form.fullName}
                  onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, fullName: e.target.value } })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={editModal.form.email}
                  onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, email: e.target.value } })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Designation</label>
                  <input
                    type="text"
                    value={editModal.form.designation || ''}
                    onChange={(e) =>
                      setEditModal({ ...editModal, form: { ...editModal.form, designation: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Department Category</label>
                  <select
                    value={editModal.form.departmentCategory || 'HR_Crewing'}
                    onChange={(e) =>
                      setEditModal({ ...editModal, form: { ...editModal.form, departmentCategory: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="HR_Crewing">HR / Crewing</option>
                    <option value="Technical">Technical</option>
                    <option value="Finance">Finance</option>
                    <option value="Administration">Administration / QHSE</option>
                    <option value="Warehouse">Warehouse</option>
                    <option value="Purchasing">Purchasing</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditModal({ open: false, user: null, form: {} })}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create User Modal */}
      {createModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-amber-400" />
                Create New User
              </h3>
              <button
                onClick={() => setCreateModal({ ...createModal, open: false })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Account Type *</label>
                <select
                  value={createModal.form.userType}
                  onChange={(e) =>
                    setCreateModal({
                      ...createModal,
                      form: { ...createModal.form, userType: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Staff">Staff (HR / Crewing / Technical / QHSE)</option>
                  <option value="Admin">Administrator</option>
                  <option value="VesselUser">Vessel User (Captain / Chief Engineer)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={createModal.form.fullName}
                  onChange={(e) =>
                    setCreateModal({
                      ...createModal,
                      form: { ...createModal.form, fullName: e.target.value },
                    })
                  }
                  placeholder="e.g. John Doe"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={createModal.form.email}
                    onChange={(e) =>
                      setCreateModal({
                        ...createModal,
                        form: { ...createModal.form, email: e.target.value },
                      })
                    }
                    placeholder="user@example.com"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Initial Password *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={createModal.form.password}
                    onChange={(e) =>
                      setCreateModal({
                        ...createModal,
                        form: { ...createModal.form, password: e.target.value },
                      })
                    }
                    placeholder="Min 6 characters"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {createModal.form.userType === 'Staff' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Staff Designation</label>
                    <input
                      type="text"
                      value={createModal.form.designation}
                      onChange={(e) =>
                        setCreateModal({
                          ...createModal,
                          form: { ...createModal.form, designation: e.target.value },
                        })
                      }
                      placeholder="e.g. Crewing Officer"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Department Category</label>
                    <select
                      value={createModal.form.departmentCategory}
                      onChange={(e) =>
                        setCreateModal({
                          ...createModal,
                          form: { ...createModal.form, departmentCategory: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="HR_Crewing">HR / Crewing</option>
                      <option value="Technical">Technical</option>
                      <option value="Finance">Finance</option>
                      <option value="Administration">Administration / QHSE</option>
                      <option value="Warehouse">Warehouse</option>
                      <option value="Purchasing">Purchasing</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setCreateModal({ ...createModal, open: false })}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg"
                >
                  {saving ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

