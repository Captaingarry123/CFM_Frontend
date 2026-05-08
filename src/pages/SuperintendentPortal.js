import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Search, Bell, Plus, AlertTriangle, X, Ship, Users, FileText, 
  PieChart, Gauge, Network, Globe, ShieldCheck, HardHat, Anchor, 
  Target, Bot, Briefcase, History, Settings, ChevronLeft, ChevronRight, 
  LogOut, Download, Gavel, DollarSign, BarChart3, ArrowRight, Check, 
  Clock3, Eye, RefreshCcw, PenSquare, User, Camera, Mail, Phone, 
  Building2, BadgeCheck, Calendar, AtSign, Sun, Moon, LayoutDashboard,
  ClipboardList, UserCheck, UserMinus, UserPlus, FileSpreadsheet,
  Wallet, Receipt, Calculator, HeartPulse, GraduationCap, Scale,
  Megaphone, MessageSquare, HelpCircle, Info
} from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import "./SuperintendentPortal.css";

const RANK_OPTIONS = [
  'Master', 'Chief Officer', '2nd Officer', '3rd Officer', 
  'Chief Engineer', '2nd Engineer', '3rd Engineer', 
  'AB Seaman', 'Bosun', 'Cook'
];

const SuperintendentPortal = () => {
  const { user, logout, userType, checkAuthStatus } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Data State
  const [summary, setSummary] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [embarkEvents, setEmbarkEvents] = useState([]);
  const [manningPool, setManningPool] = useState([]);
  const [allotments, setAllotments] = useState([]);
  const [openPositions, setOpenPositions] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [pendingAssignments, setPendingAssignments] = useState([]);
  const [onboardAssignments, setOnboardAssignments] = useState([]);
  const [replacingOptions, setReplacingOptions] = useState([]);

  // Modal State
  const [isNewContractModalOpen, setIsNewContractModalOpen] = useState(false);
  const [isAddToPoolModalOpen, setIsAddToPoolModalOpen] = useState(false);
  const [isRecordSignOnModalOpen, setIsRecordSignOnModalOpen] = useState(false);
  const [isRecordSignOffModalOpen, setIsRecordSignOffModalOpen] = useState(false);
  const [isAddPositionModalOpen, setIsAddPositionModalOpen] = useState(false);
  const [isProcessAllModalOpen, setIsProcessAllModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Forms State
  const [contractForm, setContractForm] = useState({
    crewSource: 'pool', crewId: '', walkInFullName: '', walkInEmail: '',
    walkInPhone: '', walkInRank: '', walkInNationality: '', vesselId: '',
    assignAsRank: 'Chief Officer', contractType: 'Standard SEA', 
    contractStartDate: '', durationMonths: '8', signOnPort: '',
    replacingAssignmentId: '', basicWage: '2200', leavePayRate: '',
    overtimeRate: '', cbaAgreement: 'Company CBA 2024', allotmentPercent: '80',
    allotmentBankAccount: '', autoCreateSeaContract: true, generateSeaPdf: true,
    autoAddVisualPlanner: true, setupAllotmentSchedule: true,
    arrangeFlightTicket: false, notifyCrew: true
  });

  const [poolForm, setPoolForm] = useState({
    entryType: 'new', existingCrewId: '', firstName: '', lastName: '',
    rank: 'Master', nationality: 'Filipino', dateOfBirth: '',
    bloodGroup: 'A+', phone: '', email: '', passportNo: '',
    seamanBookNo: '', homePort: '', yearsExperience: '', lastVessel: '',
    availableFrom: '', sourceAgency: 'Direct Application', 
    poolStatus: 'Available', notes: '', attachDocs: null
  });

  const [signOnForm, setSignOnForm] = useState({
    assignmentId: '', signOnDate: '', port: '', flightOrTransport: ''
  });

  const [signOffForm, setSignOffForm] = useState({
    assignmentId: '', signOffDate: '', port: '', signOffReason: 'Contract Completed'
  });

  const [positionForm, setPositionForm] = useState({
    vesselId: '', rankRequired: '', requiredBy: '', priority: 'Urgent',
    stcwRequirement: 'STCW II/1 — OOW Deck', vesselTypeExperience: 'Bulk Carrier',
    flagEndorsementRequired: 'Panama', nationalityPreference: '',
    contractDurationMonths: '4', cbaStandard: 'ITF CBA',
    minSeaServiceMonths: '', budgetUsd: '', reasonForOpening: 'Contract expiry — relief',
    additionalNotes: '', autoRunAiMatching: true, notifyManningAgents: true
  });

  const [processAllForm, setProcessAllForm] = useState({
    month: new Date().toISOString().slice(0, 7),
    vesselId: 'all', paymentMethod: 'bank_transfer', processingDate: '',
    sendEmailNotifications: true, sendSmsToCrew: false, 
    generateReportPdf: true, generateBankFile: true
  });

  // Helpers
  const fmtDate = (d) => {
    if (!d) return '—';
    try {
      return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch { return '—'; }
  };

  const statusClass = (status) => {
    if (status === 'active' || status === 'sent') return 'b-g';
    if (status === 'expiring' || status === 'pending') return 'b-y';
    return 'b-r';
  };

  // API Calls
  const loadCoreData = useCallback(async () => {
    setLoading(true);
    try {
      const [sumRes, vRes, pendRes, onbRes] = await Promise.all([
        api.get('/client/crewing/dashboard-summary').catch(() => ({ data: null })),
        api.get('/client/vessels', { params: { status: 'active' } }).catch(() => ({ data: { vessels: [] } })),
        api.get('/client/crewing/pending-assignments').catch(() => ({ data: { assignments: [] } })),
        api.get('/client/crewing/onboard-assignments').catch(() => ({ data: { assignments: [] } }))
      ]);
      setSummary(sumRes.data);
      setVessels(vRes.data?.vessels || []);
      setPendingAssignments(pendRes.data?.assignments || []);
      setOnboardAssignments(onbRes.data?.assignments || []);
    } catch (e) {
      toast.error('Failed to load core data');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadScreenData = useCallback(async () => {
    try {
      if (activeScreen === 'sea-contracts') {
        const r = await api.get('/client/crewing/contracts');
        setContracts(r.data?.contracts || []);
      } else if (activeScreen === 'embarkation') {
        const r = await api.get('/client/crewing/embarkation-events');
        setEmbarkEvents(r.data?.events || []);
      } else if (activeScreen === 'manning-pool') {
        const r = await api.get('/client/crewing/pool', { params: { status: 'available' } });
        setManningPool(r.data?.crew || []);
      } else if (activeScreen === 'allotments') {
        const r = await api.get('/client/crewing/allotments');
        setAllotments(r.data?.allotments || []);
      } else if (activeScreen === 'open-positions') {
        const r = await api.get('/client/crewing/open-positions');
        setOpenPositions(r.data?.positions || []);
      }
    } catch (e) {
      toast.error('Failed to load screen data');
    }
  }, [activeScreen]);

  useEffect(() => { loadCoreData(); }, [loadCoreData]);
  useEffect(() => { loadScreenData(); }, [loadScreenData]);

  // Form Submissions (Keeping existing logic)
  const submitContract = async () => {
    setSubmitting(true);
    try {
      await api.post('/client/crewing/contracts', {
        ...contractForm,
        basicWageUsd: parseFloat(contractForm.basicWage),
        durationMonths: parseInt(contractForm.durationMonths)
      });
      toast.success('Contract created');
      setIsNewContractModalOpen(false);
      loadCoreData();
      loadScreenData();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to create contract');
    } finally { setSubmitting(false); }
  };

  const submitPool = async () => {
    setSubmitting(true);
    try {
      await api.post('/client/crew/manual', poolForm);
      toast.success('Added to pool');
      setIsAddToPoolModalOpen(false);
      loadScreenData();
    } catch (e) {
      toast.error('Failed to add to pool');
    } finally { setSubmitting(false); }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  // Render Functions
  const renderDashboard = () => (
    <div className="animate-in fade-in duration-500">
      <div className="al al-w">
        <AlertTriangle size={16} />
        <div><strong>CRITICAL ALERT:</strong> 7 senior officer certificates expiring within 14 days on MV Northern Light. Relief plan required.</div>
        <button className="tbtn pri" style={{marginLeft:'auto'}}>Resolve Now</button>
      </div>

      <div className="row">
        <div className="c3 card cb">
          <div className="kpi-g">
            <div className="kpi-l">Active Contracts</div>
            <div className="kpi-v">{summary?.activeContracts || '0'}</div>
            <div className="kpi-t up"><Check size={10}/> On target</div>
          </div>
        </div>
        <div className="c3 card cb">
          <div className="kpi-g">
            <div className="kpi-l">Expiring &lt;14 Days</div>
            <div className="kpi-v dn">{summary?.expiringWithin14Days || '0'}</div>
            <div className="kpi-t dn"><AlertTriangle size={10}/> Action required</div>
          </div>
        </div>
        <div className="c3 card cb">
          <div className="kpi-g">
            <div className="kpi-l">Open Positions</div>
            <div className="kpi-v at">{summary?.openPositions || '0'}</div>
            <div className="kpi-t at"><Users size={10}/> Recruitment active</div>
          </div>
        </div>
        <div className="c3 card cb">
          <div className="kpi-g">
            <div className="kpi-l">Retention Rate</div>
            <div className="kpi-v">94.2%</div>
            <div className="kpi-t up"><BarChart3 size={10}/> +1.2% this month</div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="c8 card">
          <div className="ch"><h3><ClipboardList size={16}/> Upcoming Crew Changes</h3></div>
          <div className="tw">
            <table>
              <thead>
                <tr><th>Vessel</th><th>Rank</th><th>Off-signer</th><th>On-signer</th><th>Port</th><th>Date</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr><td>MV Northern Light</td><td>Master</td><td>Capt. John Smith</td><td>Capt. Maria Silva</td><td>Singapore</td><td>15 May</td><td><span className="b b-y">Confirmed</span></td></tr>
                <tr><td>MT Coral Sea</td><td>Chief Eng</td><td>R. Thompson</td><td>L. Petrov</td><td>Rotterdam</td><td>18 May</td><td><span className="b b-p">Pending Visa</span></td></tr>
                <tr><td>MV Eastern Wind</td><td>2nd Off</td><td>S. Kumar</td><td>J. Doe</td><td>Dubai</td><td>22 May</td><td><span className="b b-g">Ready</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c4 card">
          <div className="ch"><h3><Bot size={16}/> AI Manning Assistant</h3></div>
          <div className="cb">
            <div className="ai-b">
              <div className="ai-t"><Bot size={14}/> TOP MATCH FOUND</div>
              <div style={{fontSize:'11.5px', color:'var(--text2)', marginBottom:'10px'}}>
                Identified <strong>98% match</strong> for Master position on MV Northern Light.
              </div>
              <div className="v-item" style={{marginBottom:'10px'}}>
                <div className="u-i">JS</div>
                <div className="v-nm">James Sterling <small style={{display:'block', fontWeight:400}}>Master · 15y Exp</small></div>
              </div>
              <button className="tbtn pri" style={{width:'100%'}}>Review Candidate</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContracts = () => (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="fbar">
        <h2 style={{fontSize:'18px', fontWeight:800, flex:1}}>SEA Contracts</h2>
        <button className="tbtn pri" onClick={() => setIsNewContractModalOpen(true)}>
          <Plus size={14}/> New Contract
        </button>
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead>
              <tr><th>Ref #</th><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Start</th><th>End</th><th>Wage</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {contracts.length === 0 ? (
                <tr><td colSpan="9" style={{textAlign:'center', padding:'40px', color:'var(--text2)'}}>No contracts found. Click "New Contract" to begin.</td></tr>
              ) : contracts.map(c => (
                <tr key={c._id}>
                  <td>{c.contractRef}</td>
                  <td><strong>{c.crewName}</strong></td>
                  <td>{c.rank}</td>
                  <td>{c.vesselName}</td>
                  <td>{fmtDate(c.startDate)}</td>
                  <td>{fmtDate(c.endDate)}</td>
                  <td>${c.basicWageUsd}</td>
                  <td><span className={`b ${statusClass(c.status)}`}>{c.status}</span></td>
                  <td><button className="tbtn"><Eye size={12}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="supt-portal">
      {/* SIDEBAR */}
      <aside id="sb">
        <div className="sb-h">
          <img src="/logo.png" alt="CrewDex" onError={(e) => e.target.src = 'https://crewdex.com/logo.png'} />
          <span>CrewDex</span>
        </div>
        <div className="sb-menu">
          <div className="sb-cat">Main</div>
          <div className={`sb-item ${activeScreen === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveScreen('dashboard')}>
            <LayoutDashboard size={16}/> Dashboard
          </div>
          <div className="sb-item"><Ship size={16}/> Fleet View</div>

          <div className="sb-cat">Crewing Ops</div>
          <div className={`sb-item ${activeScreen === 'sea-contracts' ? 'active' : ''}`} onClick={() => setActiveScreen('sea-contracts')}>
            <FileText size={16}/> SEA Contracts <span className="badge">12</span>
          </div>
          <div className={`sb-item ${activeScreen === 'embarkation' ? 'active' : ''}`} onClick={() => setActiveScreen('embarkation')}>
            <UserCheck size={16}/> Embarkation Logs
          </div>
          <div className="sb-item"><UserMinus size={16}/> Repatriation</div>
          <div className="sb-item"><ClipboardList size={16}/> Visual Planner</div>

          <div className="sb-cat">Recruitment</div>
          <div className={`sb-item ${activeScreen === 'manning-pool' ? 'active' : ''}`} onClick={() => setActiveScreen('manning-pool')}>
            <Users size={16}/> Manning Pool
          </div>
          <div className={`sb-item ${activeScreen === 'open-positions' ? 'active' : ''}`} onClick={() => setActiveScreen('open-positions')}>
            <Briefcase size={16}/> Open Positions <span className="badge">5</span>
          </div>
          <div className="sb-item"><UserPlus size={16}/> Recruitment Pipeline</div>

          <div className="sb-cat">Payroll & Accounts</div>
          <div className={`sb-item ${activeScreen === 'allotments' ? 'active' : ''}`} onClick={() => setActiveScreen('allotments')}>
            <Wallet size={16}/> Monthly Allotments
          </div>
          <div className="sb-item"><Receipt size={16}/> Portage Bills</div>
          <div className="sb-item"><Calculator size={16}/> Wage Scales</div>

          <div className="sb-cat">Compliance</div>
          <div className="sb-item"><ShieldCheck size={16}/> Certificates <span className="badge">7</span></div>
          <div className="sb-item"><HeartPulse size={16}/> Medicals</div>
          <div className="sb-item"><GraduationCap size={16}/> Training & STCW</div>
          <div className="sb-item"><Scale size={16}/> MLC Compliance</div>

          <div className="sb-cat">System</div>
          <div className="sb-item"><Settings size={16}/> Portal Settings</div>
          <div className="sb-item" onClick={handleLogout}><LogOut size={16}/> Logout</div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main id="main">
        <header>
          <div className="h-l">
            <button className="h-btn" onClick={() => setSidebarOpen(!sidebarOpen)}><ChevronLeft/></button>
            <div className="h-tit">
              <Users size={18}/> 
              {activeScreen === 'dashboard' ? 'Superintendent Overview' : activeScreen.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
            </div>
          </div>
          <div className="h-r">
            <div className="fbar" style={{marginBottom:0}}>
              <div className="h-btn"><Search size={18}/></div>
              <div className="h-btn"><Bell size={18}/><div className="dot"></div></div>
            </div>
            <div className="u-p">
              <div className="u-d">
                <span className="u-n">{user?.staffName || 'Julian Vance'}</span>
                <span className="u-r">Superintendent</span>
              </div>
              <div className="u-i">JV</div>
            </div>
          </div>
        </header>

        <section id="content" className="active">
          {activeScreen === 'dashboard' && renderDashboard()}
          {activeScreen === 'sea-contracts' && renderContracts()}
          {/* Add more screen renders here */}
          {activeScreen !== 'dashboard' && activeScreen !== 'sea-contracts' && (
            <div style={{textAlign:'center', padding:'100px', color:'var(--text2)'}}>
              <div className="u-i" style={{width:'80px', height:'80px', margin:'0 auto 20px', fontSize:'32px'}}><Clock3 size={40}/></div>
              <h2>{activeScreen.replace(/-/g, ' ').toUpperCase()} Module</h2>
              <p>This module is currently being optimized for the new Superintendent workflow.</p>
              <button className="tbtn pri" style={{marginTop:'20px'}} onClick={() => setActiveScreen('dashboard')}>Return to Dashboard</button>
            </div>
          )}
        </section>
      </main>

      {/* MODALS (Simplified for demo, but keeping existing logic) */}
      <div className={`modal-o ${isNewContractModalOpen ? 'active' : ''}`}>
        <div className="modal">
          <div className="modal-h">
            <h3>New SEA Contract</h3>
            <button className="h-btn" onClick={() => setIsNewContractModalOpen(false)}><X/></button>
          </div>
          <div className="modal-b">
            <div className="fgrid">
              <div className="fgroup" style={{gridColumn:'1/-1'}}>
                <label>Crew Member</label>
                <select className="fc" value={contractForm.crewId} onChange={e => setContractForm({...contractForm, crewId: e.target.value})}>
                  <option value="">Select from pool...</option>
                  {manningPool.map(c => <option key={c._id} value={c._id}>{c.fullName} — {c.rank}</option>)}
                </select>
              </div>
              <div className="fgroup">
                <label>Vessel</label>
                <select className="fc" value={contractForm.vesselId} onChange={e => setContractForm({...contractForm, vesselId: e.target.value})}>
                  <option value="">Select vessel...</option>
                  {vessels.map(v => <option key={v._id} value={v._id}>{v.name}</option>)}
                </select>
              </div>
              <div className="fgroup">
                <label>Rank</label>
                <select className="fc" value={contractForm.assignAsRank} onChange={e => setContractForm({...contractForm, assignAsRank: e.target.value})}>
                  {RANK_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="fgroup">
                <label>Start Date</label>
                <input type="date" className="fc" value={contractForm.contractStartDate} onChange={e => setContractForm({...contractForm, contractStartDate: e.target.value})}/>
              </div>
              <div className="fgroup">
                <label>Duration (Months)</label>
                <input type="number" className="fc" value={contractForm.durationMonths} onChange={e => setContractForm({...contractForm, durationMonths: e.target.value})}/>
              </div>
              <div className="fgroup">
                <label>Basic Wage (USD)</label>
                <input type="number" className="fc" value={contractForm.basicWage} onChange={e => setContractForm({...contractForm, basicWage: e.target.value})}/>
              </div>
              <div className="fgroup">
                <label>Port of Sign-On</label>
                <input type="text" className="fc" value={contractForm.signOnPort} onChange={e => setContractForm({...contractForm, signOnPort: e.target.value})}/>
              </div>
            </div>
          </div>
          <div className="modal-f">
            <button className="tbtn" onClick={() => setIsNewContractModalOpen(false)}>Cancel</button>
            <button className="tbtn pri" onClick={submitContract} disabled={submitting}>
              {submitting ? 'Creating...' : 'Generate Contract'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperintendentPortal;
