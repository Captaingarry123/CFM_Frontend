import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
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
    Eye,
    CheckCircle2,
    XCircle,
    Package,
    Bell
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, TableFooter } from '../../components/common';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import ViewLogsModal from './ViewLogsModal';
import './maintenance.css';

const ClientMaintenanceDashboard = () => {
    const VESSEL_WO_REQUEST_LABEL = 'Vessel WO Request';
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const location = useLocation();
    const navigate = useNavigate();
    const [vessels, setVessels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [vesselPage, setVesselPage] = useState(1);
    const [partsPage, setPartsPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        setVesselPage(1);
        setPartsPage(1);
    }, [searchQuery]);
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
    const [editViewTab, setEditViewTab] = useState('engine');
    const [savingEditLog, setSavingEditLog] = useState(false);
    const [viewLogId, setViewLogId] = useState(null);
    const [viewLogDetail, setViewLogDetail] = useState(null);
    const [approvalRows, setApprovalRows] = useState([]);
    const [loadingApprovals, setLoadingApprovals] = useState(false);
    const [selectedApproval, setSelectedApproval] = useState(null);
    const [decisionModal, setDecisionModal] = useState({ id: '', decision: '', note: '' });
    const [rejectModal, setRejectModal] = useState({ id: '', note: '' });
    const [approvalActionLoadingId, setApprovalActionLoadingId] = useState('');

    const { markAsRead } = useNotifications();
    const [transmitPanelOpen, setTransmitPanelOpen] = useState(false);
    const [transmitAlerts, setTransmitAlerts] = useState([]);
    const [loadingTransmitAlerts, setLoadingTransmitAlerts] = useState(false);

    const loadTransmitAlerts = useCallback(async () => {
        try {
            setLoadingTransmitAlerts(true);
            const { data } = await api.get('/notifications?type=system_alert&limit=100&page=1');
            const list = (data.notifications || []).filter((n) => n.metadata?.isSparePartAlert);
            setTransmitAlerts(list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        } catch {
            toast.error('Failed to load transmit alerts');
            setTransmitAlerts([]);
        } finally {
            setLoadingTransmitAlerts(false);
        }
    }, []);

    useEffect(() => {
        loadTransmitAlerts();
    }, [loadTransmitAlerts]);

    const transmitUnreadCount = useMemo(
        () => transmitAlerts.filter((n) => !n.isRead).length,
        [transmitAlerts]
    );

    const openTransmitPanel = () => {
        setTransmitPanelOpen(true);
        loadTransmitAlerts();
    };

    const handleTransmitItemOpen = async (n) => {
        if (!n.isRead && n._id) {
            try {
                await markAsRead(n._id);
                setTransmitAlerts((prev) =>
                    prev.map((x) => (x._id === n._id ? { ...x, isRead: true, readAt: new Date() } : x))
                );
            } catch {
                /* non-blocking */
            }
        }
    };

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

    useEffect(() => {
        if (activeTab === 'approvals') loadClientApprovals();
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

    const loadClientApprovals = async () => {
        try {
            setLoadingApprovals(true);
            const { data } = await api.get('/maintenance/client/work-order-approvals');
            setApprovalRows(Array.isArray(data) ? data : []);
        } catch (e) {
            setApprovalRows([]);
            toast.error('Failed to load work order approvals');
        } finally {
            setLoadingApprovals(false);
        }
    };

    const approvalWorkflow = (row) => {
        const approval = row?.clientApproval?.status || (row?.priority === 'Critical' ? 'Pending' : 'Not Required');
        if (approval === 'Pending') return VESSEL_WO_REQUEST_LABEL;
        if (approval === 'Approved') return row?.status === 'Closed' ? 'Closed' : 'Approved';
        if (approval === 'Rejected') return 'Rejected';
        return row?.status || 'Draft';
    };

    const submitDecision = async (id, decision, note) => {
        try {
            setApprovalActionLoadingId(id);
            await api.patch(`/maintenance/work-orders/${id}/client-decision`, { decision, note });
            toast.success(`Work order ${decision === 'Approve' ? 'approved' : 'rejected'}`);
            setDecisionModal({ id: '', decision: '', note: '' });
            setRejectModal({ id: '', note: '' });
            await loadClientApprovals();
        } catch (e) {
            toast.error(e.response?.data?.message || 'Decision failed');
        } finally {
            setApprovalActionLoadingId('');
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
        setEditViewTab('engine');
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

    const updateTab9StatusField = (field, value) => {
        setEditLog((prev) => {
            const currentTab9 = (prev?.tab9ActivityPlan && typeof prev.tab9ActivityPlan === 'object') ? prev.tab9ActivityPlan : {};
            const currentStatus = (currentTab9.activityPlanStatus && typeof currentTab9.activityPlanStatus === 'object') ? currentTab9.activityPlanStatus : {};
            return {
                ...prev,
                tab9ActivityPlan: {
                    ...currentTab9,
                    activityPlanStatus: {
                        ...currentStatus,
                        [field]: value
                    }
                }
            };
        });
    };

    const updateLatestWatchField = (field, value) => {
        setEditLog((prev) => {
            const currentTab8 = (prev?.tab8VoyageLog && typeof prev.tab8VoyageLog === 'object') ? prev.tab8VoyageLog : {};
            const entries = Array.isArray(currentTab8.watchEntries) ? [...currentTab8.watchEntries] : [];
            const idx = entries.length > 0 ? entries.length - 1 : 0;
            const currentEntry = entries[idx] && typeof entries[idx] === 'object' ? entries[idx] : {};
            entries[idx] = { ...currentEntry, [field]: value };
            return {
                ...prev,
                tab8VoyageLog: {
                    ...currentTab8,
                    watchEntries: entries
                }
            };
        });
    };

    const updateFirstDrillField = (field, value) => {
        setEditLog((prev) => {
            const currentTab10 = (prev?.tab10DrillRecords && typeof prev.tab10DrillRecords === 'object') ? prev.tab10DrillRecords : {};
            const drills = Array.isArray(currentTab10.drillRecordsList) ? [...currentTab10.drillRecordsList] : [];
            const current = drills[0] && typeof drills[0] === 'object' ? drills[0] : {};
            drills[0] = { ...current, [field]: value };
            return {
                ...prev,
                tab10DrillRecords: {
                    ...currentTab10,
                    drillRecordsList: drills
                }
            };
        });
    };

    const updateNoonReportField = (field, value) => {
        setEditLog((prev) => {
            const currentTab11 = (prev?.tab11PositionReports && typeof prev.tab11PositionReports === 'object') ? prev.tab11PositionReports : {};
            const noonReportForm = (currentTab11.noonReportForm && typeof currentTab11.noonReportForm === 'object') ? currentTab11.noonReportForm : {};
            return {
                ...prev,
                tab11PositionReports: {
                    ...currentTab11,
                    noonReportForm: {
                        ...noonReportForm,
                        [field]: value
                    }
                }
            };
        });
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
                            data={(stats.vesselStatus || filteredVessels)
                                .map(v => ({
                                    ...v,
                                    complianceScore: v.complianceScore ?? 0,
                                    openWorkOrders: v.openWorkOrders ?? 0,
                                    health: v.health || 'Optimal'
                                }))
                                .filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                .slice((vesselPage - 1) * itemsPerPage, vesselPage * itemsPerPage)
                            }
                            emptyMessage="No vessels found matching your search."
                            footer={
                                <TableFooter
                                    currentPage={vesselPage}
                                    totalPages={Math.ceil(((stats.vesselStatus || filteredVessels).filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase())).length) / itemsPerPage)}
                                    totalItems={(stats.vesselStatus || filteredVessels).filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase())).length}
                                    itemsPerPage={itemsPerPage}
                                    onPageChange={(page) => setVesselPage(page)}
                                />
                            }
                        />
                    </div>
                </div>

                {/* Spare Parts Inventory Status Table */}
                <div className="maint-table-card bg-white mt-8">
                    <div className="p-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-3 bg-gray-50/50">
                        <h3 className="maint-table-title">Spare Parts Inventory Status</h3>
                        <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap sm:flex-nowrap justify-end">
                            <button
                                type="button"
                                onClick={openTransmitPanel}
                                className="relative inline-flex shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-indigo-600"
                                title="Vessel transmit alerts to shore (notifications)"
                                aria-label="Open transmit alert notifications"
                            >
                                <Bell className="h-5 w-5" aria-hidden />
                                {transmitUnreadCount > 0 && (
                                    <span className="pointer-events-none absolute -right-1 -top-1 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-red-600 px-1.5 text-[10px] font-bold leading-none text-white">
                                        {transmitUnreadCount > 99 ? '99+' : transmitUnreadCount}
                                    </span>
                                )}
                            </button>
                            <div className="relative min-w-0 flex-1 sm:flex-initial sm:w-72 maint-search-wrap">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                                <input
                                    type="text"
                                    placeholder="Search vessels..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-white"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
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
                                            <div className="maint-vessel-icon bg-indigo-50 text-indigo-600">
                                                <Package size={16} />
                                            </div>
                                            <span className="maint-vessel-cell">{val || '—'}</span>
                                        </div>
                                    )
                                },
                                { 
                                    key: 'totalParts', 
                                    label: 'Total Items', 
                                    align: 'center',
                                    render: (_, row) => (
                                        <span className="font-bold text-gray-700 font-mono">
                                            {(row.spareParts?.total ?? 0).toString().padStart(2, '0')}
                                        </span>
                                    )
                                },
                                { 
                                    key: 'criticalLow', 
                                    label: 'Critical Low', 
                                    align: 'center',
                                    render: (_, row) => {
                                        const count = row.spareParts?.criticalLow ?? 0;
                                        return (
                                            <Badge variant={count > 0 ? 'danger' : 'default'} size="sm">
                                                {count.toString().padStart(2, '0')}
                                            </Badge>
                                        );
                                    }
                                },
                                { 
                                    key: 'lowStock', 
                                    label: 'Low Stock', 
                                    align: 'center',
                                    render: (_, row) => {
                                        const count = row.spareParts?.lowStock ?? 0;
                                        return (
                                            <Badge variant={count > 0 ? 'warning' : 'default'} size="sm">
                                                {count.toString().padStart(2, '0')}
                                            </Badge>
                                        );
                                    }
                                },
                                {
                                    key: 'health',
                                    label: 'Health',
                                    render: (_, row) => {
                                        const isCritical = (row.spareParts?.criticalLow ?? 0) > 0;
                                        const isLow = (row.spareParts?.lowStock ?? 0) > 0;
                                        if (isCritical) return <Badge variant="danger" size="sm">Critical</Badge>;
                                        if (isLow) return <Badge variant="warning" size="sm">At Risk</Badge>;
                                        return <span className="maint-health-optimal">Optimal</span>;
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
                                            onClick={() => navigate(`/client/maintenance/inventory?vesselId=${row._id}`, { state: { vesselName: row.name } })}
                                        >
                                            Portal
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                    )
                                }
                            ]}
                            data={(stats.vesselStatus || filteredVessels)
                                .map(v => ({
                                    ...v,
                                    spareParts: v.spareParts || { total: 0, lowStock: 0, criticalLow: 0 }
                                }))
                                .filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                .slice((partsPage - 1) * itemsPerPage, partsPage * itemsPerPage)
                            }
                            emptyMessage="No vessels found matching your search."
                            footer={
                                <TableFooter
                                    currentPage={partsPage}
                                    totalPages={Math.ceil(((stats.vesselStatus || filteredVessels).filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase())).length) / itemsPerPage)}
                                    totalItems={(stats.vesselStatus || filteredVessels).filter(v => v.name.toLowerCase().includes(searchQuery.toLowerCase())).length}
                                    itemsPerPage={itemsPerPage}
                                    onPageChange={(page) => setPartsPage(page)}
                                />
                            }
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
                                { key: 'editRequestNote', label: 'Request', render: (val) => val ? <span className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg block max-w-[200px] truncate">{val}</span> : <span className="text-slate-400">—</span> },
                                { key: 'actions', label: 'Actions', render: (_, row) => (
                                    <div className="flex items-center gap-2">
                                        <button 
                                            type="button" 
                                            onClick={() => setViewLogId(row._id)} 
                                            title="View Archive"
                                            className="group flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-tight text-sky-600 bg-sky-50 border border-sky-100 hover:bg-sky-600 hover:text-white transition-all duration-300 shadow-sm shadow-sky-500/5 active:scale-95"
                                        >
                                            <Eye className="h-4 w-4 transition-transform group-hover:scale-110" />
                                            <span>View</span>
                                        </button>
                                        <button 
                                            type="button" 
                                            onClick={() => openEditLog(row._id)} 
                                            disabled={!row.editRequested} 
                                            title={row.editRequested ? "Edit Requested Log" : "No Edit Requested"}
                                            className={`group flex items-center justify-center h-8 w-8 rounded-xl transition-all duration-300 shadow-sm active:scale-95 ${
                                                row.editRequested 
                                                ? 'bg-blue-600 text-white border border-blue-600 hover:bg-blue-700 hover:translate-y-[-2px] shadow-blue-500/10' 
                                                : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
                                            }`}
                                        >
                                            <Pencil className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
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
            {viewLogId && (
                <ViewLogsModal 
                    onClose={() => setViewLogId(null)}
                    savedLogsList={engineLogs.filter(l => {
                        const viewed = engineLogs.find(x => x._id === viewLogId);
                        return viewed && l.vessel === viewed.vessel;
                    })}
                    initialDate={(() => {
                        const viewed = engineLogs.find(x => x._id === viewLogId);
                        return viewed?.logDate ? new Date(viewed.logDate).toISOString().split('T')[0] : '';
                    })()}
                    userType="client"
                />
            )}

            {editLogId && editLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={closeEditLog}>
                    <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-gray-900">Edit Engine & Deck Log — {editLog.logDate ? new Date(editLog.logDate).toLocaleDateString() : ''}</h3>
                            <button type="button" onClick={closeEditLog} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm">
                            <p className="text-gray-600">View-style edit mode: select tab below, review data like View screen, then edit and Save.</p>
                            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                                {[
                                    { id: 'engine', label: 'Engine (1-7)' },
                                    { id: 'tab8', label: 'Tab 8 Voyage' },
                                    { id: 'tab9', label: 'Tab 9 Activity' },
                                    { id: 'tab10', label: 'Tab 10 Drill' },
                                    { id: 'tab11', label: 'Tab 11 Position' }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setEditViewTab(tab.id)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                            editViewTab === tab.id
                                                ? 'bg-blue-600 text-white border-blue-600'
                                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {editViewTab === 'engine' && (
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
                            )}

                            {editViewTab === 'tab8' && (
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 8 Voyage Log (latest watch)</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="border border-gray-200 rounded-xl p-3 bg-slate-50">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Watch Entry</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Officer Name</label><input type="text" value={editLog?.tab8VoyageLog?.watchEntries?.[Math.max((editLog?.tab8VoyageLog?.watchEntries?.length || 1) - 1, 0)]?.oowName || ''} onChange={(e) => updateLatestWatchField('oowName', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Officer Rank</label><input type="text" value={editLog?.tab8VoyageLog?.watchEntries?.[Math.max((editLog?.tab8VoyageLog?.watchEntries?.length || 1) - 1, 0)]?.oowRank || ''} onChange={(e) => updateLatestWatchField('oowRank', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Position Lat</label><input type="text" value={editLog?.tab8VoyageLog?.watchEntries?.[Math.max((editLog?.tab8VoyageLog?.watchEntries?.length || 1) - 1, 0)]?.positionLat || ''} onChange={(e) => updateLatestWatchField('positionLat', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Position Lon</label><input type="text" value={editLog?.tab8VoyageLog?.watchEntries?.[Math.max((editLog?.tab8VoyageLog?.watchEntries?.length || 1) - 1, 0)]?.positionLon || ''} onChange={(e) => updateLatestWatchField('positionLon', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">COG</label><input type="text" value={editLog?.tab8VoyageLog?.watchEntries?.[Math.max((editLog?.tab8VoyageLog?.watchEntries?.length || 1) - 1, 0)]?.cog || ''} onChange={(e) => updateLatestWatchField('cog', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">SOG</label><input type="text" value={editLog?.tab8VoyageLog?.watchEntries?.[Math.max((editLog?.tab8VoyageLog?.watchEntries?.length || 1) - 1, 0)]?.sog || ''} onChange={(e) => updateLatestWatchField('sog', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            )}

                            {editViewTab === 'tab9' && (
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 9 Activity Plan</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="border border-gray-200 rounded-xl p-3 bg-slate-50">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Section A Summary</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Name</label><input type="text" value={editLog?.tab9ActivityPlan?.activityPlanStatus?.name || ''} onChange={(e) => updateTab9StatusField('name', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Vessel Status</label><input type="text" value={editLog?.tab9ActivityPlan?.activityPlanStatus?.vesselStatus || ''} onChange={(e) => updateTab9StatusField('vesselStatus', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Next Port</label><input type="text" value={editLog?.tab9ActivityPlan?.activityPlanStatus?.nextPort || ''} onChange={(e) => updateTab9StatusField('nextPort', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">ETA</label><input type="text" value={editLog?.tab9ActivityPlan?.activityPlanStatus?.etaNextPort || editLog?.tab9ActivityPlan?.activityPlanStatus?.eta || ''} onChange={(e) => updateTab9StatusField('etaNextPort', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            )}

                            {editViewTab === 'tab10' && (
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 10 Drill Records (latest)</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="border border-gray-200 rounded-xl p-3 bg-slate-50">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Drill Entry</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Drill Type</label><input type="text" value={editLog?.tab10DrillRecords?.drillRecordsList?.[0]?.drillType || ''} onChange={(e) => updateFirstDrillField('drillType', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Drill Date</label><input type="date" value={editLog?.tab10DrillRecords?.drillRecordsList?.[0]?.drillDate || ''} onChange={(e) => updateFirstDrillField('drillDate', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Start Time</label><input type="time" value={editLog?.tab10DrillRecords?.drillRecordsList?.[0]?.startTime || ''} onChange={(e) => updateFirstDrillField('startTime', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">End Time</label><input type="time" value={editLog?.tab10DrillRecords?.drillRecordsList?.[0]?.endTime || ''} onChange={(e) => updateFirstDrillField('endTime', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            )}

                            {editViewTab === 'tab11' && (
                                <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tab 11 Position Report (Noon)</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="border border-gray-200 rounded-xl p-3 bg-slate-50">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Noon Report</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Report Date</label><input type="date" value={editLog?.tab11PositionReports?.noonReportForm?.reportDate || ''} onChange={(e) => updateNoonReportField('reportDate', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Report Time</label><input type="time" value={editLog?.tab11PositionReports?.noonReportForm?.reportTime || ''} onChange={(e) => updateNoonReportField('reportTime', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Latitude</label><input type="text" value={editLog?.tab11PositionReports?.noonReportForm?.lat || ''} onChange={(e) => updateNoonReportField('lat', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                            <div><label className="block text-[11px] text-gray-600 mb-1">Longitude</label><input type="text" value={editLog?.tab11PositionReports?.noonReportForm?.lon || ''} onChange={(e) => updateNoonReportField('lon', e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs" /></div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            )}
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

    const renderApprovals = () => {
        const columns = [
            { key: 'workOrderId', label: 'WO ID', sortable: true },
            { key: 'vesselName', label: 'Vessel', sortable: true },
            { key: 'title', label: 'Task', sortable: true },
            { key: 'priority', label: 'Priority', render: (val) => <Badge variant={val === 'Critical' ? 'danger' : 'default'}>{val}</Badge> },
            {
                key: 'workflow',
                label: 'Workflow',
                render: (_, row) => {
                    const st = approvalWorkflow(row);
                    const variant = st === 'Rejected' ? 'danger' : st === VESSEL_WO_REQUEST_LABEL ? 'warning' : st === 'Closed' ? 'success' : 'info';
                    return <Badge variant={variant}>{st}</Badge>;
                }
            },
            {
                key: 'actions',
                label: 'Actions',
                align: 'right',
                render: (_, row) => {
                    const pending = row?.clientApproval?.status === 'Pending' || (!row?.clientApproval?.status && row?.priority === 'Critical');
                    const busy = approvalActionLoadingId === row._id;
                    return (
                        <div className="flex items-center justify-end gap-2 flex-wrap">
                            <Button variant="outline" size="sm" onClick={() => setSelectedApproval(row)} className="gap-1">
                                <Eye className="h-3.5 w-3.5" /> View
                            </Button>
                            <Button
                                size="sm"
                                disabled={!pending || busy}
                                onClick={() => setDecisionModal({ id: row._id, decision: 'Approve', note: '' })}
                                className="gap-1"
                            >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                            </Button>
                            <Button
                                variant="danger"
                                size="sm"
                                disabled={!pending || busy}
                                onClick={() => setRejectModal({ id: row._id, note: '' })}
                                className="gap-1"
                            >
                                <XCircle className="h-3.5 w-3.5" /> Reject
                            </Button>
                        </div>
                    );
                }
            }
        ];

        const data = (approvalRows || []).map((r) => ({
            ...r,
            vesselName: r.vessel?.name || '—'
        }));

        return (
            <div className="maint-incident-card">
                <div className="maint-incident-header">
                    <div>
                        <h2 className="maint-incident-title">Client Work Order Approvals</h2>
                        <p className="maint-incident-subtitle">Approve/Reject only from client maintenance portal</p>
                    </div>
                    <span className="maint-incident-active-badge">{String(data.length).padStart(2, '0')} Pending</span>
                </div>
                {loadingApprovals ? (
                    <div className="p-8 flex justify-center"><Loading /></div>
                ) : (
                    <div className="p-0 overflow-x-auto">
                        <Table variant="client" className="maint-incident-table" columns={columns} data={data} emptyMessage="No approvals pending." />
                    </div>
                )}
            </div>
        );
    };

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
            case 'approvals': return renderApprovals();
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
            <Modal
                isOpen={!!selectedApproval}
                onClose={() => setSelectedApproval(null)}
                title={selectedApproval ? `Work Order ${selectedApproval.workOrderId}` : 'Work Order'}
                size="lg"
            >
                {selectedApproval ? (
                    <div className="space-y-3 text-sm">
                        <p><span className="font-semibold">Vessel:</span> {selectedApproval.vessel?.name || '—'}</p>
                        <p><span className="font-semibold">Task:</span> {selectedApproval.title}</p>
                        <p><span className="font-semibold">Priority:</span> {selectedApproval.priority}</p>
                        <p><span className="font-semibold">Workflow:</span> {approvalWorkflow(selectedApproval)}</p>
                        <p><span className="font-semibold">Description:</span></p>
                        <pre className="whitespace-pre-wrap text-xs bg-slate-50 border rounded-lg p-3">{selectedApproval.description || '—'}</pre>
                    </div>
                ) : null}
            </Modal>
            <Modal
                isOpen={!!decisionModal.id}
                onClose={() => setDecisionModal({ id: '', decision: '', note: '' })}
                title="Approve Work Order"
                size="md"
            >
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Superintendent Comment *
                        <textarea
                            className="mt-2 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                            value={decisionModal.note}
                            onChange={(e) => setDecisionModal((p) => ({ ...p, note: e.target.value }))}
                            placeholder="Add approval comment..."
                        />
                    </label>
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setDecisionModal({ id: '', decision: '', note: '' })}>Cancel</Button>
                        <Button
                            disabled={!decisionModal.note.trim() || approvalActionLoadingId === decisionModal.id}
                            onClick={() => submitDecision(decisionModal.id, 'Approve', decisionModal.note)}
                        >
                            Submit
                        </Button>
                    </div>
                </div>
            </Modal>
            <Modal
                isOpen={!!rejectModal.id}
                onClose={() => setRejectModal({ id: '', note: '' })}
                title="Reject Work Order"
                size="md"
            >
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Rejection Reason *
                        <textarea
                            className="mt-2 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                            value={rejectModal.note}
                            onChange={(e) => setRejectModal((p) => ({ ...p, note: e.target.value }))}
                            placeholder="Add rejection reason..."
                        />
                    </label>
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setRejectModal({ id: '', note: '' })}>Cancel</Button>
                        <Button
                            variant="danger"
                            disabled={!rejectModal.note.trim() || approvalActionLoadingId === rejectModal.id}
                            onClick={() => submitDecision(rejectModal.id, 'Reject', rejectModal.note)}
                        >
                            Reject
                        </Button>
                    </div>
                </div>
            </Modal>
            <Modal
                isOpen={transmitPanelOpen}
                onClose={() => setTransmitPanelOpen(false)}
                title="Transmit alerts (vessel → shore)"
                size="lg"
            >
                <p className="mb-4 text-sm text-gray-600">
                    When a vessel uses <strong>Transmit Alert</strong> on spare parts, your office receives these notifications
                    here. Same alerts are sent to shore admins.
                </p>
                {loadingTransmitAlerts ? (
                    <div className="flex justify-center py-12">
                        <Loading />
                    </div>
                ) : transmitAlerts.length === 0 ? (
                    <p className="py-8 text-center text-sm text-gray-500">No transmit alerts yet.</p>
                ) : (
                    <ul className="max-h-[min(420px,60vh)] space-y-3 overflow-y-auto pr-1">
                        {transmitAlerts.map((n) => {
                            const vesselName = n.metadata?.vesselName || n.metadata?.payload?.vessel?.name || '—';
                            const partCount =
                                n.metadata?.alerts?.length ??
                                n.metadata?.payload?.alerts?.length ??
                                0;
                            const customNote = n.metadata?.customNote || '';
                            return (
                                <li
                                    key={n._id}
                                    className={`rounded-xl border p-4 text-left transition ${
                                        n.isRead ? 'border-gray-100 bg-gray-50/80' : 'border-amber-200 bg-amber-50/40'
                                    }`}
                                >
                                    <button
                                        type="button"
                                        className="w-full text-left"
                                        onClick={() => handleTransmitItemOpen(n)}
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <span className="font-semibold text-gray-900">{n.title}</span>
                                            <span className="shrink-0 text-xs text-gray-500">
                                                {n.createdAt
                                                    ? new Date(n.createdAt).toLocaleString()
                                                    : '—'}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm text-gray-700">{n.message}</p>
                                        <div className="mt-3 flex flex-wrap gap-2 text-xs">
                                            <Badge variant="default" size="sm">
                                                Vessel: {vesselName}
                                            </Badge>
                                            <Badge variant={partCount > 0 ? 'warning' : 'default'} size="sm">
                                                {partCount} part{partCount === 1 ? '' : 's'} in alert
                                            </Badge>
                                            {!n.isRead && (
                                                <Badge variant="danger" size="sm">
                                                    Unread
                                                </Badge>
                                            )}
                                        </div>
                                        {customNote ? (
                                            <p className="mt-2 rounded-lg bg-white/80 p-2 text-xs text-gray-600">
                                                <span className="font-medium text-gray-800">Note: </span>
                                                {customNote}
                                            </p>
                                        ) : null}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </Modal>
        </MaintenanceLayout>
    );
};

export default ClientMaintenanceDashboard;