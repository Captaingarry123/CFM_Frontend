import React, { useState } from 'react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Download,
  Edit3,
  Eye,
  FileBadge2,
  Filter,
  Plus,
  Printer,
  ScanSearch,
  ShieldCheck,
  X,
  XCircle
} from 'lucide-react';

const statCards = [
  { label: 'AI Fit Score', value: '98', tone: 'text-emerald-400' },
  { label: 'Welfare Score', value: '72', tone: 'text-amber-300' },
  { label: 'Compliance', value: '94%', tone: 'text-teal-300' }
];

const tabs = [
  'Personal Info',
  'Certificates',
  'Sea Service',
  'Training',
  'Medical',
  'Payroll',
  'Welfare AI',
  'Next of Kin',
  'Documents',
  'Travel History'
];

const detailFields = [
  ['First Name', 'Anand Kumar'],
  ['Last Name', 'Sharma'],
  ['Date of Birth', '12 - 03 - 1978'],
  ['Place of Birth', 'Mumbai, India'],
  ['Nationality', 'Indian'],
  ['Religion', 'Hindu'],
  ['Marital Status', 'Married'],
  ['Blood Group', 'B+'],
  ['Home Address', 'Bandra, Mumbai 400050'],
  ['Mobile Phone', '+91 98765 43210'],
  ['Personal Email', 'anand.sharma@mail.com'],
  ['Joining Airport', 'Mumbai (BOM)']
];

const documents = [
  ['Passport (Indian)', 'Z1234567', 'Nov 2030', 'valid'],
  ['CDC (Continuous Discharge Book)', 'IND-2023-001429', 'Lifetime', 'valid'],
  ['PAN Card (India)', 'ABCDE1234F', 'N/A', 'valid'],
  ['US B1/B2 Visa', 'US-VISA-24892', 'Oct 2028', 'valid'],
  ['Schengen Visa (EU)', 'SCH-EU-7821', 'Apr 2026', 'expired']
];

const certificates = [
  {
    name: 'COC - Master STCW II/2 Unlimited',
    issuedBy: 'DG Shipping India',
    number: 'IND-COC-2023-8812',
    expiry: 'Dec 15, 2028',
    status: 'valid'
  },
  {
    name: 'GMDSS - General Operators Certificate (GOC)',
    issuedBy: 'WPC India',
    number: 'GOC-WPC-2024-4421',
    expiry: 'Mar 20, 2027',
    status: 'valid'
  },
  {
    name: 'BST - Basic Safety Training (PSCRB, FPFF, EFA, PSE)',
    issuedBy: 'Samudra Institute Mumbai',
    number: 'BST-IND-2021-9812',
    expiry: 'Aug 5, 2026 (118 days)',
    status: 'expiring'
  },
  {
    name: 'ECDIS Type-Specific - Furuno FEA-2807 + JRC JAN-901M',
    issuedBy: 'Furuno Training Centre',
    number: 'ECDIS-IND-2024-1032',
    expiry: 'Jan 12, 2027',
    status: 'valid'
  },
  {
    name: 'Medical Fitness Certificate (ENG1 equivalent)',
    issuedBy: 'Approved Medical Examiner, Mumbai',
    number: 'MED-ENG1-2025-1197',
    expiry: 'Jan 8, 2027',
    status: 'valid'
  },
  {
    name: 'BRM - Bridge Resource Management (Refresher)',
    issuedBy: 'Due for renewal',
    number: 'BRM-REF-2019-2210',
    expiry: 'Apr 30, 2026 (20 days)',
    status: 'due-soon'
  }
];

const seaServiceRows = [
  ['MV Atlantic Pioneer', 'Bulk', 'Master', 'Oct 2025', 'Apr 2026 (Current)', '6 mo', '43,671', 'Panama'],
  ['MV Eastern Wind', 'Bulk', 'Master', 'Mar 2024', 'Sep 2024', '6 mo', '38,200', 'Marshall Is.'],
  ['MV Southern Cross', 'Container', 'Chief Officer', 'Jun 2023', 'Dec 2023', '6 mo', '52,400', 'Bahamas'],
  ['MV Himalaya Star', 'Bulk', 'Master', 'Jan 2022', 'Jul 2022', '6 mo', '40,100', 'India']
];

const trainingRows = [
  ['Advanced Fire Fighting', 'SCI Mumbai', 'Jan 2024', 'Jan 2029', 'AFF-SCI-2024-1234', 'valid'],
  ['Medical Care Onboard', 'SCI Mumbai', 'Feb 2024', 'Feb 2029', 'MCO-SCI-2024-4421', 'valid'],
  ['Leadership & Managerial Skills', 'Anglo-Eastern Academy', 'Sep 2023', 'Sep 2028', 'LMS-AE-2023-8821', 'valid'],
  ['BRM - Bridge Resource Management', 'Samundra Institute', 'Apr 2021', 'Apr 2026', 'BRM-SAM-2021-3310', 'expiring'],
  ['ECDIS Type-Specific (Furuno)', 'Furuno Training Centre', 'Jun 2022', 'Jun 2027', 'ECDIS-FUR-2022-7712', 'valid']
];

const medicalRows = [
  ['Mar 28, 2026', 'Chest pain, fatigue', 'Hypertension (Grade 1)', 'Antihypertensives + rest', 'Fit', "CIRM + Ship's Officer"],
  ['Jan 12, 2026', 'Back pain', 'Musculoskeletal', 'Analgesics, physiotherapy', 'Fit', 'Dr. K. Patel, Mumbai']
];

const payrollRows = [
  ['Apr 2026', '$8,500', '$1,200', '$500', '$5,000', '$9,880', 'Paid'],
  ['Mar 2026', '$8,500', '$980', '—', '$5,000', '$9,280', 'Paid'],
  ['Feb 2026', '$8,500', '$1,100', '—', '$5,000', '$9,400', 'Paid']
];

const crewDocuments = [
  ['COC Master II/2', 'Certificate', 'Jan 15, 2024', 'AI Verified', 'Valid'],
  ['Passport Z1234567', 'Identity', 'Mar 2, 2024', 'AI Verified', 'Valid'],
  ['Medical ENG1', 'Medical', 'Jan 8, 2026', 'AI Verified', 'Valid']
];

