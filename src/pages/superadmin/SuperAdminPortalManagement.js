import React, { useState } from 'react';
import {
  Globe,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Edit2,
  Trash2,
  Layers,
  Shield,
  Ship,
  Building,
  Activity,
  Users,
  AlertTriangle,
  X,
  FolderTree,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';
import { getLivePortalConfig } from '../../utils/portalConfigHelper';
import SuperAdminDepartmentHierarchy from './SuperAdminDepartmentHierarchy';

export default function SuperAdminPortalManagement({
  portals = [],
  onReload,
  onManagePortalSections,
}) {
  const [viewMode, setViewMode] = useState('HIERARCHY'); // 'HIERARCHY' | 'GRID'
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Confirmation modal state
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    portal: null,
    action: '', // 'toggle' | 'delete'
  });

  // Edit / Create portal modal state
  const [editModal, setEditModal] = useState({
    open: false,
    isNew: false,
    portal: null,
    form: {
      portalId: '',
      name: '',
      category: 'Core',
      path: '',
      description: '',
      icon: 'Ship',
      allowedRoles: '',
    },
  });

  const [saving, setSaving] = useState(false);

  const categories = ['ALL', 'HR & Crewing', 'QHSE', 'Vessel', 'Technical', 'Core', 'Partner'];

  const filteredPortals = portals.filter((p) => {
    const matchesSearch =
      !search ||
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.portalId?.toLowerCase().includes(search.toLowerCase()) ||
      p.path?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = categoryFilter === 'ALL' || p.category === categoryFilter;
    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && p.isEnabled) ||
      (statusFilter === 'DISABLED' && !p.isEnabled);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Handle Enable / Disable Toggle with Confirmation
  const promptToggleStatus = (portal) => {
    setConfirmModal({
      open: true,
      portal,
      action: 'toggle',
    });
  };

  const handleConfirmAction = async () => {
    const { portal, action } = confirmModal;
    if (!portal) return;

    setSaving(true);
    try {
      if (action === 'toggle') {
        const res = await superAdminService.togglePortalStatus(portal.portalId);
        toast.success(res.message);
        await getLivePortalConfig(true);
        onReload();
      } else if (action === 'delete') {
        const res = await superAdminService.deletePortal(portal.portalId);
        toast.success(res.message);
        await getLivePortalConfig(true);
        onReload();
      }
      setConfirmModal({ open: false, portal: null, action: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    } finally {
      setSaving(false);
    }
  };

  const openCreateModal = () => {
    setEditModal({
      open: true,
      isNew: true,
      portal: null,
      form: {
        portalId: '',
        name: '',
        category: 'Custom',
        path: '',
        description: '',
        icon: 'Globe',
        allowedRoles: '',
      },
    });
  };

  const openEditModal = (portal) => {
    setEditModal({
      open: true,
      isNew: false,
      portal,
      form: {
        portalId: portal.portalId,
        name: portal.name,
        category: portal.category || 'Core',
        path: portal.path,
        description: portal.description || '',
        icon: portal.icon || 'Ship',
        allowedRoles: Array.isArray(portal.allowedRoles) ? portal.allowedRoles.join(', ') : '',
      },
    });
  };

  const handleSavePortal = async (e) => {
    e.preventDefault();
    const { isNew, form, portal } = editModal;

    setSaving(true);
    try {
      const payload = {
        portalId: form.portalId,
        name: form.name,
        category: form.category,
        path: form.path,
        description: form.description,
        icon: form.icon,
        allowedRoles: form.allowedRoles
          ? form.allowedRoles.split(',').map((r) => r.trim()).filter(Boolean)
          : [],
      };

      if (isNew) {
        await superAdminService.createPortal(payload);
        toast.success('New portal created successfully');
      } else {
        await superAdminService.updatePortal(portal.portalId, payload);
        toast.success('Portal configuration updated');
      }

      setEditModal({ open: false, isNew: false, portal: null, form: {} });
      await getLivePortalConfig(true);
      onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save portal');
    } finally {
      setSaving(false);
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Core':
        return <Shield className="w-4 h-4 text-amber-400" />;
      case 'Vessel':
        return <Ship className="w-4 h-4 text-sky-400" />;
      case 'Technical':
        return <Activity className="w-4 h-4 text-emerald-400" />;
      case 'QHSE':
        return <Shield className="w-4 h-4 text-purple-400" />;
      case 'Department':
        return <Users className="w-4 h-4 text-blue-400" />;
      default:
        return <Building className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-amber-400" />
            Centralized Portal Management
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            View, enable, disable, or configure all portals without touching code
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('HIERARCHY')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                viewMode === 'HIERARCHY'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FolderTree className="w-3.5 h-3.5" />
              <span>Department Cards</span>
            </button>
            <button
              onClick={() => setViewMode('GRID')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                viewMode === 'GRID'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Portals Grid</span>
            </button>
          </div>

          <button
            onClick={openCreateModal}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-amber-400/20"
          >
            <Plus className="w-4 h-4" />
            <span>Create Portal</span>
          </button>
        </div>
      </div>

      {viewMode === 'HIERARCHY' ? (
        <SuperAdminDepartmentHierarchy portals={portals} onReload={onReload} />
      ) : (
        <>
          {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center gap-4 justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search portals by name, key, or path..."
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Chips */}
          <div className="flex items-center gap-1 overflow-x-auto py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  categoryFilter === cat
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active Only</option>
            <option value="DISABLED">Disabled Only</option>
          </select>
        </div>
      </div>

      {/* Portals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPortals.map((portal) => (
          <div
            key={portal.portalId}
            className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
              portal.isEnabled
                ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                : 'bg-red-950/20 border-red-900/40 opacity-80'
            }`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-800 shrink-0">
                    {getCategoryIcon(portal.category)}
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {portal.category}
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1">{portal.name}</h3>
                  </div>
                </div>

                {/* Status Switch */}
                <button
                  onClick={() => promptToggleStatus(portal)}
                  title={portal.isEnabled ? 'Click to disable portal' : 'Click to enable portal'}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-all flex items-center gap-1.5 ${
                    portal.isEnabled
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${portal.isEnabled ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  {portal.isEnabled ? 'ONLINE' : 'OFFLINE'}
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                {portal.description || 'No description provided.'}
              </p>

              {/* Route Path & Metadata */}
              <div className="space-y-1.5 text-[11px] text-slate-400 mb-4 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Route Path:</span>
                  <code className="text-amber-400 font-mono text-[10px]">{portal.path}</code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Configured Sections:</span>
                  <span className="font-semibold text-slate-300">{(portal.sections || []).length} sections</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Type:</span>
                  <span className="text-slate-300">
                    {portal.isProtected ? 'Protected Core Portal' : 'Custom Modular Portal'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEditModal(portal)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Configure Portal"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onManagePortalSections(portal.portalId)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 text-xs font-medium transition-colors flex items-center gap-1.5"
                  title="Manage Sections for this portal"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Sections</span>
                </button>
                {!portal.isProtected && (
                  <button
                    onClick={() => setConfirmModal({ open: true, portal, action: 'delete' })}
                    className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 transition-colors"
                    title="Delete Portal"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <a
                href={portal.path}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <span>Launch</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
        </>
      )}

      {/* Confirmation Modal */}
      {confirmModal.open && confirmModal.portal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="p-2 rounded-xl bg-amber-500/10">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">
                Confirm {confirmModal.action === 'toggle' ? (confirmModal.portal.isEnabled ? 'Disabling' : 'Enabling') : 'Deletion'}
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {confirmModal.action === 'toggle' ? (
                confirmModal.portal.isEnabled ? (
                  <>
                    Are you sure you want to <strong>DISABLE</strong> the{' '}
                    <strong className="text-white">{confirmModal.portal.name}</strong>? Regular users will not be able to access this portal until restored.
                  </>
                ) : (
                  <>
                    Are you sure you want to <strong>ENABLE</strong> the{' '}
                    <strong className="text-white">{confirmModal.portal.name}</strong>? It will immediately become available to authorized users.
                  </>
                )
              ) : (
                <>
                  Are you sure you want to permanently delete the custom portal{' '}
                  <strong className="text-white">{confirmModal.portal.name}</strong>? This action will remove all associated section configurations.
                </>
              )}
            </p>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setConfirmModal({ open: false, portal: null, action: '' })}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleConfirmAction}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg ${
                  confirmModal.action === 'delete' || (confirmModal.action === 'toggle' && confirmModal.portal.isEnabled)
                    ? 'bg-red-500 hover:bg-red-400 text-white shadow-red-500/20'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/20'
                }`}
              >
                {saving ? 'Processing...' : 'Confirm Action'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit / Create Modal */}
      {editModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-400" />
                {editModal.isNew ? 'Create New Portal' : `Configure Portal: ${editModal.portal.name}`}
              </h3>
              <button
                onClick={() => setEditModal({ open: false, isNew: false, portal: null, form: {} })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePortal} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Portal ID / Key *</label>
                  <input
                    type="text"
                    required
                    disabled={!editModal.isNew}
                    value={editModal.form.portalId}
                    onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, portalId: e.target.value } })}
                    placeholder="e.g. logistics-portal"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={editModal.form.category}
                    onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, category: e.target.value } })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Core">Core</option>
                    <option value="Department">Department</option>
                    <option value="Technical">Technical</option>
                    <option value="QHSE">QHSE</option>
                    <option value="Vessel">Vessel</option>
                    <option value="Partner">Partner</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Portal Display Name *</label>
                <input
                  type="text"
                  required
                  value={editModal.form.name}
                  onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, name: e.target.value } })}
                  placeholder="e.g. Shore Logistics Portal"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">URL Path *</label>
                <input
                  type="text"
                  required
                  value={editModal.form.path}
                  onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, path: e.target.value } })}
                  placeholder="e.g. /client/logistics"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editModal.form.description}
                  onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, description: e.target.value } })}
                  placeholder="Brief description of this portal's purpose..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Allowed Roles (comma-separated, Super Admin always allowed)
                </label>
                <input
                  type="text"
                  value={editModal.form.allowedRoles}
                  onChange={(e) => setEditModal({ ...editModal, form: { ...editModal.form, allowedRoles: e.target.value } })}
                  placeholder="e.g. crewing_manager, crewing_officer"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditModal({ open: false, isNew: false, portal: null, form: {} })}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-400/20"
                >
                  {saving ? 'Saving...' : 'Save Portal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

