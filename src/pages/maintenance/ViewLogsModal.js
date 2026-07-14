import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { 
    Calendar, List, Send, Settings, Activity, Droplets, 
    Thermometer, Wind, Ship, Clipboard, MapPin, 
    ShieldAlert, FileText, LayoutDashboard, Clock, 
    Zap, Trash2, Edit3, X, ChevronRight
} from 'lucide-react';

const VOYAGE_WATCH_SLOTS = [
    { start: '00:00', end: '04:00', label: 'Third Officer Watch' },
    { start: '04:00', end: '08:00', label: 'Second Officer Watch' },
    { start: '08:00', end: '12:00', label: 'Chief Officer Watch' },
    { start: '12:00', end: '16:00', label: 'Third Officer Watch' },
    { start: '16:00', end: '20:00', label: 'Second Officer Watch' },
    { start: '20:00', end: '00:00', label: 'Chief Officer Watch' }
];

export const LOG_TABS = [
    { id: 'tab1', label: '1 Engine Operations', icon: Settings, color: 'sky' },
    { id: 'tab2', label: '2 Generators & Boiler', icon: Zap, color: 'amber' },
    { id: 'tab3', label: '3 Fuel Oil', icon: Droplets, color: 'blue' },
    { id: 'tab4', label: '4 Lube Oil', icon: Thermometer, color: 'orange' },
    { id: 'tab5', label: '5 Fresh Water & Boiler', icon: Droplets, color: 'sky' },
    { id: 'tab6', label: '6 Waste & Environmental', icon: Trash2, color: 'emerald' },
    { id: 'tab7', label: '7 Remarks & Sign-off', icon: FileText, color: 'slate' },
    { id: 'tab8', label: '8 Voyage Log NEW', icon: Ship, color: 'indigo' },
    { id: 'tab9', label: '9 Activity Plan NEW', icon: Clipboard, color: 'violet' },
    { id: 'tab10', label: '10 Drill Records NEW', icon: ShieldAlert, color: 'rose' },
    { id: 'tab11', label: '11 Position Reports', icon: MapPin, color: 'cyan' }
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
    const logId = log?._id || log?.id;
    const isVesselUser = String(userType || '').toLowerCase() === 'vessel';
    const canRequestEdit = isVesselUser && !!logId;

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
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                            <div>
                                <h3 className="text-xl font-black text-slate-800 tracking-tight">Main Engine Operations</h3>
                                <p className="text-xs font-bold text-slate-400 uppercase mt-1 tracking-widest">{activeME} Assessment</p>
                            </div>
                            <div className="flex gap-2">
                                <span className="bg-sky-50 text-sky-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">Active Log</span>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <DataCard label="Daily Run" value={meData.runningHours} unit="Hrs" />
                            <DataCard label="Life Total" value={meData.meTotalRunningHours} unit="Hrs" />
                            <DataCard label="Oil Pressure" value={meData.oilPressure} unit="Bar" />
                            <DataCard label="Exhaust Temp" value={meData.exhaustTemp} unit="°C" />
                            <DataCard label="Cooling Water" value={meData.coolingWaterTemp} unit="°C" />
                            <DataCard label="Engine RPM" value={meData.engineRpm || meData.rpm} unit="RPM" />
                            <DataCard label="Turbocharger" value={meData.turbochargerRpm} unit="RPM" />
                            <DataCard label="Scavenge Air" value={meData.scavengeAirPressure} unit="Bar" />
                        </div>
                    </div>
                );
            case 'tab2':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 tracking-tight">Generators & Boiler</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Section title="Auxiliary Generator 1" icon={Zap}>
                                <div className="grid grid-cols-2 gap-3">
                                    <DataCard label="Today" value={log.tab2?.generator1?.runningHoursToday} unit="Hrs" />
                                    <DataCard label="Total" value={log.tab2?.generator1?.totalRunningHours} unit="Hrs" />
                                </div>
                            </Section>
                            <Section title="Auxiliary Generator 2" icon={Zap}>
                                <div className="grid grid-cols-2 gap-3">
                                    <DataCard label="Today" value={log.tab2?.generator2?.runningHoursToday} unit="Hrs" />
                                    <DataCard label="Total" value={log.tab2?.generator2?.totalRunningHours} unit="Hrs" />
                                </div>
                            </Section>
                            <Section title="Auxiliary Generator 3" icon={Zap}>
                                <div className="grid grid-cols-2 gap-3">
                                    <DataCard label="Today" value={log.tab2?.generator3?.runningHoursToday} unit="Hrs" />
                                    <DataCard label="Total" value={log.tab2?.generator3?.totalRunningHours} unit="Hrs" />
                                </div>
                            </Section>
                            <Section title="Steam Boiler" icon={Activity}>
                                <div className="grid grid-cols-2 gap-3">
                                    <DataCard label="Steam Pressure" value={log.tab2?.boiler?.steamPressure} unit="Bar" />
                                    <DataCard label="Water Level" value={log.tab2?.boiler?.waterLevel} unit="%" />
                                    <DataCard label="Feed Water Temp" value={log.tab2?.boiler?.feedWaterTemperature} unit="°C" />
                                </div>
                            </Section>
                        </div>
                    </div>
                );
            case 'tab3':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 tracking-tight">Fuel Oil Inventory</h3>
                        <div className="flex flex-col gap-8">
                            <TripletTable title="Heavy Fuel Oil (HFO)" data={log.tab3FuelOil?.hfo} unit="MT" />
                            <TripletTable title="Marine Diesel Oil (MDO)" data={log.tab3FuelOil?.mdo} unit="MT" />
                            {log.tab3FuelOil?.vlsfoEnabled && <TripletTable title="VLSFO" data={log.tab3FuelOil?.vlsfo} unit="MT" />}
                        </div>
                    </div>
                );
            case 'tab4':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 tracking-tight">Lube Oil Inventory</h3>
                        <div className="flex flex-col gap-8">
                            <TripletTable title="Main Engine Sump" data={log.tab4LubeOil?.meSump} added unit="Ltr" />
                            <TripletTable title="Generator Lube Oil" data={log.tab4LubeOil?.generatorLubeOil} added unit="Ltr" />
                            {log.tab4LubeOil?.cylinderOilEnabled && <TripletTable title="Cylinder Lube Oil" data={log.tab4LubeOil?.cylinderOil} unit="Ltr" />}
                        </div>
                    </div>
                );
            case 'tab5':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 tracking-tight">Fresh Water & Boiler Feed</h3>
                        <div className="flex flex-col gap-8">
                            <TripletTable title="Domestic Fresh Water" data={log.tab5FreshWater?.domestic} produced unit="MT" />
                            <TripletTable title="Technical Water" data={log.tab5FreshWater?.technical} unit="MT" />
                            <TripletTable title="Boiler Feed Water" data={log.tab5FreshWater?.boilerFeed} unit="MT" />
                        </div>
                    </div>
                );
            case 'tab6':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 tracking-tight">Waste & Environmental</h3>
                        <div className="grid grid-cols-1 gap-8">
                            <Section title="Sludge Tank Status" icon={Trash2}>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <DataCard label="Opening" value={log.tab6Waste?.sludge?.opening} unit="MT" />
                                    <DataCard label="Generated" value={log.tab6Waste?.sludge?.generated} unit="MT" />
                                    <DataCard label="Discharged" value={log.tab6Waste?.sludge?.discharged} unit="MT" />
                                    <div className="bg-emerald-50 rounded-2xl p-1">
                                        <DataCard label="Closing (ROB)" value={log.tab6Waste?.sludge?.closing} unit="MT" />
                                    </div>
                                </div>
                            </Section>
                            <Section title="Bilge Tank Status" icon={Activity}>
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                    <DataCard label="Opening" value={log.tab6Waste?.bilge?.opening} unit="MT" />
                                    <DataCard label="Accumulated" value={log.tab6Waste?.bilge?.accumulated} unit="MT" />
                                    <DataCard label="Discharged" value={log.tab6Waste?.bilge?.discharged} unit="MT" />
                                    <DataCard label="Closing" value={log.tab6Waste?.bilge?.closing} unit="MT" />
                                    <div className="flex flex-col justify-center items-center p-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">OWS Used</span>
                                        <span className={`text-xs font-black px-3 py-1 rounded-full ${log.tab6Waste?.bilge?.owsUsedToday ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                            {log.tab6Waste?.bilge?.owsUsedToday ? 'ACTIVE' : 'INACTIVE'}
                                        </span>
                                    </div>
                                </div>
                            </Section>
                        </div>
                    </div>
                );
            case 'tab7':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h3 className="text-xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 tracking-tight">Remarks & Performance</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Section title="Master / Chief Engineer Remarks" icon={Edit3}>
                                <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-sm min-h-[120px] text-sm text-slate-700 italic leading-relaxed">
                                    {log.tab7Remarks?.generalRemarks || log.notes || 'No general remarks entered for this date.'}
                                </div>
                            </Section>
                            <div className="space-y-4">
                                <Section title="Environmental Data" icon={Wind}>
                                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm font-bold text-slate-600">
                                        Weather: <span className="text-slate-900">{log.tab7Remarks?.weatherSeaState || 'Not recorded'}</span>
                                    </div>
                                </Section>
                                <Section title="Assignment / Status" icon={MapPin}>
                                    <div className="grid grid-cols-2 gap-3">
                                        <DataCard label="In Port?" value={log.tab7Remarks?.inPortToday ? 'YES' : 'NO'} />
                                        <DataCard label="Port Name" value={log.tab7Remarks?.portName} />
                                    </div>
                                </Section>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                            <div className="flex items-center gap-3 bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 shadow-sm">
                                <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-600">
                                    <ShieldAlert size={16} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-tighter">Countersigned By</p>
                                    <p className="text-sm font-black text-emerald-900">{log.tab7Remarks?.countersignedBy || 'Awaiting Signature'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'tab8':
                const watches = Array.isArray(log.tab8VoyageLog?.watchEntries) ? log.tab8VoyageLog.watchEntries : [];
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight">8. Voyage Log</h3>
                            <div className="flex gap-2">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${watches.some(w => !w.signedOff) ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                    {watches.every(w => w.signedOff) ? 'All Watches Signed' : 'Pending Signature'}
                                </span>
                            </div>
                        </div>

                        {watches.length === 0 ? (
                            <div className="text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                                <Ship size={40} className="mx-auto text-slate-300 mb-3 opacity-50" />
                                <p className="text-slate-500 font-bold">No watch entries logged for this date.</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {watches.map((w, i) => (
                                    <div key={i} className="group relative bg-white border border-slate-200 rounded-[2rem] overflow-hidden hover:shadow-xl hover:border-sky-200 transition-all duration-300">
                                        <div className={`absolute top-0 left-0 w-2 bottom-0 ${w.signedOff ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                        <div className="p-6">
                                            <div className="flex justify-between items-center mb-6 pl-4 border-b border-slate-50 pb-4">
                                                <div>
                                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Watch Period</div>
                                                    <span className="font-black text-xl text-slate-800">{VOYAGE_WATCH_SLOTS[i]?.start} – {VOYAGE_WATCH_SLOTS[i]?.end}</span>
                                                    <span className="ml-3 text-xs font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-lg">{VOYAGE_WATCH_SLOTS[i]?.label}</span>
                                                </div>
                                                <div className="text-right">
                                                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-tight ${w.signedOff ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                                                        {w.signedOff ? <ShieldAlert size={14} /> : <Clock size={14} />}
                                                        {w.signedOff ? `Signed By ${w.signedOffBy}` : 'Unsigned'}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4">
                                                <DataCard label="OOW" value={w.oowName || w.oow} />
                                                <DataCard label="Position" value={w.positionLat && w.positionLon ? `${w.positionLat} / ${w.positionLon}` : '—'} />
                                                <DataCard label="COG / SOG" value={w.cog && w.sog ? `${w.cog}° / ${w.sog} kt` : '—'} />
                                                <DataCard label="Distance" value={w.distanceRunThisWatch ? `${w.distanceRunThisWatch} NM` : '—'} />
                                                
                                                <Section title="Environment" icon={Wind}>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <DataCard label="Wind" value={w.windDirection ? `${w.windDirection} F${w.windForce || ''}` : '—'} />
                                                        <DataCard label="Sea" value={w.seaState} />
                                                        <DataCard label="Visibility" value={w.visibility} />
                                                        <DataCard label="Pressure" value={w.barometricPressure} unit="hPa" />
                                                    </div>
                                                </Section>

                                                <Section title="Engineering" icon={Settings}>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <DataCard label="Engine" value={w.engineStatus} />
                                                        <DataCard label="ME RPM" value={w.engineRpm} />
                                                        <DataCard label="Fuel Cons." value={w.fuelConsumed} />
                                                    </div>
                                                </Section>

                                                <Section title="Navigation" icon={MapPin}>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <DataCard label="Gyro" value={w.gyroError} />
                                                        <DataCard label="Speed Log" value={w.speedLog} />
                                                    </div>
                                                </Section>
                                                
                                                <Section title="Temp / State" icon={Thermometer}>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <DataCard label="Air/Sea" value={`${w.airTemp || '—'} / ${w.seaTemp || '—'} °C`} />
                                                        <DataCard label="Draft F/A" value={`${w.draughtFwd || '—'} / ${w.draughtAft || '—'} m`} />
                                                    </div>
                                                </Section>
                                            </div>

                                            {w.watchRemarks && (
                                                <div className="mt-6 mx-4 p-4 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200 italic text-sm text-slate-600 font-medium">
                                                    " {w.watchRemarks} "
                                                </div>
                                            )}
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
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight">9. Activity Plan</h3>
                            <div className="flex items-center gap-3">
                                {t9.activityPlanMasterApproved ? (
                                    <span className="bg-emerald-500 text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                                        <ShieldAlert size={14} /> Approved by Master
                                    </span>
                                ) : (
                                    <span className="bg-amber-100 text-amber-700 px-5 py-1.5 rounded-full text-[10px] font-black uppercase flex items-center gap-2">
                                        <Clock size={14} /> Awaiting Approval
                                    </span>
                                )}
                            </div>
                        </div>

                        <Section title="Section A" icon={Activity}>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50/50 p-6 rounded-[2.5rem] border border-slate-200/60 shadow-inner">
                                <DataCard label="Plan Date" value={t9.activityPlanStatus?.planDate} />
                                <DataCard label="Vessel Status" value={t9.activityPlanStatus?.vesselStatus} />
                                <DataCard label="Current Port" value={t9.activityPlanStatus?.currentPort} />
                                <DataCard label="Next Port" value={t9.activityPlanStatus?.nextPort} />
                                <DataCard label="ETA Next Port" value={t9.activityPlanStatus?.etaNextPort || t9.activityPlanStatus?.eta} />
                                <DataCard label="Position (Lat/Lon)" value={t9.activityPlanStatus?.currentPositionLat && t9.activityPlanStatus?.currentPositionLon ? `${t9.activityPlanStatus.currentPositionLat} / ${t9.activityPlanStatus.currentPositionLon}` : '—'} />
                                <DataCard label="Dist. to Go" value={t9.activityPlanStatus?.distanceToNextPort} unit="NM" />
                                <DataCard label="Draft F/A" value={`${t9.activityPlanStatus?.draughtFwd || '—'} / ${t9.activityPlanStatus?.draughtAft || '—'} m`} />
                                <div className="col-span-2 md:col-span-4">
                                    <DataCard label="Cargo Details" value={t9.activityPlanStatus?.cargoStatus} />
                                </div>
                            </div>
                        </Section>

                        <Section title="Section B" icon={Clock}>
                            {activities.length === 0 ? (
                                <div className="text-center py-10 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                                    <p className="text-slate-400 font-bold italic">No operations listed for today.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {activities.map((a, j) => (
                                        <div key={j} className="flex flex-col md:flex-row gap-4 p-5 bg-white border border-slate-200 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <h4 className="text-base font-black text-slate-800">{a.activityTitle || a.title || 'Mission'}</h4>
                                                        <div className="flex gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                                            <span>{a.activityType || 'Activity'}</span>
                                                            <span>•</span>
                                                            <span className={a.priority === 'Critical' ? 'text-rose-500' : 'text-sky-500'}>{a.priority || 'Routine'}</span>
                                                        </div>
                                                    </div>
                                                    <span className="text-[10px] font-black uppercase text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{a.status || 'Pending'}</span>
                                                </div>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                    <div className="text-[11px] font-medium text-slate-500">
                                                        <span className="block text-[9px] font-bold text-slate-400 uppercase">Window</span>
                                                        {a.plannedStartTime} – {a.plannedEndTime}
                                                    </div>
                                                    <div className="text-[11px] font-medium text-slate-500">
                                                        <span className="block text-[9px] font-bold text-slate-400 uppercase">Responsible</span>
                                                        {a.responsibleOfficer || a.responsible}
                                                    </div>
                                                    <div className="text-[11px] font-medium text-slate-500">
                                                        <span className="block text-[9px] font-bold text-slate-400 uppercase">Crew</span>
                                                        {Array.isArray(a.crewRequired) ? a.crewRequired.join(', ') : 'All Hands'}
                                                    </div>
                                                </div>
                                                {(a.activityNotes || a.notes) && (
                                                    <div className="mt-3 text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                        {a.activityNotes || a.notes}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Section>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                            <Section title="Section C" icon={ShieldAlert}>
                                <div className="p-5 bg-rose-50/30 border border-rose-100 rounded-3xl min-h-[80px] text-xs text-slate-700 font-medium whitespace-pre-wrap">
                                    {t9.activityPlanSectionC?.navigationWarnings || 'No specific warnings.'}
                                </div>
                            </Section>
                            <Section title="Section C" icon={Clipboard}>
                                <div className="p-5 bg-sky-50/30 border border-sky-100 rounded-3xl min-h-[80px] text-xs text-slate-700 font-medium whitespace-pre-wrap">
                                    {t9.activityPlanSectionC?.standingOrdersBridge || 'Standard procedures.'}
                                </div>
                            </Section>
                            <Section title="Section C" icon={FileText}>
                                <div className="p-5 bg-violet-50/30 border border-violet-100 rounded-3xl min-h-[80px] text-xs text-slate-700 font-medium whitespace-pre-wrap">
                                    {t9.activityPlanSectionC?.specialInstructions || 'None.'}
                                </div>
                            </Section>
                        </div>
                    </div>
                );
            case 'tab10':
                const drills = Array.isArray(log.tab10DrillRecords?.drillRecordsList) ? log.tab10DrillRecords.drillRecordsList : [];
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight text-rose-600 flex items-center gap-2">
                                <ShieldAlert size={24} /> 10. Drill Records
                            </h3>
                            <div className="flex gap-2">
                                <span className="bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-[10px] font-black uppercase border border-rose-100">Mandatory Safety Log</span>
                            </div>
                        </div>

                        {drills.length === 0 ? (
                            <div className="text-center py-12 bg-rose-50/20 rounded-[2.5rem] border border-dashed border-rose-200">
                                <ShieldAlert size={40} className="mx-auto text-rose-300 mb-3 opacity-50" />
                                <p className="text-rose-500 font-bold italic">No drill records found for this period.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-6">
                                {drills.map((d, i) => (
                                    <div key={i} className="group relative bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:border-rose-200 transition-all duration-300">
                                        <div className={`absolute top-0 left-0 w-3 bottom-0 ${d.outcome === 'Satisfactory' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                        <div className="p-8">
                                            <div className="flex justify-between items-start mb-6 pl-2">
                                                <div>
                                                    <h4 className="text-2xl font-black text-slate-800 tracking-tight">{d.drillType || 'Untitled Drill'}</h4>
                                                    <div className="flex gap-3 mt-1 items-center">
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{d.drillDate}</span>
                                                        <span className="text-slate-300">•</span>
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{d.drillStartTime || '00:00'} HRS</span>
                                                    </div>
                                                </div>
                                                <div className={`px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border shadow-sm ${
                                                    d.outcome === 'Satisfactory' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
                                                }`}>
                                                    {d.outcome || 'Evaluated'}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-2">
                                                <DataCard label="Location" value={d.drillLocation} />
                                                <DataCard label="Participation" value={`${d.crewParticipated || '0'} / ${d.totalCrewOnboard || '0'} Crew`} />
                                                <DataCard label="Duration" value={d.drillDuration ? `${d.drillDuration} Min` : '—'} />
                                                <DataCard label="Evaluator" value={d.drillEvaluator} />
                                            </div>

                                            {d.deficiencyNotes && (
                                                <div className="mt-6 mx-2 p-5 bg-rose-50/50 rounded-3xl border border-rose-100/50">
                                                    <div className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-2 flex items-center gap-1">
                                                        <ShieldAlert size={12} /> Deficiency Observations
                                                    </div>
                                                    <p className="text-sm text-slate-700 font-medium leading-relaxed italic">" {d.deficiencyNotes} "</p>
                                                </div>
                                            )}

                                            <div className="mt-6 mx-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <Section title="Lessons Learned" icon={FileText}>
                                                    <p className="text-xs text-slate-600 font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                                        {d.lessonsLearned || 'No specific lessons recorded.'}
                                                    </p>
                                                </Section>
                                                <Section title="Corrective Actions" icon={Settings}>
                                                    <p className="text-xs text-slate-600 font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                                        {d.correctiveActionsRequested || 'None required.'}
                                                    </p>
                                                </Section>
                                            </div>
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
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                <MapPin size={24} className="text-cyan-600" /> 11. Position Reports
                            </h3>
                            <div className="flex gap-2">
                                <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-[10px] font-black uppercase border border-cyan-100">Live Navigation Data</span>
                            </div>
                        </div>

                        <Section title="Vessel Noon Status (Past 24H)" icon={Ship}>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900 rounded-[2.5rem] p-8 border border-slate-800 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                                    <MapPin size={140} className="text-white" />
                                </div>
                                <div className="relative z-10 flex border-r border-slate-800 pr-6 col-span-2 md:col-span-1 flex-col justify-center">
                                    <div className="text-[10px] font-black text-sky-400 uppercase tracking-widest mb-2">Current GPS Fix</div>
                                    <div className="text-2xl font-black text-white tracking-tighter leading-none">
                                        {noon.lat || '—'} / {noon.lon || '—'}
                                    </div>
                                </div>
                                <div className="relative z-10 space-y-4 col-span-2 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4 pl-0 md:pl-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Speed / Course</span>
                                        <span className="text-lg font-black text-white">{noon.speed || '—'} KT / {noon.course || '—'}°</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Dist. 24H</span>
                                        <span className="text-lg font-black text-white">{noon.distanceLast24h || '—'} NM</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Distance to Go</span>
                                        <span className="text-lg font-black text-white">{noon.distanceToGo || '—'} NM</span>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                                <DataCard label="HFO Consumed" value={noon.hfoConsumed} unit="MT" />
                                <DataCard label="MDO Consumed" value={noon.mdoConsumed} unit="MT" />
                                <div className="bg-sky-50 rounded-2xl p-0.5">
                                    <DataCard label="HFO ROB" value={noon.hfoRob} unit="MT" />
                                </div>
                                <div className="bg-sky-50 rounded-2xl p-0.5">
                                    <DataCard label="MDO ROB" value={noon.mdoRob} unit="MT" />
                                </div>
                            </div>
                        </Section>

                        <Section title="Recent Position Reports & Events" icon={List}>
                            {reports.length === 0 ? (
                                <div className="text-center py-10 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200 text-slate-400 font-bold italic">
                                    No recent reports logged.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {reports.map((r, x) => (
                                        <div key={x} className="group flex items-center gap-6 p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all duration-300">
                                            <div className="w-12 h-12 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-600 shrink-0 group-hover:scale-110 transition-transform">
                                                <MapPin size={20} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="font-black text-slate-800 text-base">{r.type || 'Event Report'}</h4>
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{r.date || '—'}</span>
                                                </div>
                                                <div className="text-xs font-bold text-slate-500 line-clamp-1">
                                                    Details: <span className="text-slate-700">{r.port || r.details || 'No data recorded'}</span>
                                                </div>
                                            </div>
                                            <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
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
                <div className="px-8 py-5 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white relative">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-violet-500 to-rose-500" />
                    <div className="flex flex-col">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm border border-sky-100">
                                <LayoutDashboard className="h-6 w-6"/>
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-1">
                                    Archive Intelligence
                                </h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                    Viewing Historical Log Data <span className="w-1 h-1 rounded-full bg-slate-300" /> DexCentral System
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Date Picker */}
                        <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200 hover:border-sky-300 transition-all cursor-pointer group focus-within:ring-4 focus-within:ring-sky-500/10 active:scale-95 shadow-sm">
                            <Calendar className="h-5 w-5 text-sky-600 group-hover:rotate-12 transition-transform" />
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter leading-none">Journal Date</span>
                                <input
                                    type="date"
                                    value={viewLogsDate}
                                    onChange={(e) => setViewLogsDate(e.target.value)}
                                    className="bg-transparent text-slate-900 text-sm font-black border-none focus:ring-0 outline-none cursor-pointer leading-tight py-0"
                                />
                            </div>
                        </div>
                        {canRequestEdit && (
                            <button
                                type="button"
                                onClick={() => {
                                    if (!logId) return;
                                    onRequestEdit?.(logId);
                                }}
                                className="group inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all font-black text-[11px] uppercase tracking-wider shadow-sm active:scale-95"
                            >
                                <Send className="h-4 w-4 group-hover:-translate-y-1 transition-transform" />
                                Request to Edit
                            </button>
                        )}
                        {/* Close Button */}
                        <button 
                            type="button" 
                            onClick={onClose} 
                            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-2xl transition-all font-black text-[11px] uppercase tracking-wider shadow-xl shadow-slate-900/10 active:scale-95 flex items-center gap-2"
                        >
                            <X className="h-4 w-4" />
                            Exit Archive
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar */}
                    <div className="w-80 border-r border-slate-800 bg-slate-900 flex flex-col overflow-y-auto shrink-0 custom-scrollbar shadow-2xl z-20">
                        <div className="p-6 py-5 border-b border-slate-800 sticky top-0 bg-slate-900/95 backdrop-blur-md z-10">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Select Category</span>
                        </div>
                        <div className="flex flex-col p-3 space-y-1.5">
                            {LOG_TABS.map(tab => {
                                const isActive = viewLogsTab === tab.id;
                                const Icon = tab.icon;
                                return (
                                    <div key={tab.id} className="flex flex-col">
                                        <button
                                            onClick={() => setViewLogsTab(tab.id)}
                                            className={`group flex items-center gap-4 text-left px-4 py-3.5 rounded-2xl text-sm font-black transition-all relative ${
                                                isActive 
                                                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' 
                                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                                            }`}
                                        >
                                            <div className={`transition-colors ${
                                                isActive 
                                                ? 'text-white' 
                                                : 'text-slate-500 group-hover:text-sky-400'
                                            }`}>
                                                <Icon size={20} />
                                            </div>
                                            <span className="flex-1 truncate tracking-tight">{tab.label}</span>
                                            {isActive && <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                                        </button>

                                        {/* Sub-menu for Tab 1 Engines */}
                                        {isActive && tab.id === 'tab1' && (
                                            <div className="mx-2 mt-1 mb-2 p-1 bg-black/20 rounded-2xl border border-slate-800 grid grid-cols-2 gap-1 animate-in slide-in-from-top-2 duration-200">
                                                {['ME1', 'ME2', 'ME3', 'ME4'].map(me => (
                                                    <button
                                                        key={me}
                                                        onClick={() => setActiveME(me)}
                                                        className={`px-2 py-2.5 text-[10px] font-black rounded-xl transition-all text-center ${
                                                            activeME === me 
                                                            ? 'bg-sky-400/20 text-sky-400 shadow-inner border border-sky-400/20' 
                                                            : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                                                        }`}
                                                    >
                                                        {me}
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
const DataCard = ({ label, value, unit }) => (
    <div className="flex flex-col gap-1.5 p-4 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-sky-100 transition-all duration-300 group">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-sky-500 transition-colors">{label}</span>
        <div className="flex items-baseline gap-1.5">
            <span className="font-black text-slate-800 text-base leading-none">
                {value !== undefined && value !== '' && value !== null ? value : '—'}
            </span>
            {unit && <span className="text-[10px] font-bold text-slate-400">{unit}</span>}
        </div>
    </div>
);

const Section = ({ title, icon: Icon, children }) => (
    <div className="space-y-4">
        {title && (
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                {Icon && <Icon className="h-4 w-4 text-slate-500" />}
                <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-widest">{title}</h4>
            </div>
        )}
        <div className="pt-2">
            {children}
        </div>
    </div>
);

const TripletTable = ({ title, data, produced, added, unit = 'MT' }) => {
    if (!data) return null;
    return (
        <div className="border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm bg-white">
            <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h4 className="font-black text-slate-800 text-xs uppercase tracking-widest">{title}</h4>
                <div className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full whitespace-nowrap">{unit} Records</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 p-5 gap-4">
                <DataCard label="Opening" value={data.opening} unit={unit} />
                {produced && <DataCard label="Produced" value={data.produced} unit={unit} />}
                <DataCard label="Consumed" value={data.consumed} unit={unit} />
                {added && <DataCard label="Added" value={data.added} unit={unit} />}
                <div className="bg-sky-50/30 rounded-2xl border border-sky-100/50 p-1">
                    <DataCard label="ROB" value={data.rob} unit={unit} />
                </div>
            </div>
        </div>
    );
};

export default ViewLogsModal;
