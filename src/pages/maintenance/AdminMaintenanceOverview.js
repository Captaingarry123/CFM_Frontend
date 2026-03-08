import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
    ShieldCheck,
    Ship,
    AlertTriangle,
    CheckCircle,
    Clock,
    BarChart3,
    Search,
    ChevronRight,
    Filter,
    FileText,
    TrendingUp
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading } from '../../components/common';

const AdminMaintenanceOverview = () => {
    const [stats, setStats] = useState({
        totalShips: 0,
        activeWorkOrders: 0,
        criticalFailures: 0,
        pendingAudits: 0
    });
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const statsRes = await api.get('/maintenance/global-stats');
            setClients(statsRes.data.clientStatus);
            setStats({
                totalShips: statsRes.data.totalShips,
                activeWorkOrders: statsRes.data.activeWorkOrders,
                criticalFailures: statsRes.data.criticalFailures,
                pendingAudits: statsRes.data.pendingAudits
            });
        } catch (error) {
            toast.error('Failed to load global maintenance overview');
        } finally {
            setLoading(false);
        }
    };

    const filteredClients = useMemo(() => {
        return clients.filter(c =>
            c.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.clientId?.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [clients, searchQuery]);

    const columns = [
        {
            key: 'companyName',
            label: 'Client / Company',
            sortable: true,
            render: (val, row) => (
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center font-black text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        {val?.charAt(0) || 'C'}
                    </div>
                    <div>
                        <h3 className="text-sm font-black text-gray-900 uppercase italic whitespace-nowrap">{val}</h3>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ID: {row.clientId || 'N/A'}</p>
                    </div>
                </div>
            )
        },
        {
            key: 'fleetCompliance',
            label: 'Fleet Size',
            sortable: true,
            render: (val, row) => (
                <div className="flex items-center gap-2">
                    <span className="text-sm font-black italic text-blue-600">{row.fleetSize} Vessels</span>
                </div>
            )
        },
        {
            key: 'criticalTasks',
            label: 'Critical / Open WOs',
            sortable: true,
            render: (val, row) => (
                <div className="flex flex-col">
                    <span className="text-xs font-black italic text-red-600 uppercase">{row.criticalFailures} Critical</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{row.activeWorkOrders} Active Jobs</span>
                </div>
            )
        },
        {
            key: 'momsStatus',
            label: 'MOMS Module',
            sortable: true,
            render: (val) => <Badge variant="success" size="sm" className="uppercase font-black italic">{val}</Badge>
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: (val, row) => (
                <Button
                    variant="ghost"
                    size="sm"
                    icon={ChevronRight}
                    onClick={() => navigate(`/admin/clients/${row._id}/maintenance`)}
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
                        <ShieldCheck className="h-10 w-10 mr-4 text-blue-600" />
                        Maintenance Oversight
                    </h1>
                    <p className="text-gray-500 mt-1 font-bold text-sm uppercase tracking-widest opacity-60">Global Fleet MOMS & PMS Status</p>
                </div>
                <Button variant="outline" icon={RefreshCw} onClick={loadData} loading={loading}>Refresh Data</Button>
            </div>

            {/* Global Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Monitored fleet', value: stats.totalShips, icon: Ship, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Global work orders', value: stats.activeWorkOrders, icon: TrendingUp, color: 'text-gray-900', bg: 'bg-gray-50' },
                    { label: 'Critical failures', value: stats.criticalFailures, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
                    { label: 'Pending audits', value: stats.pendingAudits, icon: FileText, color: 'text-orange-600', bg: 'bg-orange-50' },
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

            {/* Major Table Area */}
            <Card noPadding>
                <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50/50">
                    <h2 className="text-lg font-black text-gray-900 uppercase italic">Client Maintenance Health</h2>
                    <div className="flex items-center gap-4">
                        <div className="relative w-full md:w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Filter clients..."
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
                        data={filteredClients}
                        emptyMessage="No clients found in systems."
                    />
                )}
            </Card>
        </div>
    );
};

// Internal icon fix for the file
const RefreshCw = ({ className, size }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size || 24}
        height={size || 24}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M3 21v-5h5" />
    </svg>
);

export default AdminMaintenanceOverview;
