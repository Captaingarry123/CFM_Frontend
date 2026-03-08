import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
    ShieldCheck,
    FileCheck,
    AlertCircle,
    Calendar,
    Search,
    Download,
    CheckCircle,
    Clock,
    Filter,
    ArrowUpRight,
    TrendingDown,
    ChevronRight,
    FileText
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading } from '../../components/common';

const AdminComplianceCenter = () => {
    const [stats, setStats] = useState({
        totalCerts: 450,
        expiring30: 24,
        expired: 8,
        complianceScore: 94
    });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [complianceData, setComplianceData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadCompliance();
    }, []);

    const loadCompliance = async () => {
        try {
            setLoading(true);
            const res = await api.get('/maintenance/global-compliance');
            setStats({
                totalCerts: res.data.totalCerts,
                expiring30: res.data.expiring30,
                expired: res.data.expired,
                complianceScore: res.data.complianceScore
            });
            setComplianceData(res.data.detailedCerts);
        } catch (error) {
            toast.error('Failed to load global compliance data');
        } finally {
            setLoading(false);
        }
    };

    const filteredData = useMemo(() => {
        let data = complianceData;
        if (activeTab === 'Expiring') data = data.filter(d => d.status === 'Expiring Soon');
        if (activeTab === 'Expired') data = data.filter(d => d.status === 'Expired');

        return data.filter(row =>
            row.vessel.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.cert.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.client.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [complianceData, searchQuery, activeTab]);

    const columns = [
        {
            key: 'vessel',
            label: 'Client & Vessel',
            sortable: true,
            render: (val, row) => (
                <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">{row.client}</p>
                    <p className="text-sm font-black text-gray-900 uppercase italic whitespace-nowrap">{val}</p>
                </div>
            )
        },
        {
            key: 'cert',
            label: 'Certificate Type',
            sortable: true,
            render: (val) => <span className="text-sm font-black text-blue-600 uppercase italic underline decoration-blue-100 decoration-2">{val}</span>
        },
        {
            key: 'expiry',
            label: 'Expiration Date',
            sortable: true,
            align: 'center',
            render: (val, row) => (
                <span className={`text-sm font-black italic ${row.status === 'Expired' ? 'text-red-600' : 'text-gray-700'}`}>
                    {new Date(val).toLocaleDateString()}
                </span>
            )
        },
        {
            key: 'status',
            label: 'Safety Status',
            sortable: true,
            align: 'center',
            render: (val) => {
                const variants = { 'Valid': 'success', 'Expired': 'danger', 'Expiring Soon': 'warning' };
                return <Badge variant={variants[val]} size="sm" className="uppercase font-black italic">{val}</Badge>;
            }
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: (val, row) => (
                <Button
                    variant="ghost"
                    size="sm"
                    icon={ArrowUpRight}
                    onClick={() => navigate(`/admin/vessels/${row.vesselId}/maintenance`)}
                />
            )
        }
    ];

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 flex items-center uppercase italic tracking-tighter">
                        <FileCheck className="h-10 w-10 mr-4 text-green-600" />
                        Global Compliance
                    </h1>
                    <p className="text-gray-500 mt-1 font-bold text-sm uppercase tracking-widest opacity-60">Fleet Certificate & Audit Management</p>
                </div>
                <Button variant="danger" icon={FileText}>Generate Audit Report</Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Compliance score', value: `${stats.complianceScore}%`, icon: ShieldCheck, color: 'text-blue-600', trend: '+2.1%', up: true },
                    { label: 'Expirations (30d)', value: stats.expiring30, icon: Clock, color: 'text-orange-500', trend: 'High', up: false },
                    { label: 'Expired docs', value: stats.expired, icon: AlertCircle, color: 'text-red-600', trend: '-12%', up: true },
                    { label: 'Statutory docs', value: stats.totalCerts, icon: FileCheck, color: 'text-gray-900', trend: 'Fleet', up: true },
                ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-xl">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            <Badge variant={stat.up ? 'success' : 'danger'} size="sm" className="font-black">{stat.trend}</Badge>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 italic">{stat.label}</p>
                        <p className={`text-3xl font-black italic uppercase ${stat.color}`}>{stat.value}</p>
                    </Card>
                ))}
            </div>

            {/* Main Table Content */}
            <Card noPadding>
                <div className="p-4 border-b flex flex-col md:flex-row gap-8 items-center justify-between bg-gray-50/50">
                    <div className="flex bg-white p-1 rounded-xl border">
                        {['All', 'Expiring', 'Expired', 'Audits'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase italic transition-all ${activeTab === tab ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search fleet registry..."
                                className="w-full pl-10 pr-4 py-2 bg-white border rounded-lg text-sm font-medium focus:ring-2 focus:ring-green-500 outline-none transition-all"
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
                        data={filteredData}
                        emptyMessage="No matching compliance records found."
                    />
                )}
            </Card>
        </div>
    );
};

export default AdminComplianceCenter;
