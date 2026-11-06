import React, { useState, useEffect } from 'react';
import {
  Layers,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  RotateCcw,
  Trash2,
  Edit2,
  Sliders,
  Filter,
  X,
  AlertTriangle,
  ArrowRight,
  Shield,
  FolderTree,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';
import { getLivePortalConfig } from '../../utils/portalConfigHelper';
import SuperAdminDepartmentHierarchy from './SuperAdminDepartmentHierarchy';

export default function SuperAdminSectionManagement({
  portals = [],
  selectedPortalId = '',
  onReload,
}) {
  const [viewMode, setViewMode] = useState('HIERARCHY'); // 'HIERARCHY' | 'TABLE'
  const [activePortalFilter, setActivePortalFilter] = useState(selectedPortalId || 'ALL');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activePortals, setActivePortals] = useState(portals);

  useEffect(() => {
    if (portals && portals.length > 0) {
      setActivePortals(portals);
    }
  }, [portals]);

  useEffect(() => {
    const fetchPortals = async () => {
      try {
        const res = await superAdminService.getPortals();
        if (res && Array.isArray(res) && res.length > 0) {
          setActivePortals(res);
        } else {
          const cfg = await getLivePortalConfig(true);
          if (cfg?.portals) {
            const list = Object.entries(cfg.portals).map(([id, p]) => ({
              portalId: p.portalId || id,
              name: p.name,
              category: p.category || (p.name?.includes('Crew') ? 'HR & Crewing' : 'Core'),
              path: p.path,
              isEnabled: p.isEnabled !== false,
              description: p.description,
              icon: p.icon,
              allowedRoles: p.allowedRoles || [],
              sections: p.sections || [],
            }));
            setActivePortals(list);
          }
        }
      } catch (err) {
        try {
          const cfg = await getLivePortalConfig(true);
          if (cfg?.portals) {
            const list = Object.entries(cfg.portals).map(([id, p]) => ({
              portalId: p.portalId || id,
              name: p.name,
              category: p.category || (p.name?.includes('Crew') ? 'HR & Crewing' : 'Core'),
              path: p.path,
              isEnabled: p.isEnabled !== false,
              description: p.description,
              icon: p.icon,
              allowedRoles: p.allowedRoles || [],
              sections: p.sections || [],
            }));
            setActivePortals(list);
          }
        } catch (_) {}
      }
    };

    if (!portals || portals.length === 0) {
      fetchPortals();
    }
  }, [portals]);

  // Modals state
  const [addEditModal, setAddEditModal] = useState({
    open: false,
    isNew: false,
    portalId: '',
    section: null,
    form: {
      sectionId: '',
      name: '',
      path: '',
      description: '',
      icon: 'LayoutDashboard',
      order: 1,
    },
  });

  const [featuresModal, setFeaturesModal] = useState({
    open: false,
    portalId: '',
    section: null,
  });

  const [confirmModal, setConfirmModal] = useState({
    open: false,
    portalId: '',
    section: null,
    action: '', // 'disable' | 'remove' | 'hide'
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (selectedPortalId) {
      setActivePortalFilter(selectedPortalId);
    }
  }, [selectedPortalId]);

  const loadSections = async () => {
    setLoading(true);
    try {
      const res = await superAdminService.getAllSections();
      setSections(res || []);
    } catch (err) {
      toast.error('Failed to load sections');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSections();
  }, []);

  const filteredSections = sections.filter((s) => {
    const matchesPortal = activePortalFilter === 'ALL' || s.portalId === activePortalFilter;
    const matchesSearch =
      !search ||
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.sectionId?.toLowerCase().includes(search.toLowerCase()) ||
      s.path?.toLowerCase().includes(search.toLowerCase()) ||
      s.portalName?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && s.isEnabled && !s.isRemoved && !s.isHidden) ||
      (statusFilter === 'DISABLED' && !s.isEnabled) ||
      (statusFilter === 'HIDDEN' && s.isHidden) ||
      (statusFilter === 'REMOVED' && s.isRemoved);

    return matchesPortal && matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (portalId, sectionId, action) => {
    try {
      const res = await superAdminService.changeSectionStatus(portalId, sectionId, action);
      toast.success(res.message);
      await getLivePortalConfig(true);
      loadSections();
      if (onReload) onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update section status');
    }
  };

  const handleOpenAdd = () => {
    const defaultPortal = activePortalFilter !== 'ALL' ? activePortalFilter : (portals[0]?.portalId || 'admin');
    setAddEditModal({
      open: true,
      isNew: true,
      portalId: defaultPortal,
      section: null,
      form: {
        sectionId: '',
        name: '',
        path: '',
        description: '',
        icon: 'LayoutDashboard',
        order: 1,
      },
    });
  };

  const handleOpenEdit = (sec) => {
    setAddEditModal({
      open: true,
      isNew: false,
      portalId: sec.portalId,
      section: sec,
      form: {
        sectionId: sec.sectionId,
        name: sec.name,
        path: sec.path,
        description: sec.description || '',
        icon: sec.icon || 'LayoutDashboard',
        order: sec.order || 1,
      },
    });
  };

  const handleSaveSection = async (e) => {
    e.preventDefault();
    const { isNew, portalId, section, form } = addEditModal;
    setSaving(true);
    try {
      if (isNew) {
        await superAdminService.addSection(portalId, form);
        toast.success(`Section ${form.name} added to portal`);
      } else {
        await superAdminService.updateSection(portalId, section.sectionId, form);
        toast.success(`Section ${form.name} updated successfully`);
      }
      setAddEditModal({ open: false, isNew: false, portalId: '', section: null, form: {} });
      await getLivePortalConfig(true);
      loadSections();
      if (onReload) onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save section');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFeature = async (featureKey, isEnabled) => {
    const { portalId, section } = featuresModal;
    if (!portalId || !section) return;
    try {
      await superAdminService.toggleFeature(portalId, section.sectionId, featureKey, !isEnabled);
      toast.success(`Feature ${featureKey} updated`);
      await getLivePortalConfig(true);
      loadSections();
      if (onReload) onReload();

      // Update local modal state
      const updatedFeatures = (section.features || []).map((f) =>
        f.key === featureKey ? { ...f, isEnabled: !isEnabled } : f
      );
      setFeaturesModal({
        ...featuresModal,
        section: { ...section, features: updatedFeatures },
      });
    } catch (err) {
      toast.error('Failed to toggle feature');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400" />
            Centralized Section & Navigation Management
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Remove, hide, disable, enable, or restore any section across all portals without changing code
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
              onClick={() => setViewMode('TABLE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                viewMode === 'TABLE'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Sections Table</span>
            </button>
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-amber-400/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Section</span>
          </button>
        </div>
      </div>

      {viewMode === 'HIERARCHY' ? (
        <SuperAdminDepartmentHierarchy
          portals={activePortals}
          onReload={() => {
            loadSections();
            if (onReload) onReload();
          }}
        />
      ) : (
        <>
          {/* Filter and Portal Selection Bar */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center gap-4 justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sections by name, key, or path..."
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Portal Selector */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-medium whitespace-nowrap">Portal:</label>
            <select
              value={activePortalFilter}
              onChange={(e) => setActivePortalFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 max-w-xs"
            >
              <option value="ALL">All Portals ({portals.length})</option>
              {portals.map((p) => (
                <option key={p.portalId} value={p.portalId}>
                  {p.name} ({p.category})
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-medium whitespace-nowrap">Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active Only</option>
              <option value="DISABLED">Disabled Only</option>
              <option value="HIDDEN">Hidden Only</option>
              <option value="REMOVED">Removed Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sections Table / Cards */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Section & Path</th>
                <th className="py-3 px-4">Portal</th>
                <th className="py-3 px-4">State</th>
                <th className="py-3 px-4 text-center">Visibility</th>
                <th className="py-3 px-4 text-center">Features</th>
                <th className="py-3 px-4 text-right">Central Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredSections.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No matching sections found.
                  </td>
                </tr>
              ) : (
                filteredSections.map((sec) => (
                  <tr
                    key={`${sec.portalId}-${sec.sectionId}`}
                    className={`hover:bg-slate-800/40 transition-colors ${
                      sec.isRemoved
                        ? 'bg-red-950/20 text-slate-500 line-through'
                        : !sec.isEnabled
                        ? 'bg-amber-950/10 opacity-75'
                        : sec.isHidden
                        ? 'opacity-60'
                        : ''
                    }`}
                  >
                    {/* Section Name & Path */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-white flex items-center gap-2">
                        <span>{sec.name}</span>
                        {sec.isProtected && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-400 font-bold uppercase tracking-wide">
                            Core
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <code className="text-[10px] text-amber-400 font-mono">{sec.path || `/${sec.sectionId}`}</code>
                        <span className="text-[10px] text-slate-500">ID: {sec.sectionId}</span>
                      </div>
                    </td>

                    {/* Portal */}
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-200">{sec.portalName}</div>
                      <span className="text-[10px] text-slate-400">{sec.portalCategory}</span>
                    </td>

                    {/* State Badges */}
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {sec.isRemoved ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                            REMOVED
                          </span>
                        ) : sec.isEnabled ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            ENABLED
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-500/10 text-red-400 border border-red-500/20">
                            DISABLED
                          </span>
                        )}

                        {sec.isHidden && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-700 text-slate-300">
                            HIDDEN
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Visibility Toggles */}
                    <td className="py-3 px-4 text-center">
                      <div className="inline-flex items-center gap-1">
                        {/* Hide / Show */}
                        <button
                          onClick={() => handleStatusChange(sec.portalId, sec.sectionId, sec.isHidden ? 'show' : 'hide')}
                          title={sec.isHidden ? 'Show in sidebar' : 'Hide from sidebar'}
                          className={`p-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            sec.isHidden
                              ? 'bg-slate-800 text-slate-400 hover:text-white'
                              : 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20'
                          }`}
                        >
                          {sec.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>

                        {/* Enable / Disable */}
                        <button
                          onClick={() => handleStatusChange(sec.portalId, sec.sectionId, sec.isEnabled ? 'disable' : 'enable')}
                          title={sec.isEnabled ? 'Disable this section' : 'Enable this section'}
                          className={`p-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            sec.isEnabled
                              ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                              : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                          }`}
                        >
                          {sec.isEnabled ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>

                    {/* Features Count & Manage */}
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => setFeaturesModal({ open: true, portalId: sec.portalId, section: sec })}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 text-xs font-medium transition-colors inline-flex items-center gap-1.5"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>{(sec.features || []).length} features</span>
                      </button>
                    </td>

                    {/* Central Actions (Remove / Restore / Edit) */}
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(sec)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                          title="Edit Section Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {sec.isRemoved ? (
                          <button
                            onClick={() => handleStatusChange(sec.portalId, sec.sectionId, 'restore')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold transition-all flex items-center gap-1"
                            title="Restore Section"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Restore</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(sec.portalId, sec.sectionId, 'remove')}
                            className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 transition-colors"
                            title="Remove Section from Portal"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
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
        </>
      )}

      {/* Add / Edit Section Modal */}
      {addEditModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                {addEditModal.isNew ? 'Add Section to Portal' : `Edit Section: ${addEditModal.section.name}`}
              </h3>
              <button
                onClick={() => setAddEditModal({ open: false, isNew: false, portalId: '', section: null, form: {} })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSection} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Portal *</label>
                <select
                  disabled={!addEditModal.isNew}
                  value={addEditModal.portalId}
                  onChange={(e) => setAddEditModal({ ...addEditModal, portalId: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50"
                >
                  {portals.map((p) => (
                    <option key={p.portalId} value={p.portalId}>
                      {p.name} ({p.path})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Section Key / ID *</label>
                  <input
                    type="text"
                    required
                    disabled={!addEditModal.isNew}
                    value={addEditModal.form.sectionId}
                    onChange={(e) =>
                      setAddEditModal({ ...addEditModal, form: { ...addEditModal.form, sectionId: e.target.value } })
                    }
                    placeholder="e.g. crew-audit"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={addEditModal.form.order}
                    onChange={(e) =>
                      setAddEditModal({ ...addEditModal, form: { ...addEditModal.form, order: e.target.value } })
                    }
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Section Display Name *</label>
                <input
                  type="text"
                  required
                  value={addEditModal.form.name}
                  onChange={(e) =>
                    setAddEditModal({ ...addEditModal, form: { ...addEditModal.form, name: e.target.value } })
                  }
                  placeholder="e.g. Crew Audit & Log"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Route Path *</label>
                <input
                  type="text"
                  required
                  value={addEditModal.form.path}
                  onChange={(e) =>
                    setAddEditModal({ ...addEditModal, form: { ...addEditModal.form, path: e.target.value } })
                  }
                  placeholder="e.g. /admin/crew-audit"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={addEditModal.form.description}
                  onChange={(e) =>
                    setAddEditModal({ ...addEditModal, form: { ...addEditModal.form, description: e.target.value } })
                  }
                  placeholder="Purpose of this section..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setAddEditModal({ open: false, isNew: false, portalId: '', section: null, form: {} })}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-400/20"
                >
                  {saving ? 'Saving...' : 'Save Section'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Feature Toggles Modal */}
      {featuresModal.open && featuresModal.section && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Granular Feature Controls
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{featuresModal.section.name}</p>
              </div>
              <button
                onClick={() => setFeaturesModal({ open: false, portalId: '', section: null })}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-400">
                Enable or disable individual capabilities inside this section:
              </p>

              <div className="space-y-3">
                {[
                  { key: 'create', name: 'Create / Add Records' },
                  { key: 'edit', name: 'Edit / Update Records' },
                  { key: 'delete', name: 'Delete Records' },
                  { key: 'export', name: 'Export Data (CSV / Excel / PDF)' },
                  { key: 'approve', name: 'Approval Authorization' },
                ].map((std) => {
                  const feat = (featuresModal.section.features || []).find((f) => f.key === std.key);
                  const isEnabled = feat ? feat.isEnabled : true;

                  return (
                    <div
                      key={std.key}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{std.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">key: {std.key}</div>
                      </div>
                      <button
                        onClick={() => handleToggleFeature(std.key, isEnabled)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${
                          isEnabled
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {isEnabled ? 'ENABLED' : 'DISABLED'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => setFeaturesModal({ open: false, portalId: '', section: null })}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

