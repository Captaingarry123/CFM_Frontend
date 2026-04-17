import React, { useState } from 'react';
import { Search, Bell, Plus, AlertTriangle, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';

const summaryCards = [
  { label: 'Active Contracts', value: '284', valueClass: 'text-white' },
  { label: 'Expiring <14 days', value: '12', valueClass: 'text-rose-400' },
  { label: 'Open Positions', value: '8', valueClass: 'text-amber-300' },
  { label: 'Signed This Month', value: '23', valueClass: 'text-emerald-300' }
];

const contracts = [
  ['CTR-2025-8812', 'Anand Sharma', 'Master', 'MV Atlantic Pioneer', 'Fixed Term', 'Oct 12, 2025', 'Apr 12, 2026', '2d', '$8,500', 'ITF', 'expiring', 'Renew'],
  ['CTR-2025-8821', 'Ivan Petrenko', 'C/O', 'MV Atlantic Pioneer', 'Fixed Term', 'Nov 3, 2025', 'May 3, 2026', '23d', '$5,200', 'ITF', 'active', 'View'],
  ['CTR-2025-8830', 'Zhang Wei', 'C/E', 'MV Atlantic Pioneer', 'Fixed Term', 'Dec 1, 2025', 'Jun 1, 2026', '52d', '$6,800', 'IMEC', 'active', 'View'],
  ['CTR-2025-8849', 'Dmitri Volkov', '2/E', 'MV Atlantic Pioneer', 'Fixed Term', 'Sep 18, 2025', 'Mar 18, 2026', 'Overdue', '$4,200', 'ITF', 'expired', 'Action'],
  ['CTR-2025-8860', 'Miguel Torres', 'C/E', 'MV Pacific Voyager', 'Fixed Term', 'Oct 5, 2025', 'Apr 18, 2026', '8d', '$6,500', 'ITF', 'expiring', 'Renew']
];

const signOnOffRows = [
  ['Apr 14, 2026', 'sign-on', 'Pedro Santos', '2nd Officer', 'MV Atlantic Pioneer', 'Jebel Ali, UAE', 'MH 234 (Apr 13)', 'Yes', 'Crewing Officer'],
  ['Apr 14, 2026', 'sign-off', 'Rajesh Kumar', '2nd Officer', 'MV Atlantic Pioneer', 'Jebel Ali, UAE', 'EK 512 (Apr 14)', 'Yes', 'Master'],
  ['Feb 14, 2026', 'sign-on', 'Carlos Mendoza', '3rd Officer', 'MV Atlantic Pioneer', 'Rotterdam, NL', 'PR 782 (Feb 13)', 'Yes', 'Crewing Officer'],
  ['Jan 15, 2026', 'sign-on', 'Jose Garcia', 'AB Seaman', 'MV Atlantic Pioneer', 'Singapore', 'PR 882 (Jan 14)', 'Yes', 'Crewing Officer']
];

const manningPoolRows = [
  ['Pedro Santos', '2nd Officer', 'PH Philippines', '8 yrs', 'MV Eastern Wind', 'All Valid', 'Apr 14', '98%', 'Assign'],
  ['Arjun Nair', '2nd Officer', 'IN India', '6 yrs', 'MV Southern Cross', 'All Valid', 'Apr 16', '94%', 'Assign'],
  ['Hiroshi Tanaka', '2nd Engineer', 'JP Japan', '10 yrs', 'MV Pacific Sun', 'All Valid', 'Apr 16', '97%', 'Assign'],
  ['Liu Yang', 'AB Seaman', 'CN China', '4 yrs', 'MV Dragon Star', '1 Expiring', 'Apr 25', '78%', 'Assign']
];

const allotmentRows = [
  ['Anand Sharma', 'MV Atlantic Pioneer', '$8,500', '$5,000', 'Priya Sharma (Wife)', 'HDFC **** 4521', 'Apr 15', 'Sent'],
  ['Ivan Petrenko', 'MV Atlantic Pioneer', '$5,200', '$3,500', 'Olena Petrenko (Wife)', 'PrivatBank **** 8812', 'Apr 15', 'Sent'],
  ['Zhang Wei', 'MV Atlantic Pioneer', '$6,800', '$4,200', 'Zhang Min (Wife)', 'ICBC **** 3301', 'Apr 15', 'Pending'],
  ['Carlos Mendoza', 'MV Atlantic Pioneer', '$3,400', '$2,000', 'Rosa Mendoza (Mother)', 'BDO **** 7712', 'Apr 15', 'Sent']
];

const openPositionsRows = [
  ['POS-2026-041', '2nd Engineer', 'MV Atlantic Pioneer', 'ASAP', 'STCW III/1', 'Bulk Carrier', 'Any', '4 matches', 'Urgent', 'AI Match'],
  ['POS-2026-038', 'Chief Engineer', 'MV Pacific Voyager', 'Apr 18, 2026', 'STCW III/2', 'Tanker VLCC', 'Any', '2 matches', 'High', 'AI Match'],
  ['POS-2026-035', 'AB Seaman', 'MV Atlantic Pioneer', 'May 15, 2026', 'STCW II/5', 'Bulk Carrier', 'PHL preferred', '8 matches', 'Normal', 'AI Match']
];

const statusClass = (status) => {
  if (status === 'active') return 'bg-emerald-500/20 text-emerald-200';
  if (status === 'expiring') return 'bg-amber-500/20 text-amber-200';
  return 'bg-rose-500/20 text-rose-200';
};

const positionPriorityClass = (priority) => {
  if (priority === 'Urgent') return 'bg-rose-500/20 text-rose-200';
  if (priority === 'High') return 'bg-amber-500/20 text-amber-200';
  return 'bg-sky-500/20 text-sky-200';
};

const CrewingDashboard = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [activeTab, setActiveTab] = useState('Contracts');
  const [isNewContractModalOpen, setIsNewContractModalOpen] = useState(false);
  const [isAddToPoolModalOpen, setIsAddToPoolModalOpen] = useState(false);
  const [isRecordSignOnModalOpen, setIsRecordSignOnModalOpen] = useState(false);
  const [isRecordSignOffModalOpen, setIsRecordSignOffModalOpen] = useState(false);
  const [isAddPositionModalOpen, setIsAddPositionModalOpen] = useState(false);
  const [contractForm, setContractForm] = useState({
    crewSource: 'From Manning Pool',
    crewMember: 'dela Cruz, Juan - C/O (Available)',
    vessel: 'MV Pacific Star',
    contractType: 'Standard SEA',
    contractStartDate: '',
    durationMonths: '8',
    signOnPort: '',
    basicWage: '2200',
    leavePayRate: '',
    overtimeRate: '',
    cbaAgreement: 'Company CBA 2024',
    allotmentPercent: '',
    allotmentBankAccount: '',
    generateSeaPdf: true,
    autoAddVisualPlanner: true,
    setupAllotmentSchedule: true
  });

  const handleContractFormChange = (field, value) => {
    setContractForm((prev) => ({ ...prev, [field]: value }));
  };

  const renderContractsView = () => (
    <>
      <div className="mb-3 flex items-center justify-end">
        <button
          onClick={() => setIsNewContractModalOpen(true)}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold inline-flex items-center gap-1 hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> New Contract
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 mb-3">
        {summaryCards.map((card) => (
          <div key={card.label} className="rounded-xl border border-[#1b3557] bg-[#0a213b] px-4 py-3">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">{card.label}</p>
            <p className={`text-4xl font-extrabold ${card.valueClass}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          className="xl:col-span-9 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
          placeholder="Search contracts..."
        />
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Vessels</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Status</option>
          <option>Active</option>
          <option>Expiring</option>
          <option>Expired</option>
          <option>Draft</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Types</option>
          <option>Fixed Term</option>
          <option>CBA Standard</option>
          <option>Relief</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Contract #', 'Crew Member', 'Rank', 'Vessel', 'Type', 'Start', 'End', 'Days Left', 'Wage/Mo', 'CBA', 'Status', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {contracts.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                {row.slice(0, 7).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2 text-rose-300">{row[7]}</td>
                <td className="px-3 py-2 text-slate-200">{row[8]}</td>
                <td className="px-3 py-2 text-slate-200">{row[9]}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusClass(row[10])}`}>
                    {row[10]}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <button className="rounded-md border border-[#2a4b72] bg-[#133458] px-2 py-1 text-[11px] text-slate-200 hover:bg-[#1b436e] inline-flex items-center gap-1">
                    {row[10] === 'expired' && <AlertTriangle className="h-3 w-3" />}
                    {row[11]}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderSignOnOffView = () => (
    <>
      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          className="xl:col-span-6 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
          placeholder="Search sign-on/off records..."
        />
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Events</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Vessels</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>Apr 2026</option>
        </select>
        <button
          onClick={() => setIsRecordSignOnModalOpen(true)}
          className="xl:col-span-1 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          Record Sign-On
        </button>
        <button
          onClick={() => setIsRecordSignOffModalOpen(true)}
          className="xl:col-span-1 rounded-lg bg-amber-600/90 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-500"
        >
          Record Sign-Off
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Date', 'Event', 'Crew Member', 'Rank', 'Vessel', 'Port', 'Flight/Transport', 'Visa Valid', 'Recorded By'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {signOnOffRows.map((row, idx) => (
              <tr key={`${row[0]}-${row[2]}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{row[0]}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[1] === 'sign-on' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'
                  }`}>
                    {row[1] === 'sign-on' ? 'Sign On' : 'Sign Off'}
                  </span>
                </td>
                {row.slice(2, 7).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    {row[7]}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-200">{row[8]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderManningPoolView = () => (
    <>
      <div className="mb-3 flex items-center justify-end">
        <button
          onClick={() => setIsAddToPoolModalOpen(true)}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          + Add to Pool
        </button>
      </div>

      <div className="mb-3 rounded-xl border border-[#1b3557] bg-[#0a213b] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
          Crew Data Flow - How crew moves through CrewDex
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
          {[
            ['Manning Pool', 'Add seafarers here first'],
            ['SEA Contract', 'Assign & create contract'],
            ['Sign-On', 'Record embarkation'],
            ['Vessel Crew List', 'Auto-updated on sign-on'],
            ['Visual Planner', 'Gantt rotation chart'],
            ['Rest Hours', 'MLC 2006 tracking starts']
          ].map(([step, subtitle], index) => (
            <React.Fragment key={step}>
              <div className="min-w-[120px] rounded-lg border border-[#1d3d62] bg-[#102b49] px-3 py-2 text-slate-200">
                <p className="font-semibold">{step}</p>
                <p className="text-[10px] text-slate-400">{subtitle}</p>
              </div>
              {index < 5 && <span className="text-slate-500">-&gt;</span>}
            </React.Fragment>
          ))}
        </div>
        <p className="text-xs text-slate-400">
          Quick start: Click <span className="text-cyan-300 font-semibold">+ Add to Pool</span> below to add a new seafarer - then click <span className="text-cyan-300 font-semibold">Assign</span> to assign them to a vessel and auto-create their contract.
        </p>
      </div>

      <div className="mb-3 grid grid-cols-1 xl:grid-cols-12 gap-2">
        <input
          className="xl:col-span-9 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
          placeholder="Search available crew..."
        />
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Ranks</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Nationalities</option>
        </select>
        <select className="xl:col-span-1 rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-200">
          <option>All Availability</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Name', 'Rank', 'Nationality', 'Experience', 'Last Vessel', 'Certificate Status', 'Availability', 'AI Score', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {manningPoolRows.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 font-semibold text-slate-100">{row[0]}</td>
                <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[5] === 'All Valid' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row[5]}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[6] === 'Apr 25' ? 'bg-amber-500/20 text-amber-200' : 'bg-emerald-500/20 text-emerald-200'
                  }`}>
                    {row[6]}
                  </span>
                </td>
                <td className="px-3 py-2 font-semibold text-cyan-300">{row[7]}</td>
                <td className="px-3 py-2">
                  <button className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                    row[0] === 'Liu Yang'
                      ? 'bg-[#12345c] text-slate-300'
                      : 'bg-cyan-600 text-white hover:bg-cyan-500'
                  }`}>
                    {row[8]}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderAllotmentsView = () => (
    <>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-100">Monthly Allotments - Apr 2026</h3>
        <div className="flex gap-2">
          <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs text-slate-200 hover:bg-[#12345c]">
            Export
          </button>
          <button className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500">
            Process All
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Crew Member', 'Vessel', 'Base Wage', 'Allotment Amount', 'Beneficiary', 'Bank / Account', 'Due Date', 'Status'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allotmentRows.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                {row.slice(0, 7).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[7] === 'Sent' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row[7]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  const renderOpenPositionsView = () => (
    <>
      <div className="mb-3">
        <button
          onClick={() => setIsAddPositionModalOpen(true)}
          className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          + Add Open Position
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              {['Position #', 'Rank Required', 'Vessel', 'Required By', 'STCW Req.', 'Vessel Type', 'Nationality Pref.', 'AI Matches', 'Status', 'Actions'].map((head) => (
                <th key={head} className="px-3 py-2 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {openPositionsRows.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-200">{row[0]}</td>
                <td className="px-3 py-2 font-semibold text-slate-100">{row[1]}</td>
                <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                <td className={`px-3 py-2 ${row[3] === 'ASAP' ? 'text-rose-300 font-semibold' : 'text-slate-200'}`}>{row[3]}</td>
                <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                <td className="px-3 py-2 text-slate-200">{row[5]}</td>
                <td className="px-3 py-2 text-slate-200">{row[6]}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-cyan-500/20 px-2 py-0.5 text-[11px] font-semibold text-cyan-200">
                    {row[7]}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${positionPriorityClass(row[8])}`}>
                    {row[8]}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <button className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                    row[0] === 'POS-2026-035'
                      ? 'bg-[#12345c] text-slate-300'
                      : 'bg-cyan-600 text-white hover:bg-cyan-500'
                  }`}>
                    {row[9]}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  return (
    <PageLayout
      sidebarComponent={Sidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      className="bg-[#071a2f]"
    >
      <div className="min-h-screen bg-[#071a2f] text-slate-100 p-4 md:p-6">
      <div className="mx-auto max-w-[1500px] space-y-4">
        <section className="rounded-xl border border-[#1b3557] bg-[#0c2644] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold">Crewing</h1>
              <p className="text-xs text-slate-400">
                Contracts - Sign-On/Off management - Manning pool
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  className="w-72 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                  placeholder="Global search - crew, vessel, cert..."
                />
              </div>
              <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs inline-flex items-center gap-1">
                <Bell className="h-3.5 w-3.5" /> Alerts
              </button>
              <button className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold inline-flex items-center gap-1 hover:bg-cyan-500">
                <Plus className="h-3.5 w-3.5" /> Quick Add
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#1b3557] bg-[#0c2644] p-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex gap-1 overflow-x-auto w-full">
              {['Contracts', 'Sign-On / Off', 'Manning Pool', 'Allotments', 'Open Positions'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold ${
                    activeTab === tab ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-[#143255]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'Contracts' && renderContractsView()}
          {activeTab === 'Sign-On / Off' && renderSignOnOffView()}
          {activeTab === 'Manning Pool' && renderManningPoolView()}
          {activeTab === 'Allotments' && renderAllotmentsView()}
          {activeTab === 'Open Positions' && renderOpenPositionsView()}
        </section>
      </div>

      {isNewContractModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-5xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100">New SEA Contract</h3>
              <button
                onClick={() => setIsNewContractModalOpen(false)}
                className="rounded-md px-2 py-1 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                x
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                Crew Source
                <select
                  value={contractForm.crewSource}
                  onChange={(e) => handleContractFormChange('crewSource', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>From Manning Pool</option>
                  <option>New Joiner (walk-in)</option>
                </select>
              </label>
              <div />

              <label className="text-sm font-semibold text-slate-200">
                Crew Member *
                <select
                  value={contractForm.crewMember}
                  onChange={(e) => handleContractFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>dela Cruz, Juan - C/O (Available)</option>
                  <option>Anand Sharma - Master (Available)</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Vessel *
                <select
                  value={contractForm.vessel}
                  onChange={(e) => handleContractFormChange('vessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>MV Pacific Star</option>
                  <option>MV Atlantic Pioneer</option>
                </select>
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Contract Type
                <select
                  value={contractForm.contractType}
                  onChange={(e) => handleContractFormChange('contractType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                >
                  <option>Standard SEA</option>
                  <option>Short Term SEA</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Contract Start Date *
                <input
                  type="date"
                  value={contractForm.contractStartDate}
                  onChange={(e) => handleContractFormChange('contractStartDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Duration (months) *
                <input
                  value={contractForm.durationMonths}
                  onChange={(e) => handleContractFormChange('durationMonths', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Sign-On Port
                <input
                  value={contractForm.signOnPort}
                  onChange={(e) => handleContractFormChange('signOnPort', e.target.value)}
                  placeholder="Port of embarkation"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Basic Wage (USD/month) *
                <input
                  value={contractForm.basicWage}
                  onChange={(e) => handleContractFormChange('basicWage', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Leave Pay Rate
                <input
                  value={contractForm.leavePayRate}
                  onChange={(e) => handleContractFormChange('leavePayRate', e.target.value)}
                  placeholder="e.g. 50% of basic"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Overtime Rate (USD/hr)
                <input
                  value={contractForm.overtimeRate}
                  onChange={(e) => handleContractFormChange('overtimeRate', e.target.value)}
                  placeholder="e.g. 4.50"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                CBA / ITF Agreement
                <input
                  value={contractForm.cbaAgreement}
                  onChange={(e) => handleContractFormChange('cbaAgreement', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                Allotment % (to family)
                <input
                  value={contractForm.allotmentPercent}
                  onChange={(e) => handleContractFormChange('allotmentPercent', e.target.value)}
                  placeholder="e.g. 80"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                Allotment Bank Account
                <input
                  value={contractForm.allotmentBankAccount}
                  onChange={(e) => handleContractFormChange('allotmentBankAccount', e.target.value)}
                  placeholder="Bank account or remittance ref."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none"
                />
              </label>
            </div>

            <div className="mt-4 space-y-2 text-sm font-semibold text-slate-200">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.generateSeaPdf}
                  onChange={(e) => handleContractFormChange('generateSeaPdf', e.target.checked)}
                  className="h-4 w-4"
                />
                Generate SEA PDF for e-signature
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.autoAddVisualPlanner}
                  onChange={(e) => handleContractFormChange('autoAddVisualPlanner', e.target.checked)}
                  className="h-4 w-4"
                />
                Auto-add to Visual Planner on Sign-On
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={contractForm.setupAllotmentSchedule}
                  onChange={(e) => handleContractFormChange('setupAllotmentSchedule', e.target.checked)}
                  className="h-4 w-4"
                />
                Set up monthly allotment schedule
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsNewContractModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-[#12345c]">
                Preview
              </button>
              <button
                onClick={() => setIsNewContractModalOpen(false)}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Create Contract
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddToPoolModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-4xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Add to Manning Pool</h3>
              <button onClick={() => setIsAddToPoolModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="First Name" />
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Last Name" />
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Rank</option><option>Master</option><option>Chief Officer</option><option>2nd Engineer</option></select>
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Nationality</option><option>Indian</option><option>Filipino</option><option>Ukrainian</option></select>
              <input type="date" className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Years Experience" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setIsAddToPoolModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button onClick={() => setIsAddToPoolModalOpen(false)} className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500">Add to Pool</button>
            </div>
          </div>
        </div>
      )}

      {isRecordSignOnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Record Sign-On</h3>
              <button onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Crew Member</option><option>Pedro Santos</option></select>
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Vessel</option><option>MV Atlantic Pioneer</option></select>
              <input type="date" className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Sign-On Port" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button onClick={() => setIsRecordSignOnModalOpen(false)} className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500">Confirm Sign-On</button>
            </div>
          </div>
        </div>
      )}

      {isRecordSignOffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Record Sign-Off</h3>
              <button onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Crew Member</option><option>Rajesh Kumar</option></select>
              <input type="date" className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <input className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" placeholder="Sign-Off Port" />
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Contract Completed</option><option>Medical</option></select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button onClick={() => setIsRecordSignOffModalOpen(false)} className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500">Confirm Sign-Off</button>
            </div>
          </div>
        </div>
      )}

      {isAddPositionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-4xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-2xl font-bold text-slate-100">Add Open Position</h3>
              <button onClick={() => setIsAddPositionModalOpen(false)} className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Vessel</option><option>MV Atlantic Pioneer</option></select>
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Rank Required</option><option>2nd Engineer</option><option>Chief Engineer</option></select>
              <input type="date" className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none" />
              <select className="rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 outline-none"><option>Priority</option><option>Urgent</option><option>High</option><option>Normal</option></select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setIsAddPositionModalOpen(false)} className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]">Cancel</button>
              <button onClick={() => setIsAddPositionModalOpen(false)} className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500">Create Position</button>
            </div>
          </div>
        </div>
      )}
    </div>
    </PageLayout>
  );
};

export default CrewingDashboard;
