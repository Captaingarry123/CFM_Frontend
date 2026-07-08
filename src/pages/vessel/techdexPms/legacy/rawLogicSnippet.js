/** Reference snippet — port to React hooks/components */
function assignedBy(dp){return {engine:'C/E',deck:'C/O',elec:'C/E',bridge:'Master',catering:'C/O',shared:'Port Eng.'}[dp]||'Port Eng.';}
function verifiedBy(dp){return {engine:'C/E',deck:'C/O',elec:'C/E',bridge:'Master',catering:'C/O',shared:'DPA'}[dp]||'C/E';}

/* ── jobs (instr + reqRequired added at load) ── */
let JOBS=[
 {uid:'CDX/JOB/26-0101',sfi:'601',equip:'Main Engine — Engine Room Rounds',desc:'Temps, pressures, levels, bilges & leaks',type:'daily',dept:'engine',rank:'2/E + Oiler',crit:'high',comp:true,reg:'ISM 10.1',due:'2026-06-25',rh:'',status:'due'},
 {uid:'CDX/JOB/26-0102',sfi:'411',equip:'Radar / Bridge Equipment Test',desc:'Gyro error, radar, AIS, ECDIS, echo sounder',type:'daily',dept:'bridge',rank:'2/O',crit:'critical',comp:true,reg:'SOLAS V/19',due:'2026-06-25',rh:'',status:'due'},
 {uid:'CDX/JOB/26-0103',sfi:'421',equip:'Safety Equipment Visual Check',desc:'Fire stations, extinguisher seals, escape routes',type:'daily',dept:'deck',rank:'C/O',crit:'high',comp:true,reg:'SOLAS II-2/14',due:'2026-06-25',rh:'',status:'due'},
 {uid:'CDX/JOB/26-0105',sfi:'281',equip:'Accommodation Rounds',desc:'Sanitary, ventilation, galley hygiene',type:'daily',dept:'catering',rank:'Bosun',crit:'low',comp:true,reg:'MLC 3.1',due:'2026-06-25',rh:'',status:'due'},
 {uid:'CDX/JOB/26-0201',sfi:'422',equip:'Lifeboat #1 Engine Run',desc:'Start, run 3 min, cooling, gear ahead/astern',type:'weekly',dept:'deck',rank:'3/O',crit:'critical',comp:true,reg:'SOLAS III/19.3.4.3',due:'2026-06-20',rh:'',status:'overdue'},
 {uid:'CDX/JOB/26-0203',sfi:'613',equip:'Emergency Generator Auto-Start',desc:'Simulated blackout — start within 45 s',type:'weekly',dept:'engine',rank:'2/E',crit:'critical',comp:true,reg:'SOLAS II-1/44.2',due:'2026-06-26',rh:'',status:'due'},
 {uid:'CDX/JOB/26-0204',sfi:'403',equip:'Steering Gear Full-Movement Test',desc:'Hard-to-hard, changeover, pump test',type:'weekly',dept:'deck',rank:'C/O',crit:'critical',comp:true,reg:'SOLAS V/26.1',due:'2026-06-27',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0205',sfi:'581',equip:'Fire Pump #1 Pressure Test',desc:'Fire main pressure, hydrant, shore connection',type:'weekly',dept:'deck',rank:'C/O',crit:'critical',comp:true,reg:'SOLAS II-2/10.2.2',due:'2026-06-26',rh:'',status:'due'},
 {uid:'CDX/JOB/26-0207',sfi:'425',equip:'General Alarm & PA Test',desc:'General alarm, PA, abandon-ship signal',type:'weekly',dept:'bridge',rank:'Master',crit:'critical',comp:true,reg:'SOLAS III/19.3.2',due:'2026-06-27',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0208',sfi:'421',equip:'GMDSS Weekly Battery / DSC Test',desc:'Battery condition + DSC self-test',type:'weekly',dept:'bridge',rank:'2/O',crit:'critical',comp:true,reg:'SOLAS IV/13',due:'2026-06-28',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0301',sfi:'421',equip:'CO₂ Cylinders Monthly Weigh',desc:'Weigh 28 cylinders, pilot pressure, manifold',type:'monthly',dept:'deck',rank:'C/O',crit:'high',comp:true,reg:'FSS Code Ch.5',due:'2026-07-01',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0306',sfi:'581',equip:'Emergency Fire Pump Test',desc:'Start from emergency position, pressure check',type:'monthly',dept:'deck',rank:'C/O',crit:'critical',comp:true,reg:'SOLAS II-2/10.2.2',due:'2026-06-20',rh:'',status:'overdue'},
 {uid:'CDX/JOB/26-0307',sfi:'603',equip:'Stern Tube Seal Monitoring',desc:'Oil level, pressure, temperature',type:'monthly',dept:'engine',rank:'2/E',crit:'high',comp:true,reg:'Class DNV Pt.4',due:'2026-06-22',rh:'',status:'overdue'},
 {uid:'CDX/JOB/26-0308',sfi:'281',equip:'Galley Hood Suppression Check',desc:'Nozzles, fusible links, cylinders',type:'monthly',dept:'catering',rank:'C/O',crit:'high',comp:true,reg:'SOLAS II-2/9.7',due:'2026-06-23',rh:'',status:'overdue'},
 {uid:'CDX/JOB/26-0310',sfi:'411',equip:'Radar / ARPA Performance Check',desc:'Performance monitor, range accuracy, ARPA',type:'monthly',dept:'bridge',rank:'2/O',crit:'high',comp:true,reg:'SOLAS V/19',due:'2026-07-16',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0401',sfi:'601',equip:'M/E #1 Cyl Unit Inspection',desc:'Piston, ring clearance, liner gauge — 1,000 h',type:'runhours',dept:'engine',rank:'2/E',crit:'high',comp:false,reg:'Maker MAN + Class',due:'2026-07-03',rh:'47,823 / 48,000 h · 177 h left',status:'due'},
 {uid:'CDX/JOB/26-0402',sfi:'601',equip:'M/E Turbocharger Inspection',desc:'Bearing, nozzle ring clean, rotor balance — 4,000 h',type:'runhours',dept:'engine',rank:'2/E',crit:'high',comp:false,reg:'Maker ABB',due:'2026-07-03',rh:'47,823 / 48,000 h · 177 h left',status:'due'},
 {uid:'CDX/JOB/26-0404',sfi:'613',equip:'A/E #1 Top Overhaul',desc:'Cyl head lift, valve grind, injector — 2,000 h',type:'runhours',dept:'engine',rank:'2/E',crit:'high',comp:false,reg:'Maker Daihatsu',due:'2026-07-02',rh:'22,487 / 22,600 h · 113 h left',status:'due'},
 {uid:'CDX/JOB/26-0406',sfi:'635',equip:'LO Purifier #1 Disc Overhaul',desc:'Clean discs, replace seals, bowl test — 3,000 h',type:'runhours',dept:'engine',rank:'Oiler',crit:'high',comp:false,reg:'Maker Alfa Laval',due:'2026-06-19',rh:'3,042 / 3,000 h · 42 h OVER',status:'overdue'},
 {uid:'CDX/JOB/26-0410',sfi:'631',equip:'Air Compressor #1 Valve Service',desc:'Valve plate, intercooler, unloader — 2,000 h',type:'runhours',dept:'engine',rank:'3/E',crit:'medium',comp:false,reg:'Maker Sperre',due:'2026-07-18',rh:'1,856 / 2,000 h · 144 h left',status:'scheduled'},
 {uid:'CDX/JOB/26-0501',sfi:'422',equip:'Liferaft Annual Service',desc:'Servicing by approved service station',type:'anniversary',dept:'deck',rank:'C/O',crit:'critical',comp:true,reg:'SOLAS III/20.8',due:'2026-07-08',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0502',sfi:'734',equip:'OWS 15 ppm Annual Calibration',desc:'Oil-content monitor calibration + Class cert',type:'anniversary',dept:'engine',rank:'3/E',crit:'high',comp:true,reg:'MARPOL I/14',due:'2026-07-10',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0504',sfi:'183',equip:'ISM Internal Audit',desc:'Internal audit of all SMS procedures',type:'anniversary',dept:'shared',rank:'DPA',crit:'high',comp:true,reg:'ISM Part A/12',due:'2026-08-05',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0505',sfi:'422',equip:'EPIRB Battery & HRU Replacement',desc:'5-year battery + hydrostatic release renewal',type:'anniversary',dept:'bridge',rank:'2/O',crit:'critical',comp:true,reg:'SOLAS IV',due:'2026-07-25',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0506',sfi:'181',equip:'Annual Class Survey Window',desc:'Hull, machinery & safety — surveyor attendance',type:'anniversary',dept:'shared',rank:'Master',crit:'critical',comp:true,reg:'SOLAS I/10 + Class',due:'2026-08-15',rh:'',status:'scheduled'},
 {uid:'CDX/JOB/26-0601',sfi:'601',equip:'M/E Main Bearing Inspection',desc:'Vibration-triggered — bearing wear trend',type:'condition',dept:'engine',rank:'2/E',crit:'high',comp:false,reg:'CBM vibration',due:'2026-07-15',rh:'3.2 mm/s RMS (alert >4.5)',status:'scheduled'},
 {uid:'CDX/JOB/26-0604',sfi:'811',equip:'Main Switchboard Thermography',desc:'Connection inspection from thermal survey',type:'condition',dept:'elec',rank:'ETO',crit:'high',comp:false,reg:'CBM thermography',due:'2026-08-01',rh:'max 52 °C (alert >70)',status:'scheduled'},
 {uid:'CDX/JOB/26-0606',sfi:'271',equip:'Hull Cleaning (underwater)',desc:'ROV/diver-triggered fouling clean',type:'condition',dept:'deck',rank:'C/O',crit:'low',comp:false,reg:'CBM UW inspection',due:'2026-08-10',rh:'0.2 kt loss (alert >0.5)',status:'scheduled'},
 {uid:'CDX/JOB/26-0701',sfi:'633',equip:'Fresh Water Generator',desc:'Abnormal noise & reduced output — defect',type:'corrective',dept:'engine',rank:'2/E',crit:'high',comp:true,reg:'ISM 10.2 — Defect',due:'2026-06-24',rh:'',status:'due',defect:'CDX/DEF/202606-0087'}
];

/* ── DRY DOCK ── */
let DD={project:'CDX/DDP/9234567-2028',start:'2028-11-05',days:18};
let DDITEMS=[
 {uid:'CDX/DWO/2028-0001',kind:'dwo',source:'Coating programme',equip:'Hull blasting & full repaint',sfi:'271',lane:'Dock floor',start:2,dur:8,cost:'€420,000',status:'Approved'},
 {uid:'CDX/DMO/2028-0001',kind:'dmo',source:'PM task',equip:'Hull anodes renewal',sfi:'278',lane:'Dock floor',start:3,dur:3,cost:'€38,000',status:'Scoped'},
 {uid:'CDX/DMO/2028-0002',kind:'dmo',source:'Class survey',equip:'Tailshaft survey & polish',sfi:'603',lane:'Dock floor',start:10,dur:5,cost:'€95,000',status:'Scoped'},
 {uid:'CDX/DMO/2028-0003',kind:'dmo',source:'PM task',equip:'Ballast tank coating renewal',sfi:'285',lane:'Tanks',start:2,dur:9,cost:'€180,000',status:'Scoped'},
 {uid:'CDX/DWO/2028-0002',kind:'dwo',source:'Defect',equip:'Fuel tank cleaning & inspection',sfi:'287',lane:'Tanks',start:2,dur:4,cost:'€52,000',status:'Quoted'},
 {uid:'CDX/DMO/2028-0004',kind:'dmo',source:'PM task',equip:'M/E crankshaft deflection & bearings',sfi:'601',lane:'Engine room',start:4,dur:7,cost:'€140,000',status:'Approved'},
 {uid:'CDX/DWO/2028-0003',kind:'dwo',source:'Defect',equip:'M/E turbocharger major overhaul',sfi:'601',lane:'Engine room',start:5,dur:3,cost:'€78,000',status:'Quoted'},
 {uid:'CDX/DWO/2028-0004',kind:'dwo',source:'Class condition',equip:'Rudder pintle machining',sfi:'401',lane:'Workshop',start:6,dur:4,cost:'€61,000',status:'Approved'},
 {uid:'CDX/DWO/2028-0006',kind:'dwo',source:'LSA 5-year',equip:'Lifeboat 5-year overhaul',sfi:'422',lane:'Deck',start:2,dur:4,cost:'€22,000',status:'Approved'}
];

let SPARES=[
 {part:'SP-601-001',desc:'M/E Piston Ring Set',sfi:'601',uid:'CDX/MACH/601010',stock:4,min:6,unit:'sets',loc:'ER Store A-3'},
 {part:'SP-601-004',desc:'Turbocharger Bearing Kit',sfi:'601',uid:'CDX/MACH/601040',stock:2,min:2,unit:'kits',loc:'ER Store A-5'},
 {part:'SP-635-002',desc:'LO Purifier Disc-Stack Seal Kit',sfi:'635',uid:'CDX/SYS/635020',stock:1,min:3,unit:'kits',loc:'ER Store B-1'},
 {part:'SP-613-001',desc:'A/E Cylinder Head Gasket',sfi:'613',uid:'CDX/MACH/613010',stock:8,min:4,unit:'pcs',loc:'ER Store A-2'},
 {part:'SP-403-007',desc:'Steering Gear Hyd Seal Kit',sfi:'403',uid:'CDX/EQUIP/403070',stock:3,min:2,unit:'kits',loc:'Steering flat'},
 {part:'SP-422-003',desc:'EPIRB Battery & HRU',sfi:'422',uid:'CDX/NAV/422050',stock:1,min:1,unit:'set',loc:'Bridge locker'},
 {part:'SP-734-001',desc:'OWS 15ppm Calibration Kit',sfi:'734',uid:'CDX/SYS/734010',stock:0,min:1,unit:'kit',loc:'On order — PO 4471'},
 {part:'SP-633-005',desc:'FW Generator Plate Pack',sfi:'633',uid:'CDX/SYS/633050',stock:0,min:1,unit:'pack',loc:'Awaiting requisition'}
];

let HISTORY=[
 {equip:'M/E #1 Cyl Unit',sfi:'601',uid:'CDX/MACH/601010-U1',date:'2026-04-12',jobUid:'CDX/JOB/26-0401',task:'Unit overhaul — piston, rings, liner gauged',type:'runhours',by:'2/E (J. Halvorsen / SEA-4471)',result:'Pass — ring gap 1.1 mm (limit 1.6)',parts:'SP-601-001 ×1',req:'REQ-2026-0345',evidence:'3 photos, measurement sheet'},
 {equip:'LO Purifier #1',sfi:'635',uid:'CDX/SYS/635010-U1',date:'2026-03-18',jobUid:'CDX/JOB/26-0406',task:'Disc-stack overhaul',type:'runhours',by:'Oiler (R. Cruz / SEA-5512)',result:'Pass — separation restored',parts:'SP-635-002 ×1',req:'REQ-2026-0288',evidence:'Photos, water-test record'},
 {equip:'Lifeboat #1 Engine',sfi:'422',uid:'CDX/NAV/422010-U1',date:'2026-06-13',jobUid:'CDX/JOB/26-0188',task:'Weekly engine run',type:'weekly',by:'3/O (A. Singh / SEA-6033)',result:'Pass — started 1st attempt',parts:'—',req:'—',evidence:'Log + photo'},
 {equip:'Steering Gear',sfi:'403',uid:'CDX/EQUIP/403010-U1',date:'2026-03-02',jobUid:'CDX/JOB/26-0355',task:'4,000 h hyd seal replacement',type:'runhours',by:'2/E (J. Halvorsen / SEA-4471)',result:'Pass — no leakage',parts:'SP-403-007 ×1',req:'REQ-2026-0210',evidence:'Photos, oil sample'},
 {equip:'Fresh Water Generator',sfi:'633',uid:'CDX/SYS/633000-U1',date:'2026-06-24',jobUid:'CDX/JOB/26-0701',task:'Defect: abnormal noise & reduced output',type:'corrective',by:'3/E (M. Okafor / SEA-7788)',result:'Open — plate pack on order',parts:'SP-633-005 (pending)',req:'REQ-2026-0501',evidence:'Defect CDX/DEF/202606-0087',def:true}
];
let DEFECTS=[];

/* ── work instructions + requisition flag ── */
function instrFor(j){
 let t=j.type,n=(j.equip+' '+j.desc).toLowerCase();
 if(t==='daily')return['Confirm running parameters within maker limits','Visually inspect for leaks, abnormal noise or vibration','Record readings in the engine/deck log','Report any abnormality through the defect flow'];
 if(t==='runhours')return['Confirm running hours; isolate & make safe per permit-to-work','Dismantle in maker-manual sequence','Inspect / measure components against wear limits','Renew parts as required (raise requisition for spares)','Reassemble, set clearances, test run','Record measurements and reset the running-hours counter'];
 if(t==='anniversary')return['Confirm certificate / due status with the planning office','Carry out the statutory service or survey scope','Liaise with the attending surveyor / approved service station','File the certificate and supporting evidence'];
 if(t==='condition')return['Review the condition-monitoring trend / alert','Carry out targeted inspection of the flagged component','Compare readings against alarm limits','Decide run / repair and record the basis'];
 if(t==='corrective')return['Assess the defect and make the equipment safe','Diagnose the root cause','Carry out the repair (raise requisition for spares)','Function-test and confirm rectification','Close the defect with evidence'];
 return['Isolate and make safe per permit-to-work','Carry out the functional test per maker manual','Inspect for wear, corrosion or leakage','Record results and reset counters','Restore to service and confirm normal operation'];
}
function reqFor(j){let n=(j.equip+' '+j.desc).toLowerCase();return j.type==='runhours'||j.type==='corrective'||/overhaul|replace|renewal|service|disc|battery|seal|gasket/.test(n);}
JOBS.forEach(function(j){j.instr=instrFor(j);j.reqRequired=reqFor(j);});

/* ════ SFI INDEX + tree maps ════ */
let SFI_INDEX=SFI_DATA.filter(r=>r[0]==='I'||r[0]==='S').map(r=>({code:r[1],uid:r[2],name:r[3],iso:r[4]||''}));
let GROUPS=SFI_DATA.filter(r=>r[0]==='G');
let MAJ_BY_G={},SUB_BY_M={},IT_BY_S={};
SFI_DATA.forEach(function(r){
 if(r[0]==='M'){(MAJ_BY_G[r[1][0]]=MAJ_BY_G[r[1][0]]||[]).push(r);}
 else if(r[0]==='S'){let m=r[1].slice(0,2);(SUB_BY_M[m]=SUB_BY_M[m]||[]).push(r);}
 else if(r[0]==='I'){let s=String(r[1]).split('.')[0];(IT_BY_S[s]=IT_BY_S[s]||[]).push(r);}
});
function deptFromSFI(code,name){
 name=(name||'').toLowerCase();let g=parseInt(String(code).charAt(0),10);let sub=parseInt(String(code).replace(/[^0-9]/g,'').slice(0,2),10);
 if(/life|liferaft|lifeboat|rescue|epirb|sart|davit|muster/.test(name))return'deck';
 if(/fire|co2|extinguish|sprinkler|hydrant|foam/.test(name))return'deck';
 if(/galley|cater|provision|laundry|accommodation|sanitary|sewage|messroom|cabin|saloon/.test(name))return'catering';
 if(/radar|gyro|ecdis|gps|gmdss|compass|autopilot|navigation|echo sounder|\bais\b|\bvdr\b|sonar|nautical|chart|loran|decca/.test(name))return'bridge';
 if(/radio|antenna|telephone|communication|satellite|inmarsat/.test(name))return'bridge';
 if(/switchboard|generator|alternator|transformer|converter|battery|electric|automation|cable|lighting|rectifier/.test(name))return'elec';
 if(/steering|rudder|thruster|stabiliz/.test(name))return'engine';
 if(/anchor|windlass|mooring|winch|capstan|\btow/.test(name))return'deck';
 switch(g){case 1:return'shared';case 2:return'deck';case 3:return'deck';case 4:if(sub===40)return'engine';if(sub===41||sub===42)return'bridge';if(sub===43)return'deck';return'deck';case 5:return'catering';case 6:return'engine';case 7:return'engine';case 8:return'elec';default:return'shared';}
}
/* ── sub-component (instance + parts) generation ── */
function instanceCount(name){let n=name.toLowerCase();
 if(/diesel engine|main engine|propulsion engine/.test(n))return 4;
 if(/aux engine|auxiliary engine|generator engine|generating set/.test(n))return 4;
 if(/radar/.test(n))return 2;
 if(/purifier|separator|compressor|\bpump\b|fan|boiler|generator/.test(n))return 2;
 return 1;}
function partsFor(name){let n=name.toLowerCase();
 if(/engine/.test(n))return ['Cylinder unit #1','Cylinder unit #2','Cylinder unit #3','Cylinder unit #4','Cylinder unit #5','Cylinder unit #6','Crankshaft & main bearings','Camshaft & drive','Fuel injection pumps','Fuel injectors','Turbocharger','Charge-air cooler','LO pump','Cooling-water pump','Governor','Starting-air system'];
 if(/radar/.test(n))return ['Antenna / scanner','Transceiver','Display / PPI','Processor unit','Power supply','Waveguide'];
 if(/purifier|separator/.test(n))return ['Bowl / disc stack','Drive motor','Gear / worm','Feed pump','Heater','Control unit','Seal & gasket set'];
 if(/\bpump\b/.test(n))return ['Casing','Impeller','Shaft','Mechanical seal','Bearings','Coupling','Drive motor'];
 if(/compressor/.test(n))return ['Cylinder / valve plate','Piston','Crankshaft','Intercooler','Unloader','Drive motor','Pressure switch'];
 if(/boiler/.test(n))return ['Burner','Furnace / tubes','Feed pump','Safety valve','Water-level control','Combustion control'];
 if(/switchboard|generator|alternator/.test(n))return ['Circuit breaker','Busbar','AVR','Protection relay','Synchroniser','Metering'];
 if(/steering/.test(n))return ['Hydraulic pump unit','Rams / actuators','Rudder stock bearing','Control & feedback','Relief valves'];
 return ['Main assembly','Drive / actuator','Control unit','Sensor set','Mounting / housing'];}

/* ════ STATE ════ */
let state={defDept:'all',defSev:'all',view:'v-jobs',dept:'all',compOnly:false,status:'all',q:'',from:null,to:null,preset:'all',equipFilter:null,histSel:'M/E #1 Cyl Unit'};

/* ════ HELPERS ════ */
function d(i){let p=i.split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
function iso(dt){return dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');}
function addDays(i,n){let x=d(i);x.setDate(x.getDate()+n);return iso(x);}
function fmtDue(s){let mo=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];let p=d(s);return p.getDate()+' '+mo[p.getMonth()]+' '+p.getFullYear();}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function inRange(s){if(!state.from&&!state.to)return true;if(state.from&&s<state.from)return false;if(state.to&&s>state.to)return false;return true;}
function matchEquip(j){if(!state.equipFilter)return true;let c=state.equipFilter.code;return j.sfi===c||String(j.sfi).indexOf(c)===0||String(c).indexOf(j.sfi)===0;}
function passes(j){
 if(state.dept!=='all'&&j.dept!==state.dept)return false;
 if(state.compOnly&&!j.comp)return false;
 if(state.status!=='all'&&j.status!==state.status)return false;
 if(!matchEquip(j))return false;
 if(state.q){let h=(j.uid+' '+j.sfi+' '+j.equip+' '+j.desc+' '+j.reg).toLowerCase();if(h.indexOf(state.q.toLowerCase())<0)return false;}
 if(!inRange(j.due))return false;return true;
}
function toast(m){let t=document.getElementById('toast');document.getElementById('toastMsg').textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800);}

/* ════ NAV ════ */
function buildNav(){document.getElementById('railNav').innerHTML=NAV.map(n=>'<div class="rnav '+(state.view===n.id?'on':'')+'" onclick="nav(\''+n.id+'\')"><i class="fa-solid '+n.icon+'"></i>'+n.label+'</div>').join('');}
function nav(id){state.view=id;buildNav();document.querySelectorAll('.view').forEach(v=>v.classList.remove('on'));document.getElementById(id).classList.add('on');
 if(id==='v-jobs')renderJobs();else if(id==='v-dash')renderDash();else if(id==='v-dd')renderDD();else if(id==='v-stores')renderStores();else if(id==='v-kpi')renderKpi();else if(id==='v-hist')renderHist();else if(id==='v-defects')renderDefects();else if(id==='v-certs')renderCerts();else if(id==='v-purch')renderPurch();else if(id==='v-vessel')renderVessel();updateNotifBell();}

/* ════ EQUIPMENT TREE ════ */
function tnRow(level,code,uid,name,hasKids,extra){
 let icon=level==='G'?'fa-folder':level==='M'?'fa-folder-open':level==='S'?'fa-layer-group':level==='I'?'fa-gear':level==='U'?'fa-cube':'fa-puzzle-piece';
 let tw=hasKids?'<span class="tw"><i class="fa-solid fa-caret-right"></i></span>':'<span class="tw"></span>';
 let codeHtml=code?'<span class="tn-code">'+code+'</span>':'';
 return '<div class="tn lvl-'+level+'" data-level="'+level+'" data-code="'+(code||'')+'" data-uid="'+(uid||'')+'" data-name="'+esc(name)+'">'+
   '<div class="tn-row" onclick="tnClick(event,this)">'+tw+'<span class="ti"><i class="fa-solid '+icon+'"></i></span>'+codeHtml+
   '<span class="tn-name" title="'+esc(name)+'">'+name+(extra||'')+'</span>'+(uid?'<span class="tn-uid">'+uid+'</span>':'')+'</div>'+
   '<div class="tn-kids"></div></div>';
}
function esc(s){return String(s).replace(/"/g,'&quot;').replace(/'/g,'&#39;').replace(/</g,'&lt;');}
function buildTree(){document.getElementById('tree').innerHTML=GROUPS.map(g=>tnRow('G',g[1],g[2],g[3],true)).join('');}
function tnClick(e,row){
 e.stopPropagation();
 let tn=row.parentElement,level=tn.dataset.level,code=tn.dataset.code,kids=tn.querySelector('.tn-kids'),caret=row.querySelector('.tw i');
 // selection highlight + filter
 document.querySelectorAll('#tree .tn-row.sel').forEach(x=>x.classList.remove('sel'));row.classList.add('sel');
 selectEquip(code,tn.dataset.name,tn.dataset.uid,level);
 // expand/collapse
 if(!kids)return;
 if(kids.classList.contains('open')){kids.classList.remove('open');if(caret)caret.style.transform='';return;}
 if(!kids.dataset.built){kids.innerHTML=childrenHTML(level,code,tn.dataset.uid,tn.dataset.name);kids.dataset.built='1';}
 if(kids.innerHTML){kids.classList.add('open');if(caret)caret.style.transform='rotate(90deg)';}
}
function childrenHTML(level,code,uid,name){
 if(level==='G')return (MAJ_BY_G[code[0]]||[]).map(m=>tnRow('M',m[1],m[2],m[3],true)).join('');
 if(level==='M')return (SUB_BY_M[code]||[]).map(s=>tnRow('S',s[1],s[2],s[3],(IT_BY_S[s[1]]||[]).length>0)).join('');
 if(level==='S')return (IT_BY_S[code]||[]).map(it=>tnRow('I',it[1],it[2],it[3],true)).join('');
 if(level==='I'){ // → instances (sub-components)
   let n=instanceCount(name);let labelBase=name.replace(/s$/,'');let out='';
   for(let i=1;i<=n;i++){let iuid=uid+'-U'+i;out+=tnRow('U',code+'.'+i,iuid,(n>1?labelBase+' '+i:name+' (unit)'),true,(n>1?' <span class="badge-inst">UNIT '+i+'</span>':''));}
   return out;
 }
 if(level==='U')return partsFor(name).map((p,idx)=>tnRow('P',code+'.P'+String(idx+1).padStart(2,'0'),uid+'-P'+String(idx+1).padStart(2,'0'),p,false)).join('');
 return '';
}
function selectEquip(code,name,uid,level){ehTab="jobs";
 state.equipFilter={code:code,name:name,uid:uid,level:level};
 if(state.view!=='v-jobs')nav('v-jobs');else renderJobs();renderEquipHistory(code);
}
function clearEquip(){state.equipFilter=null;document.querySelectorAll('#tree .tn-row.sel').forEach(x=>x.classList.remove('sel'));renderJobs();document.getElementById('equipHistPanel').style.display='none';}
function treeSearch(q){
 q=(q||'').trim().toLowerCase();
 if(q.length<2){buildTree();return;}
 let hits=[];for(let i=0;i<SFI_INDEX.length&&hits.length<60;i++){let e=SFI_INDEX[i];if(e.name.toLowerCase().indexOf(q)>=0||String(e.code).indexOf(q)>=0||e.uid.toLowerCase().indexOf(q)>=0)hits.push(e);}
 document.getElementById('tree').innerHTML=hits.length?hits.map(e=>tnRow(String(e.code).indexOf('.')>=0?'I':'S',e.code,e.uid,e.name,String(e.code).indexOf('.')>=0)).join(''):'<div style="padding:14px;color:let(--text3);font-size:12px">No register match.</div>';
}

/* ════ JOB MANAGER ════ */
function buildFilters(){
 if(!document.getElementById('deptChips'))return;
 document.getElementById('deptChips').innerHTML='<div class="chip '+(state.dept==='all'?'on':'')+'" onclick="setDept(\'all\')">All depts</div>'+DEPTS.map(x=>'<div class="chip dept-'+x.id+' '+(state.dept===x.id?'on':'')+'" onclick="setDept(\''+x.id+'\')"><span class="dot dot-'+x.id+'"></span>'+x.label+'</div>').join('');
 let presets=[['all','All dates'],['today','Today'],['7d','7 days'],['30d','30 days'],['90d','90 days']];
 document.getElementById('presetRow').innerHTML=presets.map(p=>'<div class="preset '+(state.preset===p[0]?'on':'')+'" onclick="setPreset(\''+p[0]+'\')">'+p[1]+'</div>').join('');
 let ss=document.getElementById('statusSel');if(ss.options.length===0)ss.innerHTML=STATUSES.map(s=>'<option value="'+s.id+'">'+s.label+'</option>').join('');ss.value=state.status;
 document.getElementById('compChip').classList.toggle('on',state.compOnly);
 let ecr=document.getElementById('equipContextRow');
 if(state.equipFilter){ecr.style.display='';document.getElementById('equipContext').innerHTML='<i class="fa-solid fa-filter"></i> Filtered to <b>'+state.equipFilter.name+'</b> '+(state.equipFilter.code?'<span class="sfi">'+state.equipFilter.code+'</span>':'')+(state.equipFilter.uid?' <span class="uid">'+state.equipFilter.uid+'</span>':'')+'<span class="ec-clear" onclick="clearEquip()">clear ✕</span>';}
 else ecr.style.display='none';
}
function setDept(id){state.dept=id;renderJobs();}
function onSearch(v){state.q=v;renderJobs();}
function onStatus(v){state.status=v;renderJobs();}
function toggleComp(){state.compOnly=!state.compOnly;renderJobs();}
function setPreset(p){state.preset=p;if(p==='all'){state.from=null;state.to=null;}else if(p==='today'){state.from=TODAY;state.to=TODAY;}else{state.from=TODAY;state.to=addDays(TODAY,p==='7d'?7:p==='30d'?30:90);}syncDates();renderJobs();}
function onDateInput(){state.from=/* dom */||null;state.to=/* dom */||null;state.preset=null;renderJobs();}
function syncDates(){/* dom */=state.from||'';/* dom */=state.to||'';}
function jobRow(j){let tm=TYPEMETA[j.type]||{label:j.type,icon:'fa-wrench'},over=j.status==='overdue';
 return '<tr class="crit-'+j.crit+'"><td><div class="uid">'+j.uid+'</div><div style="margin-top:3px"><span class="sfi">SFI '+j.sfi+'</span></div></td>'+
  '<td><div class="equip">'+j.equip+'<small>'+j.desc+'</small></div></td>'+
  '<td><span class="type-tag tt-'+j.type+'"><i class="fa-solid '+tm.icon+'"></i>'+tm.label+'</span>'+(j.rh?'<div class="rhline">'+j.rh+'</div>':'')+'</td>'+
  '<td><span class="dept-tag dt-'+j.dept+'">'+DEPTLABEL[j.dept]+'</span></td>'+
  '<td><span class="reg">'+j.reg+'</span>'+(j.comp?'<div><span class="comp-badge">STATUTORY</span></div>':'')+(j.reqRequired?'<div><span class="req-badge">REQ ON CLOSE</span></div>':'')+'</td>'+
  '<td><span class="rank">'+j.rank+'</span></td>'+
  '<td><span class="due" style="'+(over?'color:let(--rd)':'')+'">'+fmtDue(j.due)+(over?'<small>overdue</small>':'')+'</span></td>'+
  '<td><span class="status st-'+j.status+'">'+(j.status==='done'?'Closed':j.status==='partial'?'Partial':cap(j.status))+'</span></td>'+
  '<td>'+(j.status==='done'?'<button class="act-btn" onclick="openJob(\''+j.uid+'\')">View</button>':'<button class="act-btn" onclick="openJob(\''+j.uid+'\')"><i class="fa-solid fa-clipboard-check"></i> Close out</button>')+'</td></tr>';
}
function renderJobs(){
 if(window._jobsBackup||window._jobsBackupDL)return;
 buildFilters();
 let list=JOBS.filter(passes);
 let order={overdue:0,due:1,scheduled:2,deferred:3,done:4};
 list.sort((a,b)=>order[a.status]!==order[b.status]?order[a.status]-order[b.status]:(a.due<b.due?-1:1));
 let body=document.getElementById('jobBody'),empty=document.getElementById('emptyState');
 if(!list.length){body.innerHTML='';empty.style.display='block';}else{empty.style.display='none';body.innerHTML=list.map(jobRow).join('');}
 let rt=(!state.from&&!state.to)?'all dates':((state.from?fmtDue(state.from):'…')+' → '+(state.to?fmtDue(state.to):'…'));
 document.getElementById('listMeta').innerHTML='<b>'+list.length+'</b> jobs · '+(state.dept==='all'?'all depts':DEPTLABEL[state.dept])+' · '+rt;
 // kpi
 let over=list.filter(j=>j.status==='overdue').length,crit=list.filter(j=>j.crit==='critical').length,comp=list.filter(j=>j.comp).length,due=list.filter(j=>j.status==='due'||j.status==='overdue').length,done=list.filter(j=>j.status==='done').length;
 let k=[['t-total',list.length,'In view'],['t-over',over,'Overdue'],['t-due',due,'Open'],['t-crit',crit,'Critical'],['t-comp',comp,'Compliance'],['t-done',done,'Closed']];
 document.getElementById('kpiStrip').innerHTML=k.map(x=>'<div class="kpi '+x[0]+'"><div class="v">'+x[1]+'</div><div class="l">'+x[2]+'</div></div>').join('');
}

/* ════ CLOSE-OUT PROFORMA ════ */
function openJob(uid){
 let j=JOBS.find(x=>x.uid===uid);if(!j)return;let done=j.status==='done';let co=j.closeout||{};
 let h='<div class="modal-h"><h3><i class="fa-solid '+(TYPEMETA[j.type]||{icon:'fa-wrench'}).icon+'"></i> '+(done?'Closed Job — ':'Close-out — ')+j.equip+'</h3><span class="modal-x" onclick="closeModal(\'m-job\')">&times;</span></div><div class="modal-b">';
 h+='<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:11px"><span class="uid">'+j.uid+'</span><span class="sfi">SFI '+j.sfi+'</span><span class="dept-tag dt-'+j.dept+'">'+DEPTLABEL[j.dept]+'</span><span class="status st-'+j.status+'">'+(done?'Closed':cap(j.status))+'</span></div>';
 h+='<p style="font-size:13px;color:let(--text2);margin-bottom:8px">'+j.desc+'</p>';
 h+='<div class="fgrid"><div class="fg"><label>Type</label><div>'+(TYPEMETA[j.type]||{label:j.type}).label+'</div></div><div class="fg"><label>Due</label><div>'+fmtDue(j.due)+'</div></div><div class="fg"><label>Compliance</label><div class="reg">'+j.reg+'</div></div><div class="fg"><label>Assigned to rank</label><div><b>'+j.rank+'</b> (by '+assignedBy(j.dept)+')</div></div>'+(j.rh?'<div class="fg full"><label>Running hours / reading</label><div class="rhline" style="font-size:12px">'+j.rh+'</div></div>':'')+'</div>';
 // work instructions
 h+='<div class="fg full"><label><i class="fa-solid fa-list-ol"></i> Work instructions</label><ol class="instr-list">'+(j.instr||[]).map(s=>'<li>'+s+'</li>').join('')+'</ol></div>';
 if(done){
  let resultBadgeClass=co.result?(co.result.indexOf('Fail')>=0?'rb-fail':co.result.indexOf('Conditional')>=0?'rb-cond':co.result.indexOf('remarks')>=0?'rb-warn':'rb-pass'):'';
  h+='<div class="alertbox ab-info" style="margin-top:12px"><i class="fa-solid fa-circle-check"></i><div>Closed '+fmtDue(co.date||TODAY)+' by <b>'+(co.crew||'—')+'</b> ('+(co.crewUid||'—')+')'+(co.req?' · REQ <b>'+co.req+'</b>':'')+'.'
  +(co.result?'<div style="margin-top:6px"><span class="result-badge '+resultBadgeClass+'"><i class="fa-solid '+(resultBadgeClass==='rb-fail'?'fa-xmark':'fa-check')+'"></i> '+co.result+'</span></div>':'')
  +(co.evidenceCount?'<div class="evidence-closed"><i class="fa-solid fa-paperclip"></i> '+co.evidenceCount+' file(s) attached as evidence</div>':'')
  +(co.verified?'<div class="verify-closed"><i class="fa-solid fa-shield-check"></i> Verified '+fmtDue(co.date||TODAY)+'</div>':'')
  +'<br>'+(co.notes||'')+'</div></div>';
 } else {
  h+='<div style="border-top:1px solid let(--border);margin:13px 0 10px"></div><div class="section-title" style="font-size:13px"><i class="fa-solid fa-clipboard-check"></i> Close-out proforma</div>';
  h+='<div class="fgrid">'+
    '<div class="fg"><label>Crew name <span class="req">*</span></label><input id="co-crew" placeholder="e.g. J. Halvorsen"></div>'+
    '<div class="fg"><label>Crew UID <span class="req">*</span></label><input id="co-uid" placeholder="e.g. SEA-4471"></div>'+
    '<div class="fg full" id="co-req-wrap" style="display:'+(j.reqRequired?'block':'none')+'"><label>Requisition Number <span class="req">*</span> — required for parts tracking</label><input id="co-req" placeholder="e.g. REQ-2026-0XXX"></div>'+
    '<div class="fg full"><label>Work performed / findings <span class="req">*</span></label><textarea id="co-notes" rows="3" placeholder="What was done, measurements taken, parts used, result…"></textarea></div>'+
    '<div class="fg full"><label>Spares used (optional)</label><input id="co-parts" placeholder="e.g. SP-601-001 ×1"></div>'+
    '<div class="fg full"><label>Result / Outcome <span class="req">*</span></label><select id="co-result" class="sel" style="width:100%;padding:8px" onchange="coResultChange(this.value)"><option value="">— Select result —</option><option value="Completed">Completed — job done satisfactorily</option><option value="Partial">Partial — parts/follow-up required (REQ mandatory)</option></select></div>'+
    '<div class="fg full"><label><i class="fa-solid fa-camera"></i> Evidence / Photos'+(j.comp?' <span class="ev-required">★ Required for statutory compliance job</span>':'')+'</label><div class="evidence-area" id="co-evidence-area"><label class="evidence-label" for="co-evidence"><i class="fa-solid fa-cloud-arrow-up"></i> Choose files (photos, PDFs)</label><input type="file" id="co-evidence" multiple accept="image/*,.pdf" onchange="previewEvidence(this)"><div class="evidence-preview" id="co-evidence-preview"></div><div class="ev-counter" id="co-evidence-counter"><i class="fa-solid fa-paperclip"></i> <span id="co-evidence-count">0</span> file(s) attached</div></div></div>'+
    '<div class="verify-check"><input type="checkbox" id="co-verify"><label for="co-verify">I confirm the work was performed as described and evidence is accurate <span class="req">*</span></label></div>'+
    '<div class="fg full" style="margin-top:10px"><label><i class="fa-solid fa-anchor"></i> Disposition</label><select id="co-disposition" class="sel" style="width:100%;padding:8px" onchange="coDispositionChange(this.value)"><option value="close">Close job — completed</option><option value="partial">Partial close — incomplete, escalate</option><option value="defer">Defer to DMO — carry forward to Dry Dock</option></select></div>'+
    '<div class="fg full" id="co-partial-wrap" style="display:none"><label><i class="fa-solid fa-exclamation-triangle" style="color:#E65100"></i> Reason for partial close <span class="req">*</span></label><select id="co-partial-reason" class="sel" style="width:100%;padding:8px"><option value="">— Select reason —</option><option value="spares">Spares / parts not on board</option><option value="specialist">Specialist / shore service required</option><option value="weather">Weather conditions — unsafe to continue</option><option value="time">Insufficient time — higher priority work</option><option value="access">Equipment access restricted</option><option value="tools">Special tools not available</option><option value="other">Other (specify below)</option></select></div>'+
    '<div class="fg full" id="co-partial-details-wrap" style="display:none"><label>Additional details <span class="req">*</span></label><textarea id="co-partial-details" rows="2" placeholder="Describe remaining work, expected parts, estimated completion…"></textarea></div>'+
  '</div>';
  h+='<div class="signoff"><div class="so done"><div class="so-l">Assigned by</div><div class="so-v">'+assignedBy(j.dept)+'</div><div class="so-s">✓ set</div></div><div class="so pending"><div class="so-l">Executed by</div><div class="so-v">crew on close</div><div class="so-s">pending</div></div><div class="so pending"><div class="so-l">Verified by</div><div class="so-v">'+verifiedBy(j.dept)+'</div><div class="so-s">on close</div></div></div>';
 }
 h+='</div><div class="modal-f">';
 if(!done){h+='<button class="btn-line" onclick="closeModal(\'m-job\')">Cancel</button><button class="btn-ok green" onclick="closeOut(\''+uid+'\')"><i class="fa-solid fa-circle-check"></i> Close out job</button>';}
 else {h+='<button class="btn-ok" onclick="closeModal(\'m-job\')">Close</button>';}
 h+='</div>';
 document.getElementById('jobModal').innerHTML=h;openModal('m-job');
}
function coResultChange(val){
 let reqWrap=document.getElementById('co-req-wrap');
 if(reqWrap){
  if(val==='Partial'){reqWrap.style.display='block';}
  else{reqWrap.style.display='none';}
 }
}
function coDispositionChange(val){
 let pw=document.getElementById('co-partial-wrap');
 let pd=document.getElementById('co-partial-details-wrap');
 if(pw){pw.style.display=val==='partial'?'block':'none';}
 if(pd){pd.style.display=val==='partial'?'block':'none';}
}
function closeOut(uid){
 let j=JOBS.find(x=>x.uid===uid);if(!j)return;
 let crew=val('co-crew'),cuid=val('co-uid'),notes=val('co-notes'),parts=val('co-parts'),req=j.reqRequired?val('co-req'):'',result=val('co-result');
 let evInput=document.getElementById('co-evidence');let evCount=evInput&&evInput.files?evInput.files.length:0;
 let verified=document.getElementById('co-verify')&&document.getElementById('co-verify').checked;
 let bad=false;
 [['co-crew',crew],['co-uid',cuid],['co-notes',notes]].forEach(p=>{let el=document.getElementById(p[0]);if(el){el.classList.toggle('err',!p[1].trim());if(!p[1].trim())bad=true;}});
 if(reqNeeded&&!req.trim()){let re=document.getElementById('co-req');if(re){re.classList.add('err');}bad=true;toast('Requisition number is required for partial completion.');}
 if(!result){let rs=document.getElementById('co-result');if(rs)rs.style.borderColor='let(--rd)';bad=true;}else{let rs=document.getElementById('co-result');if(rs)rs.style.borderColor='';}
 if(j.comp&&evCount===0){let ea=document.getElementById('co-evidence-area');if(ea)ea.style.borderColor='let(--rd)';toast('Evidence is mandatory for statutory compliance jobs. Attach photos or documents.');return;}
 if(!verified){toast('You must confirm the verification checkbox before closing out.');return;}
 if(bad){toast(j.reqRequired&&!req.trim()?'Requisition number required.':'All required fields must be filled — crew, notes, and result.');return;}
 let disposition=val('co-disposition')||'close';
 if(disposition==='partial'){
  let pReason=val('co-partial-reason');let pDetails=val('co-partial-details');
  if(!pReason){let pr=document.getElementById('co-partial-reason');if(pr)pr.style.borderColor='let(--rd)';toast('Select a reason for partial close.');return;}
  if(!pDetails.trim()){let pd=document.getElementById('co-partial-details');if(pd)pd.classList.add('err');toast('Provide details for partial close.');return;}
  let reasonLabels={spares:'Spares/parts not on board',specialist:'Specialist/shore service required',weather:'Weather conditions',time:'Insufficient time',access:'Equipment access restricted',tools:'Special tools not available',other:'Other'};
  j.status='partial';j.closeout={crew:crew+' / '+cuid,crewUid:cuid,crewName:crew,req:req,notes:notes,parts:parts,date:TODAY,result:'Partial',evidenceCount:evCount,verified:true,partial:true,partialReason:pReason,partialReasonLabel:reasonLabels[pReason]||pReason,partialDetails:pDetails};
  addPartialNotifications(j,reasonLabels[pReason]||pReason,pDetails);
 }
 else if(disposition==='defer'){deferDMO(uid);j.status='deferred';j.closeout={crew:crew+' / '+cuid,crewUid:cuid,crewName:crew,req:req,notes:notes,parts:parts,date:TODAY,result:result,evidenceCount:evCount,verified:true,deferred:true};}
 else{j.status='done';j.closeout={crew:crew+' / '+cuid,crewUid:cuid,crewName:crew,req:req,notes:notes,parts:parts,date:TODAY,result:result,evidenceCount:evCount,verified:true};}
 if(j.planId){let _p=MAINT_PLANS.find(function(p){return p.id===j.planId;});if(_p){_p.lastDate=TODAY;if(_p.intType==='hours'&&EQUIP_HOURS[_p.equipUid]){_p.lastHours=EQUIP_HOURS[_p.equipUid].current;}refreshJobsFromPlans();}}
 HISTORY.push({equip:j.equip,sfi:j.sfi,uid:'CDX/'+j.dept.toUpperCase()+'/'+j.sfi,date:TODAY,jobUid:j.uid,task:j.equip+' — '+j.desc,type:j.type,by:crew+' / '+cuid,result:result,parts:parts||'—',req:req||'—',evidence:evCount?evCount+' file(s)':'Close-out proforma'});
 closeModal('m-job');if(state.equipFilter)renderEquipHistory(state.equipFilter.code);toast('Job '+uid+' closed — '+result+' · '+evCount+' evidence file(s) · verified by '+verifiedBy(j.dept));
 renderJobs();
}
function previewEvidence(input){let preview=document.getElementById('co-evidence-preview');let counter=document.getElementById('co-evidence-counter');let countEl=document.getElementById('co-evidence-count');let area=document.getElementById('co-evidence-area');if(!input.files||!input.files.length){preview.innerHTML='';counter.style.display='none';if(area)area.classList.remove('has-files');return;}counter.style.display='block';countEl.textContent=input.files.length;if(area){area.classList.add('has-files');area.style.borderColor='';}preview.innerHTML='';for(let i=0;i<input.files.length;i++){(function(file){if(file.type.startsWith('image/')){let reader=new FileReader();reader.onload=function(e){let img=document.createElement('img');img.src=e.target.result;img.className='ev-thumb';img.title=file.name;preview.appendChild(img);};reader.readAsDataURL(file);}else{let div=document.createElement('div');div.className='ev-file';div.innerHTML='<i class="fa-solid fa-file-pdf" style="color:let(--rd)"></i> '+file.name;preview.appendChild(div);}})(input.files[i]);}}
function val(id){let e=document.getElementById(id);return e?e.value:'';}
function deferDMO(uid){
 let j=JOBS.find(x=>x.uid===uid);if(!j)return;
 let ddUid='CDX/DMO/2028-'+String(DDITEMS.length+1).padStart(4,'0');
 let laneMap={engine:'Engine room',deck:'Dock floor',elec:'Engine room',bridge:'Accommodation',catering:'Accommodation',shared:'Workshop'};
 let lane=laneMap[j.dept]||'Workshop';
 DDITEMS.push({uid:ddUid,kind:'dmo',source:'Deferred PM — '+j.uid,equip:j.equip,sfi:j.sfi,lane:lane,start:1,dur:2,cost:'€ TBD',status:'Pool'});
 j.status='deferred';j.deferredTo=ddUid;
 closeModal('m-job');updateDDRail();toast(j.equip+' deferred to Dry Dock as '+ddUid+' — will compile into a DWO for the dry-dock spec.');
 renderJobs();
}

/* ════ RAISE DEFECT ════ */
let raiseSel=null;
function searchEquip(q){let box=document.getElementById('r-equip-results');q=(q||'').trim().toLowerCase();raiseSel=null;document.getElementById('r-equip-resolved').innerHTML='';
 if(q.length<2){box.style.display='none';box.innerHTML='';return;}
 let hits=[];for(let i=0;i<SFI_INDEX.length&&hits.length<30;i++){let e=SFI_INDEX[i];if(e.name.toLowerCase().indexOf(q)>=0||String(e.code).indexOf(q)>=0)hits.push(e);}
 box.style.display='block';box.innerHTML=hits.length?hits.map(e=>'<div class="eq-opt" onclick="pickEquip(\''+e.code+'\')"><span class="sfi">'+e.code+'</span> '+e.name+' <small>'+(e.iso||'')+'</small></div>').join(''):'<div class="eq-empty">No register match — free text logs against SFI 9xx.</div>';
}
function pickEquip(code){let e=SFI_INDEX.filter(x=>x.code===code)[0];if(!e)return;raiseSel={code:e.code,uid:e.uid,name:e.name,iso:e.iso,dept:deptFromSFI(e.code,e.name)};
 /* dom */=e.name;document.getElementById('r-equip-results').style.display='none';/* dom */=raiseSel.dept;
 document.getElementById('r-equip-resolved').innerHTML='<i class="fa-solid fa-circle-check"></i> Resolved: <span class="sfi">SFI '+e.code+'</span> · <span class="uid">'+e.uid+'</span> · '+(e.iso||'—')+' · dept <b>'+DEPTLABEL[raiseSel.dept]+'</b>';
}
function openRaise(){
 /* dom */=TODAY;
 let grpSel=document.getElementById('r-grp');
 grpSel.innerHTML='<option value="">— Select SFI Group —</option>'+GROUPS.map(function(g){return '<option value="'+g[1]+'">'+g[1]+' — '+g[3]+'</option>';}).join('');
 document.getElementById('r-maj').style.display='none';
 document.getElementById('r-sub').style.display='none';
 document.getElementById('r-item').style.display='none';
 document.getElementById('r-equip-resolved').innerHTML='';
 raiseSel=null;
 openModal('m-raise');
}
let defectSeq=92;
function raisePickGrp(val){
 raiseSel=null;document.getElementById('r-equip-resolved').innerHTML='';
 let maj=document.getElementById('r-maj'),sub=document.getElementById('r-sub'),item=document.getElementById('r-item');
 sub.style.display='none';item.style.display='none';
 if(!val){maj.style.display='none';return;}
 let majors=MAJ_BY_G[val[0]]||[];
 maj.innerHTML='<option value="">— Select Major —</option>'+majors.map(function(m){return '<option value="'+m[1]+'">'+m[1]+' — '+m[3]+'</option>';}).join('');
 maj.style.display='block';
 /* dom */=deptFromSFI(val,'');
}
function raisePickMaj(val){
 raiseSel=null;document.getElementById('r-equip-resolved').innerHTML='';
 let sub=document.getElementById('r-sub'),item=document.getElementById('r-item');
 item.style.display='none';
 if(!val){sub.style.display='none';return;}
 let subs=SUB_BY_M[val]||[];
 if(subs.length){
  sub.innerHTML='<option value="">— Select Sub-Group —</option>'+subs.map(function(s){return '<option value="'+s[1]+'">'+s[1]+' — '+s[3]+'</option>';}).join('');
  sub.style.display='block';
 }else{sub.style.display='none';}
 let m=(MAJ_BY_G[val[0]]||[]).find(function(x){return x[1]===val;});
 if(m){raiseSel={code:m[1],uid:m[2],name:m[3],dept:deptFromSFI(m[1],m[3])};/* dom */=raiseSel.dept;
  document.getElementById('r-equip-resolved').innerHTML='<i class="fa-solid fa-circle-check" style="color:let(--gn)"></i> <span class="sfi">SFI '+m[1]+'</span> · <span class="uid">'+m[2]+'</span> · '+m[3];}
}
function raisePickSub(val){
 let item=document.getElementById('r-item');
 if(!val){item.style.display='none';return;}
 let items=IT_BY_S[val]||[];
 if(items.length){
  item.innerHTML='<option value="">— Select Item (optional) —</option>'+items.map(function(it){return '<option value="'+it[1]+'">'+it[1]+' — '+it[3]+'</option>';}).join('');
  item.style.display='block';
 }else{item.style.display='none';}
 let s=(SUB_BY_M[/* dom */]||[]).find(function(x){return x[1]===val;});
 if(s){raiseSel={code:s[1],uid:s[2],name:s[3],dept:deptFromSFI(s[1],s[3])};/* dom */=raiseSel.dept;
  document.getElementById('r-equip-resolved').innerHTML='<i class="fa-solid fa-circle-check" style="color:let(--gn)"></i> <span class="sfi">SFI '+s[1]+'</span> · <span class="uid">'+s[2]+'</span> · '+s[3];}
}
function raisePickItem(val){
 if(!val)return;
 let sub=/* dom */;
 let it=(IT_BY_S[sub]||[]).find(function(x){return x[1]===val;});
 if(it){raiseSel={code:it[1],uid:it[2],name:it[3],iso:it[4]||'',dept:deptFromSFI(it[1],it[3])};/* dom */=raiseSel.dept;
  document.getElementById('r-equip-resolved').innerHTML='<i class="fa-solid fa-circle-check" style="color:let(--gn)"></i> <span class="sfi">SFI '+it[1]+'</span> · <span class="uid">'+it[2]+'</span> · '+it[3]+' <small>'+(it[4]||'')+'</small>';}
}

function submitRaise(){
 let equip=raiseSel?raiseSel.name:'Unspecified equipment',dept=val('r-dept'),sev=val('r-sev'),desc=val('r-desc').trim()||'Defect reported.',by=val('r-by').trim()||'Crew',due=val('r-due')||TODAY,regf=val('r-reg'),src=val('r-src'),toDD=document.getElementById('r-dd').checked;
 let sel=raiseSel;if(sel)dept=sel.dept;
 defectSeq++;let defUid='CDX/DEF/202606-'+String(defectSeq).padStart(4,'0');
 let jobUid='CDX/JOB/26-07'+String(JOBS.filter(j=>j.type==='corrective').length+1).padStart(2,'0');
 let sfiGuess=sel?sel.code:'9xx';
 let nj={uid:jobUid,sfi:sfiGuess,equip:sel?sel.name:equip,desc:src+' — '+desc,type:'corrective',dept:dept,rank:assignedBy(dept),crit:sev,comp:!!regf,reg:regf?(regf+' — defect'):'ISM 10.2 — Defect',due:due,rh:'',status:(sev==='critical'?'overdue':'due'),defect:defUid};
 nj.instr=instrFor(nj);nj.reqRequired=true;JOBS.push(nj);
 DEFECTS.push({uid:defUid,job:jobUid,equip:nj.equip,dept:dept,sev:sev,by:by,date:TODAY});
 if(toDD){DDITEMS.push({uid:'CDX/DWO/2028-'+String(DDITEMS.length+1).padStart(4,'0'),kind:'dwo',source:'Defect '+defUid,equip:nj.equip,sfi:sfiGuess,lane:'Workshop',start:1,dur:3,cost:'€ TBD',status:'Pool'});updateDDRail();}
 closeModal('m-raise');raiseSel=null;/* dom */='';/* dom */='';document.getElementById('r-equip-resolved').innerHTML='';document.getElementById('r-dd').checked=false;
 toast('Defect '+defUid+' logged · corrective job '+jobUid+' created'+(sev==='critical'?' · Master + Port Eng. notified':'')+(toDD?' · DWO candidate added':''));
 nav('v-jobs');
}

/* ════ DASHBOARD ════ */
function card(c,h4,v,sub){return '<div class="kpi-card '+c+'"><h4>'+h4+'</h4><div class="value">'+v+'</div><div class="sub">'+sub+'</div></div>';}
function renderDash(){
 let today=JOBS.filter(j=>j.due===TODAY),overdue=JOBS.filter(j=>j.status==='overdue'),week=JOBS.filter(j=>j.due>=TODAY&&j.due<=addDays(TODAY,7)),rh=JOBS.filter(j=>j.type==='runhours'),comp=JOBS.filter(j=>j.comp),done=JOBS.filter(j=>j.status==='done').length;
 let pct=Math.round(done/Math.max(1,done+overdue.length)*100);
 let h='<div class="section-title"><i class="fa-solid fa-gauge-high"></i> PMS Dashboard <span class="sub">MV Nordic Aurora · '+fmtDue(TODAY)+'</span></div>';
 h+='<div class="kpi-grid">'+card('green','PMS Compliance %',pct+'%','Closed on-time / scheduled')+card('red','Overdue',overdue.length,overdue.filter(j=>j.crit==='critical').length+' critical')+card('blue','Today',today.length,'Daily & scheduled')+card('amber','Next 7 days',week.length,'All departments')+card('teal','Compliance items',comp.length,'SOLAS / MARPOL / Class / ISM')+card('purple','Running-hours',rh.length,'Counter-driven')+'</div>';
 h+='<div class="card"><div class="ch"><h3><i class="fa-solid fa-triangle-exclamation" style="color:let(--rd)"></i> Overdue — immediate action</h3></div><div style="overflow-x:auto"><table><thead><tr><th>Job UID</th><th>Equipment (SFI)</th><th>Type</th><th>Dept</th><th>Due</th><th>Assigned</th><th></th></tr></thead><tbody>'+overdue.map(j=>'<tr class="crit-'+j.crit+'"><td><span class="uid">'+j.uid+'</span></td><td><div class="equip">'+j.equip+'</div><span class="sfi">SFI '+j.sfi+'</span></td><td><span class="type-tag tt-'+j.type+'"><i class="fa-solid '+TYPEMETA[j.type].icon+'"></i>'+TYPEMETA[j.type].label+'</span></td><td><span class="dept-tag dt-'+j.dept+'">'+DEPTLABEL[j.dept]+'</span></td><td><span class="due" style="color:let(--rd)">'+fmtDue(j.due)+'</span></td><td><span class="rank">'+j.rank+'</span></td><td><button class="act-btn" onclick="openJob(\''+j.uid+'\')">Close out</button></td></tr>').join('')+'</tbody></table></div></div>';
 h+='<div class="card"><div class="ch"><h3><i class="fa-solid fa-gauge-high"></i> Running-hours triggers</h3></div><div style="overflow-x:auto"><table><thead><tr><th>Equipment</th><th>SFI</th><th>Counter / next</th><th>Projected</th><th>Status</th></tr></thead><tbody>'+rh.map(j=>'<tr><td><strong>'+j.equip+'</strong></td><td><span class="sfi">'+j.sfi+'</span></td><td class="rhline" style="font-size:11px">'+j.rh+'</td><td>'+fmtDue(j.due)+'</td><td><span class="s
