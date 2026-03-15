import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    Activity,
    Save,
    AlertCircle,
    Calendar,
    Settings,
    ArrowUp,
    ArrowDown,
    Info,
    Clock,
    CheckCircle,
    Download,
    LayoutDashboard
} from 'lucide-react';
import { Card, Button, Input, Loading, Badge, Table } from '../../components/common';
import '../vessel/DailyCrewList.css';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

const EngineLogs = () => {
    const { user, logout, userType } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [existingLog, setExistingLog] = useState(null);
    const [history, setHistory] = useState([]);
    const [savedLogsList, setSavedLogsList] = useState([]);
    const [formData, setFormData] = useState({
        runningHours: '',
        oilPressure: '',
        exhaustTemp: '',
        coolingWaterTemp: '',
        fuelConsumption: '',
        lubeOilConsumption: '',
        rpm: '',
        notes: ''
    });

    const vesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';

    useEffect(() => {
        if (vesselId && selectedDate) {
            loadLog();
            loadHistory();
        }
    }, [vesselId, selectedDate]);

    const loadLog = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/engine-logs`);
            const logs = Array.isArray(response.data) ? response.data : [];
            setSavedLogsList(logs);
            const log = logs.find(l => (l.logDate && (l.logDate.startsWith ? l.logDate.startsWith(selectedDate) : new Date(l.logDate).toISOString().split('T')[0] === selectedDate)));
            if (log) {
                setExistingLog(log);
                setFormData({
                    runningHours: log.runningHours,
                    oilPressure: log.oilPressure,
                    exhaustTemp: log.exhaustTemp,
                    coolingWaterTemp: log.coolingWaterTemp,
                    fuelConsumption: log.fuelConsumption,
                    lubeOilConsumption: log.lubeOilConsumption,
                    rpm: log.rpm || '',
                    notes: log.notes || ''
                });
            } else {
                setExistingLog(null);
                setFormData({
                    runningHours: '',
                    oilPressure: '',
                    exhaustTemp: '',
                    coolingWaterTemp: '',
                    fuelConsumption: '',
                    lubeOilConsumption: '',
                    rpm: '',
                    notes: ''
                });
            }
        } catch (error) {
            console.error('Error loading logs:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadHistory = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/engine-logs`);
            const logs = Array.isArray(response.data) ? response.data : [];
            const sorted = logs
                .sort((a, b) => new Date(a.logDate) - new Date(b.logDate))
                .slice(-7)
                .map(l => ({
                    date: new Date(l.logDate).toLocaleDateString(undefined, { day: '2-digit', month: 'short' }),
                    consumption: parseFloat(l.fuelConsumption) || 0
                }));
            setHistory(sorted);
        } catch (error) {
            console.error('Error loading history:', error);
        }
    };

    const handleDownloadReport = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/engine-logs/report`, {
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `EngineLogReport_${vesselId}.xlsx`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            toast.success('Engine logs exported successfully');
        } catch (error) {
            toast.error('Failed to export engine logs');
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            await api.post('/maintenance/engine-logs', {
                ...formData,
                vessel: vesselId,
                logDate: selectedDate
            });
            toast.success('Engine log saved successfully');
            loadLog();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save engine log');
        }
    };

    const getFieldStatus = (field, value) => {
        if (!value) return '';
        const val = parseFloat(value);
        if (field === 'oilPressure' && val < 5.0) return 'error';
        if (field === 'exhaustTemp' && val > 400) return 'error';
        return '';
    };

    const formFields = [
        { label: 'Running Hours', field: 'runningHours', unit: 'HRS', icon: Clock },
        { label: 'Oil Pressure', field: 'oilPressure', unit: 'BAR', icon: LayoutDashboard },
        { label: 'Exhaust Temp', field: 'exhaustTemp', unit: '°C', icon: Activity },
        { label: 'Cooling Water', field: 'coolingWaterTemp', unit: '°C', icon: Settings },
        { label: 'Fuel Consumption', field: 'fuelConsumption', unit: 'LITERS', icon: ArrowDown },
        { label: 'Lube Oil Cons.', field: 'lubeOilConsumption', unit: 'LITERS', icon: ArrowUp },
        { label: 'Main Engine RPM', field: 'rpm', unit: 'RPM', icon: Settings },
    ];

    const mainContent = (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80">
                        <h2 className="text-base font-bold text-slate-900">Main Parameters</h2>
                        <p className="text-xs text-slate-500 mt-0.5">12:00 Local Time Readings</p>
                    </div>
                    <form onSubmit={handleSave}>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                            {formFields.map((item) => (
                                <div key={item.field}>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {item.label} <span className="text-rose-500">*</span>
                                    </label>
                                    <div className="relative flex items-center">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none text-slate-400 w-5 flex-shrink-0">
                                            {React.createElement(item.icon, { className: 'h-4 w-4', strokeWidth: 2 })}
                                        </span>
                                        <input
                                            type="number"
                                            step="0.01"
                                            required
                                            placeholder="0.00"
                                            value={formData[item.field]}
                                            onChange={(e) => setFormData({ ...formData, [item.field]: e.target.value })}
                                            disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                            className="premium-input w-full py-2.5 pr-14"
                                            style={{ paddingLeft: '2.75rem' }}
                                        />
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-500 uppercase pointer-events-none">{item.unit}</span>
                                    </div>
                                    {getFieldStatus(item.field, formData[item.field]) === 'error' && (
                                        <p className="text-xs text-rose-600 mt-1 font-medium">Abnormal value detected</p>
                                    )}
                                </div>
                            ))}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Observations & Notes</label>
                                <textarea
                                    className="premium-input w-full min-h-[100px] resize-y"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    placeholder="Engine performance, anomalies, or repairs conducted..."
                                    disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                />
                            </div>
                        </div>
                        <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-2 text-slate-500">
                                <Info className="h-4 w-4" />
                                <span className="text-xs font-medium">Locked after submission</span>
                            </div>
                            <button
                                type="submit"
                                disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${existingLog ? 'bg-slate-100 text-slate-600 border border-slate-200' : 'bg-sky-600 text-white hover:bg-sky-700 shadow-lg'}`}
                            >
                                {existingLog ? <CheckCircle className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                                {existingLog ? 'Log Saved' : 'Save Daily Log'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="space-y-6">
                <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/80">
                        <h3 className="text-sm font-bold text-slate-900">Fuel Consumption (7D)</h3>
                    </div>
                    <div className="h-48 w-full p-4">
                        {history.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={history}>
                                    <defs>
                                        <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} />
                                    <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgba(15,23,42,0.08)', fontSize: 11 }} />
                                    <Area type="monotone" dataKey="consumption" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorCons)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                                No consumption data logged
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-rose-500" />
                        <h3 className="text-sm font-bold text-slate-900">Active Alerts</h3>
                    </div>
                    <div className="p-5">
                        {existingLog?.alerts?.length > 0 ? (
                            <div className="space-y-3">
                                {existingLog.alerts.map((alert, i) => (
                                    <div key={i} className={`p-4 rounded-xl border-l-4 ${alert.level === 'Critical' ? 'bg-rose-50 border-rose-500' : 'bg-amber-50 border-amber-500'}`}>
                                        <Badge variant={alert.level === 'Critical' ? 'danger' : 'warning'} size="sm" className="mb-2">{alert.level}</Badge>
                                        <p className="text-sm font-semibold text-slate-800">{alert.field.replace(/([A-Z])/g, ' $1')} abnormal: {alert.value}</p>
                                        <p className="text-xs text-slate-500 mt-1">Threshold: {alert.threshold}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto mb-3" />
                                <p className="text-sm font-semibold text-emerald-600">All systems optimal</p>
                                <p className="text-xs text-slate-500 mt-1">No anomalies detected</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-sky-600 to-sky-800 rounded-3xl shadow-[0_18px_45px_rgba(14,165,233,0.25)] border border-sky-500/20 p-5 text-white">
                    <h4 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2 mb-4">
                        <Activity size={18} />
                        Log Summary
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-[10px] font-semibold uppercase opacity-80">Entered By</p>
                            <p className="text-sm font-bold truncate">
                                {existingLog?.enteredBy ? (typeof existingLog.enteredBy === 'object' ? `${existingLog.enteredBy.rank || ''} ${existingLog.enteredBy.lastName || ''}`.trim() : existingLog.enteredBy) : 'N/A'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase opacity-80">Status</p>
                            <p className="text-sm font-bold">{existingLog ? 'Submitted' : 'Pending'}</p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-[10px] font-semibold uppercase opacity-80">Vessel</p>
                            <p className="text-sm font-bold truncate">{user?.vessel?.name || 'Vessel'}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Saved logs table - full width at bottom, spans entire row */}
            <div className="mt-10 w-full lg:col-span-3 bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80">
                    <h3 className="text-base font-bold text-slate-900">Saved Engine & Deck Logs</h3>
                    <p className="text-xs text-slate-500 mt-0.5">All saved log entries in table format</p>
                </div>
                <div className="p-0 overflow-x-auto w-full">
                    <Table
                        columns={[
                            { key: 'logDate', label: 'Date', sortable: true, render: (val) => val ? new Date(val).toLocaleDateString() : '—' },
                            { key: 'runningHours', label: 'Running Hrs' },
                            { key: 'oilPressure', label: 'Oil Pressure (Bar)' },
                            { key: 'exhaustTemp', label: 'Exhaust Temp (°C)' },
                            { key: 'coolingWaterTemp', label: 'Cooling Water (°C)' },
                            { key: 'fuelConsumption', label: 'Fuel' },
                            { key: 'lubeOilConsumption', label: 'Lube Oil' },
                            { key: 'rpm', label: 'RPM' },
                            { key: 'notes', label: 'Notes', render: (v) => (v || '—').toString().slice(0, 40) + ((v || '').length > 40 ? '…' : '') }
                        ]}
                        data={savedLogsList.map(l => ({
                            ...l,
                            logDate: l.logDate,
                            notes: l.notes || l.remarks || ''
                        }))}
                        emptyMessage="No saved logs yet."
                    />
                </div>
            </div>
        </div>
    );

    if (userType === 'vessel') {
        return (
            <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
                <div className="space-y-8">
                    <div className="premium-vessel-header mb-8">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                            <div className="header-title-section">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                                        <Activity className="h-7 w-7 text-sky-400" />
                                    </div>
                                    <h1 className="text-white">ENGINE & DECK LOGS</h1>
                                </div>
                                <p className="text-slate-400 font-medium">Daily performance tracking</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={handleDownloadReport}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-500/60 text-slate-200 text-sm font-semibold hover:bg-white/10 transition-colors"
                                >
                                    <Download className="h-4 w-4" /> Export Logs
                                </button>
                                <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-2 rounded-xl border border-slate-700/60">
                                    <Calendar className="h-4 w-4 text-sky-400" />
                                    <input
                                        type="date"
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        className="bg-transparent text-white text-sm font-medium border-none focus:ring-0 outline-none [color-scheme:dark]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    {loading ? <div className="py-12 flex justify-center"><Loading /></div> : mainContent}
                </div>
            </div>
        );
    }

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Activity className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">Engine & Deck Logs</h1>
                </div>
            }
        >
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Daily Performance Tracking</p>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" icon={Download} onClick={handleDownloadReport}>Export Logs</Button>
                        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 px-4">
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="border-none focus:ring-0 text-sm font-black text-gray-700 outline-none uppercase italic" />
                        </div>
                    </div>
                </div>
                {loading ? <div className="py-12 flex justify-center"><Loading /></div> : mainContent}
            </div>
        </MaintenanceLayout>
    );
};

export default EngineLogs;
