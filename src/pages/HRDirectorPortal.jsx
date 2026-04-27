import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import { 
  Bell, 
  X, 
  AlertTriangle, 
  FileText, 
  CheckCircle2, 
  Info,
  Calendar,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import './HRDirectorPortal.css';

const HRDirectorPortal = () => {
  const { user, logout, setUser } = useAuth();
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [activeModal, setActiveModal] = useState(null);
  const [activeTabs, setActiveTabs] = useState({
    crew: 'All Crew',
    rec: 'Active Requisitions',
    con: 'Active',
    pay: 'Payroll Summary',
    tr: 'Certificate Tracker',
    perf: 'Pending Reviews',
    app: 'Pending (7)',
    esc: 'Active (4)',
    set: 'General'
  });
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);

  // Profile States
  const [profileImageUrl, setProfileImageUrl] = useState(user?.profileImageUrl || '');
  const [profileBannerUrl, setProfileBannerUrl] = useState(user?.profileBannerUrl || '');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedLeaveRequest, setSelectedLeaveRequest] = useState(null);

  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  const displayName = user?.staffName || user?.fullName || 'HR Director';
  const displayInitials = displayName.split(' ').map(n => n[0]).join('').toUpperCase();

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (!user) return;
    setProfileImageUrl(user.profileImageUrl || '');
    setProfileBannerUrl(user.profileBannerUrl || '');
  }, [user]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const resp = await api.post('/client/profile/avatar', formData);
      const data = resp.data;
      if (data.profileImageUrl) {
        setProfileImageUrl(data.profileImageUrl);
        setUser(prev => ({ ...(prev || {}), profileImageUrl: data.profileImageUrl }));
        showToast('Profile photo updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error uploading image', 'error');
    }
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('banner', file);

    try {
      const resp = await api.post('/client/profile/banner', formData);
      const data = resp.data;
      if (data.profileBannerUrl) {
        setProfileBannerUrl(data.profileBannerUrl);
        setUser(prev => ({ ...(prev || {}), profileBannerUrl: data.profileBannerUrl }));
        setIsBannerPickerOpen(false);
        showToast('Profile banner updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error uploading banner', 'error');
    }
  };

  const selectPredefinedBanner = async (url) => {
    try {
      const resp = await api.post('/client/profile/banner-predefined', { bannerUrl: url });
      if (resp.status === 200) {
        setProfileBannerUrl(url);
        setUser(prev => ({ ...(prev || {}), profileBannerUrl: url }));
        setIsBannerPickerOpen(false);
        showToast('Profile banner updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to update banner', 'error');
    }
  };

  const predefinedBanners = [
    { id: 1, name: 'Deep Sea', url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80' },
    { id: 2, name: 'Sunset Marine', url: 'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?auto=format&fit=crop&q=80' },
    { id: 3, name: 'Ocean Blueprint', url: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80' },
    { id: 4, name: 'Vessel Night', url: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80' }
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const nav = (screen) => {
    setActiveScreen(screen);
    window.scrollTo(0, 0);
  };

  const openModal = (id) => setActiveModal(id);
  const closeModal = () => setActiveModal(null);

  const switchTab = (cat, tab) => {
    setActiveTabs(prev => ({ ...prev, [cat]: tab }));
  };

  const toggleSidebar = () => setIsSidebarMinimized(!isSidebarMinimized);

  const leaveRequests = [
    { id: 'LV-2026-041', crew: 'Capt. Rodriguez', rank: 'Master', type: 'Annual', from: 'Dec 15', to: 'Jan 12', replacement: 'Arranged', vessel: 'MV Crystal Bay', leaveType: 'Annual Leave', fromFull: 'Dec 15, 2026', toFull: 'Jan 12, 2027', duration: '28 days', entitlement: '30 days' },
    { id: 'LV-2026-040', crew: 'Maria Chen', rank: '3rd Officer', type: 'Vacation', from: 'Apr 28', to: 'May 12', replacement: 'Not Required', vessel: 'MT Pacific Star', leaveType: 'Vacation', fromFull: 'Apr 28, 2026', toFull: 'May 12, 2026', duration: '14 days', entitlement: '18 days' },
    { id: 'LV-2026-039', crew: 'John Santos', rank: 'AB Seaman', type: 'Sick', from: 'Apr 22', to: 'Apr 29', replacement: 'Searching', vessel: 'MV Oceanic Pride', leaveType: 'Sick Leave', fromFull: 'Apr 22, 2026', toFull: 'Apr 29, 2026', duration: '7 days', entitlement: 'N/A' }
  ];

  const openLeaveQueue = () => {
    setSelectedLeaveRequest(null);
    openModal('m-leave-queue');
  };

  const openLeaveReview = (req) => {
    setSelectedLeaveRequest(req || null);
    openModal('m-leave-review');
  };

  const screenTitles = {
    'dashboard': { icon: 'fa-gauge-high', title: 'Dashboard' },
    'profile': { icon: 'fa-user-circle', title: 'My Profile' },
    'crew-db': { icon: 'fa-users', title: 'Crew Database' },
    'recruitment': { icon: 'fa-user-plus', title: 'Recruitment' },
    'onboarding': { icon: 'fa-clipboard-check', title: 'Onboarding' },
    'contracts': { icon: 'fa-file-signature', title: 'Contracts' },
    'payroll': { icon: 'fa-money-check-dollar', title: 'Payroll & Benefits' },
    'crew-planning': { icon: 'fa-calendar-days', title: 'Crew Planning' },
    'leave': { icon: 'fa-plane-departure', title: 'Leave Management' },
    'training': { icon: 'fa-graduation-cap', title: 'Training & Certs' },
    'performance': { icon: 'fa-chart-line', title: 'Performance' },
    'compliance': { icon: 'fa-shield-halved', title: 'Compliance & Audit' },
    'grievances': { icon: 'fa-gavel', title: 'Grievances' },
    'medical': { icon: 'fa-heart-pulse', title: 'Medical & Welfare' },
    'analytics': { icon: 'fa-chart-pie', title: 'Workforce Analytics' },
    'reports': { icon: 'fa-file-chart-line', title: 'Reports Center' },
    'budget': { icon: 'fa-sack-dollar', title: 'HR Budget' },
    'approvals': { icon: 'fa-stamp', title: 'Approvals Center' },
    'escalation': { icon: 'fa-arrow-up-right-from-square', title: 'Escalation Hub' },
    'documents': { icon: 'fa-folder-open', title: 'Documents' },
    'settings': { icon: 'fa-gear', title: 'Settings' }
  };

  const notificationsList = [
    { title: "New Approval Escalation", desc: "Fleet Director escalated Budget Override ($145,000)", time: "2 hours ago", icon: <AlertTriangle size={14} />, color: "var(--danger)", bg: "rgba(232,69,69,.12)" },
    { title: "Certificate Expiry Alert", desc: "47 certificates expiring within 60 days", time: "4 hours ago", icon: <ShieldCheck size={14} />, color: "var(--danger)", bg: "rgba(232,69,69,.12)" },
    { title: "Manning Gap Warning", desc: "3 vessels below minimum manning levels", time: "6 hours ago", icon: <Info size={14} />, color: "var(--gold)", bg: "rgba(244,185,66,.12)" },
    { title: "New Recruitment Request", desc: "Chief Engineer requisition for MT Pacific Star", time: "1 day ago", icon: <UserPlus size={14} />, color: "var(--accent)", bg: "rgba(33,163,102,.12)" },
    { title: "Training Batch Completed", desc: "STCW Refresher batch for 12 crew finished", time: "2 days ago", icon: <CheckCircle2 size={14} />, color: "var(--success)", bg: "rgba(16,185,129,.12)" }
  ];

  const renderDashboard = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>HR Director Dashboard</h2><div className="sub">Maritime Crew Management Overview — April 2026</div></div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-add-crew')}><i className="fa-solid fa-plus"></i> Add Crew</button>
          <button className="tbtn green"><i className="fa-solid fa-download"></i> Export</button>
        </div>
      </div>

      <div className="ai-panel">
        <div className="ai-label"><i className="fa-solid fa-robot"></i> CrewDex AI Insight</div>
        <p>47 crew certificates expiring within 60 days require immediate attention. 3 vessels are below minimum manning levels. Recruitment pipeline has 12 active requisitions with average time-to-fill at 28 days. Recommend prioritizing STCW refresher training batch for Q2.</p>
      </div>

      <div className="esc-banner esc-banner-disabled">
        <div className="ei"><i className="fa-solid fa-triangle-exclamation"></i></div>
        <div>
          <div className="et">4 Escalations Pending — 2 from Fleet Director, 2 from MD Portal</div>
          <div className="es">Budget override request $145K, Manning exemption MV Oceanic Pride, Policy update approval, Union negotiation directive</div>
        </div>
        <i className="fa-solid fa-chevron-right" style={{ marginLeft: 'auto', color: 'var(--gold)' }}></i>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">Total Active Crew</div><div className="kv" style={{ color: 'var(--brand)' }}>2,847</div><div className="kd" style={{ color: 'var(--success)' }}><i className="fa-solid fa-arrow-up"></i> +34 this month</div></div>
        <div className="kpi"><div className="kl">Manning Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>96.2%</div><div className="pb"><div className="pf g" style={{ width: '96.2%' }}></div></div></div>
        <div className="kpi"><div className="kl">Open Requisitions</div><div className="kv" style={{ color: 'var(--gold)' }}>12</div><div className="kd" style={{ color: 'var(--text2)' }}>Avg time-to-fill: 28 days</div></div>
        <div className="kpi"><div className="kl">Cert Expiring (60d)</div><div className="kv" style={{ color: 'var(--danger)' }}>47</div><div className="kd" style={{ color: 'var(--danger)' }}><i className="fa-solid fa-exclamation-triangle"></i> 8 critical</div></div>
        <div className="kpi"><div className="kl">Monthly Payroll</div><div className="kv">$3.2M</div><div className="kd" style={{ color: 'var(--success)' }}><i className="fa-solid fa-arrow-down"></i> -2.1% vs budget</div></div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Fleet Manning Status</h3><button className="tbtn" type="button" disabled>View All</button></div>
          <div className="tw">
            <table>
              <thead><tr><th>Vessel</th><th>Required</th><th>Onboard</th><th>Status</th><th>Gap</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>24</td><td>22</td><td><span className="b b-gold"><i className="fa-solid fa-exclamation-triangle"></i> Under</span></td><td style={{ color: 'var(--danger)' }}>-2</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>28</td><td>28</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Full</span></td><td style={{ color: 'var(--success)' }}>0</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>22</td><td>22</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Full</span></td><td style={{ color: 'var(--success)' }}>0</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>30</td><td>29</td><td><span className="b b-gold"><i className="fa-solid fa-exclamation-triangle"></i> Under</span></td><td style={{ color: 'var(--danger)' }}>-1</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>26</td><td>25</td><td><span className="b b-gold"><i className="fa-solid fa-exclamation-triangle"></i> Under</span></td><td style={{ color: 'var(--danger)' }}>-1</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="c2 card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="ch"><h3><i className="fa-solid fa-funnel-dollar" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Recruitment Pipeline</h3><button className="tbtn" type="button" disabled>View All</button></div>
          <div className="chart-bars" style={{ marginTop: 'auto' }}>
            <div className="bar-col"><div className="bar-val">42</div><div className="bar" style={{ height: '80%', background: 'var(--brand)' }}></div><div className="bar-lbl">Applied</div></div>
            <div className="bar-col"><div className="bar-val">28</div><div className="bar" style={{ height: '55%', background: 'var(--accent2)' }}></div><div className="bar-lbl">Screened</div></div>
            <div className="bar-col"><div className="bar-val">15</div><div className="bar" style={{ height: '32%', background: '#1a8fe3' }}></div><div className="bar-lbl">Interview</div></div>
            <div className="bar-col"><div className="bar-val">8</div><div className="bar" style={{ height: '18%', background: 'var(--gold)' }}></div><div className="bar-lbl">Offer</div></div>
            <div className="bar-col"><div className="bar-val">5</div><div className="bar" style={{ height: '12%', background: 'var(--success)' }}></div><div className="bar-lbl">Hired</div></div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '8px' }}>Conversion Rate: <strong style={{ color: 'var(--brand)' }}>11.9%</strong> | Avg Time-to-Hire: <strong style={{ color: 'var(--text)' }}>28 days</strong></div>
        </div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-certificate" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> Certificate Expiry Alerts</h3><button className="tbtn danger" type="button" disabled>View All</button></div>
          <div className="tw">
            <table>
              <thead><tr><th>Crew Member</th><th>Certificate</th><th>Expiry</th><th>Urgency</th></tr></thead>
              <tbody>
                <tr><td>John Santos</td><td>STCW Basic Safety</td><td>May 12, 2026</td><td><span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span></td></tr>
                <tr><td>Maria Chen</td><td>GMDSS Operator</td><td>May 18, 2026</td><td><span className="b b-red"><i className="fa-solid fa-fire"></i> Critical</span></td></tr>
                <tr><td>Alexei Petrov</td><td>COC Deck Officer</td><td>Jun 05, 2026</td><td><span className="b b-gold"><i className="fa-solid fa-clock"></i> 39 days</span></td></tr>
                <tr><td>Wei Zhang</td><td>Medical Fitness</td><td>Jun 14, 2026</td><td><span className="b b-gold"><i className="fa-solid fa-clock"></i> 48 days</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-stamp" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Pending Approvals</h3><button className="tbtn green" type="button" disabled>View All (7)</button></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'rgba(232,69,69,.1)' }}><i className="fa-solid fa-dollar-sign"></i></div><div className="tl-body"><div className="tt">Overtime Budget Override — MV Oceanic Pride</div><div className="tm">$28,500 | Submitted by Fleet Director | 2 hours ago</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background: 'rgba(244,185,66,.1)' }}><i className="fa-solid fa-user-plus"></i></div><div className="tl-body"><div className="tt">Recruitment Requisition — Chief Engineer</div><div className="tm">MT Pacific Star | Priority: High | 6 hours ago</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--brand)', color: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-plane"></i></div><div className="tl-body"><div className="tt">Annual Leave — Capt. Rodriguez (28 days)</div><div className="tm">MV Crystal Bay | Dec 15-Jan 12 | Replacement arranged</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: '#1a8fe3', color: '#1a8fe3', background: 'rgba(26,143,227,.1)' }}><i className="fa-solid fa-graduation-cap"></i></div><div className="tl-body"><div className="tt">Training Budget — STCW Refresher Batch (12 crew)</div><div className="tm">$18,200 | Manila Training Center | 1 day ago</div></div></div>
        </div>
      </div>

      <div className="row">
        <div className="c3 card">
          <div className="ch"><h3>Crew by Department</h3></div>
          <div className="donut-wrap">
            <div className="donut" style={{ background: 'conic-gradient(var(--brand) 0% 35%, #1a8fe3 35% 55%, var(--gold) 55% 72%, #0fc4b5 72% 85%, var(--purple) 85% 100%)' }}><div className="donut-center">2,847</div></div>
            <div className="donut-legend">
              <div className="dl"><div className="dot" style={{ background: 'var(--brand)' }}></div> Deck — 997 (35%)</div>
              <div className="dl"><div className="dot" style={{ background: '#1a8fe3' }}></div> Engine — 569 (20%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--gold)' }}></div> Catering — 484 (17%)</div>
              <div className="dl"><div className="dot" style={{ background: '#0fc4b5' }}></div> Officers — 370 (13%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--purple)' }}></div> Other — 427 (15%)</div>
            </div>
          </div>
        </div>

        <div className="c3 card">
          <div className="ch"><h3>Monthly Attrition Trend</h3></div>
          <div className="chart-bars" style={{ height: '140px' }}>
            <div className="bar-col"><div className="bar-val">2.1%</div><div className="bar" style={{ height: '42%', background: 'var(--brand)' }}></div><div className="bar-lbl">Nov</div></div>
            <div className="bar-col"><div className="bar-val">1.8%</div><div className="bar" style={{ height: '36%', background: 'var(--brand)' }}></div><div className="bar-lbl">Dec</div></div>
            <div className="bar-col"><div className="bar-val">2.4%</div><div className="bar" style={{ height: '48%', background: 'var(--gold)' }}></div><div className="bar-lbl">Jan</div></div>
            <div className="bar-col"><div className="bar-val">1.9%</div><div className="bar" style={{ height: '38%', background: 'var(--brand)' }}></div><div className="bar-lbl">Feb</div></div>
            <div className="bar-col"><div className="bar-val">1.6%</div><div className="bar" style={{ height: '32%', background: 'var(--success)' }}></div><div className="bar-lbl">Mar</div></div>
            <div className="bar-col"><div className="bar-val">1.7%</div><div className="bar" style={{ height: '34%', background: 'var(--success)' }}></div><div className="bar-lbl">Apr</div></div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>Industry avg: <strong style={{ color: 'var(--gold)' }}>2.5%</strong> | Our avg: <strong style={{ color: 'var(--success)' }}>1.92%</strong></div>
        </div>

        <div className="c3 card">
          <div className="ch"><h3>Quick Actions</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button className="tbtn pri" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-add-crew')}><i className="fa-solid fa-user-plus"></i> Add New Crew Member</button>
            <button className="tbtn green" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-recruitment')}><i className="fa-solid fa-briefcase"></i> Create Requisition</button>
            <button className="tbtn blue" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-training')}><i className="fa-solid fa-graduation-cap"></i> Schedule Training</button>
            <button className="tbtn gold" style={{ width: '100%', justifyContent: 'center' }} onClick={openLeaveQueue}><i className="fa-solid fa-calendar-check"></i> Review Leave Requests</button>
            <button className="tbtn" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate to MD / Fleet Dir</button>
            <button className="tbtn danger" style={{ width: '100%', justifyContent: 'center' }} onClick={() => nav('compliance')}><i className="fa-solid fa-shield-halved"></i> Compliance Dashboard</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCrewDB = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Crew Database</h2><div className="sub">Complete maritime workforce directory — 2,847 active seafarers</div></div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-add-crew')}><i className="fa-solid fa-plus"></i> Add Crew</button>
          <button className="tbtn green"><i className="fa-solid fa-file-export"></i> Export CSV</button>
          <button className="tbtn"><i className="fa-solid fa-upload"></i> Bulk Import</button>
        </div>
      </div>

      <div className="fbar">
        <div className="sb2"><i className="fa-solid fa-search"></i><input placeholder="Search by name, rank, CDC number, vessel..." /></div>
        <select className="fsel"><option>All Departments</option><option>Deck</option><option>Engine</option><option>Catering</option><option>Officers</option></select>
        <select className="fsel"><option>All Ranks</option><option>Captain/Master</option><option>Chief Officer</option><option>Chief Engineer</option><option>2nd Officer</option><option>3rd Officer</option><option>AB Seaman</option><option>Oiler</option><option>Cook</option></select>
        <select className="fsel"><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select>
        <select className="fsel"><option>All Ranks</option><option>Captain</option><option>Chief Engineer</option></select>
      </div>

      <div className="tabs">
        {['All Crew', 'On Board', 'On Leave', 'Available', 'Training'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.crew === tab ? 'active' : ''}`} onClick={() => switchTab('crew', tab)}>{tab}</button>
        ))}
      </div>

      <div className="card">
        <div className="tw">
          {(activeTabs.crew === 'All Crew' || !activeTabs.crew) && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Department</th><th>Vessel</th><th>Nationality</th><th>Contract End</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2847</td><td><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div className="ava" style={{ width: '24px', height: '24px', fontSize: '9px', background: 'var(--brand)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>JS</div> John Santos</div></td><td>AB Seaman</td><td>Deck</td><td>MV Oceanic Pride</td><td>Filipino</td><td>Jul 15, 2026</td><td><span className="b b-green">On Board</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2846</td><td><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div className="ava" style={{ width: '24px', height: '24px', fontSize: '9px', background: '#1a8fe3', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>MC</div> Maria Chen</div></td><td>3rd Officer</td><td>Deck</td><td>MT Pacific Star</td><td>Chinese</td><td>Aug 22, 2026</td><td><span className="b b-green">On Board</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2845</td><td><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div className="ava" style={{ width: '24px', height: '24px', fontSize: '9px', background: 'var(--gold)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AP</div> Alexei Petrov</div></td><td>Chief Engineer</td><td>Engine</td><td>MV Crystal Bay</td><td>Ukrainian</td><td>Sep 10, 2026</td><td><span className="b b-green">On Board</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'On Board' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Vessel</th><th>Embark Date</th><th>Months on Board</th><th>Contract End</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2847</td><td>John Santos</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Jan 12, 2026</td><td>3.5m</td><td>Oct 12, 2026</td><td><button className="tbtn">Details</button></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2845</td><td>Alexei Petrov</td><td>Chief Engineer</td><td>MV Crystal Bay</td><td>Feb 05, 2026</td><td>2.7m</td><td>Feb 05, 2027</td><td><button className="tbtn">Details</button></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'On Leave' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Last Vessel</th><th>Leave Start</th><th>Expected Return</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2846</td><td>Maria Chen</td><td>3rd Officer</td><td>MT Pacific Star</td><td>Mar 20, 2026</td><td>May 15, 2026</td><td><span className="b b-blue">Vacation</span></td><td><button className="tbtn">Details</button></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'Available' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Readiness</th><th>Last Vessel</th><th>Cert Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2901</td><td>Rajesh Kumar</td><td>Oiler</td><td>Indian</td><td><span className="b b-green">Immediate</span></td><td>MV Pride</td><td><span className="b b-green">Valid</span></td><td><button className="tbtn pri">Assign</button></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2905</td><td>Yuki Tanaka</td><td>2nd Officer</td><td>Japanese</td><td><span className="b b-gold">14 Days</span></td><td>MT Horizon</td><td><span className="b b-green">Valid</span></td><td><button className="tbtn pri">Assign</button></td></tr>
              </tbody>
            </table>
          )}
          {activeTabs.crew === 'Training' && (
            <table>
              <thead><tr><th>Crew ID</th><th>Name</th><th>Rank</th><th>Course Name</th><th>Center</th><th>Dates</th><th>Status</th><th>Progress</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>CDX-2910</td><td>Wei Zhang</td><td>3rd Engineer</td><td>ECDIS Type Specific</td><td>Manila Center</td><td>Apr 25 - Apr 30</td><td><span className="b b-gold">In Progress</span></td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '65%' }}></div></div></td></tr>
              </tbody>
            </table>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid var(--border)', marginTop: '14px' }}>
          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>Showing records for {activeTabs.crew || 'All Crew'}</div>
          <div style={{ display: 'flex', gap: '4px' }}><button className="tbtn" style={{ padding: '4px 10px' }}>‹ Prev</button><button className="tbtn pri" style={{ padding: '4px 10px' }}>1</button><button className="tbtn" style={{ padding: '4px 10px' }}>Next ›</button></div>
        </div>
      </div>

    </div>
  );

  const renderRecruitment = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Recruitment Management</h2><div className="sub">Active requisitions, candidate pipeline, and hiring workflow</div></div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-recruitment')}><i className="fa-solid fa-plus"></i> New Requisition</button>
          <button className="tbtn green"><i className="fa-solid fa-download"></i> Export Report</button>
        </div>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">Open Requisitions</div><div className="kv" style={{ color: 'var(--brand)' }}>12</div></div>
        <div className="kpi"><div className="kl">Total Candidates</div><div className="kv">93</div></div>
        <div className="kpi"><div className="kl">Avg Time-to-Fill</div><div className="kv" style={{ color: 'var(--gold)' }}>28d</div></div>
        <div className="kpi"><div className="kl">Offer Acceptance</div><div className="kv" style={{ color: 'var(--success)' }}>87%</div></div>
        <div className="kpi"><div className="kl">Monthly Hires</div><div className="kv" style={{ color: 'var(--brand)' }}>5</div></div>
      </div>

      <div className="tabs">
        {['Active Requisitions', 'Candidate Pool', 'Interview Schedule', 'Offers & Hires'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.rec === tab ? 'active' : ''}`} onClick={() => switchTab('rec', tab)}>{tab}</button>
        ))}
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Req ID</th><th>Position</th><th>Vessel</th><th>Priority</th><th>Candidates</th><th>Stage</th><th>Created</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-042</td><td>Chief Engineer</td><td>MT Pacific Star</td><td><span className="b b-red">Critical</span></td><td>8</td><td>Interview</td><td>Apr 10</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-041</td><td>AB Seaman (x3)</td><td>MV Oceanic Pride</td><td><span className="b b-gold">High</span></td><td>15</td><td>Screening</td><td>Apr 08</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-040</td><td>2nd Officer</td><td>MV Sea Venture</td><td><span className="b b-blue">Medium</span></td><td>6</td><td>Offer Stage</td><td>Apr 02</td><td><span className="b b-gold">Pending Approval</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-039</td><td>Chief Cook</td><td>MT Global Horizon</td><td><span className="b b-gray">Normal</span></td><td>4</td><td>Sourcing</td><td>Mar 28</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>REQ-2026-038</td><td>Electrician</td><td>MV Crystal Bay</td><td><span className="b b-blue">Medium</span></td><td>3</td><td>Interview</td><td>Mar 25</td><td><span className="b b-green">Active</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderOnboarding = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Onboarding Pipeline</h2><div className="sub">New crew member processing and vessel assignment workflow</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-onboarding')}><i className="fa-solid fa-plus"></i> New Onboarding</button></div>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">In Progress</div><div className="kv" style={{ color: 'var(--brand)' }}>18</div></div>
        <div className="kpi"><div className="kl">Completed (MTD)</div><div className="kv" style={{ color: 'var(--success)' }}>7</div></div>
        <div className="kpi"><div className="kl">Avg Processing Time</div><div className="kv" style={{ color: 'var(--gold)' }}>12d</div></div>
        <div className="kpi"><div className="kl">Pending Documents</div><div className="kv" style={{ color: 'var(--danger)' }}>23</div></div>
      </div>

      <div className="card" style={{ marginBottom: '14px' }}>
        <div className="ch"><h3>Active Onboarding — Pedro Martinez (AB Seaman → MV Oceanic Pride)</h3></div>
        <div className="stepper">
          <div className="step done"><div className="sn"><i className="fa-solid fa-check"></i></div> Application</div>
          <div className="step done"><div className="sn"><i className="fa-solid fa-check"></i></div> Documents</div>
          <div className="step done"><div className="sn"><i className="fa-solid fa-check"></i></div> Medical Exam</div>
          <div className="step current"><div className="sn">4</div> Training</div>
          <div className="step"><div className="sn">5</div> Contract</div>
          <div className="step"><div className="sn">6</div> Visa/Travel</div>
          <div className="step"><div className="sn">7</div> Embarkation</div>
        </div>
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Name</th><th>Rank</th><th>Target Vessel</th><th>Stage</th><th>Progress</th><th>Start Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600 }}>Pedro Martinez</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Training</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '57%' }}></div></div></td><td>May 05</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Nguyen Van Hai</td><td>Oiler</td><td>MT Pacific Star</td><td>Documents</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '28%' }}></div></div></td><td>May 12</td><td><span className="b b-gold">Pending Docs</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Igor Volkov</td><td>3rd Engineer</td><td>MV Crystal Bay</td><td>Medical</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '42%' }}></div></div></td><td>May 08</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Kumar Singh</td><td>Cook</td><td>MT Global Horizon</td><td>Contract</td><td><div className="pb" style={{ width: '120px' }}><div className="pf brand" style={{ width: '71%' }}></div></div></td><td>May 01</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderContracts = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Contract Management</h2><div className="sub">Seafarer employment agreements, renewals, and MLC compliance</div></div>
        <div className="sh-actions">
          <button className="tbtn pri" onClick={() => openModal('m-contract')}><i className="fa-solid fa-plus"></i> New Contract</button>
          <button className="tbtn green"><i className="fa-solid fa-download"></i> Export</button>
        </div>
      </div>
      <div className="al al-w" style={{ marginBottom: '14px' }}><i className="fa-solid fa-exclamation-triangle"></i> <strong>23 contracts</strong> expiring within 60 days — review and initiate renewal process.</div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Active Contracts</div><div className="kv" style={{ color: 'var(--brand)' }}>2,104</div></div>
        <div className="kpi"><div className="kl">Expiring (60d)</div><div className="kv" style={{ color: 'var(--danger)' }}>23</div></div>
        <div className="kpi"><div className="kl">Pending Renewal</div><div className="kv" style={{ color: 'var(--gold)' }}>15</div></div>
        <div className="kpi"><div className="kl">Avg Duration</div><div className="kv">9.2m</div></div>
      </div>
      <div className="tabs">
        {['Active', 'Expiring Soon', 'Pending Renewal', 'Terminated'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.con === tab ? 'active' : ''}`} onClick={() => switchTab('con', tab)}>{tab}</button>
        ))}
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Contract ID</th><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Start</th><th>End</th><th>MLC Compliant</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2026-1042</td><td>John Santos</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Fixed Term</td><td>Jan 15</td><td>Jul 15</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Yes</span></td><td><span className="b b-green">Active</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2026-1038</td><td>Maria Chen</td><td>3rd Officer</td><td>MT Pacific Star</td><td>Fixed Term</td><td>Feb 22</td><td>Aug 22</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Yes</span></td><td><span className="b b-green">Active</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button><button className="tbtn" title="Edit"><i className="fa-solid fa-pen"></i></button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>SEA-2025-0987</td><td>Rajiv Patel</td><td>Bosun</td><td>MV Sea Venture</td><td>Fixed Term</td><td>Nov 05</td><td>May 05</td><td><span className="b b-green"><i className="fa-solid fa-check"></i> Yes</span></td><td><span className="b b-red">Expiring</span></td><td><div className="ca"><button className="tbtn gold" title="Renew"><i className="fa-solid fa-rotate"></i> Renew</button><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i></button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPayroll = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Payroll & Benefits</h2><div className="sub">Crew compensation, allotments, overtime, and benefits administration</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-payroll')}><i className="fa-solid fa-play"></i> Run Payroll</button><button className="tbtn green"><i className="fa-solid fa-file-invoice-dollar"></i> Payslips</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Monthly Payroll</div><div className="kv" style={{ color: 'var(--brand)' }}>$3.2M</div><div className="kd" style={{ color: 'var(--success)' }}>-2.1% vs budget</div></div>
        <div className="kpi"><div className="kl">Overtime Cost</div><div className="kv" style={{ color: 'var(--gold)' }}>$142K</div><div className="kd" style={{ color: 'var(--danger)' }}>+8.3% vs last month</div></div>
        <div className="kpi"><div className="kl">Allotments</div><div className="kv">1,847</div></div>
        <div className="kpi"><div className="kl">Pending</div><div className="kv" style={{ color: 'var(--danger)' }}>34</div></div>
      </div>
      <div className="tabs">
        {['Payroll Summary', 'Overtime Report', 'Allotments', 'Benefits'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.pay === tab ? 'active' : ''}`} onClick={() => switchTab('pay', tab)}>{tab}</button>
        ))}
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Payroll by Vessel</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Vessel</th><th>Crew Count</th><th>Base Pay</th><th>Overtime</th><th>Allowances</th><th>Total</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>MV Oceanic Pride</td><td>22</td><td>$185K</td><td>$28.5K</td><td>$12K</td><td style={{ fontWeight: 700 }}>$225.5K</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MT Pacific Star</td><td>28</td><td>$248K</td><td>$31K</td><td>$15K</td><td style={{ fontWeight: 700 }}>$294K</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MV Crystal Bay</td><td>22</td><td>$192K</td><td>$18K</td><td>$11K</td><td style={{ fontWeight: 700 }}>$221K</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MT Global Horizon</td><td>29</td><td>$265K</td><td>$35K</td><td>$16.5K</td><td style={{ fontWeight: 700 }}>$316.5K</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MV Sea Venture</td><td>25</td><td>$210K</td><td>$22K</td><td>$13K</td><td style={{ fontWeight: 700 }}>$245K</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3>Payroll Cost Trend</h3></div>
          <div className="chart-bars">
            <div className="bar-col"><div className="bar-val">$3.0M</div><div className="bar" style={{ height: '75%', background: 'var(--brand)' }}></div><div className="bar-lbl">Nov</div></div>
            <div className="bar-col"><div className="bar-val">$3.1M</div><div className="bar" style={{ height: '78%', background: 'var(--brand)' }}></div><div className="bar-lbl">Dec</div></div>
            <div className="bar-col"><div className="bar-val">$3.3M</div><div className="bar" style={{ height: '83%', background: 'var(--gold)' }}></div><div className="bar-lbl">Jan</div></div>
            <div className="bar-col"><div className="bar-val">$3.1M</div><div className="bar" style={{ height: '78%', background: 'var(--brand)' }}></div><div className="bar-lbl">Feb</div></div>
            <div className="bar-col"><div className="bar-val">$3.0M</div><div className="bar" style={{ height: '75%', background: 'var(--brand)' }}></div><div className="bar-lbl">Mar</div></div>
            <div className="bar-col"><div className="bar-val">$3.2M</div><div className="bar" style={{ height: '80%', background: 'var(--brand)' }}></div><div className="bar-lbl">Apr</div></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCrewPlanning = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Crew Planning & Scheduling</h2><div className="sub">Manning schedules, rotation planning, and vessel assignments</div></div>
        <div className="sh-actions"><button className="tbtn pri"><i className="fa-solid fa-plus"></i> New Assignment</button><button className="tbtn green"><i className="fa-solid fa-calendar"></i> Planning Calendar</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Fleet Manning</div><div className="kv" style={{ color: 'var(--brand)' }}>96.2%</div><div className="pb"><div className="pf brand" style={{ width: '96.2%' }}></div></div></div>
        <div className="kpi"><div className="kl">Crew Changes (30d)</div><div className="kv" style={{ color: 'var(--gold)' }}>24</div></div>
        <div className="kpi"><div className="kl">Pending Rotations</div><div className="kv">18</div></div>
        <div className="kpi"><div className="kl">Vessels Below Min</div><div className="kv" style={{ color: 'var(--danger)' }}>3</div></div>
      </div>
      <div className="row">
        <div className="col card">
          <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Vessel Manning Board</h3></div>
          <div className="row" style={{ marginBottom: 0 }}>
            <div className="c3 crew-card" style={{ borderLeft: '3px solid var(--danger)' }}>
              <div className="cn">MV Oceanic Pride</div><div className="cr">Bulk Carrier — Pacific Route</div>
              <div className="cm"><span>Required: <strong>24</strong></span><span>Onboard: <strong style={{ color: 'var(--danger)' }}>22</strong></span><span>Gap: <strong style={{ color: 'var(--danger)' }}>-2</strong></span></div>
              <div className="pb" style={{ marginTop: '8px' }}><div className="pf r" style={{ width: '92%' }}></div></div>
            </div>
            <div className="c3 crew-card" style={{ borderLeft: '3px solid var(--success)' }}>
              <div className="cn">MT Pacific Star</div><div className="cr">Tanker — Asia-Europe</div>
              <div className="cm"><span>Required: <strong>28</strong></span><span>Onboard: <strong>28</strong></span><span>Gap: <strong style={{ color: 'var(--success)' }}>0</strong></span></div>
              <div className="pb" style={{ marginTop: '8px' }}><div className="pf g" style={{ width: '100%' }}></div></div>
            </div>
            <div className="c3 crew-card" style={{ borderLeft: '3px solid var(--success)' }}>
              <div className="cn">MV Crystal Bay</div><div className="cr">Container — Trans-Pacific</div>
              <div className="cm"><span>Required: <strong>22</strong></span><span>Onboard: <strong>22</strong></span><span>Gap: <strong style={{ color: 'var(--success)' }}>0</strong></span></div>
              <div className="pb" style={{ marginTop: '8px' }}><div className="pf g" style={{ width: '100%' }}></div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="ch"><h3>Upcoming Crew Changes</h3></div>
        <div className="tw">
          <table>
            <thead><tr><th>Date</th><th>Vessel</th><th>Sign-Off</th><th>Replacement</th><th>Rank</th><th>Port</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>May 02</td><td>MV Oceanic Pride</td><td>Carlos Reyes</td><td>Pedro Martinez</td><td>AB Seaman</td><td>Manila</td><td><span className="b b-green">Confirmed</span></td></tr>
              <tr><td>May 05</td><td>MT Pacific Star</td><td>David Okonkwo</td><td>TBD</td><td>Oiler</td><td>Singapore</td><td><span className="b b-gold">Pending</span></td></tr>
              <tr><td>May 10</td><td>MV Sea Venture</td><td>Rajiv Patel</td><td>Anil Kumar</td><td>Bosun</td><td>Mumbai</td><td><span className="b b-green">Confirmed</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderLeave = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Leave Management</h2><div className="sub">Shore leave, annual leave, and compassionate leave administration</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={openLeaveQueue}><i className="fa-solid fa-calendar-check"></i> Bulk Review</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Pending Requests</div><div className="kv" style={{ color: 'var(--gold)' }}>8</div></div>
        <div className="kpi"><div className="kl">On Leave Now</div><div className="kv" style={{ color: 'var(--brand)' }}>398</div></div>
        <div className="kpi"><div className="kl">Returning (7d)</div><div className="kv" style={{ color: 'var(--success)' }}>12</div></div>
        <div className="kpi"><div className="kl">Rest Violations</div><div className="kv" style={{ color: 'var(--danger)' }}>2</div></div>
      </div>
      
      <div className="sh" style={{ marginTop: '20px', marginBottom: '12px' }}>
        <h3>Pending Leave Requests</h3>
      </div>
      
      <div className="row">
        {[
          { name: 'Capt. Rodriguez', rank: 'Master', vessel: 'MV Crystal Bay', type: 'Annual Leave', dur: '28 days', from: 'Dec 15', ava: 'CR' },
          { name: 'Andrei Kovalev', rank: '2nd Engineer', vessel: 'MT Global Horizon', type: 'Compassionate', dur: '14 days', from: 'May 05', ava: 'AK' },
          { name: 'Li Wei', rank: '3rd Officer', vessel: 'MV Oceanic Pride', type: 'Shore Leave', dur: '3 days', from: 'May 01', ava: 'LW' }
        ].map(req => (
          <div key={req.name} className="c3 req-card">
            <div className="req-head">
              <div className="req-ava">{req.ava}</div>
              <div className="req-info">
                <h4>{req.name}</h4>
                <span>{req.rank} • {req.vessel}</span>
              </div>
            </div>
            <div className="req-body">
              <div style={{ marginBottom: '6px' }}><strong>Type:</strong> {req.type}</div>
              <div style={{ marginBottom: '6px' }}><strong>Duration:</strong> {req.dur}</div>
              <div><strong>Proposed:</strong> {req.from} — 2026</div>
            </div>
            <div className="req-foot">
              <button className="tbtn success" style={{ flex: 1 }}>Approve</button>
              <button className="tbtn danger" style={{ flex: 1 }}>Reject</button>
              <button className="tbtn" style={{ padding: '4px 8px' }}><i className="fa-solid fa-ellipsis"></i></button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <div className="ch"><h3>Leave Calendar & Rotation Overview</h3></div>
        <div className="calendar-view" style={{ padding: '10px' }}>
          {/* Calendar grid placeholder */}
          <div className="sched-grid">
            {Array.from({ length: 14 }, (_, i) => i + 1).map(day => (
              <div key={day} className="sched-day" style={{ minHeight: '60px' }}>
                <span className="day-num">{day} May</span>
                {day === 5 && <div className="sched-event blue">Kovalev Starts</div>}
                {day === 12 && <div className="sched-event purple">Patel Returns</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );


  const renderTraining = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Training & Certifications</h2><div className="sub">STCW, MLC, COC management</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-training')}><i className="fa-solid fa-plus"></i> Schedule Training</button><button className="tbtn green"><i className="fa-solid fa-certificate"></i> Cert Report</button></div>
      </div>
      <div className="al al-d" style={{ marginBottom: '14px' }}><i className="fa-solid fa-fire"></i> <strong>8 critical certificates</strong> expiring within 30 days.</div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Valid Certs</div><div className="kv" style={{ color: 'var(--success)' }}>12,458</div></div>
        <div className="kpi"><div className="kl">Expiring (30d)</div><div className="kv" style={{ color: 'var(--danger)' }}>8</div></div>
        <div className="kpi"><div className="kl">STCW Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>98.1%</div></div>
        <div className="kpi"><div className="kl">In Training</div><div className="kv" style={{ color: 'var(--brand)' }}>130</div></div>
      </div>
      <div className="tabs">
        {['Certificate Tracker', 'Training Calendar', 'STCW Matrix', 'Training Centers'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.tr === tab ? 'active' : ''}`} onClick={() => switchTab('tr', tab)}>{tab}</button>
        ))}
      </div>

      <div className="card">
        {(!activeTabs.tr || activeTabs.tr === 'Certificate Tracker') && (
          <div className="tw">
            <table>
              <thead><tr><th>Crew Member</th><th>Cert Type</th><th>Issue</th><th>Expiry</th><th>Authority</th><th>Days Left</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>John Santos</td><td>STCW Basic Safety</td><td>May 12, 2021</td><td>May 12, 2026</td><td>MARINA (PH)</td><td style={{ color: 'var(--danger)', fontWeight: 700 }}>15</td><td><span className="b b-red">Critical</span></td><td><div className="ca"><button className="tbtn gold" title="Schedule"><i className="fa-solid fa-calendar-plus"></i> Schedule</button></div></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Maria Chen</td><td>GMDSS Operator</td><td>May 18, 2021</td><td>May 18, 2026</td><td>MSA (CN)</td><td style={{ color: 'var(--danger)', fontWeight: 700 }}>21</td><td><span className="b b-red">Critical</span></td><td><div className="ca"><button className="tbtn gold" title="Schedule"><i className="fa-solid fa-calendar-plus"></i> Schedule</button></div></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Alexei Petrov</td><td>COC Deck Officer</td><td>Jun 05, 2021</td><td>Jun 05, 2026</td><td>INSPECTORATE</td><td style={{ color: 'var(--gold)', fontWeight: 700 }}>39</td><td><span className="b b-gold">Expiring</span></td><td><div className="ca"><button className="tbtn gold" title="Schedule"><i className="fa-solid fa-calendar-plus"></i> Schedule</button></div></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Wei Zhang</td><td>Medical Fitness</td><td>Jun 14, 2024</td><td>Jun 14, 2026</td><td>MSA (CN)</td><td style={{ color: 'var(--gold)', fontWeight: 700 }}>48</td><td><span className="b b-gold">Expiring</span></td><td><div className="ca"><button className="tbtn gold" title="Schedule"><i className="fa-solid fa-calendar-plus"></i> Schedule</button></div></td></tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTabs.tr === 'Training Calendar' && (
          <div className="calendar-view">
            <div className="ch" style={{ marginBottom: '10px' }}>
              <h4>May 2026</h4>
              <div className="ca"><button className="tbtn">‹</button><button className="tbtn">Today</button><button className="tbtn">›</button></div>
            </div>
            <div className="sched-grid">
              {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                <div key={day} className={`sched-day ${day === 27 ? 'today' : ''}`}>
                  <span className="day-num">{day}</span>
                  {day === 12 && <div className="sched-event gold">Santos: Basic Safety</div>}
                  {day === 15 && <div className="sched-event blue">Manila Center: Firefighting</div>}
                  {day === 22 && <div className="sched-event purple">Officer Seminar</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTabs.tr === 'STCW Matrix' && (
          <div className="tw">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th style={{ writingMode: 'horizontal-tb', height: 'auto', transform: 'none' }}>Crew Member</th>
                  <th>Basic Safety</th>
                  <th>Firefighting</th>
                  <th>Medical First Aid</th>
                  <th>Survival Craft</th>
                  <th>GMDSS</th>
                  <th>ECDIS</th>
                  <th>Tanker Familiar.</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>John Santos</td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot warn"></span></td><td>—</td><td>—</td><td>—</td></tr>
                <tr><td>Maria Chen</td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot err"></span></td><td><span className="status-dot ok"></span></td><td>—</td></tr>
                <tr><td>Alexei Petrov</td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td><span className="status-dot ok"></span></td><td>—</td><td>—</td><td><span className="status-dot ok"></span></td></tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTabs.tr === 'Training Centers' && (
          <div className="center-grid">
            {[
              { name: 'Manila Maritime Center', loc: 'Manila, PH', img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=200' },
              { name: 'Mumbai Academy', loc: 'Mumbai, IN', img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=200' },
              { name: 'Singapore MPA', loc: 'Singapore, SG', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200' }
            ].map(center => (
              <div key={center.name} className="center-card">
                <img src={center.img} className="center-img" alt={center.name} />
                <div className="center-info">
                  <h4>{center.name}</h4>
                  <p><i className="fa-solid fa-location-dot"></i> {center.loc}</p>
                  <button className="tbtn" style={{ marginTop: '10px' }}>View Courses</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );

  const renderPerformance = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Performance Management</h2><div className="sub">Crew appraisals, KPIs, competency assessments</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-performance')}><i className="fa-solid fa-plus"></i> New Appraisal</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Appraisals Due</div><div className="kv" style={{ color: 'var(--gold)' }}>45</div></div>
        <div className="kpi"><div className="kl">Completed (Q2)</div><div className="kv" style={{ color: 'var(--success)' }}>312</div></div>
        <div className="kpi"><div className="kl">Avg Rating</div><div className="kv" style={{ color: 'var(--brand)' }}>4.2/5</div></div>
        <div className="kpi"><div className="kl">Promotion Eligible</div><div className="kv" style={{ color: 'var(--brand)' }}>28</div></div>
      </div>
      <div className="tabs">
        {['Pending Reviews', 'Completed', 'Promotions', 'Competency Matrix'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.perf === tab ? 'active' : ''}`} onClick={() => switchTab('perf', tab)}>{tab}</button>
        ))}
      </div>
      <div className="card">
        {(!activeTabs.perf || activeTabs.perf === 'Pending Reviews') && (
          <div className="tw">
            <table>
              <thead><tr><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Period</th><th>Reviewer</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>Alexei Petrov</td><td>Chief Engineer</td><td>MV Crystal Bay</td><td>Q2 2026</td><td>HR Director</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn pri">Start Appraisal</button></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Rajesh Kumar</td><td>Oiler</td><td>MV Oceanic Pride</td><td>Q2 2026</td><td>Chief Engineer</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn">Remind</button></td></tr>
              </tbody>
            </table>
          </div>
        )}
        {activeTabs.perf === 'Completed' && (
          <div className="tw">
            <table>
              <thead><tr><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Period</th><th>Score</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>John Santos</td><td>AB Seaman</td><td>MV Oceanic Pride</td><td>Q1 2026</td><td style={{ color: 'var(--success)', fontWeight: 700 }}>4.5/5</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn">View PDF</button></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Maria Chen</td><td>3rd Officer</td><td>MT Pacific Star</td><td>Q1 2026</td><td style={{ color: 'var(--brand)', fontWeight: 700 }}>4.2/5</td><td><span className="b b-green">Completed</span></td><td><button className="tbtn">View PDF</button></td></tr>
              </tbody>
            </table>
          </div>
        )}
        {activeTabs.perf === 'Promotions' && (
          <div className="tw">
            <table>
              <thead><tr><th>Crew Member</th><th>Current Rank</th><th>Target Rank</th><th>Sea Time</th><th>Rec. By</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>Yuki Tanaka</td><td>2nd Officer</td><td>Chief Officer</td><td>36 months</td><td>Master</td><td><span className="b b-brand">Eligible</span></td><td><button className="tbtn pri">Process</button></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Anil Kumar</td><td>Messman</td><td>AB Cook</td><td>24 months</td><td>Chief Cook</td><td><span className="b b-brand">Eligible</span></td><td><button className="tbtn pri">Process</button></td></tr>
              </tbody>
            </table>
          </div>
        )}
        {activeTabs.perf === 'Competency Matrix' && (
          <div className="tw">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th style={{ writingMode: 'horizontal-tb', height: 'auto', transform: 'none' }}>Competency Area</th>
                  <th>Deck Officers</th>
                  <th>Engine Officers</th>
                  <th>Ratings</th>
                  <th>Catering</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Technical Skill</td><td><span className="b b-green">4.2</span></td><td><span className="b b-green">4.5</span></td><td><span className="b b-gold">3.8</span></td><td><span className="b b-green">4.1</span></td></tr>
                <tr><td>Safety Culture</td><td><span className="b b-green">4.8</span></td><td><span className="b b-green">4.7</span></td><td><span className="b b-green">4.5</span></td><td><span className="b b-green">4.6</span></td></tr>
                <tr><td>Leadership</td><td><span className="b b-gold">3.9</span></td><td><span className="b b-green">4.1</span></td><td><span className="b b-gold">3.2</span></td><td><span className="b b-gold">3.5</span></td></tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  const renderCompliance = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Compliance & Audit</h2><div className="sub">STCW, MLC, ISM Code, ISPS compliance tracking</div></div>
        <div className="sh-actions"><button className="tbtn pri"><i className="fa-solid fa-plus"></i> New Audit</button><button className="tbtn green"><i className="fa-solid fa-file-pdf"></i> Compliance Report</button></div>
      </div>
      <div className="al al-i" style={{ marginBottom: '14px' }}><i className="fa-solid fa-shield-halved"></i> Next PSC inspection: <strong>MV Oceanic Pride — May 15, 2026</strong>.</div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Overall Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>97.3%</div><div className="pb"><div className="pf g" style={{ width: '97.3%' }}></div></div></div>
        <div className="kpi"><div className="kl">Open Findings</div><div className="kv" style={{ color: 'var(--gold)' }}>5</div></div>
        <div className="kpi"><div className="kl">Audit Score</div><div className="kv" style={{ color: 'var(--success)' }}>94/100</div></div>
        <div className="kpi"><div className="kl">PSC Deficiencies</div><div className="kv" style={{ color: 'var(--brand)' }}>0</div></div>
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Compliance by Framework</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Framework</th><th>Score</th><th>Status</th><th>Last Audit</th><th>Next Due</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>STCW 2010</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '98.1%' }}></div></div></td><td><span className="b b-green">98.1%</span></td><td>Mar 2026</td><td>Sep 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>MLC 2006</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '96.5%' }}></div></div></td><td><span className="b b-green">96.5%</span></td><td>Feb 2026</td><td>Aug 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>ISM Code</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '97.8%' }}></div></div></td><td><span className="b b-green">97.8%</span></td><td>Jan 2026</td><td>Jul 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>ISPS Code</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '99%' }}></div></div></td><td><span className="b b-green">99.0%</span></td><td>Apr 2026</td><td>Oct 2026</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3>Open Audit Findings</h3></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'rgba(232,69,69,.1)' }}><i className="fa-solid fa-exclamation"></i></div><div className="tl-body"><div className="tt">MLC Rest Hour Non-Compliance — MV Sea Venture</div><div className="tm">#AUD-2026-018 | Due: May 10 | Severity: High</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background: 'rgba(244,185,66,.1)' }}><i className="fa-solid fa-file"></i></div><div className="tl-body"><div className="tt">Incomplete Crew Records — MT Global Horizon</div><div className="tm">#AUD-2026-016 | Due: May 20 | Severity: Medium</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--brand)', color: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-graduation-cap"></i></div><div className="tl-body"><div className="tt">Overdue STCW Refresher — 3 crew members</div><div className="tm">#AUD-2026-014 | Due: May 30 | Severity: Medium</div></div></div>
        </div>
      </div>
    </div>
  );

  const renderGrievances = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Grievances & Disciplinary</h2><div className="sub">Crew complaints, disciplinary actions, investigations</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-grievance')}><i className="fa-solid fa-plus"></i> File Grievance</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Open Grievances</div><div className="kv" style={{ color: 'var(--danger)' }}>3</div></div>
        <div className="kpi"><div className="kl">Under Investigation</div><div className="kv" style={{ color: 'var(--gold)' }}>2</div></div>
        <div className="kpi"><div className="kl">Resolved (Q2)</div><div className="kv" style={{ color: 'var(--success)' }}>8</div></div>
        <div className="kpi"><div className="kl">Avg Resolution</div><div className="kv">14d</div></div>
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Case ID</th><th>Filed By</th><th>Category</th><th>Vessel</th><th>Date</th><th>Severity</th><th>Stage</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>GRV-2026-028</td><td>Anonymous</td><td><span className="b b-red">Harassment</span></td><td>MT Global Horizon</td><td>Apr 22</td><td><span className="b b-red">High</span></td><td>Investigation</td><td><span className="b b-gold">Open</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>GRV-2026-027</td><td>Crew Rep</td><td><span className="b b-gold">Conditions</span></td><td>MV Oceanic Pride</td><td>Apr 18</td><td><span className="b b-gold">Medium</span></td><td>Review</td><td><span className="b b-gold">Open</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>GRV-2026-026</td><td>Igor Volkov</td><td><span className="b b-blue">Wage Dispute</span></td><td>MV Crystal Bay</td><td>Apr 10</td><td><span className="b b-blue">Low</span></td><td>Mediation</td><td><span className="b b-brand">In Progress</span></td><td><div className="ca"><button className="tbtn" title="View"><i className="fa-solid fa-eye"></i> View</button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderMedical = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Medical & Welfare</h2><div className="sub">Crew health records, fitness certificates, welfare programs</div></div>
        <div className="sh-actions"><button className="tbtn pri"><i className="fa-solid fa-plus"></i> New Case</button><button className="tbtn green"><i className="fa-solid fa-download"></i> Report</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Medical Fit</div><div className="kv" style={{ color: 'var(--success)' }}>2,798</div></div>
        <div className="kpi"><div className="kl">Temp Unfit</div><div className="kv" style={{ color: 'var(--gold)' }}>38</div></div>
        <div className="kpi"><div className="kl">Active P&I Cases</div><div className="kv" style={{ color: 'var(--gold)' }}>7</div></div>
        <div className="kpi"><div className="kl">Certs Expiring</div><div className="kv" style={{ color: 'var(--danger)' }}>14</div></div>
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Active Medical Cases</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Case ID</th><th>Crew Member</th><th>Condition</th><th>Vessel</th><th>P&I Status</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>MED-2026-041</td><td>Chen Wei Lin</td><td>Knee Injury</td><td>MV Sea Venture</td><td><span className="b b-green">Covered</span></td><td><span className="b b-gold">Treatment</span></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>MED-2026-039</td><td>Ahmed Hassan</td><td>Appendicitis</td><td>MT Pacific Star</td><td><span className="b b-green">Covered</span></td><td><span className="b b-brand">Recovery</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3>Welfare Programs</h3></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: 'var(--brand)', background: 'var(--brand-glow)' }}><i className="fa-solid fa-heart"></i></div><div className="tl-body"><div className="tt">Mental Health Support Program</div><div className="tm">24/7 helpline | 145 sessions this quarter | Satisfaction: 4.6/5</div></div></div>
          <div className="tl-item"><div className="tl-dot" style={{ borderColor: '#1a8fe3', background: 'rgba(26,143,227,.1)' }}><i className="fa-solid fa-wifi"></i></div><div className="tl-body"><div className="tt">Crew Connectivity Initiative</div><div className="tm">Free Wi-Fi on all vessels | 98% uptime | Budget: $45K/qtr</div></div></div>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Workforce Analytics</h2><div className="sub">Data-driven insights into crew demographics</div></div>
        <div className="sh-actions"><button className="tbtn green"><i className="fa-solid fa-download"></i> Download Report</button></div>
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Crew by Nationality</h3></div>
          <div className="donut-wrap">
            <div className="donut" style={{ background: 'conic-gradient(var(--brand) 0% 38%, #1a8fe3 38% 58%, var(--gold) 58% 72%, #0fc4b5 72% 84%, var(--purple) 84% 100%)' }}><div className="donut-center">2,847</div></div>
            <div className="donut-legend">
              <div className="dl"><div className="dot" style={{ background: 'var(--brand)' }}></div> Filipino — 1,082 (38%)</div>
              <div className="dl"><div className="dot" style={{ background: '#1a8fe3' }}></div> Indian — 569 (20%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--gold)' }}></div> Ukrainian — 399 (14%)</div>
              <div className="dl"><div className="dot" style={{ background: '#0fc4b5' }}></div> Chinese — 341 (12%)</div>
              <div className="dl"><div className="dot" style={{ background: 'var(--purple)' }}></div> Others — 456 (16%)</div>
            </div>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3>Crew by Rank Category</h3></div>
          <div className="chart-bars">
            <div className="bar-col"><div className="bar-val">370</div><div className="bar" style={{ height: '52%', background: 'var(--brand)' }}></div><div className="bar-lbl">Officers</div></div>
            <div className="bar-col"><div className="bar-val">569</div><div className="bar" style={{ height: '80%', background: '#1a8fe3' }}></div><div className="bar-lbl">Engineers</div></div>
            <div className="bar-col"><div className="bar-val">997</div><div className="bar" style={{ height: '100%', background: 'var(--gold)' }}></div><div className="bar-lbl">Ratings</div></div>
            <div className="bar-col"><div className="bar-val">484</div><div className="bar" style={{ height: '68%', background: '#0fc4b5' }}></div><div className="bar-lbl">Catering</div></div>
            <div className="bar-col"><div className="bar-val">427</div><div className="bar" style={{ height: '60%', background: 'var(--purple)' }}></div><div className="bar-lbl">Other</div></div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="c3 card">
          <div className="ch"><h3>Retention Rate (12m)</h3></div>
          <div style={{ textAlign: 'center', padding: '10px 0' }}><div style={{ fontSize: '44px', fontWeight: 800, color: 'var(--success)' }}>87.4%</div><div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '4px' }}>Industry Avg: 82% | Target: 90%</div></div>
        </div>
        <div className="c3 card">
          <div className="ch"><h3>Avg Tenure</h3></div>
          <div style={{ textAlign: 'center', padding: '10px 0' }}><div style={{ fontSize: '44px', fontWeight: 800, color: 'var(--brand)' }}>4.2y</div><div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '4px' }}>Officers: 6.1y | Ratings: 3.4y</div></div>
        </div>
        <div className="c3 card">
          <div className="ch"><h3>Training ROI</h3></div>
          <div style={{ textAlign: 'center', padding: '10px 0' }}><div style={{ fontSize: '44px', fontWeight: 800, color: 'var(--gold)' }}>3.2x</div><div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '4px' }}>$1 invested = $3.20 gain</div></div>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Reports Center</h2><div className="sub">Generate, schedule, and download reports</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-new-report')}><i className="fa-solid fa-plus"></i> New Report</button></div>
      </div>
      <div className="row">
        <div className="c3 sc" onClick={() => nav('crew-db')}><div className="si" style={{ background: 'var(--brand-glow)', color: 'var(--brand)' }}><i className="fa-solid fa-users"></i></div><div className="sl">Crew Report</div><div className="sv" style={{ fontSize: '16px' }}>Crew Roster & Status</div><div className="ss">Full crew list with contract and cert details</div></div>
        <div className="c3 sc" onClick={() => nav('payroll')}><div className="si" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}><i className="fa-solid fa-money-check"></i></div><div className="sl">Financial</div><div className="sv" style={{ fontSize: '16px' }}>Payroll Summary</div><div className="ss">Breakdown by vessel, rank, and cost center</div></div>
        <div className="c3 sc" onClick={() => nav('compliance')}><div className="si" style={{ background: 'rgba(46,204,113,.12)', color: 'var(--success)' }}><i className="fa-solid fa-shield-halved"></i></div><div className="sl">Compliance</div><div className="sv" style={{ fontSize: '16px' }}>STCW/MLC Audit</div><div className="ss">Certificate validity and compliance gaps</div></div>
      </div>
      <div className="row">
        <div className="c3 sc" onClick={() => nav('training')}><div className="si" style={{ background: 'rgba(26,143,227,.12)', color: '#1a8fe3' }}><i className="fa-solid fa-graduation-cap"></i></div><div className="sl">Training</div><div className="sv" style={{ fontSize: '16px' }}>Training Matrix</div><div className="ss">Certification expiry timeline and schedule</div></div>
        <div className="c3 sc" onClick={() => nav('analytics')}><div className="si" style={{ background: 'rgba(142,68,173,.12)', color: 'var(--purple)' }}><i className="fa-solid fa-chart-pie"></i></div><div className="sl">Analytics</div><div className="sv" style={{ fontSize: '16px' }}>Workforce Demographics</div><div className="ss">Nationality, rank, age distribution analysis</div></div>
        <div className="c3 sc" onClick={() => nav('grievances')}><div className="si" style={{ background: 'rgba(232,69,69,.12)', color: 'var(--danger)' }}><i className="fa-solid fa-gavel"></i></div><div className="sl">Relations</div><div className="sv" style={{ fontSize: '16px' }}>Grievance & Disciplinary</div><div className="ss">Open cases and resolution trends</div></div>
      </div>
    </div>
  );

  const renderBudget = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>HR Budget & Cost Center</h2><div className="sub">Annual allocation and spend tracking</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-budget-req')}><i className="fa-solid fa-plus"></i> Budget Request</button><button className="tbtn green"><i className="fa-solid fa-download"></i> Export</button></div>
      </div>
      <div className="kpi-row">
        <div className="kpi"><div className="kl">Annual Budget</div><div className="kv" style={{ color: 'var(--brand)' }}>$42.5M</div></div>
        <div className="kpi"><div className="kl">YTD Spend</div><div className="kv">$14.2M</div><div className="kd" style={{ color: 'var(--success)' }}>33.4% utilized</div></div>
        <div className="kpi"><div className="kl">Variance</div><div className="kv" style={{ color: 'var(--success)' }}>-$280K</div><div className="kd" style={{ color: 'var(--success)' }}>Under budget</div></div>
        <div className="kpi"><div className="kl">Forecast EOY</div><div className="kv" style={{ color: 'var(--gold)' }}>$41.8M</div></div>
      </div>
      <div className="card">
        <div className="ch"><h3>Budget Allocation by Category</h3></div>
        <div className="tw">
          <table>
            <thead><tr><th>Category</th><th>Annual Budget</th><th>YTD Spend</th><th>Variance</th><th>Utilization</th><th>Trend</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600 }}>Crew Payroll</td><td>$38.4M</td><td>$12.8M</td><td style={{ color: 'var(--success)' }}>-$200K</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '33.3%' }}></div></div></td><td><i className="fa-solid fa-arrow-down" style={{ color: 'var(--success)' }}></i> On track</td></tr>
              <tr><td style={{ fontWeight: 600 }}>Training & Dev</td><td>$1.8M</td><td>$620K</td><td style={{ color: 'var(--danger)' }}>+$40K</td><td><div className="pb" style={{ width: '100px' }}><div className="pf o" style={{ width: '34.4%' }}></div></div></td><td><i className="fa-solid fa-arrow-up" style={{ color: 'var(--gold)' }}></i> Slightly over</td></tr>
              <tr><td style={{ fontWeight: 600 }}>Recruitment</td><td>$850K</td><td>$310K</td><td style={{ color: 'var(--success)' }}>-$50K</td><td><div className="pb" style={{ width: '100px' }}><div className="pf g" style={{ width: '36.5%' }}></div></div></td><td><i className="fa-solid fa-arrow-down" style={{ color: 'var(--success)' }}></i> On track</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderApprovals = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Approvals Center</h2><div className="sub">Pending HR approvals</div></div>
      </div>
      <div className="tabs">
        {['Pending (7)', 'Approved', 'Rejected', 'Escalated to MD'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.app === tab ? 'active' : ''}`} onClick={() => switchTab('app', tab)}>{tab}</button>
        ))}
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>ID</th><th>Type</th><th>Description</th><th>Requester</th><th>Amount</th><th>Priority</th><th>Time</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-087</td><td><span className="b b-gold">Budget</span></td><td>Overtime Override — MV Oceanic</td><td>Fleet Dir</td><td>$28,500</td><td><span className="b b-red">High</span></td><td>2h ago</td><td><div className="ca"><button className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button><button className="tbtn gold" title="Escalate"><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate</button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-086</td><td><span className="b b-blue">Recruitment</span></td><td>Req — Chief Eng, Pacific Star</td><td>Crewing Mgr</td><td>—</td><td><span className="b b-red">Critical</span></td><td>6h ago</td><td><div className="ca"><button className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button></div></td></tr>
              <tr><td style={{ fontWeight: 600, color: 'var(--brand)' }}>HR-2026-085</td><td><span className="b b-teal">Leave</span></td><td>Annual Leave 28d — Rodriguez</td><td>Rodriguez</td><td>—</td><td><span className="b b-blue">Medium</span></td><td>1d ago</td><td><div className="ca"><button className="tbtn success" title="Approve"><i className="fa-solid fa-check"></i> Approve</button></div></td></tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderEscalation = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Inter-Portal Escalation Hub</h2><div className="sub">MD / Fleet / HR Cross-Portal Communications</div></div>
        <div className="sh-actions"><button className="tbtn pri" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square"></i> New Escalation</button></div>
      </div>

      <div className="al al-w" style={{ marginBottom: '14px' }}><i className="fa-solid fa-link"></i> Cross-portal communications are visible in MD and Fleet Director Portals. Decisions here affect global vessel policy.</div>

      <div className="row" style={{ marginBottom: '14px' }}>
        <div className="c3 portal-link">
          <div className="pl-icon" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}><i className="fa-solid fa-crown"></i></div>
          <div><div style={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>MD Director Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>2 sent | 1 pending decision</div></div>
          <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
        </div>
        <div className="c3 portal-link">
          <div className="pl-icon" style={{ background: 'rgba(26,143,227,.12)', color: '#1a8fe3' }}><i className="fa-solid fa-ship"></i></div>
          <div><div style={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>Fleet Director Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>2 items received</div></div>
          <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
        </div>
        <div className="c3 portal-link">
          <div className="pl-icon" style={{ background: 'var(--brand-glow)', color: 'var(--brand)' }}><i className="fa-solid fa-users-gear"></i></div>
          <div><div style={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>HR Portal (You)</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>4 active items</div></div>
          <span className="b b-brand" style={{ marginLeft: 'auto' }}>Active</span>
        </div>
      </div>

      <div className="card" style={{ marginTop: '14px', marginBottom: '14px' }}>
        <div className="ch"><h3><i className="fa-solid fa-reply-all" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Recent MD Responses</h3></div>
        <div className="row" style={{ marginBottom: 0 }}>
          <div className="c3" style={{ borderRight: '1px solid var(--border)', paddingRight: '10px' }}>
            <div style={{ fontSize: '10px', color: 'var(--text2)', marginBottom: '4px' }}>Reply to ESC-HR→MD-001 (Training Budget)</div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', color: 'var(--text)' }}>"Approved the $145K allocation. Proceed with the Manila Training Center contract. Ensure all certs are MLC compliant."</div>
            <div style={{ marginTop: '6px', fontSize: '9px', color: 'var(--gold)', fontWeight: 700 }}>— Managing Director, 1h ago</div>
          </div>
          <div className="c3" style={{ borderRight: '1px solid var(--border)', paddingLeft: '10px', paddingRight: '10px' }}>
            <div style={{ fontSize: '10px', color: 'var(--text2)', marginBottom: '4px' }}>Reply to ESC-HR→MD-002 (Wage Increment)</div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', color: 'var(--text)' }}>"Need more data on competitor rates before I sign off on the 5% fleet-wide increment. Check with Fleet Dir first."</div>
            <div style={{ marginTop: '6px', fontSize: '9px', color: 'var(--gold)', fontWeight: 700 }}>— Managing Director, 4h ago</div>
          </div>
          <div className="c3" style={{ paddingLeft: '10px' }}>
            <div style={{ fontSize: '10px', color: 'var(--text2)', marginBottom: '4px' }}>Global Policy Directive</div>
            <div style={{ fontSize: '11px', fontStyle: 'italic', color: 'var(--text)' }}>"All new recruitment for Deck Officers should prioritize candidates with valid US Visas for the upcoming Brazil-USA trade route."</div>
            <div style={{ marginTop: '6px', fontSize: '9px', color: 'var(--gold)', fontWeight: 700 }}>— Managing Director, 1d ago</div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3>Escalation Authority Hierarchy</h3></div>
          <div className="hierarchy-flow">
            <div className="h-node" style={{ background: 'rgba(244,185,66,.15)', border: '1px solid rgba(244,185,66,0.3)', color: 'var(--gold)' }}>MD Director<small>Policy / Budget &gt;$50K</small></div>
            <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i> <i className="fa-solid fa-arrow-up"></i></div>
            <div className="h-node" style={{ background: 'var(--brand-glow)', border: '1px solid rgba(46,125,50,0.3)', color: 'var(--brand)' }}>HR Director (You)<small>Budget ≤$50K / Crew Mgmt</small></div>
            <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i> <i className="fa-solid fa-arrow-up"></i></div>
            <div className="h-row">
              <div className="h-node" style={{ background: 'rgba(26,143,227,.12)', border: '1px solid rgba(26,143,227,0.3)', color: '#1a8fe3' }}>Fleet Director</div>
              <div className="h-node" style={{ background: 'rgba(142,68,173,.12)', border: '1px solid rgba(142,68,173,0.3)', color: 'var(--purple)' }}>Crewing Mgr</div>
              <div className="h-node" style={{ background: 'rgba(15,196,181,.12)', border: '1px solid rgba(15,196,181,0.3)', color: '#0fc4b5' }}>Training Mgr</div>
            </div>
          </div>
        </div>

        <div className="c2 card">
          <div className="ch"><h3>Active Escalations</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>ID</th><th>Direction</th><th>Subject</th><th>From</th><th>To</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600, color: 'var(--gold)' }}>ESC-HR→MD-001</td><td><span className="b b-gold">↑ To MD</span></td><td>Training Budget $145K</td><td>HR Dir</td><td>MD Dir</td><td><span className="b b-gold">Awaiting MD</span></td></tr>
                <tr><td style={{ fontWeight: 600, color: '#1a8fe3' }}>ESC-FD→HR-003</td><td><span className="b b-blue">↓ From FD</span></td><td>Manning Exemption — Pride</td><td>Fleet Dir</td><td>HR Dir</td><td><span className="b b-brand">Reviewing</span></td></tr>
                <tr><td style={{ fontWeight: 600, color: 'var(--gold)' }}>ESC-HR→MD-002</td><td><span className="b b-gold">↑ To MD</span></td><td>Wage Increment 5%</td><td>HR Dir</td><td>MD Dir</td><td><span className="b b-gold">Under Review</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Documents & Records</h2><div className="sub">Central repository for crew records and policies</div></div>
        <div className="sh-actions"><button className="tbtn pri"><i className="fa-solid fa-upload"></i> Upload</button></div>
      </div>
      <div className="fbar">
        <div className="sb2"><i className="fa-solid fa-search"></i><input placeholder="Search documents..." /></div>
        <select className="fsel"><option>All Types</option><option>Contracts</option><option>Policies</option></select>
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Document</th><th>Type</th><th>Related To</th><th>Uploaded</th><th>Size</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td style={{ fontWeight: 600 }}><i className="fa-solid fa-file-pdf" style={{ color: 'var(--danger)', marginRight: '6px' }}></i> CBA_2026_Final.pdf</td><td><span className="b b-purple">Policy</span></td><td>All Fleet</td><td>Apr 15</td><td>2.4 MB</td><td><button className="tbtn">Download</button></td></tr>
              <tr><td style={{ fontWeight: 600 }}><i className="fa-solid fa-file-word" style={{ color: '#1a8fe3', marginRight: '6px' }}></i> STCW_Report_Q1.docx</td><td><span className="b b-blue">Audit</span></td><td>All Fleet</td><td>Apr 02</td><td>1.8 MB</td><td><button className="tbtn">Download</button></td></tr>
              <tr><td style={{ fontWeight: 600 }}><i className="fa-solid fa-file-excel" style={{ color: 'var(--success)', marginRight: '6px' }}></i> Payroll_April_2026.xlsx</td><td><span className="b b-gold">Financial</span></td><td>All Fleet</td><td>Apr 25</td><td>890 KB</td><td><button className="tbtn">Download</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="screen active">
      <div className="sh">
        <div><h2>Settings & Configuration</h2><div className="sub">HR portal preferences, role management, integrations, and system configuration</div></div>
      </div>
      <div className="tabs">
        {['General', 'Roles & Access', 'Notifications', 'Integrations'].map(tab => (
          <button key={tab} className={`tb ${activeTabs.set === tab ? 'active' : ''}`} onClick={() => switchTab('set', tab)}>{tab}</button>
        ))}
      </div>

      
      {(!activeTabs.set || activeTabs.set === 'General') && (
        <div className="row">
          <div className="c2 card">
            <div className="ch"><h3>General Settings</h3></div>
            <div className="fg">
              <div className="fgroup"><label>Company Name</label><input className="fc" defaultValue="CrewDex Maritime Services" /></div>
              <div className="fgroup"><label>Default Currency</label><select className="fc"><option>USD ($)</option><option>EUR (€)</option></select></div>
              <div className="fgroup"><label>Time Zone</label><select className="fc"><option>UTC+0 (GMT)</option><option>UTC+5:30 (IST)</option></select></div>
              <div className="fgroup"><label>Date Format</label><select className="fc"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option></select></div>
            </div>
            <div style={{ marginTop: '16px' }}><button className="tbtn pri"><i className="fa-solid fa-save"></i> Save Settings</button></div>
          </div>
          <div className="c2 card">
            <div className="ch"><h3>System Health</h3></div>
            <div style={{ padding: '10px 0' }}>
              <div className="toggle-row"><span>Backend API</span><span className="b b-green">Healthy</span></div>
              <div className="toggle-row"><span>Database Sync</span><span className="b b-green">Online</span></div>
              <div className="toggle-row"><span>Last Backup</span><span className="text2">2h ago</span></div>
            </div>
          </div>
        </div>
      )}

      {activeTabs.set === 'Roles & Access' && (
        <div className="card">
          <div className="ch"><h3>RBAC — Role-Based Access Control</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Role</th><th>Level</th><th>Budget Limit</th><th>Users</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td style={{ fontWeight: 600 }}>HR Director</td><td>L5</td><td>$50,000</td><td>1</td><td><span className="b b-green">Active</span></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Crewing Manager</td><td>L4</td><td>$10,000</td><td>3</td><td><span className="b b-green">Active</span></td></tr>
                <tr><td style={{ fontWeight: 600 }}>Crewing Superintendent</td><td>L3</td><td>$5,000</td><td>5</td><td><span className="b b-green">Active</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTabs.set === 'Notifications' && (
        <div className="row">
          <div className="c2 card">
            <div className="ch"><h3>Email Notifications</h3></div>
            <div className="toggle-row"><div><strong>New Recruitment Requisition</strong><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Notify when a new hiring request is filed</div></div><label className="switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label></div>
            <div className="toggle-row"><div><strong>Pending Approvals</strong><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Daily summary of items awaiting your signature</div></div><label className="switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label></div>
            <div className="toggle-row"><div><strong>Contract Expiry Alerts</strong><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Notify 60 days before any crew contract ends</div></div><label className="switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label></div>
          </div>
          <div className="c2 card">
            <div className="ch"><h3>Portal Alerts</h3></div>
            <div className="toggle-row"><div><strong>Escalation Updates</strong><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Instant notification for MD/Fleet responses</div></div><label className="switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label></div>
            <div className="toggle-row"><div><strong>System Maintenance</strong><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Scheduled downtime and update logs</div></div><label className="switch"><input type="checkbox" /><span className="slider"></span></label></div>
          </div>
        </div>
      )}

      {activeTabs.set === 'Integrations' && (
        <div className="card">
          <div className="ch"><h3><i className="fa-solid fa-plug" style={{ color: 'var(--brand)', marginRight: '6px' }}></i> Portal Integrations</h3></div>
          <div className="row" style={{ marginBottom: 0 }}>
            <div className="c3 portal-link">
              <div className="pl-icon" style={{ background: 'rgba(244,185,66,.12)', color: 'var(--gold)' }}><i className="fa-solid fa-crown"></i></div>
              <div><div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>MD Director Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Escalation & Policy sync</div></div>
              <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
            </div>
            <div className="c3 portal-link">
              <div className="pl-icon" style={{ background: 'rgba(26,143,227,.12)', color: '#1a8fe3' }}><i className="fa-solid fa-ship"></i></div>
              <div><div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>Fleet Director Portal</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Manning & crew change sync</div></div>
              <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
            </div>
            <div className="c3 portal-link">
              <div className="pl-icon" style={{ background: 'rgba(46,204,113,.12)', color: 'var(--success)' }}><i className="fa-solid fa-building-columns"></i></div>
              <div><div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>Payroll Gateway</div><div style={{ fontSize: '10px', color: 'var(--text2)' }}>Bank transfers & allotments</div></div>
              <span className="b b-green" style={{ marginLeft: 'auto' }}>Connected</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dash': return renderDashboard();
      case 'crew-db': return renderCrewDB();
      case 'recruitment': return renderRecruitment();
      case 'onboarding': return renderOnboarding();
      case 'contracts': return renderContracts();
      case 'payroll': return renderPayroll();
      case 'crew-planning': return renderCrewPlanning();
      case 'leave': return renderLeave();
      case 'training': return renderTraining();
      case 'performance': return renderPerformance();
      case 'compliance': return renderCompliance();
      case 'grievances': return renderGrievances();
      case 'medical': return renderMedical();
      case 'analytics': return renderAnalytics();
      case 'reports': return renderReports();
      case 'budget': return renderBudget();
      case 'approvals': return renderApprovals();
      case 'escalation': return renderEscalation();
      case 'documents': return renderDocuments();
      case 'settings': return renderSettings();
      default: return renderDashboard();
    }
  };

  return (
    <div className={`hr-portal-wrapper ${isSidebarMinimized ? 'minimized' : ''}`}>
      <nav id="sb">
        <button className="sb-toggle" onClick={toggleSidebar} title={isSidebarMinimized ? "Expand Sidebar" : "Collapse Sidebar"}>
          <i className={`fa-solid ${isSidebarMinimized ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
        </button>

        <div className="sb-logo">
          <div className="li">
            <img
              src="/DarkML.jpeg"
              alt="CrewDex Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 'inherit' }}
            />
          </div>
          {!isSidebarMinimized && <div className="lt">Crew<span>Dex</span><small>HR Director Portal</small></div>}
        </div>

        <div className="sb-content">
          <div className="sbl">Overview</div>
          <div className={`ni ${activeScreen === 'dashboard' ? 'active' : ''}`} onClick={() => nav('dashboard')}><i className="fa-solid fa-gauge-high"></i> <span>Dashboard</span> <span className="nb bl">Live</span></div>
          <div className={`ni ${activeScreen === 'crew-db' ? 'active' : ''}`} onClick={() => nav('crew-db')}><i className="fa-solid fa-users"></i> <span>Crew Database</span> <span className="nb bl">2,847</span></div>

          <div className="sbl">Talent Acquisition</div>
          <div className={`ni ${activeScreen === 'recruitment' ? 'active' : ''}`} onClick={() => nav('recruitment')}><i className="fa-solid fa-user-plus"></i> <span>Recruitment</span> <span className="nb">12</span></div>
          <div className={`ni ${activeScreen === 'onboarding' ? 'active' : ''}`} onClick={() => nav('onboarding')}><i className="fa-solid fa-clipboard-check"></i> <span>Onboarding</span> <span className="nb g">18</span></div>

          <div className="sbl">Workforce Management</div>
          <div className="ni ni-disabled"><i className="fa-solid fa-file-signature"></i> <span>Contracts</span> <span className="nb w">23</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-money-check-dollar"></i> <span>Payroll & Benefits</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-calendar-days"></i> <span>Crew Planning</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-plane-departure"></i> <span>Leave Management</span> <span className="nb">8</span></div>

          <div className="sbl">Development & Compliance</div>
          <div className="ni ni-disabled"><i className="fa-solid fa-graduation-cap"></i> <span>Training & Certs</span> <span className="nb">15</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-chart-line"></i> <span>Performance</span></div>
          <div className={`ni ${activeScreen === 'compliance' ? 'active' : ''}`} onClick={() => nav('compliance')}><i className="fa-solid fa-shield-halved"></i> <span>Compliance & Audit</span> <span className="nb">5</span></div>

          <div className="sbl">Employee Relations</div>
          <div className="ni ni-disabled"><i className="fa-solid fa-gavel"></i> <span>Grievances</span> <span className="nb">3</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-heart-pulse"></i> <span>Medical & Welfare</span></div>

          <div className="sbl">Analytics & Reports</div>
          <div className="ni ni-disabled"><i className="fa-solid fa-chart-pie"></i> <span>Workforce Analytics</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-file-chart-line"></i> <span>Reports Center</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-sack-dollar"></i> <span>HR Budget</span></div>

          <div className="sbl">Administration</div>
          <div className="ni ni-disabled"><i className="fa-solid fa-stamp"></i> <span>Approvals Center</span> <span className="nb">7</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-arrow-up-right-from-square"></i> <span>Escalation Hub</span> <span className="nb">4</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-folder-open"></i> <span>Documents</span></div>
          <div className="ni ni-disabled"><i className="fa-solid fa-gear"></i> <span>Settings</span></div>
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" onClick={() => nav('profile')} title="Open profile">
            <div className="user-ava">
              {profileImageUrl ? (
                <img src={profileImageUrl} alt="Ava" style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} />
              ) : (
                displayInitials
              )}
            </div>
            {!isSidebarMinimized && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur">{user?.staffDesignation || 'HR Director'}</div>
              </div>
            )}
          </button>
          <button className="tbtn danger logout-btn" style={{ marginLeft: 'auto', padding: '5px' }} onClick={handleLogout} title="Logout">
            <i className="fa-solid fa-power-off"></i>
          </button>
        </div>
      </nav>

      <div id="main">
        <header id="topbar">
          <div id="pg-title">
            <i className={`fa-solid ${screenTitles[activeScreen]?.icon} ic`}></i> 
            <span>{screenTitles[activeScreen]?.title}</span>
          </div>
          <button className="tbtn gold" onClick={() => nav('escalation')}>
            <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalations <span className="nb" style={{ marginLeft: '4px' }}>4</span>
          </button>
          <button className="tbtn green" onClick={() => nav('approvals')}>
            <i className="fa-solid fa-stamp"></i> Pending Approvals <span className="nb" style={{ marginLeft: '4px' }}>7</span>
          </button>
          <button className="tbtn" onClick={() => openModal('notifications')}><Bell size={15} strokeWidth={2.2} /> <span className="nb">{notificationsList.length}</span></button>
          <button className="tbtn"><i className="fa-solid fa-circle-question"></i></button>
        </header>

        <div id="content">
          {activeScreen === 'profile' ? (
            <div className="screen active" id="sc-profile">
              <div className="sh"><div><h2>My Profile</h2><div className="sub">Manage your account details and profile settings</div></div></div>
              <div className="card profile-card">
                <div 
                  className="profile-banner" 
                  style={{ 
                    backgroundImage: profileBannerUrl ? `url(${profileBannerUrl})` : 'none',
                    backgroundColor: 'var(--navy2)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="banner-actions">
                    <button type="button" className="banner-edit-btn" onClick={() => setIsBannerPickerOpen(!isBannerPickerOpen)}>
                      <i className="fa-solid fa-pen"></i> Select Background
                    </button>
                    <button type="button" className="banner-edit-btn" onClick={() => bannerInputRef.current?.click()}>
                      <i className="fa-solid fa-camera"></i> Upload
                    </button>
                    <input type="file" ref={bannerInputRef} hidden accept="image/*" onChange={handleBannerUpload} />
                  </div>
                  
                  {isBannerPickerOpen && (
                    <div className="banner-picker-popover">
                      <div className="picker-header">
                        <span>Maritime Themes</span>
                        <button onClick={() => setIsBannerPickerOpen(false)}><i className="fa-solid fa-times"></i></button>
                      </div>
                      <div className="picker-grid">
                        {predefinedBanners.map(b => (
                          <div key={b.id} className="picker-item" onClick={() => selectPredefinedBanner(b.url)}>
                            <img src={b.url.includes('unsplash.com') ? `${b.url}&w=400` : b.url} alt={b.name} />
                            <div className="picker-item-label">{b.name}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="profile-hero">
                  <div className="profile-avatar-container" onClick={() => avatarInputRef.current?.click()}>
                    <div className="profile-avatar-button">
                      {profileImageUrl ? (
                        <img src={profileImageUrl} alt="Profile" className="profile-img-preview" />
                      ) : (
                        <span className="profile-avatar-fallback">{displayInitials}</span>
                      )}
                      <div className="avatar-overlay">
                        <i className="fa-solid fa-camera"></i>
                      </div>
                    </div>
                    <input type="file" ref={avatarInputRef} hidden accept="image/*" onChange={handleAvatarUpload} />
                  </div>
                  
                  <div className="profile-summary">
                    <div className="profile-summary-head">
                      <div>
                        <h3>{displayName}</h3>
                        <div className="profile-role-tag">{user?.staffDesignation || 'HR Director'}</div>
                      </div>
                      <span className="profile-status-chip active">
                        <i className="fa-solid fa-circle-check"></i> Active
                      </span>
                    </div>
                    <div className="profile-action-row">
                      <button type="button" className="tbtn pri" onClick={() => avatarInputRef.current?.click()}>
                        <i className="fa-solid fa-camera"></i> Change Photo
                      </button>
                      <button type="button" className="tbtn" onClick={() => nav('settings')}>
                        <i className="fa-solid fa-gear"></i> Settings
                      </button>
                    </div>
                  </div>
                </div>

                <div className="profile-stats-row">
                  <div className="profile-stat-tile">
                    <div className="st-val">12</div>
                    <div className="st-lbl"><i className="fa-solid fa-vial-circle-check"></i> Active Tasks</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">7</div>
                    <div className="st-lbl"><i className="fa-solid fa-stamp"></i> Pending Approvals</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">2.8k</div>
                    <div className="st-lbl"><i className="fa-solid fa-users"></i> Total Crew Managed</div>
                  </div>
                  <div className="profile-stat-tile">
                    <div className="st-val">4</div>
                    <div className="st-lbl"><i className="fa-solid fa-triangle-exclamation"></i> Active Escalations</div>
                  </div>
                </div>

                <div className="profile-grid">
                  <div className="profile-info-card">
                    <i className="fa-solid fa-user"></i>
                    <div><span>Full Name</span><strong>{displayName}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-at"></i>
                    <div><span>Username / Staff ID</span><strong>{user?.username || user?.staffId || user?.employeeId || 'HR-10001'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-envelope"></i>
                    <div><span>Email</span><strong>{user?.email || 'N/A'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-phone"></i>
                    <div><span>Phone</span><strong>{user?.phoneNumber || user?.phone || 'N/A'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-building"></i>
                    <div><span>Company / Department</span><strong>CFM Group / Human Resources</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-crown"></i>
                    <div><span>Designation</span><strong>{user?.staffDesignation || user?.designation || 'HR Director'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-calendar"></i>
                    <div><span>Member Since</span><strong>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '12 Jan 2024'}</strong></div>
                  </div>
                  <div className="profile-info-card">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                    <div><span>Last Login</span><strong>{user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : new Date().toLocaleString()}</strong></div>
                  </div>
                </div>
              </div>
            </div>
          ) : renderScreen()}
        </div>
      </div>

      {/* ========== MODALS ========== */}
      <div className={`hr-modal-overlay ${activeModal ? 'open' : ''}`} onClick={closeModal}>
        {activeModal === 'm-add-crew' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-user-plus" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Add New Crew Member</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>First Name *</label><input className="fc" placeholder="Enter first name" /></div>
                <div className="fgroup"><label>Last Name *</label><input className="fc" placeholder="Enter last name" /></div>
                <div className="fgroup"><label>Date of Birth *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Nationality *</label><select className="fc"><option value="">Select nationality</option><option>Filipino</option><option>Indian</option><option>Ukrainian</option><option>Russian</option><option>Chinese</option><option>Indonesian</option><option>Myanmar</option><option>Vietnamese</option></select></div>
                <div className="fgroup"><label>Passport Number *</label><input className="fc" placeholder="e.g., P1234567" /></div>
                <div className="fgroup"><label>Passport Expiry *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>CDC / Seaman's Book No. *</label><input className="fc" placeholder="e.g., CDC-2026-XXX" /></div>
                <div className="fgroup"><label>Department *</label><select className="fc"><option value="">Select</option><option>Deck</option><option>Engine</option><option>Catering</option><option>Officers</option></select></div>
                <div className="fgroup"><label>Rank *</label><select className="fc"><option value="">Select rank</option><option>Captain/Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>Electrician</option><option>Bosun</option><option>AB Seaman</option><option>OS</option><option>Oiler</option><option>Wiper</option><option>Chief Cook</option><option>Messman</option></select></div>
                <div className="fgroup"><label>Assigned Vessel</label><select className="fc"><option value="">Unassigned</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Contact Phone</label><input className="fc" placeholder="+63 XXX XXX XXXX" /></div>
                <div className="fgroup"><label>Email</label><input className="fc" type="email" placeholder="crew@email.com" /></div>
                <div className="fgroup"><label>Emergency Contact Name</label><input className="fc" placeholder="Full name" /></div>
                <div className="fgroup"><label>Emergency Contact Phone</label><input className="fc" placeholder="+63 XXX XXX XXXX" /></div>
                <div className="fgroup"><label>Blood Type</label><select className="fc"><option value="">Select</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option></select></div>
                <div className="fgroup"><label>Previous Employer</label><input className="fc" placeholder="Company name" /></div>
                <div className="fgroup"><label>Years of Sea Service</label><input className="fc" type="number" placeholder="e.g., 8" /></div>
                <div className="fgroup"><label>STCW Basic Safety</label><select className="fc"><option>Valid</option><option>Expired</option><option>Not Obtained</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Additional notes about this crew member..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save as Draft</button><button className="tbtn pri"><i className="fa-solid fa-check"></i> Add Crew Member</button></div>
          </div>
        )}
        {activeModal === 'm-recruitment' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-briefcase" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Create Recruitment Requisition</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Position / Rank *</label><select className="fc"><option value="">Select rank</option><option>Captain/Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>Electrician</option><option>Bosun</option><option>AB Seaman</option><option>OS</option><option>Oiler</option><option>Chief Cook</option><option>Messman</option></select></div>
                <div className="fgroup"><label>Number of Positions *</label><input className="fc" type="number" defaultValue="1" min="1" /></div>
                <div className="fgroup"><label>Target Vessel *</label><select className="fc"><option value="">Select vessel</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>Pool/Unassigned</option></select></div>
                <div className="fgroup"><label>Department *</label><select className="fc"><option value="">Select</option><option>Deck</option><option>Engine</option><option>Catering</option></select></div>
                <div className="fgroup"><label>Priority *</label><select className="fc"><option>Normal</option><option>Medium</option><option selected>High</option><option>Critical</option></select></div>
                <div className="fgroup"><label>Required By Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6 months</option><option selected>9 months</option><option>12 months</option></select></div>
                <div className="fgroup"><label>Min Sea Service (years)</label><input className="fc" type="number" placeholder="e.g., 3" /></div>
                <div className="fgroup"><label>Required Certifications</label><select className="fc"><option>Select Certs</option><option>STCW Basic Safety</option><option>COC Deck Officer</option><option>COC Engineer</option><option>GMDSS</option><option>Advanced Firefighting</option><option>Medical First Aid</option><option>Tanker Familiarization</option><option>Ship Security Officer</option></select></div>
                <div className="fgroup"><label>Preferred Nationality</label><select className="fc"><option value="">No Preference</option><option>Filipino</option><option>Indian</option><option>Ukrainian</option><option>Chinese</option></select></div>
                <div className="fgroup"><label>Salary Range (USD/month)</label><input className="fc" placeholder="e.g., $2,500 - $3,200" /></div>
                <div className="fgroup"><label>Reason for Vacancy</label><select className="fc"><option>Contract End</option><option>Resignation</option><option>Promotion</option><option>New Position</option><option>Dismissal</option><option>Medical</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Additional Requirements / Notes</label><textarea className="fc" placeholder="Specific skills, experience requirements, or notes..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Draft</button><button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> Submit Requisition</button></div>
          </div>
        )}
        {activeModal === 'm-onboarding' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-clipboard-check" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Onboarding Process</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select crew member</option><option>Pedro Martinez (CDX-NEW)</option><option>Nguyen Van Hai (CDX-NEW)</option></select></div>
                <div className="fgroup"><label>Assigned Vessel *</label><select className="fc"><option value="">Select vessel</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option></select></div>
                <div className="fgroup"><label>Rank *</label><select className="fc"><option value="">Select</option><option>AB Seaman</option><option>Oiler</option><option>3rd Engineer</option><option>Cook</option></select></div>
                <div className="fgroup"><label>Target Embarkation Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Embarkation Port</label><select className="fc"><option>Manila</option><option>Mumbai</option><option>Singapore</option><option>Shanghai</option><option>Odessa</option></select></div>
                <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6 months</option><option selected>9 months</option><option>12 months</option></select></div>
              </div>
              <div style={{ marginTop: '18px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '10px', color: 'var(--brand)' }}>Onboarding Checklist</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Document Verification (Passport, CDC, Certificates)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Pre-Employment Medical Examination (PEME)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> STCW Certificates Validated</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Drug & Alcohol Test</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Flag State Endorsement</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Contract Signed (MLC Compliant)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Visa & Travel Arrangements</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Allotment Setup</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Safety Briefing Completed</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}><input type="checkbox" /> Insurance / P&I Coverage Confirmed</label>
                </div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Notes</label><textarea className="fc" placeholder="Special instructions or notes..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-play"></i> Start Onboarding</button></div>
          </div>
        )}
        {activeModal === 'm-contract' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-file-signature" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Create New Contract</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select crew member</option><option>CDX-2847 — John Santos</option><option>CDX-2846 — Maria Chen</option><option>CDX-2845 — Alexei Petrov</option></select></div>
                <div className="fgroup"><label>Contract Type *</label><select className="fc"><option>Fixed Term (SEA)</option><option>Indefinite</option><option>Temporary</option></select></div>
                <div className="fgroup"><label>Vessel Assignment *</label><select className="fc"><option value="">Select vessel</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Rank / Position *</label><select className="fc"><option value="">Select</option><option>Captain</option><option>Chief Officer</option><option>Chief Engineer</option><option>AB Seaman</option><option>Oiler</option></select></div>
                <div className="fgroup"><label>Start Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>End Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Basic Salary (USD/month) *</label><input className="fc" type="number" placeholder="e.g., 2800" /></div>
                <div className="fgroup"><label>Overtime Rate (USD/hour)</label><input className="fc" type="number" placeholder="e.g., 12.50" /></div>
                <div className="fgroup"><label>Leave Pay (USD/month)</label><input className="fc" type="number" placeholder="e.g., 350" /></div>
                <div className="fgroup"><label>Subsistence Allowance</label><input className="fc" type="number" placeholder="e.g., 200" /></div>
                <div className="fgroup"><label>CBA Reference</label><select className="fc"><option>ITF TCC Agreement</option><option>IBF JSU Agreement</option><option>Company CBA 2026</option><option>None</option></select></div>
                <div className="fgroup"><label>MLC Compliance *</label><select className="fc"><option selected>Compliant</option><option>Pending Review</option></select></div>
                <div className="fgroup"><label>Probation Period</label><select className="fc"><option>None</option><option selected>30 days</option><option>60 days</option><option>90 days</option></select></div>
                <div className="fgroup"><label>Repatriation Clause</label><select className="fc"><option selected>Standard (MLC Art II.5)</option><option>Extended</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Special Clauses / Notes</label><textarea className="fc" placeholder="Additional contract terms or notes..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Draft</button><button className="tbtn pri"><i className="fa-solid fa-file-signature"></i> Generate Contract</button></div>
          </div>
        )}
        {activeModal === 'm-payroll' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-money-check-dollar" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Run Payroll</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Payroll Period *</label><select className="fc"><option>April 2026</option><option>May 2026</option></select></div>
                <div className="fgroup"><label>Scope *</label><select className="fc"><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Payment Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Currency</label><select className="fc"><option selected>USD</option><option>EUR</option><option>GBP</option></select></div>
                <div className="fgroup"><label>Include Overtime</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
                <div className="fgroup"><label>Include Allotments</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
                <div className="fgroup"><label>Include Leave Pay</label><select className="fc"><option selected>Yes</option><option>No</option></select></div>
                <div className="fgroup"><label>Deductions</label><select className="fc"><option>Tax Withholding</option><option>Union Dues</option><option>Insurance Premium</option><option>Advance Recovery</option></select></div>
              </div>
              <div className="al al-i" style={{ marginTop: '14px' }}><i className="fa-solid fa-info-circle"></i> Payroll will process <strong>2,104 active crew</strong> across 5 vessels. Estimated total: <strong>$3.2M</strong>. Review before confirming.</div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-calculator"></i> Preview Calculation</button><button className="tbtn pri"><i className="fa-solid fa-play"></i> Run Payroll</button></div>
          </div>
        )}
        {activeModal === 'm-training' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-graduation-cap" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Schedule Training</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Training Type *</label><select className="fc"><option value="">Select type</option><option>STCW Basic Safety Refresher</option><option>STCW Advanced Firefighting</option><option>GMDSS Operator Course</option><option>COC Renewal</option><option>Tanker Familiarization</option><option>Ship Security Officer</option><option>Medical First Aid</option><option>Bridge Resource Management</option><option>Engine Room Resource Management</option><option>ECDIS Type-Specific</option></select></div>
                <div className="fgroup"><label>Crew Members *</label><select className="fc"><option value="">Select crew members</option><option>John Santos (CDX-2847)</option><option>Maria Chen (CDX-2846)</option><option>Alexei Petrov (CDX-2845)</option><option>Wei Zhang (CDX-2843)</option></select></div>
                <div className="fgroup"><label>Training Center *</label><select className="fc"><option value="">Select center</option><option>Manila Maritime Training Center</option><option>Mumbai Maritime Academy</option><option>Singapore MPA Training</option><option>Odessa Maritime Institute</option><option>Shanghai Maritime University</option></select></div>
                <div className="fgroup"><label>Start Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>End Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Duration (days)</label><input className="fc" type="number" placeholder="e.g., 5" /></div>
                <div className="fgroup"><label>Estimated Cost per Person (USD)</label><input className="fc" type="number" placeholder="e.g., 1500" /></div>
                <div className="fgroup"><label>Total Budget Required</label><input className="fc" readOnly value="$0" style={{ background: 'var(--navy3)' }} /></div>
                <div className="fgroup"><label>Certificate Validity</label><select className="fc"><option>5 years</option><option>3 years</option><option>2 years</option><option>1 year</option></select></div>
                <div className="fgroup"><label>Funding Source</label><select className="fc"><option>Training Budget</option><option>Vessel OPEX</option><option>Special Allocation</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Special Instructions</label><textarea className="fc" placeholder="Travel arrangements, accommodation notes, etc."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Draft</button><button className="tbtn pri"><i className="fa-solid fa-calendar-check"></i> Schedule Training</button></div>
          </div>
        )}
        {activeModal === 'm-performance' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-chart-line" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Performance Appraisal</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Crew Member *</label><select className="fc"><option value="">Select</option><option>Alexei Petrov — Chief Engineer</option><option>Ricardo Diaz — Captain</option></select></div>
                <div className="fgroup"><label>Review Period *</label><select className="fc"><option>Q2 2026 (Apr-Jun)</option><option>Q1 2026 (Jan-Mar)</option></select></div>
                <div className="fgroup"><label>Reviewer *</label><select className="fc"><option value="">Select</option><option>Master/Captain</option><option>Chief Officer</option><option>Chief Engineer</option><option>HR Director</option></select></div>
                <div className="fgroup"><label>Vessel</label><select className="fc"><option>MV Crystal Bay</option><option>MV Oceanic Pride</option></select></div>
              </div>
              <div style={{ marginTop: '18px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 700, marginBottom: '10px', color: 'var(--brand)' }}>Competency Ratings (1-5)</h4>
                <div className="fg">
                  <div className="fgroup"><label>Technical Competence</label><select className="fc"><option>5 — Exceptional</option><option selected>4 — Above Average</option><option>3 — Satisfactory</option><option>2 — Below Average</option><option>1 — Unsatisfactory</option></select></div>
                  <div className="fgroup"><label>Safety Awareness</label><select className="fc"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Leadership</label><select className="fc"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Teamwork</label><select className="fc"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                </div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Reviewer Comments</label><textarea className="fc" placeholder="Provide detailed feedback..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Draft</button><button className="tbtn pri"><i className="fa-solid fa-check"></i> Submit Appraisal</button></div>
          </div>
        )}
        {activeModal === 'm-escalate' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '920px' }}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-arrow-up-right-from-square" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Escalate to MD / Fleet Director</h3>
              <button className="tbtn" onClick={closeModal} title="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup">
                  <label>Escalate To *</label>
                  <select className="fc" defaultValue="">
                    <option value="" disabled>Select portal</option>
                    <option>MD Director — Policy / Strategic / Budget &gt;$50K</option>
                    <option>Fleet Director — Vessel Operations / Manning</option>
                    <option>Both — MD + Fleet Director</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Escalation Type *</label>
                  <select className="fc" defaultValue="">
                    <option value="" disabled>Select type</option>
                    <option>Budget Override (&gt;$50K)</option>
                    <option>Policy Decision</option>
                    <option>Manning Exemption</option>
                    <option>Union/CBA Negotiation</option>
                    <option>Disciplinary — Dismissal</option>
                    <option>Compliance Critical</option>
                    <option>Emergency Crew Change</option>
                    <option>Strategic HR Decision</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Priority *</label>
                  <select className="fc" defaultValue="Critical">
                    <option>Normal</option>
                    <option>High</option>
                    <option>Critical</option>
                    <option>Emergency</option>
                  </select>
                </div>

                <div className="fgroup">
                  <label>Related Approval ID</label>
                  <input className="fc" placeholder="e.g., HR-2026-087" />
                </div>
                <div className="fgroup">
                  <label>Amount (if applicable)</label>
                  <input className="fc" placeholder="e.g., 145000" />
                </div>
                <div className="fgroup">
                  <label>Vessel (if applicable)</label>
                  <select className="fc" defaultValue="N/A">
                    <option>N/A</option>
                    <option>MV Oceanic Pride</option>
                    <option>MT Pacific Star</option>
                    <option>MV Crystal Bay</option>
                    <option>MT Global Horizon</option>
                    <option>MV Sea Venture</option>
                  </select>
                </div>

                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Subject *</label>
                  <input className="fc" placeholder="Brief escalation subject line" />
                </div>

                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Justification & Details *</label>
                  <textarea className="fc" placeholder="Explain why this requires escalation, background context, recommended action..." />
                </div>

                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Attachments</label>
                  <input className="fc" type="file" multiple />
                </div>
              </div>

              <div className="al al-w" style={{ marginTop: '14px' }}>
                <i className="fa-solid fa-triangle-exclamation"></i>
                <div style={{ lineHeight: 1.4 }}>
                  <strong>This escalation will be visible</strong> in the MD Director Portal and/or Fleet Director Portal immediately upon submission.
                  <div style={{ marginTop: '6px', fontSize: '11px', color: 'var(--text2)' }}>
                    Approval ID format: <strong style={{ color: 'var(--gold)' }}>ESC-HR→MD-XXX</strong> or <strong style={{ color: 'var(--gold)' }}>ESC-HR→FD-XXX</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Cancel</button>
              <button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> Submit Escalation</button>
            </div>
          </div>
        )}
        {activeModal === 'm-leave-queue' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '980px' }}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-calendar-check" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Review Leave Requests</h3>
              <button className="tbtn" onClick={closeModal} title="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="al al-i" style={{ marginBottom: '14px' }}>
                <i className="fa-solid fa-info-circle"></i> Reviewing {leaveRequests.length} pending leave requests for April/May 2026.
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Crew</th>
                      <th>Rank</th>
                      <th>Type</th>
                      <th>From</th>
                      <th>To</th>
                      <th>Replacement</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveRequests.map((r) => (
                      <tr key={r.id} style={{ cursor: 'pointer' }} onClick={() => openLeaveReview(r)}>
                        <td style={{ fontWeight: 600 }}>{r.crew}</td>
                        <td>{r.rank}</td>
                        <td><span className="b b-blue">{r.type}</span></td>
                        <td>{r.from}</td>
                        <td>{r.to}</td>
                        <td>
                          {r.replacement === 'Arranged' && <span className="b b-green">Arranged</span>}
                          {r.replacement === 'Searching' && <span className="b b-gold">Searching</span>}
                          {r.replacement === 'Not Required' && <span className="b b-gray">Not Required</span>}
                        </td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <button className="tbtn" style={{ padding: '4px 10px', fontSize: '10px' }} title="View" onClick={() => openLeaveReview(r)}>
                            <i className="fa-solid fa-eye"></i> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Close</button>
              <button className="tbtn pri" type="button" disabled>Approve Selected</button>
            </div>
          </div>
        )}
        {activeModal === 'm-leave-review' && (
          <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '920px' }}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-calendar-check" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Review Leave Request</h3>
              <button className="tbtn" onClick={closeModal} title="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="card" style={{ background: 'var(--card2)', borderColor: 'var(--border)' }}>
                <div className="ch" style={{ marginBottom: '10px' }}>
                  <h3 style={{ color: 'var(--brand)' }}>Request Details</h3>
                </div>
                <div className="fg" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                  <div className="fgroup"><label>Crew Member</label><input className="fc" value={selectedLeaveRequest?.crew || ''} readOnly /></div>
                  <div className="fgroup"><label>Rank</label><input className="fc" value={selectedLeaveRequest?.rank || ''} readOnly /></div>
                  <div className="fgroup"><label>Vessel</label><input className="fc" value={selectedLeaveRequest?.vessel || ''} readOnly /></div>
                  <div className="fgroup"><label>Leave Type</label><input className="fc" value={selectedLeaveRequest?.leaveType || ''} readOnly /></div>
                  <div className="fgroup"><label>From</label><input className="fc" value={selectedLeaveRequest?.fromFull || ''} readOnly /></div>
                  <div className="fgroup"><label>To</label><input className="fc" value={selectedLeaveRequest?.toFull || ''} readOnly /></div>
                  <div className="fgroup"><label>Duration</label><input className="fc" value={selectedLeaveRequest?.duration || ''} readOnly /></div>
                  <div className="fgroup"><label>Remaining Entitlement</label><input className="fc" value={selectedLeaveRequest?.entitlement || ''} readOnly /></div>
                </div>
              </div>

              <div className="fg" style={{ marginTop: '16px', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="fgroup">
                  <label>Decision *</label>
                  <select className="fc" defaultValue="Approve">
                    <option>Approve</option>
                    <option>Approve with Conditions</option>
                    <option>Reject</option>
                    <option>Defer</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Replacement Arranged</label>
                  <select className="fc" defaultValue="Yes — Capt. Fernandez">
                    <option>Yes — Capt. Fernandez</option>
                    <option>No — Searching</option>
                    <option>Not Required</option>
                  </select>
                </div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}>
                  <label>Reviewer Comments</label>
                  <textarea className="fc" placeholder="Approval conditions, rejection reason, or notes..." />
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" onClick={closeModal}>Cancel</button>
              <button className="tbtn danger"><i className="fa-solid fa-times"></i> Reject</button>
              <button className="tbtn success"><i className="fa-solid fa-check"></i> Approve Leave</button>
            </div>
          </div>
        )}
        {activeModal === 'm-grievance' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-gavel" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> File Grievance</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Category *</label><select className="fc"><option>Harassment</option><option>Working Conditions</option><option>Wage Dispute</option><option>Disciplinary Issue</option></select></div>
                <div className="fgroup"><label>Vessel</label><select className="fc"><option>All Vessels</option><option>MV Oceanic Pride</option></select></div>
                <div className="fgroup"><label>Severity *</label><select className="fc"><option>Low</option><option>Medium</option><option>High</option></select></div>
                <div className="fgroup"><label>Filed By</label><input className="fc" placeholder="Name or Anonymous" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Description *</label><textarea className="fc" placeholder="Details of the grievance..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> File Case</button></div>
          </div>
        )}
        {/*  Notification Modal (MD Director Style)  */}
        {activeModal === 'notifications' && (
          <div className="hr-modal-overlay open notif-overlay" onClick={closeModal}>
            <div className="modal show" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
              <div className="mhdr">
                <h3><Bell size={18} strokeWidth={2.2} style={{ marginRight: '8px', color: 'var(--brand)' }} /> Notifications</h3>
                <button className="modal-close-btn" onClick={closeModal} aria-label="Close modal">
                  <X size={16} strokeWidth={2.4} />
                </button>
              </div>
              <div className="mbody">
                <div className="tl">
                  {notificationsList.map((n, i) => (
                    <div className="tl-item" key={i}>
                      <div className="tl-dot" style={{ background: n.bg, borderColor: n.color, color: n.color }}>
                        {n.icon}
                      </div>
                      <div className="tl-body">
                        <div className="tt">{n.title}</div>
                        <div className="tm">{n.desc}</div>
                        <div className="tm" style={{ marginTop: '4px', opacity: 0.6 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}>Mark all as read</button>
                <button className="tbtn pri" onClick={closeModal}>Close</button>
              </div>
            </div>
          </div>
        )}
        {activeModal === 'm-budget-req' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-sack-dollar" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Budget Requisition</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Budget Category *</label><select className="fc"><option>Recruitment & Sourcing</option><option>Training & Development</option><option>Crew Welfare</option><option>Administrative OPEX</option></select></div>
                <div className="fgroup"><label>Requested Amount (USD) *</label><input className="fc" type="number" placeholder="e.g., 25000" /></div>
                <div className="fgroup"><label>Priority *</label><select className="fc"><option>Normal</option><option>High</option><option>Urgent</option></select></div>
                <div className="fgroup"><label>Vessel / Dept Impacted</label><select className="fc"><option>Fleet-wide</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Justification *</label><textarea className="fc" placeholder="Explain the need for this budget allocation..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-paper-plane"></i> Submit Requisition</button></div>
          </div>
        )}
        {activeModal === 'm-new-report' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-file-chart-line" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> Generate Custom Report</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Report Type *</label><select className="fc"><option>Crew Manning Status</option><option>Training Compliance Matrix</option><option>Payroll Summary</option><option>Attrition & Retention Analytics</option></select></div>
                <div className="fgroup"><label>Date Range *</label><select className="fc"><option>Last 30 Days</option><option>Last Quarter</option><option>Year to Date</option><option>Custom Range</option></select></div>
                <div className="fgroup"><label>Format *</label><select className="fc"><option>PDF Document</option><option>Excel Spreadsheet</option><option>CSV (Raw Data)</option></select></div>
              </div>
              <div style={{ marginTop: '14px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}><input type="checkbox" defaultChecked /> Include Vessel-specific Breakdown</label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', marginTop: '8px' }}><input type="checkbox" /> Schedule for Weekly Delivery</label>
              </div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-gears"></i> Generate Report</button></div>
          </div>
        )}
        {activeModal === 'm-audit' && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3><i className="fa-solid fa-shield-halved" style={{ color: 'var(--brand)', marginRight: '8px' }}></i> New Compliance Audit</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Audit Framework *</label><select className="fc"><option>MLC 2006 Compliance</option><option>STCW 2010 Certification</option><option>ISM Code Safety Management</option><option>ISPS Port Security</option></select></div>
                <div className="fgroup"><label>Target Vessel *</label><select className="fc"><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Lead Auditor *</label><input className="fc" defaultValue={displayName} /></div>
                <div className="fgroup"><label>Audit Date *</label><input className="fc" type="date" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: '14px' }}><label>Scope & Objectives</label><textarea className="fc" placeholder="Define the scope of this audit..."></textarea></div>
            </div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-clipboard-check"></i> Initiate Audit</button></div>
          </div>
        )}
        {/* Generic Fallback Modal */}
        {activeModal && !['notifications', 'm-add-crew', 'm-recruitment', 'm-payroll', 'm-onboarding', 'm-contract', 'm-training', 'm-performance', 'm-escalate', 'm-leave-queue', 'm-leave-review', 'm-grievance', 'm-budget-req', 'm-new-report', 'm-audit'].includes(activeModal) && (
          <div className="modal show" onClick={e => e.stopPropagation()}>
            <div className="mhdr"><h3>Modal: {activeModal}</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
            <div className="mbody"><p>This module is ready for backend integration.</p></div>
            <div className="mfoot"><button className="tbtn" onClick={closeModal}>Close</button></div>
          </div>
        )}
      </div>
      {/* ========== TOAST ========== */}
      {toast && (
        <div className={`toast-popup ${toast.type}`}>
          <i className={`fa-solid ${toast.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default HRDirectorPortal;
