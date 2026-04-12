import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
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
    FileSpreadsheet,
    Eye,
    ChevronDown,
    LayoutGrid,
    BarChart3
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import EquipmentTreeContent from './EquipmentTree';
import { JobManagementContent } from '../vessel/JobManagement';
import DmoComparison from './DmoComparison';
import MenuDropdown from '../../components/MenuDropdown';
import '../vessel/DailyCrewList.css';

/** Jobs from Job Management — not linked to equipment register / tree */
function isJobManagementPlannerWorkOrder(row) {
    return row?.pmsMetadata?.plannerOnly === true;
}

const WorkOrders = () => {
    const { user, userType } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    
    const [activeModuleTab, setActiveModuleTab] = useState('equipment');

    // Ensure we always get a string ID (backend may return vessel as object; avoid [object Object] in URLs)
    const userVesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';
    const userVesselName = typeof user?.vessel === 'object' ? user?.vessel?.name : undefined;
    const urlVesselId = searchParams.get('vesselId') || '';

    const [vessels, setVessels] = useState([]);
    const [selectedVesselId, setSelectedVesselId] = useState(() => {
        if (urlVesselId) return urlVesselId;
        return typeof userVesselId === 'string' ? userVesselId : '';
    });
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
        sparePartsUsed: [],
        orbReference: '',
        ptwReference: '',
        classSurveyAttendanceConfirmed: false
    });
    const [closureViewOrder, setClosureViewOrder] = useState(null);
    const [approvalViewOrder, setApprovalViewOrder] = useState(null);
    const [decisionModal, setDecisionModal] = useState({ id: '', decision: '', note: '' });
    const [activeModal, setActiveModal] = useState(''); // 'equipment-tree', etc.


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
    const vesselName = location.state?.vesselName || (selectedVesselId ? (vessels.find(v => v._id === selectedVesselId)?.name || userVesselName) : userVesselName);
    const VESSEL_WO_REQUEST_LABEL = 'Vessel WO Request';
    const activeOrderCount = workOrders.filter(o => ['Open', 'Draft', 'Pending Master Review', 'Awaiting Shore Approval', 'Approved', 'In Progress', 'Overdue', 'Evidence Required'].includes(o.status)).length;

    // Client: use vesselId from URL only; redirect if missing
    useEffect(() => {
        if (userType === 'client') {
            const vid = searchParams.get('vesselId') || '';
            if (vid) setSelectedVesselId(vid);
            else navigate('/client/maintenance/dashboard', { replace: true });
        }
    }, [userType, searchParams, navigate]);

    useEffect(() => {
        if (!userVesselId && userType !== 'client') {
            api.get('/maintenance/vessels').then(r => setVessels(r.data || [])).catch(() => {});
        }
    }, [userVesselId, userType]);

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
            const params = { excludePlannerOnly: true };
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
            const response = await api.get('/v1/spare-parts', { params: { vesselId } });
            const rows = (response.data || []).map((p) => ({
                ...p,
                name: p.partName || p.name,
                sfi: p.sfiCode || p.sfi
            }));
            setSparePartsList(rows);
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
            if ((status === 'Completed' || status === 'Closed') && !compData) {
                const order = workOrders.find(o => o._id === id);
                setSelectedOrder(order);
                setCompletionData({
                    completionNotes: '',
                    sparePartsUsed: [],
                    orbReference: '',
                    ptwReference: '',
                    classSurveyAttendanceConfirmed: false
                });
                setShowCompleteModal(true);
                return;
            }

            const payload = { status };
            if ((status === 'Completed' || status === 'Closed') && compData) {
                payload.completionNotes = compData.completionNotes;
                if (compData.sparePartsUsed?.length) payload.sparePartsUsed = compData.sparePartsUsed.filter(u => u.part && u.quantity > 0);
                payload.orbReference = compData.orbReference || '';
                payload.ptwReference = compData.ptwReference || '';
                payload.classSurveyAttendanceConfirmed = !!compData.classSurveyAttendanceConfirmed;
            }
            await api.patch(`/maintenance/work-orders/${id}/status`, payload);
            toast.success(`Job marked as ${status}`);
            setShowCompleteModal(false);
            setCompletionData({
                completionNotes: '',
                sparePartsUsed: [],
                orbReference: '',
                ptwReference: '',
                classSurveyAttendanceConfirmed: false
            });
            loadWorkOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
    };

    const handleMasterCountersign = async (id) => {
        try {
            await api.patch(`/maintenance/work-orders/${id}/master-countersign`);
            toast.success('Master countersign completed');
            loadWorkOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Countersign failed');
        }
    };

    const handleResubmit = async (row) => {
        try {
            const target = (row.priority === 'Critical' || row.priority === 'High')
                ? 'Pending Master Review'
                : 'Approved';
            await api.patch(`/maintenance/work-orders/${row._id}/status`, { status: target });
            toast.success('Work order resubmitted');
            loadWorkOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Resubmit failed');
        }
    };

    const getClientApprovalStatus = (row) => {
        if (row?.clientApproval?.required) {
            return row?.clientApproval?.status || 'Pending';
        }
        return 'Not Required';
    };

    const parseDescription = (desc = '') => {
        const lines = String(desc || '').split('\n').map((l) => l.trim()).filter(Boolean);
        const details = {};
        lines.forEach((line) => {
            const idx = line.indexOf(':');
            if (idx > 0) {
                details[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
            }
        });
        return details;
    };

    const handleClientDecision = async (id, decision, note) => {
        try {
            await api.patch(`/maintenance/work-orders/${id}/client-decision`, { decision, note });
            toast.success(`Work order ${decision === 'Approve' ? 'approved' : 'rejected'}`);
            setDecisionModal({ id: '', decision: '', note: '' });
            loadWorkOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Decision failed');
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
            Equipment: isJobManagementPlannerWorkOrder(o) ? 'Not linked (Job Management)' : (o.equipment?.name || (o.pmsSfiCode ? `PMS ${o.pmsSfiCode}` : '') || ''),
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
        const rows = filteredOrders.map(o => {
            const eq = isJobManagementPlannerWorkOrder(o) ? '—' : (o.equipment?.name || (o.pmsSfiCode ? `PMS ${o.pmsSfiCode}` : '') || '');
            return `<tr><td>${o.workOrderId}</td><td>${o.title}</td><td>${eq}</td><td>${o.priority}</td><td>${o.status}</td><td>${o.dueDate ? new Date(o.dueDate).toLocaleDateString() : ''}</td></tr>`;
        }).join('');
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
            const workflow = getWorkflowStatus(order);
            // Tab filtering is workflow-driven (canonical + legacy compatible).
            const matchesTab = (() => {
                if (activeTab === 'All') return true;
                if (activeTab === 'Awaiting Shore Approval' || activeTab === VESSEL_WO_REQUEST_LABEL) {
                    return workflow === VESSEL_WO_REQUEST_LABEL;
                }
                if (activeTab === 'Rejected') return String(workflow).toLowerCase().includes('rejected');
                return workflow === activeTab;
            })();
            return matchesSearch && matchesTab;
        });
    }, [workOrders, searchQuery, activeTab]);

    function getWorkflowStatus(order) {
        const isCritical = order?.priority === 'Critical';
        const approvalStatus = order?.clientApproval?.status || (isCritical ? 'Pending' : 'Not Required');
        
        // Any critical WO stays under Vessel WO Request until explicitly approved/rejected.
        if (isCritical && approvalStatus === 'Pending') return VESSEL_WO_REQUEST_LABEL;
        if (isCritical && approvalStatus === 'Rejected') return 'Rejected by Client';
        if (isCritical && approvalStatus !== 'Approved') return VESSEL_WO_REQUEST_LABEL;
        
        if (order?.status === 'Pending Master Review') return 'Pending Master Review';

        // Canonical statuses first
        if (order?.status === 'Draft') return 'Draft';
        if (order?.status === 'Pending Master Review') return 'Pending Master Review';
        if (order?.status === 'Awaiting Shore Approval') return VESSEL_WO_REQUEST_LABEL;
        if (order?.status === 'Approved') return 'Approved';
        if (order?.status === 'Evidence Required') return 'Evidence Required';
        if (order?.status === 'Rejected') return 'Rejected by Client';
        if (order?.status === 'Closed') return 'Closed';

        // Legacy statuses (current UI already uses these)
        if (order?.status === 'Open') return 'Approved';
        if (order?.status === 'In Progress') return 'In Progress';
        if (order?.status === 'Completed') return 'Closed';
        if (order?.status === 'Overdue') return 'Evidence Required';

        return order?.status || 'Draft';
    }

    function getClientWorkflowLabel(order) {
        const workflow = getWorkflowStatus(order);
        if (userType === 'client' && order?.priority === 'Critical' && order?.status === 'Awaiting Shore Approval') {
            return 'Awaiting Shore Approval';
        }
        const pendingAfterReview =
            userType === 'client' &&
            order?.clientApproval?.status === 'Pending' &&
            order?.status === 'Awaiting Shore Approval';
        if (pendingAfterReview) return 'Reviewed';
        return workflow;
    }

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
            render: (val) => (
                <span
                    className="text-xs font-semibold text-slate-700 block max-w-[260px] truncate"
                    title={val}
                >
                    {val}
                </span>
            )
        },
        {
            key: 'pmsSfiCode',
            label: 'Equipment',
            sortable: true,
            render: (_, row) => {
                if (isJobManagementPlannerWorkOrder(row)) {
                    return (
                        <span className="text-slate-400 text-xs font-semibold" title="Job Management — not linked to vessel equipment">
                            Not linked
                        </span>
                    );
                }
                const name = row.equipment?.name;
                const sfi = row.pmsSfiCode;
                return (
                    <div className="flex items-center gap-1 text-blue-600 font-bold">
                        <Package size={14} />
                        {name || (sfi ? `PMS ${sfi}` : 'General')}
                    </div>
                );
            }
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
            label: 'Workflow',
            sortable: true,
            render: (val, row) => {
                const display = getClientWorkflowLabel(row);
                const variants = {
                    [VESSEL_WO_REQUEST_LABEL]: 'warning',
                    'Awaiting Shore Approval': 'warning',
                    'Reviewed': 'info',
                    'Rejected by Client': 'danger',
                    'Approved': 'info',
                    'In Progress': 'warning',
                    'Evidence Required': 'danger',
                    'Closed': 'success',
                    'Draft': 'default',
                    'Pending Master Review': 'warning'
                };
                return (
                    <div className="flex items-center gap-2 font-black text-[10px] uppercase">
                        {display === 'In Progress' && <Wrench size={12} className="animate-pulse" />}
                        <Badge variant={variants[display] || 'default'}>{display}</Badge>
                    </div>
                );
            }
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: (_, row) => {
                const hasClosureContent =
                    !!(row.completionNotes?.trim() ||
                        (row.investigationPhotoUrls && row.investigationPhotoUrls.length > 0) ||
                        (row.advanceReportUrls && row.advanceReportUrls.length > 0));
                const clientApprovalStatus = getClientApprovalStatus(row);
                const pendingClientAction = userType === 'client' && clientApprovalStatus === 'Pending';
                const showView =
                    (row.status === 'Completed' || row.status === 'Closed' || row.status === 'Rejected') &&
                    (userType === 'client' || hasClosureContent);

                const canStart = row.status === 'Open' || row.status === 'Approved';
                const canEvidence = row.status === 'In Progress';
                const canClose = row.status === 'Evidence Required';
                const canCountersign = row.status === 'Pending Master Review';
                const canResubmit = row.status === 'Rejected';

                return (
                    <div className="flex items-center gap-1 justify-end whitespace-nowrap">
                        {showView && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setClosureViewOrder(row);
                                }}
                                className="gap-1"
                            >
                                <Eye className="h-3.5 w-3.5" />
                                View
                            </Button>
                        )}
                        {pendingClientAction && (
                            <MenuDropdown
                                align="right"
                                trigger={(
                                    <Button variant="outline" size="sm" className="gap-1 min-w-[100px]">
                                        Action <ChevronDown className="h-3.5 w-3.5" />
                                    </Button>
                                )}
                                options={[
                                    {
                                        label: (
                                            <span className="inline-flex items-center gap-1.5">
                                                <Eye className="h-3.5 w-3.5" />
                                                View
                                            </span>
                                        ),
                                        onClick: () => setApprovalViewOrder(row)
                                    },
                                    {
                                        label: 'Approve',
                                        onClick: () => setDecisionModal({ id: row._id, decision: 'Approve', note: '' })
                                    },
                                    {
                                        label: 'Reject',
                                        onClick: () => setDecisionModal({ id: row._id, decision: 'Reject', note: '' })
                                    }
                                ]}
                            />
                        )}
                        {userType !== 'client' && canCountersign && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleMasterCountersign(row._id);
                                }}
                            >
                                COUNTERSIGN
                            </Button>
                        )}
                        {userType !== 'client' && canResubmit && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleResubmit(row);
                                }}
                            >
                                RESUBMIT
                            </Button>
                        )}
                        {userType !== 'client' && (canStart || canEvidence || canClose) && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const next = canStart ? 'In Progress' : canEvidence ? 'Evidence Required' : 'Closed';
                                    updateStatus(row._id, next);
                                }}
                            >
                                {canStart ? 'START' : canEvidence ? 'EVIDENCE' : 'CLOSE'}
                            </Button>
                        )}
                        <ChevronRight className="h-4 w-4 text-gray-400 hidden sm:block" />
                    </div>
                );
            }
        }
    ];

    const pageContent = (
        <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
            <div className="space-y-8">
                {/* Premium Header */}
                <div className="premium-vessel-header mb-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                        <div className="header-title-section">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                                    {activeModuleTab === 'job' ? <LayoutGrid className="h-7 w-7 text-sky-400" /> : 
                                     activeModuleTab === 'equipment' ? <ClipboardList className="h-7 w-7 text-sky-400" /> : 
                                     <BarChart3 className="h-7 w-7 text-sky-400" />}
                                </div>
                                <h1 className="text-white">
                                    {activeModuleTab === 'job' && 'JOB MANAGEMENT MODULE'}
                                    {activeModuleTab === 'equipment' && 'MAINTENANCE WORK ORDERS'}
                                    {activeModuleTab === 'comparison' && 'COMPARISON'}
                                </h1>
                            </div>
                            <p className="text-slate-400 font-medium">
                                {activeModuleTab === 'job' && 'Centralized Maintenance Engine'}
                                {activeModuleTab === 'equipment' && 'Manage Vessel Machinery & Systems'}
                                {activeModuleTab === 'comparison' && 'Compare equipment and jobs'}
                            </p>
                            {vesselId && activeModuleTab === 'equipment' && (
                                <p className="text-sm font-semibold text-sky-300 mt-2">
                                    {vesselName || 'Vessel'} — {activeOrderCount} active orders
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            {!userVesselId && userType !== 'client' && (
                                <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-2 rounded-xl border border-slate-700/60">
                                    <label className="text-xs font-semibold text-slate-400 uppercase">Vessel</label>
                                    <select
                                        className="bg-transparent text-white text-sm border-none focus:ring-0 cursor-pointer min-w-[160px]"
                                        value={selectedVesselId}
                                        onChange={(e) => setSelectedVesselId(e.target.value)}
                                    >
                                        <option value="">Select vessel</option>
                                        {vessels.map(v => (
                                            <option key={v._id} value={v._id} className="text-slate-900">{v.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            {getMaintenanceRole(user, userType) !== MAINT_ROLES.CLIENT && vesselId && activeModuleTab === 'equipment' && (
                                <div className="flex items-center gap-2 flex-wrap">
                                    <button
                                        type="button"
                                        onClick={exportPdf}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-500/60 text-slate-200 text-sm font-semibold hover:bg-white/10 transition-colors"
                                    >
                                        <FileDown className="h-4 w-4" /> Export PDF
                                    </button>
                                    <button
                                        type="button"
                                        onClick={exportExcel}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-500/60 text-slate-200 text-sm font-semibold hover:bg-white/10 transition-colors"
                                    >
                                        <FileSpreadsheet className="h-4 w-4" /> Export Excel
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(true)}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600 shadow-lg transition-colors"
                                    >
                                        <Plus className="h-4 w-4" /> New Work Order
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {/* Tab Navigation */}
                    <div className="flex items-center gap-1 mt-8 bg-slate-900/30 p-1 rounded-xl w-fit border border-slate-700/50">
                        {[
                            { id: 'equipment', label: 'Work Orders', icon: ClipboardList },
                            { id: 'job', label: 'Job Management', icon: LayoutGrid },
                            { id: 'comparison', label: 'Comparison', icon: BarChart3 }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveModuleTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeModuleTab === tab.id ? 'bg-sky-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                            >
                                <tab.icon className="h-4 w-4" /> {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {activeModuleTab === 'job' && (
                    <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 p-6">
                        <JobManagementContent embedded={true} vesselIdParam={vesselId} />
                    </div>
                )}

                {activeModuleTab === 'equipment' && (
                    <>
                        {/* Stats Summary */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { label: 'Approved', count: workOrders.filter(o => getWorkflowStatus(o) === 'Approved').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
                                { label: 'Rejected', count: workOrders.filter(o => getWorkflowStatus(o) === 'Rejected by Client').length, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
                                { label: 'Vessel WO Request', count: workOrders.filter(o => getWorkflowStatus(o) === VESSEL_WO_REQUEST_LABEL).length, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
                                {
                                    label: 'Closed This Month',
                                    count: workOrders.filter(o => getWorkflowStatus(o) === 'Closed').length,
                                    icon: CheckCircle,
                                    color: 'text-emerald-600',
                                    bg: 'bg-emerald-50',
                                    border: 'border-emerald-100'
                                }
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className={`${stat.bg} ${stat.border} border rounded-2xl p-5 shadow-[0_4px_14px_rgba(15,23,42,0.06)]`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">{stat.label}</p>
                                            <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.count}</p>
                                        </div>
                                        <div className="p-2.5 bg-white rounded-xl shadow-sm">
                                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Main Content Card (Work Orders List) */}
                        <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-visible mt-6">
                            <div className="p-4 border-b border-slate-100 bg-slate-50/80">
                                <div className="flex flex-nowrap items-center gap-2 overflow-x-auto">
                                    <div className="flex flex-shrink-0 bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                                        {(userType === 'client'
                                            ? ['All', VESSEL_WO_REQUEST_LABEL, 'Approved', 'Evidence Required', 'Rejected', 'Closed']
                                            : ['All', VESSEL_WO_REQUEST_LABEL, 'Open', 'Overdue', 'Closed']
                                        ).map(tab => (
                                            <button
                                                key={tab}
                                                type="button"
                                                onClick={() => setActiveTab(tab)}
                                                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wide transition-all whitespace-nowrap ${activeTab === tab ? 'bg-sky-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                                            >
                                                {tab}
                                            </button>
                                        ))}
                                    </div>
                                    <select
                                        className="work-orders-select flex-shrink-0"
                                        value={filterStatus}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setFilterStatus(val);
                                            if (val === 'Awaiting Shore Approval') setActiveTab(VESSEL_WO_REQUEST_LABEL);
                                            else setActiveTab(val || 'All');
                                        }}
                                    >
                                        <option value="">All</option>
                                        {userType === 'client' ? (
                                            <>
                                                <option value="Awaiting Shore Approval">{VESSEL_WO_REQUEST_LABEL}</option>
                                                <option value="Approved">Approved</option>
                                                <option value="Evidence Required">Evidence Required</option>
                                                <option value="Rejected">Rejected</option>
                                                <option value="Closed">Closed</option>
                                            </>
                                        ) : (
                                            <>
                                                <option value="Open">Open</option>
                                                <option value="Overdue">Overdue</option>
                                                <option value="Closed">Closed</option>
                                            </>
                                        )}
                                    </select>
                                    <select
                                        className="work-orders-select flex-shrink-0"
                                        value={filterPriority}
                                        onChange={(e) => setFilterPriority(e.target.value)}
                                    >
                                        <option value="">All Priority</option>
                                        <option value="Critical">Critical</option>
                                        <option value="High">High</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Low">Low</option>
                                    </select>
                                    <select
                                        className="work-orders-select flex-shrink-0"
                                        value={filterEquipment}
                                        onChange={(e) => setFilterEquipment(e.target.value)}
                                    >
                                        <option value="">All Equipment</option>
                                        {equipmentList.map(e => (
                                            <option key={e._id} value={e._id}>{e.name}</option>
                                        ))}
                                    </select>
                                    <div className="relative flex-1 min-w-[140px] flex-shrink-0">
                                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                                        <input
                                            type="text"
                                            placeholder="Filter by ID or Job Title..."
                                            className="work-orders-search w-full pl-9 pr-3 py-2 text-sm"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {loading ? (
                                <div className="py-20 flex flex-col items-center justify-center">
                                    <Loading />
                                    <p className="mt-4 text-slate-500 font-medium">Loading work orders...</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <Table
                                        columns={columns}
                                        data={filteredOrders}
                                        emptyMessage="No work orders match the current criteria."
                                        variant="vessel"
                                    />
                                </div>
                            )}
                        </div>
                    </>
                )}


                {activeModuleTab === 'comparison' && (
                    <DmoComparison vesselName={vesselName} clientName="Siddhu Marine Services" />
                )}
            </div>

            {/* Equipment Tree Modal */}
            <Modal
                isOpen={activeModal === 'equipment-tree'}
                onClose={() => setActiveModal('')}
                title="Machinery & Equipment Hierarchy"
                size="lg"
            >
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                    <EquipmentTreeContent embedded={true} vesselIdParam={vesselId} />
                </div>
            </Modal>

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

                    {(() => {
                        const marpolRef = String(selectedOrder?.pmsMetadata?.marpolRef || '').trim();
                        const risk = String(selectedOrder?.pmsMetadata?.confinedSpaceRisk || '').trim().toLowerCase();
                        const classRefs = selectedOrder?.pmsMetadata?.classRefs || {};
                        const hasClassRef = !!(classRefs?.dnv || classRefs?.abs || classRefs?.lr || classRefs?.bv);
                        const hasSurveyWindow = !!String(selectedOrder?.pmsMetadata?.surveyWindow || '').trim();
                        return (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {marpolRef && marpolRef.toUpperCase() !== 'N/A' && (
                                    <Input
                                        label="ORB Reference *"
                                        placeholder="e.g. ORB-I/2026/041"
                                        value={completionData.orbReference || ''}
                                        onChange={(e) => setCompletionData({ ...completionData, orbReference: e.target.value })}
                                    />
                                )}
                                {risk === 'high' && (
                                    <Input
                                        label="PTW Reference *"
                                        placeholder="Permit number / link"
                                        value={completionData.ptwReference || ''}
                                        onChange={(e) => setCompletionData({ ...completionData, ptwReference: e.target.value })}
                                    />
                                )}
                                {hasClassRef && hasSurveyWindow && (
                                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 border rounded-lg px-3 py-2">
                                        <input
                                            type="checkbox"
                                            checked={!!completionData.classSurveyAttendanceConfirmed}
                                            onChange={(e) => setCompletionData({ ...completionData, classSurveyAttendanceConfirmed: e.target.checked })}
                                        />
                                        Confirm class survey attendance
                                    </label>
                                )}
                            </div>
                        );
                    })()}

                    <div className="p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
                        <Wrench className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                        <p className="text-[10px] font-black text-gray-400 uppercase italic">After-photos upload (coming soon)</p>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button variant="outline" className="flex-1" onClick={() => {
                            setShowCompleteModal(false);
                            setCompletionData({
                                completionNotes: '',
                                sparePartsUsed: [],
                                orbReference: '',
                                ptwReference: '',
                                classSurveyAttendanceConfirmed: false
                            });
                        }}>Cancel</Button>
                        <Button
                            className="flex-1"
                            disabled={!completionData.completionNotes?.trim()}
                            onClick={() => selectedOrder && updateStatus(selectedOrder._id, 'Closed', completionData)}
                        >
                            Finalize Job
                        </Button>
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={!!closureViewOrder}
                onClose={() => setClosureViewOrder(null)}
                title={closureViewOrder ? `Closure — ${closureViewOrder.workOrderId}` : 'Closure'}
                size="lg"
            >
                {closureViewOrder ? (
                    <div className="space-y-4 text-left">
                        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Work summary</p>
                            <p className="text-base font-semibold text-slate-900 leading-snug">
                                {closureViewOrder.title || '—'}
                            </p>
                            {closureViewOrder.pmsSfiCode ? (
                                <p className="text-xs text-slate-500 mt-1">
                                    PMS SFI <span className="font-semibold text-slate-700">{closureViewOrder.pmsSfiCode}</span>
                                </p>
                            ) : null}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Current status</p>
                            <div className="mt-1">
                                <Badge
                                    size="sm"
                                    variant={
                                        closureViewOrder.status === 'Rejected'
                                            ? 'danger'
                                            : closureViewOrder.status === 'Closed'
                                                ? 'success'
                                                : 'info'
                                    }
                                >
                                    {closureViewOrder.status || '—'}
                                </Badge>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="px-4 py-3 border-b border-slate-100">
                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Notes</p>
                            </div>
                            <div className="px-4 py-3">
                                <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                                    {closureViewOrder.completionNotes?.trim() || '—'}
                                </p>
                            </div>
                        </div>

                        {closureViewOrder.investigationPhotoUrls?.length > 0 ? (
                            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="px-4 py-3 border-b border-slate-100">
                                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Incident photos</p>
                                </div>
                                <div className="px-4 py-3">
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {closureViewOrder.investigationPhotoUrls.map((url, i) => (
                                            <a
                                                key={i}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                                                title={`Open photo ${i + 1}`}
                                            >
                                                <img
                                                    src={url}
                                                    alt={`Incident photo ${i + 1}`}
                                                    className="h-24 sm:h-28 w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/55 to-transparent px-2 py-1">
                                                    <p className="text-[11px] font-semibold text-white">Photo {i + 1}</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : null}

                        {closureViewOrder.advanceReportUrls?.length > 0 ? (
                            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="px-4 py-3 border-b border-slate-100">
                                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Advance reports</p>
                                </div>
                                <div className="px-4 py-3">
                                    <ul className="space-y-1.5">
                                        {closureViewOrder.advanceReportUrls.map((url, i) => (
                                            <li key={i}>
                                                <a
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm text-sky-700 font-semibold underline underline-offset-2"
                                                >
                                                    Report file {i + 1}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ) : null}

                        <div className="pt-0.5">
                            <Button variant="outline" className="w-full" onClick={() => setClosureViewOrder(null)}>
                                Close
                            </Button>
                        </div>
                    </div>
                ) : null}
            </Modal>

            <Modal
                isOpen={!!approvalViewOrder}
                onClose={() => setApprovalViewOrder(null)}
                title={approvalViewOrder ? `Work Order ${approvalViewOrder.workOrderId}` : 'Work Order'}
                size="lg"
            >
                {approvalViewOrder ? (
                    <div className="space-y-5 text-sm">
                        {(() => {
                            const d = parseDescription(approvalViewOrder.description);
                            const meta = approvalViewOrder.pmsMetadata || {};
                            const classRefs = meta.classRefs || {};
                            const approvalStatus = getClientApprovalStatus(approvalViewOrder);
                            return (
                                <>
                                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                                            <div className="p-4 sm:p-5">
                                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Task</p>
                                                <p className="text-base font-semibold text-slate-900 leading-snug">
                                                    {approvalViewOrder.title || '—'}
                                                </p>
                                            </div>
                                            <div className="p-4 sm:p-5 border-t sm:border-t-0 sm:border-l border-slate-100">
                                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Vessel</p>
                                                <p className="text-base font-semibold text-slate-900 leading-snug">
                                                    {vesselName || '—'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Priority</p>
                                            <div className="mt-1">
                                                <Badge
                                                    size="sm"
                                                    variant={approvalViewOrder.priority === 'Critical' ? 'danger' : 'default'}
                                                >
                                                    {approvalViewOrder.priority || '—'}
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Approval</p>
                                            <div className="mt-1">
                                                <Badge
                                                    size="sm"
                                                    variant={approvalStatus === 'Pending' ? 'warning' : approvalStatus === 'Approved' ? 'success' : 'danger'}
                                                >
                                                    {approvalStatus}
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Equipment</p>
                                            <p className="mt-1 font-semibold text-slate-900 leading-snug break-words">
                                                {approvalViewOrder.equipment?.name || approvalViewOrder.pmsSfiCode || '—'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                        <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-slate-100">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Responsibility Matrix</p>
                                        </div>
                                        <div className="px-4 py-4 sm:px-5">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs">
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Responsible</span>
                                                    <span className="text-slate-900 font-semibold text-right">{d['Primary responsible (role)'] || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Accountable</span>
                                                    <span className="text-slate-900 font-semibold text-right">{d['Accountable (role)'] || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Consulted</span>
                                                    <span className="text-slate-900 font-semibold text-right">{d['Consulted'] || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Informed</span>
                                                    <span className="text-slate-900 font-semibold text-right">{d['Informed'] || '—'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                        <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-slate-100">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Create Work Order Data</p>
                                        </div>
                                        <div className="px-4 py-4 sm:px-5">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs">
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">WO Preview</span>
                                                    <span className="text-slate-900 font-semibold text-right">{meta.woPreviewNumber || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Job Type</span>
                                                    <span className="text-slate-900 font-semibold text-right">{meta.jobType || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Interval</span>
                                                    <span className="text-slate-900 font-semibold text-right">{meta.interval || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Survey Window</span>
                                                    <span className="text-slate-900 font-semibold text-right">{meta.surveyWindow || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Planned Date</span>
                                                    <span className="text-slate-900 font-semibold text-right">
                                                        {approvalViewOrder.plannedDate ? new Date(approvalViewOrder.plannedDate).toLocaleDateString() : '—'}
                                                    </span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Due Date</span>
                                                    <span className="text-slate-900 font-semibold text-right">
                                                        {approvalViewOrder.dueDate ? new Date(approvalViewOrder.dueDate).toLocaleDateString() : '—'}
                                                    </span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">ISM Ref</span>
                                                    <span className="text-slate-900 font-semibold text-right">{meta.ismRef || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">MARPOL Ref</span>
                                                    <span className="text-slate-900 font-semibold text-right">{meta.marpolRef || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">DNV</span>
                                                    <span className="text-slate-900 font-semibold text-right">{classRefs.dnv || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">ABS</span>
                                                    <span className="text-slate-900 font-semibold text-right">{classRefs.abs || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">LR</span>
                                                    <span className="text-slate-900 font-semibold text-right">{classRefs.lr || '—'}</span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">BV</span>
                                                    <span className="text-slate-900 font-semibold text-right">{classRefs.bv || '—'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                ) : null}
            </Modal>

            <Modal
                isOpen={!!decisionModal.id}
                onClose={() => setDecisionModal({ id: '', decision: '', note: '' })}
                title={decisionModal.decision === 'Approve' ? 'Approve Work Order' : 'Reject Work Order'}
                size="md"
            >
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Superintendent Comment *
                        <textarea
                            className="mt-2 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                            value={decisionModal.note}
                            onChange={(e) => setDecisionModal((p) => ({ ...p, note: e.target.value }))}
                            placeholder={decisionModal.decision === 'Approve' ? 'Add approval comment...' : 'Add rejection reason...'}
                        />
                    </label>
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setDecisionModal({ id: '', decision: '', note: '' })}>
                            Cancel
                        </Button>
                        <Button
                            variant={decisionModal.decision === 'Reject' ? 'danger' : 'default'}
                            disabled={!decisionModal.note.trim()}
                            onClick={() => handleClientDecision(decisionModal.id, decisionModal.decision, decisionModal.note)}
                        >
                            Submit
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );

    if (userType === 'client') {
        const clientHeader = (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <ClipboardList className="h-8 w-8 text-sky-600" />
                        Maintenance Work Orders
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        {vesselName || 'Vessel'} — {activeOrderCount} active orders
                    </p>
                </div>
            </div>
        );
        return (
            <MaintenanceLayout header={clientHeader}>
                {pageContent}
            </MaintenanceLayout>
        );
    }

    return pageContent;
};

export default WorkOrders;
