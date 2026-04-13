import React, { useState, useEffect, useMemo, useRef } from 'react';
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
    ChevronRight, BookOpen, ExternalLink, ClipboardList, Upload
} from 'lucide-react';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import '../vessel/DailyCrewList.css'; 
import './SparePartsAnimations.css';
import './maintenance.css';
import './SparePartsPremium.css';
import { computeAlertStatus as evalPartAlert } from '../../utils/sparePartAlert';
import { parseSparePartsExcelBuffer } from '../../utils/sparePartsExcelImport';

/** PMS Spare Parts REST API v1 (Crewdex spec) */
const SPARE_PARTS_V1 = '/v1/spare-parts';

const SFI_GROUPS = [
    { code: '300', name: 'Equipment for Cargo' },
    { code: '400', name: 'Ship Equipment' },
    { code: '500', name: 'Crew & Passenger Equipment' },
    { code: '600', name: 'Machinery Main Components' },
    { code: '700', name: 'Systems for Machinery Main Components' },
    { code: '800', name: 'Ship Common Systems' }
];

const SFI_SYSTEMS = [
    /* 300 SERIES - CARGO */
    { code: '301', name: 'Cargo Hatch Covers', group: '300', defaultCriticality: 'Essential', sub: [
        { code: '301.01', name: 'Hatch cover rubber packing (m)' }, { code: '301.02', name: 'Hatch cover hydraulic cylinder seal' },
        { code: '301.03', name: 'Hatch cover roller & wheel' }, { code: '301.04', name: 'Hatch cover cleating mechanism' }
    ]},
    { code: '331', name: 'Rotating Cranes', group: '300', defaultCriticality: 'Essential', sub: [
        { code: '331.01', name: 'Crane wire rope (main hoist)' }, { code: '331.02', name: 'Crane hook block complete' },
        { code: '331.03', name: 'Crane slew ring bearing' }, { code: '331.04', name: 'Crane hydraulic motor seal kit' }
    ]},
    { code: '351', name: 'Loading/Discharging Pumps', group: '300', defaultCriticality: 'Critical', sub: [
        { code: '351.01', name: 'Cargo pump mechanical seal' }, { code: '351.02', name: 'Cargo pump impeller' },
        { code: '351.03', name: 'Cargo pump wear ring set' }, { code: '351.04', name: 'Cargo pump bearing set' }
    ]},

    /* 400 SERIES - SHIP EQUIPMENT */
    { code: '401', name: 'Rudder & Steering', group: '400', defaultCriticality: 'Critical', sub: [
        { code: '401.01', name: 'Steering gear hydraulic pump' }, { code: '401.02', name: 'Steering gear solenoid valve' },
        { code: '401.03', name: 'Rudder stock sealing set' }, { code: '401.04', name: 'Steering gear actuator ram seal' }
    ]},
    { code: '404', name: 'Side Thrusters', group: '400', defaultCriticality: 'Critical', sub: [
        { code: '404.01', name: 'Bow thruster propeller blade set' }, { code: '404.02', name: 'Bow thruster shaft seal' },
        { code: '404.03', name: 'Bow thruster motor VFD' }
    ]},
    { code: '411', name: 'Radar Plants & Nav', group: '400', defaultCriticality: 'Critical', sub: [
        { code: '411.01', name: 'Radar scanner unit' }, { code: '411.02', name: 'Radar transceiver / magnetron' },
        { code: '411.03', name: 'GPS/GNSS receiver' }, { code: '411.04', name: 'ECDIS display unit' }
    ]},
    { code: '421', name: 'Radio Plant, GMDSS', group: '400', defaultCriticality: 'Critical', sub: [
        { code: '421.01', name: 'MF/HF DSC radio' }, { code: '421.02', name: 'VHF DSC radio portable' },
        { code: '421.03', name: 'EPIRB (406 MHz)' }, { code: '421.04', name: 'SART unit' }
    ]},
    { code: '431', name: 'Anchors & Chains', group: '400', defaultCriticality: 'Essential', sub: [
        { code: '431.01', name: 'Anchor chain joining shackle' }, { code: '431.02', name: 'Anchor chain swivel' },
        { code: '431.03', name: 'Kenter shackle set' }
    ]},
    { code: '432', name: 'Windlasses & Winches', group: '400', defaultCriticality: 'Essential', sub: [
        { code: '432.01', name: 'Windlass brake lining' }, { code: '432.02', name: 'Windlass hydraulic motor seal kit' },
        { code: '432.03', name: 'Mooring winch brake lining' }
    ]},

    /* 500 SERIES - CREW */
    { code: '501', name: 'Lifeboats w/Equipment', group: '500', defaultCriticality: 'Critical', sub: [
        { code: '501.01', name: 'Lifeboat engine impeller kit' }, { code: '501.02', name: 'Lifeboat release hook wire' },
        { code: '501.03', name: 'Hydrostatic release unit (HRU)' }, { code: '501.04', name: 'Immersion suit (spare)' }
    ]},
    { code: '571', name: 'Ventilation & AC', group: '500', defaultCriticality: 'Routine', sub: [
        { code: '571.01', name: 'AC compressor (split type)' }, { code: '571.02', name: 'AC fan motor' },
        { code: '571.03', name: 'AC air filter element' }
    ]},
    { code: '581', name: 'Sanitary Supply Systems', group: '500', defaultCriticality: 'Routine', sub: [
        { code: '581.01', name: 'Sewage treatment plant UV lamp' }, { code: '581.02', name: 'Sewage pump mechanical seal' },
        { code: '581.03', name: 'Vacuum toilet system valve' }
    ]},

    /* 600 SERIES - MACHINERY */
    { code: '601', name: 'Diesel Engines (Main)', group: '600', defaultCriticality: 'Critical', sub: [
        { code: '601.01', name: 'Piston ring set (complete)' }, { code: '601.02', name: 'Piston crown assembly' },
        { code: '601.03', name: 'Cylinder liner' }, { code: '601.04', name: 'Cylinder cover complete' },
        { code: '601.05', name: 'Fuel injection valve' }, { code: '601.06', name: 'Turbocharger rotor assembly' }
    ]},
    { code: '631', name: 'Propeller Plants (Fixed)', group: '600', defaultCriticality: 'Critical', sub: [
        { code: '631.01', name: 'Propeller blade (spare)' }, { code: '631.02', name: 'Propeller shaft seal set' },
        { code: '631.03', name: 'Stern tube bearing' }
    ]},
    { code: '634', name: 'Propeller Plants (CPP)', group: '600', defaultCriticality: 'Critical', sub: [
        { code: '634.01', name: 'CPP blade set' }, { code: '634.02', name: 'CPP hub seal set' },
        { code: '634.03', name: 'CPP hydraulic oil pump' }
    ]},
    { code: '641', name: 'Main Boilers', group: '600', defaultCriticality: 'Essential', sub: [
        { code: '641.01', name: 'Burner tip set' }, { code: '641.02', name: 'Boiler safety valve' },
        { code: '641.03', name: 'Boiler feed pump seal' }
    ]},
    { code: '651', name: 'Motor Aggregates (Gen)', group: '600', defaultCriticality: 'Critical', sub: [
        { code: '651.01', name: 'Generator AVR' }, { code: '651.02', name: 'Generator bearing set' },
        { code: '651.03', name: 'AE fuel injection pump' }, { code: '651.04', name: 'Circuit breaker (ACB)' }
    ]},

    /* 700 SERIES - SYSTEMS */
    { code: '701', name: 'Fuel Oil Systems', group: '700', defaultCriticality: 'Essential', sub: [
        { code: '701.01', name: 'Purifier disc stack' }, { code: '701.02', name: 'Separator bowl complete' },
        { code: '701.03', name: 'FO booster pump seal' }, { code: '701.04', name: 'FO filter element' }
    ]},
    { code: '711', name: 'Lube Oil Systems', group: '700', defaultCriticality: 'Essential', sub: [
        { code: '711.01', name: 'LO purifier disc stack' }, { code: '711.02', name: 'LO pump mechanical seal' },
        { code: '711.03', name: 'LO cooler plate pack' }
    ]},
    { code: '721', name: 'Sea Water Cooling', group: '700', defaultCriticality: 'Critical', sub: [
        { code: '721.01', name: 'SW pump mechanical seal' }, { code: '721.02', name: 'SW pump impeller' },
        { code: '721.03', name: 'Central cooler plate pack' }, { code: '721.04', name: 'Zinc anodes' }
    ]},
    { code: '731', name: 'Starting Air Systems', group: '700', defaultCriticality: 'Essential', sub: [
        { code: '731.01', name: 'Air compressor piston ring set' }, { code: '731.02', name: 'Air compressor valve set' },
        { code: '731.03', name: 'Safety valve (air vessel)' }
    ]},
    { code: '761', name: 'Distilled Water (FWG)', group: '700', defaultCriticality: 'Essential', sub: [
        { code: '761.01', name: 'FWG evaporator plates' }, { code: '761.02', name: 'FWG salinometer sensor' },
        { code: '761.03', name: 'FWG brine pump seal' }
    ]},
    { code: '791', name: 'Automation & Consoles', group: '700', defaultCriticality: 'Essential', sub: [
        { code: '791.01', name: 'PLC CPU module' }, { code: '791.02', name: 'PLC I/O module' },
        { code: '791.03', name: 'HMI touch panel' }, { code: '791.04', name: 'Pressure transmitter' }
    ]},

    /* 800 SERIES - COMMON */
    { code: '801', name: 'Ballast & Bilge', group: '800', defaultCriticality: 'Critical', sub: [
        { code: '801.01', name: 'Ballast pump seal' }, { code: '801.02', name: 'Ballast pump impeller' },
        { code: '801.03', name: 'ODMCS 15 PPM bilge sensor' }
    ]},
    { code: '811', name: 'Fire Detection & Alarm', group: '800', defaultCriticality: 'Critical', sub: [
        { code: '811.01', name: 'Smoke detector head' }, { code: '811.02', name: 'Fire alarm control card' },
        { code: '811.03', name: 'CO2 flooding cylinder valve' }, { code: '811.04', name: 'SCBA cylinder' }
    ]},
    { code: '866', name: 'Batteries & Chargers', group: '800', defaultCriticality: 'Critical', sub: [
        { code: '866.01', name: 'Emergency battery 24V' }, { code: '866.02', name: 'UPS battery module' },
        { code: '866.03', name: 'Battery charger PCB' }
    ]},
    { code: '871', name: 'Main Switchboards', group: '800', defaultCriticality: 'Critical', sub: [
        { code: '871.01', name: 'Switchboard contactor' }, { code: '871.02', name: 'Emergency switchboard MCB' },
        { code: '871.03', name: 'Power factor capacitor' }
    ]}
];

