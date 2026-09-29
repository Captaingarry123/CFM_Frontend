import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    Package, Target, AlertTriangle, CheckCircle, Bell, Search,
    Filter, X, Plus, Edit, Trash2, Box, Layers, BarChart,
    RefreshCw, Info, Download, Save, ShoppingCart, Activity, 
    HardDrive, Anchor, ChevronDown, Clock, LayoutDashboard, 
    ChevronRight, BookOpen, ExternalLink, ClipboardList, Upload, ScrollText, UserCircle2
} from 'lucide-react';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import '../vessel/DailyCrewList.css'; 
import './SparePartsAnimations.css';
import './maintenance.css';
import './SparePartsPremium.css';
import { computeAlertStatus as evalPartAlert } from '../../utils/sparePartAlert';
import { parseSparePartsExcelBuffer } from '../../utils/sparePartsExcelImport';
import { SFI } from '../../data/vesselPmsEquipmentData';
import { appConfirm } from '../../utils/appDialog';

/** PMS Spare Parts REST API v1 (DexCentral spec) */
const SPARE_PARTS_V1 = '/v1/spare-parts';

/** Same hierarchy as PMS equipment tree — parent key `__ROOT__` for top-level sections 1–8 */
const EQUIPMENT_SFI_BY_CODE = new Map(SFI.map((item) => [String(item.c), item]));

function buildEquipmentSfiChildrenIndex() {
    const m = new Map();
    for (const item of SFI) {
        const pk = item.p == null || item.p === '' ? '__ROOT__' : String(item.p);
        if (!m.has(pk)) m.set(pk, []);
        m.get(pk).push(item);
    }
    for (const [, arr] of m) {
        arr.sort((a, b) => String(a.c).localeCompare(String(b.c), undefined, { numeric: true }));
    }
    return m;
}

const EQUIPMENT_SFI_CHILDREN = buildEquipmentSfiChildrenIndex();

function defaultCriticalityForEquipmentSfi(code) {
    const sec = String(code)[0];
    if (sec === '6' || sec === '4') return 'Critical';
    if (sec === '3' || sec === '5') return 'Essential';
    return 'Routine';
}

/** Recursive SFI picker — full equipment tree */
function EquipmentSfiTreeNodes({ parentKey, depth, searchNorm, subtreeHasMatch, expandedSet, toggleExpand, onPick }) {
    const children = EQUIPMENT_SFI_CHILDREN.get(parentKey) || [];
    const list = searchNorm
        ? children.filter((ch) => subtreeHasMatch?.get(ch.c))
        : children;

    return list.map((item) => {
        const kids = EQUIPMENT_SFI_CHILDREN.get(item.c) || [];
        const hasKids = kids.length > 0;
        const expanded = expandedSet.has(item.c);
        const showNested =
            hasKids &&
            (searchNorm ? kids.some((k) => subtreeHasMatch?.get(k.c)) : expanded);
        const chevronOpen = searchNorm ? showNested : expanded;

        return (
            <div key={item.c} className="sfi-tree-subnode" style={{ marginTop: depth ? 2 : 0 }}>
                <div className="sfi-subnode-hdr" style={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
                    {hasKids ? (
                        <button
                            type="button"
                            aria-expanded={chevronOpen}
                            aria-label={chevronOpen ? 'Collapse' : 'Expand'}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(item.c);
                            }}
                            style={{
                                background: 'none',
                                border: 0,
                                padding: 2,
                                marginTop: 2,
                                cursor: 'pointer',
                                color: 'inherit',
                                flexShrink: 0
                            }}
                        >
                            <ChevronRight
                                className={`h-3 w-3 transition-transform ${chevronOpen ? 'rotate-90' : ''}`}
                            />
                        </button>
                    ) : (
                        <span className="leaf-dot" style={{ marginTop: 6, marginLeft: 2, flexShrink: 0 }} />
                    )}
                    <div
                        role="button"
                        tabIndex={0}
                        className="sfi-leaf-item indent"
                        style={{ flex: 1, cursor: 'pointer', textAlign: 'left' }}
                        onClick={() => onPick(item)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onPick(item);
                            }
                        }}
                    >
                        <span className="leaf-code">{item.c}</span>
                        <span className="leaf-name">{item.n}</span>
                    </div>
                </div>
                {showNested ? (
                    <div className="sfi-node-children" style={{ marginLeft: depth ? 8 : 12 }}>
                        <EquipmentSfiTreeNodes
                            parentKey={item.c}
                            depth={depth + 1}
                            searchNorm={searchNorm}
                            subtreeHasMatch={subtreeHasMatch}
                            expandedSet={expandedSet}
                            toggleExpand={toggleExpand}
                            onPick={onPick}
                        />
                    </div>
                ) : null}
            </div>
        );
    });
}

const VESSEL_TYPES = [
    'ALL VESSELS',
    'OIL TANKER',
    'LNG/LPG CARRIER',
    'BULK CARRIER',
    'CONTAINER VESSEL',
    'PASSENGER/CRUISE',
    'OFFSHORE VESSEL'
];

/** Canonical label for parts applicable to any ship type */
const ALL_VESSELS_TYPE = 'ALL VESSELS';

/**
 * Canonical vessel type for display and filtering (matches backend `normalizeSparePartVesselTypeField`).
 * Unknown / legacy strings map to ALL VESSELS so they still behave like universal rows.
 */
function normalizeSparePartVesselType(v) {
    const s = String(v ?? '').trim().replace(/\s+/g, ' ');
    if (!s) return ALL_VESSELS_TYPE;
    const u = s.toUpperCase();
    if (u === 'ALL' || u === 'ALL VESSEL' || u === 'ALL VESSELS') return ALL_VESSELS_TYPE;
    const byUpper = VESSEL_TYPES.find((t) => t.toUpperCase() === u);
    if (byUpper) return byUpper;
    const lower = s.toLowerCase();
    const byLower = VESSEL_TYPES.find((t) => t.toLowerCase() === lower);
    return byLower || ALL_VESSELS_TYPE;
}

/**
 * Toolbar vessel-type filter: empty = no filter.
 * Specific type shows that type plus universal (ALL VESSELS) lines.
 * Selecting "ALL VESSELS" shows only universal lines.
 */
function partMatchesVesselTypeFilter(part, vesselFilter) {
    if (!vesselFilter) return true;
    const partT = normalizeSparePartVesselType(part.vesselType);
    const sel = normalizeSparePartVesselType(vesselFilter);
    if (sel === ALL_VESSELS_TYPE) return partT === ALL_VESSELS_TYPE;
    return partT === sel || partT === ALL_VESSELS_TYPE;
}

const VESSEL_LOCATIONS = [
    'ER Store Rack A',
    'ER Store Rack B',
    'ER Store Rack C',
    'ER Spare Parts Cabinet',
    'ER Store Self B1',
    'ER Store Self B2',
    'Bridge Equipment Room',
    'Deck Store Locker 1',
    'Deck Store Locker 2',
    'Safety Equipment Locker',
    'Bosun Store',
    'CO2 Room',
    'Battery Room',
    'Main Switchboard Room',
    'Refrigeration Room',
    'Paint Storeroom'
];

/** Static assets in `public/` (e.g. system flow diagram). */
const sparePartsPublicUrl = (filename) => {
    const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
    return `${base}/${filename}`.replace(/([^:])\/{2,}/g, '$1/');
};

/** `/auth/me` uses `_id`; vessel login response often only has `id` on `user.vessel`. */
function resolveSparePartsVesselId(user, vesselIdFromQuery) {
    const q = (vesselIdFromQuery || '').trim();
    if (q) return q;
    const v = user?.vessel;
    if (v == null) return '';
    if (typeof v === 'object') {
        const raw = v._id ?? v.id;
        return raw != null && raw !== '' ? String(raw) : '';
    }
    return String(v);
}

/** Match backend spare-part SFI rules: 3-digit root, up to two dotted segments (1–3 digits each). */
function normalizeSparePartSfiInput(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    const prefixMatch = s.match(/^(\d{3})\b/);
    if (!prefixMatch) {
        const loose = s.match(/(\d{3})/);
        return loose ? loose[1] : '';
    }
    const prefix = prefixMatch[1];
    const rest = s.slice(prefix.length).replace(/^[^\d.]+/, '');
    const bits = rest.split('.').filter(Boolean);
    const tail = [];
    for (const seg of bits.slice(0, 2)) {
        const clean = String(seg).trim();
        if (!clean || !/^\d{1,3}$/.test(clean)) break;
        tail.push(clean.length <= 2 ? clean.padStart(2, '0') : clean);
    }
    return tail.length ? `${prefix}.${tail.join('.')}` : prefix;
}

