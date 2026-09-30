import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { getAuthToken } from '../../utils/authStorage';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import { ShieldCheck, ChevronLeft, Download, Filter, Ship } from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import toast from 'react-hot-toast';

const ComplianceScoreDetail = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const navigate = useNavigate();
    const [complianceData, setComplianceData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [filterVesselName, setFilterVesselName] = useState('');
    const [filterScoreRange, setFilterScoreRange] = useState('all');
    const [filterHasExpiring, setFilterHasExpiring] = useState(false);
    const [filterHasExpired, setFilterHasExpired] = useState(false);
    const [exporting, setExporting] = useState(false);

    useEffect(() => {
        loadComplianceData();
    }, []);

    const loadComplianceData = async () => {
        try {
            setLoading(true);
            const response = await api.get('/maintenance/fleet-compliance-detail');
            setComplianceData(response.data || []);
        } catch (error) {
            console.error('Failed to load compliance details');
            toast.error('Failed to load compliance details');
        } finally {
            setLoading(false);
        }
    };

    const filteredData = useMemo(() => {
        let list = [...(complianceData || [])];
        const name = (filterVesselName || '').trim().toLowerCase();
        if (name) list = list.filter(r => (r.vesselName || '').toLowerCase().includes(name));
        if (filterScoreRange === 'low') list = list.filter(r => (r.overallScore || 0) < 70);
        if (filterScoreRange === 'medium') list = list.filter(r => { const s = r.overallScore || 0; return s >= 70 && s < 90; });
        if (filterScoreRange === 'high') list = list.filter(r => (r.overallScore || 0) >= 90);
        if (filterHasExpiring) list = list.filter(r => (r.expiringSoon || 0) > 0);
        if (filterHasExpired) list = list.filter(r => (r.expired || 0) > 0);
        return list;
    }, [complianceData, filterVesselName, filterScoreRange, filterHasExpiring, filterHasExpired]);

    const hasActiveFilters = filterVesselName.trim() || filterScoreRange !== 'all' || filterHasExpiring || filterHasExpired;

    const clearFilters = () => {
        setFilterVesselName('');
        setFilterScoreRange('all');
        setFilterHasExpiring(false);
        setFilterHasExpired(false);
        setShowFilterModal(false);
    };

    const handleExportFullHistory = async () => {
        try {
            setExporting(true);
            const token = getAuthToken();
            const baseURL = api.defaults.baseURL || '';
            const url = `${baseURL}/maintenance/fleet-reports/download?reportType=Compliance&format=excel`;
            const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
            if (!res.ok) throw new Error('Export failed');
            const blob = await res.blob();
            const filename = `Fleet_Compliance_History_${new Date().toISOString().split('T')[0]}.xlsx`;
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = filename;
            a.click();
            URL.revokeObjectURL(a.href);
            toast.success('Export downloaded.');
        } catch (err) {
            console.error('Export error', err);
            toast.error(err.response?.data?.message || 'Failed to export.');
        } finally {
            setExporting(false);
        }
    };

    const columns = [
        {
            key: 'vesselName',
            label: 'Vessel',
            sortable: true,
            render: (val) => (
                <div className="flex items-center gap-2">
                    <Ship size={14} className="text-blue-500" />
                    <span className="font-black uppercase italic text-gray-900">{val}</span>
                </div>
            )
        },
        {
            key: 'overallScore',
            label: 'Compliance Score',
            sortable: true,
            render: (val) => (
                <div className="flex items-center gap-2 w-full max-w-[150px]">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full ${val < 70 ? 'bg-red-500' : (val < 90 ? 'bg-orange-500' : 'bg-green-500')}`}
                            style={{ width: `${val}%` }}
                        ></div>
                    </div>
                    <span className="text-[10px] font-black">{val}%</span>
                </div>
            )
        },
        { key: 'validCerts', label: 'Valid Certs', align: 'center' },
        { key: 'expiringSoon', label: 'Expiring Soon', align: 'center', render: (val) => <Badge variant={val > 0 ? 'warning' : 'default'}>{val}</Badge> },
        { key: 'expired', label: 'Expired', align: 'center', render: (val) => <Badge variant={val > 0 ? 'danger' : 'default'}>{val}</Badge> }
    ];

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Button variant="ghost" size="sm" icon={ChevronLeft} onClick={() => navigate(-1)} className="mr-4" />
                    <ShieldCheck className="h-8 w-8 mr-3 text-green-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Fleet Compliance Detail
                    </h1>
                </div>
            }
        >
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Full Fleet Certification Audit</p>
                    <Button variant="outline" icon={Download} onClick={handleExportFullHistory} disabled={exporting || loading}>
                        {exporting ? 'Exporting...' : 'Export Full History'}
                    </Button>
                </div>

                <Card noPadding>
                    <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center flex-wrap gap-2">
                        <h2 className="text-sm font-black text-gray-900 uppercase italic">Vessel Certification Health</h2>
                        <div className="flex items-center gap-2">
                            {hasActiveFilters && (
                                <Button variant="ghost" size="sm" onClick={clearFilters}>Clear filters</Button>
                            )}
                            <Button variant="outline" size="sm" icon={Filter} onClick={() => setShowFilterModal(true)}>
                                Filter Fleet
                            </Button>
                        </div>
                    </div>
                    {loading ? <div className="p-20"><Loading /></div> : (
                        <Table
                            columns={columns}
                            data={filteredData}
                            emptyMessage={hasActiveFilters ? 'No vessels match the current filters.' : 'No compliance data available.'}
                        />
                    )}
                </Card>
            </div>

            <Modal isOpen={showFilterModal} onClose={() => setShowFilterModal(false)} title="Filter Fleet" size="md">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Vessel name</label>
                        <Input
                            type="text"
                            placeholder="Search by vessel name..."
                            value={filterVesselName}
                            onChange={(e) => setFilterVesselName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Compliance score</label>
                        <select
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                            value={filterScoreRange}
                            onChange={(e) => setFilterScoreRange(e.target.value)}
                        >
                            <option value="all">All</option>
                            <option value="low">Below 70%</option>
                            <option value="medium">70% – 90%</option>
                            <option value="high">90% and above</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={filterHasExpiring}
                                onChange={(e) => setFilterHasExpiring(e.target.checked)}
                                className="rounded border-gray-300"
                            />
                            <span className="text-sm text-gray-700">Has expiring soon</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={filterHasExpired}
                                onChange={(e) => setFilterHasExpired(e.target.checked)}
                                className="rounded border-gray-300"
                            />
                            <span className="text-sm text-gray-700">Has expired certs</span>
                        </label>
                    </div>
                    <div className="flex justify-end gap-2 pt-2 border-t">
                        <Button variant="outline" onClick={clearFilters}>Clear all</Button>
                        <Button variant="primary" onClick={() => setShowFilterModal(false)}>Apply</Button>
                    </div>
                </div>
            </Modal>
        </MaintenanceLayout>
    );
};

export default ComplianceScoreDetail;
