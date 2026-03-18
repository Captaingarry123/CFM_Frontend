import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    BarChart3,
    ShieldCheck,
    Ship,
    Clock,
    Search,
    Activity,
    ChevronRight,
    Filter,
    Pencil,
    X,
    Eye
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading } from '../../components/common';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './maintenance.css';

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
    const [incidents, setIncidents] = useState([]);
    const [loadingIncidents, setLoadingIncidents] = useState(false);
    const [engineLogs, setEngineLogs] = useState([]);
    const [loadingEngineLogs, setLoadingEngineLogs] = useState(false);
    const [editLogId, setEditLogId] = useState(null);
    const [editLog, setEditLog] = useState(null);
    const [savingEditLog, setSavingEditLog] = useState(false);
    const [viewLogId, setViewLogId] = useState(null);
    const [viewLogDetail, setViewLogDetail] = useState(null);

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

    const loadClientIncidents = async () => {
        try {
            setLoadingIncidents(true);
            const { data } = await api.get('/maintenance/client-incidents');
            setIncidents(data.incidents || []);
        } catch (e) {
            setIncidents([]);
            const is404 = e.response?.status === 404;
            if (is404) {
                toast.error('Incident log endpoint not available. Please ensure the backend is updated.');
            } else {
                toast.error('Failed to load incident log');
            }
        } finally {
            setLoadingIncidents(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'incidents') {
            loadClientIncidents();
        }
    }, [activeTab]);

    const INCIDENT_POLL_INTERVAL_MS = 30000;
    useEffect(() => {
        if (activeTab !== 'incidents') return;
        const interval = setInterval(loadClientIncidents, INCIDENT_POLL_INTERVAL_MS);
        return () => clearInterval(interval);
    }, [activeTab]);

    useEffect(() => {
        if (activeTab === 'downtime') loadClientEngineLogs();
    }, [activeTab]);

    const loadClientEngineLogs = async () => {
        try {
            setLoadingEngineLogs(true);
            const { data } = await api.get('/maintenance/client-engine-logs');
            setEngineLogs(data.logs || []);
        } catch (e) {
            setEngineLogs([]);
            const is404 = e.response?.status === 404;
            if (is404) {
                toast.error('Engine logs endpoint not available. Please ensure the backend is updated.');
            } else {
                toast.error('Failed to load engine logs');
            }
        } finally {
            setLoadingEngineLogs(false);
        }
    };

    useEffect(() => {
        if (!viewLogId) { setViewLogDetail(null); return; }
        let cancelled = false;
        api.get(`/maintenance/engine-logs/${viewLogId}`)
            .then(({ data }) => { if (!cancelled) setViewLogDetail(data); })
            .catch(() => { if (!cancelled) setViewLogDetail(null); });
        return () => { cancelled = true; };
    }, [viewLogId]);

    const openEditLog = async (logId) => {
        try {
            setEditLogId(logId);
            const { data } = await api.get(`/maintenance/engine-logs/${logId}`);
            setEditLog(data);
        } catch (e) {
            toast.error(e.response?.data?.message || 'Failed to load log');
            setEditLogId(null);
            setEditLog(null);
        }
    };

    const closeEditLog = () => {
        setEditLogId(null);
        setEditLog(null);
    };

    const saveEditLog = async () => {
        if (!editLog || !editLog._id) return;
        try {
            setSavingEditLog(true);
            const payload = {
                tab1MainEngine: editLog.tab1MainEngine,
                tab2: editLog.tab2,
                tab3FuelOil: editLog.tab3FuelOil,
                tab4LubeOil: editLog.tab4LubeOil,
                tab5FreshWater: editLog.tab5FreshWater,
                tab6Waste: editLog.tab6Waste,
                tab7Remarks: editLog.tab7Remarks,
                tab8VoyageLog: editLog.tab8VoyageLog,
                tab9ActivityPlan: editLog.tab9ActivityPlan,
                tab10DrillRecords: editLog.tab10DrillRecords,
                tab11PositionReports: editLog.tab11PositionReports,
                notes: editLog.notes,
                remarks: editLog.remarks,
                runningHours: editLog.runningHours,
                meTotalRunningHours: editLog.meTotalRunningHours,
                oilPressure: editLog.oilPressure,
                exhaustTemp: editLog.exhaustTemp,
                coolingWaterTemp: editLog.coolingWaterTemp,
                engineRpm: editLog.engineRpm,
                rpm: editLog.rpm,
                fuelConsumption: editLog.fuelConsumption
            };
            await api.put(`/maintenance/engine-logs/${editLog._id}`, payload);
            toast.success('Log updated. Edit request cleared.');
            closeEditLog();
            loadClientEngineLogs();
        } catch (e) {
            toast.error(e.response?.data?.message || 'Failed to save');
        } finally {
            setSavingEditLog(false);
        }
    };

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
                {/* Fleet Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        className="maint-score-card cursor-pointer p-5"
                        onClick={() => navigate('/client/maintenance/compliance-detail')}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && navigate('/client/maintenance/compliance-detail')}
                    >
                        <h3 className="mb-4">Fleet Compliance Score</h3>
                        <div className="flex items-center justify-around py-2">
                            <div className="h-44 w-44 relative flex-shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={complianceData}
                                            innerRadius={56}
                                            outerRadius={76}
                                            paddingAngle={4}
                                            dataKey="value"
                                        >
                                            {complianceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="maint-gauge-value text-green-600">{stats.complianceScore}%</span>
                                    <span className="maint-gauge-label">Global</span>
                                </div>
                            </div>
                            <div className="space-y-5">
                                <div>
                                    <p className="maint-stat-value">{stats.totalVessels}</p>
                                    <p className="maint-stat-label">Total Vessels</p>
                                </div>
                                <div>
                                    <p className="maint-stat-value maint-stat-blue">{stats.activeWorkOrders}</p>
                                    <p className="maint-stat-label">Active Jobs</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className="maint-score-card cursor-pointer p-5"
                        onClick={() => navigate('/client/maintenance/safety-detail')}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && navigate('/client/maintenance/safety-detail')}
                    >
                        <h3 className="mb-4">Fleet Safety Score</h3>
                        <div className="flex items-center justify-around py-2">
                            <div className="h-44 w-44 relative flex-shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={safetyData}
                                            innerRadius={56}
                                            outerRadius={76}
                                            paddingAngle={4}
                                            dataKey="value"
                                        >
                                            {safetyData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="maint-gauge-value text-blue-600">{stats.safetyScore}</span>
                                    <span className="maint-gauge-label">Index</span>
                                </div>
                            </div>
                            <div className="space-y-5">
                                <div>
                                    <p className="maint-stat-value maint-stat-red">{stats.activeIncidents}</p>
                                    <p className="maint-stat-label">Active Incidents</p>
                                </div>
                                <div>
                                    <p className="maint-stat-value maint-stat-orange">{stats.overdueWorkOrders}</p>
                                    <p className="maint-stat-label">Overdue Tasks</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Vessel Maintenance Status Table */}
                <div className="maint-table-card bg-white">
                    <div className="p-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-3 bg-gray-50/50">
                        <h3 className="maint-table-title">Vessel Maintenance Status</h3>
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="relative flex-1 sm:flex-initial sm:w-72 maint-search-wrap">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                                <input
                                    type="text"
                                    placeholder="Search vessels..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-white"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <button type="button" className="maint-filters-btn flex items-center gap-2 shrink-0">
                                <Filter className="h-4 w-4" />
                                Filters
                            </button>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <Table
                            variant="client"
                            columns={[
                                {
                                    key: 'name',
                                    label: 'Vessel',
                                    sortable: true,
                                    render: (val) => (
                                        <div className="flex items-center gap-3">
                                            <div className="maint-vessel-icon">
                                                <Ship size={16} />
                                            </div>
                                            <span className="maint-vessel-cell">{val || '—'}</span>
                                        </div>
                                    )
                                },
                                { key: 'vesselType', label: 'Type', sortable: true, render: (val) => val || '—' },
                                {
                                    key: 'complianceScore',
                                    label: 'Compliance',
                                    render: (val) => {
                                        const v = Number(val);
                                        const color = v < 70 ? 'bg-red-500' : (v < 90 ? 'bg-orange-500' : 'bg-green-500');
                                        return (
                                            <div className="flex items-center gap-2 w-28">
                                                <div className="maint-compliance-bar flex-1 min-w-[60px]">
                                                    <div
                                                        className={`maint-compliance-bar-fill ${color}`}
                                                        style={{ width: `${Math.min(100, v)}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs font-bold text-gray-600 tabular-nums">{v}%</span>
                                            </div>
                                        );
                                    }
                                },
                                {
                                    key: 'openWorkOrders',
                                    label: 'Open WOS',
                                    align: 'center',
                                    render: (val) => (
                                        <Badge variant={(val || 0) > 0 ? 'info' : 'default'} size="sm">
                                            {(val ?? 0).toString().padStart(2, '0')}
                                        </Badge>
                                    )
                                },
                                {
                                    key: 'health',
                                    label: 'Health',
                                    render: (val) => {
                                        const v = val || 'Optimal';
                                        if (v === 'Optimal') return <span className="maint-health-optimal">Optimal</span>;
                                        return <Badge variant={v === 'At Risk' ? 'warning' : 'danger'} size="sm">{v}</Badge>;
                                    }
                                },
                                {
                                    key: 'action',
                                    label: '',
                                    align: 'right',
                                    render: (val, row) => (
                                        <button
                                            type="button"
                                            className="maint-portal-btn flex items-center gap-1.5"
                                            onClick={() => navigate(`/client/maintenance/work-orders?vesselId=${row._id}`, { state: { vesselName: row.name } })}
                                        >
                                            Portal
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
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
                    </div>
                </div>
            </div>
        );
    };

    const renderCompliance = () => (
        <div className="maint-sub-card bg-white">
            <div className="maint-sub-header flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2>Fleet Compliance Tracker</h2>
                    <p className="maint-sub-subtitle">Total Fleet Certification Health</p>
                </div>
                <Badge variant="success" className="font-semibold">98% Global Score</Badge>
            </div>
            <div className="p-4 sm:p-6">
                <Table
                    variant="client"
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
        </div>
    );

    const incidentRows = useMemo(() => incidents.map(i => ({
        id: i.incidentId,
        vessel: i.vessel,
        severity: i.severity,
        title: i.description || i.type || '—',
        date: i.date ? new Date(i.date).toLocaleDateString() : '—',
        status: i.status
    })), [incidents]);

    const activeCount = incidents.filter(i => ['Open', 'Investigating'].includes(i.status)).length;

    const renderIncidents = () => (
        <div className="maint-incident-card">
            <div className="maint-incident-header">
                <div>
                    <h2 className="maint-incident-title">Active Incident Log</h2>
                    <p className="maint-incident-subtitle">Safety & equipment failure monitoring — live status from vessels</p>
                </div>
                <span className="maint-incident-active-badge">{String(activeCount).padStart(2, '0')} Active</span>
            </div>
            {loadingIncidents ? (
                <div className="p-8 flex justify-center"><Loading /></div>
            ) : (
                <div className="p-0 overflow-x-auto">
                    <Table
                        variant="client"
                        className="maint-incident-table"
                        columns={[
                            { key: 'id', label: 'ID', sortable: true, render: (val) => <span className="maint-incident-id">{val}</span> },
                            { key: 'vessel', label: 'Vessel', sortable: true, render: (val) => <span className="maint-incident-vessel">{val}</span> },
                            {
                                key: 'severity',
                                label: 'Severity',
                                sortable: true,
                                render: (val) => {
                                    const isHigh = ['High', 'Critical', 'Serious'].includes(val);
                                    return (
                                        <span className={isHigh ? 'maint-severity-high' : 'maint-severity-medium'}>
                                            {val || '—'}
                                        </span>
                                    );
                                }
                            },
                            { key: 'title', label: 'Issue', sortable: true, render: (val) => <span className="maint-incident-issue">{val}</span> },
                            { key: 'date', label: 'Reported', sortable: true, render: (val) => <span className="maint-incident-date">{val}</span> },
                            {
                                key: 'status',
                                label: 'Status',
                                render: (val) => (
                                    <span className={`maint-status-badge ${val === 'Investigating' ? 'maint-status-italic' : ''}`}>
                                        {val === 'Investigating' ? 'Investigation' : (val || '—').toUpperCase()}
                                    </span>
                                )
                            }
                        ]}
                        data={incidentRows}
                        emptyMessage="No incidents from your vessels."
                    />
                </div>
            )}
        </div>
    );

    const engineLogRows = useMemo(() => engineLogs.map(l => ({
        _id: l._id,
        vessel: l.vessel,
        logDate: l.logDate ? new Date(l.logDate).toLocaleDateString() : '—',
        runningHours: l.runningHours ?? '—',
        oilPressure: l.oilPressure ?? '—',
        exhaustTemp: l.exhaustTemp ?? '—',
        coolingWaterTemp: l.coolingWaterTemp ?? '—',
        fuelConsumption: l.fuelConsumption ?? '—',
        rpm: l.rpm ?? '—',
        editRequested: l.editRequested,
        editRequestNote: l.editRequestNote || ''
    })), [engineLogs]);

    const renderDowntime = () => (
        <div className="space-y-8">
            <div className="maint-incident-card">
                <div className="maint-incident-header">
                    <div>
                        <h2 className="maint-incident-title">Engine & Deck Logs (Fleet)</h2>
                        <p className="maint-incident-subtitle">Saved daily logs from your vessels. Edit requested logs from vessel here.</p>
                    </div>
                    <span className="maint-incident-active-badge">{String(engineLogs.length).padStart(2, '0')} Logs</span>
                </div>
                {loadingEngineLogs ? (
                    <div className="p-8 flex justify-center"><Loading /></div>
                ) : (
                    <div className="p-0 overflow-x-auto">
                        <Table
                            variant="client"
                            className="maint-incident-table"
                            columns={[
                                { key: 'vessel', label: 'Vessel', sortable: true, render: (val) => <span className="maint-incident-vessel">{val}</span> },
                                { key: 'logDate', label: 'Date', sortable: true, render: (val) => <span className="maint-incident-date">{val}</span> },
                                { key: 'runningHours', label: 'Running Hrs' },
                                { key: 'oilPressure', label: 'Oil (Bar)' },
                                { key: 'exhaustTemp', label: 'Exhaust (°C)' },
                                { key: 'coolingWaterTemp', label: 'Cooling (°C)' },
                                { key: 'fuelConsumption', label: 'Fuel' },
                                { key: 'rpm', label: 'RPM' },
                                { key: 'editRequested', label: 'Status', render: (val) => val ? <Badge variant="warning" size="sm">Edit requested</Badge> : <span className="text-gray-500">—</span> },
                                { key: 'editRequestNote', label: 'Request Note', render: (val) => val ? <span className="text-xs text-gray-700">{String(val).slice(0, 80)}{String(val).length > 80 ? '…' : ''}</span> : <span className="text-gray-400">—</span> },
                                { key: 'actions', label: 'Actions', render: (_, row) => (
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <button type="button" onClick={() => setViewLogId(row._id)} className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold border border-gray-300 text-gray-700 bg-white hover:bg-gray-50">
                                            <Eye className="h-3.5 w-3.5" /> View
                                        </button>
                                        <button type="button" onClick={() => openEditLog(row._id)} disabled={!row.editRequested} className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">
                                            <Pencil className="h-3.5 w-3.5" /> Edit
                                        </button>
                                    </div>
                                ) }
                            ]}
                            data={engineLogRows}
                            emptyMessage="No engine logs from your fleet yet."
                        />
                    </div>
                )}
            </div>
            {viewLogId && (() => {
                const viewLog = viewLogDetail || engineLogs.find(l => l._id === viewLogId);
                if (!viewLog) return (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setViewLogId(null)}>
                        <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md" onClick={e => e.stopPropagation()}>
                            <Loading /> <p className="text-sm text-gray-600 mt-2">Loading log…</p>
                        </div>
                    </div>
                );
                const t8 = viewLog.tab8VoyageLog || {};
                const t9 = viewLog.tab9ActivityPlan || {};
                const t10 = viewLog.tab10DrillRecords || {};
                const t11 = viewLog.tab11PositionReports || {};
                const watches = Array.isArray(t8.watchEntries) ? t8.watchEntries : [];
                const activities = Array.isArray(t9.activityPlanItems) ? t9.activityPlanItems : [];
                const drills = Array.isArray(t10.drillRecordsList) ? t10.drillRecordsList : [];
                const reports = Array.isArray(t11.recentPositionReports) ? t11.recentPositionReports : [];
                const watchSlots = ['00:00–04:00', '04:00–08:00', '08:00–12:00', '12:00–16:00', '16:00–20:00', '20:00–00:00'];
                return (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setViewLogId(null)}>
                        <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900">View Log — {viewLog.logDate ? new Date(viewLog.logDate).toLocaleDateString() : '—'}</h3>
                                <button type="button" onClick={() => setViewLogId(null)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600">×</button>
                            </div>
                            <div className="p-6 overflow-y-auto flex-1 text-sm space-y-6">
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tabs 1–7 (Engine)</h4>
                                    <p><span className="font-semibold text-gray-700">Running Hrs:</span> {viewLog.runningHours ?? '—'} | <span className="font-semibold text-gray-700">Oil (Bar):</span> {viewLog.oilPressure ?? '—'} | <span className="font-semibold text-gray-700">Exhaust (°C):</span> {viewLog.exhaustTemp ?? '—'}</p>
                                    <p><span className="font-semibold text-gray-700">Fuel Total (MT):</span> {viewLog.fuelConsumption ?? '—'} | <span className="font-semibold text-gray-700">RPM:</span> {viewLog.rpm ?? viewLog.engineRpm ?? '—'}</p>
                                    <p><span className="font-semibold text-gray-700">Notes:</span> {(viewLog.notes || viewLog.remarks || '—').toString().slice(0, 300)}{(viewLog.notes || viewLog.remarks || '').length > 300 ? '…' : ''}</p>
                                </div>
                                {watches.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 8 — Voyage Log ({watches.filter(w => w.signedOff).length}/6 watches)</h4>
                                        <div className="space-y-2 rounded-xl border border-gray-200 p-3 bg-gray-50">
                                            {watches.map((w, i) => (
                                                <div key={i} className="text-xs border-b border-gray-100 pb-2 last:border-0">
                                                    <span className="font-semibold">{watchSlots[i] || `Watch ${i + 1}`}</span> OOW: {w.oowName ? `${w.oowName}${w.oowRank ? ` (${w.oowRank})` : ''}` : (w.oow || '—')} | Pos: {w.positionLat || '—'} {w.positionLon || '—'} | COG: {w.cog || '—'}° SOG: {w.sog || '—'} kt | {w.signedOff ? 'Signed off' : 'Pending'}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {(t9.activityPlanStatus || activities.length > 0) && (
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 9 — Activity Plan</h4>
                                        <div className="rounded-xl border border-gray-200 p-3 bg-gray-50 space-y-2">
                                            {t9.activityPlanStatus && <p>Status: {t9.activityPlanStatus.vesselStatus || '—'} | Next port: {t9.activityPlanStatus.nextPort || '—'} | ETA: {t9.activityPlanStatus.etaNextPort || t9.activityPlanStatus.eta || '—'}</p>}
                                            {activities.length > 0 && <p>Activities: {activities.map(a => a.activityTitle || a.title).filter(Boolean).join(', ') || '—'}</p>}
                                            <p>Master approved: {t9.activityPlanMasterApproved ? 'Yes' : 'No'}</p>
                                        </div>
                                    </div>
                                )}
                                {drills.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 10 — Drill Records</h4>
                                        <div className="rounded-xl border border-gray-200 p-3 bg-gray-50 space-y-1">
                                            {drills.slice(0, 10).map((d, i) => (
                                                <p key={i} className="text-xs">{d.drillType || '—'} | {d.drillDate || '—'} | Outcome: {d.outcome || d.drillOutcome || '—'}</p>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {(t11.noonReportForm || reports.length > 0) && (
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 11 — Position Reports</h4>
                                        <div className="rounded-xl border border-gray-200 p-3 bg-gray-50 space-y-2">
                                            {t11.noonReportForm && (t11.noonReportForm.lat || t11.noonReportForm.lon) && <p>Noon: {t11.noonReportForm.lat || '—'} {t11.noonReportForm.lon || '—'} | Course: {t11.noonReportForm.course || '—'}° Speed: {t11.noonReportForm.speed || '—'} kt</p>}
                                            {reports.length > 0 && <p>Reports: {reports.map(r => `${r.type || 'Report'} (${r.date || '—'})`).join(', ')}</p>}
                                        </div>
                                    </div>
                                )}
                                {viewLog.editRequested && (
                                    <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
                                        <p className="text-amber-700 font-semibold">Edit requested — you can edit this log below.</p>
                                        {viewLog.editRequestNote && (
                                            <p className="text-amber-800 text-xs mt-1"><span className="font-semibold">Vessel note:</span> {viewLog.editRequestNote}</p>
                                        )}
                                    </div>
                                )}
                            </div>
                            <div className="px-6 py-3 border-t border-gray-200">
                                <button type="button" onClick={() => setViewLogId(null)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-gray-200 text-gray-800 hover:bg-gray-300">Close</button>
                            </div>
                        </div>
                    </div>
                );
            })()}
            {editLogId && editLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={closeEditLog}>
                    <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-gray-900">Edit Engine & Deck Log — {editLog.logDate ? new Date(editLog.logDate).toLocaleDateString() : ''}</h3>
                            <button type="button" onClick={closeEditLog} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm">
                            <p className="text-gray-600">Edit the log below and click Save. This clears the vessel&apos;s edit request. All engine and deck data can be edited.</p>
                            <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Engine (Tabs 1–7)</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Running Hrs</label><input type="number" step="0.01" value={editLog.runningHours ?? ''} onChange={e => setEditLog(prev => ({ ...prev, runningHours: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Oil Pressure (Bar)</label><input type="number" step="0.01" value={editLog.oilPressure ?? ''} onChange={e => setEditLog(prev => ({ ...prev, oilPressure: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Exhaust Temp (°C)</label><input type="number" step="0.01" value={editLog.exhaustTemp ?? ''} onChange={e => setEditLog(prev => ({ ...prev, exhaustTemp: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Cooling Water (°C)</label><input type="number" step="0.01" value={editLog.coolingWaterTemp ?? ''} onChange={e => setEditLog(prev => ({ ...prev, coolingWaterTemp: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
                                    <div className="col-span-2"><label className="block text-xs font-semibold text-gray-600 mb-1">Notes / Remarks</label><textarea value={editLog.notes || editLog.remarks || ''} onChange={e => setEditLog(prev => ({ ...prev, notes: e.target.value, remarks: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 min-h-[80px]" /></div>
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Deck Logs (Tabs 8–11) — Voyage, Activity Plan, Drills, Position Reports</h4>
                                <p className="text-xs text-gray-500 mb-2">Edit deck data below. Data is stored as entered by vessel. Change only if you need to correct.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Tab 8 Voyage Log (watch entries)</label><textarea value={typeof editLog.tab8VoyageLog === 'object' ? JSON.stringify(editLog.tab8VoyageLog, null, 2) : (editLog.tab8VoyageLog || '{}')} onChange={e => { try { const v = JSON.parse(e.target.value || '{}'); setEditLog(prev => ({ ...prev, tab8VoyageLog: v })); } catch (_) {} }} className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-xs min-h-[100px]" spellCheck={false} /></div>
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Tab 9 Activity Plan</label><textarea value={typeof editLog.tab9ActivityPlan === 'object' ? JSON.stringify(editLog.tab9ActivityPlan, null, 2) : (editLog.tab9ActivityPlan || '{}')} onChange={e => { try { const v = JSON.parse(e.target.value || '{}'); setEditLog(prev => ({ ...prev, tab9ActivityPlan: v })); } catch (_) {} }} className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-xs min-h-[100px]" spellCheck={false} /></div>
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Tab 10 Drill Records</label><textarea value={typeof editLog.tab10DrillRecords === 'object' ? JSON.stringify(editLog.tab10DrillRecords, null, 2) : (editLog.tab10DrillRecords || '{}')} onChange={e => { try { const v = JSON.parse(e.target.value || '{}'); setEditLog(prev => ({ ...prev, tab10DrillRecords: v })); } catch (_) {} }} className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-xs min-h-[100px]" spellCheck={false} /></div>
                                    <div><label className="block text-xs font-semibold text-gray-600 mb-1">Tab 11 Position Reports</label><textarea value={typeof editLog.tab11PositionReports === 'object' ? JSON.stringify(editLog.tab11PositionReports, null, 2) : (editLog.tab11PositionReports || '{}')} onChange={e => { try { const v = JSON.parse(e.target.value || '{}'); setEditLog(prev => ({ ...prev, tab11PositionReports: v })); } catch (_) {} }} className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-xs min-h-[100px]" spellCheck={false} /></div>
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-3 border-t border-gray-200 flex justify-end gap-2">
                            <Button variant="outline" onClick={closeEditLog}>Cancel</Button>
                            <Button onClick={saveEditLog} disabled={savingEditLog}>{savingEditLog ? 'Saving…' : 'Save'}</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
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
            case 'downtime': return renderDowntime();
            case 'safety': return renderPlaceholder('Safety Performance', ShieldCheck);
            default: return renderDashboard();
        }
    };

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <BarChart3 className="h-7 w-7 mr-3 text-blue-600 shrink-0" />
                    <h1 className="maint-header-title">
                        {activeTab === 'dashboard' ? 'Fleet Maintenance Hub' : `Maintenance: ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
                    </h1>
                </div>
            }
        >
            <div className="maintenance-hub space-y-8">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 -mt-2 mb-4 maint-breadcrumb" aria-label="Breadcrumb">
                    <span className="text-gray-500">Maintenance</span>
                    <ChevronRight className="h-3.5 w-3 text-gray-400" />
                    <span className="maint-breadcrumb-current">{activeTab === 'dashboard' ? 'Dashboard' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
                </nav>

                {/* Main Content */}
                {loading ? <div className="py-12 flex justify-center"><Loading /></div> : getActiveView()}
            </div>
        </MaintenanceLayout>
    );
};

export default ClientMaintenanceDashboard;