const travelRows = [
  ['Oct 10, 2025', 'Mumbai, India', 'Jebel Ali, UAE', 'Sign-On', 'UAE Transit', 'EK 508', '$680', 'Company', 'Completed'],
  ['Apr 2, 2025', 'Singapore', 'Mumbai, India', 'Sign-Off', '—', 'SQ 424', '$520', 'Company', 'Completed'],
  ['Sep 28, 2024', 'Mumbai, India', 'Rotterdam, NL', 'Sign-On', 'Schengen C', 'KL 872', '$890', 'Company', 'Completed'],
  ['Mar 15, 2024', 'Houston, USA', 'Mumbai, India', 'Sign-Off', 'B1 Visa', 'UA 48', '$1,100', 'Company', 'Completed']
];

const activeVisas = [
  ['B1/B2 Visitor', 'US USA', 'US-VISA-24892', 'Oct 2023', 'Oct 2028', 'Multiple', 'Valid'],
  ['Schengen C', 'EU EU', 'SCH-EU-7821', 'Oct 2024', 'Apr 2026', 'Multiple', 'Expired'],
  ['Transit Visa', 'AE UAE', 'UAE-TR-88410', 'Sep 2025', 'Sep 2027', 'Multiple', 'Valid'],
  ["Seaman's Visa", 'JP Japan', 'JP-SEA-4412', 'Jun 2024', 'Jun 2026', 'Multiple', 'Expiring']
];

