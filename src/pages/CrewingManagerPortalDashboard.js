import React, { useEffect, useMemo, useState } from 'react';
import './CrewingManagerPortalDashboard.css';
import { renderAiScreen } from './CrewingManagerAIScreens';

const portalStyles = `
*{margin:0;padding:0;box-sizing:border-box}
:root{--navy:#0d1b2a;--navy2:#112236;--navy3:#162d47;--accent:#303F9F;--accent2:#3949AB;--gold:#f4b942;--danger:#e84545;--success:#2ecc71;--warn:#f39c12;--purple:#8e44ad;--text:#e2eaf4;--text2:#98afc7;--border:#1e3a58;--card:#13253d;--card2:#182f4a;--sw:260px;--th:58px;--brand:#303F9F;--brand-light:#3949AB;--brand-glow:rgba(48,63,159,.15);--brand-dark:#1A237E}
.cm-portal-app{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;height:100vh;overflow:hidden;font-size:13px}
#sb{width:var(--sw);background:var(--navy2);border-right:1px solid var(--border);display:flex;flex-direction:column;flex-shrink:0;overflow-y:auto}
.sb-logo{padding:16px 18px 12px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--border)}
.sb-logo .li{width:38px;height:38px;background:linear-gradient(135deg,var(--brand),var(--brand-dark));border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff}
.sb-logo .lt{font-size:16px;font-weight:800;color:#fff}.sb-logo .lt span{color:var(--brand-light)}
.sb-logo .lt small{display:block;font-size:10px;color:var(--text2);font-weight:500;letter-spacing:.5px}
.sbl{font-size:10px;font-weight:700;text-transform:uppercase;color:var(--text2);letter-spacing:1px;padding:14px 18px 4px}
.ni{display:flex;align-items:center;gap:9px;padding:9px 18px;cursor:pointer;font-size:12.5px;color:var(--text2);border-left:3px solid transparent;transition:all .12s;white-space:nowrap}
.ni:hover{background:var(--navy3);color:var(--text);border-left-color:var(--brand)}
.ni.active{background:var(--navy3);color:var(--brand);border-left-color:var(--brand);font-weight:600}
.ni.disabled{opacity:.55;cursor:not-allowed}
.ni.disabled:hover{background:transparent;color:var(--text2);border-left-color:transparent}
.ni i{width:16px;text-align:center;font-size:12px}
.nb{margin-left:auto;background:var(--danger);color:#fff;font-size:9px;padding:1px 5px;border-radius:8px;font-weight:700}
.nb.bl{background:var(--brand)}.nb.w{background:var(--warn)}
.user-block{margin-top:auto;padding:14px 18px;border-top:1px solid var(--border);display:flex;align-items:center;gap:10px}
.user-ava{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-dark));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff}
.user-info .un{font-size:12px;font-weight:600;color:#fff}.user-info .ur{font-size:10px;color:var(--brand-light)}
#main{flex:1;display:flex;flex-direction:column;overflow:hidden}
#topbar{height:var(--th);background:var(--navy2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 20px;gap:12px;flex-shrink:0}
#pg-title{font-size:15px;font-weight:700;color:#fff;flex:1;display:flex;align-items:center;gap:8px}
#pg-title .ic{color:var(--brand-light);font-size:16px}
.tbtn{background:var(--card2);border:1px solid var(--border);color:var(--text2);padding:6px 12px;border-radius:7px;font-size:11px;cursor:pointer;display:flex;align-items:center;gap:5px;transition:all .12s;white-space:nowrap}
.tbtn.pri{background:var(--accent);border-color:var(--accent);color:#fff}.tbtn.brand{background:var(--brand-glow);border-color:rgba(48,63,159,.5);color:var(--brand-light)}
.tbtn.green{background:rgba(46,204,113,.15);border-color:rgba(46,204,113,.4);color:var(--success)}.tbtn.danger{background:rgba(232,69,69,.15);border-color:rgba(232,69,69,.4);color:var(--danger)}
.tbtn.orange{background:rgba(230,81,0,.15);border-color:rgba(230,81,0,.4);color:#EF6C00}.tbtn.emergency{background:rgba(232,69,69,.2);border:2px solid rgba(232,69,69,.6);color:#e84545;font-weight:700}
#content{flex:1;overflow-y:auto;padding:20px}
.row{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:14px}.col{flex:1;min-width:0}
.c2{flex:0 0 calc(50% - 7px)}.c3{flex:0 0 calc(33.33% - 10px)}.c4{flex:0 0 calc(25% - 11px)}
.card{background:var(--card);border:1px solid var(--border);border-radius:11px;padding:18px}
.ch{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px}
.sc{background:var(--card);border:1px solid var(--border);border-radius:11px;padding:16px 18px}
.sc .sl{font-size:10px;color:var(--text2);text-transform:uppercase}.sc .sv{font-size:26px;font-weight:800;color:#fff;margin:4px 0}.sc .ss{font-size:10px;color:var(--text2)}
.sc .si{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;margin-bottom:6px}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse}
thead th{background:var(--card2);color:var(--text2);font-size:10.5px;font-weight:700;text-transform:uppercase;padding:9px 12px;text-align:left;border-bottom:1px solid var(--border)}
tbody tr{border-bottom:1px solid rgba(30,58,88,.45)}tbody td{padding:10px 12px}
.b{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:20px;font-size:10.5px;font-weight:600}.b-green{background:rgba(46,204,113,.14);color:#2ecc71}.b-red{background:rgba(232,69,69,.14);color:#e84545}.b-gold{background:rgba(244,185,66,.14);color:var(--gold)}.b-blue{background:rgba(26,143,227,.14);color:#1a8fe3}.b-brand{background:var(--brand-glow);color:var(--brand-light)}
.tabs{display:flex;gap:2px;background:var(--card2);border-radius:8px;padding:3px;margin-bottom:16px;width:fit-content;flex-wrap:wrap}
.tb{padding:6px 14px;border-radius:6px;font-size:11.5px;font-weight:600;cursor:pointer;color:var(--text2);border:none;background:transparent}.tb.active{background:var(--brand);color:#fff}
.info-bar{background:rgba(48,63,159,.12);border:1px solid rgba(48,63,159,.3);border-radius:8px;padding:10px 14px;font-size:11px;color:var(--brand-light);display:flex;align-items:center;gap:8px;margin-bottom:14px}
.fg{margin-bottom:12px}
.fl{display:block;font-size:11px;font-weight:600;color:var(--text2);margin-bottom:4px;text-transform:uppercase;letter-spacing:.4px}
.fi{width:100%;background:var(--navy);border:1px solid var(--border);border-radius:7px;padding:8px 12px;color:var(--text);font-size:12px;outline:none}
.fi::placeholder{color:rgba(152,175,199,.4)}
select.fi{cursor:pointer}
textarea.fi{resize:vertical;min-height:60px}
.form-row{display:flex;gap:12px}.form-row .fg{flex:1}
.ai-glow{border:1px solid rgba(168,85,247,.35);background:linear-gradient(135deg,rgba(48,63,159,.08),rgba(142,68,173,.08))}
.ai-tag{display:inline-flex;align-items:center;gap:4px;background:rgba(168,85,247,.15);color:#a855f7;border:1px solid rgba(168,85,247,.3);padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700}
.progress-bar{height:6px;background:var(--navy);border-radius:3px;overflow:hidden;margin-top:6px}
.progress-fill{height:100%;border-radius:3px;transition:width .3s}
.section-divider{border:none;border-top:1px solid var(--border);margin:16px 0}
.modal-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:1000;align-items:center;justify-content:center}.modal-overlay.open{display:flex}
.modal{background:var(--card);border:1px solid var(--border);border-radius:14px;width:720px;max-width:92vw;max-height:88vh;overflow-y:auto}
.mh{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--card);z-index:1}.mb{padding:20px}.mf{display:flex;justify-content:flex-end;gap:8px;padding:14px 20px;border-top:1px solid var(--border);position:sticky;bottom:0;background:var(--card)}
.mx{width:30px;height:30px;border-radius:50%;background:var(--navy);border:1px solid var(--border);color:var(--text2);cursor:pointer}
.placeholder{padding:22px;color:var(--text2);font-size:12px}
`;

