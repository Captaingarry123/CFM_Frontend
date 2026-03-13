import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import {
    FileCheck,
    Plus,
    Search,
    ShieldCheck,
    Clock,
    AlertTriangle,
    Download,
    Calendar,
    ChevronRight,
    Filter
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';

const ComplianceTracker = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [certs, setCerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        certificateNumber: '',
        issuingAuthority: '',
        issueDate: '',
        expiryDate: '',
        type: 'Certificate'
    });

    const vesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';

    useEffect(() => {
        if (vesselId) {
            loadCerts();
        }
    }, [vesselId]);

    const loadCerts = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/compliance-certs`);
            setCerts(response.data);
        } catch (error) {
            toast.error('Failed to load compliance certificates');
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadReport = async () => {
        try {
            const response = await api.get(`/maintenance/vessels/${vesselId}/compliance/report`, {
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `ComplianceReport_${vesselId}.xlsx`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            toast.success('Audit report downloaded successfully');
        } catch (error) {
            toast.error('Failed to download audit report');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/maintenance/compliance-certs', { ...formData, vessel: vesselId });
            toast.success('Certificate added successfully');
            setShowModal(false);
            loadCerts();
        } catch (error) {
            toast.error('Failed to save certificate');
        }
    };

    const getStatusInfo = (expiryDate, type) => {
        const today = new Date();
        const expiry = new Date(expiryDate);
        const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
        const threshold = (type === 'Class Survey' || type === 'Dry Dock') ? 90 : 30;

        if (diffDays < 0) return { label: 'Expired', variant: 'danger', icon: AlertTriangle, status: 'Overdue' };
        if (diffDays < threshold) return { label: 'Expiring Soon', variant: 'warning', icon: Clock, status: 'Expiring' };
        return { label: 'Valid', variant: 'success', icon: ShieldCheck, status: 'Good' };
    };

    const complianceStats = useMemo(() => {
        const valid = certs.filter(c => getStatusInfo(c.expiryDate, c.type).status === 'Good').length;
        const total = certs.length || 1;
        const score = Math.round((valid / total) * 100);
        return {
            score,
            valid,
            expiring: certs.filter(c => getStatusInfo(c.expiryDate, c.type).status === 'Expiring').length,
            expired: certs.filter(c => getStatusInfo(c.expiryDate, c.type).status === 'Overdue').length
        };
    }, [certs]);

    const chartData = [
        { name: 'Valid', value: complianceStats.score, color: '#10b981' },
        { name: 'Remaining', value: 100 - complianceStats.score, color: '#f3f4f6' }
    ];

    const filteredCerts = useMemo(() => {
        return certs.filter(c =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [certs, searchQuery]);

    const columns = [
        {
            key: 'name',
            label: 'Certificate Name',
            sortable: true,
            render: (val) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <FileCheck size={16} />
                    </div>
                    <span className="font-bold text-gray-900 uppercase italic whitespace-nowrap">{val}</span>
                </div>
            )
        },
        { key: 'certificateNumber', label: 'Doc Number', sortable: true },
        {
            key: 'issuingAuthority',
            label: 'Authority',
            sortable: true,
            render: (val) => <span className="text-xs font-black text-gray-400 uppercase italic underline decoration-blue-100 decoration-4">{val}</span>
        },
        {
            key: 'expiryDate',
            label: 'Expiry',
            sortable: true,
            render: (val) => <span className="font-black text-gray-700 italic">{new Date(val).toLocaleDateString()}</span>
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (_, row) => {
                const status = getStatusInfo(row.expiryDate, row.type);
                return (
                    <Badge variant={status.variant} size="sm" className="uppercase font-black flex items-center gap-1 w-fit">
                        <status.icon size={12} />
                        {status.label}
                    </Badge>
                );
            }
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: () => <Button variant="ghost" size="sm" icon={Download} />
        }
    ];

    if (loading && certs.length === 0) return <div className="p-20"><Loading /></div>;

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <ShieldCheck className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Compliance Tracker
                    </h1>
                </div>
            }
        >
            <div className="space-y-8">
                {/* Secondary Header / Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Statutory Certificates & Surveys</p>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" icon={Download} onClick={handleDownloadReport}>
                            Export Audit
                        </Button>
                        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
                            Register Certificate
                        </Button>
                    </div>
                </div>

                {/* Overview Stats & Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Ring Chart Card */}
                    <Card className="flex flex-col items-center justify-center p-8 bg-gray-900 border-none shadow-xl text-white overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500"></div>
                        <div className="relative w-48 h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={0}
                                        dataKey="value"
                                        stroke="none"
                                        startAngle={90}
                                        endAngle={-270}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-black italic">{complianceStats.score}%</span>
                                <span className="text-[8px] font-black uppercase tracking-widest opacity-40">Comp. Score</span>
                            </div>
                        </div>
                        <div className="mt-4 text-center">
                            <p className="text-xs font-bold text-emerald-400 uppercase italic">Vessel is Class Compliant</p>
                        </div>
                    </Card>

                    {/* Counter Cards */}
                    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Card className="border-none shadow-sm flex flex-col justify-center">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Valid Documents</p>
                                <ShieldCheck className="text-emerald-500 h-4 w-4" />
                            </div>
                            <p className="text-4xl font-black italic text-gray-900">{complianceStats.valid}</p>
                            <div className="mt-4 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${(complianceStats.valid / (certs.length || 1)) * 100}%` }}></div>
                            </div>
                        </Card>

                        <Card className="border-none shadow-sm flex flex-col justify-center">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Expiring / Overdue</p>
                                <AlertTriangle className="text-orange-500 h-4 w-4" />
                            </div>
                            <p className="text-4xl font-black italic text-orange-500">{complianceStats.expiring + complianceStats.expired}</p>
                            <div className="mt-4 flex gap-2">
                                <Badge variant="warning" size="sm" className="font-black italic uppercase">Soon: {complianceStats.expiring}</Badge>
                                <Badge variant="danger" size="sm" className="font-black italic uppercase">Expired: {complianceStats.expired}</Badge>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Main Content */}
                <Card noPadding>
                    <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/50">
                        <h2 className="text-lg font-black text-gray-900 uppercase italic">Statutory Document Registry</h2>
                        <div className="flex items-center gap-4">
                            <div className="relative w-full md:w-72">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Filter results..."
                                    className="w-full pl-10 pr-4 py-2 bg-white border rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <Button variant="outline" size="sm" icon={Filter}>Filter</Button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-20"><Loading /></div>
                    ) : (
                        <Table
                            columns={columns}
                            data={filteredCerts}
                            emptyMessage="No certificates found on record."
                        />
                    )}
                </Card>

                {/* Modal */}
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title="Register Statutory Certificate"
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Certificate Name"
                            required
                            placeholder="e.g. Safety Management Certificate"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Document Number"
                                required
                                value={formData.certificateNumber}
                                onChange={e => setFormData({ ...formData, certificateNumber: e.target.value })}
                            />
                            <Input
                                label="Issuing Authority"
                                required
                                placeholder="e.g. ClassNK / ABS"
                                value={formData.issuingAuthority}
                                onChange={e => setFormData({ ...formData, issuingAuthority: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Issue Date"
                                type="date"
                                required
                                value={formData.issueDate}
                                onChange={e => setFormData({ ...formData, issueDate: e.target.value })}
                            />
                            <Input
                                label="Expiry Date"
                                type="date"
                                required
                                value={formData.expiryDate}
                                onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Certification Type</label>
                            <select
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                value={formData.type}
                                onChange={e => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option>Certificate</option>
                                <option>Class Survey</option>
                                <option>Safety Inspection</option>
                                <option>Dry Dock</option>
                            </select>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">Register Document</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MaintenanceLayout>
    );
};

export default ComplianceTracker;
