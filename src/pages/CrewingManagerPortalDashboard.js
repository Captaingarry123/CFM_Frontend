import React from 'react';
import './CrewingManagerPortalDashboard.css';

// Reference locked: user-provided "Crewing Manager Portal (Strategic Lead)" template.
// This React file intentionally keeps iframe + srcDoc architecture (no .html dependency).
const portalHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CrewDex — Crewing Manager Portal (Strategic Lead)</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --navy:#0d1b2a;--navy2:#112236;--navy3:#162d47;--accent:#303F9F;--accent2:#3949AB;
  --gold:#f4b942;--danger:#e84545;--success:#2ecc71;--warn:#f39c12;--purple:#8e44ad;
  --text:#e2eaf4;--text2:#98afc7;--border:#1e3a58;--card:#13253d;--card2:#182f4a;
  --sw:260px;--th:58px;--brand:#303F9F;--brand-light:#3949AB;--brand-glow:rgba(48,63,159,.15);
  --brand-dark:#1A237E;
}
body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;height:100vh;overflow:hidden;font-size:13px}
#sb{width:var(--sw);background:var(--navy2);border-right:1px solid var(--border);display:flex;flex-direction:column;flex-shrink:0;overflow-y:auto}
#sb::-webkit-scrollbar{width:3px}#sb::-webkit-scrollbar-thumb{background:var(--border)}
.sb-logo{padding:16px 18px 12px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--border)}
.sb-logo .li{width:38px;height:38px;background:linear-gradient(135deg,var(--brand),var(--brand-dark));border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff;flex-shrink:0}
.sb-logo .lt{font-size:16px;font-weight:800;color:#fff}.sb-logo .lt span{color:var(--brand-light)}
.sb-logo .lt small{display:block;font-size:10px;color:var(--text2);font-weight:500;letter-spacing:.5px}
.sbl{font-size:10px;font-weight:700;text-transform:uppercase;color:var(--text2);letter-spacing:1px;padding:14px 18px 4px}
.ni{display:flex;align-items:center;gap:9px;padding:9px 18px;cursor:pointer;font-size:12.5px;color:var(--text2);border-left:3px solid transparent;transition:all .12s;white-space:nowrap}
.ni:hover{background:var(--navy3);color:var(--text);border-left-color:var(--brand)}
.ni.active{background:var(--navy3);color:var(--brand);border-left-color:var(--brand);font-weight:600}
.ni i{width:16px;text-align:center;font-size:12px}
.ni.ni-static{cursor:default;opacity:.72;pointer-events:none}
.ni.ni-static:hover{background:transparent;color:var(--text2);border-left-color:transparent}
.ni.ni-static.active{opacity:1;background:var(--navy3);color:var(--brand);border-left-color:var(--brand);font-weight:600}
.ni.ni-static.active:hover{background:var(--navy3);color:var(--brand);border-left-color:var(--brand)}
.nb{margin-left:auto;background:var(--danger);color:#fff;font-size:9px;padding:1px 5px;border-radius:8px;font-weight:700}
.nb.bl{background:var(--brand)}.nb.g{background:var(--success)}.nb.t{background:var(--accent2)}.nb.w{background:var(--warn)}
.user-block{margin-top:auto;padding:14px 18px;border-top:1px solid var(--border);display:flex;align-items:center;gap:10px}
.user-ava{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-dark));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;flex-shrink:0}
.user-info .un{font-size:12px;font-weight:600;color:#fff}.user-info .ur{font-size:10px;color:var(--brand-light)}
#main{flex:1;display:flex;flex-direction:column;overflow:hidden}
#topbar{height:var(--th);background:var(--navy2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 20px;gap:12px;flex-shrink:0}
#pg-title{font-size:15px;font-weight:700;color:#fff;flex:1;display:flex;align-items:center;gap:8px}
#pg-title .ic{color:var(--brand-light);font-size:16px}
.tbtn{background:var(--card2);border:1px solid var(--border);color:var(--text2);padding:6px 12px;border-radius:7px;font-size:11px;cursor:pointer;display:flex;align-items:center;gap:5px;transition:all .12s;white-space:nowrap}
.tbtn:hover{border-color:var(--accent);color:var(--accent)}
.tbtn.pri{background:var(--accent);border-color:var(--accent);color:#fff}.tbtn.pri:hover{background:var(--brand-dark)}
.tbtn.green{background:rgba(46,204,113,.15);border-color:rgba(46,204,113,.4);color:var(--success)}
.tbtn.danger{background:rgba(232,69,69,.15);border-color:rgba(232,69,69,.4);color:var(--danger)}
.tbtn.gold{background:rgba(244,185,66,.15);border-color:rgba(244,185,66,.4);color:var(--gold)}
.tbtn.blue{background:rgba(26,143,227,.15);border-color:rgba(26,143,227,.4);color:#1a8fe3}
.tbtn.orange{background:rgba(230,81,0,.15);border-color:rgba(230,81,0,.4);color:#EF6C00}
.tbtn.brand{background:var(--brand-glow);border-color:rgba(48,63,159,.5);color:var(--brand-light)}
.tbtn.emergency{background:rgba(232,69,69,.2);border:2px solid rgba(232,69,69,.6);color:#e84545;font-weight:700}
#content{flex:1;overflow-y:auto;padding:20px}
#content::-webkit-scrollbar{width:5px}#content::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}
.screen{display:none}.screen.active{display:block}
.row{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:14px}
.col{flex:1;min-width:0}
.c2{flex:0 0 calc(50% - 7px)}.c3{flex:0 0 calc(33.33% - 10px)}.c4{flex:0 0 calc(25% - 11px)}.c5{flex:0 0 calc(20% - 12px)}
.card{background:var(--card);border:1px solid var(--border);border-radius:11px;padding:18px}
.ch{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px}
.ch h3{font-size:13px;font-weight:700}.ch .ca{display:flex;gap:6px;flex-wrap:wrap}
.sc{background:var(--card);border:1px solid var(--border);border-radius:11px;padding:16px 18px;cursor:pointer;transition:all .12s}
.sc:hover{border-color:var(--brand);transform:translateY(-1px)}
.sc .sl{font-size:10px;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;font-weight:600}
.sc .sv{font-size:26px;font-weight:800;color:#fff;margin:4px 0}
.sc .ss{font-size:10px;color:var(--text2)}
.sc .si{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;margin-bottom:6px}
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse}
thead th{background:var(--card2);color:var(--text2);font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;padding:9px 12px;text-align:left;white-space:nowrap;border-bottom:1px solid var(--border)}
tbody tr{border-bottom:1px solid rgba(30,58,88,.45);transition:background .1s}
tbody tr:hover{background:var(--card2)}
tbody td{padding:10px 12px;vertical-align:middle}
.b{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:20px;font-size:10.5px;font-weight:600;white-space:nowrap}
.b-green{background:rgba(46,204,113,.14);color:#2ecc71;border:1px solid rgba(46,204,113,.28)}
.b-red{background:rgba(232,69,69,.14);color:#e84545;border:1px solid rgba(232,69,69,.28)}
.b-gold{background:rgba(244,185,66,.14);color:var(--gold);border:1px solid rgba(244,185,66,.28)}
.b-blue{background:rgba(26,143,227,.14);color:#1a8fe3;border:1px solid rgba(26,143,227,.28)}
.b-teal{background:rgba(15,196,181,.14);color:#0fc4b5;border:1px solid rgba(15,196,181,.28)}
.b-gray{background:rgba(152,175,199,.1);color:var(--text2);border:1px solid rgba(152,175,199,.18)}
.b-purple{background:rgba(142,68,173,.14);color:#a855f7;border:1px solid rgba(142,68,173,.28)}
.b-brand{background:var(--brand-glow);color:var(--brand-light);border:1px solid rgba(48,63,159,.35)}
.b-orange{background:rgba(230,81,0,.14);color:#EF6C00;border:1px solid rgba(230,81,0,.28)}
.tabs{display:flex;gap:2px;background:var(--card2);border-radius:8px;padding:3px;margin-bottom:16px;width:fit-content;flex-wrap:wrap}
.tb{padding:6px 14px;border-radius:6px;font-size:11.5px;font-weight:600;cursor:pointer;color:var(--text2);border:none;background:transparent;transition:all .12s;white-space:nowrap}
.tb.active{background:var(--brand);color:#fff}
.tp{display:none}.tp.active{display:block}
.fg{
  margin-bottom:12px;
  background:linear-gradient(180deg,rgba(23,42,64,.72),rgba(18,36,56,.72));
  border:1px solid rgba(39,66,96,.72);
  border-radius:11px;
  padding:10px 10px 9px;
}
.fg:focus-within{
  border-color:rgba(57,73,171,.6);
  box-shadow:0 0 0 2px rgba(57,73,171,.14);
}
.fl{
  display:flex;
  align-items:center;
  gap:6px;
  font-size:10px;
  font-weight:700;
  color:#9fb5cc;
  margin-bottom:6px;
  text-transform:uppercase;
  letter-spacing:.55px;
}
.fl::before{
  content:"";
  width:6px;
  height:6px;
  border-radius:50%;
  background:var(--brand-light);
  opacity:.9;
}
.fi{
  width:100%;
  background:linear-gradient(180deg,#0f2236 0%, #0d1f31 100%);
  border:1px solid var(--border);
  border-radius:9px;
  padding:9px 12px;
  color:var(--text);
  font-size:12px;
  outline:none;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.03);
  transition:border-color .15s, box-shadow .15s, background .15s, transform .08s;
}
.fi:hover{
  border-color:#2b4a6c;
  background:linear-gradient(180deg,#11273d 0%, #0f2338 100%);
}
.fi:focus{
  border-color:var(--brand-light);
  box-shadow:0 0 0 3px rgba(57,73,171,.18), inset 0 1px 0 rgba(255,255,255,.05);
  background:linear-gradient(180deg,#122a42 0%, #10273d 100%);
}
.fi::placeholder{color:rgba(152,175,199,.52)}
.fi:disabled{
  opacity:.65;
  cursor:not-allowed;
  background:#0b1a29;
}
select.fi{
  cursor:pointer;
  appearance:none;
  -webkit-appearance:none;
  -moz-appearance:none;
  padding-right:34px;
  color-scheme:dark;
  background-color:#102338;
  background-image:
    linear-gradient(45deg,transparent 50%, #8fa9c5 50%),
    linear-gradient(135deg,#8fa9c5 50%, transparent 50%);
  background-position:
    calc(100% - 16px) calc(50% - 2px),
    calc(100% - 11px) calc(50% - 2px);
  background-size:5px 5px,5px 5px;
  background-repeat:no-repeat;
}
select.fi:focus{
  background-color:#122a42;
}
select.fi option{
  background:#12263b;
  color:#dce8f5;
  padding:8px 10px;
}
select.fi option:hover,
select.fi option:focus,
select.fi option:checked{
  background:linear-gradient(90deg,#1b4f92 0%, #2565bf 100%);
  color:#ffffff;
}
select.fi optgroup{
  background:#0f2134;
  color:#8fb0d1;
  font-weight:700;
}
.native-select-hidden-cm{
  display:none !important;
}
.cm-select-shell{
  position:relative;
  display:block;
  user-select:none;
}
.cm-select-trigger{
  width:100%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  background:linear-gradient(180deg,#0f2236 0%, #0d1f31 100%);
  border:1px solid var(--border);
  border-radius:9px;
  padding:9px 12px;
  color:var(--text);
  font-size:12px;
  font-weight:500;
  cursor:pointer;
  transition:border-color .15s, box-shadow .15s, background .15s;
}
.cm-select-trigger:hover{
  border-color:#2b4a6c;
  background:linear-gradient(180deg,#11273d 0%, #0f2338 100%);
}
.cm-select-shell.open .cm-select-trigger{
  border-color:var(--brand-light);
  box-shadow:0 0 0 3px rgba(57,73,171,.18), inset 0 1px 0 rgba(255,255,255,.05);
  background:linear-gradient(180deg,#122a42 0%, #10273d 100%);
}
.cm-select-trigger-label{
  overflow:hidden;
  white-space:nowrap;
  text-overflow:ellipsis;
}
.cm-select-trigger-icon{
  color:#8fa9c5;
  font-size:11px;
  transition:transform .2s ease;
}
.cm-select-shell.open .cm-select-trigger-icon{
  transform:rotate(180deg);
  color:var(--brand-light);
}
.cm-select-menu{
  position:absolute;
  left:0;
  top:calc(100% + 5px);
  min-width:100%;
  background:#12263b;
  border:1px solid #2b4a6b;
  border-radius:10px;
  box-shadow:0 14px 34px rgba(0,0,0,.4);
  padding:4px;
  max-height:220px;
  overflow-y:auto;
  z-index:4000;
  opacity:0;
  visibility:hidden;
  transform:translateY(-4px);
  transition:opacity .16s ease, visibility .16s ease, transform .16s ease;
}
.cm-select-shell.open .cm-select-menu{
  opacity:1;
  visibility:visible;
  transform:translateY(0);
}
.cm-select-option{
  width:100%;
  text-align:left;
  border:none;
  background:transparent;
  color:#dce8f5;
  font-size:12px;
  padding:8px 10px;
  border-radius:7px;
  cursor:pointer;
}
.cm-select-option:hover{
  background:#1a3552;
  color:#ffffff;
}
.cm-select-option.selected{
  background:linear-gradient(90deg,#1b4f92 0%, #2565bf 100%);
  color:#ffffff;
  font-weight:600;
}
input[type="date"].fi{
  color-scheme:dark;
  min-height:36px;
}
input[type="file"].fi{
  padding:6px 8px;
  line-height:1.2;
}
input[type="file"].fi::file-selector-button{
  margin-right:8px;
  border:1px solid var(--border);
  background:var(--card2);
  color:var(--text2);
  border-radius:7px;
  padding:6px 10px;
  cursor:pointer;
}
input[type="file"].fi::file-selector-button:hover{
  border-color:var(--brand);
  color:#c7d7ea;
}
textarea.fi{
  resize:vertical;
  min-height:74px;
  line-height:1.45;
}
.modal-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:1000;align-items:center;justify-content:center}
.modal-overlay.open{display:flex}
.modal{
  background:linear-gradient(180deg,#14283f 0%, #12243a 100%);
  border:1px solid #274768;
  border-radius:14px;
  width:720px;
  max-width:92vw;
  max-height:88vh;
  overflow-y:auto;
  padding:0;
  box-shadow:0 24px 60px rgba(0,0,0,.45);
}
.modal::-webkit-scrollbar{width:4px}.modal::-webkit-scrollbar-thumb{background:var(--border)}
.mh{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--card);z-index:1}
.mh h2{font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px}.mh h2 i{color:var(--brand-light)}
.mx{width:30px;height:30px;border-radius:50%;background:var(--navy);border:1px solid var(--border);color:var(--text2);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:13px}
.mx:hover{background:var(--danger);color:#fff;border-color:var(--danger)}
.mb{
  padding:20px;
  display:grid;
  gap:2px;
  background:
    radial-gradient(1200px 260px at 0% 0%, rgba(57,73,171,.12), transparent 52%),
    radial-gradient(900px 240px at 100% 100%, rgba(26,143,227,.08), transparent 55%);
}
.mf{
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:8px;
  padding:14px 20px;
  border-top:1px solid #2b4a6b;
  position:sticky;
  bottom:0;
  background:linear-gradient(180deg,rgba(21,39,60,.95),rgba(16,33,52,.98));
  backdrop-filter:blur(4px);
}
.form-row{
  display:flex;
  gap:12px;
  margin-bottom:2px;
}
.form-row .fg{flex:1}
.ai-glow{border:1px solid rgba(168,85,247,.35);background:linear-gradient(135deg,rgba(48,63,159,.08),rgba(142,68,173,.08))}
.ai-tag{display:inline-flex;align-items:center;gap:4px;background:rgba(168,85,247,.15);color:#a855f7;border:1px solid rgba(168,85,247,.3);padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700}
.info-bar{background:rgba(48,63,159,.12);border:1px solid rgba(48,63,159,.3);border-radius:8px;padding:10px 14px;font-size:11px;color:var(--brand-light);display:flex;align-items:center;gap:8px;margin-bottom:14px}
.info-bar i{font-size:13px}
.escalation-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:14px;font-size:10px;font-weight:700;cursor:pointer}
.esc-up{background:rgba(244,185,66,.15);color:var(--gold);border:1px solid rgba(244,185,66,.3)}
.esc-down{background:var(--brand-glow);color:var(--brand-light);border:1px solid rgba(48,63,159,.35)}
.esc-lateral{background:rgba(15,196,181,.12);color:#0fc4b5;border:1px solid rgba(15,196,181,.25)}
.progress-bar{height:6px;background:var(--navy);border-radius:3px;overflow:hidden;margin-top:6px}
.progress-fill{height:100%;border-radius:3px;transition:width .3s}
.section-divider{border:none;border-top:1px solid var(--border);margin:16px 0}
.conn-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.conn-card{background:var(--card2);border:1px solid var(--border);border-radius:9px;padding:12px;text-align:center;cursor:pointer;transition:all .12s}
.conn-card:hover{border-color:var(--brand);transform:translateY(-2px)}
.conn-card i{font-size:20px;margin-bottom:6px;display:block}
.conn-card .cc-name{font-size:11px;font-weight:600;color:#fff}
.conn-card .cc-role{font-size:9px;color:var(--text2);margin-top:2px}
.timeline-item{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid rgba(30,58,88,.3)}
.timeline-dot{width:10px;height:10px;border-radius:50%;margin-top:4px;flex-shrink:0}
.timeline-content{flex:1}.timeline-content .tc-title{font-size:12px;font-weight:600;color:#fff}
.timeline-content .tc-sub{font-size:10.5px;color:var(--text2);margin-top:2px}
.timeline-content .tc-time{font-size:10px;color:var(--text2);margin-top:4px}
.gantt-bar{height:22px;border-radius:4px;display:flex;align-items:center;padding:0 8px;font-size:10px;font-weight:600;color:#fff;white-space:nowrap;margin:2px 0}
.approval-queue-item{display:flex;align-items:center;gap:12px;padding:12px;background:var(--card2);border:1px solid var(--border);border-radius:8px;margin-bottom:8px}
.approval-queue-item:hover{border-color:var(--brand)}
.aq-icon{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.aq-content{flex:1}.aq-content .aq-title{font-size:12px;font-weight:600;color:#fff}
.aq-content .aq-sub{font-size:10.5px;color:var(--text2);margin-top:2px}
.aq-actions{display:flex;gap:4px}
.staff-card{background:var(--card2);border:1px solid var(--border);border-radius:9px;padding:14px;text-align:center}
.staff-card:hover{border-color:var(--brand)}
.staff-ava{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;color:#fff;margin:0 auto 8px}
</style>
</head>
<body>
<!-- ==================== SIDEBAR ==================== -->
<div id="sb">
<div class="sb-logo">
<div class="li">CM</div>
<div class="lt">Crew<span>Dex</span><small>Crewing Manager — Strategic Lead</small></div>
</div>

<div class="sbl">Strategic Overview</div>
<div class="ni active" onclick="nav('s-dash')"><i class="fa-solid fa-gauge-high"></i> Dashboard <span class="nb bl">Live</span></div>
<div class="ni" onclick="nav('s-approvals')"><i class="fa-solid fa-clipboard-check"></i> Approval Queue <span class="nb">14</span></div>
<div class="ni" onclick="nav('s-staff')"><i class="fa-solid fa-users-gear"></i> Staff Activity Monitor</div>

<div class="sbl">Fleet &amp; Manning</div>
<div class="ni ni-static" data-nav="s-gantt"><i class="fa-solid fa-bars-staggered"></i> Gantt Planner</div>
<div class="ni ni-static" data-nav="s-crewmatrix"><i class="fa-solid fa-table-cells"></i> Crew Matrix &amp; Budget</div>
<div class="ni ni-static" data-nav="s-manning"><i class="fa-solid fa-ship"></i> Vessel Manning Status</div>
<div class="ni ni-static" data-nav="s-manning-detail"><i class="fa-solid fa-users-rectangle"></i> Vessel Manning Detail</div>
<div class="ni ni-static" data-nav="s-pool"><i class="fa-solid fa-database"></i> Crew Pool (View)</div>
<div class="ni ni-static" data-nav="s-profile"><i class="fa-solid fa-id-card"></i> Crew Profile (View)</div>

<div class="sbl">Operations Oversight</div>
<div class="ni ni-static" data-nav="s-crewchange"><i class="fa-solid fa-right-left"></i> Crew Changes <span class="nb">12</span></div>
<div class="ni ni-static" data-nav="s-rotation"><i class="fa-solid fa-rotate"></i> Rotation Overview</div>
<div class="ni ni-static" data-nav="s-signon"><i class="fa-solid fa-arrow-right-to-bracket"></i> Sign-On / Sign-Off</div>
<div class="ni ni-static" data-nav="s-contract"><i class="fa-solid fa-file-signature"></i> Contracts (Review)</div>

<div class="sbl">Documents &amp; Compliance</div>
<div class="ni ni-static" data-nav="s-certdoc"><i class="fa-solid fa-certificate"></i> Certificates &amp; Docs</div>
<div class="ni ni-static" data-nav="s-certexpiry"><i class="fa-solid fa-clock-rotate-left"></i> Certificate Expiry <span class="nb w">28</span></div>
<div class="ni ni-static" data-nav="s-training"><i class="fa-solid fa-graduation-cap"></i> Training &amp; Competency</div>
<div class="ni ni-static" data-nav="s-psc"><i class="fa-solid fa-passport"></i> PSC (Crew Related)</div>
<div class="ni ni-static" data-nav="s-flag"><i class="fa-solid fa-flag"></i> Flag State Compliance</div>

<div class="sbl">Budget &amp; Finance</div>
<div class="ni ni-static" data-nav="s-wage"><i class="fa-solid fa-money-bill-wave"></i> Wage &amp; Payroll</div>
<div class="ni ni-static" data-nav="s-travel"><i class="fa-solid fa-plane"></i> Travel &amp; Logistics</div>

<div class="sbl">Agencies &amp; Agents</div>
<div class="ni ni-static" data-nav="s-manningagent"><i class="fa-solid fa-building"></i> Manning Agencies</div>
<div class="ni ni-static" data-nav="s-portagent"><i class="fa-solid fa-anchor"></i> Port Agents</div>

<div class="sbl">HR &amp; Welfare</div>
<div class="ni ni-static" data-nav="s-leave"><i class="fa-solid fa-calendar-check"></i> Leave &amp; Vacation</div>
<div class="ni ni-static" data-nav="s-medical"><i class="fa-solid fa-heart-pulse"></i> Medical &amp; Fitness</div>
<div class="ni ni-static" data-nav="s-provisions"><i class="fa-solid fa-utensils"></i> Provisions &amp; Accommodation</div>
<div class="ni ni-static" data-nav="s-complaints"><i class="fa-solid fa-comment-dots"></i> Complaints &amp; Grievances</div>
<div class="ni ni-static" data-nav="s-discipline"><i class="fa-solid fa-gavel"></i> Disciplinary Actions</div>
<div class="ni ni-static" data-nav="s-recruit"><i class="fa-solid fa-user-plus"></i> Recruitment Oversight</div>
<div class="ni ni-static" data-nav="s-appraisal"><i class="fa-solid fa-star-half-stroke"></i> Crew Appraisals</div>
<div class="ni ni-static" data-nav="s-insurance"><i class="fa-solid fa-shield-heart"></i> Insurance &amp; P&amp;I</div>

<div class="sbl">Policy &amp; Strategy</div>
<div class="ni ni-static" data-nav="s-policy"><i class="fa-solid fa-book"></i> Policy &amp; SOP</div>
<div class="ni ni-static" data-nav="s-comms"><i class="fa-solid fa-tower-broadcast"></i> Crew Communication</div>
<div class="ni ni-static" data-nav="s-reports"><i class="fa-solid fa-chart-pie"></i> Reports &amp; Analytics</div>

<div class="sbl"><i class="fa-solid fa-robot" style="margin-right:4px"></i> AI Features</div>
<div class="ni ni-static" data-nav="s-ai-match"><i class="fa-solid fa-brain"></i> AI Crew Matching</div>
<div class="ni ni-static" data-nav="s-ai-cert"><i class="fa-solid fa-wand-magic-sparkles"></i> AI Cert Expiry Predictor</div>
<div class="ni ni-static" data-nav="s-ai-rotation"><i class="fa-solid fa-rotate"></i> AI Rotation Optimizer</div>
<div class="ni ni-static" data-nav="s-ai-wage"><i class="fa-solid fa-scale-balanced"></i> AI Wage Benchmarking</div>
<div class="ni ni-static" data-nav="s-ai-gap"><i class="fa-solid fa-puzzle-piece"></i> AI Competency Gap</div>
<div class="ni ni-static" data-nav="s-ai-travel"><i class="fa-solid fa-route"></i> AI Travel Cost Optimizer</div>
<div class="ni ni-static" data-nav="s-ai-forecast"><i class="fa-solid fa-chart-line"></i> AI Manning Forecast</div>

<div class="sbl">System</div>
<div class="ni ni-static" data-nav="s-escalation"><i class="fa-solid fa-arrows-up-down"></i> Inter-Portal Escalations <span class="nb">5</span></div>
<div class="ni ni-static" data-nav="s-audit"><i class="fa-solid fa-list-check"></i> Audit Trail &amp; Logs</div>
<div class="ni ni-static" data-nav="s-settings"><i class="fa-solid fa-sliders"></i> Settings &amp; Config</div>

<div class="user-block">
<div class="user-ava">CM</div>
<div class="user-info"><div class="un">Crewing Manager</div><div class="ur">Strategic Lead</div></div>
</div>
</div>

<div id="main">
<div id="topbar">
<div id="pg-title"><i class="fa-solid fa-gauge-high ic"></i> Dashboard</div>
<button class="tbtn"><i class="fa-solid fa-bell"></i> Notifications <span class="nb">8</span></button>
<button class="tbtn brand"><i class="fa-solid fa-robot"></i> AI Assistant</button>
<button class="tbtn" onclick="nav('s-approvals')"><i class="fa-solid fa-clipboard-check"></i> Approvals <span class="nb">14</span></button>
<button class="tbtn emergency" onclick="openModal('m-emergency')"><i class="fa-solid fa-triangle-exclamation"></i> Emergency</button>
</div>
<div id="content">

<div class="screen active" id="s-dash">
<div class="info-bar"><i class="fa-solid fa-crown"></i> <strong>Crewing Manager — Strategic Lead.</strong> Manage department budgets, crew matrices, manning agency relationships, and approve/escalate operational decisions. Monitor all junior staff activities.</div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
  <span class="b b-gold"><i class="fa-solid fa-crown"></i> MD Director</span>
  <span class="b b-blue"><i class="fa-solid fa-ship"></i> Fleet Director</span>
  <span class="b b-green"><i class="fa-solid fa-users"></i> HR Director</span>
  <span class="b b-orange"><i class="fa-solid fa-shield-halved"></i> DPA</span>
  <span class="b b-red"><i class="fa-solid fa-fire-extinguisher"></i> Safety</span>
  <span class="b b-purple"><i class="fa-solid fa-clipboard-check"></i> QHSE</span>
  <span class="b b-teal"><i class="fa-solid fa-gear"></i> Technical</span>
  <span class="b b-gray"><i class="fa-solid fa-anchor"></i> Vessels</span>
</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
  <span class="b b-brand"><i class="fa-solid fa-arrow-down"></i> Crewing Superintendent</span>
  <span class="b b-brand"><i class="fa-solid fa-arrow-down"></i> Sr Crewing Officer</span>
  <span class="b b-brand"><i class="fa-solid fa-arrow-down"></i> Crewing Officer</span>
  <span class="b b-brand"><i class="fa-solid fa-arrow-down"></i> Crewing Coordinator</span>
  <span class="b b-brand"><i class="fa-solid fa-arrow-down"></i> Document Controller</span>
</div>

<div class="row" style="margin-top:14px">
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#303F9F,#1A237E);color:#fff"><i class="fa-solid fa-users"></i></div><div class="sl">Total Crew Pool</div><div class="sv">2,847</div><div class="ss">+42 this month</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#1a8fe3,#1565c0);color:#fff"><i class="fa-solid fa-ship"></i></div><div class="sl">Active Vessels</div><div class="sv">48</div><div class="ss">Manning: 96.2%</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#e84545,#c0392b);color:#fff"><i class="fa-solid fa-clipboard-check"></i></div><div class="sl">Pending Approvals</div><div class="sv">14</div><div class="ss">3 urgent</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:#fff"><i class="fa-solid fa-money-bill-wave"></i></div><div class="sl">Monthly Budget</div><div class="sv">$1.8M</div><div class="ss">87% utilized</div></div></div>
</div>

<div class="row">
<div class="c2">
<div class="card"><div class="ch"><h3>Approval Queue (Top Priority)</h3><div class="ca"><button class="tbtn pri" onclick="nav('s-approvals')"><i class="fa-solid fa-arrow-right"></i> View All (14)</button></div></div>
<div class="approval-queue-item"><div class="aq-icon" style="background:rgba(232,69,69,.15);color:#e84545"><i class="fa-solid fa-right-left"></i></div><div class="aq-content"><div class="aq-title">Emergency Crew Change — MV Horizon Trader (Master repatriation)</div><div class="aq-sub">Submitted by Crewing Supt. Sarah Lee · 30 min ago</div></div><div class="aq-actions"><button class="tbtn green"><i class="fa-solid fa-check"></i></button><button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></div></div>
<div class="approval-queue-item"><div class="aq-icon" style="background:rgba(244,185,66,.15);color:#f4b942"><i class="fa-solid fa-money-bill-wave"></i></div><div class="aq-content"><div class="aq-title">Training Budget Override — ECDIS courses for 8 officers ($24K)</div><div class="aq-sub">Submitted by Crewing Officer Anna Kim · 2 hours ago</div></div><div class="aq-actions"><button class="tbtn green"><i class="fa-solid fa-check"></i></button><button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></div></div>
<div class="approval-queue-item"><div class="aq-icon" style="background:rgba(48,63,159,.15);color:var(--brand-light)"><i class="fa-solid fa-file-signature"></i></div><div class="aq-content"><div class="aq-title">Contract Extension — 3 officers on MV Nordic Wave (+2 months each)</div><div class="aq-sub">Submitted by Crewing Supt. Sarah Lee · 5 hours ago</div></div><div class="aq-actions"><button class="tbtn green"><i class="fa-solid fa-check"></i></button><button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></div></div>
</div>
</div>
<div class="c2">
<div class="card"><div class="ch"><h3>AI Insights & Recommendations</h3><div class="ca"><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#a855f7"></div><div class="timeline-content"><div class="tc-title"><i class="fa-solid fa-brain"></i> AI: 5 optimal Master candidates for MV Horizon Trader</div><div class="tc-sub">Matching score 94% — ready for your review</div><div class="tc-time">2 min ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#e84545"></div><div class="timeline-content"><div class="tc-title"><i class="fa-solid fa-triangle-exclamation"></i> AI: 12 STCW certs at risk before renewal</div><div class="tc-sub">Budget impact: $18K if external courses needed</div><div class="tc-time">15 min ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#2ecc71"></div><div class="timeline-content"><div class="tc-title"><i class="fa-solid fa-route"></i> AI: Alternative routing saves $4,200 on 3 travel bookings</div><div class="tc-sub">Fujairah crew change — approve savings?</div><div class="tc-time">1 hour ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#f39c12"></div><div class="timeline-content"><div class="tc-title"><i class="fa-solid fa-utensils"></i> Provision delay alert: MV Dragon Bulk (3 days overdue)</div><div class="tc-sub">Escalation recommended to Fleet Director</div><div class="tc-time">2 hours ago</div></div></div>
</div>
</div>
</div>

<div class="row">
<div class="c3">
<div class="card"><div class="ch"><h3>Junior Staff Activity</h3><div class="ca"><button class="tbtn" onclick="nav('s-staff')"><i class="fa-solid fa-arrow-right"></i> Full View</button></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#2ecc71"></div><div class="timeline-content"><div class="tc-title">Sarah Lee (Crewing Supt) processed 3 crew changes</div><div class="tc-time">Last active: 10 min ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#1a8fe3"></div><div class="timeline-content"><div class="tc-title">Anna Kim (Crewing Officer) added 2 new crew profiles</div><div class="tc-time">Last active: 25 min ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#f39c12"></div><div class="timeline-content"><div class="tc-title">Mark Chen (Crew Coordinator) booked 4 travel itineraries</div><div class="tc-time">Last active: 45 min ago</div></div></div>
</div>
</div>
<div class="c3">
<div class="card"><div class="ch"><h3>Inter-Portal Notifications</h3><div class="ca"></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#f4b942"></div><div class="timeline-content"><div class="tc-title"><span class="b b-gold">MD</span> Budget approval needed for Q3 training</div><div class="tc-sub">ESC-CM→MD-0042 — $68K</div><div class="tc-time">30 min ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#2E7D32"></div><div class="timeline-content"><div class="tc-title"><span class="b b-green">HR</span> New CBA wage rates approved</div><div class="tc-sub">Effective 01-Jun-2026</div><div class="tc-time">1 hour ago</div></div></div>
<div class="timeline-item"><div class="timeline-dot" style="background:#E65100"></div><div class="timeline-content"><div class="tc-title"><span class="b b-orange">DPA</span> ISM audit crew docs needed</div><div class="tc-sub">MV Atlantic Glory — 15-May-2026</div><div class="tc-time">3 hours ago</div></div></div>
</div>
</div>
<div class="c3">
<div class="card"><div class="ch"><h3>Budget Overview</h3><div class="ca"><button class="tbtn" onclick="nav('s-crewmatrix')"><i class="fa-solid fa-arrow-right"></i> Detail</button></div></div>
<div style="margin-bottom:10px"><span style="font-size:11px;color:var(--text2)">Crew Wages (87%)</span><div class="progress-bar"><div class="progress-fill" style="width:87%;background:var(--brand-light)"></div></div><span style="font-size:10px;color:var(--brand-light)">$1.24M / $1.42M</span></div>
<div style="margin-bottom:10px"><span style="font-size:11px;color:var(--text2)">Travel & Logistics (72%)</span><div class="progress-bar"><div class="progress-fill" style="width:72%;background:var(--success)"></div></div><span style="font-size:10px;color:var(--success)">$42.5K / $59K</span></div>
<div style="margin-bottom:10px"><span style="font-size:11px;color:var(--text2)">Training Budget (45%)</span><div class="progress-bar"><div class="progress-fill" style="width:45%;background:var(--warn)"></div></div><span style="font-size:10px;color:var(--warn)">$68K / $150K</span></div>
<div><span style="font-size:11px;color:var(--text2)">Manning Agency Fees (91%)</span><div class="progress-bar"><div class="progress-fill" style="width:91%;background:var(--danger)"></div></div><span style="font-size:10px;color:var(--danger)">$182K / $200K — review needed</span></div>
</div>
</div>
</div>

<div class="row"><div class="col">
<div class="card"><div class="ch"><h3>Hierarchy & Portal Connections</h3><div class="ca"></div></div>
<div class="conn-grid">
<div class="conn-card" style="border-color:rgba(244,185,66,.3)"><i class="fa-solid fa-crown" style="color:#f4b942"></i><div class="cc-name">MD Director</div><div class="cc-role">Budget Approvals · Strategy</div></div>
<div class="conn-card" style="border-color:rgba(26,143,227,.3)"><i class="fa-solid fa-ship" style="color:#1a8fe3"></i><div class="cc-name">Fleet Director</div><div class="cc-role">Fleet Manning · Vessel Ops</div></div>
<div class="conn-card" style="border-color:rgba(46,125,50,.3)"><i class="fa-solid fa-users" style="color:#2E7D32"></i><div class="cc-name">HR Director</div><div class="cc-role">HR Policies · Contracts · CBA</div></div>
<div class="conn-card" style="border-color:rgba(230,81,0,.3)"><i class="fa-solid fa-shield-halved" style="color:#E65100"></i><div class="cc-name">DPA</div><div class="cc-role">ISM · Crew Compliance</div></div>
<div class="conn-card" style="border-color:rgba(211,47,47,.3)"><i class="fa-solid fa-fire-extinguisher" style="color:#D32F2F"></i><div class="cc-name">Safety</div><div class="cc-role">Safety Training · Drills</div></div>
<div class="conn-card" style="border-color:rgba(123,31,162,.3)"><i class="fa-solid fa-clipboard-check" style="color:#7B1FA2"></i><div class="cc-name">QHSE</div><div class="cc-role">Quality Audits · Standards</div></div>
<div class="conn-card" style="border-color:rgba(0,131,143,.3)"><i class="fa-solid fa-gear" style="color:#00838F"></i><div class="cc-name">Technical</div><div class="cc-role">Tech Manning · Quals</div></div>
<div class="conn-card" style="border-color:rgba(48,63,159,.3)"><i class="fa-solid fa-anchor" style="color:var(--brand-light)"></i><div class="cc-name">Vessels</div><div class="cc-role">Onboard Crew · Reports</div></div>
</div>
<div class="info-bar" style="background:var(--brand-glow);border-color:rgba(48,63,159,.3)"><i class="fa-solid fa-sitemap"></i> <strong>Direct Reports:</strong> Crewing Superintendent → Sr Crewing Officer → Crewing Officer → Crewing Coordinator → Document Controller &nbsp;|&nbsp; <strong>External:</strong> Manning Agencies · Port Agents</div>
</div>
</div></div>
</div>

<div class="screen" id="s-approvals">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Items requiring Crewing Manager approval — crew changes, budget overrides, contract extensions, emergency actions, escalations from junior staff.</div>
<div class="tabs" id="appr-tabs"><button class="tb active" onclick="switchTab(this,'appr-tabsp','appr-tabsp-0')">All Pending</button><button class="tb" onclick="switchTab(this,'appr-tabsp','appr-tabsp-1')">Crew Changes</button><button class="tb" onclick="switchTab(this,'appr-tabsp','appr-tabsp-2')">Budget/Finance</button><button class="tb" onclick="switchTab(this,'appr-tabsp','appr-tabsp-3')">Contracts</button><button class="tb" onclick="switchTab(this,'appr-tabsp','appr-tabsp-4')">Training</button><button class="tb" onclick="switchTab(this,'appr-tabsp','appr-tabsp-5')">Escalations</button><button class="tb" onclick="switchTab(this,'appr-tabsp','appr-tabsp-6')">Resolved</button></div>
<div class="tp" id="appr-tabsp-0" data-group="appr-tabsp" style="display:block">
<div class="row">
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#e84545,#c0392b);color:#fff"><i class="fa-solid fa-clipboard-check"></i></div><div class="sl">Urgent</div><div class="sv">3</div><div class="ss">Immediate action</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#f39c12,#e67e22);color:#fff"><i class="fa-solid fa-clock"></i></div><div class="sl">Pending</div><div class="sv">14</div><div class="ss">Awaiting review</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:#fff"><i class="fa-solid fa-check-circle"></i></div><div class="sl">Approved (MTD)</div><div class="sv">42</div><div class="ss">This month</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#1a8fe3,#1565c0);color:#fff"><i class="fa-solid fa-xmark-circle"></i></div><div class="sl">Rejected (MTD)</div><div class="sv">3</div><div class="ss">With reasons</div></div></div>
</div>
<div class="card"><div class="ch"><h3>Pending Approvals</h3><div class="ca"><button class="tbtn"><i class="fa-solid fa-filter"></i> Filter</button></div></div>
<div class="tw"><table><thead><tr><th>#</th><th>Type</th><th>Subject</th><th>Submitted By</th><th>Role</th><th>Date</th><th>Priority</th><th>Budget Impact</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>APR-001</td><td><span class="b b-red">Emergency CC</span></td><td>Master repatriation — MV Horizon Trader</td><td>Sarah Lee</td><td>Crewing Supt</td><td>30-Apr-26</td><td><span class="b b-red">Urgent</span></td><td>$8,200</td><td><span class="b b-gold">Pending</span></td><td><button class="tbtn green" onclick="openModal('m-approve')"><i class="fa-solid fa-check"></i> Approve</button> <button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-002</td><td><span class="b b-gold">Budget</span></td><td>ECDIS training for 8 officers ($24K)</td><td>Anna Kim</td><td>Crewing Officer</td><td>30-Apr-26</td><td><span class="b b-gold">High</span></td><td>$24,000</td><td><span class="b b-gold">Pending</span></td><td><button class="tbtn green" onclick="openModal('m-approve')"><i class="fa-solid fa-check"></i> Approve</button> <button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-003</td><td><span class="b b-blue">Contract</span></td><td>3 officer contract extensions — MV Nordic Wave</td><td>Sarah Lee</td><td>Crewing Supt</td><td>29-Apr-26</td><td><span class="b b-blue">Normal</span></td><td>$36,600</td><td><span class="b b-gold">Pending</span></td><td><button class="tbtn green" onclick="openModal('m-approve')"><i class="fa-solid fa-check"></i> Approve</button> <button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-004</td><td><span class="b b-teal">Crew Change</span></td><td>Routine C/E relief — MV Dragon Bulk</td><td>Anna Kim</td><td>Crewing Officer</td><td>28-Apr-26</td><td><span class="b b-blue">Normal</span></td><td>$4,800</td><td><span class="b b-gold">Pending</span></td><td><button class="tbtn green" onclick="openModal('m-approve')"><i class="fa-solid fa-check"></i> Approve</button> <button class="tbtn danger"><i class="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-005</td><td><span class="b b-purple">Escalation</span></td><td>Provision delay — MV Dragon Bulk (3 days overdue)</td><td>Mark Chen</td><td>Crew Coordinator</td><td>28-Apr-26</td><td><span class="b b-red">Urgent</span></td><td>—</td><td><span class="b b-gold">Pending</span></td><td><button class="tbtn orange" onclick="openModal('m-escalateup')"><i class="fa-solid fa-arrow-up"></i> Escalate</button> <button class="tbtn green"><i class="fa-solid fa-check"></i></button></td></tr></tbody></table></div>
</div>
</div>
<div class="tp" id="appr-tabsp-1" data-group="appr-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Crew Change Approvals</h3><button class="tbtn"><i class="fa-solid fa-filter"></i> Filter</button></div><div class="tw"><table><thead><tr><th>ID</th><th>Vessel</th><th>Rank</th><th>Port</th><th>Status</th><th>Action</th></tr></thead><tbody><tr><td>CC-0033</td><td>MV Dragon Bulk</td><td>C/E</td><td>Fujairah</td><td><span class="b b-gold">Pending CM</span></td><td><button class="tbtn green" onclick="openModal('m-approve')">Approve</button></td></tr></tbody></table></div></div></div>
<div class="tp" id="appr-tabsp-2" data-group="appr-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Budget & Finance Approvals</h3><span class="b b-gold">2 Items</span></div><div class="tw"><table><thead><tr><th>Ref</th><th>Type</th><th>Amount</th><th>Submitter</th><th>Status</th></tr></thead><tbody><tr><td>BUD-188</td><td>Travel Revision</td><td>$8,450</td><td>Anna Kim</td><td><span class="b b-gold">Pending</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="appr-tabsp-3" data-group="appr-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Contract Approvals</h3><span class="b b-blue">In Review</span></div><div class="tw"><table><thead><tr><th>Contract</th><th>Crew</th><th>Duration</th><th>Wage</th><th>Action</th></tr></thead><tbody><tr><td>CON-0901</td><td>New Hire #1</td><td>6 Months</td><td>$4,800/m</td><td><button class="tbtn green" onclick="openModal('m-approve')">Approve</button></td></tr></tbody></table></div></div></div>
<div class="tp" id="appr-tabsp-4" data-group="appr-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Training Approvals</h3><button class="tbtn brand" onclick="nav('s-ai-gap')"><i class="fa-solid fa-robot"></i> AI Priority</button></div><div class="tw"><table><thead><tr><th>Course</th><th>Crew</th><th>Cost</th><th>Priority</th></tr></thead><tbody><tr><td>ECDIS Type-Specific</td><td>8 Officers</td><td>$24,000</td><td><span class="b b-gold">High</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="appr-tabsp-5" data-group="appr-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Escalation Approvals</h3><button class="tbtn pri" onclick="openModal('m-escalateup')"><i class="fa-solid fa-plus"></i> New</button></div><div class="tw"><table><thead><tr><th>ESC ID</th><th>Portal</th><th>Priority</th><th>Status</th></tr></thead><tbody><tr><td>ESC-CM→MD-0042</td><td>MD</td><td><span class="b b-gold">Medium</span></td><td><span class="b b-gold">Pending</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="appr-tabsp-6" data-group="appr-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Resolved Items</h3><span class="b b-green">Closed This Week: 11</span></div><div class="tw"><table><thead><tr><th>Ref</th><th>Type</th><th>Decision</th><th>Closed On</th></tr></thead><tbody><tr><td>APR-231</td><td>Crew Change</td><td><span class="b b-green">Approved</span></td><td>29-Apr-26</td></tr></tbody></table></div></div></div>
</div>

<div class="screen" id="s-staff">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Monitor all junior staff activities in real-time. View what Crewing Superintendents, Officers, Coordinators, and Document Controllers are doing. Intervene or reassign as needed.</div>
<div class="row">
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,var(--brand),var(--brand-dark));color:#fff"><i class="fa-solid fa-users-gear"></i></div><div class="sl">Staff Online</div><div class="sv">8/12</div><div class="ss">Active now</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:#fff"><i class="fa-solid fa-list-check"></i></div><div class="sl">Tasks Completed (Today)</div><div class="sv">34</div><div class="ss">By all staff</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#f39c12,#e67e22);color:#fff"><i class="fa-solid fa-clock"></i></div><div class="sl">Tasks Pending</div><div class="sv">18</div><div class="ss">Across team</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#e84545,#c0392b);color:#fff"><i class="fa-solid fa-triangle-exclamation"></i></div><div class="sl">Overdue Items</div><div class="sv">3</div><div class="ss">Needs attention</div></div></div>
</div>
<div class="tabs" id="staff-tabs"><button class="tb active" onclick="switchTab(this,'staff-tabsp','staff-tabsp-0')">All Staff</button><button class="tb" onclick="switchTab(this,'staff-tabsp','staff-tabsp-1')">By Role</button><button class="tb" onclick="switchTab(this,'staff-tabsp','staff-tabsp-2')">Activity Log</button><button class="tb" onclick="switchTab(this,'staff-tabsp','staff-tabsp-3')">Workload</button><button class="tb" onclick="switchTab(this,'staff-tabsp','staff-tabsp-4')">Performance</button></div>
<div class="tp" id="staff-tabsp-0" data-group="staff-tabsp" style="display:block">
<div class="row">
<div class="c3"><div class="staff-card"><div class="staff-ava" style="background:linear-gradient(135deg,#1a8fe3,#1565c0)">SL</div><div style="font-size:13px;font-weight:700;color:#fff">Sarah Lee</div><div style="font-size:10px;color:var(--text2)">Crewing Superintendent</div><div style="margin-top:8px"><span class="b b-green">Online</span></div><div style="font-size:10px;color:var(--text2);margin-top:6px">Tasks today: 8 · Pending: 3</div><div style="margin-top:8px"><button class="tbtn" style="width:100%;justify-content:center" onclick="openModal('m-staffdetail')"><i class="fa-solid fa-eye"></i> View Activity</button></div></div></div>
<div class="c3"><div class="staff-card"><div class="staff-ava" style="background:linear-gradient(135deg,#0fc4b5,#00897b)">AK</div><div style="font-size:13px;font-weight:700;color:#fff">Anna Kim</div><div style="font-size:10px;color:var(--text2)">Crewing Officer</div><div style="margin-top:8px"><span class="b b-green">Online</span></div><div style="font-size:10px;color:var(--text2);margin-top:6px">Tasks today: 12 · Pending: 2</div><div style="margin-top:8px"><button class="tbtn" style="width:100%;justify-content:center" onclick="openModal('m-staffdetail')"><i class="fa-solid fa-eye"></i> View Activity</button></div></div></div>
<div class="c3"><div class="staff-card"><div class="staff-ava" style="background:linear-gradient(135deg,#f39c12,#e67e22)">MC</div><div style="font-size:13px;font-weight:700;color:#fff">Mark Chen</div><div style="font-size:10px;color:var(--text2)">Crewing Coordinator</div><div style="margin-top:8px"><span class="b b-green">Online</span></div><div style="font-size:10px;color:var(--text2);margin-top:6px">Tasks today: 6 · Pending: 4</div><div style="margin-top:8px"><button class="tbtn" style="width:100%;justify-content:center" onclick="openModal('m-staffdetail')"><i class="fa-solid fa-eye"></i> View Activity</button></div></div></div>
</div>
<div class="row">
<div class="c3"><div class="staff-card"><div class="staff-ava" style="background:linear-gradient(135deg,#8e44ad,#6c3483)">JP</div><div style="font-size:13px;font-weight:700;color:#fff">James Park</div><div style="font-size:10px;color:var(--text2)">Sr Crewing Officer</div><div style="margin-top:8px"><span class="b b-gold">Away</span></div><div style="font-size:10px;color:var(--text2);margin-top:6px">Tasks today: 5 · Pending: 1</div><div style="margin-top:8px"><button class="tbtn" style="width:100%;justify-content:center" onclick="openModal('m-staffdetail')"><i class="fa-solid fa-eye"></i> View Activity</button></div></div></div>
<div class="c3"><div class="staff-card"><div class="staff-ava" style="background:linear-gradient(135deg,#e84545,#c0392b)">RL</div><div style="font-size:13px;font-weight:700;color:#fff">Rita Lopez</div><div style="font-size:10px;color:var(--text2)">Document Controller</div><div style="margin-top:8px"><span class="b b-green">Online</span></div><div style="font-size:10px;color:var(--text2);margin-top:6px">Tasks today: 14 · Pending: 6</div><div style="margin-top:8px"><button class="tbtn" style="width:100%;justify-content:center" onclick="openModal('m-staffdetail')"><i class="fa-solid fa-eye"></i> View Activity</button></div></div></div>
<div class="c3"><div class="staff-card"><div class="staff-ava" style="background:rgba(152,175,199,.2);color:var(--text2)">TW</div><div style="font-size:13px;font-weight:700;color:#fff">Tom Wilson</div><div style="font-size:10px;color:var(--text2)">Crewing Officer</div><div style="margin-top:8px"><span class="b b-gray">Offline</span></div><div style="font-size:10px;color:var(--text2);margin-top:6px">Last seen: Yesterday 17:30</div><div style="margin-top:8px"><button class="tbtn" style="width:100%;justify-content:center"><i class="fa-solid fa-eye"></i> View Activity</button></div></div></div>
</div>
</div>
<div class="tp" id="staff-tabsp-1" data-group="staff-tabsp" style="display:none"><div class="card"><h3>Staff by Role</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Staff grouped by role — Superintendent, Officers, Coordinators, Doc Controllers</p></div></div>
<div class="tp" id="staff-tabsp-2" data-group="staff-tabsp" style="display:none"><div class="card"><h3>Activity Log</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Chronological activity log of all actions taken by junior staff</p></div></div>
<div class="tp" id="staff-tabsp-3" data-group="staff-tabsp" style="display:none"><div class="card"><h3>Workload Distribution</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Workload distribution analysis — reassign tasks if imbalanced</p></div></div>
<div class="tp" id="staff-tabsp-4" data-group="staff-tabsp" style="display:none"><div class="card"><h3>Staff Performance</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Staff KPIs — tasks completed, response times, escalation rates</p></div></div>
</div>

<div class="screen" id="s-gantt">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Fleet Gantt planner — vessel-wise crew rotation overview. Monitor all rotations, identify gaps, and intervene when plans need adjustment. Crewing Officers manage day-to-day scheduling.</div>
<div class="tabs" id="gantt-tabs"><button class="tb active" onclick="switchTab(this,'gantt-tabsp','gantt-tabsp-0')">Vessel-Wise View</button><button class="tb" onclick="switchTab(this,'gantt-tabsp','gantt-tabsp-1')">Crewing Officer View</button><button class="tb" onclick="switchTab(this,'gantt-tabsp','gantt-tabsp-2')">Rotation Timeline</button><button class="tb" onclick="switchTab(this,'gantt-tabsp','gantt-tabsp-3')">Gap Analysis</button><button class="tb" onclick="switchTab(this,'gantt-tabsp','gantt-tabsp-4')">Intervention Log</button></div>
<div class="tp" id="gantt-tabsp-0" data-group="gantt-tabsp" style="display:block">
<div class="row">
<div class="col">
<div class="card"><div class="ch"><h3>Fleet Rotation Gantt — Vessel Wise</h3><div class="ca"><div class="ca"><button class="tbtn"><i class="fa-solid fa-filter"></i> Filter Vessel</button><button class="tbtn brand"><i class="fa-solid fa-robot"></i> AI Optimize</button><button class="tbtn"><i class="fa-solid fa-download"></i> Export</button></div></div></div>
<div style="overflow-x:auto">
<div style="min-width:900px">
<div style="display:flex;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">
<div style="width:180px;font-size:11px;font-weight:700;color:var(--text2)">VESSEL / RANK</div>
<div style="flex:1;display:flex"><div style="flex:1;text-align:center;font-size:9px;color:var(--text2)">MAY</div><div style="flex:1;text-align:center;font-size:9px;color:var(--text2)">JUN</div><div style="flex:1;text-align:center;font-size:9px;color:var(--text2)">JUL</div><div style="flex:1;text-align:center;font-size:9px;color:var(--text2)">AUG</div><div style="flex:1;text-align:center;font-size:9px;color:var(--text2)">SEP</div><div style="flex:1;text-align:center;font-size:9px;color:var(--text2)">OCT</div></div>
</div>
<div style="font-size:12px;font-weight:700;padding:10px 0 4px;color:var(--brand-light)"><i class="fa-solid fa-ship"></i> MV Pacific Star</div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">Master — J. Smith</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:33%;background:linear-gradient(90deg,#2ecc71,#27ae60)">J. Smith (→Jul)</div></div></div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">Master — M. Brown</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:50%;margin-left:33%;background:linear-gradient(90deg,#1a8fe3,#1565c0)">M. Brown (Jul→Oct)</div></div></div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">C/O — P. Jensen</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:55%;background:linear-gradient(90deg,#2ecc71,#27ae60)">P. Jensen (→Aug)</div></div></div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">C/E — I. Petrov</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:25%;background:linear-gradient(90deg,#f39c12,#e67e22)">I. Petrov (→Jun) <i class="fa-solid fa-triangle-exclamation" style="font-size:8px"></i></div></div></div>
<div style="font-size:12px;font-weight:700;padding:10px 0 4px;color:var(--brand-light)"><i class="fa-solid fa-ship"></i> MV Dragon Bulk</div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">Master — K. Andersen</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:66%;background:linear-gradient(90deg,#2ecc71,#27ae60)">K. Andersen (→Sep)</div></div></div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">C/E — VACANT</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:100%;background:linear-gradient(90deg,#e84545,#c0392b)"><i class="fa-solid fa-exclamation-circle"></i> GAP — No reliever assigned</div></div></div>
<div style="font-size:12px;font-weight:700;padding:10px 0 4px;color:var(--brand-light)"><i class="fa-solid fa-ship"></i> MV Horizon Trader</div>
<div style="display:flex;align-items:center;padding:4px 0"><div style="width:180px;font-size:10px;color:var(--text2)">Master — EMERGENCY</div><div style="flex:1;padding:0 4px"><div class="gantt-bar" style="width:100%;background:linear-gradient(90deg,#e84545,#c0392b)"><i class="fa-solid fa-triangle-exclamation"></i> Emergency repatriation — needs immediate replacement</div></div></div>
</div></div>
<hr class="section-divider">
<div style="display:flex;gap:12px;flex-wrap:wrap">
<span style="font-size:10px;display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;border-radius:3px;background:#2ecc71"></div> On Board</span>
<span style="font-size:10px;display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;border-radius:3px;background:#1a8fe3"></div> Reliever Assigned</span>
<span style="font-size:10px;display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;border-radius:3px;background:#f39c12"></div> Approaching End</span>
<span style="font-size:10px;display:flex;align-items:center;gap:4px"><div style="width:12px;height:12px;border-radius:3px;background:#e84545"></div> Gap / Emergency</span>
</div>
</div>
</div></div>
</div>
<div class="tp" id="gantt-tabsp-1" data-group="gantt-tabsp" style="display:none"><div class="card"><h3>Crewing Officer View</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">View rotations grouped by assigned Crewing Officer — see workload and coverage</p></div></div>
<div class="tp" id="gantt-tabsp-2" data-group="gantt-tabsp" style="display:none"><div class="card"><h3>Rotation Timeline</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Full rotation timeline across all vessels with drag-and-drop replanning</p></div></div>
<div class="tp" id="gantt-tabsp-3" data-group="gantt-tabsp" style="display:none"><div class="card"><h3>Gap Analysis</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">AI-powered gap analysis identifying manning gaps before they become critical</p></div></div>
<div class="tp" id="gantt-tabsp-4" data-group="gantt-tabsp" style="display:none"><div class="card"><h3>Intervention Log</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Log of all Crewing Manager interventions — plan changes, overrides, and emergency decisions</p></div></div>
</div>

<div class="screen" id="s-crewmatrix">
<div class="info-bar"><i class="fa-solid fa-table-cells"></i> <strong>Crewing Manager Responsibility:</strong> Define crew matrices with shipowners, manage total crew budget, and establish manning standards. Connected to: <span class="b b-gold">MD</span> <span class="b b-green">HR</span> <span class="b b-blue">Fleet Dir</span></div>
<div class="tabs" id="matrix-tabs"><button class="tb active" onclick="switchTab(this,'matrix-tabsp','matrix-tabsp-0')">Crew Matrices</button><button class="tb" onclick="switchTab(this,'matrix-tabsp','matrix-tabsp-1')">Budget Dashboard</button><button class="tb" onclick="switchTab(this,'matrix-tabsp','matrix-tabsp-2')">Salary Disbursement</button><button class="tb" onclick="switchTab(this,'matrix-tabsp','matrix-tabsp-3')">Cost per Vessel</button><button class="tb" onclick="switchTab(this,'matrix-tabsp','matrix-tabsp-4')">Manning Standards</button><button class="tb" onclick="switchTab(this,'matrix-tabsp','matrix-tabsp-5')">Shipowner Agreements</button></div>
<div class="tp" id="matrix-tabsp-0" data-group="matrix-tabsp" style="display:block">
<div class="card"><div class="ch"><h3>Crew Matrices by Vessel</h3><div class="ca"><div class="ca"><button class="tbtn pri" onclick="openModal('m-crewmatrix')"><i class="fa-solid fa-plus"></i> Define New Matrix</button><button class="tbtn"><i class="fa-solid fa-download"></i> Export</button></div></div></div>
<div class="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Shipowner</th><th>Matrix Version</th><th>Officers</th><th>Ratings</th><th>Total</th><th>Budget/Month</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td><strong>MV Pacific Star</strong></td><td>Bulk Carrier</td><td>Panama</td><td>Pacific Shipping Ltd</td><td>v3.2</td><td>8</td><td>14</td><td>22</td><td>$114,800</td><td><span class="b b-green">Active</span></td><td><button class="tbtn" onclick="openModal('m-crewmatrix')"><i class="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk Carrier</td><td>Liberia</td><td>Dragon Maritime</td><td>v2.1</td><td>7</td><td>15</td><td>22</td><td>$106,700</td><td><span class="b b-green">Active</span></td><td><button class="tbtn" onclick="openModal('m-crewmatrix')"><i class="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>MV Nordic Wave</strong></td><td>LNG Carrier</td><td>Bahamas</td><td>Nordic Energy AS</td><td>v4.0</td><td>10</td><td>18</td><td>28</td><td>$168,200</td><td><span class="b b-gold">Under Review</span></td><td><button class="tbtn" onclick="openModal('m-crewmatrix')"><i class="fa-solid fa-pen"></i></button></td></tr></tbody></table></div>
</div>
</div>
<div class="tp" id="matrix-tabsp-1" data-group="matrix-tabsp" style="display:none"><div class="card"><h3>Budget Dashboard</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Total crew department budget — wages, travel, training, agency fees with variance analysis</p></div></div>
<div class="tp" id="matrix-tabsp-2" data-group="matrix-tabsp" style="display:none"><div class="card"><h3>Salary Disbursement Overview</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Salary disbursement overview — monthly breakdown by vessel, rank, and currency</p></div></div>
<div class="tp" id="matrix-tabsp-3" data-group="matrix-tabsp" style="display:none"><div class="card"><h3>Cost per Vessel Analysis</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Cost per vessel analysis — compare budgeted vs actual crew costs</p></div></div>
<div class="tp" id="matrix-tabsp-4" data-group="matrix-tabsp" style="display:none"><div class="card"><h3>Manning Standards</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Company manning standards — minimum/optimal crew by vessel type and trade area</p></div></div>
<div class="tp" id="matrix-tabsp-5" data-group="matrix-tabsp" style="display:none"><div class="card"><h3>Shipowner Agreements</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Shipowner agreements on crew matrices, budget caps, and manning specifications</p></div></div>
</div>

<div class="screen" id="s-manning">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> View fleet-wide manning status. Data maintained by Crewing Officers. Crewing Manager monitors, approves manning changes, and escalates gaps.</div>
<div class="row"><div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#303F9F,#1A237E);color:#fff"><i class="fa-solid fa-ship"></i></div><div class="sl">Total Vessels</div><div class="sv">48</div><div class="ss">Under management</div></div></div><div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:#fff"><i class="fa-solid fa-check-circle"></i></div><div class="sl">Fully Manned</div><div class="sv">39</div><div class="ss">81.3%</div></div></div><div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#f39c12,#e67e22);color:#fff"><i class="fa-solid fa-exclamation-triangle"></i></div><div class="sl">Undermanned</div><div class="sv">7</div><div class="ss">Needs attention</div></div></div><div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#e84545,#c0392b);color:#fff"><i class="fa-solid fa-xmark-circle"></i></div><div class="sl">Critical</div><div class="sv">2</div><div class="ss">Immediate action</div></div></div></div>
<div class="tabs" id="manning-tabs"><button class="tb active" onclick="switchTab(this,'manning-tabsp','manning-tabsp-0')">All Vessels</button><button class="tb" onclick="switchTab(this,'manning-tabsp','manning-tabsp-1')">Undermanned</button><button class="tb" onclick="switchTab(this,'manning-tabsp','manning-tabsp-2')">Critical</button><button class="tb" onclick="switchTab(this,'manning-tabsp','manning-tabsp-3')">Compliance</button></div>
<div class="tp" id="manning-tabsp-0" data-group="manning-tabsp" style="display:block">
<div class="card"><div class="ch"><h3>All Vessels</h3><div class="ca"><div class="ca"><button class="tbtn brand"><i class="fa-solid fa-robot"></i> AI Forecast</button><button class="tbtn"><i class="fa-solid fa-download"></i> Export</button></div></div></div><div class="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Required</th><th>On Board</th><th>Gap</th><th>Compliance</th><th>Managed By</th><th>Next Change</th><th>Actions</th></tr></thead><tbody><tr><td><strong>MV Pacific Star</strong></td><td>Bulk</td><td>Panama</td><td>22</td><td>22</td><td><span class="b b-green">0</span></td><td><span class="b b-green">100%</span></td><td>Anna Kim</td><td>05-May-26</td><td><button class="tbtn" onclick="nav('s-manning-detail')"><i class="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk</td><td>Liberia</td><td>22</td><td>21</td><td><span class="b b-gold">1</span></td><td><span class="b b-gold">95.5%</span></td><td>Sarah Lee</td><td>08-May-26</td><td><button class="tbtn" onclick="nav('s-manning-detail')"><i class="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>MV Horizon Trader</strong></td><td>Container</td><td>Singapore</td><td>24</td><td>22</td><td><span class="b b-red">2</span></td><td><span class="b b-red">91.7%</span></td><td>Anna Kim</td><td>ASAP</td><td><button class="tbtn danger" onclick="openModal('m-emergency')"><i class="fa-solid fa-triangle-exclamation"></i> Intervene</button></td></tr></tbody></table></div></div>
</div>
<div class="tp" id="manning-tabsp-1" data-group="manning-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Undermanned</h3><span class="b b-gold">3 Vessels</span></div><div class="tw"><table><thead><tr><th>Vessel</th><th>Gap</th><th>Next Port</th><th>Action</th></tr></thead><tbody><tr><td>MV Dragon Bulk</td><td>1</td><td>Fujairah</td><td><button class="tbtn" onclick="nav('s-manning-detail')">Open Detail</button></td></tr></tbody></table></div></div></div>
<div class="tp" id="manning-tabsp-2" data-group="manning-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Critical</h3><span class="b b-red">Immediate Attention</span></div><div class="tw"><table><thead><tr><th>Vessel</th><th>Critical Rank</th><th>Relief ETA</th><th>Status</th></tr></thead><tbody><tr><td>MV Horizon Trader</td><td>2/E</td><td>36 hrs</td><td><span class="b b-red">At Risk</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="manning-tabsp-3" data-group="manning-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Compliance</h3><button class="tbtn"><i class="fa-solid fa-file-export"></i> Export</button></div><div class="tw"><table><thead><tr><th>Vessel</th><th>STCW</th><th>MLC</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>100%</td><td>100%</td><td><span class="b b-green">Compliant</span></td></tr></tbody></table></div></div></div>
</div>

<div class="screen" id="s-manning-detail">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Vessel crew manifest managed by Crewing Officers. Crewing Manager reviews, approves assignments, and handles escalations.</div>
<div class="tabs" id="manning-detail-tabs"><button class="tb active" onclick="switchTab(this,'manning-detail-tabsp','manning-detail-tabsp-0')">Crew Manifest</button><button class="tb" onclick="switchTab(this,'manning-detail-tabsp','manning-detail-tabsp-1')">Manning Scale</button><button class="tb" onclick="switchTab(this,'manning-detail-tabsp','manning-detail-tabsp-2')">Position Matrix</button><button class="tb" onclick="switchTab(this,'manning-detail-tabsp','manning-detail-tabsp-3')">Crew Change Plan</button><button class="tb" onclick="switchTab(this,'manning-detail-tabsp','manning-detail-tabsp-4')">Compliance</button></div>
<div class="tp" id="manning-detail-tabsp-0" data-group="manning-detail-tabsp" style="display:block">
<div class="card"><div class="ch"><h3>Crew Manifest</h3><div class="ca"><div class="ca"><button class="tbtn blue"><i class="fa-solid fa-arrow-up"></i> Send to DPA</button><button class="tbtn"><i class="fa-solid fa-print"></i> Print</button></div></div></div><div class="tw"><table><thead><tr><th>Rank</th><th>Name</th><th>Nationality</th><th>Sign-On</th><th>Contract End</th><th>Certs</th><th>Managed By</th><th>Rotation Due</th><th>Actions</th></tr></thead><tbody><tr><td><strong>Master</strong></td><td>John Smith</td><td>British</td><td>01-Jan-26</td><td>01-Jul-26</td><td><span class="b b-green">Valid</span></td><td>Anna Kim</td><td>01-Jul-26</td><td><button class="tbtn"><i class="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>C/O</strong></td><td>Peter Jensen</td><td>Danish</td><td>15-Feb-26</td><td>15-Aug-26</td><td><span class="b b-green">Valid</span></td><td>Anna Kim</td><td>15-Aug-26</td><td><button class="tbtn"><i class="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>C/E</strong></td><td>Igor Petrov</td><td>Russian</td><td>15-Dec-25</td><td>15-Jun-26</td><td><span class="b b-green">Valid</span></td><td>Sarah Lee</td><td>15-Jun-26</td><td><button class="tbtn"><i class="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
</div>
<div class="tp" id="manning-detail-tabsp-1" data-group="manning-detail-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Manning Scale</h3><span class="b b-blue">Owner Approved</span></div><div class="tw"><table><thead><tr><th>Rank Group</th><th>Required</th><th>On Board</th><th>Gap</th></tr></thead><tbody><tr><td>Officers</td><td>8</td><td>7</td><td><span class="b b-gold">1</span></td></tr><tr><td>Ratings</td><td>14</td><td>14</td><td><span class="b b-green">0</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="manning-detail-tabsp-2" data-group="manning-detail-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Position Matrix</h3><button class="tbtn" onclick="openModal('m-crewmatrix')"><i class="fa-solid fa-pen"></i> Edit</button></div><div class="tw"><table><thead><tr><th>Position</th><th>Incumbent</th><th>Relief Due</th><th>Status</th></tr></thead><tbody><tr><td>Master</td><td>John Smith</td><td>12-Jun-26</td><td><span class="b b-green">Planned</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="manning-detail-tabsp-3" data-group="manning-detail-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Crew Change Plan</h3><button class="tbtn emergency" onclick="openModal('m-emergency')"><i class="fa-solid fa-triangle-exclamation"></i> Emergency</button></div><div class="tw"><table><thead><tr><th>Plan ID</th><th>Port</th><th>Date</th><th>Ranks</th><th>Progress</th></tr></thead><tbody><tr><td>CCP-771</td><td>Singapore</td><td>05-May-26</td><td>Master, C/O</td><td><span class="b b-blue">In Progress</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="manning-detail-tabsp-4" data-group="manning-detail-tabsp" style="display:none"><div class="card"><div class="ch"><h3>Compliance</h3><span class="b b-green">Overall 98%</span></div><div class="tw"><table><thead><tr><th>Area</th><th>Score</th><th>Issue</th></tr></thead><tbody><tr><td>Certificate Validity</td><td>100%</td><td>None</td></tr><tr><td>Rest Hour Planning</td><td>96%</td><td>Watch overlap warning</td></tr></tbody></table></div></div></div>
</div>

<div class="screen" id="s-pool">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew database managed by Crewing Officers & HR. Crewing Manager views records, monitors pool health, and reviews flagged profiles. Cannot add new crew — that is done by Crewing Officers.</div>
<div class="tabs" id="pool-tabs"><button class="tb active" onclick="switchTab(this,'pool-tabsp','pool-tabsp-0')">All Crew</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-1')">Officers</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-2')">Ratings</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-3')">Available</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-4')">On Board</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-5')">On Leave</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-6')">Blacklisted</button><button class="tb" onclick="switchTab(this,'pool-tabsp','pool-tabsp-7')">Flagged for Review</button></div>
<div class="tp" id="pool-tabsp-0" data-group="pool-tabsp" style="display:block">
<div class="row">
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#303F9F,#1A237E);color:#fff"><i class="fa-solid fa-users"></i></div><div class="sl">Total Crew</div><div class="sv">2,847</div><div class="ss">Active records</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#1a8fe3,#1565c0);color:#fff"><i class="fa-solid fa-ship"></i></div><div class="sl">On Board</div><div class="sv">1,892</div><div class="ss">66.4%</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:#fff"><i class="fa-solid fa-house"></i></div><div class="sl">Available</div><div class="sv">614</div><div class="ss">Ready</div></div></div>
<div class="c4"><div class="sc"><div class="si" style="background:linear-gradient(135deg,#e84545,#c0392b);color:#fff"><i class="fa-solid fa-flag"></i></div><div class="sl">Flagged</div><div class="sv">7</div><div class="ss">Review needed</div></div></div>
</div>
<div class="card"><div class="ch"><h3>Crew Pool Register (View Only)</h3><div class="ca"><button class="tbtn"><i class="fa-solid fa-filter"></i> Advanced Filter</button><button class="tbtn"><i class="fa-solid fa-download"></i> Export</button></div></div>
<div class="tw"><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Status</th><th>Vessel</th><th>Managed By</th><th>Certs</th><th>Actions</th></tr></thead><tbody><tr><td>CRW-0001</td><td><strong>John Smith</strong></td><td>Master</td><td>British</td><td><span class="b b-green">On Board</span></td><td>MV Pacific Star</td><td>Anna Kim</td><td><span class="b b-green">Valid</span></td><td><button class="tbtn" onclick="nav('s-profile')"><i class="fa-solid fa-eye"></i> View</button></td></tr><tr><td>CRW-0002</td><td><strong>Maria Lopez</strong></td><td>C/E</td><td>Filipino</td><td><span class="b b-blue">Available</span></td><td>—</td><td>Sarah Lee</td><td><span class="b b-gold">Expiring</span></td><td><button class="tbtn" onclick="nav('s-profile')"><i class="fa-solid fa-eye"></i> View</button></td></tr></tbody></table></div>
</div>
</div>
<div class="tp" id="pool-tabsp-1" data-group="pool-tabsp" style="display:none"><div class="card"><h3>Officers</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Filtered officers view.</p></div></div>
<div class="tp" id="pool-tabsp-2" data-group="pool-tabsp" style="display:none"><div class="card"><h3>Ratings</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Filtered ratings view.</p></div></div>
<div class="tp" id="pool-tabsp-3" data-group="pool-tabsp" style="display:none"><div class="card"><h3>Available</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Available crew list.</p></div></div>
<div class="tp" id="pool-tabsp-4" data-group="pool-tabsp" style="display:none"><div class="card"><h3>On Board</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">On board crew list.</p></div></div>
<div class="tp" id="pool-tabsp-5" data-group="pool-tabsp" style="display:none"><div class="card"><h3>On Leave</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Crew currently on leave.</p></div></div>
<div class="tp" id="pool-tabsp-6" data-group="pool-tabsp" style="display:none"><div class="card"><h3>Blacklisted</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Blacklisted crew register.</p></div></div>
<div class="tp" id="pool-tabsp-7" data-group="pool-tabsp" style="display:none"><div class="card"><h3>Flagged for Review</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Flagged cases requiring CM review.</p></div></div>
</div>

<div class="screen" id="s-profile">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew profile managed by Crewing Officers. Crewing Manager views full profile, reviews flagged items, and approves special requests.</div>
<div class="row"><div class="c3"><div class="card"><div style="text-align:center;padding:20px 0"><div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-dark));display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;color:#fff;margin:0 auto 12px">JS</div><h3 style="font-size:16px;font-weight:700">Capt. John Smith</h3><p style="color:var(--text2);font-size:12px">Master — CRW-0001</p><div style="margin-top:8px"><span class="b b-green">On Board</span> <span class="b b-blue">MV Pacific Star</span></div></div></div></div>
<div class="col"><div class="tabs" id="prof-tabs"><button class="tb active" onclick="switchTab(this,'prof-tabsp','prof-tabsp-0')">Certificates</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-1')">Sea Service</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-2')">Contracts</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-3')">Training</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-4')">Medical</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-5')">Appraisals</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-6')">Documents</button><button class="tb" onclick="switchTab(this,'prof-tabsp','prof-tabsp-7')">Notes</button></div>
<div class="tp" id="prof-tabsp-0" data-group="prof-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Certificates & Endorsements (View)</h3></div><div class="tw"><table><thead><tr><th>Certificate</th><th>Number</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>STCW CoC — Master</td><td>MCA-992847</td><td>01-Jan-29</td><td><span class="b b-green">Valid</span></td></tr><tr><td>GMDSS</td><td>GMDSS-44291</td><td>15-Mar-28</td><td><span class="b b-green">Valid</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="prof-tabsp-1" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Sea Service</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Previous vessel assignments and sea-time summary.</p></div></div>
<div class="tp" id="prof-tabsp-2" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Contracts</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Contract history and extension records.</p></div></div>
<div class="tp" id="prof-tabsp-3" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Training</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Training records and competency history.</p></div></div>
<div class="tp" id="prof-tabsp-4" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Medical</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Medical certificates and PEME details.</p></div></div>
<div class="tp" id="prof-tabsp-5" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Appraisals</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Performance appraisal history.</p></div></div>
<div class="tp" id="prof-tabsp-6" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Documents</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Uploaded document repository.</p></div></div>
<div class="tp" id="prof-tabsp-7" data-group="prof-tabsp" style="display:none"><div class="card"><h3>Notes</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">CM and officer notes.</p></div></div>
</div></div>
</div>

<div class="screen" id="s-crewchange">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew changes initiated by Crewing Officers/Superintendents. Crewing Manager approves, monitors progress, and can initiate emergency crew changes only.</div>
<div class="tabs" id="crewchange-tabs"><button class="tb active" onclick="switchTab(this,'crewchange-tabsp','crewchange-tabsp-0')">All Changes</button><button class="tb" onclick="switchTab(this,'crewchange-tabsp','crewchange-tabsp-1')">Pending My Approval</button><button class="tb" onclick="switchTab(this,'crewchange-tabsp','crewchange-tabsp-2')">In Progress</button><button class="tb" onclick="switchTab(this,'crewchange-tabsp','crewchange-tabsp-3')">Completed</button><button class="tb" onclick="switchTab(this,'crewchange-tabsp','crewchange-tabsp-4')">Cancelled</button></div>
<div class="tp" id="crewchange-tabsp-0" data-group="crewchange-tabsp" style="display:block"><div class="card"><div class="ch"><h3>All Changes</h3><div class="ca"><button class="tbtn emergency" onclick="openModal('m-emergency')"><i class="fa-solid fa-triangle-exclamation"></i> Emergency Crew Change</button></div></div><div class="tw"><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Date</th><th>Rank</th><th>Status</th><th>Approval</th><th>Actions</th></tr></thead><tbody><tr><td>CC-0034</td><td>MV Pacific Star</td><td>Singapore</td><td>05-May-26</td><td>Master</td><td><span class="b b-blue">In Progress</span></td><td><span class="b b-green">Approved</span></td><td><button class="tbtn"><i class="fa-solid fa-eye"></i></button></td></tr><tr><td>CC-0033</td><td>MV Dragon Bulk</td><td>Fujairah</td><td>08-May-26</td><td>C/E</td><td><span class="b b-gold">Pending</span></td><td><span class="b b-gold">Awaiting CM</span></td><td><button class="tbtn green" onclick="openModal('m-approve')"><i class="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div></div></div>
<div class="tp" id="crewchange-tabsp-1" data-group="crewchange-tabsp" style="display:none"><div class="card"><h3>Pending My Approval</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Items waiting CM decision.</p></div></div>
<div class="tp" id="crewchange-tabsp-2" data-group="crewchange-tabsp" style="display:none"><div class="card"><h3>In Progress</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Changes currently in execution.</p></div></div>
<div class="tp" id="crewchange-tabsp-3" data-group="crewchange-tabsp" style="display:none"><div class="card"><h3>Completed</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Completed crew change records.</p></div></div>
<div class="tp" id="crewchange-tabsp-4" data-group="crewchange-tabsp" style="display:none"><div class="card"><h3>Cancelled</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Cancelled requests log.</p></div></div>
</div>

<div class="screen" id="s-rotation">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew rotations planned by Crewing Officers. Crewing Manager oversees vessel-wise and Crewing Officer-wise rotation schedules.</div>
<div class="tabs" id="rotation-tabs"><button class="tb active" onclick="switchTab(this,'rotation-tabsp','rotation-tabsp-0')">Rotation Schedule</button><button class="tb" onclick="switchTab(this,'rotation-tabsp','rotation-tabsp-1')">By Vessel</button><button class="tb" onclick="switchTab(this,'rotation-tabsp','rotation-tabsp-2')">By Crewing Officer</button><button class="tb" onclick="switchTab(this,'rotation-tabsp','rotation-tabsp-3')">Overdue Rotations</button><button class="tb" onclick="switchTab(this,'rotation-tabsp','rotation-tabsp-4')">Accommodation</button></div>
<div class="tp" id="rotation-tabsp-0" data-group="rotation-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Rotation Schedule</h3><div class="ca"><button class="tbtn brand"><i class="fa-solid fa-robot"></i> AI Optimize</button></div></div><div class="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Current Crew</th><th>Sign-Off Due</th><th>Reliever</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Master</td><td>John Smith</td><td>01-Jul-26</td><td>Michael Brown</td><td><span class="b b-green">Confirmed</span></td></tr><tr><td>MV Dragon Bulk</td><td>C/E</td><td>Igor Petrov</td><td>15-Jun-26</td><td>TBD</td><td><span class="b b-red">No Reliever</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="rotation-tabsp-1" data-group="rotation-tabsp" style="display:none"><div class="card"><h3>By Vessel</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Vessel-wise grouped rotation plan.</p></div></div>
<div class="tp" id="rotation-tabsp-2" data-group="rotation-tabsp" style="display:none"><div class="card"><h3>By Crewing Officer</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Officer-wise rotation ownership.</p></div></div>
<div class="tp" id="rotation-tabsp-3" data-group="rotation-tabsp" style="display:none"><div class="card"><h3>Overdue Rotations</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Overdue items requiring intervention.</p></div></div>
<div class="tp" id="rotation-tabsp-4" data-group="rotation-tabsp" style="display:none"><div class="card"><h3>Accommodation</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Transit accommodation planning.</p></div></div>
</div>

<div class="screen" id="s-signon">
<div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Sign-on/off processed by Crewing Officers. Crewing Manager monitors queue and approves special cases.</div>
<div class="tabs" id="signon-tabs"><button class="tb active" onclick="switchTab(this,'signon-tabsp','signon-tabsp-0')">Sign-On Queue</button><button class="tb" onclick="switchTab(this,'signon-tabsp','signon-tabsp-1')">Sign-Off Queue</button><button class="tb" onclick="switchTab(this,'signon-tabsp','signon-tabsp-2')">Pre-Joining Status</button><button class="tb" onclick="switchTab(this,'signon-tabsp','signon-tabsp-3')">History</button></div>
<div class="tp" id="signon-tabsp-0" data-group="signon-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Sign-On Queue</h3></div><div class="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Date</th><th>Status</th></tr></thead><tbody><tr><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td>Singapore</td><td>05-May-26</td><td><span class="b b-green">Ready</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>MV Atlantic Glory</td><td>Rotterdam</td><td>10-May-26</td><td><span class="b b-gold">Pending</span></td></tr></tbody></table></div></div></div>
<div class="tp" id="signon-tabsp-1" data-group="signon-tabsp" style="display:none"><div class="card"><h3>Sign-Off Queue</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Upcoming sign-offs and handover status.</p></div></div>
<div class="tp" id="signon-tabsp-2" data-group="signon-tabsp" style="display:none"><div class="card"><h3>Pre-Joining Status</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Pre-joining document and medical readiness.</p></div></div>
<div class="tp" id="signon-tabsp-3" data-group="signon-tabsp" style="display:none"><div class="card"><h3>History</h3><p style="color:var(--text2);font-size:12px;margin-top:8px">Historical sign-on/sign-off records.</p></div></div>
</div>

<div class="screen" id="s-contract"><div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Employment contracts created by HR Director. Crewing Manager reviews, approves extensions/modifications, and ensures MLC compliance. Cannot create contracts.</div><div class="tabs" id="contract-tabs"><button class="tb active" onclick="switchTab(this,'contract-tabsp','contract-tabsp-0')">Pending Approval</button><button class="tb" onclick="switchTab(this,'contract-tabsp','contract-tabsp-1')">Active Contracts</button><button class="tb" onclick="switchTab(this,'contract-tabsp','contract-tabsp-2')">Expiring</button><button class="tb" onclick="switchTab(this,'contract-tabsp','contract-tabsp-3')">Terminated</button><button class="tb" onclick="switchTab(this,'contract-tabsp','contract-tabsp-4')">Templates</button></div><div class="tp" id="contract-tabsp-0" data-group="contract-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Pending Contract Approvals</h3><button class="tbtn"><i class="fa-solid fa-download"></i> Export</button></div><div class="tw"><table><thead><tr><th>Contract</th><th>Crew</th><th>Rank</th><th>Duration</th><th>Wage</th><th>Status</th><th>Action</th></tr></thead><tbody><tr><td>CON-0901</td><td>New Hire #1</td><td>3/O</td><td>6 months</td><td>$4,800/m</td><td><span class="b b-gold">Pending CM</span></td><td><button class="tbtn green" onclick="openModal('m-approve')">Approve</button></td></tr></tbody></table></div></div></div><div class="tp" id="contract-tabsp-1" data-group="contract-tabsp" style="display:none"><div class="card"><h3>Active Contracts</h3></div></div><div class="tp" id="contract-tabsp-2" data-group="contract-tabsp" style="display:none"><div class="card"><h3>Expiring</h3></div></div><div class="tp" id="contract-tabsp-3" data-group="contract-tabsp" style="display:none"><div class="card"><h3>Terminated</h3></div></div><div class="tp" id="contract-tabsp-4" data-group="contract-tabsp" style="display:none"><div class="card"><h3>Templates</h3></div></div></div>
<div class="screen" id="s-certdoc"><div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Certificate management handled by Document Controllers & Crewing Officers. Crewing Manager monitors compliance status and reviews flagged items.</div><div class="tabs" id="certdoc-tabs"><button class="tb active" onclick="switchTab(this,'certdoc-tabsp','certdoc-tabsp-0')">Overview</button><button class="tb" onclick="switchTab(this,'certdoc-tabsp','certdoc-tabsp-1')">STCW</button><button class="tb" onclick="switchTab(this,'certdoc-tabsp','certdoc-tabsp-2')">Flag Endorsements</button><button class="tb" onclick="switchTab(this,'certdoc-tabsp','certdoc-tabsp-3')">Medical</button><button class="tb" onclick="switchTab(this,'certdoc-tabsp','certdoc-tabsp-4')">Flagged Items</button></div><div class="tp" id="certdoc-tabsp-0" data-group="certdoc-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Certificate Register</h3><button class="tbtn brand" onclick="nav('s-ai-cert')"><i class="fa-solid fa-robot"></i> AI Predict</button></div><div class="tw"><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>STCW CoC</td><td>01-Jan-29</td><td><span class="b b-green">Valid</span></td></tr><tr><td>Raj Patel</td><td>GMDSS</td><td>01-Jun-26</td><td><span class="b b-gold">Expiring</span></td></tr></tbody></table></div></div></div><div class="tp" id="certdoc-tabsp-1" data-group="certdoc-tabsp" style="display:none"><div class="card"><h3>STCW</h3></div></div><div class="tp" id="certdoc-tabsp-2" data-group="certdoc-tabsp" style="display:none"><div class="card"><h3>Flag Endorsements</h3></div></div><div class="tp" id="certdoc-tabsp-3" data-group="certdoc-tabsp" style="display:none"><div class="card"><h3>Medical</h3></div></div><div class="tp" id="certdoc-tabsp-4" data-group="certdoc-tabsp" style="display:none"><div class="card"><h3>Flagged Items</h3></div></div></div>
<div class="screen" id="s-certexpiry"><div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Expiry tracking automated. Crewing Manager monitors critical expirations and approves renewal budgets. Renewals coordinated by Crewing Officers.</div><div class="row"><div class="c4"><div class="sc"><div class="sl">Expired</div><div class="sv">8</div></div></div><div class="c4"><div class="sc"><div class="sl">30 Days</div><div class="sv">19</div></div></div><div class="c4"><div class="sc"><div class="sl">90 Days</div><div class="sv">67</div></div></div><div class="c4"><div class="sc"><div class="sl">Valid</div><div class="sv">4,291</div></div></div></div><div class="tabs" id="certexpiry-tabs"><button class="tb active" onclick="switchTab(this,'certexpiry-tabsp','certexpiry-tabsp-0')">Dashboard</button><button class="tb" onclick="switchTab(this,'certexpiry-tabsp','certexpiry-tabsp-1')">Critical</button><button class="tb" onclick="switchTab(this,'certexpiry-tabsp','certexpiry-tabsp-2')">Expiring 30d</button><button class="tb" onclick="switchTab(this,'certexpiry-tabsp','certexpiry-tabsp-3')">Expiring 90d</button><button class="tb" onclick="switchTab(this,'certexpiry-tabsp','certexpiry-tabsp-4')">Renewal Progress</button></div><div class="tp" id="certexpiry-tabsp-0" data-group="certexpiry-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Renewal Dashboard</h3><button class="tbtn brand" onclick="nav('s-ai-cert')"><i class="fa-solid fa-robot"></i> AI Predictor</button></div></div></div></div>
<div class="screen" id="s-training"><div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Training scheduled by Crewing Officers. Crewing Manager approves training budgets, reviews competency gaps, and defines training policy.</div><div class="tabs" id="training-tabs"><button class="tb active" onclick="switchTab(this,'training-tabsp','training-tabsp-0')">Training Matrix</button><button class="tb" onclick="switchTab(this,'training-tabsp','training-tabsp-1')">Pending Approval</button><button class="tb" onclick="switchTab(this,'training-tabsp','training-tabsp-2')">Scheduled</button><button class="tb" onclick="switchTab(this,'training-tabsp','training-tabsp-3')">Records</button><button class="tb" onclick="switchTab(this,'training-tabsp','training-tabsp-4')">Budget</button><button class="tb" onclick="switchTab(this,'training-tabsp','training-tabsp-5')">Competency Map</button></div><div class="tp" id="training-tabsp-0" data-group="training-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Training Matrix</h3><button class="tbtn brand" onclick="nav('s-ai-gap')"><i class="fa-solid fa-robot"></i> AI Gap Analysis</button></div><div class="tw"><table><thead><tr><th>Course</th><th>Crew</th><th>Cost</th><th>Status</th></tr></thead><tbody><tr><td>ECDIS Type-Specific</td><td>8</td><td>$24,000</td><td><span class="b b-gold">Pending CM</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-psc"><div class="tabs" id="psc-tabs"><button class="tb active" onclick="switchTab(this,'psc-tabsp','psc-tabsp-0')">PSC Inspections</button><button class="tb" onclick="switchTab(this,'psc-tabsp','psc-tabsp-1')">Crew Deficiencies</button><button class="tb" onclick="switchTab(this,'psc-tabsp','psc-tabsp-2')">Readiness</button><button class="tb" onclick="switchTab(this,'psc-tabsp','psc-tabsp-3')">Statistics</button></div><div class="tp" id="psc-tabsp-0" data-group="psc-tabsp" style="display:block"><div class="card"><div class="ch"><h3>PSC Inspections</h3><button class="tbtn orange" onclick="openModal('m-escalateup')"><i class="fa-solid fa-arrow-up"></i> Escalate to DPA</button></div><div class="tw"><table><thead><tr><th>Vessel</th><th>Port</th><th>Deficiencies</th><th>Status</th></tr></thead><tbody><tr><td>MV Horizon Trader</td><td>Busan</td><td>2</td><td><span class="b b-red">Open</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-flag"><div class="tabs" id="flag-tabs"><button class="tb active" onclick="switchTab(this,'flag-tabsp','flag-tabsp-0')">Compliance Dashboard</button><button class="tb" onclick="switchTab(this,'flag-tabsp','flag-tabsp-1')">Flag Requirements</button><button class="tb" onclick="switchTab(this,'flag-tabsp','flag-tabsp-2')">Endorsements</button><button class="tb" onclick="switchTab(this,'flag-tabsp','flag-tabsp-3')">Manning Documents</button><button class="tb" onclick="switchTab(this,'flag-tabsp','flag-tabsp-4')">Audit Schedule</button></div><div class="tp" id="flag-tabsp-0" data-group="flag-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Flag Compliance</h3><button class="tbtn pri" onclick="openModal('m-flagaudit')"><i class="fa-solid fa-calendar"></i> Schedule Audit</button></div><div class="tw"><table><thead><tr><th>Flag</th><th>Vessels</th><th>Compliance</th><th>Action</th></tr></thead><tbody><tr><td>Panama</td><td>18</td><td><span class="b b-green">98%</span></td><td><button class="tbtn">View</button></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-wage"><div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Payroll processed by Crewing Officers / HR. Crewing Manager oversees total wage budget, approves salary disbursements, and monitors cost variances.</div><div class="row"><div class="c4"><div class="sc"><div class="sl">Monthly Payroll</div><div class="sv">$1.24M</div></div></div><div class="c4"><div class="sc"><div class="sl">Pending Approval</div><div class="sv">$142K</div></div></div><div class="c4"><div class="sc"><div class="sl">Variance</div><div class="sv">+3.2%</div></div></div><div class="c4"><div class="sc"><div class="sl">Allotments</div><div class="sv">$380K</div></div></div></div><div class="tabs" id="wage-tabs"><button class="tb active" onclick="switchTab(this,'wage-tabsp','wage-tabsp-0')">Budget Overview</button><button class="tb" onclick="switchTab(this,'wage-tabsp','wage-tabsp-1')">Payroll Summary</button><button class="tb" onclick="switchTab(this,'wage-tabsp','wage-tabsp-2')">Allotments</button><button class="tb" onclick="switchTab(this,'wage-tabsp','wage-tabsp-3')">Overtime</button><button class="tb" onclick="switchTab(this,'wage-tabsp','wage-tabsp-4')">Cost Variance</button><button class="tb" onclick="switchTab(this,'wage-tabsp','wage-tabsp-5')">History</button></div><div class="tp" id="wage-tabsp-0" data-group="wage-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Budget Overview</h3><button class="tbtn brand" onclick="nav('s-ai-wage')"><i class="fa-solid fa-robot"></i> AI Benchmark</button></div></div></div></div>
<div class="screen" id="s-travel"><div class="info-bar" style="background:rgba(48,63,159,.08);border-color:rgba(48,63,159,.25)"><i class="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Travel bookings handled by Crewing Coordinators. Crewing Manager oversees travel budget and approves high-cost bookings.</div><div class="tabs" id="travel-tabs"><button class="tb active" onclick="switchTab(this,'travel-tabsp','travel-tabsp-0')">Bookings Overview</button><button class="tb" onclick="switchTab(this,'travel-tabsp','travel-tabsp-1')">Budget</button><button class="tb" onclick="switchTab(this,'travel-tabsp','travel-tabsp-2')">Pending Approval</button><button class="tb" onclick="switchTab(this,'travel-tabsp','travel-tabsp-3')">Visa Processing</button><button class="tb" onclick="switchTab(this,'travel-tabsp','travel-tabsp-4')">Port Agents</button></div><div class="tp" id="travel-tabsp-0" data-group="travel-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Travel Bookings</h3><button class="tbtn brand" onclick="nav('s-ai-travel')"><i class="fa-solid fa-robot"></i> AI Optimize</button></div><div class="tw"><table><thead><tr><th>Booking</th><th>Route</th><th>Cost</th><th>Status</th></tr></thead><tbody><tr><td>TRV-0237</td><td>Manila→Fujairah</td><td>$4,200</td><td><span class="b b-gold">Pending CM</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-manningagent"><div class="info-bar"><i class="fa-solid fa-building"></i> <strong>Crewing Manager Responsibility:</strong> Establish contracts with manning agencies, manage access, monitor performance, and define recruitment parameters. Connected to: <span class="b b-green">HR</span> <span class="b b-gold">MD</span></div><div class="tabs" id="magt-tabs"><button class="tb active" onclick="switchTab(this,'magt-tabsp','magt-tabsp-0')">Active Agencies</button><button class="tb" onclick="switchTab(this,'magt-tabsp','magt-tabsp-1')">Agency Performance</button><button class="tb" onclick="switchTab(this,'magt-tabsp','magt-tabsp-2')">Contracts</button><button class="tb" onclick="switchTab(this,'magt-tabsp','magt-tabsp-3')">Access Management</button><button class="tb" onclick="switchTab(this,'magt-tabsp','magt-tabsp-4')">New Agency Setup</button></div><div class="tp" id="magt-tabsp-0" data-group="magt-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Manning Agency Register</h3><button class="tbtn pri" onclick="openModal('m-manningagency')"><i class="fa-solid fa-plus"></i> Add New Agency</button></div><div class="tw"><table><thead><tr><th>Agency</th><th>Country</th><th>Crew Supplied</th><th>Performance</th><th>Status</th></tr></thead><tbody><tr><td>ABC Manning Corp</td><td>Philippines</td><td>842</td><td><span class="b b-green">A+ (94%)</span></td><td><span class="b b-green">Active</span></td></tr><tr><td>XYZ Crew Services</td><td>India</td><td>624</td><td><span class="b b-gold">B (82%)</span></td><td><span class="b b-gold">Renewing</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-portagent"><div class="info-bar"><i class="fa-solid fa-anchor"></i> Port agent management — coordinate crew changes at ports worldwide. Crewing Manager maintains port agent relationships.</div><div class="tabs" id="pagt-tabs"><button class="tb active" onclick="switchTab(this,'pagt-tabsp','pagt-tabsp-0')">Agent Directory</button><button class="tb" onclick="switchTab(this,'pagt-tabsp','pagt-tabsp-1')">Performance</button><button class="tb" onclick="switchTab(this,'pagt-tabsp','pagt-tabsp-2')">Active Assignments</button><button class="tb" onclick="switchTab(this,'pagt-tabsp','pagt-tabsp-3')">Contracts</button></div><div class="tp" id="pagt-tabsp-0" data-group="pagt-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Port Agent Directory</h3><button class="tbtn pri" onclick="openModal('m-portagent')"><i class="fa-solid fa-plus"></i> Add Port Agent</button></div><div class="tw"><table><thead><tr><th>Agent</th><th>Port</th><th>Crew Changes</th><th>Avg Cost</th><th>Rating</th></tr></thead><tbody><tr><td>Singapore Maritime Svcs</td><td>Singapore</td><td>42</td><td>$850</td><td><span class="b b-green">A</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-leave"><div class="tabs" id="leave-tabs"><button class="tb active" onclick="switchTab(this,'leave-tabsp','leave-tabsp-0')">Dashboard</button><button class="tb" onclick="switchTab(this,'leave-tabsp','leave-tabsp-1')">Pending Approval</button><button class="tb" onclick="switchTab(this,'leave-tabsp','leave-tabsp-2')">On Leave</button><button class="tb" onclick="switchTab(this,'leave-tabsp','leave-tabsp-3')">Calendar</button><button class="tb" onclick="switchTab(this,'leave-tabsp','leave-tabsp-4')">MLC Compliance</button></div><div class="tp" id="leave-tabsp-0" data-group="leave-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Leave Dashboard</h3></div><div class="tw"><table><thead><tr><th>Crew</th><th>Type</th><th>From</th><th>To</th><th>Status</th></tr></thead><tbody><tr><td>Pedro Garcia</td><td>Annual</td><td>01-May-26</td><td>30-Jun-26</td><td><span class="b b-gold">Pending CM</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-medical"><div class="tabs" id="medical-tabs"><button class="tb active" onclick="switchTab(this,'medical-tabsp','medical-tabsp-0')">Overview</button><button class="tb" onclick="switchTab(this,'medical-tabsp','medical-tabsp-1')">PEME</button><button class="tb" onclick="switchTab(this,'medical-tabsp','medical-tabsp-2')">Medical Certs</button><button class="tb" onclick="switchTab(this,'medical-tabsp','medical-tabsp-3')">Vaccinations</button><button class="tb" onclick="switchTab(this,'medical-tabsp','medical-tabsp-4')">Active Cases</button><button class="tb" onclick="switchTab(this,'medical-tabsp','medical-tabsp-5')">Repatriation</button></div><div class="tp" id="medical-tabsp-0" data-group="medical-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Medical Overview</h3></div><div class="tw"><table><thead><tr><th>Crew</th><th>PEME</th><th>Medical Cert</th><th>Fitness</th></tr></thead><tbody><tr><td>John Smith</td><td>01-Jun-25</td><td><span class="b b-green">Valid</span></td><td><span class="b b-green">Fit</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-provisions"><div class="tabs" id="provisions-tabs"><button class="tb active" onclick="switchTab(this,'provisions-tabsp','provisions-tabsp-0')">Provision Requests</button><button class="tb" onclick="switchTab(this,'provisions-tabsp','provisions-tabsp-1')">Accommodation</button><button class="tb" onclick="switchTab(this,'provisions-tabsp','provisions-tabsp-2')">Delays & Escalations</button><button class="tb" onclick="switchTab(this,'provisions-tabsp','provisions-tabsp-3')">Budget</button></div><div class="tp" id="provisions-tabsp-0" data-group="provisions-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Provision Requests</h3><button class="tbtn danger" onclick="openModal('m-escalateup')"><i class="fa-solid fa-arrow-up"></i> Escalate Delay</button></div><div class="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Required By</th><th>Status</th></tr></thead><tbody><tr><td>MV Dragon Bulk</td><td>Fresh Provisions</td><td>28-Apr-26</td><td><span class="b b-red">Overdue</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-complaints"><div class="tabs" id="complaints-tabs"><button class="tb active" onclick="switchTab(this,'complaints-tabsp','complaints-tabsp-0')">Open Cases</button><button class="tb" onclick="switchTab(this,'complaints-tabsp','complaints-tabsp-1')">Under Investigation</button><button class="tb" onclick="switchTab(this,'complaints-tabsp','complaints-tabsp-2')">Resolved</button><button class="tb" onclick="switchTab(this,'complaints-tabsp','complaints-tabsp-3')">Statistics</button></div><div class="tp" id="complaints-tabsp-0" data-group="complaints-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Open Grievance Cases</h3></div><div class="tw"><table><thead><tr><th>Case</th><th>Crew</th><th>Category</th><th>Priority</th><th>Status</th></tr></thead><tbody><tr><td>GRV-0027</td><td>Anonymous</td><td>Bullying</td><td><span class="b b-red">High</span></td><td><span class="b b-gold">Investigating</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-discipline"><div class="tabs" id="discipline-tabs"><button class="tb active" onclick="switchTab(this,'discipline-tabsp','discipline-tabsp-0')">Active Cases</button><button class="tb" onclick="switchTab(this,'discipline-tabsp','discipline-tabsp-1')">Pending CM Decision</button><button class="tb" onclick="switchTab(this,'discipline-tabsp','discipline-tabsp-2')">Warnings</button><button class="tb" onclick="switchTab(this,'discipline-tabsp','discipline-tabsp-3')">Blacklist</button><button class="tb" onclick="switchTab(this,'discipline-tabsp','discipline-tabsp-4')">History</button></div><div class="tp" id="discipline-tabsp-0" data-group="discipline-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Disciplinary Cases</h3></div><div class="tw"><table><thead><tr><th>Case</th><th>Crew</th><th>Offence</th><th>Severity</th><th>Action</th></tr></thead><tbody><tr><td>DIS-0015</td><td>David Wong</td><td>D&A Violation</td><td><span class="b b-red">Severe</span></td><td><button class="tbtn green" onclick="openModal('m-approve')">Approve</button></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-recruit"><div class="tabs" id="recruit-tabs"><button class="tb active" onclick="switchTab(this,'recruit-tabsp','recruit-tabsp-0')">Pipeline Overview</button><button class="tb" onclick="switchTab(this,'recruit-tabsp','recruit-tabsp-1')">Open Positions</button><button class="tb" onclick="switchTab(this,'recruit-tabsp','recruit-tabsp-2')">Agency Performance</button><button class="tb" onclick="switchTab(this,'recruit-tabsp','recruit-tabsp-3')">Hiring Approvals</button><button class="tb" onclick="switchTab(this,'recruit-tabsp','recruit-tabsp-4')">Strategy</button></div><div class="tp" id="recruit-tabsp-0" data-group="recruit-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Recruitment Pipeline</h3><button class="tbtn brand" onclick="nav('s-ai-match')"><i class="fa-solid fa-robot"></i> AI Match</button></div><div class="tw"><table><thead><tr><th>Req ID</th><th>Vessel</th><th>Rank</th><th>Candidates</th><th>Status</th></tr></thead><tbody><tr><td>REQ-0042</td><td>MV Horizon</td><td>3/O</td><td>8</td><td><span class="b b-gold">Pending CM</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-appraisal"><div class="tabs" id="appraisal-tabs"><button class="tb active" onclick="switchTab(this,'appraisal-tabsp','appraisal-tabsp-0')">Pending Review</button><button class="tb" onclick="switchTab(this,'appraisal-tabsp','appraisal-tabsp-1')">Completed</button><button class="tb" onclick="switchTab(this,'appraisal-tabsp','appraisal-tabsp-2')">Performance Reports</button><button class="tb" onclick="switchTab(this,'appraisal-tabsp','appraisal-tabsp-3')">Promotions</button></div><div class="tp" id="appraisal-tabsp-0" data-group="appraisal-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Appraisal Review Queue</h3></div><div class="tw"><table><thead><tr><th>Crew</th><th>Period</th><th>Score</th><th>Recommendation</th></tr></thead><tbody><tr><td>Carlos Rivera</td><td>Jan-Apr 26</td><td>8.2/10</td><td><span class="b b-green">Re-employ</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-insurance"><div class="tabs" id="insurance-tabs"><button class="tb active" onclick="switchTab(this,'insurance-tabsp','insurance-tabsp-0')">Active Policies</button><button class="tb" onclick="switchTab(this,'insurance-tabsp','insurance-tabsp-1')">Claims</button><button class="tb" onclick="switchTab(this,'insurance-tabsp','insurance-tabsp-2')">P&I Cases</button><button class="tb" onclick="switchTab(this,'insurance-tabsp','insurance-tabsp-3')">Premiums</button></div><div class="tp" id="insurance-tabsp-0" data-group="insurance-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Insurance Policies</h3></div><div class="tw"><table><thead><tr><th>Policy</th><th>Provider</th><th>Coverage</th><th>Status</th></tr></thead><tbody><tr><td>INS-2026-001</td><td>Gard P&I</td><td>$5M/crew</td><td><span class="b b-green">Active</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-policy"><div class="info-bar"><i class="fa-solid fa-book"></i> <strong>Crewing Manager Responsibility:</strong> Develop, implement, and update crewing policies and standard operating procedures. MLC 2006 compliance management.</div><div class="tabs" id="pol-tabs"><button class="tb active" onclick="switchTab(this,'pol-tabsp','pol-tabsp-0')">Active Policies</button><button class="tb" onclick="switchTab(this,'pol-tabsp','pol-tabsp-1')">SOP Library</button><button class="tb" onclick="switchTab(this,'pol-tabsp','pol-tabsp-2')">MLC Compliance</button><button class="tb" onclick="switchTab(this,'pol-tabsp','pol-tabsp-3')">Policy Changes</button><button class="tb" onclick="switchTab(this,'pol-tabsp','pol-tabsp-4')">Regulatory Updates</button></div><div class="tp" id="pol-tabsp-0" data-group="pol-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Policy Register</h3><button class="tbtn pri" onclick="openModal('m-policy')"><i class="fa-solid fa-plus"></i> New Policy</button></div><div class="tw"><table><thead><tr><th>Policy ID</th><th>Title</th><th>Version</th><th>Status</th></tr></thead><tbody><tr><td>POL-001</td><td>Crew Recruitment Policy</td><td>v3.2</td><td><span class="b b-green">Active</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-comms"><div class="tabs" id="comm-tabs"><button class="tb active" onclick="switchTab(this,'comm-tabsp','comm-tabsp-0')">Notices & Circulars</button><button class="tb" onclick="switchTab(this,'comm-tabsp','comm-tabsp-1')">Directives</button><button class="tb" onclick="switchTab(this,'comm-tabsp','comm-tabsp-2')">Messages</button><button class="tb" onclick="switchTab(this,'comm-tabsp','comm-tabsp-3')">Templates</button></div><div class="tp" id="comm-tabsp-0" data-group="comm-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Notices & Circulars</h3><button class="tbtn pri" onclick="openModal('m-notice')"><i class="fa-solid fa-plus"></i> Issue Notice</button></div><div class="tw"><table><thead><tr><th>Notice</th><th>Target</th><th>Issued</th><th>Read</th></tr></thead><tbody><tr><td>Updated COVID protocols</td><td>All Vessels</td><td>28-Apr-26</td><td>38/48</td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-reports"><div class="tabs" id="rpt-tabs"><button class="tb active" onclick="switchTab(this,'rpt-tabsp','rpt-tabsp-0')">Dashboard</button><button class="tb" onclick="switchTab(this,'rpt-tabsp','rpt-tabsp-1')">Standard Reports</button><button class="tb" onclick="switchTab(this,'rpt-tabsp','rpt-tabsp-2')">Custom Reports</button><button class="tb" onclick="switchTab(this,'rpt-tabsp','rpt-tabsp-3')">Scheduled</button><button class="tb" onclick="switchTab(this,'rpt-tabsp','rpt-tabsp-4')">KPI</button></div><div class="tp" id="rpt-tabsp-0" data-group="rpt-tabsp" style="display:block"><div class="row"><div class="c3"><div class="card"><h3>Manning Reports</h3><button class="tbtn" style="width:100%;margin-top:8px;justify-content:flex-start"><i class="fa-solid fa-file-lines"></i> Fleet Manning Status</button></div></div><div class="c3"><div class="card"><h3>Compliance Reports</h3><button class="tbtn" style="width:100%;margin-top:8px;justify-content:flex-start"><i class="fa-solid fa-file-lines"></i> Certificate Expiry</button></div></div><div class="c3"><div class="card"><h3>Financial Reports</h3><button class="tbtn" style="width:100%;margin-top:8px;justify-content:flex-start"><i class="fa-solid fa-file-lines"></i> Crew Cost per Vessel</button></div></div></div></div></div>

<div class="screen" id="s-ai-match"><div class="card ai-glow"><div class="ch"><h3>AI Crew Matching</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="tw"><table><thead><tr><th>#</th><th>Candidate</th><th>Score</th><th>Experience</th><th>Action</th></tr></thead><tbody><tr><td>1</td><td>Michael Brown</td><td><span style="color:#2ecc71;font-weight:700">94%</span></td><td>18 yrs</td><td><button class="tbtn green">Approve</button></td></tr></tbody></table></div></div></div>
<div class="screen" id="s-ai-cert"><div class="card ai-glow"><div class="ch"><h3>AI Cert Expiry Predictor</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="tw"><table><thead><tr><th>Crew</th><th>Certificate</th><th>Risk</th><th>Action</th></tr></thead><tbody><tr><td>Ahmed Khan</td><td>STCW BST</td><td><span class="b b-red">High</span></td><td>Immediate enrollment</td></tr></tbody></table></div></div></div>
<div class="screen" id="s-ai-rotation"><div class="card ai-glow"><div class="ch"><h3>AI Rotation Optimizer</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="row"><div class="c3"><div class="sc"><div class="sl">COST SAVINGS</div><div class="sv" style="color:#2ecc71">$42.8K</div></div></div><div class="c3"><div class="sc"><div class="sl">FATIGUE INDEX</div><div class="sv" style="color:var(--brand-light)">-15%</div></div></div><div class="c3"><div class="sc"><div class="sl">COMPLIANCE</div><div class="sv" style="color:#2ecc71">100%</div></div></div></div></div></div>
<div class="screen" id="s-ai-wage"><div class="card ai-glow"><div class="ch"><h3>AI Wage Benchmarking</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="tw"><table><thead><tr><th>Rank</th><th>Your Rate</th><th>Industry</th><th>Difference</th></tr></thead><tbody><tr><td>Master</td><td>$12,500</td><td>$13,200</td><td style="color:#e84545">-5.3%</td></tr></tbody></table></div></div></div>
<div class="screen" id="s-ai-gap"><div class="card ai-glow"><div class="ch"><h3>AI Competency Gap Analysis</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="tw"><table><thead><tr><th>Area</th><th>Gaps</th><th>Critical</th><th>Cost</th></tr></thead><tbody><tr><td>ECDIS</td><td>12</td><td><span class="b b-red">4</span></td><td>$18K</td></tr></tbody></table></div></div></div>
<div class="screen" id="s-ai-travel"><div class="card ai-glow"><div class="ch"><h3>AI Travel Cost Optimizer</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="row"><div class="c3"><div class="sc"><div class="sl">CURRENT</div><div class="sv">$8,420</div></div></div><div class="c3"><div class="sc"><div class="sl">OPTIMIZED</div><div class="sv" style="color:#2ecc71">$6,180</div></div></div><div class="c3"><div class="sc"><div class="sl">SAVINGS</div><div class="sv" style="color:#2ecc71">$2,240</div></div></div></div></div></div>
<div class="screen" id="s-ai-forecast"><div class="card ai-glow"><div class="ch"><h3>AI Manning Forecast</h3><span class="ai-tag"><i class="fa-solid fa-robot"></i> AI POWERED</span></div><div class="row"><div class="c4"><div class="sc"><div class="sl">CURRENT</div><div class="sv">1,892</div></div></div><div class="c4"><div class="sc"><div class="sl">FORECAST (6M)</div><div class="sv" style="color:var(--brand-light)">1,964</div></div></div><div class="c4"><div class="sc"><div class="sl">ATTRITION</div><div class="sv" style="color:#f39c12">8.2%</div></div></div><div class="c4"><div class="sc"><div class="sl">RECRUIT NEED</div><div class="sv" style="color:#e84545">156</div></div></div></div></div></div>

<div class="screen" id="s-escalation"><div class="tabs" id="esc-tabs"><button class="tb active" onclick="switchTab(this,'esc-tabsp','esc-tabsp-0')">All</button><button class="tb" onclick="switchTab(this,'esc-tabsp','esc-tabsp-1')">Outgoing</button><button class="tb" onclick="switchTab(this,'esc-tabsp','esc-tabsp-2')">Incoming</button><button class="tb" onclick="switchTab(this,'esc-tabsp','esc-tabsp-3')">Pending Action</button><button class="tb" onclick="switchTab(this,'esc-tabsp','esc-tabsp-4')">Resolved</button></div><div class="tp" id="esc-tabsp-0" data-group="esc-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Inter-Portal Escalations</h3><button class="tbtn pri" onclick="openModal('m-escalateup')"><i class="fa-solid fa-plus"></i> New Escalation</button></div><div class="tw"><table><thead><tr><th>ESC ID</th><th>Direction</th><th>Portal</th><th>Priority</th><th>Status</th></tr></thead><tbody><tr><td>ESC-CM→MD-0042</td><td><span class="escalation-badge esc-up"><i class="fa-solid fa-arrow-up"></i> Up</span></td><td><span class="b b-gold">MD</span></td><td><span class="b b-gold">Medium</span></td><td><span class="b b-gold">Pending</span></td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-audit"><div class="tabs" id="audit-tabs"><button class="tb active" onclick="switchTab(this,'audit-tabsp','audit-tabsp-0')">Activity Log</button><button class="tb" onclick="switchTab(this,'audit-tabsp','audit-tabsp-1')">Change History</button><button class="tb" onclick="switchTab(this,'audit-tabsp','audit-tabsp-2')">Login History</button><button class="tb" onclick="switchTab(this,'audit-tabsp','audit-tabsp-3')">Export</button></div><div class="tp" id="audit-tabsp-0" data-group="audit-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Audit Trail & Logs</h3></div><div class="tw"><table><thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Module</th></tr></thead><tbody><tr><td>30-Apr-26 10:42</td><td>Crewing Manager</td><td><span class="b b-green">Approved</span></td><td>Crew Change</td></tr></tbody></table></div></div></div></div>
<div class="screen" id="s-settings"><div class="tabs" id="set-tabs"><button class="tb active" onclick="switchTab(this,'set-tabsp','set-tabsp-0')">General</button><button class="tb" onclick="switchTab(this,'set-tabsp','set-tabsp-1')">User Management</button><button class="tb" onclick="switchTab(this,'set-tabsp','set-tabsp-2')">Portal Connections</button><button class="tb" onclick="switchTab(this,'set-tabsp','set-tabsp-3')">Notifications</button><button class="tb" onclick="switchTab(this,'set-tabsp','set-tabsp-4')">AI Config</button><button class="tb" onclick="switchTab(this,'set-tabsp','set-tabsp-5')">Backup</button></div><div class="tp" id="set-tabsp-0" data-group="set-tabsp" style="display:block"><div class="card"><div class="ch"><h3>Settings & Configuration</h3><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div><div class="form-row"><div class="fg"><label class="fl">Company Name</label><input class="fi" placeholder="CrewDex Maritime Corp"></div><div class="fg"><label class="fl">Currency</label><select class="fi"><option>USD</option><option>EUR</option></select></div></div></div></div><div class="tp" id="set-tabsp-1" data-group="set-tabsp" style="display:none"><div class="card"><h3>User Management</h3></div></div><div class="tp" id="set-tabsp-2" data-group="set-tabsp" style="display:none"><div class="card"><h3>Portal Connections</h3></div></div><div class="tp" id="set-tabsp-3" data-group="set-tabsp" style="display:none"><div class="card"><h3>Notifications</h3></div></div><div class="tp" id="set-tabsp-4" data-group="set-tabsp" style="display:none"><div class="card"><h3>AI Config</h3></div></div><div class="tp" id="set-tabsp-5" data-group="set-tabsp" style="display:none"><div class="card"><h3>Backup</h3></div></div></div>



<!-- Missing tab panels completed -->
<div style="display:none">
  <div class="tp" id="certexpiry-tabsp-1" data-group="certexpiry-tabsp"><div class="card"><h3>Critical</h3></div></div>
  <div class="tp" id="certexpiry-tabsp-2" data-group="certexpiry-tabsp"><div class="card"><h3>Expiring 30d</h3></div></div>
  <div class="tp" id="certexpiry-tabsp-3" data-group="certexpiry-tabsp"><div class="card"><h3>Expiring 90d</h3></div></div>
  <div class="tp" id="certexpiry-tabsp-4" data-group="certexpiry-tabsp"><div class="card"><h3>Renewal Progress</h3></div></div>

  <div class="tp" id="training-tabsp-1" data-group="training-tabsp"><div class="card"><h3>Pending Approval</h3></div></div>
  <div class="tp" id="training-tabsp-2" data-group="training-tabsp"><div class="card"><h3>Scheduled</h3></div></div>
  <div class="tp" id="training-tabsp-3" data-group="training-tabsp"><div class="card"><h3>Records</h3></div></div>
  <div class="tp" id="training-tabsp-4" data-group="training-tabsp"><div class="card"><h3>Budget</h3></div></div>
  <div class="tp" id="training-tabsp-5" data-group="training-tabsp"><div class="card"><h3>Competency Map</h3></div></div>

  <div class="tp" id="psc-tabsp-1" data-group="psc-tabsp"><div class="card"><h3>Crew Deficiencies</h3></div></div>
  <div class="tp" id="psc-tabsp-2" data-group="psc-tabsp"><div class="card"><h3>Readiness</h3></div></div>
  <div class="tp" id="psc-tabsp-3" data-group="psc-tabsp"><div class="card"><h3>Statistics</h3></div></div>

  <div class="tp" id="flag-tabsp-1" data-group="flag-tabsp"><div class="card"><h3>Flag Requirements</h3></div></div>
  <div class="tp" id="flag-tabsp-2" data-group="flag-tabsp"><div class="card"><h3>Endorsements</h3></div></div>
  <div class="tp" id="flag-tabsp-3" data-group="flag-tabsp"><div class="card"><h3>Manning Documents</h3></div></div>
  <div class="tp" id="flag-tabsp-4" data-group="flag-tabsp"><div class="card"><h3>Audit Schedule</h3></div></div>

  <div class="tp" id="wage-tabsp-1" data-group="wage-tabsp"><div class="card"><h3>Payroll Summary</h3></div></div>
  <div class="tp" id="wage-tabsp-2" data-group="wage-tabsp"><div class="card"><h3>Allotments</h3></div></div>
  <div class="tp" id="wage-tabsp-3" data-group="wage-tabsp"><div class="card"><h3>Overtime</h3></div></div>
  <div class="tp" id="wage-tabsp-4" data-group="wage-tabsp"><div class="card"><h3>Cost Variance</h3></div></div>
  <div class="tp" id="wage-tabsp-5" data-group="wage-tabsp"><div class="card"><h3>History</h3></div></div>

  <div class="tp" id="travel-tabsp-1" data-group="travel-tabsp"><div class="card"><h3>Budget</h3></div></div>
  <div class="tp" id="travel-tabsp-2" data-group="travel-tabsp"><div class="card"><h3>Pending Approval</h3></div></div>
  <div class="tp" id="travel-tabsp-3" data-group="travel-tabsp"><div class="card"><h3>Visa Processing</h3></div></div>
  <div class="tp" id="travel-tabsp-4" data-group="travel-tabsp"><div class="card"><h3>Port Agents</h3></div></div>

  <div class="tp" id="magt-tabsp-1" data-group="magt-tabsp"><div class="card"><h3>Agency Performance</h3></div></div>
  <div class="tp" id="magt-tabsp-2" data-group="magt-tabsp"><div class="card"><h3>Contracts</h3></div></div>
  <div class="tp" id="magt-tabsp-3" data-group="magt-tabsp"><div class="card"><h3>Access Management</h3></div></div>
  <div class="tp" id="magt-tabsp-4" data-group="magt-tabsp"><div class="card"><h3>New Agency Setup</h3></div></div>

  <div class="tp" id="pagt-tabsp-1" data-group="pagt-tabsp"><div class="card"><h3>Performance</h3></div></div>
  <div class="tp" id="pagt-tabsp-2" data-group="pagt-tabsp"><div class="card"><h3>Active Assignments</h3></div></div>
  <div class="tp" id="pagt-tabsp-3" data-group="pagt-tabsp"><div class="card"><h3>Contracts</h3></div></div>

  <div class="tp" id="leave-tabsp-1" data-group="leave-tabsp"><div class="card"><h3>Pending Approval</h3></div></div>
  <div class="tp" id="leave-tabsp-2" data-group="leave-tabsp"><div class="card"><h3>On Leave</h3></div></div>
  <div class="tp" id="leave-tabsp-3" data-group="leave-tabsp"><div class="card"><h3>Calendar</h3></div></div>
  <div class="tp" id="leave-tabsp-4" data-group="leave-tabsp"><div class="card"><h3>MLC Compliance</h3></div></div>

  <div class="tp" id="medical-tabsp-1" data-group="medical-tabsp"><div class="card"><h3>PEME</h3></div></div>
  <div class="tp" id="medical-tabsp-2" data-group="medical-tabsp"><div class="card"><h3>Medical Certs</h3></div></div>
  <div class="tp" id="medical-tabsp-3" data-group="medical-tabsp"><div class="card"><h3>Vaccinations</h3></div></div>
  <div class="tp" id="medical-tabsp-4" data-group="medical-tabsp"><div class="card"><h3>Active Cases</h3></div></div>
  <div class="tp" id="medical-tabsp-5" data-group="medical-tabsp"><div class="card"><h3>Repatriation</h3></div></div>

  <div class="tp" id="provisions-tabsp-1" data-group="provisions-tabsp"><div class="card"><h3>Accommodation</h3></div></div>
  <div class="tp" id="provisions-tabsp-2" data-group="provisions-tabsp"><div class="card"><h3>Delays & Escalations</h3></div></div>
  <div class="tp" id="provisions-tabsp-3" data-group="provisions-tabsp"><div class="card"><h3>Budget</h3></div></div>

  <div class="tp" id="complaints-tabsp-1" data-group="complaints-tabsp"><div class="card"><h3>Under Investigation</h3></div></div>
  <div class="tp" id="complaints-tabsp-2" data-group="complaints-tabsp"><div class="card"><h3>Resolved</h3></div></div>
  <div class="tp" id="complaints-tabsp-3" data-group="complaints-tabsp"><div class="card"><h3>Statistics</h3></div></div>

  <div class="tp" id="discipline-tabsp-1" data-group="discipline-tabsp"><div class="card"><h3>Pending CM Decision</h3></div></div>
  <div class="tp" id="discipline-tabsp-2" data-group="discipline-tabsp"><div class="card"><h3>Warnings</h3></div></div>
  <div class="tp" id="discipline-tabsp-3" data-group="discipline-tabsp"><div class="card"><h3>Blacklist</h3></div></div>
  <div class="tp" id="discipline-tabsp-4" data-group="discipline-tabsp"><div class="card"><h3>History</h3></div></div>

  <div class="tp" id="recruit-tabsp-1" data-group="recruit-tabsp"><div class="card"><h3>Open Positions</h3></div></div>
  <div class="tp" id="recruit-tabsp-2" data-group="recruit-tabsp"><div class="card"><h3>Agency Performance</h3></div></div>
  <div class="tp" id="recruit-tabsp-3" data-group="recruit-tabsp"><div class="card"><h3>Hiring Approvals</h3></div></div>
  <div class="tp" id="recruit-tabsp-4" data-group="recruit-tabsp"><div class="card"><h3>Strategy</h3></div></div>

  <div class="tp" id="appraisal-tabsp-1" data-group="appraisal-tabsp"><div class="card"><h3>Completed</h3></div></div>
  <div class="tp" id="appraisal-tabsp-2" data-group="appraisal-tabsp"><div class="card"><h3>Performance Reports</h3></div></div>
  <div class="tp" id="appraisal-tabsp-3" data-group="appraisal-tabsp"><div class="card"><h3>Promotions</h3></div></div>

  <div class="tp" id="insurance-tabsp-1" data-group="insurance-tabsp"><div class="card"><h3>Claims</h3></div></div>
  <div class="tp" id="insurance-tabsp-2" data-group="insurance-tabsp"><div class="card"><h3>P&I Cases</h3></div></div>
  <div class="tp" id="insurance-tabsp-3" data-group="insurance-tabsp"><div class="card"><h3>Premiums</h3></div></div>

  <div class="tp" id="pol-tabsp-1" data-group="pol-tabsp"><div class="card"><h3>SOP Library</h3></div></div>
  <div class="tp" id="pol-tabsp-2" data-group="pol-tabsp"><div class="card"><h3>MLC Compliance</h3></div></div>
  <div class="tp" id="pol-tabsp-3" data-group="pol-tabsp"><div class="card"><h3>Policy Changes</h3></div></div>
  <div class="tp" id="pol-tabsp-4" data-group="pol-tabsp"><div class="card"><h3>Regulatory Updates</h3></div></div>

  <div class="tp" id="comm-tabsp-1" data-group="comm-tabsp"><div class="card"><h3>Directives</h3></div></div>
  <div class="tp" id="comm-tabsp-2" data-group="comm-tabsp"><div class="card"><h3>Messages</h3></div></div>
  <div class="tp" id="comm-tabsp-3" data-group="comm-tabsp"><div class="card"><h3>Templates</h3></div></div>

  <div class="tp" id="rpt-tabsp-1" data-group="rpt-tabsp"><div class="card"><h3>Standard Reports</h3></div></div>
  <div class="tp" id="rpt-tabsp-2" data-group="rpt-tabsp"><div class="card"><h3>Custom Reports</h3></div></div>
  <div class="tp" id="rpt-tabsp-3" data-group="rpt-tabsp"><div class="card"><h3>Scheduled</h3></div></div>
  <div class="tp" id="rpt-tabsp-4" data-group="rpt-tabsp"><div class="card"><h3>KPI</h3></div></div>

  <div class="tp" id="esc-tabsp-1" data-group="esc-tabsp"><div class="card"><h3>Outgoing</h3></div></div>
  <div class="tp" id="esc-tabsp-2" data-group="esc-tabsp"><div class="card"><h3>Incoming</h3></div></div>
  <div class="tp" id="esc-tabsp-3" data-group="esc-tabsp"><div class="card"><h3>Pending Action</h3></div></div>
  <div class="tp" id="esc-tabsp-4" data-group="esc-tabsp"><div class="card"><h3>Resolved</h3></div></div>

  <div class="tp" id="audit-tabsp-1" data-group="audit-tabsp"><div class="card"><h3>Change History</h3></div></div>
  <div class="tp" id="audit-tabsp-2" data-group="audit-tabsp"><div class="card"><h3>Login History</h3></div></div>
  <div class="tp" id="audit-tabsp-3" data-group="audit-tabsp"><div class="card"><h3>Export</h3></div></div>
</div>

<!-- Full detailed modal forms -->
<div class="modal-overlay" id="m-emergency"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-triangle-exclamation"></i> Emergency Crew Change (CM Override)</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Vessel</label><select class="fi"><option value="">— Select —</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div><div class="fg"><label class="fl">Emergency Type</label><select class="fi"><option value="">— Select —</option><option>Medical Repatriation</option><option>Disciplinary Removal</option><option>Death</option><option>Desertion</option><option>Emergency Relief</option><option>Vessel Emergency</option></select></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Rank Affected</label><select class="fi"><option value="">— Select —</option><option>Master</option><option>C/O</option><option>2/O</option><option>3/O</option><option>C/E</option><option>2/E</option><option>3/E</option><option>4/E</option><option>Bosun</option><option>AB</option><option>OS</option><option>Cook</option></select></div><div class="fg"><label class="fl">Current Crew</label><input type="text" class="fi" placeholder="Name of crew being replaced"></div></div>
<div class="fg"><label class="fl">Emergency Description</label><textarea class="fi" rows="3" placeholder="Describe the emergency situation..."></textarea></div><div class="form-row">
<div class="fg"><label class="fl">Replacement Needed By</label><input type="date" class="fi"></div><div class="fg"><label class="fl">Port</label><input type="text" class="fi" placeholder="Crew change port"></div></div>
<div class="fg"><label class="fl">Use AI to Find Replacement</label><select class="fi"><option value="">— Select —</option><option>Yes — Run AI Matching</option><option>No — Manual Selection</option></select></div><div class="fg"><label class="fl">Budget Override Required</label><select class="fi"><option value="">— Select —</option><option>No — Within Budget</option><option>Yes — Over Budget (needs MD approval)</option></select></div><div class="fg"><label class="fl">Notify Portals</label><select class="fi"><option value="">— Select —</option><option>Fleet Director + DPA</option><option>All Connected Portals</option><option>Fleet Director Only</option></select></div><div class="fg"><label class="fl">Assign To (Junior Staff)</label><select class="fi"><option value="">— Select —</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option></select></div><div class="fg"><label class="fl">Attach Evidence</label><input type="file" class="fi" style="padding:8px"></div><div class="fg"><label class="fl">CM Notes</label><textarea class="fi" rows="3" placeholder="Crewing Manager instructions..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-approve"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-clipboard-check"></i> Approval Decision</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="fg"><label class="fl">Item Reference</label><input type="text" class="fi" placeholder="Auto-filled reference ID"></div><div class="fg"><label class="fl">Decision</label><select class="fi"><option value="">— Select —</option><option>Approve</option><option>Approve with Conditions</option><option>Reject</option><option>Return for Revision</option><option>Escalate to MD</option></select></div><div class="fg"><label class="fl">Conditions (if any)</label><textarea class="fi" rows="3" placeholder="Specify conditions for approval..."></textarea></div><div class="fg"><label class="fl">Budget Impact Acknowledged</label><select class="fi"><option value="">— Select —</option><option>Yes — Within Budget</option><option>Yes — Over Budget (Approved)</option><option>No — Escalate to MD for Budget Override</option></select></div><div class="fg"><label class="fl">Notify</label><select class="fi"><option value="">— Select —</option><option>Submitter Only</option><option>Submitter + Team</option><option>All Connected Portals</option></select></div><div class="fg"><label class="fl">CM Remarks</label><textarea class="fi" rows="3" placeholder="Crewing Manager remarks..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-escalateup"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-arrow-up"></i> Escalate to Senior Management</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Escalate To</label><select class="fi"><option value="">— Select —</option><option>MD Director</option><option>Fleet Director</option><option>HR Director</option><option>DPA</option><option>All</option></select></div><div class="fg"><label class="fl">Priority</label><select class="fi"><option value="">— Select —</option><option>Normal</option><option>High</option><option>Urgent</option><option>Critical</option></select></div></div>
<div class="fg"><label class="fl">Category</label><select class="fi"><option value="">— Select —</option><option>Budget Override</option><option>Policy Decision</option><option>Emergency</option><option>Compliance Issue</option><option>Strategic Decision</option></select></div><div class="fg"><label class="fl">Subject</label><input type="text" class="fi" placeholder="Brief subject"></div><div class="fg"><label class="fl">Description</label><textarea class="fi" rows="3" placeholder="Detailed description..."></textarea></div><div class="fg"><label class="fl">Budget Impact</label><input type="text" class="fi" placeholder="$ amount if applicable"></div><div class="fg"><label class="fl">SLA Required</label><select class="fi"><option value="">— Select —</option><option>24 hours</option><option>48 hours</option><option>72 hours</option><option>1 week</option></select></div><div class="fg"><label class="fl">Attach Documents</label><input type="file" class="fi" style="padding:8px"></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-intervene"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-hand"></i> Crewing Manager Intervention</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="fg"><label class="fl">Intervention Type</label><select class="fi"><option value="">— Select —</option><option>Change Rotation Plan</option><option>Override Assignment</option><option>Emergency Decision</option><option>Budget Override</option><option>Policy Exception</option><option>Reassign Staff</option></select></div><div class="fg"><label class="fl">Affected Vessel/Crew</label><input type="text" class="fi" placeholder="Vessel or crew member affected"></div><div class="fg"><label class="fl">Current Plan/Status</label><textarea class="fi" rows="3" placeholder="What is the current situation..."></textarea></div><div class="fg"><label class="fl">Intervention Action</label><textarea class="fi" rows="3" placeholder="What action are you taking and why..."></textarea></div><div class="fg"><label class="fl">Assign To</label><select class="fi"><option value="">— Select —</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option><option>Mark Chen (Coordinator)</option></select></div><div class="fg"><label class="fl">Notify</label><select class="fi"><option value="">— Select —</option><option>Assigned Staff Only</option><option>All Junior Staff</option><option>Fleet Director</option><option>All</option></select></div><div class="fg"><label class="fl">Follow-up Required</label><select class="fi"><option value="">— Select —</option><option>No</option><option>Yes — 24 hours</option><option>Yes — 48 hours</option><option>Yes — 1 week</option></select></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-crewmatrix"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-table-cells"></i> Define / Edit Crew Matrix</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Vessel</label><select class="fi"><option value="">— Select —</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option><option>New Vessel</option></select></div><div class="fg"><label class="fl">Vessel Type</label><select class="fi"><option value="">— Select —</option><option>Bulk Carrier</option><option>Tanker</option><option>Container</option><option>LNG</option><option>LPG</option><option>Offshore</option></select></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Shipowner</label><input type="text" class="fi" placeholder="Shipowner name"></div><div class="fg"><label class="fl">Flag State</label><input type="text" class="fi" placeholder="Flag state"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Officers Required</label><input type="number" class="fi" placeholder="Count"></div><div class="fg"><label class="fl">Ratings Required</label><input type="number" class="fi" placeholder="Count"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Monthly Budget (USD)</label><input type="number" class="fi" placeholder="Total crew budget"></div><div class="fg"><label class="fl">Matrix Version</label><input type="text" class="fi" placeholder="e.g. v3.2"></div></div>
<div class="fg"><label class="fl">Position Breakdown</label><textarea class="fi" rows="3" placeholder="Master x1, C/O x1, 2/O x1, 3/O x1, C/E x1, 2/E x1, 3/E x1, 4/E x1, ETO x1, Bosun x1, AB x4, OS x2, Oiler x3, Cook x1, Steward x1..."></textarea></div><div class="fg"><label class="fl">Special Requirements</label><textarea class="fi" rows="3" placeholder="DP certification, specific flag endorsements, trade area experience..."></textarea></div><div class="fg"><label class="fl">Agreed with Shipowner</label><select class="fi"><option value="">— Select —</option><option>Yes — Signed</option><option>Pending Agreement</option><option>Draft</option></select></div><div class="fg"><label class="fl">Upload Agreement</label><input type="file" class="fi" style="padding:8px"></div><div class="fg"><label class="fl">Notify</label><select class="fi"><option value="">— Select —</option><option>Fleet Director</option><option>HR Director</option><option>Both</option><option>All</option></select></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-manningagency"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-building"></i> Manning Agency Management</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Agency Name</label><input type="text" class="fi" placeholder="Manning agency name"></div><div class="fg"><label class="fl">Country</label><input type="text" class="fi" placeholder="Country"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">License Number</label><input type="text" class="fi" placeholder="POEA, DGS, etc."></div><div class="fg"><label class="fl">License Expiry</label><input type="date" class="fi"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Contact Person</label><input type="text" class="fi" placeholder="Primary contact"></div><div class="fg"><label class="fl">Phone</label><input type="text" class="fi" placeholder="Phone number"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Email</label><input type="text" class="fi" placeholder="Email address"></div><div class="fg"><label class="fl">Website</label><input type="text" class="fi" placeholder="Website URL"></div></div>
<div class="fg"><label class="fl">Services Provided</label><select class="fi"><option value="">— Select —</option><option>Officers Only</option><option>Ratings Only</option><option>All Ranks</option><option>Specialized (DP, LNG, etc.)</option></select></div><div class="form-row">
<div class="fg"><label class="fl">Fee Structure</label><input type="text" class="fi" placeholder="e.g. $500 per crew"></div><div class="fg"><label class="fl">Contract Value</label><input type="number" class="fi" placeholder="Annual contract value"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Contract Start</label><input type="date" class="fi"></div><div class="fg"><label class="fl">Contract End</label><input type="date" class="fi"></div></div>
<div class="fg"><label class="fl">Exclusivity</label><select class="fi"><option value="">— Select —</option><option>Non-Exclusive</option><option>Exclusive — All Ranks</option><option>Exclusive — Specific Ranks</option><option>Exclusive — Specific Region</option></select></div><div class="fg"><label class="fl">Portal Access Level</label><select class="fi"><option value="">— Select —</option><option>No Access</option><option>View Only</option><option>Submit Candidates</option><option>Full Access</option></select></div><div class="fg"><label class="fl">Upload Contract</label><input type="file" class="fi" style="padding:8px"></div><div class="fg"><label class="fl">KPI Targets</label><textarea class="fi" rows="3" placeholder="Response time, document accuracy, crew quality..."></textarea></div><div class="fg"><label class="fl">CM Notes</label><textarea class="fi" rows="3" placeholder="Crewing Manager notes..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-agentaccess"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-key"></i> Manage Agency Portal Access</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="fg"><label class="fl">Manning Agency</label><select class="fi"><option value="">— Select —</option><option>ABC Manning Corp</option><option>XYZ Crew Services</option><option>Global Maritime HR</option><option>Pacific Crew</option><option>All Agencies</option></select></div><div class="fg"><label class="fl">Access Level</label><select class="fi"><option value="">— Select —</option><option>No Access</option><option>View Open Positions Only</option><option>Submit Candidates</option><option>View + Submit</option><option>Full Access (with reports)</option></select></div><div class="fg"><label class="fl">Modules Accessible</label><select class="fi"><option value="">— Select —</option><option>Recruitment Only</option><option>Recruitment + Documents</option><option>Recruitment + Training</option><option>Custom</option></select></div><div class="fg"><label class="fl">Access Expiry</label><input type="date" class="fi"></div><div class="fg"><label class="fl">Notes</label><textarea class="fi" rows="3" placeholder="Access management notes..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-portagent"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-anchor"></i> Add / Edit Port Agent</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Agent Name</label><input type="text" class="fi" placeholder="Port agent company name"></div><div class="fg"><label class="fl">Port</label><input type="text" class="fi" placeholder="Port name"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Country</label><input type="text" class="fi" placeholder="Country"></div><div class="fg"><label class="fl">Contact Person</label><input type="text" class="fi" placeholder="Primary contact"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Phone</label><input type="text" class="fi" placeholder="Phone"></div><div class="fg"><label class="fl">Email</label><input type="text" class="fi" placeholder="Email"></div></div>
<div class="fg"><label class="fl">Services</label><select class="fi"><option value="">— Select —</option><option>Crew Change Only</option><option>Crew Change + Hotels</option><option>Crew Change + Transport + Hotels</option><option>Full Service</option></select></div><div class="fg"><label class="fl">Standard Fee</label><input type="number" class="fi" placeholder="Standard crew change fee"></div><div class="fg"><label class="fl">Rating</label><select class="fi"><option value="">— Select —</option><option>A (Excellent)</option><option>B (Good)</option><option>C (Acceptable)</option><option>D (Under Review)</option></select></div><div class="fg"><label class="fl">Notes</label><textarea class="fi" rows="3" placeholder="Port agent notes..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-policy"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-book"></i> Create / Edit Policy</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Policy Title</label><input type="text" class="fi" placeholder="Policy title"></div><div class="fg"><label class="fl">Policy ID</label><input type="text" class="fi" placeholder="POL-XXX"></div></div>
<div class="fg"><label class="fl">Category</label><select class="fi"><option value="">— Select —</option><option>Recruitment</option><option>Operations</option><option>Compliance</option><option>Safety</option><option>Training</option><option>Agencies</option><option>General</option></select></div><div class="form-row">
<div class="fg"><label class="fl">Version</label><input type="text" class="fi" placeholder="e.g. v3.2"></div><div class="fg"><label class="fl">Effective Date</label><input type="date" class="fi"></div></div>
<div class="fg"><label class="fl">Review Date</label><input type="date" class="fi"></div><div class="fg"><label class="fl">Policy Content</label><textarea class="fi" rows="3" placeholder="Policy content / summary..."></textarea></div><div class="fg"><label class="fl">Upload Document</label><input type="file" class="fi" style="padding:8px"></div><div class="fg"><label class="fl">Distribution</label><select class="fi"><option value="">— Select —</option><option>All Junior Staff</option><option>Crewing Superintendents Only</option><option>All Staff + Vessels</option><option>All Staff + Connected Portals</option></select></div><div class="fg"><label class="fl">Approval Required From</label><select class="fi"><option value="">— Select —</option><option>Self (CM)</option><option>HR Director</option><option>MD Director</option><option>Fleet Director</option></select></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-notice"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-tower-broadcast"></i> Issue Notice / Directive</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Subject</label><input type="text" class="fi" placeholder="Notice subject"></div><div class="fg"><label class="fl">Type</label><select class="fi"><option value="">— Select —</option><option>Notice</option><option>Circular</option><option>Directive</option><option>Policy Update</option><option>Alert</option></select></div></div>
<div class="fg"><label class="fl">Target</label><select class="fi"><option value="">— Select —</option><option>All Vessels</option><option>All Junior Staff</option><option>Specific Vessel</option><option>Manning Agencies</option><option>All</option></select></div><div class="fg"><label class="fl">Priority</label><select class="fi"><option value="">— Select —</option><option>Normal</option><option>Important</option><option>Urgent</option><option>Critical</option></select></div><div class="fg"><label class="fl">Message</label><textarea class="fi" rows="3" placeholder="Write your notice..."></textarea></div><div class="fg"><label class="fl">Attachments</label><input type="file" class="fi" style="padding:8px"></div><div class="fg"><label class="fl">Requires Acknowledgment</label><select class="fi"><option value="">— Select —</option><option>No</option><option>Yes</option></select></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-flagaudit"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-flag"></i> Schedule Flag State Audit</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Flag State</label><select class="fi"><option value="">— Select —</option><option>Panama</option><option>Liberia</option><option>Marshall Islands</option><option>Bahamas</option><option>Singapore</option><option>Malta</option><option>Cyprus</option></select></div><div class="fg"><label class="fl">Audit Date</label><input type="date" class="fi"></div></div>
<div class="fg"><label class="fl">Vessels Included</label><textarea class="fi" rows="3" placeholder="List vessels for this audit..."></textarea></div><div class="fg"><label class="fl">Audit Type</label><select class="fi"><option value="">— Select —</option><option>Annual</option><option>Renewal</option><option>Initial</option><option>Special</option></select></div><div class="fg"><label class="fl">Assigned Coordinator</label><select class="fi"><option value="">— Select —</option><option>Sarah Lee</option><option>Anna Kim</option><option>Rita Lopez</option></select></div><div class="fg"><label class="fl">Notify</label><select class="fi"><option value="">— Select —</option><option>DPA</option><option>Fleet Director</option><option>Both</option><option>All</option></select></div><div class="fg"><label class="fl">Notes</label><textarea class="fi" rows="3" placeholder="Audit preparation notes..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-cmreview"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-flag"></i> CM Review & Decision</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="fg"><label class="fl">Item Under Review</label><input type="text" class="fi" placeholder="Auto-populated reference"></div><div class="fg"><label class="fl">CM Assessment</label><textarea class="fi" rows="3" placeholder="Crewing Manager assessment and findings..."></textarea></div><div class="fg"><label class="fl">Decision</label><select class="fi"><option value="">— Select —</option><option>No Action Needed</option><option>Assign to Staff</option><option>Escalate to HR</option><option>Escalate to DPA</option><option>Escalate to MD</option><option>Policy Change Required</option></select></div><div class="fg"><label class="fl">Assign To</label><select class="fi"><option value="">— Select —</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option><option>Mark Chen (Coordinator)</option><option>HR Director</option><option>DPA</option></select></div><div class="fg"><label class="fl">Follow-up Date</label><input type="date" class="fi"></div><div class="fg"><label class="fl">Notes</label><textarea class="fi" rows="3" placeholder="Additional notes..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-staffdetail"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-users-gear"></i> Staff Activity Detail</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="fg"><label class="fl">Staff Member</label><input type="text" class="fi" placeholder="Auto-populated"></div><div class="fg"><label class="fl">Filter Period</label><select class="fi"><option value="">— Select —</option><option>Today</option><option>Last 7 Days</option><option>Last 30 Days</option><option>Custom</option></select></div><div class="fg"><label class="fl">Reassign Task</label><select class="fi"><option value="">— Select —</option><option>No</option><option>Yes — Reassign to Another Staff Member</option></select></div><div class="fg"><label class="fl">Reassign To</label><select class="fi"><option value="">— Select —</option><option>Sarah Lee</option><option>Anna Kim</option><option>James Park</option><option>Mark Chen</option><option>Tom Wilson</option><option>Rita Lopez</option></select></div><div class="fg"><label class="fl">CM Instructions</label><textarea class="fi" rows="3" placeholder="Instructions for staff member..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>

<div class="modal-overlay" id="m-adduser"><div class="modal"><div class="mh"><h2><i class="fa-solid fa-user-shield"></i> Add Portal User</h2><button class="mx" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div><div class="mb">
<div class="form-row">
<div class="fg"><label class="fl">Full Name</label><input type="text" class="fi" placeholder="User name"></div><div class="fg"><label class="fl">Email</label><input type="text" class="fi" placeholder="Email"></div></div>
<div class="form-row">
<div class="fg"><label class="fl">Role</label><select class="fi"><option value="">— Select —</option><option>Crewing Superintendent</option><option>Sr Crewing Officer</option><option>Crewing Officer</option><option>Crewing Coordinator</option><option>Document Controller</option><option>Manning Agent User</option><option>Port Agent User</option><option>Viewer</option></select></div><div class="fg"><label class="fl">Department</label><select class="fi"><option value="">— Select —</option><option>Crewing</option><option>External</option></select></div></div>
<div class="fg"><label class="fl">Permissions</label><select class="fi"><option value="">— Select —</option><option>Full (Role-Based)</option><option>Read/Write</option><option>Read Only</option><option>Custom</option></select></div><div class="fg"><label class="fl">Vessels Assigned</label><textarea class="fi" rows="3" placeholder="Which vessels can this user access..."></textarea></div><div class="fg"><label class="fl">Notes</label><textarea class="fi" rows="3" placeholder="Setup notes..."></textarea></div></div><div class="mf"><button class="tbtn" onclick="closeModal()">Cancel</button><button class="tbtn pri"><i class="fa-solid fa-save"></i> Save</button></div></div></div>
</div>

</div>

</div><!-- /content -->
</div><!-- /main -->

<script>
const titles={
's-dash':'Dashboard','s-approvals':'Approval Queue','s-staff':'Staff Activity Monitor',
's-gantt':'Gantt Planner','s-crewmatrix':'Crew Matrix & Budget','s-manning':'Vessel Manning Status',
's-manning-detail':'Vessel Manning Detail','s-pool':'Crew Pool (View)','s-profile':'Crew Profile (View)',
's-crewchange':'Crew Change Management','s-rotation':'Rotation Overview','s-signon':'Sign-On / Sign-Off',
's-contract':'Contracts (Review)','s-certdoc':'Certificates & Documents','s-certexpiry':'Certificate Expiry Tracker',
's-training':'Training & Competency','s-psc':'PSC (Crew Related)','s-flag':'Flag State Compliance',
's-wage':'Wage & Payroll','s-travel':'Travel & Logistics',
's-manningagent':'Manning Agencies','s-portagent':'Port Agents',
's-leave':'Leave & Vacation','s-medical':'Medical & Fitness','s-provisions':'Provisions & Accommodation',
's-complaints':'Complaints & Grievances','s-discipline':'Disciplinary Actions','s-recruit':'Recruitment Oversight',
's-appraisal':'Crew Appraisals','s-insurance':'Insurance & P&I',
's-policy':'Policy & SOP','s-comms':'Crew Communication','s-reports':'Reports & Analytics',
's-ai-match':'AI Crew Matching','s-ai-cert':'AI Cert Expiry Predictor','s-ai-rotation':'AI Rotation Optimizer',
's-ai-wage':'AI Wage Benchmarking','s-ai-gap':'AI Competency Gap Analysis','s-ai-travel':'AI Travel Cost Optimizer',
's-ai-forecast':'AI Manning Forecast',
's-escalation':'Inter-Portal Escalations','s-audit':'Audit Trail & Logs','s-settings':'Settings & Configuration'
};
const icons={
's-dash':'gauge-high','s-approvals':'clipboard-check','s-staff':'users-gear',
's-gantt':'bars-staggered','s-crewmatrix':'table-cells','s-manning':'ship',
's-manning-detail':'users-rectangle','s-pool':'database','s-profile':'id-card',
's-crewchange':'right-left','s-rotation':'rotate','s-signon':'arrow-right-to-bracket',
's-contract':'file-signature','s-certdoc':'certificate','s-certexpiry':'clock-rotate-left',
's-training':'graduation-cap','s-psc':'passport','s-flag':'flag',
's-wage':'money-bill-wave','s-travel':'plane',
's-manningagent':'building','s-portagent':'anchor',
's-leave':'calendar-check','s-medical':'heart-pulse','s-provisions':'utensils',
's-complaints':'comment-dots','s-discipline':'gavel','s-recruit':'user-plus',
's-appraisal':'star-half-stroke','s-insurance':'shield-heart',
's-policy':'book','s-comms':'tower-broadcast','s-reports':'chart-pie',
's-ai-match':'brain','s-ai-cert':'wand-magic-sparkles','s-ai-rotation':'rotate',
's-ai-wage':'scale-balanced','s-ai-gap':'puzzle-piece','s-ai-travel':'route',
's-ai-forecast':'chart-line',
's-escalation':'arrows-up-down','s-audit':'list-check','s-settings':'sliders'
};
function nav(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('active'));
  const el=document.getElementById(id);if(el)el.classList.add('active');
  document.querySelectorAll('.ni').forEach(n=>{
    const on=n.getAttribute('onclick');
    const dn=n.getAttribute('data-nav');
    if((on&&on.includes("'"+id+"'"))||dn===id)n.classList.add('active');
  });
  document.getElementById('pg-title').innerHTML='<i class="fa-solid fa-'+(icons[id]||'gauge-high')+' ic"></i> '+(titles[id]||'Dashboard');
}
function switchTab(btn,gid,pid){
  btn.parentElement.querySelectorAll('.tb').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('[data-group="'+gid+'"]').forEach(p=>p.style.display='none');
  const p=document.getElementById(pid);if(p)p.style.display='block';
}
function openModal(id){const m=document.getElementById(id);if(m)m.classList.add('open');}
function closeModal(){document.querySelectorAll('.modal-overlay').forEach(m=>m.classList.remove('open'));}
function closeCmSelectMenus(exceptShell){
  document.querySelectorAll('.cm-select-shell.open').forEach(shell=>{
    if(shell!==exceptShell)shell.classList.remove('open');
  });
}
function mountCustomSelect(select){
  if(!select||select.dataset.cmSelectMounted==='1')return;
  select.classList.add('native-select-hidden-cm');
  const shell=document.createElement('div');
  shell.className='cm-select-shell';

  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='cm-select-trigger';
  const label=document.createElement('span');
  label.className='cm-select-trigger-label';
  const icon=document.createElement('i');
  icon.className='fa-solid fa-chevron-down cm-select-trigger-icon';

  const menu=document.createElement('div');
  menu.className='cm-select-menu';

  const renderOptions=()=>{
    menu.innerHTML='';
    Array.from(select.options).forEach(option=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.className='cm-select-option'+(option.selected?' selected':'');
      btn.textContent=option.text;
      btn.addEventListener('click',()=>{
        select.value=option.value;
        Array.from(select.options).forEach(nativeOpt=>{
          nativeOpt.selected=nativeOpt.value===option.value;
        });
        label.textContent=option.text;
        menu.querySelectorAll('.cm-select-option').forEach(optEl=>optEl.classList.remove('selected'));
        btn.classList.add('selected');
        shell.classList.remove('open');
        select.dispatchEvent(new Event('change',{bubbles:true}));
        select.dispatchEvent(new Event('input',{bubbles:true}));
      });
      menu.appendChild(btn);
    });
    label.textContent=select.options[select.selectedIndex]?.text || '— Select —';
  };

  trigger.appendChild(label);
  trigger.appendChild(icon);
  shell.appendChild(trigger);
  shell.appendChild(menu);
  select.insertAdjacentElement('afterend',shell);
  select.dataset.cmSelectMounted='1';

  trigger.addEventListener('click',(e)=>{
    e.preventDefault();
    const willOpen=!shell.classList.contains('open');
    closeCmSelectMenus(shell);
    shell.classList.toggle('open',willOpen);
  });
  select.addEventListener('change',()=>{
    label.textContent=select.options[select.selectedIndex]?.text || '— Select —';
    menu.querySelectorAll('.cm-select-option').forEach((optEl,idx)=>{
      optEl.classList.toggle('selected',select.options[idx]?.selected);
    });
  });

  renderOptions();
}
function initCustomSelects(root=document){
  root.querySelectorAll('select.fi').forEach(mountCustomSelect);
}
document.addEventListener('click',(e)=>{
  if(!e.target.closest('.cm-select-shell'))closeCmSelectMenus();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeCmSelectMenus();
});
const __openModal=openModal;
openModal=function(id){
  __openModal(id);
  const m=document.getElementById(id);
  if(m)initCustomSelects(m);
};
initCustomSelects(document);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
</script>
</body>
</html>`;

const CrewingManagerPortalDashboard = () => (
  <div className="cm-portal-frame-wrapper">
    <iframe title="Crewing Manager Portal Dashboard" className="cm-portal-frame" srcDoc={portalHtml} />
  </div>
);

export default CrewingManagerPortalDashboard;

