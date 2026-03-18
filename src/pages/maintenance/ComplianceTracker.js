import React, { useState, useEffect, useMemo, useRef } from 'react';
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
    Upload
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import '../vessel/DailyCrewList.css';

const ComplianceTracker = () => {
    const { user, userType } = useAuth();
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
        type: 'Certificate',
        documentUrl: ''
    });
    const [uploadingDocument, setUploadingDocument] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState('');
    const fileInputRef = useRef(null);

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
            const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            const dateStr = new Date().toISOString().split('T')[0];
            link.setAttribute('download', `ComplianceReport_${vesselId}_${dateStr}.xlsx`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            toast.success('Audit report downloaded as Excel');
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
            setFormData({
                name: '',
                certificateNumber: '',
                issuingAuthority: '',
                issueDate: '',
                expiryDate: '',
                type: 'Certificate',
                documentUrl: ''
            });
            setUploadedFileName('');
            loadCerts();
        } catch (error) {
            toast.error('Failed to save certificate');
        }
    };

    const handleUploadDocument = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            setUploadingDocument(true);
            const payload = new FormData();
            payload.append('file', file);
            const { data } = await api.post('/maintenance/compliance-certs/upload', payload, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setFormData((prev) => ({ ...prev, documentUrl: data?.url || '' }));
            setUploadedFileName(file.name);
            toast.success('Document uploaded successfully');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to upload document');
        } finally {
            setUploadingDocument(false);
            if (e.target) e.target.value = '';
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
                const StatusIcon = status.icon;
                return (
                    <Badge variant={status.variant} size="sm" className="uppercase font-black flex items-center gap-1 w-fit">
                        {StatusIcon ? <StatusIcon size={12} /> : null}
                        {status.label}
                    </Badge>
                );
            }
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: () => <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
        }
    ];

    const isVessel = userType === 'vessel';

    const mainContent = (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Score card */}
                <div className={isVessel ? 'compliance-score-card' : 'rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] p-8 overflow-hidden relative'}>
                    {!isVessel && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-emerald-500 to-sky-500" />}
                    <div className={isVessel ? 'score-ring-wrap' : 'relative w-48 h-48 mx-auto'}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={chartData} cx="50%" cy="50%" innerRadius={isVessel ? 38 : 60} outerRadius={isVessel ? 54 : 80} paddingAngle={0} dataKey="value" stroke="none" startAngle={90} endAngle={-270}>
                                    {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={isVessel ? 'score-value' : 'text-4xl font-extrabold'}>{complianceStats.score}%</span>
                            <span className={isVessel ? 'score-label' : 'text-xs font-semibold uppercase tracking-wide text-slate-400'}>Comp. Score</span>
                        </div>
                    </div>
                    {isVessel ? (
                        <div className="text-center mt-2">
                            <span className="compliant-badge">
                                <ShieldCheck className="h-4 w-4" /> Vessel is Class Compliant
                            </span>
                        </div>
                    ) : (
                        <p className="mt-4 text-center text-sm font-semibold text-emerald-400">Vessel is Class Compliant</p>
                    )}
                </div>
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className={isVessel ? 'compliance-stat-card valid-card' : 'rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] p-6 flex flex-col justify-center'}>
                        {isVessel ? (
                            <>
                                <div className="stat-icon-wrap"><ShieldCheck className="h-5 w-5" /></div>
                                <p className="stat-label">Valid Documents</p>
                            </>
                        ) : (
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Valid Documents</p>
                                <ShieldCheck className="text-emerald-500 h-4 w-4" />
                            </div>
                        )}
                        <p className={isVessel ? 'stat-number' : 'text-4xl font-extrabold text-slate-800'}>{complianceStats.valid}</p>
                        <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${(complianceStats.valid / (certs.length || 1)) * 100}%` }} />
                        </div>
                    </div>
                    <div className={isVessel ? 'compliance-stat-card expiring-card' : 'rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] p-6 flex flex-col justify-center'}>
                        {isVessel ? (
                            <>
                                <div className="stat-icon-wrap"><AlertTriangle className="h-5 w-5" /></div>
                                <p className="stat-label">Expiring / Overdue</p>
                            </>
                        ) : (
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Expiring / Overdue</p>
                                <AlertTriangle className="text-orange-500 h-4 w-4" />
                            </div>
                        )}
                        <p className={isVessel ? 'stat-number' : 'text-4xl font-extrabold text-orange-500'} style={isVessel ? { color: '#ea580c' } : undefined}>{complianceStats.expiring + complianceStats.expired}</p>
                        <div className="mt-4 flex gap-2">
                            <Badge variant="warning" size="sm" className="font-semibold uppercase">Soon: {complianceStats.expiring}</Badge>
                            <Badge variant="danger" size="sm" className="font-semibold uppercase">Expired: {complianceStats.expired}</Badge>
                        </div>
                    </div>
                </div>
            </div>

            <div className={isVessel ? 'mt-8 compliance-registry-card' : 'mt-8 rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden'}>
                <div className={isVessel ? 'registry-toolbar' : 'p-4 border-b border-slate-100 bg-slate-50/80 flex flex-col md:flex-row gap-4 items-center justify-between'}>
                    <h2 className={isVessel ? 'registry-title' : 'text-lg font-bold text-slate-800'}>Statutory Document Registry</h2>
                    <div className="flex items-center gap-3 flex-wrap">
                        {isVessel ? (
                            <div className="registry-search-wrap">
                                <Search className="h-4 w-4" />
                                <input
                                    type="text"
                                    placeholder="Filter results..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        ) : (
                            <>
                                <div className="relative w-full md:w-72">
                                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                                    <input
                                        type="text"
                                        placeholder="Filter results..."
                                        className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <Button variant="outline" size="sm"><Search className="h-4 w-4 mr-1.5" /> Filter</Button>
                            </>
                        )}
                    </div>
                </div>
                {loading ? <div className="py-20"><Loading /></div> : (
                    <div className="overflow-x-auto">
                        <Table columns={columns} data={filteredCerts} emptyMessage="No certificates found on record." variant={userType === 'vessel' ? 'vessel' : 'default'} />
                    </div>
                )}
            </div>
        </>
    );

    const modalBlock = (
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
                            <input
                                ref={fileInputRef}
                                type="file"
                                className="hidden"
                                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx"
                                onChange={handleUploadDocument}
                            />
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploadingDocument}
                            >
                                <Upload className="h-4 w-4 mr-2" />
                                {uploadingDocument ? 'Uploading...' : 'Upload Document'}
                            </Button>
                            <Button type="submit" className="flex-1">Register Document</Button>
                        </div>
                        {uploadedFileName && (
                            <p className="text-xs text-emerald-700 font-medium pt-1">
                                Uploaded: {uploadedFileName}
                            </p>
                        )}
                    </form>
                </Modal>
    );

    if (userType === 'vessel') {
        return (
            <div className="daily-crew-list-container compliance-page w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 bg-slate-50/50 min-h-screen">
                <header className="compliance-hero-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                    <div>
                        <h1>COMPLIANCE TRACKER</h1>
                        <p className="compliance-subtitle">Statutory certificates & surveys</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 relative z-10">
                        <Button type="button" className="btn-export" onClick={handleDownloadReport}><Download className="h-4 w-4 mr-2" /> Export Audit</Button>
                        <Button type="button" className="btn-register" onClick={() => setShowModal(true)}><Plus className="h-4 w-4 mr-2" /> Register Certificate</Button>
                    </div>
                </header>
                <div className="mt-8">{mainContent}</div>
                {modalBlock}
            </div>
        );
    }

    return (
        <MaintenanceLayout header={<div className="flex items-center py-3"><ShieldCheck className="h-8 w-8 mr-3 text-blue-600" /><h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">Compliance Tracker</h1></div>}>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Statutory Certificates & Surveys</p>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" onClick={handleDownloadReport}><Download className="h-4 w-4 mr-2" /> Export Audit</Button>
                        <Button variant="primary" onClick={() => setShowModal(true)}><Plus className="h-4 w-4 mr-2" /> Register Certificate</Button>
                    </div>
                </div>
                {mainContent}
                {modalBlock}
            </div>
        </MaintenanceLayout>
    );
};

export default ComplianceTracker;