const menu = [
  { label: 'Strategic Overview', items: [{ id: 's-dash', icon: 'gauge-high', text: 'Dashboard', badge: 'Live', badgeClass: 'bl' }, { id: 's-approvals', icon: 'clipboard-check', text: 'Approval Queue', badge: '14' }, { id: 's-staff', icon: 'users-gear', text: 'Staff Activity Monitor' }] },
  { label: 'Fleet & Manning', items: [{ id: 's-gantt', icon: 'bars-staggered', text: 'Gantt Planner' }, { id: 's-crewmatrix', icon: 'table-cells', text: 'Crew Matrix & Budget' }, { id: 's-manning', icon: 'ship', text: 'Vessel Manning Status' }, { id: 's-manning-detail', icon: 'users-rectangle', text: 'Vessel Manning Detail' }, { id: 's-pool', icon: 'database', text: 'Crew Pool (View)' }, { id: 's-profile', icon: 'id-card', text: 'Crew Profile (View)' }] },
  { label: 'Operations Oversight', items: [{ id: 's-crewchange', icon: 'right-left', text: 'Crew Changes', badge: '12' }, { id: 's-rotation', icon: 'rotate', text: 'Rotation Overview' }, { id: 's-signon', icon: 'arrow-right-to-bracket', text: 'Sign-On / Sign-Off' }, { id: 's-contract', icon: 'file-signature', text: 'Contracts (Review)' }] },
  { label: 'Documents & Compliance', items: [{ id: 's-certdoc', icon: 'certificate', text: 'Certificates & Docs' }, { id: 's-certexpiry', icon: 'clock-rotate-left', text: 'Certificate Expiry', badge: '28', badgeClass: 'w' }, { id: 's-training', icon: 'graduation-cap', text: 'Training & Competency' }, { id: 's-psc', icon: 'passport', text: 'PSC (Crew Related)' }, { id: 's-flag', icon: 'flag', text: 'Flag State Compliance' }] },
  { label: 'Budget & Finance', items: [{ id: 's-wage', icon: 'money-bill-wave', text: 'Wage & Payroll' }, { id: 's-travel', icon: 'plane', text: 'Travel & Logistics' }] },
  { label: 'Agencies & Agents', items: [{ id: 's-manningagent', icon: 'building', text: 'Manning Agencies' }, { id: 's-portagent', icon: 'anchor', text: 'Port Agents' }] },
  { label: 'HR & Welfare', items: [{ id: 's-leave', icon: 'calendar-check', text: 'Leave & Vacation' }, { id: 's-medical', icon: 'heart-pulse', text: 'Medical & Fitness' }, { id: 's-provisions', icon: 'utensils', text: 'Provisions & Accommodation' }, { id: 's-complaints', icon: 'comment-dots', text: 'Complaints & Grievances' }, { id: 's-discipline', icon: 'gavel', text: 'Disciplinary Actions' }, { id: 's-recruit', icon: 'user-plus', text: 'Recruitment Oversight' }, { id: 's-appraisal', icon: 'star-half-stroke', text: 'Crew Appraisals' }, { id: 's-insurance', icon: 'shield-heart', text: 'Insurance & P&I' }] },
  { label: 'Policy & Strategy', items: [{ id: 's-policy', icon: 'book', text: 'Policy & SOP' }, { id: 's-comms', icon: 'tower-broadcast', text: 'Crew Communication' }, { id: 's-reports', icon: 'chart-pie', text: 'Reports & Analytics' }] },
  { label: 'AI Features', items: [{ id: 's-ai-match', icon: 'brain', text: 'AI Crew Matching' }, { id: 's-ai-cert', icon: 'wand-magic-sparkles', text: 'AI Cert Expiry Predictor' }, { id: 's-ai-rotation', icon: 'rotate', text: 'AI Rotation Optimizer' }, { id: 's-ai-wage', icon: 'scale-balanced', text: 'AI Wage Benchmarking' }, { id: 's-ai-gap', icon: 'puzzle-piece', text: 'AI Competency Gap' }, { id: 's-ai-travel', icon: 'route', text: 'AI Travel Cost Optimizer' }, { id: 's-ai-forecast', icon: 'chart-line', text: 'AI Manning Forecast' }] },
  { label: 'System', items: [{ id: 's-escalation', icon: 'arrows-up-down', text: 'Inter-Portal Escalations', badge: '5' }, { id: 's-audit', icon: 'list-check', text: 'Audit Trail & Logs' }, { id: 's-settings', icon: 'sliders', text: 'Settings & Config' }] },
];

const titles = {
  's-dash': 'Dashboard',
  's-approvals': 'Approval Queue',
  's-staff': 'Staff Activity Monitor',
  's-gantt': 'Gantt Planner',
  's-crewmatrix': 'Crew Matrix & Budget',
  's-manning': 'Vessel Manning Status',
  's-manning-detail': 'Vessel Manning Detail',
  's-pool': 'Crew Pool (View)',
  's-profile': 'Crew Profile (View)',
  's-crewchange': 'Crew Change Management',
  's-rotation': 'Rotation Overview',
  's-signon': 'Sign-On / Sign-Off',
  's-contract': 'Contracts (Review)',
  's-certdoc': 'Certificates & Docs',
  's-certexpiry': 'Certificate Expiry',
  's-training': 'Training & Competency',
  's-psc': 'PSC (Crew Related)',
  's-flag': 'Flag State Compliance',
  's-wage': 'Wage & Payroll',
  's-travel': 'Travel & Logistics',
  's-manningagent': 'Manning Agencies',
  's-portagent': 'Port Agents',
  's-leave': 'Leave & Vacation',
  's-medical': 'Medical & Fitness',
  's-provisions': 'Provisions & Accommodation',
  's-complaints': 'Complaints & Grievances',
  's-discipline': 'Disciplinary Actions',
  's-recruit': 'Recruitment Oversight',
  's-appraisal': 'Crew Appraisals',
  's-insurance': 'Insurance & P&I',
  's-policy': 'Policy & SOP',
  's-comms': 'Crew Communication',
  's-reports': 'Reports & Analytics',
  's-ai-match': 'AI Crew Matching',
  's-ai-cert': 'AI Cert Expiry Predictor',
  's-ai-rotation': 'AI Rotation Optimizer',
  's-ai-wage': 'AI Wage Benchmarking',
  's-ai-gap': 'AI Competency Gap',
  's-ai-travel': 'AI Travel Cost Optimizer',
  's-ai-forecast': 'AI Manning Forecast',
  's-escalation': 'Inter-Portal Escalations',
  's-audit': 'Audit Trail & Logs',
  's-settings': 'Settings & Configuration',
};

const icons = {
  's-dash': 'gauge-high',
  's-approvals': 'clipboard-check',
  's-staff': 'users-gear',
  's-gantt': 'bars-staggered',
  's-crewmatrix': 'table-cells',
  's-manning': 'ship',
  's-manning-detail': 'users-rectangle',
  's-pool': 'database',
  's-profile': 'id-card',
  's-crewchange': 'right-left',
  's-rotation': 'rotate',
  's-signon': 'arrow-right-to-bracket',
  's-contract': 'file-signature',
  's-certdoc': 'certificate',
  's-certexpiry': 'clock-rotate-left',
  's-training': 'graduation-cap',
  's-psc': 'passport',
  's-flag': 'flag',
  's-wage': 'money-bill-wave',
  's-travel': 'plane',
  's-manningagent': 'building',
  's-portagent': 'anchor',
  's-leave': 'calendar-check',
  's-medical': 'heart-pulse',
  's-provisions': 'utensils',
  's-complaints': 'comment-dots',
  's-discipline': 'gavel',
  's-recruit': 'user-plus',
  's-appraisal': 'star-half-stroke',
  's-insurance': 'shield-heart',
  's-policy': 'book',
  's-comms': 'tower-broadcast',
  's-reports': 'chart-pie',
  's-ai-match': 'brain',
  's-ai-cert': 'wand-magic-sparkles',
  's-ai-rotation': 'rotate',
  's-ai-wage': 'scale-balanced',
  's-ai-gap': 'puzzle-piece',
  's-ai-travel': 'route',
  's-ai-forecast': 'chart-line',
  's-escalation': 'arrows-up-down',
  's-audit': 'list-check',
  's-settings': 'sliders',
};

const disabledMenuIds = new Set([
  's-gantt',
  's-crewmatrix',
  's-manning',
  's-manning-detail',
  's-pool',
  's-profile',
  's-crewchange',
  's-rotation',
  's-signon',
  's-contract',
  's-certdoc',
  's-certexpiry',
  's-training',
  's-psc',
  's-flag',
  's-wage',
  's-travel',
  's-manningagent',
  's-portagent',
  's-leave',
  's-medical',
  's-provisions',
  's-complaints',
  's-discipline',
  's-recruit',
  's-appraisal',
  's-insurance',
  's-policy',
  's-comms',
  's-reports',
  's-ai-match',
  's-ai-cert',
  's-ai-rotation',
  's-ai-wage',
  's-ai-gap',
  's-ai-travel',
  's-ai-forecast',
  's-escalation',
  's-audit',
  's-settings',
]);