const VESSEL_TYPES = [
    'ALL VESSELS',
    'OIL TANKER',
    'LNG/LPG CARRIER',
    'BULK CARRIER',
    'CONTAINER VESSEL',
    'PASSENGER/CRUISE',
    'OFFSHORE VESSEL'
];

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

const SpareParts = () => {
    const { user, userType } = useAuth();
    const [parts, setParts] = useState([]);
    const [equipmentList, setEquipmentList] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modern UI State
    const [currentView, setCurrentView] = useState('inventory'); // inventory, critical, summary
    const [notifyOpen, setNotifyOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [notifyAllModalOpen, setNotifyAllModalOpen] = useState(false);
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
        location: '', sfi: '', sfiDescription: '', remarks: '',
        reorderQty: 5, unitPriceUSD: 0, lastOrderedDate: null, vesselType: 'ALL VESSELS'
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
    const vesselId = vesselIdFromQuery || (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';
    const [sfiBrowserOpen, setSfiBrowserOpen] = useState(false);
    const [sfiSearch, setSfiSearch] = useState('');
    const [activeSfiGroup, setActiveSfiGroup] = useState(null);
    const [activeSfiSystem, setActiveSfiSystem] = useState(null);
    const [expandedSfiGroup, setExpandedSfiGroup] = useState(null);
    const [expandedSfiSys, setExpandedSfiSys] = useState(null);

    const stockSaveTimers = useRef({});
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
        if (vesselId) {
            loadSpareParts();
            loadEquipment();
            loadSentNotifications();
            loadPendingOrders();
        }
    }, [vesselId, daysToNextPortForAlert]);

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
                vesselType: item.vesselType || 'ALL VESSELS',
                leadTimeDays: item.leadTimeDays ?? 14,
                leadTimeDisplay: item.leadTimeDisplay || '2-4 wks',
                reorderQty: item.reorderQty ?? item.minStock ?? 5,
                unitPriceUSD: item.unitPriceUSD || 0,
                lastOrderedDate: item.lastOrderedDate ? new Date(item.lastOrderedDate).toISOString().split('T')[0] : ''
            }));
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
            setSentNotifications(response.data);
        } catch (error) {
            console.error('Error loading notifications:', error);
        }
    };

    const loadPendingOrders = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/spare-parts/orders`);
            setPendingOrdersList((response.data || []).map((p) => ({
                ...p,
                name: p.partName || p.name
            })));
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
            const finalSfi = (formData.sfi || '').trim() || [formData.sfiGroup, formData.sfiSystem, formData.sfiComponent].filter(Boolean).join('.');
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

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this part?')) {
            try {
                await api.delete(`${SPARE_PARTS_V1}/${id}`);
                toast.success('Part removed');
                loadSpareParts();
            } catch (error) {
                toast.error('Failed to delete part');
            }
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

    const handleRemoveAllInventory = async () => {
        if (!canCreateOrEditPart) {
            toast.error('You do not have permission to remove inventory');
            return;
        }
        if (!vesselId) {
            toast.error('No vessel selected');
            return;
        }
        if (!parts.length) {
            toast.error('No spare parts to remove');
            return;
        }
        const typed = window.prompt(
            `This will remove ALL ${parts.length} spare part row(s) for this vessel from the database (soft delete). Type DELETE to confirm:`,
            ''
        );
        if (typed !== 'DELETE') {
            if (typed !== null && typed !== '') toast.error('Cancelled — type DELETE exactly (all caps).');
            return;
        }
        if (!window.confirm('Last confirmation: remove the entire spare parts list for this vessel?')) return;
        try {
            const res = await api.post(`${SPARE_PARTS_V1}/delete-all-for-vessel`, {
                vesselId,
                confirmation: 'DELETE'
            });
            const n = res.data?.modifiedCount ?? 0;
            toast.success(`Removed ${n} part(s) from the database.`);
            loadSpareParts();
        } catch (e) {
            const m = e?.response?.data?.message || e?.response?.data?.errorCode || e.message;
            toast.error(m || 'Remove all failed');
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
        computedParts.forEach(p => {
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

        return { total: computedParts.length, critical, criticalAlert, essential, routine, totalValue, sfiList };
    }, [computedParts]);

    const lowOrOutParts = useMemo(() => computedParts.filter(p => p.alertStatus === 'out' || p.alertStatus === 'low'), [computedParts]);

    const outBannerParts = useMemo(() => computedParts.filter((p) => p.alertStatus === 'out'), [computedParts]);
    const lowBannerParts = useMemo(() => computedParts.filter((p) => p.alertStatus === 'low'), [computedParts]);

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

    // Filtering
    const filteredParts = useMemo(() => {
        let filtered = [...computedParts];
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
        if (vesselFilter) {
            filtered = filtered.filter(p => (p.vesselType || 'ALL VESSELS') === vesselFilter);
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
    }, [computedParts, searchQuery, filterCategory, activeSfi, vesselFilter, sortConfig]);

    const totalPages = Math.ceil(filteredParts.length / ITEMS_PER_PAGE) || 1;
    const paginatedRows = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredParts.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredParts, currentPage]);

    const criticalPartsList = useMemo(() => parts.filter(p => p.criticality === 'Critical'), [parts]);
    const totalCriticalPages = Math.ceil(criticalPartsList.length / ITEMS_PER_PAGE) || 1;
    const paginatedCriticalParts = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return criticalPartsList.slice(start, start + ITEMS_PER_PAGE);
    }, [criticalPartsList, currentPage]);

    const dashboardSfiList = stats.sfiList;
    const totalDashboardPages = Math.ceil(dashboardSfiList.length / ITEMS_PER_PAGE) || 1;
    const paginatedDashboardSfi = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return dashboardSfiList.slice(start, start + ITEMS_PER_PAGE);
    }, [dashboardSfiList, currentPage]);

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
            vesselType: part.vesselType || 'ALL VESSELS'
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
            reorderQty: 5, unitPriceUSD: 0, lastOrderedDate: '', vesselType: 'ALL VESSELS'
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
        const initial = {};
        SFI_SYSTEMS.forEach(({ code, name }) => {
            initial[code] = { name, total: 0, critical: 0, essential: 0, routine: 0 };
        });
        computedParts.forEach((p) => {
            const code = (p.sfi || '').split('.')[0];
            if (!initial[code]) {
                initial[code] = { name: 'Other', total: 0, critical: 0, essential: 0, routine: 0 };
            }
            initial[code].total += 1;
            if (p.criticality === 'Critical') initial[code].critical += 1;
            if (p.criticality === 'Essential') initial[code].essential += 1;
            if (p.criticality === 'Routine') initial[code].routine += 1;
        });
        return Object.entries(initial)
            .filter(([, v]) => v.total > 0)
            .map(([code, v]) => ({ code, ...v }))
            .sort((a, b) => a.code.localeCompare(b.code));
    }, [computedParts]);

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
            {/* Topbar */}
            <div className="topbar">
                <div className="logo"><Box className="h-4 w-4" style={{strokeWidth:"3px"}} /></div>
                <div className="brand">Crewdex <span className="brand-sub">PMS</span></div>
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
                    {canCreateOrEditPart && (
                        <button
                            type="button"
                            className="export-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                borderColor: 'rgba(248,113,113,0.5)',
                                color: '#fecaca'
                            }}
                            disabled={!vesselId || parts.length === 0}
                            onClick={handleRemoveAllInventory}
                            title="Remove every spare part for this vessel (database)"
                        >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden />
                            Remove all
                        </button>
                    )}
                    <button className="add-btn" onClick={openAddModal}>+ Add Part</button>
                </div>
            </div>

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
                            <button className="ph-btn ph-btn-outline" onClick={() => setSfiSidebarOpen(!sfiSidebarOpen)}>{sfiSidebarOpen ? 'Hide' : 'Show'} Modules</button>
                            <button className="ph-btn ph-btn-primary" onClick={() => setNotifyAllModalOpen(true)}>Transmit Alert</button>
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
                                <div className="search-wrap">
                                    <Search className="search-icon" />
                                    <input placeholder="Search parts by name, SFI or NO..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                                </div>
                                <div className="filters">
                                    <div className={`filter-chip ${filterCategory === 'all' ? 'active' : ''}`} onClick={() => setFilterCategory('all')}>All</div>
                                    <div className={`filter-chip fc-critical ${filterCategory === 'Critical' ? 'active' : ''}`} onClick={() => setFilterCategory('Critical')}>Critical</div>
                                    <div className={`filter-chip fc-essential ${filterCategory === 'Essential' ? 'active' : ''}`} onClick={() => setFilterCategory('Essential')}>Essential</div>
                                    <div className={`filter-chip fc-routine ${filterCategory === 'Routine' ? 'active' : ''}`} onClick={() => setFilterCategory('Routine')}>Routine</div>
                                    <div className={`filter-chip ${filterCategory === 'low' ? 'active' : ''}`} onClick={() => setFilterCategory('low')}>Low Stock</div>
                                    <div className={`filter-chip ${filterCategory === 'out' ? 'active' : ''}`} onClick={() => setFilterCategory('out')}>Stockout</div>
                                </div>
                                <div className="tb-right">
                                    <select className="tb-select" value={vesselFilter} onChange={e => setVesselFilter(e.target.value)}>
                                        <option value="">All Vessel Types</option>
                                        {VESSEL_TYPES.map(v => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                    <div className="row-count">{filteredParts.length} visible</div>
                                </div>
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
                                                        <tr key={part._id} className={`${isOut ? 'part-row-out' : isLow ? 'part-row-low' : ''}`}>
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
                                                                        <button type="button" className="ra-btn danger" onClick={() => handleDelete(part._id)} title="Delete"><Trash2 className="h-3 w-3" /></button>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                            })}
                                            {paginatedRows.length === 0 && (
                                                <tr>
                                                    <td colSpan="9">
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
                            </div>
                        </div>
                    )}

                    {currentView === 'critical' && (
                        <div className="content">
                            <div className="alert-bar" style={{padding:'0'}}><div className="alert-item critical" style={{margin:'0'}}><div className="alert-icon"><AlertTriangle className="h-5 w-5" /></div><div className="alert-text"><div className="alert-title">Critical Class Mandated Spares</div><div className="alert-desc">These components are strictly required by classification societies. Ensure they maintain minimum levels.</div></div></div></div>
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
                                        {canCreateOrEditPart && <div className="sc-num cursor-pointer hover:bg-slate-100 transition-colors" onClick={()=>openEditModal(part)}><div className="sc-num-val text-indigo-600"><Edit className="h-4 w-4 mx-auto" /></div><div className="sc-num-lbl">EDIT</div></div>}
                                    </div>
                                    {part.onBoardQty <= part.minStock && <div className="mt-3 bg-red-50 text-red-700 text-[10px] font-bold p-2 rounded-md text-center">ACTION REQUIRED IMMEDIATELY</div>}
                                </div>
                            ))}
                            </div>

                            {totalCriticalPages > 1 && (
                                <div className="pagination-wrap">
                                    <div className="pg-status">Showing <b>{(currentPage-1)*ITEMS_PER_PAGE + 1}</b> to <b>{Math.min(currentPage*ITEMS_PER_PAGE, criticalPartsList.length)}</b> of <b>{criticalPartsList.length}</b> critical items</div>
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
                        </div>
                    )}

                    {currentView === 'summary' && (
                        <div className="content">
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
                                    <div className="pg-status">Showing <b>{(currentPage-1)*ITEMS_PER_PAGE + 1}</b> to <b>{Math.min(currentPage*ITEMS_PER_PAGE, dashboardSfiList.length)}</b> of <b>{dashboardSfiList.length}</b> systems</div>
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
                    {/* Breadcrumbs for drill-down */}
                    {(activeSfiGroup || activeSfiSystem) && (
                        <div className="sfi-breadcrumb">
                            <span className="sfi-bc-item link" onClick={() => {setActiveSfiGroup(null); setActiveSfiSystem(null);}}>All systems</span>
                            {activeSfiGroup && (
                                <>
                                    <ChevronRight className="h-3 w-3 opacity-30" />
                                    <span className={`sfi-bc-item ${!activeSfiSystem ? 'active' : 'link'}`} onClick={() => setActiveSfiSystem(null)}>{activeSfiGroup.code} {activeSfiGroup.name}</span>
                                </>
                            )}
                            {activeSfiSystem && (
                                <>
                                    <ChevronRight className="h-3 w-3 opacity-30" />
                                    <span className="sfi-bc-item active">{activeSfiSystem.code} {activeSfiSystem.name}</span>
                                </>
                            )}
                        </div>
                    )}

                    <div className="sfi-tree">
                        {SFI_GROUPS.map(group => (
                            <div key={group.code} className="sfi-tree-node">
                                <div 
                                    className={`sfi-node-hdr ${expandedSfiGroup === group.code ? 'expanded' : ''}`}
                                    onClick={() => setExpandedSfiGroup(expandedSfiGroup === group.code ? null : group.code)}
                                >
                                    <div className="flex items-center gap-2">
                                        <ChevronRight className={`h-3 w-3 transition-transform ${expandedSfiGroup === group.code ? 'rotate-90' : ''}`} />
                                        <span>{group.code} - {group.name}</span>
                                    </div>
                                </div>
                                
                                {expandedSfiGroup === group.code && (
                                    <div className="sfi-node-children">
                                        {SFI_SYSTEMS.filter(sys => sys.group === group.code).map(sys => (
                                            <div key={sys.code} className="sfi-tree-subnode">
                                                <div 
                                                    className={`sfi-subnode-hdr ${expandedSfiSys === sys.code ? 'expanded' : ''}`}
                                                    onClick={() => setExpandedSfiSys(expandedSfiSys === sys.code ? null : sys.code)}
                                                >
                                                    <ChevronRight className={`h-3 w-3 transition-transform ${expandedSfiSys === sys.code ? 'rotate-90' : ''}`} />
                                                    <span>{sys.code} - {sys.name}</span>
                                                </div>

                                                {expandedSfiSys === sys.code && (
                                                    <div className="sfi-leaf-container">
                                                        {sys.sub?.map(leaf => (
                                                            <div 
                                                                key={leaf.code} 
                                                                className="sfi-leaf-item indent"
                                                                onClick={() => {
                                                                    setFormData({
                                                                        ...formData,
                                                                        sfi: leaf.code,
                                                                        sfiDescription: leaf.name,
                                                                        criticality: sys.defaultCriticality || formData.criticality
                                                                    });
                                                                    setSfiBrowserOpen(false);
                                                                }}
                                                            >
                                                                <span className="leaf-dot"></span>
                                                                <span className="leaf-code">{leaf.code}</span>
                                                                <span className="leaf-name">{leaf.name}</span>
                                                            </div>
                                                        ))}
                                                        <div 
                                                            className="sfi-leaf-item indent main"
                                                            onClick={() => {
                                                                setFormData({
                                                                    ...formData,
                                                                    sfi: sys.code,
                                                                    sfiDescription: sys.name,
                                                                    criticality: sys.defaultCriticality || formData.criticality
                                                                });
                                                                setSfiBrowserOpen(false);
                                                            }}
                                                        >
                                                            <span className="leaf-dot main"></span>
                                                            <span className="leaf-code">{sys.code}</span>
                                                            <span className="leaf-name">General {sys.name}</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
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
