import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    Package,
    Plus,
    Search,
    AlertCircle,
    Edit,
    Trash2,
    ChevronRight,
    Info,
    LayoutGrid,
    List
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import '../vessel/DailyCrewList.css';

const SpareParts = () => {
    const { user, userType } = useAuth();
    const [spareParts, setSpareParts] = useState([]);
    const [equipmentList, setEquipmentList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedPart, setSelectedPart] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'

    const [formData, setFormData] = useState({
        name: '',
        partNumber: '',
        equipment: '',
        quantity: 0,
        minQuantity: 5,
        unit: 'pcs',
        location: '',
        supplier: '',
        description: ''
    });

    const vesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';

    useEffect(() => {
        if (vesselId) {
            loadSpareParts();
            loadEquipment();
        }
    }, [vesselId]);

    const loadSpareParts = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/spare-parts`);
            setSpareParts(response.data);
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.patch(`/maintenance/spare-parts/${selectedPart._id}`, formData);
                toast.success('Part updated successfully');
            } else {
                await api.post('/maintenance/spare-parts', { ...formData, vessel: vesselId });
                toast.success('Part added to inventory');
            }
            setShowModal(false);
            loadSpareParts();
        } catch (error) {
            toast.error('Failed to save part');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this part from inventory?')) {
            try {
                await api.delete(`/maintenance/spare-parts/${id}`);
                toast.success('Part removed');
                loadSpareParts();
            } catch (error) {
                toast.error('Failed to delete part');
            }
        }
    };

    const filteredParts = useMemo(() => {
        return spareParts.filter(part =>
            part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            part.partNumber.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [spareParts, searchQuery]);

    const columns = [
        {
            key: 'name',
            label: 'Part Name',
            sortable: true,
            render: (val, row) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <Package size={16} />
                    </div>
                    <span className="font-bold text-gray-900 uppercase italic">{val}</span>
                </div>
            )
        },
        { key: 'partNumber', label: 'Part Number', sortable: true },
        {
            key: 'equipment.name',
            label: 'Equipment',
            sortable: true,
            render: (val) => <span className="text-blue-600 font-bold">{val || 'General'}</span>
        },
        {
            key: 'quantity',
            label: 'Stock',
            sortable: true,
            render: (val, row) => (
                <div className="flex items-center gap-2">
                    <span className={`text-lg font-black italic ${val <= row.minQuantity ? 'text-red-600' : 'text-gray-900'}`}>
                        {val}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{row.unit}</span>
                    {val <= row.minQuantity && <AlertCircle size={14} className="text-red-500" />}
                </div>
            )
        },
        { key: 'location', label: 'Location', sortable: true },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: (_, row) => (
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                            e.stopPropagation();
                            setFormData({ ...row });
                            setSelectedPart(row);
                            setIsEditing(true);
                            setShowModal(true);
                        }}
                    >
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(row._id);
                        }}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            )
        }
    ];

    const mainContent = (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
            <div className="space-y-4 lg:col-span-3">
                <div className="rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/80">
                        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Inventory Health</h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        <div className="p-4 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500 uppercase">Total Items</span>
                            <span className="text-xl font-extrabold text-sky-600">{spareParts.length}</span>
                        </div>
                        <div className="p-4 flex items-center justify-between bg-rose-50/50">
                            <span className="text-xs font-semibold text-rose-600 uppercase">Low Stock</span>
                            <span className="text-xl font-extrabold text-rose-600">{spareParts.filter(p => p.quantity <= p.minQuantity).length}</span>
                        </div>
                        <div className="p-4 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500 uppercase">Out of Stock</span>
                            <span className="text-xl font-extrabold text-slate-800">{spareParts.filter(p => p.quantity === 0).length}</span>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] p-5">
                    <div className="flex gap-3 mb-3">
                        <div className="p-2 bg-sky-600 rounded-lg"><Info size={16} /></div>
                        <h4 className="font-bold uppercase text-xs tracking-wide text-slate-300">Store Policy</h4>
                    </div>
                    <p className="text-xs font-medium text-slate-400 leading-relaxed">
                        All critical spares must be replenished immediately when stock reaches minimum level. Refer to PMS schedule for major overhaul spare requirements.
                    </p>
                </div>
            </div>

            <div className="lg:col-span-9 min-w-0">
                <div className="rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden min-w-0">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex flex-col md:flex-row gap-4 items-center justify-between">
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search by name or number..."
                                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm"><Search className="h-4 w-4 mr-1.5" /> Filters</Button>
                            <div className="h-8 border-l border-slate-200 mx-2" />
                            <div className="flex bg-white border border-slate-200 rounded-lg p-0.5">
                                <button type="button" onClick={() => setViewMode('table')} className={`p-1.5 rounded-md ${viewMode === 'table' ? 'bg-slate-100 text-sky-600 shadow-inner' : 'text-slate-400'}`}><List size={16} /></button>
                                <button type="button" onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-slate-100 text-sky-600 shadow-inner' : 'text-slate-400'}`}><LayoutGrid size={16} /></button>
                            </div>
                        </div>
                    </div>

                    {viewMode === 'table' ? (
                        <div className="overflow-x-auto min-w-0 spare-parts-table-wrap">
                            <Table columns={columns} data={filteredParts} loading={loading} emptyMessage="No spare parts found in inventory." variant={userType === 'vessel' ? 'vessel' : 'default'} className="spare-parts-inventory-table" />
                        </div>
                    ) : (
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white">
                            {filteredParts.map(part => (
                                <div key={part._id} className="p-4 border border-slate-100 rounded-2xl hover:border-sky-200 transition-all flex justify-between items-center group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                                            <Package size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">{part.name}</h4>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-medium text-slate-400">{part.partNumber}</span>
                                                <Badge variant={part.quantity <= part.minQuantity ? 'danger' : 'success'} size="sm">{part.quantity} {part.unit}</Badge>
                                            </div>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm"><ChevronRight className="h-4 w-4" /></Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    const modalBlock = (
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title={isEditing ? 'Update Spare Part' : 'Add New Spare Part'}
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Part Name"
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Part/Serial Number"
                                value={formData.partNumber}
                                onChange={e => setFormData({ ...formData, partNumber: e.target.value })}
                            />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Equipment Link</label>
                                <select
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                    value={formData.equipment}
                                    onChange={e => setFormData({ ...formData, equipment: e.target.value })}
                                >
                                    <option value="">Select Equipment</option>
                                    {equipmentList.map(e => <option key={e._id} value={e._id}>{e.name}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <Input
                                label="Quantity On Hand"
                                type="number"
                                required
                                value={formData.quantity}
                                onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                            />
                            <Input
                                label="Minimum Level"
                                type="number"
                                required
                                value={formData.minQuantity}
                                onChange={e => setFormData({ ...formData, minQuantity: parseInt(e.target.value) })}
                            />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                                <select
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                    value={formData.unit}
                                    onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                >
                                    <option>pcs</option>
                                    <option>set</option>
                                    <option>mtr</option>
                                    <option>ltr</option>
                                    <option>kg</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Storage Location"
                                placeholder="e.g. ER Store"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            />
                            <Input
                                label="Supplier"
                                placeholder="e.g. MAN Energy"
                                value={formData.supplier}
                                onChange={e => setFormData({ ...formData, supplier: e.target.value })}
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">{isEditing ? 'Save Changes' : 'Register Part'}</Button>
                        </div>
                    </form>
                </Modal>
    );

    if (userType === 'vessel') {
        return (
            <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 bg-slate-50/50 min-h-screen">
                <div className="premium-vessel-header">
                    <div>
                        <h1 className="text-2xl font-extrabold text-white tracking-tight">SPARE PARTS INVENTORY</h1>
                        <p className="text-sm text-slate-300 font-medium mt-0.5">Fleet machinery spares</p>
                    </div>
                    <Button variant="primary" onClick={() => { setFormData({ name: '', partNumber: '', equipment: '', quantity: 0, minQuantity: 5, unit: 'pcs', location: '', supplier: '', description: '' }); setIsEditing(false); setShowModal(true); }}>
                        <Plus className="h-4 w-4 mr-2" /> Add Spare Part
                    </Button>
                </div>
                <div className="mt-4 sm:mt-6">{mainContent}</div>
                {modalBlock}
            </div>
        );
    }

    return (
        <MaintenanceLayout header={<div className="flex items-center py-3"><Package className="h-8 w-8 mr-3 text-blue-600" /><h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">Spare Parts Inventory</h1></div>}>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Fleet Machinery Spares</p>
                    <Button variant="primary" onClick={() => { setFormData({ name: '', partNumber: '', equipment: '', quantity: 0, minQuantity: 5, unit: 'pcs', location: '', supplier: '', description: '' }); setIsEditing(false); setShowModal(true); }}><Plus className="h-4 w-4 mr-2" /> Add Spare Part</Button>
                </div>
                {mainContent}
                {modalBlock}
            </div>
        </MaintenanceLayout>
    );
};

export default SpareParts;
