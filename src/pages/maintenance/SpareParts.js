import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    Package, Target, AlertTriangle, CheckCircle, Bell, Search,
    Filter, X, Plus, Edit, Trash2, Box, Layers, BarChart, 
    ShoppingCart, Download, Activity, HardDrive, Anchor, ChevronDown, Clock,
    LayoutDashboard, ChevronRight
} from 'lucide-react';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import '../vessel/DailyCrewList.css'; 
import './SparePartsAnimations.css';
import './maintenance.css';

const SFI_SYSTEMS = [
    { code: '301', name: 'Hatch Covers', defaultCriticality: 'Essential' },
    { code: '331', name: 'Deck Cranes', defaultCriticality: 'Essential' },
    { code: '351', name: 'Cargo Pumps', defaultCriticality: 'Critical' },
    { code: '401', name: 'Steering Gear', defaultCriticality: 'Critical' },
    { code: '404', name: 'Thrusters', defaultCriticality: 'Critical' },
    { code: '411', name: 'Radar & Navigation', defaultCriticality: 'Critical' },
    { code: '421', name: 'GMDSS', defaultCriticality: 'Critical' },
    { code: '431', name: 'Anchors & Chains', defaultCriticality: 'Essential' },
    { code: '432', name: 'Windlass & Mooring', defaultCriticality: 'Essential' },
    { code: '501', name: 'Lifesaving', defaultCriticality: 'Critical' },
    { code: '571', name: 'HVAC', defaultCriticality: 'Essential' },
    { code: '581', name: 'Sanitary', defaultCriticality: 'Essential' },
    { code: '601', name: 'Main Engine', defaultCriticality: 'Critical' },
    { code: '631', name: 'Fixed Propeller', defaultCriticality: 'Critical' },
    { code: '634', name: 'CPP', defaultCriticality: 'Critical' },
    { code: '641', name: 'Boilers', defaultCriticality: 'Essential' },
    { code: '651', name: 'Generators', defaultCriticality: 'Critical' },
    { code: '701', name: 'Fuel Oil', defaultCriticality: 'Essential' },
    { code: '711', name: 'Lube Oil', defaultCriticality: 'Essential' },
    { code: '721', name: 'Cooling', defaultCriticality: 'Essential' },
    { code: '731', name: 'Starting Air', defaultCriticality: 'Essential' },
    { code: '761', name: 'Fresh Water Generator', defaultCriticality: 'Essential' },
    { code: '791', name: 'Automation', defaultCriticality: 'Essential' },
    { code: '801', name: 'Ballast & Bilge', defaultCriticality: 'Critical' },
    { code: '811', name: 'Fire Detection', defaultCriticality: 'Critical' },
    { code: '866', name: 'Batteries & Chargers', defaultCriticality: 'Critical' },
    { code: '871', name: 'Switchboards', defaultCriticality: 'Critical' }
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

    const [formData, setFormData] = useState({
        name: '', partNumber: '', sfi: '', criticality: 'Routine', unit: 'Pcs',
        minStock: 5, onBoardQty: 0, leadTimeDays: 14, leadTimeDisplay: '2-4 wks', supplier: '', 
        location: '', equipment: '', sfiDescription: '', remarks: '',
        reorderQty: 5, unitPriceUSD: 0, lastOrderedDate: '', vesselType: 'ALL VESSELS'
    });

    const [sentNotifications, setSentNotifications] = useState([]);
    const [pendingOrdersList, setPendingOrdersList] = useState([]);
    const [customShoreNote, setCustomShoreNote] = useState('');
    const [historyModalOpen, setHistoryModalOpen] = useState(false);
    const [selectedPartHistory, setSelectedPartHistory] = useState([]);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const [activeHistoryPart, setActiveHistoryPart] = useState(null);


    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const vesselIdFromQuery = queryParams.get('vesselId');
    const vesselId = vesselIdFromQuery || (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';

    useEffect(() => {
        if (vesselId) {
            loadSpareParts();
            loadEquipment();
            loadSentNotifications();
            loadPendingOrders();
        }
    }, [vesselId]);

    const canModify = useMemo(() => {
        const role = (user?.role || '').toLowerCase();
        const type = (userType || '').toLowerCase();
        
        const authorizedRoles = [
            'vessel master', 
            'vessel admin', 
            'super_admin', 
            'super admin',
            'admin', 
            'chief engineer',
            'master'
        ];
        
        return authorizedRoles.includes(role) || type === 'admin' || type === 'super_admin';
    }, [user, userType]);



    const loadSpareParts = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/spare-parts`);
            // Augment real data with default UI fields if backend lacks them
            const enrichedData = response.data.map(item => ({
                ...item,
                sfi: item.sfi || 'UNK',
                criticality: item.criticality || 'Routine',
                vesselType: item.vesselType || 'ALL VESSELS',
                leadTimeDays: item.leadTimeDays || 14,
                leadTimeDisplay: item.leadTimeDisplay || '2-4 wks',
                reorderQty: item.reorderQty || 5,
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
                    result.push({ _id: node._id, name: node.name });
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
            setPendingOrdersList(response.data);
        } catch (error) {
            console.error('Error loading orders:', error);
        }
    };

    const loadPartHistory = async (part) => {
        setActiveHistoryPart(part);
        setHistoryModalOpen(true);
        setLoadingHistory(true);
        try {
            const response = await api.get(`/maintenance/spare-parts/${part._id}/transactions`);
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
                await api.patch(`/maintenance/spare-parts/${selectedId}`, payload);
                toast.success('Part updated successfully');
            } else {
                await api.post('/maintenance/spare-parts', { ...payload, vessel: vesselId });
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
                await api.delete(`/maintenance/spare-parts/${id}`);
                toast.success('Part removed');
                loadSpareParts();
            } catch (error) {
                toast.error('Failed to delete part');
            }
        }
    };

    const handleStockUpdate = async (id, newQty) => {
        const parsedQty = parseInt(newQty);
        if (isNaN(parsedQty)) return;
        
        // Optimistic UI update
        setParts(prev => prev.map(p => p._id === id ? { ...p, onBoardQty: parsedQty } : p));
        
        try {
            await api.patch(`/maintenance/spare-parts/${id}`, { onBoardQty: parsedQty });
            toast.success('Stock updated');
        } catch (error) {
            toast.error('Failed to update stock');
            loadSpareParts(); // Revert on failure
        }
    };

    const handleOrderPart = async (id) => {
        if (!canModify) return toast.error('Unauthorized: Only Master/Chief Engineer can initiate orders');
        try {
            await api.post(`/maintenance/spare-parts/${id}/order`);
            toast.success('Purchase order created & sent to shore');
            loadSpareParts();
            loadPendingOrders();
        } catch (error) {
            toast.error('Failed to create order');
        }
    };

    const handleReceivePart = async (id, qty) => {
        if (!canModify) return toast.error('Unauthorized');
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
        if (!canModify) return toast.error('Unauthorized');
        try {
            const formattedAlerts = partsList.map(p => ({
                partId: p._id,
                name: p.name,
                partNumber: p.partNumber,
                currentQty: p.onBoardQty,
                requiredQty: p.reorderQty || (p.minStock - p.onBoardQty) || 5,
                urgency: p.priority || 'NORMAL'
            }));

            await api.post(`/maintenance/vessel/${vesselId}/spare-parts/notify-shore`, {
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


    // Derived Data & Smart Alert Engine (Section 3)
    const computeAlertStatus = (p) => {
        const onBoardQty = Number(p.onBoardQty || 0);
        const minStock = Number(p.minStock || 0);
        const leadTimeDays = Number(p.leadTimeDays || 0);
        const daysToNextPort = 14; // Simulated static voyage plan

        if (onBoardQty === 0) {
            return { alertStatus: 'out', priority: 'URGENT', message: 'ZERO STOCK' };
        }
        if (onBoardQty <= minStock) {
            const leadTimeRisk = leadTimeDays > daysToNextPort;
            return { 
                alertStatus: 'low', 
                priority: leadTimeRisk ? 'URGENT' : 'NORMAL', 
                message: `Low stock`,
                leadTimeRisk
            };
        }
        return { alertStatus: 'ok', priority: null, message: 'Adequate' };
    };

    const computedParts = useMemo(() => {
        return parts.map(p => ({ ...p, ...computeAlertStatus(p) }));
    }, [parts]);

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
        
        computedParts.forEach(p => {
            if (p.criticality === 'Critical') critical++;
            else if (p.criticality === 'Essential') essential++;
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

        return { total: computedParts.length, critical, essential, routine, totalValue, sfiList };
    }, [computedParts]);

    const lowOrOutParts = useMemo(() => computedParts.filter(p => p.alertStatus === 'out' || p.alertStatus === 'low'), [computedParts]);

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

    const renderAlertBanners = () => {
        const urgentParts = lowOrOutParts.filter(p => p.priority === 'URGENT');
        const lowParts = lowOrOutParts.filter(p => p.priority !== 'URGENT');

        return (
            <div className="flex flex-col gap-3 mb-6 px-1">
                {urgentParts.length > 0 && (
                    <div className="flex items-center justify-between p-4 bg-[#DC2626] text-white rounded-2xl shadow-lg shadow-[#DC2626]/20 backdrop-blur-md animate-slide-in">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-white/20 rounded-xl"><AlertTriangle className="h-6 w-6 relative z-10 animate-pulse" /></div>
                            <div>
                                <h3 className="font-black text-sm uppercase tracking-wider">Urgent Restock Required: {urgentParts.length} Parts</h3>
                                <p className="text-[11px] text-rose-100 mt-0.5 font-medium leading-relaxed max-w-lg">{urgentParts.map(p => p.name).slice(0, 3).join(', ')}{urgentParts.length > 3 ? '...' : ''} (Lead time exceeds voyage constraints)</p>
                            </div>
                        </div>
                        <button 
                            disabled={!canModify}
                            onClick={() => setNotifyAllModalOpen(true)} 
                            className={`px-5 py-2.5 bg-white text-rose-600 font-bold text-xs uppercase tracking-wide rounded-xl shadow-sm hover:scale-105 transition-transform flex items-center gap-2 ${!canModify ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <Bell className="h-4 w-4" /> Notify Shore
                        </button>

                    </div>
                )}
                {lowParts.length > 0 && (
                    <div className="flex items-center justify-between p-4 bg-[#D97706] text-white rounded-2xl shadow-lg shadow-[#D97706]/20 backdrop-blur-md animate-slide-in">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-white/30 rounded-xl"><Target className="h-6 w-6" /></div>
                            <div>
                                <h3 className="font-bold text-sm">LOW STOCK: {lowParts.length} Parts Below Minimum</h3>
                                <p className="text-xs text-amber-800 mt-0.5">{lowParts.map(p => p.name).slice(0, 3).join(', ')}{lowParts.length > 3 ? '...' : ''}</p>
                            </div>
                        </div>
                        <button 
                            disabled={!canModify}
                            onClick={() => setNotifyAllModalOpen(true)} 
                            className={`px-5 py-2 bg-amber-950 text-amber-400 font-bold text-xs rounded-xl shadow-sm hover:scale-105 transition-transform ${!canModify ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Create Orders
                        </button>

                    </div>
                )}
            </div>
        );
    };

    const mainContent = (
        <div className="maintenance-hub w-full flex flex-col min-h-[calc(100vh-80px)] font-sans antialiased text-slate-800 px-2 lg:px-4 space-y-6">
            {/* Topbar Reimagined */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
                <div>
                    <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
                        <Box className="h-6 w-6 text-indigo-600" /> Spare Parts Register
                    </h1>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5 flex items-center gap-1.5 uppercase tracking-wider">
                        <Layers className="h-3 w-3 opacity-70" /> SFI Interactive System • Sea Hercules 
                    </p>
                </div>
                
                <div className="flex items-center gap-3 bg-white p-1 rounded-2xl shadow-sm border border-slate-200/60">
                    <button onClick={() => setCurrentView('inventory')} className={`px-4 py-1.5 rounded-xl text-[13px] font-bold transition-all ${currentView==='inventory'?'bg-indigo-600 text-white shadow-md':'text-slate-500 hover:bg-slate-50'}`}>Inventory</button>
                    <button onClick={() => setCurrentView('critical')} className={`px-4 py-1.5 rounded-xl text-[13px] font-bold transition-all ${currentView==='critical'?'bg-rose-600 text-white shadow-md':'text-slate-500 hover:bg-slate-50'}`}>Critical Spares</button>
                    <button onClick={() => setCurrentView('summary')} className={`px-4 py-1.5 rounded-xl text-[13px] font-bold transition-all ${currentView==='summary'?'bg-indigo-600 text-white shadow-md':'text-slate-500 hover:bg-slate-50'}`}><BarChart className="h-3.5 w-3.5 inline mr-1" />Summary</button>
                </div>

                <div className="flex items-center gap-2.5">
                    <button
                        onClick={() => setSfiSidebarOpen((prev) => !prev)}
                        className="h-9 px-3.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-[13px] font-bold shadow-sm hover:bg-slate-50 transition-colors"
                        title="Toggle SFI Sidebar"
                    >
                        <Filter className="h-3.5 w-3.5" />
                        SFI Sidebar
                    </button>
                    <button className="h-9 px-3.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-[13px] font-bold shadow-sm hover:bg-slate-50 transition-colors" onClick={() => {
                        const headers = ['SFI', 'Part Name', 'Part Number', 'Criticality', 'On Board', 'Min Stock', 'Unit', 'Lead Time', 'Supplier', 'Location', 'Vessel Type'];
                        const rows = filteredParts.map((p) => [
                            p.sfi || '',
                            p.name || '',
                            p.partNumber || '',
                            p.criticality || '',
                            p.onBoardQty ?? '',
                            p.minStock ?? '',
                            p.unit || '',
                            p.leadTimeDisplay || '',
                            p.supplier || '',
                            p.location || '',
                            p.vesselType || ''
                        ]);
                        const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
                        const blob = new Blob([csvContent], { type: 'text/csv' });
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `spare_parts_inventory_${new Date().toISOString().split('T')[0]}.csv`;
                        a.click();
                    }}>
                        <Download className="h-3.5 w-3.5" /> Export
                    </button>
                    <div className="relative">
                        <button className="h-9 w-9 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 transition-colors" onClick={() => setNotifyOpen(!notifyOpen)}>
                            <Bell className="h-4 w-4" />
                            {lowOrOutParts.length > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white border-2 border-white">{lowOrOutParts.length}</span>}
                        </button>
                    </div>
                </div>
            </div>

            {/* Shore Notification Sidebar Drawer */}
            <div className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-slate-100 ${notifyOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2"><Anchor className="h-5 w-5 text-indigo-600" /> Shore Operations</h2>
                            <p className="text-xs font-medium text-slate-500 mt-1">Alerts & Purchase Orders</p>
                        </div>
                        <button onClick={() => setNotifyOpen(false)} className="p-2 hover:bg-slate-200 rounded-lg text-slate-500"><X className="h-5 w-5" /></button>
                    </div>
                    <div className="flex border-b border-slate-100 bg-white">
                        {['alerts', 'sent', 'orders'].map(tab => (
                            <button
                                key={tab}
                                className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-default ${npTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                title="Tabs are view-only"
                                onClick={(e) => e.preventDefault()}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50">
                        {npTab === 'alerts' ? (
                            <div className="space-y-3">
                                {lowOrOutParts.map(part => (
                                    <div key={part._id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-colors group">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className={`w-2 h-2 rounded-full ${part.onBoardQty === 0 ? 'bg-rose-500' : 'bg-amber-400'}`}></div>
                                            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500">{part.onBoardQty === 0 ? 'Out of Stock' : 'Low Stock'}</span>
                                        </div>
                                        <h4 className="font-bold text-sm text-slate-900 leading-tight">{part.name}</h4>
                                        <p className="text-xs text-slate-500 mt-1 font-mono">{part.partNumber}</p>
                                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                                            <div className="text-xs font-medium text-slate-600">Stock: <span className={part.onBoardQty===0?'text-rose-600':'text-amber-600'}>{part.onBoardQty}</span> / {part.minStock}</div>
                                            <button 
                                                disabled
                                                className="px-3 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase rounded-lg opacity-60 cursor-not-allowed"
                                                title="Read-only in notification panel"
                                            >
                                                {part.pendingOrder ? 'Ordered' : 'Order Now'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {lowOrOutParts.length === 0 && <div className="text-center py-10 text-slate-400 flex flex-col items-center"><CheckCircle className="h-8 w-8 mb-3 opacity-50"/> <span className="text-sm font-medium">All systems green</span></div>}
                            </div>
                        ) : npTab === 'sent' ? (
                            <div className="space-y-3">
                                {sentNotifications.map(notification => (
                                    <div key={notification._id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded uppercase tracking-wider">Transmitted</span>
                                            <span className="text-[10px] font-bold text-slate-400">{new Date(notification.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{notification.title}</h4>
                                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 italic">"{notification.message}"</p>
                                        <div className="mt-3 pt-3 border-t border-slate-50 flex items-center gap-2">
                                            <span className="text-[10px] font-black text-indigo-600">{notification.metadata?.alerts?.length || 0} Parts included</span>
                                        </div>
                                    </div>
                                ))}
                                {sentNotifications.length === 0 && (
                                    <div className="text-center py-10 text-slate-400">
                                        <CheckCircle className="h-8 w-8 mb-3 opacity-50 mx-auto"/> 
                                        <span className="text-sm font-medium">No previous transmissions</span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {pendingOrdersList.map(part => (
                                    <div key={part._id} className="p-4 bg-white rounded-2xl border-l-4 border-l-indigo-500 border border-slate-100 shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-sm text-slate-900 leading-tight">{part.name}</h4>
                                            <span className="text-[9px] font-black bg-indigo-50 text-indigo-600 px-2 py-1 rounded">PO PENDING</span>
                                        </div>
                                        <p className="text-[10px] text-slate-500 font-mono italic">Expected: {part.leadTimeDays || 14} days lead time</p>
                                        <div className="mt-4 flex items-center justify-between gap-3">
                                            <div className="text-[11px] font-bold text-slate-700">Req: {part.reorderQty || 5} {part.unit}</div>
                                            <button 
                                                disabled
                                                className="px-4 py-2 bg-emerald-600 text-white text-[10px] font-black rounded-xl uppercase tracking-widest opacity-60 cursor-not-allowed shadow-sm"
                                                title="Read-only in notification panel"
                                            >
                                                Confirm Receipt
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {pendingOrdersList.length === 0 && (
                                    <div className="text-center py-10 text-slate-400">
                                        <ShoppingCart className="h-8 w-8 mb-3 opacity-50 mx-auto"/> 
                                        <span className="text-sm font-medium">No pending orders</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="p-4 border-t border-slate-100 bg-white">
                        <textarea 
                            className="w-full h-20 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs resize-none focus:ring-2 focus:ring-indigo-500 outline-none" 
                            placeholder="Add custom message for shore office..."
                            value={customShoreNote}
                            onChange={(e) => setCustomShoreNote(e.target.value)}
                        ></textarea>
                        <button 
                            disabled
                            className="w-full mt-2 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl opacity-60 cursor-not-allowed shadow-lg shadow-slate-900/20" 
                            title="Read-only in notification panel"
                        >
                            Transmit to Office
                        </button>
                    </div>

                </div>
            </div>

            {/* Notification backdrop */}
            {notifyOpen && <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity" onClick={() => setNotifyOpen(false)}></div>}

            {renderAlertBanners()}

            <div className="flex gap-3 flex-1 min-h-0">
                <aside className={`${sfiSidebarOpen ? 'hidden md:flex' : 'hidden'} w-64 flex-col bg-[#1A2E52] text-white rounded-[20px] border border-[#1A2E52]/80 shadow-lg overflow-hidden`}>
                    <div className="p-2.5 border-b border-white/10">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/40" />
                            <input
                                className="w-full pl-8 pr-3 py-1.5 text-[11px] rounded-lg bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-400"
                                placeholder="Filter SFI..."
                                value={sideSearch}
                                onChange={(e) => setSideSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="px-3 pt-3 pb-1 text-[9px] font-black tracking-[0.1em] uppercase text-white/40">
                        SFI Systems
                    </div>
                    <div className="flex-1 overflow-auto px-1.5 pb-2">
                        {sfiSidebarStats
                            .filter((s) => `${s.code} ${s.name}`.toLowerCase().includes(sideSearch.toLowerCase()))
                            .map((s) => (
                                <button
                                    key={s.code}
                                    onClick={() => setActiveSfi((prev) => (prev === s.code ? '' : s.code))}
                                    className={`w-full text-left px-2.5 py-1.5 mb-0.5 rounded-lg transition-colors border ${
                                        activeSfi === s.code
                                            ? 'bg-cyan-500/20 border-cyan-400/60 text-white'
                                            : 'bg-transparent border-transparent text-white/70 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-[10px] text-cyan-300">{s.code}</span>
                                        <span className="text-[9px] font-bold">{s.total}</span>
                                    </div>
                                    <div className="text-[10px] mt-0.5 truncate">{s.name}</div>
                                </button>
                            ))}
                    </div>
                </aside>

                <div className="flex-1 min-w-0 flex flex-col">
                    {/* Stat Cards - Only show in non-summary views */}
                    {currentView !== 'summary' && (
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 mb-4 animate-in fade-in slide-in-from-top-4 duration-500">
                            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-[0_2px_15px_rgb(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer relative overflow-hidden group" onClick={() => setFilterCategory('all')}>
                                <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-50 rounded-full blur-2xl -mr-6 -mt-6 group-hover:bg-indigo-100 transition-colors"></div>
                                <div className="relative z-10 flex flex-col h-full justify-between">
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-2">Total Inventory</span>
                                    <div className="flex items-end justify-between">
                                        <span className="text-2xl font-black text-slate-900 leading-none">{stats.total}</span>
                                        <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg"><HardDrive className="h-3.5 w-3.5" /></div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-[0_2px_15px_rgb(0,0,0,0.02)]">
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">SFI Systems</span>
                                <div className="mt-2 text-2xl font-black text-slate-900">{sfiSidebarStats.length}</div>
                            </div>
                            {[
                                { label: 'Critical Spares', val: stats.critical, icon: <AlertTriangle className="h-3.5 w-3.5" />, colorClass: 'text-rose-600 bg-rose-50', filter: 'Critical' },
                                { label: 'Essential Spares', val: stats.essential, icon: <Target className="h-3.5 w-3.5" />, colorClass: 'text-amber-600 bg-amber-50', filter: 'Essential' },
                                { label: 'Routine Maint.', val: stats.routine, icon: <CheckCircle className="h-3.5 w-3.5" />, colorClass: 'text-emerald-600 bg-emerald-50', filter: 'Routine' }
                            ].map(stat => (
                                <div key={stat.label} className="bg-white p-3 rounded-2xl border border-slate-200 shadow-[0_2px_15px_rgb(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer relative overflow-hidden group" onClick={() => setFilterCategory(stat.filter)}>
                                    <div className="relative z-10 flex flex-col h-full justify-between">
                                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-2">{stat.label}</span>
                                        <div className="flex items-end justify-between">
                                            <span className="text-2xl font-black text-slate-900 leading-none">{stat.val}</span>
                                            <div className={`p-1.5 rounded-lg ${stat.colorClass}`}>{stat.icon}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

            {/* Dynamic Views */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex-1 flex flex-col relative z-10 overflow-hidden">
                
                {/* View: Inventory */}
                {currentView === 'inventory' && (
                    <div className="flex flex-col h-full">
                        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-3 bg-slate-50/50">
                            <div className="relative w-full md:max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                                <input 
                                    className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                                    placeholder="Search inventory..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto mt-2 md:mt-0 hide-scrollbar">
                                <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1">
                                    {['all', 'Critical', 'Essential', 'Routine', 'low', 'out'].map(cat => (
                                        <button 
                                            key={cat} 
                                            onClick={() => setFilterCategory(cat)}
                                            className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${filterCategory === cat ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setSfiSidebarOpen((prev) => !prev)}
                                    className="h-9 px-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 whitespace-nowrap"
                                >
                                    <Filter className="h-3.5 w-3.5" />
                                    {sfiSidebarOpen ? 'Hide SFI' : 'Show SFI'}
                                </button>
                                <select
                                    value={activeSfi}
                                    onChange={(e) => setActiveSfi(e.target.value)}
                                    className="h-9 px-2 min-w-[170px] bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600"
                                >
                                    <option value="">All SFI Systems</option>
                                    {sfiSidebarStats.map((s) => (
                                        <option key={s.code} value={s.code}>{s.code} - {s.name}</option>
                                    ))}
                                </select>
                                <select
                                    value={vesselFilter}
                                    onChange={(e) => setVesselFilter(e.target.value)}
                                    className="h-9 px-2 min-w-[170px] bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600"
                                >
                                    <option value="">All Vessel Types</option>
                                    {VESSEL_TYPES.map((v) => <option key={v} value={v}>{v}</option>)}
                                </select>
                                <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap">{filteredParts.length} parts</span>
                                <button 
                                    className={`h-9 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm shadow-indigo-600/20 transition-all flex items-center gap-2 flex-shrink-0 ${!canModify ? 'opacity-50 cursor-not-allowed' : ''}`} 
                                    disabled={!canModify}
                                    onClick={openAddModal}
                                >
                                    <Plus className="h-4 w-4" /> Add Part
                                </button>

                            </div>
                        </div>

                        <div className="flex-1 overflow-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white sticky top-0 z-20 shadow-sm shadow-slate-200/50">
                                        <th onClick={() => handleSort('name')} className="cursor-pointer py-4 px-6 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 whitespace-nowrap border-b border-slate-100">Part Identification</th>
                                        <th onClick={() => handleSort('sfi')} className="cursor-pointer py-4 px-6 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 whitespace-nowrap border-b border-slate-100">Code / No.</th>
                                        <th onClick={() => handleSort('criticality')} className="cursor-pointer py-4 px-6 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 whitespace-nowrap border-b border-slate-100 text-center">Class</th>
                                        <th onClick={() => handleSort('onBoardQty')} className="cursor-pointer py-4 px-6 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 whitespace-nowrap border-b border-slate-100">Stock Status</th>
                                        <th className="py-4 px-6 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 whitespace-nowrap border-b border-slate-100 min-w-[200px]">Location & Supplier</th>
                                        <th className="py-4 px-6 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 whitespace-nowrap border-b border-slate-100 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {filteredParts.length > 0 ? filteredParts.map(part => {
                                        const isOut = part.onBoardQty === 0;
                                        const isLow = part.onBoardQty > 0 && part.onBoardQty <= part.minStock;
                                        const statBadge = getStatColor(part.criticality);
                                        
                                        return (
                                            <tr key={part._id} className={`transition-colors group ${isOut ? 'bg-[#FFF5F5] hover:bg-[#FFEBEB]' : isLow ? 'bg-[#FFFBEB] hover:bg-[#FFF4D6]' : 'hover:bg-slate-50/50'}`}>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`p-2.5 rounded-xl border ${statBadge}`}>
                                                            <Package className="h-5 w-5" />
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-sm text-slate-900">{part.name}</div>
                                                            <div className="text-[11px] font-medium text-slate-500 mt-0.5 max-w-[250px] truncate">{part.description || 'General Machine Part'}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex flex-col gap-1.5">
                                                        <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold tracking-wider font-mono self-start border border-slate-200">SFI: {part.sfi}</span>
                                                        <span className="text-[11px] font-bold font-mono text-slate-700">{part.partNumber}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${statBadge}`}>
                                                        {part.criticality}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <input 
                                                            type="number" 
                                                            className={`w-16 h-8 text-center bg-transparent border rounded-lg text-sm font-bold shadow-sm focus:bg-white focus:outline-none focus:ring-2 transition-all 
                                                            ${isOut ? 'border-rose-300 text-[#DC2626] focus:ring-[#DC2626]/20' : isLow ? 'border-amber-300 text-[#D97706] focus:ring-[#D97706]/20' : 'border-slate-200 text-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20'}`}
                                                            value={part.onBoardQty}
                                                            onChange={(e) => handleStockUpdate(part._id, e.target.value)}
                                                            min="0"
                                                        />
                                                        <div className="flex flex-col">
                                                            <span className="text-[10px] font-extrabold text-slate-400">/ {part.minStock} {part.unit}</span>
                                                            <div className="w-16 h-1 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                                                                <div className={`h-full rounded-full transition-all duration-500 ${isOut ? 'bg-[#DC2626]' : isLow ? 'bg-[#D97706]' : 'bg-[#16A34A]'}`} style={{width: Math.min((part.onBoardQty / Math.max(1, part.minStock))*100, 100) + '%'}}></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="text-xs font-medium text-slate-800">{part.location || '—'}</div>
                                                    <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">{part.supplier || 'Generic Supply'}</div>
                                                </td>
                                                <td className="py-4 px-6 text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {part.alertStatus !== 'ok' && !part.pendingOrder && canModify && (
                                                            <button onClick={() => handleOrderPart(part._id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100" title="Order Part">
                                                                <ShoppingCart className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                        {part.pendingOrder && (
                                                            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">ORDERED</span>
                                                        )}
                                                        {canModify && (
                                                            <button onClick={() => loadPartHistory(part)} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-colors border border-transparent hover:border-slate-200" title="View Audit Log">
                                                                <Clock className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                        {canModify && (
                                                            <button onClick={() => openEditModal(part)} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-colors border border-transparent hover:border-slate-200" title="Edit">
                                                                <Edit className="h-4 w-4" />
                                                            </button>
                                                        )}

                                                        {canModify && (
                                                            <button onClick={() => handleDelete(part._id)} className="p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors border border-transparent hover:border-rose-100" title="Delete">
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                    </div>

                                                </td>
                                            </tr>
                                        )
                                    }) : (
                                        <tr>
                                            <td colSpan="6">
                                                <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50">
                                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 shadow-sm border border-slate-100 mb-4">
                                                        <Search className="h-8 w-8" />
                                                    </div>
                                                    <h3 className="font-bold text-slate-700 mb-1">No parts found</h3>
                                                    <p className="text-xs font-medium text-slate-500">Try adjusting your filters or search query.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* View: Critical */}
                {currentView === 'critical' && (
                    <div className="p-4 h-full flex flex-col">
                        <div className="mb-4 p-4 rounded-2xl bg-rose-50 border border-rose-100 flex items-start gap-3">
                            <div className="p-2 bg-white rounded-xl shadow-sm text-rose-500"><AlertTriangle className="h-5 w-5"/></div>
                            <div>
                                <h2 className="text-base font-black text-rose-900 tracking-tight">Critical Mandatory Spares</h2>
                                <p className="text-xs font-bold text-rose-700/80 mt-0.5 max-w-2xl">These parts are strictly required by classification societies. Immediate action must be taken if any fall below minimum.</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto">
                            {parts.filter(p => p.criticality === 'Critical').map(part => (
                                <div key={part._id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-rose-200 transition-colors cursor-pointer relative overflow-hidden">
                                    {part.onBoardQty === 0 && <div className="absolute top-0 inset-x-0 h-1 bg-[#DC2626]"></div>}
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-extrabold tracking-widest uppercase border border-slate-200">{part.sfi}</span>
                                            {part.onBoardQty <= part.minStock && <span className="bg-rose-100 text-[#DC2626] px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-widest uppercase flex items-center gap-1.5"><AlertTriangle className="h-3 w-3"/> Action Required</span>}
                                        </div>
                                        <h3 className="font-bold text-slate-900 text-base">{part.name}</h3>
                                        <p className="text-xs text-slate-500 font-mono mt-1 mb-6">{part.partNumber}</p>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div>
                                            <div className="text-[10px] font-extrabold uppercase text-slate-400 mb-0.5 tracking-wider">Stock Level</div>
                                            <div className="font-black text-lg text-slate-900">{part.onBoardQty} <span className="text-xs font-bold text-slate-400">/ {part.minStock} {part.unit}</span></div>
                                        </div>
                                        <button className="h-10 w-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm hover:scale-105 transition-transform" onClick={() => openEditModal(part)}><Edit className="h-4 w-4" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* View: Summary Dashboard (Premium Image Match) */}
                {currentView === 'summary' && (
                    <div className="p-6 h-full flex flex-col gap-8 bg-slate-50/20 overflow-y-auto animate-in fade-in duration-500">
                        {/* Top Summary Metrics */}
                        <div className="summary-metrics-grid">
                            <div className="metric-card total">
                                <span className="metric-label">Total Parts</span>
                                <span className="metric-value">{stats.total}</span>
                                <span className="metric-subtext">Across {stats.sfiList.length} SFI systems</span>
                            </div>
                            <div className="metric-card critical">
                                <span className="metric-label">Critical</span>
                                <span className="metric-value">{stats.critical}</span>
                                <span className="metric-subtext">Class / ISM mandatory</span>
                            </div>
                            <div className="metric-card essential">
                                <span className="metric-label">Essential</span>
                                <span className="metric-value">{stats.essential}</span>
                                <span className="metric-subtext">Major system parts</span>
                            </div>
                            <div className="metric-card routine">
                                <span className="metric-label">Routine</span>
                                <span className="metric-value">{stats.routine}</span>
                                <span className="metric-subtext">Maintenance items</span>
                            </div>
                            <div className="metric-card systems">
                                <span className="metric-label">SFI Systems</span>
                                <span className="metric-value">{stats.sfiList.length}</span>
                                <span className="metric-subtext">View dashboard →</span>
                            </div>
                        </div>

                        {/* SFI Cards Grid */}
                        <div className="sfi-summary-grid">
                            {stats.sfiList.map(sfi => (
                                <div key={sfi.code} className="sfi-card" onClick={() => handleSfiClick(sfi.code)}>
                                    <div className="sfi-card-header">
                                        <div className="sfi-badge">SFI {sfi.code}</div>
                                        <div className="vessel-tag">{sfi.vesselType}</div>
                                    </div>
                                    <h3 className="sfi-card-title">{sfi.name}</h3>
                                    <p className="sfi-card-desc">{sfi.name.toUpperCase()} SYSTEM GROUP</p>
                                    
                                    <div className="sfi-progress-labels">
                                        <span className="progress-label critical">Critical</span>
                                        <span className="progress-label essential text-center">Essential</span>
                                        <span className="progress-label routine text-right">Routine</span>
                                    </div>

                                    <div className="sfi-progress-container">
                                        <div className="progress-segment critical" style={{ width: `${(sfi.critical / sfi.total) * 100}%` }}></div>
                                        <div className="progress-segment essential" style={{ width: `${(sfi.essential / sfi.total) * 100}%` }}></div>
                                        <div className="progress-segment routine" style={{ width: `${(sfi.routine / sfi.total) * 100}%` }}></div>
                                    </div>

                                    <div className="sfi-stats-row">
                                        <div className="sfi-stat-box">
                                            <span className="stat-value critical">{sfi.critical}</span>
                                            <span className="stat-label">CRIT</span>
                                        </div>
                                        <div className="sfi-stat-box">
                                            <span className="stat-value">{sfi.essential}</span>
                                            <span className="stat-label">ESS</span>
                                        </div>
                                        <div className="sfi-stat-box">
                                            <span className="stat-value">{sfi.routine}</span>
                                            <span className="stat-label">RTN</span>
                                        </div>
                                        <div className="sfi-stat-box total">
                                            <span className="stat-value">{sfi.total}</span>
                                            <span className="stat-label">TOTAL</span>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {stats.sfiList.length === 0 && (
                                <div className="col-span-full py-20 bg-white rounded-[32px] border border-dashed border-slate-200 flex flex-col items-center justify-center">
                                    <Box className="h-12 w-12 text-slate-200 mb-4" />
                                    <h3 className="text-base font-black text-slate-400 uppercase tracking-widest">No Systems Registered</h3>
                                    <p className="text-xs font-bold text-slate-300 mt-1 uppercase">SFI Classification data will appear here</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
                </div>
            </div>

            {/* Audit History Modal */}
            <Modal
                isOpen={historyModalOpen}
                onClose={() => setHistoryModalOpen(false)}
                title={`Audit Log: ${activeHistoryPart?.name}`}
                size="lg"
            >
                <div className="p-2">
                    <div className="bg-slate-50 p-4 rounded-2xl mb-6 flex justify-between items-center border border-slate-100">
                        <div>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Stock</div>
                            <div className="text-xl font-black text-slate-900">{activeHistoryPart?.onBoardQty} {activeHistoryPart?.unit}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SFI Code</div>
                            <div className="text-sm font-mono font-bold text-indigo-600">{activeHistoryPart?.sfi}</div>
                        </div>
                    </div>

                    {loadingHistory ? (
                        <div className="py-20 text-center flex flex-col items-center">
                            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Retrieving transactions...</span>
                        </div>
                    ) : (
                        <div className="space-y-6 relative ml-3">
                            <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-200"></div>
                            
                            {selectedPartHistory.map((tx, idx) => (
                                <div key={tx._id} className="relative pl-10 animate-in fade-in slide-in-from-left-4 duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                                    <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-white shadow-sm z-10 
                                        ${tx.action === 'Procurement' ? 'bg-emerald-500' : 
                                          tx.action === 'Deduction' ? 'bg-amber-500' : 
                                          tx.action === 'Adjustment' ? 'bg-indigo-500' : 'bg-slate-400'}`}>
                                    </div>
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                                        <div className="flex items-center gap-3">
                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded 
                                                ${tx.action === 'Procurement' ? 'bg-emerald-50 text-emerald-600' : 
                                                  tx.action === 'Deduction' ? 'bg-amber-50 text-amber-600' : 
                                                  'bg-slate-100 text-slate-600'}`}>
                                                {tx.action}
                                            </span>
                                            <span className="text-xs font-bold text-slate-900">
                                                {tx.quantityChange > 0 ? '+' : ''}{tx.quantityChange} units
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400">
                                            {new Date(tx.timestamp).toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 font-medium italic mb-2">"{tx.notes || 'No remarks provided'}"</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[8px] font-black text-slate-500">
                                            {tx.userModel?.[0]}
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">System Action Log • Ref: {tx._id.slice(-6).toUpperCase()}</span>
                                    </div>
                                </div>
                            ))}
                            
                            {selectedPartHistory.length === 0 && (
                                <div className="text-center py-10">
                                    <CheckCircle className="h-10 w-10 text-slate-200 mx-auto mb-4" />
                                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Initial Inventory State</h4>
                                    <p className="text-[10px] font-bold text-slate-300 mt-1 uppercase">No movements logged for this component yet</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </Modal>

            {/* Modals Form Replacement */}

            <Modal 
                isOpen={modalOpen} 
                onClose={() => setModalOpen(false)} 
                title={isEditing ? 'Update Part Record' : 'Register New Spare Part'} 
                size="xl"
                footer={(
                    <div className="flex gap-4 w-full px-2">
                        <button type="button" className="flex-1 py-4 bg-slate-50 border border-slate-200 text-slate-500 font-black rounded-2xl hover:bg-slate-100 transition-all text-[11px] uppercase tracking-widest" onClick={() => setModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" form="spare-parts-form" className="flex-[2] py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all text-[11px] uppercase tracking-widest flex items-center justify-center gap-2">
                            <CheckCircle className="h-4 w-4" /> {isEditing ? 'Commit Changes' : 'Finalize Registration'}
                        </button>
                    </div>
                )}
            >
                <form id="spare-parts-form" onSubmit={handleSubmit} className="space-y-12 py-4">
                    {/* Section 1: Core Identity */}
                    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
                        <div className="flex items-center gap-5 mb-8">
                            <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white shadow-xl shadow-indigo-100 ring-4 ring-indigo-50/50">
                                <Box className="h-7 w-7" />
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-slate-900 tracking-tight">Core Identification</h4>
                                <p className="text-xs text-slate-400 font-bold tracking-tight mt-0.5">Primary OEM details and SFI system categorization</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 p-10 bg-slate-50/80 rounded-[32px] border border-slate-200 backdrop-blur-md">
                            <Input 
                                label="Part Name" 
                                required 
                                icon={<Package className="h-4 w-4" />}
                                placeholder="e.g. Fuel Injection Valve" 
                                value={formData.name} 
                                onChange={e => setFormData({...formData, name: e.target.value})} 
                            />
                            <Input 
                                label="Part Number" 
                                required 
                                icon={<Activity className="h-4 w-4" />}
                                placeholder="Reference / Drawing No." 
                                value={formData.partNumber} 
                                onChange={e => setFormData({...formData, partNumber: e.target.value})} 
                            />
                            
                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-slate-800 mb-1.5 ml-1">SFI Target Code <span className="text-rose-500">*</span></label>
                                <div className="relative flex-1">
                                    <select
                                        className="w-full px-5 py-3.5 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all shadow-sm appearance-none cursor-pointer"
                                        required
                                        value={formData.sfi}
                                        onChange={(e) => {
                                            const nextSfi = e.target.value;
                                            const sfiMeta = SFI_SYSTEMS.find((x) => x.code === nextSfi);
                                            setFormData({
                                                ...formData,
                                                sfi: nextSfi,
                                                sfiDescription: sfiMeta?.name || '',
                                                criticality: sfiMeta?.defaultCriticality || formData.criticality
                                            });
                                        }}
                                    >
                                        <option value="">Select SFI System...</option>
                                        {SFI_SYSTEMS.map((s) => (
                                            <option key={s.code} value={s.code}>{s.code} - {s.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <ChevronDown className="h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-slate-800 mb-1.5 ml-1">Criticality Assessment <span className="text-rose-500">*</span></label>
                                <div className="relative">
                                    <Target className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-indigo-500 opacity-60" />
                                    <select className="w-full pl-14 pr-12 py-3.5 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all shadow-sm appearance-none cursor-pointer" required value={formData.criticality} onChange={e => setFormData({...formData, criticality: e.target.value})}>
                                        <option value="Critical">Critical (Class/ISM)</option>
                                        <option value="Essential">Essential</option>
                                        <option value="Routine">Routine</option>
                                    </select>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <ChevronDown className="h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Storage & Logistics */}
                    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 relative">
                        <div className="absolute -left-6 top-4 bottom-4 w-1 bg-amber-400 rounded-full opacity-60"></div>
                        <div className="flex items-center gap-5 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-200">
                                <Layers className="h-7 w-7" />
                            </div>
                            <div>
                                <h4 className="text-base font-black text-slate-900 tracking-tight">Stock & Storage</h4>
                                <p className="text-xs text-slate-400 font-bold tracking-tight mt-0.5">Inventory thresholds and vessel compartment management</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 p-10 bg-white rounded-[32px] border border-slate-200 shadow-md">
                            <Input label="On Board" type="number" required value={formData.onBoardQty} onChange={e => setFormData({...formData, onBoardQty: Number(e.target.value || 0)})} />
                            <Input label="Min Limit" type="number" required value={formData.minStock} onChange={e => setFormData({...formData, minStock: Number(e.target.value || 0)})} />
                            <Input label="Reorder Qty" type="number" value={formData.reorderQty} onChange={e => setFormData({...formData, reorderQty: Number(e.target.value || 0)})} />
                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-slate-800 mb-1.5 ml-1">Unit Type</label>
                                <div className="relative">
                                    <select className="w-full px-5 py-3.5 bg-slate-50/50 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all shadow-sm appearance-none cursor-pointer" value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}>
                                        <option value="Pcs">Pieces (Pcs)</option>
                                        <option value="Set">Set</option>
                                        <option value="Mtr">Meter (Mtr)</option>
                                        <option value="Kg">Kilograms (Kg)</option>
                                        <option value="Ltr">Liters (Ltr)</option>
                                    </select>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <ChevronDown className="h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mt-12">
                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-slate-800 mb-1.5 ml-1">Vessel Location Compartment</label>
                                <div className="relative">
                                    <Anchor className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 opacity-60" />
                                    <select className="w-full pl-14 pr-12 py-3.5 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 transition-all shadow-sm appearance-none cursor-pointer" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}>
                                        <option value="">Select storage location...</option>
                                        <option value="Engine Control Room">Engine Control Room</option>
                                        <option value="Main Engine Room">Main Engine Room</option>
                                        <option value="Purifier Room">Purifier Room</option>
                                        <option value="Generator Room">Generator Room</option>
                                        <option value="Boiler Room">Boiler Room</option>
                                        <option value="Steering Gear Room">Steering Gear Room</option>
                                        <option value="Aft Store">Aft Store</option>
                                        <option value="Forward Store">Forward Store</option>
                                        <option value="Deck Store">Deck Store</option>
                                        <option value="Paint Locker">Paint Locker</option>
                                        <option value="Chemical Store">Chemical Store</option>
                                        <option value="Electrical Workshop">Electrical Workshop</option>
                                        <option value="Mechanical Workshop">Mechanical Workshop</option>
                                        <option value="Bridge">Bridge</option>
                                        <option value="Radio Room">Radio Room</option>
                                        <option value="Hospital">Hospital</option>
                                    </select>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <ChevronDown className="h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                            <Input 
                                label="OEM Preferred Supplier" 
                                icon={<HardDrive className="h-4 w-4" />}
                                placeholder="e.g. Wartsila Services" 
                                value={formData.supplier} 
                                onChange={e => setFormData({...formData, supplier: e.target.value})} 
                            />
                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-slate-800 mb-1.5 ml-1">Vessel Type</label>
                                <div className="relative">
                                    <select
                                        className="w-full px-5 py-3.5 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 transition-all shadow-sm appearance-none cursor-pointer"
                                        value={formData.vesselType}
                                        onChange={(e) => setFormData({ ...formData, vesselType: e.target.value })}
                                    >
                                        {VESSEL_TYPES.map((v) => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <ChevronDown className="h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Financial & Meta */}
                    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 pb-6">
                        <div className="flex items-center gap-5 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                                <ShoppingCart className="h-7 w-7" />
                            </div>
                            <div>
                                <h4 className="text-base font-black text-slate-900 tracking-tight">Procurement & Meta</h4>
                                <p className="text-xs text-slate-400 font-bold tracking-tight mt-0.5">Budget tracking, lead times and technical notes</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 p-10 bg-slate-50/80 rounded-[32px] border border-slate-200 backdrop-blur-md">
                            <Input label="Unit Price (USD)" type="number" icon={<span className="text-emerald-600 font-black">$</span>} value={formData.unitPriceUSD} onChange={e => setFormData({...formData, unitPriceUSD: Number(e.target.value || 0)})} />
                            <Input label="Lead Time (Days)" type="number" icon={<Activity className="h-4 w-4" />} required value={formData.leadTimeDays} onChange={e => setFormData({...formData, leadTimeDays: Number(e.target.value || 0)})} />
                            <Input label="Lead Time Text" placeholder="e.g. 2-4 wks" value={formData.leadTimeDisplay} onChange={e => setFormData({...formData, leadTimeDisplay: e.target.value})} />
                            <Input label="Last Transaction Date" type="date" value={formData.lastOrderedDate} onChange={e => setFormData({...formData, lastOrderedDate: e.target.value})} />
                            
                            <div className="md:col-span-2 space-y-3">
                                <label className="block text-sm font-bold text-slate-800 mb-1.5 ml-1">Additional Technical Remarks</label>
                                <textarea className="w-full p-6 bg-white border border-slate-300 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-600 min-h-[160px] shadow-sm resize-none" placeholder="Enter technical drawing numbers, alternate vendor notes, etc..." value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})}></textarea>
                            </div>
                        </div>
                    </div>
                </form>
            </Modal>

            {/* Notify Shore Sidebar */}
            <div className={`fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${notifyAllModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setNotifyAllModalOpen(false)}></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-[380px] bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col ${notifyAllModalOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                {/* Header */}
                <div className="flex bg-slate-900 text-white items-center justify-between p-6">
                    <h3 className="text-lg font-black tracking-tight flex items-center gap-2"><Bell className="h-5 w-5 text-indigo-400"/> Shore Comms</h3>
                    <button onClick={() => setNotifyAllModalOpen(false)} className="p-2 text-slate-400 hover:text-white rounded-full transition-colors"><X className="h-5 w-5"/></button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200">
                    <button className={`flex-1 py-3 text-xs font-black tracking-widest uppercase transition-colors border-b-2 cursor-default ${npTab === 'alerts' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`} title="Tabs are view-only" onClick={(e) => e.preventDefault()}>
                        Alerts <span className="ml-1 px-1.5 py-0.5 rounded text-[9px] bg-rose-100 text-rose-600">{lowOrOutParts.length}</span>
                    </button>
                    <button className={`flex-1 py-3 text-xs font-black tracking-widest uppercase transition-colors border-b-2 cursor-default ${npTab === 'sent' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`} title="Tabs are view-only" onClick={(e) => e.preventDefault()}>Sent</button>
                    <button className={`flex-1 py-3 text-xs font-black tracking-widest uppercase transition-colors border-b-2 cursor-default ${npTab === 'orders' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`} title="Tabs are view-only" onClick={(e) => e.preventDefault()}>
                        Orders <span className="ml-1 px-1.5 py-0.5 rounded text-[9px] bg-indigo-100 text-indigo-600">{parts.filter(p=>p.pendingOrder).length}</span>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50 flex flex-col items-stretch">
                    {npTab === 'alerts' && (
                        <div className="flex flex-col flex-1 h-full w-full">
                            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 mb-6 flex gap-4">
                                <AlertTriangle className="h-8 w-8 text-amber-500 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-amber-900 text-sm">Automated Supply Manifest</h4>
                                    <p className="text-xs text-amber-800 mt-1 font-medium leading-relaxed">This will dispatch an urgent procurement request for <strong>{lowOrOutParts.length} parts</strong> currently out of stock or sitting below their minimum threshold limits to the shoreside superintendency.</p>
                                </div>
                            </div>
                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Distribution Matrix</label>
                                    <input className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 cursor-not-allowed" disabled value="Procurement Dept, Tech Supt" />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Urgency Override Notes</label>
                                    <textarea 
                                        className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 min-h-[100px] shadow-sm resize-none" 
                                        placeholder="Provide reason for immediate dispatch..."
                                        value={customShoreNote}
                                        onChange={(e) => setCustomShoreNote(e.target.value)}
                                    ></textarea>
                                </div>
                            </div>
                            <div className="mt-auto pt-6">
                                <button 
                                    disabled={!canModify || lowOrOutParts.length === 0}
                                    onClick={() => handleNotifyShore(lowOrOutParts) } 
                                    className={`w-full py-4 bg-amber-500 text-amber-950 font-black rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-transform hover:-translate-y-0.5 uppercase tracking-wider text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    <Bell className="h-4 w-4" /> Transmit to Office
                                </button>
                            </div>
                        </div>
                    )}
                    {npTab === 'sent' && (
                        <div className="space-y-4">
                             {sentNotifications.map(notification => (
                                <div key={notification._id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm relative group overflow-hidden">
                                     <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 rounded-full blur-2xl -mr-8 -mt-8 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="flex justify-between items-start mb-2 relative z-10">
                                        <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-widest border border-emerald-100">Transmitted</span>
                                        <span className="text-[10px] font-bold text-slate-400">{new Date(notification.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <h4 className="font-bold text-sm text-slate-900 leading-snug relative z-10">{notification.title}</h4>
                                    <p className="text-[11px] text-slate-500 mt-2 font-medium italic relative z-10 line-clamp-3">"{notification.message}"</p>
                                    <div className="mt-4 flex items-center justify-between relative z-10">
                                        <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{notification.metadata?.alerts?.length || 0} Components</span>
                                        <div className="flex -space-x-2">
                                            {[0,1,2].slice(0, notification.metadata?.alerts?.length).map((_, i) => (
                                                <div key={i} className="w-5 h-5 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[7px] font-black text-slate-500 uppercase">{notification.metadata?.alerts?.[i]?.name?.[0] || '?'}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {sentNotifications.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                                    <CheckCircle className="h-10 w-10 text-slate-200 mx-auto mb-4" />
                                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">No Transmissions</h4>
                                    <p className="text-[10px] font-bold text-slate-300 mt-1 uppercase">ISM Manifest History is empty</p>
                                </div>
                            )}
                        </div>
                    )}
                    {npTab === 'orders' && (
                        <div className="space-y-4">
                            {pendingOrdersList.map(part => (
                                <div key={part._id} className="p-5 bg-white rounded-[24px] border-l-4 border-l-indigo-600 border border-slate-100 shadow-sm group hover:shadow-md transition-all relative overflow-hidden">
                                     <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full blur-2xl -mr-12 -mt-12 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="flex justify-between items-start mb-3 relative z-10">
                                        <div>
                                            <h4 className="font-black text-sm text-slate-900 leading-tight">{part.name}</h4>
                                            <p className="text-[10px] text-slate-400 font-bold mt-0.5 font-mono">PO-TEMP-{part._id.slice(-6).toUpperCase()}</p>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-[9px] font-black bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full uppercase tracking-widest">In Procurement</span>
                                            <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase">ETA ~{part.leadTimeDays || 14}d</span>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4 relative z-10">
                                        <div className="flex justify-between text-[10px] font-bold">
                                            <span className="text-slate-400 uppercase">Req Qty</span>
                                            <span className="text-slate-900">{part.reorderQty || 5} {part.unit}</span>
                                        </div>
                                    </div>

                                    <button 
                                        disabled={!canModify}
                                        onClick={() => handleReceivePart(part._id, part.reorderQty || 1)}
                                        className="w-full py-3.5 bg-emerald-600 text-white text-[11px] font-black rounded-2xl hover:bg-emerald-700 transition-all uppercase tracking-widest disabled:opacity-50 shadow-lg shadow-emerald-600/20 active:scale-95 relative z-10 flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle className="h-4 w-4" /> Confirm Receipt
                                    </button>
                                </div>
                            ))}
                            {pendingOrdersList.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                                    <ShoppingCart className="h-10 w-10 text-slate-200 mx-auto mb-4" />
                                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">No Open Orders</h4>
                                    <p className="text-[10px] font-bold text-slate-300 mt-1 uppercase">Fleet Supply Chain is quiet</p>
                                </div>
                            )}
                        </div>
                    )}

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
        <MaintenanceLayout header={<></>}>
            {mainContent}
        </MaintenanceLayout>
    );
};

export default SpareParts;
