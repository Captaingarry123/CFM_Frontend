/* eslint-disable max-len */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './CrewingManagerPortal.css';

const CM_PORTAL_TITLES = {
  "s-dash": "Dashboard",
  "s-approvals": "Approval Queue",
  "s-staff": "Staff Activity Monitor",
  "s-gantt": "Gantt Planner",
  "s-crewmatrix": "Crew Matrix & Budget",
  "s-manning": "Vessel Manning Status",
  "s-manning-detail": "Vessel Manning Detail",
  "s-pool": "Crew Pool (View)",
  "s-profile": "Crew Profile (View)",
  "s-crewchange": "Crew Change Management",
  "s-rotation": "Rotation Overview",
  "s-signon": "Sign-On / Sign-Off",
  "s-contract": "Contracts (Review)",
  "s-certdoc": "Certificates & Documents",
  "s-certexpiry": "Certificate Expiry Tracker",
  "s-training": "Training & Competency",
  "s-psc": "PSC (Crew Related)",
  "s-flag": "Flag State Compliance",
  "s-wage": "Wage & Payroll",
  "s-travel": "Travel & Logistics",
  "s-manningagent": "Manning Agencies",
  "s-portagent": "Port Agents",
  "s-leave": "Leave & Vacation",
  "s-medical": "Medical & Fitness",
  "s-provisions": "Provisions & Accommodation",
  "s-complaints": "Complaints & Grievances",
  "s-discipline": "Disciplinary Actions",
  "s-recruit": "Recruitment Oversight",
  "s-appraisal": "Crew Appraisals",
  "s-insurance": "Insurance & P&I",
  "s-policy": "Policy & SOP",
  "s-comms": "Crew Communication",
  "s-reports": "Reports & Analytics",
  "s-ai-match": "AI Crew Matching",
  "s-ai-cert": "AI Cert Expiry Predictor",
  "s-ai-rotation": "AI Rotation Optimizer",
  "s-ai-wage": "AI Wage Benchmarking",
  "s-ai-gap": "AI Competency Gap Analysis",
  "s-ai-travel": "AI Travel Cost Optimizer",
  "s-ai-forecast": "AI Manning Forecast",
  "s-escalation": "Inter-Portal Escalations",
  "s-audit": "Audit Trail & Logs",
  "s-settings": "Settings & Configuration"
};

const CM_PORTAL_ICONS = {
  "s-dash": "gauge-high",
  "s-approvals": "clipboard-check",
  "s-staff": "users-gear",
  "s-gantt": "bars-staggered",
  "s-crewmatrix": "table-cells",
  "s-manning": "ship",
  "s-manning-detail": "users-rectangle",
  "s-pool": "database",
  "s-profile": "id-card",
  "s-crewchange": "right-left",
  "s-rotation": "rotate",
  "s-signon": "arrow-right-to-bracket",
  "s-contract": "file-signature",
  "s-certdoc": "certificate",
  "s-certexpiry": "clock-rotate-left",
  "s-training": "graduation-cap",
  "s-psc": "passport",
  "s-flag": "flag",
  "s-wage": "money-bill-wave",
  "s-travel": "plane",
  "s-manningagent": "building",
  "s-portagent": "anchor",
  "s-leave": "calendar-check",
  "s-medical": "heart-pulse",
  "s-provisions": "utensils",
  "s-complaints": "comment-dots",
  "s-discipline": "gavel",
  "s-recruit": "user-plus",
  "s-appraisal": "star-half-stroke",
  "s-insurance": "shield-heart",
  "s-policy": "book",
  "s-comms": "tower-broadcast",
  "s-reports": "chart-pie",
  "s-ai-match": "brain",
  "s-ai-cert": "wand-magic-sparkles",
  "s-ai-rotation": "rotate",
  "s-ai-wage": "scale-balanced",
  "s-ai-gap": "puzzle-piece",
  "s-ai-travel": "route",
  "s-ai-forecast": "chart-line",
  "s-escalation": "arrows-up-down",
  "s-audit": "list-check",
  "s-settings": "sliders"
};