const CrewingManagerPortalDashboard = () => {
  const [activeScreen, setActiveScreen] = useState('s-dash');
  const [openModal, setOpenModal] = useState('');
  const [activeTabs, setActiveTabs] = useState({
    appr: 'all',
    staff: 'all',
    gantt: 'vessel',
    matrix: 'matrices',
    manning: 'all',
    pool: 'all',
    profile: 'certs',
    crewchange: 'all',
    rotation: 'schedule',
    signon: 'on',
    contract: 'pending',
    certdoc: 'overview',
    certexpiry: 'dashboard',
    training: 'matrix',
    psc: 'inspections',
    flag: 'dashboard',
    wage: 'budget',
    travel: 'overview',
    manningagent: 'active',
    portagent: 'directory',
    leave: 'dashboard',
    medical: 'overview',
    provisions: 'requests',
    complaints: 'open',
    discipline: 'active',
    recruit: 'pipeline',
    appraisal: 'pending',
    insurance: 'policies',
    policy: 'active',
    comms: 'notices',
    reports: 'dashboard',
    escalation: 'all',
    audit: 'activity',
    settings: 'general',
  });

  useEffect(() => {
    if (document.getElementById('cm-fa-link')) return;
    const link = document.createElement('link');
    link.id = 'cm-fa-link';
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css';
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape') setOpenModal('');
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  const pageTitle = useMemo(() => titles[activeScreen] || 'Dashboard', [activeScreen]);
  const pageIcon = useMemo(() => icons[activeScreen] || 'gauge-high', [activeScreen]);

  return (
    <div className="cm-portal-dom-root">
      <style>{portalStyles}</style>
      <div className="cm-portal-app">
        <div id="sb">
          <div className="sb-logo">
            <div className="li">CM</div>
            <div className="lt">Crew<span>Dex</span><small>Crewing Manager — Strategic Lead</small></div>
          </div>
          {menu.map((section) => (
            <div key={section.label}>
              <div className="sbl">{section.label}</div>
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className={`ni ${activeScreen === item.id ? 'active' : ''} ${disabledMenuIds.has(item.id) ? 'disabled' : ''}`}
                  onClick={() => {
                    if (disabledMenuIds.has(item.id)) return;
                    setActiveScreen(item.id);
                  }}
                >
                  <i className={`fa-solid fa-${item.icon}`} />
                  {item.text}
                  {item.badge ? <span className={`nb ${item.badgeClass || ''}`}>{item.badge}</span> : null}
                </div>
              ))}
            </div>
          ))}
          <div className="user-block">
            <div className="user-ava">CM</div>
            <div className="user-info"><div className="un">Crewing Manager</div><div className="ur">Strategic Lead</div></div>
          </div>
        </div>

        <div id="main">
          <div id="topbar">
            <div id="pg-title"><i className={`fa-solid fa-${pageIcon} ic`} /> {pageTitle}</div>
            <button className="tbtn"><i className="fa-solid fa-bell" /> Notifications <span className="nb">8</span></button>
            <button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Assistant</button>
            <button className="tbtn" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-clipboard-check" /> Approvals <span className="nb">14</span></button>
            <button className="tbtn emergency" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Emergency</button>
          </div>

          <div id="content">
            {activeScreen === 's-dash' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-crown" /> <strong>Crewing Manager - Strategic Lead.</strong> Manage department budgets, crew matrices, manning agency relationships, and approve/escalate operational decisions. Monitor all junior staff activities.</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                  <span className="b b-gold"><i className="fa-solid fa-crown" /> MD Director</span>
                  <span className="b b-blue"><i className="fa-solid fa-ship" /> Fleet Director</span>
                  <span className="b b-green"><i className="fa-solid fa-users" /> HR Director</span>
                  <span className="b b-red"><i className="fa-solid fa-fire-extinguisher" /> Safety</span>
                  <span className="b b-gray"><i className="fa-solid fa-anchor" /> Vessels</span>
                </div>
                <div className="row">
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-users" /></div><div className="sl">Total Crew Pool</div><div className="sv">2,847</div><div className="ss">+42 this month</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-ship" /></div><div className="sl">Active Vessels</div><div className="sv">48</div><div className="ss">Manning: 96.2%</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Pending Approvals</div><div className="sv">14</div><div className="ss">3 urgent</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-money-bill-wave" /></div><div className="sl">Monthly Budget</div><div className="sv">$1.8M</div><div className="ss">87% utilized</div></div></div>
                </div>
                <div className="row">
                  <div className="c2"><div className="card"><div className="ch"><h3>Approval Queue (Top Priority)</h3><button className="tbtn pri" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-arrow-right" /> View All (14)</button></div>
                    <div className="tw"><table><thead><tr><th>#</th><th>Subject</th><th>Submitted By</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      <tr><td>APR-001</td><td>Emergency Crew Change - MV Horizon Trader (Master repatriation)</td><td>Sarah Lee</td><td><span className="b b-red">Urgent</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /></button></td></tr>
                      <tr><td>APR-002</td><td>Training Budget Override - ECDIS courses for 8 officers ($24K)</td><td>Anna Kim</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /></button></td></tr>
                      <tr><td>APR-003</td><td>Contract Extension - 3 officers on MV Nordic Wave</td><td>Sarah Lee</td><td><span className="b b-blue">Normal</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /></button></td></tr>
                    </tbody></table></div>
                  </div></div>
                  <div className="c2"><div className="card"><div className="ch"><h3>AI Insights & Recommendations</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
                    <div className="tw"><table><thead><tr><th>Insight</th><th>Impact</th><th>Time</th></tr></thead><tbody>
                      <tr><td>5 optimal Master candidates for MV Horizon Trader</td><td>Matching score 94%</td><td>2 min ago</td></tr>
                      <tr><td>12 STCW certs at risk before renewal</td><td>Budget impact: $18K</td><td>15 min ago</td></tr>
                      <tr><td>Alternative routing saves $4,200 on 3 bookings</td><td>Travel savings</td><td>1 hour ago</td></tr>
                    </tbody></table></div>
                  </div></div>
                </div>
              </>
            )}

            {activeScreen === 's-approvals' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Items requiring Crewing Manager approval - crew changes, budget overrides, contract extensions, emergency actions, escalations from junior staff.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.appr === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'all' }))}>All Pending</button>
                  <button className={`tb ${activeTabs.appr === 'crew' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'crew' }))}>Crew Changes</button>
                  <button className={`tb ${activeTabs.appr === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'budget' }))}>Budget/Finance</button>
                  <button className={`tb ${activeTabs.appr === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'contracts' }))}>Contracts</button>
                  <button className={`tb ${activeTabs.appr === 'esc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'esc' }))}>Escalations</button>
                </div>
                <div className="card">
                  <div className="ch"><h3>Pending Approvals</h3><button className="tbtn"><i className="fa-solid fa-filter" /> Filter</button></div>
                  <div className="tw"><table><thead><tr><th>#</th><th>Type</th><th>Subject</th><th>Submitted By</th><th>Role</th><th>Date</th><th>Priority</th><th>Budget Impact</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                    {activeTabs.appr === 'all' && (
                      <>
                        <tr><td>APR-001</td><td><span className="b b-red">Emergency CC</span></td><td>Master repatriation - MV Horizon Trader</td><td>Sarah Lee</td><td>Crewing Supt</td><td>30-Apr-26</td><td><span className="b b-red">Urgent</span></td><td>$8,200</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /></button></td></tr>
                        <tr><td>APR-002</td><td><span className="b b-gold">Budget</span></td><td>ECDIS training for 8 officers ($24K)</td><td>Anna Kim</td><td>Crewing Officer</td><td>30-Apr-26</td><td><span className="b b-gold">High</span></td><td>$24,000</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /></button></td></tr>
                        <tr><td>APR-005</td><td><span className="b b-purple">Escalation</span></td><td>Provision delay - MV Dragon Bulk (3 days overdue)</td><td>Mark Chen</td><td>Crew Coordinator</td><td>28-Apr-26</td><td><span className="b b-red">Urgent</span></td><td>-</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn orange" onClick={() => setOpenModal('m-escalateup')}><i className="fa-solid fa-arrow-up" /></button></td></tr>
                      </>
                    )}
                    {activeTabs.appr !== 'all' && (
                      <tr><td colSpan="10"><span style={{ color: 'var(--text2)' }}>Filtered view of {activeTabs.appr} approvals.</span></td></tr>
                    )}
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-staff' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Monitor all junior staff activities in real-time.</div>
                <div className="row">
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,var(--brand),var(--brand-dark))', color: '#fff' }}><i className="fa-solid fa-users-gear" /></div><div className="sl">Staff Online</div><div className="sv">8/12</div><div className="ss">Active now</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-list-check" /></div><div className="sl">Tasks Completed</div><div className="sv">34</div><div className="ss">Today</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">Tasks Pending</div><div className="sv">18</div><div className="ss">Across team</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-triangle-exclamation" /></div><div className="sl">Overdue</div><div className="sv">3</div><div className="ss">Needs attention</div></div></div>
                </div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.staff === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'all' }))}>All Staff</button>
                  <button className={`tb ${activeTabs.staff === 'roles' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'roles' }))}>By Role</button>
                  <button className={`tb ${activeTabs.staff === 'activity' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'activity' }))}>Activity Log</button>
                  <button className={`tb ${activeTabs.staff === 'workload' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'workload' }))}>Workload</button>
                </div>
                {activeTabs.staff === 'all' && (
                  <div className="row">
                    {[
                      ['SL', 'Sarah Lee', 'Crewing Superintendent', 'Tasks today: 8 · Pending: 3'],
                      ['AK', 'Anna Kim', 'Crewing Officer', 'Tasks today: 12 · Pending: 2'],
                      ['MC', 'Mark Chen', 'Crewing Coordinator', 'Tasks today: 6 · Pending: 4'],
                    ].map(([initials, name, role, stats]) => (
                      <div className="c3" key={name}>
                        <div className="card">
                          <div style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', marginBottom: 8 }}>{initials}</div>
                          <div style={{ fontSize: 13, fontWeight: 700 }}>{name}</div>
                          <div style={{ fontSize: 10, color: 'var(--text2)' }}>{role}</div>
                          <div style={{ marginTop: 8 }}><span className="b b-green">Online</span></div>
                          <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 6 }}>{stats}</div>
                          <div style={{ marginTop: 8 }}><button className="tbtn" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {activeTabs.staff === 'roles' && (
                  <div className="card"><div className="tw"><table><thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Vessels</th><th>Active Tasks</th><th>Workload</th><th>Status</th></tr></thead><tbody>
                    <tr><td>Sarah Lee</td><td>Crewing Superintendent</td><td>Deck</td><td>8</td><td>14</td><td><span className="b b-gold">High</span></td><td>Online</td></tr>
                    <tr><td>Anna Kim</td><td>Sr Crewing Officer</td><td>Engine</td><td>6</td><td>11</td><td><span className="b b-green">Normal</span></td><td>Online</td></tr>
                    <tr><td>Rita Lopez</td><td>Document Controller</td><td>Documents</td><td>All</td><td>22</td><td><span className="b b-red">Overloaded</span></td><td>Online</td></tr>
                  </tbody></table></div></div>
                )}
                {activeTabs.staff === 'activity' && (
                  <div className="card"><div className="tw"><table><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Action</th><th>Target</th><th>Status</th></tr></thead><tbody>
                    <tr><td>08-May 09:42</td><td>Anna Kim</td><td>Sr Crewing Officer</td><td>Approved</td><td>CC-0034</td><td><span className="b b-green">Done</span></td></tr>
                    <tr><td>08-May 09:15</td><td>Rita Lopez</td><td>Doc Controller</td><td>Uploaded</td><td>STCW CoC</td><td><span className="b b-green">Done</span></td></tr>
                    <tr><td>07-May 17:30</td><td>Sarah Lee</td><td>Superintendent</td><td>Escalated</td><td>ESC-0033</td><td><span className="b b-gold">Pending</span></td></tr>
                  </tbody></table></div></div>
                )}
                {activeTabs.staff === 'workload' && (
                  <div className="card"><div className="tw"><table><thead><tr><th>Staff</th><th>Role</th><th>CCs</th><th>Contracts</th><th>Certs</th><th>Total</th><th>Capacity</th></tr></thead><tbody>
                    <tr><td>Sarah Lee</td><td>Superintendent</td><td>5</td><td>8</td><td>12</td><td>28</td><td><span className="b b-red">Over 120%</span></td></tr>
                    <tr><td>Anna Kim</td><td>Sr Crewing Officer</td><td>4</td><td>6</td><td>9</td><td>20</td><td><span className="b b-gold">85%</span></td></tr>
                    <tr><td>Mark Chen</td><td>Crewing Officer</td><td>3</td><td>5</td><td>7</td><td>15</td><td><span className="b b-green">65%</span></td></tr>
                  </tbody></table></div></div>
                )}
              </>
            )}

            {activeScreen === 's-gantt' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Fleet Gantt planner — vessel-wise crew rotation overview.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.gantt === 'vessel' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'vessel' }))}>Vessel-Wise View</button>
                  <button className={`tb ${activeTabs.gantt === 'officer' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'officer' }))}>Crewing Officer View</button>
                  <button className={`tb ${activeTabs.gantt === 'gap' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'gap' }))}>Gap Analysis</button>
                </div>
                {activeTabs.gantt === 'vessel' && (
                  <div className="card">
                    <div className="ch"><h3>Fleet Rotation Gantt — Vessel Wise</h3><button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Optimize</button></div>
                    <div className="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Current</th><th>Reliever</th><th>Status</th></tr></thead><tbody>
                      <tr><td>MV Pacific Star</td><td>Master</td><td>J. Smith</td><td>M. Brown</td><td><span className="b b-green">Planned</span></td></tr>
                      <tr><td>MV Dragon Bulk</td><td>C/E</td><td>Vacant</td><td>Kim Sung-Ho</td><td><span className="b b-red">Gap</span></td></tr>
                      <tr><td>MV Horizon Trader</td><td>Master</td><td>Emergency</td><td>TBD</td><td><span className="b b-red">Urgent</span></td></tr>
                    </tbody></table></div>
                  </div>
                )}
                {activeTabs.gantt !== 'vessel' && <div className="card"><div className="placeholder">{activeTabs.gantt} panel migration in next step.</div></div>}
              </>
            )}

            {activeScreen === 's-crewmatrix' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-table-cells" /> <strong>Crewing Manager Responsibility:</strong> Define crew matrices and manage crew budget.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.matrix === 'matrices' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'matrices' }))}>Crew Matrices</button>
                  <button className={`tb ${activeTabs.matrix === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'budget' }))}>Budget Dashboard</button>
                  <button className={`tb ${activeTabs.matrix === 'salary' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'salary' }))}>Salary Disbursement</button>
                </div>
                {activeTabs.matrix === 'matrices' && (
                  <div className="card">
                    <div className="ch"><h3>Crew Matrices by Vessel</h3><button className="tbtn pri" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-plus" /> Define New Matrix</button></div>
                    <div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Officers</th><th>Ratings</th><th>Total</th><th>Budget/Month</th><th>Status</th></tr></thead><tbody>
                      <tr><td><strong>MV Pacific Star</strong></td><td>Bulk Carrier</td><td>8</td><td>14</td><td>22</td><td>$114,800</td><td><span className="b b-green">Active</span></td></tr>
                      <tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk Carrier</td><td>7</td><td>15</td><td>22</td><td>$106,700</td><td><span className="b b-green">Active</span></td></tr>
                      <tr><td><strong>MV Nordic Wave</strong></td><td>LNG Carrier</td><td>10</td><td>18</td><td>28</td><td>$168,200</td><td><span className="b b-gold">Under Review</span></td></tr>
                    </tbody></table></div>
                  </div>
                )}
                {activeTabs.matrix !== 'matrices' && <div className="card"><div className="placeholder">{activeTabs.matrix} panel migration in next step.</div></div>}
              </>
            )}

            {activeScreen === 's-manning' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> View fleet-wide manning status and approve changes.</div>
                <div className="row">
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-ship" /></div><div className="sl">Total Vessels</div><div className="sv">48</div><div className="ss">Under management</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Fully Manned</div><div className="sv">39</div><div className="ss">81.3%</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-exclamation-triangle" /></div><div className="sl">Undermanned</div><div className="sv">7</div><div className="ss">Needs attention</div></div></div>
                  <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-xmark-circle" /></div><div className="sl">Critical</div><div className="sv">2</div><div className="ss">Immediate action</div></div></div>
                </div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.manning === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manning: 'all' }))}>All Vessels</button>
                  <button className={`tb ${activeTabs.manning === 'under' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manning: 'under' }))}>Undermanned</button>
                  <button className={`tb ${activeTabs.manning === 'critical' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manning: 'critical' }))}>Critical</button>
                </div>
                <div className="card">
                  <div className="ch"><h3>Vessel Manning Status</h3><button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Forecast</button></div>
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Required</th><th>On Board</th><th>Gap</th><th>Compliance</th><th>Managed By</th><th>Actions</th></tr></thead><tbody>
                    <tr><td><strong>MV Pacific Star</strong></td><td>22</td><td>22</td><td><span className="b b-green">0</span></td><td><span className="b b-green">100%</span></td><td>Anna Kim</td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                    <tr><td><strong>MV Dragon Bulk</strong></td><td>22</td><td>21</td><td><span className="b b-gold">1</span></td><td><span className="b b-gold">95.5%</span></td><td>Sarah Lee</td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                    <tr><td><strong>MV Horizon Trader</strong></td><td>24</td><td>22</td><td><span className="b b-red">2</span></td><td><span className="b b-red">91.7%</span></td><td>Anna Kim</td><td><button className="tbtn danger" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Intervene</button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-pool' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew database view for monitoring pool health.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.pool === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'all' }))}>All Crew</button>
                  <button className={`tb ${activeTabs.pool === 'officers' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'officers' }))}>Officers</button>
                  <button className={`tb ${activeTabs.pool === 'ratings' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'ratings' }))}>Ratings</button>
                </div>
                <div className="row">
                  <div className="c4"><div className="sc"><div className="sl">Total Crew</div><div className="sv">2,847</div></div></div>
                  <div className="c4"><div className="sc"><div className="sl">On Board</div><div className="sv">1,892</div></div></div>
                  <div className="c4"><div className="sc"><div className="sl">Available</div><div className="sv">614</div></div></div>
                  <div className="c4"><div className="sc"><div className="sl">Flagged</div><div className="sv">7</div></div></div>
                </div>
                <div className="card">
                  <div className="ch"><h3>Crew Pool Register</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Status</th><th>Vessel</th><th>Actions</th></tr></thead><tbody>
                    <tr><td>CRW-0001</td><td>John Smith</td><td>Master</td><td><span className="b b-green">On Board</span></td><td>MV Pacific Star</td><td><button className="tbtn" onClick={() => setActiveScreen('s-profile')}><i className="fa-solid fa-eye" /> View</button></td></tr>
                    <tr><td>CRW-0002</td><td>Maria Lopez</td><td>C/E</td><td><span className="b b-blue">Available</span></td><td>-</td><td><button className="tbtn" onClick={() => setActiveScreen('s-profile')}><i className="fa-solid fa-eye" /> View</button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-profile' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew profile read-only review panel.</div>
                <div className="row">
                  <div className="c3">
                    <div className="card">
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,var(--brand),var(--brand-dark))', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700 }}>JS</div>
                        <h3>Capt. John Smith</h3>
                        <p style={{ color: 'var(--text2)', fontSize: 12 }}>Master — CRW-0001</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="tabs">
                      <button className={`tb ${activeTabs.profile === 'certs' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, profile: 'certs' }))}>Certificates</button>
                      <button className={`tb ${activeTabs.profile === 'service' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, profile: 'service' }))}>Sea Service</button>
                      <button className={`tb ${activeTabs.profile === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, profile: 'contracts' }))}>Contracts</button>
                    </div>
                    <div className="card">
                      {activeTabs.profile === 'certs' && <div className="tw"><table><thead><tr><th>Certificate</th><th>Number</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>STCW CoC</td><td>MCA-992847</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div>}
                      {activeTabs.profile !== 'certs' && <div className="placeholder">{activeTabs.profile} details migrated in next step.</div>}
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeScreen === 's-crewchange' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew changes initiated by officers; CM approves and tracks.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.crewchange === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'all' }))}>All Changes</button>
                  <button className={`tb ${activeTabs.crewchange === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'pending' }))}>Pending My Approval</button>
                  <button className={`tb ${activeTabs.crewchange === 'progress' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'progress' }))}>In Progress</button>
                </div>
                <div className="card">
                  <div className="ch"><h3>Crew Change Register</h3><button className="tbtn emergency" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Emergency Crew Change</button></div>
                  <div className="tw"><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Status</th><th>Approval</th></tr></thead><tbody>
                    <tr><td>CC-0034</td><td>MV Pacific Star</td><td>Singapore</td><td>Master</td><td><span className="b b-blue">In Progress</span></td><td><span className="b b-green">Approved</span></td></tr>
                    <tr><td>CC-0033</td><td>MV Dragon Bulk</td><td>Fujairah</td><td>C/E</td><td><span className="b b-gold">Pending</span></td><td><span className="b b-gold">Awaiting CM</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-rotation' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Rotation plans by vessel and officer workload.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.rotation === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'schedule' }))}>Rotation Schedule</button>
                  <button className={`tb ${activeTabs.rotation === 'vessel' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'vessel' }))}>By Vessel</button>
                  <button className={`tb ${activeTabs.rotation === 'overdue' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'overdue' }))}>Overdue Rotations</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Current Crew</th><th>Sign-Off Due</th><th>Reliever</th><th>Status</th></tr></thead><tbody>
                    <tr><td>MV Pacific Star</td><td>Master</td><td>John Smith</td><td>01-Jul-26</td><td>Michael Brown</td><td><span className="b b-green">Confirmed</span></td></tr>
                    <tr><td>MV Dragon Bulk</td><td>C/E</td><td>Igor Petrov</td><td>15-Jun-26</td><td>TBD</td><td><span className="b b-red">No Reliever</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-signon' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Sign-on/off queues and pre-joining tracking.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.signon === 'on' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'on' }))}>Sign-On Queue</button>
                  <button className={`tb ${activeTabs.signon === 'off' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'off' }))}>Sign-Off Queue</button>
                  <button className={`tb ${activeTabs.signon === 'pre' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'pre' }))}>Pre-Joining</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Date</th><th>Status</th></tr></thead><tbody>
                    <tr><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td>Singapore</td><td>05-May-26</td><td><span className="b b-green">Ready</span></td></tr>
                    <tr><td>Li Wei</td><td>2/O</td><td>MV Atlantic</td><td>Rotterdam</td><td>10-May-26</td><td><span className="b b-gold">Pending</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-contract' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Contracts created by HR, reviewed by Crewing Manager.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.contract === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'pending' }))}>Pending Approval</button>
                  <button className={`tb ${activeTabs.contract === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'active' }))}>Active Contracts</button>
                  <button className={`tb ${activeTabs.contract === 'expiring' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'expiring' }))}>Expiring</button>
                </div>
                <div className="card">
                  <div className="ch"><h3>Contract Register</h3></div>
                  <div className="tw"><table><thead><tr><th>Contract ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Duration</th><th>Wage</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                    {activeTabs.contract === 'pending' && (
                      <>
                        <tr><td>CON-0901</td><td>New Hire #1</td><td>3/O</td><td>MV Horizon</td><td>6 months</td><td>$4,800/m</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                        <tr><td>CON-0902</td><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td>9 months</td><td>$13,000/m</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                      </>
                    )}
                    {activeTabs.contract === 'active' && (
                      <>
                        <tr><td>CON-0892</td><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>6 months</td><td>$12,500/m</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        <tr><td>CON-0885</td><td>Peter Jensen</td><td>C/O</td><td>MV Pacific Star</td><td>6 months</td><td>$8,200/m</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                      </>
                    )}
                    {activeTabs.contract === 'expiring' && (
                      <>
                        <tr><td>CON-0856</td><td>Igor Petrov</td><td>C/E</td><td>MV Dragon</td><td>-</td><td>$10,800/m</td><td><span className="b b-gold">38 days left</span></td><td><button className="tbtn">Review</button></td></tr>
                        <tr><td>CON-0862</td><td>Ahmed Khan</td><td>Bosun</td><td>MV Atlantic</td><td>-</td><td>$2,900/m</td><td><span className="b b-blue">Extension Offered</span></td><td><button className="tbtn">Review</button></td></tr>
                      </>
                    )}
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-certdoc' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Certificate and document compliance monitoring.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.certdoc === 'overview' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'overview' }))}>Overview</button>
                  <button className={`tb ${activeTabs.certdoc === 'stcw' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'stcw' }))}>STCW</button>
                  <button className={`tb ${activeTabs.certdoc === 'flagged' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'flagged' }))}>Flagged Items</button>
                </div>
                <div className="card">
                  <div className="ch"><h3>Certificates & Docs</h3></div>
                  <div className="tw"><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Status</th><th>Managed By</th></tr></thead><tbody>
                    {activeTabs.certdoc === 'overview' && (
                      <>
                        <tr><td>John Smith</td><td>STCW CoC</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td><td>Rita Lopez</td></tr>
                        <tr><td>Raj Patel</td><td>GMDSS</td><td>01-Jun-26</td><td><span className="b b-gold">Expiring</span></td><td>Anna Kim</td></tr>
                      </>
                    )}
                    {activeTabs.certdoc === 'stcw' && (
                      <>
                        <tr><td>Ahmed Khan</td><td>STCW BST</td><td>28-Apr-26</td><td><span className="b b-red">Expired</span></td><td>Anna Kim</td></tr>
                        <tr><td>Peter Jensen</td><td>STCW CoC OOW</td><td>15-Jun-27</td><td><span className="b b-green">Valid</span></td><td>Rita Lopez</td></tr>
                      </>
                    )}
                    {activeTabs.certdoc === 'flagged' && (
                      <>
                        <tr><td>Ahmed Khan</td><td>STCW BST</td><td>Expired</td><td><span className="b b-red">Critical</span></td><td>Alert Raised</td></tr>
                        <tr><td>Marco Silva</td><td>Passport</td><td>30-Jun-26</td><td><span className="b b-gold">High</span></td><td>Review</td></tr>
                      </>
                    )}
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-certexpiry' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Expiry tracking and renewal planning.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.certexpiry === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: 'dashboard' }))}>Dashboard</button>
                  <button className={`tb ${activeTabs.certexpiry === 'critical' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: 'critical' }))}>Critical</button>
                  <button className={`tb ${activeTabs.certexpiry === '30d' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: '30d' }))}>Expiring 30d</button>
                </div>
                <div className="row">
                  <div className="c4"><div className="sc"><div className="sl">Expired</div><div className="sv">8</div></div></div>
                  <div className="c4"><div className="sc"><div className="sl">30 Days</div><div className="sv">19</div></div></div>
                  <div className="c4"><div className="sc"><div className="sl">90 Days</div><div className="sv">67</div></div></div>
                  <div className="c4"><div className="sc"><div className="sl">Valid</div><div className="sv">4,291</div></div></div>
                </div>
              </>
            )}

            {activeScreen === 's-training' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Training budget approvals and competency coverage.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.training === 'matrix' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'matrix' }))}>Training Matrix</button>
                  <button className={`tb ${activeTabs.training === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'pending' }))}>Pending Approval</button>
                  <button className={`tb ${activeTabs.training === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'budget' }))}>Budget</button>
                </div>
                <div className="card">
                  <div className="ch"><h3>Training & Competency</h3></div>
                  <div className="tw"><table><thead><tr><th>Course</th><th>Crew Count</th><th>Provider</th><th>Cost</th><th>Status</th><th>Action</th></tr></thead><tbody>
                    <tr><td>ECDIS Type-Specific</td><td>8</td><td>MSTC Manila</td><td>$24,000</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                    <tr><td>Advanced Fire Fighting</td><td>4</td><td>STC Rotterdam</td><td>$8,400</td><td><span className="b b-green">Approved</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-psc' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> PSC inspection tracking and corrective actions.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.psc === 'inspections' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'inspections' }))}>PSC Inspections</button>
                  <button className={`tb ${activeTabs.psc === 'def' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'def' }))}>Crew Deficiencies</button>
                  <button className={`tb ${activeTabs.psc === 'readiness' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'readiness' }))}>Readiness</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Crew Deficiencies</th><th>Detention</th><th>Status</th></tr></thead><tbody>
                    <tr><td>MV Horizon Trader</td><td>Busan</td><td>22-Apr-26</td><td>2</td><td><span className="b b-red">Yes</span></td><td><span className="b b-red">Open</span></td></tr>
                    <tr><td>MV Pacific Star</td><td>Singapore</td><td>15-Apr-26</td><td>0</td><td><span className="b b-green">No</span></td><td><span className="b b-green">Clear</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-flag' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Flag state compliance and endorsement control.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.flag === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'dashboard' }))}>Compliance Dashboard</button>
                  <button className={`tb ${activeTabs.flag === 'req' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'req' }))}>Flag Requirements</button>
                  <button className={`tb ${activeTabs.flag === 'audit' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'audit' }))}>Audit Schedule</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Flag State</th><th>Vessels</th><th>Endorsements Due</th><th>Compliance</th><th>Last Audit</th></tr></thead><tbody>
                    <tr><td>Panama</td><td>18</td><td>4</td><td><span className="b b-green">98%</span></td><td>15-Mar-26</td></tr>
                    <tr><td>Marshall Is.</td><td>8</td><td>6</td><td><span className="b b-gold">88%</span></td><td>20-Feb-26</td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-wage' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Wage budget and disbursement controls.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.wage === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'budget' }))}>Budget Overview</button>
                  <button className={`tb ${activeTabs.wage === 'payroll' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'payroll' }))}>Payroll Summary</button>
                  <button className={`tb ${activeTabs.wage === 'variance' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'variance' }))}>Cost Variance</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Total Crew</th><th>Net Payroll</th><th>Budget</th><th>Variance</th><th>Status</th></tr></thead><tbody>
                    <tr><td>MV Pacific Star</td><td>22</td><td>$114,800</td><td>$112,000</td><td><span className="b b-red">+2.5%</span></td><td><span className="b b-green">Processed</span></td></tr>
                    <tr><td>MV Dragon Bulk</td><td>21</td><td>$106,700</td><td>$105,000</td><td><span className="b b-red">+1.6%</span></td><td><span className="b b-gold">Pending CM</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-travel' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Travel bookings and logistics budget monitoring.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.travel === 'overview' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'overview' }))}>Bookings Overview</button>
                  <button className={`tb ${activeTabs.travel === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'budget' }))}>Budget</button>
                  <button className={`tb ${activeTabs.travel === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'pending' }))}>Pending Approval</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Booking ID</th><th>Crew</th><th>Route</th><th>Cost</th><th>Booked By</th><th>Status</th><th>Action</th></tr></thead><tbody>
                    <tr><td>TRV-0234</td><td>Michael Brown</td><td>London→Singapore</td><td>$1,850</td><td>Mark Chen</td><td><span className="b b-green">Confirmed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                    <tr><td>TRV-0237</td><td>Group (4 crew)</td><td>Manila→Fujairah</td><td>$4,200</td><td>Mark Chen</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-manningagent' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-building" /> <strong>Crewing Manager Responsibility:</strong> Manage manning agency partnerships and performance.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.manningagent === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'active' }))}>Active Agencies</button>
                  <button className={`tb ${activeTabs.manningagent === 'perf' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'perf' }))}>Performance</button>
                  <button className={`tb ${activeTabs.manningagent === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'contracts' }))}>Contracts</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Agency</th><th>Country</th><th>Crew Supplied</th><th>Contract End</th><th>Performance</th><th>Status</th></tr></thead><tbody>
                    <tr><td>ABC Manning Corp</td><td>Philippines</td><td>842</td><td>31-Dec-26</td><td><span className="b b-green">A+ (94%)</span></td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td>XYZ Crew Services</td><td>India</td><td>624</td><td>30-Jun-26</td><td><span className="b b-gold">B (82%)</span></td><td><span className="b b-gold">Renewing</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-portagent' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-anchor" /> Port agent directory and assignment controls.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.portagent === 'directory' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'directory' }))}>Directory</button>
                  <button className={`tb ${activeTabs.portagent === 'perf' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'perf' }))}>Performance</button>
                  <button className={`tb ${activeTabs.portagent === 'assignments' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'assignments' }))}>Assignments</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Agent</th><th>Port</th><th>Country</th><th>Crew Changes</th><th>Avg Cost</th><th>Rating</th></tr></thead><tbody>
                    <tr><td>Singapore Maritime Svcs</td><td>Singapore</td><td>Singapore</td><td>42</td><td>$850</td><td><span className="b b-green">A</span></td></tr>
                    <tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>UAE</td><td>28</td><td>$680</td><td><span className="b b-green">A</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-leave' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Leave monitoring and MLC compliance control.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.leave === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'dashboard' }))}>Dashboard</button>
                  <button className={`tb ${activeTabs.leave === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'pending' }))}>Pending Approval</button>
                  <button className={`tb ${activeTabs.leave === 'mlc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'mlc' }))}>MLC Compliance</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Leave Type</th><th>From</th><th>To</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                    <tr><td>Pedro Garcia</td><td>AB</td><td>Annual</td><td>01-May-26</td><td>30-Jun-26</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                    <tr><td>John Smith</td><td>Master</td><td>Annual</td><td>01-Jul-26</td><td>30-Aug-26</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn">Review</button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-medical' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Medical fitness status and repatriation decisions.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.medical === 'overview' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'overview' }))}>Overview</button>
                  <button className={`tb ${activeTabs.medical === 'cases' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'cases' }))}>Active Cases</button>
                  <button className={`tb ${activeTabs.medical === 'repat' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'repat' }))}>Repatriation</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>PEME</th><th>Fitness</th><th>Case</th><th>Status</th></tr></thead><tbody>
                    <tr><td>John Smith</td><td>Master</td><td>01-Jun-25</td><td><span className="b b-green">Fit</span></td><td>-</td><td><span className="b b-green">Valid</span></td></tr>
                    <tr><td>Carlos Rivera</td><td>Bosun</td><td>15-Apr-26</td><td><span className="b b-gold">Under Treatment</span></td><td>MED-0042</td><td><span className="b b-gold">Open</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-provisions' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Provisions and transit accommodation tracking.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.provisions === 'requests' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'requests' }))}>Provision Requests</button>
                  <button className={`tb ${activeTabs.provisions === 'delays' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'delays' }))}>Delays</button>
                  <button className={`tb ${activeTabs.provisions === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'budget' }))}>Budget</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Required By</th><th>Supplier</th><th>Status</th><th>Days Overdue</th></tr></thead><tbody>
                    <tr><td>MV Dragon Bulk</td><td>Fresh Provisions</td><td>28-Apr-26</td><td>Gulf Supplies LLC</td><td><span className="b b-red">Overdue</span></td><td>3</td></tr>
                    <tr><td>MV Pacific Star</td><td>Cabin Stores</td><td>05-May-26</td><td>S&P Marine</td><td><span className="b b-green">On Track</span></td><td>-</td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-complaints' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew grievance handling and escalation path.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.complaints === 'open' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'open' }))}>Open Cases</button>
                  <button className={`tb ${activeTabs.complaints === 'investigation' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'investigation' }))}>Under Investigation</button>
                  <button className={`tb ${activeTabs.complaints === 'resolved' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'resolved' }))}>Resolved</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Category</th><th>Priority</th><th>Status</th></tr></thead><tbody>
                    <tr><td>GRV-0028</td><td>Pedro Garcia</td><td>MV Dragon Bulk</td><td>Working Hours</td><td><span className="b b-gold">Medium</span></td><td><span className="b b-blue">Open</span></td></tr>
                    <tr><td>GRV-0027</td><td>Anonymous</td><td>MV Horizon</td><td>Bullying</td><td><span className="b b-red">High</span></td><td><span className="b b-gold">Investigating</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-discipline' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Disciplinary case approvals and blacklist decisions.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.discipline === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'active' }))}>Active Cases</button>
                  <button className={`tb ${activeTabs.discipline === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'pending' }))}>Pending CM Decision</button>
                  <button className={`tb ${activeTabs.discipline === 'blacklist' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'blacklist' }))}>Blacklist</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Offence</th><th>Severity</th><th>Status</th><th>Action</th></tr></thead><tbody>
                    <tr><td>DIS-0015</td><td>David Wong</td><td>MV Nordic</td><td>D&A Violation</td><td><span className="b b-red">Severe</span></td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                    <tr><td>DIS-0014</td><td>Marco Silva</td><td>MV Atlantic</td><td>Insubordination</td><td><span className="b b-gold">Moderate</span></td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn">Review</button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-recruit' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Recruitment strategy and hiring approvals.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.recruit === 'pipeline' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'pipeline' }))}>Pipeline</button>
                  <button className={`tb ${activeTabs.recruit === 'positions' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'positions' }))}>Open Positions</button>
                  <button className={`tb ${activeTabs.recruit === 'approvals' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'approvals' }))}>Hiring Approvals</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Req ID</th><th>Vessel</th><th>Rank</th><th>Candidates</th><th>Status</th><th>Action</th></tr></thead><tbody>
                    <tr><td>REQ-0042</td><td>MV Horizon</td><td>3/O</td><td>8</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                    <tr><td>REQ-0043</td><td>MV Dragon</td><td>C/E</td><td>3</td><td><span className="b b-red">Critical</span></td><td><button className="tbtn">Review</button></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-appraisal' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Appraisal review and promotion decisions.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.appraisal === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'pending' }))}>Pending Review</button>
                  <button className={`tb ${activeTabs.appraisal === 'completed' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'completed' }))}>Completed</button>
                  <button className={`tb ${activeTabs.appraisal === 'promotions' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'promotions' }))}>Promotions</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Score</th><th>Recommendation</th><th>Status</th></tr></thead><tbody>
                    <tr><td>Carlos Rivera</td><td>2/O</td><td>MV Pacific Star</td><td>8.2/10</td><td><span className="b b-green">Re-employ</span></td><td><span className="b b-blue">Reviewed</span></td></tr>
                    <tr><td>Maria Lopez</td><td>2/E</td><td>Pool</td><td>9.1/10</td><td><span className="b b-green">Promote</span></td><td><span className="b b-gold">Pending CM</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-insurance' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Insurance and P&I claim monitoring.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.insurance === 'policies' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'policies' }))}>Active Policies</button>
                  <button className={`tb ${activeTabs.insurance === 'claims' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'claims' }))}>Claims</button>
                  <button className={`tb ${activeTabs.insurance === 'pi' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'pi' }))}>P&I Cases</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Policy/Claim</th><th>Type</th><th>Provider</th><th>Amount</th><th>Status</th></tr></thead><tbody>
                    <tr><td>INS-2026-001</td><td>Crew P&I</td><td>Gard P&I</td><td>$248K/yr</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td>CLM-0028</td><td>Injury</td><td>Gard P&I</td><td>$2,400</td><td><span className="b b-gold">Processing</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-policy' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-book" /> Policy and SOP governance panel.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.policy === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'active' }))}>Active Policies</button>
                  <button className={`tb ${activeTabs.policy === 'sop' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'sop' }))}>SOP Library</button>
                  <button className={`tb ${activeTabs.policy === 'mlc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'mlc' }))}>MLC Compliance</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Policy ID</th><th>Title</th><th>Version</th><th>Review Due</th><th>Status</th></tr></thead><tbody>
                    <tr><td>POL-001</td><td>Crew Selection & Recruitment</td><td>v3.2</td><td>01-Jan-27</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td>POL-003</td><td>MLC 2006 Compliance Framework</td><td>v2.1</td><td>15-Aug-26</td><td><span className="b b-gold">Review Due</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-comms' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-tower-broadcast" /> Crew communications and directives panel.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.comms === 'notices' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'notices' }))}>Notices</button>
                  <button className={`tb ${activeTabs.comms === 'directives' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'directives' }))}>Directives</button>
                  <button className={`tb ${activeTabs.comms === 'messages' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'messages' }))}>Messages</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Notice ID</th><th>Subject</th><th>Target</th><th>Issued</th><th>Read</th><th>Priority</th></tr></thead><tbody>
                    <tr><td>NTC-0089</td><td>Updated COVID protocols</td><td>All Vessels</td><td>28-Apr-26</td><td>38/48</td><td><span className="b b-gold">Important</span></td></tr>
                    <tr><td>NTC-0088</td><td>New CBA wage rates</td><td>All Crew</td><td>25-Apr-26</td><td>1204/2847</td><td><span className="b b-blue">Normal</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-reports' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-chart-pie" /> Strategic analytics and reporting center.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.reports === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'dashboard' }))}>Dashboard</button>
                  <button className={`tb ${activeTabs.reports === 'standard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'standard' }))}>Standard Reports</button>
                  <button className={`tb ${activeTabs.reports === 'kpi' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'kpi' }))}>KPI</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Report</th><th>Category</th><th>Frequency</th><th>Last Run</th><th>Status</th></tr></thead><tbody>
                    <tr><td>Fleet Manning Status</td><td>Manning</td><td>Weekly</td><td>28-Apr-26</td><td><span className="b b-green">Available</span></td></tr>
                    <tr><td>Certificate Expiry</td><td>Compliance</td><td>Monthly</td><td>01-Apr-26</td><td><span className="b b-green">Available</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-escalation' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Inter-portal escalation queue.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.escalation === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'all' }))}>All</button>
                  <button className={`tb ${activeTabs.escalation === 'incoming' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'incoming' }))}>Incoming</button>
                  <button className={`tb ${activeTabs.escalation === 'outgoing' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'outgoing' }))}>Outgoing</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>ESC ID</th><th>Direction</th><th>Portal</th><th>Subject</th><th>Priority</th><th>Status</th></tr></thead><tbody>
                    <tr><td>ESC-CM→MD-0042</td><td>Up</td><td>MD</td><td>Q3 Training Budget ($68K)</td><td><span className="b b-gold">Medium</span></td><td><span className="b b-gold">Pending</span></td></tr>
                    <tr><td>ESC-DPA→CM-0033</td><td>In</td><td>DPA</td><td>ISM audit crew docs</td><td><span className="b b-red">High</span></td><td><span className="b b-gold">Pending</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-audit' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Full activity and change history log.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.audit === 'activity' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'activity' }))}>Activity Log</button>
                  <button className={`tb ${activeTabs.audit === 'changes' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'changes' }))}>Change History</button>
                  <button className={`tb ${activeTabs.audit === 'login' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'login' }))}>Login History</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Action</th><th>Module</th><th>Details</th></tr></thead><tbody>
                    <tr><td>30-Apr-26 10:42</td><td>Crewing Manager</td><td>CM</td><td>Approved</td><td>Crew Change</td><td>CC-0034 approved</td></tr>
                    <tr><td>30-Apr-26 10:38</td><td>Anna Kim</td><td>CO</td><td>Created</td><td>Crew Pool</td><td>CRW-0042 added</td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {activeScreen === 's-settings' && (
              <>
                <div className="info-bar"><i className="fa-solid fa-sliders" /> System configuration and portal settings.</div>
                <div className="tabs">
                  <button className={`tb ${activeTabs.settings === 'general' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'general' }))}>General</button>
                  <button className={`tb ${activeTabs.settings === 'users' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'users' }))}>User Management</button>
                  <button className={`tb ${activeTabs.settings === 'connections' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'connections' }))}>Portal Connections</button>
                </div>
                <div className="card">
                  <div className="tw"><table><thead><tr><th>Setting</th><th>Current Value</th><th>Scope</th><th>Status</th></tr></thead><tbody>
                    <tr><td>Default Currency</td><td>USD</td><td>Global</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td>Approval Threshold</td><td>$2,000</td><td>Approvals</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td>Certificate Alert Days</td><td>90</td><td>Compliance</td><td><span className="b b-green">Active</span></td></tr>
                  </tbody></table></div>
                </div>
              </>
            )}

            {renderAiScreen({ activeScreen, setOpenModal })}

            {!['s-dash', 's-approvals', 's-staff', 's-gantt', 's-crewmatrix', 's-manning', 's-pool', 's-profile', 's-crewchange', 's-rotation', 's-signon', 's-contract', 's-certdoc', 's-certexpiry', 's-training', 's-psc', 's-flag', 's-wage', 's-travel', 's-manningagent', 's-portagent', 's-leave', 's-medical', 's-provisions', 's-complaints', 's-discipline', 's-recruit', 's-appraisal', 's-insurance', 's-policy', 's-comms', 's-reports', 's-escalation', 's-audit', 's-settings', 's-ai-match', 's-ai-cert', 's-ai-rotation', 's-ai-wage', 's-ai-gap', 's-ai-travel', 's-ai-forecast'].includes(activeScreen) && (
              <div className="card">
                <div className="ch"><h3>{pageTitle}</h3></div>
                <div className="placeholder">This screen is wired with full navigation and will be rendered in the same layout block-by-block next. AI screens are split into a separate file as requested.</div>
              </div>
            )}
          </div>
        </div>

        <div className={`modal-overlay ${openModal === 'm-emergency' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-triangle-exclamation" /> Emergency Crew Change (CM Override)</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="form-row"><div className="fg"><label className="fl">Vessel</label><select className="fi"><option value="">- Select -</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div><div className="fg"><label className="fl">Emergency Type</label><select className="fi"><option value="">- Select -</option><option>Medical Repatriation</option><option>Disciplinary Removal</option><option>Death</option><option>Desertion</option><option>Emergency Relief</option><option>Vessel Emergency</option></select></div></div>
          <div className="form-row"><div className="fg"><label className="fl">Rank Affected</label><select className="fi"><option value="">- Select -</option><option>Master</option><option>C/O</option><option>2/O</option><option>3/O</option><option>C/E</option><option>2/E</option><option>3/E</option><option>4/E</option><option>Bosun</option><option>AB</option><option>OS</option><option>Cook</option></select></div><div className="fg"><label className="fl">Current Crew</label><input type="text" className="fi" placeholder="Name of crew being replaced" /></div></div>
          <div className="fg"><label className="fl">Emergency Description</label><textarea className="fi" rows="3" placeholder="Describe the emergency situation..." /></div>
          <div className="form-row"><div className="fg"><label className="fl">Replacement Needed By</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Port</label><input type="text" className="fi" placeholder="Crew change port" /></div></div>
          <div className="fg"><label className="fl">Use AI to Find Replacement</label><select className="fi"><option value="">- Select -</option><option>Yes - Run AI Matching</option><option>No - Manual Selection</option></select></div>
          <div className="fg"><label className="fl">Budget Override Required</label><select className="fi"><option value="">- Select -</option><option>No - Within Budget</option><option>Yes - Over Budget (needs MD approval)</option></select></div>
          <div className="fg"><label className="fl">Notify Portals</label><select className="fi"><option value="">- Select -</option><option>Fleet Director + DPA</option><option>All Connected Portals</option><option>Fleet Director Only</option></select></div>
          <div className="fg"><label className="fl">Assign To (Junior Staff)</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option></select></div>
          <div className="fg"><label className="fl">Attach Evidence</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
          <div className="fg"><label className="fl">CM Notes</label><textarea className="fi" rows="3" placeholder="Crewing Manager instructions..." /></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>

        <div className={`modal-overlay ${openModal === 'm-approve' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-clipboard-check" /> Approval Decision</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="fg"><label className="fl">Item Reference</label><input type="text" className="fi" placeholder="Auto-filled reference ID" /></div>
          <div className="fg"><label className="fl">Decision</label><select className="fi"><option value="">- Select -</option><option>Approve</option><option>Approve with Conditions</option><option>Reject</option><option>Return for Revision</option><option>Escalate to MD</option></select></div>
          <div className="fg"><label className="fl">Conditions (if any)</label><textarea className="fi" rows="3" placeholder="Specify conditions for approval..." /></div>
          <div className="fg"><label className="fl">Budget Impact Acknowledged</label><select className="fi"><option value="">- Select -</option><option>Yes - Within Budget</option><option>Yes - Over Budget (Approved)</option><option>No - Escalate to MD for Budget Override</option></select></div>
          <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>Submitter Only</option><option>Submitter + Team</option><option>All Connected Portals</option></select></div>
          <div className="fg"><label className="fl">CM Remarks</label><textarea className="fi" rows="3" placeholder="Crewing Manager remarks..." /></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>

        <div className={`modal-overlay ${openModal === 'm-escalateup' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-arrow-up" /> Escalate to Senior Management</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="form-row"><div className="fg"><label className="fl">Escalate To</label><select className="fi"><option value="">- Select -</option><option>MD Director</option><option>Fleet Director</option><option>HR Director</option><option>DPA</option><option>All</option></select></div><div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">- Select -</option><option>Normal</option><option>High</option><option>Urgent</option><option>Critical</option></select></div></div>
          <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">- Select -</option><option>Budget Override</option><option>Policy Decision</option><option>Emergency</option><option>Compliance Issue</option><option>Strategic Decision</option></select></div>
          <div className="fg"><label className="fl">Subject</label><input type="text" className="fi" placeholder="Brief subject" /></div>
          <div className="fg"><label className="fl">Description</label><textarea className="fi" rows="3" placeholder="Detailed description..." /></div>
          <div className="fg"><label className="fl">Budget Impact</label><input type="text" className="fi" placeholder="$ amount if applicable" /></div>
          <div className="fg"><label className="fl">SLA Required</label><select className="fi"><option value="">- Select -</option><option>24 hours</option><option>48 hours</option><option>72 hours</option><option>1 week</option></select></div>
          <div className="fg"><label className="fl">Attach Documents</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>

        <div className={`modal-overlay ${openModal === 'm-intervene' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-hand" /> Crewing Manager Intervention</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="fg"><label className="fl">Intervention Type</label><select className="fi"><option value="">- Select -</option><option>Change Rotation Plan</option><option>Override Assignment</option><option>Emergency Decision</option><option>Budget Override</option><option>Policy Exception</option><option>Reassign Staff</option></select></div>
          <div className="fg"><label className="fl">Affected Vessel/Crew</label><input type="text" className="fi" placeholder="Vessel or crew member affected" /></div>
          <div className="fg"><label className="fl">Current Plan/Status</label><textarea className="fi" rows="3" placeholder="What is the current situation..." /></div>
          <div className="fg"><label className="fl">Intervention Action</label><textarea className="fi" rows="3" placeholder="What action are you taking and why..." /></div>
          <div className="fg"><label className="fl">Assign To</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option><option>Mark Chen (Coordinator)</option></select></div>
          <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>Assigned Staff Only</option><option>All Junior Staff</option><option>Fleet Director</option><option>All</option></select></div>
          <div className="fg"><label className="fl">Follow-up Required</label><select className="fi"><option value="">- Select -</option><option>No</option><option>Yes - 24 hours</option><option>Yes - 48 hours</option><option>Yes - 1 week</option></select></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>

        <div className={`modal-overlay ${openModal === 'm-policy' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-book" /> Create / Edit Policy</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="form-row"><div className="fg"><label className="fl">Policy Title</label><input type="text" className="fi" placeholder="Policy title" /></div><div className="fg"><label className="fl">Policy ID</label><input type="text" className="fi" placeholder="POL-XXX" /></div></div>
          <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">- Select -</option><option>Recruitment</option><option>Operations</option><option>Compliance</option><option>Safety</option><option>Training</option><option>Agencies</option><option>General</option></select></div>
          <div className="form-row"><div className="fg"><label className="fl">Version</label><input type="text" className="fi" placeholder="e.g. v3.2" /></div><div className="fg"><label className="fl">Effective Date</label><input type="date" className="fi" /></div></div>
          <div className="fg"><label className="fl">Review Date</label><input type="date" className="fi" /></div>
          <div className="fg"><label className="fl">Policy Content</label><textarea className="fi" rows="3" placeholder="Policy content / summary..." /></div>
          <div className="fg"><label className="fl">Upload Document</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
          <div className="fg"><label className="fl">Distribution</label><select className="fi"><option value="">- Select -</option><option>All Junior Staff</option><option>Crewing Superintendents Only</option><option>All Staff + Vessels</option><option>All Staff + Connected Portals</option></select></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>

        <div className={`modal-overlay ${openModal === 'm-notice' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-tower-broadcast" /> Issue Notice / Directive</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="form-row"><div className="fg"><label className="fl">Subject</label><input type="text" className="fi" placeholder="Notice subject" /></div><div className="fg"><label className="fl">Type</label><select className="fi"><option value="">- Select -</option><option>Notice</option><option>Circular</option><option>Directive</option><option>Policy Update</option><option>Alert</option></select></div></div>
          <div className="fg"><label className="fl">Target</label><select className="fi"><option value="">- Select -</option><option>All Vessels</option><option>All Junior Staff</option><option>Specific Vessel</option><option>Manning Agencies</option><option>All</option></select></div>
          <div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">- Select -</option><option>Normal</option><option>Important</option><option>Urgent</option><option>Critical</option></select></div>
          <div className="fg"><label className="fl">Message</label><textarea className="fi" rows="3" placeholder="Write your notice..." /></div>
          <div className="fg"><label className="fl">Attachments</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>

        <div className={`modal-overlay ${openModal === 'm-staffdetail' ? 'open' : ''}`}><div className="modal"><div className="mh"><h2><i className="fa-solid fa-users-gear" /> Staff Activity Detail</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
          <div className="fg"><label className="fl">Staff Member</label><input type="text" className="fi" placeholder="Auto-populated" /></div>
          <div className="fg"><label className="fl">Filter Period</label><select className="fi"><option value="">- Select -</option><option>Today</option><option>Last 7 Days</option><option>Last 30 Days</option><option>Custom</option></select></div>
          <div className="fg"><label className="fl">Reassign Task</label><select className="fi"><option value="">- Select -</option><option>No</option><option>Yes - Reassign to Another Staff Member</option></select></div>
          <div className="fg"><label className="fl">Reassign To</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee</option><option>Anna Kim</option><option>James Park</option><option>Mark Chen</option><option>Tom Wilson</option><option>Rita Lopez</option></select></div>
          <div className="fg"><label className="fl">CM Instructions</label><textarea className="fi" rows="3" placeholder="Instructions for staff member..." /></div>
        </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
      </div>
    </div>
  );
};

export default CrewingManagerPortalDashboard;
