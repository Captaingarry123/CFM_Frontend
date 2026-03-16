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

const LOG_TABS = [
    { id: 'tab1', label: '1 Engine Operations' },
    { id: 'tab2', label: '2 Generators & Boiler' },
    { id: 'tab3', label: '3 Fuel Oil' },
    { id: 'tab4', label: '4 Lube Oil' },
    { id: 'tab5', label: '5 Fresh Water & Boiler' },
    { id: 'tab6', label: '6 Waste & Environmental' },
    { id: 'tab7', label: '7 Remarks & Sign-off' }
];
const LOG_TAB_IDS = LOG_TABS.map((tab) => tab.id);

const TAB_PANEL_META = {
    tab1: { title: 'Tab 1 - Main Engine Operations', subtitle: 'Single-value fields (as per client vessel document). Odometer totals auto-carry from previous log when available.' },
    tab2: { title: 'Tab 2 - Generators & Boiler', subtitle: 'Single-value fields. Running hours are odometer-style readings.' },
    tab3: { title: 'Tab 3 - Fuel Oil', subtitle: 'Three-value model: Opening / Consumed / ROB.' },
    tab4: { title: 'Tab 4 - Lube Oil', subtitle: 'Three-value model with Added (Top-Up) fields.' },
    tab5: { title: 'Tab 5 - Fresh Water & Boiler', subtitle: 'Three-value model with Produced field for Domestic Fresh Water.' },
    tab6: { title: 'Tab 6 - Waste & Environmental', subtitle: 'Reverse balance model: Opening + Generated - Discharged = Closing.' },
    tab7: { title: 'Tab 7 - Remarks & Sign-off', subtitle: 'Single-field remarks and sign-off details.' }
};

const defaultTriplet = () => ({ opening: '', consumed: '', rob: '' });

const getDefaultFormData = () => ({
    runningHours: '',
    meTotalRunningHours: '',
    oilPressure: '',
    exhaustTemp: '',
    coolingWaterTemp: '',
    engineRpm: '',
    turbochargerRpm: '',
    scavengeAirPressure: '',
    tab3FuelOil: {
        hfo: defaultTriplet(),
        mdo: defaultTriplet(),
        vlsfoEnabled: false,
        vlsfo: defaultTriplet()
    },
    tab2: {
        generator1: { runningHoursToday: '', totalRunningHours: '' },
        generator2: { runningHoursToday: '', totalRunningHours: '' },
        generator3: { runningHoursToday: '', totalRunningHours: '' },
        boiler: { runningHoursToday: '', steamPressure: '', feedWaterTemperature: '' }
    },
    tab4LubeOil: {
        meSump: { opening: '', consumed: '', added: '', rob: '' },
        generatorLubeOil: { opening: '', consumed: '', added: '', rob: '' },
        cylinderOilEnabled: false,
        cylinderOil: defaultTriplet()
    },
    tab5FreshWater: {
        domestic: { opening: '', produced: '', consumed: '', rob: '' },
        technical: defaultTriplet(),
        boilerFeed: defaultTriplet()
    },
    tab6Waste: {
        sludge: { opening: '', generated: '', discharged: '', closing: '' },
        bilge: { opening: '', accumulated: '', discharged: '', closing: '', owsUsedToday: false }
    },
    tab7Remarks: {
        generalRemarks: '',
        weatherSeaState: '',
        portName: '',
        inPortToday: false,
        countersignedBy: ''
    },
    notes: ''
});

const calcMismatch = (expected, actual, tolerance) => {
    const e = Number(expected);
    const a = Number(actual);
    if ([e, a].some(v => !Number.isFinite(v))) return null;
    const difference = Math.abs(e - a);
    if (difference <= tolerance) return null;
    return { expected: e, difference, tolerance };
};

const getPreviousLogForDate = (logs, selectedDate) => {
    const selectedTs = new Date(selectedDate).setHours(23, 59, 59, 999);
    return [...logs]
        .filter((l) => l.logDate && new Date(l.logDate).getTime() < selectedTs)
        .sort((a, b) => new Date(b.logDate).getTime() - new Date(a.logDate).getTime())[0] || null;
};

const getPrefilledFormFromPreviousLog = (previousLog) => {
    const next = getDefaultFormData();
    if (!previousLog) return next;

    // Odometer-style carry forward values
    next.meTotalRunningHours = previousLog.meTotalRunningHours ?? previousLog.tab1MainEngine?.meTotalRunningHours ?? '';
    next.tab2.generator1.totalRunningHours = previousLog.tab2?.generator1?.totalRunningHours ?? '';
    next.tab2.generator2.totalRunningHours = previousLog.tab2?.generator2?.totalRunningHours ?? '';
    next.tab2.generator3.totalRunningHours = previousLog.tab2?.generator3?.totalRunningHours ?? '';

    next.tab3FuelOil.hfo.opening = previousLog.tab3FuelOil?.hfo?.rob ?? '';
    next.tab3FuelOil.mdo.opening = previousLog.tab3FuelOil?.mdo?.rob ?? '';
    next.tab3FuelOil.vlsfoEnabled = !!previousLog.tab3FuelOil?.vlsfoEnabled;
    next.tab3FuelOil.vlsfo.opening = previousLog.tab3FuelOil?.vlsfo?.rob ?? '';

    next.tab4LubeOil.meSump.opening = previousLog.tab4LubeOil?.meSump?.rob ?? '';
    next.tab4LubeOil.generatorLubeOil.opening = previousLog.tab4LubeOil?.generatorLubeOil?.rob ?? '';
    next.tab4LubeOil.cylinderOilEnabled = !!previousLog.tab4LubeOil?.cylinderOilEnabled;
    next.tab4LubeOil.cylinderOil.opening = previousLog.tab4LubeOil?.cylinderOil?.rob ?? '';

    next.tab5FreshWater.domestic.opening = previousLog.tab5FreshWater?.domestic?.rob ?? '';
    next.tab5FreshWater.technical.opening = previousLog.tab5FreshWater?.technical?.rob ?? '';
    next.tab5FreshWater.boilerFeed.opening = previousLog.tab5FreshWater?.boilerFeed?.rob ?? '';

    next.tab6Waste.sludge.opening = previousLog.tab6Waste?.sludge?.closing ?? '';
    next.tab6Waste.bilge.opening = previousLog.tab6Waste?.bilge?.closing ?? '';

    return next;
};