const SpareParts = () => {
    const { user, userType, loading: authLoading } = useAuth();
    const [parts, setParts] = useState([]);
    const [equipmentList, setEquipmentList] = useState([]);
    const [loading, setLoading] = useState(true);

    const vesselObj = useMemo(() => {
        return user?.vessel && typeof user.vessel === 'object' ? user.vessel : null;
    }, [user]);
    const vesselName = vesselObj?.name || user?.vessel?.name || '';
    const [vesselDetailsLoading, setVesselDetailsLoading] = useState(false);
    const [vesselDetailsData, setVesselDetailsData] = useState(null);
    const vesselDetailsSource = vesselDetailsData && typeof vesselDetailsData === 'object' ? vesselDetailsData : vesselObj;
    const vesselDetailsRows = useMemo(() => {
        if (!vesselDetailsSource) return [];

        const v = vesselDetailsSource;
        const rows = [];

        const add = (label, value) => {
            const s = String(value ?? '').trim();
            if (!s) return;
            rows.push({ label, value: s });
        };

        // Friendly, user-facing fields first
        add('Vessel Name', v.name);
        add('IMO', v.imo);
        add('MMSI', v.mmsi);
        add('Call Sign', v.callSign);
        add('Vessel Type', v.vesselType);
        add('Flag State', v.flagState);
        add('Port of Registry', v.portOfRegistry);
        add('Class Society', v.classSociety);
        add('Year Built', v.yearBuilt);
        add('Place Built', v.placeBuilt);
        add('Registered Owner', v.registeredOwner);
        add('Status', v.status);

        // Populated relations (backend now populates)
        add('Client', v.client?.companyName || v.client?.contactPerson);
        add('Created By', v.createdBy?.fullName || v.createdBy?.email);
        add('Crewing Staff', v.crewingStaff?.fullName || v.crewingStaff?.email);
        add('Technical Staff', v.technicalStaff?.fullName || v.technicalStaff?.email);

        // Log config (show readable toggles)
        if (v.logConfig && typeof v.logConfig === 'object') {
            add('Generator 3 Available', v.logConfig.hasGenerator3 === true ? 'Yes' : v.logConfig.hasGenerator3 === false ? 'No' : '');
            add('VLSFO Enabled', v.logConfig.vlsfoEnabled === true ? 'Yes' : v.logConfig.vlsfoEnabled === false ? 'No' : '');
            add('Cylinder Oil Enabled', v.logConfig.cylinderOilEnabled === true ? 'Yes' : v.logConfig.cylinderOilEnabled === false ? 'No' : '');
            add('Sludge Tank Capacity (m³)', v.logConfig.sludgeTankCapacityM3);
        }

        // Optional: show created/updated in a human way (hide raw IDs)
        if (v.createdAt) add('Created', new Date(v.createdAt).toLocaleString());
        if (v.updatedAt) add('Last Updated', new Date(v.updatedAt).toLocaleString());

        // If still too few fields (data missing), show a small hint row
        if (rows.length <= 3) {
            add('Note', 'More vessel fields are not saved in this record yet.');
        }

        return rows;
    }, [vesselDetailsSource]);

    // Modern UI State
    const [currentView, setCurrentView] = useState('inventory'); // inventory, critical, summary
    const [notifyOpen, setNotifyOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [notifyAllModalOpen, setNotifyAllModalOpen] = useState(false);
    const [vesselDetailsOpen, setVesselDetailsOpen] = useState(false);
    const [npTab, setNpTab] = useState('alerts');
    
    // Filtering & Form
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all'); // all, Critical, Essential, Routine, low, out
    const [activeSfi, setActiveSfi] = useState('');
    const [sfiSidebarOpen, setSfiSidebarOpen] = useState(false);
    const [sideSearch, setSideSearch] = useState('');
    const [vesselFilter, setVesselFilter] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });
    const [isEditing, setIsEditing] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 20;

    const [formData, setFormData] = useState({
        name: '', partNumber: '', sfi: '', criticality: 'Routine', unit: 'Pcs',
        minStock: 5, onBoardQty: 0, leadTimeDays: 14, leadTimeDisplay: '2-4 wks', supplier: '',
        location: '', sfiDescription: '', remarks: '',
        reorderQty: 5, unitPriceUSD: 0, lastOrderedDate: null, vesselType: ALL_VESSELS_TYPE
    });

    const [sentNotifications, setSentNotifications] = useState([]);
    const [pendingOrdersList, setPendingOrdersList] = useState([]);
    const [customShoreNote, setCustomShoreNote] = useState('');
    const [historyModalOpen, setHistoryModalOpen] = useState(false);
    const [selectedPartHistory, setSelectedPartHistory] = useState([]);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const [activeHistoryPart, setActiveHistoryPart] = useState(null);

    const [flowDocsModalOpen, setFlowDocsModalOpen] = useState(false);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const vesselIdFromQuery = queryParams.get('vesselId');
    const vesselId = resolveSparePartsVesselId(user, vesselIdFromQuery);
    const [sfiBrowserOpen, setSfiBrowserOpen] = useState(false);
    const [sfiSearch, setSfiSearch] = useState('');
    const [expandedEquipmentSfi, setExpandedEquipmentSfi] = useState(() => new Set());

    const stockSaveTimers = useRef({});
    const scrollToPartIdRef = useRef(null);
    const [uploadingExcel, setUploadingExcel] = useState(false);
    const [pendingMinStock, setPendingMinStock] = useState({});
    const [bannerDismiss, setBannerDismiss] = useState(() => {
        try {
            const raw = sessionStorage.getItem('sparePartsBannerDismiss');
            return raw ? JSON.parse(raw) : { out: false, low: false };
        } catch {
            return { out: false, low: false };
        }
    });

    const persistBannerDismiss = (next) => {
        setBannerDismiss(next);
        try {
            sessionStorage.setItem('sparePartsBannerDismiss', JSON.stringify(next));
        } catch { /* ignore */ }
    };

    const SaveIcon = Save; // Floppy icon

    const daysToNextPortForAlert = useMemo(() => {
        const v = queryParams.get('daysToNextPort');
        if (v === null || v === '') return undefined;
        const n = Number(v);
        return Number.isFinite(n) && n >= 0 ? n : undefined;
    }, [location.search]);

    useEffect(() => {
        if (authLoading) return;
        if (!vesselId) {
            setLoading(false);
            return;
        }
        loadSpareParts();
        loadEquipment();
        loadSentNotifications();
        loadPendingOrders();
    }, [vesselId, daysToNextPortForAlert, authLoading]);

    const loadVesselDetails = useCallback(async () => {
        if (!vesselId) return null;
        try {
            setVesselDetailsLoading(true);
            const r = await api.get(`/maintenance/vessels/${vesselId}/details`);
            const v = r?.data?.vessel || null;
            setVesselDetailsData(v);
            return v;
        } catch (e) {
            setVesselDetailsData(null);
            toast.error('Failed to load vessel details');
            return null;
        } finally {
            setVesselDetailsLoading(false);
        }
    }, [vesselId]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, filterCategory, activeSfi, vesselFilter, currentView]);

    /** Align with backend maintenance.js: canCreateOrEditPart — substring match on role */
    const canCreateOrEditPart = useMemo(() => {
        const role = String(user?.role || '').toLowerCase().trim();
        const type = String(userType || '').toLowerCase().trim();
        if (['admin', 'super_admin', 'super admin'].includes(type)) return true;
        if (type !== 'vessel') return false;
        return role.includes('master') || role.includes('chief') || role.includes('admin');
    }, [user, userType]);

    /** Backend isMasterOrChief — order, notify shore */
    const canOrderOrNotify = useMemo(() => {
        const role = String(user?.role || '').toLowerCase().trim();
        const type = String(userType || '').toLowerCase().trim();
        if (['admin', 'super_admin', 'super admin'].includes(type)) return true;
        if (type !== 'vessel') return false;
        return role.includes('master') || role.includes('chief');
    }, [user, userType]);

    /** View history / confirm receipt — any vessel user on that vessel (backend: hasVesselAccess) */
    const canVesselInventoryActions = useMemo(() => {
        const type = String(userType || '').toLowerCase().trim();
        return type === 'vessel' || ['admin', 'super_admin', 'super admin'].includes(type);
    }, [userType]);

    /** Legacy name: add/edit modals, top-bar actions that need editor role */
    const canModify = canCreateOrEditPart;

    const fleetVesselTypeForImport = useMemo(() => {
        if (typeof user?.vessel === 'object' && user.vessel?.vesselType) return String(user.vessel.vesselType).trim();
        return '';
    }, [user]);

    const excelImportAllVesselTypes = useMemo(() => {
        const t = String(userType || '').toLowerCase().trim();
        return ['admin', 'super_admin', 'super admin'].includes(t);
    }, [userType]);

    /** Newest first: prefer createdAt, else updatedAt (legacy rows without createdAt). */
    const docRecencyTs = (row) => {
        const c = row.createdAt ? new Date(row.createdAt).getTime() : NaN;
        if (Number.isFinite(c)) return c;
        const u = row.updatedAt ? new Date(row.updatedAt).getTime() : NaN;
        return Number.isFinite(u) ? u : 0;
    };

    const loadSpareParts = async () => {
        try {
            setLoading(true);
            const params = { vesselId };
            if (daysToNextPortForAlert !== undefined) params.daysToNextPort = daysToNextPortForAlert;
            const response = await api.get(SPARE_PARTS_V1, { params });
            const enrichedData = response.data.map(item => ({
                ...item,
                name: item.partName || item.name,
                sfi: item.sfiCode || item.sfi || 'UNK',
                criticality: item.criticality || 'Routine',
                vesselType: item.vesselType != null && String(item.vesselType).trim()
                    ? normalizeSparePartVesselType(item.vesselType)
                    : ALL_VESSELS_TYPE,
                leadTimeDays: item.leadTimeDays ?? 14,
                leadTimeDisplay: item.leadTimeDisplay || '2-4 wks',
                reorderQty: item.reorderQty ?? item.minStock ?? 5,
                unitPriceUSD: item.unitPriceUSD || 0,
                lastOrderedDate: item.lastOrderedDate ? new Date(item.lastOrderedDate).toISOString().split('T')[0] : ''
            }));
            enrichedData.sort((a, b) => {
                const d = docRecencyTs(b) - docRecencyTs(a);
                if (d !== 0) return d;
                return String(b._id).localeCompare(String(a._id));
            });
            setParts(enrichedData);
        } catch (error) {
            toast.error('Failed to load spare parts inventory');
        } finally {
            setLoading(false);
        }
    };

    const loadEquipment = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/equipment-tree`);
            const flatten = (nodes) => {
                let result = [];
                nodes.forEach(node => {
                    result.push({ 
                        _id: node._id, 
                        name: node.name, 
                        equipmentTag: node.equipmentTag || '',
                        critical: node.critical || false
                    });
                    if (node.children) result = result.concat(flatten(node.children));
                });
                return result;
            };
            setEquipmentList(flatten(response.data));
        } catch (error) {
            console.error('Error loading equipment:', error);
        }
    };

    const loadSentNotifications = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/spare-parts/notifications`);
            const rows = [...(response.data || [])];
            rows.sort((a, b) => docRecencyTs(b) - docRecencyTs(a));
            setSentNotifications(rows);
        } catch (error) {
            console.error('Error loading notifications:', error);
        }
    };

    const loadPendingOrders = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/spare-parts/orders`);
            const rows = (response.data || []).map((p) => ({
                ...p,
                name: p.partName || p.name
            }));
            rows.sort((a, b) => docRecencyTs(b) - docRecencyTs(a));
            setPendingOrdersList(rows);
        } catch (error) {
            console.error('Error loading orders:', error);
        }
    };

    const loadPartHistory = async (part) => {
        setActiveHistoryPart(part);
        setHistoryModalOpen(true);
        setLoadingHistory(true);
        try {
            const response = await api.get(`${SPARE_PARTS_V1}/${part._id}/transactions`);
            setSelectedPartHistory(response.data);
        } catch (error) {
            toast.error('Failed to load transaction history');
        } finally {
            setLoadingHistory(false);
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const rawSfi =
                (formData.sfi || '').trim() ||
                [formData.sfiGroup, formData.sfiSystem, formData.sfiComponent].filter(Boolean).join('.');
            const finalSfi = normalizeSparePartSfiInput(rawSfi);
            const sfiShape = /^\d{3}(\.\d{1,3}){0,2}$/;
            if (!finalSfi || !sfiShape.test(finalSfi)) {
                toast.error(
                    'Choose or enter a valid SFI code (three digits, e.g. 871, optionally with segments like 871.01.02).'
                );
                return;
            }
            const payload = { ...formData, sfi: finalSfi };
            delete payload.sfiGroup;
            delete payload.sfiSystem;
            delete payload.sfiComponent;

            // Fix Mongoose validation cast errors for empty optional fields
            if (!payload.equipment || payload.equipment === '') delete payload.equipment;
            if (!payload.lastOrderedDate || payload.lastOrderedDate === '') delete payload.lastOrderedDate;
            if (isNaN(payload.onBoardQty) || payload.onBoardQty === '') payload.onBoardQty = 0;
            if (isNaN(payload.minStock) || payload.minStock === '') payload.minStock = 5;
            if (isNaN(payload.reorderQty) || payload.reorderQty === '') payload.reorderQty = 5;
            if (isNaN(payload.leadTimeDays) || payload.leadTimeDays === '') payload.leadTimeDays = 14;
            if (isNaN(payload.unitPriceUSD) || payload.unitPriceUSD === '') payload.unitPriceUSD = 0;

            if (isEditing) {
                await api.put(`${SPARE_PARTS_V1}/${selectedId}`, payload);
                toast.success('Part updated successfully');
            } else {
                await api.post(SPARE_PARTS_V1, { ...payload, vesselId, vessel: vesselId });
                toast.success('Part added to inventory');
            }
            setModalOpen(false);
            loadSpareParts();
        } catch (error) {
            const backendMsg = error?.response?.data?.message || error?.response?.data?.errorCode;
            toast.error(backendMsg ? `Failed to save part: ${backendMsg}` : 'Failed to save part');
        }
    };

    const handleExcelFileChange = async (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        if (!canCreateOrEditPart) {
            toast.error('You do not have permission to import parts');
            return;
        }
        if (!vesselId) {
            toast.error('No vessel selected');
            return;
        }
        const lower = file.name.toLowerCase();
        if (!lower.endsWith('.xlsx') && !lower.endsWith('.xls')) {
            toast.error('Please choose an Excel file (.xlsx or .xls)');
            return;
        }
        setUploadingExcel(true);
        try {
            const buf = await file.arrayBuffer();
            const { parts, skipped, rowErrors } = parseSparePartsExcelBuffer(buf, {
                fleetVesselType: fleetVesselTypeForImport,
                importAllVesselTypes: excelImportAllVesselTypes
            });
            if (!parts.length) {
                const hint = excelImportAllVesselTypes
                    ? ' No valid data rows (check headers and SFI codes).'
                    : fleetVesselTypeForImport
                        ? ` No rows matched vessel type “${fleetVesselTypeForImport}” or ALL VESSELS.`
                        : ' No ALL VESSELS rows found (set vessel type on the ship profile to import type-specific sheets).';
                toast.error(
                    (rowErrors[0] && rowErrors[0].reason) || `No rows to import.${hint}`
                );
                return;
            }
            const res = await api.post(`${SPARE_PARTS_V1}/bulk-import`, { vesselId, parts });
            const d = res.data;
            const msg = `Import done: ${d.created || 0} new, ${d.updated || 0} updated`;
            const tail = [
                d.failed ? `${d.failed} rejected` : null,
                skipped ? `${skipped} sheet rows skipped` : null
            ]
                .filter(Boolean)
                .join(' · ');
            toast.success(tail ? `${msg} (${tail})` : msg);
            loadSpareParts();
        } catch (err) {
            const m = err?.response?.data?.message || err?.response?.data?.errorCode || err.message;
            toast.error(m || 'Excel import failed');
        } finally {
            setUploadingExcel(false);
        }
    };

    const handleDelete = async (id) => {
        if (!canCreateOrEditPart) return toast.error('You do not have permission to delete parts');
        if (!await appConfirm('Remove this part from inventory?')) return;
        try {
            await api.delete(`${SPARE_PARTS_V1}/${id}`);
            toast.success('Part removed');
            loadSpareParts();
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Failed to delete part');
        }
    };

    const handleStockUpdate = (id, newQty) => {
        const parsedQty = parseInt(newQty, 10);
        if (Number.isNaN(parsedQty) || parsedQty < 0) return;

        setParts(prev => prev.map(p => p._id === id ? { ...p, onBoardQty: parsedQty } : p));

        if (stockSaveTimers.current[id]) clearTimeout(stockSaveTimers.current[id]);
        stockSaveTimers.current[id] = setTimeout(async () => {
            try {
                await api.patch(`${SPARE_PARTS_V1}/${id}/stock`, {
                    onBoardQty: parsedQty,
                    transactionType: 'adjustment'
                });
                toast.success('Stock updated');
                loadSpareParts();
            } catch (error) {
                toast.error('Failed to update stock');
                loadSpareParts();
            }
        }, 450);
    };

    const handleOrderPart = async (id) => {
        if (!canOrderOrNotify) return toast.error('Unauthorized: Only Master/Chief Engineer can initiate orders');
        try {
            await api.post(`${SPARE_PARTS_V1}/${id}/create-order`);
            toast.success('Purchase order created & sent to shore');
            loadSpareParts();
            loadPendingOrders();
        } catch (error) {
            toast.error('Failed to create order');
        }
    };

    const handleReceivePart = async (id, qty) => {
        if (!canVesselInventoryActions) return toast.error('Unauthorized');
        try {
            await api.post(`/maintenance/spare-parts/${id}/receive`, { receivedQty: qty });
            toast.success('Parts received and inventory updated');
            loadSpareParts();
            loadPendingOrders();
        } catch (error) {
            toast.error('Failed to confirm receipt');
        }
    };


    const handleNotifyShore = async (partsList) => {
        if (!canOrderOrNotify) return toast.error('Unauthorized');
        try {
            const formattedAlerts = partsList.map(p => ({
                partId: p._id,
                name: p.name,
                partNumber: p.partNumber,
                currentQty: p.onBoardQty,
                requiredQty: p.reorderQty || (p.minStock - p.onBoardQty) || 5,
                urgency: p.priority || 'NORMAL'
            }));

            await api.post(`${SPARE_PARTS_V1}/notify-all`, {
                vesselId,
                type: 'SPARE_PART_BULK_ALERT',
                alerts: formattedAlerts,
                customNote: customShoreNote,
                timestamp: new Date().toISOString()
            });
            toast.success("Alerts transmitted to Shore Superintendency");
            setNotifyAllModalOpen(false);
            setNotifyOpen(false);
            setCustomShoreNote('');
            loadSentNotifications();
        } catch (error) {
            toast.error("Failed to transmit alerts");
        }
    };


    const computedParts = useMemo(() => {
        return parts.map((p) => ({ ...p, ...evalPartAlert(p, daysToNextPortForAlert) }));
    }, [parts, daysToNextPortForAlert]);

    /** Inventory + stats + alerts respect toolbar vessel-type dropdown */
    const partsFilteredByVessel = useMemo(() => {
        if (!vesselFilter) return computedParts;
        return computedParts.filter((p) => partMatchesVesselTypeFilter(p, vesselFilter));
    }, [computedParts, vesselFilter]);

    const handleSfiClick = (sfiCode) => {
        setSearchQuery(sfiCode);
        setFilterCategory('all');
        setCurrentView('inventory');
        toast.success(`Showing parts for SFI: ${sfiCode}`);
    };

    const stats = useMemo(() => {
        let critical = 0, essential = 0, routine = 0;
        let totalValue = 0;
        let sfiGroups = {};
        
        let criticalAlert = 0;
        partsFilteredByVessel.forEach(p => {
            if (p.criticality === 'Critical') {
                critical++;
                if (p.alertStatus === 'low' || p.alertStatus === 'out') criticalAlert++;
            } else if (p.criticality === 'Essential') essential++;
            else routine++;

            // Value calculation
            totalValue += (p.onBoardQty * (p.unitPriceUSD || 0));

            // SFI grouping by the first 3 digits
            const fullSfi = p.sfi || 'UNK';
            const groupCode = fullSfi.split('.')[0];
            
            if (!sfiGroups[groupCode]) {
                sfiGroups[groupCode] = { 
                    code: groupCode,
                    name: p.sfiDescription || p.equipment?.name || 'Uncategorized System',
                    critical: 0, 
                    essential: 0, 
                    routine: 0, 
                    total: 0,
                    vesselType: p.vesselType || 'ALL'
                };
            }
            
            sfiGroups[groupCode].total += 1;
            if (p.criticality === 'Critical') sfiGroups[groupCode].critical++;
            else if (p.criticality === 'Essential') sfiGroups[groupCode].essential++;
            else sfiGroups[groupCode].routine++;
        });

        const sfiList = Object.values(sfiGroups).sort((a, b) => a.code.localeCompare(b.code));

        return { total: partsFilteredByVessel.length, critical, criticalAlert, essential, routine, totalValue, sfiList };
    }, [partsFilteredByVessel]);

    const lowOrOutParts = useMemo(
        () => partsFilteredByVessel.filter((p) => p.alertStatus === 'out' || p.alertStatus === 'low'),
        [partsFilteredByVessel]
    );

    const outBannerParts = useMemo(() => partsFilteredByVessel.filter((p) => p.alertStatus === 'out'), [partsFilteredByVessel]);
    const lowBannerParts = useMemo(() => partsFilteredByVessel.filter((p) => p.alertStatus === 'low'), [partsFilteredByVessel]);

    const handleNotifyOnePart = async (part) => {
        if (!canOrderOrNotify) return toast.error('Unauthorized');
        try {
            await api.post(`${SPARE_PARTS_V1}/${part._id}/notify-shore`, { customNote: customShoreNote || undefined });
            toast.success('Shore office notified');
            loadSentNotifications();
        } catch (e) {
            toast.error('Notify shore failed');
        }
    };

    const saveMinStockBatch = async () => {
        if (!canCreateOrEditPart) return toast.error('Unauthorized');
        const updates = Object.entries(pendingMinStock).filter(([id, raw]) => {
            const n = parseInt(String(raw), 10);
            const prev = parts.find((p) => p._id === id)?.minStock;
            return !Number.isNaN(n) && n !== prev;
        });
        if (!updates.length) {
            setPendingMinStock({});
            return;
        }
        try {
            await Promise.all(updates.map(([id, raw]) => {
                const n = parseInt(String(raw), 10);
                if (Number.isNaN(n) || n < 0 || n > 999) throw new Error('minStock 0–999');
                return api.patch(`${SPARE_PARTS_V1}/${id}`, { minStock: n });
            }));
            toast.success('Minimum stock levels saved');
            setPendingMinStock({});
            loadSpareParts();
        } catch (e) {
            toast.error(e.message || 'Save failed');
        }
    };

    // Filtering (vessel type already applied via partsFilteredByVessel)
    const filteredParts = useMemo(() => {
        let filtered = [...partsFilteredByVessel];
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.name?.toLowerCase().includes(lowerQuery) ||
                p.partNumber?.toLowerCase().includes(lowerQuery) ||
                p.sfi?.toLowerCase().includes(lowerQuery)
            );
        }
        if (activeSfi) {
            filtered = filtered.filter(p => (p.sfi || '').startsWith(activeSfi));
        }
        if (filterCategory !== 'all') {
            if (['Critical', 'Essential', 'Routine'].includes(filterCategory)) {
                filtered = filtered.filter(p => p.criticality === filterCategory);
            } else if (filterCategory === 'low') {
                filtered = filtered.filter(p => p.alertStatus === 'low');
            } else if (filterCategory === 'out') {
                filtered = filtered.filter(p => p.alertStatus === 'out');
            }
        }
        if (sortConfig.key) {
            const { key, direction } = sortConfig;
            filtered.sort((a, b) => {
                const av = key === 'onBoardQty' ? Number(a[key] || 0) : (a[key] || '').toString().toLowerCase();
                const bv = key === 'onBoardQty' ? Number(b[key] || 0) : (b[key] || '').toString().toLowerCase();
                if (av < bv) return direction === 'asc' ? -1 : 1;
                if (av > bv) return direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        return filtered;
    }, [partsFilteredByVessel, searchQuery, filterCategory, activeSfi, sortConfig]);

    const totalPages = Math.ceil(filteredParts.length / ITEMS_PER_PAGE) || 1;
    const paginatedRows = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredParts.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredParts, currentPage]);

    const criticalPartsList = useMemo(
        () => partsFilteredByVessel.filter((p) => p.criticality === 'Critical'),
        [partsFilteredByVessel]
    );
    const criticalPartsFiltered = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return criticalPartsList;
        return criticalPartsList.filter(
            (p) =>
                (p.name || '').toLowerCase().includes(q) ||
                (p.partNumber || '').toLowerCase().includes(q) ||
                String(p.sfi || '')
                    .toLowerCase()
                    .includes(q)
        );
    }, [criticalPartsList, searchQuery]);
    const totalCriticalPages = Math.ceil(criticalPartsFiltered.length / ITEMS_PER_PAGE) || 1;
    const paginatedCriticalParts = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return criticalPartsFiltered.slice(start, start + ITEMS_PER_PAGE);
    }, [criticalPartsFiltered, currentPage]);

    const dashboardSfiList = stats.sfiList;
    const dashboardSfiFiltered = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return dashboardSfiList;
        return dashboardSfiList.filter(
            (s) =>
                String(s.code || '')
                    .toLowerCase()
                    .includes(q) ||
                (s.name || '').toLowerCase().includes(q)
        );
    }, [dashboardSfiList, searchQuery]);
    const totalDashboardPages = Math.ceil(dashboardSfiFiltered.length / ITEMS_PER_PAGE) || 1;
    const paginatedDashboardSfi = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return dashboardSfiFiltered.slice(start, start + ITEMS_PER_PAGE);
    }, [dashboardSfiFiltered, currentPage]);

    const recentActivityItems = useMemo(() => {
        const rows = [];
        const ts = (v) => {
            const t = v ? new Date(v).getTime() : 0;
            return Number.isFinite(t) ? t : 0;
        };
        (sentNotifications || []).forEach((n) => {
            rows.push({
                id: `n-${n._id}`,
                at: ts(n.createdAt || n.updatedAt),
                label: 'Transmit toast(shore)',
                detail: n.title || 'Spare parts alert',
                sub: [n.message, n.metadata?.customNote].filter(Boolean).join(' · ') || '—',
                tone: 'teal',
                nav: { type: 'notify' }
            });
        });
        (pendingOrdersList || []).forEach((p) => {
            rows.push({
                id: `o-${p._id}`,
                at: ts(p.updatedAt || p.createdAt),
                label: 'Order pending',
                detail: p.name || p.partName || 'Part',
                sub: `Awaiting receipt • reorder ${p.reorderQty ?? '—'} ${p.unit || ''}`.trim(),
                tone: 'indigo',
                nav: { type: 'order', partId: p._id }
            });
        });
        [...parts]
            .sort((a, b) => ts(b.updatedAt || b.createdAt) - ts(a.updatedAt || a.createdAt))
            .slice(0, 10)
            .forEach((p) => {
                const at = ts(p.updatedAt || p.createdAt);
                if (!at) return;
                rows.push({
                    id: `p-${p._id}`,
                    at,
                    label: 'Part record',
                    detail: p.name || p.partName || p.partNumber,
                    sub: `Stock ${p.onBoardQty ?? 0} • min ${p.minStock ?? '—'} • SFI ${p.sfi || '—'}`,
                    tone: 'slate',
                    nav: { type: 'part', partId: p._id }
                });
            });
        return rows.sort((a, b) => b.at - a.at).slice(0, 24);
    }, [sentNotifications, pendingOrdersList, parts]);

    const handleRecentActivityNavigate = useCallback(
        (row) => {
            if (!row?.nav) return;
            if (row.nav.type === 'notify') {
                setNpTab('sent');
                setNotifyOpen(true);
                return;
            }
            const partId = row.nav.partId;
            if (!partId) return;
            const part = parts.find((p) => String(p._id) === String(partId));
            const q = (part?.partNumber || part?.name || '').trim();
            setCurrentView('inventory');
            setFilterCategory('all');
            setActiveSfi('');
            setVesselFilter('');
            setSearchQuery(q || String(partId));
            scrollToPartIdRef.current = partId;
            setCurrentPage(1);
        },
        [parts]
    );

    useEffect(() => {
        const id = scrollToPartIdRef.current;
        if (!id || currentView !== 'inventory') return;
        const idx = filteredParts.findIndex((p) => String(p._id) === String(id));
        if (idx === -1) return;
        const page = Math.floor(idx / ITEMS_PER_PAGE) + 1;
        if (page !== currentPage) {
            setCurrentPage(page);
            return;
        }
        const raf = requestAnimationFrame(() => {
            document.querySelector(`[data-spare-part-id="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            scrollToPartIdRef.current = null;
        });
        return () => cancelAnimationFrame(raf);
    }, [currentView, filteredParts, currentPage, searchQuery]);

    const renderRecentActivitySection = () => (
        <div className="recent-activity-panel">
            <div className="recent-activity-hdr">
                <ScrollText className="recent-activity-icon" aria-hidden />
                <div>
                    <div className="recent-activity-title">Recent activity</div>
                    <div className="recent-activity-sub">Click a row to open inventory, orders, or sent alerts</div>
                </div>
            </div>
            {recentActivityItems.length === 0 ? (
                <div className="recent-activity-empty">No recent activity yet.</div>
            ) : (
                <ul className="recent-activity-list">
                    {recentActivityItems.map((row) => (
                        <li key={row.id}>
                            <button
                                type="button"
                                className={`recent-activity-item recent-activity-item--${row.tone} recent-activity-clickable`}
                                onClick={() => handleRecentActivityNavigate(row)}
                            >
                                <span className={`recent-activity-dot recent-activity-dot--${row.tone}`} aria-hidden />
                                <div className="recent-activity-body">
                                    <div className="recent-activity-row1">
                                        <span className="recent-activity-label">{row.label}</span>
                                        <time className="recent-activity-time" dateTime={row.at ? new Date(row.at).toISOString() : undefined}>
                                            {row.at ? new Date(row.at).toLocaleString() : '—'}
                                        </time>
                                    </div>
                                    <div className="recent-activity-detail">{row.detail}</div>
                                    {row.sub && row.sub !== '—' ? <div className="recent-activity-sub">{row.sub}</div> : null}
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

    const renderTabSearchBar = () => (
        <div className="toolbar tab-search-toolbar" style={{ marginBottom: 14 }}>
            <div className="search-wrap" style={{ flex: '1 1 280px', minWidth: 0, maxWidth: 560 }}>
                <Search className="search-icon" />
                <input
                    placeholder={
                        currentView === 'summary'
                            ? 'Search SFI code or system name…'
                            : 'Search parts by name, SFI or part no…'
                    }
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search spare parts"
                />
            </div>
            <button type="button" className="export-btn" style={{ flexShrink: 0 }} onClick={() => setCurrentPage(1)}>
                Search
            </button>
            {searchQuery.trim() ? (
                <button
                    type="button"
                    className="export-btn"
                    style={{ flexShrink: 0 }}
                    onClick={() => {
                        setSearchQuery('');
                        setCurrentPage(1);
                    }}
                >
                    Clear
                </button>
            ) : null}
        </div>
    );

    const renderVesselTypeFilterControls = (countText) => (
        <>
            <select
                className="tb-select"
                value={vesselFilter}
                onChange={(e) => setVesselFilter(e.target.value)}
                aria-label="Filter by vessel type"
            >
                <option value="">All Vessel Types</option>
                {VESSEL_TYPES.map((v) => (
                    <option key={v} value={v}>
                        {v}
                    </option>
                ))}
            </select>
            {countText != null && countText !== '' ? <div className="row-count">{countText}</div> : null}
        </>
    );

    const renderVesselTypeFilterRow = (countText) => (
        <div
            className="toolbar tab-search-toolbar vessel-type-filter-toolbar"
            style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}
        >
            {renderVesselTypeFilterControls(countText)}
        </div>
    );

    const openEditModal = (part) => {
        setFormData({
            name: part.name || '',
            partNumber: part.partNumber || '',
            sfi: part.sfi || '',
            criticality: part.criticality || 'Routine',
            unit: part.unit || 'Pcs',
            minStock: part.minStock || 5,
            onBoardQty: part.onBoardQty || 0,
            leadTimeDays: part.leadTimeDays || 14,
            leadTimeDisplay: part.leadTimeDisplay || '2-4 wks',
            supplier: part.supplier || '',
            location: part.location || '',
            equipment: part.equipment?._id || part.equipment || '',
            sfiDescription: part.sfiDescription || '',
            remarks: part.remarks || '',
            reorderQty: part.reorderQty || 5,
            unitPriceUSD: part.unitPriceUSD || 0,
            lastOrderedDate: part.lastOrderedDate ? new Date(part.lastOrderedDate).toISOString().split('T')[0] : '',
            vesselType: normalizeSparePartVesselType(part.vesselType)
        });
        setSelectedId(part._id);
        setIsEditing(true);
        setModalOpen(true);
    };

    const openAddModal = () => {
        setFormData({
            name: '', partNumber: '', sfi: '', criticality: 'Routine', unit: 'Pcs',
            minStock: 5, onBoardQty: 0, leadTimeDays: 14, leadTimeDisplay: '2-4 wks', supplier: '', 
            location: '', equipment: '', sfiDescription: '', remarks: '',
            reorderQty: 5, unitPriceUSD: 0, lastOrderedDate: '', vesselType: ALL_VESSELS_TYPE
        });
        setIsEditing(false);
        setModalOpen(true);
    };

    // Modern Render Helpers
    const getStatColor = (status) => {
        if (status === 'Critical' || status === 'OUT') return 'text-[#DC2626] bg-[#DC2626]/10 border-[#DC2626]/20';
        if (status === 'Essential' || status === 'LOW') return 'text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20';
        return 'text-[#16A34A] bg-[#16A34A]/10 border-[#16A34A]/20';
    };

    const sfiSidebarStats = useMemo(() => {
        const by = new Map();
        partsFilteredByVessel.forEach((p) => {
            const raw = String(p.sfi || '').trim();
            if (!raw) return;
            const top = raw.split('.')[0];
            if (!by.has(top)) {
                const meta = EQUIPMENT_SFI_BY_CODE.get(top);
                by.set(top, {
                    name: meta?.n || top,
                    total: 0,
                    critical: 0,
                    essential: 0,
                    routine: 0
                });
            }
            const row = by.get(top);
            row.total += 1;
            if (p.criticality === 'Critical') row.critical += 1;
            else if (p.criticality === 'Essential') row.essential += 1;
            else if (p.criticality === 'Routine') row.routine += 1;
        });
        return Array.from(by.entries())
            .map(([code, v]) => ({ code, ...v }))
            .filter((row) => row.total > 0)
            .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
    }, [partsFilteredByVessel]);

    const searchNorm = sfiSearch.trim().toLowerCase();

    const equipmentSfiSubtreeHasMatch = useMemo(() => {
        if (!searchNorm) return null;
        const memo = new Map();
        const dfs = (item) => {
            if (!item || memo.has(item.c)) return memo.get(item.c);
            const selfHit = `${item.c} ${item.n}`.toLowerCase().includes(searchNorm);
            const children = EQUIPMENT_SFI_CHILDREN.get(item.c) || [];
            const childHit = children.some((ch) => dfs(ch));
            const v = selfHit || childHit;
            memo.set(item.c, v);
            return v;
        };
        (EQUIPMENT_SFI_CHILDREN.get('__ROOT__') || []).forEach((r) => dfs(r));
        return memo;
    }, [searchNorm]);

    const toggleEquipmentSfiExpand = useCallback((code) => {
        setExpandedEquipmentSfi((prev) => {
            const next = new Set(prev);
            if (next.has(code)) next.delete(code);
            else next.add(code);
            return next;
        });
    }, []);

    const handlePickEquipmentSfi = useCallback(
        (item) => {
            setFormData((prev) => ({
                ...prev,
                sfi: item.c,
                sfiDescription: item.n,
                ...(!isEditing ? { criticality: defaultCriticalityForEquipmentSfi(item.c) } : {})
            }));
            setSfiBrowserOpen(false);
        },
        [isEditing]
    );

    const handleSort = (key) => {
        setSortConfig((prev) => {
            if (prev.key === key) {
                return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
            }
            return { key, direction: 'asc' };
        });
    };

    const mainContent = (
        <div className="spare-parts-premium">
            <div className="layout">
                {/* Sidebar */}
                <div className="sidebar" style={{display: sfiSidebarOpen ? 'flex' : 'none'}}>
                    <div className="side-search-wrap">
                        <Search className="side-search-icon" />
                        <div className="side-search">
                            <input placeholder="Filter SFI system..." value={sideSearch} onChange={e => setSideSearch(e.target.value)} />
                        </div>
                    </div>
                    <div className="side-section">Classification</div>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {sfiSidebarStats.filter(s => `${s.code} ${s.name}`.toLowerCase().includes(sideSearch.toLowerCase())).map(s => (
                            <div key={s.code} className={`side-item ${activeSfi === s.code ? 'active' : ''}`} onClick={() => setActiveSfi(prev => prev === s.code ? '' : s.code)}>
                                <div className="side-item-left">
                                    <div className="side-item-code">{s.code}</div>
                                    <div className="side-item-name">{s.name}</div>
                                </div>
                                <div className="side-badge">{s.total}</div>
                            </div>
                        ))}
                    </div>
                    <div className="side-footer">
                        <div className="side-stats">
                            <div className="side-stat">
                                <div className="side-stat-val c">{sfiSidebarStats.reduce((a,b)=>a+b.critical,0)}</div>
                                <div className="side-stat-lbl">CRIT</div>
                            </div>
                            <div className="side-stat">
                                <div className="side-stat-val e">{sfiSidebarStats.reduce((a,b)=>a+b.essential,0)}</div>
                                <div className="side-stat-lbl">ESS</div>
                            </div>
                            <div className="side-stat">
                                <div className="side-stat-val r">{sfiSidebarStats.reduce((a,b)=>a+b.routine,0)}</div>
                                <div className="side-stat-lbl">RTN</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main */}
                <div className="main">
                    <div className="page-hdr">
                        <div className="ph-breadcrumb">Maintenance / Registration / {user?.vessel?.name || 'Sea Hercules'}</div>
                        <div className="ph-title">Spare Parts & Inventory</div>
                        <div className="ph-sub">Manage vessel components, alerts, and classification purchase orders.</div>
                        <div className="ph-right">
                            <button
                                type="button"
                                onClick={async () => {
                                    if (!vesselId) return;
                                    setVesselDetailsOpen(true);
                                    if (!vesselDetailsData) await loadVesselDetails();
                                }}
                                disabled={!vesselId}
                                title={vesselId ? 'Click to view vessel details' : 'Vessel not available'}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    height: 34,
                                    padding: '0 12px',
                                    borderRadius: 10,
                                    background: 'rgba(255,255,255,.08)',
                                    border: '1px solid rgba(255,255,255,.14)',
                                    color: '#fff',
                                    fontWeight: 900,
                                    fontSize: 12,
                                    maxWidth: 260,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    cursor: vesselId ? 'pointer' : 'not-allowed',
                                    opacity: vesselId ? 1 : 0.6
                                }}
                            >
                                <UserCircle2 className="h-4 w-4" aria-hidden />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {vesselName || 'Vessel'}
                                </span>
                            </button>
                            <button className="ph-btn ph-btn-outline" onClick={() => setSfiSidebarOpen(!sfiSidebarOpen)}>{sfiSidebarOpen ? 'Hide' : 'Show'} Modules</button>
                            <button className="ph-btn ph-btn-primary" onClick={() => setNotifyAllModalOpen(true)}>Transmit Alert</button>
                        </div>
                    </div>

                    {/* Topbar (placed under page title) */}
                    <div className="topbar">
                        <div className="logo"><Box className="h-4 w-4" style={{strokeWidth:"3px"}} /></div>
                        <div className="brand">DexCentral<span className="brand-sub">PMS</span></div>
                        <div className="topbar-center">
                            <div className={`nav-pill ${currentView === 'inventory' ? 'active' : ''}`} style={{display: 'flex', alignItems: 'center'}} onClick={() => setCurrentView('inventory')}>
                                <ClipboardList className="h-4 w-4 mr-2" /> Inventory
                            </div>
                            <div className={`nav-pill ${currentView === 'critical' ? 'active' : ''}`} style={{display: 'flex', alignItems: 'center'}} onClick={() => setCurrentView('critical')}>
                                <AlertTriangle className="h-4 w-4 mr-2" /> Critical Parts
                            </div>
                            <div className={`nav-pill ${currentView === 'summary' ? 'active' : ''}`} style={{display: 'flex', alignItems: 'center'}} onClick={() => setCurrentView('summary')}>
                                <BarChart className="h-4 w-4 mr-2" /> Dashboard
                            </div>
                        </div>
                        <div className="topbar-right">
                            <button className="bell-btn" onClick={() => setNotifyOpen(!notifyOpen)}>
                                <Bell className="h-4 w-4" />
                                {lowOrOutParts.length > 0 && <span className="bell-dot">{lowOrOutParts.length}</span>}
                            </button>
                            <button className="export-btn" onClick={async () => {
                                try {
                                    const r = await api.get(`${SPARE_PARTS_V1}/export/csv`, {
                                        params: { vesselId },
                                        responseType: 'blob'
                                    });
                                    const url = window.URL.createObjectURL(r.data);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `spare-parts-export-${new Date().toISOString().slice(0, 10)}.csv`;
                                    a.click();
                                    window.URL.revokeObjectURL(url);
                                    toast.success('CSV downloaded');
                                } catch (e) {
                                    toast.error('Export failed');
                                }
                            }}>Export CSV</button>
                            {canCreateOrEditPart && (
                                <label
                                    className="export-btn"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        position: 'relative',
                                        overflow: 'hidden',
                                        margin: 0,
                                        cursor: uploadingExcel || !vesselId ? 'not-allowed' : 'pointer',
                                        opacity: uploadingExcel || !vesselId ? 0.55 : 1
                                    }}
                                    title="Columns: Vessel Type, SFI Code, System / Equipment, Part Name, Part No., Unit, Criticality, Min Stock"
                                    onClick={(ev) => {
                                        if (uploadingExcel || !vesselId) {
                                            ev.preventDefault();
                                            if (!vesselId) toast.error('Vessel not loaded — refresh the page or open Spare Parts from your vessel dashboard.');
                                            else toast.error('Import already in progress.');
                                        }
                                    }}
                                >
                                    <input
                                        type="file"
                                        accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                                        onChange={handleExcelFileChange}
                                        disabled={uploadingExcel || !vesselId}
                                        aria-label="Upload spare parts Excel file"
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            width: '100%',
                                            height: '100%',
                                            opacity: 0,
                                            cursor: uploadingExcel || !vesselId ? 'not-allowed' : 'pointer',
                                            fontSize: 0,
                                            zIndex: 2,
                                            pointerEvents: uploadingExcel || !vesselId ? 'none' : 'auto'
                                        }}
                                    />
                                    <span
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: 6,
                                            pointerEvents: 'none',
                                            position: 'relative',
                                            zIndex: 1
                                        }}
                                    >
                                        <Upload className="h-3.5 w-3.5" aria-hidden />
                                        {uploadingExcel ? 'Importing…' : 'Upload Excel'}
                                    </span>
                                </label>
                            )}
                            <button className="add-btn" onClick={openAddModal}>+ Add Part</button>
                        </div>
                    </div>

                    {currentView === 'inventory' && (
                        <div className="content">
                            {/* Alert Banners */}
                            <div className="alert-bar mb-6 space-y-3">
                                {outBannerParts.length > 0 && !bannerDismiss.out && (
                                    <div className="alert-item critical animate-slide-in">
                                        <div className="alert-icon"><AlertTriangle className="h-5 w-5" /></div>
                                        <div className="alert-text">
                                            <div className="alert-title">OUT OF STOCK: {outBannerParts.length} part(s) at zero stock</div>
                                            <div className="alert-desc">
                                                {outBannerParts.slice(0, 4).map(p => `${p.name} (SFI ${p.sfi})`).join(' · ')}
                                                {outBannerParts.length > 4 ? '…' : ''}
                                            </div>
                                        </div>
                                        <div className="alert-act">
                                            <button type="button" className="alert-btn red" disabled={!canOrderOrNotify} onClick={() => setNotifyAllModalOpen(true)}>Notify Shore</button>
                                            <button type="button" className="alert-btn ghost" onClick={() => persistBannerDismiss({ ...bannerDismiss, out: true })}>Dismiss</button>
                                        </div>
                                    </div>
                                )}
                                {lowBannerParts.length > 0 && !bannerDismiss.low && (
                                    <div className="alert-item warning animate-slide-in">
                                        <div className="alert-icon"><AlertTriangle className="h-5 w-5" /></div>
                                        <div className="alert-text">
                                            <div className="alert-title">LOW STOCK: {lowBannerParts.length} part(s) at or below minimum</div>
                                            <div className="alert-desc">
                                                {lowBannerParts.slice(0, 3).map((p) => `${p.name}: ${p.onBoardQty}/${p.minStock}`).join(' · ')}
                                                {lowBannerParts.length > 3 ? '…' : ''}
                                            </div>
                                        </div>
                                        <div className="alert-act">
                                            <button type="button" className="alert-btn amb" onClick={() => setNotifyOpen(true)}>Create Orders</button>
                                            <button type="button" className="alert-btn ghost ghost-on-warn" onClick={() => persistBannerDismiss({ ...bannerDismiss, low: true })}>Dismiss</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {renderTabSearchBar()}

                            {/* Stat Row */}
                            <div className="stat-row">
                                <div className="stat-card s-total" onClick={() => setFilterCategory('all')}>
                                    <div className="stat-label">Total Inventory</div>
                                    <div className="stat-val">{stats.total}</div>
                                    <div className="stat-sub">Tracked components</div>
                                    <HardDrive className="stat-icon" />
                                </div>
                                <div className="stat-card s-critical" onClick={() => setFilterCategory('Critical')}>
                                    <div className="stat-label">Critical Parts</div>
                                    <div className="stat-val">{stats.critical}</div>
                                    <div className="stat-sub">{stats.criticalAlert ? `${stats.criticalAlert} with alerts` : 'Class / ISM'}</div>
                                    <AlertTriangle className="stat-icon" />
                                </div>
                                <div className="stat-card s-essential" onClick={() => setFilterCategory('Essential')}>
                                    <div className="stat-label">Essential Parts</div>
                                    <div className="stat-val">{stats.essential}</div>
                                    <div className="stat-sub">Major systems</div>
                                    <Target className="stat-icon" />
                                </div>
                                <div className="stat-card s-routine" onClick={() => setFilterCategory('Routine')}>
                                    <div className="stat-label">Routine Maint.</div>
                                    <div className="stat-val">{stats.routine}</div>
                                    <div className="stat-sub">Consumables</div>
                                    <CheckCircle className="stat-icon" />
                                </div>
                                <div className="stat-card s-systems">
                                    <div className="stat-label">SFI Systems</div>
                                    <div className="stat-val">{stats.sfiList.length}</div>
                                    <div className="stat-sub">Active modules</div>
                                    <Layers className="stat-icon" />
                                </div>
                            </div>

                            {/* Toolbar */}
                            <div className="toolbar">
                                <div className="filters" style={{ flex: '1 1 auto' }}>
                                    <div className={`filter-chip ${filterCategory === 'all' ? 'active' : ''}`} onClick={() => setFilterCategory('all')}>All</div>
                                    <div className={`filter-chip fc-critical ${filterCategory === 'Critical' ? 'active' : ''}`} onClick={() => setFilterCategory('Critical')}>Critical</div>
                                    <div className={`filter-chip fc-essential ${filterCategory === 'Essential' ? 'active' : ''}`} onClick={() => setFilterCategory('Essential')}>Essential</div>
                                    <div className={`filter-chip fc-routine ${filterCategory === 'Routine' ? 'active' : ''}`} onClick={() => setFilterCategory('Routine')}>Routine</div>
                                    <div className={`filter-chip ${filterCategory === 'low' ? 'active' : ''}`} onClick={() => setFilterCategory('low')}>Low Stock</div>
                                    <div className={`filter-chip ${filterCategory === 'out' ? 'active' : ''}`} onClick={() => setFilterCategory('out')}>Stockout</div>
                                </div>
                                <div className="tb-right">{renderVesselTypeFilterControls(`${filteredParts.length} visible`)}</div>
                            </div>

                            {/* Table Panel */}
                            <div className="table-panel">
                                <div className="table-wrap">
                                    <table className="parts-table">
                                        <thead>
                                            <tr>
                                                <th onClick={() => handleSort('name')}>Part name <span className={`sort-arr ${sortConfig.key==='name'?sortConfig.direction:''}`}>▼</span></th>
                                                <th>SFI</th>
                                                <th>Criticality</th>
                                                <th>Vessel type</th>
                                                <th onClick={() => handleSort('onBoardQty')}>On board <span className={`sort-arr ${sortConfig.key==='onBoardQty'?sortConfig.direction:''}`}>▼</span></th>
                                                <th>Min stock</th>
                                                <th>Unit</th>
                                                <th>Supplier</th>
                                                <th>Lead time</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {paginatedRows.map((part) => {
                                                    const isOut = part.onBoardQty === 0;
                                                    const isLow = part.onBoardQty > 0 && part.onBoardQty <= part.minStock;
                                                    return (
                                                        <tr key={part._id} data-spare-part-id={String(part._id)} className={`${isOut ? 'part-row-out' : isLow ? 'part-row-low' : ''}`}>
                                                            <td>
                                                                <div className="pname-cell">
                                                                    <div className={`pname-icon ${part.criticality}`}>
                                                                        <Package className="h-4 w-4" />
                                                                    </div>
                                                                    <div>
                                                                        <div className="pname-name">{part.name}</div>
                                                                        <div className="pname-system font-mono">{part.partNumber}</div>
                                                                        <div className="pname-desc">{part.sfiDescription || '—'}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="sfi-badge">{part.sfi}</div>
                                                            </td>
                                                            <td>
                                                                <div className={`crit-pill ${part.criticality}`}>{part.criticality}</div>
                                                            </td>
                                                            <td className="text-[10px] text-slate-600 align-top pt-2 max-w-[7.5rem]" title={normalizeSparePartVesselType(part.vesselType)}>
                                                                {normalizeSparePartVesselType(part.vesselType)}
                                                            </td>
                                                            <td>
                                                                <div className="stock-cell">
                                                                    <input type="number" min={0} className="editable qty" value={part.onBoardQty} onChange={e => handleStockUpdate(part._id, e.target.value)} />
                                                                    {isOut && <span className="stock-alert out-pill">OUT</span>}
                                                                    {isLow && <span className="stock-alert low-pill">LOW</span>}
                                                                </div>
                                                                <div className="stock-bar-bg" style={{ marginTop: '4px', maxWidth: '50px' }}>
                                                                    <div className={`stock-bar-fill ${isOut ? 'out' : isLow ? 'low' : 'ok'}`} style={{ width: `${Math.min((part.onBoardQty / Math.max(part.minStock, 1)) * 100, 100)}%` }}></div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <input
                                                                    type="number"
                                                                    min={0}
                                                                    max={999}
                                                                    className="min-inline-input"
                                                                    disabled={!canCreateOrEditPart}
                                                                    value={pendingMinStock[part._id] !== undefined ? pendingMinStock[part._id] : part.minStock}
                                                                    onChange={(e) => setPendingMinStock((prev) => ({ ...prev, [part._id]: e.target.value }))}
                                                                />
                                                            </td>
                                                            <td className="text-[11px]">{part.unit || '—'}</td>
                                                            <td className="text-[11px]">{part.supplier || '—'}</td>
                                                            <td className="text-[11px] font-mono">{part.leadTimeDisplay || (part.leadTimeDays != null ? `${part.leadTimeDays}d` : '—')}</td>
                                                            <td>
                                                                <div className="row-actions">
                                                                    {part.alertStatus !== 'ok' && canOrderOrNotify && (
                                                                        <button type="button" className="ra-btn" onClick={() => handleNotifyOnePart(part)} title="Notify shore"><Bell className="h-3 w-3" /></button>
                                                                    )}
                                                                    {part.alertStatus !== 'ok' && !part.pendingOrder && canOrderOrNotify && (
                                                                        <button type="button" className="ra-btn order" onClick={() => handleOrderPart(part._id)} title="Create order"><ShoppingCart className="h-3 w-3" /></button>
                                                                    )}
                                                                    {part.pendingOrder && <button type="button" className="ra-btn pending" title="Ordered" disabled><Activity className="h-3 w-3" /></button>}
                                                                    {canVesselInventoryActions && (
                                                                        <button type="button" className="ra-btn" onClick={() => loadPartHistory(part)} title="History"><Clock className="h-3 w-3" /></button>
                                                                    )}
                                                                    {canCreateOrEditPart && (
                                                                        <button type="button" className="ra-btn" onClick={() => openEditModal(part)} title="Edit"><Edit className="h-3 w-3" /></button>
                                                                    )}
                                                                    {canCreateOrEditPart && (
                                                                        <button type="button" className="ra-btn" onClick={() => handleDelete(part._id)} title="Delete"><Trash2 className="h-3 w-3" /></button>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                            })}
                                            {paginatedRows.length === 0 && (
                                                <tr>
                                                    <td colSpan="10">
                                                        <div className="empty-state">
                                                            <div className="empty-icon"><Search /></div>
                                                            <div className="empty-title">No matching inventory</div>
                                                            <div className="empty-sub">Try expanding your search or select a different system.</div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                {Object.keys(pendingMinStock).length > 0 && (
                                    <div className="table-save-bar">
                                        <span style={{ fontSize: 11, color: 'var(--muted)' }}>{Object.keys(pendingMinStock).length} minimum stock edit(s) pending</span>
                                        <button type="button" className="add-btn" onClick={saveMinStockBatch}>Save Changes</button>
                                    </div>
                                )}

                                {/* Pagination Controls */}
                                <div className="pagination-wrap">
                                    <div className="pg-status">
                                        Showing <b>{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredParts.length)}</b> to <b>{Math.min(currentPage * ITEMS_PER_PAGE, filteredParts.length)}</b> of <b>{filteredParts.length}</b> parts
                                    </div>
                                    <div className="pg-controls">
                                        <button className="pg-btn" onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>First</button>
                                        <button className="pg-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Prev</button>
                                        
                                        <div className="pg-pages">
                                            {[...Array(totalPages)].map((_, i) => {
                                                const p = i + 1;
                                                // Show first, last, and current +/- 2
                                                if (p === 1 || p === totalPages || (p >= currentPage - 2 && p <= currentPage + 2)) {
                                                    return (
                                                        <button key={p} className={`pg-btn ${currentPage === p ? 'active' : ''}`} onClick={() => setCurrentPage(p)}>{p}</button>
                                                    );
                                                } else if (p === currentPage - 3 || p === currentPage + 3) {
                                                    return <span key={p} className="pg-dots">...</span>;
                                                }
                                                return null;
                                            })}
                                        </div>

                                        <button className="pg-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Next</button>
                                        <button className="pg-btn" onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>Last</button>
                                    </div>
                                </div>
                                {renderRecentActivitySection()}
                            </div>
                        </div>
                    )}

                    {currentView === 'critical' && (
                        <div className="content">
                            <div className="alert-bar" style={{padding:'0'}}><div className="alert-item critical" style={{margin:'0'}}><div className="alert-icon"><AlertTriangle className="h-5 w-5" /></div><div className="alert-text"><div className="alert-title">Critical Class Mandated Spares</div><div className="alert-desc">These components are strictly required by classification societies. Ensure they maintain minimum levels.</div></div></div></div>
                            {renderTabSearchBar()}
                            {renderVesselTypeFilterRow(`${criticalPartsFiltered.length} critical`)}
                            <div className="summary-grid">
                            {paginatedCriticalParts.map(part => (
                                <div key={part._id} className="sys-card border border-red-200">
                                    <div className="sc-header">
                                        <div className="sc-sfi" style={{color:'var(--red)'}}>{part.sfi}</div>
                                        <div className="sc-vessels">CRITICAL</div>
                                    </div>
                                    <div className="sc-name text-red-900">{part.name}</div>
                                    <div className="sc-key">{part.partNumber}</div>
                                    <div className="sc-nums" style={{marginTop:'15px'}}>
                                        <div className="sc-num"><div className={`sc-num-val ${part.onBoardQty===0?'c':part.onBoardQty<=part.minStock?'e':''}`}>{part.onBoardQty}</div><div className="sc-num-lbl">ON BOARD</div></div>
                                        <div className="sc-num"><div className="sc-num-val">{part.minStock}</div><div className="sc-num-lbl">MINUMUM</div></div>
                                    </div>
                                    {canCreateOrEditPart && (
                                        <div className="critical-card-actions">
                                            <button type="button" className="critical-card-btn critical-card-btn--edit" onClick={() => openEditModal(part)}>
                                                <Edit className="h-3 w-3" aria-hidden />
                                                Edit
                                            </button>
                                            <button type="button" className="critical-card-btn critical-card-btn--delete" onClick={() => handleDelete(part._id)}>
                                                <Trash2 className="h-3 w-3" aria-hidden />
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                    {part.onBoardQty <= part.minStock && <div className="mt-3 bg-red-50 text-red-700 text-[10px] font-bold p-2 rounded-md text-center">ACTION REQUIRED IMMEDIATELY</div>}
                                </div>
                            ))}
                            </div>

                            {totalCriticalPages > 1 && (
                                <div className="pagination-wrap">
                                    <div className="pg-status">Showing <b>{criticalPartsFiltered.length ? (currentPage-1)*ITEMS_PER_PAGE + 1 : 0}</b> to <b>{Math.min(currentPage*ITEMS_PER_PAGE, criticalPartsFiltered.length)}</b> of <b>{criticalPartsFiltered.length}</b> critical items</div>
                                    <div className="pg-controls">
                                        <button className="pg-btn" onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>First</button>
                                        <button className="pg-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Prev</button>
                                        <div className="pg-pages">
                                            {[...Array(totalCriticalPages)].map((_, i) => {
                                                const p = i + 1;
                                                if (totalCriticalPages > 5 && Math.abs(p - currentPage) > 2 && p !== 1 && p !== totalCriticalPages) {
                                                    if (Math.abs(p - currentPage) === 3) return <span key={p} className="pg-dots">...</span>;
                                                    return null;
                                                }
                                                return <button key={p} className={`pg-btn ${currentPage === p ? 'active' : ''}`} onClick={() => setCurrentPage(p)}>{p}</button>;
                                            })}
                                        </div>
                                        <button className="pg-btn" onClick={() => setCurrentPage(p => Math.min(totalCriticalPages, p + 1))} disabled={currentPage === totalCriticalPages}>Next</button>
                                        <button className="pg-btn" onClick={() => setCurrentPage(totalCriticalPages)} disabled={currentPage === totalCriticalPages}>Last</button>
                                    </div>
                                </div>
                            )}
                            {renderRecentActivitySection()}
                        </div>
                    )}

                    {currentView === 'summary' && (
                        <div className="content">
                            {renderTabSearchBar()}
                            {renderVesselTypeFilterRow(`${dashboardSfiFiltered.length} systems`)}
                            <div className="summary-grid">
                                {paginatedDashboardSfi.map(sfi => (
                                    <div key={sfi.code} className="sys-card" onClick={() => handleSfiClick(sfi.code)}>
                                        <div className="sc-header">
                                            <div className="sc-sfi">SFI {sfi.code}</div>
                                            <div className="sc-vessels">{sfi.vesselType}</div>
                                        </div>
                                        <div className="sc-name">{sfi.name}</div>
                                        <div className="sc-key">System Breakdown Snapshot</div>
                                        
                                        <div className="sc-bars">
                                            <div className="sc-bar-wrap"><div className="sc-bar-label c">C</div><div className="sc-bar-bg"><div className="sc-bar-fill c" style={{width:`${(sfi.critical/sfi.total)*100}%`}}></div></div></div>
                                            <div className="sc-bar-wrap"><div className="sc-bar-label e">E</div><div className="sc-bar-bg"><div className="sc-bar-fill e" style={{width:`${(sfi.essential/sfi.total)*100}%`}}></div></div></div>
                                            <div className="sc-bar-wrap"><div className="sc-bar-label r">R</div><div className="sc-bar-bg"><div className="sc-bar-fill r" style={{width:`${(sfi.routine/sfi.total)*100}%`}}></div></div></div>
                                        </div>

                                        <div className="sc-nums">
                                            <div className="sc-num"><div className="sc-num-val c">{sfi.critical}</div><div className="sc-num-lbl">CRIT</div></div>
                                            <div className="sc-num"><div className="sc-num-val e">{sfi.essential}</div><div className="sc-num-lbl">ESS</div></div>
                                            <div className="sc-num"><div className="sc-num-val r">{sfi.routine}</div><div className="sc-num-lbl">RTN</div></div>
                                            <div className="sc-num"><div className="sc-num-val" style={{color:'var(--navy)'}}>{sfi.total}</div><div className="sc-num-lbl">TOT</div></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {totalDashboardPages > 1 && (
                                <div className="pagination-wrap">
                                    <div className="pg-status">Showing <b>{dashboardSfiFiltered.length ? (currentPage-1)*ITEMS_PER_PAGE + 1 : 0}</b> to <b>{Math.min(currentPage*ITEMS_PER_PAGE, dashboardSfiFiltered.length)}</b> of <b>{dashboardSfiFiltered.length}</b> systems</div>
                                    <div className="pg-controls">
                                        <button className="pg-btn" onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>First</button>
                                        <button className="pg-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Prev</button>
                                        <div className="pg-pages">
                                            {[...Array(totalDashboardPages)].map((_, i) => {
                                                const p = i + 1;
                                                return <button key={p} className={`pg-btn ${currentPage === p ? 'active' : ''}`} onClick={() => setCurrentPage(p)}>{p}</button>;
                                            })}
                                        </div>
                                        <button className="pg-btn" onClick={() => setCurrentPage(p => Math.min(totalDashboardPages, p + 1))} disabled={currentPage === totalDashboardPages}>Next</button>
                                        <button className="pg-btn" onClick={() => setCurrentPage(totalDashboardPages)} disabled={currentPage === totalDashboardPages}>Last</button>
                                    </div>
                                </div>
                            )}
                            {renderRecentActivitySection()}
                        </div>
                    )}
                </div>
            </div>

            {/* Notify Panel Drawer */}
            <div className={`notify-panel ${notifyOpen ? 'open' : ''}`}>
                <div className="np-hdr">
                    <div className="np-title">Client (Shore) Ops & Alerts</div>
                    <button className="np-close" onClick={() => setNotifyOpen(false)}><X className="h-5 w-5" /></button>
                </div>
                <div className="np-tabs">
                    <div className={`np-tab ${npTab === 'alerts' ? 'active' : ''}`} onClick={() => setNpTab('alerts')}>Alerts{lowOrOutParts.length ? ` (${lowOrOutParts.length})` : ''}</div>
                    <div className={`np-tab ${npTab === 'sent' ? 'active' : ''}`} onClick={() => setNpTab('sent')}>Sent</div>
                    <div className={`np-tab ${npTab === 'orders' ? 'active' : ''}`} onClick={() => setNpTab('orders')}>Orders{pendingOrdersList.length ? ` (${pendingOrdersList.length})` : ''}</div>
                </div>
                <div className="np-body">
                    {npTab === 'alerts' && (
                        <>
                            {lowOrOutParts.map(part => (
                                <div key={part._id} className="np-item">
                                    <div className="np-item-hdr">
                                        <div className={`np-dot ${part.onBoardQty === 0 ? 'c' : 'w'}`}></div>
                                        <div className="np-item-title">{part.name}</div>
                                    </div>
                                    <div className="np-item-desc">{part.partNumber} • Stock Limit: {part.onBoardQty}/{part.minStock}</div>
                                    <div className="np-item-footer">
                                        <div className="np-meta">{part.priority === 'URGENT' ? 'Urgent Response Requested' : ''}</div>
                                        <div className="np-action-row">
                                            <button
                                                type="button"
                                                disabled={!canOrderOrNotify}
                                                className={`np-btn ${!canOrderOrNotify ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                onClick={() => handleNotifyOnePart(part)}
                                            >
                                                Notify Shore
                                            </button>
                                            <button
                                                type="button"
                                                disabled={!canOrderOrNotify || part.pendingOrder}
                                                className={`np-btn order ${!canOrderOrNotify || part.pendingOrder ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                onClick={() => handleOrderPart(part._id)}
                                            >
                                                {part.pendingOrder ? 'Ordered' : 'Order'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {lowOrOutParts.length > 0 && (
                                <div className="np-compose">
                                    <textarea placeholder="Urgent message or reason for immediate restock..." value={customShoreNote} onChange={e => setCustomShoreNote(e.target.value)}></textarea>
                                    <button type="button" className="np-send-btn" disabled={!canOrderOrNotify} onClick={() => handleNotifyShore(lowOrOutParts)}>Send to Shore Office</button>
                                </div>
                            )}
                            {lowOrOutParts.length === 0 && <div className="empty-state text-center mt-10"><CheckCircle className="h-8 w-8 text-slate-300 mx-auto" /><div className="mt-2 text-xs font-bold text-slate-400">All inventory limits satisfied</div></div>}
                        </>
                    )}
                    {npTab === 'sent' && sentNotifications.map(n => (
                        <div key={n._id} className="np-item border-l-4 border-l-teal-500">
                            <div className="np-item-hdr">
                                <div className="np-dot i"></div>
                                <div className="np-item-title">{n.title}</div>
                            </div>
                            <div className="np-item-desc">{n.message}</div>
                            <div className="np-meta font-mono">{new Date(n.createdAt).toLocaleDateString()} • {n.metadata?.alerts?.length || 0} parts</div>
                        </div>
                    ))}
                    {npTab === 'orders' && pendingOrdersList.map(part => (
                        <div key={part._id} className="np-item border-l-4 border-l-indigo-500 bg-indigo-50">
                            <div className="np-item-hdr">
                                <div className="np-item-title">{part.name} - PO PENDING</div>
                            </div>
                            <div className="np-item-desc text-indigo-800">Req: {part.reorderQty || 5} {part.unit} • ETA ~{part.leadTimeDays || 14}d</div>
                            <button 
                                disabled={!canVesselInventoryActions}
                                onClick={() => handleReceivePart(part._id, part.reorderQty || 1)}
                                className={`np-send-btn mt-2 bg-indigo-600 hover:bg-indigo-700 ${!canVesselInventoryActions ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                Confirm Receipt
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modals */}
            {vesselDetailsOpen && (
                <div className="overlay" style={{ zIndex: 410 }}>
                    <div className="modal" style={{ width: '720px' }}>
                        <div className="modal-hdr">
                            <div>
                                <div className="modal-title">
                                    <Info className="h-6 w-6" />
                                    <span>Vessel Details</span>
                                </div>
                                <div className="modal-sub">{vesselName || '—'}</div>
                            </div>
                            <button className="modal-close" type="button" onClick={() => setVesselDetailsOpen(false)}>
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="modal-body hide-scrollbar">
                            {vesselDetailsLoading ? (
                                <div className="text-sm text-slate-600">Loading vessel details…</div>
                            ) : !vesselDetailsSource ? (
                                <div className="text-sm text-slate-600">Vessel details are not available for this session.</div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                    {vesselDetailsRows.map((row) => (
                                        <div key={row.label} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12, background: '#fff' }}>
                                            <div style={{ fontSize: 11, fontWeight: 900, color: '#64748b', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                                                {row.label}
                                            </div>
                                            <div style={{ marginTop: 6, fontSize: 13, fontWeight: 900, color: '#0f172a', wordBreak: 'break-word' }}>
                                                {row.value || '—'}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="modal-footer" style={{ padding: '14px 20px', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={loadVesselDetails}
                                disabled={vesselDetailsLoading || !vesselId}
                            >
                                Refresh
                            </button>
                            <button type="button" className="btn btn-outline" onClick={() => setVesselDetailsOpen(false)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
            {modalOpen && (
                <div className="overlay" style={{zIndex: 400}}>
                    <div className="modal">
                        <div className="modal-hdr">
                            <div>
                                <div className="modal-title">
                                    {isEditing ? <Edit className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
                                    <span>{isEditing ? 'Update Part Record' : 'Add Spare Part'}</span>
                                </div>
                                <div className="modal-sub">SFI Standard Parts Register</div>
                            </div>
                            <button className="modal-close" type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5"/></button>
                        </div>
                        <div className="modal-body hide-scrollbar">
                            <form id="spare-parts-form" onSubmit={handleSubmit}>
                                <div className="form-sec">
                                    <div className="form-sec-title">Part Identification</div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <div className="form-label">Part Name <span className="req">*</span></div>
                                            <input type="text" required className="form-input" placeholder="e.g. Piston ring set (complete)" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">OEM Part No. <span className="req">*</span></div>
                                            <input type="text" required className="form-input" placeholder="e.g. ME-PR-001" value={formData.partNumber} onChange={e => setFormData({...formData, partNumber: e.target.value})} />
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">SFI Code <span className="req">*</span></div>
                                            <div className="sfi-selector-btn" onClick={() => setSfiBrowserOpen(true)}>
                                                <div className="sfi-selector-info">
                                                    {formData.sfi ? (
                                                        <>
                                                            <span className="sfi-sel-code">{formData.sfi}</span>
                                                            <span className="sfi-sel-name">{formData.sfiDescription || 'Custom Code'}</span>
                                                        </>
                                                    ) : (
                                                        <span className="sfi-sel-placeholder">— Select SFI System —</span>
                                                    )}
                                                </div>
                                                <ChevronDown className="h-4 w-4 opacity-50" />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Criticality <span className="req">*</span></div>
                                            <select className="form-select" value={formData.criticality} onChange={e => setFormData({...formData, criticality: e.target.value})}>
                                                <option value="">— Select —</option>
                                                <option value="Critical">Critical</option>
                                                <option value="Essential">Essential</option>
                                                <option value="Routine">Routine</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Unit</div>
                                            <select className="form-select" value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}>
                                                <option value="Pcs">Pcs</option>
                                                <option value="Set">Set</option>
                                                <option value="Mtr">Mtr</option>
                                                <option value="Kg">Kg</option>
                                                <option value="Ltr">Ltr</option>
                                                <option value="Box">Box</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Vessel Type</div>
                                            <select className="form-select" value={formData.vesselType} onChange={e => setFormData({...formData, vesselType: e.target.value})}>
                                                {VESSEL_TYPES.map(v => <option key={v} value={v}>{v}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-sec">
                                    <div className="form-sec-title">Stock & Thresholds</div>
                                    <div className="form-grid g3">
                                        <div className="form-group">
                                            <div className="form-label">Min Stock <span className="req">*</span></div>
                                            <input type="number" required className="form-input" placeholder="Minimum required" value={formData.minStock} onChange={e => setFormData({...formData, minStock: Number(e.target.value || 0)})} />
                                            <div className="text-[9px] text-slate-400 mt-1 font-bold">⚠ Alert fires when ≤ this</div>
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Reorder Qty</div>
                                            <input type="number" className="form-input" placeholder="Order quantity" value={formData.reorderQty} onChange={e => setFormData({...formData, reorderQty: Number(e.target.value || 0)})} />
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">On Board Qty</div>
                                            <input type="number" required className="form-input" placeholder="Current stock" value={formData.onBoardQty} onChange={e => setFormData({...formData, onBoardQty: Number(e.target.value || 0)})} />
                                        </div>
                                    </div>
                                    
                                    <div className="stock-preview-box mt-6">
                                        <div className="flex justify-between items-center">
                                            <div className="form-label opacity-50">Stock Level Preview</div>
                                            {formData.leadTimeDays > 10 && formData.onBoardQty <= formData.minStock && (
                                                <div className="flex items-center gap-1 text-[10px] text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded-full border border-red-100">
                                                    <AlertTriangle className="h-3 w-3" />
                                                    <span>LEAD TIME RISK: URGENT</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="preview-bars space-y-2 mt-3">
                                            <div className="preview-row">
                                                <div className="preview-tag text-red-600">OUT OF STOCK</div>
                                                <div className="preview-bar-bg">
                                                    <div className="bar out" style={{
                                                        width: formData.onBoardQty === 0 ? '100%' : '0%',
                                                        opacity: formData.onBoardQty === 0 ? 1 : 0.2
                                                    }}></div>
                                                </div>
                                                <div className="preview-val">{formData.onBoardQty === 0 ? '0' : '—'}</div>
                                            </div>
                                            <div className="preview-row">
                                                <div className="preview-tag text-amber-600">LOW STOCK</div>
                                                <div className="preview-bar-bg">
                                                    <div className="bar low" style={{
                                                        width: (formData.onBoardQty > 0 && formData.onBoardQty <= formData.minStock) 
                                                            ? `${(formData.onBoardQty / (formData.minStock || 1)) * 100}%` 
                                                            : '0%',
                                                        opacity: (formData.onBoardQty > 0 && formData.onBoardQty <= formData.minStock) ? 1 : 0.2
                                                    }}></div>
                                                </div>
                                                <div className="preview-val">{(formData.onBoardQty > 0 && formData.onBoardQty <= formData.minStock) ? formData.onBoardQty : '—'}</div>
                                            </div>
                                            <div className="preview-row">
                                                <div className="preview-tag text-emerald-600">ADEQUATE</div>
                                                <div className="preview-bar-bg">
                                                    <div className="bar ok" style={{
                                                        width: formData.onBoardQty > formData.minStock 
                                                            ? '100%' 
                                                            : '0%',
                                                        opacity: formData.onBoardQty > formData.minStock ? 1 : 0.2
                                                    }}></div>
                                                </div>
                                                <div className="preview-val">{formData.onBoardQty > formData.minStock ? formData.onBoardQty : '—'}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-sec">
                                    <div className="form-sec-title">Logistics</div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <div className="form-label">Location on Vessel</div>
                                            <select className="form-select" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}>
                                                <option value="">— Select Location —</option>
                                                {VESSEL_LOCATIONS.map(loc => (
                                                    <option key={loc} value={loc}>{loc}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Preferred Supplier</div>
                                            <input type="text" className="form-input" placeholder="e.g. MAN / Wärtsilä" value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})} />
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Lead Time</div>
                                            <input type="text" className="form-input" placeholder="e.g. 8-12 wks" value={formData.leadTimeDisplay} onChange={e => setFormData({...formData, leadTimeDisplay: e.target.value})} />
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Unit Price (USD)</div>
                                            <input type="number" className="form-input" placeholder="0.00" value={formData.unitPriceUSD} onChange={e => setFormData({...formData, unitPriceUSD: Number(e.target.value || 0)})} />
                                        </div>
                                        <div className="form-group">
                                            <div className="form-label">Last Ordered Date</div>
                                            <input type="date" className="form-input" value={formData.lastOrderedDate || ''} onChange={e => setFormData({...formData, lastOrderedDate: e.target.value})} />
                                        </div>
                                        <div className="form-group full">
                                            <div className="form-label">Remarks / Alternatives</div>
                                            <textarea className="form-textarea" placeholder="Alternative part numbers, compatibility notes..." value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})}></textarea>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer" style={{padding:'20px', background: '#f8fafc', borderTop: '1px solid #e2e8f0'}}>
                            <button className="btn btn-secondary" style={{borderRadius:'10px', padding:'10px 24px', fontWeight:'700'}} type="button" onClick={() => setModalOpen(false)}>Cancel</button>
                            <button className="btn btn-primary" style={{borderRadius:'10px', padding:'10px 24px', fontWeight:'700', gap:'8px'}} type="submit" form="spare-parts-form">
                                <Save className="h-4 w-4" />
                                <span>{isEditing ? 'Update Part' : 'Save Part'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Notify Modal Overlay */}
            {notifyAllModalOpen && (
                <div className="overlay" style={{zIndex:450}}>
                    <div className="modal" style={{width:'480px'}}>
                        <div className="modal-hdr" style={{background:'var(--amber)'}}>
                            <div className="modal-title text-amber-950">Transmit Alert to Client (Shore)</div>
                            <button className="modal-close" onClick={() => setNotifyAllModalOpen(false)}><X className="h-4 w-4"/></button>
                        </div>
                        <div className="modal-body">
                            <p className="text-sm mb-4">This will dispatch an urgent procurement request for <strong>{lowOrOutParts.length} parts</strong> sitting below their minimum threshold limits.</p>
                            <div className="form-group mb-4">
                                <div className="form-label">Urgency Override Notes</div>
                                <textarea className="form-textarea" placeholder="Provide reason..." value={customShoreNote} onChange={e => setCustomShoreNote(e.target.value)}></textarea>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setNotifyAllModalOpen(false)}>Cancel</button>
                            <button className="btn btn-amber" onClick={() => handleNotifyShore(lowOrOutParts)}>Confirm Transmission</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Audit History Modal */}
            {historyModalOpen && (
                <div className="overlay" style={{zIndex:450}}>
                    <div className="modal">
                        <div className="modal-hdr">
                            <div className="modal-title">Audit Log: {activeHistoryPart?.name}</div>
                            <button className="modal-close" onClick={() => setHistoryModalOpen(false)}><X className="h-4 w-4"/></button>
                        </div>
                        <div className="modal-body">
                            {loadingHistory ? (
                                <div className="text-center py-10 opacity-50">Loading history...</div>
                            ) : (
                                <div className="space-y-4">
                                    {selectedPartHistory.map(tx => (
                                        <div key={tx._id} className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex justify-between items-center gap-4">
                                            <div className="flex-1">
                                                <div className="font-bold text-xs">{tx.action} <span className="text-slate-500 font-normal">({tx.quantityChange > 0 ? '+' : ''}{tx.quantityChange})</span></div>
                                                <div className="text-[10px] text-slate-500 mt-1">{tx.notes || 'No remarks provided'} • {tx.userModel?.[0]}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[10px] font-bold text-slate-600">
                                                    <span className="opacity-50">Before:</span> {tx.quantityBefore || 0} → <span className="opacity-50">After:</span> {tx.quantityAfter || 0}
                                                </div>
                                                <div className="text-[10px] text-slate-400 mt-1">{new Date(tx.timestamp).toLocaleString()}</div>
                                            </div>
                                        </div>
                                    ))}
                                    {selectedPartHistory.length === 0 && <div className="text-center py-10 opacity-50 text-xs font-bold uppercase">No entries logged</div>}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {flowDocsModalOpen && (
                <div className="overlay" style={{zIndex:500}}>
                    <div className="modal" style={{width: '900px'}}>
                        <div className="modal-hdr">
                            <div className="modal-title">Spare parts — flow & documentation</div>
                            <button className="modal-close" onClick={() => setFlowDocsModalOpen(false)}><X className="h-4 w-4"/></button>
                        </div>
                        <div className="modal-body p-0" style={{padding: 0, height: '600px'}}>
                            <iframe title="Spare parts system flow" src={sparePartsPublicUrl('spare-parts-system-flow.html')} className="w-full h-full border-0 bg-white" />
                        </div>
                    </div>
                </div>
            )}
            {/* SFI BROWSER DRAWER (SLIDER) */}
            <div className={`sfi-slider ${sfiBrowserOpen ? 'open' : ''}`}>
                <div className="sfi-drawer-header">
                    <div className="sfi-hdr-top">
                        <div className="flex items-center gap-3">
                            <BookOpen className="h-5 w-5 text-indigo-400" />
                            <h3 className="text-white font-bold tracking-wider">SFI classification</h3>
                        </div>
                        <button className="sfi-close-btn" onClick={() => setSfiBrowserOpen(false)}><X className="h-5 w-5" /></button>
                    </div>
                    <div className="sfi-search-wrap">
                        <Search className="sfi-search-icon" />
                        <input 
                            type="text" 
                            className="sfi-search-input" 
                            placeholder="Search SFI codes or description..." 
                            value={sfiSearch}
                            onChange={e => setSfiSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="sfi-drawer-body">
                    <div className="sfi-tree">
                        <EquipmentSfiTreeNodes
                            parentKey="__ROOT__"
                            depth={0}
                            searchNorm={searchNorm}
                            subtreeHasMatch={equipmentSfiSubtreeHasMatch}
                            expandedSet={expandedEquipmentSfi}
                            toggleExpand={toggleEquipmentSfiExpand}
                            onPick={handlePickEquipmentSfi}
                        />
                    </div>
                </div>
            </div>
        </div>
    );


    if (userType === 'vessel') {
        return (
            <div className="p-2 sm:p-3 lg:p-4 bg-slate-50 min-h-screen">
                <div className="max-w-[1600px] mx-auto">
                    {mainContent}
                </div>
            </div>
        );
    }

    return (
        <MaintenanceLayout header={null}>
            {mainContent}
        </MaintenanceLayout>
    );
};

export default SpareParts;
