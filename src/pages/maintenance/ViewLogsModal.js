import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { Calendar, List, Send } from 'lucide-react';

const VOYAGE_WATCH_SLOTS = [
    { start: '00:00', end: '04:00', label: 'Third Officer Watch' },
    { start: '04:00', end: '08:00', label: 'Second Officer Watch' },
    { start: '08:00', end: '12:00', label: 'Chief Officer Watch' },
    { start: '12:00', end: '16:00', label: 'Third Officer Watch' },
    { start: '16:00', end: '20:00', label: 'Second Officer Watch' },
    { start: '20:00', end: '00:00', label: 'Chief Officer Watch' }
];

export const LOG_TABS = [
    { id: 'tab1', label: '1 Engine Operations' },
    { id: 'tab2', label: '2 Generators & Boiler' },
    { id: 'tab3', label: '3 Fuel Oil' },
    { id: 'tab4', label: '4 Lube Oil' },
    { id: 'tab5', label: '5 Fresh Water & Boiler' },
    { id: 'tab6', label: '6 Waste & Environmental' },
    { id: 'tab7', label: '7 Remarks & Sign-off' },
    { id: 'tab8', label: 'Voyage Log' },
    { id: 'tab9', label: 'Activity Plan' },
    { id: 'tab10', label: 'Drill Records' },
    { id: 'tab11', label: 'Position Reports' }
];

const toDateOnly = (value) => {
    if (!value) return '';
    if (typeof value === 'string' && value.includes('T')) return value.split('T')[0];
    if (typeof value === 'string') return value;
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString().split('T')[0];
};

