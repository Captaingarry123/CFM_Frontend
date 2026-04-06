import React, { useState, useEffect } from 'react';
import { 
  Ship, 
  Anchor, 
  Check, 
  ClipboardList, 
  Upload, 
  Factory, 
  DollarSign, 
  BarChart3, 
  Star, 
  AlertTriangle, 
  Scale, 
  CheckCircle2, 
  X, 
  Mail, 
  FileText, 
  Edit2, 
  Plus, 
  ChevronRight, 
  ChevronLeft,
  Info,
  Calendar,
  Users,
  Clock,
  ExternalLink,
  Target,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  FileSpreadsheet,
  Download,
  Building2,
  MapPin,
  Phone
} from 'lucide-react';
import './DmoComparison.css';

const DmoComparison = ({ vesselName = "MV OCEAN RANGER", vesselImo = "9876543", clientName = "Siddhu Marine Services" }) => {
  const [step, setStep] = useState(2);
  const [subTab, setSubTab] = useState('s2-yards');
  const [budget, setBudget] = useState(280000);
  const [activeModal, setActiveModal] = useState(null);

  // Sample Data
  const [dmoItems, setDmoItems] = useState([
    { id: 'DMO-001', title: 'M/E Piston Ring Renewal', sfi: '511.3', priority: 'CRITICAL', estLabour: 28000, estMaterials: 17000, total: 45000, notes: 'Full overhaul cyl 1-6. Replace rings, check liner wear.', submittedBy: 'CE Raju', date: 'Mar 15, 2026' },
    { id: 'DMO-002', title: 'Propeller Shaft Seal Replacement', sfi: '622.1', priority: 'CRITICAL', estLabour: 20000, estMaterials: 12000, total: 32000, notes: 'Lip seal leaking. Cannot fix at sea.', submittedBy: 'CE Raju', date: 'Mar 28, 2026' },
    { id: 'DMO-003', title: 'Hull Blasting & Anti-Fouling Paint', sfi: '621.0', priority: 'ESSENTIAL', estLabour: 80000, estMaterials: 4000, total: 120000, notes: 'SA2.5 blasting full hull. Jotun AF-SeaQuantum.', submittedBy: 'Supt. est.', date: 'Apr 1, 2026' },
    { id: 'DMO-004', title: 'Rudder Inspection & Bearing Renewal', sfi: '622.5', priority: 'ESSENTIAL', estLabour: 18000, estMaterials: 10500, total: 28500, notes: 'Pintle bearing worn.', submittedBy: '2E Kumar', date: 'Apr 1, 2026' },
  ]);

  const [yards, setYards] = useState([
    { id: 1, name: 'Sembcorp Marine', location: 'Singapore', contact: 'Mr. Lee Kian Seng', email: 'lee.k@sembcorp.com', ref: 'SCM-Q-2026-044', date: 'Apr 1, 2026', valid: 'May 1, 2026', duration: 22, mobCost: 8000, status: 'Complete' },
    { id: 2, name: 'COSCO Shipping Heavy Industry', location: 'Zhoushan, China', contact: 'Mr. Zhang Wei', email: 'zw@coscoshi.com', ref: 'CSHI-2026-Q-019', date: 'Apr 2, 2026', valid: 'May 2, 2026', duration: 25, mobCost: 5500, status: '1 Missing' },
    { id: 3, name: 'Nakilat Damen Shipyard', location: 'Qatar', contact: 'Mr. Ahmed Al-Rashid', email: 'ahmed.r@nakilatdamen.com', ref: 'NDSC-Q26-0088', date: 'Apr 3, 2026', valid: 'May 3, 2026', duration: 28, mobCost: 12000, status: 'Complete' },
  ]);

  const bestTotal = 256500;
  const budgetPct = (bestTotal / budget) * 100;

  const getBudgetStatus = () => {
    if (budgetPct < 88) return { label: 'Well Within Budget', className: 'pfill-ok', color: '#15803d' };
    if (budgetPct <= 100) return { label: 'Within Budget', className: 'pfill-warn', color: '#b45309' };
    return { label: 'Over Budget!', className: 'pfill-over', color: '#b91c1c' };
  };

  const status = getBudgetStatus();

  const openM = (name) => setActiveModal(name);
  const closeM = () => setActiveModal(null);

  const goStep = (n) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="dmo-comparison">
      {/* STEP NAV */}
      <div className="stepper">
        <div className="step" onClick={() => goStep(1)}>
          <div className={`step-body ${step === 1 ? 'active' : step > 1 ? 'done' : ''}`}>
            <div className="step-num">{step > 1 ? <Check size={14} /> : '1'}</div>
            DMO Items from Vessel
          </div>
        </div>
        <span className="step-arrow"><ChevronRight size={16} /></span>
        <div className="step" onClick={() => goStep(2)}>
          <div className={`step-body ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`}>
            <div className="step-num">{step > 2 ? <Check size={14} /> : '2'}</div>
            Shipyard Quotations
          </div>
        </div>
        <span className="step-arrow"><ChevronRight size={16} /></span>
        <div className="step" onClick={() => goStep(3)}>
          <div className={`step-body ${step === 3 ? 'active' : step > 3 ? 'done' : ''}`}>
            <div className="step-num">{step > 3 ? <Check size={14} /> : '3'}</div>
            Comparison Matrix
          </div>
        </div>
        <span className="step-arrow"><ChevronRight size={16} /></span>
        <div className="step" onClick={() => goStep(4)}>
          <div className={`step-body ${step === 4 ? 'active' : step > 4 ? 'done' : ''}`}>
            <div className="step-num">4</div>
            Verdict & Approval
          </div>
        </div>
      </div>

      <div className="comparison-content">
        {/* STEP 1 — DMO ITEMS */}
        {step === 1 && (
          <div id="sec1">
            <div className="flex justify-between items-center mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
               <div className="flex items-center gap-4">
                 <div className="bg-white p-2 rounded-lg shadow-sm"><Ship className="text-blue-600" size={20} /></div>
                 <div>
                   <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Active Vessel</div>
                   <div className="text-sm font-bold text-slate-700">{vesselName}</div>
                 </div>
               </div>
               <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
               <div className="flex items-center gap-4 mr-auto ml-4">
                 <div className="bg-white p-2 rounded-lg shadow-sm"><Users className="text-indigo-600" size={20} /></div>
                 <div>
                   <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Client / Manager</div>
                   <div className="text-sm font-bold text-slate-700">{clientName}</div>
                 </div>
               </div>
               <div className="flex gap-2">
                  <button className="btn btn-outline btn-xs px-3 py-2"><Edit2 size={12} /> Edit Details</button>
               </div>
            </div>

            {/* WORKFLOW PROCESS CARDS */}
            <div className="process-grid">
              <div className="process-card">
                <div className="process-num">1</div>
                <div className="process-title">Vessel Submits DMO</div>
                <div className="process-text">Chief Engineer logs deferred jobs into DMO register with engineering estimates.</div>
              </div>
              <div className="process-card">
                <div className="process-num">2</div>
                <div className="process-title">Shore Staff Reviews</div>
                <div className="process-text">Superintendent reviews all DMO items and internal estimates here.</div>
              </div>
              <div className="process-card">
                <div className="process-num">3</div>
                <div className="process-title">Add Yard Quotes</div>
                <div className="process-text">Shore staff adds quotations from each shipyard, item by item.</div>
              </div>
              <div className="process-card">
                <div className="process-num">4</div>
                <div className="process-title">Compare & Approve</div>
                <div className="process-text">System compares estimates vs quotes, scores each yard, recommends best option.</div>
              </div>
            </div>

            <div className="stat-grid">
              <div className="stat-card s-items">
                <div className="stat-label">Total DMO Items</div>
                <div className="stat-value">12</div>
                <div className="stat-meta">From vessel log</div>
              </div>
              <div className="stat-card s-est">
                <div className="stat-label">Total Est. Value</div>
                <div className="stat-value">$258,500</div>
                <div className="stat-meta">Engineering estimate</div>
              </div>
              <div className="stat-card s-items" style={{borderLeftColor: '#ef4444'}}>
                <div className="stat-label">Critical Items</div>
                <div className="stat-value">3</div>
                <div className="stat-meta">Require priority attention</div>
              </div>
              <div className="stat-card s-items" style={{borderLeftColor: '#f59e0b'}}>
                <div className="stat-label">Essential Items</div>
                <div className="stat-value">6</div>
                <div className="stat-meta">Medium priority</div>
              </div>
              <div className="stat-card s-routine">
                <div className="stat-label">Routine Items</div>
                <div className="stat-value">3</div>
                <div className="stat-meta">Standard maintenance</div>
              </div>
            </div>

            <div className="card">
              <div className="card-head">
                <div>
                  <div className="card-title"><ClipboardList className="text-blue-600" size={18} /> DMO Items — Received from Vessel</div>
                  <div className="card-sub">Estimates submitted by Chief Engineer · Read-only in Shore Portal</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-outline"><Download size={14} /> Export List</button>
                  <button className="btn btn-primary" onClick={() => goStep(2)}>Next: Add Quotations <ArrowRight size={14} /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th>#</th><th>DMO Ref</th><th>Job Description</th><th>SFI</th><th>Priority</th>
                      <th className="right">Est. Total (USD)</th><th>Submitted By</th><th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dmoItems.map((item, idx) => (
                      <tr key={item.id}>
                        <td className="text-slate-400 text-xs">{String(idx + 1).padStart(3, '0')}</td>
                        <td><strong className="text-blue-600">{item.id}</strong></td>
                        <td>
                          <div className="font-bold">{item.title}</div>
                          <div className="text-xs text-slate-400">{item.notes}</div>
                        </td>
                        <td className="text-slate-500 font-medium">{item.sfi}</td>
                        <td>
                          <span className={`pill ${item.priority === 'CRITICAL' ? 'pill-critical' : 'pill-essential'}`}>
                            {item.priority}
                          </span>
                        </td>
                        <td className="est-val">${item.total.toLocaleString()}</td>
                        <td className="font-medium text-slate-600">{item.submittedBy}</td>
                        <td className="text-slate-500 text-xs">{item.date}</td>
                      </tr>
                    ))}
                    <tr className="total-row">
                      <td colSpan="5"><strong>TOTAL ENGINEERING ESTIMATE</strong></td>
                      <td className="est-val text-lg">$258,500</td>
                      <td colSpan="2"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 — ADD SHIPYARD QUOTATIONS */}
        {step === 2 && (
          <div id="sec2">
            <div className="sub-nav">
              <div className={`sub-tab ${subTab === 's2-yards' ? 'active' : ''}`} onClick={() => setSubTab('s2-yards')}>
                <Building2 size={14} /> Manage Shipyards
              </div>
              <div className={`sub-tab ${subTab === 's2-quotes' ? 'active' : ''}`} onClick={() => setSubTab('s2-quotes')}>
                <DollarSign size={14} /> Enter Item Quotes
              </div>
              <div className={`sub-tab ${subTab === 's2-status' ? 'active' : ''}`} onClick={() => setSubTab('s2-status')}>
                <BarChart3 size={14} /> Quote Status
              </div>
            </div>

            {subTab === 's2-yards' && (
              <div className="card">
                <div className="card-head">
                  <div>
                    <div className="card-title"><Building2 className="text-indigo-600" size={18} /> Registered Shipyards</div>
                    <div className="card-sub">Add every shipyard you want to compare.</div>
                  </div>
                  <button className="btn btn-primary" onClick={() => openM('addYard')}><Plus size={14} /> Register New Shipyard</button>
                </div>
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>Shipyard Name</th><th>Location</th><th>Contact</th><th>Quote Ref</th><th>Days</th><th>Status</th><th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {yards.map(yard => (
                        <tr key={yard.id}>
                          <td><strong>{yard.name}</strong></td>
                          <td>{yard.location}</td>
                          <td className="text-xs">
                            <div>{yard.contact}</div>
                            <div className="text-slate-400">{yard.email}</div>
                          </td>
                          <td><strong className="text-blue-600">{yard.ref}</strong></td>
                          <td className="num">{yard.duration} days</td>
                          <td>
                            <span className={`pill ${yard.status === 'Complete' ? 'pill-received' : 'pill-pending'}`}>
                              {yard.status}
                            </span>
                          </td>
                          <td>
                            <div className="flex gap-2">
                              <button className="btn btn-outline btn-xs px-2 py-1" onClick={() => openM('editYard')}><Edit2 size={12} /></button>
                              <button className="btn btn-primary btn-xs px-3 py-1" onClick={() => setSubTab('s2-quotes')}>Add Quotes</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {subTab === 's2-quotes' && (
              <div className="card">
                <div className="card-head">
                  <div>
                    <div className="card-title"><DollarSign className="text-emerald-600" size={18} /> Item-by-Item Quotes</div>
                    <div className="card-sub">Select a DMO item and enter each yard's price.</div>
                  </div>
                  <button className="btn btn-primary" onClick={() => openM('addItemQuote')}><Plus size={14} /> Add / Edit Quote</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="text-xs">
                    <thead>
                      <tr>
                        <th>DMO Item</th>
                        <th className="right bg-amber-50 text-amber-800">Internal Est.</th>
                        <th className="right bg-blue-50 text-blue-800">Sembcorp Marine</th>
                        <th className="right bg-purple-50 text-purple-800">COSCO Shipping</th>
                        <th className="right bg-rose-50 text-rose-800">Nakilat Damen</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>DMO-001</strong><br/>M/E Piston Ring</td>
                        <td className="est-val">$45,000</td>
                        <td className="num text-emerald-600">$42,500 <div className="text-[10px] font-normal">▼ 5.6%</div></td>
                        <td className="num">$46,200</td>
                        <td className="num text-rose-600">$48,000 <div className="text-[10px] font-normal">▲ 6.7%</div></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            <div className="flex justify-between mt-4">
               <button className="btn btn-outline" onClick={() => goStep(1)}><ChevronLeft size={14} /> Back</button>
               <button className="btn btn-primary" onClick={() => goStep(3)}>Next: Comparison Matrix <ChevronRight size={14} /></button>
            </div>
          </div>
        )}

        {/* STEP 3 — COMPARISON MATRIX */}
        {step === 3 && (
          <div id="sec3">
            <div className="budget-bar">
               <div className="flex items-center gap-2">
                 <Target className="text-indigo-600" size={20} />
                 <span className="font-extrabold text-[#0d1f3c]">Client Budget:</span>
               </div>
               <div className="flex items-center gap-2">
                 <span className="text-sm font-bold text-slate-400">USD</span>
                 <input type="number" className="bp-input" value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
               </div>
               <div className="flex-1 min-w-[200px]">
                 <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                   <span>Best Quote: $256,500</span>
                   <span style={{color: status.color}}>{budgetPct.toFixed(1)}% of budget</span>
                 </div>
                 <div className="progress">
                   <div className={`pfill ${status.className}`} style={{width: `${Math.min(budgetPct, 100)}%`}}></div>
                 </div>
               </div>
               <div className="font-extrabold text-sm" style={{color: status.color}}>{status.label}</div>
            </div>

            <div className="stat-grid">
              <div className="stat-card s-budget"><div className="stat-label">Client Budget</div><div className="stat-value">${budget.toLocaleString()}</div></div>
              <div className="stat-card s-est"><div className="stat-label">Internal Estimate</div><div className="stat-value">$258,500</div></div>
              <div className="stat-card s-low"><div className="stat-label">Best Total Quote</div><div className="stat-value">$256,500</div></div>
              <div className="stat-card s-yards"><div className="stat-label">Budget Saving</div><div className="stat-value text-emerald-600">$23,500</div></div>
            </div>

            <div className="card">
              <div className="card-head">
                <div>
                  <div className="card-title"><Scale className="text-blue-600" size={18} /> Full Comparison — Estimate vs All Shipyards</div>
                  <div className="card-sub">Detailed variance analysis including mobilisation costs.</div>
                </div>
                <div className="flex gap-2">
                   <button className="btn btn-outline"><FileSpreadsheet size={14} /> Export Excel</button>
                   <button className="btn btn-primary" onClick={() => goStep(4)}>Run Verdict <ChevronRight size={14} /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="text-xs">
                  <thead>
                    <tr>
                      <th>DMO Ref</th>
                      <th className="right bg-amber-50">Est. (A)</th>
                      <th className="right bg-blue-50">Sembcorp (B)</th>
                      <th className="right bg-blue-50">B-A Var</th>
                      <th className="right bg-purple-50">COSCO (C)</th>
                      <th className="right bg-purple-50">C-A Var</th>
                      <th className="right bg-rose-50">Nakilat (D)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>DMO-001</strong></td>
                      <td className="est-val">$45,000</td>
                      <td className="num font-black">$42,500</td>
                      <td className="num text-emerald-600">▼ $2,500</td>
                      <td className="num">$46,200</td>
                      <td className="num text-rose-600">▲ $1,200</td>
                      <td className="num">$48,000</td>
                    </tr>
                    <tr className="total-row">
                      <td colSpan="1"><strong>GRAND TOTAL</strong></td>
                      <td className="est-val">$258,500</td>
                      <td className="num text-emerald-600 text-base">$256,500</td>
                      <td className="num font-normal">▼ $2,000</td>
                      <td className="num text-purple-600 text-base">$249,700*</td>
                      <td className="num font-normal">Incomplete</td>
                      <td className="num text-rose-600 text-base">$289,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 — VERDICT & APPROVAL */}
        {step === 4 && (
          <div id="sec4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="vcard w1">
                <div className="vcard-rank">🥇</div>
                <div className="vcard-name">Sembcorp Marine</div>
                <div className="text-xs text-slate-500 mb-4">SG · 22 days drydock</div>
                <div className="vcard-total g">$256,500</div>
                <div className="text-[11px] text-slate-500 leading-relaxed">
                   Grand total incl. mob.<br/>
                   ▼ $23,500 under budget<br/>
                   Valid until May 1, 2026
                </div>
                <div className="vtag vtag-w"><Star size={12} /> RECOMMENDED</div>
              </div>
              <div className="vcard w2">
                <div className="vcard-rank">🥈</div>
                <div className="vcard-name">COSCO Shipping</div>
                <div className="text-xs text-slate-500 mb-4">CN · 25 days drydock</div>
                <div className="vcard-total">$249,700*</div>
                <div className="text-[11px] text-slate-500 leading-relaxed">
                   *Quote incomplete (DMO-007 missing)<br/>
                   Lowest mob. cost ($5,500)
                </div>
                <div className="vtag bg-amber-500 text-white"><AlertTriangle size={12} /> PENDING QUOTE</div>
              </div>
              <div className="vcard w3">
                <div className="vcard-rank">🥉</div>
                <div className="vcard-name">Nakilat Damen</div>
                <div className="text-xs text-slate-500 mb-4">QA · 28 days drydock</div>
                <div className="vcard-total text-rose-600">$289,000</div>
                <div className="text-[11px] text-slate-500 leading-relaxed">
                   ▲ $9,000 OVER budget<br/>
                   Longest lead time
                </div>
                <div className="vtag bg-rose-500 text-white"><X size={12} /> NOT RECOMMENDED</div>
              </div>
            </div>

            <div className="bg-indigo-50 border-2 border-emerald-400 rounded-xl p-6 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Scale className="text-emerald-600" size={20} />
                <h3 className="font-extrabold text-indigo-900">Final Verdict & Recommendation</h3>
              </div>
              <p className="text-sm text-indigo-950 leading-relaxed">
                 awarding the drydocking contract to <strong className="text-indigo-600">Sembcorp Marine, Singapore</strong> with a total value of <strong>$256,500</strong>.
                This is <strong>8.4% below your budget</strong>, providing a $23,500 contingency buffer.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <button className="btn btn-green" onClick={() => openM('approve')}><CheckCircle2 size={16} /> Approve & Send to Owner</button>
                <button className="btn btn-outline"><Mail size={16} /> Email Management</button>
                <button className="btn btn-red" onClick={() => openM('reject')}><X size={16} /> Reject All Quotes</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODALS */}
      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1000] flex justify-center items-start overflow-y-auto p-4 py-10">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mb-10">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {activeModal === 'addYard' && 'Register New Shipyard'}
                      {activeModal === 'addItemQuote' && 'Add / Edit Item Quotation'}
                      {activeModal === 'approve' && 'Approve Comparison Report'}
                    </h2>
                    <div className="text-xs text-slate-500 font-medium mt-1">
                      Shore Staff Portal — {vesselName} | <span className="text-indigo-600">Client: {clientName}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" onClick={closeM}><X size={20} /></button>
            </div>
            <div className="p-6">
               {activeModal === 'addYard' && (
                 <div className="space-y-6">
                    {/* PROJECT CONTEXT */}
                    <div>
                      <div className="sect-divider">Project Context</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="form-label">Active Vessel</label>
                          <input className="fi bg-slate-50 font-bold" value={vesselName} readOnly />
                        </div>
                        <div>
                          <label className="form-label">Client / Manager</label>
                          <input className="fi bg-slate-50 font-bold" value={clientName} readOnly />
                        </div>
                      </div>
                    </div>

                    {/* SHIPYARD DETAILS */}
                    <div>
                      <div className="sect-divider">Shipyard Details</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="form-label">Shipyard / Dockyard Name <span className="req">*</span></label>
                          <input className="fi" placeholder="e.g. Drydocks World Dubai" />
                        </div>
                        <div>
                          <label className="form-label">Country / Location <span className="req">*</span></label>
                          <input className="fi" placeholder="e.g. Dubai, UAE" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <div>
                          <label className="form-label">Contact Person <span className="req">*</span></label>
                          <input className="fi" placeholder="Full Name" />
                        </div>
                        <div>
                          <label className="form-label">Designation</label>
                          <input className="fi" placeholder="e.g. Sales Manager" />
                        </div>
                        <div>
                          <label className="form-label">Department</label>
                          <input className="fi" placeholder="e.g. Commercial" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="form-label">Email Address <span className="req">*</span></label>
                          <input className="fi" placeholder="contact@shipyard.com" />
                        </div>
                        <div>
                          <label className="form-label">Phone / WhatsApp <span className="req">*</span></label>
                          <input className="fi" placeholder="+971 4 000 0000" />
                        </div>
                      </div>
                    </div>

                    {/* QUOTATION REFERENCE */}
                    <div>
                      <div className="sect-divider">Quotation Reference</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="form-label">Quotation Reference No. <span className="req">*</span></label>
                          <input className="fi" placeholder="e.g. DDW-Q-2026-0091" />
                        </div>
                        <div>
                          <label className="form-label">Quotation Date <span className="req">*</span></label>
                          <input className="fi" type="date" defaultValue="2026-04-05" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="form-label">Quote Valid Until <span className="req">*</span></label>
                          <input className="fi" type="date" />
                        </div>
                        <div>
                          <label className="form-label">Quotation Currency <span className="req">*</span></label>
                          <select className="fs">
                            <option>USD — US Dollar</option>
                            <option>EUR — Euro</option>
                            <option>SGD — Singapore Dollar</option>
                            <option>AED — UAE Dirham</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* COMMERCIAL TERMS */}
                    <div>
                      <div className="sect-divider">Commercial Terms</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="form-label">Payment Terms <span className="req">*</span></label>
                          <select className="fs">
                            <option>30% advance, 70% on completion</option>
                            <option>100% on completion</option>
                            <option>Progress payments</option>
                          </select>
                        </div>
                        <div>
                          <label className="form-label">Drydock Days Offered <span className="req">*</span></label>
                          <input className="fi" placeholder="e.g. 22" type="number" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="form-label">Drydock Period / Slot Offered</label>
                          <input className="fi" placeholder="e.g. Jun 10 - Jul 2, 2026" />
                        </div>
                        <div>
                          <label className="form-label">Mobilisation / Yard Charges (USD) <span className="req">*</span></label>
                          <div className="flex items-center gap-2">
                            <span className="text-indigo-600 font-bold text-xs">USD</span>
                            <input className="fi" placeholder="e.g. 8000" type="number" />
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="form-label">Warranty Period Offered</label>
                          <input className="fi" placeholder="e.g. 12 months on workmanship" />
                        </div>
                        <div>
                          <label className="form-label">Previous Work History with Yard <span className="opt">(optional)</span></label>
                          <select className="fs">
                            <option>First time</option>
                            <option>1-2 times</option>
                            <option>3+ times</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* ADDITIONAL INFORMATION */}
                    <div>
                      <div className="sect-divider">Additional Information</div>
                      <div className="space-y-4">
                        <div>
                          <label className="form-label">Scope Inclusions (General) <span className="opt">(optional)</span></label>
                          <textarea className="fta" placeholder="What does this yard's quote generally include? e.g. All labour, consumables, crane hire, launch/dry charges..."></textarea>
                        </div>
                        <div>
                          <label className="form-label">Scope Exclusions <span className="opt">(optional)</span></label>
                          <textarea className="fta" placeholder="What is excluded? e.g. Spare parts, painting materials, diving services..."></textarea>
                        </div>
                        <div>
                          <label className="form-label">Remarks / Notes <span className="opt">(optional)</span></label>
                          <textarea className="fta" placeholder="Internal notes or specific conditions..."></textarea>
                        </div>
                      </div>
                    </div>
                 </div>
               )}
               {activeModal === 'addItemQuote' && (
                 <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                       <Info className="text-blue-600 shrink-0" size={18} />
                       <div className="text-xs text-blue-800 font-medium">The system will automatically calculate variance against the vessel's internal estimate on save.</div>
                    </div>

                    <div className="sect-divider">Select Item & Yard</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                         <label className="form-label">DMO Item <span className="req">*</span></label>
                         <select className="fs">
                           <option value="">Select DMO Item...</option>
                           {dmoItems.map(item => (
                             <option key={item.id} value={item.id}>{item.id} — {item.title}</option>
                           ))}
                         </select>
                       </div>
                       <div>
                         <label className="form-label">Shipyard <span className="req">*</span></label>
                         <select className="fs">
                           <option value="">Select Shipyard...</option>
                           {yards.map(yard => (
                             <option key={yard.id} value={yard.id}>{yard.name}</option>
                           ))}
                         </select>
                       </div>
                    </div>

                    <div className="est-info-box">
                      <div className="est-info-label">Internal Estimate for this Item (From Vessel)</div>
                      <div className="est-info-value">$13,000 USD</div>
                      <div className="est-info-meta">Labour: $9,000 | Materials: $4,000</div>
                    </div>

                    <div className="sect-divider">Quotation Amounts</div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                       <div>
                         <label className="form-label">Labour Cost (USD) <span className="req">*</span></label>
                         <div className="input-group">
                           <span className="input-prefix">$</span>
                           <input className="fi" placeholder="e.g. 7500" type="number" />
                         </div>
                       </div>
                       <div>
                         <label className="form-label">Materials / Parts (USD)</label>
                         <div className="input-group">
                           <span className="input-prefix">$</span>
                           <input className="fi" placeholder="e.g. 5000" type="number" />
                         </div>
                       </div>
                       <div>
                         <label className="form-label">Total Item Quote (USD) <span className="req">*</span></label>
                         <div className="input-group">
                           <span className="input-prefix">$</span>
                           <input className="fi" placeholder="e.g. 12500" type="number" style={{borderColor: '#22c55e'}} />
                         </div>
                       </div>
                    </div>

                    <div className="sect-divider">Scope Confirmation</div>
                    <div className="space-y-4">
                      <div>
                        <label className="form-label">Scope Included in this Quote <span className="req">*</span></label>
                        <textarea className="fta" placeholder="e.g. Full shaft seal removal, new seal kit supply & installation..."></textarea>
                      </div>
                      <div>
                        <label className="form-label">Scope Excluded / Assumptions</label>
                        <textarea className="fta" placeholder="e.g. Excludes crane hire (charged separately). Assumes easy access..."></textarea>
                      </div>
                    </div>

                    <div className="sect-divider">Reference</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Line Item Ref (From Yard Quotation Doc) <span className="opt">(optional)</span></label>
                        <input className="fi" placeholder="e.g. Item 7, Page 4 of yard quote doc" />
                      </div>
                      <div>
                        <label className="form-label">Unit Rate (If Applicable) <span className="opt">(optional)</span></label>
                        <input className="fi" placeholder="e.g. $450/man-hour x 28 hrs" />
                      </div>
                    </div>

                    <div className="p-6 border-t flex justify-end gap-3 -mx-6 -mb-6 sticky bottom-0 bg-white z-10">
                      <button className="btn btn-outline" onClick={closeM}>Cancel</button>
                      <button className="btn btn-primary" onClick={closeM} style={{background: '#1e293b'}}>
                        <FileText size={16} /> Save Quote — Auto-Calculate Variance
                      </button>
                    </div>
                 </div>
               )}
               {activeModal === 'approve' && (
                 <div className="space-y-4 text-center py-6">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl font-bold">Award Contract to Sembcorp?</h3>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto">This will generate a formal PDF report and notify the vessel owner for final approval.</p>
                 </div>
               )}
            </div>
            {(activeModal === 'addYard' || activeModal === 'approve' || activeModal === 'reject') && (
              <div className="p-6 border-t flex justify-end gap-3 sticky bottom-0 bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.03)] z-10">
                <button className="btn btn-outline" onClick={closeM}>Cancel</button>
                <button className="btn btn-primary" onClick={closeM}>
                  {activeModal === 'addYard' ? 'Register Shipyard' : 'Confirm Action'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DmoComparison;
