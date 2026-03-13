import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { getMaintenanceRole, MAINT_ROLES } from '../../utils/maintenanceRoles';
import toast from 'react-hot-toast';
import {
    ClipboardList,
    Plus,
    Clock,
    CheckCircle,
    AlertTriangle,
    ChevronRight,
    Package,
    Wrench,
    Search,
    FileDown,
    FileSpreadsheet
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';

const WorkOrders = () => {
    const { user, userType } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    // Ensure we always get a string ID (backend may return vessel as object; avoid [object Object] in URLs)
    const userVesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';
    const userVesselName = typeof user?.vessel === 'object' ? user?.vessel?.name : undefined;

    const [vessels, setVessels] = useState([]);
    const [selectedVesselId, setSelectedVesselId] = useState(typeof userVesselId === 'string' ? userVesselId : '');
    const [workOrders, setWorkOrders] = useState([]);
    const [equipmentList, setEquipmentList] = useState([]);
    const [crewList, setCrewList] = useState([]);
    const [sparePartsList, setSparePartsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterPriority, setFilterPriority] = useState('');
    const [filterEquipment, setFilterEquipment] = useState('');
    const [showCompleteModal, setShowCompleteModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [completionData, setCompletionData] = useState({
        completionNotes: '',
        sparePartsUsed: []
    });

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        equipment: '',
        priority: 'Medium',
        dueDate: new Date().toISOString().split('T')[0],
        assignedTo: []
    });

    const vesselId = (() => {
        const v = selectedVesselId || userVesselId;
        return typeof v === 'string' ? v : (v?._id || v?.id || '');
    })();
    const vesselName = selectedVesselId ? (vessels.find(v => v._id === selectedVesselId)?.name || userVesselName) : userVesselName;
    const activeOrderCount = workOrders.filter(o => ['Open', 'In Progress', 'Overdue'].includes(o.status)).length;

    useEffect(() => {
        if (!userVesselId) {
            api.get('/maintenance/vessels').then(r => setVessels(r.data || [])).catch(() => {});
        }
    }, [userVesselId]);

    useEffect(() => {
        if (vesselId) {
            loadWorkOrders();
            loadEquipment();
            loadCrew();
        } else {
            setWorkOrders([]);
            setEquipmentList([]);
            setCrewList([]);
            setLoading(false);
        }
    }, [vesselId, filterStatus, filterPriority, filterEquipment]);

    useEffect(() => {
        if (showCompleteModal && vesselId) loadSpareParts();
    }, [showCompleteModal, vesselId]);

    // Open create modal with equipment pre-selected when coming from Equipment Tree "Create Work Order"
    useEffect(() => {
        const equipmentId = location.state?.createFromEquipmentId;
        if (equipmentId && equipmentList.length > 0) {
            setFormData(prev => ({ ...prev, equipment: equipmentId }));
            setShowModal(true);
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [equipmentList, location.state?.createFromEquipmentId, location.pathname, navigate]);

    const loadWorkOrders = async () => {
        try {
            setLoading(true);
            const params = {};
            if (filterStatus) params.status = filterStatus;
            if (filterPriority) params.priority = filterPriority;
            if (filterEquipment) params.equipmentId = filterEquipment;
            const response = await api.get(`/maintenance/vessel/${vesselId}/work-orders`, { params });
            setWorkOrders(response.data);
        } catch (error) {
            toast.error('Failed to load work orders');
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
            setEquipmentList(flatten(response.data || []));
        } catch (error) {
            console.error('Error loading equipment:', error);
        }
    };

    const loadCrew = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/crew`);
            setCrewList(response.data || []);
        } catch (error) {
            setCrewList([]);
        }
    };

    const loadSpareParts = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/spare-parts`);
            setSparePartsList(response.data || []);
        } catch (error) {
            setSparePartsList([]);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        const due = formData.dueDate ? new Date(formData.dueDate) : null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (due && due < today) {
            toast.error('Due date must be today or later');
            return;
        }
        try {
            await api.post('/maintenance/work-orders', {
                title: formData.title,
                description: formData.description,
                equipment: formData.equipment,
                priority: formData.priority,
                dueDate: formData.dueDate,
                assignedTo: Array.isArray(formData.assignedTo) ? formData.assignedTo : [],
                vessel: vesselId
            });
            toast.success('Work order created successfully');
            setShowModal(false);
            setFormData({ title: '', description: '', equipment: '', priority: 'Medium', dueDate: new Date().toISOString().split('T')[0], assignedTo: [] });
            loadWorkOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create work order');
        }
    };

    const updateStatus = async (id, status, compData = null) => {
        try {
            if (status === 'Completed' && !compData) {
                const order = workOrders.find(o => o._id === id);
                setSelectedOrder(order);
                setCompletionData({ completionNotes: '', sparePartsUsed: [] });
                setShowCompleteModal(true);
                return;
            }

            const payload = { status };
            if (status === 'Completed' && compData) {
                payload.completionNotes = compData.completionNotes;
                if (compData.sparePartsUsed?.length) payload.sparePartsUsed = compData.sparePartsUsed.filter(u => u.part && u.quantity > 0);
            }
            await api.patch(`/maintenance/work-orders/${id}/status`, payload);
            toast.success(`Job marked as ${status}`);
            setShowCompleteModal(false);
            setCompletionData({ completionNotes: '', sparePartsUsed: [] });
            loadWorkOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
    };

    const addSparePartRow = () => {
        setCompletionData(prev => ({ ...prev, sparePartsUsed: [...(prev.sparePartsUsed || []), { part: '', quantity: 1 }] }));
    };
    const updateSparePartRow = (index, field, value) => {
        setCompletionData(prev => {
            const arr = [...(prev.sparePartsUsed || [])];
            arr[index] = { ...arr[index], [field]: field === 'quantity' ? Math.max(0, Number(value) || 0) : value };
            return { ...prev, sparePartsUsed: arr };
        });
    };
    const removeSparePartRow = (index) => {
        setCompletionData(prev => ({ ...prev, sparePartsUsed: (prev.sparePartsUsed || []).filter((_, i) => i !== index) }));
    };

    const exportExcel = () => {
        const rows = filteredOrders.map(o => ({
            ID: o.workOrderId,
            Title: o.title,
            Equipment: o.equipment?.name || '',
            Priority: o.priority,
            Status: o.status,
            DueDate: o.dueDate ? new Date(o.dueDate).toLocaleDateString() : '',
            AssignedTo: (o.assignedTo || []).map(a => a?.fullName || a?.rank || '').join(', ')
        }));
        const headers = Object.keys(rows[0] || {});
        const csv = [headers.join(','), ...rows.map(r => headers.map(h => `"${String(r[h] || '').replace(/"/g, '""')}"`).join(','))].join('\n');
        const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `work-orders-${vesselName || 'vessel'}-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
        URL.revokeObjectURL(url);
        toast.success('Excel export downloaded');
    };

    const exportPdf = () => {
        const w = window.open('', '_blank');
        if (!w) { toast.error('Allow popups to export PDF'); return; }
        const rows = filteredOrders.map(o => `<tr><td>${o.workOrderId}</td><td>${o.title}</td><td>${o.equipment?.name || ''}</td><td>${o.priority}</td><td>${o.status}</td><td>${o.dueDate ? new Date(o.dueDate).toLocaleDateString() : ''}</td></tr>`).join('');
        w.document.write(`<!DOCTYPE html><html><head><title>Work Orders</title><style>table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#2563eb;color:#fff}</style></head><body><h1>Work Orders — ${vesselName || 'Vessel'}</h1><p>Generated ${new Date().toLocaleString()}</p><table><thead><tr><th>ID</th><th>Title</th><th>Equipment</th><th>Priority</th><th>Status</th><th>Due Date</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
        w.document.close();
        w.focus();
        w.print();
        toast.success('Open print dialog and choose Save as PDF');
    };

    const filteredOrders = useMemo(() => {
        return workOrders.filter(order => {
            const matchesSearch = order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                order.workOrderId.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesTab = activeTab === 'All' || order.status === activeTab;
            return matchesSearch && matchesTab;
        });
    }, [workOrders, searchQuery, activeTab]);

    const columns = [
        {
            key: 'workOrderId',
            label: 'ID',
            sortable: true,
            render: (val) => <Badge variant="default" className="font-black uppercase tracking-tighter">{val}</Badge>
        },
        {
            key: 'title',
            label: 'Job Title',
            sortable: true,
            className: 'font-bold uppercase italic'
        },
        {
            key: 'equipment.name',
            label: 'Equipment',
            sortable: true,
            render: (val) => (
                <div className="flex items-center gap-1 text-blue-600 font-bold">
                    <Package size={14} />
                    {val || 'General'}
                </div>
            )
        },
        {
            key: 'priority',
            label: 'Priority',
            sortable: true,
            render: (val) => {
                const variants = {
                    Critical: 'danger',
                    High: 'warning',
                    Medium: 'info',
                    Low: 'success'
                };
                return <Badge variant={variants[val]}>{val}</Badge>;
            }
        },
        {
            key: 'dueDate',
            label: 'Due Date',
            sortable: true,
            render: (val) => new Date(val).toLocaleDateString()
        },
        {
            key: 'assignedTo',
            label: 'Assigned To',
            render: (val) => {
                const list = Array.isArray(val) ? val : [];
                if (!list.length) return <span className="text-gray-400 text-xs">—</span>;
                return (
                    <div className="flex items-center gap-1 flex-wrap">
                        {list.map((c, i) => (
                            <span key={c?._id || i} className="text-xs font-medium text-gray-700">{c?.fullName || c?.rank || '—'}</span>
                        ))}
                    </div>
                );
            }
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (val) => {
                const variants = { 'Open': 'warning', 'In Progress': 'info', 'Completed': 'success', 'Overdue': 'danger' };
                return (
                    <div className="flex items-center gap-2 font-black text-[10px] uppercase">
                        {val === 'In Progress' && <Wrench size={12} className="animate-pulse" />}
                        <Badge variant={variants[val]}>{val}</Badge>
                    </div>
                );
            }
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: (_, row) => (
                <div className="flex items-center gap-2">
                    {row.status !== 'Completed' && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                updateStatus(row._id, row.status === 'Open' ? 'In Progress' : 'Completed');
                            }}
                        >
                            {row.status === 'Open' ? 'START' : 'DONE'}
                        </Button>
                    )}
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
            )
        }
    ];

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 flex items-center uppercase italic tracking-tighter">
                        <ClipboardList className="h-10 w-10 mr-4 text-blue-600" />
                        Maintenance Work Orders
                    </h1>
                    <p className="text-gray-500 mt-1 font-bold text-sm uppercase tracking-widest opacity-60">Job scheduling and execution</p>
                    {vesselId && (
                        <p className="text-sm font-bold text-blue-600 mt-2">
                            {vesselName || 'Vessel'} — {activeOrderCount} Active Orders
                        </p>
                    )}
                </div>
                {!userVesselId && (
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Vessel</label>
                        <select
                            className="border rounded-lg px-3 py-2 text-sm font-medium min-w-[180px]"
                            value={selectedVesselId}
                            onChange={(e) => setSelectedVesselId(e.target.value)}
                        >
                            <option value="">Select vessel</option>
                            {vessels.map(v => (
                                <option key={v._id} value={v._id}>{v.name}</option>
                            ))}
                        </select>
                    </div>
                )}
                {getMaintenanceRole(user, userType) !== MAINT_ROLES.CLIENT && vesselId && (
                    <div className="flex items-center gap-2 flex-wrap">
                        <Button variant="outline" size="sm" icon={FileDown} onClick={exportPdf}>Export PDF</Button>
                        <Button variant="outline" size="sm" icon={FileSpreadsheet} onClick={exportExcel}>Export Excel</Button>
                        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
                            New Work Order
                        </Button>
                    </div>
                )}
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    {
                        label: 'Open',
                        count: workOrders.filter(o => o.status === 'Open').length,
                        icon: Clock,
                        color: 'text-orange-600',
                        bg: 'bg-orange-50'
                    },
                    {
                        label: 'In Progress',
                        count: workOrders.filter(o => o.status === 'In Progress').length,
                        icon: Wrench,
                        color: 'text-blue-600',
                        bg: 'bg-blue-50'
                    },
                    {
                        label: 'Overdue',
                        count: workOrders.filter(o => o.status === 'Overdue').length,
                        icon: AlertTriangle,
                        color: 'text-red-600',
                        bg: 'bg-red-50'
                    },
                    {
                        label: 'Completed This Month',
                        count: workOrders.filter(o => {
                            if (o.status !== 'Completed' || !o.completionDate) return false;
                            const d = new Date(o.completionDate);
                            const now = new Date();
                            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                        }).length,
                        icon: CheckCircle,
                        color: 'text-green-600',
                        bg: 'bg-green-50'
                    }
                ].map((stat, i) => (
                    <Card key={i} className={`${stat.bg} border-none`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                                <p className={`text-3xl font-black italic ${stat.color}`}>{stat.count}</p>
                            </div>
                            <div className="p-3 bg-white rounded-2xl shadow-sm">
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Main Content */}
            <Card noPadding>
                <div className="p-4 border-b flex flex-col gap-4 bg-gray-50/50">
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex bg-white border rounded-xl p-1 overflow-x-auto">
                            {['All', 'Open', 'In Progress', 'Overdue', 'Completed'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <select className="border rounded-lg px-2 py-1.5 text-xs font-medium bg-white" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="">All Status</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Overdue">Overdue</option>
                            <option value="Completed">Completed</option>
                        </select>
                        <select className="border rounded-lg px-2 py-1.5 text-xs font-medium bg-white" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
                            <option value="">All Priority</option>
                            <option value="Critical">Critical</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <select className="border rounded-lg px-2 py-1.5 text-xs font-medium bg-white min-w-[140px]" value={filterEquipment} onChange={(e) => setFilterEquipment(e.target.value)}>
                            <option value="">All Equipment</option>
                            {equipmentList.map(e => (
                                <option key={e._id} value={e._id}>{e.name}</option>
                            ))}
                        </select>
                        <div className="relative flex-1 min-w-[160px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Filter by ID or Job Title..."
                                className="w-full pl-10 pr-4 py-2 bg-white border rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="py-20"><Loading /></div>
                ) : (
                    <Table
                        columns={columns}
                        data={filteredOrders}
                        emptyMessage="No work orders match the current criteria."
                    />
                )}
            </Card>

            {/* Create Modal */}
            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Create New Work Order"
                size="lg"
            >
                <form onSubmit={handleCreate} className="space-y-6">
                    <Input
                        label="Work Title"
                        required
                        placeholder="Brief name of the maintenance job"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Equipment *</label>
                            <select
                                required
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.equipment}
                                onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                            >
                                <option value="">Select Equipment</option>
                                {equipmentList.map(e => (
                                    <option key={e._id} value={e._id}>{e.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                            <select
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                            >
                                <option value="Critical">Critical</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Due Date"
                            type="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.dueDate}
                            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                            <select
                                multiple
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[80px]"
                                value={formData.assignedTo || []}
                                onChange={(e) => setFormData({ ...formData, assignedTo: [...e.target.selectedOptions].map(o => o.value) })}
                            >
                                {crewList.map(c => (
                                    <option key={c._id} value={c._id}>{c.fullName} {c.rank ? `(${c.rank})` : ''}</option>
                                ))}
                            </select>
                            <p className="text-xs text-gray-500 mt-0.5">Ctrl+Click for multiple</p>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Detailed Description</label>
                        <textarea
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Detailed steps or requirements..."
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button type="submit" className="flex-1">Create Job</Button>
                    </div>
                </form>
            </Modal>
            {/* Completion Modal */}
            <Modal
                isOpen={showCompleteModal}
                onClose={() => setShowCompleteModal(false)}
                title="Complete Work Order"
                size="md"
            >
                <div className="space-y-6">
                    <div>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Instructions</p>
                        <ul className="text-xs text-gray-500 space-y-1 font-medium">
                            <li>• Completion notes are mandatory for auditing.</li>
                            <li>• Linked spare parts will be automatically deducted from inventory.</li>
                            <li>• After-completion photos are highly recommended.</li>
                        </ul>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Completion Notes *</label>
                        <textarea
                            required
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[120px]"
                            value={completionData.completionNotes}
                            onChange={(e) => setCompletionData({ ...completionData, completionNotes: e.target.value })}
                            placeholder="Describe work performed, final measurements, etc..."
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-sm font-medium text-gray-700">Spare Parts Used (optional)</label>
                            <Button type="button" variant="outline" size="sm" onClick={addSparePartRow}>Add Part</Button>
                        </div>
                        {(completionData.sparePartsUsed || []).map((row, index) => (
                            <div key={index} className="flex gap-2 items-center mb-2">
                                <select
                                    className="flex-1 p-2 border rounded-lg text-sm"
                                    value={row.part || ''}
                                    onChange={(e) => updateSparePartRow(index, 'part', e.target.value)}
                                >
                                    <option value="">Select part</option>
                                    {sparePartsList.map(p => (
                                        <option key={p._id} value={p._id}>{p.name} (Stock: {p.quantity ?? 0})</option>
                                    ))}
                                </select>
                                <input
                                    type="number"
                                    min={1}
                                    className="w-20 p-2 border rounded-lg text-sm"
                                    value={row.quantity ?? 1}
                                    onChange={(e) => updateSparePartRow(index, 'quantity', e.target.value)}
                                />
                                <Button type="button" variant="outline" size="sm" onClick={() => removeSparePartRow(index)}>Remove</Button>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
                        <Wrench className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                        <p className="text-[10px] font-black text-gray-400 uppercase italic">After-photos upload (coming soon)</p>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button variant="outline" className="flex-1" onClick={() => { setShowCompleteModal(false); setCompletionData({ completionNotes: '', sparePartsUsed: [] }); }}>Cancel</Button>
                        <Button
                            className="flex-1"
                            disabled={!completionData.completionNotes?.trim()}
                            onClick={() => selectedOrder && updateStatus(selectedOrder._id, 'Completed', completionData)}
                        >
                            Finalize Job
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default WorkOrders;