function CrewingManagerPortalBody({
  activeScreen,
  setActiveScreen,
  modalId,
  openModal,
  closeModal,
  switchTab,
}) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleSidebarLogout = useCallback(() => {
    logout();
    navigate('/login');
  }, [logout, navigate]);

  return (
    <>
      {/* ==================== SIDEBAR ==================== */}
      <div id="sb">
      <div className="sb-logo">
      <div className="li li-logo">
        <img src="/Crewdex.png?v=1" alt="Crewdex" />
      </div>
      <div className="lt">Crew<span>Dex</span><small>Crewing Manager — Strategic Lead</small></div>
      </div>
      
      <div className="sbl">Strategic Overview</div>
      <div className={`ni${activeScreen === 's-dash' ? ' active' : ''}`} onClick={() => setActiveScreen('s-dash')}><i className="fa-solid fa-gauge-high"></i> Dashboard <span className="nb bl">Live</span></div>
      <div className={`ni${activeScreen === 's-approvals' ? ' active' : ''}`} onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-clipboard-check"></i> Approval Queue <span className="nb">14</span></div>
      <div className={`ni${activeScreen === 's-staff' ? ' active' : ''}`} onClick={() => setActiveScreen('s-staff')}><i className="fa-solid fa-users-gear"></i> Staff Activity Monitor</div>
      
      <div className="sbl">Fleet &amp; Manning</div>
      <div className={`ni${activeScreen === 's-gantt' ? ' active' : ''}`} onClick={() => setActiveScreen('s-gantt')}><i className="fa-solid fa-bars-staggered"></i> Gantt Planner</div>
      <div className={`ni${activeScreen === 's-crewmatrix' ? ' active' : ''}`} onClick={() => setActiveScreen('s-crewmatrix')}><i className="fa-solid fa-table-cells"></i> Crew Matrix &amp; Budget</div>
      <div className={`ni${activeScreen === 's-manning' ? ' active' : ''}`} onClick={() => setActiveScreen('s-manning')}><i className="fa-solid fa-ship"></i> Vessel Manning Status</div>
      <div className={`ni${activeScreen === 's-manning-detail' ? ' active' : ''}`} onClick={() => setActiveScreen('s-manning-detail')}><i className="fa-solid fa-users-rectangle"></i> Vessel Manning Detail</div>
      <div className={`ni${activeScreen === 's-pool' ? ' active' : ''}`} onClick={() => setActiveScreen('s-pool')}><i className="fa-solid fa-database"></i> Crew Pool (View)</div>
      <div className={`ni${activeScreen === 's-profile' ? ' active' : ''}`} onClick={() => setActiveScreen('s-profile')}><i className="fa-solid fa-id-card"></i> Crew Profile (View)</div>
      
      <div className="sbl">Operations Oversight</div>
      <div className={`ni${activeScreen === 's-crewchange' ? ' active' : ''}`} onClick={() => setActiveScreen('s-crewchange')}><i className="fa-solid fa-right-left"></i> Crew Changes <span className="nb">12</span></div>
      <div className={`ni${activeScreen === 's-rotation' ? ' active' : ''}`} onClick={() => setActiveScreen('s-rotation')}><i className="fa-solid fa-rotate"></i> Rotation Overview</div>
      <div className={`ni${activeScreen === 's-signon' ? ' active' : ''}`} onClick={() => setActiveScreen('s-signon')}><i className="fa-solid fa-arrow-right-to-bracket"></i> Sign-On / Sign-Off</div>
      <div className={`ni${activeScreen === 's-contract' ? ' active' : ''}`} onClick={() => setActiveScreen('s-contract')}><i className="fa-solid fa-file-signature"></i> Contracts (Review)</div>
      
      <div className="sbl">Documents &amp; Compliance</div>
      <div className={`ni${activeScreen === 's-certdoc' ? ' active' : ''}`} onClick={() => setActiveScreen('s-certdoc')}><i className="fa-solid fa-certificate"></i> Certificates &amp; Docs</div>
      <div className={`ni${activeScreen === 's-certexpiry' ? ' active' : ''}`} onClick={() => setActiveScreen('s-certexpiry')}><i className="fa-solid fa-clock-rotate-left"></i> Certificate Expiry <span className="nb w">28</span></div>
      <div className={`ni${activeScreen === 's-training' ? ' active' : ''}`} onClick={() => setActiveScreen('s-training')}><i className="fa-solid fa-graduation-cap"></i> Training &amp; Competency</div>
      <div className={`ni${activeScreen === 's-psc' ? ' active' : ''}`} onClick={() => setActiveScreen('s-psc')}><i className="fa-solid fa-passport"></i> PSC (Crew Related)</div>
      <div className={`ni${activeScreen === 's-flag' ? ' active' : ''}`} onClick={() => setActiveScreen('s-flag')}><i className="fa-solid fa-flag"></i> Flag State Compliance</div>
      
      <div className="sbl">Budget &amp; Finance</div>
      <div className={`ni${activeScreen === 's-wage' ? ' active' : ''}`} onClick={() => setActiveScreen('s-wage')}><i className="fa-solid fa-money-bill-wave"></i> Wage &amp; Payroll</div>
      <div className={`ni${activeScreen === 's-travel' ? ' active' : ''}`} onClick={() => setActiveScreen('s-travel')}><i className="fa-solid fa-plane"></i> Travel &amp; Logistics</div>
      
      <div className="sbl">Agencies &amp; Agents</div>
      <div className={`ni${activeScreen === 's-manningagent' ? ' active' : ''}`} onClick={() => setActiveScreen('s-manningagent')}><i className="fa-solid fa-building"></i> Manning Agencies</div>
      <div className={`ni${activeScreen === 's-portagent' ? ' active' : ''}`} onClick={() => setActiveScreen('s-portagent')}><i className="fa-solid fa-anchor"></i> Port Agents</div>
      
      <div className="sbl">HR &amp; Welfare</div>
      <div className={`ni${activeScreen === 's-leave' ? ' active' : ''}`} onClick={() => setActiveScreen('s-leave')}><i className="fa-solid fa-calendar-check"></i> Leave &amp; Vacation</div>
      <div className={`ni${activeScreen === 's-medical' ? ' active' : ''}`} onClick={() => setActiveScreen('s-medical')}><i className="fa-solid fa-heart-pulse"></i> Medical &amp; Fitness</div>
      <div className={`ni${activeScreen === 's-provisions' ? ' active' : ''}`} onClick={() => setActiveScreen('s-provisions')}><i className="fa-solid fa-utensils"></i> Provisions &amp; Accommodation</div>
      <div className={`ni${activeScreen === 's-complaints' ? ' active' : ''}`} onClick={() => setActiveScreen('s-complaints')}><i className="fa-solid fa-comment-dots"></i> Complaints &amp; Grievances</div>
      <div className={`ni${activeScreen === 's-discipline' ? ' active' : ''}`} onClick={() => setActiveScreen('s-discipline')}><i className="fa-solid fa-gavel"></i> Disciplinary Actions</div>
      <div className={`ni${activeScreen === 's-recruit' ? ' active' : ''}`} onClick={() => setActiveScreen('s-recruit')}><i className="fa-solid fa-user-plus"></i> Recruitment Oversight</div>
      <div className={`ni${activeScreen === 's-appraisal' ? ' active' : ''}`} onClick={() => setActiveScreen('s-appraisal')}><i className="fa-solid fa-star-half-stroke"></i> Crew Appraisals</div>
      <div className={`ni${activeScreen === 's-insurance' ? ' active' : ''}`} onClick={() => setActiveScreen('s-insurance')}><i className="fa-solid fa-shield-heart"></i> Insurance &amp; P&amp;I</div>
      
      <div className="sbl">Policy &amp; Strategy</div>
      <div className={`ni${activeScreen === 's-policy' ? ' active' : ''}`} onClick={() => setActiveScreen('s-policy')}><i className="fa-solid fa-book"></i> Policy &amp; SOP</div>
      <div className={`ni${activeScreen === 's-comms' ? ' active' : ''}`} onClick={() => setActiveScreen('s-comms')}><i className="fa-solid fa-tower-broadcast"></i> Crew Communication</div>
      <div className={`ni${activeScreen === 's-reports' ? ' active' : ''}`} onClick={() => setActiveScreen('s-reports')}><i className="fa-solid fa-chart-pie"></i> Reports &amp; Analytics</div>
      
      <div className="sbl"><i className="fa-solid fa-robot" style={{
          marginRight: "4px"
        }}></i> AI Features</div>
      <div className={`ni${activeScreen === 's-ai-match' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-match')}><i className="fa-solid fa-brain"></i> AI Crew Matching</div>
      <div className={`ni${activeScreen === 's-ai-cert' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-cert')}><i className="fa-solid fa-wand-magic-sparkles"></i> AI Cert Expiry Predictor</div>
      <div className={`ni${activeScreen === 's-ai-rotation' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-rotation')}><i className="fa-solid fa-rotate"></i> AI Rotation Optimizer</div>
      <div className={`ni${activeScreen === 's-ai-wage' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-wage')}><i className="fa-solid fa-scale-balanced"></i> AI Wage Benchmarking</div>
      <div className={`ni${activeScreen === 's-ai-gap' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-gap')}><i className="fa-solid fa-puzzle-piece"></i> AI Competency Gap</div>
      <div className={`ni${activeScreen === 's-ai-travel' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-travel')}><i className="fa-solid fa-route"></i> AI Travel Cost Optimizer</div>
      <div className={`ni${activeScreen === 's-ai-forecast' ? ' active' : ''}`} onClick={() => setActiveScreen('s-ai-forecast')}><i className="fa-solid fa-chart-line"></i> AI Manning Forecast</div>
      
      <div className="sbl">System</div>
      <div className={`ni${activeScreen === 's-escalation' ? ' active' : ''}`} onClick={() => setActiveScreen('s-escalation')}><i className="fa-solid fa-arrows-up-down"></i> Inter-Portal Escalations <span className="nb">5</span></div>
      <div className={`ni${activeScreen === 's-audit' ? ' active' : ''}`} onClick={() => setActiveScreen('s-audit')}><i className="fa-solid fa-list-check"></i> Audit Trail &amp; Logs</div>
      <div className={`ni${activeScreen === 's-settings' ? ' active' : ''}`} onClick={() => setActiveScreen('s-settings')}><i className="fa-solid fa-sliders"></i> Settings &amp; Config</div>
      
      <div className="user-block">
      <div className="user-ava">CM</div>
      <div className="user-info"><div className="un">Crewing Manager</div><div className="ur">Strategic Lead</div></div>
      <button type="button" className="user-logout-btn" onClick={handleSidebarLogout} title="Logout" aria-label="Logout">
        <i className="fa-solid fa-right-from-bracket" aria-hidden />
      </button>
      </div>
      </div>
      
      <div id="main">
      <div id="topbar">
      <div id="pg-title">
              <i className={`fa-solid fa-${CM_PORTAL_ICONS[activeScreen] || 'gauge-high'} ic`} />
              {CM_PORTAL_TITLES[activeScreen] || 'Dashboard'}
            </div>
      <button className="tbtn"><i className="fa-solid fa-bell"></i> Notifications <span className="nb">8</span></button>
      <button className="tbtn brand"><i className="fa-solid fa-robot"></i> AI Assistant</button>
      <button className="tbtn" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-clipboard-check"></i> Approvals <span className="nb">14</span></button>
      <button className="tbtn emergency" onClick={() => openModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation"></i> Emergency</button>
      </div>
      <div id="content">
      
      <div className={`screen${activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash" style={{ display: activeScreen === 's-dash' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-crown"></i> <strong>Crewing Manager — Strategic Lead.</strong> Manage department budgets, crew matrices, manning agency relationships, and approve/escalate operational decisions. Monitor all junior staff activities.</div>
      <div style={{
          display: "flex",
          gap: "6px",
          flexWrap: "wrap",
          marginBottom: "12px"
        }}>
        <span className="b b-gold"><i className="fa-solid fa-crown"></i> MD Director</span>
        <span className="b b-blue"><i className="fa-solid fa-ship"></i> Fleet Director</span>
        <span className="b b-green"><i className="fa-solid fa-users"></i> HR Director</span>
        <span className="b b-orange"><i className="fa-solid fa-shield-halved"></i> DPA</span>
        <span className="b b-red"><i className="fa-solid fa-fire-extinguisher"></i> Safety</span>
        <span className="b b-purple"><i className="fa-solid fa-clipboard-check"></i> QHSE</span>
        <span className="b b-teal"><i className="fa-solid fa-gear"></i> Technical</span>
        <span className="b b-gray"><i className="fa-solid fa-anchor"></i> Vessels</span>
      </div><div style={{
          display: "flex",
          gap: "6px",
          flexWrap: "wrap",
          marginTop: "8px"
        }}>
        <span className="b b-brand"><i className="fa-solid fa-arrow-down"></i> Crewing Superintendent</span>
        <span className="b b-brand"><i className="fa-solid fa-arrow-down"></i> Sr Crewing Officer</span>
        <span className="b b-brand"><i className="fa-solid fa-arrow-down"></i> Crewing Officer</span>
        <span className="b b-brand"><i className="fa-solid fa-arrow-down"></i> Crewing Coordinator</span>
        <span className="b b-brand"><i className="fa-solid fa-arrow-down"></i> Document Controller</span>
      </div>
      
      <div className="row" style={{
          marginTop: "14px"
        }}>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-users"></i></div><div className="sl">Total Crew Pool</div><div className="sv">2,847</div><div className="ss">+42 this month</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-ship"></i></div><div className="sl">Active Vessels</div><div className="sv">48</div><div className="ss">Manning: 96.2%</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Pending Approvals</div><div className="sv">14</div><div className="ss">3 urgent</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-money-bill-wave"></i></div><div className="sl">Monthly Budget</div><div className="sv">$1.8M</div><div className="ss">87% utilized</div></div></div>
      </div>
      <div className="row">
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-right-left"></i></div><div className="sl">Pending Crew Changes</div><div className="sv">34</div><div className="ss">12 need approval</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#0fc4b5,#00897b)",
          color: "#fff"
        }}><i className="fa-solid fa-building"></i></div><div className="sl">Manning Agencies</div><div className="sv">12</div><div className="ss">3 contracts expiring</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#8e44ad,#6c3483)",
          color: "#fff"
        }}><i className="fa-solid fa-certificate"></i></div><div className="sl">Certs Expiring (90d)</div><div className="sv">67</div><div className="ss">28 critical</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,var(--brand),var(--brand-dark))",
          color: "#fff"
        }}><i className="fa-solid fa-users-gear"></i></div><div className="sl">Junior Staff Online</div><div className="sv">8/12</div><div className="ss">Active now</div></div></div>
      </div>
      
      <div className="row">
      <div className="c2">
      <div className="card"><div className="ch"><h3>Approval Queue (Top Priority)</h3><div className="ca"><button className="tbtn pri" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-arrow-right"></i> View All (14)</button></div></div>
      <div className="approval-queue-item"><div className="aq-icon" style={{
          background: "rgba(232,69,69,.15)",
          color: "#e84545"
        }}><i className="fa-solid fa-right-left"></i></div><div className="aq-content"><div className="aq-title">Emergency Crew Change — MV Horizon Trader (Master repatriation)</div><div className="aq-sub">Submitted by Crewing Supt. Sarah Lee · 30 min ago</div></div><div className="aq-actions"><button className="tbtn green"><i className="fa-solid fa-check"></i></button><button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></div></div>
      <div className="approval-queue-item"><div className="aq-icon" style={{
          background: "rgba(244,185,66,.15)",
          color: "#f4b942"
        }}><i className="fa-solid fa-money-bill-wave"></i></div><div className="aq-content"><div className="aq-title">Training Budget Override — ECDIS courses for 8 officers ($24K)</div><div className="aq-sub">Submitted by Crewing Officer Anna Kim · 2 hours ago</div></div><div className="aq-actions"><button className="tbtn green"><i className="fa-solid fa-check"></i></button><button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></div></div>
      <div className="approval-queue-item"><div className="aq-icon" style={{
          background: "rgba(48,63,159,.15)",
          color: "var(--brand-light)"
        }}><i className="fa-solid fa-file-signature"></i></div><div className="aq-content"><div className="aq-title">Contract Extension — 3 officers on MV Nordic Wave (+2 months each)</div><div className="aq-sub">Submitted by Crewing Supt. Sarah Lee · 5 hours ago</div></div><div className="aq-actions"><button className="tbtn green"><i className="fa-solid fa-check"></i></button><button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></div></div>
      </div>
      </div>
      <div className="c2">
      <div className="card"><div className="ch"><h3>AI Insights & Recommendations</h3><div className="ca"><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#a855f7"
        }}></div><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-brain"></i> AI: 5 optimal Master candidates for MV Horizon Trader</div><div className="tc-sub">Matching score 94% — ready for your review</div><div className="tc-time">2 min ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#e84545"
        }}></div><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-triangle-exclamation"></i> AI: 12 STCW certs at risk before renewal</div><div className="tc-sub">Budget impact: $18K if external courses needed</div><div className="tc-time">15 min ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#2ecc71"
        }}></div><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-route"></i> AI: Alternative routing saves $4,200 on 3 travel bookings</div><div className="tc-sub">Fujairah crew change — approve savings?</div><div className="tc-time">1 hour ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#f39c12"
        }}></div><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-utensils"></i> Provision delay alert: MV Dragon Bulk (3 days overdue)</div><div className="tc-sub">Escalation recommended to Fleet Director</div><div className="tc-time">2 hours ago</div></div></div>
      </div>
      </div>
      </div>
      
      <div className="row">
      <div className="c3">
      <div className="card"><div className="ch"><h3>Junior Staff Activity</h3><div className="ca"><button className="tbtn" onClick={() => setActiveScreen('s-staff')}><i className="fa-solid fa-arrow-right"></i> Full View</button></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#2ecc71"
        }}></div><div className="timeline-content"><div className="tc-title">Sarah Lee (Crewing Supt) processed 3 crew changes</div><div className="tc-time">Last active: 10 min ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#1a8fe3"
        }}></div><div className="timeline-content"><div className="tc-title">Anna Kim (Crewing Officer) added 2 new crew profiles</div><div className="tc-time">Last active: 25 min ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#f39c12"
        }}></div><div className="timeline-content"><div className="tc-title">Mark Chen (Crew Coordinator) booked 4 travel itineraries</div><div className="tc-time">Last active: 45 min ago</div></div></div>
      </div>
      </div>
      <div className="c3">
      <div className="card"><div className="ch"><h3>Inter-Portal Notifications</h3><div className="ca"></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#f4b942"
        }}></div><div className="timeline-content"><div className="tc-title"><span className="b b-gold">MD</span> Budget approval needed for Q3 training</div><div className="tc-sub">ESC-CM→MD-0042 — $68K</div><div className="tc-time">30 min ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#2E7D32"
        }}></div><div className="timeline-content"><div className="tc-title"><span className="b b-green">HR</span> New CBA wage rates approved</div><div className="tc-sub">Effective 01-Jun-2026</div><div className="tc-time">1 hour ago</div></div></div>
      <div className="timeline-item"><div className="timeline-dot" style={{
          background: "#E65100"
        }}></div><div className="timeline-content"><div className="tc-title"><span className="b b-orange">DPA</span> ISM audit crew docs needed</div><div className="tc-sub">MV Atlantic Glory — 15-May-2026</div><div className="tc-time">3 hours ago</div></div></div>
      </div>
      </div>
      <div className="c3">
      <div className="card"><div className="ch"><h3>Budget Overview</h3><div className="ca"><button className="tbtn" onClick={() => setActiveScreen('s-crewmatrix')}><i className="fa-solid fa-arrow-right"></i> Detail</button></div></div>
      <div style={{
          marginBottom: "10px"
        }}><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>Crew Wages (87%)</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "87%",
          background: "var(--brand-light)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--brand-light)"
        }}>$1.24M / $1.42M</span></div>
      <div style={{
          marginBottom: "10px"
        }}><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>Travel & Logistics (72%)</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "72%",
          background: "var(--success)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--success)"
        }}>$42.5K / $59K</span></div>
      <div style={{
          marginBottom: "10px"
        }}><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>Training Budget (45%)</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "45%",
          background: "var(--warn)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--warn)"
        }}>$68K / $150K</span></div>
      <div><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>Manning Agency Fees (91%)</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "91%",
          background: "var(--danger)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--danger)"
        }}>$182K / $200K — review needed</span></div>
      </div>
      </div>
      </div>
      
      <div className="row"><div className="col">
      <div className="card"><div className="ch"><h3>Hierarchy & Portal Connections</h3><div className="ca"></div></div>
      <div className="conn-grid">
      <div className="conn-card" style={{
          borderColor: "rgba(244,185,66,.3)"
        }}><i className="fa-solid fa-crown" style={{
          color: "#f4b942"
        }}></i><div className="cc-name">MD Director</div><div className="cc-role">Budget Approvals · Strategy</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(26,143,227,.3)"
        }}><i className="fa-solid fa-ship" style={{
          color: "#1a8fe3"
        }}></i><div className="cc-name">Fleet Director</div><div className="cc-role">Fleet Manning · Vessel Ops</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(46,125,50,.3)"
        }}><i className="fa-solid fa-users" style={{
          color: "#2E7D32"
        }}></i><div className="cc-name">HR Director</div><div className="cc-role">HR Policies · Contracts · CBA</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(230,81,0,.3)"
        }}><i className="fa-solid fa-shield-halved" style={{
          color: "#E65100"
        }}></i><div className="cc-name">DPA</div><div className="cc-role">ISM · Crew Compliance</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(211,47,47,.3)"
        }}><i className="fa-solid fa-fire-extinguisher" style={{
          color: "#D32F2F"
        }}></i><div className="cc-name">Safety</div><div className="cc-role">Safety Training · Drills</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(123,31,162,.3)"
        }}><i className="fa-solid fa-clipboard-check" style={{
          color: "#7B1FA2"
        }}></i><div className="cc-name">QHSE</div><div className="cc-role">Quality Audits · Standards</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(0,131,143,.3)"
        }}><i className="fa-solid fa-gear" style={{
          color: "#00838F"
        }}></i><div className="cc-name">Technical</div><div className="cc-role">Tech Manning · Quals</div></div>
      <div className="conn-card" style={{
          borderColor: "rgba(48,63,159,.3)"
        }}><i className="fa-solid fa-anchor" style={{
          color: "var(--brand-light)"
        }}></i><div className="cc-name">Vessels</div><div className="cc-role">Onboard Crew · Reports</div></div>
      </div>
      <div className="info-bar" style={{
          background: "var(--brand-glow)",
          borderColor: "rgba(48,63,159,.3)"
        }}><i className="fa-solid fa-sitemap"></i> <strong>Direct Reports:</strong> Crewing Superintendent → Sr Crewing Officer → Crewing Officer → Crewing Coordinator → Document Controller &nbsp;|&nbsp; <strong>External:</strong> Manning Agencies · Port Agents</div>
      </div>
      </div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-approvals' ? ' active' : ''}`} id="s-approvals" style={{ display: activeScreen === 's-approvals' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Items requiring Crewing Manager approval — crew changes, budget overrides, contract extensions, emergency actions, escalations from junior staff.</div>
      <div className="tabs" id="appr-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-0')}>All Pending</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-1')}>Crew Changes</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-2')}>Budget/Finance</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-3')}>Contracts</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-4')}>Training</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-5')}>Escalations</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appr-tabsp', 'appr-tabsp-6')}>Resolved</button></div>
      <div className="tp" id="appr-tabsp-0" data-group="appr-tabsp" style={{
          display: "block"
        }}>
      <div className="row">
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Urgent</div><div className="sv">3</div><div className="ss">Immediate action</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clock"></i></div><div className="sl">Pending</div><div className="sv">14</div><div className="ss">Awaiting review</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Approved (MTD)</div><div className="sv">42</div><div className="ss">This month</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-xmark-circle"></i></div><div className="sl">Rejected (MTD)</div><div className="sv">3</div><div className="ss">With reasons</div></div></div>
      </div>
      <div className="card"><div className="ch"><h3>Pending Approvals</h3><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter"></i> Filter</button></div></div>
      <div className="tw"><table><thead><tr><th>#</th><th>Type</th><th>Subject</th><th>Submitted By</th><th>Role</th><th>Date</th><th>Priority</th><th>Budget Impact</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>APR-001</td><td><span className="b b-red">Emergency CC</span></td><td>Master repatriation — MV Horizon Trader</td><td>Sarah Lee</td><td>Crewing Supt</td><td>30-Apr-26</td><td><span className="b b-red">Urgent</span></td><td>$8,200</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-002</td><td><span className="b b-gold">Budget</span></td><td>ECDIS training for 8 officers ($24K)</td><td>Anna Kim</td><td>Crewing Officer</td><td>30-Apr-26</td><td><span className="b b-gold">High</span></td><td>$24,000</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-003</td><td><span className="b b-blue">Contract</span></td><td>3 officer contract extensions — MV Nordic Wave</td><td>Sarah Lee</td><td>Crewing Supt</td><td>29-Apr-26</td><td><span className="b b-blue">Normal</span></td><td>$36,600</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-004</td><td><span className="b b-teal">Crew Change</span></td><td>Routine C/E relief — MV Dragon Bulk</td><td>Anna Kim</td><td>Crewing Officer</td><td>28-Apr-26</td><td><span className="b b-blue">Normal</span></td><td>$4,800</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button> <button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></td></tr><tr><td>APR-005</td><td><span className="b b-purple">Escalation</span></td><td>Provision delay — MV Dragon Bulk (3 days overdue)</td><td>Mark Chen</td><td>Crew Coordinator</td><td>28-Apr-26</td><td><span className="b b-red">Urgent</span></td><td>—</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn orange" onClick={() => openModal('m-escalateup')}><i className="fa-solid fa-arrow-up"></i> Escalate</button> <button className="tbtn green"><i className="fa-solid fa-check"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="appr-tabsp-1" data-group="appr-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Crew Change Approvals</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>CC ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Port</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Off</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>On</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Date</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Submitted</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CC-0033</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fujairah</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hans Mueller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Sung-Ho</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>08-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$4,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CC-0035</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Durban</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Jong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$3,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CC-0036</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hamburg</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Oleg Petrov</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TBD</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,900</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr></table></div></div>
      <div className="tp" id="appr-tabsp-2" data-group="appr-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Budget & Finance Approvals</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Req ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Category</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Amount</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Requestor</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Justification</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Date</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>BUD-041</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Training Q3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$24,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ECDIS upgrade 8 officers</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>02-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>BUD-042</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Travel Overspend</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Emergency repatriation Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Urgent</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>BUD-043</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manning Agency</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$15,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>New agency onboarding fee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>28-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr></table></div></div>
      <div className="tp" id="appr-tabsp-3" data-group="appr-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Contract Approvals</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Contract</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Duration</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Wage</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Submitted</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CON-0901</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Sung-Ho</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$5,800/m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>New Hire</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CON-0902</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Michael Brown</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$13,000/m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Extension</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CON-0903</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pedro Garcia</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,200/m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Renewal</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr></table></div></div>
      <div className="tp" id="appr-tabsp-4" data-group="appr-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Training Approvals</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Req ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Course</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew Count</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Provider</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Requested By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Start</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TRN-081</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ECDIS Generic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MSTC Manila</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$24,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TRN-082</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>BRM/BTM Refresher</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Warsash Maritime</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$18,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Jul-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TRN-083</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>IGF Code</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DNV GL Academy</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$9,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr></table></div></div>
      <div className="tp" id="appr-tabsp-5" data-group="appr-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Escalation Approvals</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>ESC ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>From</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Subject</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Priority</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Open</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>SLA</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-DPA→CM-0033</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DPA</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ISM audit crew doc gaps</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Critical</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Breach Risk</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Urgent</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Decide</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-SUPT→CM-0018</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manning shortage MV Horizon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>High</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Warning</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-HR→CM-0012</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>HR Director</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CBA wage dispute Philippine crew</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Within</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr></table></div></div>
      <div className="tp" id="appr-tabsp-6" data-group="appr-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Resolved Items</h3><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Filtered view of resolved items.</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-staff' ? ' active' : ''}`} id="s-staff" style={{ display: activeScreen === 's-staff' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Monitor all junior staff activities in real-time. View what Crewing Superintendents, Officers, Coordinators, and Document Controllers are doing. Intervene or reassign as needed.</div>
      <div className="row">
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,var(--brand),var(--brand-dark))",
          color: "#fff"
        }}><i className="fa-solid fa-users-gear"></i></div><div className="sl">Staff Online</div><div className="sv">8/12</div><div className="ss">Active now</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-list-check"></i></div><div className="sl">Tasks Completed (Today)</div><div className="sv">34</div><div className="ss">By all staff</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clock"></i></div><div className="sl">Tasks Pending</div><div className="sv">18</div><div className="ss">Across team</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-triangle-exclamation"></i></div><div className="sl">Overdue Items</div><div className="sv">3</div><div className="ss">Needs attention</div></div></div>
      </div>
      <div className="tabs" id="staff-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'staff-tabsp', 'staff-tabsp-0')}>All Staff</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'staff-tabsp', 'staff-tabsp-1')}>By Role</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'staff-tabsp', 'staff-tabsp-2')}>Activity Log</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'staff-tabsp', 'staff-tabsp-3')}>Workload</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'staff-tabsp', 'staff-tabsp-4')}>Performance</button></div>
      <div className="tp" id="staff-tabsp-0" data-group="staff-tabsp" style={{
          display: "block"
        }}>
      <div className="row">
      <div className="c3"><div className="staff-card"><div className="staff-ava" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)"
        }}>SL</div><div style={{
          fontSize: "13px",
          fontWeight: "700",
          color: "#fff"
        }}>Sarah Lee</div><div style={{
          fontSize: "10px",
          color: "var(--text2)"
        }}>Crewing Superintendent</div><div style={{
          marginTop: "8px"
        }}><span className="b b-green">Online</span></div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          marginTop: "6px"
        }}>Tasks today: 8 · Pending: 3</div><div style={{
          marginTop: "8px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }} onClick={() => openModal('m-staffdetail')}><i className="fa-solid fa-eye"></i> View Activity</button></div></div></div>
      <div className="c3"><div className="staff-card"><div className="staff-ava" style={{
          background: "linear-gradient(135deg,#0fc4b5,#00897b)"
        }}>AK</div><div style={{
          fontSize: "13px",
          fontWeight: "700",
          color: "#fff"
        }}>Anna Kim</div><div style={{
          fontSize: "10px",
          color: "var(--text2)"
        }}>Crewing Officer</div><div style={{
          marginTop: "8px"
        }}><span className="b b-green">Online</span></div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          marginTop: "6px"
        }}>Tasks today: 12 · Pending: 2</div><div style={{
          marginTop: "8px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }} onClick={() => openModal('m-staffdetail')}><i className="fa-solid fa-eye"></i> View Activity</button></div></div></div>
      <div className="c3"><div className="staff-card"><div className="staff-ava" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)"
        }}>MC</div><div style={{
          fontSize: "13px",
          fontWeight: "700",
          color: "#fff"
        }}>Mark Chen</div><div style={{
          fontSize: "10px",
          color: "var(--text2)"
        }}>Crewing Coordinator</div><div style={{
          marginTop: "8px"
        }}><span className="b b-green">Online</span></div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          marginTop: "6px"
        }}>Tasks today: 6 · Pending: 4</div><div style={{
          marginTop: "8px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }} onClick={() => openModal('m-staffdetail')}><i className="fa-solid fa-eye"></i> View Activity</button></div></div></div>
      </div>
      <div className="row">
      <div className="c3"><div className="staff-card"><div className="staff-ava" style={{
          background: "linear-gradient(135deg,#8e44ad,#6c3483)"
        }}>JP</div><div style={{
          fontSize: "13px",
          fontWeight: "700",
          color: "#fff"
        }}>James Park</div><div style={{
          fontSize: "10px",
          color: "var(--text2)"
        }}>Sr Crewing Officer</div><div style={{
          marginTop: "8px"
        }}><span className="b b-gold">Away</span></div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          marginTop: "6px"
        }}>Tasks today: 5 · Pending: 1</div><div style={{
          marginTop: "8px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }} onClick={() => openModal('m-staffdetail')}><i className="fa-solid fa-eye"></i> View Activity</button></div></div></div>
      <div className="c3"><div className="staff-card"><div className="staff-ava" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)"
        }}>RL</div><div style={{
          fontSize: "13px",
          fontWeight: "700",
          color: "#fff"
        }}>Rita Lopez</div><div style={{
          fontSize: "10px",
          color: "var(--text2)"
        }}>Document Controller</div><div style={{
          marginTop: "8px"
        }}><span className="b b-green">Online</span></div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          marginTop: "6px"
        }}>Tasks today: 14 · Pending: 6</div><div style={{
          marginTop: "8px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }} onClick={() => openModal('m-staffdetail')}><i className="fa-solid fa-eye"></i> View Activity</button></div></div></div>
      <div className="c3"><div className="staff-card"><div className="staff-ava" style={{
          background: "rgba(152,175,199,.2)",
          color: "var(--text2)"
        }}>TW</div><div style={{
          fontSize: "13px",
          fontWeight: "700",
          color: "#fff"
        }}>Tom Wilson</div><div style={{
          fontSize: "10px",
          color: "var(--text2)"
        }}>Crewing Officer</div><div style={{
          marginTop: "8px"
        }}><span className="b b-gray">Offline</span></div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          marginTop: "6px"
        }}>Last seen: Yesterday 17:30</div><div style={{
          marginTop: "8px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-eye"></i> View Activity</button></div></div></div>
      </div>
      </div>
      <div className="tp" id="staff-tabsp-1" data-group="staff-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Staff by Role</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Name</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Role</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Department</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessels</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Active Tasks</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Avg Response</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Workload</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Deck</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>14</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1.2h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>High</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Online</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sr Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Engine</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>11</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1.5h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Normal</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Online</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Deck</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2.1h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Normal</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Online</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Rita Lopez</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Document Controller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Documents</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>All</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0.8h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Overloaded</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Online</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wei Zhang</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Shore Crew Coordinator</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Logistics</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1.8h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Normal</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Away</td></tr></table></div></div>
      <div className="tp" id="staff-tabsp-2" data-group="staff-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Activity Log</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Timestamp</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>User</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Role</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Target</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Details</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>08-May 09:42</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sr Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approved</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CC-0034</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master crew change</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Done</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>08-May 09:15</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Rita Lopez</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Doc Controller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Uploaded</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>STCW CoC</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/E cert renewal</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Done</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>08-May 08:50</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Created</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CC-0036</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun rotation</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#1976D2",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Progress</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>07-May 17:30</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Escalated</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-0033</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manning shortage</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>07-May 16:45</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wei Zhang</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Coordinator</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Booked</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Travel</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O flights Durban</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Done</span></td></tr></table></div></div>
      <div className="tp" id="staff-tabsp-3" data-group="staff-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Workload Distribution</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Staff</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Role</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>CCs</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Contracts</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Certs</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Escalations</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Total</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Capacity</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>28</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Over 120%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Reassign 4</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sr Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>85%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>7</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>65%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Can take 5</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Rita Lopez</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Doc Controller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>90%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wei Zhang</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Coordinator</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>40%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Can take 8</td></tr></table></div></div>
      <div className="tp" id="staff-tabsp-4" data-group="staff-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Staff Performance</h3><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Staff KPIs — tasks completed, response times, escalation rates</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-gantt' ? ' active' : ''}`} id="s-gantt" style={{ display: activeScreen === 's-gantt' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Fleet Gantt planner — vessel-wise crew rotation overview. Monitor all rotations, identify gaps, and intervene when plans need adjustment. Crewing Officers manage day-to-day scheduling.</div>
      <div className="tabs" id="gantt-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'gantt-tabsp', 'gantt-tabsp-0')}>Vessel-Wise View</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'gantt-tabsp', 'gantt-tabsp-1')}>Crewing Officer View</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'gantt-tabsp', 'gantt-tabsp-2')}>Rotation Timeline</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'gantt-tabsp', 'gantt-tabsp-3')}>Gap Analysis</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'gantt-tabsp', 'gantt-tabsp-4')}>Intervention Log</button></div>
      <div className="tp" id="gantt-tabsp-0" data-group="gantt-tabsp" style={{
          display: "block"
        }}>
      <div className="row">
      <div className="col">
      <div className="card"><div className="ch"><h3>Fleet Rotation Gantt — Vessel Wise</h3><div className="ca"><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter"></i> Filter Vessel</button><button className="tbtn brand"><i className="fa-solid fa-robot"></i> AI Optimize</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div>
      <div style={{
          overflowX: "auto"
        }}>
      <div style={{
          minWidth: "900px"
        }}>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "8px 0",
          borderBottom: "1px solid var(--border)"
        }}>
      <div style={{
          width: "180px",
          fontSize: "11px",
          fontWeight: "700",
          color: "var(--text2)"
        }}>VESSEL / RANK</div>
      <div style={{
          flex: "1",
          display: "flex"
        }}><div style={{
          flex: "1",
          textAlign: "center",
          fontSize: "9px",
          color: "var(--text2)"
        }}>MAY</div><div style={{
          flex: "1",
          textAlign: "center",
          fontSize: "9px",
          color: "var(--text2)"
        }}>JUN</div><div style={{
          flex: "1",
          textAlign: "center",
          fontSize: "9px",
          color: "var(--text2)"
        }}>JUL</div><div style={{
          flex: "1",
          textAlign: "center",
          fontSize: "9px",
          color: "var(--text2)"
        }}>AUG</div><div style={{
          flex: "1",
          textAlign: "center",
          fontSize: "9px",
          color: "var(--text2)"
        }}>SEP</div><div style={{
          flex: "1",
          textAlign: "center",
          fontSize: "9px",
          color: "var(--text2)"
        }}>OCT</div></div>
      </div>
      <div style={{
          fontSize: "12px",
          fontWeight: "700",
          padding: "10px 0 4px",
          color: "var(--brand-light)"
        }}><i className="fa-solid fa-ship"></i> MV Pacific Star</div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>Master — J. Smith</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "33%",
          background: "linear-gradient(90deg,#2ecc71,#27ae60)"
        }}>J. Smith (→Jul)</div></div></div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>Master — M. Brown</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "50%",
          marginLeft: "33%",
          background: "linear-gradient(90deg,#1a8fe3,#1565c0)"
        }}>M. Brown (Jul→Oct)</div></div></div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>C/O — P. Jensen</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "55%",
          background: "linear-gradient(90deg,#2ecc71,#27ae60)"
        }}>P. Jensen (→Aug)</div></div></div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>C/E — I. Petrov</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "25%",
          background: "linear-gradient(90deg,#f39c12,#e67e22)"
        }}>I. Petrov (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{
          fontSize: "8px"
        }}></i></div></div></div>
      <div style={{
          fontSize: "12px",
          fontWeight: "700",
          padding: "10px 0 4px",
          color: "var(--brand-light)"
        }}><i className="fa-solid fa-ship"></i> MV Dragon Bulk</div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>Master — K. Andersen</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "66%",
          background: "linear-gradient(90deg,#2ecc71,#27ae60)"
        }}>K. Andersen (→Sep)</div></div></div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>C/E — VACANT</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "100%",
          background: "linear-gradient(90deg,#e84545,#c0392b)"
        }}><i className="fa-solid fa-exclamation-circle"></i> GAP — No reliever assigned</div></div></div>
      <div style={{
          fontSize: "12px",
          fontWeight: "700",
          padding: "10px 0 4px",
          color: "var(--brand-light)"
        }}><i className="fa-solid fa-ship"></i> MV Horizon Trader</div>
      <div style={{
          display: "flex",
          alignItems: "center",
          padding: "4px 0"
        }}><div style={{
          width: "180px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>Master — EMERGENCY</div><div style={{
          flex: "1",
          padding: "0 4px"
        }}><div className="gantt-bar" style={{
          width: "100%",
          background: "linear-gradient(90deg,#e84545,#c0392b)"
        }}><i className="fa-solid fa-triangle-exclamation"></i> Emergency repatriation — needs immediate replacement</div></div></div>
      </div></div>
      <hr className="section-divider" />
      <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap"
        }}>
      <span style={{
          fontSize: "10px",
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}><div style={{
          width: "12px",
          height: "12px",
          borderRadius: "3px",
          background: "#2ecc71"
        }}></div> On Board</span>
      <span style={{
          fontSize: "10px",
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}><div style={{
          width: "12px",
          height: "12px",
          borderRadius: "3px",
          background: "#1a8fe3"
        }}></div> Reliever Assigned</span>
      <span style={{
          fontSize: "10px",
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}><div style={{
          width: "12px",
          height: "12px",
          borderRadius: "3px",
          background: "#f39c12"
        }}></div> Approaching End</span>
      <span style={{
          fontSize: "10px",
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}><div style={{
          width: "12px",
          height: "12px",
          borderRadius: "3px",
          background: "#e84545"
        }}></div> Gap / Emergency</span>
      </div>
      </div>
      </div></div>
      </div>
      <div className="tp" id="gantt-tabsp-1" data-group="gantt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Crewing Officer View</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Officer</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessels</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>CCs (30d)</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Pending</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Overdue</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Workload</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pacific Star, Dragon Bulk, Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>High</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Managing</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Atlantic, Horizon Trader</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Normal</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Managing</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee (Supt)</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>All vessels (oversight)</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Overloaded</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Supervising</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wei Zhang</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Logistics coordination</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Normal</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Coordinating</td></tr></table></div></div>
      <div className="tp" id="gantt-tabsp-2" data-group="gantt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Rotation Timeline</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Current</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Sign-On</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Contract End</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Reliever</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>John Smith</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Jan-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Jul-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Michael Brown</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Available</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>54</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hans Mueller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Feb-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Aug-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Not Assigned</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>99</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Sung-Ho</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Process</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Vacant</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Oct-25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Jong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Confirmed</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Overdue</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Oleg Petrov</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Jun-25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Dec-25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>158d</td></tr></table></div></div>
      <div className="tp" id="gantt-tabsp-3" data-group="gantt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Gap Analysis</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Gap Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Severity</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Impact</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Recommendation</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Unplanned</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Critical</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ops halted</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Michael Brown avail — assign now</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>URGENT</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Contract End</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>High</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Engine risk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Sung-Ho 94% match</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve CC</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Overdue</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>37</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fatigue risk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Jong confirmed, flights booked</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Complete</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Planned</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Low</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Covered</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3 candidates shortlisted</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr></table></div></div>
      <div className="tp" id="gantt-tabsp-4" data-group="gantt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Intervention Log</h3><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Log of all Crewing Manager interventions — plan changes, overrides, and emergency decisions</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-crewmatrix' ? ' active' : ''}`} id="s-crewmatrix" style={{ display: activeScreen === 's-crewmatrix' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-table-cells"></i> <strong>Crewing Manager Responsibility:</strong> Define crew matrices with shipowners, manage total crew budget, and establish manning standards. Connected to: <span className="b b-gold">MD</span> <span className="b b-green">HR</span> <span className="b b-blue">Fleet Dir</span></div>
      <div className="tabs" id="matrix-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'matrix-tabsp', 'matrix-tabsp-0')}>Crew Matrices</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'matrix-tabsp', 'matrix-tabsp-1')}>Budget Dashboard</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'matrix-tabsp', 'matrix-tabsp-2')}>Salary Disbursement</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'matrix-tabsp', 'matrix-tabsp-3')}>Cost per Vessel</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'matrix-tabsp', 'matrix-tabsp-4')}>Manning Standards</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'matrix-tabsp', 'matrix-tabsp-5')}>Shipowner Agreements</button></div>
      <div className="tp" id="matrix-tabsp-0" data-group="matrix-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Crew Matrices by Vessel</h3><div className="ca"><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-crewmatrix')}><i className="fa-solid fa-plus"></i> Define New Matrix</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div>
      <div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Shipowner</th><th>Matrix Version</th><th>Officers</th><th>Ratings</th><th>Total</th><th>Budget/Month</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td><strong>MV Pacific Star</strong></td><td>Bulk Carrier</td><td>Panama</td><td>Pacific Shipping Ltd</td><td>v3.2</td><td>8</td><td>14</td><td>22</td><td>$114,800</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-crewmatrix')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk Carrier</td><td>Liberia</td><td>Dragon Maritime</td><td>v2.1</td><td>7</td><td>15</td><td>22</td><td>$106,700</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-crewmatrix')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>MV Nordic Wave</strong></td><td>LNG Carrier</td><td>Bahamas</td><td>Nordic Energy AS</td><td>v4.0</td><td>10</td><td>18</td><td>28</td><td>$168,200</td><td><span className="b b-gold">Under Review</span></td><td><button className="tbtn" onClick={() => openModal('m-crewmatrix')}><i className="fa-solid fa-pen"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="matrix-tabsp-1" data-group="matrix-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Budget Dashboard</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Category</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Annual Budget</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>YTD Spent</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Remaining</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Utilization</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Variance</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crew Wages</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$4,200,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,680,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,520,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>40.0%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+0.0%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>On Track</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Travel</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$800,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$380,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$420,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>47.5%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+7.5%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Over</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Training</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$350,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$120,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$230,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>34.3%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-5.7%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Under</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Agency Fees</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$600,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$275,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$325,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>45.8%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+5.8%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Over</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Insurance</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$450,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$165,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$285,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>36.7%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-3.3%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>On Track</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Total</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$6,400,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,620,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$3,780,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>40.9%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+1.2%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>On Track</span></td></tr></table></div></div>
      <div className="tp" id="matrix-tabsp-2" data-group="matrix-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Salary Disbursement Overview</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Officers</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Ratings</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Total</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Monthly Wages</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>OT</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Allotments</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Net</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>14</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$114,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$12,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$42,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$169,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Paid</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>7</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>14</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>21</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$108,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$9,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$38,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$156,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>14</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$112,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$11,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$40,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$163,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Paid</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>13</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>21</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$106,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,900</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$36,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$151,700</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Paid</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>7</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>14</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>21</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$105,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$10,100</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$37,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$152,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td></tr></table></div></div>
      <div className="tp" id="matrix-tabsp-3" data-group="matrix-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Cost per Vessel Analysis</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew/Month</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Budget</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Variance</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Travel YTD</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Training</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Total</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$169,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$165,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+$4,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$18,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$6,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$205,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>+2.5%</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$156,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$160,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-$3,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$14,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$194,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-2.0%</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Container</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$163,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$162,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+$1,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$16,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$5,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$197,100</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>+0.7%</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Tanker</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$151,700</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$155,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-$3,300</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$12,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$7,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$182,700</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-2.1%</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Container</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$152,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$150,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+$2,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$22,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$4,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$192,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>+1.7%</span></td></tr></table></div></div>
      <div className="tp" id="matrix-tabsp-4" data-group="matrix-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Manning Standards</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Trade</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Min (Flag)</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Standard</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Optimal</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Current Avg</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Compliance</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bulk Carrier</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>International</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>21.5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>100%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Meets standard</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Container</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>International</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>100%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Meets standard</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Chemical Tanker</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>International</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>24</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>21.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>95%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1 vessel under</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>LNG Carrier</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>International</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>24</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>No vessels yet</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Offshore Supply</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Coastal</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>14</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>16</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>No vessels yet</td></tr></table></div></div>
      <div className="tp" id="matrix-tabsp-5" data-group="matrix-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Shipowner Agreements</h3><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Shipowner agreements on crew matrices, budget caps, and manning specifications</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-manning' ? ' active' : ''}`} id="s-manning" style={{ display: activeScreen === 's-manning' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> View fleet-wide manning status. Data maintained by Crewing Officers. Crewing Manager monitors, approves manning changes, and escalates gaps.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-ship"></i></div><div className="sl">Total Vessels</div><div className="sv">48</div><div className="ss">Under management</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Fully Manned</div><div className="sv">39</div><div className="ss">81.3%</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-exclamation-triangle"></i></div><div className="sl">Undermanned</div><div className="sv">7</div><div className="ss">Needs attention</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-xmark-circle"></i></div><div className="sl">Critical</div><div className="sv">2</div><div className="ss">Immediate action</div></div></div></div>
      <div className="tabs" id="manning-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'manning-tabsp', 'manning-tabsp-0')}>All Vessels</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-tabsp', 'manning-tabsp-1')}>Undermanned</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-tabsp', 'manning-tabsp-2')}>Critical</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-tabsp', 'manning-tabsp-3')}>Compliance</button></div>
      <div className="tp" id="manning-tabsp-0" data-group="manning-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>All Vessels</h3><div className="ca"><div className="ca"><button className="tbtn brand"><i className="fa-solid fa-robot"></i> AI Forecast</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div><div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Required</th><th>On Board</th><th>Gap</th><th>Compliance</th><th>Managed By</th><th>Next Change</th><th>Actions</th></tr></thead><tbody><tr><td><strong>MV Pacific Star</strong></td><td>Bulk</td><td>Panama</td><td>22</td><td>22</td><td><span className="b b-green">0</span></td><td><span className="b b-green">100%</span></td><td>Anna Kim</td><td>05-May-26</td><td><button className="tbtn" onClick={() => setActiveScreen('s-manning-detail')}><i className="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk</td><td>Liberia</td><td>22</td><td>21</td><td><span className="b b-gold">1</span></td><td><span className="b b-gold">95.5%</span></td><td>Sarah Lee</td><td>08-May-26</td><td><button className="tbtn" onClick={() => setActiveScreen('s-manning-detail')}><i className="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>MV Horizon Trader</strong></td><td>Container</td><td>Singapore</td><td>24</td><td>22</td><td><span className="b b-red">2</span></td><td><span className="b b-red">91.7%</span></td><td>Anna Kim</td><td>ASAP</td><td><button className="tbtn danger" onClick={() => openModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation"></i> Intervene</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="manning-tabsp-1" data-group="manning-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Undermanned</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Type</th><th>Required</th><th>On Board</th><th>Gap</th><th>Managed By</th><th>Status</th></tr></thead><tbody><tr><td>MV Dragon Bulk</td><td>Bulk</td><td>22</td><td>21</td><td><span className="b b-gold">1</span></td><td>Sarah Lee</td><td><span className="b b-gold">Undermanned</span></td></tr><tr><td>MV Horizon Trader</td><td>Container</td><td>24</td><td>22</td><td><span className="b b-red">2</span></td><td>Anna Kim</td><td><span className="b b-red">Critical</span></td></tr><tr><td>MV Atlantic Glory</td><td>Tanker</td><td>26</td><td>25</td><td><span className="b b-gold">1</span></td><td>James Park</td><td><span className="b b-gold">Undermanned</span></td></tr></tbody></table></div></div>
      <div className="tp" id="manning-tabsp-2" data-group="manning-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Critical</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Gap Rank</th><th>Days Vacant</th><th>Impact</th><th>Managed By</th><th>Action</th></tr></thead><tbody><tr><td>MV Horizon Trader</td><td>Master</td><td>3</td><td><span className="b b-red">Vessel Detained</span></td><td>Anna Kim</td><td><button className="tbtn danger"><i className="fa-solid fa-triangle-exclamation"></i> Emergency</button></td></tr><tr><td>MV Dragon Bulk</td><td>C/E</td><td>0 (upcoming)</td><td><span className="b b-gold">High Risk</span></td><td>Sarah Lee</td><td><button className="tbtn brand"><i className="fa-solid fa-robot"></i> AI Match</button></td></tr></tbody></table></div></div>
      <div className="tp" id="manning-tabsp-3" data-group="manning-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Compliance</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Flag</th><th>Min Manning</th><th>Actual</th><th>STCW</th><th>MLC</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Panama</td><td>18</td><td>22</td><td><span className="b b-green">Met</span></td><td><span className="b b-green">Met</span></td><td><span className="b b-green">Compliant</span></td></tr><tr><td>MV Dragon Bulk</td><td>Liberia</td><td>17</td><td>21</td><td><span className="b b-green">Met</span></td><td><span className="b b-green">Met</span></td><td><span className="b b-green">Compliant</span></td></tr><tr><td>MV Horizon Trader</td><td>Singapore</td><td>20</td><td>22</td><td><span className="b b-gold">Review</span></td><td><span className="b b-green">Met</span></td><td><span className="b b-gold">Under Review</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-manning-detail' ? ' active' : ''}`} id="s-manning-detail" style={{ display: activeScreen === 's-manning-detail' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Vessel crew manifest managed by Crewing Officers. Crewing Manager reviews, approves assignments, and handles escalations.</div>
      
      <div className="tabs" id="manning-detail-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'manning-detail-tabsp', 'manning-detail-tabsp-0')}>Crew Manifest</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-detail-tabsp', 'manning-detail-tabsp-1')}>Manning Scale</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-detail-tabsp', 'manning-detail-tabsp-2')}>Position Matrix</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-detail-tabsp', 'manning-detail-tabsp-3')}>Crew Change Plan</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'manning-detail-tabsp', 'manning-detail-tabsp-4')}>Compliance</button></div>
      <div className="tp" id="manning-detail-tabsp-0" data-group="manning-detail-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Crew Manifest</h3><div className="ca"><div className="ca"><button className="tbtn blue"><i className="fa-solid fa-arrow-up"></i> Send to DPA</button><button className="tbtn"><i className="fa-solid fa-print"></i> Print</button></div></div></div><div className="tw"><table><thead><tr><th>Rank</th><th>Name</th><th>Nationality</th><th>Sign-On</th><th>Contract End</th><th>Certs</th><th>Managed By</th><th>Rotation Due</th><th>Actions</th></tr></thead><tbody><tr><td><strong>Master</strong></td><td>John Smith</td><td>British</td><td>01-Jan-26</td><td>01-Jul-26</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td><td>01-Jul-26</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>C/O</strong></td><td>Peter Jensen</td><td>Danish</td><td>15-Feb-26</td><td>15-Aug-26</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td><td>15-Aug-26</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>C/E</strong></td><td>Igor Petrov</td><td>Russian</td><td>15-Dec-25</td><td>15-Jun-26</td><td><span className="b b-green">Valid</span></td><td>Sarah Lee</td><td>15-Jun-26</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="manning-detail-tabsp-1" data-group="manning-detail-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Manning Scale</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Rank</th><th>Required</th><th>On Board</th><th>Variance</th><th>Min Flag Req</th><th>Status</th></tr></thead><tbody><tr><td>Master</td><td>1</td><td>1</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr><tr><td>C/O</td><td>1</td><td>1</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr><tr><td>C/E</td><td>1</td><td>1</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr><tr><td>AB</td><td>4</td><td>4</td><td>0</td><td>3</td><td><span className="b b-green">Met</span></td></tr><tr><td>OS</td><td>2</td><td>2</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr></tbody></table></div></div>
      <div className="tp" id="manning-detail-tabsp-2" data-group="manning-detail-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Position Matrix</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Position</th><th>Current</th><th>Reliever</th><th>Next Change</th><th>Contract End</th><th>Status</th></tr></thead><tbody><tr><td>Master</td><td>John Smith</td><td>Michael Brown</td><td>01-Jul-26</td><td>01-Jul-26</td><td><span className="b b-green">Planned</span></td></tr><tr><td>C/O</td><td>Peter Jensen</td><td>TBD</td><td>15-Aug-26</td><td>15-Aug-26</td><td><span className="b b-gold">No Reliever</span></td></tr><tr><td>C/E</td><td>Igor Petrov</td><td>TBD</td><td>15-Jun-26</td><td>15-Jun-26</td><td><span className="b b-red">Urgent</span></td></tr></tbody></table></div></div>
      <div className="tp" id="manning-detail-tabsp-3" data-group="manning-detail-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Crew Change Plan</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Date</th><th>Port</th><th>Sign-Off</th><th>Sign-On</th><th>Rank</th><th>Booked By</th><th>Travel</th><th>Status</th></tr></thead><tbody><tr><td>01-Jul-26</td><td>Singapore</td><td>John Smith</td><td>Michael Brown</td><td>Master</td><td>Mark Chen</td><td><span className="b b-green">Booked</span></td><td><span className="b b-green">Confirmed</span></td></tr><tr><td>15-Jun-26</td><td>Fujairah</td><td>Igor Petrov</td><td>TBD</td><td>C/E</td><td>—</td><td><span className="b b-red">Not Booked</span></td><td><span className="b b-red">No Reliever</span></td></tr></tbody></table></div></div>
      <div className="tp" id="manning-detail-tabsp-4" data-group="manning-detail-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Compliance</h3><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Compliance view with oversight controls.</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-pool' ? ' active' : ''}`} id="s-pool" style={{ display: activeScreen === 's-pool' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew database managed by Crewing Officers & HR. Crewing Manager views records, monitors pool health, and reviews flagged profiles. Cannot add new crew — that is done by Crewing Officers.</div>
      <div className="tabs" id="pool-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-0')}>All Crew</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-1')}>Officers</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-2')}>Ratings</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-3')}>Available</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-4')}>On Board</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-5')}>On Leave</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-6')}>Blacklisted</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pool-tabsp', 'pool-tabsp-7')}>Flagged for Review</button></div>
      <div className="tp" id="pool-tabsp-0" data-group="pool-tabsp" style={{
          display: "block"
        }}>
      <div className="row">
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-users"></i></div><div className="sl">Total Crew</div><div className="sv">2,847</div><div className="ss">Active records</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-ship"></i></div><div className="sl">On Board</div><div className="sv">1,892</div><div className="ss">66.4%</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-house"></i></div><div className="sl">Available</div><div className="sv">614</div><div className="ss">Ready</div></div></div>
      <div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-flag"></i></div><div className="sl">Flagged</div><div className="sv">7</div><div className="ss">Review needed</div></div></div>
      </div>
      <div className="card"><div className="ch"><h3>Crew Pool Register (View Only)</h3><div className="ca"><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter"></i> Advanced Filter</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div>
      <div className="tw"><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Status</th><th>Vessel</th><th>Managed By</th><th>Certs</th><th>Actions</th></tr></thead><tbody><tr><td>CRW-0001</td><td><strong>John Smith</strong></td><td>Master</td><td>British</td><td><span className="b b-green">On Board</span></td><td>MV Pacific Star</td><td>Anna Kim</td><td><span className="b b-green">Valid</span></td><td><button className="tbtn" onClick={() => setActiveScreen('s-profile')}><i className="fa-solid fa-eye"></i> View</button></td></tr><tr><td>CRW-0002</td><td><strong>Maria Lopez</strong></td><td>C/E</td><td>Filipino</td><td><span className="b b-blue">Available</span></td><td>—</td><td>Sarah Lee</td><td><span className="b b-gold">Expiring</span></td><td><button className="tbtn" onClick={() => setActiveScreen('s-profile')}><i className="fa-solid fa-eye"></i> View</button></td></tr><tr><td>CRW-0005</td><td><strong>David Wong</strong></td><td>3/E</td><td>Malaysian</td><td><span className="b b-red">Blacklisted</span></td><td>—</td><td>Sarah Lee</td><td><span className="b b-gray">N/A</span></td><td><button className="tbtn" onClick={() => setActiveScreen('s-profile')}><i className="fa-solid fa-eye"></i> View</button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="pool-tabsp-1" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Officers</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Experience</th><th>Status</th><th>Vessel</th><th>Certs</th></tr></thead><tbody><tr><td>CRW-0001</td><td>John Smith</td><td>Master</td><td>British</td><td>22 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Pacific Star</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CRW-0002</td><td>Maria Lopez</td><td>C/E</td><td>Filipino</td><td>18 yrs</td><td><span className="b b-blue">Available</span></td><td>—</td><td><span className="b b-gold">Expiring</span></td></tr><tr><td>CRW-0015</td><td>Kim Sung-Ho</td><td>2/O</td><td>Korean</td><td>12 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Nordic Wave</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pool-tabsp-2" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Ratings</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Experience</th><th>Status</th><th>Vessel</th><th>Certs</th></tr></thead><tbody><tr><td>CRW-0050</td><td>Pedro Garcia</td><td>AB</td><td>Filipino</td><td>8 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Dragon Bulk</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CRW-0055</td><td>Ahmed Hassan</td><td>Oiler</td><td>Egyptian</td><td>5 yrs</td><td><span className="b b-blue">Available</span></td><td>—</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CRW-0062</td><td>Ravi Kumar</td><td>Cook</td><td>Indian</td><td>10 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Atlantic Glory</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pool-tabsp-3" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Available</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Available From</th><th>Last Vessel</th><th>Certs</th><th>Managed By</th></tr></thead><tbody><tr><td>CRW-0002</td><td>Maria Lopez</td><td>C/E</td><td>Filipino</td><td>Now</td><td>MV Nordic Wave</td><td><span className="b b-gold">Expiring</span></td><td>Sarah Lee</td></tr><tr><td>CRW-0018</td><td>James Wilson</td><td>Master</td><td>Australian</td><td>Now</td><td>MV Dragon Bulk</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td></tr><tr><td>CRW-0055</td><td>Ahmed Hassan</td><td>Oiler</td><td>Egyptian</td><td>15-May-26</td><td>MV Atlantic</td><td><span className="b b-green">Valid</span></td><td>Mark Chen</td></tr></tbody></table></div></div>
      <div className="tp" id="pool-tabsp-4" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>On Board</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Vessel</th><th>Sign-On</th><th>Contract End</th><th>Rotation Due</th><th>Status</th></tr></thead><tbody><tr><td>CRW-0001</td><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>01-Jan-26</td><td>01-Jul-26</td><td>01-Jul-26</td><td><span className="b b-green">Active</span></td></tr><tr><td>CRW-0050</td><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>15-Feb-26</td><td>15-Aug-26</td><td>15-Aug-26</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pool-tabsp-5" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>On Leave</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Last Vessel</th><th>Status</th></tr></thead><tbody><tr><td>Li Wei</td><td>2/O</td><td>Annual</td><td>01-Apr-26</td><td>30-May-26</td><td>60</td><td>MV Atlantic</td><td><span className="b b-blue">On Leave</span></td></tr><tr><td>Carlos Rivera</td><td>Bosun</td><td>Medical</td><td>15-Apr-26</td><td>15-Jun-26</td><td>61</td><td>MV Dragon</td><td><span className="b b-gold">Medical Leave</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pool-tabsp-6" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Blacklisted</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Blacklisted Date</th><th>Reason</th><th>Decision By</th><th>Status</th></tr></thead><tbody><tr><td>CRW-0005</td><td>David Wong</td><td>3/E</td><td>Malaysian</td><td>15-Mar-26</td><td>D&A Violation</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr><tr><td>CRW-0089</td><td>Ivan Kozlov</td><td>AB</td><td>Russian</td><td>01-Feb-26</td><td>Desertion</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pool-tabsp-7" data-group="pool-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Flagged for Review</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Flagged By</th><th>Date</th><th>Reason</th><th>Priority</th><th>Actions</th></tr></thead><tbody><tr><td>CRW-0044</td><td>Raj Patel</td><td>2/O</td><td>Anna Kim</td><td>28-Apr-26</td><td>Multiple cert expirations</td><td><span className="b b-gold">Medium</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i> Review</button></td></tr><tr><td>CRW-0067</td><td>Marco Silva</td><td>OS</td><td>Sarah Lee</td><td>25-Apr-26</td><td>Poor appraisal + complaint</td><td><span className="b b-red">High</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i> Review</button></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-profile' ? ' active' : ''}`} id="s-profile" style={{ display: activeScreen === 's-profile' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew profile managed by Crewing Officers. Crewing Manager views full profile, reviews flagged items, and approves special requests.</div>
      <div className="row">
      <div className="c3">
      <div className="card">
      <div style={{
          textAlign: "center",
          padding: "20px 0"
        }}>
      <div style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "linear-gradient(135deg,var(--brand),var(--brand-dark))",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
          fontWeight: "800",
          color: "#fff",
          margin: "0 auto 12px"
        }}>JS</div>
      <h3 style={{
          fontSize: "16px",
          fontWeight: "700"
        }}>Capt. John Smith</h3>
      <p style={{
          color: "var(--text2)",
          fontSize: "12px"
        }}>Master — CRW-0001</p>
      <div style={{
          marginTop: "8px"
        }}><span className="b b-green">On Board</span> <span className="b b-blue">MV Pacific Star</span></div>
      <div style={{
          marginTop: "6px",
          fontSize: "10px",
          color: "var(--text2)"
        }}>Managed by: Anna Kim (Crewing Officer)</div>
      </div>
      <hr className="section-divider" />
      <div style={{
          fontSize: "11px",
          color: "var(--text2)",
          lineHeight: "2"
        }}>
      <div><strong>Nationality:</strong> British</div>
      <div><strong>Date of Birth:</strong> 15-Mar-1978</div>
      <div><strong>CDC No:</strong> CDC-847291</div>
      <div><strong>Passport:</strong> GB-9928374</div>
      <div><strong>Phone:</strong> +44 7700 900123</div>
      <div><strong>Email:</strong> j.smith@email.com</div>
      <div><strong>NOK:</strong> Jane Smith (Wife)</div>
      <div><strong>Blood Group:</strong> O+</div>
      </div>
      <hr className="section-divider" />
      <button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-print"></i> Print Profile</button>
      <button className="tbtn gold" style={{
          width: "100%",
          justifyContent: "center",
          marginTop: "6px"
        }} onClick={() => openModal('m-cmreview')}><i className="fa-solid fa-flag"></i> Flag for Review</button>
      </div>
      </div>
      <div className="col">
      <div className="tabs" id="prof-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-0')}>Certificates</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-1')}>Sea Service</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-2')}>Contracts</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-3')}>Training</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-4')}>Medical</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-5')}>Appraisals</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-6')}>Documents</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'prof-tabsp', 'prof-tabsp-7')}>Notes</button></div>
      <div className="tp" id="prof-tabsp-0" data-group="prof-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Certificates & Endorsements (View)</h3><div className="ca"></div></div>
      <div className="tw"><table><thead><tr><th>Certificate</th><th>Number</th><th>Expiry</th><th>Status</th><th>Verified By</th></tr></thead><tbody><tr><td>STCW CoC — Master</td><td>MCA-992847</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td><td>Rita Lopez</td></tr><tr><td>GMDSS</td><td>GMDSS-44291</td><td>15-Mar-28</td><td><span className="b b-green">Valid</span></td><td>Rita Lopez</td></tr><tr><td>Medical</td><td>MED-88231</td><td>01-Jun-27</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="prof-tabsp-1" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Sea Service (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Type</th><th>Rank</th><th>From</th><th>To</th><th>Duration</th><th>Flag</th><th>Remarks</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Bulk</td><td>Master</td><td>01-Jan-26</td><td>Present</td><td>4m</td><td>Panama</td><td>Current assignment</td></tr><tr><td>MV Nordic Wave</td><td>LNG</td><td>Master</td><td>01-Jul-25</td><td>31-Dec-25</td><td>6m</td><td>Bahamas</td><td>Good performance</td></tr><tr><td>MV Dragon Bulk</td><td>Bulk</td><td>C/O</td><td>01-Jan-25</td><td>30-Jun-25</td><td>6m</td><td>Liberia</td><td>Promoted to Master</td></tr></tbody></table></div></div>
      <div className="tp" id="prof-tabsp-2" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Contracts (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Contract ID</th><th>Vessel</th><th>Duration</th><th>Start</th><th>End</th><th>Wage</th><th>Type</th><th>Status</th></tr></thead><tbody><tr><td>CON-0892</td><td>MV Pacific Star</td><td>6 months</td><td>01-Jan-26</td><td>01-Jul-26</td><td>$12,500/m</td><td>SEA</td><td><span className="b b-green">Active</span></td></tr><tr><td>CON-0845</td><td>MV Nordic Wave</td><td>6 months</td><td>01-Jul-25</td><td>31-Dec-25</td><td>$12,000/m</td><td>SEA</td><td><span className="b b-gray">Completed</span></td></tr></tbody></table></div></div>
      <div className="tp" id="prof-tabsp-3" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Training (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Course</th><th>Provider</th><th>Date</th><th>Duration</th><th>Result</th><th>Certificate</th><th>Expiry</th></tr></thead><tbody><tr><td>ECDIS Generic</td><td>MSTC Manila</td><td>15-Jun-24</td><td>5 days</td><td><span className="b b-green">Pass</span></td><td>EC-4421</td><td>15-Jun-29</td></tr><tr><td>BRM/BTM</td><td>STC Rotterdam</td><td>10-Mar-24</td><td>3 days</td><td><span className="b b-green">Pass</span></td><td>BRM-882</td><td>10-Mar-29</td></tr></tbody></table></div></div>
      <div className="tp" id="prof-tabsp-4" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Medical (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Type</th><th>Provider</th><th>Date</th><th>Expiry</th><th>Result</th><th>Certificate</th><th>Status</th></tr></thead><tbody><tr><td>PEME</td><td>Manila Medical Center</td><td>01-Dec-25</td><td>01-Dec-27</td><td><span className="b b-green">Fit</span></td><td>MED-88231</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Drug & Alcohol</td><td>Manila Medical Center</td><td>01-Dec-25</td><td>01-Jun-26</td><td><span className="b b-green">Negative</span></td><td>DA-4412</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="prof-tabsp-5" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Appraisals (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Period</th><th>Vessel</th><th>Appraiser</th><th>Technical</th><th>Leadership</th><th>Safety</th><th>Overall</th><th>Recommendation</th></tr></thead><tbody><tr><td>Jul-Dec 25</td><td>MV Nordic Wave</td><td>Fleet Dir</td><td>9.0</td><td>8.8</td><td>9.2</td><td><span className="b b-green">9.0/10</span></td><td><span className="b b-green">Re-employ</span></td></tr><tr><td>Jan-Jun 25</td><td>MV Dragon Bulk</td><td>Fleet Dir</td><td>8.5</td><td>8.2</td><td>8.8</td><td><span className="b b-green">8.5/10</span></td><td><span className="b b-green">Promote</span></td></tr></tbody></table></div></div>
      <div className="tp" id="prof-tabsp-6" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Documents (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Document</th><th>Number</th><th>Issue Date</th><th>Expiry</th><th>Verified By</th><th>Status</th></tr></thead><tbody><tr><td>Passport</td><td>GB-9928374</td><td>01-Jan-23</td><td>01-Jan-33</td><td>Rita Lopez</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CDC</td><td>CDC-847291</td><td>15-Mar-20</td><td>—</td><td>Rita Lopez</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Yellow Fever</td><td>YF-22918</td><td>01-Jun-22</td><td>Life</td><td>Rita Lopez</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="prof-tabsp-7" data-group="prof-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>CM Notes (View)</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Date</th><th>Note</th><th>Category</th><th>Added By</th></tr></thead><tbody><tr><td>28-Apr-26</td><td>Excellent Master — recommend for LNG fleet expansion</td><td><span className="b b-green">Positive</span></td><td>Crewing Manager</td></tr><tr><td>15-Mar-26</td><td>Approved for Master promotion from C/O</td><td><span className="b b-blue">Promotion</span></td><td>Crewing Manager</td></tr></tbody></table></div></div>
      </div>
      </div>
      </div>
      
      <div className={`screen${activeScreen === 's-crewchange' ? ' active' : ''}`} id="s-crewchange" style={{ display: activeScreen === 's-crewchange' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew changes initiated by Crewing Officers/Superintendents. Crewing Manager approves, monitors progress, and can initiate emergency crew changes only.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-right-left"></i></div><div className="sl">Total Pending</div><div className="sv">34</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Need Approval</div><div className="sv">12</div><div className="ss">From junior staff</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Completed (MTD)</div><div className="sv">28</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#0fc4b5,#00897b)",
          color: "#fff"
        }}><i className="fa-solid fa-plane"></i></div><div className="sl">Travel Booked</div><div className="sv">19</div><div className="ss">$38.4K</div></div></div></div>
      <div className="tabs" id="crewchange-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'crewchange-tabsp', 'crewchange-tabsp-0')}>All Changes</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'crewchange-tabsp', 'crewchange-tabsp-1')}>Pending My Approval</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'crewchange-tabsp', 'crewchange-tabsp-2')}>In Progress</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'crewchange-tabsp', 'crewchange-tabsp-3')}>Completed</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'crewchange-tabsp', 'crewchange-tabsp-4')}>Cancelled</button></div>
      <div className="tp" id="crewchange-tabsp-0" data-group="crewchange-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>All Changes</h3><div className="ca"><div className="ca"><button className="tbtn emergency" onClick={() => openModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation"></i> Emergency Crew Change</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div><div className="tw"><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Date</th><th>Rank</th><th>Submitted By</th><th>Travel</th><th>Status</th><th>Approval</th><th>Actions</th></tr></thead><tbody><tr><td>CC-0034</td><td>MV Pacific Star</td><td>Singapore</td><td>05-May-26</td><td>Master</td><td>Anna Kim</td><td><span className="b b-green">Booked</span></td><td><span className="b b-blue">In Progress</span></td><td><span className="b b-green">Approved</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>CC-0033</td><td>MV Dragon Bulk</td><td>Fujairah</td><td>08-May-26</td><td>C/E</td><td>Sarah Lee</td><td><span className="b b-red">Not Booked</span></td><td><span className="b b-gold">Pending</span></td><td><span className="b b-gold">Awaiting CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="crewchange-tabsp-1" data-group="crewchange-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pending My Approval</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Submitted By</th><th>Cost</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>CC-0033</td><td>MV Dragon Bulk</td><td>Fujairah</td><td>C/E</td><td>08-May-26</td><td>Sarah Lee</td><td>$4,800</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green"><i className="fa-solid fa-check"></i></button></td></tr><tr><td>CC-0035</td><td>MV Atlantic</td><td>Rotterdam</td><td>2/O</td><td>10-May-26</td><td>Anna Kim</td><td>$3,200</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green"><i className="fa-solid fa-check"></i></button></td></tr></tbody></table></div></div>
      <div className="tp" id="crewchange-tabsp-2" data-group="crewchange-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>In Progress</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Travel</th><th>Hotel</th><th>Immigration</th><th>Status</th></tr></thead><tbody><tr><td>CC-0034</td><td>MV Pacific Star</td><td>Singapore</td><td>Master</td><td>05-May-26</td><td><span className="b b-green">Booked</span></td><td><span className="b b-green">Booked</span></td><td><span className="b b-green">Cleared</span></td><td><span className="b b-blue">In Progress</span></td></tr><tr><td>CC-0032</td><td>MV Nordic Wave</td><td>Dubai</td><td>AB x2</td><td>06-May-26</td><td><span className="b b-green">Booked</span></td><td><span className="b b-gold">Pending</span></td><td><span className="b b-gold">Processing</span></td><td><span className="b b-blue">In Progress</span></td></tr></tbody></table></div></div>
      <div className="tp" id="crewchange-tabsp-3" data-group="crewchange-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Completed</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Cost</th><th>Duration</th><th>Managed By</th><th>Rating</th></tr></thead><tbody><tr><td>CC-0030</td><td>MV Dragon Bulk</td><td>Singapore</td><td>Bosun</td><td>22-Apr-26</td><td>$2,400</td><td>2 days</td><td>Anna Kim</td><td><span className="b b-green">Smooth</span></td></tr><tr><td>CC-0029</td><td>MV Atlantic</td><td>Houston</td><td>C/O</td><td>18-Apr-26</td><td>$3,800</td><td>3 days</td><td>Sarah Lee</td><td><span className="b b-green">Smooth</span></td></tr></tbody></table></div></div>
      <div className="tp" id="crewchange-tabsp-4" data-group="crewchange-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Cancelled</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Reason</th><th>Cancelled By</th><th>Cost Impact</th></tr></thead><tbody><tr><td>CC-0028</td><td>MV Nordic</td><td>Piraeus</td><td>OS</td><td>15-Apr-26</td><td>Vessel schedule changed</td><td>Anna Kim</td><td>$0 (no bookings)</td></tr><tr><td>CC-0025</td><td>MV Pacific Star</td><td>Busan</td><td>3/E</td><td>10-Apr-26</td><td>Crew extended contract</td><td>Sarah Lee</td><td>$450 (flight cancel fee)</td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-rotation' ? ' active' : ''}`} id="s-rotation" style={{ display: activeScreen === 's-rotation' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew rotations planned by Crewing Officers. Crewing Manager oversees vessel-wise and Crewing Officer-wise rotation schedules. Can intervene to adjust plans.</div>
      
      <div className="tabs" id="rotation-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'rotation-tabsp', 'rotation-tabsp-0')}>Rotation Schedule</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rotation-tabsp', 'rotation-tabsp-1')}>By Vessel</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rotation-tabsp', 'rotation-tabsp-2')}>By Crewing Officer</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rotation-tabsp', 'rotation-tabsp-3')}>Overdue Rotations</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rotation-tabsp', 'rotation-tabsp-4')}>Accommodation</button></div>
      <div className="tp" id="rotation-tabsp-0" data-group="rotation-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Rotation Schedule</h3><div className="ca"><div className="ca"><button className="tbtn brand"><i className="fa-solid fa-robot"></i> AI Optimize</button><button className="tbtn" onClick={() => setActiveScreen('s-gantt')}><i className="fa-solid fa-bars-staggered"></i> Gantt View</button></div></div></div><div className="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Current Crew</th><th>Sign-Off Due</th><th>Reliever</th><th>Managed By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Master</td><td>John Smith</td><td>01-Jul-26</td><td>Michael Brown</td><td>Anna Kim</td><td><span className="b b-green">Confirmed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>MV Dragon Bulk</td><td>C/E</td><td>Igor Petrov</td><td>15-Jun-26</td><td>TBD</td><td>Sarah Lee</td><td><span className="b b-red">No Reliever</span></td><td><button className="tbtn gold" onClick={() => openModal('m-intervene')}><i className="fa-solid fa-hand"></i> Intervene</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="rotation-tabsp-1" data-group="rotation-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>By Vessel</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Total Crew</th><th>Due This Month</th><th>Due Next Month</th><th>Gaps</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>22</td><td>2</td><td>3</td><td><span className="b b-green">0</span></td><td><span className="b b-green">On Track</span></td></tr><tr><td>MV Dragon Bulk</td><td>21</td><td>1</td><td>4</td><td><span className="b b-red">1</span></td><td><span className="b b-red">Gap — C/E</span></td></tr><tr><td>MV Horizon Trader</td><td>22</td><td>3</td><td>2</td><td><span className="b b-red">1</span></td><td><span className="b b-red">Emergency</span></td></tr></tbody></table></div></div>
      <div className="tp" id="rotation-tabsp-2" data-group="rotation-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>By Crewing Officer</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Officer</th><th>Vessels</th><th>Active Rotations</th><th>Due This Month</th><th>Overdue</th><th>Load</th></tr></thead><tbody><tr><td>Anna Kim</td><td>10</td><td>24</td><td>6</td><td>0</td><td><span className="b b-green">Normal</span></td></tr><tr><td>Sarah Lee</td><td>12</td><td>28</td><td>8</td><td>1</td><td><span className="b b-gold">High</span></td></tr><tr><td>James Park</td><td>8</td><td>18</td><td>4</td><td>0</td><td><span className="b b-green">Normal</span></td></tr></tbody></table></div></div>
      <div className="tp" id="rotation-tabsp-3" data-group="rotation-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Overdue Rotations</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Contract End</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Over</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Reason</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Impact</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Managed By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>37</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>No reliever</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crew fatigue risk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>URGENT — Assign reliever</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Viktor Kowalski</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Dec-25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>158</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Multiple extensions</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MLC violation risk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>CRITICAL — Immediate change</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ahmed Hassan</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Oiler</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Mar-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>54</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Reliever visa delay</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Overtime costs rising</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Progress</span></td></tr></table></div></div>
      <div className="tp" id="rotation-tabsp-4" data-group="rotation-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Accommodation</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Vessel</th><th>Port</th><th>Hotel</th><th>Check-In</th><th>Check-Out</th><th>Cost</th><th>Booked By</th><th>Status</th></tr></thead><tbody><tr><td>Michael Brown</td><td>MV Pacific Star</td><td>Singapore</td><td>Marina Bay Inn</td><td>04-May-26</td><td>05-May-26</td><td>$120</td><td>Mark Chen</td><td><span className="b b-green">Confirmed</span></td></tr><tr><td>Li Wei + 1</td><td>MV Atlantic</td><td>Rotterdam</td><td>Port Hotel</td><td>09-May-26</td><td>10-May-26</td><td>$180</td><td>Mark Chen</td><td><span className="b b-gold">Pending</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-signon' ? ' active' : ''}`} id="s-signon" style={{ display: activeScreen === 's-signon' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Sign-on/off processed by Crewing Officers. Crewing Manager monitors queue and approves special cases (early sign-off, emergency, etc.).</div>
      
      <div className="tabs" id="signon-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'signon-tabsp', 'signon-tabsp-0')}>Sign-On Queue</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'signon-tabsp', 'signon-tabsp-1')}>Sign-Off Queue</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'signon-tabsp', 'signon-tabsp-2')}>Pre-Joining Status</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'signon-tabsp', 'signon-tabsp-3')}>History</button></div>
      <div className="tp" id="signon-tabsp-0" data-group="signon-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Sign-On Queue</h3><div className="ca"><div className="ca"><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div><div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Date</th><th>Pre-Join</th><th>Processed By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td>Singapore</td><td>05-May-26</td><td><span className="b b-green">Complete</span></td><td>Anna Kim</td><td><span className="b b-green">Ready</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>Li Wei</td><td>2/O</td><td>MV Atlantic Glory</td><td>Rotterdam</td><td>10-May-26</td><td><span className="b b-gold">2 Missing</span></td><td>Mark Chen</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="signon-tabsp-1" data-group="signon-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Sign-Off Queue</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Date</th><th>Reason</th><th>Processed By</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>Singapore</td><td>01-Jul-26</td><td>End of Contract</td><td>Anna Kim</td><td><span className="b b-blue">Scheduled</span></td></tr><tr><td>Igor Petrov</td><td>C/E</td><td>MV Dragon Bulk</td><td>Fujairah</td><td>15-Jun-26</td><td>End of Contract</td><td>Sarah Lee</td><td><span className="b b-gold">No Reliever</span></td></tr></tbody></table></div></div>
      <div className="tp" id="signon-tabsp-2" data-group="signon-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pre-Joining Status</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>PEME</th><th>Certs</th><th>Training</th><th>Visa</th><th>Travel</th><th>Overall</th></tr></thead><tbody><tr><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td><span className="b b-green">Done</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Done</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Booked</span></td><td><span className="b b-green">Ready</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>MV Atlantic</td><td><span className="b b-green">Done</span></td><td><span className="b b-gold">1 Missing</span></td><td><span className="b b-green">Done</span></td><td><span className="b b-gold">Processing</span></td><td><span className="b b-red">Not Booked</span></td><td><span className="b b-gold">Incomplete</span></td></tr></tbody></table></div></div>
      <div className="tp" id="signon-tabsp-3" data-group="signon-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>History</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Date</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Type</th><th>Processed By</th></tr></thead><tbody><tr><td>22-Apr-26</td><td>Carlos Rivera</td><td>Bosun</td><td>MV Dragon Bulk</td><td>Singapore</td><td><span className="b b-green">Sign-On</span></td><td>Anna Kim</td></tr><tr><td>22-Apr-26</td><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>Singapore</td><td><span className="b b-blue">Sign-Off</span></td><td>Anna Kim</td></tr><tr><td>18-Apr-26</td><td>Tom Anderson</td><td>C/O</td><td>MV Atlantic</td><td>Houston</td><td><span className="b b-green">Sign-On</span></td><td>Sarah Lee</td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-contract' ? ' active' : ''}`} id="s-contract" style={{ display: activeScreen === 's-contract' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Employment contracts created by HR Director. Crewing Manager reviews, approves extensions/modifications, and ensures MLC compliance. Cannot create contracts.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-file-signature"></i></div><div className="sl">Active</div><div className="sv">1,892</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clock"></i></div><div className="sl">Expiring (60d)</div><div className="sv">45</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Pending Approval</div><div className="sv">6</div><div className="ss">From HR</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check"></i></div><div className="sl">Approved (MTD)</div><div className="sv">18</div><div className="ss"></div></div></div></div>
      <div className="tabs" id="contract-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'contract-tabsp', 'contract-tabsp-0')}>Pending Approval</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'contract-tabsp', 'contract-tabsp-1')}>Active Contracts</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'contract-tabsp', 'contract-tabsp-2')}>Expiring</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'contract-tabsp', 'contract-tabsp-3')}>Terminated</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'contract-tabsp', 'contract-tabsp-4')}>Templates</button></div>
      <div className="tp" id="contract-tabsp-0" data-group="contract-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Pending Approval</h3><div className="ca"><div className="ca"><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div><div className="tw"><table><thead><tr><th>Contract ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Duration</th><th>Wage</th><th>Created By</th><th>MLC</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>CON-0892</td><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>6 months</td><td>$12,500/m</td><td>HR Director</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>CON-0901</td><td>New Hire #1</td><td>3/O</td><td>MV Horizon</td><td>6 months</td><td>$4,800/m</td><td>HR Director</td><td><span className="b b-gold">Review</span></td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="contract-tabsp-1" data-group="contract-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Active Contracts</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Contract</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Start</th><th>End</th><th>Wage</th><th>MLC</th><th>Status</th></tr></thead><tbody><tr><td>CON-0892</td><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>01-Jan-26</td><td>01-Jul-26</td><td>$12,500</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Active</span></td></tr><tr><td>CON-0885</td><td>Peter Jensen</td><td>C/O</td><td>MV Pacific Star</td><td>15-Feb-26</td><td>15-Aug-26</td><td>$8,200</td><td><span className="b b-green">Yes</span></td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="contract-tabsp-2" data-group="contract-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Expiring</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Contract</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>End Date</th><th>Days Left</th><th>Extension</th><th>Status</th></tr></thead><tbody><tr><td>CON-0856</td><td>Igor Petrov</td><td>C/E</td><td>MV Dragon</td><td>15-Jun-26</td><td><span className="b b-gold">38</span></td><td>Pending decision</td><td><span className="b b-gold">Expiring</span></td></tr><tr><td>CON-0862</td><td>Ahmed Khan</td><td>Bosun</td><td>MV Atlantic</td><td>30-Jun-26</td><td><span className="b b-gold">53</span></td><td>Extension offered</td><td><span className="b b-blue">Offered</span></td></tr></tbody></table></div></div>
      <div className="tp" id="contract-tabsp-3" data-group="contract-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Terminated</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Contract</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Terminated</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Reason</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Handled By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Settlement</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CON-0821</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>David Wong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Mar-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>D&A Violation</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Manager</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$0 — cause</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Blacklisted</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CON-0819</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ivan Kozlov</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Feb-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Desertion</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$0 — AWOL</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Blacklisted</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CON-0815</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Marco Silva</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wiper</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10-Jan-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical Unfit</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,400 repatriation</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Medical Leave</span></td></tr></table></div></div>
      <div className="tp" id="contract-tabsp-4" data-group="contract-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Templates</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Template</th><th>Type</th><th>Version</th><th>Last Updated</th><th>MLC Compliant</th><th>Used By</th></tr></thead><tbody><tr><td>Standard SEA — Officers</td><td>Officers</td><td>v4.2</td><td>01-Mar-26</td><td><span className="b b-green">Yes</span></td><td>All vessels</td></tr><tr><td>Standard SEA — Ratings</td><td>Ratings</td><td>v4.1</td><td>01-Mar-26</td><td><span className="b b-green">Yes</span></td><td>All vessels</td></tr><tr><td>LNG Specialist</td><td>Officers</td><td>v2.0</td><td>15-Feb-26</td><td><span className="b b-green">Yes</span></td><td>LNG fleet only</td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-certdoc' ? ' active' : ''}`} id="s-certdoc" style={{ display: activeScreen === 's-certdoc' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Certificate management handled by Document Controllers & Crewing Officers. Crewing Manager monitors compliance status and reviews flagged items.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-certificate"></i></div><div className="sl">Total Certs</div><div className="sv">4,385</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Valid</div><div className="sv">4,291</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clock"></i></div><div className="sl">Expiring 90d</div><div className="sv">67</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-flag"></i></div><div className="sl">Flagged</div><div className="sv">5</div><div className="ss">Review needed</div></div></div></div>
      <div className="tabs" id="certdoc-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'certdoc-tabsp', 'certdoc-tabsp-0')}>Overview</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certdoc-tabsp', 'certdoc-tabsp-1')}>STCW</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certdoc-tabsp', 'certdoc-tabsp-2')}>Flag Endorsements</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certdoc-tabsp', 'certdoc-tabsp-3')}>Medical</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certdoc-tabsp', 'certdoc-tabsp-4')}>Flagged Items</button></div>
      <div className="tp" id="certdoc-tabsp-0" data-group="certdoc-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Overview</h3><div className="ca"><div className="ca"><button className="tbtn brand"><i className="fa-solid fa-robot"></i> AI Predict</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div><div className="tw"><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Status</th><th>Managed By</th><th>Verified</th><th>Actions</th></tr></thead><tbody><tr><td>John Smith</td><td>STCW CoC</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td><td>Rita Lopez</td><td><span className="b b-green">Yes</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>Raj Patel</td><td>GMDSS</td><td>01-Jun-26</td><td><span className="b b-gold">Expiring</span></td><td>Anna Kim</td><td><span className="b b-green">Yes</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="certdoc-tabsp-1" data-group="certdoc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>STCW</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>STCW CoC — Master</td><td>MCA-992847</td><td>01-Jan-24</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Raj Patel</td><td>2/O</td><td>STCW CoC — OOW</td><td>IND-442891</td><td>15-Jun-22</td><td>15-Jun-27</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Ahmed Khan</td><td>Bosun</td><td>STCW BST</td><td>PHI-88241</td><td>28-Apr-21</td><td>28-Apr-26</td><td><span className="b b-red">Expired</span></td></tr></tbody></table></div></div>
      <div className="tp" id="certdoc-tabsp-2" data-group="certdoc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Flag Endorsements</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Flag State</th><th>Endorsement No</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>Panama</td><td>PAN-44219</td><td>01-Jun-24</td><td>01-Jun-29</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Peter Jensen</td><td>C/O</td><td>Panama</td><td>PAN-44220</td><td>15-Jul-24</td><td>15-Jul-29</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Kim Sung-Ho</td><td>2/O</td><td>Bahamas</td><td>BAH-22841</td><td>01-Aug-23</td><td>01-Aug-26</td><td><span className="b b-gold">Expiring</span></td></tr></tbody></table></div></div>
      <div className="tp" id="certdoc-tabsp-3" data-group="certdoc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Medical</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Medical Cert</th><th>PEME Date</th><th>Expiry</th><th>Fitness</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>MED-88231</td><td>01-Dec-25</td><td>01-Jun-27</td><td><span className="b b-green">Fit</span></td><td><span className="b b-green">Valid</span></td></tr><tr><td>Pedro Garcia</td><td>AB</td><td>MED-91442</td><td>01-Oct-25</td><td>01-Oct-27</td><td><span className="b b-green">Fit</span></td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="certdoc-tabsp-4" data-group="certdoc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Flagged Items</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Certificate</th><th>Issue</th><th>Flagged By</th><th>Reason</th><th>Priority</th><th>Actions</th></tr></thead><tbody><tr><td>Ahmed Khan</td><td>STCW BST</td><td>Expired 28-Apr-26</td><td>Anna Kim</td><td>Serving on board with expired cert</td><td><span className="b b-red">Critical</span></td><td><button className="tbtn danger"><i className="fa-solid fa-bell"></i> Alert</button></td></tr><tr><td>Marco Silva</td><td>Passport</td><td>Exp 30-Jun-26</td><td>Rita Lopez</td><td>Less than 6 months validity</td><td><span className="b b-gold">High</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-certexpiry' ? ' active' : ''}`} id="s-certexpiry" style={{ display: activeScreen === 's-certexpiry' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Expiry tracking automated. Crewing Manager monitors critical expirations and approves renewal budgets. Renewals coordinated by Crewing Officers.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-triangle-exclamation"></i></div><div className="sl">Expired</div><div className="sv">8</div><div className="ss">Immediate</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clock"></i></div><div className="sl">30 Days</div><div className="sv">19</div><div className="ss">Urgent</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-hourglass-half"></i></div><div className="sl">90 Days</div><div className="sv">67</div><div className="ss">Plan</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Valid</div><div className="sv">4,291</div><div className="ss"></div></div></div></div>
      <div className="tabs" id="certexpiry-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'certexpiry-tabsp', 'certexpiry-tabsp-0')}>Dashboard</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certexpiry-tabsp', 'certexpiry-tabsp-1')}>Critical</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certexpiry-tabsp', 'certexpiry-tabsp-2')}>Expiring 30d</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certexpiry-tabsp', 'certexpiry-tabsp-3')}>Expiring 90d</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'certexpiry-tabsp', 'certexpiry-tabsp-4')}>Renewal Progress</button></div>
      <div className="tp" id="certexpiry-tabsp-0" data-group="certexpiry-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Dashboard</h3><div className="ca"><div className="ca"><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-cert')}><i className="fa-solid fa-robot"></i> AI Predictor</button><button className="tbtn danger"><i className="fa-solid fa-bell"></i> Send Alerts</button></div></div></div><div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Vessel</th><th>Renewal By</th><th>Status</th></tr></thead><tbody><tr><td>Ahmed Khan</td><td>Bosun</td><td>STCW BST</td><td>28-Apr-26</td><td><span className="b b-red">EXPIRED</span></td><td>On Leave</td><td>Anna Kim</td><td><span className="b b-gold">In Progress</span></td></tr><tr><td>Raj Patel</td><td>2/O</td><td>GMDSS</td><td>01-Jun-26</td><td><span className="b b-gold">32 days</span></td><td>MV Dragon</td><td>Sarah Lee</td><td><span className="b b-blue">Scheduled</span></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="certexpiry-tabsp-1" data-group="certexpiry-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Critical</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Certificate</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Expiry</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Left</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Flag Req</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Impact</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hans Mueller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CoC Engineer Class I</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Yes</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Cannot sail</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>URGENT — Renew</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pedro Garcia</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>STCW Basic Safety</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>7</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Yes</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sign-off required</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>URGENT — Schedule</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Viktor Kowalski</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical Fitness</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Yes</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Must have PEME</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Book PEME</span></td></tr></table></div></div>
      <div className="tp" id="certexpiry-tabsp-2" data-group="certexpiry-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Expiring 30d</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Certificate</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Expiry</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Left</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Renewal Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Agency</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>John Smith</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>GOC Radio</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>08-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>31</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$450</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Schedule</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Maria Lopez</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pool</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CoC Engineer I</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>35</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manila MTC</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Schedule</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ECDIS Generic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>38</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MSTC Manila</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#1976D2",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Planned</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ahmed Hassan</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Oiler</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Basic Safety</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>43</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$350</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Schedule</span></td></tr></table></div></div>
      <div className="tp" id="certexpiry-tabsp-3" data-group="certexpiry-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Expiring 90d</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Certificate</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Expiry</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Left</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Priority</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Renewal Plan</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Peter Jensen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CoC Deck Class II</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Aug-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>85</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Q3 training batch</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Planned</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Raj Patel</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pool</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ARPA Radar</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Aug-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>99</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Low</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Self-renewal</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#1976D2",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Tracked</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Proficiency Survival</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>28-Jul-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>81</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Scheduled Jul batch</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Planned</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Jong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pool</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical Fitness</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10-Aug-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>94</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>PEME scheduled</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Planned</span></td></tr></table></div></div>
      <div className="tp" id="certexpiry-tabsp-4" data-group="certexpiry-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Renewal Progress</h3></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-training' ? ' active' : ''}`} id="s-training" style={{ display: activeScreen === 's-training' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Training scheduled by Crewing Officers. Crewing Manager approves training budgets, reviews competency gaps, and defines training policy.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-graduation-cap"></i></div><div className="sl">Training Due</div><div className="sv">41</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Budget Pending</div><div className="sv">$24K</div><div className="ss">Needs CM approval</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-calendar"></i></div><div className="sl">Scheduled</div><div className="sv">12</div><div className="ss">Courses</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check"></i></div><div className="sl">Completed (YTD)</div><div className="sv">89</div><div className="ss"></div></div></div></div>
      <div className="tabs" id="training-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'training-tabsp', 'training-tabsp-0')}>Training Matrix</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'training-tabsp', 'training-tabsp-1')}>Pending Approval</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'training-tabsp', 'training-tabsp-2')}>Scheduled</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'training-tabsp', 'training-tabsp-3')}>Records</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'training-tabsp', 'training-tabsp-4')}>Budget</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'training-tabsp', 'training-tabsp-5')}>Competency Map</button></div>
      <div className="tp" id="training-tabsp-0" data-group="training-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Training Matrix</h3><div className="ca"><div className="ca"><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-gap')}><i className="fa-solid fa-robot"></i> AI Gap Analysis</button></div></div></div><div className="tw"><table><thead><tr><th>Course</th><th>Crew Count</th><th>Provider</th><th>Cost</th><th>Submitted By</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>ECDIS Type-Specific</td><td>8</td><td>MSTC Manila</td><td>$24,000</td><td>Anna Kim</td><td>15-May-26</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button></td></tr><tr><td>Advanced Fire Fighting</td><td>4</td><td>STC Rotterdam</td><td>$8,400</td><td>Sarah Lee</td><td>01-Jun-26</td><td><span className="b b-green">Approved</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="training-tabsp-1" data-group="training-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pending Approval</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Course</th><th>Crew Count</th><th>Provider</th><th>Cost</th><th>Date</th><th>Submitted By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>ECDIS Type-Specific</td><td>8</td><td>MSTC Manila</td><td>$24,000</td><td>15-May-26</td><td>Anna Kim</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green"><i className="fa-solid fa-check"></i></button></td></tr><tr><td>BRM/BTM Refresher</td><td>6</td><td>STC Rotterdam</td><td>$9,600</td><td>01-Jun-26</td><td>Sarah Lee</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green"><i className="fa-solid fa-check"></i></button></td></tr></tbody></table></div></div>
      <div className="tp" id="training-tabsp-2" data-group="training-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Scheduled</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Course</th><th>Crew</th><th>Provider</th><th>Date</th><th>Location</th><th>Cost</th><th>Status</th></tr></thead><tbody><tr><td>Advanced Fire Fighting</td><td>4 crew</td><td>STC Rotterdam</td><td>01-Jun-26</td><td>Rotterdam</td><td>$8,400</td><td><span className="b b-green">Confirmed</span></td></tr><tr><td>Tanker Familiarization</td><td>6 crew</td><td>MSTC Manila</td><td>15-Jun-26</td><td>Manila</td><td>$5,400</td><td><span className="b b-blue">Scheduled</span></td></tr></tbody></table></div></div>
      <div className="tp" id="training-tabsp-3" data-group="training-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Records</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Course</th><th>Provider</th><th>Date</th><th>Result</th><th>Certificate</th><th>Expiry</th></tr></thead><tbody><tr><td>John Smith</td><td>ECDIS Generic</td><td>MSTC Manila</td><td>15-Jun-24</td><td><span className="b b-green">Pass</span></td><td>EC-4421</td><td>15-Jun-29</td></tr><tr><td>Peter Jensen</td><td>BRM/BTM</td><td>STC Rotterdam</td><td>10-Mar-24</td><td><span className="b b-green">Pass</span></td><td>BRM-882</td><td>10-Mar-29</td></tr></tbody></table></div></div>
      <div className="tp" id="training-tabsp-4" data-group="training-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Budget</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Category</th><th>Allocated</th><th>Spent</th><th>Remaining</th><th>Utilization</th><th>Status</th></tr></thead><tbody><tr><td>STCW Courses</td><td>$80,000</td><td>$32,000</td><td>$48,000</td><td>40%</td><td><span className="b b-green">On Track</span></td></tr><tr><td>Specialized Training</td><td>$45,000</td><td>$28,000</td><td>$17,000</td><td>62%</td><td><span className="b b-green">On Track</span></td></tr><tr><td>Flag Endorsements</td><td>$25,000</td><td>$8,000</td><td>$17,000</td><td>32%</td><td><span className="b b-green">On Track</span></td></tr></tbody></table></div></div>
      <div className="tp" id="training-tabsp-5" data-group="training-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Competency Map</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Competency Area</th><th>Total Crew</th><th>Qualified</th><th>Gap</th><th>Training Needed</th><th>Budget Impact</th></tr></thead><tbody><tr><td>ECDIS</td><td>48</td><td>36</td><td><span className="b b-red">12</span></td><td>12 crew</td><td>$18,000</td></tr><tr><td>High Voltage</td><td>24</td><td>16</td><td><span className="b b-gold">8</span></td><td>8 crew</td><td>$12,000</td></tr><tr><td>IGF Code (LNG)</td><td>28</td><td>28</td><td><span className="b b-green">0</span></td><td>—</td><td>$0</td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-psc' ? ' active' : ''}`} id="s-psc" style={{ display: activeScreen === 's-psc' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> PSC findings logged by vessels/Crewing Officers. Crewing Manager monitors fleet PSC status, approves corrective actions, and escalates to DPA.</div>
      
      <div className="tabs" id="psc-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'psc-tabsp', 'psc-tabsp-0')}>PSC Inspections</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'psc-tabsp', 'psc-tabsp-1')}>Crew Deficiencies</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'psc-tabsp', 'psc-tabsp-2')}>Readiness</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'psc-tabsp', 'psc-tabsp-3')}>Statistics</button></div>
      <div className="tp" id="psc-tabsp-0" data-group="psc-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>PSC Inspections</h3><div className="ca"><div className="ca"><button className="tbtn orange" onClick={() => openModal('m-escalateup')}><i className="fa-solid fa-arrow-up"></i> Escalate to DPA</button></div></div></div><div className="tw"><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Crew Deficiencies</th><th>Detention</th><th>Handled By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>MV Horizon Trader</td><td>Busan</td><td>22-Apr-26</td><td>2</td><td><span className="b b-red">Yes</span></td><td>Anna Kim</td><td><span className="b b-red">Open</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>MV Pacific Star</td><td>Singapore</td><td>15-Apr-26</td><td>0</td><td><span className="b b-green">No</span></td><td>Sarah Lee</td><td><span className="b b-green">Clear</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="psc-tabsp-1" data-group="psc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Crew Deficiencies</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Deficiency</th><th>Code</th><th>Corrective Action</th><th>Status</th></tr></thead><tbody><tr><td>MV Horizon</td><td>Busan</td><td>22-Apr-26</td><td>Crew rest hours non-compliance</td><td>ISM 10</td><td>Schedule review + manning increase</td><td><span className="b b-gold">In Progress</span></td></tr><tr><td>MV Horizon</td><td>Busan</td><td>22-Apr-26</td><td>STCW cert expired for 1 AB</td><td>STCW I/2</td><td>Immediate renewal arranged</td><td><span className="b b-green">Closed</span></td></tr></tbody></table></div></div>
      <div className="tp" id="psc-tabsp-2" data-group="psc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Readiness</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Last PSC</th><th>Crew Docs</th><th>Rest Hours</th><th>Training</th><th>STCW</th><th>Overall</th><th>Risk</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>15-Apr-26</td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">Ready</span></td><td><span className="b b-green">Low</span></td></tr><tr><td>MV Dragon Bulk</td><td>10-Mar-26</td><td><span className="b b-green">OK</span></td><td><span className="b b-gold">Review</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-gold">Caution</span></td><td><span className="b b-gold">Medium</span></td></tr><tr><td>MV Horizon</td><td>22-Apr-26</td><td><span className="b b-red">Issue</span></td><td><span className="b b-red">Issue</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-red">Issue</span></td><td><span className="b b-red">Fail</span></td><td><span className="b b-red">High</span></td></tr></tbody></table></div></div>
      <div className="tp" id="psc-tabsp-3" data-group="psc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Statistics</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Year</th><th>Inspections</th><th>Deficiencies</th><th>Detentions</th><th>Avg Score</th><th>Trend</th></tr></thead><tbody><tr><td>2026 (YTD)</td><td>12</td><td>4</td><td>1</td><td>2.8</td><td><span style={{
          color: "#e84545"
        }}>▲ worse</span></td></tr><tr><td>2025</td><td>38</td><td>8</td><td>0</td><td>1.2</td><td><span style={{
          color: "#2ecc71"
        }}>▼ better</span></td></tr><tr><td>2024</td><td>42</td><td>14</td><td>1</td><td>2.1</td><td>—</td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-flag' ? ' active' : ''}`} id="s-flag" style={{ display: activeScreen === 's-flag' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Flag state requirements monitored by Crewing Manager. Endorsement tracking by Document Controllers. CM acts as regulatory liaison for audits.</div>
      
      <div className="tabs" id="flag-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'flag-tabsp', 'flag-tabsp-0')}>Compliance Dashboard</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'flag-tabsp', 'flag-tabsp-1')}>Flag Requirements</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'flag-tabsp', 'flag-tabsp-2')}>Endorsements</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'flag-tabsp', 'flag-tabsp-3')}>Manning Documents</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'flag-tabsp', 'flag-tabsp-4')}>Audit Schedule</button></div>
      <div className="tp" id="flag-tabsp-0" data-group="flag-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Compliance Dashboard</h3><div className="ca"><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-flagaudit')}><i className="fa-solid fa-calendar"></i> Schedule Audit</button></div></div></div><div className="tw"><table><thead><tr><th>Flag State</th><th>Vessels</th><th>Endorsements Due</th><th>Compliance</th><th>Last Audit</th><th>Actions</th></tr></thead><tbody><tr><td><strong>Panama</strong></td><td>18</td><td>4</td><td><span className="b b-green">98%</span></td><td>15-Mar-26</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td><strong>Marshall Is.</strong></td><td>8</td><td>6</td><td><span className="b b-gold">88%</span></td><td>20-Feb-26</td><td><button className="tbtn gold"><i className="fa-solid fa-triangle-exclamation"></i> Review</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="flag-tabsp-1" data-group="flag-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Flag Requirements</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Flag</th><th>Manning Doc</th><th>Officers Min</th><th>Ratings Min</th><th>Special Req</th><th>Endorsements</th><th>Update</th></tr></thead><tbody><tr><td>Panama</td><td>MSC-2024</td><td>7</td><td>11</td><td>ECDIS for OOW</td><td>Required</td><td>01-Jan-26</td></tr><tr><td>Liberia</td><td>MI-207</td><td>7</td><td>10</td><td>HV for Engineers</td><td>Required</td><td>15-Feb-26</td></tr><tr><td>Marshall Is.</td><td>MN-7-038</td><td>8</td><td>12</td><td>DP for offshore</td><td>Required</td><td>01-Mar-26</td></tr></tbody></table></div></div>
      <div className="tp" id="flag-tabsp-2" data-group="flag-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Endorsements</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Flag</th><th>Endorsement</th><th>Issue</th><th>Expiry</th><th>Renewal By</th><th>Status</th></tr></thead><tbody><tr><td>Kim Sung-Ho</td><td>2/O</td><td>Bahamas</td><td>BAH-22841</td><td>01-Aug-23</td><td>01-Aug-26</td><td>Anna Kim</td><td><span className="b b-gold">Expiring</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>Singapore</td><td>SG-44182</td><td>15-Sep-23</td><td>15-Sep-26</td><td>Sarah Lee</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="flag-tabsp-3" data-group="flag-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Manning Documents</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Flag</th><th>Doc Type</th><th>Doc Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Panama</td><td>Safe Manning Cert</td><td>SMC-2024-042</td><td>01-Jan-24</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td></tr><tr><td>MV Dragon Bulk</td><td>Liberia</td><td>Safe Manning Cert</td><td>SMC-2024-088</td><td>15-Mar-24</td><td>15-Mar-29</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="flag-tabsp-4" data-group="flag-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Audit Schedule</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Flag</th><th>Type</th><th>Date</th><th>Vessels</th><th>Auditor</th><th>Coordinator</th><th>Status</th></tr></thead><tbody><tr><td>Panama</td><td>Annual</td><td>15-Jun-26</td><td>18 vessels</td><td>PMA Surveyor</td><td>Rita Lopez</td><td><span className="b b-blue">Scheduled</span></td></tr><tr><td>Marshall Is.</td><td>Renewal</td><td>01-Aug-26</td><td>8 vessels</td><td>MI Registry</td><td>Sarah Lee</td><td><span className="b b-blue">Scheduled</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-wage' ? ' active' : ''}`} id="s-wage" style={{ display: activeScreen === 's-wage' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Payroll processed by Crewing Officers / HR. Crewing Manager oversees total wage budget, approves salary disbursements, and monitors cost variances.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-money-bill-wave"></i></div><div className="sl">Monthly Payroll</div><div className="sv">$1.24M</div><div className="ss">48 vessels</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Pending Approval</div><div className="sv">$142K</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-scale-balanced"></i></div><div className="sl">Budget Variance</div><div className="sv">+3.2%</div><div className="ss">Above target</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-hand-holding-dollar"></i></div><div className="sl">Allotments</div><div className="sv">$380K</div><div className="ss">This month</div></div></div></div>
      <div className="tabs" id="wage-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'wage-tabsp', 'wage-tabsp-0')}>Budget Overview</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'wage-tabsp', 'wage-tabsp-1')}>Payroll Summary</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'wage-tabsp', 'wage-tabsp-2')}>Allotments</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'wage-tabsp', 'wage-tabsp-3')}>Overtime</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'wage-tabsp', 'wage-tabsp-4')}>Cost Variance</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'wage-tabsp', 'wage-tabsp-5')}>History</button></div>
      <div className="tp" id="wage-tabsp-0" data-group="wage-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Budget Overview</h3><div className="ca"><div className="ca"><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-wage')}><i className="fa-solid fa-robot"></i> AI Benchmark</button><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve Disbursement</button></div></div></div><div className="tw"><table><thead><tr><th>Vessel</th><th>Total Crew</th><th>Net Payroll</th><th>Processed By</th><th>Budget</th><th>Variance</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>22</td><td>$114,800</td><td>Mark Chen</td><td>$112,000</td><td><span style={{
          color: "#e84545"
        }}>+2.5%</span></td><td><span className="b b-green">Processed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>MV Dragon Bulk</td><td>21</td><td>$106,700</td><td>Mark Chen</td><td>$105,000</td><td><span style={{
          color: "#e84545"
        }}>+1.6%</span></td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="wage-tabsp-1" data-group="wage-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Payroll Summary</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Crew</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Currency</th><th>Processed By</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>22</td><td>$128,400</td><td>$13,600</td><td>$114,800</td><td>USD</td><td>Mark Chen</td><td><span className="b b-green">Processed</span></td></tr><tr><td>MV Dragon Bulk</td><td>21</td><td>$118,900</td><td>$12,200</td><td>$106,700</td><td>USD</td><td>Mark Chen</td><td><span className="b b-gold">Pending CM</span></td></tr><tr><td>MV Nordic Wave</td><td>28</td><td>$186,400</td><td>$18,200</td><td>$168,200</td><td>USD</td><td>Mark Chen</td><td><span className="b b-green">Processed</span></td></tr></tbody></table></div></div>
      <div className="tp" id="wage-tabsp-2" data-group="wage-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Allotments</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Monthly</th><th>Allottee</th><th>Bank</th><th>Currency</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>$8,500</td><td>Jane Smith (Wife)</td><td>HSBC UK</td><td>GBP</td><td><span className="b b-green">Active</span></td></tr><tr><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>$1,200</td><td>Maria Garcia</td><td>BDO Manila</td><td>PHP</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="wage-tabsp-3" data-group="wage-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Overtime</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Month</th><th>Total OT Hours</th><th>Officers</th><th>Ratings</th><th>Cost</th><th>Budget</th><th>Variance</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Apr-26</td><td>482</td><td>124</td><td>358</td><td>$14,200</td><td>$13,000</td><td><span style={{
          color: "#e84545"
        }}>+9.2%</span></td></tr><tr><td>MV Dragon Bulk</td><td>Apr-26</td><td>398</td><td>108</td><td>290</td><td>$11,800</td><td>$12,000</td><td><span style={{
          color: "#2ecc71"
        }}>-1.7%</span></td></tr></tbody></table></div></div>
      <div className="tp" id="wage-tabsp-4" data-group="wage-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Cost Variance</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Budgeted</th><th>Actual</th><th>Variance</th><th>%</th><th>Trend</th><th>Action</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>$120,000</td><td>$124,000</td><td><span style={{
          color: "#e84545"
        }}>+$4,000</span></td><td>+3.3%</td><td><span style={{
          color: "#e84545"
        }}>▲</span></td><td>Review OT</td></tr><tr><td>MV Dragon Bulk</td><td>$115,000</td><td>$114,500</td><td><span style={{
          color: "#2ecc71"
        }}>-$500</span></td><td>-0.4%</td><td><span style={{
          color: "#2ecc71"
        }}>▼</span></td><td>On track</td></tr><tr><td>MV Nordic Wave</td><td>$180,000</td><td>$182,900</td><td><span style={{
          color: "#e84545"
        }}>+$2,900</span></td><td>+1.6%</td><td><span style={{
          color: "#f39c12"
        }}>—</span></td><td>Monitor</td></tr></tbody></table></div></div>
      <div className="tp" id="wage-tabsp-5" data-group="wage-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>History</h3></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-travel' ? ' active' : ''}`} id="s-travel" style={{ display: activeScreen === 's-travel' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Travel bookings handled by Crewing Coordinators. Crewing Manager oversees travel budget and approves high-cost bookings.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-plane"></i></div><div className="sl">Active Bookings</div><div className="sv">23</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-dollar-sign"></i></div><div className="sl">Monthly Spend</div><div className="sv">$42.5K</div><div className="ss">72% of budget</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Need Approval</div><div className="sv">4</div><div className="ss">Over $2K</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-passport"></i></div><div className="sl">Visa Processing</div><div className="sv">14</div><div className="ss"></div></div></div></div>
      <div className="tabs" id="travel-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'travel-tabsp', 'travel-tabsp-0')}>Bookings Overview</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'travel-tabsp', 'travel-tabsp-1')}>Budget</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'travel-tabsp', 'travel-tabsp-2')}>Pending Approval</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'travel-tabsp', 'travel-tabsp-3')}>Visa Processing</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'travel-tabsp', 'travel-tabsp-4')}>Port Agents</button></div>
      <div className="tp" id="travel-tabsp-0" data-group="travel-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Bookings Overview</h3><div className="ca"><div className="ca"><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-travel')}><i className="fa-solid fa-robot"></i> AI Optimize</button></div></div></div><div className="tw"><table><thead><tr><th>Booking ID</th><th>Crew</th><th>Route</th><th>Cost</th><th>Booked By</th><th>Budget Status</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>TRV-0234</td><td>Michael Brown</td><td>London→Singapore</td><td>$1,850</td><td>Mark Chen</td><td><span className="b b-green">Within</span></td><td><span className="b b-green">Confirmed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>TRV-0237</td><td>Group (4 crew)</td><td>Manila→Fujairah</td><td>$4,200</td><td>Mark Chen</td><td><span className="b b-gold">Over $2K</span></td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="travel-tabsp-1" data-group="travel-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Budget</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Category</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Annual Budget</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>YTD Spent</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Committed</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Available</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Utilization</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Forecast</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crew Flights</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$500,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$248,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$42,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$210,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>58%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>On track</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>OK</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hotels/Transit</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$120,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$52,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$59,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>50.3%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Slight over</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Watch</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Visa/Immigration</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$80,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$28,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$6,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$45,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>42.8%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Under</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>OK</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ground Transport</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$60,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$22,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$4,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$33,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>44.7%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>On track</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>OK</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Contingency</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$40,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$30,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$10,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>75%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>High usage</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Over</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Total</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$800,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$380,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$61,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$358,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>55.2%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>On track</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Monitor</span></td></tr></table></div></div>
      <div className="tp" id="travel-tabsp-2" data-group="travel-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pending Approval</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Booking ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Route</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Date</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Class</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Submitted By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TRV-0118</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Sung-Ho</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manila → Fujairah</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>06-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Economy</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TRV-0119</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Michael Brown</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>London → Singapore</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>08-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Business</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$3,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TRV-0120</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Jong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Seoul → Durban</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Economy</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr></table></div></div>
      <div className="tp" id="travel-tabsp-3" data-group="travel-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Visa Processing</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Nationality</th><th>Destination</th><th>Type</th><th>Applied</th><th>Expected</th><th>Status</th></tr></thead><tbody><tr><td>Li Wei</td><td>Chinese</td><td>Netherlands</td><td>Transit C</td><td>20-Apr-26</td><td>05-May-26</td><td><span className="b b-gold">Processing</span></td></tr><tr><td>Raj Patel</td><td>Indian</td><td>Singapore</td><td>LCVP</td><td>22-Apr-26</td><td>30-Apr-26</td><td><span className="b b-green">Approved</span></td></tr><tr><td>Ahmed Hassan</td><td>Egyptian</td><td>UAE</td><td>Mission</td><td>25-Apr-26</td><td>02-May-26</td><td><span className="b b-gold">Processing</span></td></tr></tbody></table></div></div>
      <div className="tp" id="travel-tabsp-4" data-group="travel-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Port Agents</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Port Agent</th><th>Port</th><th>Active CCs</th><th>Avg Cost</th><th>Rating</th><th>Contact</th><th>Status</th></tr></thead><tbody><tr><td>Singapore Maritime Svcs</td><td>Singapore</td><td>3</td><td>$850</td><td><span className="b b-green">A</span></td><td>+65 6789 1234</td><td><span className="b b-green">Active</span></td></tr><tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>2</td><td>$680</td><td><span className="b b-green">A</span></td><td>+971 9 222 3456</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-manningagent' ? ' active' : ''}`} id="s-manningagent" style={{ display: activeScreen === 's-manningagent' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-building"></i> <strong>Crewing Manager Responsibility:</strong> Establish contracts with manning agencies, manage access, monitor performance, and define recruitment parameters. Connected to: <span className="b b-green">HR</span> <span className="b b-gold">MD</span></div>
      <div className="tabs" id="magt-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'magt-tabsp', 'magt-tabsp-0')}>Active Agencies</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'magt-tabsp', 'magt-tabsp-1')}>Agency Performance</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'magt-tabsp', 'magt-tabsp-2')}>Contracts</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'magt-tabsp', 'magt-tabsp-3')}>Access Management</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'magt-tabsp', 'magt-tabsp-4')}>New Agency Setup</button></div>
      <div className="tp" id="magt-tabsp-0" data-group="magt-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Manning Agency Register</h3><div className="ca"><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-manningagency')}><i className="fa-solid fa-plus"></i> Add New Agency</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div>
      <div className="tw"><table><thead><tr><th>Agency</th><th>Country</th><th>License</th><th>Crew Supplied</th><th>Active Crew</th><th>Contract End</th><th>Performance</th><th>Portal Access</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td><strong>ABC Manning Corp</strong></td><td>Philippines</td><td>POEA-2024-0042</td><td>842</td><td>312</td><td>31-Dec-26</td><td><span className="b b-green">A+ (94%)</span></td><td><span className="b b-green">Active</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-manningagency')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>XYZ Crew Services</strong></td><td>India</td><td>DGS-2023-0188</td><td>624</td><td>245</td><td>30-Jun-26</td><td><span className="b b-gold">B (82%)</span></td><td><span className="b b-green">Active</span></td><td><span className="b b-gold">Renewing</span></td><td><button className="tbtn" onClick={() => openModal('m-manningagency')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>Global Maritime HR</strong></td><td>Ukraine</td><td>UMA-2024-0091</td><td>318</td><td>128</td><td>31-Mar-27</td><td><span className="b b-green">A (89%)</span></td><td><span className="b b-green">Active</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-manningagency')}><i className="fa-solid fa-pen"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="magt-tabsp-1" data-group="magt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Agency Performance Dashboard</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Agency</th><th>Crew Supplied</th><th>Retention</th><th>Doc Accuracy</th><th>Response Time</th><th>Quality</th><th>Rating</th></tr></thead><tbody><tr><td>ABC Manning Corp</td><td>312</td><td>92%</td><td>98%</td><td>24 hrs</td><td>9.2/10</td><td><span className="b b-green">A+ (94%)</span></td></tr><tr><td>XYZ Crew Services</td><td>245</td><td>85%</td><td>91%</td><td>36 hrs</td><td>7.8/10</td><td><span className="b b-gold">B (82%)</span></td></tr><tr><td>Global Maritime HR</td><td>128</td><td>89%</td><td>95%</td><td>28 hrs</td><td>8.4/10</td><td><span className="b b-green">A (89%)</span></td></tr></tbody></table></div></div>
      <div className="tp" id="magt-tabsp-2" data-group="magt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Agency Contracts</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Agency</th><th>Contract ID</th><th>Start</th><th>End</th><th>Value</th><th>Fee Structure</th><th>Exclusivity</th><th>Status</th></tr></thead><tbody><tr><td>ABC Manning Corp</td><td>AGC-2024-001</td><td>01-Jan-24</td><td>31-Dec-26</td><td>$240K/yr</td><td>$500/crew</td><td>Non-exclusive</td><td><span className="b b-green">Active</span></td></tr><tr><td>XYZ Crew Services</td><td>AGC-2024-002</td><td>01-Jul-24</td><td>30-Jun-26</td><td>$180K/yr</td><td>$450/crew</td><td>Exclusive-India</td><td><span className="b b-gold">Renewing</span></td></tr></tbody></table></div></div>
      <div className="tp" id="magt-tabsp-3" data-group="magt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Agency Portal Access Management</h3><div className="ca" style={{
          marginTop: "8px"
        }}><button className="tbtn pri" onClick={() => openModal('m-agentaccess')}><i className="fa-solid fa-key"></i> Manage Access</button></div><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Create/manage portal access for manning agency users — view-only or submit candidates</p></div></div>
      <div className="tp" id="magt-tabsp-4" data-group="magt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>New Agency Setup Wizard</h3><div className="ca" style={{
          marginTop: "8px"
        }}><button className="tbtn pri" onClick={() => openModal('m-manningagency')}><i className="fa-solid fa-plus"></i> Setup New Agency</button></div><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Step-by-step new agency onboarding — due diligence, contract negotiation, access setup</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-portagent' ? ' active' : ''}`} id="s-portagent" style={{ display: activeScreen === 's-portagent' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-anchor"></i> Port agent management — coordinate crew changes at ports worldwide. Crewing Manager maintains port agent relationships.</div>
      <div className="tabs" id="pagt-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'pagt-tabsp', 'pagt-tabsp-0')}>Agent Directory</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pagt-tabsp', 'pagt-tabsp-1')}>Performance</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pagt-tabsp', 'pagt-tabsp-2')}>Active Assignments</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pagt-tabsp', 'pagt-tabsp-3')}>Contracts</button></div>
      <div className="tp" id="pagt-tabsp-0" data-group="pagt-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Port Agent Directory</h3><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-portagent')}><i className="fa-solid fa-plus"></i> Add Port Agent</button></div></div>
      <div className="tw"><table><thead><tr><th>Agent</th><th>Port</th><th>Country</th><th>Contact</th><th>Crew Changes (YTD)</th><th>Avg Cost</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td><strong>Singapore Maritime Svcs</strong></td><td>Singapore</td><td>Singapore</td><td>+65 6789 1234</td><td>42</td><td>$850</td><td><span className="b b-green">A</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>Gulf Crew Agency</strong></td><td>Fujairah</td><td>UAE</td><td>+971 9 222 3456</td><td>28</td><td>$680</td><td><span className="b b-green">A</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td><strong>Rotterdam Port Services</strong></td><td>Rotterdam</td><td>Netherlands</td><td>+31 10 456 7890</td><td>15</td><td>$1,200</td><td><span className="b b-gold">B</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="pagt-tabsp-1" data-group="pagt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Agent Performance</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Agent</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Port</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Response</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew Score</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>On-Time %</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Issues</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Grade</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Contract</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Singapore Marine Svc</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Singapore</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1.2h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Low</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4.8/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>98%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>A+</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>31-Dec-26</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Rotterdam Port Agency</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Rotterdam</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2.4h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Med</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4.2/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>92%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>A</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-Jun-26</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fujairah Crew Svc</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fujairah</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3.1h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Med</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3.9/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>88%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>B+</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>31-Mar-27</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mumbai Marine Agency</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mumbai</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4.5h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>High</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3.5/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>82%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>B</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-Sep-26</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Durban Port Agents</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Durban</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2.8h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Low</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4.4/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>94%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>A</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>31-Dec-26</td></tr></table></div></div>
      <div className="tp" id="pagt-tabsp-2" data-group="pagt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Active Assignments</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Port Agent</th><th>Port</th><th>Vessel</th><th>CC ID</th><th>Date</th><th>Crew Count</th><th>Stage</th><th>Status</th></tr></thead><tbody><tr><td>Singapore Maritime</td><td>Singapore</td><td>MV Pacific Star</td><td>CC-0034</td><td>05-May-26</td><td>2</td><td>Immigration</td><td><span className="b b-blue">In Progress</span></td></tr><tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>MV Dragon Bulk</td><td>CC-0033</td><td>08-May-26</td><td>1</td><td>Travel Pending</td><td><span className="b b-gold">Pending</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pagt-tabsp-3" data-group="pagt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Agent Contracts</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Agent</th><th>Port</th><th>Contract</th><th>Start</th><th>End</th><th>Standard Fee</th><th>Terms</th><th>Status</th></tr></thead><tbody><tr><td>Singapore Maritime</td><td>Singapore</td><td>PA-2024-001</td><td>01-Jan-24</td><td>31-Dec-26</td><td>$850/CC</td><td>All-inclusive</td><td><span className="b b-green">Active</span></td></tr><tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>PA-2024-002</td><td>01-Mar-24</td><td>28-Feb-26</td><td>$680/CC</td><td>Excl. hotel</td><td><span className="b b-gold">Expiring</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-leave' ? ' active' : ''}`} id="s-leave" style={{ display: activeScreen === 's-leave' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Leave requests managed by Crewing Officers. Crewing Manager approves extended leave and monitors MLC compliance.</div>
      
      <div className="tabs" id="leave-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'leave-tabsp', 'leave-tabsp-0')}>Dashboard</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'leave-tabsp', 'leave-tabsp-1')}>Pending Approval</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'leave-tabsp', 'leave-tabsp-2')}>On Leave</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'leave-tabsp', 'leave-tabsp-3')}>Calendar</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'leave-tabsp', 'leave-tabsp-4')}>MLC Compliance</button></div>
      <div className="tp" id="leave-tabsp-0" data-group="leave-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Dashboard</h3><div className="ca"><div className="ca"></div></div></div><div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Submitted By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>Pedro Garcia</td><td>AB</td><td>Annual</td><td>01-May-26</td><td>30-Jun-26</td><td>60</td><td>Anna Kim</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i></button> <button className="tbtn danger"><i className="fa-solid fa-xmark"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="leave-tabsp-1" data-group="leave-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pending Approval</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Leave Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>From</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>To</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Reliever</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Submitted By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>John Smith</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Annual</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Jul-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-Aug-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>61</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Michael Brown</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hans Mueller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Home</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Aug-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-Sep-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>61</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pedro Garcia</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Compassionate</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr></table></div></div>
      <div className="tp" id="leave-tabsp-2" data-group="leave-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>On Leave</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Leave Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Start</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>End</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Left</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Last Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Managed By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Return Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Annual</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Confirmed</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>38</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Monitoring</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Oleg Petrov</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Compassionate</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>03-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>17-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Confirmed</span></td></tr></table></div></div>
      <div className="tp" id="leave-tabsp-3" data-group="leave-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Calendar</h3><div style={{
          fontSize: "12px",
          color: "var(--text2)",
          marginTop: "10px"
        }}><p style={{
          marginBottom: "8px"
        }}><strong>May 2026 Leave Summary</strong></p><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Week</th><th>On Leave</th><th>Returning</th><th>Starting Leave</th><th>Net Change</th></tr></thead><tbody><tr><td>05-11 May</td><td>42</td><td>5</td><td>3</td><td><span style={{
          color: "#2ecc71"
        }}>-2</span></td></tr><tr><td>12-18 May</td><td>40</td><td>8</td><td>4</td><td><span style={{
          color: "#2ecc71"
        }}>-4</span></td></tr><tr><td>19-25 May</td><td>36</td><td>4</td><td>6</td><td><span style={{
          color: "#e84545"
        }}>+2</span></td></tr></tbody></table></div></div></div>
      <div className="tp" id="leave-tabsp-4" data-group="leave-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>MLC Compliance</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Crew</th><th>Min Leave (MLC)</th><th>Avg Leave Given</th><th>Overdue</th><th>Compliance</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>22</td><td>2.5 d/m</td><td>3.0 d/m</td><td>0</td><td>100%</td><td><span className="b b-green">Compliant</span></td></tr><tr><td>MV Dragon Bulk</td><td>21</td><td>2.5 d/m</td><td>2.8 d/m</td><td>0</td><td>100%</td><td><span className="b b-green">Compliant</span></td></tr><tr><td>MV Horizon</td><td>22</td><td>2.5 d/m</td><td>2.3 d/m</td><td>2</td><td>91%</td><td><span className="b b-gold">Review</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-medical' ? ' active' : ''}`} id="s-medical" style={{ display: activeScreen === 's-medical' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Medical records managed by Crewing Officers/HR. Crewing Manager monitors fitness status and approves medical repatriation decisions.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Fit</div><div className="sv">2,684</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clock"></i></div><div className="sl">PEME Due</div><div className="sv">34</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#e84545,#c0392b)",
          color: "#fff"
        }}><i className="fa-solid fa-triangle-exclamation"></i></div><div className="sl">Expired</div><div className="sv">19</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-stethoscope"></i></div><div className="sl">Active Cases</div><div className="sv">5</div><div className="ss"></div></div></div></div>
      <div className="tabs" id="medical-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'medical-tabsp', 'medical-tabsp-0')}>Overview</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'medical-tabsp', 'medical-tabsp-1')}>PEME</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'medical-tabsp', 'medical-tabsp-2')}>Medical Certs</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'medical-tabsp', 'medical-tabsp-3')}>Vaccinations</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'medical-tabsp', 'medical-tabsp-4')}>Active Cases</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'medical-tabsp', 'medical-tabsp-5')}>Repatriation</button></div>
      <div className="tp" id="medical-tabsp-0" data-group="medical-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Overview</h3><div className="ca"><div className="ca"></div></div></div><div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>PEME</th><th>Medical Cert</th><th>Fitness</th><th>Managed By</th><th>Actions</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>01-Jun-25</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Fit</span></td><td>Anna Kim</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="medical-tabsp-1" data-group="medical-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>PEME</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>PEME Date</th><th>Provider</th><th>Result</th><th>Valid Until</th><th>Status</th></tr></thead><tbody><tr><td>Michael Brown</td><td>Master</td><td>15-Apr-26</td><td>Manila Medical</td><td><span className="b b-green">Fit</span></td><td>15-Apr-28</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>01-Mar-26</td><td>Shanghai Medical</td><td><span className="b b-green">Fit</span></td><td>01-Mar-28</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="medical-tabsp-2" data-group="medical-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Medical Certs</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Cert Type</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>ENG1</td><td>MED-88231</td><td>01-Dec-25</td><td>01-Jun-27</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Pedro Garcia</td><td>AB</td><td>PEME</td><td>MED-91442</td><td>01-Oct-25</td><td>01-Oct-27</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="medical-tabsp-3" data-group="medical-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Vaccinations</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Vaccine</th><th>Date</th><th>Expiry</th><th>Required For</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>Yellow Fever</td><td>01-Jun-22</td><td>Life</td><td>West Africa</td><td><span className="b b-green">Valid</span></td></tr><tr><td>Raj Patel</td><td>2/O</td><td>Yellow Fever</td><td>15-Aug-23</td><td>Life</td><td>West Africa</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></div></div>
      <div className="tp" id="medical-tabsp-4" data-group="medical-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Active Cases</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Case ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Condition</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Reported</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Treatment</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost Est</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Doctor</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MED-0042</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Lower back injury</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Physiotherapy + rest</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Dr. Santos</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Under Treatment</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MED-0041</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hans Mueller</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Hypertension monitoring</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medication adjustment</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Dr. Petersen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#1976D2",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Monitoring</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MED-0040</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ahmed Hassan</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Oiler</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Dental emergency</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>28-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Root canal scheduled</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Port dentist</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Scheduled</span></td></tr></table></div></div>
      <div className="tp" id="medical-tabsp-5" data-group="medical-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Repatriation</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Case ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Reason</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Repatriation Date</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Route</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Insurance</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>REP-0018</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Horizon Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon Trader</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical emergency</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Singapore → London</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>P&I covered</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Transit</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>REP-0017</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>R. Santos</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Contract end (medical)</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>22-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Singapore → Manila</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Company</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Completed</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>REP-0016</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>K. Ngata</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Compassionate</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Durban → Auckland</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$3,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Company</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Completed</span></td></tr></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-provisions' ? ' active' : ''}`} id="s-provisions" style={{ display: activeScreen === 's-provisions' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crewing Manager monitors vessel provision requests and crew accommodation during transit. Can escalate delays to Fleet Director.</div>
      
      <div className="tabs" id="provisions-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'provisions-tabsp', 'provisions-tabsp-0')}>Provision Requests</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'provisions-tabsp', 'provisions-tabsp-1')}>Accommodation</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'provisions-tabsp', 'provisions-tabsp-2')}>Delays & Escalations</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'provisions-tabsp', 'provisions-tabsp-3')}>Budget</button></div>
      <div className="tp" id="provisions-tabsp-0" data-group="provisions-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Provision Requests</h3><div className="ca"><div className="ca"><button className="tbtn danger" onClick={() => openModal('m-escalateup')}><i className="fa-solid fa-arrow-up"></i> Escalate Delay</button></div></div></div><div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Request Date</th><th>Required By</th><th>Supplier</th><th>Status</th><th>Days Overdue</th><th>Actions</th></tr></thead><tbody><tr><td>MV Dragon Bulk</td><td>Fresh Provisions</td><td>25-Apr-26</td><td>28-Apr-26</td><td>Gulf Supplies LLC</td><td><span className="b b-red">Overdue</span></td><td><span style={{
          color: "#e84545",
          fontWeight: "700"
        }}>3 days</span></td><td><button className="tbtn danger" onClick={() => openModal('m-escalateup')}><i className="fa-solid fa-arrow-up"></i> Escalate</button></td></tr><tr><td>MV Pacific Star</td><td>Cabin Stores</td><td>28-Apr-26</td><td>05-May-26</td><td>S&P Marine</td><td><span className="b b-green">On Track</span></td><td>—</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>MV Atlantic Glory</td><td>Crew Accommodation (Transit)</td><td>27-Apr-26</td><td>10-May-26</td><td>Rotterdam Inn</td><td><span className="b b-blue">Booked</span></td><td>—</td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="provisions-tabsp-1" data-group="provisions-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Accommodation</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Port</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Hotel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Check-In</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Check-Out</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Nights</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Room Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost/Night</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Total</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Singapore</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Marina Bay Inn</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>John Smith + 3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Twin</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$120</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$480</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Booked</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Rotterdam</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Port Hotel</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei + 1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>16-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Single</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$110</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$220</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mumbai</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Harbour View</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>03-Jun-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Single</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$65</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$130</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#1976D2",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Requested</span></td></tr></table></div></div>
      <div className="tp" id="provisions-tabsp-2" data-group="provisions-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Delays & Escalations</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Item</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Required By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Supplier</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Overdue</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Impact</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Escalated To</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fresh provisions</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>05-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Local supplier</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crew welfare</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Superintendent</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Alt supplier contacted</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Overdue</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon Trader</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Safety equipment</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Marine Safety Co</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>7</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Compliance risk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>CM / DPA</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Emergency order placed</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Critical</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical supplies</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>28-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>PharmaMarine</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical readiness</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Superintendent</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Shipment tracking</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Transit</span></td></tr></table></div></div>
      <div className="tp" id="provisions-tabsp-3" data-group="provisions-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Budget</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Monthly Budget</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>YTD Spent</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Current Month</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Variance</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Per Crew/Day</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Industry Avg</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$18,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$72,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$17,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-$800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.20</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.50</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Under</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$17,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$74,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$19,100</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+$1,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.80</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.50</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Over</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$18,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$71,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$17,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-$200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.40</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.50</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>On Track</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$17,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$68,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$16,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>-$200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.10</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.50</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Under</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon Trader</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$17,500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$73,600</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$18,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>+$900</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.60</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8.50</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Slight Over</span></td></tr></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-complaints' ? ' active' : ''}`} id="s-complaints" style={{ display: activeScreen === 's-complaints' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Complaints received from crew/vessels. Crewing Manager reviews serious cases and decides escalation path.</div>
      
      <div className="tabs" id="complaints-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'complaints-tabsp', 'complaints-tabsp-0')}>Open Cases</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'complaints-tabsp', 'complaints-tabsp-1')}>Under Investigation</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'complaints-tabsp', 'complaints-tabsp-2')}>Resolved</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'complaints-tabsp', 'complaints-tabsp-3')}>Statistics</button></div>
      <div className="tp" id="complaints-tabsp-0" data-group="complaints-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Open Cases</h3><div className="ca"><div className="ca"></div></div></div><div className="tw"><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Category</th><th>Priority</th><th>Handled By</th><th>Escalated</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>GRV-0028</td><td>Pedro Garcia</td><td>MV Dragon Bulk</td><td>Working Hours</td><td><span className="b b-gold">Medium</span></td><td>Sarah Lee</td><td>—</td><td><span className="b b-blue">Open</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>GRV-0027</td><td>Anonymous</td><td>MV Horizon</td><td>Bullying</td><td><span className="b b-red">High</span></td><td>Sarah Lee</td><td><span className="b b-green">HR</span></td><td><span className="b b-gold">Investigating</span></td><td><button className="tbtn" onClick={() => openModal('m-cmreview')}><i className="fa-solid fa-eye"></i> Review</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="complaints-tabsp-1" data-group="complaints-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Under Investigation</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Case ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Category</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Priority</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Investigator</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Filed</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Open</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Findings</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>GRV-0027</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anonymous</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bullying</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>High</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>20-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Witness statements collected</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Progress</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>GRV-0025</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Li Wei</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Discrimination</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>23</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>HR Director consulted</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Progress</span></td></tr></table></div></div>
      <div className="tp" id="complaints-tabsp-2" data-group="complaints-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Resolved</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Case</th><th>Crew</th><th>Vessel</th><th>Category</th><th>Resolution</th><th>Closed</th><th>Days to Resolve</th></tr></thead><tbody><tr><td>GRV-0024</td><td>Li Wei</td><td>MV Atlantic</td><td>Food Quality</td><td>Catering improved</td><td>15-Apr-26</td><td>8</td></tr><tr><td>GRV-0022</td><td>Pedro Garcia</td><td>MV Dragon</td><td>Rest Hours</td><td>Watch schedule adjusted</td><td>01-Apr-26</td><td>5</td></tr></tbody></table></div></div>
      <div className="tp" id="complaints-tabsp-3" data-group="complaints-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Statistics</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Metric</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Current Quarter</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Previous Quarter</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Change</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>YTD Total</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Target</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Total Grievances Filed</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-33%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>30</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>{'<40/yr'}</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>On Track</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Avg Resolution Time</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.2 days</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12.5 days</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-34%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>{'<10 days'}</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Meeting</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Open Cases</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-40%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>{'<5'}</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Good</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Escalated to CM</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-50%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>{'<8/yr'}</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>On Track</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crew Satisfaction</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4.1/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3.8/5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>+7.9%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>>4.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Meeting</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Repeat Complaints</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>1</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>-67%</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Monitor</span></td></tr></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-discipline' ? ' active' : ''}`} id="s-discipline" style={{ display: activeScreen === 's-discipline' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Disciplinary cases initiated by Crewing Officers/Superintendents. Crewing Manager approves severe actions (dismissal, blacklisting).</div>
      
      <div className="tabs" id="discipline-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'discipline-tabsp', 'discipline-tabsp-0')}>Active Cases</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'discipline-tabsp', 'discipline-tabsp-1')}>Pending CM Decision</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'discipline-tabsp', 'discipline-tabsp-2')}>Warnings</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'discipline-tabsp', 'discipline-tabsp-3')}>Blacklist</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'discipline-tabsp', 'discipline-tabsp-4')}>History</button></div>
      <div className="tp" id="discipline-tabsp-0" data-group="discipline-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Active Cases</h3><div className="ca"><div className="ca"></div></div></div><div className="tw"><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Offence</th><th>Severity</th><th>Handled By</th><th>Proposed Action</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>DIS-0015</td><td>David Wong</td><td>MV Nordic</td><td>D&A Violation</td><td><span className="b b-red">Severe</span></td><td>Sarah Lee</td><td>Dismissal + Blacklist</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button> <button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="discipline-tabsp-1" data-group="discipline-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pending CM Decision</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Case ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Offence</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Severity</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Investigation</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Proposed Action</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Submitted By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DIS-0015</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>David Wong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>D&A Test Positive</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Major</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Complete</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Dismissal + blacklist</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Decide</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DIS-0014</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Marco Silva</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wiper</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Insubordination</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Moderate</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Complete</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Final written warning</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Decide</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DIS-0013</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anonymous crew</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Theft from stores</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Major</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pending evidence</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>TBD</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review Evidence</td></tr></table></div></div>
      <div className="tp" id="discipline-tabsp-2" data-group="discipline-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Warnings</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Case</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Issue Date</th><th>Expiry</th><th>Issued By</th></tr></thead><tbody><tr><td>DIS-0012</td><td>Marco Silva</td><td>OS</td><td>MV Atlantic</td><td>Written Warning</td><td>15-Mar-26</td><td>15-Mar-27</td><td>James Park</td></tr><tr><td>DIS-0010</td><td>Ahmed Hassan</td><td>Oiler</td><td>MV Dragon</td><td>Verbal Warning</td><td>01-Mar-26</td><td>01-Jun-26</td><td>Sarah Lee</td></tr></tbody></table></div></div>
      <div className="tp" id="discipline-tabsp-3" data-group="discipline-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Blacklist</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Crew</th><th>Rank</th><th>Nationality</th><th>Date</th><th>Reason</th><th>Decision By</th><th>Type</th></tr></thead><tbody><tr><td>David Wong</td><td>3/E</td><td>Malaysian</td><td>15-Mar-26</td><td>D&A Violation</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr><tr><td>Ivan Kozlov</td><td>AB</td><td>Russian</td><td>01-Feb-26</td><td>Desertion</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr></tbody></table></div></div>
      <div className="tp" id="discipline-tabsp-4" data-group="discipline-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>History</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Case ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Offence</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Date</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Action Taken</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Decided By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Appeal</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Outcome</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DIS-0012</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Ivan Kozlov</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Desertion</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-Feb-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Dismissed + blacklisted</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Manager</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>None</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Blacklisted</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DIS-0011</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>R. Santos</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fighting</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Jan-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Written warning</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>None</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Resolved</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DIS-0010</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>K. Ngata</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Late for watch x3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10-Dec-25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Verbal warning</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>None</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Resolved</span></td></tr></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-recruit' ? ' active' : ''}`} id="s-recruit" style={{ display: activeScreen === 's-recruit' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Recruitment handled by Crewing Officers & Manning Agencies. Crewing Manager defines recruitment strategy, approves hiring, and sets crew matrices.</div>
      <div className="row"><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#303F9F,#1A237E)",
          color: "#fff"
        }}><i className="fa-solid fa-user-plus"></i></div><div className="sl">Open Positions</div><div className="sv">18</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#1a8fe3,#1565c0)",
          color: "#fff"
        }}><i className="fa-solid fa-users"></i></div><div className="sl">Applicants</div><div className="sv">124</div><div className="ss"></div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#f39c12,#e67e22)",
          color: "#fff"
        }}><i className="fa-solid fa-clipboard-check"></i></div><div className="sl">Pending Approval</div><div className="sv">4</div><div className="ss">Hiring decisions</div></div></div><div className="c4"><div className="sc"><div className="si" style={{
          background: "linear-gradient(135deg,#2ecc71,#27ae60)",
          color: "#fff"
        }}><i className="fa-solid fa-check-circle"></i></div><div className="sl">Hired (MTD)</div><div className="sv">8</div><div className="ss"></div></div></div></div>
      <div className="tabs" id="recruit-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'recruit-tabsp', 'recruit-tabsp-0')}>Pipeline Overview</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'recruit-tabsp', 'recruit-tabsp-1')}>Open Positions</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'recruit-tabsp', 'recruit-tabsp-2')}>Agency Performance</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'recruit-tabsp', 'recruit-tabsp-3')}>Hiring Approvals</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'recruit-tabsp', 'recruit-tabsp-4')}>Strategy</button></div>
      <div className="tp" id="recruit-tabsp-0" data-group="recruit-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Pipeline Overview</h3><div className="ca"><div className="ca"><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-match')}><i className="fa-solid fa-robot"></i> AI Match</button></div></div></div><div className="tw"><table><thead><tr><th>Req ID</th><th>Vessel</th><th>Rank</th><th>Manning Agent</th><th>Candidates</th><th>Submitted By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>REQ-0042</td><td>MV Horizon</td><td>3/O</td><td>ABC Manning</td><td>8</td><td>Anna Kim</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="recruit-tabsp-1" data-group="recruit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Open Positions</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Req ID</th><th>Vessel</th><th>Rank</th><th>Source</th><th>Posted</th><th>Candidates</th><th>Priority</th><th>Status</th></tr></thead><tbody><tr><td>REQ-0042</td><td>MV Horizon</td><td>3/O</td><td>ABC Manning</td><td>20-Apr-26</td><td>8</td><td><span className="b b-gold">High</span></td><td><span className="b b-gold">Sourcing</span></td></tr><tr><td>REQ-0043</td><td>MV Dragon</td><td>C/E</td><td>All Agencies</td><td>25-Apr-26</td><td>3</td><td><span className="b b-red">Urgent</span></td><td><span className="b b-red">Critical</span></td></tr></tbody></table></div></div>
      <div className="tp" id="recruit-tabsp-2" data-group="recruit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Agency Performance</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Agency</th><th>Positions Filled</th><th>Avg Time</th><th>Rejection Rate</th><th>Quality</th><th>Cost/Hire</th></tr></thead><tbody><tr><td>ABC Manning</td><td>42</td><td>14 days</td><td>8%</td><td><span className="b b-green">9.2/10</span></td><td>$520</td></tr><tr><td>XYZ Crew Services</td><td>28</td><td>21 days</td><td>15%</td><td><span className="b b-gold">7.8/10</span></td><td>$480</td></tr></tbody></table></div></div>
      <div className="tp" id="recruit-tabsp-3" data-group="recruit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Hiring Approvals</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Req ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Candidate</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Agency</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Match Score</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Experience</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Submitted By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cost</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>REQ-0042</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Sung-Ho</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manila Crew Inc</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>94%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8 yrs</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sarah Lee</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$5,800/m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>REQ-0043</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Andrei Volkov</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>AB</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Odessa Maritime</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>88%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5 yrs</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Mark Chen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,000/m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>REQ-0044</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Jose Reyes</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Wiper</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Cebu Shipping</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>91%</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3 yrs</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Anna Kim</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,400/m</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr></table></div></div>
      <div className="tp" id="recruit-tabsp-4" data-group="recruit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Strategy</h3><div style={{
          fontSize: "12px",
          color: "var(--text2)",
          marginTop: "10px"
        }}><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Strategy Area</th><th>Current</th><th>Target</th><th>Action Plan</th><th>Owner</th><th>Status</th></tr></thead><tbody><tr><td>Filipino Officers</td><td>35%</td><td>40%</td><td>Increase ABC Manning allocation</td><td>Crewing Manager</td><td><span className="b b-blue">Active</span></td></tr><tr><td>Internal Promotions</td><td>20%</td><td>30%</td><td>Fast-track cadets program</td><td>Crewing Supt</td><td><span className="b b-gold">Planning</span></td></tr><tr><td>LNG Specialists</td><td>28</td><td>36</td><td>Partner with LNG training centers</td><td>Crewing Manager</td><td><span className="b b-blue">Active</span></td></tr></tbody></table></div></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-appraisal' ? ' active' : ''}`} id="s-appraisal" style={{ display: activeScreen === 's-appraisal' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Appraisals conducted by vessel Masters and Crewing Superintendents. Crewing Manager reviews results and approves promotion recommendations.</div>
      
      <div className="tabs" id="appraisal-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'appraisal-tabsp', 'appraisal-tabsp-0')}>Pending Review</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appraisal-tabsp', 'appraisal-tabsp-1')}>Completed</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appraisal-tabsp', 'appraisal-tabsp-2')}>Performance Reports</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'appraisal-tabsp', 'appraisal-tabsp-3')}>Promotions</button></div>
      <div className="tp" id="appraisal-tabsp-0" data-group="appraisal-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Pending Review</h3><div className="ca"><div className="ca"></div></div></div><div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Period</th><th>Score</th><th>Appraiser</th><th>Recommendation</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>Carlos Rivera</td><td>2/O</td><td>MV Pacific Star</td><td>Jan-Apr 26</td><td>8.2/10</td><td>Capt. Smith</td><td><span className="b b-green">Re-employ</span></td><td><span className="b b-blue">Reviewed</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="appraisal-tabsp-1" data-group="appraisal-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Completed</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Period</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Technical</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Leadership</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Safety</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Overall</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Outcome</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>John Smith</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Jul-Dec 25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9.2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Extended + bonus</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Peter Jensen</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Pacific Star</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Jul-Dec 25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.8</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.4</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Contract renewed</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Maria Lopez</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Nordic Wave</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Jul-Dec 25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9.2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.9</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Promotion recommended</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Bosun</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Jul-Dec 25</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>7.5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.0</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Satisfactory</td></tr></table></div></div>
      <div className="tp" id="appraisal-tabsp-2" data-group="appraisal-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Performance Reports</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Vessel</th><th>Avg Score</th><th>Top Performer</th><th>Lowest</th><th>Trend</th><th>Review By</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>8.4/10</td><td>John Smith (9.0)</td><td>OS Kim (7.2)</td><td><span style={{
          color: "#2ecc71"
        }}>▲ +0.3</span></td><td>Fleet Director</td></tr><tr><td>MV Dragon Bulk</td><td>7.8/10</td><td>C/E Petrov (8.6)</td><td>AB Silva (6.8)</td><td><span style={{
          color: "#f39c12"
        }}>— 0.0</span></td><td>Fleet Director</td></tr></tbody></table></div></div>
      <div className="tp" id="appraisal-tabsp-3" data-group="appraisal-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Promotions</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Current Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Proposed Rank</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Appraisal Score</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Experience</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Recommended By</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Cert Status</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>CM Decision</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.8/10</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12 yrs</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fleet Director</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>All valid</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Maria Lopez</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>C/E</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pool</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>9.1/10</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15 yrs</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>All valid</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Kim Jong</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2/O</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Pool</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>8.2/10</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>6 yrs</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Sr Crewing Officer</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>1 expiring</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approve / Reject</td></tr></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-insurance' ? ' active' : ''}`} id="s-insurance" style={{ display: activeScreen === 's-insurance' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Insurance policies and claims managed in coordination with HR and MD. Crewing Manager monitors crew insurance status.</div>
      
      <div className="tabs" id="insurance-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'insurance-tabsp', 'insurance-tabsp-0')}>Active Policies</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'insurance-tabsp', 'insurance-tabsp-1')}>Claims</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'insurance-tabsp', 'insurance-tabsp-2')}>P&I Cases</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'insurance-tabsp', 'insurance-tabsp-3')}>Premiums</button></div>
      <div className="tp" id="insurance-tabsp-0" data-group="insurance-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Active Policies</h3><div className="ca"><div className="ca"></div></div></div><div className="tw"><table><thead><tr><th>Policy No</th><th>Type</th><th>Provider</th><th>Coverage</th><th>Premium</th><th>End</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>INS-2026-001</td><td>Crew P&I</td><td>Gard P&I</td><td>$5M/crew</td><td>$248K/yr</td><td>31-Dec-26</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div></div>
      </div>
      <div className="tp" id="insurance-tabsp-1" data-group="insurance-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Claims</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Claim ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Crew</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Incident Date</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Amount</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Provider</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Filed</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Paid</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CLM-0028</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Carlos Rivera</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Injury</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Gard P&I</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Processing</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CLM-0027</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Horizon Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Repatriation</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon Trader</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Gard P&I</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>02-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>—</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Under Review</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CLM-0026</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>K. Ngata</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>10-Mar-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$3,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>West of England</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>12-Mar-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$3,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Paid</span></td></tr></table></div></div>
      <div className="tp" id="insurance-tabsp-2" data-group="insurance-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>P&I Cases</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Case ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Vessel</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Type</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Incident</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Amount</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>P&I Club</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Deductible</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Filed</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Handler</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>PI-2026-004</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon Trader</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medical Repatriation</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Master emergency medevac</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$8,200</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Gard</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,000</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>02-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>J. Harris</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Open</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>PI-2026-003</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Dragon Bulk</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Crew Injury</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Back injury during mooring</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$2,400</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Gard</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$500</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>18-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>M. Santos</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Open</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>PI-2026-002</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Atlantic</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Personal Effects</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Lost baggage during crew change</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$1,800</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Gard</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>$250</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>15-Mar-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>J. Harris</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Settled</span></td></tr></table></div></div>
      <div className="tp" id="insurance-tabsp-3" data-group="insurance-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Premiums</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Policy</th><th>Provider</th><th>Annual Premium</th><th>Paid</th><th>Next Payment</th><th>Coverage</th><th>Status</th></tr></thead><tbody><tr><td>Crew P&I</td><td>Gard P&I</td><td>$248,000</td><td>$124,000</td><td>01-Jul-26</td><td>$5M/crew</td><td><span className="b b-green">Active</span></td></tr><tr><td>Crew H&M</td><td>Skuld</td><td>$86,000</td><td>$43,000</td><td>01-Jul-26</td><td>$1M/incident</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-policy' ? ' active' : ''}`} id="s-policy" style={{ display: activeScreen === 's-policy' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-book"></i> <strong>Crewing Manager Responsibility:</strong> Develop, implement, and update crewing policies and standard operating procedures. MLC 2006 compliance management.</div>
      <div className="tabs" id="pol-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'pol-tabsp', 'pol-tabsp-0')}>Active Policies</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pol-tabsp', 'pol-tabsp-1')}>SOP Library</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pol-tabsp', 'pol-tabsp-2')}>MLC Compliance</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pol-tabsp', 'pol-tabsp-3')}>Policy Changes</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'pol-tabsp', 'pol-tabsp-4')}>Regulatory Updates</button></div>
      <div className="tp" id="pol-tabsp-0" data-group="pol-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Active Crewing Policies</h3><div className="ca"><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-policy')}><i className="fa-solid fa-plus"></i> New Policy</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div>
      <div className="tw"><table><thead><tr><th>Policy ID</th><th>Title</th><th>Category</th><th>Version</th><th>Effective</th><th>Review Due</th><th>Owner</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>POL-001</td><td>Crew Selection & Recruitment Policy</td><td>Recruitment</td><td>v3.2</td><td>01-Jan-26</td><td>01-Jan-27</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-policy')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>POL-002</td><td>Crew Change Procedure</td><td>Operations</td><td>v4.0</td><td>01-Mar-26</td><td>01-Mar-27</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-policy')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>POL-003</td><td>MLC 2006 Compliance Framework</td><td>Regulatory</td><td>v2.1</td><td>15-Feb-26</td><td>15-Aug-26</td><td>Crewing Manager</td><td><span className="b b-gold">Review Due</span></td><td><button className="tbtn" onClick={() => openModal('m-policy')}><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>POL-004</td><td>Manning Agency Engagement Policy</td><td>Agencies</td><td>v1.5</td><td>01-Apr-26</td><td>01-Apr-27</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => openModal('m-policy')}><i className="fa-solid fa-pen"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="pol-tabsp-1" data-group="pol-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>SOP Library</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>SOP ID</th><th>Title</th><th>Category</th><th>Version</th><th>Effective</th><th>Owner</th><th>Status</th></tr></thead><tbody><tr><td>SOP-001</td><td>Crew Change Procedure</td><td>Operations</td><td>v4.0</td><td>01-Mar-26</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td></tr><tr><td>SOP-002</td><td>Pre-Joining Checklist</td><td>Operations</td><td>v3.1</td><td>15-Feb-26</td><td>Crewing Supt</td><td><span className="b b-green">Active</span></td></tr><tr><td>SOP-003</td><td>Document Verification</td><td>Compliance</td><td>v2.5</td><td>01-Jan-26</td><td>Doc Controller</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pol-tabsp-2" data-group="pol-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>MLC 2006 Compliance Dashboard</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Title</th><th>Requirement</th><th>Implementation</th><th>Last Audit</th><th>Status</th></tr></thead><tbody><tr><td>Title 1</td><td>Min age, medical, training</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr><tr><td>Title 2</td><td>Employment agreements</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr><tr><td>Title 3</td><td>Accommodation, food, catering</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr><tr><td>Title 4</td><td>Health, medical, welfare</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr><tr><td>Title 5</td><td>Compliance & enforcement</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pol-tabsp-3" data-group="pol-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Policy Change Log</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Date</th><th>Policy</th><th>Change</th><th>Version</th><th>Approved By</th><th>Status</th></tr></thead><tbody><tr><td>01-Apr-26</td><td>Manning Agency Policy</td><td>Updated fee structure</td><td>v1.5</td><td>Crewing Manager</td><td><span className="b b-green">Approved</span></td></tr><tr><td>01-Mar-26</td><td>Crew Change Procedure</td><td>Added COVID protocol update</td><td>v4.0</td><td>Crewing Manager</td><td><span className="b b-green">Approved</span></td></tr></tbody></table></div></div>
      <div className="tp" id="pol-tabsp-4" data-group="pol-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Regulatory Updates</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Date</th><th>Source</th><th>Subject</th><th>Impact</th><th>Action Required</th><th>Status</th></tr></thead><tbody><tr><td>15-Apr-26</td><td>IMO</td><td>STCW Manila Amendments 2026</td><td><span className="b b-gold">Medium</span></td><td>Update training matrix</td><td><span className="b b-blue">Reviewing</span></td></tr><tr><td>01-Apr-26</td><td>ILO</td><td>MLC 2006 Amendment — rest hours</td><td><span className="b b-red">High</span></td><td>Update rest hour monitoring</td><td><span className="b b-gold">In Progress</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-comms' ? ' active' : ''}`} id="s-comms" style={{ display: activeScreen === 's-comms' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Crew communication managed by Crewing Officers. Crewing Manager issues company-wide notices, directives, and policy circulars.</div>
      <div className="tabs" id="comm-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'comm-tabsp', 'comm-tabsp-0')}>Notices & Circulars</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'comm-tabsp', 'comm-tabsp-1')}>Directives</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'comm-tabsp', 'comm-tabsp-2')}>Messages</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'comm-tabsp', 'comm-tabsp-3')}>Templates</button></div>
      <div className="tp" id="comm-tabsp-0" data-group="comm-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Notices & Circulars</h3><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-notice')}><i className="fa-solid fa-plus"></i> Issue Notice</button></div></div>
      <div className="tw"><table><thead><tr><th>Notice ID</th><th>Subject</th><th>Type</th><th>Target</th><th>Issued</th><th>Read</th><th>Priority</th><th>Actions</th></tr></thead><tbody><tr><td>NTC-0089</td><td>Updated COVID protocols</td><td>Circular</td><td>All Vessels</td><td>28-Apr-26</td><td>38/48</td><td><span className="b b-gold">Important</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>NTC-0088</td><td>New CBA wage rates</td><td>Notice</td><td>All Crew</td><td>25-Apr-26</td><td>1,204/2,847</td><td><span className="b b-blue">Normal</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="comm-tabsp-1" data-group="comm-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Crewing Manager Directives</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Directive</th><th>Subject</th><th>Target</th><th>Issued</th><th>Acknowledged</th><th>Status</th></tr></thead><tbody><tr><td>DIR-0015</td><td>Updated CBA wage implementation</td><td>All Staff</td><td>25-Apr-26</td><td>8/12</td><td><span className="b b-blue">Active</span></td></tr><tr><td>DIR-0014</td><td>PSC readiness — all vessels review</td><td>Crewing Officers</td><td>20-Apr-26</td><td>4/4</td><td><span className="b b-green">Completed</span></td></tr></tbody></table></div></div>
      <div className="tp" id="comm-tabsp-2" data-group="comm-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Direct Messages</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>From/To</th><th>Subject</th><th>Date</th><th>Read</th><th>Priority</th><th>Actions</th></tr></thead><tbody><tr><td>→ Fleet Director</td><td>Q3 manning budget review</td><td>28-Apr-26</td><td><span className="b b-green">Read</span></td><td><span className="b b-blue">Normal</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>← DPA</td><td>ISM audit crew documentation</td><td>27-Apr-26</td><td><span className="b b-green">Read</span></td><td><span className="b b-red">High</span></td><td><button className="tbtn"><i className="fa-solid fa-reply"></i> Reply</button></td></tr></tbody></table></div></div>
      <div className="tp" id="comm-tabsp-3" data-group="comm-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Message Templates</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Template</th><th>Category</th><th>Used</th><th>Last Updated</th><th>Actions</th></tr></thead><tbody><tr><td>Crew Change Notification</td><td>Operations</td><td>142 times</td><td>01-Mar-26</td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>Contract Extension Offer</td><td>HR</td><td>68 times</td><td>15-Feb-26</td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>Training Enrollment</td><td>Training</td><td>89 times</td><td>01-Jan-26</td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-reports' ? ' active' : ''}`} id="s-reports" style={{ display: activeScreen === 's-reports' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-chart-pie"></i> Comprehensive reporting and analytics for strategic decision-making.</div>
      <div className="tabs" id="rpt-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'rpt-tabsp', 'rpt-tabsp-0')}>Dashboard</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rpt-tabsp', 'rpt-tabsp-1')}>Standard Reports</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rpt-tabsp', 'rpt-tabsp-2')}>Custom Reports</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rpt-tabsp', 'rpt-tabsp-3')}>Scheduled</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'rpt-tabsp', 'rpt-tabsp-4')}>KPI</button></div>
      <div className="tp" id="rpt-tabsp-0" data-group="rpt-tabsp" style={{
          display: "block"
        }}>
      <div className="row">
      <div className="c3"><div className="card"><div className="ch"><h3>Manning Reports</h3><div className="ca"></div></div><div style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Fleet Manning Status</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Manning Gap Analysis</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Crew Change Summary</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Agency Performance</button></div></div></div>
      <div className="c3"><div className="card"><div className="ch"><h3>Compliance Reports</h3><div className="ca"></div></div><div style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Certificate Expiry</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Flag State Compliance</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> MLC Compliance</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> PSC Deficiencies</button></div></div></div>
      <div className="c3"><div className="card"><div className="ch"><h3>Financial Reports</h3><div className="ca"></div></div><div style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Crew Cost per Vessel</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Travel Budget</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Training Budget</button><button className="tbtn" style={{
          width: "100%",
          justifyContent: "flex-start"
        }}><i className="fa-solid fa-file-lines"></i> Agency Fees</button></div></div></div>
      </div></div>
      <div className="tp" id="rpt-tabsp-1" data-group="rpt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Standard Reports</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Report</th><th>Category</th><th>Frequency</th><th>Last Run</th><th>Format</th><th>Actions</th></tr></thead><tbody><tr><td>Fleet Manning Status</td><td>Manning</td><td>Weekly</td><td>28-Apr-26</td><td>PDF/Excel</td><td><button className="tbtn"><i className="fa-solid fa-play"></i> Run</button></td></tr><tr><td>Certificate Expiry Report</td><td>Compliance</td><td>Monthly</td><td>01-Apr-26</td><td>PDF/Excel</td><td><button className="tbtn"><i className="fa-solid fa-play"></i> Run</button></td></tr><tr><td>Crew Cost per Vessel</td><td>Finance</td><td>Monthly</td><td>01-Apr-26</td><td>Excel</td><td><button className="tbtn"><i className="fa-solid fa-play"></i> Run</button></td></tr></tbody></table></div></div>
      <div className="tp" id="rpt-tabsp-2" data-group="rpt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Custom Report Builder</h3><div style={{
          fontSize: "12px",
          color: "var(--text2)",
          marginTop: "10px"
        }}><p>Build custom reports with drag-and-drop fields:</p><div style={{
          display: "flex",
          gap: "8px",
          marginTop: "8px",
          flexWrap: "wrap"
        }}><button className="tbtn"><i className="fa-solid fa-user"></i> Crew Fields</button><button className="tbtn"><i className="fa-solid fa-ship"></i> Vessel Fields</button><button className="tbtn"><i className="fa-solid fa-certificate"></i> Cert Fields</button><button className="tbtn"><i className="fa-solid fa-money-bill"></i> Financial Fields</button></div><button className="tbtn pri" style={{
          marginTop: "12px"
        }}><i className="fa-solid fa-plus"></i> Create Report</button></div></div></div>
      <div className="tp" id="rpt-tabsp-3" data-group="rpt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Scheduled Reports</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Report</th><th>Frequency</th><th>Recipients</th><th>Next Run</th><th>Format</th><th>Status</th></tr></thead><tbody><tr><td>Weekly Manning Summary</td><td>Weekly (Mon)</td><td>CM, Fleet Dir</td><td>05-May-26</td><td>PDF</td><td><span className="b b-green">Active</span></td></tr><tr><td>Monthly Crew Cost</td><td>Monthly (1st)</td><td>CM, MD, Finance</td><td>01-Jun-26</td><td>Excel</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="rpt-tabsp-4" data-group="rpt-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>KPI Dashboard</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>KPI</th><th>Target</th><th>Actual</th><th>Trend</th><th>Status</th></tr></thead><tbody><tr><td>Manning Coverage</td><td>98%</td><td>96.2%</td><td><span style={{
          color: "#f39c12"
        }}>— flat</span></td><td><span className="b b-gold">Below</span></td></tr><tr><td>Crew Change on Time</td><td>95%</td><td>92%</td><td><span style={{
          color: "#2ecc71"
        }}>▲ improving</span></td><td><span className="b b-gold">Below</span></td></tr><tr><td>Cert Compliance</td><td>100%</td><td>99.8%</td><td><span style={{
          color: "#2ecc71"
        }}>▲ improving</span></td><td><span className="b b-green">On Target</span></td></tr><tr><td>Budget Variance</td><td>±5%</td><td>+3.2%</td><td><span style={{
          color: "#f39c12"
        }}>— flat</span></td><td><span className="b b-green">Within</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-match' ? ' active' : ''}`} id="s-ai-match" style={{ display: activeScreen === 's-ai-match' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-brain"></i> AI-powered crew matching — find optimal candidates based on qualifications, experience, and vessel requirements. Strategic tool for Crewing Manager recruitment decisions.</div>
      <div className="row"><div className="c2"><div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-brain" style={{
          color: "#a855f7"
        }}></i> AI Matching Engine</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="form-row"><div className="fg"><label className="fl">Vessel</label><select className="fi"><option value="">— Select —</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div></div>
         <div className="form-row"><div className="fg"><label className="fl">Rank/Position</label><select className="fi"><option value="">— Select —</option><option>Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>4th Engineer</option><option>Bosun</option><option>AB</option><option>OS</option></select></div></div>
         <div className="form-row"><div className="fg"><label className="fl">Vessel Type Experience</label><select className="fi"><option value="">— Select —</option><option>Any</option><option>Bulk Carrier</option><option>Tanker</option><option>Container</option><option>LNG</option><option>Offshore</option></select></div></div>
         <div className="form-row"><div className="fg"><label className="fl">Preferred Nationality</label><select className="fi"><option value="">— Select —</option><option>Any</option><option>British</option><option>Filipino</option><option>Indian</option><option>Russian</option><option>Chinese</option><option>Greek</option><option>Turkish</option><option>Ukrainian</option></select></div></div>
         <div className="form-row"><div className="fg"><label className="fl">Min Sea Service (months)</label><input type="number" className="fi" placeholder="36" /></div></div>
         <div className="fg"><label className="fl">Additional Requirements</label><textarea className="fi" rows="3" placeholder="ECDIS, DP, specific trade area..."></textarea></div>
         <button className="tbtn pri" style={{
          width: "100%",
          justifyContent: "center",
          padding: "10px"
        }}><i className="fa-solid fa-wand-magic-sparkles"></i> Run AI Matching</button>
         </div></div>
         <div className="c2"><div className="card"><div className="ch"><h3>AI Match Results</h3><div className="ca"><span className="ai-tag"><i className="fa-solid fa-robot"></i> 5 Matches</span></div></div>
         <div className="tw"><table><thead><tr><th>#</th><th>Candidate</th><th>Score</th><th>Experience</th><th>Available</th><th>Agency</th><th>Action</th></tr></thead><tbody><tr><td>1</td><td><strong>Michael Brown</strong></td><td><span style={{
          color: "#2ecc71",
          fontWeight: "700"
        }}>94%</span></td><td>18 yrs</td><td><span className="b b-green">Now</span></td><td>Direct</td><td><button className="tbtn green"><i className="fa-solid fa-check"></i> Approve</button></td></tr><tr><td>2</td><td><strong>James Wilson</strong></td><td><span style={{
          color: "#2ecc71",
          fontWeight: "700"
        }}>89%</span></td><td>15 yrs</td><td><span className="b b-green">Now</span></td><td>ABC Manning</td><td><button className="tbtn green"><i className="fa-solid fa-check"></i> Approve</button></td></tr><tr><td>3</td><td><strong>Kim Sung-Ho</strong></td><td><span style={{
          color: "#f39c12",
          fontWeight: "700"
        }}>82%</span></td><td>12 yrs</td><td><span className="b b-gold">30 May</span></td><td>XYZ Crew</td><td><button className="tbtn green"><i className="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div>
         </div></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-cert' ? ' active' : ''}`} id="s-ai-cert" style={{ display: activeScreen === 's-ai-cert' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-wand-magic-sparkles"></i> Predict certificate expiry risks and recommend proactive renewal schedules.</div>
      <div className="row"><div className="c2"><div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-wand-magic-sparkles" style={{
          color: "#a855f7"
        }}></i> Prediction Engine</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="fg"><label className="fl">Scope</label><select className="fi"><option value="">— Select —</option><option>All Fleet</option><option>Selected Vessel</option><option>Selected Crew</option></select></div>
         <div className="fg"><label className="fl">Window</label><select className="fi"><option value="">— Select —</option><option>30 days</option><option>60 days</option><option>90 days</option><option>180 days</option><option>12 months</option></select></div>
         <div className="fg"><label className="fl">Certificate Types</label><select className="fi"><option value="">— Select —</option><option>All</option><option>STCW CoC</option><option>STCW CoP</option><option>Flag</option><option>Medical</option><option>GMDSS</option></select></div>
         <button className="tbtn pri" style={{
          width: "100%",
          justifyContent: "center",
          padding: "10px"
        }}><i className="fa-solid fa-chart-line"></i> Generate Predictions</button>
         </div></div>
         <div className="c2"><div className="card"><div className="ch"><h3>Results</h3><div className="ca"><span className="ai-tag"><i className="fa-solid fa-robot"></i> 28 Risks</span></div></div>
         <div style={{
          marginBottom: "10px"
        }}><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>High Risk</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "30%",
          background: "var(--danger)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--danger)"
        }}>8 — likely to expire before renewal</span></div>
         <div style={{
          marginBottom: "10px"
        }}><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>Medium Risk</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "45%",
          background: "var(--warn)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--warn)"
        }}>12 — tight timeline</span></div>
         <div><span style={{
          fontSize: "11px",
          color: "var(--text2)"
        }}>Low Risk</span><div className="progress-bar"><div className="progress-fill" style={{
          width: "20%",
          background: "var(--success)"
        }}></div></div><span style={{
          fontSize: "10px",
          color: "var(--success)"
        }}>8 — manageable</span></div>
         <hr className="section-divider" />
         <div className="tw"><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Risk</th><th>Budget Impact</th><th>Action</th></tr></thead><tbody><tr><td>Ahmed Khan</td><td>STCW BST</td><td>28-Apr-26</td><td><span className="b b-red">High</span></td><td>$1,200</td><td>Immediate enrollment</td></tr><tr><td>Raj Patel</td><td>GMDSS</td><td>01-Jun-26</td><td><span className="b b-gold">Medium</span></td><td>$800</td><td>Schedule by 01-May</td></tr></tbody></table></div>
         </div></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-rotation' ? ' active' : ''}`} id="s-ai-rotation" style={{ display: activeScreen === 's-ai-rotation' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-rotate"></i> Optimize crew rotation schedules to minimize costs, reduce fatigue, and maintain compliance.</div>
      <div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-rotate" style={{
          color: "#a855f7"
        }}></i> Rotation Optimizer</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="row"><div className="c3"><div className="fg"><label className="fl">Focus</label><select className="fi"><option value="">— Select —</option><option>Cost Minimization</option><option>Fatigue Reduction</option><option>Balanced</option><option>Compliance First</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Fleet</label><select className="fi"><option value="">— Select —</option><option>All Vessels</option><option>Bulk Carriers</option><option>Tankers</option><option>Container</option><option>LNG</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Horizon</label><select className="fi"><option value="">— Select —</option><option>3 months</option><option>6 months</option><option>12 months</option></select></div></div></div>
         <button className="tbtn pri" style={{
          padding: "10px 24px"
        }}><i className="fa-solid fa-cogs"></i> Optimize</button>
         <hr className="section-divider" />
         <div className="row"><div className="c3"><div className="sc"><div className="sl">COST SAVINGS</div><div className="sv" style={{
          color: "#2ecc71"
        }}>$42.8K</div><div className="ss">vs current</div></div></div>
         <div className="c3"><div className="sc"><div className="sl">FATIGUE INDEX</div><div className="sv" style={{
          color: "var(--brand-light)"
        }}>-15%</div><div className="ss">Improvement</div></div></div>
         <div className="c3"><div className="sc"><div className="sl">COMPLIANCE</div><div className="sv" style={{
          color: "#2ecc71"
        }}>100%</div><div className="ss">MLC met</div></div></div></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-wage' ? ' active' : ''}`} id="s-ai-wage" style={{ display: activeScreen === 's-ai-wage' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-scale-balanced"></i> Benchmark wages against industry standards and CBA rates. Strategic tool for salary policy decisions.</div>
      <div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-scale-balanced" style={{
          color: "#a855f7"
        }}></i> Wage Benchmarking</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="row"><div className="c3"><div className="fg"><label className="fl">Benchmark</label><select className="fi"><option value="">— Select —</option><option>Industry Average</option><option>ITF CBA</option><option>IBF CBA</option><option>Regional Market</option><option>Top Quartile</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Rank</label><select className="fi"><option value="">— Select —</option><option>All Ranks</option><option>Officers Only</option><option>Ratings Only</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Vessel Type</label><select className="fi"><option value="">— Select —</option><option>All</option><option>Bulk</option><option>Tanker</option><option>Container</option><option>LNG</option></select></div></div></div>
         <button className="tbtn pri" style={{
          padding: "10px 24px"
        }}><i className="fa-solid fa-chart-bar"></i> Run Benchmark</button>
         <hr className="section-divider" />
         <div className="tw"><table><thead><tr><th>Rank</th><th>Your Rate</th><th>Industry</th><th>CBA Min</th><th>Difference</th><th>Action</th></tr></thead><tbody><tr><td>Master</td><td>$12,500</td><td>$13,200</td><td>$10,800</td><td><span style={{
          color: "#e84545"
        }}>-5.3%</span></td><td>Consider increase</td></tr><tr><td>C/E</td><td>$10,800</td><td>$10,500</td><td>$8,900</td><td><span style={{
          color: "#2ecc71"
        }}>+2.9%</span></td><td>Within range</td></tr><tr><td>AB</td><td>$1,800</td><td>$1,750</td><td>$1,500</td><td><span style={{
          color: "#2ecc71"
        }}>+2.9%</span></td><td>Competitive</td></tr></tbody></table></div>
         </div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-gap' ? ' active' : ''}`} id="s-ai-gap" style={{ display: activeScreen === 's-ai-gap' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-puzzle-piece"></i> Identify fleet-wide competency gaps. Budget implications for Crewing Manager training decisions.</div>
      <div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-puzzle-piece" style={{
          color: "#a855f7"
        }}></i> Competency Gap Analysis</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="row"><div className="c3"><div className="fg"><label className="fl">Scope</label><select className="fi"><option value="">— Select —</option><option>Full Fleet</option><option>By Vessel</option><option>By Department</option><option>By Rank</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Framework</label><select className="fi"><option value="">— Select —</option><option>STCW</option><option>Company Standards</option><option>ISM Code</option><option>Flag State</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Include</label><select className="fi"><option value="">— Select —</option><option>All</option><option>Technical Only</option><option>Safety Only</option><option>Leadership Only</option></select></div></div></div>
         <button className="tbtn pri" style={{
          padding: "10px 24px"
        }}><i className="fa-solid fa-magnifying-glass-chart"></i> Analyze</button>
         <hr className="section-divider" />
         <div className="row"><div className="c4"><div className="sc"><div className="sl">GAPS</div><div className="sv" style={{
          color: "#e84545"
        }}>47</div></div></div>
         <div className="c4"><div className="sc"><div className="sl">CRITICAL</div><div className="sv" style={{
          color: "#e84545"
        }}>8</div></div></div>
         <div className="c4"><div className="sc"><div className="sl">TRAINING NEEDED</div><div className="sv" style={{
          color: "#f39c12"
        }}>23</div></div></div>
         <div className="c4"><div className="sc"><div className="sl">BUDGET IMPACT</div><div className="sv" style={{
          color: "var(--brand-light)"
        }}>$68K</div></div></div></div>
         <div className="tw"><table><thead><tr><th>Area</th><th>Gaps</th><th>Critical</th><th>Cost</th><th>Priority</th><th>Action</th></tr></thead><tbody><tr><td>ECDIS</td><td>12</td><td><span className="b b-red">4</span></td><td>$18K</td><td><span className="b b-red">High</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve Training</button></td></tr><tr><td>High Voltage</td><td>8</td><td><span className="b b-gold">2</span></td><td>$12K</td><td><span className="b b-gold">Medium</span></td><td><button className="tbtn green" onClick={() => openModal('m-approve')}><i className="fa-solid fa-check"></i> Approve Training</button></td></tr></tbody></table></div>
         </div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-travel' ? ' active' : ''}`} id="s-ai-travel" style={{ display: activeScreen === 's-ai-travel' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-route"></i> Optimize travel routes and bookings. Strategic budget tool for Crewing Manager.</div>
      <div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-route" style={{
          color: "#a855f7"
        }}></i> Travel Optimizer</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="row"><div className="c3"><div className="fg"><label className="fl">Mode</label><select className="fi"><option value="">— Select —</option><option>Lowest Cost</option><option>Fastest</option><option>Best Value</option><option>Group Booking</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Port</label><select className="fi"><option value="">— Select —</option><option>Singapore</option><option>Rotterdam</option><option>Dubai</option><option>Fujairah</option><option>Houston</option><option>Shanghai</option><option>Mumbai</option><option>Manila</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Crew Count</label><input type="number" className="fi" placeholder="4" /></div></div></div>
         <div className="form-row"><div className="fg"><label className="fl">Origins</label><input type="text" className="fi" placeholder="Manila, Mumbai, London" /></div></div>
         <button className="tbtn pri" style={{
          padding: "10px 24px"
        }}><i className="fa-solid fa-magnifying-glass-dollar"></i> Find Routes</button>
         <hr className="section-divider" />
         <div className="row"><div className="c3"><div className="sc"><div className="sl">CURRENT</div><div className="sv">$8,420</div></div></div>
         <div className="c3"><div className="sc"><div className="sl">OPTIMIZED</div><div className="sv" style={{
          color: "#2ecc71"
        }}>$6,180</div></div></div>
         <div className="c3"><div className="sc"><div className="sl">SAVINGS</div><div className="sv" style={{
          color: "#2ecc71"
        }}>$2,240</div><div className="ss">26.6%</div></div></div></div>
         <div className="tw"><table><thead><tr><th>Crew</th><th>Route</th><th>Airline</th><th>Cost</th><th>Saving</th><th>Action</th></tr></thead><tbody><tr><td>Michael Brown</td><td>LHR→IST→SIN</td><td>Turkish</td><td>$1,280</td><td><span style={{
          color: "#2ecc71"
        }}>$570</span></td><td><button className="tbtn green"><i className="fa-solid fa-check"></i> Approve</button></td></tr></tbody></table></div>
         </div>
      </div>
      
      <div className={`screen${activeScreen === 's-ai-forecast' ? ' active' : ''}`} id="s-ai-forecast" style={{ display: activeScreen === 's-ai-forecast' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-chart-line"></i> Predict crew requirements. Strategic planning tool for budget and recruitment decisions.</div>
      <div className="card ai-glow"><div className="ch"><h3><i className="fa-solid fa-chart-line" style={{
          color: "#a855f7"
        }}></i> Manning Forecast</h3><span className="ai-tag"><i className="fa-solid fa-robot"></i> AI POWERED</span></div>
         <div className="row"><div className="c3"><div className="fg"><label className="fl">Period</label><select className="fi"><option value="">— Select —</option><option>3 months</option><option>6 months</option><option>12 months</option><option>24 months</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Fleet</label><select className="fi"><option value="">— Select —</option><option>All</option><option>Bulk</option><option>Tanker</option><option>Container</option><option>LNG</option></select></div></div>
         <div className="c3"><div className="fg"><label className="fl">Scenario</label><select className="fi"><option value="">— Select —</option><option>Base Case</option><option>Fleet Growth (+5)</option><option>Fleet Reduction (-3)</option><option>Trade Change</option></select></div></div></div>
         <button className="tbtn pri" style={{
          padding: "10px 24px"
        }}><i className="fa-solid fa-chart-line"></i> Generate Forecast</button>
         <hr className="section-divider" />
         <div className="row"><div className="c4"><div className="sc"><div className="sl">CURRENT</div><div className="sv">1,892</div></div></div>
         <div className="c4"><div className="sc"><div className="sl">FORECAST (6M)</div><div className="sv" style={{
          color: "var(--brand-light)"
        }}>1,964</div><div className="ss">+72 needed</div></div></div>
         <div className="c4"><div className="sc"><div className="sl">ATTRITION</div><div className="sv" style={{
          color: "#f39c12"
        }}>8.2%</div></div></div>
         <div className="c4"><div className="sc"><div className="sl">RECRUIT NEED</div><div className="sv" style={{
          color: "#e84545"
        }}>156</div><div className="ss">12 months</div></div></div></div>
         <div className="tw"><table><thead><tr><th>Rank</th><th>Current</th><th>Needed</th><th>Gap</th><th>Budget</th><th>Plan</th></tr></thead><tbody><tr><td>Master</td><td>48</td><td>52</td><td><span className="b b-red">+4</span></td><td>$150K</td><td>2 internal + 2 external</td></tr><tr><td>AB</td><td>192</td><td>208</td><td><span className="b b-red">+16</span></td><td>$48K</td><td>Manning agent recruitment</td></tr></tbody></table></div>
         </div>
      </div>
      
      <div className={`screen${activeScreen === 's-escalation' ? ' active' : ''}`} id="s-escalation" style={{ display: activeScreen === 's-escalation' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Inter-portal escalation management — Crewing Manager is final escalation authority for crew-related decisions. Escalates to MD for budget overrides.</div>
      <div style={{
          display: "flex",
          gap: "6px",
          flexWrap: "wrap",
          marginBottom: "12px"
        }}>
        <span className="b b-gold"><i className="fa-solid fa-crown"></i> MD Director</span>
        <span className="b b-blue"><i className="fa-solid fa-ship"></i> Fleet Director</span>
        <span className="b b-green"><i className="fa-solid fa-users"></i> HR Director</span>
        <span className="b b-orange"><i className="fa-solid fa-shield-halved"></i> DPA</span>
        <span className="b b-red"><i className="fa-solid fa-fire-extinguisher"></i> Safety</span>
        <span className="b b-purple"><i className="fa-solid fa-clipboard-check"></i> QHSE</span>
        <span className="b b-teal"><i className="fa-solid fa-gear"></i> Technical</span>
        <span className="b b-gray"><i className="fa-solid fa-anchor"></i> Vessels</span>
      </div>
      <div className="tabs" id="esc-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'esc-tabsp', 'esc-tabsp-0')}>All</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'esc-tabsp', 'esc-tabsp-1')}>Outgoing</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'esc-tabsp', 'esc-tabsp-2')}>Incoming</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'esc-tabsp', 'esc-tabsp-3')}>Pending Action</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'esc-tabsp', 'esc-tabsp-4')}>Resolved</button></div>
      <div className="tp" id="esc-tabsp-0" data-group="esc-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Escalation Register</h3><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-escalateup')}><i className="fa-solid fa-plus"></i> New Escalation</button></div></div>
      <div className="tw"><table><thead><tr><th>ESC ID</th><th>Direction</th><th>Portal</th><th>Subject</th><th>Priority</th><th>Category</th><th>SLA</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>ESC-CM→MD-0042</td><td><span className="escalation-badge esc-up"><i className="fa-solid fa-arrow-up"></i> Up</span></td><td><span className="b b-gold">MD</span></td><td>Q3 Training Budget ($68K)</td><td><span className="b b-gold">Medium</span></td><td>Budget</td><td><span className="b b-green">Within</span></td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn"><i className="fa-solid fa-eye"></i></button></td></tr><tr><td>ESC-DPA→CM-0033</td><td><span className="escalation-badge esc-down"><i className="fa-solid fa-arrow-down"></i> In</span></td><td><span className="b b-orange">DPA</span></td><td>ISM audit crew docs</td><td><span className="b b-red">High</span></td><td>Compliance</td><td><span className="b b-gold">Nearing</span></td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn pri"><i className="fa-solid fa-reply"></i> Respond</button></td></tr><tr><td>ESC-SAF→CM-0012</td><td><span className="escalation-badge esc-down"><i className="fa-solid fa-arrow-down"></i> In</span></td><td><span className="b b-red">Safety</span></td><td>Safety training overdue</td><td><span className="b b-red">High</span></td><td>Training</td><td><span className="b b-red">Overdue</span></td><td><span className="b b-red">Overdue</span></td><td><button className="tbtn pri"><i className="fa-solid fa-reply"></i> Respond</button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="esc-tabsp-1" data-group="esc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Outgoing</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>ESC ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>To</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Subject</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Priority</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Date Sent</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>SLA</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Response</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Status</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-CM→MD-0042</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MD Director</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Q3 Training Budget ($66K) exceeds allocation</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>High</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>05-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>48h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Awaiting</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Pending</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-CM→HR-0039</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>HR Director</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>CBA wage dispute — Philippine crew MV Dragon</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>01-May-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>72h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Under review</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#1976D2",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>In Progress</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-CM→FD-0038</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fleet Director</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MV Horizon Trader Master vacancy — 3 days</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Critical</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>28-Apr-26</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>24h</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Approved temp Master</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Resolved</span></td></tr></table></div></div>
      <div className="tp" id="esc-tabsp-2" data-group="esc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Incoming</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>ESC ID</th><th>From</th><th>Subject</th><th>Priority</th><th>Date</th><th>SLA</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>ESC-DPA→CM-0033</td><td><span className="b b-orange">DPA</span></td><td>ISM audit crew docs needed</td><td><span className="b b-red">High</span></td><td>27-Apr-26</td><td><span className="b b-gold">Nearing</span></td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn pri"><i className="fa-solid fa-reply"></i> Respond</button></td></tr><tr><td>ESC-SAF→CM-0012</td><td><span className="b b-red">Safety</span></td><td>Safety training overdue — 3 vessels</td><td><span className="b b-red">High</span></td><td>25-Apr-26</td><td><span className="b b-red">Overdue</span></td><td><span className="b b-red">Overdue</span></td><td><button className="tbtn pri"><i className="fa-solid fa-reply"></i> Respond</button></td></tr></tbody></table></div></div>
      <div className="tp" id="esc-tabsp-3" data-group="esc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Pending Action</h3><table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "11px"
        }}><tr style={{
          background: "var(--navy3)"
        }}><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>ESC ID</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>From</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Subject</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Days Open</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>SLA</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Priority</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Impact</th><th style={{
          padding: "6px",
          textAlign: "left",
          borderBottom: "1px solid var(--border)"
        }}>Actions</th></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-DPA→CM-0033</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>DPA</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ISM audit crew documentation gaps — 4 vessels</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>2</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Breach Risk</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Critical</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Fleet compliance</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#E53935",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Act Now</span></td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-SUPT→CM-0018</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Superintendent</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Manning shortage MV Horizon — no Master candidate</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>3</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#FFA000",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Warning</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>High</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Vessel operations</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr><tr><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>ESC-HR→CM-0012</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>HR Director</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>MLC rest hour violations Q1 — 3 vessels</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>5</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}><span style={{
          background: "#43A047",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "10px"
        }}>Within</span></td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Medium</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Regulatory</td><td style={{
          padding: "6px",
          borderBottom: "1px solid var(--border)"
        }}>Review</td></tr></table></div></div>
      <div className="tp" id="esc-tabsp-4" data-group="esc-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Resolved</h3><p style={{
          color: "var(--text2)",
          fontSize: "12px",
          marginTop: "8px"
        }}>Filtered escalation view.</p></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-audit' ? ' active' : ''}`} id="s-audit" style={{ display: activeScreen === 's-audit' ? 'block' : 'none' }}>
      <div className="info-bar" style={{
          background: "rgba(48,63,159,.08)",
          borderColor: "rgba(48,63,159,.25)"
        }}><i className="fa-solid fa-eye"></i> <strong>Strategic Oversight:</strong> Complete audit trail — all actions by Crewing Manager and junior staff logged with timestamps.</div>
      <div className="tabs" id="audit-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'audit-tabsp', 'audit-tabsp-0')}>Activity Log</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'audit-tabsp', 'audit-tabsp-1')}>Change History</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'audit-tabsp', 'audit-tabsp-2')}>Login History</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'audit-tabsp', 'audit-tabsp-3')}>Export</button></div>
      <div className="tp" id="audit-tabsp-0" data-group="audit-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>Recent Activity</h3><div className="ca"><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter"></i> Filter</button><button className="tbtn"><i className="fa-solid fa-download"></i> Export</button></div></div></div>
      <div className="tw"><table><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Action</th><th>Module</th><th>Details</th></tr></thead><tbody><tr><td>30-Apr-26 10:42</td><td>Crewing Manager</td><td><span className="b b-brand">CM</span></td><td><span className="b b-green">Approved</span></td><td>Crew Change</td><td>CC-0034 approved for MV Pacific Star</td></tr><tr><td>30-Apr-26 10:38</td><td>Anna Kim</td><td><span className="b b-teal">CO</span></td><td><span className="b b-blue">Created</span></td><td>Crew Pool</td><td>New crew CRW-0042 added</td></tr><tr><td>30-Apr-26 10:35</td><td>Sarah Lee</td><td><span className="b b-blue">Supt</span></td><td><span className="b b-gold">Submitted</span></td><td>Crew Change</td><td>CC-0033 submitted for approval</td></tr><tr><td>30-Apr-26 10:30</td><td>System</td><td><span className="b b-purple">AI</span></td><td><span className="b b-purple">AI Match</span></td><td>AI</td><td>5 candidates matched for REQ-0042</td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="audit-tabsp-1" data-group="audit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Change History</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Timestamp</th><th>User</th><th>Module</th><th>Field</th><th>Old Value</th><th>New Value</th></tr></thead><tbody><tr><td>30-Apr-26 10:42</td><td>Crewing Manager</td><td>Crew Change</td><td>CC-0034 Status</td><td>Pending</td><td>Approved</td></tr><tr><td>30-Apr-26 10:38</td><td>Anna Kim</td><td>Crew Pool</td><td>New Record</td><td>—</td><td>CRW-0042 created</td></tr><tr><td>30-Apr-26 10:30</td><td>Sarah Lee</td><td>Rotation</td><td>MV Dragon C/E</td><td>Extended</td><td>Find replacement</td></tr></tbody></table></div></div>
      <div className="tp" id="audit-tabsp-2" data-group="audit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Login History</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>IP Address</th><th>Location</th><th>Status</th></tr></thead><tbody><tr><td>30-Apr-26 08:15</td><td>Crewing Manager</td><td>CM</td><td>203.45.xx.xx</td><td>Singapore</td><td><span className="b b-green">Success</span></td></tr><tr><td>30-Apr-26 08:22</td><td>Sarah Lee</td><td>Supt</td><td>203.45.xx.xx</td><td>Singapore</td><td><span className="b b-green">Success</span></td></tr><tr><td>30-Apr-26 08:30</td><td>Anna Kim</td><td>CO</td><td>203.45.xx.xx</td><td>Singapore</td><td><span className="b b-green">Success</span></td></tr></tbody></table></div></div>
      <div className="tp" id="audit-tabsp-3" data-group="audit-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Export Logs</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Date</th><th>User</th><th>Type</th><th>Records</th><th>Format</th><th>Size</th></tr></thead><tbody><tr><td>28-Apr-26</td><td>Crewing Manager</td><td>Crew Pool Export</td><td>2,847</td><td>Excel</td><td>1.2 MB</td></tr><tr><td>25-Apr-26</td><td>Sarah Lee</td><td>Cert Expiry Report</td><td>67</td><td>PDF</td><td>420 KB</td></tr></tbody></table></div></div>
      </div>
      
      <div className={`screen${activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings" style={{ display: activeScreen === 's-settings' ? 'block' : 'none' }}>
      <div className="info-bar"><i className="fa-solid fa-sliders"></i> Portal settings — system configuration, user management, portal connections, and AI settings.</div>
      <div className="tabs" id="set-tabs"><button className="tb active" onClick={(e) => switchTab(e.currentTarget, 'set-tabsp', 'set-tabsp-0')}>General</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'set-tabsp', 'set-tabsp-1')}>User Management</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'set-tabsp', 'set-tabsp-2')}>Portal Connections</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'set-tabsp', 'set-tabsp-3')}>Notifications</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'set-tabsp', 'set-tabsp-4')}>AI Config</button><button className="tb" onClick={(e) => switchTab(e.currentTarget, 'set-tabsp', 'set-tabsp-5')}>Backup</button></div>
      <div className="tp" id="set-tabsp-0" data-group="set-tabsp" style={{
          display: "block"
        }}>
      <div className="card"><div className="ch"><h3>General Settings</h3><div className="ca"><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div>
      <div className="row"><div className="c2">
      <div className="fg"><label className="fl">Company Name</label><input type="text" className="fi" placeholder="CrewDex Maritime Corp" /></div>
      <div className="fg"><label className="fl">Default Currency</label><select className="fi"><option value="">— Select —</option><option>USD</option><option>EUR</option><option>GBP</option><option>SGD</option></select></div>
      <div className="fg"><label className="fl">Default Contract Duration</label><select className="fi"><option value="">— Select —</option><option>4 months</option><option>5 months</option><option>6 months</option><option>8 months</option><option>9 months</option></select></div>
      <div className="fg"><label className="fl">Certificate Alert Days</label><select className="fi"><option value="">— Select —</option><option>30</option><option>60</option><option>90</option><option>120</option><option>180</option></select></div>
      </div><div className="c2">
      <div className="fg"><label className="fl">Approval Threshold (USD)</label><input type="number" className="fi" placeholder="2000" /></div>
      <div className="fg"><label className="fl">Leave Accrual Rate</label><select className="fi"><option value="">— Select —</option><option>2.5 days/month</option><option>3 days/month</option><option>4 days/month</option><option>As per CBA</option></select></div>
      <div className="fg"><label className="fl">Budget Alert Threshold (%)</label><input type="number" className="fi" placeholder="90" /></div>
      <div className="fg"><label className="fl">Timezone</label><select className="fi"><option value="">— Select —</option><option>UTC</option><option>UTC+8 Singapore</option><option>UTC+4 Dubai</option><option>UTC+0 London</option></select></div>
      </div></div>
      </div>
      </div>
      <div className="tp" id="set-tabsp-1" data-group="set-tabsp" style={{
          display: "none"
        }}>
      <div className="card"><div className="ch"><h3>User & Role Management</h3><div className="ca"><button className="tbtn pri" onClick={() => openModal('m-adduser')}><i className="fa-solid fa-plus"></i> Add User</button></div></div>
      <div className="tw"><table><thead><tr><th>User</th><th>Role</th><th>Department</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>James Carter</td><td><span className="b b-brand">Crewing Manager</span></td><td>Crewing</td><td>30-Apr-26</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>Sarah Lee</td><td><span className="b b-blue">Crewing Supt</span></td><td>Crewing</td><td>30-Apr-26</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>Anna Kim</td><td><span className="b b-teal">Crewing Officer</span></td><td>Crewing</td><td>30-Apr-26</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>Mark Chen</td><td><span className="b b-gold">Crew Coordinator</span></td><td>Crewing</td><td>29-Apr-26</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr><tr><td>Rita Lopez</td><td><span className="b b-purple">Doc Controller</span></td><td>Crewing</td><td>29-Apr-26</td><td><span className="b b-green">Active</span></td><td><button className="tbtn"><i className="fa-solid fa-pen"></i></button></td></tr></tbody></table></div>
      </div>
      </div>
      <div className="tp" id="set-tabsp-2" data-group="set-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Portal Connections</h3><div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "12px",
          marginTop: "10px"
        }}><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(244,185,66,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-crown" style={{
          fontSize: "20px",
          color: "#f4b942",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>MD Director</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Budget · Strategy</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(26,143,227,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-ship" style={{
          fontSize: "20px",
          color: "#1a8fe3",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>Fleet Director</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Fleet Manning</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(46,125,50,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-users" style={{
          fontSize: "20px",
          color: "#2E7D32",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>HR Director</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>HR · Contracts</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(230,81,0,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-shield-halved" style={{
          fontSize: "20px",
          color: "#E65100",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>DPA</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>ISM · Compliance</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(0,137,123,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-building" style={{
          fontSize: "20px",
          color: "#00897B",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>Manning Agents</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Crew Sourcing</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(239,108,0,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-anchor" style={{
          fontSize: "20px",
          color: "#EF6C00",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>Port Agents</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Crew Change Logistics</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(211,47,47,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-fire-extinguisher" style={{
          fontSize: "20px",
          color: "#D32F2F",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>Safety</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Safety Training</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(123,31,162,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-clipboard-check" style={{
          fontSize: "20px",
          color: "#7B1FA2",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>QHSE</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Quality Audits</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div><div style={{
          background: "var(--card2)",
          border: "1px solid rgba(0,131,143,.3)",
          borderRadius: "9px",
          padding: "14px",
          textAlign: "center"
        }}><i className="fa-solid fa-gear" style={{
          fontSize: "20px",
          color: "#00838F",
          display: "block",
          marginBottom: "6px"
        }}></i><div style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#fff"
        }}>Technical</div><div style={{
          fontSize: "10px",
          color: "var(--text2)",
          margin: "4px 0"
        }}>Tech Manning</div><span className="b b-green">Connected</span><div style={{
          marginTop: "6px"
        }}><button className="tbtn" style={{
          width: "100%",
          justifyContent: "center"
        }}><i className="fa-solid fa-cog"></i> Config</button></div></div></div></div></div>
      <div className="tp" id="set-tabsp-3" data-group="set-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Notification Rules</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Event</th><th>Channel</th><th>Recipients</th><th>Threshold</th><th>Status</th></tr></thead><tbody><tr><td>Cert Expiry Alert</td><td>Email + Push</td><td>CM + Assigned CO</td><td>90/60/30 days</td><td><span className="b b-green">Active</span></td></tr><tr><td>Budget Threshold</td><td>Email</td><td>CM</td><td>90% utilization</td><td><span className="b b-green">Active</span></td></tr><tr><td>Crew Change Update</td><td>Push</td><td>CM + Assigned CO</td><td>Status change</td><td><span className="b b-green">Active</span></td></tr><tr><td>Escalation Received</td><td>Email + Push + SMS</td><td>CM</td><td>Immediate</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="set-tabsp-4" data-group="set-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>AI Configuration</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>AI Module</th><th>Model</th><th>Confidence</th><th>Last Trained</th><th>Status</th></tr></thead><tbody><tr><td>Crew Matching</td><td>CrewDex ML v2.1</td><td>85%+</td><td>15-Apr-26</td><td><span className="b b-green">Active</span></td></tr><tr><td>Cert Expiry Predictor</td><td>Time Series v1.4</td><td>80%+</td><td>01-Apr-26</td><td><span className="b b-green">Active</span></td></tr><tr><td>Rotation Optimizer</td><td>Constraint Solver v3.0</td><td>90%+</td><td>15-Apr-26</td><td><span className="b b-green">Active</span></td></tr></tbody></table></div></div>
      <div className="tp" id="set-tabsp-5" data-group="set-tabsp" style={{
          display: "none"
        }}><div className="card"><h3>Data & Backup</h3><table style={{
          width: "100%",
          marginTop: "10px"
        }}><thead><tr><th>Backup Type</th><th>Last Run</th><th>Size</th><th>Location</th><th>Status</th></tr></thead><tbody><tr><td>Full Database</td><td>30-Apr-26 02:00</td><td>4.2 GB</td><td>AWS S3</td><td><span className="b b-green">Success</span></td></tr><tr><td>Incremental</td><td>30-Apr-26 14:00</td><td>120 MB</td><td>AWS S3</td><td><span className="b b-green">Success</span></td></tr><tr><td>Document Archive</td><td>28-Apr-26</td><td>8.4 GB</td><td>Azure Blob</td><td><span className="b b-green">Success</span></td></tr></tbody></table></div></div>
      </div>
      
      <div className={`modal-overlay${modalId === 'm-emergency' ? ' open' : ''}`} id="m-emergency"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-triangle-exclamation"></i> Emergency Crew Change (CM Override)</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Vessel</label><select className="fi"><option value="">— Select —</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div><div className="fg"><label className="fl">Emergency Type</label><select className="fi"><option value="">— Select —</option><option>Medical Repatriation</option><option>Disciplinary Removal</option><option>Death</option><option>Desertion</option><option>Emergency Relief</option><option>Vessel Emergency</option></select></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Rank Affected</label><select className="fi"><option value="">— Select —</option><option>Master</option><option>C/O</option><option>2/O</option><option>3/O</option><option>C/E</option><option>2/E</option><option>3/E</option><option>4/E</option><option>Bosun</option><option>AB</option><option>OS</option><option>Cook</option></select></div><div className="fg"><label className="fl">Current Crew</label><input type="text" className="fi" placeholder="Name of crew being replaced" /></div></div>
      <div className="fg"><label className="fl">Emergency Description</label><textarea className="fi" rows="3" placeholder="Describe the emergency situation..."></textarea></div><div className="form-row">
      <div className="fg"><label className="fl">Replacement Needed By</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Port</label><input type="text" className="fi" placeholder="Crew change port" /></div></div>
      <div className="fg"><label className="fl">Use AI to Find Replacement</label><select className="fi"><option value="">— Select —</option><option>Yes — Run AI Matching</option><option>No — Manual Selection</option></select></div><div className="fg"><label className="fl">Budget Override Required</label><select className="fi"><option value="">— Select —</option><option>No — Within Budget</option><option>Yes — Over Budget (needs MD approval)</option></select></div><div className="fg"><label className="fl">Notify Portals</label><select className="fi"><option value="">— Select —</option><option>Fleet Director + DPA</option><option>All Connected Portals</option><option>Fleet Director Only</option></select></div><div className="fg"><label className="fl">Assign To (Junior Staff)</label><select className="fi"><option value="">— Select —</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option></select></div><div className="fg"><label className="fl">Attach Evidence</label><input type="file" className="fi" style={{
          padding: "8px"
        }} /></div><div className="fg"><label className="fl">CM Notes</label><textarea className="fi" rows="3" placeholder="Crewing Manager instructions..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-approve' ? ' open' : ''}`} id="m-approve"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-clipboard-check"></i> Approval Decision</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="fg"><label className="fl">Item Reference</label><input type="text" className="fi" placeholder="Auto-filled reference ID" /></div><div className="fg"><label className="fl">Decision</label><select className="fi"><option value="">— Select —</option><option>Approve</option><option>Approve with Conditions</option><option>Reject</option><option>Return for Revision</option><option>Escalate to MD</option></select></div><div className="fg"><label className="fl">Conditions (if any)</label><textarea className="fi" rows="3" placeholder="Specify conditions for approval..."></textarea></div><div className="fg"><label className="fl">Budget Impact Acknowledged</label><select className="fi"><option value="">— Select —</option><option>Yes — Within Budget</option><option>Yes — Over Budget (Approved)</option><option>No — Escalate to MD for Budget Override</option></select></div><div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">— Select —</option><option>Submitter Only</option><option>Submitter + Team</option><option>All Connected Portals</option></select></div><div className="fg"><label className="fl">CM Remarks</label><textarea className="fi" rows="3" placeholder="Crewing Manager remarks..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-escalateup' ? ' open' : ''}`} id="m-escalateup"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-arrow-up"></i> Escalate to Senior Management</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Escalate To</label><select className="fi"><option value="">— Select —</option><option>MD Director</option><option>Fleet Director</option><option>HR Director</option><option>DPA</option><option>All</option></select></div><div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">— Select —</option><option>Normal</option><option>High</option><option>Urgent</option><option>Critical</option></select></div></div>
      <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">— Select —</option><option>Budget Override</option><option>Policy Decision</option><option>Emergency</option><option>Compliance Issue</option><option>Strategic Decision</option></select></div><div className="fg"><label className="fl">Subject</label><input type="text" className="fi" placeholder="Brief subject" /></div><div className="fg"><label className="fl">Description</label><textarea className="fi" rows="3" placeholder="Detailed description..."></textarea></div><div className="fg"><label className="fl">Budget Impact</label><input type="text" className="fi" placeholder="$ amount if applicable" /></div><div className="fg"><label className="fl">SLA Required</label><select className="fi"><option value="">— Select —</option><option>24 hours</option><option>48 hours</option><option>72 hours</option><option>1 week</option></select></div><div className="fg"><label className="fl">Attach Documents</label><input type="file" className="fi" style={{
          padding: "8px"
        }} /></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-intervene' ? ' open' : ''}`} id="m-intervene"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-hand"></i> Crewing Manager Intervention</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="fg"><label className="fl">Intervention Type</label><select className="fi"><option value="">— Select —</option><option>Change Rotation Plan</option><option>Override Assignment</option><option>Emergency Decision</option><option>Budget Override</option><option>Policy Exception</option><option>Reassign Staff</option></select></div><div className="fg"><label className="fl">Affected Vessel/Crew</label><input type="text" className="fi" placeholder="Vessel or crew member affected" /></div><div className="fg"><label className="fl">Current Plan/Status</label><textarea className="fi" rows="3" placeholder="What is the current situation..."></textarea></div><div className="fg"><label className="fl">Intervention Action</label><textarea className="fi" rows="3" placeholder="What action are you taking and why..."></textarea></div><div className="fg"><label className="fl">Assign To</label><select className="fi"><option value="">— Select —</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option><option>Mark Chen (Coordinator)</option></select></div><div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">— Select —</option><option>Assigned Staff Only</option><option>All Junior Staff</option><option>Fleet Director</option><option>All</option></select></div><div className="fg"><label className="fl">Follow-up Required</label><select className="fi"><option value="">— Select —</option><option>No</option><option>Yes — 24 hours</option><option>Yes — 48 hours</option><option>Yes — 1 week</option></select></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-crewmatrix' ? ' open' : ''}`} id="m-crewmatrix"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-table-cells"></i> Define / Edit Crew Matrix</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Vessel</label><select className="fi"><option value="">— Select —</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option><option>New Vessel</option></select></div><div className="fg"><label className="fl">Vessel Type</label><select className="fi"><option value="">— Select —</option><option>Bulk Carrier</option><option>Tanker</option><option>Container</option><option>LNG</option><option>LPG</option><option>Offshore</option></select></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Shipowner</label><input type="text" className="fi" placeholder="Shipowner name" /></div><div className="fg"><label className="fl">Flag State</label><input type="text" className="fi" placeholder="Flag state" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Officers Required</label><input type="number" className="fi" placeholder="Count" /></div><div className="fg"><label className="fl">Ratings Required</label><input type="number" className="fi" placeholder="Count" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Monthly Budget (USD)</label><input type="number" className="fi" placeholder="Total crew budget" /></div><div className="fg"><label className="fl">Matrix Version</label><input type="text" className="fi" placeholder="e.g. v3.2" /></div></div>
      <div className="fg"><label className="fl">Position Breakdown</label><textarea className="fi" rows="3" placeholder="Master x1, C/O x1, 2/O x1, 3/O x1, C/E x1, 2/E x1, 3/E x1, 4/E x1, ETO x1, Bosun x1, AB x4, OS x2, Oiler x3, Cook x1, Steward x1..."></textarea></div><div className="fg"><label className="fl">Special Requirements</label><textarea className="fi" rows="3" placeholder="DP certification, specific flag endorsements, trade area experience..."></textarea></div><div className="fg"><label className="fl">Agreed with Shipowner</label><select className="fi"><option value="">— Select —</option><option>Yes — Signed</option><option>Pending Agreement</option><option>Draft</option></select></div><div className="fg"><label className="fl">Upload Agreement</label><input type="file" className="fi" style={{
          padding: "8px"
        }} /></div><div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">— Select —</option><option>Fleet Director</option><option>HR Director</option><option>Both</option><option>All</option></select></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-manningagency' ? ' open' : ''}`} id="m-manningagency"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-building"></i> Manning Agency Management</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Agency Name</label><input type="text" className="fi" placeholder="Manning agency name" /></div><div className="fg"><label className="fl">Country</label><input type="text" className="fi" placeholder="Country" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">License Number</label><input type="text" className="fi" placeholder="POEA, DGS, etc." /></div><div className="fg"><label className="fl">License Expiry</label><input type="date" className="fi" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Contact Person</label><input type="text" className="fi" placeholder="Primary contact" /></div><div className="fg"><label className="fl">Phone</label><input type="text" className="fi" placeholder="Phone number" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Email</label><input type="text" className="fi" placeholder="Email address" /></div><div className="fg"><label className="fl">Website</label><input type="text" className="fi" placeholder="Website URL" /></div></div>
      <div className="fg"><label className="fl">Services Provided</label><select className="fi"><option value="">— Select —</option><option>Officers Only</option><option>Ratings Only</option><option>All Ranks</option><option>Specialized (DP, LNG, etc.)</option></select></div><div className="form-row">
      <div className="fg"><label className="fl">Fee Structure</label><input type="text" className="fi" placeholder="e.g. $500 per crew" /></div><div className="fg"><label className="fl">Contract Value</label><input type="number" className="fi" placeholder="Annual contract value" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Contract Start</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Contract End</label><input type="date" className="fi" /></div></div>
      <div className="fg"><label className="fl">Exclusivity</label><select className="fi"><option value="">— Select —</option><option>Non-Exclusive</option><option>Exclusive — All Ranks</option><option>Exclusive — Specific Ranks</option><option>Exclusive — Specific Region</option></select></div><div className="fg"><label className="fl">Portal Access Level</label><select className="fi"><option value="">— Select —</option><option>No Access</option><option>View Only</option><option>Submit Candidates</option><option>Full Access</option></select></div><div className="fg"><label className="fl">Upload Contract</label><input type="file" className="fi" style={{
          padding: "8px"
        }} /></div><div className="fg"><label className="fl">KPI Targets</label><textarea className="fi" rows="3" placeholder="Response time, document accuracy, crew quality..."></textarea></div><div className="fg"><label className="fl">CM Notes</label><textarea className="fi" rows="3" placeholder="Crewing Manager notes..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-agentaccess' ? ' open' : ''}`} id="m-agentaccess"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-key"></i> Manage Agency Portal Access</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="fg"><label className="fl">Manning Agency</label><select className="fi"><option value="">— Select —</option><option>ABC Manning Corp</option><option>XYZ Crew Services</option><option>Global Maritime HR</option><option>Pacific Crew</option><option>All Agencies</option></select></div><div className="fg"><label className="fl">Access Level</label><select className="fi"><option value="">— Select —</option><option>No Access</option><option>View Open Positions Only</option><option>Submit Candidates</option><option>View + Submit</option><option>Full Access (with reports)</option></select></div><div className="fg"><label className="fl">Modules Accessible</label><select className="fi"><option value="">— Select —</option><option>Recruitment Only</option><option>Recruitment + Documents</option><option>Recruitment + Training</option><option>Custom</option></select></div><div className="fg"><label className="fl">Access Expiry</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Notes</label><textarea className="fi" rows="3" placeholder="Access management notes..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-portagent' ? ' open' : ''}`} id="m-portagent"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-anchor"></i> Add / Edit Port Agent</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Agent Name</label><input type="text" className="fi" placeholder="Port agent company name" /></div><div className="fg"><label className="fl">Port</label><input type="text" className="fi" placeholder="Port name" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Country</label><input type="text" className="fi" placeholder="Country" /></div><div className="fg"><label className="fl">Contact Person</label><input type="text" className="fi" placeholder="Primary contact" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Phone</label><input type="text" className="fi" placeholder="Phone" /></div><div className="fg"><label className="fl">Email</label><input type="text" className="fi" placeholder="Email" /></div></div>
      <div className="fg"><label className="fl">Services</label><select className="fi"><option value="">— Select —</option><option>Crew Change Only</option><option>Crew Change + Hotels</option><option>Crew Change + Transport + Hotels</option><option>Full Service</option></select></div><div className="fg"><label className="fl">Standard Fee</label><input type="number" className="fi" placeholder="Standard crew change fee" /></div><div className="fg"><label className="fl">Rating</label><select className="fi"><option value="">— Select —</option><option>A (Excellent)</option><option>B (Good)</option><option>C (Acceptable)</option><option>D (Under Review)</option></select></div><div className="fg"><label className="fl">Notes</label><textarea className="fi" rows="3" placeholder="Port agent notes..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-policy' ? ' open' : ''}`} id="m-policy"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-book"></i> Create / Edit Policy</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Policy Title</label><input type="text" className="fi" placeholder="Policy title" /></div><div className="fg"><label className="fl">Policy ID</label><input type="text" className="fi" placeholder="POL-XXX" /></div></div>
      <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">— Select —</option><option>Recruitment</option><option>Operations</option><option>Compliance</option><option>Safety</option><option>Training</option><option>Agencies</option><option>General</option></select></div><div className="form-row">
      <div className="fg"><label className="fl">Version</label><input type="text" className="fi" placeholder="e.g. v3.2" /></div><div className="fg"><label className="fl">Effective Date</label><input type="date" className="fi" /></div></div>
      <div className="fg"><label className="fl">Review Date</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Policy Content</label><textarea className="fi" rows="3" placeholder="Policy content / summary..."></textarea></div><div className="fg"><label className="fl">Upload Document</label><input type="file" className="fi" style={{
          padding: "8px"
        }} /></div><div className="fg"><label className="fl">Distribution</label><select className="fi"><option value="">— Select —</option><option>All Junior Staff</option><option>Crewing Superintendents Only</option><option>All Staff + Vessels</option><option>All Staff + Connected Portals</option></select></div><div className="fg"><label className="fl">Approval Required From</label><select className="fi"><option value="">— Select —</option><option>Self (CM)</option><option>HR Director</option><option>MD Director</option><option>Fleet Director</option></select></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-notice' ? ' open' : ''}`} id="m-notice"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-tower-broadcast"></i> Issue Notice / Directive</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Subject</label><input type="text" className="fi" placeholder="Notice subject" /></div><div className="fg"><label className="fl">Type</label><select className="fi"><option value="">— Select —</option><option>Notice</option><option>Circular</option><option>Directive</option><option>Policy Update</option><option>Alert</option></select></div></div>
      <div className="fg"><label className="fl">Target</label><select className="fi"><option value="">— Select —</option><option>All Vessels</option><option>All Junior Staff</option><option>Specific Vessel</option><option>Manning Agencies</option><option>All</option></select></div><div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">— Select —</option><option>Normal</option><option>Important</option><option>Urgent</option><option>Critical</option></select></div><div className="fg"><label className="fl">Message</label><textarea className="fi" rows="3" placeholder="Write your notice..."></textarea></div><div className="fg"><label className="fl">Attachments</label><input type="file" className="fi" style={{
          padding: "8px"
        }} /></div><div className="fg"><label className="fl">Requires Acknowledgment</label><select className="fi"><option value="">— Select —</option><option>No</option><option>Yes</option></select></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-flagaudit' ? ' open' : ''}`} id="m-flagaudit"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-flag"></i> Schedule Flag State Audit</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Flag State</label><select className="fi"><option value="">— Select —</option><option>Panama</option><option>Liberia</option><option>Marshall Islands</option><option>Bahamas</option><option>Singapore</option><option>Malta</option><option>Cyprus</option></select></div><div className="fg"><label className="fl">Audit Date</label><input type="date" className="fi" /></div></div>
      <div className="fg"><label className="fl">Vessels Included</label><textarea className="fi" rows="3" placeholder="List vessels for this audit..."></textarea></div><div className="fg"><label className="fl">Audit Type</label><select className="fi"><option value="">— Select —</option><option>Annual</option><option>Renewal</option><option>Initial</option><option>Special</option></select></div><div className="fg"><label className="fl">Assigned Coordinator</label><select className="fi"><option value="">— Select —</option><option>Sarah Lee</option><option>Anna Kim</option><option>Rita Lopez</option></select></div><div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">— Select —</option><option>DPA</option><option>Fleet Director</option><option>Both</option><option>All</option></select></div><div className="fg"><label className="fl">Notes</label><textarea className="fi" rows="3" placeholder="Audit preparation notes..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-cmreview' ? ' open' : ''}`} id="m-cmreview"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-flag"></i> CM Review & Decision</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="fg"><label className="fl">Item Under Review</label><input type="text" className="fi" placeholder="Auto-populated reference" /></div><div className="fg"><label className="fl">CM Assessment</label><textarea className="fi" rows="3" placeholder="Crewing Manager assessment and findings..."></textarea></div><div className="fg"><label className="fl">Decision</label><select className="fi"><option value="">— Select —</option><option>No Action Needed</option><option>Assign to Staff</option><option>Escalate to HR</option><option>Escalate to DPA</option><option>Escalate to MD</option><option>Policy Change Required</option></select></div><div className="fg"><label className="fl">Assign To</label><select className="fi"><option value="">— Select —</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option><option>Mark Chen (Coordinator)</option><option>HR Director</option><option>DPA</option></select></div><div className="fg"><label className="fl">Follow-up Date</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Notes</label><textarea className="fi" rows="3" placeholder="Additional notes..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-staffdetail' ? ' open' : ''}`} id="m-staffdetail"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-users-gear"></i> Staff Activity Detail</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="fg"><label className="fl">Staff Member</label><input type="text" className="fi" placeholder="Auto-populated" /></div><div className="fg"><label className="fl">Filter Period</label><select className="fi"><option value="">— Select —</option><option>Today</option><option>Last 7 Days</option><option>Last 30 Days</option><option>Custom</option></select></div><div className="fg"><label className="fl">Reassign Task</label><select className="fi"><option value="">— Select —</option><option>No</option><option>Yes — Reassign to Another Staff Member</option></select></div><div className="fg"><label className="fl">Reassign To</label><select className="fi"><option value="">— Select —</option><option>Sarah Lee</option><option>Anna Kim</option><option>James Park</option><option>Mark Chen</option><option>Tom Wilson</option><option>Rita Lopez</option></select></div><div className="fg"><label className="fl">CM Instructions</label><textarea className="fi" rows="3" placeholder="Instructions for staff member..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      <div className={`modal-overlay${modalId === 'm-adduser' ? ' open' : ''}`} id="m-adduser"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-user-shield"></i> Add Portal User</h2><button className="mx" onClick={closeModal}><i className="fa-solid fa-xmark"></i></button></div><div className="mb">
      <div className="form-row">
      <div className="fg"><label className="fl">Full Name</label><input type="text" className="fi" placeholder="User name" /></div><div className="fg"><label className="fl">Email</label><input type="text" className="fi" placeholder="Email" /></div></div>
      <div className="form-row">
      <div className="fg"><label className="fl">Role</label><select className="fi"><option value="">— Select —</option><option>Crewing Superintendent</option><option>Sr Crewing Officer</option><option>Crewing Officer</option><option>Crewing Coordinator</option><option>Document Controller</option><option>Manning Agent User</option><option>Port Agent User</option><option>Viewer</option></select></div><div className="fg"><label className="fl">Department</label><select className="fi"><option value="">— Select —</option><option>Crewing</option><option>External</option></select></div></div>
      <div className="fg"><label className="fl">Permissions</label><select className="fi"><option value="">— Select —</option><option>Full (Role-Based)</option><option>Read/Write</option><option>Read Only</option><option>Custom</option></select></div><div className="fg"><label className="fl">Vessels Assigned</label><textarea className="fi" rows="3" placeholder="Which vessels can this user access..."></textarea></div><div className="fg"><label className="fl">Notes</label><textarea className="fi" rows="3" placeholder="Setup notes..."></textarea></div></div><div className="mf"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save</button></div></div></div>
      
      </div>{/* /content */}
      </div>{/* /main */}
    </>
  );
}

const CrewingManagerPortalDashboard = () => {
  const [activeScreen, setActiveScreen] = useState('s-dash');
  const [modalId, setModalId] = useState(null);
  const portalRef = useRef(null);

  const openModal = useCallback((id) => setModalId(id), []);
  const closeModal = useCallback(() => setModalId(null), []);

  const switchTab = useCallback((btn, gid, pid) => {
    const root = portalRef.current;
    if (!root || !btn?.parentElement) return;
    btn.parentElement.querySelectorAll('.tb').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    root.querySelectorAll(`[data-group="${gid}"]`).forEach((p) => {
      p.style.display = p.id === pid ? 'block' : 'none';
    });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setModalId(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="cm-portal cm-portal-frame-wrapper" ref={portalRef}>
      <CrewingManagerPortalBody
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        modalId={modalId}
        openModal={openModal}
        closeModal={closeModal}
        switchTab={switchTab}
      />
    </div>
  );
};

export default CrewingManagerPortalDashboard;


/* ========== convertCmPortal.cjs (Node — HTML → split files; update paths if used) ==========
/**
 * Generator: CrewDex Crewing Manager HTML prototype -> React JSX + CSS
 * /
const fs = require('fs');
const path = require('path');

const SRC = path.join(
  'C:',
  'Users',
  'karti',
  '.cursor',
  'projects',
  'c-Users-karti-OneDrive-Desktop-Crewdex',
  'uploads',
  'c__Users_karti_Downloads_CrewDex_Crewing_Manager_Portal__2_-L1-L1144-0.html'
);

const OUT_CSS = path.join(__dirname, '..', 'src', 'pages', 'CrewingManagerPortalDashboard.css');
const OUT_JSX = path.join(__dirname, '..', 'src', 'pages', 'CrewingManagerPortalBody.jsx');
const OUT_CONST = path.join(__dirname, '..', 'src', 'pages', 'crewingManagerPortalConstants.js');

function inlineStyleToObjectExpr(styleStr) {
  const parts = styleStr.split(';').filter((p) => p.trim());
  const pairs = [];
  for (const part of parts) {
    const colon = part.indexOf(':');
    if (colon === -1) continue;
    let key = part.slice(0, colon).trim();
    const val = part.slice(colon + 1).trim();
    if (!key) continue;
    key = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    pairs.push(`    ${key}: ${JSON.stringify(val)}`);
  }
  return `{\n${pairs.join(',\n')}\n  }`;
}

function extractTitlesIcons(raw) {
  const titles = {};
  const icons = {};
  const tBlock = raw.match(/const titles=\{([\s\S]*?)\};/);
  const iBlock = raw.match(/const icons=\{([\s\S]*?)\};/);
  if (tBlock) {
    tBlock[1].replace(/'([^']+)':'([^']*)'/g, (_, k, v) => {
      titles[k] = v;
      return '';
    });
  }
  if (iBlock) {
    iBlock[1].replace(/'([^']+)':'([^']*)'/g, (_, k, v) => {
      icons[k] = v;
      return '';
    });
  }
  return { titles, icons };
}

function convertBody(html) {
  let s = html;

  s = s.replace(/<!--([\s\S]*?)-->/g, (_, inner) => `{/*${inner.replace(/\*\//g, '* /')}* /}`);

  s = s.replace(/\bclass=/g, 'className=');

  s = s.replace(/onclick="switchTab\(this,'([^']+)','([^']+)'\)"/gi, (_, a, b) => {
    return `onClick={(e) => switchTab(e.currentTarget, '${a}', '${b}')}`;
  });

  s = s.replace(/onclick="nav\('([^']+)'\)"/gi, (_, id) => `onClick={() => setActiveScreen('${id}')}`);
  s = s.replace(/onclick="openModal\('([^']+)'\)"/gi, (_, id) => `onClick={() => openModal('${id}')}`);
  s = s.replace(/onclick="closeModal\(\)"/gi, 'onClick={closeModal}');

  s = s.replace(/style="([^"]*)"/g, (_, st) => `style={${inlineStyleToObjectExpr(st)}}`);

  s = s.replace(/<input([^>]*?)>/gi, (m, attrs) => {
    if (/\/>\s*$/.test(m)) return m;
    return `<input${attrs} />`;
  });
  s = s.replace(/<br\s*>/gi, '<br />');
  s = s.replace(/<hr([^>]*?)>/gi, (m, attrs) => {
    if (/\/>\s*$/.test(m)) return m;
    return `<hr${attrs} />`;
  });

  // Screens: active class from React state
  s = s.replace(
    /<div className="screen( active)?" id="(s-[^"]+)">/g,
    (_m, _act, id) =>
      `<div className={\`screen\${activeScreen === '${id}' ? ' active' : ''}\`} id="${id}">`
  );

  // Nav rows (sidebar + items that use setActiveScreen)
  s = s.replace(
    /<div className="ni( active)?" onClick=\{\(\) => setActiveScreen\('([^']+)'\)\}>/g,
    (_m, _act, id) =>
      `<div className={\`ni\${activeScreen === '${id}' ? ' active' : ''}\`} onClick={() => setActiveScreen('${id}')}>`
  );

  // Modal open state
  s = s.replace(
    /<div className="modal-overlay" id="(m-[^"]+)">/g,
    (_m, mid) =>
      `<div className={\`modal-overlay\${modalId === '${mid}' ? ' open' : ''}\`} id="${mid}">`
  );

  // Page title: dynamic icon + label
  s = s.replace(
    /<div id="pg-title"><i className="fa-solid fa-[^"]+ ic"><\/i>[^<]*<\/div>/,
    `<div id="pg-title">
        <i className={\`fa-solid fa-\${CM_PORTAL_ICONS[activeScreen] || 'gauge-high'} ic\`} />
        {CM_PORTAL_TITLES[activeScreen] || 'Dashboard'}
      </div>`
  );

  // Table cells whose text starts with "<" (e.g. "<40/yr") — must not parse as JSX tags
  s = s.replace(/\}\}>(<\d[^<]*)<\/td>/g, (_m, inner) => `}}>{${JSON.stringify(inner)}}</td>`);

  return s;
}

function scopeCss(css) {
  let c = css;
  c = c.replace(/^body\s*\{/m, '.cm-portal {');
  c = c.replace(/\bbody\{/g, '.cm-portal {');
  return `/* Crewing Manager Portal * /\n.cm-portal, .cm-portal * { box-sizing: border-box; }\n${c}`;
}

function main() {
  const raw = fs.readFileSync(SRC, 'utf8');
  const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
  const bodyMatch = raw.match(/<body>([\s\S]*?)<script>/);
  if (!styleMatch || !bodyMatch) {
    console.error('Could not parse HTML');
    process.exit(1);
  }

  const { titles, icons } = extractTitlesIcons(raw);
  const constBody = `/* Auto-generated from Crewing Manager portal prototype * /
export const CM_PORTAL_TITLES = ${JSON.stringify(titles, null, 2)};

export const CM_PORTAL_ICONS = ${JSON.stringify(icons, null, 2)};
`;
  fs.writeFileSync(OUT_CONST, constBody, 'utf8');
  console.log('Wrote', OUT_CONST);

  const css = scopeCss(styleMatch[1].trim());
  fs.writeFileSync(OUT_CSS, css, 'utf8');
  console.log('Wrote', OUT_CSS, css.length);

  const bodyInner = convertBody(bodyMatch[1].trim());

  const indented = bodyInner
    .split('\n')
    .map((line) => `      ${line}`)
    .join('\n');

  const jsxFile = `/* eslint-disable max-len * /
import React from 'react';
import { CM_PORTAL_ICONS, CM_PORTAL_TITLES } from './crewingManagerPortalConstants';

export function CrewingManagerPortalBody({
  activeScreen,
  setActiveScreen,
  modalId,
  openModal,
  closeModal,
  switchTab,
}) {
  return (
    <>
${indented}
    </>
  );
}
`;
  fs.writeFileSync(OUT_JSX, jsxFile, 'utf8');
  console.log('Wrote', OUT_JSX);
}

main();

========== */
