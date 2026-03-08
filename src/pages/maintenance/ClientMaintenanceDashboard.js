import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    BarChart3,
    Wrench,
    AlertTriangle,
    ShieldCheck,
    Ship,
    Clock,
    Search,
    FileText,
    Activity,
    ChevronRight,
    Filter
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading } from '../../components/common';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const ClientMaintenanceDashboard = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const location = useLocation();
    const navigate = useNavigate();
    const [vessels, setVessels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('dashboard');

    // Parse tab from URL
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const tab = params.get('tab') || 'dashboard';
        setActiveTab(tab);
    }, [location]);

    useEffect(() => {
        loadFleetData();
    }, []);

    const [stats, setStats] = useState(null);

    const loadFleetData = async () => {
        try {
            setLoading(true);
            const [vesselsRes, statsRes] = await Promise.all([
                api.get('/client/my-fleet'),
                api.get('/maintenance/fleet-stats')
            ]);
            setVessels(vesselsRes.data?.vessels || []);
            setStats(statsRes.data);
        } catch (error) {
            toast.error('Failed to load fleet data');
        } finally {
            setLoading(false);
        }
    };

    // Filter vessels for dashboard
    const filteredVessels = useMemo(() => {
        return vessels.filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [vessels, searchQuery]);

    // --- Sub-Views ---

    const renderDashboard = () => {
        if (!stats) return null;

        const complianceData = [
            { name: 'Valid', value: stats.complianceScore, color: '#10b981' },
            { name: 'Remaining', value: 100 - stats.complianceScore, color: '#f3f4f6' }
        ];

        const safetyData = [
            { name: 'Score', value: stats.safetyScore, color: '#3b82f6' },
            { name: 'Remaining', value: 100 - stats.safetyScore, color: '#f3f4f6' }
        ];

        return (
            <div className="space-y-8">
                {/* Fleet Summary Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card
                        title="Fleet Compliance Score"
                        subtitle="Percentage of valid certifications across all vessels"
                        className="cursor-pointer hover:shadow-lg transition-all border-green-100 hover:border-green-300"
                        onClick={() => navigate('/client/maintenance/compliance-detail')}
                    >
                        <div className="flex items-center justify-around py-4">
                            <div className="h-48 w-48 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={complianceData}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {complianceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-black text-gray-900">{stats.complianceScore}%</span>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Global</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-2xl font-black text-gray-900">{stats.totalVessels}</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Total Vessels</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-black text-blue-600">{stats.activeWorkOrders}</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Active Jobs</p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card
                        title="Fleet Safety Score"
                        subtitle="Real-time safety performance index"
                        className="cursor-pointer hover:shadow-lg transition-all border-blue-100 hover:border-blue-300"
                        onClick={() => navigate('/client/maintenance/safety-detail')}
                    >
                        <div className="flex items-center justify-around py-4">
                            <div className="h-48 w-48 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={safetyData}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {safetyData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-black text-gray-900">{stats.safetyScore}</span>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Index</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-2xl font-black text-red-600">{stats.activeIncidents}</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Active Incidents</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-black text-orange-600">{stats.overdueWorkOrders}</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Overdue Tasks</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Vessel List Table */}
                <Card title="Vessel Maintenance Status" subtitle="Fleet-wide health overview" noPadding>
                    <div className="p-4 border-b flex justify-between items-center bg-gray-50/50">
                        <div className="relative w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search vessels..."
                                className="w-full pl-10 pr-4 py-2 bg-white border rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" size="sm" icon={Filter}>Filters</Button>
                    </div>
                    <Table
                        columns={[
                            {
                                key: 'name',
                                label: 'Vessel',
                                sortable: true,
                                render: (val, row) => (
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                            <Ship size={18} />
                                        </div>
                                        <span className="font-bold text-gray-900 uppercase italic">{val}</span>
                                    </div>
                                )
                            },
                            { key: 'vesselType', label: 'Type', sortable: true, render: (val) => val || '—' },
                            {
                                key: 'complianceScore',
                                label: 'Compliance',
                                render: (val) => {
                                    const v = Number(val);
                                    return (
                                        <div className="flex items-center gap-2 w-32">
                                            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${v < 70 ? 'bg-red-500' : (v < 90 ? 'bg-orange-500' : 'bg-green-500')}`}
                                                    style={{ width: `${Math.min(100, v)}%` }}
                                                />
                                            </div>
                                            <span className="text-[10px] font-black">{v}%</span>
                                        </div>
                                    );
                                }
                            },
                            {
                                key: 'openWorkOrders',
                                label: 'Open WOs',
                                align: 'center',
                                render: (val) => <Badge variant={(val || 0) > 0 ? 'blue' : 'default'}>{(val ?? 0).toString().padStart(2, '0')}</Badge>
                            },
                            {
                                key: 'health',
                                label: 'Health',
                                render: (val) => {
                                    const variants = { 'Optimal': 'success', 'At Risk': 'warning', 'Critical': 'danger' };
                                    return <Badge variant={variants[val] || 'success'}>{val || 'Optimal'}</Badge>;
                                }
                            },
                            {
                                key: 'action',
                                label: '',
                                align: 'right',
                                render: (val, row) => (
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        icon={ChevronRight}
                                        onClick={() => navigate(`/client/maintenance/work-orders?vesselId=${row._id}`)}
                                    >
                                        Portal
                                    </Button>
                                )
                            }
                        ]}
                        data={(stats.vesselStatus || filteredVessels).map(v => ({
                            ...v,
                            complianceScore: v.complianceScore ?? 0,
                            openWorkOrders: v.openWorkOrders ?? 0,
                            health: v.health || 'Optimal'
                        }))}
                        emptyMessage="No vessels found matching your search."
                    />
                </Card>
            </div>
        );
    };

    const renderCompliance = () => (
        <Card noPadding>
            <div className="p-6 border-b bg-gray-50/30 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-black text-gray-900 uppercase italic">Fleet Compliance Tracker</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Total Fleet Certification Health</p>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="success" className="font-black italic">98% Global Score</Badge>
                </div>
            </div>
            <div className="p-6">
                <Table
                    columns={[
                        {
                            key: 'cert',
                            label: 'Certificate Name',
                            sortable: true,
                            render: (val) => <span className="font-black text-blue-600 uppercase italic underline decoration-blue-100 decoration-2">{val}</span>
                        },
                        { key: 'vessel', label: 'Vessel', sortable: true, render: (val) => <span className="font-bold text-gray-700 uppercase">{val}</span> },
                        { key: 'expiry', label: 'Expiry Date', sortable: true, render: (val) => <span className="font-medium text-gray-500 italic">{val}</span> },
                        {
                            key: 'status',
                            label: 'Status',
                            render: (val) => {
                                const variants = { 'Valid': 'success', 'Expiring Soon': 'warning', 'Expired': 'danger' };
                                return <Badge variant={variants[val]} size="sm" className="font-black uppercase italic">{val}</Badge>;
                            }
                        }
                    ]}
                    data={[
                        { cert: 'Safety Management Certificate', vessel: 'Vessel Alpha', expiry: '2024-12-15', status: 'Valid' },
                        { cert: 'Load Line Certificate', vessel: 'Vessel Beta', expiry: '2024-05-20', status: 'Expiring Soon' },
                        { cert: 'Oil Pollution Prevention', vessel: 'Vessel Gamma', expiry: '2025-01-10', status: 'Valid' },
                    ]}
                />
            </div>
        </Card>
    );

    const renderIncidents = () => (
        <Card noPadding>
            <div className="p-6 border-b bg-gray-50/30 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-black text-gray-900 uppercase italic">Active Incident Log</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Safety & equipment failure monitoring</p>
                </div>
                <Badge variant="danger" className="font-black italic">02 Active</Badge>
            </div>
            <div className="p-6">
                <Table
                    columns={[
                        { key: 'id', label: 'ID', sortable: true, render: (val) => <span className="font-black text-gray-400 uppercase tracking-tighter text-[10px]">{val}</span> },
                        { key: 'vessel', label: 'Vessel', sortable: true, render: (val) => <span className="font-bold text-gray-700 uppercase">{val}</span> },
                        { key: 'severity', label: 'Severity', sortable: true, render: (val) => <Badge variant={val === 'High' ? 'danger' : 'warning'} className="font-black uppercase italic">{val}</Badge> },
                        { key: 'title', label: 'Issue', sortable: true, render: (val) => <span className="font-black text-gray-900 uppercase italic">{val}</span> },
                        { key: 'date', label: 'Reported', sortable: true, render: (val) => <span className="font-medium text-gray-500 italic">{val}</span> },
                        { key: 'status', label: 'Status', render: (val) => <Badge variant="blue" className="font-black uppercase italic">{val}</Badge> }
                    ]}
                    data={[
                        { id: 'INC-2024-001', vessel: 'Alpha', severity: 'High', title: 'Main Engine Fuel Leak', date: '2024-03-01', status: 'Investigation' },
                        { id: 'INC-2024-002', vessel: 'Beta', severity: 'Medium', title: 'Hydraulic Pump Failure', date: '2024-03-03', status: 'Pending' }
                    ]}
                />
            </div>
        </Card>
    );

    const renderPlaceholder = (title, icon) => (
        <Card title={title}>
            <div className="py-20 text-center">
                {React.createElement(icon, { className: "h-16 w-16 text-gray-200 mx-auto mb-4" })}
                <h3 className="text-xl font-black text-gray-300 uppercase italic">Coming Soon</h3>
                <p className="text-gray-400 text-sm font-medium">This module is currently being finalized.</p>
            </div>
        </Card>
    );

    const getActiveView = () => {
        switch (activeTab) {
            case 'dashboard': return renderDashboard();
            case 'compliance': return renderCompliance();
            case 'incidents': return renderIncidents();
            case 'surveys': return renderPlaceholder('Upcoming Surveys', Clock);
            case 'downtime': return renderPlaceholder('Downtime Reports', Activity);
            case 'safety': return renderPlaceholder('Safety Performance', ShieldCheck);
            default: return renderDashboard();
        }
    };

    if (loading) return <div className="p-20 text-center"><Loading /></div>;

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        {activeTab === 'dashboard' ? 'Fleet Maintenance Hub' : `Maintenance: ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
                    </h1>
                </div>
            }
        >
            <div className="space-y-8">
                {/* Breadcrumbs - inside layout */}
                <div className="flex items-center gap-2 -mt-2 mb-4">
                    <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest opacity-60">Maintenance</span>
                    <ChevronRight className="h-3 w-3 text-gray-300" />
                    <span className="text-blue-600 font-black text-[10px] uppercase tracking-widest italic">{activeTab}</span>
                </div>

                {/* Main Content Area */}
                {getActiveView()}
            </div>
        </MaintenanceLayout>
    );
};

export default ClientMaintenanceDashboard;