const ViewLogsModal = ({ onClose, savedLogsList, initialDate, userType, onRequestEdit }) => {
    const [viewLogsDate, setViewLogsDate] = useState(initialDate || new Date().toISOString().split('T')[0]);
    const [viewLogsTab, setViewLogsTab] = useState('tab1');
    const [activeME, setActiveME] = useState('ME1');

    const log = savedLogsList.find((l) => toDateOnly(l.logDate) === viewLogsDate);

    const renderTabContent = () => {
        if (!log) {
            return (
                <div className="flex flex-col items-center justify-center p-12 text-center h-full">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                        <Calendar className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">No Log Found</h3>
                    <p className="text-slate-500 mt-2">No data is available for the selected date: {viewLogsDate}</p>
                </div>
            );
        }

        switch(viewLogsTab) {
            case 'tab1':
                const enginesObj = log.tab1MainEngine?.engines || {
                    ME1: {
                        runningHours: log.runningHours,
                        meTotalRunningHours: log.meTotalRunningHours,
                        oilPressure: log.oilPressure,
                        exhaustTemp: log.exhaustTemp,
                        coolingWaterTemp: log.coolingWaterTemp,
                        engineRpm: log.engineRpm || log.rpm,
                        turbochargerRpm: log.turbochargerRpm,
                        scavengeAirPressure: log.scavengeAirPressure
                    }
                };
                const meData = enginesObj[activeME] || {};

                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">
                            {`Tab 1 - ${activeME === 'ME1' ? 'Main Engine 1' : activeME === 'ME2' ? 'Main Engine 2' : activeME === 'ME3' ? 'Main Engine 3' : 'Main Engine 4'} Operations`}
                        </h3>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <DataCard label="Running Hrs" value={meData.runningHours} />
                            <DataCard label="Total Running Hrs" value={meData.meTotalRunningHours} />
                            <DataCard label="Oil Pressure (Bar)" value={meData.oilPressure} />
                            <DataCard label="Exhaust Temp (°C)" value={meData.exhaustTemp} />
                            <DataCard label="Cooling Water Temp (°C)" value={meData.coolingWaterTemp} />
                            <DataCard label="Engine RPM" value={meData.engineRpm || meData.rpm} />
                            <DataCard label="Turbocharger RPM" value={meData.turbochargerRpm} />
                            <DataCard label="Scavenge Air Press. (Bar)" value={meData.scavengeAirPressure} />
                        </div>
                    </div>
                );
            case 'tab2':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Generators & Boiler</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Section title="Generator 1">
                                <DataCard label="Running Hrs Today" value={log.tab2?.generator1?.runningHoursToday} />
                                <DataCard label="Total Running Hrs" value={log.tab2?.generator1?.totalRunningHours} />
                            </Section>
                            <Section title="Generator 2">
                                <DataCard label="Running Hrs Today" value={log.tab2?.generator2?.runningHoursToday} />
                                <DataCard label="Total Running Hrs" value={log.tab2?.generator2?.totalRunningHours} />
                            </Section>
                            <Section title="Generator 3">
                                <DataCard label="Running Hrs Today" value={log.tab2?.generator3?.runningHoursToday} />
                                <DataCard label="Total Running Hrs" value={log.tab2?.generator3?.totalRunningHours} />
                            </Section>
                            <Section title="Boiler">
                                <DataCard label="Running Hrs Today" value={log.tab2?.boiler?.runningHoursToday} />
                                <DataCard label="Steam Pressure" value={log.tab2?.boiler?.steamPressure} />
                                <DataCard label="Feed Water Temp" value={log.tab2?.boiler?.feedWaterTemperature} />
                            </Section>
                        </div>
                    </div>
                );
            case 'tab3':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Fuel Oil</h3>
                        <div className="flex flex-col gap-6">
                            <TripletTable title="HFO" data={log.tab3FuelOil?.hfo} />
                            <TripletTable title="MDO" data={log.tab3FuelOil?.mdo} />
                            {log.tab3FuelOil?.vlsfoEnabled && <TripletTable title="VLSFO" data={log.tab3FuelOil?.vlsfo} />}
                        </div>
                    </div>
                );
            case 'tab4':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Lube Oil</h3>
                        <div className="flex flex-col gap-6">
                            <TripletTable title="ME Sump" data={log.tab4LubeOil?.meSump} added />
                            <TripletTable title="Generator Lube Oil" data={log.tab4LubeOil?.generatorLubeOil} added />
                            {log.tab4LubeOil?.cylinderOilEnabled && <TripletTable title="Cylinder Oil" data={log.tab4LubeOil?.cylinderOil} />}
                        </div>
                    </div>
                );
            case 'tab5':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Fresh Water & Boiler</h3>
                        <div className="flex flex-col gap-6">
                            <TripletTable title="Domestic" data={log.tab5FreshWater?.domestic} produced />
                            <TripletTable title="Technical" data={log.tab5FreshWater?.technical} />
                            <TripletTable title="Boiler Feed" data={log.tab5FreshWater?.boilerFeed} />
                        </div>
                    </div>
                );
            case 'tab6':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Waste & Environmental</h3>
                        <div className="flex flex-col gap-6">
                            <Section title="Sludge">
                                <div className="grid grid-cols-4 gap-4">
                                    <DataCard label="Opening" value={log.tab6Waste?.sludge?.opening} />
                                    <DataCard label="Generated" value={log.tab6Waste?.sludge?.generated} />
                                    <DataCard label="Discharged" value={log.tab6Waste?.sludge?.discharged} />
                                    <DataCard label="Closing" value={log.tab6Waste?.sludge?.closing} />
                                </div>
                            </Section>
                            <Section title="Bilge">
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                    <DataCard label="Opening" value={log.tab6Waste?.bilge?.opening} />
                                    <DataCard label="Accumulated" value={log.tab6Waste?.bilge?.accumulated} />
                                    <DataCard label="Discharged" value={log.tab6Waste?.bilge?.discharged} />
                                    <DataCard label="Closing" value={log.tab6Waste?.bilge?.closing} />
                                    <DataCard label="OWS Used Today" value={log.tab6Waste?.bilge?.owsUsedToday ? 'Yes' : 'No'} />
                                </div>
                            </Section>
                        </div>
                    </div>
                );
            case 'tab7':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Remarks & Sign-off</h3>
                        <div className="grid grid-cols-1 gap-4">
                            <Section title="General Remarks">
                                <p className="text-slate-700 whitespace-pre-line bg-white p-4 rounded-xl border border-slate-200">{log.tab7Remarks?.generalRemarks || log.notes || 'No remarks.'}</p>
                            </Section>
                            <Section title="Weather & Sea State">
                                <p className="text-slate-700 bg-white p-4 rounded-xl border border-slate-200">{log.tab7Remarks?.weatherSeaState || '—'}</p>
                            </Section>
                            <div className="grid grid-cols-2 gap-4">
                                <DataCard label="In Port Today" value={log.tab7Remarks?.inPortToday ? 'Yes' : 'No'} />
                                <DataCard label="Port Name" value={log.tab7Remarks?.portName || '—'} />
                                <DataCard label="Countersigned By" value={log.tab7Remarks?.countersignedBy || '—'} />
                            </div>
                        </div>
                    </div>
                );
            case 'tab8':
                const watches = Array.isArray(log.tab8VoyageLog?.watchEntries) ? log.tab8VoyageLog.watchEntries : [];
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Voyage Log</h3>
                        {watches.length === 0 ? <p className="text-slate-500">No watch entries logged.</p> : (
                            <div className="space-y-4">
                                {watches.map((w, i) => (
                                    <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
                                            <span className="font-bold text-slate-700">{VOYAGE_WATCH_SLOTS[i]?.start} – {VOYAGE_WATCH_SLOTS[i]?.end}</span>
                                            <span className={`px-2 py-1 text-xs font-bold rounded ${w.signedOff ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{w.signedOff ? 'Signed off' : 'Pending'}</span>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                                            <DataCard label="OOW" value={w.oowName ? `${w.oowName}${w.oowRank ? ` (${w.oowRank})` : ''}` : (w.oow || '—')} />
                                            <DataCard label="Position" value={`${w.positionLat || '—'} ${w.positionLon || '—'}`} />
                                            <DataCard label="COG / SOG" value={`${w.cog || '—'}° / ${w.sog || '—'} kt`} />
                                            <DataCard label="Engine" value={w.engineStatus || '—'} />
                                            <DataCard label="Wind" value={w.windDirection ? `${w.windDirection} F${w.windForce || ''}` : '—'} />
                                            <DataCard label="Sea/Swell" value={`Sea: ${w.seaState || '—'} / Swell: ${w.swellDirection || '—'} ${w.swellHeight || ''}`} />
                                            <DataCard label="Remarks" value={w.watchRemarks || '—'} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case 'tab9':
                const t9 = log.tab9ActivityPlan || {};
                const activities = Array.isArray(t9.activityPlanItems) ? t9.activityPlanItems : [];
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Activity Plan</h3>
                        <Section title="Status">
                            <div className="grid grid-cols-3 gap-4">
                                <DataCard label="Vessel Status" value={t9.activityPlanStatus?.vesselStatus} />
                                <DataCard label="Next Port" value={t9.activityPlanStatus?.nextPort} />
                                <DataCard label="ETA" value={t9.activityPlanStatus?.etaNextPort || t9.activityPlanStatus?.eta} />
                            </div>
                        </Section>
                        <Section title="Activities">
                            {activities.length === 0 ? <p className="text-slate-500 text-sm">No activities planned.</p> : (
                                <div className="space-y-2">
                                    {activities.map((a, j) => (
                                        <div key={j} className="text-sm p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                                            <div className="font-semibold text-slate-800 mb-1">{a.activityTitle || a.title || 'Untitled Activity'}</div>
                                            <div className="flex gap-4 text-slate-500 text-xs font-medium uppercase">
                                                <span>{a.type || '—'}</span>
                                                <span>•</span>
                                                <span className={a.status === 'Completed' ? 'text-emerald-600' : 'text-slate-500'}>{a.status || '—'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Section>
                        <Section title="Section C (Orders)">
                            <p className="text-sm text-slate-700 whitespace-pre-line bg-white p-4 rounded-xl border border-slate-200">
                                {[t9.activityPlanSectionC?.navigationWarnings, t9.activityPlanSectionC?.standingOrdersBridge, t9.activityPlanSectionC?.specialInstructions].filter(Boolean).join('\n\n') || 'No section C remarks.'}
                            </p>
                        </Section>
                    </div>
                );
            case 'tab10':
                const drills = Array.isArray(log.tab10DrillRecords?.drillRecordsList) ? log.tab10DrillRecords.drillRecordsList : [];
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Drill Records</h3>
                        {drills.length === 0 ? <p className="text-slate-500">No drills recorded.</p> : (
                            <div className="space-y-4">
                                {drills.map((d, i) => (
                                    <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 text-sm shadow-sm relative overflow-hidden">
                                        <div className={`absolute top-0 left-0 w-1 rounded-r-md bottom-0 ${d.outcome === 'Satisfactory' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                        <div className="font-bold text-slate-800 mb-3 text-base flex justify-between items-center ml-2">
                                            <span>{d.drillType || 'Unknown Drill'}</span>
                                            <span className={`text-xs px-2 py-1 rounded-lg ${d.outcome === 'Satisfactory' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{d.outcome || d.drillOutcome || '—'}</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 ml-2">
                                            <DataCard label="Date / Time" value={`${d.drillDate || '—'} ${d.drillStartTime || ''}`} />
                                            <DataCard label="Location" value={d.drillLocation} />
                                            <DataCard label="Crew Participated" value={`${d.crewParticipated || '0'} / ${d.totalCrewOnboard || '0'}`} />
                                            <DataCard label="Deficiencies" value={d.deficiencyNotes} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case 'tab11':
                const t11 = log.tab11PositionReports || {};
                const noon = t11.noonReportForm || {};
                const reports = Array.isArray(t11.recentPositionReports) ? t11.recentPositionReports : [];
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Position Reports</h3>
                        <Section title="Noon Report">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <DataCard label="Position" value={`${noon.lat || '—'} ${noon.lon || '—'}`} />
                                <DataCard label="Course/Speed" value={`${noon.course || '—'}° / ${noon.speed || '—'} kt`} />
                                <DataCard label="Distance 24h" value={noon.distanceLast24h} />
                                <DataCard label="Distance Go" value={noon.distanceToGo} />
                                <DataCard label="HFO/MDO Consumed" value={`${noon.hfoConsumed || '—'} / ${noon.mdoConsumed || '—'}`} />
                                <DataCard label="HFO/MDO ROB" value={`${noon.hfoRob || '—'} / ${noon.mdoRob || '—'}`} />
                            </div>
                        </Section>
                        <Section title="Recent Reports">
                            {reports.length === 0 ? <p className="text-slate-500 text-sm">No recent reports.</p> : (
                                <div className="space-y-2">
                                    {reports.map((r, x) => (
                                        <div key={x} className="text-sm p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="font-bold text-slate-800">{r.type || 'Report'}</span>
                                                <span className="text-xs text-slate-400 font-medium">{r.date || '—'}</span>
                                            </div>
                                            <div className="text-slate-600">Port/Details: {r.port || r.details || '—'}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Section>
                    </div>
                );
            default:
                return null;
        }
    };

    return ReactDOM.createPortal(
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[2147483000] flex animate-in fade-in duration-200">
            <div className="m-auto bg-white rounded-3xl w-full max-w-[95vw] lg:max-w-7xl h-[90vh] shadow-2xl overflow-hidden flex flex-col border border-white/20">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white">
                    <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                            <List className="h-5 w-5"/>
                        </div>
                        View Logs Data
                    </h2>
                    <div className="flex items-center gap-4">
                        {/* Date Picker */}
                        <div className="flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-sky-300 transition-colors cursor-pointer group focus-within:ring-4 focus-within:ring-sky-500/10">
                            <Calendar className="h-5 w-5 text-sky-600 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">Date:</span>
                            <input
                                type="date"
                                value={viewLogsDate}
                                onChange={(e) => setViewLogsDate(e.target.value)}
                                className="bg-transparent text-slate-800 text-base font-bold border-none focus:ring-0 outline-none cursor-pointer"
                            />
                        </div>
                        {userType === 'vessel' && !!log?._id && log.isLocked !== false && (
                            <button
                                type="button"
                                onClick={() => {
                                    if (!log?._id) return;
                                    onRequestEdit?.(log._id);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-amber-300 text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors text-xs font-bold tracking-wide"
                            >
                                <Send className="h-3.5 w-3.5" />
                                Request to Edit
                            </button>
                        )}
                        {/* Close Button */}
                        <button 
                            type="button" 
                            onClick={onClose} 
                            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors font-bold text-sm tracking-wide active:scale-95"
                        >
                            Close View
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar */}
                    <div className="w-72 border-r border-slate-200 bg-slate-50/50 flex flex-col overflow-y-auto shrink-0 custom-scrollbar">
                        <div className="p-4 py-3 border-b border-slate-100 sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10">
                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Select Category</span>
                        </div>
                        <div className="flex flex-col py-2">
                            {LOG_TABS.map(tab => {
                                const isActive = viewLogsTab === tab.id;
                                return (
                                    <div key={tab.id} className="flex flex-col">
                                        <button
                                            onClick={() => setViewLogsTab(tab.id)}
                                            className={`text-left px-5 py-3.5 text-sm font-semibold transition-all relative ${isActive ? 'bg-white text-sky-700 shadow-sm border-y border-y-slate-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-y border-transparent'}`}
                                        >
                                            {isActive && (
                                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-sky-500 rounded-r-md"></div>
                                            )}
                                            {tab.label}
                                        </button>

                                        {/* Sub-menu for Tab 1 Engines */}
                                        {isActive && tab.id === 'tab1' && (
                                            <div className="flex flex-col bg-slate-100/40 py-2 border-b border-t border-slate-200/50 pl-6 space-y-1 inset-shadow-sm shadow-inner">
                                                {['ME1', 'ME2', 'ME3', 'ME4'].map(me => (
                                                    <button
                                                        key={me}
                                                        onClick={() => setActiveME(me)}
                                                        className={`text-left px-4 py-2.5 text-xs font-bold transition-all rounded-l-xl flex items-center gap-2 ${activeME === me ? 'text-sky-700 bg-white shadow-sm border border-slate-200/60 border-r-0 translate-x-0.5' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'}`}
                                                    >
                                                        <div className={`w-1.5 h-1.5 rounded-full ${activeME === me ? 'bg-sky-500' : 'bg-slate-300'}`} />
                                                        {me === 'ME1' ? '1. Main Engine 1' : me === 'ME2' ? '2. Main Engine 2' : me === 'ME3' ? '3. Main Engine 3' : '4. Main Engine 4'}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-slate-50/30 custom-scrollbar relative">
                        <div className="mx-auto bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 md:p-8 min-h-[50vh] max-w-5xl relative">
                            {renderTabContent()}
                        </div>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

// Helpers
const DataCard = ({ label, value }) => (
    <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        <span className="font-semibold text-slate-800 text-sm">{value !== undefined && value !== '' && value !== null ? value : '—'}</span>
    </div>
);

const Section = ({ title, children }) => (
    <div className="space-y-4">
        {title && <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</h4>}
        {children}
    </div>
);

const TripletTable = ({ title, data, produced, added }) => {
    if (!data) return null;
    return (
        <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200">
                <h4 className="font-bold text-slate-700 text-sm tracking-wide">{title}</h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 p-4 gap-4 bg-white">
                <DataCard label="Opening" value={data.opening} />
                {produced && <DataCard label="Produced" value={data.produced} />}
                <DataCard label="Consumed" value={data.consumed} />
                {added && <DataCard label="Added" value={data.added} />}
                <DataCard label="ROB" value={data.rob} />
            </div>
        </div>
    );
};

export default ViewLogsModal;
