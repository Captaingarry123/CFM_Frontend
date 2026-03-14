import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { getVesselId } from '../../utils/maintenanceRoles';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import {
    AlertTriangle,
    Plus,
    Search,
    ShieldAlert,
    Clock,
    CheckCircle,
    FileText,
    Calendar,
    ChevronRight,
    Filter,
    Upload
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import '../vessel/DailyCrewList.css';

const IncidentReports = () => {
    const { user, userType } = useAuth();
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showCloseModal, setShowCloseModal] = useState(false);
    const [showInvestigateModal, setShowInvestigateModal] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [closureData, setClosureData] = useState({ resolutionNote: '', resolutionFile: null });
    const [investigateData, setInvestigateData] = useState({ note: '', file: null });
    const [filterType, setFilterType] = useState('');
    const [filterSeverity, setFilterSeverity] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterDateFrom, setFilterDateFrom] = useState('');
    const [filterDateTo, setFilterDateTo] = useState('');

    const [formData, setFormData] = useState({
        type: 'Equipment Failure',
        severity: 'Minor',
        location: '',
        description: '',
        rootCause: '',
        correctiveAction: '',
        date: new Date().toISOString().slice(0, 16),
        occuredAt: new Date().toISOString().slice(0, 16)
    });

    const vesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';

    useEffect(() => {
        if (vesselId) loadIncidents();
    }, [vesselId, filterType, filterSeverity, filterStatus, filterDateFrom, filterDateTo]);

    const loadIncidents = async () => {
        try {
            setLoading(true);
            const params = {};
            if (filterType) params.type = filterType;
            if (filterSeverity) params.severity = filterSeverity;
            if (filterStatus) params.status = filterStatus;
            if (filterDateFrom) params.dateFrom = filterDateFrom;
            if (filterDateTo) params.dateTo = filterDateTo;
            const response = await api.get(`/maintenance/vessel/${vesselId}/incidents`, { params });
            setIncidents(response.data);
        } catch (error) {
            toast.error('Failed to load incident reports');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/maintenance/incidents', {
                vessel: vesselId,
                type: formData.type,
                severity: formData.severity,
                location: formData.location,
                description: formData.description,
                rootCause: formData.rootCause || undefined,
                correctiveAction: formData.correctiveAction || undefined,
                date: formData.occuredAt || formData.date,
                occuredAt: formData.occuredAt || formData.date
            });
            toast.success('Incident reported successfully');
            setShowModal(false);
            loadIncidents();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to report incident');
        }
    };

    const uploadIncidentFile = async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const { data } = await api.post('/maintenance/incidents/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        return data?.url;
    };

    const updateStatus = async (id, status, data = null) => {
        try {
            if (status === 'Resolved' && !data?.resolutionNote) {
                setSelectedIncident(incidents.find(i => i._id === id));
                setClosureData({ resolutionNote: '', resolutionFile: null });
                setShowCloseModal(true);
                return;
            }
            if (status === 'Investigating' && !data?.investigationNote) {
                setSelectedIncident(incidents.find(i => i._id === id));
                setInvestigateData({ note: '', file: null });
                setShowInvestigateModal(true);
                return;
            }
            let resolutionAttachmentUrl = data?.resolutionAttachmentUrl;
            if (data?.resolutionFile) {
                resolutionAttachmentUrl = await uploadIncidentFile(data.resolutionFile);
            }
            let investigationAttachmentUrl = data?.investigationAttachmentUrl;
            if (data?.investigationFile) {
                investigationAttachmentUrl = await uploadIncidentFile(data.investigationFile);
            }
            await api.patch(`/maintenance/incidents/${id}/status`, {
                status,
                resolutionNote: data?.resolutionNote,
                resolutionAttachmentUrl: resolutionAttachmentUrl || undefined,
                investigationNote: data?.investigationNote,
                investigationAttachmentUrl: investigationAttachmentUrl || undefined
            });
            toast.success(`Incident status updated to ${status}`);
            setShowCloseModal(false);
            setShowInvestigateModal(false);
            setClosureData({ resolutionNote: '', resolutionFile: null });
            setInvestigateData({ note: '', file: null });
            loadIncidents();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
    };

    const exportToPDF = (report) => {
        if (!report) {
            toast.error('PDF Export Failed');
            return;
        }
        const str = (v) => (v != null && v !== '' ? String(v) : 'N/A');
        try {
            const doc = new jsPDF();
            doc.setFontSize(20);
            doc.setTextColor(220, 38, 38);
            doc.text('INCIDENT REPORT', 105, 20, { align: 'center' });

            const occurredAt = report.occuredAt || report.date;
            const body = [
                    ['ID', str(report.incidentId)],
                    ['Type', str(report.type)],
                    ['Severity', str(report.severity)],
                    ['Occurred At', occurredAt ? new Date(occurredAt).toLocaleString() : 'N/A'],
                    ['Location', str(report.location)],
                    ['Description', str(report.description)],
                    ['Resolution Note', str(report.resolutionNote)],
                    ['Status', str(report.status)]
                ];
            if (user?.isStaff || user?.role === 'super_admin') {
                body.push(['Root Cause', str(report.rootCause)], ['Corrective Action', str(report.correctiveAction)]);
            }

            autoTable(doc, {
                startY: 40,
                head: [['Field', 'Value']],
                body,
                theme: 'striped',
                headStyles: { fillColor: [220, 38, 38] }
            });

            const filename = `IncidentReport_${str(report.incidentId)}.pdf`;
            doc.save(filename);
            toast.success('PDF Exported');
        } catch (error) {
            console.error('PDF export error:', error);
            toast.error('PDF Export Failed');
        }
    };

    const filteredIncidents = useMemo(() => {
        return incidents.filter(inc =>
            (inc.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                inc.incidentId?.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [incidents, searchQuery]);

    const columns = [
        {
            key: 'incidentId',
            label: 'ID',
            sortable: true,
            render: (val) => <Badge variant="default" className="font-black uppercase tracking-tighter">{val}</Badge>
        },
        {
            key: 'type',
            label: 'Type',
            sortable: true
        },
        {
            key: 'description',
            label: 'Short Description',
            sortable: true,
            render: (val) => <span className="line-clamp-2 font-medium">{(val || '').slice(0, 80)}{(val || '').length > 80 ? '…' : ''}</span>
        },
        {
            key: 'severity',
            label: 'Severity',
            sortable: true,
            render: (val) => {
                const variants = { 'Critical': 'danger', 'High': 'warning', 'Medium': 'info', 'Low': 'default' };
                return <Badge variant={variants[val]} className="uppercase font-black">{val}</Badge>;
            }
        },
        {
            key: 'date',
            label: 'Date',
            sortable: true,
            render: (val) => <span className="font-medium">{val ? new Date(val).toLocaleDateString() : '—'}</span>
        },
        {
            key: 'occuredAt',
            label: 'Date & Time',
            sortable: true,
            render: (val) => <span className="font-black text-gray-700 italic">{new Date(val).toLocaleString()}</span>
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (val) => {
                const variants = { 'Open': 'danger', 'Investigating': 'warning', 'Resolved': 'info', 'Closed': 'success' };
                return <Badge variant={variants[val]} className="uppercase font-black">{val || 'Open'}</Badge>;
            }
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: (_, row) => (
                <div className="flex items-center gap-2 flex-nowrap">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => { e.stopPropagation(); exportToPDF(row); }}
                        className="shrink-0"
                    >
                        <FileText size={14} className="text-blue-600 mr-1 shrink-0" />
                        PDF
                    </Button>
                    {row.status === 'Open' && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="shrink-0"
                            onClick={(e) => {
                                e.stopPropagation();
                                updateStatus(row._id, 'Investigating');
                            }}
                        >
                            <Search size={14} className="mr-1 shrink-0" />
                            Mark Investigating
                        </Button>
                    )}
                    {(row.status === 'Open' || row.status === 'Investigating') && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="shrink-0"
                            onClick={(e) => {
                                e.stopPropagation();
                                updateStatus(row._id, 'Resolved');
                            }}
                        >
                            <CheckCircle size={14} className="mr-1 shrink-0" />
                            Mark Resolved
                        </Button>
                    )}
                    <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
                </div>
            )
        }
    ];

    if (loading && incidents.length === 0) return <div className="p-20"><Loading /></div>;

    const stats = [
        { label: 'Open', value: incidents.filter(i => i.status === 'Open').length, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
        { label: 'Under Investigation', value: incidents.filter(i => i.status === 'Investigating').length, icon: Search, color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-100' },
        { label: 'Resolved This Month', value: incidents.filter(i => {
            if (i.status !== 'Resolved' && i.status !== 'Closed') return false;
            const d = new Date(i.updatedAt || i.date);
            const n = new Date();
            return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
        }).length, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
        { label: 'Total This Year', value: incidents.filter(i => new Date(i.date).getFullYear() === new Date().getFullYear()).length, icon: ShieldAlert, color: 'text-slate-800', bg: 'bg-slate-50', border: 'border-slate-200' },
    ];

    const mainContent = (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className={`${stat.bg} ${stat.border} border rounded-2xl p-5 shadow-[0_4px_14px_rgba(15,23,42,0.06)]`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">{stat.label}</p>
                                <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                            </div>
                            <div className="p-2.5 bg-white rounded-xl shadow-sm">
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/80">
                    <div className="flex flex-nowrap items-center gap-2 overflow-x-auto">
                        <select className="work-orders-select flex-shrink-0" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                            <option value="">All Types</option>
                            <option value="Equipment Failure">Equipment Failure</option>
                            <option value="Near Miss">Near Miss</option>
                            <option value="Accident">Accident</option>
                            <option value="Environmental">Environmental</option>
                            <option value="Security">Security</option>
                            <option value="Health/Medical">Health/Medical</option>
                        </select>
                        <select className="work-orders-select flex-shrink-0" value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)}>
                            <option value="">All Severity</option>
                            <option value="Minor">Minor</option>
                            <option value="Moderate">Moderate</option>
                            <option value="Serious">Serious</option>
                            <option value="Critical">Critical</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                        <select className="work-orders-select flex-shrink-0" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="">All Status</option>
                            <option value="Open">Open</option>
                            <option value="Investigating">Investigating</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Closed">Closed</option>
                        </select>
                        <input type="date" className="work-orders-select flex-shrink-0 w-auto" value={filterDateFrom} onChange={(e) => setFilterDateFrom(e.target.value)} />
                        <input type="date" className="work-orders-select flex-shrink-0 w-auto" value={filterDateTo} onChange={(e) => setFilterDateTo(e.target.value)} />
                        <div className="relative flex-1 min-w-[140px] flex-shrink-0">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <input type="text" placeholder="Search by ID or description..." className="work-orders-search w-full pl-9 pr-3 py-2 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center">
                        <Loading />
                        <p className="mt-4 text-slate-500 font-medium">Loading incidents...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <Table columns={columns} data={filteredIncidents} emptyMessage="No incidents reported for this vessel." variant="vessel" />
                    </div>
                )}
            </div>
        </>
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
                                        <ShieldAlert className="h-7 w-7 text-rose-400" />
                                    </div>
                                    <h1 className="text-white">INCIDENT REPORTING SYSTEM</h1>
                                </div>
                                <p className="text-slate-400 font-medium">Safety, environment & damage management</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(true)}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 shadow-lg transition-colors"
                            >
                                <Plus className="h-4 w-4" /> Report New Incident
                            </button>
                        </div>
                    </div>
                    {mainContent}
                </div>
                {/* Modals — shared for vessel view */}
                <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Report Incident" size="lg">
                    <form onSubmit={handleCreate} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Incident Type *</label>
                                <select required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                                    <option>Equipment Failure</option><option>Near Miss</option><option>Accident</option><option>Environmental</option><option>Security</option><option>Health/Medical</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Severity *</label>
                                <select required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium" value={formData.severity} onChange={(e) => setFormData({ ...formData, severity: e.target.value })}>
                                    <option>Minor</option><option>Moderate</option><option>Serious</option><option>Critical</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Location" placeholder="e.g. Engine Room, Deck 2..." value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                            <Input label="Date & Time" type="datetime-local" required value={formData.occuredAt} onChange={(e) => setFormData({ ...formData, occuredAt: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description *</label>
                            <textarea required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium min-h-[120px]" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Provide full details of what happened..." />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Root Cause (optional)</label>
                            <textarea className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium min-h-[80px]" value={formData.rootCause} onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })} placeholder="What caused the incident..." />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Corrective Action (optional)</label>
                            <textarea className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium min-h-[80px]" value={formData.correctiveAction} onChange={(e) => setFormData({ ...formData, correctiveAction: e.target.value })} placeholder="What was or will be done..." />
                        </div>
                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" variant="danger" className="flex-1">Submit Official Report</Button>
                        </div>
                    </form>
                </Modal>
                <Modal isOpen={showCloseModal} onClose={() => setShowCloseModal(false)} title="Mark Incident Resolved" size="md">
                    {!(user?.isStaff || user?.role === 'super_admin' || userType === 'vessel') ? (
                        <div className="p-8 text-center text-gray-500 font-bold uppercase italic">Only authorized personnel can resolve incidents.</div>
                    ) : (
                        <div className="space-y-6">
                            <div><p className="text-xs text-gray-500 font-medium">A resolution note is required before marking as Resolved.</p></div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Resolution Note *</label>
                                <textarea required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]" value={closureData.resolutionNote} onChange={(e) => setClosureData({ ...closureData, resolutionNote: e.target.value })} placeholder="How the incident was fully dealt with..." />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Upload (optional)</label>
                                <div className="flex items-center gap-2">
                                    <label className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 text-sm font-medium text-slate-700">
                                        <Upload className="h-4 w-4" />
                                        {closureData.resolutionFile ? closureData.resolutionFile.name : 'Choose file'}
                                        <input type="file" className="hidden" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(e) => setClosureData({ ...closureData, resolutionFile: e.target.files?.[0] || null })} />
                                    </label>
                                    {closureData.resolutionFile && <span className="text-xs text-slate-500 truncate max-w-[120px]">{closureData.resolutionFile.name}</span>}
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => setShowCloseModal(false)}>Cancel</Button>
                                <Button variant="primary" className="flex-1" disabled={!closureData.resolutionNote?.trim()} onClick={() => selectedIncident && updateStatus(selectedIncident._id, 'Resolved', closureData)}>Mark Resolved</Button>
                            </div>
                        </div>
                    )}
                </Modal>
                <Modal isOpen={showInvestigateModal} onClose={() => { setShowInvestigateModal(false); setInvestigateData({ note: '', file: null }); }} title="Mark Under Investigation" size="md">
                    {!(user?.isStaff || user?.role === 'super_admin' || userType === 'vessel') ? (
                        <div className="p-8 text-center text-gray-500 font-bold uppercase italic">Only authorized personnel can set status to Investigating.</div>
                    ) : (
                        <div className="space-y-6">
                            <div><p className="text-xs text-gray-500 font-medium">An investigation note is required when marking as Investigating.</p></div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Investigation Note *</label>
                                <textarea required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none min-h-[100px]" value={investigateData.note} onChange={(e) => setInvestigateData({ ...investigateData, note: e.target.value })} placeholder="Describe investigation steps or findings..." />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Upload (optional)</label>
                                <div className="flex items-center gap-2">
                                    <label className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 text-sm font-medium text-slate-700">
                                        <Upload className="h-4 w-4" />
                                        {investigateData.file ? investigateData.file.name : 'Choose file'}
                                        <input type="file" className="hidden" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(e) => setInvestigateData({ ...investigateData, file: e.target.files?.[0] || null })} />
                                    </label>
                                    {investigateData.file && <span className="text-xs text-slate-500 truncate max-w-[120px]">{investigateData.file.name}</span>}
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => { setShowInvestigateModal(false); setInvestigateData({ note: '', file: null }); }}>Cancel</Button>
                                <Button variant="primary" className="flex-1" disabled={!investigateData.note?.trim()} onClick={() => selectedIncident && updateStatus(selectedIncident._id, 'Investigating', { investigationNote: investigateData.note, investigationFile: investigateData.file })}>Mark Investigating</Button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        );
    }

    return (
        <MaintenanceLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 flex items-center uppercase italic tracking-tighter">
                            <ShieldAlert className="h-10 w-10 mr-4 text-red-600" />
                            Incident Reporting System
                        </h1>
                        <p className="text-gray-500 mt-1 font-bold text-sm uppercase tracking-widest opacity-60">Safety, Environment & Damage Management</p>
                    </div>
                    <Button variant="danger" icon={Plus} onClick={() => setShowModal(true)}>
                        Report New Incident
                    </Button>
                </div>
            }
        >
            <div className="space-y-8">
                {mainContent}

                {/* Modal */}
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title="Report Incident"
                    size="lg"
                >
                    <form onSubmit={handleCreate} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Incident Type *</label>
                                <select
                                    required
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                >
                                    <option>Equipment Failure</option>
                                    <option>Near Miss</option>
                                    <option>Accident</option>
                                    <option>Environmental</option>
                                    <option>Security</option>
                                    <option>Health/Medical</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Severity *</label>
                                <select
                                    required
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium"
                                    value={formData.severity}
                                    onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                                >
                                    <option>Minor</option>
                                    <option>Moderate</option>
                                    <option>Serious</option>
                                    <option>Critical</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Location"
                                placeholder="e.g. Engine Room, Deck 2..."
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                            <Input
                                label="Date & Time"
                                type="datetime-local"
                                required
                                value={formData.occuredAt}
                                onChange={(e) => setFormData({ ...formData, occuredAt: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description *</label>
                            <textarea
                                required
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium min-h-[120px]"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Provide full details of what happened..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Root Cause (optional)</label>
                            <textarea
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium min-h-[80px]"
                                value={formData.rootCause}
                                onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
                                placeholder="What caused the incident..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Corrective Action (optional)</label>
                            <textarea
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-medium min-h-[80px]"
                                value={formData.correctiveAction}
                                onChange={(e) => setFormData({ ...formData, correctiveAction: e.target.value })}
                                placeholder="What was or will be done..."
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" variant="danger" className="flex-1">Submit Official Report</Button>
                        </div>
                    </form>
                </Modal>
                {/* Resolve Modal — Resolution note required per spec */}
                <Modal
                    isOpen={showCloseModal}
                    onClose={() => setShowCloseModal(false)}
                    title="Mark Incident Resolved"
                    size="md"
                >
                    {!(user?.isStaff || user?.role === 'super_admin' || userType === 'vessel') ? (
                        <div className="p-8 text-center text-gray-500 font-bold uppercase italic">
                            Only authorized personnel can resolve incidents.
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div>
                                <p className="text-xs text-gray-500 font-medium">A resolution note is required before marking as Resolved.</p>
                            </div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Resolution Note *</label>
                                <textarea
                                    required
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                                    value={closureData.resolutionNote}
                                    onChange={(e) => setClosureData({ ...closureData, resolutionNote: e.target.value })}
                                    placeholder="How the incident was fully dealt with..."
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Upload (optional)</label>
                                <div className="flex items-center gap-2">
                                    <label className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 text-sm font-medium text-slate-700">
                                        <Upload className="h-4 w-4" />
                                        {closureData.resolutionFile ? closureData.resolutionFile.name : 'Choose file'}
                                        <input type="file" className="hidden" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(e) => setClosureData({ ...closureData, resolutionFile: e.target.files?.[0] || null })} />
                                    </label>
                                    {closureData.resolutionFile && <span className="text-xs text-slate-500 truncate max-w-[120px]">{closureData.resolutionFile.name}</span>}
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => setShowCloseModal(false)}>Cancel</Button>
                                <Button
                                    variant="primary"
                                    className="flex-1"
                                    disabled={!closureData.resolutionNote?.trim()}
                                    onClick={() => selectedIncident && updateStatus(selectedIncident._id, 'Resolved', closureData)}
                                >
                                    Mark Resolved
                                </Button>
                            </div>
                        </div>
                    )}
                </Modal>
                <Modal isOpen={showInvestigateModal} onClose={() => { setShowInvestigateModal(false); setInvestigateData({ note: '', file: null }); }} title="Mark Under Investigation" size="md">
                    {!(user?.isStaff || user?.role === 'super_admin' || userType === 'vessel') ? (
                        <div className="p-8 text-center text-gray-500 font-bold uppercase italic">Only authorized personnel can set status to Investigating.</div>
                    ) : (
                        <div className="space-y-6">
                            <div><p className="text-xs text-gray-500 font-medium">An investigation note is required when marking as Investigating.</p></div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Investigation Note *</label>
                                <textarea required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none min-h-[100px]" value={investigateData.note} onChange={(e) => setInvestigateData({ ...investigateData, note: e.target.value })} placeholder="Describe investigation steps or findings..." />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700">Upload (optional)</label>
                                <div className="flex items-center gap-2">
                                    <label className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 text-sm font-medium text-slate-700">
                                        <Upload className="h-4 w-4" />
                                        {investigateData.file ? investigateData.file.name : 'Choose file'}
                                        <input type="file" className="hidden" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(e) => setInvestigateData({ ...investigateData, file: e.target.files?.[0] || null })} />
                                    </label>
                                    {investigateData.file && <span className="text-xs text-slate-500 truncate max-w-[120px]">{investigateData.file.name}</span>}
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => { setShowInvestigateModal(false); setInvestigateData({ note: '', file: null }); }}>Cancel</Button>
                                <Button variant="primary" className="flex-1" disabled={!investigateData.note?.trim()} onClick={() => selectedIncident && updateStatus(selectedIncident._id, 'Investigating', { investigationNote: investigateData.note, investigationFile: investigateData.file })}>Mark Investigating</Button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </MaintenanceLayout>
    );
};

export default IncidentReports;
