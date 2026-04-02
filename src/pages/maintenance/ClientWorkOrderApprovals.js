import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Eye, FileCheck2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import MenuDropdown from '../../components/MenuDropdown';
import { Badge, Button, Loading, Modal, Table } from '../../components/common';

const ClientWorkOrderApprovals = () => {
    const VESSEL_WO_REQUEST_LABEL = 'Vessel WO Request';
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [rejectingId, setRejectingId] = useState(null);
    const [rejectionNote, setRejectionNote] = useState('');
    const [decisionModal, setDecisionModal] = useState({ id: '', decision: '', note: '' });
    const [processingId, setProcessingId] = useState('');

    const loadRows = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/maintenance/client/work-order-approvals');
            setRows(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error('Failed to load client approvals');
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRows();
    }, []);

    const handleDecision = async (id, decision, note = '') => {
        try {
            setProcessingId(id);
            await api.patch(`/maintenance/work-orders/${id}/client-decision`, { decision, note });
            toast.success(`Work order ${decision === 'Approve' ? 'approved' : 'rejected'}`);
            setRejectingId(null);
            setRejectionNote('');
            setDecisionModal({ id: '', decision: '', note: '' });
            await loadRows();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Decision failed');
        } finally {
            setProcessingId('');
        }
    };

    const getWorkflowStatus = (row) => {
        const isCritical = row?.priority === 'Critical';
        const approval = row?.clientApproval?.status || (isCritical ? 'Pending' : 'Not Required');
        if (row?.status === 'Awaiting Shore Approval' && approval === 'Pending') {
            return isCritical ? 'Awaiting Shore Approval' : 'Reviewed';
        }
        if (row?.status === 'Pending Master Review') return 'Pending Master Review';
        if (approval === 'Pending') return VESSEL_WO_REQUEST_LABEL;
        if (approval === 'Approved') return row?.status === 'Completed' ? 'Closed' : 'Approved';
        if (approval === 'Rejected') return 'Rejected by Client';
        if (isCritical && approval !== 'Approved') return VESSEL_WO_REQUEST_LABEL;
        if (row?.status === 'In Progress') return 'In Progress';
        if (row?.status === 'Completed') return 'Closed';
        return 'Draft';
    };

    const parseDescription = (desc = '') => {
        const lines = String(desc || '')
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);
        const details = {};
        lines.forEach((line) => {
            const idx = line.indexOf(':');
            if (idx > 0) {
                const key = line.slice(0, idx).trim();
                const value = line.slice(idx + 1).trim();
                details[key] = value;
            }
        });
        return details;
    };

    const tableData = useMemo(() => rows.map((r) => ({
        ...r,
        vesselName: r.vessel?.name || '—',
        equipmentName: r.equipment?.name || (r.pmsSfiCode ? `PMS ${r.pmsSfiCode}` : 'General')
    })), [rows]);

    const columns = [
        { key: 'workOrderId', label: 'WO ID', sortable: true },
        { key: 'vesselName', label: 'Vessel', sortable: true },
        { key: 'title', label: 'Task', sortable: true },
        { key: 'equipmentName', label: 'Equipment' },
        {
            key: 'priority',
            label: 'Priority',
            render: (val) => <Badge variant={val === 'Critical' ? 'danger' : 'default'}>{val}</Badge>
        },
        {
            key: 'workflow',
            label: 'Workflow',
            render: (_, row) => {
                const status = getWorkflowStatus(row);
                const variant = status === 'Closed'
                    ? 'success'
                    : status === 'Rejected by Client'
                        ? 'danger'
                        : status === VESSEL_WO_REQUEST_LABEL
                            ? 'warning'
                            : 'info';
                return <Badge variant={variant}>{status}</Badge>;
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            render: (_, row) => {
                const pending = row.clientApproval?.status === 'Pending';
                const busy = processingId === row._id;
                return (
                    <div className="flex items-center justify-end">
                        <MenuDropdown
                            trigger={(
                                <Button variant="outline" size="sm" className="gap-1 min-w-[100px]">
                                    Actions <ChevronDown className="h-3.5 w-3.5" />
                                </Button>
                            )}
                            options={[
                                {
                                    label: (
                                        <span className="inline-flex items-center gap-1.5">
                                            <Eye className="h-3.5 w-3.5" /> View
                                        </span>
                                    ),
                                    onClick: () => setSelected(row)
                                },
                                {
                                    label: (
                                        <span className="inline-flex items-center gap-1.5">
                                            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                                        </span>
                                    ),
                                    disabled: !pending || busy,
                                    onClick: () => setDecisionModal({ id: row._id, decision: 'Approve', note: '' })
                                },
                                {
                                    label: (
                                        <span className="inline-flex items-center gap-1.5">
                                            <XCircle className="h-3.5 w-3.5" /> Reject
                                        </span>
                                    ),
                                    disabled: !pending || busy,
                                    onClick: () => {
                                        setRejectingId(row._id);
                                        setRejectionNote('');
                                    }
                                }
                            ]}
                        />
                    </div>
                );
            }
        }
    ];

    return (
        <MaintenanceLayout
            header={(
                <div className="flex items-center gap-2">
                    <FileCheck2 className="h-7 w-7 text-blue-600" />
                    <h1 className="text-2xl font-bold text-gray-900">Client Work Order Approvals</h1>
                </div>
            )}
        >
            <div className="maintenance-hub space-y-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                    {loading ? (
                        <div className="py-12 flex justify-center"><Loading /></div>
                    ) : (
                        <Table
                            variant="client"
                            columns={columns}
                            data={tableData}
                            emptyMessage="No critical work orders found for approval."
                        />
                    )}
                </div>
            </div>

            <Modal
                isOpen={!!selected}
                onClose={() => setSelected(null)}
                title={selected ? `Work Order ${selected.workOrderId}` : 'Work Order'}
                size="lg"
            >
                {selected ? (
                    <div className="space-y-5 text-sm">
                        {(() => {
                            const d = parseDescription(selected.description);
                            const meta = selected.pmsMetadata || {};
                            const classRefs = meta.classRefs || {};
                            return (
                                <>
                                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                                            <div className="p-4 sm:p-5">
                                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Task</p>
                                                <p className="text-base font-semibold text-slate-900 leading-snug">
                                                    {selected.title || '—'}
                                                </p>
                                            </div>
                                            <div className="p-4 sm:p-5 border-t sm:border-t-0 sm:border-l border-slate-100">
                                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Vessel</p>
                                                <p className="text-base font-semibold text-slate-900 leading-snug">
                                                    {selected.vessel?.name || '—'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Priority</p>
                                            <div className="mt-1">
                                                <Badge size="sm" variant={selected.priority === 'Critical' ? 'danger' : 'default'}>
                                                    {selected.priority || '—'}
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Workflow</p>
                                            <div className="mt-1">
                                                <Badge
                                                    size="sm"
                                                    variant={getWorkflowStatus(selected) === 'Rejected by Client' ? 'danger' : (getWorkflowStatus(selected) === VESSEL_WO_REQUEST_LABEL ? 'warning' : 'success')}
                                                >
                                                    {getWorkflowStatus(selected)}
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Equipment</p>
                                            <p className="mt-1 font-semibold text-slate-900 leading-snug break-words">
                                                {selected.equipment?.name || selected.pmsSfiCode || '—'}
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

                                    <div className="rounded-xl border border-slate-200 p-3">
                                        <p className="text-[11px] uppercase tracking-wide text-slate-500 font-semibold mb-2">Compliance & Evidence</p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                            <p><span className="font-semibold text-slate-700">Trigger:</span> {d['Trigger / reason'] || '—'}</p>
                                            <p><span className="font-semibold text-slate-700">Evidence Required:</span> {d['Evidence required'] || '—'}</p>
                                            <p><span className="font-semibold text-slate-700">Tank Entry:</span> {d['Tank entry'] || '—'}</p>
                                            <p><span className="font-semibold text-slate-700">Confined Space Risk:</span> {d['Confined space risk'] || '—'}</p>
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
                                                        {selected.plannedDate ? new Date(selected.plannedDate).toLocaleDateString() : '—'}
                                                    </span>
                                                </div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="text-slate-500 font-medium">Due Date</span>
                                                    <span className="text-slate-900 font-semibold text-right">
                                                        {selected.dueDate ? new Date(selected.dueDate).toLocaleDateString() : '—'}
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

                                    {d['Responsibility notes'] ? (
                                        <div className="rounded-xl border border-slate-200 p-3">
                                            <p className="text-[11px] uppercase tracking-wide text-slate-500 font-semibold mb-1">Responsibility Notes</p>
                                            <p className="text-xs text-slate-700 whitespace-pre-wrap">{d['Responsibility notes']}</p>
                                        </div>
                                    ) : null}

                                    {selected.clientApproval?.decisionNote ? (
                                        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                                            <p className="text-[11px] uppercase tracking-wide text-rose-600 font-semibold mb-1">Client Decision Note</p>
                                            <p className="text-xs text-rose-800 whitespace-pre-wrap">{selected.clientApproval.decisionNote}</p>
                                        </div>
                                    ) : null}
                                </>
                            );
                        })()}
                    </div>
                ) : null}
            </Modal>

            <Modal
                isOpen={!!rejectingId}
                onClose={() => { setRejectingId(null); setRejectionNote(''); }}
                title="Reject Work Order"
                size="md"
            >
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Rejection reason *
                        <textarea
                            className="mt-2 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                            value={rejectionNote}
                            onChange={(e) => setRejectionNote(e.target.value)}
                            placeholder="Write rejection reason for vessel team..."
                        />
                    </label>
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => { setRejectingId(null); setRejectionNote(''); }}>
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            disabled={!rejectionNote.trim() || processingId === rejectingId}
                            onClick={() => handleDecision(rejectingId, 'Reject', rejectionNote)}
                        >
                            Reject
                        </Button>
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={!!decisionModal.id}
                onClose={() => setDecisionModal({ id: '', decision: '', note: '' })}
                title={decisionModal.decision === 'Approve' ? 'Approve Work Order' : 'Work Order Decision'}
                size="md"
            >
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Superintendent Comment *
                        <textarea
                            className="mt-2 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                            value={decisionModal.note}
                            onChange={(e) => setDecisionModal((p) => ({ ...p, note: e.target.value }))}
                            placeholder="Add approval comment for vessel team..."
                        />
                    </label>
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setDecisionModal({ id: '', decision: '', note: '' })}>
                            Cancel
                        </Button>
                        <Button
                            disabled={!decisionModal.note.trim() || processingId === decisionModal.id}
                            onClick={() => handleDecision(decisionModal.id, decisionModal.decision, decisionModal.note)}
                        >
                            Submit
                        </Button>
                    </div>
                </div>
            </Modal>
        </MaintenanceLayout>
    );
};

export default ClientWorkOrderApprovals;