const EngineLogs = () => {
    const { user, logout, userType } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [existingLog, setExistingLog] = useState(null);
    const [history, setHistory] = useState([]);
    const [savedLogsList, setSavedLogsList] = useState([]);
    const [crewSigners, setCrewSigners] = useState([]);
    const [activeLogTab, setActiveLogTab] = useState('tab1');
    const [logConfig, setLogConfig] = useState({
        hasGenerator3: false,
        vlsfoEnabled: false,
        cylinderOilEnabled: false,
        sludgeTankCapacityM3: 0
    });
    const [formData, setFormData] = useState(getDefaultFormData());

    const vesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';
    const isLocked = existingLog && !user?.isStaff && user?.role !== 'super_admin';
    const activeTabIndex = LOG_TAB_IDS.indexOf(activeLogTab);
    const isFirstTab = activeTabIndex <= 0;
    const isLastTab = activeTabIndex === LOG_TAB_IDS.length - 1;

    const openTab = (tabId) => setActiveLogTab(tabId);
    const goToNextTab = () => {
        if (isLastTab) return;
        setActiveLogTab(LOG_TAB_IDS[activeTabIndex + 1]);
    };
    const goToPrevTab = () => {
        if (isFirstTab) return;
        setActiveLogTab(LOG_TAB_IDS[activeTabIndex - 1]);
    };

    useEffect(() => {
        if (vesselId && selectedDate) {
            loadConfig();
            loadLog();
            loadHistory();
        }
    }, [vesselId, selectedDate]);

    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            tab3FuelOil: {
                ...prev.tab3FuelOil,
                vlsfoEnabled: !!logConfig.vlsfoEnabled
            },
            tab4LubeOil: {
                ...prev.tab4LubeOil,
                cylinderOilEnabled: !!logConfig.cylinderOilEnabled
            }
        }));
    }, [logConfig.vlsfoEnabled, logConfig.cylinderOilEnabled]);

    const loadConfig = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/engine-log-config`);
            const config = response.data?.logConfig || {};
            setLogConfig({
                hasGenerator3: !!config.hasGenerator3,
                vlsfoEnabled: !!config.vlsfoEnabled,
                cylinderOilEnabled: !!config.cylinderOilEnabled,
                sludgeTankCapacityM3: Number(config.sludgeTankCapacityM3 || 0)
            });
            setCrewSigners(Array.isArray(response.data?.crewList) ? response.data.crewList : []);
        } catch (error) {
            console.error('Error loading engine log config:', error);
        }
    };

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
                    meTotalRunningHours: log.meTotalRunningHours || '',
                    oilPressure: log.oilPressure,
                    exhaustTemp: log.exhaustTemp,
                    coolingWaterTemp: log.coolingWaterTemp,
                    engineRpm: log.engineRpm || log.rpm || '',
                    turbochargerRpm: log.turbochargerRpm || '',
                    scavengeAirPressure: log.scavengeAirPressure || '',
                    tab3FuelOil: {
                        hfo: {
                            opening: log.tab3FuelOil?.hfo?.opening ?? '',
                            consumed: log.tab3FuelOil?.hfo?.consumed ?? '',
                            rob: log.tab3FuelOil?.hfo?.rob ?? ''
                        },
                        mdo: {
                            opening: log.tab3FuelOil?.mdo?.opening ?? '',
                            consumed: log.tab3FuelOil?.mdo?.consumed ?? '',
                            rob: log.tab3FuelOil?.mdo?.rob ?? ''
                        },
                        vlsfoEnabled: !!log.tab3FuelOil?.vlsfoEnabled,
                        vlsfo: {
                            opening: log.tab3FuelOil?.vlsfo?.opening ?? '',
                            consumed: log.tab3FuelOil?.vlsfo?.consumed ?? '',
                            rob: log.tab3FuelOil?.vlsfo?.rob ?? ''
                        }
                    },
                    tab2: {
                        generator1: {
                            runningHoursToday: log.tab2?.generator1?.runningHoursToday ?? '',
                            totalRunningHours: log.tab2?.generator1?.totalRunningHours ?? ''
                        },
                        generator2: {
                            runningHoursToday: log.tab2?.generator2?.runningHoursToday ?? '',
                            totalRunningHours: log.tab2?.generator2?.totalRunningHours ?? ''
                        },
                        generator3: {
                            runningHoursToday: log.tab2?.generator3?.runningHoursToday ?? '',
                            totalRunningHours: log.tab2?.generator3?.totalRunningHours ?? ''
                        },
                        boiler: {
                            runningHoursToday: log.tab2?.boiler?.runningHoursToday ?? '',
                            steamPressure: log.tab2?.boiler?.steamPressure ?? '',
                            feedWaterTemperature: log.tab2?.boiler?.feedWaterTemperature ?? ''
                        }
                    },
                    tab4LubeOil: {
                        meSump: {
                            opening: log.tab4LubeOil?.meSump?.opening ?? '',
                            consumed: log.tab4LubeOil?.meSump?.consumed ?? '',
                            added: log.tab4LubeOil?.meSump?.added ?? '',
                            rob: log.tab4LubeOil?.meSump?.rob ?? ''
                        },
                        generatorLubeOil: {
                            opening: log.tab4LubeOil?.generatorLubeOil?.opening ?? '',
                            consumed: log.tab4LubeOil?.generatorLubeOil?.consumed ?? '',
                            added: log.tab4LubeOil?.generatorLubeOil?.added ?? '',
                            rob: log.tab4LubeOil?.generatorLubeOil?.rob ?? ''
                        },
                        cylinderOilEnabled: !!log.tab4LubeOil?.cylinderOilEnabled,
                        cylinderOil: {
                            opening: log.tab4LubeOil?.cylinderOil?.opening ?? '',
                            consumed: log.tab4LubeOil?.cylinderOil?.consumed ?? '',
                            rob: log.tab4LubeOil?.cylinderOil?.rob ?? ''
                        }
                    },
                    tab5FreshWater: {
                        domestic: {
                            opening: log.tab5FreshWater?.domestic?.opening ?? '',
                            produced: log.tab5FreshWater?.domestic?.produced ?? '',
                            consumed: log.tab5FreshWater?.domestic?.consumed ?? '',
                            rob: log.tab5FreshWater?.domestic?.rob ?? ''
                        },
                        technical: {
                            opening: log.tab5FreshWater?.technical?.opening ?? '',
                            consumed: log.tab5FreshWater?.technical?.consumed ?? '',
                            rob: log.tab5FreshWater?.technical?.rob ?? ''
                        },
                        boilerFeed: {
                            opening: log.tab5FreshWater?.boilerFeed?.opening ?? '',
                            consumed: log.tab5FreshWater?.boilerFeed?.consumed ?? '',
                            rob: log.tab5FreshWater?.boilerFeed?.rob ?? ''
                        }
                    },
                    tab6Waste: {
                        sludge: {
                            opening: log.tab6Waste?.sludge?.opening ?? '',
                            generated: log.tab6Waste?.sludge?.generated ?? '',
                            discharged: log.tab6Waste?.sludge?.discharged ?? '',
                            closing: log.tab6Waste?.sludge?.closing ?? ''
                        },
                        bilge: {
                            opening: log.tab6Waste?.bilge?.opening ?? '',
                            accumulated: log.tab6Waste?.bilge?.accumulated ?? '',
                            discharged: log.tab6Waste?.bilge?.discharged ?? '',
                            closing: log.tab6Waste?.bilge?.closing ?? '',
                            owsUsedToday: !!log.tab6Waste?.bilge?.owsUsedToday
                        }
                    },
                    tab7Remarks: {
                        generalRemarks: log.tab7Remarks?.generalRemarks || log.notes || '',
                        weatherSeaState: log.tab7Remarks?.weatherSeaState || '',
                        portName: log.tab7Remarks?.portName || '',
                        inPortToday: !!log.tab7Remarks?.inPortToday,
                        countersignedBy: log.tab7Remarks?.countersignedBy || ''
                    },
                    notes: log.notes || log.tab7Remarks?.generalRemarks || ''
                });
            } else {
                setExistingLog(null);
                const previousLog = getPreviousLogForDate(logs, selectedDate);
                setFormData(getPrefilledFormFromPreviousLog(previousLog));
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
                tab1MainEngine: {
                    runningHours: formData.runningHours,
                    meTotalRunningHours: formData.meTotalRunningHours,
                    oilPressure: formData.oilPressure,
                    exhaustTemp: formData.exhaustTemp,
                    coolingWaterTemp: formData.coolingWaterTemp,
                    engineRpm: formData.engineRpm,
                    turbochargerRpm: formData.turbochargerRpm,
                    scavengeAirPressure: formData.scavengeAirPressure
                },
                fuelConsumption:
                    (Number(formData.tab3FuelOil.hfo.consumed) || 0) +
                    (Number(formData.tab3FuelOil.mdo.consumed) || 0) +
                    (formData.tab3FuelOil.vlsfoEnabled ? (Number(formData.tab3FuelOil.vlsfo.consumed) || 0) : 0),
                tab7Remarks: {
                    ...formData.tab7Remarks,
                    generalRemarks: formData.tab7Remarks.generalRemarks || formData.notes || ''
                },
                notes: formData.tab7Remarks.generalRemarks || formData.notes || '',
                vessel: vesselId,
                logDate: selectedDate
            });
            toast.success('Engine log saved successfully');
            loadLog();
        } catch (error) {
            const apiMessage = error.response?.data?.message;
            const apiErrors = error.response?.data?.errors;
            if (Array.isArray(apiErrors) && apiErrors.length) {
                toast.error(`${apiMessage || 'Validation failed'} ${apiErrors[0]}`);
            } else {
                toast.error(apiMessage || 'Failed to save engine log');
            }
        }
    };

    const getFieldStatus = (field, value) => {
        if (!value) return '';
        const val = parseFloat(value);
        if (field === 'oilPressure' && val < 5.5) return 'error';
        if (field === 'exhaustTemp' && val > 370) return 'error';
        if (field === 'coolingWaterTemp' && val > 83) return 'error';
        return '';
    };

    const formFields = [
        { label: 'Running Hours - Today', field: 'runningHours', unit: 'HRS', icon: Clock, required: true },
        { label: 'ME Total Running Hours', field: 'meTotalRunningHours', unit: 'HRS', icon: Clock, required: true },
        { label: 'Lube Oil Pressure', field: 'oilPressure', unit: 'BAR', icon: LayoutDashboard, required: true },
        { label: 'Exhaust Temperature', field: 'exhaustTemp', unit: '°C', icon: Activity, required: true },
        { label: 'Cooling Water Temperature', field: 'coolingWaterTemp', unit: '°C', icon: Settings, required: true },
        { label: 'Engine RPM', field: 'engineRpm', unit: 'RPM', icon: Settings, required: false },
        { label: 'Turbocharger RPM', field: 'turbochargerRpm', unit: 'RPM', icon: ArrowUp, required: false },
        { label: 'Scavenge Air Pressure', field: 'scavengeAirPressure', unit: 'BAR', icon: ArrowDown, required: false }
    ];

    const updateFuelField = (fuelType, key, value) => {
        setFormData(prev => ({
            ...prev,
            tab3FuelOil: {
                ...prev.tab3FuelOil,
                [fuelType]: {
                    ...prev.tab3FuelOil[fuelType],
                    [key]: value
                }
            }
        }));
    };

    const updateTab2Field = (section, key, value) => {
        setFormData(prev => ({
            ...prev,
            tab2: {
                ...prev.tab2,
                [section]: {
                    ...prev.tab2[section],
                    [key]: value
                }
            }
        }));
    };

    const updateTab4Field = (section, key, value) => {
        setFormData(prev => ({
            ...prev,
            tab4LubeOil: {
                ...prev.tab4LubeOil,
                [section]: {
                    ...prev.tab4LubeOil[section],
                    [key]: value
                }
            }
        }));
    };

    const updateTab5Field = (section, key, value) => {
        setFormData(prev => ({
            ...prev,
            tab5FreshWater: {
                ...prev.tab5FreshWater,
                [section]: {
                    ...prev.tab5FreshWater[section],
                    [key]: value
                }
            }
        }));
    };

    const updateTab6Field = (section, key, value) => {
        setFormData(prev => ({
            ...prev,
            tab6Waste: {
                ...prev.tab6Waste,
                [section]: {
                    ...prev.tab6Waste[section],
                    [key]: value
                }
            }
        }));
    };

    const fuelWarnings = {
        hfo: calcMismatch(
            (Number(formData.tab3FuelOil.hfo.opening) || 0) - (Number(formData.tab3FuelOil.hfo.consumed) || 0),
            formData.tab3FuelOil.hfo.rob,
            0.5
        ),
        mdo: calcMismatch(
            (Number(formData.tab3FuelOil.mdo.opening) || 0) - (Number(formData.tab3FuelOil.mdo.consumed) || 0),
            formData.tab3FuelOil.mdo.rob,
            0.2
        ),
        vlsfo: formData.tab3FuelOil.vlsfoEnabled
            ? calcMismatch(
                (Number(formData.tab3FuelOil.vlsfo.opening) || 0) - (Number(formData.tab3FuelOil.vlsfo.consumed) || 0),
                formData.tab3FuelOil.vlsfo.rob,
                0.5
            )
            : null
    };

    const tab4Warnings = {
        meSump: calcMismatch(
            (Number(formData.tab4LubeOil.meSump.opening) || 0) - (Number(formData.tab4LubeOil.meSump.consumed) || 0) + (Number(formData.tab4LubeOil.meSump.added) || 0),
            formData.tab4LubeOil.meSump.rob,
            5
        ),
        generatorLubeOil: calcMismatch(
            (Number(formData.tab4LubeOil.generatorLubeOil.opening) || 0) - (Number(formData.tab4LubeOil.generatorLubeOil.consumed) || 0) + (Number(formData.tab4LubeOil.generatorLubeOil.added) || 0),
            formData.tab4LubeOil.generatorLubeOil.rob,
            5
        ),
        cylinderOil: formData.tab4LubeOil.cylinderOilEnabled
            ? calcMismatch(
                (Number(formData.tab4LubeOil.cylinderOil.opening) || 0) - (Number(formData.tab4LubeOil.cylinderOil.consumed) || 0),
                formData.tab4LubeOil.cylinderOil.rob,
                5
            )
            : null
    };

    const tab5Warnings = {
        domestic: calcMismatch(
            (Number(formData.tab5FreshWater.domestic.opening) || 0) + (Number(formData.tab5FreshWater.domestic.produced) || 0) - (Number(formData.tab5FreshWater.domestic.consumed) || 0),
            formData.tab5FreshWater.domestic.rob,
            0.5
        ),
        technical: calcMismatch(
            (Number(formData.tab5FreshWater.technical.opening) || 0) - (Number(formData.tab5FreshWater.technical.consumed) || 0),
            formData.tab5FreshWater.technical.rob,
            0.5
        ),
        boilerFeed: calcMismatch(
            (Number(formData.tab5FreshWater.boilerFeed.opening) || 0) - (Number(formData.tab5FreshWater.boilerFeed.consumed) || 0),
            formData.tab5FreshWater.boilerFeed.rob,
            0.2
        )
    };

    const tab6Warnings = {
        sludge: calcMismatch(
            (Number(formData.tab6Waste.sludge.opening) || 0) + (Number(formData.tab6Waste.sludge.generated) || 0) - (Number(formData.tab6Waste.sludge.discharged) || 0),
            formData.tab6Waste.sludge.closing,
            0.1
        ),
        bilge: calcMismatch(
            (Number(formData.tab6Waste.bilge.opening) || 0) + (Number(formData.tab6Waste.bilge.accumulated) || 0) - (Number(formData.tab6Waste.bilge.discharged) || 0),
            formData.tab6Waste.bilge.closing,
            0.1
        )
    };

    const liveMismatchCount = [
        fuelWarnings.hfo,
        fuelWarnings.mdo,
        fuelWarnings.vlsfo,
        tab4Warnings.meSump,
        tab4Warnings.generatorLubeOil,
        tab4Warnings.cylinderOil,
        tab5Warnings.domestic,
        tab5Warnings.technical,
        tab5Warnings.boilerFeed,
        tab6Warnings.sludge,
        tab6Warnings.bilge
    ].filter(Boolean).length;

    const hasAutoPrefilledOpening = !existingLog && [
        formData.tab3FuelOil.hfo.opening,
        formData.tab3FuelOil.mdo.opening,
        formData.tab4LubeOil.meSump.opening,
        formData.tab5FreshWater.domestic.opening,
        formData.tab6Waste.sludge.opening
    ].some((v) => v !== '' && v !== null && v !== undefined);

    const mainContent = (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/80">
                        <div className="mb-3 overflow-x-auto">
                            <div className="flex items-center min-w-max border-b border-slate-200">
                            {LOG_TABS.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => openTab(tab.id)}
                                    className={`text-[11px] font-semibold px-3 py-2 border-b-2 -mb-px whitespace-nowrap transition-colors ${
                                        activeLogTab === tab.id
                                            ? 'text-teal-700 border-teal-600'
                                            : 'text-slate-500 border-transparent hover:text-slate-700'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                            </div>
                        </div>
                        <h2 className="text-base font-bold text-slate-900">{TAB_PANEL_META[activeLogTab]?.title}</h2>
                        <p className="text-xs text-slate-500 mt-0.5">{TAB_PANEL_META[activeLogTab]?.subtitle}</p>
                    </div>
                    <form onSubmit={handleSave}>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                            {activeLogTab === 'tab1' && formFields.map((item) => (
                                <div key={item.field}>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {item.label} {item.required && <span className="text-rose-500">*</span>}
                                    </label>
                                    <div className="relative flex items-center">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none text-slate-400 w-5 flex-shrink-0">
                                            {React.createElement(item.icon, { className: 'h-4 w-4', strokeWidth: 2 })}
                                        </span>
                                        <input
                                            type="number"
                                            step="0.01"
                                            required={!!item.required}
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
                            {activeLogTab === 'tab3' && (
                            <div className="md:col-span-2 pt-1">
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap">
                                        <h3 className="text-sm font-bold text-slate-900">Tab 3 - Fuel Oil (Three-Value Model)</h3>
                                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                                            <input
                                                type="checkbox"
                                                checked={logConfig.vlsfoEnabled}
                                                readOnly
                                                disabled
                                            />
                                            VLSFO enabled by Admin vessel config
                                        </label>
                                    </div>
                                    <div className="p-4 space-y-4">
                                        <p className="text-[11px] text-slate-600">
                                            CURRENT / OPENING (blue), CONSUMED / USED TODAY (red), REMAINING / ROB (green). On save, the system auto-checks balance and shows amber inline warning on mismatch.
                                        </p>
                                        {hasAutoPrefilledOpening && (
                                            <p className="text-[11px] text-emerald-700 font-semibold">
                                                Opening values are auto-prefilled from the most recent previous log ROB/closing values.
                                            </p>
                                        )}
                                        {[
                                            { key: 'hfo', title: 'Heavy Fuel Oil (HFO)', unit: 'MT', tolerance: '±0.5 MT', warning: fuelWarnings.hfo },
                                            { key: 'mdo', title: 'Marine Diesel Oil (MDO)', unit: 'MT', tolerance: '±0.2 MT', warning: fuelWarnings.mdo },
                                            ...(logConfig.vlsfoEnabled ? [{ key: 'vlsfo', title: 'VLSFO', unit: 'MT', tolerance: '±0.5 MT', warning: fuelWarnings.vlsfo }] : [])
                                        ].map((item) => (
                                            <div key={item.key} className="border border-slate-200 rounded-xl overflow-hidden">
                                                <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                                                    <p className="text-xs font-bold text-slate-700 uppercase tracking-wide">{item.title}</p>
                                                    <p className="text-[11px] text-slate-500">Auto-check: Opening - Consumed = ROB ({item.tolerance})</p>
                                                </div>
                                                <div className="p-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                                                    <div className="bg-sky-50 border border-sky-100 rounded-lg p-2">
                                                        <p className="text-[10px] font-bold text-sky-700 uppercase mb-1">Current / Opening</p>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            required
                                                            value={formData.tab3FuelOil[item.key].opening}
                                                            onChange={(e) => updateFuelField(item.key, 'opening', e.target.value)}
                                                            disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                                            className="premium-input w-full py-2"
                                                            placeholder={`Enter ${item.unit} - Metric Tonnes`}
                                                        />
                                                    </div>
                                                    <div className="bg-rose-50 border border-rose-100 rounded-lg p-2">
                                                        <p className="text-[10px] font-bold text-rose-700 uppercase mb-1">Consumed / Used Today</p>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            required
                                                            value={formData.tab3FuelOil[item.key].consumed}
                                                            onChange={(e) => updateFuelField(item.key, 'consumed', e.target.value)}
                                                            disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                                            className="premium-input w-full py-2"
                                                            placeholder={`Enter ${item.unit} - Metric Tonnes`}
                                                        />
                                                    </div>
                                                    <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-2">
                                                        <p className="text-[10px] font-bold text-emerald-700 uppercase mb-1">Remaining / ROB</p>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            required
                                                            value={formData.tab3FuelOil[item.key].rob}
                                                            onChange={(e) => updateFuelField(item.key, 'rob', e.target.value)}
                                                            disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                                            className="premium-input w-full py-2"
                                                            placeholder={`Enter ${item.unit} - Metric Tonnes`}
                                                        />
                                                        {item.warning && (
                                                            <p className="text-[11px] text-amber-700 font-semibold mt-1">
                                                                Balance mismatch: expected {item.warning.expected.toFixed(2)} {item.unit}, difference {item.warning.difference.toFixed(2)} {item.unit} (tolerance {item.warning.tolerance})
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab2' && (
                            <div className="md:col-span-2">
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                                        <h3 className="text-sm font-bold text-slate-900">Tab 2 - Generators & Boiler (Single-Value)</h3>
                                    </div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {[
                                            { section: 'generator1', key: 'runningHoursToday', label: 'Generator 1 Running Hours Today', unit: 'HRS' },
                                            { section: 'generator1', key: 'totalRunningHours', label: 'Generator 1 Total Running Hours', unit: 'HRS' },
                                            { section: 'generator2', key: 'runningHoursToday', label: 'Generator 2 Running Hours Today', unit: 'HRS' },
                                            { section: 'generator2', key: 'totalRunningHours', label: 'Generator 2 Total Running Hours', unit: 'HRS' },
                                            ...(logConfig.hasGenerator3 ? [
                                                { section: 'generator3', key: 'runningHoursToday', label: 'Generator 3 Running Hours Today', unit: 'HRS' },
                                                { section: 'generator3', key: 'totalRunningHours', label: 'Generator 3 Total Running Hours', unit: 'HRS' }
                                            ] : []),
                                            { section: 'boiler', key: 'runningHoursToday', label: 'Boiler Running Hours Today', unit: 'HRS' },
                                            { section: 'boiler', key: 'steamPressure', label: 'Boiler Steam Pressure', unit: 'BAR' },
                                            { section: 'boiler', key: 'feedWaterTemperature', label: 'Boiler Feed Water Temperature', unit: '°C' }
                                        ].map((item) => (
                                            <div key={`${item.section}-${item.key}`}>
                                                <label className="block text-xs font-semibold text-slate-700 mb-1">{item.label}</label>
                                                <div className="relative">
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        value={formData.tab2[item.section][item.key]}
                                                        onChange={(e) => updateTab2Field(item.section, item.key, e.target.value)}
                                                        disabled={isLocked}
                                                        className="premium-input w-full py-2 pr-12"
                                                        placeholder="Optional"
                                                    />
                                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-500">{item.unit}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab4' && (
                            <div className="md:col-span-2">
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap">
                                        <h3 className="text-sm font-bold text-slate-900">Tab 4 - Lube Oil (Three-Value + Top-Up)</h3>
                                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                                            <input
                                                type="checkbox"
                                                checked={logConfig.cylinderOilEnabled}
                                                readOnly
                                                disabled
                                            />
                                            Cylinder Oil enabled by Admin vessel config
                                        </label>
                                    </div>
                                    <div className="p-4 space-y-4">
                                        <p className="text-[11px] text-slate-600">
                                            Lube oil uses Opening - Consumed + Added = ROB. The Added field records top-up quantity separately for stock deduction tracking.
                                        </p>
                                        {[{ key: 'meSump', title: 'ME Lube Oil (Sump)', warning: tab4Warnings.meSump }, { key: 'generatorLubeOil', title: 'Generator Lube Oil', warning: tab4Warnings.generatorLubeOil }].map((item) => (
                                            <div key={item.key} className="border border-slate-200 rounded-xl p-3">
                                                <p className="text-xs font-bold text-slate-700 uppercase mb-2">{item.title} - Opening - Consumed + Added = ROB (±5 L)</p>
                                                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                                    {[
                                                        { field: 'opening', label: 'Opening', color: 'bg-sky-50 border-sky-100' },
                                                        { field: 'consumed', label: 'Consumed', color: 'bg-rose-50 border-rose-100' },
                                                        { field: 'added', label: 'Added (Top-Up)', color: 'bg-violet-50 border-violet-100' },
                                                        { field: 'rob', label: 'ROB', color: 'bg-emerald-50 border-emerald-100' }
                                                    ].map((f) => (
                                                        <div key={f.field} className={`rounded-lg border p-2 ${f.color}`}>
                                                            <p className="text-[10px] font-bold uppercase mb-1">{f.label}</p>
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                required
                                                                value={formData.tab4LubeOil[item.key][f.field]}
                                                                onChange={(e) => updateTab4Field(item.key, f.field, e.target.value)}
                                                                disabled={isLocked}
                                                                className="premium-input w-full py-2"
                                                                placeholder="Enter Litres"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                                {item.warning && <p className="text-[11px] text-amber-700 font-semibold mt-2">Balance mismatch: expected {item.warning.expected.toFixed(2)} L, difference {item.warning.difference.toFixed(2)} L</p>}
                                            </div>
                                        ))}
                                        {logConfig.cylinderOilEnabled && (
                                            <div className="border border-slate-200 rounded-xl p-3">
                                                <p className="text-xs font-bold text-slate-700 uppercase mb-2">Cylinder Oil - Opening - Consumed = ROB (±5 L)</p>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                                    {['opening', 'consumed', 'rob'].map((f) => (
                                                        <div key={f} className={`rounded-lg border p-2 ${f === 'opening' ? 'bg-sky-50 border-sky-100' : f === 'consumed' ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'}`}>
                                                            <p className="text-[10px] font-bold uppercase mb-1">{f}</p>
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                required
                                                                value={formData.tab4LubeOil.cylinderOil[f]}
                                                                onChange={(e) => updateTab4Field('cylinderOil', f, e.target.value)}
                                                                disabled={isLocked}
                                                                className="premium-input w-full py-2"
                                                                placeholder="Enter Litres"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                                {tab4Warnings.cylinderOil && <p className="text-[11px] text-amber-700 font-semibold mt-2">Balance mismatch: expected {tab4Warnings.cylinderOil.expected.toFixed(2)} L, difference {tab4Warnings.cylinderOil.difference.toFixed(2)} L</p>}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab5' && (
                            <div className="md:col-span-2">
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                                        <h3 className="text-sm font-bold text-slate-900">Tab 5 - Fresh Water & Boiler Water</h3>
                                    </div>
                                    <div className="p-4 space-y-4">
                                        <p className="text-[11px] text-slate-600">
                                            Domestic fresh water formula: Opening + Produced - Consumed = ROB. If evaporator did not run, Produced should be 0.
                                        </p>
                                        <div className="border border-slate-200 rounded-xl p-3">
                                            <p className="text-xs font-bold text-slate-700 uppercase mb-2">Domestic Fresh Water - Opening + Produced - Consumed = ROB (±0.5 T)</p>
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                                {[
                                                    { field: 'opening', label: 'Opening', color: 'bg-sky-50 border-sky-100' },
                                                    { field: 'produced', label: 'Produced', color: 'bg-violet-50 border-violet-100' },
                                                    { field: 'consumed', label: 'Consumed', color: 'bg-rose-50 border-rose-100' },
                                                    { field: 'rob', label: 'ROB', color: 'bg-emerald-50 border-emerald-100' }
                                                ].map((f) => (
                                                    <div key={f.field} className={`rounded-lg border p-2 ${f.color}`}>
                                                        <p className="text-[10px] font-bold uppercase mb-1">{f.label}</p>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            required
                                                            value={formData.tab5FreshWater.domestic[f.field]}
                                                            onChange={(e) => updateTab5Field('domestic', f.field, e.target.value)}
                                                            disabled={isLocked}
                                                            className="premium-input w-full py-2"
                                                            placeholder="Enter Tonnes"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                            {tab5Warnings.domestic && <p className="text-[11px] text-amber-700 font-semibold mt-2">Balance mismatch: expected {tab5Warnings.domestic.expected.toFixed(2)} T, difference {tab5Warnings.domestic.difference.toFixed(2)} T</p>}
                                        </div>
                                        {[{ key: 'technical', title: 'Technical Fresh Water', tol: '±0.5 T', warning: tab5Warnings.technical }, { key: 'boilerFeed', title: 'Boiler Feed Water', tol: '±0.2 T', warning: tab5Warnings.boilerFeed }].map((item) => (
                                            <div key={item.key} className="border border-slate-200 rounded-xl p-3">
                                                <p className="text-xs font-bold text-slate-700 uppercase mb-2">{item.title} - Opening - Consumed = ROB ({item.tol})</p>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                                    {['opening', 'consumed', 'rob'].map((f) => (
                                                        <div key={f} className={`rounded-lg border p-2 ${f === 'opening' ? 'bg-sky-50 border-sky-100' : f === 'consumed' ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'}`}>
                                                            <p className="text-[10px] font-bold uppercase mb-1">{f}</p>
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                required
                                                                value={formData.tab5FreshWater[item.key][f]}
                                                                onChange={(e) => updateTab5Field(item.key, f, e.target.value)}
                                                                disabled={isLocked}
                                                                className="premium-input w-full py-2"
                                                                placeholder="Enter Tonnes"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                                {item.warning && <p className="text-[11px] text-amber-700 font-semibold mt-2">Balance mismatch: expected {item.warning.expected.toFixed(2)} T, difference {item.warning.difference.toFixed(2)} T</p>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab6' && (
                            <div className="md:col-span-2">
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                                        <h3 className="text-sm font-bold text-slate-900">Tab 6 - Waste & Environmental (Reverse Model)</h3>
                                    </div>
                                    <div className="p-4 space-y-4">
                                        <p className="text-[11px] text-slate-600">
                                            Waste model is reversed: tanks fill up. Formula is Opening + Generated/Accumulated - Discharged = Closing.
                                        </p>
                                        <div className="border border-slate-200 rounded-xl p-3">
                                            <p className="text-xs font-bold text-slate-700 uppercase mb-2">Sludge Tank - Opening + Generated - Discharged = Closing (±0.1 m³)</p>
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                                {[
                                                    { field: 'opening', label: 'Opening', color: 'bg-sky-50 border-sky-100' },
                                                    { field: 'generated', label: 'Generated', color: 'bg-violet-50 border-violet-100' },
                                                    { field: 'discharged', label: 'Discharged', color: 'bg-amber-50 border-amber-100' },
                                                    { field: 'closing', label: 'Closing', color: 'bg-emerald-50 border-emerald-100' }
                                                ].map((f) => (
                                                    <div key={f.field} className={`rounded-lg border p-2 ${f.color}`}>
                                                        <p className="text-[10px] font-bold uppercase mb-1">{f.label}</p>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            required
                                                            value={formData.tab6Waste.sludge[f.field]}
                                                            onChange={(e) => updateTab6Field('sludge', f.field, e.target.value)}
                                                            disabled={isLocked}
                                                            className="premium-input w-full py-2"
                                                            placeholder="Enter m³"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                            {tab6Warnings.sludge && <p className="text-[11px] text-amber-700 font-semibold mt-2">Balance mismatch: expected {tab6Warnings.sludge.expected.toFixed(2)} m³, difference {tab6Warnings.sludge.difference.toFixed(2)} m³</p>}
                                        </div>
                                        <div className="border border-slate-200 rounded-xl p-3">
                                            <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                                                <p className="text-xs font-bold text-slate-700 uppercase">Bilge Tank - Opening + Accumulated - Discharged = Closing (±0.1 m³)</p>
                                                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.tab6Waste.bilge.owsUsedToday}
                                                        onChange={(e) => updateTab6Field('bilge', 'owsUsedToday', e.target.checked)}
                                                        disabled={isLocked}
                                                    />
                                                    OWS used today
                                                </label>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                                {[
                                                    { field: 'opening', label: 'Opening', color: 'bg-sky-50 border-sky-100' },
                                                    { field: 'accumulated', label: 'Accumulated', color: 'bg-violet-50 border-violet-100' },
                                                    { field: 'discharged', label: 'Discharged', color: 'bg-amber-50 border-amber-100' },
                                                    { field: 'closing', label: 'Closing', color: 'bg-emerald-50 border-emerald-100' }
                                                ].map((f) => (
                                                    <div key={f.field} className={`rounded-lg border p-2 ${f.color}`}>
                                                        <p className="text-[10px] font-bold uppercase mb-1">{f.label}</p>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            required={f.field !== 'discharged' || formData.tab6Waste.bilge.owsUsedToday}
                                                            value={formData.tab6Waste.bilge[f.field]}
                                                            onChange={(e) => updateTab6Field('bilge', f.field, e.target.value)}
                                                            disabled={isLocked}
                                                            className="premium-input w-full py-2"
                                                            placeholder="Enter m³"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                            {tab6Warnings.bilge && <p className="text-[11px] text-amber-700 font-semibold mt-2">Balance mismatch: expected {tab6Warnings.bilge.expected.toFixed(2)} m³, difference {tab6Warnings.bilge.difference.toFixed(2)} m³</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab7' && (
                            <>
                            <div className="md:col-span-2">
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                                        <h3 className="text-sm font-bold text-slate-900">Tab 7 - Remarks & Sign-off</h3>
                                    </div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-semibold text-slate-700 mb-1">General Remarks</label>
                                            <textarea
                                                className="premium-input w-full min-h-[90px] resize-y"
                                                value={formData.tab7Remarks.generalRemarks}
                                                onChange={(e) => setFormData(prev => ({ ...prev, tab7Remarks: { ...prev.tab7Remarks, generalRemarks: e.target.value }, notes: e.target.value }))}
                                                placeholder="Free text remarks (max 1000 chars)"
                                                maxLength={1000}
                                                disabled={isLocked}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 mb-1">Weather / Sea State</label>
                                            <input
                                                type="text"
                                                className="premium-input w-full py-2"
                                                value={formData.tab7Remarks.weatherSeaState}
                                                onChange={(e) => setFormData(prev => ({ ...prev, tab7Remarks: { ...prev.tab7Remarks, weatherSeaState: e.target.value } }))}
                                                maxLength={100}
                                                disabled={isLocked}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 mb-1">Port Name</label>
                                            <input
                                                type="text"
                                                className="premium-input w-full py-2"
                                                value={formData.tab7Remarks.portName}
                                                onChange={(e) => setFormData(prev => ({ ...prev, tab7Remarks: { ...prev.tab7Remarks, portName: e.target.value } }))}
                                                maxLength={100}
                                                required={!!formData.tab7Remarks.inPortToday}
                                                disabled={isLocked}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 mb-1">Vessel In Port Today</label>
                                            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 mt-2">
                                                <input
                                                    type="checkbox"
                                                    checked={!!formData.tab7Remarks.inPortToday}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, tab7Remarks: { ...prev.tab7Remarks, inPortToday: e.target.checked } }))}
                                                    disabled={isLocked}
                                                />
                                                Yes, vessel is in port
                                            </label>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-semibold text-slate-700 mb-1">Countersigned By</label>
                                            <select
                                                className="premium-input w-full py-2"
                                                value={formData.tab7Remarks.countersignedBy}
                                                onChange={(e) => setFormData(prev => ({ ...prev, tab7Remarks: { ...prev.tab7Remarks, countersignedBy: e.target.value } }))}
                                                disabled={isLocked}
                                            >
                                                <option value="">Select crew member (optional)</option>
                                                {crewSigners.map((crew) => (
                                                    <option key={crew._id} value={crew.label}>{crew.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Observations & Notes</label>
                                <textarea
                                    className="premium-input w-full min-h-[100px] resize-y"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        notes: e.target.value,
                                        tab7Remarks: { ...formData.tab7Remarks, generalRemarks: e.target.value }
                                    })}
                                    placeholder="Engine performance, anomalies, or repairs conducted..."
                                    disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                />
                            </div>
                            </>
                            )}
                        </div>
                        <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-2 text-slate-500">
                                <Info className="h-4 w-4" />
                                <span className="text-xs font-medium">Locked after submission. Balance mismatch shows amber warning but log can still be saved.</span>
                            </div>
                            {liveMismatchCount > 0 && (
                                <div className="inline-flex items-center gap-2 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl text-xs font-semibold">
                                    <AlertCircle className="h-3.5 w-3.5" />
                                    Live mismatch checks: {liveMismatchCount}
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                {!isFirstTab && (
                                    <button
                                        type="button"
                                        onClick={goToPrevTab}
                                        disabled={isLocked}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-50"
                                    >
                                        Previous
                                    </button>
                                )}
                                {!isLastTab ? (
                                    <button
                                        type="button"
                                        onClick={goToNextTab}
                                        disabled={isLocked}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700 shadow-lg disabled:opacity-50"
                                    >
                                        Next
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={existingLog && !user?.isStaff && user?.role !== 'super_admin'}
                                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${existingLog ? 'bg-slate-100 text-slate-600 border border-slate-200' : 'bg-sky-600 text-white hover:bg-sky-700 shadow-lg'}`}
                                    >
                                        {existingLog ? <CheckCircle className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                                        {existingLog ? 'Log Saved' : 'Save Daily Log'}
                                    </button>
                                )}
                            </div>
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
                                        <p className="text-sm font-semibold text-slate-800">
                                            {alert.message || `${alert.field.replace(/([A-Z])/g, ' $1')} abnormal: ${alert.value}`}
                                        </p>
                                        {alert.threshold != null && (
                                            <p className="text-xs text-slate-500 mt-1">Tolerance / Threshold: {alert.threshold}{alert.unit ? ` ${alert.unit}` : ''}</p>
                                        )}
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
            </div>

            <div className="lg:col-span-3 grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-amber-500" />
                        <h3 className="text-sm font-bold text-slate-900">Balance Checks</h3>
                    </div>
                    <div className="p-5">
                        {existingLog?.balanceChecks?.length ? (
                            <div className="space-y-2 max-h-60 overflow-auto pr-1">
                                {existingLog.balanceChecks.map((check, idx) => (
                                    <div key={`${check.key}-${idx}`} className={`rounded-xl p-3 border ${check.mismatch ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
                                        <p className="text-xs font-bold text-slate-800">{check.label}</p>
                                        <p className="text-[11px] text-slate-600">{check.formula}</p>
                                        <p className="text-[11px] text-slate-700 mt-1">Expected: {Number(check.expected).toFixed(2)} {check.unit} | Actual: {Number(check.actual).toFixed(2)} {check.unit}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500">No saved balance check data yet.</p>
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

                <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
                    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center gap-2">
                        <Info className="h-4 w-4 text-slate-500" />
                        <h3 className="text-sm font-bold text-slate-900">Audit Trail</h3>
                    </div>
                    <div className="p-5">
                        {Array.isArray(existingLog?.auditTrail) && existingLog.auditTrail.length > 0 ? (
                            <div className="space-y-2 max-h-60 overflow-auto pr-1">
                                {existingLog.auditTrail.slice().reverse().map((entry, idx) => (
                                    <div key={`${entry.changedAt || idx}-${idx}`} className="rounded-xl p-3 border border-slate-200 bg-slate-50">
                                        <p className="text-xs font-bold text-slate-800">
                                            {entry.changedByModel || 'User'} edited this log
                                        </p>
                                        <p className="text-[11px] text-slate-600 mt-0.5">
                                            {entry.changedAt ? new Date(entry.changedAt).toLocaleString() : 'Unknown time'}
                                        </p>
                                        <p className="text-[11px] text-slate-700 mt-1">
                                            Reason: {entry.reason || 'Post-submission edit'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500">No post-submission edits recorded yet.</p>
                        )}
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
                            { key: 'meTotalRunningHours', label: 'ME Total Hrs' },
                            { key: 'oilPressure', label: 'Oil Pressure (Bar)' },
                            { key: 'exhaustTemp', label: 'Exhaust Temp (°C)' },
                            { key: 'coolingWaterTemp', label: 'Cooling Water (°C)' },
                            { key: 'hfoConsumed', label: 'HFO Cons. (MT)' },
                            { key: 'mdoConsumed', label: 'MDO Cons. (MT)' },
                            { key: 'vlsfoConsumed', label: 'VLSFO Cons. (MT)' },
                            { key: 'meLubeRob', label: 'ME Lube ROB (L)' },
                            { key: 'domesticFwRob', label: 'FW ROB (T)' },
                            { key: 'sludgeClosing', label: 'Sludge Close (m3)' },
                            { key: 'bilgeClosing', label: 'Bilge Close (m3)' },
                            { key: 'fuelConsumption', label: 'Fuel Total (MT)' },
                            { key: 'rpm', label: 'RPM' },
                            { key: 'mismatchCount', label: 'Mismatch Count' },
                            { key: 'hasBalanceMismatch', label: 'Balance', render: (v) => v ? 'Mismatch' : 'Balanced' },
                            { key: 'auditTrailCount', label: 'Edited', render: (v) => (v || 0) > 0 ? `${v}x` : 'No' },
                            { key: 'notes', label: 'Notes', render: (v) => (v || '—').toString().slice(0, 40) + ((v || '').length > 40 ? '…' : '') }
                        ]}
                        data={savedLogsList.map(l => ({
                            ...l,
                            logDate: l.logDate,
                            hfoConsumed: l.tab3FuelOil?.hfo?.consumed ?? '—',
                            mdoConsumed: l.tab3FuelOil?.mdo?.consumed ?? '—',
                            vlsfoConsumed: l.tab3FuelOil?.vlsfoEnabled ? (l.tab3FuelOil?.vlsfo?.consumed ?? '—') : '—',
                            meLubeRob: l.tab4LubeOil?.meSump?.rob ?? '—',
                            domesticFwRob: l.tab5FreshWater?.domestic?.rob ?? '—',
                            sludgeClosing: l.tab6Waste?.sludge?.closing ?? '—',
                            bilgeClosing: l.tab6Waste?.bilge?.closing ?? '—',
                            mismatchCount: (l.balanceChecks || []).filter(b => b.mismatch).length,
                            auditTrailCount: Array.isArray(l.auditTrail) ? l.auditTrail.length : 0,
                            rpm: l.rpm ?? l.engineRpm ?? '—',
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
