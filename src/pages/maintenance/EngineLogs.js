import React, { useState, useEffect, useRef, useMemo } from 'react';
import ReactDOM from 'react-dom';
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
    LayoutDashboard,
    Compass,
    ClipboardList,
    ShieldCheck,
    MapPin,
    Wind,
    Cloud,
    ThermometerSun,
    Gauge,
    FileText,
    CircleDot,
    Eye,
    Pencil,
    Send,
    Trash2,
    List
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
import ViewLogsModal from './ViewLogsModal';
import { appConfirm } from '../../utils/appDialog';

const LOG_TABS = [
    { id: 'tab1', label: '1 Engine Operations', icon: Gauge },
    { id: 'tab2', label: '2 Generators & Boiler', icon: Settings },
    { id: 'tab3', label: '3 Fuel Oil', icon: Activity },
    { id: 'tab4', label: '4 Lube Oil', icon: ThermometerSun },
    { id: 'tab5', label: '5 Fresh Water & Boiler', icon: Cloud },
    { id: 'tab6', label: '6 Waste & Environmental', icon: Wind },
    { id: 'tab7', label: '7 Remarks & Sign-off', icon: FileText },
    { id: 'tab8', label: 'Voyage Log', number: 8, isDeckLog: true, icon: Compass },
    { id: 'tab9', label: 'Activity Plan', number: 9, isDeckLog: true, icon: ClipboardList },
    { id: 'tab10', label: 'Drill Records', number: 10, isDeckLog: true, icon: ShieldCheck },
    { id: 'tab11', label: 'Position Reports', number: 11, isDeckLog: true, icon: MapPin }
];
const LOG_TAB_IDS = LOG_TABS.map((tab) => tab.id);

const DEFAULT_VOYAGE_WATCH_FORM = {
    lat: '', lon: '', cog: '', sog: '', distanceThisWatch: '',
    engineStatus: '', draughtFwd: '', draughtAft: '',
    wind: '', visibility: '', pressure: '', airTemp: '', remarks: ''
};
const DEFAULT_ACTIVITY_PLAN_STATUS = { name: '', vesselStatus: '', nextPort: '', eta: '', etaNextPort: '', etdNextPort: '', draughtFwd: '', draughtAft: '', distanceToGo: '', distanceToNextPort: '', currentPort: '', currentPositionLat: '', currentPositionLon: '', cargoStatus: '', planDate: '' };
const DEFAULT_ACTIVITY_PLAN_ITEMS = [];
const DEFAULT_NOON_REPORT_FORM = {
    reportDate: '', reportTime: '12:00', lat: '', lon: '', course: '', speed: '',
    distanceLast24h: '', distanceToGo: '', etaNextPort: '', nextPort: '',
    hfoConsumed: '', mdoConsumed: '', hfoRob: '', mdoRob: '', freshWaterRob: '',
    wind: '', seaState: '', visibility: '', barometricPressure: '', remarks: ''
};
const DEFAULT_RECENT_POSITION_REPORTS = [];

const VOYAGE_WATCH_SLOTS = [
    { start: '00:00', end: '04:00', label: 'Third Officer Watch' },
    { start: '04:00', end: '08:00', label: 'Second Officer Watch' },
    { start: '08:00', end: '12:00', label: 'Chief Officer Watch' },
    { start: '12:00', end: '16:00', label: 'Third Officer Watch' },
    { start: '16:00', end: '20:00', label: 'Second Officer Watch' },
    { start: '20:00', end: '00:00', label: 'Chief Officer Watch' }
];

const parseTimeToMinutes = (timeValue) => {
    const [hh, mm] = String(timeValue || '00:00').split(':').map((part) => Number(part) || 0);
    return (hh * 60) + mm;
};

const getCurrentUtcWatchIndex = (slots, now = new Date()) => {
    const utcMinutesNow = (now.getUTCHours() * 60) + now.getUTCMinutes();
    const index = slots.findIndex((slot) => {
        const start = parseTimeToMinutes(slot.start);
        let end = parseTimeToMinutes(slot.end);
        if (end <= start) end += 24 * 60;
        const current = utcMinutesNow < start ? utcMinutesNow + (24 * 60) : utcMinutesNow;
        return current >= start && current < end;
    });
    return index >= 0 ? index : 0;
};

// Tab 8 — Voyage Log: dropdown options per spec
const ENGINE_STATUS_OPTIONS = ['Full Away', 'Manoeuvring', 'Stopped', 'Standby', 'Dead Slow', 'Slow', 'Half', 'Full'];
const WIND_DIRECTIONS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'NNE', 'ENE', 'ESE', 'SSE', 'SSW', 'WSW', 'WNW', 'NNW'];
const BEAUFORT_SCALE = Array.from({ length: 13 }, (_, i) => ({ value: i, label: `Force ${i}` }));
const SEA_STATE_OPTIONS = Array.from({ length: 10 }, (_, i) => ({ value: i, label: `Sea State ${i}` }));
const VISIBILITY_OPTIONS = ['Clear', 'Good (>5NM)', 'Moderate (2–5NM)', 'Poor (0.5–2NM)', 'Fog (<0.5NM)'];
const OOW_ROLE_OPTIONS = [
    'Third Officer',
    'Third Engineer',
    'Second Officer',
    'Second Engineer',
    'Chief Officer',
    'Chief Engineer',
    'Master'
];
const OOW_ROLE_ALIASES = {
    'Third Officer': ['third officer', '3/o', '3rd officer', 'third mate', '3rd off', '3rd officer of the watch', 'third off'],
    'Third Engineer': ['third engineer', '3/e', '3rd engineer', 'third eng', '3rd eng'],
    'Second Officer': ['second officer', '2/o', '2nd officer', 'second mate', '2nd off', 'second off'],
    'Second Engineer': ['second engineer', '2/e', '2nd engineer', 'second eng', '2nd eng'],
    'Chief Officer': ['chief officer', 'c/o', 'chief mate', 'chief off', 'ch officer'],
    'Chief Engineer': ['chief engineer', 'c/e', 'ch engineer', 'chief eng'],
    'Master': ['master', 'captain', 'master mariner']
};

const emptyVoyageWatchEntry = () => ({
    oow: '',
    oowRank: '',
    oowName: '',
    workDate: '',
    positionLat: '',
    positionLon: '',
    cog: '',
    sog: '',
    distanceRunThisWatch: '',
    distanceRunTotal: '',
    engineStatus: '',
    draughtFwd: '',
    draughtAft: '',
    windDirection: '',
    windForce: '',
    seaState: '',
    swellDirection: '',
    swellHeight: '',
    visibility: '',
    barometricPressure: '',
    airTemp: '',
    seaTemp: '',
    watchRemarks: '',
    signedOff: false,
    signedOffAt: null,
    signedOffBy: ''
});

// Tab 9 — Activity Plan: dropdown options
const VESSEL_STATUS_OPTIONS = ['At Sea', 'In Port', 'Anchorage', 'Dry Dock', 'Canal Transit', 'River Transit'];
const ACTIVITY_TYPE_OPTIONS = ['Navigation', 'Cargo Operation', 'Maintenance', 'Safety Drill', 'Bunkering', 'Port Operation', 'Crew Activity', 'Other'];
const PRIORITY_OPTIONS = ['Routine', 'Important', 'Critical'];
const ACTIVITY_STATUS_OPTIONS = ['Planned', 'In Progress', 'Completed', 'Cancelled'];

// Tab 10 — Drill Records: SOLAS drill types
const DRILL_TYPE_OPTIONS = ['Abandon Ship', 'Fire Fighting', 'Man Overboard (MOB)', 'Lifeboat Lowering', 'Rescue Boat', 'GMDSS / Radio', 'Medical Emergency', 'Security (ISPS)', 'Other'];
const DRILL_OUTCOME_OPTIONS = ['Satisfactory', 'Needs Improvement', 'Unsatisfactory'];
const EQUIPMENT_CONDITION_OPTIONS = ['Satisfactory', 'Minor Defect (noted)', 'Major Defect (raised work order)'];

// Tab 11 — Position report types
const POSITION_REPORT_TYPES = ['Noon Report', 'Arrival Report', 'Departure Report', 'Deviation Report', 'ETA Update', 'Special Situation Report'];
const PURPOSE_OF_CALL_OPTIONS = ['Cargo', 'Bunkering', 'Crew Change', 'Dry Dock', 'Provisioning', 'Repair', 'Survey', 'Other'];

const TAB_PANEL_META = {
    tab1: { title: 'Tab 1 - Main Engine Operations', subtitle: 'Single-value fields (as per client vessel document). Odometer totals auto-carry from previous log when available.' },
    tab2: { title: 'Tab 2 - Generators & Boiler', subtitle: 'Single-value fields. Running hours are odometer-style readings.' },
    tab3: { title: 'Tab 3 - Fuel Oil', subtitle: 'Three-value model: Opening / Consumed / ROB.' },
    tab4: { title: 'Tab 4 - Lube Oil', subtitle: 'Three-value model with Added (Top-Up) fields.' },
    tab5: { title: 'Tab 5 - Fresh Water & Boiler', subtitle: 'Three-value model with Produced field for Domestic Fresh Water.' },
    tab6: { title: 'Tab 6 - Waste & Environmental', subtitle: 'Reverse balance model: Opening + Generated - Discharged = Closing.' },
    tab7: { title: 'Tab 7 - Remarks & Sign-off', subtitle: 'Single-field remarks and sign-off details.' },
    tab8: { title: '8 Voyage Log', subtitle: 'Officer of the Watch (OOW) fills one entry per 4-hour watch. 6 entries per day.' },
    tab9: { title: '9 Activity Plan', subtitle: 'Prepared by Chief Officer - CBDO daily. Master approval required.' },
    tab10: { title: '10 Drill Records', subtitle: 'Record and track safety and lifesaving drills. Schedule and compliance.' },
    tab11: { title: '11 Position Reports', subtitle: 'Noon Report daily at 1200 UTC. Arrival & Departure on port calls.' }
};

const defaultTriplet = () => ({ opening: '', consumed: '', rob: '' });

const toDateOnly = (value) => {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    return d.toISOString().split('T')[0];
};

const addDays = (dateStr, days) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return '';
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
};

const formatLiveCoordinate = (value, type) => {
    if (value == null || Number.isNaN(Number(value))) return '';
    const abs = Math.abs(Number(value)).toFixed(5);
    if (type === 'lat') return `${abs}${Number(value) >= 0 ? 'N' : 'S'}`;
    return `${abs}${Number(value) >= 0 ? 'E' : 'W'}`;
};

const parseMarineCoordinate = (value, axis) => {
    const raw = String(value || '').trim();
    if (!raw) return null;

    const normalized = raw.toUpperCase().replace(',', '.');
    const directionMatch = normalized.match(/[NSEW]/);
    const direction = directionMatch ? directionMatch[0] : '';
    const numbers = normalized.match(/-?\d+(?:\.\d+)?/g) || [];
    if (!numbers.length) return null;

    let decimal = 0;
    if (numbers.length >= 2) {
        const degrees = parseFloat(numbers[0]);
        const minutes = parseFloat(numbers[1]);
        if (!Number.isFinite(degrees) || !Number.isFinite(minutes)) return null;
        decimal = Math.abs(degrees) + (Math.abs(minutes) / 60);
        if (degrees < 0) decimal *= -1;
    } else {
        decimal = parseFloat(numbers[0]);
        if (!Number.isFinite(decimal)) return null;
    }

    if (direction === 'S' || direction === 'W') decimal = -Math.abs(decimal);
    if (direction === 'N' || direction === 'E') decimal = Math.abs(decimal);

    const maxAbs = axis === 'lat' ? 90 : 180;
    if (Math.abs(decimal) > maxAbs) return null;

    return decimal;
};

const buildOpenStreetMapEmbedUrl = (lat, lon) => {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return '';
    const boxHalfSize = 0.25;
    const minLon = (lon - boxHalfSize).toFixed(6);
    const minLat = (lat - boxHalfSize).toFixed(6);
    const maxLon = (lon + boxHalfSize).toFixed(6);
    const maxLat = (lat + boxHalfSize).toFixed(6);
    const markerLat = lat.toFixed(6);
    const markerLon = lon.toFixed(6);

    return `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${markerLat}%2C${markerLon}`;
};

const normalizeText = (value) => String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();

const detectOowRoleFromRank = (rankValue) => {
    const normalizedRank = normalizeText(rankValue);
    if (!normalizedRank) return '';
    const matched = Object.entries(OOW_ROLE_ALIASES).find(([, aliases]) =>
        aliases.some((alias) => normalizedRank === alias || normalizedRank.includes(alias))
    );
    return matched ? matched[0] : '';
};

const normalizeWatchEntryOow = (entry) => {
    const current = { ...emptyVoyageWatchEntry(), ...(entry || {}) };
    const rawOow = String(current.oow || '').trim();
    if (!current.oowRank) {
        if (rawOow.includes('(') && rawOow.includes(')')) {
            const namePart = rawOow.slice(0, rawOow.lastIndexOf('(')).trim();
            const rankPart = rawOow.slice(rawOow.lastIndexOf('(') + 1, rawOow.lastIndexOf(')')).trim();
            current.oowName = current.oowName || namePart;
            current.oowRank = detectOowRoleFromRank(rankPart) || rankPart;
        } else if (rawOow) {
            const roleFromRaw = detectOowRoleFromRank(rawOow);
            if (roleFromRaw) current.oowRank = roleFromRaw;
            else current.oowName = current.oowName || rawOow;
        }
    }
    if (!current.oowName && rawOow && current.oowRank) {
        const roleFromRaw = detectOowRoleFromRank(rawOow);
        if (!roleFromRaw) current.oowName = rawOow;
    }
    if (!current.oow && (current.oowName || current.oowRank)) {
        current.oow = current.oowName && current.oowRank ? `${current.oowName} (${current.oowRank})` : (current.oowName || current.oowRank);
    }
    return current;
};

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

const LIVE_POSITION_REFRESH_MS = 30000;

const extractLatestSignedVoyageSnapshot = (logs = []) => {
    let latest = null;

    logs.forEach((log) => {
        const watchEntries = Array.isArray(log?.tab8VoyageLog?.watchEntries) ? log.tab8VoyageLog.watchEntries : [];
        watchEntries.forEach((entry, index) => {
            if (!entry?.signedOff) return;
            const hasLivePayload = entry.positionLat || entry.positionLon || entry.cog || entry.sog;
            if (!hasLivePayload) return;

            const signedAtTs = new Date(entry.signedOffAt || 0).getTime();
            const fallbackTs = new Date(log?.updatedAt || log?.submittedAt || log?.logDate || 0).getTime();
            const sortTs = Number.isFinite(signedAtTs) && signedAtTs > 0 ? signedAtTs : fallbackTs;
            if (!Number.isFinite(sortTs) || sortTs <= 0) return;

            if (!latest || sortTs > latest.sortTs || (sortTs === latest.sortTs && index > latest.watchIndex)) {
                latest = {
                    positionLat: entry.positionLat || '',
                    positionLon: entry.positionLon || '',
                    cog: entry.cog || '',
                    sog: entry.sog || '',
                    sortTs,
                    watchIndex: index
                };
            }
        });
    });

    return latest;
};

