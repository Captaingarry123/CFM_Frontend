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
    Filter
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';

const IncidentReports = () => {
    const { user, userType } = useAuth();
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showCloseModal, setShowCloseModal] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [closureData, setClosureData] = useState({ resolutionNote: '' });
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

    const updateStatus = async (id, status, data = null) => {
        try {
            if (status === 'Resolved' && !data?.resolutionNote) {
                setSelectedIncident(incidents.find(i => i._id === id));
                setClosureData({ resolutionNote: '' });
                setShowCloseModal(true);
                return;
            }
            await api.patch(`/maintenance/incidents/${id}/status`, {
                status,
                resolutionNote: data?.resolutionNote
            });
            toast.success(`Incident status updated to ${status}`);
            setShowCloseModal(false);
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
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                            e.stopPropagation();
                            exportToPDF(row);
                        }}
                    >
                        <FileText size={14} className="text-blue-600 mr-1" />
                        PDF
                    </Button>
                    {(row.status !== 'Resolved' && row.status !== 'Closed') && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                updateStatus(row._id, 'Resolved');
                            }}
                        >
                            Mark Resolved
                        </Button>
                    )}
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
            )
        }
    ];

    if (loading && incidents.length === 0) return <div className="p-20"><Loading /></div>;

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

                {/* Summary Grid — Spec: Open, Under Investigation, Resolved This Month, Total This Year */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Open', value: incidents.filter(i => i.status === 'Open').length, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
                        { label: 'Under Investigation', value: incidents.filter(i => i.status === 'Investigating').length, icon: Search, color: 'text-blue-600', bg: 'bg-blue-50' },
                        { label: 'Resolved This Month', value: incidents.filter(i => {
                            if (i.status !== 'Resolved' && i.status !== 'Closed') return false;
                            const d = new Date(i.updatedAt || i.date);
                            const n = new Date();
                            return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
                        }).length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
                        { label: 'Total This Year', value: incidents.filter(i => new Date(i.date).getFullYear() === new Date().getFullYear()).length, icon: ShieldAlert, color: 'text-gray-900', bg: 'bg-gray-50' },
                    ].map((stat, i) => (
                        <Card key={i} className={`${stat.bg} border-none`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                                    <p className={`text-3xl font-black italic ${stat.color}`}>{stat.value}</p>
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
                            <select className="border rounded-lg px-2 py-1.5 text-xs font-medium bg-white" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                                <option value="">All Types</option>
                                <option value="Equipment Failure">Equipment Failure</option>
                                <option value="Near Miss">Near Miss</option>
                                <option value="Accident">Accident</option>
                                <option value="Environmental">Environmental</option>
                                <option value="Security">Security</option>
                                <option value="Health/Medical">Health/Medical</option>
                            </select>
                            <select className="border rounded-lg px-2 py-1.5 text-xs font-medium bg-white" value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)}>
                                <option value="">All Severity</option>
                                <option value="Minor">Minor</option>
                                <option value="Moderate">Moderate</option>
                                <option value="Serious">Serious</option>
                                <option value="Critical">Critical</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                            <select className="border rounded-lg px-2 py-1.5 text-xs font-medium bg-white" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                                <option value="">All Status</option>
                                <option value="Open">Open</option>
                                <option value="Investigating">Investigating</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                            </select>
                            <input type="date" className="border rounded-lg px-2 py-1.5 text-xs bg-white" value={filterDateFrom} onChange={(e) => setFilterDateFrom(e.target.value)} />
                            <input type="date" className="border rounded-lg px-2 py-1.5 text-xs bg-white" value={filterDateTo} onChange={(e) => setFilterDateTo(e.target.value)} />
                            <div className="relative flex-1 min-w-[160px]">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input type="text" placeholder="Search by ID or description..." className="w-full pl-10 pr-4 py-2 bg-white border rounded-lg text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-20"><Loading /></div>
                    ) : (
                        <Table
                            columns={columns}
                            data={filteredIncidents}
                            emptyMessage="No incidents reported for this vessel."
                        />
                    )}
                </Card>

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
            </div>
        </MaintenanceLayout>
    );
};

export default IncidentReports;