const ClientCrewProfile = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { Sidebar = ClientSidebar } = usePortal();
  const [activeTab, setActiveTab] = useState('Personal Info');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddCertificateModalOpen, setIsAddCertificateModalOpen] = useState(false);
  const [isAddTrainingModalOpen, setIsAddTrainingModalOpen] = useState(false);
  const [isAddMedicalEntryModalOpen, setIsAddMedicalEntryModalOpen] = useState(false);
  const [isEditNextOfKinModalOpen, setIsEditNextOfKinModalOpen] = useState(false);
  const [isUploadDocumentModalOpen, setIsUploadDocumentModalOpen] = useState(false);
  const [isAddTravelModalOpen, setIsAddTravelModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: 'Anand Sharma',
    nationality: 'Indian',
    passportNo: 'T4821990',
    rank: 'Master',
    dateOfBirth: '1980-03-15',
    seamanBookNo: 'INS-2019-084421',
    phone: '+91 98765 43210',
    bloodGroup: 'O+',
    homeAddress: 'Mumbai, Maharashtra, India',
    email: 'anand.sharma@email.com',
    imoNumber: 'IMO 1234567'
  });
  const [certificateForm, setCertificateForm] = useState({
    certificateFor: 'Crew Member',
    crewMemberOrVessel: '',
    issuingAuthority: '',
    certificateType: 'Certificate of Competency (CoC)',
    certificateNumber: '',
    countryOfIssue: 'India',
    issueDate: '',
    stcwRegulation: 'N/A',
    expiryDate: '',
    autoAlert: true,
    aiVerify: false
  });
  const [trainingForm, setTrainingForm] = useState({
    crewMember: '',
    courseName: '',
    startDate: '',
    trainingType: 'STCW Mandatory',
    providerInstitute: '',
    endDate: '',
    certificateNumber: '',
    result: 'Pass',
    certificateExpiry: ''
  });
  const [medicalForm, setMedicalForm] = useState({
    vessel: 'MV Atlantic Pioneer',
    dateTime: '',
    complaint: '',
    crewMember: '',
    category: 'Injury',
    diagnosis: '',
    treatmentGiven: '',
    medicationsAdministered: '',
    daysOffDuty: '0',
    treatedBy: 'Master',
    followUpDate: '',
    attachReport: '',
    evacuationRequired: 'No',
    fitnessForDuty: 'Fit - Full Duties',
    notifyDpa: false,
    arrangeTelemedicine: false
  });
  const [nextOfKinForm, setNextOfKinForm] = useState({
    fullName: 'Priya Sharma',
    phone: '+91 98765 11111',
    address: 'Mumbai, Maharashtra, India',
    relationship: 'Wife',
    email: 'priya.sharma@email.com',
    emergencyPriority: 'Primary',
    allotmentBeneficiary: 'Yes'
  });
  const [uploadDocumentForm, setUploadDocumentForm] = useState({
    linkCrewMember: 'Auto-detect from scan',
    documentType: 'Auto-detect'
  });
  const [travelForm, setTravelForm] = useState({
    crewMember: 'Anand Sharma',
    origin: '',
    travelDate: '',
    travelType: 'Join Vessel',
    destination: '',
    arrivalDate: '',
    flightTransport: '',
    visaRequired: 'No',
    bookingRef: '',
    estimatedCost: ''
  });

  const handleEditFormChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleCertificateFormChange = (field, value) => {
    setCertificateForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleTrainingFormChange = (field, value) => {
    setTrainingForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleMedicalFormChange = (field, value) => {
    setMedicalForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleNextOfKinFormChange = (field, value) => {
    setNextOfKinForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleUploadDocumentFormChange = (field, value) => {
    setUploadDocumentForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleTravelFormChange = (field, value) => {
    setTravelForm((prev) => ({ ...prev, [field]: value }));
  };

  const renderCertificatesView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setIsAddCertificateModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Certificate
        </button>
        <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-200 hover:bg-[#12345c]">
          <ScanSearch className="h-3.5 w-3.5" /> AI Scan
        </button>
        <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs text-slate-200 hover:bg-[#12345c]">
          <Filter className="h-3.5 w-3.5" /> All Status
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#1a385f] bg-[#0a213b]">
        {certificates.map((item) => {
          const isValid = item.status === 'valid';
          const isExpiring = item.status === 'expiring';
          const isDueSoon = item.status === 'due-soon';
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 border-b border-[#153357] px-4 py-3 last:border-b-0"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {isValid && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  {isExpiring && <AlertTriangle className="h-4 w-4 text-amber-300" />}
                  {isDueSoon && <CalendarDays className="h-4 w-4 text-yellow-300" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                  <p className="text-xs text-slate-400">
                    Issued: {item.issuedBy} - No: {item.number}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Expiry: {item.expiry}</p>
                {isValid && (
                  <span className="mt-1 inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    Valid
                  </span>
                )}
                {isExpiring && (
                  <span className="mt-1 inline-flex rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                    Expiring
                  </span>
                )}
                {isDueSoon && (
                  <span className="mt-1 inline-flex rounded-full bg-yellow-500/20 px-2 py-0.5 text-[11px] font-semibold text-yellow-200">
                    Due Soon
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderSeaServiceView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Sea Service Record</h2>
        <button className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500">
          <Plus className="h-3.5 w-3.5" /> Add Service
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">VESSEL</th>
              <th className="px-3 py-2 text-left font-semibold">TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">RANK</th>
              <th className="px-3 py-2 text-left font-semibold">FROM</th>
              <th className="px-3 py-2 text-left font-semibold">TO</th>
              <th className="px-3 py-2 text-left font-semibold">DURATION</th>
              <th className="px-3 py-2 text-left font-semibold">GROSS TONS</th>
              <th className="px-3 py-2 text-left font-semibold">FLAG</th>
            </tr>
          </thead>
          <tbody>
            {seaServiceRows.map((row, idx) => (
              <tr key={row[0]} className={idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'}>
                <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                <td className="px-3 py-2 text-slate-200">{row[5]}</td>
                <td className="px-3 py-2 text-slate-200">{row[6]}</td>
                <td className="px-3 py-2 text-slate-200">{row[7]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#22456f] bg-[#112f50] px-3 py-2">
          <p className="text-3xl font-extrabold text-slate-100">22 yrs 4 mo</p>
          <p className="text-[11px] text-slate-400">Total Sea Service</p>
        </div>
        <div className="rounded-xl border border-[#1c5d66] bg-[#0f3342] px-3 py-2">
          <p className="text-3xl font-extrabold text-emerald-300">8 yrs 2 mo</p>
          <p className="text-[11px] text-slate-400">As Master</p>
        </div>
        <div className="rounded-xl border border-[#225066] bg-[#0f3142] px-3 py-2">
          <p className="text-3xl font-extrabold text-cyan-300">47</p>
          <p className="text-[11px] text-slate-400">Countries Visited</p>
        </div>
        <div className="rounded-xl border border-[#5f4c1f] bg-[#3a3015] px-3 py-2">
          <p className="text-3xl font-extrabold text-amber-300">14</p>
          <p className="text-[11px] text-slate-400">PSC Inspections (0 detention)</p>
        </div>
      </div>
    </section>
  );

  const renderTrainingView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Training Records</h2>
        <button
          onClick={() => setIsAddTrainingModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Training
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">COURSE</th>
              <th className="px-3 py-2 text-left font-semibold">TRAINING CENTRE</th>
              <th className="px-3 py-2 text-left font-semibold">COMPLETED</th>
              <th className="px-3 py-2 text-left font-semibold">VALID UNTIL</th>
              <th className="px-3 py-2 text-left font-semibold">CERTIFICATE NO.</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {trainingRows.map((row, idx) => (
              <tr key={row[4]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                <td className="px-3 py-2">
                  {row[5] === 'valid' ? (
                    <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                      Valid
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                      Expiring 20d
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderMedicalView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Medical History</h2>
        <button
          onClick={() => setIsAddMedicalEntryModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Entry
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">DATE</th>
              <th className="px-3 py-2 text-left font-semibold">COMPLAINT</th>
              <th className="px-3 py-2 text-left font-semibold">DIAGNOSIS</th>
              <th className="px-3 py-2 text-left font-semibold">TREATMENT</th>
              <th className="px-3 py-2 text-left font-semibold">FIT FOR DUTY</th>
              <th className="px-3 py-2 text-left font-semibold">PHYSICIAN</th>
            </tr>
          </thead>
          <tbody>
            {medicalRows.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    {row[4]}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-200">{row[5]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Blood Group</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">B+</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Known Allergies</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Penicillin</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Chronic Conditions</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Hypertension (controlled)</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Regular Medications</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Amlodipine 5mg</div>
        </div>
      </div>
    </section>
  );

  const renderPayrollView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <h2 className="mb-3 text-sm md:text-base font-semibold text-slate-100">Payroll Summary</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-3 rounded-lg border border-[#1a385f] bg-[#0a213b] p-3">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Base Wage</span>
              <span className="font-semibold text-slate-100">$8,500 / month</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">CBA Standard</span>
              <span className="text-slate-200">ITF CBA 2024-25</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Monthly Overtime (Avg)</span>
              <span className="text-slate-200">$1,200</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Bank Account</span>
              <span className="text-slate-200">HDFC **** 4521</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Allotment</span>
              <span className="text-slate-200">$5,000 (to family)</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">P&I Contribution</span>
              <span className="text-slate-200">$380 / month</span>
            </div>
          </div>

          <div className="mt-5 rounded-md border border-[#1f4f3b] bg-[#0f3342] px-3 py-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Total Voyage Earnings</p>
            <p className="text-3xl font-extrabold text-emerald-300">$58,400</p>
          </div>
        </div>

        <div className="lg:col-span-9 overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
          <table className="min-w-full text-xs">
            <thead className="bg-[#102f52] text-slate-300">
              <tr>
                <th className="px-3 py-2 text-left font-semibold">MONTH</th>
                <th className="px-3 py-2 text-left font-semibold">BASE</th>
                <th className="px-3 py-2 text-left font-semibold">OT</th>
                <th className="px-3 py-2 text-left font-semibold">BONUS</th>
                <th className="px-3 py-2 text-left font-semibold">ALLOTMENT SENT</th>
                <th className="px-3 py-2 text-left font-semibold">NET PAY</th>
                <th className="px-3 py-2 text-left font-semibold">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {payrollRows.map((row, idx) => (
                <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                  <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[3]}</td>
                  <td className="px-3 py-2 text-slate-200">{row[4]}</td>
                  <td className="px-3 py-2 text-slate-100 font-semibold">{row[5]}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                      {row[6]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );

  const renderNextOfKinView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Next of Kin Details</h2>
        <button
          onClick={() => setIsEditNextOfKinModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Edit3 className="h-3.5 w-3.5" /> Edit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Name</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Priya Sharma (Wife)</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Relationship</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Spouse</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Mobile</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">+91 98889 77665</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Email</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">priya.sharma@mail.com</div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">NOK Address</p>
          <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">Bandra, Mumbai 400050</div>
        </div>
      </div>

      <div className="mt-3 max-w-sm">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Contact 2</p>
        <div className="rounded-lg border border-[#22456f] bg-[#112f50] px-3 py-2 text-sm text-slate-100">
          Ravi Sharma (Brother) - +91 9876 123456
        </div>
      </div>
    </section>
  );

  const renderWelfareAiView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Welfare Score</p>
          <p className="mt-1 text-5xl font-extrabold text-amber-300">72</p>
          <div className="mt-3 h-2 rounded-full bg-[#17385e]">
            <div className="h-2 w-[72%] rounded-full bg-amber-400" />
          </div>
        </div>
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Fatigue Risk</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">Moderate</p>
        </div>
        <div className="rounded-xl border border-[#22456f] bg-[#0a213b] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Days Onboard</p>
          <p className="mt-1 text-5xl font-extrabold text-rose-300">182</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#1f446a] bg-[#0a213b] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">AI Analysis</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">
          Crew member approaching maximum contract length (182 days). Rest hours compliant but trending toward limits.
          Isolation signals from reduced communication frequency. Recommendation: schedule welfare call within 48 hours and
          prioritize relief planning.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-500">
            Log Welfare Call
          </button>
          <button className="rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs text-slate-200 hover:bg-[#12345c]">
            Plan Early Relief
          </button>
        </div>
      </div>
    </section>
  );

  const renderDocumentsView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex flex-col md:flex-row md:items-center gap-2">
        <div className="flex-1">
          <input
            placeholder="Search documents..."
            className="w-full rounded-lg border border-[#24466d] bg-[#112f50] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none focus:border-cyan-400"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsUploadDocumentModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold hover:bg-cyan-500"
          >
            <Plus className="h-3.5 w-3.5" /> Upload
          </button>
          <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-2 text-xs text-slate-200 hover:bg-[#12345c]">
            <ScanSearch className="h-3.5 w-3.5" /> AI Scan Doc
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">DOCUMENT</th>
              <th className="px-3 py-2 text-left font-semibold">TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">UPLOADED</th>
              <th className="px-3 py-2 text-left font-semibold">VERIFIED</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
              <th className="px-3 py-2 text-left font-semibold">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {crewDocuments.map((row, idx) => (
              <tr key={row[0]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                <td className="px-3 py-2 text-slate-100">{row[0]}</td>
                <td className="px-3 py-2 text-slate-200">{row[1]}</td>
                <td className="px-3 py-2 text-slate-200">{row[2]}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-cyan-500/20 px-2 py-0.5 text-[11px] font-semibold text-cyan-200">
                    {row[3]}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    {row[4]}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <button className="rounded-md border border-[#2a4b72] bg-[#133458] p-1.5 text-slate-200 hover:bg-[#1b436e]">
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button className="rounded-md border border-[#2a4b72] bg-[#133458] p-1.5 text-slate-200 hover:bg-[#1b436e]">
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderTravelHistoryView = () => (
    <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm md:text-base font-semibold text-slate-100">Travel History &amp; Visa Records</h2>
        <button
          onClick={() => setIsAddTravelModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500"
        >
          <Plus className="h-3.5 w-3.5" /> Add Entry
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">DATE</th>
              <th className="px-3 py-2 text-left font-semibold">FROM</th>
              <th className="px-3 py-2 text-left font-semibold">TO</th>
              <th className="px-3 py-2 text-left font-semibold">PURPOSE</th>
              <th className="px-3 py-2 text-left font-semibold">VISA TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">CARRIER / FLIGHT</th>
              <th className="px-3 py-2 text-left font-semibold">COST (USD)</th>
              <th className="px-3 py-2 text-left font-semibold">PAID BY</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {travelRows.map((row, idx) => (
              <tr key={`${row[0]}-${row[5]}`} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                {row.slice(0, 8).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2">
                  <span className="inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                    {row[8]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#225066] bg-[#0f3142] px-3 py-2">
          <p className="text-3xl font-extrabold text-cyan-300">47</p>
          <p className="text-[11px] text-slate-400">Countries Visited</p>
        </div>
        <div className="rounded-xl border border-[#1c5d66] bg-[#0f3342] px-3 py-2">
          <p className="text-3xl font-extrabold text-emerald-300">28</p>
          <p className="text-[11px] text-slate-400">Total Flights</p>
        </div>
        <div className="rounded-xl border border-[#5f4c1f] bg-[#3a3015] px-3 py-2">
          <p className="text-3xl font-extrabold text-amber-300">$18,400</p>
          <p className="text-[11px] text-slate-400">Total Travel Cost</p>
        </div>
      </div>

      <h3 className="mt-4 mb-2 text-sm font-semibold text-slate-100">Active Visas</h3>
      <div className="overflow-x-auto rounded-lg border border-[#1a385f] bg-[#0a213b]">
        <table className="min-w-full text-xs">
          <thead className="bg-[#102f52] text-slate-300">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">VISA TYPE</th>
              <th className="px-3 py-2 text-left font-semibold">COUNTRY</th>
              <th className="px-3 py-2 text-left font-semibold">VISA NO.</th>
              <th className="px-3 py-2 text-left font-semibold">ISSUE DATE</th>
              <th className="px-3 py-2 text-left font-semibold">EXPIRY DATE</th>
              <th className="px-3 py-2 text-left font-semibold">ENTRIES</th>
              <th className="px-3 py-2 text-left font-semibold">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {activeVisas.map((row, idx) => (
              <tr key={row[2]} className={`${idx % 2 === 1 ? 'bg-[#113153]' : 'bg-transparent'} border-b border-[#153357]`}>
                {row.slice(0, 6).map((col) => (
                  <td key={col} className="px-3 py-2 text-slate-200">{col}</td>
                ))}
                <td className="px-3 py-2">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    row[6] === 'Valid'
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : row[6] === 'Expired'
                        ? 'bg-rose-500/20 text-rose-200'
                        : 'bg-amber-500/20 text-amber-200'
                  }`}>
                    {row[6]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderPersonalInfoView = () => (
    <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <article className="xl:col-span-7 rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm md:text-base font-semibold">Personal Details</h2>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-700/90 px-2.5 py-1 text-xs font-semibold hover:bg-cyan-600"
          >
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {detailFields.map(([label, value]) => (
            <div key={label}>
              <p className="text-[11px] uppercase tracking-wide text-slate-400 mb-1">{label}</p>
              <div className="rounded-lg border border-[#22446c] bg-[#0b2240] px-3 py-2 text-sm text-slate-100">
                {value}
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="xl:col-span-5 space-y-4">
        <div className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm md:text-base font-semibold">Identification Documents</h2>
            <button className="inline-flex items-center gap-1 rounded-lg bg-cyan-700/90 px-2.5 py-1 text-xs font-semibold hover:bg-cyan-600">
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
          <div className="overflow-x-auto rounded-lg border border-[#24466d]">
            <table className="min-w-full text-xs">
              <thead className="bg-[#102f52] text-slate-300">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold">Document</th>
                  <th className="px-3 py-2 text-left font-semibold">Number</th>
                  <th className="px-3 py-2 text-left font-semibold">Expiry</th>
                  <th className="px-3 py-2 text-left font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {documents.map(([name, number, expiry, status]) => (
                  <tr key={name} className="border-t border-[#1d3d62]">
                    <td className="px-3 py-2 text-slate-200">{name}</td>
                    <td className="px-3 py-2 text-slate-300">{number}</td>
                    <td className="px-3 py-2 text-slate-300">{expiry}</td>
                    <td className="px-3 py-2">
                      {status === 'valid' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-200 px-2 py-0.5">
                          <CheckCircle2 className="h-3 w-3" /> Valid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 text-rose-200 px-2 py-0.5">
                          <XCircle className="h-3 w-3" /> Expired
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5">
          <h2 className="mb-3 text-sm md:text-base font-semibold">Current Assignment</h2>
          <div className="space-y-2 text-sm">
            <p className="flex justify-between text-slate-300"><span>Vessel</span> <span className="font-semibold text-slate-100">MV Atlantic Pioneer</span></p>
            <p className="flex justify-between text-slate-300"><span>Rank</span> <span className="font-semibold text-slate-100">Master</span></p>
            <p className="flex justify-between text-slate-300"><span>Sign-On Date</span> <span className="font-semibold text-slate-100">Oct 12, 2025</span></p>
            <p className="flex justify-between text-slate-300"><span>Contract Duration</span> <span className="font-semibold text-slate-100">6 months</span></p>
            <p className="flex justify-between text-slate-300"><span>Days Onboard</span> <span className="font-semibold text-amber-300">182 days</span></p>
            <p className="flex justify-between text-slate-300"><span>Sign-Off Due</span> <span className="font-semibold text-rose-300">Apr 12, 2026 (2 days)</span></p>
            <p className="flex justify-between text-slate-300"><span>Relief Crew</span> <span className="font-semibold text-emerald-300">Ranjit Nair - Confirmed</span></p>
            <p className="flex justify-between text-slate-300"><span>Wage Rate</span> <span className="font-semibold text-slate-100">$8,500 / month</span></p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
            <span className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2 py-1 text-cyan-200 inline-flex items-center justify-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" /> Active
            </span>
            <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-emerald-200 inline-flex items-center justify-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Compliant
            </span>
            <span className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-2 py-1 text-indigo-200 inline-flex items-center justify-center gap-1">
              <FileBadge2 className="h-3.5 w-3.5" /> Audited
            </span>
          </div>
        </div>
      </article>
    </section>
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
      <div className="mx-auto max-w-[1500px] space-y-4 text-slate-100">
        <section className="rounded-2xl border border-[#1b3557] bg-[#0c2644] p-4 md:p-5 shadow-[0_20px_45px_rgba(3,10,20,0.45)]">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex gap-4">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-2xl md:text-3xl font-extrabold text-white">
                AS
              </div>
              <div className="space-y-2">
                <div>
                  <h1 className="text-xl md:text-2xl font-bold">Anand Kumar Sharma</h1>
                  <p className="text-sm text-cyan-300 font-medium">
                    Master Mariner - STCW II/2 Unlimited - 22 yrs experience
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 px-2 py-1">Onboard</span>
                  <span className="rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 px-2 py-1">MV Atlantic Pioneer</span>
                  <span className="rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30 px-2 py-1">182 days onboard</span>
                  <span className="rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-2 py-1">AI Match: 98%</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  DOB: 12 Mar 1978 | Nationality: Indian | CDC: IND-2023-001429 | IMO No: IMO 5412789 | Passport: Z1234567 (exp Nov 2030)
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Contact: +91 98765 43210 | Email: anand.sharma@mail.com | Sign-On: Oct 12, 2025 | Contract End: <span className="text-rose-300 font-semibold">Apr 12, 2026</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row xl:flex-col gap-2 xl:min-w-[170px]">
              {statCards.map((card) => (
                <div key={card.label} className="rounded-xl border border-[#24466d] bg-[#0a213b] px-4 py-3">
                  <p className={`text-2xl font-bold ${card.tone}`}>{card.value}</p>
                  <p className="text-[11px] text-slate-400">{card.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 justify-end">
            <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs hover:bg-[#12345c]">
              <Printer className="h-3.5 w-3.5" /> Print
            </button>
            <button className="inline-flex items-center gap-1 rounded-lg border border-[#2d527d] bg-[#0b2745] px-3 py-1.5 text-xs hover:bg-[#12345c]">
              <ClipboardList className="h-3.5 w-3.5" /> Export PDF
            </button>
            <button className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold hover:bg-cyan-500">
              <Edit3 className="h-3.5 w-3.5" /> Edit Profile
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-[#1b3557] bg-[#0a213b] px-2 py-2">
          <div className="flex gap-1 overflow-x-auto scrollbar-thin">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold ${
                  activeTab === tab
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-[#143255]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {activeTab === 'Certificates' && renderCertificatesView()}
        {activeTab === 'Sea Service' && renderSeaServiceView()}
        {activeTab === 'Training' && renderTrainingView()}
        {activeTab === 'Medical' && renderMedicalView()}
        {activeTab === 'Payroll' && renderPayrollView()}
        {activeTab === 'Welfare AI' && renderWelfareAiView()}
        {activeTab === 'Next of Kin' && renderNextOfKinView()}
        {activeTab === 'Documents' && renderDocumentsView()}
        {activeTab === 'Travel History' && renderTravelHistoryView()}
        {activeTab !== 'Certificates' && activeTab !== 'Sea Service' && activeTab !== 'Training' && activeTab !== 'Medical' && activeTab !== 'Payroll' && activeTab !== 'Welfare AI' && activeTab !== 'Next of Kin' && activeTab !== 'Documents' && activeTab !== 'Travel History' && renderPersonalInfoView()}
      </div>

      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-3xl font-bold text-[#113252] inline-flex items-center gap-2">
                <Edit3 className="h-7 w-7 text-sky-600" />
                Edit Crew Profile
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-700">
                FULL NAME
                <input
                  value={editForm.fullName}
                  onChange={(e) => handleEditFormChange('fullName', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                NATIONALITY
                <input
                  value={editForm.nationality}
                  onChange={(e) => handleEditFormChange('nationality', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                PASSPORT NO.
                <input
                  value={editForm.passportNo}
                  onChange={(e) => handleEditFormChange('passportNo', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                RANK
                <select
                  value={editForm.rank}
                  onChange={(e) => handleEditFormChange('rank', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>Master</option>
                  <option>Chief Officer</option>
                  <option>Second Officer</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                DATE OF BIRTH
                <input
                  type="date"
                  value={editForm.dateOfBirth}
                  onChange={(e) => handleEditFormChange('dateOfBirth', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                SEAMAN BOOK NO.
                <input
                  value={editForm.seamanBookNo}
                  onChange={(e) => handleEditFormChange('seamanBookNo', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                PHONE
                <input
                  value={editForm.phone}
                  onChange={(e) => handleEditFormChange('phone', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                BLOOD GROUP
                <select
                  value={editForm.bloodGroup}
                  onChange={(e) => handleEditFormChange('bloodGroup', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>O+</option>
                  <option>A+</option>
                  <option>B+</option>
                  <option>AB+</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                HOME ADDRESS
                <textarea
                  value={editForm.homeAddress}
                  onChange={(e) => handleEditFormChange('homeAddress', e.target.value)}
                  rows={2}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                EMAIL
                <input
                  value={editForm.email}
                  onChange={(e) => handleEditFormChange('email', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                IMO NUMBER
                <input
                  value={editForm.imoNumber}
                  onChange={(e) => handleEditFormChange('imoNumber', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddCertificateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-3xl font-bold text-[#113252] inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-sky-600" />
                Add Certificate
              </h3>
              <button
                onClick={() => setIsAddCertificateModalOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-700">
                CERTIFICATE FOR *
                <select
                  value={certificateForm.certificateFor}
                  onChange={(e) => handleCertificateFormChange('certificateFor', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>Crew Member</option>
                  <option>Vessel</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                CREW MEMBER / VESSEL *
                <select
                  value={certificateForm.crewMemberOrVessel}
                  onChange={(e) => handleCertificateFormChange('crewMemberOrVessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option value="">Select...</option>
                  <option>Anand Kumar Sharma</option>
                  <option>MV Atlantic Pioneer</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                ISSUING AUTHORITY *
                <input
                  value={certificateForm.issuingAuthority}
                  onChange={(e) => handleCertificateFormChange('issuingAuthority', e.target.value)}
                  placeholder="e.g. DG Shipping India, MARINA"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
              </label>

              <label className="text-sm font-semibold text-slate-700">
                CERTIFICATE TYPE *
                <select
                  value={certificateForm.certificateType}
                  onChange={(e) => handleCertificateFormChange('certificateType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>Certificate of Competency (CoC)</option>
                  <option>GMDSS</option>
                  <option>BST</option>
                  <option>Medical Fitness</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                CERTIFICATE NUMBER *
                <input
                  value={certificateForm.certificateNumber}
                  onChange={(e) => handleCertificateFormChange('certificateNumber', e.target.value)}
                  placeholder="Document number"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                COUNTRY OF ISSUE
                <select
                  value={certificateForm.countryOfIssue}
                  onChange={(e) => handleCertificateFormChange('countryOfIssue', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>India</option>
                  <option>UAE</option>
                  <option>Singapore</option>
                </select>
              </label>

              <label className="text-sm font-semibold text-slate-700">
                ISSUE DATE *
                <input
                  type="date"
                  value={certificateForm.issueDate}
                  onChange={(e) => handleCertificateFormChange('issueDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                STCW REGULATION
                <select
                  value={certificateForm.stcwRegulation}
                  onChange={(e) => handleCertificateFormChange('stcwRegulation', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>N/A</option>
                  <option>II/2</option>
                  <option>II/1</option>
                </select>
              </label>
              <div className="flex flex-col justify-end gap-2 pb-1 text-sm font-semibold text-slate-700">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={certificateForm.autoAlert}
                    onChange={(e) => handleCertificateFormChange('autoAlert', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600"
                  />
                  AUTO-ALERT 90 DAYS BEFORE EXPIRY
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={certificateForm.aiVerify}
                    onChange={(e) => handleCertificateFormChange('aiVerify', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600"
                  />
                  AI-VERIFY DOCUMENT AUTHENTICITY
                </label>
              </div>

              <label className="text-sm font-semibold text-slate-700">
                EXPIRY DATE *
                <input
                  type="date"
                  value={certificateForm.expiryDate}
                  onChange={(e) => handleCertificateFormChange('expiryDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700 md:col-span-2">
                UPLOAD SCAN *
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-900 file:mr-3 file:rounded-md file:border-0 file:bg-slate-200 file:px-3 file:py-1.5 file:text-slate-700"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddCertificateModalOpen(false)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsAddCertificateModalOpen(false)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Save Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddTrainingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-cyan-400" />
                Add Training Record
              </h3>
              <button
                onClick={() => setIsAddTrainingModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                CREW MEMBER *
                <select
                  value={trainingForm.crewMember}
                  onChange={(e) => handleTrainingFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="">Select crew...</option>
                  <option>Anand Kumar Sharma</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                COURSE NAME *
                <input
                  value={trainingForm.courseName}
                  onChange={(e) => handleTrainingFormChange('courseName', e.target.value)}
                  placeholder="e.g. Advanced Fire Fighting"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                START DATE
                <input
                  type="date"
                  value={trainingForm.startDate}
                  onChange={(e) => handleTrainingFormChange('startDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                TRAINING TYPE *
                <select
                  value={trainingForm.trainingType}
                  onChange={(e) => handleTrainingFormChange('trainingType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>STCW Mandatory</option>
                  <option>Refresher</option>
                  <option>Advanced Course</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                PROVIDER / INSTITUTE
                <input
                  value={trainingForm.providerInstitute}
                  onChange={(e) => handleTrainingFormChange('providerInstitute', e.target.value)}
                  placeholder="Training center name"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                END DATE
                <input
                  type="date"
                  value={trainingForm.endDate}
                  onChange={(e) => handleTrainingFormChange('endDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                CERTIFICATE NUMBER
                <input
                  value={trainingForm.certificateNumber}
                  onChange={(e) => handleTrainingFormChange('certificateNumber', e.target.value)}
                  placeholder="Certificate No."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                RESULT
                <select
                  value={trainingForm.result}
                  onChange={(e) => handleTrainingFormChange('result', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Pass</option>
                  <option>Merit</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                CERTIFICATE EXPIRY
                <input
                  type="date"
                  value={trainingForm.certificateExpiry}
                  onChange={(e) => handleTrainingFormChange('certificateExpiry', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200 md:col-span-2">
                UPLOAD CERTIFICATE
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 file:mr-3 file:rounded-md file:border-0 file:bg-[#274f79] file:px-3 file:py-1.5 file:text-slate-100"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddTrainingModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsAddTrainingModalOpen(false)}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save Training
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddMedicalEntryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-rose-400" />
                New Medical Entry
              </h3>
              <button
                onClick={() => setIsAddMedicalEntryModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                VESSEL *
                <select
                  value={medicalForm.vessel}
                  onChange={(e) => handleMedicalFormChange('vessel', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>MV Atlantic Pioneer</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                DATE & TIME *
                <input
                  type="datetime-local"
                  value={medicalForm.dateTime}
                  onChange={(e) => handleMedicalFormChange('dateTime', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                COMPLAINT / SYMPTOMS *
                <textarea
                  rows={2}
                  value={medicalForm.complaint}
                  onChange={(e) => handleMedicalFormChange('complaint', e.target.value)}
                  placeholder="Describe the complaint or symptoms..."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                CREW MEMBER *
                <select
                  value={medicalForm.crewMember}
                  onChange={(e) => handleMedicalFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="">Select crew...</option>
                  <option>Anand Kumar Sharma</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                CATEGORY *
                <select
                  value={medicalForm.category}
                  onChange={(e) => handleMedicalFormChange('category', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Injury</option>
                  <option>Illness</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                DIAGNOSIS
                <input
                  value={medicalForm.diagnosis}
                  onChange={(e) => handleMedicalFormChange('diagnosis', e.target.value)}
                  placeholder="Diagnosis or preliminary assessment"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                TREATMENT GIVEN *
                <textarea
                  rows={2}
                  value={medicalForm.treatmentGiven}
                  onChange={(e) => handleMedicalFormChange('treatmentGiven', e.target.value)}
                  placeholder="Treatment administered, medications, dosage..."
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                MEDICATIONS ADMINISTERED
                <input
                  value={medicalForm.medicationsAdministered}
                  onChange={(e) => handleMedicalFormChange('medicationsAdministered', e.target.value)}
                  placeholder="e.g. Amoxicillin 500mg x3/day"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                DAYS OFF DUTY
                <input
                  type="number"
                  value={medicalForm.daysOffDuty}
                  onChange={(e) => handleMedicalFormChange('daysOffDuty', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                CASE TREATED BY
                <select
                  value={medicalForm.treatedBy}
                  onChange={(e) => handleMedicalFormChange('treatedBy', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Master</option>
                  <option>Ship's Officer</option>
                  <option>Doctor</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                FOLLOW-UP DATE
                <input
                  type="date"
                  value={medicalForm.followUpDate}
                  onChange={(e) => handleMedicalFormChange('followUpDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ATTACH PHOTOS / REPORT
                <input
                  type="file"
                  className="mt-1 block w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-sm text-slate-100 file:mr-3 file:rounded-md file:border-0 file:bg-[#274f79] file:px-3 file:py-1.5 file:text-slate-100"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                EVACUATION REQUIRED
                <select
                  value={medicalForm.evacuationRequired}
                  onChange={(e) => handleMedicalFormChange('evacuationRequired', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                FITNESS FOR DUTY
                <select
                  value={medicalForm.fitnessForDuty}
                  onChange={(e) => handleMedicalFormChange('fitnessForDuty', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Fit - Full Duties</option>
                  <option>Fit - Restricted Duties</option>
                  <option>Unfit</option>
                </select>
              </label>
              <div className="flex flex-col justify-end gap-2 pb-1 text-sm font-semibold text-slate-200">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={medicalForm.notifyDpa}
                    onChange={(e) => handleMedicalFormChange('notifyDpa', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-cyan-500"
                  />
                  NOTIFY DPA / CREWING OFFICE
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={medicalForm.arrangeTelemedicine}
                    onChange={(e) => handleMedicalFormChange('arrangeTelemedicine', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-cyan-500"
                  />
                  ARRANGE TELEMEDICINE FOLLOW-UP
                </label>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddMedicalEntryModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsAddMedicalEntryModalOpen(false)}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save Medical Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditNextOfKinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Edit3 className="h-7 w-7 text-rose-400" />
                Edit Next of Kin
              </h3>
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                FULL NAME *
                <input
                  value={nextOfKinForm.fullName}
                  onChange={(e) => handleNextOfKinFormChange('fullName', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                PHONE
                <input
                  value={nextOfKinForm.phone}
                  onChange={(e) => handleNextOfKinFormChange('phone', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ADDRESS
                <textarea
                  rows={2}
                  value={nextOfKinForm.address}
                  onChange={(e) => handleNextOfKinFormChange('address', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                RELATIONSHIP
                <select
                  value={nextOfKinForm.relationship}
                  onChange={(e) => handleNextOfKinFormChange('relationship', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Wife</option>
                  <option>Husband</option>
                  <option>Father</option>
                  <option>Mother</option>
                  <option>Brother</option>
                  <option>Sister</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                EMAIL
                <input
                  value={nextOfKinForm.email}
                  onChange={(e) => handleNextOfKinFormChange('email', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>
              <div />

              <label className="text-sm font-semibold text-slate-200">
                EMERGENCY CONTACT PRIORITY
                <select
                  value={nextOfKinForm.emergencyPriority}
                  onChange={(e) => handleNextOfKinFormChange('emergencyPriority', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Primary</option>
                  <option>Secondary</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ALLOTMENT BENEFICIARY
                <select
                  value={nextOfKinForm.allotmentBeneficiary}
                  onChange={(e) => handleNextOfKinFormChange('allotmentBeneficiary', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsEditNextOfKinModalOpen(false)}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isUploadDocumentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-3xl font-bold text-[#113252] inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-amber-500" />
                Upload Document for AI Scan
              </h3>
              <button
                onClick={() => setIsUploadDocumentModalOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/40 px-4 py-8 text-center">
              <div className="mx-auto mb-2 w-fit rounded-full bg-amber-100 p-3">
                <Plus className="h-6 w-6 text-amber-700" />
              </div>
              <p className="text-xl font-semibold text-slate-800">Drag & Drop files or click to browse</p>
              <p className="text-sm text-slate-500">PDF, JPG, PNG - Max 10MB per file</p>
              <input
                type="file"
                multiple
                className="mx-auto mt-4 block w-full max-w-3xl rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-900 file:mr-3 file:rounded-md file:border-0 file:bg-slate-200 file:px-3 file:py-1.5 file:text-slate-700"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="text-sm font-semibold text-slate-700">
                LINK TO CREW MEMBER
                <select
                  value={uploadDocumentForm.linkCrewMember}
                  onChange={(e) => handleUploadDocumentFormChange('linkCrewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>Auto-detect from scan</option>
                  <option>Anand Sharma</option>
                  <option>Ivan Petrenko</option>
                  <option>Rajesh Kumar</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                DOCUMENT TYPE
                <select
                  value={uploadDocumentForm.documentType}
                  onChange={(e) => handleUploadDocumentFormChange('documentType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 outline-none focus:border-sky-500"
                >
                  <option>Auto-detect</option>
                  <option>CoC</option>
                  <option>Medical Certificate</option>
                  <option>Passport</option>
                  <option>Seaman&apos;s Book</option>
                  <option>STCW Certificate</option>
                  <option>Flag Endorsement</option>
                </select>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsUploadDocumentModalOpen(false)}
                className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsUploadDocumentModalOpen(false)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Upload &amp; Scan
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddTravelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03101f]/80 p-4">
          <div className="w-full max-w-6xl rounded-2xl border border-[#1a426f] bg-[#081a30] p-5 md:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#1a426f] pb-3">
              <h3 className="text-3xl font-bold text-slate-100 inline-flex items-center gap-2">
                <Plus className="h-7 w-7 text-sky-400" />
                Add Travel Record
              </h3>
              <button
                onClick={() => setIsAddTravelModalOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#12345c] hover:text-slate-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="text-sm font-semibold text-slate-200">
                CREW MEMBER
                <select
                  value={travelForm.crewMember}
                  onChange={(e) => handleTravelFormChange('crewMember', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Anand Sharma</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ORIGIN
                <input
                  value={travelForm.origin}
                  onChange={(e) => handleTravelFormChange('origin', e.target.value)}
                  placeholder="e.g. Mumbai, India"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                TRAVEL DATE
                <input
                  type="date"
                  value={travelForm.travelDate}
                  onChange={(e) => handleTravelFormChange('travelDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                TRAVEL TYPE *
                <select
                  value={travelForm.travelType}
                  onChange={(e) => handleTravelFormChange('travelType', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>Join Vessel</option>
                  <option>Sign-Off</option>
                  <option>Transit</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                DESTINATION
                <input
                  value={travelForm.destination}
                  onChange={(e) => handleTravelFormChange('destination', e.target.value)}
                  placeholder="e.g. Rotterdam, NL"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                ARRIVAL DATE
                <input
                  type="date"
                  value={travelForm.arrivalDate}
                  onChange={(e) => handleTravelFormChange('arrivalDate', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                FLIGHT / TRANSPORT
                <input
                  value={travelForm.flightTransport}
                  onChange={(e) => handleTravelFormChange('flightTransport', e.target.value)}
                  placeholder="e.g. EK 512, KLM 874"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-200">
                VISA REQUIRED
                <select
                  value={travelForm.visaRequired}
                  onChange={(e) => handleTravelFormChange('visaRequired', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-200">
                BOOKING REF
                <input
                  value={travelForm.bookingRef}
                  onChange={(e) => handleTravelFormChange('bookingRef', e.target.value)}
                  placeholder="PNR / Booking reference"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>

              <label className="text-sm font-semibold text-slate-200">
                ESTIMATED COST
                <input
                  value={travelForm.estimatedCost}
                  onChange={(e) => handleTravelFormChange('estimatedCost', e.target.value)}
                  placeholder="$"
                  className="mt-1 w-full rounded-lg border border-[#24466d] bg-[#1a3557] px-3 py-2 text-slate-100 outline-none placeholder:text-slate-400 focus:border-cyan-400"
                />
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAddTravelModalOpen(false)}
                className="rounded-lg bg-[#24466d] px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#2d527d]"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsAddTravelModalOpen(false)}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
              >
                Save Travel
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default ClientCrewProfile;
