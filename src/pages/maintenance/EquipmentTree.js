import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    GanttChartSquare as GanttChart,
    Plus,
    ChevronRight,
    ChevronDown,
    Trash2,
    Edit,
    AlertCircle,
    Search,
    RefreshCw,
    Info,
    Download
} from 'lucide-react';
import { Card, Button, Input, Loading, Modal, Badge } from '../../components/common';
import '../vessel/DailyCrewList.css';

const EquipmentNode = ({ node, level, onAddChild, onEdit, onDelete, onSelect, selectedId }) => {
    const isSelected = selectedId === node._id;
    const [isOpen, setIsOpen] = useState(level < 1); // Expand first level by default
    const hasChildren = node.children && node.children.length > 0;

    return (
        <div className="select-none">
            <div
                role="button"
                tabIndex={0}
                onClick={(e) => { if (!e.target.closest('button')) onSelect?.(node); }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(node); } }}
                className={`flex items-center py-2 px-3 rounded-xl hover:bg-gray-100 transition-all group cursor-pointer ${level === 0 ? 'bg-gray-50/50 mb-1' : ''} ${isSelected ? 'ring-2 ring-blue-500 ring-inset bg-blue-50/80' : ''}`}
                style={{ marginLeft: `${level * 24}px` }}
            >
                <div
                    onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                    className={`w-6 h-6 flex items-center justify-center cursor-pointer rounded-full hover:bg-gray-200 transition-colors ${!hasChildren ? 'invisible' : ''}`}
                >
                    {isOpen ? <ChevronDown className="h-4 w-4 text-gray-400" /> : <ChevronRight className="h-4 w-4 text-gray-400" />}
                </div>

                <div className="flex-1 flex items-center min-w-0">
                    <span className={`font-black uppercase italic truncate ${level === 0 ? 'text-gray-900 text-sm' : 'text-gray-700 text-xs'}`}>
                        {node.name}
                    </span>
                    {node.equipmentTag && (
                        <Badge variant="default" size="sm" className="ml-2 font-black tracking-tighter uppercase">
                            {node.equipmentTag}
                        </Badge>
                    )}
                    {node.critical && (
                        <AlertCircle className="ml-2 h-4 w-4 text-red-500 animate-pulse" title="Critical Equipment" />
                    )}
                </div>

                <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Plus}
                        className="text-blue-600"
                        onClick={() => onAddChild(node)}
                    />
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Edit}
                        onClick={() => onEdit(node)}
                    />
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        className="text-red-500 hover:text-red-700"
                        onClick={() => onDelete(node)}
                    />
                </div>
            </div>

            {isOpen && hasChildren && (
                <div className="mt-1">
                    {node.children.map(child => (
                        <EquipmentNode
                            key={child._id}
                            node={child}
                            level={level + 1}
                            onAddChild={onAddChild}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onSelect={onSelect}
                            selectedId={selectedId}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const filterTreeByQuery = (nodes, q) => {
    if (!q || !q.trim()) return nodes;
    const lower = q.trim().toLowerCase();
    return nodes
        .map((node) => {
            const match = node.name?.toLowerCase().includes(lower) || (node.equipmentTag && String(node.equipmentTag).toLowerCase().includes(lower));
            const filteredChildren = node.children?.length ? filterTreeByQuery(node.children, lower) : [];
            const childMatch = filteredChildren.length > 0;
            if (match || childMatch) {
                return { ...node, children: childMatch ? filteredChildren : (match ? node.children : []) };
            }
            return null;
        })
        .filter(Boolean);
};

const EquipmentTree = () => {
    const { user, userType } = useAuth();
    const navigate = useNavigate();
    const { setSidebarOpen } = useSidebar();
    const [treeData, setTreeData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentNode, setCurrentNode] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        parentEquipment: null,
        manufacturer: '',
        model: '',
        serialNumber: '',
        installationDate: '',
        serviceIntervalType: 'Days',
        serviceIntervalValue: 0,
        lastServiceDate: '',
        lastServiceHours: 0,
        spareParts: [],
        notes: ''
    });

    // Normalize to string ID: backend expects ObjectId string, not full vessel object (e.g. { id, name })
    const vesselRaw = user?.vessel;
    const vesselId = !vesselRaw ? '' : (typeof vesselRaw === 'object' ? (vesselRaw._id || vesselRaw.id || '') : String(vesselRaw));

    useEffect(() => {
        if (vesselId) {
            loadTree();
        }
    }, [vesselId]);

    const loadTree = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/equipment-tree`);
            setTreeData(response.data || []);
        } catch (error) {
            console.error('Error loading equipment tree:', error);
            toast.error('Failed to load equipment tree');
        } finally {
            setLoading(false);
        }
    };

    const filteredTree = useMemo(() => filterTreeByQuery(treeData, searchQuery), [treeData, searchQuery]);

    const handleCreate = () => {
        setFormData({
            name: '',
            equipmentTag: '',
            parentEquipment: null,
            category: 'Machinery',
            critical: false,
            manufacturer: '',
            model: '',
            serialNumber: '',
            description: '',
            installationDate: '',
            serviceIntervalType: 'Days',
            serviceIntervalValue: 90,
            lastServiceDate: '',
            lastServiceHours: 0,
            spareParts: [],
            notes: ''
        });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleAddChild = (parent) => {
        setFormData({
            name: '',
            equipmentTag: '',
            parentEquipment: parent._id,
            category: parent.category,
            critical: false,
            manufacturer: '',
            model: '',
            serialNumber: '',
            description: '',
            installationDate: '',
            serviceIntervalType: 'Days',
            serviceIntervalValue: 90,
            lastServiceDate: '',
            lastServiceHours: 0,
            spareParts: [],
            notes: ''
        });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleEdit = (node) => {
        setFormData({
            name: node.name,
            equipmentTag: node.equipmentTag || '',
            parentEquipment: node.parentEquipment,
            category: node.category,
            critical: node.critical || false,
            manufacturer: node.manufacturer || '',
            model: node.model || '',
            serialNumber: node.serialNumber || '',
            description: node.description || ''
        });
        setCurrentNode(node);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDelete = async (node) => {
        if (window.confirm(`Are you sure you want to delete ${node.name}? This will also delete all sub-equipment.`)) {
            try {
                await api.delete(`/maintenance/equipment/${node._id}`);
                toast.success('Equipment deleted');
                loadTree();
            } catch (error) {
                toast.error('Failed to delete equipment');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vesselIdStr = (typeof vesselId === 'object' && vesselId && (vesselId.id || vesselId._id)) ? (vesselId.id || vesselId._id) : (vesselId || '');
        if (!vesselIdStr) {
            toast.error('Vessel not found. Please log in again.');
            return;
        }
        const payload = {
            ...formData,
            vessel: vesselIdStr,
            serviceIntervalType: formData.serviceIntervalType || 'Days',
            serviceIntervalValue: formData.serviceIntervalValue ?? 90
        };
        try {
            if (isEditing) {
                await api.patch(`/maintenance/equipment/${currentNode._id}`, payload);
                toast.success('Equipment updated');
            } else {
                await api.post('/maintenance/equipment', payload);
                toast.success('Equipment added');
            }
            setShowModal(false);
            loadTree();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save equipment');
        }
    };

    const mainContent = (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Panel - Tree View (5 Cols) */}
            <div className="lg:col-span-5">
                <div className="min-h-[600px] flex flex-col rounded-3xl overflow-hidden border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Vessel Systems</h2>
                            <div className="relative w-44">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Filter..."
                                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="p-4 overflow-y-auto max-h-[700px]">
                                {loading && treeData.length === 0 ? (
                                    <div className="h-full flex items-center justify-center p-20"><Loading /></div>
                                ) : treeData.length === 0 ? (
                                    <div className="text-center py-20">
                                        <GanttChart className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No equipment found</p>
                                    </div>
                                ) : (
                                    <div className="space-y-1">
                                        {filteredTree.map(node => (
                                            <EquipmentNode
                                                key={node._id}
                                                node={node}
                                                level={0}
                                                onAddChild={handleAddChild}
                                                onEdit={(n) => {
                                                    setCurrentNode(n);
                                                    setIsEditing(true);
                                                    setFormData({
                                                        name: n.name,
                                                        parentEquipment: n.parentEquipment,
                                                        manufacturer: n.manufacturer || '',
                                                        model: n.model || '',
                                                        serialNumber: n.serialNumber || '',
                                                        installationDate: n.installationDate ? (typeof n.installationDate === 'string' ? n.installationDate.split('T')[0] : '') : '',
                                                        serviceIntervalType: n.serviceIntervalType || 'Days',
                                                        serviceIntervalValue: n.serviceIntervalValue || 0,
                                                        lastServiceDate: n.lastServiceDate ? (typeof n.lastServiceDate === 'string' ? n.lastServiceDate.split('T')[0] : '') : '',
                                                        lastServiceHours: n.lastServiceHours || 0,
                                                        spareParts: n.spareParts || [],
                                                        notes: n.notes || ''
                                                    });
                                                }}
                                                onDelete={handleDelete}
                                                onSelect={setCurrentNode}
                                                selectedId={currentNode?._id}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                </div>
            </div>

            {/* Right Panel - Detail View (7 Cols) */}
            <div className="lg:col-span-7">
                {currentNode ? (
                    <div className="h-full overflow-hidden flex flex-col rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                                <div className="p-6 border-b bg-gray-50/50 flex justify-between items-start">
                                    <div>
                                        <h2 className="text-2xl font-black text-gray-900 uppercase italic leading-none">{currentNode.name}</h2>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">
                                            SN: {currentNode.serialNumber} | MFR: {currentNode.manufacturer}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" icon={Edit} onClick={() => handleEdit(currentNode)}>Edit</Button>
                                        <Button variant="primary" size="sm" icon={Plus} onClick={() => navigate('/vessel/moms/work-orders', { state: { createFromEquipmentId: currentNode._id } })}>Create Work Order</Button>
                                    </div>
                                </div>

                                <div className="p-6 space-y-8 overflow-y-auto">
                                    {/* Status Tags */}
                                    <div className="flex gap-4">
                                        <div className="flex-1 p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                            <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Service Status</p>
                                            <Badge variant="success" size="lg" className="font-black italic uppercase">Good</Badge>
                                        </div>
                                        <div className="flex-1 p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                            <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Last Service</p>
                                            <p className="font-black italic uppercase text-lg">
                                                {currentNode.lastServiceDate ? new Date(currentNode.lastServiceDate).toLocaleDateString() : 'N/A'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Technical Details */}
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Model / Serial</label>
                                            <p className="font-bold text-gray-900">{currentNode.model} / {currentNode.serialNumber}</p>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Installation Date</label>
                                            <p className="font-bold text-gray-900">
                                                {currentNode.installationDate ? new Date(currentNode.installationDate).toLocaleDateString() : 'N/A'}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Service Interval</label>
                                            <p className="font-bold text-gray-900">{currentNode.serviceIntervalValue} {currentNode.serviceIntervalType}</p>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Parent Component</label>
                                            <p className="font-bold text-gray-900">{currentNode.parentName || 'None'}</p>
                                        </div>
                                    </div>

                                    {/* Manuals & Spares */}
                                    <div className="space-y-4">
                                        <h3 className="font-black uppercase italic text-sm border-l-4 border-blue-600 pl-3">Resources & Inventory</h3>
                                        <div className="flex gap-3">
                                            <Button variant="outline" size="sm" icon={Download}>View Manuals</Button>
                                            <Button variant="outline" size="sm" icon={Info}>Service History</Button>
                                        </div>
                                    </div>

                                    {/* Notes */}
                                    {currentNode.notes && (
                                        <div className="space-y-2">
                                            <h3 className="font-black uppercase italic text-sm border-l-4 border-blue-600 pl-3">Technical Notes</h3>
                                            <p className="text-sm text-gray-600 font-medium leading-relaxed bg-gray-50 p-4 rounded-xl italic">
                                                "{currentNode.notes}"
                                            </p>
                                        </div>
                                    )}
                                </div>
                    </div>
                ) : (
                    <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] p-12">
                        <div className="rounded-full bg-slate-100 p-6 mb-6">
                            <Info className="h-14 w-14 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-600 uppercase tracking-wide">Select Equipment</h3>
                        <p className="text-sm text-slate-500 mt-2 max-w-xs">Pick an item from the tree to view details</p>
                    </div>
                )}
            </div>
        </div>
    );

    if (userType === 'vessel') {
        return (
            <div className="daily-crew-list-container p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/50">
                <div className="max-w-[1200px] mx-auto space-y-8">
                    <div className="premium-vessel-header mb-8">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                            <div className="header-title-section">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                                        <GanttChart className="h-7 w-7 text-sky-400" />
                                    </div>
                                    <h1 className="text-white">EQUIPMENT TREE</h1>
                                </div>
                                <p className="text-slate-400 font-medium">Manage vessel machinery & systems</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={loadTree}
                                    disabled={loading}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-500/60 text-slate-200 text-sm font-semibold hover:bg-white/10 transition-colors disabled:opacity-60"
                                >
                                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                                    Refresh
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCreate}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600 shadow-lg transition-colors"
                                >
                                    <Plus className="h-4 w-4" /> Add Equipment
                                </button>
                            </div>
                        </div>
                    </div>
                    {mainContent}
                </div>
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title={isEditing ? 'Update Equipment Details' : 'Register New Equipment'}
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Equipment Name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Manufacturer"
                                required
                                value={formData.manufacturer}
                                onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                            />
                            <Input
                                label="Model"
                                required
                                value={formData.model}
                                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Serial Number"
                                required
                                value={formData.serialNumber}
                                onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                            />
                            <Input
                                label="Installation Date"
                                type="date"
                                required
                                value={formData.installationDate}
                                onChange={(e) => setFormData({ ...formData, installationDate: e.target.value })}
                            />
                        </div>

                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 space-y-4">
                            <h4 className="font-black text-blue-800 uppercase italic text-xs">Service Interval Configuration</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Interval Type</label>
                                    <select
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                        value={formData.serviceIntervalType}
                                        onChange={(e) => setFormData({ ...formData, serviceIntervalType: e.target.value })}
                                    >
                                        <option value="Days">Days</option>
                                        <option value="Hours">Hours</option>
                                    </select>
                                </div>
                                <Input
                                    label={`Interval (${formData.serviceIntervalType})`}
                                    type="number"
                                    required
                                    value={formData.serviceIntervalValue}
                                    onChange={(e) => setFormData({ ...formData, serviceIntervalValue: parseInt(e.target.value) })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Last Service Date"
                                type="date"
                                value={formData.lastServiceDate}
                                onChange={(e) => setFormData({ ...formData, lastServiceDate: e.target.value })}
                            />
                            {formData.serviceIntervalType === 'Hours' && (
                                <Input
                                    label="Last Service Hours"
                                    type="number"
                                    value={formData.lastServiceHours}
                                    onChange={(e) => setFormData({ ...formData, lastServiceHours: parseInt(e.target.value) })}
                                />
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Technical Notes</label>
                            <textarea
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium min-h-[80px]"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                placeholder="Add any specific requirements..."
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">{isEditing ? 'Save Changes' : 'Register Unit'}</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        );
    }

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <GanttChart className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Equipment Tree
                    </h1>
                </div>
            }
        >
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Manage Vessel Machinery & Systems</p>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="md" icon={RefreshCw} onClick={loadTree} loading={loading} />
                        <Button variant="primary" icon={Plus} onClick={handleCreate}>Add Equipment</Button>
                    </div>
                </div>
                {mainContent}
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title={isEditing ? 'Update Equipment Details' : 'Register New Equipment'}
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input label="Equipment Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Manufacturer" required value={formData.manufacturer} onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })} />
                            <Input label="Model" required value={formData.model} onChange={(e) => setFormData({ ...formData, model: e.target.value })} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Serial Number" required value={formData.serialNumber} onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })} />
                            <Input label="Installation Date" type="date" required value={formData.installationDate} onChange={(e) => setFormData({ ...formData, installationDate: e.target.value })} />
                        </div>
                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 space-y-4">
                            <h4 className="font-black text-blue-800 uppercase italic text-xs">Service Interval Configuration</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Interval Type</label>
                                    <select className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium" value={formData.serviceIntervalType} onChange={(e) => setFormData({ ...formData, serviceIntervalType: e.target.value })}>
                                        <option value="Days">Days</option>
                                        <option value="Hours">Hours</option>
                                    </select>
                                </div>
                                <Input label={`Interval (${formData.serviceIntervalType})`} type="number" required value={formData.serviceIntervalValue} onChange={(e) => setFormData({ ...formData, serviceIntervalValue: parseInt(e.target.value) })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Last Service Date" type="date" value={formData.lastServiceDate} onChange={(e) => setFormData({ ...formData, lastServiceDate: e.target.value })} />
                            {formData.serviceIntervalType === 'Hours' && <Input label="Last Service Hours" type="number" value={formData.lastServiceHours} onChange={(e) => setFormData({ ...formData, lastServiceHours: parseInt(e.target.value) })} />}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Technical Notes</label>
                            <textarea className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium min-h-[80px]" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} placeholder="Add any specific requirements..." />
                        </div>
                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">{isEditing ? 'Save Changes' : 'Register Unit'}</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MaintenanceLayout>
    );
};

export default EquipmentTree;
