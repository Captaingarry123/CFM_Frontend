import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    Package,
    Plus,
    Search,
    AlertCircle,
    Edit,
    Trash2,
    Filter,
    ChevronRight,
    Info,
    LayoutGrid,
    List
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';

const SpareParts = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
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
                        icon={Edit}
                        onClick={(e) => {
                            e.stopPropagation();
                            setFormData({ ...row });
                            setSelectedPart(row);
                            setIsEditing(true);
                            setShowModal(true);
                        }}
                    />
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        className="text-red-500 hover:text-red-700"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(row._id);
                        }}
                    />
                </div>
            )
        }
    ];

    if (loading && spareParts.length === 0) return <div className="p-20"><Loading /></div>;

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Package className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Spare Parts Inventory
                    </h1>
                </div>
            }
        >
            <div className="space-y-8">
                {/* Secondary Header / Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Fleet Machinery Spares</p>
                    <Button
                        variant="primary"
                        icon={Plus}
                        onClick={() => {
                            setFormData({ name: '', partNumber: '', equipment: '', quantity: 0, minQuantity: 5, unit: 'pcs', location: '', supplier: '', description: '' });
                            setIsEditing(false);
                            setShowModal(true);
                        }}
                    >
                        Add Spare Part
                    </Button>
                </div>

                {/* Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Stats & Info */}
                    <div className="space-y-6">
                        <Card title="Inventory Health" noPadding>
                            <div className="divide-y">
                                <div className="p-4 flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-500 uppercase italic">Total Items</span>
                                    <span className="text-xl font-black text-blue-600 italic">{spareParts.length}</span>
                                </div>
                                <div className="p-4 flex items-center justify-between bg-red-50/30">
                                    <span className="text-xs font-bold text-red-600 uppercase italic">Low Stock</span>
                                    <span className="text-xl font-black text-red-600 italic">
                                        {spareParts.filter(p => p.quantity <= p.minQuantity).length}
                                    </span>
                                </div>
                                <div className="p-4 flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-500 uppercase italic">Out of Stock</span>
                                    <span className="text-xl font-black text-gray-900 italic">
                                        {spareParts.filter(p => p.quantity === 0).length}
                                    </span>
                                </div>
                            </div>
                        </Card>

                        <Card className="bg-gray-900 text-white border-none shadow-xl">
                            <div className="flex gap-3 mb-4">
                                <div className="p-2 bg-blue-600 rounded-lg">
                                    <Info size={16} />
                                </div>
                                <h4 className="font-black uppercase italic text-xs tracking-widest">Store Policy</h4>
                            </div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase leading-relaxed tracking-tighter">
                                All critical spares must be replenished immediately when stock reaches minimum level.
                                Refer to PMS schedule for major overhaul spare requirements.
                            </p>
                        </Card>
                    </div>

                    {/* List Area */}
                    <div className="lg:col-span-3 space-y-6">
                        <Card noPadding>
                            <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/50">
                                <div className="relative w-full md:w-80">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search by name or number..."
                                        className="w-full pl-10 pr-4 py-2 bg-white border rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" icon={Filter}>Filters</Button>
                                    <div className="h-8 border-l mx-2"></div>
                                    <div className="flex bg-white border rounded-lg p-0.5">
                                        <button
                                            onClick={() => setViewMode('table')}
                                            className={`p-1.5 rounded-md ${viewMode === 'table' ? 'bg-gray-100 text-blue-600 shadow-inner' : 'text-gray-400'}`}
                                        >
                                            <List size={16} />
                                        </button>
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-gray-100 text-blue-600 shadow-inner' : 'text-gray-400'}`}
                                        >
                                            <LayoutGrid size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {viewMode === 'table' ? (
                                <Table
                                    columns={columns}
                                    data={filteredParts}
                                    emptyMessage="No spare parts found in inventory."
                                />
                            ) : (
                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white">
                                    {filteredParts.map(part => (
                                        <div key={part._id} className="p-4 border rounded-2xl hover:border-blue-200 transition-all flex justify-between items-center group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                                    <Package size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-gray-900 uppercase italic text-sm">{part.name}</h4>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{part.partNumber}</span>
                                                        <Badge variant={part.quantity <= part.minQuantity ? 'danger' : 'success'} size="sm">
                                                            {part.quantity} {part.unit}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="sm" icon={ChevronRight} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Card>
                    </div>
                </div>

                {/* Modal */}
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
            </div>
        </MaintenanceLayout>
    );
};

export default SpareParts;
