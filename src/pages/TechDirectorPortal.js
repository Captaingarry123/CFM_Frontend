import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const TECH_DIRECTOR_HTML = String.raw`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DexCentral ? Technical Director Portal</title>
<style>
:root{
  --pri:#0F172A;--pri-l:#1E293B;--acc:#0EA5E9;--acc-h:#0284C7;--acc-s:#E0F2FE;
  --ok:#10B981;--ok-bg:#D1FAE5;--warn:#F59E0B;--warn-bg:#FEF3C7;
  --err:#EF4444;--err-bg:#FEE2E2;--info:#6366F1;--info-bg:#EEF2FF;
  --txt:#1E293B;--txt-l:#64748B;--txt-m:#94A3B8;--bdr:#E2E8F0;--bg:#F8FAFC;--wh:#FFFFFF;
  --appr:#8B5CF6;--appr-bg:#EDE9FE;--view-c:#06B6D4;--view-bg:#CFFAFE;
  --sb-w:260px;--hd-h:60px;
}
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--txt);font-size:13px;}
::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:var(--bdr);border-radius:4px;}
.hdr{position:fixed;top:0;left:0;right:0;height:var(--hd-h);background:var(--pri);color:#fff;display:flex;align-items:center;padding:0 20px;z-index:100;justify-content:space-between;}
.hdr-l{display:flex;align-items:center;gap:12px;}
.hdr-logo{width:34px;height:34px;background:var(--acc);border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;}
.hdr-t{font-size:16px;font-weight:600;}
.hdr-st{font-size:11px;color:var(--txt-m);}
.hdr-r{display:flex;align-items:center;gap:14px;}
.hdr-badge{background:var(--acc);padding:3px 10px;border-radius:16px;font-size:10px;font-weight:700;letter-spacing:.5px;}
.hdr-ic{width:34px;height:34px;border-radius:8px;background:var(--pri-l);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--txt-m);font-size:16px;}
.hdr-ic:hover{background:#334155;}
.avatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--acc),var(--info));display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;cursor:pointer;}
.sb{position:fixed;top:var(--hd-h);left:0;bottom:0;width:var(--sb-w);background:var(--wh);border-right:1px solid var(--bdr);z-index:90;display:flex;flex-direction:column;}
.sb-scroll{flex:1;overflow-y:auto;padding:12px 0;}
.sb-footer{border-top:1px solid var(--bdr);padding:8px 0;flex-shrink:0;}
.sb-logout{color:var(--err)!important;border-left-color:transparent!important;}
.sb-logout:hover{background:var(--err-bg)!important;color:#DC2626!important;}
.sb-sec{margin-bottom:4px;}
.sb-sec-t{padding:8px 16px;font-size:9px;font-weight:700;color:var(--txt-m);text-transform:uppercase;letter-spacing:1.2px;}
.sb-item{display:flex;align-items:center;gap:8px;padding:8px 16px;cursor:pointer;transition:all .12s;color:var(--txt-l);border-left:3px solid transparent;font-size:12.5px;}
.sb-item:hover{background:var(--bg);color:var(--txt);}
.sb-item.active{background:var(--acc-s);color:var(--acc);border-left-color:var(--acc);font-weight:600;}
.sb-item .ic{width:18px;text-align:center;font-size:14px;flex-shrink:0;}
.sb-item .lb{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sb-item .tg{font-size:8px;font-weight:700;padding:2px 5px;border-radius:3px;letter-spacing:.3px;flex-shrink:0;}
.tg-f{background:var(--ok-bg);color:var(--ok);}.tg-v{background:var(--view-bg);color:var(--view-c);}
.tg-a{background:var(--appr-bg);color:var(--appr);}
.mn{margin-left:var(--sb-w);margin-top:var(--hd-h);padding:20px 28px;min-height:calc(100vh - var(--hd-h));}
.bc{font-size:12px;color:var(--txt-m);margin-bottom:14px;}
.bc a{color:var(--acc);text-decoration:none;}.bc span{margin:0 6px;}
.ph{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;}
.ph h1{font-size:22px;font-weight:700;letter-spacing:-.3px;}
.ph p{font-size:12px;color:var(--txt-l);margin-top:3px;}
.ph-act{display:flex;gap:8px;}
.btn{padding:8px 16px;border-radius:7px;font-size:12px;font-weight:600;cursor:pointer;border:none;transition:all .15s;display:inline-flex;align-items:center;gap:5px;}
.btn-p{background:var(--acc);color:#fff;}.btn-p:hover{background:var(--acc-h);}
.btn-o{background:var(--wh);color:var(--txt);border:1px solid var(--bdr);}.btn-o:hover{border-color:var(--acc);color:var(--acc);}
.btn-ok{background:var(--ok);color:#fff;}.btn-err{background:var(--err);color:#fff;}
.btn-sm{padding:5px 10px;font-size:11px;border-radius:5px;}
.btn-approve-sm{background:var(--ok-bg);color:var(--ok);border:none;padding:5px 10px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer;}
.btn-reject-sm{background:var(--err-bg);color:var(--err);border:none;padding:5px 10px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer;}
.tabs{display:flex;gap:0;border-bottom:2px solid var(--bdr);margin-bottom:20px;flex-wrap:wrap;}
.tab{padding:9px 16px;font-size:12.5px;font-weight:500;color:var(--txt-l);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-2px;transition:all .12s;white-space:nowrap;}
.tab:hover{color:var(--txt);}.tab.active{color:var(--acc);border-bottom-color:var(--acc);font-weight:600;}
.tab-content{display:none;}.tab-content.active{display:block;}
.card{background:var(--wh);border-radius:10px;border:1px solid var(--bdr);padding:20px;margin-bottom:16px;}
.card-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;}
.card-h h3{font-size:14px;font-weight:600;}.card-h .va{font-size:11px;color:var(--acc);cursor:pointer;}
.kpi-g{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;}
.kpi{background:var(--wh);border-radius:10px;padding:16px;border:1px solid var(--bdr);}
.kpi .kl{font-size:10px;color:var(--txt-m);font-weight:600;text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px;}
.kpi .kv{font-size:24px;font-weight:700;}.kpi .kc{font-size:11px;margin-top:4px;font-weight:600;}
.kc-up{color:var(--ok);}.kc-dn{color:var(--err);}.kc-n{color:var(--warn);}
.tbl-w{overflow-x:auto;}
table{width:100%;border-collapse:collapse;}
th{text-align:left;padding:9px 12px;font-size:10px;font-weight:600;color:var(--txt-m);text-transform:uppercase;letter-spacing:.5px;background:var(--bg);border-bottom:1px solid var(--bdr);}
td{padding:10px 12px;font-size:12.5px;border-bottom:1px solid var(--bdr);}
tr:hover td{background:#F1F5F9;}
.st{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:16px;font-size:10px;font-weight:600;}
.st-d{width:5px;height:5px;border-radius:50%;}
.st-ok{background:var(--ok-bg);color:var(--ok);}.st-ok .st-d{background:var(--ok);}
.st-err{background:var(--err-bg);color:var(--err);}.st-err .st-d{background:var(--err);}
.st-warn{background:var(--warn-bg);color:var(--warn);}.st-warn .st-d{background:var(--warn);}
.st-info{background:var(--info-bg);color:var(--info);}.st-info .st-d{background:var(--info);}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.form-grid-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;}
.fg{margin-bottom:14px;}
.fg label{display:block;font-size:11px;font-weight:600;color:var(--txt-l);margin-bottom:5px;text-transform:uppercase;letter-spacing:.3px;}
.fg input,.fg select,.fg textarea{width:100%;padding:8px 12px;border:1px solid var(--bdr);border-radius:7px;font-size:12.5px;font-family:inherit;background:var(--wh);color:var(--txt);transition:border .15s;}
.fg input:focus,.fg select:focus,.fg textarea:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px rgba(14,165,233,.1);}
.fg textarea{resize:vertical;min-height:80px;}
.fg .hint{font-size:10px;color:var(--txt-m);margin-top:3px;}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;}
.g64{display:grid;grid-template-columns:3fr 2fr;gap:16px;}
.chart-ph{height:200px;background:linear-gradient(135deg,#F1F5F9,#E2E8F0);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--txt-m);font-size:12px;}
.cal-item{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--bdr);}
.cal-item:last-child{border-bottom:none;}
.cal-dt{width:44px;height:44px;border-radius:8px;background:var(--acc-s);display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;}
.cal-dt .cm{font-size:8px;font-weight:700;color:var(--acc);text-transform:uppercase;}.cal-dt .cd{font-size:16px;font-weight:700;color:var(--acc);line-height:1;}
.cal-info .ct{font-size:12px;font-weight:600;}.cal-info .cs{font-size:10px;color:var(--txt-m);margin-top:1px;}
.view-banner{background:var(--view-bg);border:1px solid #A5F3FC;border-radius:8px;padding:10px 16px;margin-bottom:16px;font-size:12px;color:var(--view-c);font-weight:600;display:flex;align-items:center;gap:8px;}
.approve-banner{background:var(--appr-bg);border:1px solid #C4B5FD;border-radius:8px;padding:10px 16px;margin-bottom:16px;font-size:12px;color:var(--appr);font-weight:600;display:flex;align-items:center;gap:8px;}
.filter-bar{display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;align-items:center;}
.filter-bar input,.filter-bar select{padding:7px 12px;border:1px solid var(--bdr);border-radius:6px;font-size:12px;font-family:inherit;}
.filter-bar input{width:220px;}
.prog{height:6px;background:var(--bdr);border-radius:4px;overflow:hidden;margin-top:4px;}
.prog-f{height:100%;border-radius:4px;}
.rv-panel{background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:16px;margin-top:12px;display:none;}
.rv-panel.open{display:block;}
.rv-panel h4{font-size:13px;font-weight:600;color:#92400E;margin-bottom:10px;display:flex;align-items:center;gap:6px;}
.rv-flow{display:flex;align-items:center;gap:6px;margin-bottom:12px;padding:8px 12px;background:#FEF3C7;border-radius:6px;font-size:10px;color:#92400E;}
.rv-flow .rv-step{padding:3px 8px;border-radius:4px;font-weight:600;}
.rv-step-active{background:#F59E0B;color:#fff;}
.rv-step-next{background:#FDE68A;color:#92400E;}
.rv-arrow{color:#D97706;}
.rv-note{width:100%;padding:10px;border:1px solid #FDE68A;border-radius:6px;font-size:12px;font-family:inherit;min-height:70px;resize:vertical;background:#fff;margin-bottom:10px;}
.rv-note:focus{outline:none;border-color:#F59E0B;box-shadow:0 0 0 3px rgba(245,158,11,.15);}
.rv-note-label{font-size:11px;font-weight:600;color:#92400E;margin-bottom:4px;}
.rv-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;}
.rv-btn{padding:7px 14px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:4px;}
.rv-close{background:var(--ok);color:#fff;}.rv-close:hover{background:#059669;}
.rv-esc{background:var(--err);color:#fff;}.rv-esc:hover{background:#DC2626;}
.rv-instruct{background:var(--acc);color:#fff;}.rv-instruct:hover{background:var(--acc-h);}
.rv-save{background:var(--warn);color:#fff;}.rv-save:hover{background:#D97706;}
.rv-cancel{background:var(--bg);color:var(--txt-l);border:1px solid var(--bdr);}.rv-cancel:hover{background:#E2E8F0;}
.rv-history{margin-top:10px;padding:10px;background:#FEF9C3;border-radius:6px;}
.rv-history-title{font-size:10px;font-weight:700;color:#92400E;margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px;}
.rv-history-item{font-size:11px;color:#78350F;padding:4px 0;border-bottom:1px dashed #FDE68A;}
.rv-history-item:last-child{border-bottom:none;}
.btn-review{background:#FFFBEB;color:#92400E;border:1px solid #FDE68A;padding:5px 10px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer;}
.btn-review:hover{background:#FEF3C7;border-color:#F59E0B;}
@media(max-width:1200px){.kpi-g{grid-template-columns:repeat(2,1fr);}.g3{grid-template-columns:1fr 1fr;}}
</style>
</head>
<body>
<header class="hdr">
  <div class="hdr-l">
    <div class="hdr-logo">DC</div>
    <div><div class="hdr-t">DexCentral</div><div class="hdr-st">Operations & Technical Wing</div></div>
  </div>
  <div class="hdr-r">
    <span class="hdr-badge">TECHNICAL DIRECTOR</span>
    <div class="hdr-ic" title="Search">&#128269;</div>
    <div class="hdr-ic" title="Notifications">&#128276;</div>
    <div class="hdr-ic" title="Settings">&#9881;</div>
    <div class="avatar" title="Tech Director">__TD_INITIALS__</div>
  </div>
</header>
<nav class="sb"><div class="sb-scroll" id="sidebar"></div><div class="sb-footer"><div class="sb-item sb-logout" onclick="handleLogout()"><span class="ic">&#128682;</span><span class="lb">Logout</span></div></div></nav>
<main class="mn" id="main"></main>
<script>
const modules = [
  { section:"Management Hierarchy", id:"td-portal", name:"Tech Director Portal", icon:"&#9874;", access:"FULL", tabs:["Fleet Technical Overview","CAPEX Dashboard","Class Calendar","KPI Reports","Escalation Matrix"] },
  { section:"Management Hierarchy", id:"ce-portal", name:"Chief Engineer Portal", icon:"&#128065;", access:"VIEW", tabs:["Engine Room PMS","Lube Oil Records","Bunker ROB","Machinery Defects"] },
  { section:"Planned Maintenance (PMS)", id:"pms-dash", name:"PMS Dashboard", icon:"&#128202;", access:"FULL", tabs:["Due Jobs","Overdue","Completed","Class Items"] },
  { section:"Planned Maintenance (PMS)", id:"job-orders", name:"Job Orders", icon:"&#128295;", access:"FULL", tabs:["Create Job","Active Jobs","History","Workshop"] },
  { section:"Planned Maintenance (PMS)", id:"defect-reports", name:"Defect Reports", icon:"&#9888;", access:"FULL", tabs:["Open Defects","In Progress","Closed","Statistics"] },
  { section:"Planned Maintenance (PMS)", id:"comp-lib", name:"Component Library", icon:"&#128451;", access:"FULL", tabs:["Equipment","Components","Manuals","Drawings"] },
  { section:"Dry Dock & Repairs", id:"drydock", name:"Dry Dock Planner", icon:"&#128674;", access:"FULL", tabs:["Schedule","Specification","Yard Selection","Progress Tracker"] },
  { section:"Dry Dock & Repairs", id:"repair-orders", name:"Repair Orders", icon:"&#128297;", access:"FULL", tabs:["Active Repairs","Quotations","Approval","Completion Reports"] },
  { section:"Dry Dock & Repairs", id:"class-surveys", name:"Class & Surveys", icon:"&#128203;", access:"FULL", tabs:["Survey Schedule","Certificates","Class Conditions","Flag State"] },
  { section:"Fleet Operations", id:"voyage", name:"Voyage Management", icon:"&#129517;", access:"VIEW", tabs:["Voyage Orders","Charter Party","Port Schedule","Stowage Plan"] },
  { section:"Fleet Operations", id:"bunker", name:"Bunker Management", icon:"&#9981;", access:"VIEW", tabs:["ROB","Bunker Orders","Quality Reports","Consumption"] },
  { section:"Fleet Operations", id:"port-ops", name:"Port Operations", icon:"&#9875;", access:"VIEW", tabs:["Pre-Arrival","Agent Instructions","Cargo Operations","Departure"] },
  { section:"Fleet Operations", id:"noon", name:"Noon Reports", icon:"&#9728;", access:"VIEW", tabs:["Daily Noon","Weather","ETA Tracking","Cargo Status"] },
  { section:"Technical Procurement", id:"purch-req", name:"Purchase Requisitions", icon:"&#128221;", access:"APPROVE", tabs:["My Requisitions","Pending Approval","Approved","Rejected"] },
  { section:"Technical Procurement", id:"purch-ord", name:"Purchase Orders", icon:"&#128230;", access:"FULL", tabs:["Active POs","Delivery Tracking","Invoices","Vendor Evaluation"] },
  { section:"Technical Procurement", id:"spares", name:"Spares & Inventory", icon:"&#127978;", access:"VIEW", tabs:["Stock Levels","Requisitions","Receipts","Transfers"] },
  { section:"Technical Budget", id:"budget-ov", name:"Budget Overview", icon:"&#128176;", access:"FULL", tabs:["OPEX","CAPEX","Actuals vs Budget","Variance Analysis"] },
  { section:"Technical Budget", id:"opex", name:"OPEX Management", icon:"&#128200;", access:"FULL", tabs:["Running Costs","Repair Costs","Spares Costs","Lubes"] },
  { section:"Technical Budget", id:"capex", name:"CAPEX Management", icon:"&#127959;", access:"FULL", tabs:["Projects","Major Repairs","Dry Dock Budget","Approvals"] },
  { section:"Vessel Technical Files", id:"vsl-part", name:"Vessel Particulars", icon:"&#128674;", access:"FULL", tabs:["General Info","Drawings","Manuals","Class Docs","Certificates"] },
  { section:"Vessel Technical Files", id:"tech-docs", name:"Technical Documents", icon:"&#128196;", access:"FULL", tabs:["ISM Docs","SMS Manuals","Drawings","Circulars"] },
  { section:"Vessel Technical Files", id:"env-rec", name:"Environmental Records", icon:"&#127754;", access:"FULL", tabs:["ORB","GRB","CII Records","SEEMP","MARPOL"] },
  { section:"Inspections & Audits", id:"inspections", name:"Inspections", icon:"&#128269;", access:"FULL", tabs:["PSC","Flag State","Vetting","Internal","Condition Survey"] },
  { section:"Inspections & Audits", id:"audit-mgmt", name:"Audit Management", icon:"&#9989;", access:"FULL", tabs:["ISM Audits","Findings","CAP","Close-Out"] },
  { section:"Inspections & Audits", id:"ncrs", name:"Non-Conformities", icon:"&#128680;", access:"FULL", tabs:["Open NCRs","Closed NCRs","Root Cause","Corrective Actions"] },
  { section:"Reports & Analytics", id:"tech-reports", name:"Technical Reports", icon:"&#128209;", access:"FULL", tabs:["Fleet Tech Summary","PMS Reports","Defect Analysis","KPI Dashboard"] },
  { section:"Reports & Analytics", id:"analytics", name:"Analytics", icon:"&#128202;", access:"FULL", tabs:["Fleet Performance","OPEX Trends","Downtime Analysis","CII Analytics"] },
  { section:"Admin", id:"users", name:"Users & Roles", icon:"&#128101;", access:"FULL", tabs:["All Users","Roles & Permissions","Activity Log"] },
  { section:"Admin", id:"settings", name:"Settings", icon:"&#9881;", access:"FULL", tabs:["System Config","Notifications","Integrations","Appearance"] }
];
function handleLogout(){
  window.parent.postMessage({ type: 'td-portal-logout' }, '*');
}
function renderSidebar(){
  const sb = document.getElementById('sidebar');
  let html = '', lastSec = '';
  modules.forEach((m,i) => {
    if(m.section !== lastSec){
      lastSec = m.section;
      html += '<div class="sb-sec"><div class="sb-sec-t">' + m.section + '</div>';
    }
    const tc = m.access==='FULL'?'tg-f':m.access==='VIEW'?'tg-v':'tg-a';
    const al = m.access==='APPROVE'?'APPR':m.access;
    html += '<div class="sb-item' + (i===0?' active':'') + '" data-idx="' + i + '" onclick="navigate(' + i + ')"><span class="ic">' + m.icon + '</span><span class="lb">' + m.name + '</span><span class="tg ' + tc + '">' + al + '</span></div>';
  });
  html += '</div>';
  sb.innerHTML = html;
}
function accessBanner(m){
  if(m.access==='VIEW') return '<div class="view-banner">&#128065; VIEW ONLY ? You have read-only access to this module. Contact Operations Manager for changes.</div>';
  if(m.access==='APPROVE') return '<div class="approve-banner">&#9989; APPROVE ACCESS ? You can view and approve/reject items. Limited create capability.</div>';
  return '';
}
const vessels = [
  {name:'MV Pacific Dawn',type:'Bulk Carrier',flag:'Panama',imo:'9876543',dwt:'82,000',built:'2018'},
  {name:'MV Atlantic Star',type:'Container',flag:'Liberia',imo:'9876544',dwt:'65,000',built:'2020'},
  {name:'MT Horizon Blue',type:'Tanker',flag:'Marshall Is.',imo:'9876545',dwt:'115,000',built:'2016'},
  {name:'MV Nordic Breeze',type:'Bulk Carrier',flag:'Panama',imo:'9876546',dwt:'78,000',built:'2015'},
  {name:'MV Eastern Fortune',type:'Container',flag:'Singapore',imo:'9876547',dwt:'58,000',built:'2021'},
  {name:'MT Gulf Voyager',type:'Chemical',flag:'Bahamas',imo:'9876548',dwt:'45,000',built:'2019'}
];
let rvCounter = 0;
function reviewPanel(opts){
  const id = 'rv-' + (++rvCounter);
  const ref = opts.ref || '';
  const title = opts.title || '';
  const reportedBy = opts.reportedBy || '';
  const level = opts.level || '';
  const canClose = opts.canClose !== false;
  const escalateTo = opts.escalateTo || 'MD (Managing Director)';
  const type = opts.type || 'general';
  const notes = opts.notes || [];
  const noteHistory = notes.length ? '<div class="rv-history"><div class="rv-history-title">Previous Notes & Actions</div>' + notes.map(function(n){return '<div class="rv-history-item"><strong>' + n.by + '</strong> (' + n.date + '): ' + n.text + '</div>';}).join('') + '</div>' : '';
  return '<button class="btn-review" onclick="document.getElementById(\'' + id + '\').classList.toggle(\'open\')">Review & Action</button><div class="rv-panel" id="' + id + '"><h4>Review: ' + ref + ' ? ' + title + '</h4><div class="rv-flow"><span class="rv-step rv-step-active">1. Review</span><span class="rv-arrow">&#8594;</span><span class="rv-step rv-step-next">2. Add Note</span><span class="rv-arrow">&#8594;</span><span class="rv-step rv-step-next">3. ' + (canClose ? 'Close / Instruct / Escalate' : 'Recommend / Escalate') + '</span></div><div style="font-size:11px;margin-bottom:10px;padding:6px 10px;background:var(--info-bg);border-radius:5px;color:var(--info);"><strong>Reported by:</strong> ' + reportedBy + ' (' + level + ') &bull; <strong>Your authority:</strong> ' + (canClose ? 'Can close within TD frame' : 'Requires escalation to ' + escalateTo) + '</div>' + noteHistory + '<div class="rv-note-label">TD Review Note (Required) *</div><textarea class="rv-note" placeholder="Enter your review observations, instructions, or decision rationale..."></textarea><div class="rv-note-label">Action Decision</div><div style="margin-bottom:8px;"><select style="padding:7px 12px;border:1px solid #FDE68A;border-radius:6px;font-size:12px;width:100%;font-family:inherit;background:#fff;"><option value="">Select action...</option>' + (canClose ? '<option value="close">Close ? Issue resolved, within TD authority</option><option value="instruct-supt">Instruct Tech Superintendent ? Send back with instructions</option><option value="instruct-officer">Instruct Tech Officer ? Assign task</option><option value="instruct-vessel">Instruct Chief Engineer (Vessel) ? Direct vessel action</option>' : '') + '<option value="escalate-md">Escalate to MD ? Outside TD authority / Budget threshold exceeded</option><option value="escalate-md-safety">Escalate to MD ? Safety-critical / Detention risk</option>' + (type==='ncr' ? '<option value="escalate-dpa">Escalate to DPA ? Regulatory compliance issue</option>' : '') + (type==='capex' ? '<option value="recommend-board">Recommend to MD + Board ? CAPEX approval required</option>' : '') + '<option value="hold">Put on Hold ? Awaiting information / Awaiting spares</option><option value="return">Return to Submitter ? Insufficient information, resubmit</option></select></div><div class="rv-note-label" style="margin-top:6px;">Assign Follow-up To (if applicable)</div><select style="padding:7px 12px;border:1px solid #FDE68A;border-radius:6px;font-size:12px;width:100%;font-family:inherit;background:#fff;margin-bottom:10px;"><option value="">No follow-up assignment</option><option>Tech Supt. Ramirez (L3) ? MV Pacific Dawn group</option><option>Tech Supt. Lee (L3) ? MV Nordic Breeze group</option><option>Tech Supt. Chen (L3) ? MT Horizon Blue group</option><option>Tech Officer Park (L4)</option><option>Tech Officer Jin (L4)</option><option>C/E Santos ? MV Pacific Dawn (Vessel)</option><option>C/E Kim ? MV Nordic Breeze (Vessel)</option><option>Ops Manager Maria Santos (L2)</option><option>Port Captain (L2)</option></select><div class="rv-actions"><button class="rv-btn rv-save" onclick="alert(' + '"Note saved. Action recorded in audit trail."' + ')">Save Note & Execute Action</button>' + (canClose ? '<button class="rv-btn rv-close" onclick="alert(\'Item closed with TD note. Notification sent to submitter.\')">Close with Note</button>' : '') + '<button class="rv-btn rv-esc" onclick="alert(\'Escalated to ' + escalateTo.replace(/'/g, '&#39;') + ' with your note attached. MD notification sent.\')">Escalate to ' + escalateTo + ' with Note</button>' + (canClose ? '<button class="rv-btn rv-instruct" onclick="alert(\'Instructions sent to assigned person with your note.\')">Send Instructions</button>' : '') + '<button class="rv-btn rv-cancel" onclick="document.getElementById(\'' + id + '\').classList.remove(\'open\')">Cancel</button></div></div>';
}
const contentMap = {
  'td-portal': {
    'Fleet Technical Overview': function(){ return '<div class="kpi-g"><div class="kpi"><div class="kl">Fleet Size</div><div class="kv">24</div><div class="kc kc-up">+2 vessels this quarter</div></div><div class="kpi"><div class="kl">Overdue PMS Jobs</div><div class="kv" style="color:var(--err)">37</div><div class="kc kc-dn">+8 from last month</div></div><div class="kpi"><div class="kl">Active Defects</div><div class="kv">52</div><div class="kc kc-n">12 critical, 40 non-critical</div></div><div class="kpi"><div class="kl">PMS Compliance</div><div class="kv" style="color:var(--ok)">94.2%</div><div class="kc kc-up">+1.8% from Q1</div></div></div><div class="kpi-g"><div class="kpi"><div class="kl">OPEX YTD</div><div class="kv">$4.2M</div><div class="kc kc-up">92% of budget</div></div><div class="kpi"><div class="kl">CAPEX Committed</div><div class="kv">$8.7M</div><div class="kc kc-n">3 dry docks scheduled</div></div><div class="kpi"><div class="kl">Upcoming Surveys</div><div class="kv">8</div><div class="kc kc-n">Next 90 days</div></div><div class="kpi"><div class="kl">Open NCRs</div><div class="kv" style="color:var(--err)">6</div><div class="kc kc-dn">2 overdue close-out</div></div></div><div class="g64"><div class="card"><div class="card-h"><h3>Fleet Technical Status</h3><span class="va">View All &#8594;</span></div><div class="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>PMS Due</th><th>Defects</th><th>CII</th><th>Status</th></tr></thead><tbody><tr><td><strong>MV Pacific Dawn</strong></td><td>Bulk Carrier</td><td>12</td><td><span style="color:var(--err);font-weight:600">4 critical</span></td><td><span class="st st-ok"><span class="st-d"></span>A</span></td><td><span class="st st-ok"><span class="st-d"></span>Trading</span></td></tr><tr><td><strong>MV Atlantic Star</strong></td><td>Container</td><td>8</td><td>2 non-critical</td><td><span class="st st-warn"><span class="st-d"></span>C</span></td><td><span class="st st-ok"><span class="st-d"></span>Trading</span></td></tr><tr><td><strong>MT Horizon Blue</strong></td><td>Tanker</td><td>3</td><td>1 critical</td><td><span class="st st-ok"><span class="st-d"></span>B</span></td><td><span class="st st-info"><span class="st-d"></span>Dry Dock</span></td></tr><tr><td><strong>MV Nordic Breeze</strong></td><td>Bulk Carrier</td><td>15</td><td><span style="color:var(--err);font-weight:600">3 critical</span></td><td><span class="st st-err"><span class="st-d"></span>D</span></td><td><span class="st st-warn"><span class="st-d"></span>Anchored</span></td></tr><tr><td><strong>MV Eastern Fortune</strong></td><td>Container</td><td>5</td><td>0</td><td><span class="st st-ok"><span class="st-d"></span>A</span></td><td><span class="st st-ok"><span class="st-d"></span>Trading</span></td></tr><tr><td><strong>MT Gulf Voyager</strong></td><td>Chemical</td><td>9</td><td>2 non-critical</td><td><span class="st st-ok"><span class="st-d"></span>B</span></td><td><span class="st st-ok"><span class="st-d"></span>Trading</span></td></tr></tbody></table></div></div><div class="card"><div class="card-h"><h3>Pending Approvals</h3><span class="va">12 Pending &#8594;</span></div><div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--bg);border-radius:7px;margin-bottom:6px;"><div style="flex:1"><div style="font-size:12px;font-weight:600">PR-2026-0847 ? ME Cylinder Liner</div><div style="font-size:10px;color:var(--txt-m)">MV Pacific Dawn &bull; $28,500</div><div style="font-size:10px;color:var(--info)">Submitted by: Tech Supt. Ramirez (Level 3)</div><div style="font-size:9px;color:var(--appr)">Within TD authority</div></div><button class="btn-approve-sm">Approve</button><button class="btn-reject-sm">Reject</button></div><div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--bg);border-radius:7px;margin-bottom:6px;"><div style="flex:1"><div style="font-size:12px;font-weight:600">CAPEX-0034 ? Ballast Water System</div><div style="font-size:10px;color:var(--txt-m)">MT Horizon Blue &bull; $420,000</div><div style="font-size:10px;color:var(--info)">Submitted by: Tech Supt. Chen (Level 3)</div><div style="font-size:9px;color:var(--appr)">Requires MD Approval (CAPEX >$100K)</div></div><button class="btn-approve-sm">Recommend</button><button class="btn-reject-sm">Reject</button></div></div></div><div class="g2"><div class="card"><div class="card-h"><h3>PMS Compliance Trend (12M)</h3></div><div class="chart-ph">Line chart ? Monthly PMS compliance % by vessel group</div></div><div class="card"><div class="card-h"><h3>OPEX vs Budget (Monthly)</h3></div><div class="chart-ph">Bar chart ? Actual OPEX vs Budget per month</div></div></div>'; },
    'CAPEX Dashboard': function(){ return '<div class="kpi-g"><div class="kpi"><div class="kl">Total CAPEX Budget</div><div class="kv">$12.4M</div><div class="kc kc-n">FY 2026</div></div><div class="kpi"><div class="kl">Committed</div><div class="kv">$8.7M</div><div class="kc kc-n">70% utilized</div></div><div class="kpi"><div class="kl">Spent YTD</div><div class="kv">$5.1M</div><div class="kc kc-up">On track</div></div><div class="kpi"><div class="kl">Remaining</div><div class="kv">$3.7M</div><div class="kc kc-n">Available for allocation</div></div></div><div class="card"><div class="card-h"><h3>CAPEX Projects</h3><button class="btn btn-p btn-sm">+ New Project</button></div><div class="tbl-w"><table><thead><tr><th>Project</th><th>Vessel</th><th>Budget</th><th>Spent</th><th>Progress</th><th>Status</th></tr></thead><tbody><tr><td><strong>BWTS Installation</strong></td><td>MT Horizon Blue</td><td>$420,000</td><td>$180,000</td><td><div class="prog" style="width:100px"><div class="prog-f" style="width:43%;background:var(--acc)"></div></div></td><td><span class="st st-info"><span class="st-d"></span>In Progress</span></td></tr><tr><td><strong>ME Overhaul</strong></td><td>MV Nordic Breeze</td><td>$650,000</td><td>$0</td><td><div class="prog" style="width:100px"><div class="prog-f" style="width:0%;background:var(--acc)"></div></div></td><td><span class="st st-warn"><span class="st-d"></span>Pending Approval</span></td></tr></tbody></table></div></div><div class="card"><div class="card-h"><h3>CAPEX Allocation by Category</h3></div><div class="chart-ph">Pie chart ? Dry Dock, Machinery, Environmental, Safety</div></div>'; },
    'Class Calendar': function(){ return '<div class="filter-bar"><input type="text" placeholder="Search surveys..."><select><option>All Vessels</option>' + vessels.map(function(v){return '<option>' + v.name + '</option>';}).join('') + '</select><select><option>All Survey Types</option><option>Annual</option><option>Intermediate</option><option>Special</option></select><select><option>Next 30 Days</option><option>Next 90 Days</option></select></div><div class="card"><div class="card-h"><h3>Upcoming Surveys & Class Events</h3></div><div class="cal-item"><div class="cal-dt"><span class="cm">Jun</span><span class="cd">18</span></div><div class="cal-info" style="flex:1"><div class="ct">Annual Survey ? MV Pacific Dawn</div><div class="cs">DNV GL ? Hull & Machinery ? Singapore</div></div><span class="st st-ok"><span class="st-d"></span>Confirmed</span></div><div class="cal-item"><div class="cal-dt"><span class="cm">Jul</span><span class="cd">05</span></div><div class="cal-info" style="flex:1"><div class="ct">Intermediate Survey ? MT Gulf Voyager</div><div class="cs">Lloyd\'s Register ? Bottom Survey ? Dubai</div></div><span class="st st-warn"><span class="st-d"></span>Pending</span></div></div>'; },
    'KPI Reports': function(){ return '<div class="filter-bar"><select><option>All Vessels</option>' + vessels.map(function(v){return '<option>' + v.name + '</option>';}).join('') + '</select><select><option>Q2 2026</option><option>Q1 2026</option></select><button class="btn btn-o btn-sm">Export PDF</button><button class="btn btn-o btn-sm">Export Excel</button></div><div class="kpi-g"><div class="kpi"><div class="kl">Avg PMS Compliance</div><div class="kv">94.2%</div><div class="kc kc-up">Target: 95%</div></div><div class="kpi"><div class="kl">Avg Defect Closure Days</div><div class="kv">12.4</div><div class="kc kc-up">Target: <14 days</div></div><div class="kpi"><div class="kl">OPEX per Vessel/Day</div><div class="kv">$5,840</div><div class="kc kc-dn">Budget: $5,500</div></div><div class="kpi"><div class="kl">PSC Detention Rate</div><div class="kv" style="color:var(--ok)">0%</div><div class="kc kc-up">Zero detentions YTD</div></div></div><div class="g2"><div class="card"><div class="card-h"><h3>PMS Compliance by Vessel</h3></div><div class="chart-ph">Horizontal bar chart ? compliance % per vessel</div></div><div class="card"><div class="card-h"><h3>Defect Trends (12M)</h3></div><div class="chart-ph">Stacked area chart ? Critical vs Non-critical defects</div></div></div>'; },
    'Escalation Matrix': function(){ return '<div class="card"><div class="card-h"><h3>Operations & Technical Wing ? Escalation Hierarchy</h3></div><div style="background:var(--bg);border-radius:8px;padding:20px;margin-bottom:16px;text-align:center;"><div style="display:flex;flex-direction:column;align-items:center;gap:0;"><div style="background:var(--acc);color:#fff;padding:12px 24px;border-radius:8px;font-weight:700;font-size:14px;">Managing Director (MD)<br><span style="font-size:10px;font-weight:400;">Final authority ? CAPEX >$500K ? Board-level decisions</span></div><div style="width:2px;height:24px;background:var(--bdr);"></div><div style="font-size:10px;color:var(--err);font-weight:600;">TD escalates UP to MD when: Budget >$50K, CAPEX approvals, Fleet-critical safety, Class society disputes</div><div style="width:2px;height:24px;background:var(--bdr);"></div><div style="background:var(--ok);color:#fff;padding:12px 24px;border-radius:8px;font-weight:700;font-size:14px;">TECHNICAL DIRECTOR (Level 1) ? YOU<br><span style="font-size:10px;font-weight:400;">Highest technical authority ? CAPEX ? Class decisions ? Admin</span></div></div></div></div>'; }
  },
  'ce-portal': {
    'Engine Room PMS': function(){ return '<div class="tbl-w"><table><thead><tr><th>Job Code</th><th>Component</th><th>Vessel</th><th>Interval</th><th>Last Done</th><th>Next Due</th><th>Status</th></tr></thead><tbody><tr><td>PMS-ME-001</td><td>Main Engine Cylinder Liner Inspection</td><td>MV Pacific Dawn</td><td>6,000 hrs</td><td>2026-01-15</td><td>2026-07-15</td><td><span class="st st-warn"><span class="st-d"></span>Due Soon</span></td></tr><tr><td>PMS-AE-003</td><td>Aux Engine #2 Overhaul</td><td>MV Nordic Breeze</td><td>12,000 hrs</td><td>2025-06-10</td><td>2026-06-10</td><td><span class="st st-err"><span class="st-d"></span>Overdue</span></td></tr></tbody></table></div>'; },
    'Lube Oil Records': function(){ return '<div class="tbl-w"><table><thead><tr><th>Vessel</th><th>Oil Type</th><th>ROB (Ltrs)</th><th>Consumption/Day</th><th>Last Sample</th><th>TBN</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Dawn</td><td>ME Cylinder Oil (BN70)</td><td>8,500</td><td>42</td><td>2026-05-28</td><td>42.5</td><td><span class="st st-ok"><span class="st-d"></span>Normal</span></td></tr></tbody></table></div>'; },
    'Bunker ROB': function(){ return '<div class="tbl-w"><table><thead><tr><th>Vessel</th><th>VLSFO (MT)</th><th>HSFO (MT)</th><th>MGO (MT)</th><th>Last Bunkered</th><th>Days Remaining</th></tr></thead><tbody>' + vessels.map(function(v){ return '<tr><td><strong>' + v.name + '</strong></td><td>' + (200+Math.random()*800).toFixed(0) + '</td><td>' + (Math.random()*200).toFixed(0) + '</td><td>' + (50+Math.random()*150).toFixed(0) + '</td><td>2026-05-' + (10+Math.floor(Math.random()*20)) + '</td><td>' + (10+Math.floor(Math.random()*30)) + '</td></tr>'; }).join('') + '</tbody></table></div>'; },
    'Machinery Defects': function(){ return '<div class="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Severity</th><th>Reported</th><th>Status</th></tr></thead><tbody><tr><td>DEF-2026-089</td><td>MV Pacific Dawn</td><td>ME Exh Valve #3</td><td>Excessive blow-by detected during inspection</td><td><span class="st st-err"><span class="st-d"></span>Critical</span></td><td>2026-05-28</td><td>Awaiting Spares</td></tr></tbody></table></div>'; }
  }
};
let currentModule = 0;
let currentTab = 0;
function navigate(idx){ currentModule = idx; currentTab = 0; document.querySelectorAll('.sb-item').forEach(function(el,i){ el.classList.toggle('active', i===idx); }); renderMain(); }
function switchTab(tabIdx){ currentTab = tabIdx; document.querySelectorAll('.tab').forEach(function(el,i){ el.classList.toggle('active', i===tabIdx); }); const m = modules[currentModule]; const tabName = m.tabs[tabIdx]; const contentArea = document.getElementById('tab-content-area'); const cm = contentMap[m.id]; if(cm && cm[tabName]){ contentArea.innerHTML = cm[tabName](); } else { contentArea.innerHTML = '<div class="card"><p style="color:var(--txt-m);padding:40px;text-align:center;">Content for <strong>' + tabName + '</strong> tab</p></div>'; } }
function renderMain(){ const m = modules[currentModule]; const main = document.getElementById('main'); const tabsHtml = m.tabs.map(function(t,i){ return '<div class="tab' + (i===0?' active':'') + '" onclick="switchTab(' + i + ')">' + t + '</div>'; }).join(''); const cm = contentMap[m.id]; const firstContent = cm && cm[m.tabs[0]] ? cm[m.tabs[0]]() : '<div class="card"><p style="color:var(--txt-m);padding:40px;text-align:center;">Content for <strong>' + m.tabs[0] + '</strong> tab</p></div>'; const accessTag = m.access==='FULL'?'<span class="tg tg-f" style="font-size:11px;padding:3px 10px;">FULL ACCESS</span>':m.access==='VIEW'?'<span class="tg tg-v" style="font-size:11px;padding:3px 10px;">VIEW ONLY</span>':'<span class="tg tg-a" style="font-size:11px;padding:3px 10px;">APPROVE</span>'; main.innerHTML = '<div class="bc"><a href="#" onclick="navigate(0);return false;">DexCentral</a><span>?</span>' + m.section + '<span>?</span>' + m.name + '</div><div class="ph"><div><h1>' + m.name + ' ' + accessTag + '</h1><p>' + m.section + ' ? Technical Director Portal ? Level 1 Authority</p></div><div class="ph-act">' + (m.access==='FULL'?'<button class="btn btn-o">Export</button>':'') + '</div></div>' + accessBanner(m) + '<div class="tabs">' + tabsHtml + '</div><div id="tab-content-area">' + firstContent + '</div>'; }
renderSidebar();
renderMain();
</script>
</body>
</html>
`;

const TechDirectorPortal = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'td-portal-logout') {
        logout();
        navigate('/operation/login', { replace: true });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [logout, navigate]);

  const initials = useMemo(() => {
    const name = user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Tech Director';
    return (
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('') || 'TD'
    );
  }, [user]);

  const portalHtml = useMemo(
    () => TECH_DIRECTOR_HTML.replaceAll('__TD_INITIALS__', initials),
    [initials]
  );

  return (
    <iframe
      title="Tech Director Portal"
      srcDoc={portalHtml}
      sandbox="allow-scripts allow-forms allow-modals"
      style={{ width: '100%', height: '100vh', border: 0, display: 'block', background: '#f8fafc' }}
    />
  );
};

export default TechDirectorPortal;
