import React, { useState, useMemo, useEffect } from 'react';
import {
  Users,
  ShieldCheck,
  ShieldAlert,
  Ship,
  Wrench,
  Globe,
  Building,
  Layers,
  Search,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  RotateCcw,
  Trash2,
  Edit2,
  Sliders,
  Plus,
  ExternalLink,
  ChevronRight,
  AlertTriangle,
  FolderTree,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { superAdminService } from '../../services/superAdminService';
import { getLivePortalConfig } from '../../utils/portalConfigHelper';

const DEPARTMENT_METADATA = {
  'HR & Crewing': {
    title: 'HR & Crewing Department',
    description: 'Human Resources, Executive Directors, Crewing Managers, Superintendents, Officers & Assistants',
    icon: Users,
    gradient: 'from-purple-900/40 via-purple-950/20 to-slate-900/60',
    border: 'border-purple-500/30 hover:border-purple-400',
    accentText: 'text-purple-400',
    badgeBg: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  },
  'QHSE': {
    title: 'QHSE (Quality, Health, Safety & Environment)',
    description: 'Safety Management, DPA Mandate, SIRE 2.0 Vetting, PSC Readiness, Environmental & ISM Compliance',
    icon: ShieldCheck,
    gradient: 'from-emerald-900/40 via-teal-950/20 to-slate-900/60',
    border: 'border-emerald-500/30 hover:border-emerald-400',
    accentText: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  'Vessel': {
    title: 'Vessel Operations Terminal',
    description: 'Master Captain, Chief Engineer, Officers, Deck, Engine, MOMS Work Orders & TechDex PMS',
    icon: Ship,
    gradient: 'from-cyan-900/40 via-blue-950/20 to-slate-900/60',
    border: 'border-cyan-500/30 hover:border-cyan-400',
    accentText: 'text-cyan-400',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  'Technical': {
    title: 'Technical & Fleet Engineering',
    description: 'Technical Hub, Tech Director, Tech Superintendents, Port Engineers & Cargo Operations',
    icon: Wrench,
    gradient: 'from-amber-900/40 via-amber-950/20 to-slate-900/60',
    border: 'border-amber-500/30 hover:border-amber-400',
    accentText: 'text-amber-400',
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  'Core': {
    title: 'Core Platform Systems',
    description: 'Admin Console, Client Enterprise Portal, Operational Fleet Hub & Root Settings',
    icon: Globe,
    gradient: 'from-blue-900/40 via-indigo-950/20 to-slate-900/60',
    border: 'border-blue-500/30 hover:border-blue-400',
    accentText: 'text-blue-400',
    badgeBg: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  },
  'Partner': {
    title: 'External Partner Systems',
    description: 'Third-party manning agencies, maritime medical clinics, and flight travel coordinators',
    icon: Building,
    gradient: 'from-rose-900/40 via-pink-950/20 to-slate-900/60',
    border: 'border-rose-500/30 hover:border-rose-400',
    accentText: 'text-rose-400',
    badgeBg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
};

export default function SuperAdminDepartmentHierarchy({
  portals = [],
  onReload,
  initialDepartment = null,
  initialPortalId = null,
}) {
  const [selectedDept, setSelectedDept] = useState(initialDepartment);
  const [selectedPortal, setSelectedPortal] = useState(() => {
    if (initialPortalId) {
      return portals.find((p) => p.portalId === initialPortalId) || null;
    }
    return null;
  });
  const [search, setSearch] = useState('');
  const [featuresModal, setFeaturesModal] = useState({ open: false, portalId: '', section: null });
  const [confirmModal, setConfirmModal] = useState({ open: false, portalId: '', section: null, action: '' });
  const [portalConfirmModal, setPortalConfirmModal] = useState({ open: false, portal: null });
  const [sectionStatusFilter, setSectionStatusFilter] = useState('ALL');
  const [deleteModal, setDeleteModal] = useState({ open: false, portalId: '', section: null });
  const [internalPortals, setInternalPortals] = useState(portals);
  const [loadingFallback, setLoadingFallback] = useState(false);

  useEffect(() => {
    if (portals && portals.length > 0) {
      setInternalPortals(portals);
    }
  }, [portals]);

  useEffect(() => {
    let isMounted = true;
    const fetchFallback = async () => {
      setLoadingFallback(true);
      try {
        const res = await superAdminService.getPortals();
        if (isMounted && res && Array.isArray(res) && res.length > 0) {
          setInternalPortals(res);
          setLoadingFallback(false);
          return;
        }
      } catch (_) {}
      try {
        const cfg = await getLivePortalConfig(true);
        if (isMounted && cfg?.portals) {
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
          setInternalPortals(list);
        }
      } catch (_) {}
      if (isMounted) setLoadingFallback(false);
    };

    if (!portals || portals.length === 0) {
      fetchFallback();
    }
    return () => {
      isMounted = false;
    };
  }, [portals]);

  const effectivePortals = (portals && portals.length > 0) ? portals : internalPortals;

  // Group portals by Category / Department
  const groupedDepartments = useMemo(() => {
    const map = {};
    for (const p of effectivePortals) {
      const cat = p.category === 'Department' ? 'HR & Crewing' : (p.category || 'Core');
      if (!map[cat]) {
        map[cat] = [];
      }
      map[cat].push(p);
    }
    return map;
  }, [effectivePortals]);

  // Keep selected portal in sync with updated props
  const currentPortalData = useMemo(() => {
    if (!selectedPortal) return null;
    return effectivePortals.find((p) => p.portalId === selectedPortal.portalId) || selectedPortal;
  }, [selectedPortal, effectivePortals]);

  // Handle section permanent deletion
  const handleDeleteSection = async (portalId, sectionId) => {
    try {
      const res = await superAdminService.deleteSection(portalId, sectionId);
      toast.success(res.message || 'Section permanently deleted');
      if (res.portal) {
        setInternalPortals((prev) =>
          prev.map((p) => (p.portalId === portalId ? res.portal : p))
        );
        setSelectedPortal(res.portal);
      }
      await getLivePortalConfig(true);
      if (onReload) onReload();
      setDeleteModal({ open: false, portalId: '', section: null });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete section');
    }
  };

  // Handle section status actions (disable, hide, remove, restore, enable)
  const handleSectionAction = async (portalId, sectionId, action) => {
    try {
      const res = await superAdminService.changeSectionStatus(portalId, sectionId, action);
      toast.success(res.message);
      if (res.portal) {
        setInternalPortals((prev) =>
          prev.map((p) => (p.portalId === portalId ? res.portal : p))
        );
        setSelectedPortal(res.portal);
      }
      await getLivePortalConfig(true);
      if (onReload) onReload();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update section status');
    }
  };

  // Handle portal status toggle
  const handleTogglePortalStatus = async (portal) => {
    try {
      const res = await superAdminService.togglePortalStatus(portal.portalId);
      toast.success(res.message);
      await getLivePortalConfig(true);
      if (onReload) onReload();
      setPortalConfirmModal({ open: false, portal: null });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update portal status');
    }
  };

  // Handle feature toggles inside section
  const handleToggleFeature = async (featureKey, isEnabled) => {
    const { portalId, section } = featuresModal;
    if (!portalId || !section) return;
    try {
      await superAdminService.toggleFeature(portalId, section.sectionId, featureKey, !isEnabled);
      toast.success(`Feature ${featureKey} updated`);
      await getLivePortalConfig(true);
      if (onReload) onReload();

      // update modal
      const updated = (section.features || []).map((f) =>
        f.key === featureKey ? { ...f, isEnabled: !isEnabled } : f
      );
      setFeaturesModal({
        ...featuresModal,
        section: { ...section, features: updated },
      });
    } catch (err) {
      toast.error('Failed to toggle feature');
    }
  };

  // -------------------------------------------------------------
  // LEVEL 3: SECTIONS VIEW (Inside a specific Portal)
  // -------------------------------------------------------------
  if (currentPortalData) {
    const rawSections = currentPortalData.sections || [];
    const sections = rawSections.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const totalCount = sections.length;
    const activeCount = sections.filter((s) => s.isEnabled !== false && !s.isRemoved && !s.isHidden).length;
    const disabledCount = sections.filter((s) => s.isEnabled === false && !s.isRemoved).length;
    const removedCount = sections.filter((s) => s.isRemoved === true).length;

    const filteredSections = sections.filter((s) => {
      if (sectionStatusFilter === 'ACTIVE' && (s.isEnabled === false || s.isRemoved || s.isHidden)) return false;
      if (sectionStatusFilter === 'DISABLED' && (s.isEnabled !== false || s.isRemoved)) return false;
      if (sectionStatusFilter === 'REMOVED' && !s.isRemoved) return false;

      if (!search) return true;
      const q = search.toLowerCase();
      return (
        s.name?.toLowerCase().includes(q) ||
        s.sectionId?.toLowerCase().includes(q) ||
        s.path?.toLowerCase().includes(q) ||
        s.category?.toLowerCase().includes(q)
      );
    });

    return (
      <div className="space-y-6">
        {/* Breadcrumb Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-sm">
          <div className="flex items-center gap-2 flex-wrap text-slate-400">
            <button
              onClick={() => {
                setSelectedDept(null);
                setSelectedPortal(null);
                setSearch('');
              }}
              className="flex items-center gap-1.5 text-slate-300 hover:text-amber-400 font-medium transition"
            >
              <FolderTree className="w-4 h-4 text-amber-500" />
              Departments
            </button>
            <ChevronRight className="w-4 h-4 text-slate-600" />
            <button
              onClick={() => {
                setSelectedPortal(null);
                setSearch('');
              }}
              className="text-slate-300 hover:text-amber-400 font-medium transition"
            >
              {selectedDept || currentPortalData.category}
            </button>
            <ChevronRight className="w-4 h-4 text-slate-600" />
            <span className="text-amber-400 font-semibold">{currentPortalData.name}</span>
          </div>

          <button
            onClick={() => {
              setSelectedPortal(null);
              setSearch('');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {selectedDept || 'Portals'}
          </button>
        </div>

        {/* Portal Header Card */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Layers className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                    {currentPortalData.name}
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                        currentPortalData.isEnabled
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                      }`}
                    >
                      {currentPortalData.isEnabled ? 'PORTAL ACTIVE' : 'PORTAL DISABLED'}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{currentPortalData.path}</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 max-w-2xl mt-2 leading-relaxed">
                {currentPortalData.description || 'Manage all internal modules and sections available in this portal.'}
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start md:self-center">
              <button
                onClick={() => setPortalConfirmModal({ open: true, portal: currentPortalData })}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition border flex items-center gap-1.5 ${
                  currentPortalData.isEnabled
                    ? 'bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25'
                    : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25'
                }`}
              >
                {currentPortalData.isEnabled ? (
                  <>
                    <XCircle className="w-4 h-4" />
                    Disable Portal
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Enable Portal
                  </>
                )}
              </button>

              <a
                href={currentPortalData.path}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" />
                Launch Portal
              </a>
            </div>
          </div>
        </div>

        {/* Section Search Bar & Status Filter */}
        <div className="flex items-center justify-between gap-4 flex-wrap bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search ${sections.length} sections in ${currentPortalData.name}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/80 border border-slate-700/80 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setSectionStatusFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                sectionStatusFilter === 'ALL'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              All ({totalCount})
            </button>
            <button
              onClick={() => setSectionStatusFilter('ACTIVE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                sectionStatusFilter === 'ACTIVE'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              Active ({activeCount})
            </button>
            {disabledCount > 0 && (
              <button
                onClick={() => setSectionStatusFilter('DISABLED')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                  sectionStatusFilter === 'DISABLED'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 hover:text-white'
                }`}
              >
                Disabled ({disabledCount})
              </button>
            )}
            {removedCount > 0 && (
              <button
                onClick={() => setSectionStatusFilter('REMOVED')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                  sectionStatusFilter === 'REMOVED'
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-rose-400 hover:text-rose-300'
                }`}
              >
                Removed ({removedCount})
              </button>
            )}
          </div>

          <div className="text-xs text-slate-400 font-medium">
            Showing <span className="text-white font-bold">{filteredSections.length}</span> of{' '}
            <span className="text-white font-bold">{sections.length}</span> sections
          </div>
        </div>

        {/* Sections Grid / List */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSections.map((sec, idx) => {
            const isRemoved = sec.isRemoved === true;
            const isHidden = sec.isHidden === true;
            const isDisabled = sec.isEnabled === false && !isRemoved;
            const isActive = sec.isEnabled !== false && !isRemoved && !isHidden;
            const sequenceNum = sec.order || idx + 1;

            return (
              <div
                key={sec.sectionId}
                className={`bg-slate-900/90 border rounded-xl p-4 flex flex-col justify-between transition-all duration-200 ${
                  isRemoved
                    ? 'border-rose-900/50 bg-rose-950/10 opacity-75'
                    : isDisabled
                    ? 'border-amber-900/50 bg-amber-950/10'
                    : isHidden
                    ? 'border-slate-700/60 bg-slate-850/40'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono border ${
                          isActive
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : isRemoved
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            : isDisabled
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            : 'bg-slate-700 text-slate-400 border-slate-600'
                        }`}
                        title={`Sequence #${sequenceNum}`}
                      >
                        #{sequenceNum}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="text-sm font-bold text-white leading-tight">{sec.name}</h4>
                          {sec.category && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-400/90 border border-slate-700/60 font-medium">
                              {sec.category}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">{sec.path || `ID: ${sec.sectionId}`}</p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-md font-bold tracking-wide uppercase border ${
                        isActive
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : isRemoved
                          ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                          : isDisabled
                          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                          : 'bg-slate-700 text-slate-400 border-slate-600'
                      }`}
                    >
                      {isRemoved ? 'REMOVED' : isDisabled ? 'DISABLED' : isHidden ? 'HIDDEN' : 'ACTIVE'}
                    </span>
                  </div>

                  {sec.description && (
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{sec.description}</p>
                  )}
                </div>

                {/* Section Action Controls */}
                <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between gap-1 flex-wrap">
                  <div className="flex items-center gap-1">
                    {/* Toggle Visibility (Hide / Show) */}
                    <button
                      onClick={() =>
                        handleSectionAction(
                          currentPortalData.portalId,
                          sec.sectionId,
                          isHidden ? 'show' : 'hide'
                        )
                      }
                      title={isHidden ? 'Show Section in Navigation' : 'Hide Section from Navigation'}
                      className={`p-1.5 rounded-lg border text-xs transition ${
                        isHidden
                          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>

                    {/* Enable / Disable */}
                    <button
                      onClick={() =>
                        handleSectionAction(
                          currentPortalData.portalId,
                          sec.sectionId,
                          isDisabled ? 'enable' : 'disable'
                        )
                      }
                      title={isDisabled ? 'Enable Section' : 'Disable Section'}
                      className={`p-1.5 rounded-lg border text-xs transition ${
                        isDisabled
                          ? 'bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-emerald-400'
                      }`}
                    >
                      {isDisabled ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>

                    {/* Features Toggle Modal */}
                    <button
                      onClick={() =>
                        setFeaturesModal({
                          open: true,
                          portalId: currentPortalData.portalId,
                          section: sec,
                        })
                      }
                      title="Manage Section Feature Flags"
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:text-amber-400 text-xs transition"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Remove / Restore Action */}
                  {isRemoved ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          handleSectionAction(currentPortalData.portalId, sec.sectionId, 'restore')
                        }
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Restore
                      </button>
                      <button
                        onClick={() =>
                          setDeleteModal({
                            open: true,
                            portalId: currentPortalData.portalId,
                            section: sec,
                          })
                        }
                        title="Permanently Delete Section"
                        className="p-1 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 border border-rose-800/40 transition"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        setConfirmModal({
                          open: true,
                          portalId: currentPortalData.portalId,
                          section: sec,
                          action: 'remove',
                        })
                      }
                      className="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Flags Modal */}
        {featuresModal.open && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-amber-400" />
                  <h3 className="text-base font-bold text-white">
                    Feature Toggles: {featuresModal.section?.name}
                  </h3>
                </div>
                <button
                  onClick={() => setFeaturesModal({ open: false, portalId: '', section: null })}
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {(featuresModal.section?.features || []).length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6">
                    No granular sub-features defined for this section. The section toggle controls access to the entire module.
                  </p>
                ) : (
                  (featuresModal.section?.features || []).map((feat) => (
                    <div
                      key={feat.key}
                      className="flex items-center justify-between p-3 bg-slate-800/60 rounded-xl border border-slate-700/60"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{feat.name}</div>
                        <div className="text-xs text-slate-400 font-mono">{feat.key}</div>
                      </div>
                      <button
                        onClick={() => handleToggleFeature(feat.key, feat.isEnabled)}
                        className={`px-3 py-1 text-xs font-bold rounded-lg border transition ${
                          feat.isEnabled
                            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                            : 'bg-slate-700 text-slate-400 border-slate-600'
                        }`}
                      >
                        {feat.isEnabled ? 'ENABLED' : 'DISABLED'}
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setFeaturesModal({ open: false, portalId: '', section: null })}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section Delete Confirmation Modal */}
        {deleteModal.open && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4 text-rose-500">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Permanently Delete Section?</h3>
                  <p className="text-xs text-slate-400">{deleteModal.section?.name}</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                This will completely remove <strong className="text-white">{deleteModal.section?.name}</strong> from the portal configuration.
                This action cannot be undone by a Restore button.
              </p>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setDeleteModal({ open: false, portalId: '', section: null })}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteSection(deleteModal.portalId, deleteModal.section?.sectionId)}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-rose-900/30"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section Remove Confirmation Modal */}
        {confirmModal.open && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4 text-rose-400">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Remove Section?</h3>
                  <p className="text-xs text-slate-400">{confirmModal.section?.name}</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Removing this section will completely hide it from the portal navigation and prevent users from accessing it.
                You can restore this section at any time from this dashboard.
              </p>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setConfirmModal({ open: false, portalId: '', section: null, action: '' })}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  onClick={async () => {
                    await handleSectionAction(confirmModal.portalId, confirmModal.section?.sectionId, 'remove');
                    setConfirmModal({ open: false, portalId: '', section: null, action: '' });
                  }}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-rose-900/30"
                >
                  Confirm Remove
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // LEVEL 2: PORTALS VIEW (Inside a specific Department)
  // -------------------------------------------------------------
  if (selectedDept) {
    const departmentPortals = groupedDepartments[selectedDept] || [];
    const meta = DEPARTMENT_METADATA[selectedDept] || {
      title: `${selectedDept} Department`,
      description: `All portals configured under ${selectedDept}`,
      icon: Layers,
      gradient: 'from-slate-900 to-slate-950',
      border: 'border-slate-800',
      accentText: 'text-amber-400',
      badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    };
    const DeptIcon = meta.icon;

    const filteredPortals = departmentPortals.filter((p) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        p.name?.toLowerCase().includes(q) ||
        p.portalId?.toLowerCase().includes(q) ||
        p.path?.toLowerCase().includes(q)
      );
    });

    return (
      <div className="space-y-6">
        {/* Breadcrumb Navigation Bar */}
        <div className="flex items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl text-sm">
          <div className="flex items-center gap-2 text-slate-400">
            <button
              onClick={() => {
                setSelectedDept(null);
                setSearch('');
              }}
              className="flex items-center gap-1.5 text-slate-300 hover:text-amber-400 font-medium transition"
            >
              <FolderTree className="w-4 h-4 text-amber-500" />
              Departments
            </button>
            <ChevronRight className="w-4 h-4 text-slate-600" />
            <span className="text-amber-400 font-semibold">{meta.title}</span>
          </div>

          <button
            onClick={() => {
              setSelectedDept(null);
              setSearch('');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Departments
          </button>
        </div>

        {/* Department Banner Card */}
        <div className={`bg-gradient-to-br ${meta.gradient} border ${meta.border} rounded-2xl p-6 shadow-xl`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner ${meta.badgeBg}`}>
                <DeptIcon className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">{meta.title}</h2>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">{meta.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-xl text-xs font-bold border ${meta.badgeBg}`}>
                {departmentPortals.length} Portals
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-800/80 text-slate-300 border border-slate-700">
                {departmentPortals.reduce((sum, p) => sum + (p.sections?.length || 0), 0)} Total Sections
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar within Department */}
        <div className="flex items-center justify-between gap-4 flex-wrap bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search portals in ${meta.title}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/80 border border-slate-700/80 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
          <div className="text-xs text-slate-400 font-medium">
            Showing <span className="text-white font-bold">{filteredPortals.length}</span> of{' '}
            <span className="text-white font-bold">{departmentPortals.length}</span> portals
          </div>
        </div>

        {/* Portal Cards Grid ("uske andar ke portal ke name") */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPortals.map((portal) => {
            const sectionCount = portal.sections?.length || 0;
            const activeSections = (portal.sections || []).filter(
              (s) => s.isEnabled !== false && !s.isRemoved && !s.isHidden
            ).length;

            return (
              <div
                key={portal.portalId}
                className="bg-slate-900/95 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 flex flex-col justify-between shadow-lg transition-all duration-200 group hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 group-hover:border-amber-500/40 flex items-center justify-center text-amber-400 transition">
                        <DeptIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition">
                          {portal.name}
                        </h3>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{portal.path}</p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${
                        portal.isEnabled
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                      }`}
                    >
                      {portal.isEnabled ? 'ACTIVE' : 'DISABLED'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {portal.description || 'Dedicated portal management interface.'}
                  </p>

                  <div className="flex items-center gap-2 flex-wrap mb-4">
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium border border-slate-700">
                      📂 {sectionCount} Sections ({activeSections} Active)
                    </span>
                    {(portal.allowedRoles || []).slice(0, 2).map((r) => (
                      <span
                        key={r}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/60 text-slate-400 border border-slate-700/60"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Controls */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setPortalConfirmModal({ open: true, portal })}
                    className={`text-xs px-2.5 py-1.5 rounded-lg font-semibold border transition ${
                      portal.isEnabled
                        ? 'text-slate-400 hover:text-rose-400 border-transparent hover:border-rose-500/30 hover:bg-rose-500/10'
                        : 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20'
                    }`}
                  >
                    {portal.isEnabled ? 'Disable' : 'Enable'}
                  </button>

                  <button
                    onClick={() => {
                      setSelectedPortal(portal);
                      setSearch('');
                    }}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center gap-1.5 shadow-md shadow-amber-950/20"
                  >
                    <span>View Sections ({sectionCount})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Portal Enable/Disable Confirmation Modal */}
        {portalConfirmModal.open && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-base font-bold text-white">
                  {portalConfirmModal.portal?.isEnabled ? 'Disable Portal?' : 'Enable Portal?'}
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Are you sure you want to {portalConfirmModal.portal?.isEnabled ? 'disable' : 'enable'} the{' '}
                <strong className="text-white">{portalConfirmModal.portal?.name}</strong>?
                {portalConfirmModal.portal?.isEnabled &&
                  ' Regular users will be locked out of this portal until re-enabled.'}
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setPortalConfirmModal({ open: false, portal: null })}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleTogglePortalStatus(portalConfirmModal.portal)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-lg"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // LEVEL 1: DEPARTMENT CARDS VIEW (Top Level - HR, QHSE, Vessel, etc.)
  // -------------------------------------------------------------
  const departmentKeys = ['HR & Crewing', 'QHSE', 'Vessel', 'Technical', 'Core', 'Partner'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FolderTree className="w-5 h-5 text-amber-400" />
            Central Department Hierarchy
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select a department card (e.g. HR & Crewing or QHSE) to view its sub-portals and sections.
          </p>
        </div>
        <div className="text-xs text-slate-400 font-medium">
          Total Portals: <span className="text-white font-bold">{effectivePortals.length}</span> across{' '}
          <span className="text-white font-bold">{Object.keys(groupedDepartments).length}</span> departments
        </div>
      </div>

      {/* Grid of Department Cards */}
      {effectivePortals.length === 0 ? (
        <div className="p-16 text-center bg-slate-900/40 rounded-2xl border border-slate-800">
          <div className="w-10 h-10 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-white">Loading Department Hierarchy &amp; Portals...</p>
          <p className="text-xs text-slate-400 mt-1">Fetching live department configurations from DexCentral</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {departmentKeys.map((key) => {
            const deptPortals = groupedDepartments[key] || [];
          if (deptPortals.length === 0) return null;

          const meta = DEPARTMENT_METADATA[key] || {
            title: key,
            description: `Department management for ${key}`,
            icon: Layers,
            gradient: 'from-slate-900 to-slate-950',
            border: 'border-slate-800 hover:border-slate-700',
            accentText: 'text-amber-400',
            badgeBg: 'bg-slate-800 text-slate-300 border-slate-700',
          };
          const DeptIcon = meta.icon;

          const totalSections = deptPortals.reduce((sum, p) => sum + (p.sections?.length || 0), 0);
          const activePortals = deptPortals.filter((p) => p.isEnabled).length;
          const disabledPortals = deptPortals.length - activePortals;

          return (
            <div
              key={key}
              onClick={() => setSelectedDept(key)}
              className={`group cursor-pointer bg-gradient-to-br ${meta.gradient} border ${meta.border} rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner ${meta.badgeBg}`}>
                    <DeptIcon className="w-7 h-7" />
                  </div>

                  <span className={`text-xs px-3 py-1 rounded-full font-bold border ${meta.badgeBg}`}>
                    {deptPortals.length} Portals
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {meta.title}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed min-h-[48px]">{meta.description}</p>

                {/* Sub-portals Preview Tags */}
                <div className="mt-4 pt-4 border-t border-slate-800/80">
                  <div className="text-[11px] font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                    Included Portals:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {deptPortals.slice(0, 4).map((p) => (
                      <span
                        key={p.portalId}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/80"
                      >
                        {p.name.replace(' Portal', '')}
                      </span>
                    ))}
                    {deptPortals.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-amber-400 font-semibold border border-amber-500/20">
                        +{deptPortals.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">
                    <strong className="text-white">{totalSections}</strong> sections
                  </span>
                  {disabledPortals > 0 && (
                    <span className="text-rose-400 font-medium">({disabledPortals} disabled)</span>
                  )}
                </div>

                <div className="flex items-center gap-1 font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore Portals</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
}

