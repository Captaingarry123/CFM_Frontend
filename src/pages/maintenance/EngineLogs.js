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
import { Card, Button, Input, Loading, Badge } from '../../components/common';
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
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [existingLog, setExistingLog] = useState(null);
    const [history, setHistory] = useState([]);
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
            const log = logs.find(l => l.logDate.startsWith(selectedDate));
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

    if (loading && !existingLog) return <div className="p-20"><Loading /></div>;

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Activity className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Engine & Deck Logs
                    </h1>
                </div>
            }
        >
            <div className="space-y-8">
                {/* Secondary Header / Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Daily Performance Tracking</p>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" icon={Download} onClick={handleDownloadReport}>
                            Export Logs
                        </Button>
                        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 px-4">
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="border-none focus:ring-0 text-sm font-black text-gray-700 outline-none uppercase italic"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Entry Form */}
                    <div className="lg:col-span-2">
                        <Card title="Main Parameters" subtitle="12:00 Local Time Readings" noPadding>
                            <form onSubmit={handleSave}>
                                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {[
                                        { label: 'Running Hours', field: 'runningHours', unit: 'Hrs', icon: Clock },
                                        { label: 'Oil Pressure', field: 'oilPressure', unit: 'Bar', icon: LayoutDashboard },
                                        { label: 'Exhaust Temp', field: 'exhaustTemp', unit: '°C', icon: Activity },
                                        { label: 'Cooling Water', field: 'coolingWaterTemp', unit: '°C', icon: Settings },
                                        { label: 'Fuel Consumption', field: 'fuelConsumption', unit: 'Liters', icon: ArrowDown },
                                        { label: 'Lube Oil Cons.', field: 'lubeOilConsumption', unit: 'Liters', icon: ArrowUp },
                                        { label: 'Main Engine RPM', field: 'rpm', unit: 'RPM', icon: Settings },
                                    ].map((item) => (
                                        <Input
                                            key={item.field}
                                            label={item.label}
                                            type="number"
                                            step="0.01"
                                            required
                                            placeholder="0.00"
                                            value={formData[item.field]}
                                            onChange={(e) => setFormData({ ...formData, [item.field]: e.target.value })}
                                            disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                            error={getFieldStatus(item.field, formData[item.field]) === 'error' ? 'Abnormal Value Detected' : ''}
                                            rightIcon={<span className="text-[10px] font-black text-gray-400 uppercase">{item.unit}</span>}
                                            icon={React.createElement(item.icon, { size: 14 })}
                                        />
                                    ))}

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Observations & Notes</label>
                                        <textarea
                                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium min-h-[100px] transition-all"
                                            value={formData.notes}
                                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                            placeholder="Engine performance, anomalies, or repairs conducted..."
                                        />
                                    </div>
                                </div>

                                <div className="p-6 bg-gray-50 flex items-center justify-between border-t rounded-b-lg">
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <Info className="h-4 w-4" />
                                        <span className="text-[10px] font-bold uppercase italic">Locked after submission</span>
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                        variant={existingLog ? 'outline' : 'primary'}
                                        icon={existingLog ? CheckCircle : Save}
                                    >
                                        {existingLog ? 'Log Saved' : 'Save Daily Log'}
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </div>

                    {/* Alerts & Charts Section */}
                    <div className="space-y-6">
                        <Card title="Fuel Consumption (7D)" noPadding>
                            <div className="h-48 w-full p-4">
                                {history.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={history}>
                                            <defs>
                                                <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                            <XAxis
                                                dataKey="date"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fontSize: 9, fontWeight: 900, fill: '#9ca3af' }}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fontSize: 9, fontWeight: 900, fill: '#9ca3af' }}
                                            />
                                            <Tooltip
                                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontWeight: 900, fontSize: '10px' }}
                                            />
                                            <Area type="monotone" dataKey="consumption" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCons)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-gray-300 text-[10px] font-black uppercase italic">
                                        No consumption data logged
                                    </div>
                                )}
                            </div>
                        </Card>

                        <Card title="System Alerts" header={<div className="flex items-center gap-2"><AlertCircle className="text-red-500" /> <span className="font-black italic uppercase">Active Alerts</span></div>}>
                            {existingLog?.alerts?.length > 0 ? (
                                <div className="space-y-3">
                                    {existingLog.alerts.map((alert, i) => (
                                        <div key={i} className={`p-4 rounded-xl border-l-4 ${alert.level === 'Critical' ? 'bg-red-50 border-red-500' : 'bg-orange-50 border-orange-500'}`}>
                                            <Badge variant={alert.level === 'Critical' ? 'danger' : 'warning'} size="sm" className="mb-2">
                                                {alert.level}
                                            </Badge>
                                            <p className="text-xs font-black text-gray-800 uppercase italic">
                                                {alert.field.replace(/([A-Z])/g, ' $1')} Abnormal: {alert.value}
                                            </p>
                                            <p className="text-[10px] text-gray-500 font-bold mt-1">Threshold: {alert.threshold}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <CheckCircle className="h-12 w-12 text-green-100 mx-auto mb-3" />
                                    <p className="text-sm font-black text-gray-400 uppercase italic">All Systems Optimal</p>
                                    <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest mt-1">No anomalies detected</p>
                                </div>
                            )}
                        </Card>

                        <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white border-none shadow-blue-soft">
                            <div className="space-y-4">
                                <h4 className="font-black uppercase italic tracking-wider flex items-center gap-2">
                                    <Activity size={18} />
                                    Log Summary
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[8px] font-black uppercase opacity-60">Entered By</p>
                                        <p className="text-lg font-black italic truncate">
                                            {existingLog?.enteredBy ?
                                                (typeof existingLog.enteredBy === 'object' ?
                                                    `${existingLog.enteredBy.rank || ''} ${existingLog.enteredBy.lastName || ''}`.trim() :
                                                    existingLog.enteredBy) :
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[8px] font-black uppercase opacity-60">Status</p>
                                        <p className="text-lg font-black italic">{existingLog ? 'SUBMITTED' : 'PENDING'}</p>
                                    </div>
                                    <div>
                                        <p className="text-[8px] font-black uppercase opacity-60">Vessel</p>
                                        <p className="text-lg font-black italic truncate">{user?.vessel?.name || 'Vessel'}</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </MaintenanceLayout>
    );
};

export default EngineLogs;
