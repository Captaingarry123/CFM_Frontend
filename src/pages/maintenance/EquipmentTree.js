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
import { Card, Button, Input, Loading, Modal, Badge, Table } from '../../components/common';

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

const findNodeInTree = (nodes, id) => {
    if (!nodes || id == null) return null;
    const idStr = String(id);
    for (const node of nodes) {
        if (String(node._id) === idStr) return node;
        const found = findNodeInTree(node.children, id);
        if (found) return found;
    }
    return null;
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
    const { user } = useAuth();
    const navigate = useNavigate();
    const { setSidebarOpen } = useSidebar();
    const [treeData, setTreeData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showCreateParentModal, setShowCreateParentModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentNode, setCurrentNode] = useState(null);
    const [parentFormData, setParentFormData] = useState({
        name: '',
        manufacturer: '',
        model: '',
        serialNumber: '',
        installationDate: '',
        serviceIntervalType: 'Days',
        serviceIntervalValue: 90,
        lastServiceDate: '',
        lastServiceHours: 0,
        notes: ''
    });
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
            const data = response.data || [];
            setTreeData(data);
            return data;
        } catch (error) {
            console.error('Error loading equipment tree:', error);
            toast.error('Failed to load equipment tree');
            return [];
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

    const handleOpenCreateParent = () => {
        setParentFormData({
            name: '',
            manufacturer: '',
            model: '',
            serialNumber: '',
            installationDate: '',
            serviceIntervalType: 'Days',
            serviceIntervalValue: 90,
            lastServiceDate: '',
            lastServiceHours: 0,
            notes: ''
        });
        setShowCreateParentModal(true);
    };

    const handleCreateParentSubmit = async (e) => {
        e.preventDefault();
        const vesselIdStr = (typeof vesselId === 'object' && vesselId && (vesselId.id || vesselId._id)) ? (vesselId.id || vesselId._id) : (vesselId || '');
        if (!vesselIdStr || !currentNode) {
            toast.error('Vessel or selected equipment not found.');
            return;
        }
        try {
            const payload = {
                vessel: vesselIdStr,
                name: parentFormData.name,
                manufacturer: parentFormData.manufacturer,
                model: parentFormData.model,
                serialNumber: parentFormData.serialNumber,
                installationDate: parentFormData.installationDate,
                serviceIntervalType: parentFormData.serviceIntervalType || 'Days',
                serviceIntervalValue: parentFormData.serviceIntervalValue ?? 90,
                lastServiceDate: parentFormData.lastServiceDate || undefined,
                lastServiceHours: parentFormData.lastServiceHours || undefined,
                notes: parentFormData.notes || '',
                parentEquipment: null
            };
            const { data: newParent } = await api.post('/maintenance/equipment', payload);
            await api.patch(`/maintenance/equipment/${currentNode._id}`, { parentEquipment: newParent._id });
            toast.success('Parent created and linked');
            setShowCreateParentModal(false);
            const currentId = currentNode._id;
            const updatedTree = await loadTree();
            const updatedNode = findNodeInTree(updatedTree, currentId);
            if (updatedNode) setCurrentNode(updatedNode);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create parent');
        }
    };

    const parentNode = useMemo(() => {
        if (!currentNode || !currentNode.parentEquipment) return null;
        return findNodeInTree(treeData, currentNode.parentEquipment);
    }, [treeData, currentNode]);
    const childNodes = useMemo(() => (currentNode && currentNode.children) || [], [currentNode]);
    const parentChildTableRows = useMemo(() => {
        const rows = [];
        if (parentNode) {
            rows.push({
                type: 'Parent',
                name: parentNode.name,
                model: parentNode.model || '—',
                serialNumber: parentNode.serialNumber || '—',
                installationDate: parentNode.installationDate ? new Date(parentNode.installationDate).toLocaleDateString() : '—'
            });
        }
        childNodes.forEach(c => {
            rows.push({
                type: 'Child',
                name: c.name,
                model: c.model || '—',
                serialNumber: c.serialNumber || '—',
                installationDate: c.installationDate ? new Date(c.installationDate).toLocaleDateString() : '—'
            });
        });
        return rows;
    }, [parentNode, childNodes]);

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
                {/* Secondary Header / Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Manage Vessel Machinery & Systems</p>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="outline"
                            size="md"
                            onClick={async () => {
                                const data = await loadTree();
                                if (currentNode?._id && data?.length) {
                                    const updated = findNodeInTree(data, currentNode._id);
                                    if (updated) setCurrentNode(updated);
                                }
                            }}
                            loading={loading}
                            title="Refresh"
                        >
                            <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="primary"
                            icon={Plus}
                            onClick={handleCreate}
                        >
                            Add Equipment
                        </Button>
                    </div>
                </div>

                {/* Main Layout - Split Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Panel - Tree View (5 Cols) */}
                    <div className="lg:col-span-5">
                        <Card noPadding className="min-h-[600px] flex flex-col">
                            <div className="p-4 border-b bg-gray-50/50 flex items-center justify-between">
                                <h2 className="text-lg font-black text-gray-900 uppercase italic">Vessel Systems</h2>
                                <div className="relative w-48">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Filter..."
                                        className="w-full pl-10 pr-4 py-2 bg-white border rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all"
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
                        </Card>
                    </div>

                    {/* Right Panel - Detail View (7 Cols) */}
                    <div className="lg:col-span-7">
                        {currentNode ? (
                            <Card noPadding className="h-full overflow-hidden flex flex-col">
                                <div className="p-6 border-b bg-gray-50/50 flex justify-between items-start">
                                    <div>
                                        <h2 className="text-2xl font-black text-gray-900 uppercase italic leading-none">{currentNode.name}</h2>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">
                                            SN: {currentNode.serialNumber} | MFR: {currentNode.manufacturer}
                                        </p>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        <Button variant="outline" size="sm" icon={Edit} onClick={() => handleEdit(currentNode)}>Edit</Button>
                                        <Button variant="outline" size="sm" onClick={() => handleAddChild(currentNode)}>Create Child</Button>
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
                            </Card>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                <Info className="h-16 w-16 text-gray-300 mb-4" />
                                <h3 className="text-xl font-black text-gray-400 uppercase italic">Select Equipment</h3>
                                <p className="text-sm font-bold text-gray-300 uppercase tracking-widest mt-2">Pick an item from the tree to view details</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Full-width separate section: Parent & Child Components table */}
                <Card noPadding className="mt-6">
                    <div className="p-4 border-b bg-gray-50/50">
                        <h2 className="text-lg font-black text-gray-900 uppercase italic">Parent & Child Components</h2>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">
                            {currentNode ? `For: ${currentNode.name}` : 'Select an equipment from the tree to view its parent and child components.'}
                        </p>
                    </div>
                    <div className="p-0 overflow-x-auto">
                        <Table
                            columns={[
                                { key: 'type', label: 'Type', render: (val) => <Badge variant={val === 'Parent' ? 'info' : 'default'} size="sm">{val}</Badge> },
                                { key: 'name', label: 'Name' },
                                { key: 'model', label: 'Model' },
                                { key: 'serialNumber', label: 'Serial' },
                                { key: 'installationDate', label: 'Installation Date' }
                            ]}
                            data={parentChildTableRows}
                            emptyMessage={currentNode ? 'No parent or child components.' : 'Select equipment to view parent & child components.'}
                        />
                    </div>
                </Card>

                {/* Modal */}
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

                {/* Create Parent Modal — same form as Add Equipment */}
                <Modal
                    isOpen={showCreateParentModal}
                    onClose={() => setShowCreateParentModal(false)}
                    title="Create Parent Component"
                    size="lg"
                >
                    <form onSubmit={handleCreateParentSubmit} className="space-y-6">
                        <Input
                            label="Equipment Name"
                            required
                            value={parentFormData.name}
                            onChange={(e) => setParentFormData({ ...parentFormData, name: e.target.value })}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Manufacturer"
                                required
                                value={parentFormData.manufacturer}
                                onChange={(e) => setParentFormData({ ...parentFormData, manufacturer: e.target.value })}
                            />
                            <Input
                                label="Model"
                                required
                                value={parentFormData.model}
                                onChange={(e) => setParentFormData({ ...parentFormData, model: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Serial Number"
                                required
                                value={parentFormData.serialNumber}
                                onChange={(e) => setParentFormData({ ...parentFormData, serialNumber: e.target.value })}
                            />
                            <Input
                                label="Installation Date"
                                type="date"
                                required
                                value={parentFormData.installationDate}
                                onChange={(e) => setParentFormData({ ...parentFormData, installationDate: e.target.value })}
                            />
                        </div>
                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 space-y-4">
                            <h4 className="font-black text-blue-800 uppercase italic text-xs">Service Interval Configuration</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Interval Type</label>
                                    <select
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                        value={parentFormData.serviceIntervalType}
                                        onChange={(e) => setParentFormData({ ...parentFormData, serviceIntervalType: e.target.value })}
                                    >
                                        <option value="Days">Days</option>
                                        <option value="Hours">Hours</option>
                                    </select>
                                </div>
                                <Input
                                    label={`Interval (${parentFormData.serviceIntervalType})`}
                                    type="number"
                                    required
                                    value={parentFormData.serviceIntervalValue}
                                    onChange={(e) => setParentFormData({ ...parentFormData, serviceIntervalValue: parseInt(e.target.value) || 0 })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Last Service Date"
                                type="date"
                                value={parentFormData.lastServiceDate}
                                onChange={(e) => setParentFormData({ ...parentFormData, lastServiceDate: e.target.value })}
                            />
                            {parentFormData.serviceIntervalType === 'Hours' && (
                                <Input
                                    label="Last Service Hours"
                                    type="number"
                                    value={parentFormData.lastServiceHours}
                                    onChange={(e) => setParentFormData({ ...parentFormData, lastServiceHours: parseInt(e.target.value) || 0 })}
                                />
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Technical Notes</label>
                            <textarea
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium min-h-[80px]"
                                value={parentFormData.notes}
                                onChange={(e) => setParentFormData({ ...parentFormData, notes: e.target.value })}
                                placeholder="Add any specific requirements..."
                            />
                        </div>
                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" type="button" onClick={() => setShowCreateParentModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">Create Parent & Link</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MaintenanceLayout>
    );
};

export default EquipmentTree;