const EngineLogs = () => {
    const { user, logout, userType } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [existingLog, setExistingLog] = useState(null);
    const [history, setHistory] = useState([]);
    const [savedLogsList, setSavedLogsList] = useState([]);
    const [showViewLogsModal, setShowViewLogsModal] = useState(false);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [requestLogId, setRequestLogId] = useState(null);
    const [requestNote, setRequestNote] = useState('');
    const [activeME, setActiveME] = useState('ME1');
    const [isMELoading, setIsMELoading] = useState(false);
    const [crewSigners, setCrewSigners] = useState([]);
    const [dailyCrewMembers, setDailyCrewMembers] = useState([]);
    const [activeLogTab, setActiveLogTab] = useState('tab1');
    const [logConfig, setLogConfig] = useState({
        hasGenerator3: false,
        vlsfoEnabled: false,
        cylinderOilEnabled: false,
        sludgeTankCapacityM3: 0
    });
    const [formData, setFormData] = useState(getDefaultFormData());
    const [voyageActiveWatchIndex, setVoyageActiveWatchIndex] = useState(0);
    const [voyageWatchForm, setVoyageWatchForm] = useState({ ...DEFAULT_VOYAGE_WATCH_FORM });
    const [voyageWatchEntries, setVoyageWatchEntries] = useState(() => VOYAGE_WATCH_SLOTS.map(() => emptyVoyageWatchEntry()));
    const [voyageExpandedIndex, setVoyageExpandedIndex] = useState(null);
    const [activityPlanStatus, setActivityPlanStatus] = useState({ ...DEFAULT_ACTIVITY_PLAN_STATUS });
    const [activityPlanItems, setActivityPlanItems] = useState([...DEFAULT_ACTIVITY_PLAN_ITEMS]);
    const [activityPlanSectionC, setActivityPlanSectionC] = useState({ navigationWarnings: '', standingOrdersBridge: '', specialInstructions: '' });
    const [activityPlanMasterApproved, setActivityPlanMasterApproved] = useState(false);
    const [noonReportForm, setNoonReportForm] = useState({ ...DEFAULT_NOON_REPORT_FORM });
    const [recentPositionReports, setRecentPositionReports] = useState([...DEFAULT_RECENT_POSITION_REPORTS]);
    const [positionReportType, setPositionReportType] = useState('Noon Report');
    const [arrivalReportForm, setArrivalReportForm] = useState({ portName: '', arrivalDateTime: '', arrivalLat: '', arrivalLon: '', berthAnchorage: '', lastPort: '', seaPassageDistance: '', seaPassageDuration: '', draughtFwd: '', draughtAft: '', agentName: '', purposeOfCall: '', remarks: '' });
    const [departureReportForm, setDepartureReportForm] = useState({ portDeparted: '', departureDateTime: '', nextPort: '', etaNextPort: '', draughtFwd: '', draughtAft: '', hfoRob: '', mdoRob: '', freshWaterRob: '', crewOnboard: '', cargoDetails: '', servicesReceived: [] });
    const [viewLogId, setViewLogId] = useState(null);
    const [viewLogDetail, setViewLogDetail] = useState(null);
    const [drillRecordsList, setDrillRecordsList] = useState([]);
    const [showRecordDrillForm, setShowRecordDrillForm] = useState(false);
    const [newDrillForm, setNewDrillForm] = useState({ drillDate: '', drillStartTime: '', drillEndTime: '', drillType: '', drillLocation: '', musterStation: '', totalCrewOnboard: '', crewParticipated: '', crewExcused: '', reasonExcused: '', equipmentCondition: 'Satisfactory', deficiencyNotes: '', drillOutcome: '', drillNarrative: '', correctiveActions: '', signedOffBy: '' });
    const [deckAlerts, setDeckAlerts] = useState([]);
    const [liveVoyageSnapshot, setLiveVoyageSnapshot] = useState(null);
    const [liveGeoPosition, setLiveGeoPosition] = useState(null);
    const [utcNow, setUtcNow] = useState(() => new Date());
    const forceNewEntryRef = useRef(false);

    const vesselId = (() => {
        const vessel = user?.vessel;
        if (typeof vessel === 'object' && vessel) {
            return vessel._id || vessel.id || '';
        }
        return vessel || user?.vesselId || user?.vessel_id || '';
    })();
    const isLocked = !!existingLog && existingLog.isLocked !== false && !user?.isStaff && user?.role !== 'super_admin';
    const savedDateSet = new Set(
        (savedLogsList || [])
            .filter((log) => log?.isLocked !== false)
            .map((log) => toDateOnly(log.logDate))
            .filter(Boolean)
    );
    const sortedSavedDates = Array.from(savedDateSet).sort();
    const latestSavedDate = sortedSavedDates.length ? sortedSavedDates[sortedSavedDates.length - 1] : '';
    const nextAllowedDate = latestSavedDate ? addDays(latestSavedDate, 1) : selectedDate;
    const hasSavedForSelectedDate = savedDateSet.has(selectedDate);
    const isSequenceLocked = false; // Disabled sequential lock as per user request
    const isFormBlocked = isLocked;
    const savedLogsHistory = [...savedLogsList].sort((a, b) => new Date(a.logDate) - new Date(b.logDate));
    const oowCrewPool = useMemo(() => {
        const combinedCrew = [...(dailyCrewMembers || []), ...(crewSigners || [])];
        return combinedCrew.map((crew) => {
            const parsedFromLabel = (() => {
                const match = String(crew?.label || '').match(/^(.*?)(?:\s*\((.*?)\))?$/);
                return {
                    name: (match?.[1] || '').trim(),
                    rank: (match?.[2] || '').trim()
                };
            })();
            const name = (crew?.fullName || parsedFromLabel.name || '').trim();
            const rank = (crew?.rank || parsedFromLabel.rank || '').trim();
            return {
                _id: crew?._id || `${name}-${rank}`,
                name,
                rank,
                role: detectOowRoleFromRank(rank),
                label: name && rank ? `${name} (${rank})` : (name || crew?.label || '')
            };
        }).filter((crew) => crew.name)
            .filter((crew, index, arr) => arr.findIndex((x) => normalizeText(x.name) === normalizeText(crew.name) && normalizeText(x.rank) === normalizeText(crew.rank)) === index);
    }, [crewSigners, dailyCrewMembers]);

    useEffect(() => {
        if (!oowCrewPool.length) return;
        setVoyageWatchEntries((prev) => {
            let changed = false;
            const next = prev.map((entry) => {
                const current = { ...(entry || emptyVoyageWatchEntry()) };
                if (!current.oowRank || current.oowName) return current;
                const officersForRole = oowCrewPool.filter((crew) => crew.role === current.oowRank);
                if (!officersForRole.length) return current;
                changed = true;
                const autoName = officersForRole[0].name;
                return {
                    ...current,
                    oowName: autoName,
                    oow: `${autoName} (${current.oowRank})`
                };
            });
            return changed ? next : prev;
        });
    }, [oowCrewPool]);
    const activeTabIndex = LOG_TAB_IDS.indexOf(activeLogTab);
    const isFirstTab = activeTabIndex <= 0;
    const isLastTab = activeTabIndex === LOG_TAB_IDS.length - 1;
    const isLastEngineTab = activeLogTab === 'tab7';

    const currentPositionDisplay = (() => {
        if (userType !== 'vessel' || !voyageWatchEntries?.length) return '—';
        const last = [...voyageWatchEntries].reverse().find(e => e.signedOff && (e.positionLat || e.positionLon));
        return last && last.positionLat && last.positionLon ? `${last.positionLat} ${last.positionLon}` : '—';
    })();
    const activeWatchEntry = voyageWatchEntries[voyageActiveWatchIndex] || {};
    const livePositionDisplay = liveVoyageSnapshot?.positionLat && liveVoyageSnapshot?.positionLon
        ? `${liveVoyageSnapshot.positionLat} ${liveVoyageSnapshot.positionLon}`
        : currentPositionDisplay;
    const resolvedPositionDisplay = liveGeoPosition?.position
        ? liveGeoPosition.position
        : livePositionDisplay;
    const liveCogDisplay = liveGeoPosition?.cog
        ? `COG ${liveGeoPosition.cog}°T`
        : (liveVoyageSnapshot?.cog
            ? `COG ${liveVoyageSnapshot.cog}°T`
            : (activeWatchEntry?.cog ? `COG ${activeWatchEntry.cog}°T` : 'COG —'));
    const liveSogDisplay = liveGeoPosition?.sog
        ? `SOG ${liveGeoPosition.sog} kt`
        : (liveVoyageSnapshot?.sog
            ? `SOG ${liveVoyageSnapshot.sog} kt`
            : (activeWatchEntry?.sog ? `SOG ${activeWatchEntry.sog} kt` : 'SOG —'));
    const latestSignedWatchEntry = [...(voyageWatchEntries || [])]
        .reverse()
        .find((entry) => entry?.signedOff && (entry?.positionLat || entry?.positionLon));
    const fallbackPositionLat = liveVoyageSnapshot?.positionLat || latestSignedWatchEntry?.positionLat || '';
    const fallbackPositionLon = liveVoyageSnapshot?.positionLon || latestSignedWatchEntry?.positionLon || '';
    const mapLatitude = Number.isFinite(liveGeoPosition?.latitude)
        ? Number(liveGeoPosition.latitude)
        : parseMarineCoordinate(fallbackPositionLat, 'lat');
    const mapLongitude = Number.isFinite(liveGeoPosition?.longitude)
        ? Number(liveGeoPosition.longitude)
        : parseMarineCoordinate(fallbackPositionLon, 'lon');
    const currentPositionMapUrl = buildOpenStreetMapEmbedUrl(mapLatitude, mapLongitude);
    const currentUtcWatchIndex = getCurrentUtcWatchIndex(VOYAGE_WATCH_SLOTS, utcNow);
    const currentUtcWatchSlot = VOYAGE_WATCH_SLOTS[currentUtcWatchIndex];
    const currentUtcWatchEntry = voyageWatchEntries[currentUtcWatchIndex] || {};
    const currentDutyOfficer = currentUtcWatchEntry?.oowName
        ? `${currentUtcWatchEntry.oowName}${currentUtcWatchEntry.oowRank ? ` (${currentUtcWatchEntry.oowRank})` : ''}`
        : (currentUtcWatchEntry?.oow || 'Unassigned');
    const currentWatchStateLabel = currentUtcWatchEntry?.signedOff ? 'Signed Off' : 'On Duty';
    const nextUtcWatchIndex = (currentUtcWatchIndex + 1) % VOYAGE_WATCH_SLOTS.length;
    const nextUtcWatchSlot = VOYAGE_WATCH_SLOTS[nextUtcWatchIndex];
    const nextUtcWatchEntry = voyageWatchEntries[nextUtcWatchIndex] || {};
    const nextDutyOfficer = nextUtcWatchEntry?.oowName
        ? `${nextUtcWatchEntry.oowName}${nextUtcWatchEntry.oowRank ? ` (${nextUtcWatchEntry.oowRank})` : ''}`
        : (nextUtcWatchEntry?.oow || 'Unassigned');
    const completedWatches = voyageWatchEntries.filter((entry) => entry?.signedOff).length;
    const utcNowLabel = utcNow.toISOString().slice(11, 16);
    const summaryStatus = activityPlanStatus?.vesselStatus || '—';
    const summaryFrom = activityPlanStatus?.currentPort || '—';
    const summaryTo = activityPlanStatus?.nextPort || '—';
    const summaryEta = activityPlanStatus?.etaNextPort || activityPlanStatus?.eta || '—';
    const summaryEtd = activityPlanStatus?.etdNextPort || '—';
    const summaryDistanceToGo = activityPlanStatus?.distanceToNextPort || activityPlanStatus?.distanceToGo || '—';
    const summaryOfficerName = activityPlanStatus?.name || '—';
    const summaryCurrentPosition = resolvedPositionDisplay || '—';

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
            loadDailyCrewMembers();
        }
    }, [vesselId, selectedDate]);

    useEffect(() => {
        if (userType !== 'vessel' || !vesselId) {
            setLiveVoyageSnapshot(null);
            return undefined;
        }

        let cancelled = false;
        const syncLivePosition = async () => {
            try {
                const response = await api.get(`/maintenance/vessel/${vesselId}/engine-logs`);
                if (cancelled) return;
                const logs = Array.isArray(response.data) ? response.data : [];
                setLiveVoyageSnapshot(extractLatestSignedVoyageSnapshot(logs));
            } catch (error) {
                if (cancelled) return;
            }
        };

        syncLivePosition();
        const timerId = window.setInterval(syncLivePosition, LIVE_POSITION_REFRESH_MS);

        return () => {
            cancelled = true;
            window.clearInterval(timerId);
        };
    }, [userType, vesselId]);

    useEffect(() => {
        const timerId = window.setInterval(() => {
            setUtcNow(new Date());
        }, 30000);
        return () => window.clearInterval(timerId);
    }, []);

    useEffect(() => {
        if (userType !== 'vessel' || typeof navigator === 'undefined' || !navigator.geolocation) {
            setLiveGeoPosition(null);
            return undefined;
        }

        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                const { latitude, longitude, speed, heading } = position.coords || {};
                const latText = formatLiveCoordinate(latitude, 'lat');
                const lonText = formatLiveCoordinate(longitude, 'lon');
                const sogKnots = Number.isFinite(speed) && speed >= 0 ? (Number(speed) * 1.94384).toFixed(1) : '';
                const cogTrue = Number.isFinite(heading) && heading >= 0 ? String(Math.round(Number(heading))) : '';
                setLiveGeoPosition({
                    position: latText && lonText ? `${latText} ${lonText}` : '',
                    sog: sogKnots,
                    cog: cogTrue,
                    latitude: Number.isFinite(latitude) ? Number(latitude) : null,
                    longitude: Number.isFinite(longitude) ? Number(longitude) : null
                });
            },
            () => {
                // Fallback to signed voyage snapshot when browser location is unavailable.
                setLiveGeoPosition(null);
            },
            {
                enableHighAccuracy: true,
                maximumAge: 10000,
                timeout: 15000
            }
        );

        return () => {
            navigator.geolocation.clearWatch(watchId);
        };
    }, [userType]);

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

    useEffect(() => {
        if (!viewLogId) { setViewLogDetail(null); return; }
        let cancelled = false;
        api.get(`/maintenance/engine-logs/${viewLogId}`)
            .then(({ data }) => { if (!cancelled) setViewLogDetail(data); })
            .catch(() => { if (!cancelled) setViewLogDetail(null); });
        return () => { cancelled = true; };
    }, [viewLogId]);

    useEffect(() => {
        if (activeLogTab !== 'tab9' || !voyageWatchEntries?.length) return;
        const last = [...voyageWatchEntries].reverse().find(e => e.signedOff && (e.positionLat || e.positionLon));
        if (!last || !last.positionLat || !last.positionLon) return;
        setActivityPlanStatus(prev => {
            if (prev.currentPositionLat || prev.currentPositionLon) return prev;
            return { ...prev, currentPositionLat: last.positionLat, currentPositionLon: last.positionLon };
        });
    }, [activeLogTab, voyageWatchEntries]);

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

    const loadDailyCrewMembers = async () => {
        try {
            const response = await api.get(`/vessel/daily-crew-list/${selectedDate}`);
            const crewList = Array.isArray(response.data?.crewList) ? response.data.crewList : [];
            const mapped = crewList.map((member, index) => {
                const fallbackName = [member?.givenNames, member?.familyName].filter(Boolean).join(' ').trim();
                const name = member?.crew?.fullName || fallbackName || '';
                const rank = member?.rankOrRating || member?.crew?.rank || '';
                return {
                    _id: member?.crew?._id || member?._id || `${name}-${rank}-${index}`,
                    fullName: name,
                    rank,
                    label: name && rank ? `${name} (${rank})` : name
                };
            }).filter((member) => member.fullName);
            setDailyCrewMembers(mapped);
        } catch (error) {
            setDailyCrewMembers([]);
        }
    };

    const resetFormToBlank = (planDateOverride) => {
        const dateToUse = planDateOverride || selectedDate;
        setFormData(getDefaultFormData());
        setExistingLog(null);
        setVoyageActiveWatchIndex(0);
        setVoyageWatchForm({ ...DEFAULT_VOYAGE_WATCH_FORM });
        setVoyageWatchEntries(VOYAGE_WATCH_SLOTS.map(() => emptyVoyageWatchEntry()));
        setVoyageExpandedIndex(null);
        setActivityPlanStatus({ ...DEFAULT_ACTIVITY_PLAN_STATUS, planDate: dateToUse });
        setActivityPlanItems([...DEFAULT_ACTIVITY_PLAN_ITEMS]);
        setActivityPlanSectionC({ navigationWarnings: '', standingOrdersBridge: '', specialInstructions: '' });
        setActivityPlanMasterApproved(false);
        setNoonReportForm({ ...DEFAULT_NOON_REPORT_FORM });
        setRecentPositionReports([...DEFAULT_RECENT_POSITION_REPORTS]);
        setDrillRecordsList([]);
        setPositionReportType('Noon Report');
        setArrivalReportForm({ portName: '', arrivalDateTime: '', arrivalLat: '', arrivalLon: '', berthAnchorage: '', lastPort: '', seaPassageDistance: '', seaPassageDuration: '', draughtFwd: '', draughtAft: '', agentName: '', purposeOfCall: '', remarks: '' });
        setDepartureReportForm({ portDeparted: '', departureDateTime: '', nextPort: '', etaNextPort: '', draughtFwd: '', draughtAft: '', hfoRob: '', mdoRob: '', freshWaterRob: '', crewOnboard: '', cargoDetails: '', servicesReceived: [] });
    };

    const loadLog = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/engine-logs`);
            const logs = Array.isArray(response.data) ? response.data : [];
            setSavedLogsList(logs);
            setLiveVoyageSnapshot(extractLatestSignedVoyageSnapshot(logs));
            const log = logs.find((l) => toDateOnly(l.logDate) === selectedDate);
            const skipLoadBecauseNewEntry = forceNewEntryRef.current;
            if (forceNewEntryRef.current) forceNewEntryRef.current = false;
            if (log && !skipLoadBecauseNewEntry) {
                setExistingLog(log);
                if (log.tab8VoyageLog && typeof log.tab8VoyageLog === 'object') {
                    if (Array.isArray(log.tab8VoyageLog.watchEntries) && log.tab8VoyageLog.watchEntries.length) setVoyageWatchEntries(log.tab8VoyageLog.watchEntries.map(e => normalizeWatchEntryOow(e)));
                    if (log.tab8VoyageLog.voyageWatchForm) setVoyageWatchForm(prev => ({ ...prev, ...log.tab8VoyageLog.voyageWatchForm }));
                    if (log.tab8VoyageLog.voyageActiveWatchIndex != null) setVoyageActiveWatchIndex(log.tab8VoyageLog.voyageActiveWatchIndex);
                }
                if (log.tab9ActivityPlan && typeof log.tab9ActivityPlan === 'object') {
                    if (log.tab9ActivityPlan.activityPlanStatus) setActivityPlanStatus({ ...DEFAULT_ACTIVITY_PLAN_STATUS, ...log.tab9ActivityPlan.activityPlanStatus });
                    if (Array.isArray(log.tab9ActivityPlan.activityPlanItems)) setActivityPlanItems(log.tab9ActivityPlan.activityPlanItems);
                    if (log.tab9ActivityPlan.activityPlanSectionC) setActivityPlanSectionC(prev => ({ ...prev, ...log.tab9ActivityPlan.activityPlanSectionC }));
                    if (log.tab9ActivityPlan.activityPlanMasterApproved != null) setActivityPlanMasterApproved(!!log.tab9ActivityPlan.activityPlanMasterApproved);
                }
                if (log.tab10DrillRecords && typeof log.tab10DrillRecords === 'object' && Array.isArray(log.tab10DrillRecords.drillRecordsList)) setDrillRecordsList(log.tab10DrillRecords.drillRecordsList);
                if (log.tab11PositionReports && typeof log.tab11PositionReports === 'object') {
                    if (log.tab11PositionReports.noonReportForm) setNoonReportForm({ ...DEFAULT_NOON_REPORT_FORM, ...log.tab11PositionReports.noonReportForm });
                    if (Array.isArray(log.tab11PositionReports.recentPositionReports)) setRecentPositionReports(log.tab11PositionReports.recentPositionReports);
                }
                setFormData({
                    runningHours: log.runningHours,
                    meTotalRunningHours: log.meTotalRunningHours || '',
                    oilPressure: log.oilPressure,
                    exhaustTemp: log.exhaustTemp,
                    coolingWaterTemp: log.coolingWaterTemp,
                    engineRpm: log.engineRpm || log.rpm || '',
                    turbochargerRpm: log.turbochargerRpm || '',
                    scavengeAirPressure: log.scavengeAirPressure || '',
                    tab1MainEngines: {
                        ME1: log.tab1MainEngine?.engines?.ME1 || { runningHours: log.runningHours || '', meTotalRunningHours: log.meTotalRunningHours || '', oilPressure: log.oilPressure || '', exhaustTemp: log.exhaustTemp || '', coolingWaterTemp: log.coolingWaterTemp || '', engineRpm: log.engineRpm || log.rpm || '', turbochargerRpm: log.turbochargerRpm || '', scavengeAirPressure: log.scavengeAirPressure || '' },
                        ME2: log.tab1MainEngine?.engines?.ME2 || {},
                        ME3: log.tab1MainEngine?.engines?.ME3 || {},
                        ME4: log.tab1MainEngine?.engines?.ME4 || {}
                    },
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
                setVoyageWatchForm({ ...DEFAULT_VOYAGE_WATCH_FORM });
                setVoyageWatchEntries(VOYAGE_WATCH_SLOTS.map(() => emptyVoyageWatchEntry()));
                setVoyageExpandedIndex(null);
                setActivityPlanStatus({ ...DEFAULT_ACTIVITY_PLAN_STATUS, planDate: selectedDate });
                setActivityPlanItems([...DEFAULT_ACTIVITY_PLAN_ITEMS]);
                setActivityPlanSectionC({ navigationWarnings: '', standingOrdersBridge: '', specialInstructions: '' });
                setActivityPlanMasterApproved(false);
                setNoonReportForm({ ...DEFAULT_NOON_REPORT_FORM });
                setRecentPositionReports([...DEFAULT_RECENT_POSITION_REPORTS]);
                setDrillRecordsList([]);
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

    const openRequestEditModal = (logId) => {
        setRequestLogId(logId);
        setRequestNote('');
        setShowRequestModal(true);
    };

    const closeRequestEditModal = () => {
        setShowRequestModal(false);
        setRequestLogId(null);
        setRequestNote('');
    };

    const handleRequestEdit = async () => {
        if (!requestLogId) return;
        const note = requestNote.trim();
        if (!note) {
            toast.error('Please enter update instructions for client.');
            return;
        }

        try {
            await api.post('/vessel/unlock-request', {
                documentType: 'EngineLog',
                documentId: requestLogId,
                reason: note
            });
            toast.success('Request sent to client. After client and admin approval, this log will unlock for edit.');
            closeRequestEditModal();
            loadLog();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send edit request');
        }
    };

    const handleDeleteLog = async (logId) => {
        if (!await appConfirm('Delete this log entry? This cannot be undone.')) return;
        try {
            await api.delete(`/maintenance/engine-logs/${logId}`);
            toast.success('Log deleted.');
            setViewLogId(null);
            loadLog();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to delete log');
        }
    };

    const handleEditLog = async (logId) => {
        try {
            const { data: log } = await api.get(`/maintenance/engine-logs/${logId}`);
            const logDateStr = log.logDate ? (log.logDate.startsWith ? log.logDate : new Date(log.logDate).toISOString().split('T')[0]) : selectedDate;
            setSelectedDate(logDateStr);
            setExistingLog(log);
            if (Array.isArray(log.tab8VoyageLog?.watchEntries) && log.tab8VoyageLog.watchEntries.length) setVoyageWatchEntries(log.tab8VoyageLog.watchEntries.map(e => normalizeWatchEntryOow(e)));
            if (log.tab8VoyageLog?.voyageWatchForm) setVoyageWatchForm(prev => ({ ...prev, ...log.tab8VoyageLog.voyageWatchForm }));
            if (log.tab8VoyageLog?.voyageActiveWatchIndex != null) setVoyageActiveWatchIndex(log.tab8VoyageLog.voyageActiveWatchIndex);
            if (log.tab9ActivityPlan?.activityPlanStatus) setActivityPlanStatus(prev => ({ ...prev, ...log.tab9ActivityPlan.activityPlanStatus }));
            if (Array.isArray(log.tab9ActivityPlan?.activityPlanItems)) setActivityPlanItems(log.tab9ActivityPlan.activityPlanItems);
            if (log.tab9ActivityPlan?.activityPlanSectionC) setActivityPlanSectionC(prev => ({ ...prev, ...log.tab9ActivityPlan.activityPlanSectionC }));
            if (log.tab9ActivityPlan?.activityPlanMasterApproved != null) setActivityPlanMasterApproved(!!log.tab9ActivityPlan.activityPlanMasterApproved);
                    if (log.tab9ActivityPlan?.activityPlanSectionC) setActivityPlanSectionC(prev => ({ ...prev, ...log.tab9ActivityPlan.activityPlanSectionC }));
                    if (log.tab9ActivityPlan?.activityPlanMasterApproved != null) setActivityPlanMasterApproved(!!log.tab9ActivityPlan.activityPlanMasterApproved);
            if (log.tab11PositionReports?.noonReportForm) setNoonReportForm(prev => ({ ...prev, ...log.tab11PositionReports.noonReportForm }));
            if (Array.isArray(log.tab11PositionReports?.recentPositionReports)) setRecentPositionReports(log.tab11PositionReports.recentPositionReports);
            setViewLogId(null);
            toast.success('Log loaded for editing.');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to load log');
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

    const handleNewEntry = () => {
        const targetDate = new Date().toISOString().split('T')[0];
        forceNewEntryRef.current = true;
        setSelectedDate(targetDate);
        resetFormToBlank(targetDate);
        toast.success(`New entry form ready for ${targetDate}. Fill tabs 1–11 and save.`);
    };

    const handleDateChange = (dateStr) => {
        if (!dateStr) return;
        setSelectedDate(dateStr);
    };

    const handleAutoFillForTesting = () => {
        const rnd = (min, max, decimals = 0) => { const v = min + Math.random() * (max - min); return decimals ? v.toFixed(decimals) : String(Math.round(v)); };
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
        const lat = () => `${rnd(10, 22, 1)}° ${rnd(10, 59, 1)}' N`;
        const lon = () => `${rnd(70, 95, 0)}° ${rnd(10, 59, 1)}' E`;
        const ports = ['Mundra Port, India', 'Singapore', 'Dubai', 'Rotterdam', 'Houston', 'Shanghai', 'Hamburg', 'Tokyo', 'Busan', 'Jebel Ali'];
        const activities = ['Morning Safety Inspection', 'Cargo Loading', 'Fire Drill', 'Bunkering', 'Anchor Watch', 'Bridge Equipment Check', 'Lifeboat Drill', 'NAVTEX Review', 'Engine Room Round', 'GMDSS Test'];
        const actTypes = ['Maintenance', 'Cargo Operation', 'Safety Drill', 'Bunkering', 'Navigation', 'Crew Activity', 'Port Operation'];
        const locations = ['Boat Deck', 'Bridge', 'Engine Room', 'Muster Station A', 'Cargo Hold', 'Forecastle'];
        const narratives = ['Drill completed as per SMS. All crew mustered on time.', 'Monthly drill. Minor delay in boat lowering. Noted for next time.', 'Full crew participation. Equipment checked satisfactory.'];
        const rh = rnd(3, 6, 1);
        const meTotal = rnd(8000, 18000, 0);
        const hfoOpen = rnd(300, 500, 0);
        const hfoCons = rnd(1.5, 3.5, 1);
        setFormData({
            ...getDefaultFormData(),
            runningHours: rh,
            meTotalRunningHours: String(meTotal),
            oilPressure: rnd(4, 5.5, 1),
            exhaustTemp: rnd(300, 350, 0),
            coolingWaterTemp: rnd(68, 78, 0),
            engineRpm: rnd(70, 85, 0),
            turbochargerRpm: rnd(16000, 19000, 0),
            scavengeAirPressure: rnd(1.5, 2.2, 1),
            tab1MainEngines: {
                ME1: { runningHours: String(rh), meTotalRunningHours: String(meTotal), oilPressure: String(rnd(4, 5.5, 1)), exhaustTemp: String(rnd(300, 350, 0)), coolingWaterTemp: String(rnd(68, 78, 0)), engineRpm: String(rnd(70, 85, 0)), turbochargerRpm: String(rnd(16000, 19000, 0)), scavengeAirPressure: String(rnd(1.5, 2.2, 1)) },
                ME2: {}, ME3: {}, ME4: {}
            },
            tab2: {
                generator1: { runningHoursToday: rnd(2, 6, 0), totalRunningHours: rnd(7000, 10000, 0) },
                generator2: { runningHoursToday: rnd(2, 6, 0), totalRunningHours: rnd(6500, 9500, 0) },
                generator3: { runningHoursToday: rnd(0, 2, 0), totalRunningHours: rnd(2000, 4000, 0) },
                boiler: { runningHoursToday: rnd(1, 4, 0), steamPressure: rnd(5, 8, 1), feedWaterTemperature: rnd(90, 98, 0) }
            },
            tab3FuelOil: {
                hfo: { opening: String(hfoOpen), consumed: String(hfoCons), rob: String(Number(hfoOpen) - Number(hfoCons)) },
                mdo: { opening: rnd(35, 55, 0), consumed: rnd(8, 14, 1), rob: rnd(28, 42, 1) },
                vlsfoEnabled: false,
                vlsfo: { opening: '', consumed: '', rob: '' }
            },
            tab4LubeOil: {
                meSump: { opening: rnd(1150, 1250, 0), consumed: rnd(1, 3, 0), added: '0', rob: rnd(1145, 1245, 0) },
                generatorLubeOil: { opening: rnd(360, 400, 0), consumed: rnd(0.3, 0.8, 1), added: '0', rob: rnd(358, 398, 1) },
                cylinderOilEnabled: false,
                cylinderOil: { opening: '', consumed: '', added: '', rob: '' }
            },
            tab5FreshWater: {
                domestic: { opening: rnd(18, 26, 0), produced: rnd(1, 3, 0), consumed: rnd(1, 2, 1), rob: rnd(18, 27, 1) },
                technical: { opening: rnd(15, 22, 0), consumed: rnd(0.3, 0.8, 1), rob: rnd(14, 21, 1) },
                boilerFeed: { opening: rnd(10, 14, 0), consumed: rnd(0.2, 0.5, 1), rob: rnd(9.5, 13.5, 1) }
            },
            tab6Waste: {
                sludge: { opening: rnd(7, 9, 1), generated: rnd(0.2, 0.6, 1), discharged: '0', closing: rnd(7.5, 9.5, 1) },
                bilge: { opening: rnd(0.3, 0.7, 1), accumulated: rnd(0.05, 0.15, 2), discharged: '0', closing: rnd(0.4, 0.8, 1), owsUsedToday: false }
            },
            tab7Remarks: { generalRemarks: `Test – ${pick(['All normal.', 'Moderate seas.', 'Routine operations.'])}`, weatherSeaState: pick(['Moderate', 'Calm', 'Slight']), portName: '', inPortToday: false, countersignedBy: pick(['Master', 'C/O']) },
            notes: 'Auto-fill test data.'
        });
        const lat1 = lat();
        const lon1 = lon();
        const cog = rnd(0, 360, 0).padStart(3, '0');
        const sog = rnd(10, 14, 1);
        const dist = rnd(40, 55, 1);
        setVoyageWatchForm({
            lat: lat1, lon: lon1, cog, sog, distanceThisWatch: dist,
            engineStatus: pick(ENGINE_STATUS_OPTIONS), draughtFwd: rnd(7.5, 9.5, 1), draughtAft: rnd(8, 10, 1),
            wind: `${pick(WIND_DIRECTIONS)} ${rnd(3, 6, 0)}`, visibility: pick(VISIBILITY_OPTIONS), pressure: rnd(1008, 1018, 0), airTemp: rnd(28, 42, 0), remarks: ''
        });
        const baseWatch = () => ({ ...emptyVoyageWatchEntry(), positionLat: lat(), positionLon: lon(), cog: rnd(0, 360, 0).padStart(3, '0'), sog: rnd(10, 14, 1), distanceRunThisWatch: rnd(38, 52, 1), engineStatus: pick(ENGINE_STATUS_OPTIONS), draughtFwd: rnd(7.5, 9.5, 1), draughtAft: rnd(8, 10, 1), windDirection: pick(WIND_DIRECTIONS), windForce: String(Math.floor(Math.random() * 7)), visibility: pick(VISIBILITY_OPTIONS), barometricPressure: rnd(1008, 1018, 0), airTemp: rnd(28, 42, 0), signedOff: true, signedOffBy: 'OOW', signedOffAt: new Date().toISOString(), workDate: selectedDate });
        setVoyageWatchEntries([
            { ...baseWatch(), oowRank: 'Third Officer', oowName: 'Auto Officer 1', oow: 'Auto Officer 1 (Third Officer)' },
            { ...baseWatch(), oowRank: 'Second Officer', oowName: 'Auto Officer 2', oow: 'Auto Officer 2 (Second Officer)' },
            { ...baseWatch(), oowRank: 'Chief Officer', oowName: 'Auto Officer 3', oow: 'Auto Officer 3 (Chief Officer)', signedOff: false, signedOffAt: null },
            emptyVoyageWatchEntry(),
            emptyVoyageWatchEntry(),
            emptyVoyageWatchEntry()
        ]);
        setVoyageActiveWatchIndex(2);
        const nextP = pick(ports);
        setActivityPlanStatus({ ...DEFAULT_ACTIVITY_PLAN_STATUS, name: 'Chief Officer', vesselStatus: pick(VESSEL_STATUS_OPTIONS), nextPort: nextP, eta: `${rnd(18, 25, 0)} Mar ${rnd(8, 20, 0)}:${rnd(0, 59, 0)} UTC`, etdNextPort: `${rnd(18, 25, 0)} Mar ${rnd(10, 22, 0)}:${rnd(0, 59, 0)} UTC`, draughtFwd: rnd(7.5, 9.5, 1), draughtAft: rnd(8, 10, 1), distanceToGo: rnd(250, 400, 0), planDate: selectedDate });
        setActivityPlanItems([
            { activityName: 'Deck Team', activityTitle: pick(activities), activityType: pick(actTypes), plannedStartTime: `${rnd(5, 7, 0).padStart(2, '0')}:00`, plannedEndTime: `${rnd(7, 9, 0).padStart(2, '0')}:00`, responsibleOfficer: pick(['C/O', '2/O', '3/O']), activityNotes: '', priority: pick(PRIORITY_OPTIONS), status: pick(ACTIVITY_STATUS_OPTIONS), title: pick(activities), time: `${rnd(5, 9, 0).padStart(2, '0')}00`, responsible: 'C/O', type: 'green' },
            { activityName: 'Bridge Team', activityTitle: pick(activities), activityType: pick(actTypes), plannedStartTime: `${rnd(8, 10, 0).padStart(2, '0')}:00`, plannedEndTime: `${rnd(10, 12, 0).padStart(2, '0')}:30`, responsibleOfficer: 'C/O', activityNotes: '', priority: pick(PRIORITY_OPTIONS), status: pick(ACTIVITY_STATUS_OPTIONS), title: pick(activities), time: `${rnd(8, 10, 0).padStart(2, '0')}00`, responsible: 'C/O', type: 'orange' }
        ]);
        setActivityPlanSectionC({ navigationWarnings: pick(['Nil', 'NAVTEX warning active.', '—']), standingOrdersBridge: pick(['Standard OOW', 'Master on bridge until 1200.']), specialInstructions: '' });
        setActivityPlanMasterApproved(Math.random() > 0.5);
        const drillType = pick(DRILL_TYPE_OPTIONS);
        const dDate = new Date();
        dDate.setDate(dDate.getDate() - Math.floor(Math.random() * 14));
        setDrillRecordsList([
            { drillType, drillDate: dDate.toISOString().split('T')[0], startTime: '10:00', endTime: '10:45', location: pick(locations), totalCrew: rnd(18, 25, 0), crewParticipated: rnd(18, 24, 0), outcome: pick(DRILL_OUTCOME_OPTIONS), narrative: pick(narratives) }
        ]);
        setNoonReportForm({
            reportDate: selectedDate, reportTime: '12:00', lat: lat(), lon: lon(), course: rnd(0, 360, 0).padStart(3, '0'), speed: rnd(10, 14, 1),
            distanceLast24h: rnd(200, 280, 0), distanceToGo: rnd(280, 350, 0), etaNextPort: `${rnd(18, 22, 0)} Mar 1200 UTC`, nextPort: nextP.split(',')[0],
            hfoConsumed: rnd(1.5, 3, 1), mdoConsumed: rnd(8, 12, 1), hfoRob: rnd(400, 480, 1), mdoRob: rnd(30, 45, 1), freshWaterRob: rnd(20, 28, 1),
            wind: `${pick(WIND_DIRECTIONS)} Force ${rnd(3, 5, 0)}`, seaState: `Sea State ${rnd(2, 5, 0)}`, visibility: pick(VISIBILITY_OPTIONS), barometricPressure: rnd(1008, 1016, 0), remarks: ''
        });
        setRecentPositionReports([{ type: pick(['Noon Report', 'Noon Report']), date: selectedDate, status: 'Submitted' }]);
        toast.success('Form auto-filled with random test data. Save to add to table.');
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!vesselId) {
            toast.error('Vessel ID is missing. Please re-login and try again.');
            return;
        }
        if (isLocked) {
            toast.error("This log is locked and cannot be edited.");
            return;
        }
        try {
            const isUnlockEditSession = !!existingLog?._id && existingLog?.isLocked === false && !!existingLog?.editRequested;
            const shouldLockAfterSave = isUnlockEditSession || activeLogTab === 'tab7';
            const deckPayload = {
                tab8VoyageLog: {
                    watchEntries: voyageWatchEntries,
                    voyageActiveWatchIndex,
                    watchesComplete: `${voyageWatchEntries.filter(e => e.signedOff).length}/6`,
                    distanceToday: voyageWatchEntries.reduce((s, e) => s + (Number(e.distanceRunThisWatch) || 0), 0),
                    currentSpeed: voyageWatchEntries[voyageActiveWatchIndex]?.sog,
                    etaNextPort: '—'
                },
                tab9ActivityPlan: { activityPlanStatus, activityPlanItems, activityPlanSectionC, activityPlanMasterApproved },
                tab10DrillRecords: { drillRecordsList, drillsThisMonth: drillRecordsList.length, dueThisMonth: 2, overdue: 1, completionScore: 82 },
                tab11PositionReports: { noonReportForm, recentPositionReports }
            };
            const basePayload = {
                ...formData,
                tab1MainEngine: {
                    runningHours: formData.tab1MainEngines?.ME1?.runningHours || formData.runningHours || 0,
                    meTotalRunningHours: formData.tab1MainEngines?.ME1?.meTotalRunningHours || formData.meTotalRunningHours || 0,
                    oilPressure: formData.tab1MainEngines?.ME1?.oilPressure || formData.oilPressure || 0,
                    exhaustTemp: formData.tab1MainEngines?.ME1?.exhaustTemp || formData.exhaustTemp || 0,
                    coolingWaterTemp: formData.tab1MainEngines?.ME1?.coolingWaterTemp || formData.coolingWaterTemp || 0,
                    engineRpm: formData.tab1MainEngines?.ME1?.engineRpm || formData.engineRpm || 0,
                    turbochargerRpm: formData.tab1MainEngines?.ME1?.turbochargerRpm || formData.turbochargerRpm || 0,
                    scavengeAirPressure: formData.tab1MainEngines?.ME1?.scavengeAirPressure || formData.scavengeAirPressure || 0,
                    engines: {
                        ...formData.tab1MainEngines,
                        ME1: {
                            runningHours: formData.tab1MainEngines?.ME1?.runningHours || formData.runningHours || 0,
                            meTotalRunningHours: formData.tab1MainEngines?.ME1?.meTotalRunningHours || formData.meTotalRunningHours || 0,
                            oilPressure: formData.tab1MainEngines?.ME1?.oilPressure || formData.oilPressure || 0,
                            exhaustTemp: formData.tab1MainEngines?.ME1?.exhaustTemp || formData.exhaustTemp || 0,
                            coolingWaterTemp: formData.tab1MainEngines?.ME1?.coolingWaterTemp || formData.coolingWaterTemp || 0,
                            engineRpm: formData.tab1MainEngines?.ME1?.engineRpm || formData.engineRpm || 0,
                            turbochargerRpm: formData.tab1MainEngines?.ME1?.turbochargerRpm || formData.turbochargerRpm || 0,
                            scavengeAirPressure: formData.tab1MainEngines?.ME1?.scavengeAirPressure || formData.scavengeAirPressure || 0
                        }
                    }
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
                logDate: selectedDate,
                lockAfterSave: shouldLockAfterSave,
                ...deckPayload
            };

            const sanitizeValues = (obj) => {
                if (!obj) return obj;
                const out = { ...obj };
                for (const key in out) {
                    if (typeof out[key] === 'object') {
                        out[key] = sanitizeValues(out[key]);
                    } else if (out[key] === '') {
                        out[key] = 0;
                    }
                }
                return out;
            };

            basePayload.tab3FuelOil = sanitizeValues(basePayload.tab3FuelOil);
            basePayload.tab4LubeOil = sanitizeValues(basePayload.tab4LubeOil);
            basePayload.tab5FreshWater = sanitizeValues(basePayload.tab5FreshWater);
            basePayload.tab6Waste = sanitizeValues(basePayload.tab6Waste);

            if (existingLog?._id) {
                await api.put(`/maintenance/engine-logs/${existingLog._id}`, basePayload);
                toast.success('Log updated successfully');
            } else {
                await api.post('/maintenance/engine-logs', basePayload);
                toast.success('Log saved successfully');
            }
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
                            {LOG_TABS.map((tab) => {
                                const isDeck = tab.isDeckLog;
                                const isActive = activeLogTab === tab.id;
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => openTab(tab.id)}
                                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-2 border-b-2 -mb-px whitespace-nowrap transition-colors ${
                                            isDeck
                                                ? isActive
                                                    ? 'text-sky-700 border-sky-600 bg-sky-50/80'
                                                    : 'text-slate-600 border-transparent hover:text-slate-800 hover:bg-slate-50/60'
                                                : isActive
                                                    ? 'text-teal-700 border-teal-600'
                                                    : 'text-slate-500 border-transparent hover:text-slate-700'
                                        }`}
                                    >
                                        {Icon && <Icon className="h-3.5 w-3.5 flex-shrink-0" />}
                                        {isDeck && tab.number != null ? (
                                            <>
                                                <span>{tab.number}</span>
                                                <span>{tab.label}</span>
                                            </>
                                        ) : (
                                            tab.label
                                        )}
                                    </button>
                                );
                            })}
                            </div>
                        </div>
                        <h2 className="text-base font-bold text-slate-900">
                            {activeLogTab === 'tab1' 
                                ? `Tab 1 - ${activeME === 'ME1' ? 'Main Engine 1' : activeME === 'ME2' ? 'Main Engine 2' : activeME === 'ME3' ? 'Main Engine 3' : 'Main Engine 4'} Operations` 
                                : TAB_PANEL_META[activeLogTab]?.title}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">{TAB_PANEL_META[activeLogTab]?.subtitle}</p>
                    </div>
                    {existingLog && (
                        <div className="mx-6 mt-5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center justify-between gap-3 shadow-sm animate-in fade-in slide-in-from-top-2">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4" />
                                <span className="font-semibold">Log already submitted for {selectedDate}.</span>
                                <span className="opacity-80 font-medium">
                                    {isLocked ? 'This entry is signed-off and locked.' : 'You can view or update the existing data.'}
                                </span>
                            </div>
                            <button 
                                type="button" 
                                onClick={() => setShowViewLogsModal(true)}
                                className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold uppercase transition-all hover:bg-emerald-700 active:scale-95"
                            >
                                View in Archive
                            </button>
                        </div>
                    )}
                    <form onSubmit={handleSave} className={isFormBlocked ? 'pointer-events-none opacity-60' : ''}>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                            {activeLogTab === 'tab1' && (
                                <div className="md:col-span-2">
                                    <div className="flex items-center gap-3 mb-4">
                                        <label className="text-sm font-bold text-slate-800">Select Engine:</label>
                                        <select
                                            value={activeME}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                setIsMELoading(true);
                                                setActiveME(val);
                                                setTimeout(() => setIsMELoading(false), 400);
                                            }}
                                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:border-sky-500 transition-colors"
                                        >
                                            <option value="ME1">Main Engine 1</option>
                                            <option value="ME2">Main Engine 2</option>
                                            <option value="ME3">Main Engine 3</option>
                                            <option value="ME4">Main Engine 4</option>
                                        </select>
                                    </div>
                                    {isMELoading ? (
                                        <div className="py-12 flex justify-center"><Loading /></div>
                                    ) : (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in duration-300">
                                            {formFields.map((item) => (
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
                                                        required={item.required && activeME === 'ME1'}
                                                        placeholder="0.00"
                                                        value={formData.tab1MainEngines?.[activeME]?.[item.field] ?? ''}
                                                        onChange={(e) => {
                                                            const val = e.target.value;
                                                            setFormData(f => {
                                                                const updatedTab1Str = { ...f.tab1MainEngines };
                                                                updatedTab1Str[activeME] = { ...(updatedTab1Str[activeME] || {}), [item.field]: val };
                                                                const flatUpdates = activeME === 'ME1' ? { [item.field]: val } : {};
                                                                return { ...f, tab1MainEngines: updatedTab1Str, ...flatUpdates };
                                                            });
                                                        }}
                                                        disabled={isLocked}
                                                        className="premium-input w-full py-2.5 pr-14"
                                                        style={{ paddingLeft: '2.75rem' }}
                                                    />
                                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-500 uppercase pointer-events-none">{item.unit}</span>
                                                </div>
                                                {getFieldStatus(item.field, formData.tab1MainEngines?.[activeME]?.[item.field]) === 'error' && (
                                                    <p className="text-xs text-rose-600 mt-1 font-medium">Abnormal value detected</p>
                                                )}
                                            </div>
                                        ))}
                                        </div>
                                    )}
                                </div>
                            )}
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
                                                            disabled={isLocked}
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
                                                            disabled={isLocked}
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
                                                            disabled={isLocked}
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
                                    disabled={isLocked}
                                />
                            </div>
                            </>
                            )}
                            {activeLogTab === 'tab8' && (
                            <div className="md:col-span-2 space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                    <p className="text-xs text-slate-600">One voyage log per vessel per day. OOW fills one entry at end of each 4-hour watch.</p>
                                    <div className="flex items-center gap-2">
                                        <button type="button" onClick={() => toast.success('Export PDF started.')} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700 bg-white hover:bg-slate-50"><FileText className="h-3.5 w-3.5" /> Export PDF</button>
                                        <button type="button" onClick={() => toast.success('Export Excel started.')} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700 bg-white hover:bg-slate-50"><Download className="h-3.5 w-3.5" /> Export Excel</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    <div className="bg-sky-50 border border-sky-100 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-sky-700 uppercase">Watches Complete</p>
                                        <p className="text-lg font-bold text-slate-900">{voyageWatchEntries.filter(e => e.signedOff).length}/6</p>
                                        <p className="text-xs text-slate-500">{6 - voyageWatchEntries.filter(e => e.signedOff).length} pending</p>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-slate-700 uppercase">Distance Today</p>
                                        <p className="text-lg font-bold text-slate-900">{voyageWatchEntries.reduce((s, e) => s + (Number(e.distanceRunThisWatch) || 0), 0).toFixed(0)}</p>
                                        <p className="text-xs text-slate-500">NM covered</p>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-slate-700 uppercase">Current Speed</p>
                                        <p className="text-lg font-bold text-slate-900">{voyageWatchEntries[voyageActiveWatchIndex]?.sog || '—'}</p>
                                        <p className="text-xs text-slate-500">knots SOG</p>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-slate-700 uppercase">ETA Next Port</p>
                                        <p className="text-lg font-bold text-slate-900">—</p>
                                        <p className="text-xs text-slate-500">UTC</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {VOYAGE_WATCH_SLOTS.map((slot, idx) => {
                                        const entry = voyageWatchEntries[idx] || emptyVoyageWatchEntry();
                                        const isExpanded = voyageExpandedIndex === idx;
                                        const isSignedOff = !!entry.signedOff;
                                        const isActive = !isSignedOff && (voyageWatchEntries.findIndex(e => e.signedOff) === -1 ? idx === 0 : voyageWatchEntries.findIndex(e => !e.signedOff) === idx);
                                        const status = isSignedOff ? 'Completed' : isActive ? 'In Progress' : 'Pending';
                                        const updateEntry = (field, value) => {
                                            setVoyageWatchEntries(prev => {
                                                const next = [...prev];
                                                next[idx] = { ...(next[idx] || emptyVoyageWatchEntry()), [field]: value };
                                                return next;
                                            });
                                        };
                                        const officersForRole = oowCrewPool.filter((crew) => crew.role === (entry.oowRank || ''));
                                        const handleOowRoleChange = (role) => {
                                            const roleOfficers = oowCrewPool.filter((crew) => crew.role === role);
                                            // Auto-detect immediately when role is selected.
                                            const autoName = roleOfficers.length > 0 ? roleOfficers[0].name : '';
                                            setVoyageWatchEntries(prev => {
                                                const next = [...prev];
                                                const current = { ...(next[idx] || emptyVoyageWatchEntry()) };
                                                next[idx] = {
                                                    ...current,
                                                    oowRank: role,
                                                    oowName: autoName,
                                                    oow: autoName ? `${autoName} (${role})` : (role || '')
                                                };
                                                return next;
                                            });
                                        };
                                        const handleOowNameChange = (name) => {
                                            const rank = entry.oowRank || '';
                                            setVoyageWatchEntries(prev => {
                                                const next = [...prev];
                                                const current = { ...(next[idx] || emptyVoyageWatchEntry()) };
                                                next[idx] = {
                                                    ...current,
                                                    oowName: name,
                                                    oow: name && rank ? `${name} (${rank})` : (name || rank || '')
                                                };
                                                return next;
                                            });
                                        };
                                        const signOffCurrentWatch = () => {
                                            if (!entry.oowRank || !entry.oowName) {
                                                toast.error('Please select OOW role and officer name before sign-off.');
                                                return;
                                            }
                                            setVoyageWatchEntries(prev => {
                                                const next = [...prev];
                                                next[idx] = {
                                                    ...(next[idx] || emptyVoyageWatchEntry()),
                                                    signedOff: true,
                                                    signedOffAt: new Date().toISOString(),
                                                    signedOffBy: entry.oowName || user?.name || user?.email || 'OOW',
                                                    workDate: selectedDate,
                                                    oow: (entry.oowName && entry.oowRank) ? `${entry.oowName} (${entry.oowRank})` : (entry.oowName || entry.oowRank || entry.oow || '')
                                                };
                                                return next;
                                            });
                                            setVoyageExpandedIndex(null);
                                            const nextIdx = voyageWatchEntries.findIndex((e, i) => i !== idx && !e.signedOff);
                                            setVoyageActiveWatchIndex(nextIdx >= 0 ? nextIdx : idx);
                                            toast.success('Watch signed off. Entry locked. Only Master can unlock.');
                                        };
                                        return (
                                            <div key={idx} className={`rounded-xl border overflow-hidden ${isExpanded ? 'border-sky-300 bg-sky-50/30' : 'border-slate-200 bg-white'}`}>
                                                <button type="button" onClick={() => setVoyageExpandedIndex(isExpanded ? null : idx)} className="w-full px-4 py-3 flex items-center justify-between text-left">
                                                    <div className="flex items-center gap-3">
                                                        <Clock className="h-4 w-4 text-slate-500" />
                                                        <span className="text-sm font-semibold text-slate-800">{slot.start} – {slot.end} {slot.label}</span>
                                                        <span className="text-[10px] text-slate-500">Watch start: {slot.start} UTC · End: {slot.end} UTC</span>
                                                        {isActive && <span className="text-[10px] font-bold text-sky-600 bg-sky-100 px-2 py-0.5 rounded">ACTIVE NOW</span>}
                                                    </div>
                                                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${isSignedOff ? 'text-emerald-600' : isActive ? 'text-amber-600' : 'text-slate-400'}`}>
                                                        {isSignedOff && <CheckCircle className="h-3.5 w-3.5" />}
                                                        {isActive && !isSignedOff && <CircleDot className="h-3.5 w-3.5" />}
                                                        {status}
                                                    </span>
                                                </button>
                                                {isExpanded && (
                                                    <div className="px-4 pb-4 pt-0 border-t border-slate-200 space-y-4 bg-white">
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
                                                            <div>
                                                                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Officer of the Watch Role <span className="text-rose-500">*</span></label>
                                                                <select value={entry.oowRank || ''} onChange={(e) => handleOowRoleChange(e.target.value)} className="premium-input w-full py-2 text-sm" required>
                                                                    <option value="">Select role</option>
                                                                    {OOW_ROLE_OPTIONS.map((role) => <option key={role} value={role}>{role}</option>)}
                                                                </select>
                                                            </div>
                                                            <div>
                                                                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Officer Name <span className="text-rose-500">*</span></label>
                                                                <select value={entry.oowName || ''} onChange={(e) => handleOowNameChange(e.target.value)} className="premium-input w-full py-2 text-sm" required disabled={!entry.oowRank}>
                                                                    <option value="">{entry.oowRank ? 'Select officer name' : 'Select role first'}</option>
                                                                    {officersForRole.map((crew) => <option key={`${crew._id}-${crew.name}`} value={crew.name}>{crew.name}</option>)}
                                                                </select>
                                                            </div>
                                                            {(entry.oowName || entry.signedOffAt) && (
                                                                <div className="md:col-span-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-900">
                                                                    <span className="font-semibold">Officer Work Log:</span>{' '}
                                                                    {entry.oowName || '—'}{entry.oowRank ? ` (${entry.oowRank})` : ''} | Date: {entry.workDate || selectedDate}
                                                                    {entry.signedOffAt ? ` | Signed at: ${new Date(entry.signedOffAt).toLocaleString()}` : ' | Sign-off pending'}
                                                                </div>
                                                            )}
                                                            <div className="md:col-span-2 grid grid-cols-2 gap-3">
                                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Position — Latitude (°N/S) <span className="text-rose-500">*</span></label><input type="text" value={entry.positionLat} onChange={(e) => updateEntry('positionLat', e.target.value)} placeholder="e.g. 14°22.5'N" className="premium-input w-full py-2 text-sm" /></div>
                                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Position — Longitude (°E/W) <span className="text-rose-500">*</span></label><input type="text" value={entry.positionLon} onChange={(e) => updateEntry('positionLon', e.target.value)} placeholder="e.g. 072°15.3'E" className="premium-input w-full py-2 text-sm" /></div>
                                                            </div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Course Over Ground (COG) °T <span className="text-rose-500">*</span></label><input type="number" min={0} max={360} value={entry.cog} onChange={(e) => updateEntry('cog', e.target.value)} placeholder="045" className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Speed Over Ground (SOG) knots <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={entry.sog} onChange={(e) => updateEntry('sog', e.target.value)} placeholder="12.5" className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Distance Run This Watch (NM) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={entry.distanceRunThisWatch} onChange={(e) => updateEntry('distanceRunThisWatch', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Distance Run Total (Voyage) NM</label><input type="number" step={0.1} value={entry.distanceRunTotal} onChange={(e) => updateEntry('distanceRunTotal', e.target.value)} placeholder={`Auto: ${(voyageWatchEntries.slice(0, idx + 1).reduce((s, e) => s + (Number(e.distanceRunThisWatch) || 0), 0) || 0)} NM`} className="premium-input w-full py-2 text-sm" /><p className="text-[10px] text-slate-500 mt-0.5">Auto = sum of watches 1–{idx + 1}. Leave blank to use auto.</p></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Engine Status <span className="text-rose-500">*</span></label>
                                                                <select value={entry.engineStatus} onChange={(e) => updateEntry('engineStatus', e.target.value)} className="premium-input w-full py-2 text-sm">{ENGINE_STATUS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Draught Forward (m)</label><input type="number" step={0.1} value={entry.draughtFwd} onChange={(e) => updateEntry('draughtFwd', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Draught Aft (m)</label><input type="number" step={0.1} value={entry.draughtAft} onChange={(e) => updateEntry('draughtAft', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                        </div>
                                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Wind Direction <span className="text-rose-500">*</span></label><select value={entry.windDirection} onChange={(e) => updateEntry('windDirection', e.target.value)} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{WIND_DIRECTIONS.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Wind Force (BF) <span className="text-rose-500">*</span></label><select value={entry.windForce} onChange={(e) => updateEntry('windForce', e.target.value)} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{BEAUFORT_SCALE.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}</select></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Sea State (0–9) <span className="text-rose-500">*</span></label><select value={entry.seaState} onChange={(e) => updateEntry('seaState', e.target.value)} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{SEA_STATE_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Swell Direction</label><select value={entry.swellDirection} onChange={(e) => updateEntry('swellDirection', e.target.value)} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{WIND_DIRECTIONS.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Swell Height (m)</label><input type="number" step={0.1} value={entry.swellHeight} onChange={(e) => updateEntry('swellHeight', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Visibility <span className="text-rose-500">*</span></label><select value={entry.visibility} onChange={(e) => updateEntry('visibility', e.target.value)} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{VISIBILITY_OPTIONS.map(v => <option key={v} value={v}>{v}</option>)}</select></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Barometric Pressure (hPa)</label><input type="number" step={0.1} value={entry.barometricPressure} onChange={(e) => updateEntry('barometricPressure', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Air Temperature (°C)</label><input type="number" step={0.1} value={entry.airTemp} onChange={(e) => updateEntry('airTemp', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                            <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Sea Temperature (°C)</label><input type="number" step={0.1} value={entry.seaTemp} onChange={(e) => updateEntry('seaTemp', e.target.value)} className="premium-input w-full py-2 text-sm" /></div>
                                                        </div>
                                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Watch Remarks (max 500 chars)</label><textarea value={entry.watchRemarks} onChange={(e) => updateEntry('watchRemarks', e.target.value.slice(0, 500))} maxLength={500} className="premium-input w-full py-2 min-h-[80px]" placeholder="Events, observations, or notable occurrences during this watch." /></div>
                                                        {!isSignedOff ? (
                                                            <button type="button" onClick={signOffCurrentWatch} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700"><CheckCircle className="h-4 w-4" /> OOW Sign-off — Confirm</button>
                                                        ) : (
                                                            <p className="text-xs text-slate-600">Signed off{entry.signedOffBy ? ` by ${entry.signedOffBy}` : ''}{entry.signedOffAt ? ` at ${new Date(entry.signedOffAt).toLocaleString()}` : ''}. Only Master can unlock.</p>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab9' && (
                            <div className="md:col-span-2 space-y-4">
                                <p className="text-xs text-slate-600">Chief Officer fills once daily (e.g. 0800). Plans the next 24 hours. Master must approve.</p>
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                                        <h3 className="text-sm font-bold text-slate-900">Section A — Vessel Status & Voyage Details</h3>
                                    </div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Plan Date <span className="text-rose-500">*</span></label><input type="date" value={activityPlanStatus.planDate || selectedDate} onChange={(e) => setActivityPlanStatus(s => ({ ...s, planDate: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Name <span className="text-rose-500">*</span></label><input type="text" value={activityPlanStatus.name || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, name: e.target.value }))} maxLength={80} placeholder="e.g. Chief Officer" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Vessel Status <span className="text-rose-500">*</span></label><select value={activityPlanStatus.vesselStatus || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, vesselStatus: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select status</option>{VESSEL_STATUS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Current Position — Lat</label><input type="text" value={activityPlanStatus.currentPositionLat || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, currentPositionLat: e.target.value }))} placeholder="e.g. 14°22.5'N" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Current Position — Lon</label><input type="text" value={activityPlanStatus.currentPositionLon || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, currentPositionLon: e.target.value }))} placeholder="e.g. 072°15.3'E" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Current Port / Location</label><input type="text" value={activityPlanStatus.currentPort || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, currentPort: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Next Port of Call <span className="text-rose-500">*</span></label><input type="text" value={activityPlanStatus.nextPort || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, nextPort: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">ETA Next Port <span className="text-rose-500">*</span></label><input type="datetime-local" value={activityPlanStatus.etaNextPort || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, etaNextPort: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">ETD Next Port</label><input type="datetime-local" value={activityPlanStatus.etdNextPort || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, etdNextPort: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Distance to Next Port (NM)</label><input type="number" step={0.1} value={activityPlanStatus.distanceToNextPort ?? ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, distanceToNextPort: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Current Draught Forward (m)</label><input type="number" step={0.1} value={activityPlanStatus.draughtFwd ?? ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, draughtFwd: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Current Draught Aft (m)</label><input type="number" step={0.1} value={activityPlanStatus.draughtAft ?? ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, draughtAft: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Cargo Status</label><input type="text" value={activityPlanStatus.cargoStatus || ''} onChange={(e) => setActivityPlanStatus(s => ({ ...s, cargoStatus: e.target.value }))} maxLength={200} placeholder="e.g. Loaded — 28,400 MT bulk cargo" className="premium-input w-full py-2 text-sm" /></div>
                                    </div>
                                    <div className="p-4 bg-emerald-50/50 border-t border-emerald-100 flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                                        <span className="text-sm font-semibold text-emerald-800">Master Approval Required — Plan locks after approval</span>
                                        {activityPlanMasterApproved ? (
                                            <span className="ml-auto text-emerald-700 font-semibold text-sm">Approved</span>
                                        ) : (
                                            <button 
                                                type="button" 
                                                onClick={() => {
                                                    setActivityPlanMasterApproved(true);
                                                    toast.success('Activity plan approved (Section A). Saving log...');
                                                    setTimeout(() => handleSave({ preventDefault: () => {} }), 100);
                                                }} 
                                                className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                                            >
                                                <CheckCircle className="h-4 w-4" /> Approve Plan
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                                        <h3 className="text-sm font-bold text-slate-900">Section B — Planned Operations (Next 24 Hours)</h3>
                                        <button type="button" onClick={() => setActivityPlanItems(prev => [...prev, { activityName: '', activityTitle: '', activityType: 'Navigation', plannedStartTime: '', plannedEndTime: '', responsibleOfficer: '', activityNotes: '', priority: 'Routine', status: 'Planned', crewRequired: [] }])} className="text-xs font-semibold text-sky-600 hover:underline">+ Add Activity</button>
                                    </div>
                                    <div className="divide-y divide-slate-100">
                                        {activityPlanItems.map((item, idx) => (
                                            <div key={idx} className="p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                                <div className="md:col-span-2 flex justify-between items-center"><span className="text-xs font-mono text-slate-500">Activity {idx + 1}</span><button type="button" onClick={() => setActivityPlanItems(prev => prev.filter((_, i) => i !== idx))} className="text-xs text-rose-600 hover:underline">Remove</button></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Name <span className="text-rose-500">*</span></label><input type="text" value={item.activityName || ''} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], activityName: e.target.value }; return n; })} maxLength={80} placeholder="e.g. Chief Officer / Deck Team" className="premium-input w-full py-2 text-sm" /></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Activity Title <span className="text-rose-500">*</span></label><input type="text" value={item.activityTitle || item.title || ''} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], activityTitle: e.target.value, title: e.target.value }; return n; })} maxLength={100} placeholder="e.g. Anchor Watch, Fire Drill" className="premium-input w-full py-2 text-sm" /></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Activity Type <span className="text-rose-500">*</span></label><select value={item.activityType || 'Navigation'} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], activityType: e.target.value }; return n; })} className="premium-input w-full py-2 text-sm">{ACTIVITY_TYPE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Planned Start Time</label><input type="time" value={item.plannedStartTime || item.time || ''} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], plannedStartTime: e.target.value, time: e.target.value }; return n; })} className="premium-input w-full py-2 text-sm" /></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Planned End Time</label><input type="time" value={item.plannedEndTime || ''} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], plannedEndTime: e.target.value }; return n; })} className="premium-input w-full py-2 text-sm" /></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Responsible Officer</label><select value={item.responsibleOfficer || item.responsible || ''} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], responsibleOfficer: e.target.value, responsible: e.target.value }; return n; })} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{crewSigners.map(c => <option key={c._id} value={c.label}>{c.label}</option>)}</select></div>
                                                <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Crew Required (optional)</label><select multiple value={item.crewRequired || []} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], crewRequired: Array.from(e.target.selectedOptions, o => o.value) }; return n; })} className="premium-input w-full py-2 text-sm min-h-[72px]">{crewSigners.map(c => <option key={c._id} value={c.label}>{c.label}</option>)}</select><span className="text-[10px] text-slate-500">Hold Ctrl/Cmd to select multiple</span></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Priority <span className="text-rose-500">*</span></label><select value={item.priority || 'Routine'} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], priority: e.target.value, type: e.target.value === 'Critical' ? 'red' : e.target.value === 'Important' ? 'orange' : 'green' }; return n; })} className="premium-input w-full py-2 text-sm">{PRIORITY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                                <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Status</label><select value={item.status || 'Planned'} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], status: e.target.value }; return n; })} className="premium-input w-full py-2 text-sm">{ACTIVITY_STATUS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                                <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Activity Notes</label><textarea value={item.activityNotes || ''} onChange={(e) => setActivityPlanItems(prev => { const n = [...prev]; n[idx] = { ...n[idx], activityNotes: e.target.value }; return n; })} maxLength={300} className="premium-input w-full py-2 text-sm min-h-[60px]" /></div>
                                            </div>
                                        ))}
                                    </div>
                                    {activityPlanItems.length > 0 && (
                                        <div className="p-4 bg-emerald-50/50 border-t border-emerald-100 flex items-center gap-3">
                                            <CheckCircle className="h-5 w-5 text-emerald-600" />
                                            <span className="text-sm font-semibold text-emerald-800">Master Approval Required — Plan locks after approval</span>
                                            {activityPlanMasterApproved ? (
                                                <span className="ml-auto text-emerald-700 font-semibold text-sm">Approved</span>
                                            ) : (
                                                <button 
                                                    type="button" 
                                                    onClick={() => {
                                                        setActivityPlanMasterApproved(true);
                                                        toast.success('Activity plan approved (Section B). Saving log...');
                                                        setTimeout(() => handleSave({ preventDefault: () => {} }), 100);
                                                    }} 
                                                    className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                                                >
                                                    <CheckCircle className="h-4 w-4" /> Approve Plan
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200"><h3 className="text-sm font-bold text-slate-900">Section C — Safety & Standing Orders</h3></div>
                                    <div className="p-4 space-y-3">
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Navigation Warnings</label><textarea value={activityPlanSectionC.navigationWarnings} onChange={(e) => setActivityPlanSectionC(s => ({ ...s, navigationWarnings: e.target.value.slice(0, 500) }))} maxLength={500} placeholder="NAVTEX, ice reports, piracy advisories" className="premium-input w-full py-2 text-sm min-h-[70px]" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Standing Orders — Bridge</label><textarea value={activityPlanSectionC.standingOrdersBridge} onChange={(e) => setActivityPlanSectionC(s => ({ ...s, standingOrdersBridge: e.target.value.slice(0, 500) }))} maxLength={500} placeholder="When to call Master, minimum safe speed" className="premium-input w-full py-2 text-sm min-h-[70px]" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Special Instructions</label><textarea value={activityPlanSectionC.specialInstructions} onChange={(e) => setActivityPlanSectionC(s => ({ ...s, specialInstructions: e.target.value.slice(0, 500) }))} maxLength={500} className="premium-input w-full py-2 text-sm min-h-[70px]" /></div>
                                    </div>
                                    <div className="p-4 bg-emerald-50/50 border-t border-emerald-100 flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                                        <span className="text-sm font-semibold text-emerald-800">Master Approval Required — Plan locks after approval</span>
                                        {activityPlanMasterApproved ? (
                                            <span className="ml-auto text-emerald-700 font-semibold text-sm">Approved</span>
                                        ) : (
                                            <button 
                                                type="button" 
                                                onClick={() => {
                                                    setActivityPlanMasterApproved(true);
                                                    toast.success('Activity plan approved (Section C). Saving log...');
                                                    setTimeout(() => handleSave({ preventDefault: () => {} }), 100);
                                                }} 
                                                className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                                            >
                                                <CheckCircle className="h-4 w-4" /> Approve Plan
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab10' && (
                            <div className="md:col-span-2 space-y-4">
                                <p className="text-xs text-slate-600">Master / Captain fills each drill record. SOLAS requirement — drills recorded within 24 hours.</p>
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold text-slate-700">Drill Records — most recent first</span>
                                    <div className="flex items-center gap-2">
                                        <button type="button" onClick={() => toast.success('Export PDF started.')} className="text-xs font-semibold text-sky-600 hover:underline flex items-center gap-1"><Download className="h-3.5 w-3.5" /> Export PDF</button>
                                        <button type="button" onClick={() => setShowRecordDrillForm(!showRecordDrillForm)} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700"><Activity className="h-4 w-4" /> Record New Drill</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    <div className="bg-white border border-slate-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-slate-600 uppercase">Drills This Month</p>
                                        <p className="text-xl font-bold text-slate-900">{drillRecordsList.length}</p>
                                        <p className="text-xs text-slate-500">completed</p>
                                    </div>
                                    <div className="bg-white border border-slate-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-slate-600 uppercase">Due This Month</p>
                                        <p className="text-xl font-bold text-slate-900">2</p>
                                        <p className="text-xs text-slate-500">unscheduled</p>
                                    </div>
                                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-rose-700 uppercase">Overdue</p>
                                        <p className="text-xl font-bold text-rose-700">1</p>
                                        <p className="text-xs text-rose-600">lifesaving</p>
                                    </div>
                                    <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-center">
                                        <p className="text-[10px] font-bold text-sky-700 uppercase">Completion Score</p>
                                        <p className="text-xl font-bold text-sky-700">82%</p>
                                    </div>
                                </div>
                                {showRecordDrillForm && (
                                <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/30 overflow-hidden">
                                    <div className="px-4 py-3 bg-sky-100 border-b border-sky-200"><h3 className="text-sm font-bold text-slate-900">Record New Drill — SOLAS</h3></div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Date <span className="text-rose-500">*</span></label><input type="date" value={newDrillForm.drillDate} onChange={(e) => setNewDrillForm(f => ({ ...f, drillDate: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Type <span className="text-rose-500">*</span></label><select value={newDrillForm.drillType} onChange={(e) => setNewDrillForm(f => ({ ...f, drillType: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{DRILL_TYPE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Start Time</label><input type="time" value={newDrillForm.drillStartTime} onChange={(e) => setNewDrillForm(f => ({ ...f, drillStartTime: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill End Time</label><input type="time" value={newDrillForm.drillEndTime} onChange={(e) => setNewDrillForm(f => ({ ...f, drillEndTime: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Location / Station <span className="text-rose-500">*</span></label><input type="text" value={newDrillForm.drillLocation} onChange={(e) => setNewDrillForm(f => ({ ...f, drillLocation: e.target.value }))} placeholder="e.g. Boat Deck, Engine Room" maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Muster Station Used</label><input type="text" value={newDrillForm.musterStation} onChange={(e) => setNewDrillForm(f => ({ ...f, musterStation: e.target.value.slice(0, 50) }))} placeholder="e.g. Muster Station A" maxLength={50} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Duration (auto)</label><p className="premium-input w-full py-2 text-sm bg-slate-50 text-slate-600">{newDrillForm.drillStartTime && newDrillForm.drillEndTime ? (() => { const [sh, sm] = newDrillForm.drillStartTime.split(':').map(Number); const [eh, em] = newDrillForm.drillEndTime.split(':').map(Number); let m = (eh * 60 + em) - (sh * 60 + sm); if (m < 0) m += 24 * 60; return `${Math.floor(m / 60)}h ${m % 60} min`; })() : '—'}</p></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Total Crew Onboard <span className="text-rose-500">*</span></label><input type="number" value={newDrillForm.totalCrewOnboard} onChange={(e) => setNewDrillForm(f => ({ ...f, totalCrewOnboard: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Crew Participated <span className="text-rose-500">*</span></label><input type="number" value={newDrillForm.crewParticipated} onChange={(e) => setNewDrillForm(f => ({ ...f, crewParticipated: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Crew Excused</label><input type="number" value={newDrillForm.crewExcused} onChange={(e) => setNewDrillForm(f => ({ ...f, crewExcused: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Reason for Excused Crew</label><textarea value={newDrillForm.reasonExcused} onChange={(e) => setNewDrillForm(f => ({ ...f, reasonExcused: e.target.value.slice(0, 200) }))} maxLength={200} className="premium-input w-full py-2 text-sm min-h-[50px]" placeholder="Required if Crew Excused &gt; 0" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Equipment Condition</label><select value={newDrillForm.equipmentCondition} onChange={(e) => setNewDrillForm(f => ({ ...f, equipmentCondition: e.target.value }))} className="premium-input w-full py-2 text-sm">{EQUIPMENT_CONDITION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Outcome <span className="text-rose-500">*</span></label><select value={newDrillForm.drillOutcome} onChange={(e) => setNewDrillForm(f => ({ ...f, drillOutcome: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{DRILL_OUTCOME_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                        {newDrillForm.equipmentCondition && newDrillForm.equipmentCondition !== 'Satisfactory' && (<div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Deficiency Notes <span className="text-rose-500">*</span></label><textarea value={newDrillForm.deficiencyNotes} onChange={(e) => setNewDrillForm(f => ({ ...f, deficiencyNotes: e.target.value.slice(0, 300) }))} maxLength={300} className="premium-input w-full py-2 text-sm min-h-[60px]" placeholder="Describe the deficiency. Required if Equipment Condition is not Satisfactory." /></div>)}
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Drill Narrative <span className="text-rose-500">*</span> (min 50 chars)</label><textarea value={newDrillForm.drillNarrative} onChange={(e) => setNewDrillForm(f => ({ ...f, drillNarrative: e.target.value.slice(0, 1000) }))} minLength={50} maxLength={1000} className="premium-input w-full py-2 min-h-[80px]" placeholder="Description of drill, issues, actions taken." /></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Corrective Actions</label><textarea value={newDrillForm.correctiveActions} onChange={(e) => setNewDrillForm(f => ({ ...f, correctiveActions: e.target.value.slice(0, 500) }))} maxLength={500} className="premium-input w-full py-2 min-h-[60px]" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Signed Off By <span className="text-rose-500">*</span></label><select value={newDrillForm.signedOffBy} onChange={(e) => setNewDrillForm(f => ({ ...f, signedOffBy: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select Master / Officer</option>{crewSigners.map(c => <option key={c._id} value={c.label}>{c.label}</option>)}</select></div>
                                    </div>
                                    <div className="px-4 pb-4 flex gap-2">
                                        <button type="button" onClick={() => { setDrillRecordsList(prev => [{ drillType: newDrillForm.drillType, drillDate: newDrillForm.drillDate, startTime: newDrillForm.drillStartTime, endTime: newDrillForm.drillEndTime, location: newDrillForm.drillLocation, musterStation: newDrillForm.musterStation, totalCrew: newDrillForm.totalCrewOnboard, crewParticipated: newDrillForm.crewParticipated, crewExcused: newDrillForm.crewExcused, reasonExcused: newDrillForm.reasonExcused, equipmentCondition: newDrillForm.equipmentCondition, deficiencyNotes: newDrillForm.deficiencyNotes, outcome: newDrillForm.drillOutcome, narrative: newDrillForm.drillNarrative, correctiveActions: newDrillForm.correctiveActions, signedOffBy: newDrillForm.signedOffBy }, ...prev]); setNewDrillForm({ drillDate: '', drillStartTime: '', drillEndTime: '', drillType: '', drillLocation: '', musterStation: '', totalCrewOnboard: '', crewParticipated: '', crewExcused: '', reasonExcused: '', equipmentCondition: 'Satisfactory', deficiencyNotes: '', drillOutcome: '', drillNarrative: '', correctiveActions: '', signedOffBy: '' }); setShowRecordDrillForm(false); toast.success('Drill record saved. Record is permanent.'); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700">Submit Drill Record</button>
                                        <button type="button" onClick={() => setShowRecordDrillForm(false)} className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 text-slate-700 bg-white hover:bg-slate-50">Cancel</button>
                                    </div>
                                </div>
                                )}
                                <div className="rounded-xl border-2 border-rose-200 bg-rose-50 p-4 flex items-center justify-between flex-wrap gap-3">
                                    <div className="flex items-center gap-2">
                                        <AlertCircle className="h-5 w-5 text-rose-600" />
                                        <span className="text-sm font-semibold text-rose-800">Lifesaving/Lowering Drill — OVERDUE</span>
                                    </div>
                                    <button type="button" onClick={() => setShowRecordDrillForm(true)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700">Schedule Now</button>
                                </div>
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200"><h3 className="text-sm font-bold text-slate-900">Drill History — Sea Hercules</h3></div>
                                    <div className="divide-y divide-slate-100">
                                        {drillRecordsList.map((d, i) => (
                                            <div key={i} className="px-4 py-3 flex items-center justify-between flex-wrap gap-2">
                                                <div className="flex items-center gap-2">
                                                    <ShieldCheck className="h-4 w-4 text-slate-500" />
                                                    <span className="text-sm font-semibold text-slate-800">{d.drillType}</span>
                                                    <span className="text-xs text-slate-500">{d.drillDate} {d.startTime && `– ${d.startTime}`}{d.endTime ? ` to ${d.endTime}` : ''}</span>
                                                </div>
                                                <span className={`text-xs font-semibold ${(d.outcome || d.drillOutcome) === 'Satisfactory' ? 'text-emerald-600' : (d.outcome || d.drillOutcome) === 'Unsatisfactory' ? 'text-rose-600' : 'text-amber-600'}`}>{d.outcome || d.drillOutcome || '—'}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200"><h3 className="text-sm font-bold text-slate-900">Upcoming Drill Schedule (SOLAS)</h3></div>
                                    <div className="divide-y divide-slate-100">
                                        {[{ type: 'GMDSS / Radio Equipment Drill', due: '22 Mar 2026' }, { type: 'Fire & Boat Drill', due: '28 Mar 2026' }].map((d, i) => (
                                            <div key={i} className="px-4 py-3 flex items-center justify-between">
                                                <span className="text-sm font-semibold text-slate-800">{d.type}</span>
                                                <span className="text-xs text-slate-600">{d.due}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            )}
                            {activeLogTab === 'tab11' && (
                            <div className="md:col-span-2 space-y-4">
                                <div className="rounded-xl border-2 border-sky-200 bg-sky-50 p-4 flex items-center gap-3">
                                    <Clock className="h-5 w-5 text-sky-600" />
                                    <div>
                                        <p className="text-sm font-bold text-sky-900">Noon Report Due</p>
                                        <p className="text-xs text-sky-700">{selectedDate || new Date().toISOString().split('T')[0]} at 1200 UTC</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <label className="text-sm font-semibold text-slate-700">New Report:</label>
                                    <select value={positionReportType} onChange={(e) => setPositionReportType(e.target.value)} className="premium-input py-2 text-sm font-medium">
                                        {['Noon Report', 'Arrival Report', 'Departure Report'].map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                {positionReportType === 'Noon Report' && (
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-900">Noon Report — daily 1200 UTC</h3><span className="text-[10px] font-semibold text-slate-500">Report Type: Noon Report</span></div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Report Date <span className="text-rose-500">*</span></label><input type="date" value={noonReportForm.reportDate || selectedDate} onChange={(e) => setNoonReportForm(f => ({ ...f, reportDate: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Report Time (UTC)</label><input type="time" value={noonReportForm.reportTime || '12:00'} onChange={(e) => setNoonReportForm(f => ({ ...f, reportTime: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Position — Latitude °N/S <span className="text-rose-500">*</span></label><input type="text" value={noonReportForm.lat} onChange={(e) => setNoonReportForm(f => ({ ...f, lat: e.target.value }))} placeholder="e.g. 14°22.5'N" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Position — Longitude °E/W <span className="text-rose-500">*</span></label><input type="text" value={noonReportForm.lon} onChange={(e) => setNoonReportForm(f => ({ ...f, lon: e.target.value }))} placeholder="e.g. 072°15.3'E" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Course Over Ground °T</label><input type="text" value={noonReportForm.course} onChange={(e) => setNoonReportForm(f => ({ ...f, course: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Speed Over Ground knots</label><input type="text" value={noonReportForm.speed} onChange={(e) => setNoonReportForm(f => ({ ...f, speed: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Distance Last 24 Hours (NM)</label><input type="number" step={0.1} value={noonReportForm.distanceLast24h} onChange={(e) => setNoonReportForm(f => ({ ...f, distanceLast24h: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Distance to Go (NM)</label><input type="number" step={0.1} value={noonReportForm.distanceToGo} onChange={(e) => setNoonReportForm(f => ({ ...f, distanceToGo: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">ETA Next Port</label><input type="text" value={noonReportForm.etaNextPort} onChange={(e) => setNoonReportForm(f => ({ ...f, etaNextPort: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Next Port</label><input type="text" value={noonReportForm.nextPort} onChange={(e) => setNoonReportForm(f => ({ ...f, nextPort: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">HFO Consumed 24hr (MT)</label><input type="number" step={0.01} value={noonReportForm.hfoConsumed} onChange={(e) => setNoonReportForm(f => ({ ...f, hfoConsumed: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">MDO Consumed 24hr (MT)</label><input type="number" step={0.01} value={noonReportForm.mdoConsumed} onChange={(e) => setNoonReportForm(f => ({ ...f, mdoConsumed: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">HFO ROB (MT)</label><input type="number" step={0.01} value={noonReportForm.hfoRob ?? noonReportForm.fuelRob} onChange={(e) => setNoonReportForm(f => ({ ...f, hfoRob: e.target.value, fuelRob: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">MDO ROB (MT)</label><input type="number" step={0.01} value={noonReportForm.mdoRob} onChange={(e) => setNoonReportForm(f => ({ ...f, mdoRob: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Fresh Water ROB (Tonnes)</label><input type="number" step={0.1} value={noonReportForm.freshWaterRob} onChange={(e) => setNoonReportForm(f => ({ ...f, freshWaterRob: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Wind <span className="text-rose-500">*</span></label><input type="text" value={noonReportForm.wind} onChange={(e) => setNoonReportForm(f => ({ ...f, wind: e.target.value }))} placeholder="e.g. NE Force 4" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Sea State (0–9)</label><select value={noonReportForm.seaState} onChange={(e) => setNoonReportForm(f => ({ ...f, seaState: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{SEA_STATE_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Visibility</label><select value={noonReportForm.visibility} onChange={(e) => setNoonReportForm(f => ({ ...f, visibility: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{VISIBILITY_OPTIONS.map(v => <option key={v} value={v}>{v}</option>)}</select></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Barometric Pressure (hPa)</label><input type="number" step={0.1} value={noonReportForm.barometricPressure} onChange={(e) => setNoonReportForm(f => ({ ...f, barometricPressure: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Remarks (max 500 chars)</label><textarea value={noonReportForm.remarks} onChange={(e) => setNoonReportForm(f => ({ ...f, remarks: e.target.value.slice(0, 500) }))} maxLength={500} className="premium-input w-full py-2 min-h-[80px]" placeholder="Events, incidents, or notable information." /></div>
                                    </div>
                                    <div className="px-4 pb-4"><button type="button" onClick={() => { setRecentPositionReports(r => [{ type: 'Noon Report', date: selectedDate, status: 'Submitted', ...noonReportForm }, ...r]); toast.success('Noon report submitted.'); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700"><CheckCircle className="h-4 w-4" /> Submit Noon Report</button></div>
                                </div>
                                )}
                                {positionReportType === 'Arrival Report' && (
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-900">Arrival Report</h3><span className="text-[10px] font-semibold text-slate-500">Report Type: Arrival Report</span></div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Port / Anchorage Name <span className="text-rose-500">*</span></label><input type="text" value={arrivalReportForm.portName} onChange={(e) => setArrivalReportForm(f => ({ ...f, portName: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Arrival Date &amp; Time (Local) <span className="text-rose-500">*</span></label><input type="datetime-local" value={arrivalReportForm.arrivalDateTime} onChange={(e) => setArrivalReportForm(f => ({ ...f, arrivalDateTime: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Berth / Anchorage Number</label><input type="text" value={arrivalReportForm.berthAnchorage} onChange={(e) => setArrivalReportForm(f => ({ ...f, berthAnchorage: e.target.value.slice(0, 50) }))} maxLength={50} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Arrival Position — Lat °N/S <span className="text-rose-500">*</span></label><input type="text" value={arrivalReportForm.arrivalLat} onChange={(e) => setArrivalReportForm(f => ({ ...f, arrivalLat: e.target.value }))} placeholder="e.g. 14°22.5'N" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Arrival Position — Lon °E/W <span className="text-rose-500">*</span></label><input type="text" value={arrivalReportForm.arrivalLon} onChange={(e) => setArrivalReportForm(f => ({ ...f, arrivalLon: e.target.value }))} placeholder="e.g. 072°15.3'E" className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Last Port <span className="text-rose-500">*</span></label><input type="text" value={arrivalReportForm.lastPort} onChange={(e) => setArrivalReportForm(f => ({ ...f, lastPort: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Sea Passage Distance (NM) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={arrivalReportForm.seaPassageDistance} onChange={(e) => setArrivalReportForm(f => ({ ...f, seaPassageDistance: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Sea Passage Duration (hours) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={arrivalReportForm.seaPassageDuration} onChange={(e) => setArrivalReportForm(f => ({ ...f, seaPassageDuration: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Draught Forward on Arrival (m) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={arrivalReportForm.draughtFwd} onChange={(e) => setArrivalReportForm(f => ({ ...f, draughtFwd: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Draught Aft on Arrival (m) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={arrivalReportForm.draughtAft} onChange={(e) => setArrivalReportForm(f => ({ ...f, draughtAft: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Agent Name</label><input type="text" value={arrivalReportForm.agentName} onChange={(e) => setArrivalReportForm(f => ({ ...f, agentName: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Purpose of Call <span className="text-rose-500">*</span></label><select value={arrivalReportForm.purposeOfCall} onChange={(e) => setArrivalReportForm(f => ({ ...f, purposeOfCall: e.target.value }))} className="premium-input w-full py-2 text-sm"><option value="">Select</option>{PURPOSE_OF_CALL_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Remarks</label><textarea value={arrivalReportForm.remarks} onChange={(e) => setArrivalReportForm(f => ({ ...f, remarks: e.target.value.slice(0, 300) }))} maxLength={300} className="premium-input w-full py-2 text-sm min-h-[60px]" /></div>
                                    </div>
                                    <div className="px-4 pb-4"><button type="button" onClick={() => { setRecentPositionReports(r => [{ type: 'Arrival Report', date: arrivalReportForm.arrivalDateTime || selectedDate, status: 'Submitted', ...arrivalReportForm }, ...r]); setArrivalReportForm({ portName: '', arrivalDateTime: '', arrivalLat: '', arrivalLon: '', berthAnchorage: '', lastPort: '', seaPassageDistance: '', seaPassageDuration: '', draughtFwd: '', draughtAft: '', agentName: '', purposeOfCall: '', remarks: '' }); toast.success('Arrival report submitted.'); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700"><CheckCircle className="h-4 w-4" /> Submit Arrival Report</button></div>
                                </div>
                                )}
                                {positionReportType === 'Departure Report' && (
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-900">Departure Report</h3><span className="text-[10px] font-semibold text-slate-500">Report Type: Departure Report</span></div>
                                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Port Departed <span className="text-rose-500">*</span></label><input type="text" value={departureReportForm.portDeparted} onChange={(e) => setDepartureReportForm(f => ({ ...f, portDeparted: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Departure Date &amp; Time (Local) <span className="text-rose-500">*</span></label><input type="datetime-local" value={departureReportForm.departureDateTime} onChange={(e) => setDepartureReportForm(f => ({ ...f, departureDateTime: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Next Port of Call <span className="text-rose-500">*</span></label><input type="text" value={departureReportForm.nextPort} onChange={(e) => setDepartureReportForm(f => ({ ...f, nextPort: e.target.value }))} maxLength={100} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">ETA Next Port (UTC) <span className="text-rose-500">*</span></label><input type="datetime-local" value={departureReportForm.etaNextPort} onChange={(e) => setDepartureReportForm(f => ({ ...f, etaNextPort: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Draught Forward on Departure (m) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={departureReportForm.draughtFwd} onChange={(e) => setDepartureReportForm(f => ({ ...f, draughtFwd: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Draught Aft on Departure (m) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={departureReportForm.draughtAft} onChange={(e) => setDepartureReportForm(f => ({ ...f, draughtAft: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">HFO ROB at Departure (MT) <span className="text-rose-500">*</span></label><input type="number" step={0.01} value={departureReportForm.hfoRob} onChange={(e) => setDepartureReportForm(f => ({ ...f, hfoRob: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">MDO ROB at Departure (MT) <span className="text-rose-500">*</span></label><input type="number" step={0.01} value={departureReportForm.mdoRob} onChange={(e) => setDepartureReportForm(f => ({ ...f, mdoRob: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Fresh Water ROB at Departure (T) <span className="text-rose-500">*</span></label><input type="number" step={0.1} value={departureReportForm.freshWaterRob} onChange={(e) => setDepartureReportForm(f => ({ ...f, freshWaterRob: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Crew Onboard at Departure <span className="text-rose-500">*</span></label><input type="number" value={departureReportForm.crewOnboard} onChange={(e) => setDepartureReportForm(f => ({ ...f, crewOnboard: e.target.value }))} className="premium-input w-full py-2 text-sm" /></div>
                                        <div className="md:col-span-2"><label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Cargo Details</label><textarea value={departureReportForm.cargoDetails} onChange={(e) => setDepartureReportForm(f => ({ ...f, cargoDetails: e.target.value.slice(0, 300) }))} maxLength={300} className="premium-input w-full py-2 text-sm min-h-[60px]" /></div>
                                    </div>
                                    <div className="px-4 pb-4"><button type="button" onClick={() => { setRecentPositionReports(r => [{ type: 'Departure Report', date: departureReportForm.departureDateTime || selectedDate, status: 'Submitted', ...departureReportForm }, ...r]); setDepartureReportForm({ portDeparted: '', departureDateTime: '', nextPort: '', etaNextPort: '', draughtFwd: '', draughtAft: '', hfoRob: '', mdoRob: '', freshWaterRob: '', crewOnboard: '', cargoDetails: '', servicesReceived: [] }); toast.success('Departure report submitted.'); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700"><CheckCircle className="h-4 w-4" /> Submit Departure Report</button></div>
                                </div>
                                )}
                                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200"><h3 className="text-sm font-bold text-slate-900">Recent Reports</h3></div>
                                    <div className="divide-y divide-slate-100">
                                        {recentPositionReports.map((r, i) => (
                                            <div key={i} className="px-4 py-3 flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-slate-500" />
                                                    <span className="text-sm font-semibold text-slate-800">{r.type}</span>
                                                    <span className="text-xs text-slate-500">— {r.date}</span>
                                                </div>
                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600"><CheckCircle className="h-3.5 w-3.5" /> {r.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            )}
                        </div>
                        {!['tab8', 'tab9', 'tab10', 'tab11'].includes(activeLogTab) && (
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
                                        disabled={isFormBlocked}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-50"
                                    >
                                        Previous
                                    </button>
                                )}
                                {!isLastEngineTab ? (
                                    <button
                                        type="button"
                                        onClick={async (e) => {
                                            await handleSave(e);
                                            if (activeLogTab === 'tab1') {
                                                if (activeME === 'ME1') {
                                                    setIsMELoading(true);
                                                    setActiveME('ME2');
                                                    setTimeout(() => setIsMELoading(false), 400);
                                                } else if (activeME === 'ME2') {
                                                    setIsMELoading(true);
                                                    setActiveME('ME3');
                                                    setTimeout(() => setIsMELoading(false), 400);
                                                } else if (activeME === 'ME3') {
                                                    setIsMELoading(true);
                                                    setActiveME('ME4');
                                                    setTimeout(() => setIsMELoading(false), 400);
                                                } else {
                                                    goToNextTab();
                                                }
                                            } else {
                                                goToNextTab();
                                            }
                                        }}
                                        disabled={isFormBlocked || loading}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg disabled:opacity-50"
                                    >
                                        <Save className="h-4 w-4" /> Save
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={isFormBlocked}
                                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${isFormBlocked ? 'bg-slate-100 text-slate-600 border border-slate-200' : 'bg-sky-600 text-white hover:bg-sky-700 shadow-lg'}`}
                                    >
                                        {isFormBlocked ? <CheckCircle className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                                        {isLocked ? 'Log Locked' : (isSequenceLocked ? `Complete ${nextAllowedDate} First` : (existingLog ? 'Save Changes' : 'Save Daily Log'))}
                                    </button>
                                )}
                            </div>
                        </div>
                        )}
                    </form>
                </div>
            </div>

            <div className="space-y-6">
                {userType === 'vessel' && ['tab8', 'tab9', 'tab10', 'tab11'].includes(activeLogTab) ? (
                <>
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                            <h3 className="text-sm font-bold text-slate-900">Current Position</h3>
                        </div>
                        <div className="p-4">
                            {currentPositionMapUrl ? (
                                <div className="w-full h-44 rounded-xl border border-slate-200 overflow-hidden mb-3 bg-slate-100">
                                    <iframe
                                        title="Current vessel position map"
                                        src={currentPositionMapUrl}
                                        className="w-full h-full"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            ) : (
                                <div className="w-full h-24 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3">
                                    <MapPin className="h-8 w-8 text-sky-500" />
                                </div>
                            )}
                            <p className="text-sm font-semibold text-slate-800">
                                {resolvedPositionDisplay}
                            </p>
                            {liveGeoPosition?.position && (
                                <p className="text-[10px] font-semibold text-emerald-600 mt-1">Live GPS</p>
                            )}
                            <div className="flex gap-3 mt-2">
                                <span className="text-xs font-semibold text-slate-600">{liveCogDisplay}</span>
                                <span className="text-xs font-semibold text-slate-600">{liveSogDisplay}</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                            <h3 className="text-sm font-bold text-slate-900">Today&apos;s Progress</h3>
                        </div>
                                    <div className="p-4 space-y-3">
                            <div>
                                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1"><span>Voyage Log Watches</span><span>{userType === 'vessel' && voyageWatchEntries ? voyageWatchEntries.filter(e => e.signedOff).length : 0}/6</span></div>
                                <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full rounded-full bg-sky-500" style={{ width: `${userType === 'vessel' && voyageWatchEntries?.length ? (voyageWatchEntries.filter(e => e.signedOff).length / 6) * 100 : 0}%` }} /></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1"><span>Activity Plan</span><span className={activityPlanMasterApproved ? 'text-emerald-600' : 'text-amber-600'}>{activityPlanMasterApproved ? 'Approved' : 'Draft'}</span></div>
                                <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full rounded-full bg-amber-500" style={{ width: activityPlanMasterApproved ? '100%' : '25%' }} /></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1"><span>Noon Report</span><span className="text-slate-500">{recentPositionReports.some(r => r.type === 'Noon Report' && r.date === selectedDate) ? 'Submitted' : 'Pending'}</span></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1"><span>Drill Compliance</span><span>{drillRecordsList.length ? Math.min(100, Math.round((drillRecordsList.length / 6) * 100)) : 0}%</span></div>
                                <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${drillRecordsList.length ? Math.min(100, (drillRecordsList.length / 6) * 100) : 0}%` }} /></div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-amber-500" />
                            <h3 className="text-sm font-bold text-slate-900">Alerts</h3>
                        </div>
                        <div className="p-4 max-h-48 overflow-y-auto custom-scrollbar">
                            <div className="space-y-2">
                                {deckAlerts.length ? deckAlerts.map((a, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs">
                                        <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${a.severity === 'critical' ? 'bg-rose-500' : a.severity === 'warning' ? 'bg-amber-500' : 'bg-sky-500'}`} />
                                        <span className="text-slate-700">{a.message}</span>
                                    </div>
                                )) : <p className="text-xs text-slate-500">No alerts</p>}
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                            <h3 className="text-sm font-bold text-slate-900">Voyage Summary</h3>
                        </div>
                        <div className="p-4 space-y-2 text-sm">
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">Status:</span> {summaryStatus}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">Officer:</span> {summaryOfficerName}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">From:</span> {summaryFrom}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">To:</span> {summaryTo}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">ETA:</span> {summaryEta}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">ETD:</span> {summaryEtd}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">Current Position:</span> {summaryCurrentPosition}</p>
                            <p className="text-slate-600"><span className="font-semibold text-slate-800">Distance to Go:</span> {summaryDistanceToGo !== '—' ? `${summaryDistanceToGo} NM` : '—'}</p>
                        </div>
                    </div>
                </>
                ) : (
                <>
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
                    <div className="p-5 max-h-[360px] overflow-y-auto custom-scrollbar">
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
            </>
                )}

                <div className="bg-sky-600 rounded-3xl shadow-[0_15px_35px_rgba(14,165,233,0.2)] border border-sky-500/20 p-5 text-white m-0.5">
                    <h4 className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2 mb-4">
                        <Activity size={18} />
                        LOG SUMMARY
                        <span className="ml-auto text-[10px] font-semibold uppercase bg-white/20 px-2 py-0.5 rounded-full">Live UTC {utcNowLabel}</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <p className="text-[10px] font-semibold uppercase opacity-80">Current Shift (UTC)</p>
                            <p className="text-xs font-bold">
                                {currentUtcWatchSlot?.start} - {currentUtcWatchSlot?.end} {currentUtcWatchSlot?.label || ''}
                            </p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-[10px] font-semibold uppercase opacity-80">Duty Officer (Current)</p>
                            <p className="text-xs font-bold truncate">
                                {currentDutyOfficer}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase opacity-80">Current Watch Status</p>
                            <p className="text-xs font-bold">{currentWatchStateLabel}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase opacity-80">Watches Completed</p>
                            <p className="text-xs font-bold">{completedWatches}/6</p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-[10px] font-semibold uppercase opacity-80">Next Shift Officer</p>
                            <p className="text-xs font-bold truncate">
                                {nextUtcWatchSlot?.start} - {nextUtcWatchSlot?.end}: {nextDutyOfficer}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase opacity-80">Entered By</p>
                            <p className="text-xs font-bold truncate">
                                {existingLog?.enteredBy ? (typeof existingLog.enteredBy === 'object' ? `${existingLog.enteredBy.rank || ''} ${existingLog.enteredBy.lastName || ''}`.trim() : existingLog.enteredBy) : 'N/A'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase opacity-80">Status</p>
                            <p className="text-xs font-bold">{existingLog ? 'Submitted' : 'Pending'}</p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-[10px] font-semibold uppercase opacity-80">Vessel</p>
                            <p className="text-xs font-bold truncate">{user?.vessel?.name || 'Vessel'}</p>
                        </div>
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

        </div>
    );

    if (userType === 'vessel') {
        return (
            <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
                <div className="space-y-8">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-8 px-6 py-5">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2.5 bg-sky-100 rounded-xl">
                                        <Activity className="h-7 w-7 text-sky-600" />
                                    </div>
                                    <h1 className="text-slate-900 font-bold text-xl">ENGINE & DECK LOGS</h1>
                                </div>
                                <p className="text-slate-600 font-medium text-sm">Daily performance tracking</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={handleNewEntry}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors shadow-sm"
                                >
                                    <FileText className="h-4 w-4" /> New Entry
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDownloadReport}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                                >
                                    <Download className="h-4 w-4" /> Export Logs
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowViewLogsModal(true)}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-sky-300 text-sky-700 bg-sky-50 text-sm font-semibold hover:bg-sky-100 transition-colors"
                                >
                                    <List className="h-4 w-4" /> View Logs
                                </button>
                                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                                    <Calendar className="h-4 w-4 text-sky-600" />
                                    <input
                                        type="date"
                                        value={selectedDate}
                                        onChange={(e) => handleDateChange(e.target.value)}
                                        className="bg-transparent text-slate-800 text-sm font-medium border-none focus:ring-0 outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    {loading ? <div className="py-12 flex justify-center"><Loading /></div> : mainContent}
                    {viewLogId && (() => {
                        const viewLog = viewLogDetail || savedLogsList.find(l => l._id === viewLogId);
                        if (!viewLog) return (
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setViewLogId(null)}>
                                <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md" onClick={e => e.stopPropagation()}>
                                    <Loading /> <p className="text-sm text-slate-600 mt-2">Loading log…</p>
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
                        return (
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setViewLogId(null)}>
                                <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                                    <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
                                        <div className="flex items-center gap-4">
                                            <h3 className="text-lg font-bold text-slate-900">View Log — {viewLog.logDate ? new Date(viewLog.logDate).toLocaleDateString() : '—'}</h3>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowSavedHistoryModal(true);
                                                    setViewLogId(null);
                                                }}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 text-slate-700 bg-white hover:bg-slate-50"
                                            >
                                                <List className="h-3.5 w-3.5" /> Day-wise History
                                            </button>
                                            {userType === 'vessel' && !!viewLog?._id && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (!viewLog?._id) return;
                                                        openRequestEditModal(viewLog._id);
                                                        setViewLogId(null);
                                                    }}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-amber-300 text-amber-700 bg-amber-50 hover:bg-amber-100"
                                                >
                                                    <Send className="h-3.5 w-3.5" /> Request to Edit
                                                </button>
                                            )}
                                        </div>
                                        <button type="button" onClick={() => setViewLogId(null)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600">×</button>
                                    </div>
                                    <div className="p-6 overflow-y-auto flex-1 text-sm space-y-6">
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Tabs 1–7 (Engine)</h4>
                                            <p><span className="font-semibold text-slate-700">Running Hrs:</span> {viewLog.runningHours ?? '—'} | <span className="font-semibold text-slate-700">Oil (Bar):</span> {viewLog.oilPressure ?? '—'} | <span className="font-semibold text-slate-700">Exhaust (°C):</span> {viewLog.exhaustTemp ?? '—'}</p>
                                            <p><span className="font-semibold text-slate-700">Fuel Total (MT):</span> {viewLog.fuelConsumption ?? '—'} | <span className="font-semibold text-slate-700">RPM:</span> {viewLog.rpm ?? viewLog.engineRpm ?? '—'}</p>
                                            <p><span className="font-semibold text-slate-700">Notes:</span> {(viewLog.notes || viewLog.remarks || '—').toString().slice(0, 300)}{(viewLog.notes || viewLog.remarks || '').length > 300 ? '…' : ''}</p>
                                        </div>
                                        {watches.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Tab 8 — Voyage Log ({watches.filter(w => w.signedOff).length}/6 watches)</h4>
                                                <div className="space-y-2 rounded-xl border border-slate-200 p-3 bg-slate-50/50">
                                                    {watches.map((w, i) => (
                                                        <div key={i} className="text-xs border-b border-slate-100 pb-2 last:border-0">
                                                            <span className="font-semibold">{VOYAGE_WATCH_SLOTS[i]?.start}–{VOYAGE_WATCH_SLOTS[i]?.end}</span> OOW: {w.oowName ? `${w.oowName}${w.oowRank ? ` (${w.oowRank})` : ''}` : (w.oow || '—')} | Pos: {w.positionLat || '—'} {w.positionLon || '—'} | COG: {w.cog || '—'}° SOG: {w.sog || '—'} kt | {w.signedOff ? 'Signed off' : 'Pending'}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {(t9.activityPlanStatus || activities.length > 0) && (
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Tab 9 — Activity Plan</h4>
                                                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-2">
                                                    {t9.activityPlanStatus && <p>Name: {t9.activityPlanStatus.name || '—'} | Status: {t9.activityPlanStatus.vesselStatus || '—'} | Next port: {t9.activityPlanStatus.nextPort || '—'} | ETA: {t9.activityPlanStatus.etaNextPort || t9.activityPlanStatus.eta || '—'} | ETD: {t9.activityPlanStatus.etdNextPort || '—'}</p>}
                                                    {t9.activityPlanSectionC && (t9.activityPlanSectionC.navigationWarnings || t9.activityPlanSectionC.standingOrdersBridge || t9.activityPlanSectionC.specialInstructions) && <p className="text-xs">Section C: {[t9.activityPlanSectionC.navigationWarnings, t9.activityPlanSectionC.standingOrdersBridge, t9.activityPlanSectionC.specialInstructions].filter(Boolean).join(' | ').slice(0, 200)}…</p>}
                                                    {activities.length > 0 && <p>Activities: {activities.map(a => `${a.activityName || '—'}: ${a.activityTitle || a.title || '—'}`).join(', ') || '—'}</p>}
                                                    <p>Master approved: {t9.activityPlanMasterApproved ? 'Yes' : 'No'}</p>
                                                </div>
                                            </div>
                                        )}
                                        {drills.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Tab 10 — Drill Records</h4>
                                                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-1">
                                                    {drills.slice(0, 10).map((d, i) => (
                                                        <p key={i} className="text-xs">{d.drillType || '—'} | {d.drillDate || '—'} | Outcome: {d.outcome || d.drillOutcome || '—'}</p>
                                                    ))}
                                                    {drills.length > 10 && <p className="text-xs text-slate-500">+{drills.length - 10} more</p>}
                                                </div>
                                            </div>
                                        )}
                                        {(t11.noonReportForm || reports.length > 0) && (
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Tab 11 — Position Reports</h4>
                                                <div className="rounded-xl border border-slate-200 p-3 bg-slate-50/50 space-y-2">
                                                    {t11.noonReportForm && (t11.noonReportForm.lat || t11.noonReportForm.lon) && <p>Noon: {t11.noonReportForm.lat || '—'} {t11.noonReportForm.lon || '—'} | Course: {t11.noonReportForm.course || '—'}° Speed: {t11.noonReportForm.speed || '—'} kt</p>}
                                                    {reports.length > 0 && <p>Reports: {reports.map(r => `${r.type || 'Report'} (${r.date || '—'})`).join(', ')}</p>}
                                                </div>
                                            </div>
                                        )}
                                        {viewLog.editRequested && (
                                            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
                                                <p className="text-amber-700 font-semibold">Edit requested — client can edit from Maintenance: Downtime</p>
                                                {viewLog.editRequestNote && (
                                                    <p className="text-amber-800 text-xs mt-1"><span className="font-semibold">Request note:</span> {viewLog.editRequestNote}</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <div className="px-6 py-3 border-t border-slate-200 flex-shrink-0">
                                        <button type="button" onClick={() => setViewLogId(null)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-200 text-slate-800 hover:bg-slate-300">Close</button>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}
                    {showRequestModal && (
                        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
                            <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-300">
                                <div className="p-8 pb-0 text-center">
                                    <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-xl shadow-amber-500/10">
                                        <Send className="h-10 w-10 text-amber-500" />
                                    </div>
                                    <h2 className="text-2xl font-black text-slate-900 mb-2">Request to Edit</h2>
                                    <p className="text-sm text-slate-500 font-medium">Write what needs to be corrected. Client approves first, then admin gives final approval.</p>
                                </div>
                                <div className="p-8">
                                    <div className="info-input-group !mb-0">
                                        <label className="!text-xs">Edit Request Note *</label>
                                        <textarea
                                            value={requestNote}
                                            onChange={(e) => setRequestNote(e.target.value)}
                                            className="premium-input !min-h-[120px] resize-none"
                                            placeholder="Example: Tab 3 fuel values and Tab 8 watch entry need correction."
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="p-8 pt-0 flex gap-4">
                                    <button
                                        type="button"
                                        onClick={closeRequestEditModal}
                                        className="flex-1 py-3.5 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleRequestEdit}
                                        disabled={!requestNote.trim()}
                                        className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-amber-500/20 active:scale-95 disabled:opacity-50"
                                    >
                                        Send for Approval
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                    {showViewLogsModal && (
                        <ViewLogsModal 
                            onClose={() => setShowViewLogsModal(false)}
                            savedLogsList={savedLogsList}
                            initialDate={selectedDate}
                            userType={userType}
                            onRequestEdit={(logId) => {
                                if (!logId) return;
                                setShowViewLogsModal(false);
                                openRequestEditModal(logId);
                            }}
                        />
                    )}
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
                        <Button 
                            variant="primary" 
                            onClick={handleNewEntry} 
                            disabled={!!existingLog || loading}
                            className={`bg-sky-600 text-white hover:bg-sky-700 ${!!existingLog ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {!!existingLog ? 'Already Filled' : 'New Entry'}
                        </Button>
                        <Button 
                            variant="outline" 
                            icon={LayoutDashboard} 
                            onClick={() => setShowViewLogsModal(true)}
                            className="text-slate-700 border-slate-200 hover:bg-slate-50"
                        >
                            View Logs
                        </Button>
                        <Button variant="outline" icon={Download} onClick={handleDownloadReport}>Export Logs</Button>
                        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 px-4">
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <input type="date" value={selectedDate} onChange={(e) => handleDateChange(e.target.value)} className="border-none focus:ring-0 text-sm font-black text-gray-700 outline-none uppercase italic" />
                        </div>
                    </div>
                </div>
                {loading ? <div className="py-12 flex justify-center"><Loading /></div> : mainContent}
            </div>
        </MaintenanceLayout>
    );
};

export default EngineLogs;
