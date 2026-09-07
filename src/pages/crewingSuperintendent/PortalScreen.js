import React, { useEffect, useRef, useState } from 'react';
import { bindCustomSelectMenuScroll } from '../../utils/customSelectMenuScroll';
import { createPortal } from 'react-dom';
import { populateRankSelects } from '../../constants/crewRanks';
import { populateVesselSelects, getClientVessels } from '../../constants/clientFleet';
import {
  buttonText,
  createFromForm,
  decideApproval,
  fetchApprovalInbox,
  fetchApprovalHistory,
  fetchCrewChangesForTab,
  fetchCrewChangeHistory,
  paintApprovalTable,
  paintCrewChangeTable,
  paintCrewChangeSelects,
  paintLoadingTable,
  updateCrewChangeStatCards,
  readDecisionFromApprovalForm,
} from '../../services/crewChangeWiring';
import {
  loadActiveAssignments,
  loadExpiringAssignments,
  loadRotationAssignments,
  loadCertificates,
  loadCriticalCertificates,
  loadExpiringCertificates,
  paintAssignmentsTable,
  paintBackToBackPairs,
  paintCertificatesTable,
} from '../../services/assignmentsWiring';
import { submitCrewChange } from '../../services/crewChangesApi';
import { enhanceTables } from '../crewingOfficer/coTableEnhance';
import CrewChangeActionModal from '../../components/CrewChangeActionModal';
import toast from 'react-hot-toast';

const TAB_STATE_STORAGE_KEY = 'supt-portal-tab-state';
const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getInitials = (name = '') =>
  String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'NA';

const getStatusBadgeClass = (status = '') => {
  const normalized = String(status).toLowerCase();
  if (normalized.includes('on board')) return 'b-green';
  if (normalized.includes('pool')) return 'b-blue';
  if (normalized.includes('leave') || normalized.includes('deploy')) return 'b-gold';
  return 'b-blue';
};

const toCamelCaseStyleProp = (prop = '') =>
  String(prop)
    .trim()
    .replace(/-([a-z])/g, (_, char) => char.toUpperCase());

const parseInlineStyleToObject = (styleText = '') => {
  if (!styleText || typeof styleText !== 'string') return null;
  const result = {};

  styleText.split(';').forEach((rule) => {
    if (!rule.trim()) return;
    const [rawProp, ...rawValueParts] = rule.split(':');
    const prop = toCamelCaseStyleProp(rawProp || '');
    const value = rawValueParts.join(':').trim();
    if (!prop || !value) return;
    result[prop] = value;
  });

  return Object.keys(result).length ? result : null;
};

const readCellText = (row, index) =>
  String(row?.querySelectorAll('td')?.[index]?.textContent || '')
    .replace(/\s+/g, ' ')
    .trim();

const extractCrewProfileFromRow = (row) => {
  if (!row) return null;

  const avatar = row.querySelector('.staff-ava');
  const name = readCellText(row, 2);
  const vessel = readCellText(row, 4);
  const normalizedVessel = !vessel || vessel === '—' ? 'In Pool' : vessel;
  const statusBadge = row.querySelector('td:nth-child(11) .b');
  const status = statusBadge?.textContent?.trim() || readCellText(row, 10) || 'In Pool';

  return {
    crewId: readCellText(row, 1),
    name,
    rank: readCellText(row, 3),
    vessel: normalizedVessel,
    nationality: readCellText(row, 5),
    age: readCellText(row, 6),
    contractEnd: readCellText(row, 7),
    performance: readCellText(row, 9),
    status,
    statusClass: getStatusBadgeClass(status),
    initials: (avatar?.textContent || '').trim() || getInitials(name),
    avatarStyle: parseInlineStyleToObject(avatar?.getAttribute('style') || ''),
  };
};

const PROFILE_VIEW_TABS = [
  { key: 'certificates', label: 'Certificates' },
  { key: 'service', label: 'Sea Service' },
  { key: 'contracts', label: 'Contracts' },
  { key: 'training', label: 'Training' },
  { key: 'medical', label: 'Medical' },
  { key: 'appraisals', label: 'Appraisals' },
  { key: 'docs', label: 'Documents' },
  { key: 'notes', label: 'Notes' },
];

const PROFILE_VIEW_TABLES = {
  certificates: {
    title: 'Certificates & Endorsements (View)',
    columns: ['Certificate', 'Number', 'Expiry', 'Status', 'Verified By'],
    rows: [
      ['STCW CoC — Master', 'MCA-992847', '01-Jan-29', '<span class="b b-green">Valid</span>', 'Rita Lopez'],
      ['GMDSS', 'GMDSS-44291', '15-Mar-28', '<span class="b b-green">Valid</span>', 'Rita Lopez'],
      ['Medical', 'MED-88231', '01-Jun-27', '<span class="b b-green">Valid</span>', 'Anna Kim'],
    ],
  },
  service: {
    title: 'Sea Service (View)',
    columns: ['Vessel', 'Type', 'Rank', 'From', 'To', 'Duration', 'Flag', 'Remarks'],
    rows: [
      ['MV Pacific Star', 'Bulk', 'Master', '01-Jan-26', 'Present', '4m', 'Panama', 'Current assignment'],
      ['MV Nordic Wave', 'LNG', 'Master', '01-Jul-25', '31-Dec-25', '6m', 'Bahamas', 'Good performance'],
      ['MV Dragon Bulk', 'Bulk', 'C/O', '01-Jan-25', '30-Jun-25', '6m', 'Liberia', 'Promoted to Master'],
    ],
  },
  contracts: {
    title: 'Contracts (View)',
    columns: ['Contract ID', 'Vessel', 'Duration', 'Start', 'End', 'Wage', 'Type', 'Status'],
    rows: [
      ['CON-0892', 'MV Pacific Star', '6 months', '01-Jan-26', '01-Jul-26', '$12,500/m', 'SEA', '<span class="b b-green">Active</span>'],
      ['CON-0845', 'MV Nordic Wave', '6 months', '01-Jul-25', '31-Dec-25', '$12,000/m', 'SEA', '<span class="b b-gray">Completed</span>'],
    ],
  },
  training: {
    title: 'Training (View)',
    columns: ['Course', 'Provider', 'Date', 'Duration', 'Result', 'Certificate', 'Expiry'],
    rows: [
      ['ECDIS Generic', 'MSTC Manila', '15-Jun-24', '5 days', '<span class="b b-green">Pass</span>', 'EC-4421', '15-Jun-29'],
      ['BRM/BTM', 'STC Rotterdam', '10-Mar-24', '3 days', '<span class="b b-green">Pass</span>', 'BRM-882', '10-Mar-29'],
    ],
  },
  medical: {
    title: 'Medical (View)',
    columns: ['Type', 'Provider', 'Date', 'Expiry', 'Result', 'Certificate', 'Status'],
    rows: [
      ['PEME', 'Manila Medical Center', '01-Dec-25', '01-Dec-27', '<span class="b b-green">Fit</span>', 'MED-88231', '<span class="b b-green">Valid</span>'],
      ['Drug &amp; Alcohol', 'Manila Medical Center', '01-Dec-25', '01-Jun-26', '<span class="b b-green">Negative</span>', 'DA-4412', '<span class="b b-green">Valid</span>'],
    ],
  },
  appraisals: {
    title: 'Appraisals (View)',
    columns: ['Period', 'Vessel', 'Appraiser', 'Technical', 'Leadership', 'Safety', 'Overall', 'Recommendation'],
    rows: [
      ['Jul-Dec 25', 'MV Nordic Wave', 'Fleet Dir', '9.0', '8.8', '9.2', '<span class="b b-green">9.0/10</span>', '<span class="b b-green">Re-employ</span>'],
      ['Jan-Jun 25', 'MV Dragon Bulk', 'Fleet Dir', '8.5', '8.2', '8.8', '<span class="b b-green">8.5/10</span>', '<span class="b b-green">Promote</span>'],
    ],
  },
  docs: {
    title: 'Documents (View)',
    columns: ['Document', 'Number', 'Issue Date', 'Expiry', 'Verified By', 'Status'],
    rows: [
      ['Passport', 'GB-9928374', '01-Jan-23', '01-Jan-33', 'Rita Lopez', '<span class="b b-green">Valid</span>'],
      ['CDC', 'CDC-847291', '15-Mar-20', '—', 'Rita Lopez', '<span class="b b-green">Valid</span>'],
      ['Yellow Fever', 'YF-22918', '01-Jun-22', 'Life', 'Rita Lopez', '<span class="b b-green">Valid</span>'],
    ],
  },
  notes: {
    title: 'CM Notes (View)',
    columns: ['Date', 'Note', 'Category', 'Added By'],
    rows: [
      ['28-Apr-26', 'Excellent Master — recommend for LNG fleet expansion', '<span class="b b-green">Positive</span>', 'Crewing Manager'],
      ['15-Mar-26', 'Approved for Master promotion from C/O', '<span class="b b-blue">Promotion</span>', 'Crewing Manager'],
    ],
  },
};

export const CrewProfileDetailView = ({ crewProfile, activeTab, onTabChange }) => {
  const crew = crewProfile || {
    crewId: 'CRW-0001',
    name: 'Capt. John Smith',
    rank: 'Master',
    vessel: 'MV Pacific Star',
    nationality: 'British',
    dateOfBirth: '15-Mar-1978',
    cdcNo: 'CDC-847291',
    passport: 'GB-9928374',
    phone: '+44 7700 900123',
    email: 'j.smith@email.com',
    nok: 'Jane Smith (Wife)',
    bloodGroup: 'O+',
    status: 'On Board',
    statusClass: 'b-green',
    initials: 'JS',
    avatarStyle: {
      background: 'linear-gradient(135deg,#1a8fe3,#0d47a1)',
      width: 84,
      height: 84,
      fontSize: 28,
      margin: '0 auto 10px',
    },
  };

  const activeConfig = PROFILE_VIEW_TABLES[activeTab] || PROFILE_VIEW_TABLES.certificates;

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <div style={{ flex: '0 0 280px', maxWidth: 280, width: '100%' }}>
        <div className="card" style={{ padding: 12 }}>
          <div style={{ textAlign: 'center', paddingBottom: 8 }}>
            <div
              className="staff-ava"
              style={crew.avatarStyle || { width: 72, height: 72, fontSize: 24, margin: '0 auto 8px' }}
            >
              {crew.initials}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{crew.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>{crew.rank} — {crew.crewId}</div>
            <div style={{ marginTop: 6 }}>
              <span className={`b ${crew.statusClass || 'b-green'}`}>{crew.status}</span>
              <span className="b b-blue" style={{ marginLeft: 4 }}>{crew.vessel}</span>
            </div>
            <div style={{ marginTop: 6, fontSize: 10, color: 'var(--text2)' }}>Managed by: Anna Kim (Crewing Officer)</div>
          </div>

          <hr className="section-divider" />
          <div style={{ fontSize: 11, color: 'var(--text2)', lineHeight: 2 }}>
            <div><strong style={{ color: 'var(--text)' }}>Nationality:</strong> {crew.nationality}</div>
            <div><strong style={{ color: 'var(--text)' }}>Date of Birth:</strong> {crew.dateOfBirth || '—'}</div>
            <div><strong style={{ color: 'var(--text)' }}>CDC No:</strong> {crew.cdcNo || '—'}</div>
            <div><strong style={{ color: 'var(--text)' }}>Passport:</strong> {crew.passport || '—'}</div>
            <div><strong style={{ color: 'var(--text)' }}>Phone:</strong> {crew.phone || '—'}</div>
            <div><strong style={{ color: 'var(--text)' }}>Email:</strong> {crew.email || '—'}</div>
            <div><strong style={{ color: 'var(--text)' }}>NOK:</strong> {crew.nok || '—'}</div>
            <div><strong style={{ color: 'var(--text)' }}>Blood Group:</strong> {crew.bloodGroup || '—'}</div>
          </div>
          <hr className="section-divider" />
          <div>
            <button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}>
              <i className="fa-solid fa-print" /> Print Profile
            </button>
            <button type="button" className="tbtn gold" style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>
              <i className="fa-solid fa-flag" /> Flag for Review
            </button>
          </div>
        </div>
      </div>

      <div style={{ flex: '1 1 720px', minWidth: 0 }}>
        <div className="tabs" style={{ marginBottom: 10 }}>
          {PROFILE_VIEW_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tb ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => onTabChange(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="card" style={{ padding: 14 }}>
          <div className="ch">
            <h3>{activeConfig.title}</h3>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  {activeConfig.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeConfig.rows.map((row, rowIndex) => (
                  <tr key={`${activeTab}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${activeTab}-${rowIndex}-${cellIndex}`} dangerouslySetInnerHTML={{ __html: cell }} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const stripInfoRows = (html = '') =>
  String(html).replace(
    /<div[^>]*class=["'][^"']*\binfo-bar\b[^"']*["'][^>]*>[\s\S]*?<\/div>/gi,
    ''
  );

const getStoredTabIndex = (screenId, fallbackIndex = 0) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    if (!raw) return fallbackIndex;
    const parsed = JSON.parse(raw);
    const idx = Number(parsed?.[screenId]);
    return Number.isInteger(idx) && idx >= 0 ? idx : fallbackIndex;
  } catch {
    return fallbackIndex;
  }
};

const storeTabIndex = (screenId, tabIndex) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[screenId] = tabIndex;
    localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
};

/**
 * Form modal rendered via portal into the .crewing-supt-portal element so
 * theme CSS variables and scoped styles continue to apply, while keeping the
 * modal outside the scrolling #content area.
 */
const SuptFormModal = ({
  open,
  onClose,
  title,
  iconClass,
  closeLabel = 'Close',
  bodyRef,
  children,
}) => {
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      setPortalTarget(null);
      return undefined;
    }
    const target =
      document.querySelector('.crewing-supt-portal') || document.body;
    setPortalTarget(target);
    return undefined;
  }, [open]);

  if (!open || !portalTarget) return null;

  return createPortal(
    <div
      className="supt-approval-modal-overlay open"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="supt-approval-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="supt-approval-modal-header">
          <h2>
            {iconClass ? <i className={iconClass} aria-hidden="true" /> : null}
            {title}
          </h2>
          <button
            type="button"
            className="supt-approval-modal-close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>
        <div className="supt-approval-modal-body" ref={bodyRef}>
          {children}
        </div>
      </div>
    </div>,
    portalTarget
  );
};

const PortalScreen = ({ screenId, structure, onNavigate }) => {
  const panelRef = useRef(null);
  const modalBodyRef = useRef(null);
  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0)
  );

  const [approvalFormOpen, setApprovalFormOpen] = useState(false);
  const [selectedApprovalId, setSelectedApprovalId] = useState('');
  const [detailCcId, setDetailCcId] = useState('');
  const [ccRefreshTick, setCcRefreshTick] = useState(0);
  const [approvalFormHtml, setApprovalFormHtml] = useState('');
  const [crewFormOpen, setCrewFormOpen] = useState(false);
  const [crewChangeFormOpen, setCrewChangeFormOpen] = useState(false);
  const [crewChangeFormHtml, setCrewChangeFormHtml] = useState('');
  const [editCrewProfileOpen, setEditCrewProfileOpen] = useState(false);
  const [editCrewProfileFormHtml, setEditCrewProfileFormHtml] = useState('');
  const [uploadDocumentOpen, setUploadDocumentOpen] = useState(false);
  const [uploadDocumentFormHtml, setUploadDocumentFormHtml] = useState('');
  const [planReliefOpen, setPlanReliefOpen] = useState(false);
  const [planReliefFormHtml, setPlanReliefFormHtml] = useState('');
  const [welfareConcernOpen, setWelfareConcernOpen] = useState(false);
  const [welfareConcernFormHtml, setWelfareConcernFormHtml] = useState('');
  const [gapResolutionOpen, setGapResolutionOpen] = useState(false);
  const [gapResolutionFormHtml, setGapResolutionFormHtml] = useState('');
  const [newContractOpen, setNewContractOpen] = useState(false);
  const [newContractFormHtml, setNewContractFormHtml] = useState('');
  const [newAllotmentOpen, setNewAllotmentOpen] = useState(false);
  const [newAllotmentFormHtml, setNewAllotmentFormHtml] = useState('');
  const [newAdjustmentOpen, setNewAdjustmentOpen] = useState(false);
  const [newAdjustmentFormHtml, setNewAdjustmentFormHtml] = useState('');
  const [dmlcReviewOpen, setDmlcReviewOpen] = useState(false);
  const [dmlcReviewFormHtml, setDmlcReviewFormHtml] = useState('');
  const [scheduleInspectionOpen, setScheduleInspectionOpen] = useState(false);
  const [scheduleInspectionFormHtml, setScheduleInspectionFormHtml] = useState('');
  const [newCorrectiveActionOpen, setNewCorrectiveActionOpen] = useState(false);
  const [newCorrectiveActionFormHtml, setNewCorrectiveActionFormHtml] = useState('');
  const [logDeficiencyOpen, setLogDeficiencyOpen] = useState(false);
  const [logDeficiencyFormHtml, setLogDeficiencyFormHtml] = useState('');
  const [reportIncidentOpen, setReportIncidentOpen] = useState(false);
  const [reportIncidentFormHtml, setReportIncidentFormHtml] = useState('');
  const [newCampaignOpen, setNewCampaignOpen] = useState(false);
  const [newCampaignFormHtml, setNewCampaignFormHtml] = useState('');
  const [dpaAuditOpen, setDpaAuditOpen] = useState(false);
  const [dpaAuditFormHtml, setDpaAuditFormHtml] = useState('');
  const [dpaMessageOpen, setDpaMessageOpen] = useState(false);
  const [dpaMessageFormHtml, setDpaMessageFormHtml] = useState('');
  const [newAppraisalOpen, setNewAppraisalOpen] = useState(false);
  const [newAppraisalFormHtml, setNewAppraisalFormHtml] = useState('');
  const [newDisciplinaryRecordOpen, setNewDisciplinaryRecordOpen] = useState(false);
  const [newDisciplinaryRecordFormHtml, setNewDisciplinaryRecordFormHtml] = useState('');
  const [newRetentionProgramOpen, setNewRetentionProgramOpen] = useState(false);
  const [newRetentionProgramFormHtml, setNewRetentionProgramFormHtml] = useState('');
  const [newExitInterviewOpen, setNewExitInterviewOpen] = useState(false);
  const [newExitInterviewFormHtml, setNewExitInterviewFormHtml] = useState('');
  const [newRequisitionOpen, setNewRequisitionOpen] = useState(false);
  const [newRequisitionFormHtml, setNewRequisitionFormHtml] = useState('');
  const [addCourseOpen, setAddCourseOpen] = useState(false);
  const [addCourseFormHtml, setAddCourseFormHtml] = useState('');
  const [newDevPlanOpen, setNewDevPlanOpen] = useState(false);
  const [newDevPlanFormHtml, setNewDevPlanFormHtml] = useState('');
  const [newCompetencyAssessmentOpen, setNewCompetencyAssessmentOpen] = useState(false);
  const [newCompetencyAssessmentFormHtml, setNewCompetencyAssessmentFormHtml] = useState('');
  const [newVisaApplicationOpen, setNewVisaApplicationOpen] = useState(false);
  const [newVisaApplicationFormHtml, setNewVisaApplicationFormHtml] = useState('');
  const [travelRejectionFormOpen, setTravelRejectionFormOpen] = useState(false);
  const [selectedTravelRef, setSelectedTravelRef] = useState('');
  const [travelRejectionFormHtml, setTravelRejectionFormHtml] = useState('');
  const [travelBudgetAdjustmentOpen, setTravelBudgetAdjustmentOpen] = useState(false);
  const [travelBudgetAdjustmentFormHtml, setTravelBudgetAdjustmentFormHtml] = useState('');
  const [invoiceApprovalFormOpen, setInvoiceApprovalFormOpen] = useState(false);
  const [selectedInvoiceRef, setSelectedInvoiceRef] = useState('');
  const [invoiceApprovalFormHtml, setInvoiceApprovalFormHtml] = useState('');
  const [submitExpenseClaimOpen, setSubmitExpenseClaimOpen] = useState(false);
  const [submitExpenseClaimFormHtml, setSubmitExpenseClaimFormHtml] = useState('');
  const [newCircularOpen, setNewCircularOpen] = useState(false);
  const [newCircularFormHtml, setNewCircularFormHtml] = useState('');
  const [newAnnouncementOpen, setNewAnnouncementOpen] = useState(false);
  const [newAnnouncementFormHtml, setNewAnnouncementFormHtml] = useState('');
  const [ganttView, setGanttView] = useState('vessel');

  useEffect(() => {
    setActiveTabIndex(getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0));
  }, [screenId, structure?.defaultTabIndex]);

  useEffect(() => {
    if (!structure?.hasTabs) return;
    storeTabIndex(screenId, activeTabIndex);
  }, [screenId, activeTabIndex, structure?.hasTabs]);

  useEffect(() => {
    if (screenId !== 's-approvals') {
      setApprovalFormOpen(false);
      setSelectedApprovalId('');
      setApprovalFormHtml('');
      setCrewChangeFormOpen(false);
      setCrewChangeFormHtml('');
    }
    if (screenId !== 's-crew-profiles') {
      setCrewFormOpen(false);
      setEditCrewProfileOpen(false);
      setEditCrewProfileFormHtml('');
      setUploadDocumentOpen(false);
      setUploadDocumentFormHtml('');
    }
    if (screenId !== 's-onboard') {
      setPlanReliefOpen(false);
      setPlanReliefFormHtml('');
      setWelfareConcernOpen(false);
      setWelfareConcernFormHtml('');
    }
    if (screenId !== 's-fleet') {
      setGapResolutionOpen(false);
      setGapResolutionFormHtml('');
    }
    if (screenId !== 's-contracts') {
      setNewContractOpen(false);
      setNewContractFormHtml('');
    }
    if (screenId !== 's-wages') {
      setNewAllotmentOpen(false);
      setNewAllotmentFormHtml('');
      setNewAdjustmentOpen(false);
      setNewAdjustmentFormHtml('');
    }
    if (screenId !== 's-mlc') {
      setDmlcReviewOpen(false);
      setDmlcReviewFormHtml('');
      setScheduleInspectionOpen(false);
      setScheduleInspectionFormHtml('');
      setNewCorrectiveActionOpen(false);
      setNewCorrectiveActionFormHtml('');
    }
    if (!['s-mlc', 's-flagpsc'].includes(screenId)) {
      setLogDeficiencyOpen(false);
      setLogDeficiencyFormHtml('');
    }
    if (screenId !== 's-safety') {
      setReportIncidentOpen(false);
      setReportIncidentFormHtml('');
      setNewCampaignOpen(false);
      setNewCampaignFormHtml('');
    }
    if (screenId !== 's-dpa') {
      setDpaAuditOpen(false);
      setDpaAuditFormHtml('');
      setDpaMessageOpen(false);
      setDpaMessageFormHtml('');
    }
    if (screenId !== 's-perf') {
      setNewAppraisalOpen(false);
      setNewAppraisalFormHtml('');
      setNewDisciplinaryRecordOpen(false);
      setNewDisciplinaryRecordFormHtml('');
    }
    if (screenId !== 's-retention') {
      setNewRetentionProgramOpen(false);
      setNewRetentionProgramFormHtml('');
      setNewExitInterviewOpen(false);
      setNewExitInterviewFormHtml('');
    }
    if (screenId !== 's-recruit') {
      setNewRequisitionOpen(false);
      setNewRequisitionFormHtml('');
    }
    if (screenId !== 's-training') {
      setAddCourseOpen(false);
      setAddCourseFormHtml('');
      setNewDevPlanOpen(false);
      setNewDevPlanFormHtml('');
    }
    if (screenId !== 's-competency') {
      setNewCompetencyAssessmentOpen(false);
      setNewCompetencyAssessmentFormHtml('');
    }
    if (screenId !== 's-travel') {
      setNewVisaApplicationOpen(false);
      setNewVisaApplicationFormHtml('');
    }
    if (screenId !== 's-travel-approvals') {
      setTravelRejectionFormOpen(false);
      setSelectedTravelRef('');
      setTravelRejectionFormHtml('');
      setTravelBudgetAdjustmentOpen(false);
      setTravelBudgetAdjustmentFormHtml('');
    }
    if (screenId !== 's-expenses') {
      setInvoiceApprovalFormOpen(false);
      setSelectedInvoiceRef('');
      setInvoiceApprovalFormHtml('');
      setSubmitExpenseClaimOpen(false);
      setSubmitExpenseClaimFormHtml('');
    }
    if (screenId !== 's-comms') {
      setNewCircularOpen(false);
      setNewCircularFormHtml('');
      setNewAnnouncementOpen(false);
      setNewAnnouncementFormHtml('');
    }
  }, [screenId]);

  useEffect(() => {
    if (screenId !== 's-gantt') return;
    setGanttView('vessel');
  }, [screenId]);

  useEffect(() => {
    if (screenId !== 's-fleet' || !structure?.hasTabs) return;
    const fleetTabs = structure.tabs || [];
    const visibleFleetTabs = fleetTabs.filter(
      (tab) => !decodeHtml(tab.label).toLowerCase().includes('vessel manning')
    );
    if (!visibleFleetTabs.length) return;
    const isActiveVisible = visibleFleetTabs.some((tab) => tab.index === activeTabIndex);
    if (!isActiveVisible) {
      setActiveTabIndex(visibleFleetTabs[0].index);
    }
  }, [screenId, structure, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles' || !structure?.hasTabs) return;
    const blockedCrewProfileTabs = new Set(['profile view', 'documents', 'service history']);
    const visibleCrewTabs = (structure.tabs || []).filter(
      (tab) => !blockedCrewProfileTabs.has(decodeHtml(tab.label).toLowerCase().trim())
    );
    if (!visibleCrewTabs.length) return;
    const isActiveVisible = visibleCrewTabs.some((tab) => tab.index === activeTabIndex);
    if (!isActiveVisible) {
      setActiveTabIndex(visibleCrewTabs[0].index);
    }
  }, [screenId, structure, activeTabIndex]);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        if (getClientVessels().length === 0) {
          // Parent portal usually loaded fleet; if empty, leave selects with placeholder
        }
        if (cancelled) return;
        if (panelRef.current) {
          populateRankSelects(panelRef.current);
          populateVesselSelects(panelRef.current, { force: true });
        }
        if (modalBodyRef.current) {
          populateRankSelects(modalBodyRef.current);
          populateVesselSelects(modalBodyRef.current, { force: true });
        }
      } catch (err) {
        console.error('[Supt] vessel hydrate failed', err);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [screenId, activeTabIndex, structure, approvalFormOpen, crewChangeFormOpen, crewFormOpen]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;
    if (!['s-approvals', 's-crewchange', 's-contracts', 's-rotation', 's-stcw', 's-expiry'].includes(screenId)) return undefined;

    let cancelled = false;
    const panel = () => root.querySelector('.tp.active') || root;

    const load = async () => {
      if (!(screenId === 's-rotation' && activeTabIndex !== 0)) {
        paintLoadingTable(panel(), 'Loading live data…');
      }
      try {
        if (screenId === 's-approvals') {
          // Crew Changes tab and All Pending → live inbox; Completed → approved history
          if (activeTabIndex === 5) {
            const items = await fetchApprovalHistory();
            if (cancelled) return;
            paintApprovalTable(panel(), items);
          } else if (activeTabIndex === 0 || activeTabIndex === 1) {
            const items = await fetchApprovalInbox();
            if (cancelled) return;
            paintApprovalTable(panel(), items);
          } else {
            // Other approval categories: clear static, show empty live state
            if (cancelled) return;
            paintApprovalTable(panel(), []);
          }
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-crewchange') {
          const all = await fetchCrewChangesForTab('upcoming');
          const history = await fetchCrewChangeHistory();
          if (cancelled) return;
          updateCrewChangeStatCards(root, [...all, ...history]);
          paintCrewChangeSelects(root, [...all, ...history]);
          if (activeTabIndex === 0) paintCrewChangeTable(panel(), all);
          else if (activeTabIndex === 4) paintCrewChangeTable(panel(), history);
          else if (activeTabIndex === 3) paintCrewChangeSelects(panel(), all);
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-contracts') {
          const items = activeTabIndex === 2
            ? await loadExpiringAssignments(90)
            : await loadActiveAssignments();
          if (cancelled) return;
          const contracts = items.filter((c) => c.source !== 'deployment');
          paintAssignmentsTable(
            panel(),
            contracts,
            activeTabIndex === 2 ? 'expiring' : 'active'
          );
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-rotation') {
          if (activeTabIndex === 1) return;
          const items = await loadRotationAssignments();
          if (cancelled) return;
          if (activeTabIndex === 2) {
            paintBackToBackPairs(panel(), items);
            return;
          }
          paintAssignmentsTable(panel(), items, 'rotation');
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-stcw' || screenId === 's-expiry') {
          let filtered;
          if (screenId === 's-expiry') {
            if (activeTabIndex === 1) {
              filtered = await loadCriticalCertificates();
            } else if (activeTabIndex === 2) {
              const exp = await loadExpiringCertificates(90);
              filtered = exp.filter((c) => c.status !== 'Expired');
            } else if (activeTabIndex === 3) {
              const all = await loadCertificates();
              filtered = all.filter((c) => c.status === 'Valid');
            } else {
              filtered = await loadExpiringCertificates(90);
            }
          } else {
            filtered = await loadCertificates();
          }
          if (cancelled) return;
          paintCertificatesTable(panel(), filtered);
          enhanceTables(panel(), { force: true });
        }
      } catch (err) {
        console.error('[Supt] live load failed', err);
        if (!cancelled) paintLoadingTable(panel(), 'Failed to load. Retry by switching tabs.');
      }
    };

    const frame = window.requestAnimationFrame(load);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [screenId, activeTabIndex, structure, approvalFormOpen, crewChangeFormOpen, ccRefreshTick]);

  useEffect(() => {
    const body = modalBodyRef.current;
    if (!body) return undefined;

    const onClick = async (event) => {
      const btn = event.target.closest('button.tbtn, button');
      if (!btn) return;
      const text = buttonText(btn);

      if (approvalFormOpen && (text.includes('submit decision') || (text.includes('submit') && !text.includes('request')))) {
        event.preventDefault();
        const { action, comments } = readDecisionFromApprovalForm(body);
        if (!action) return;
        try {
          btn.disabled = true;
          await decideApproval(selectedApprovalId, action, comments);
          setApprovalFormOpen(false);
          setCcRefreshTick((n) => n + 1);
        } catch (err) {
          console.error('[Supt] approval act failed', err);
        } finally {
          btn.disabled = false;
        }
        return;
      }

      if (
        crewChangeFormOpen &&
        (text.includes('submit request') || text.includes('create') || text.includes('save draft'))
      ) {
        event.preventDefault();
        try {
          btn.disabled = true;
          await createFromForm(body, {
            submit: text.includes('submit') && !text.includes('draft'),
          });
          setCrewChangeFormOpen(false);
          setCcRefreshTick((n) => n + 1);
        } catch (err) {
          console.error('[Supt] create crew change failed', err);
        } finally {
          btn.disabled = false;
        }
      }
    };

    body.addEventListener('click', onClick);
    return () => body.removeEventListener('click', onClick);
  }, [approvalFormOpen, crewChangeFormOpen, selectedApprovalId]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = (event) => {
      const viewBtn = event.target.closest('[data-cc-view]');
      if (viewBtn && root.contains(viewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = viewBtn.getAttribute('data-cc-view');
        if (id) setDetailCcId(id);
        return;
      }

      const submitBtn = event.target.closest('[data-cc-submit]');
      if (submitBtn && root.contains(submitBtn)) {
        event.preventDefault();
        const id = submitBtn.getAttribute('data-cc-submit');
        (async () => {
          try {
            submitBtn.disabled = true;
            await submitCrewChange(id);
            toast.success('Submitted for approval');
            setCcRefreshTick((n) => n + 1);
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Submit failed');
          } finally {
            submitBtn.disabled = false;
          }
        })();
        return;
      }

      if (screenId === 's-approvals') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const quickAct = actionBtn.getAttribute('data-approval-act');
          if (quickAct === 'approved' || quickAct === 'rejected') {
            event.preventDefault();
            const approvalId =
              actionBtn.getAttribute('data-approval-id') ||
              actionBtn.closest('tr')?.getAttribute('data-approval-id') ||
              '';
            (async () => {
              try {
                actionBtn.disabled = true;
                await decideApproval(approvalId, quickAct);
                const items = await fetchApprovalInbox();
                const panel = root.querySelector('.tp.active') || root;
                paintApprovalTable(panel, items);
                enhanceTables(panel, { force: true });
              } catch (err) {
                console.error('[Supt] quick approval failed', err);
              } finally {
                actionBtn.disabled = false;
              }
            })();
            return;
          }

          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();

          if (actionText.includes('approve') && !actionText.includes('bulk')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const approvalId =
              actionBtn.getAttribute('data-approval-id') ||
              row?.getAttribute('data-approval-id') ||
              row?.querySelector('td')?.textContent?.trim() ||
              '';
            setSelectedApprovalId(approvalId);
            setApprovalFormOpen(true);
            return;
          }

          if (actionText.includes('new crew change')) {
            event.preventDefault();
            setCrewChangeFormOpen(true);
            return;
          }

          if (actionText.includes('cancel')) {
            event.preventDefault();
            setApprovalFormOpen(false);
            setCrewChangeFormOpen(false);
            return;
          }
        }
      }

      if (!onNavigate) return;

      if (screenId === 's-crewchange') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new crew change') || actionText.includes('plan new')) {
            event.preventDefault();
            setCrewChangeFormOpen(true);
            return;
          }
        }
      }

      if (screenId === 's-crew-profiles') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('view profile')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const crewId = readCellText(row, 1);
            if (crewId) {
              onNavigate('s-crew-profile-detail', { crewId });
            }
            return;
          }
          if (actionText.includes('add new crew')) {
            event.preventDefault();
            setCrewFormOpen(true);
            return;
          }
          if (actionText.includes('edit profile')) {
            event.preventDefault();
            setEditCrewProfileOpen(true);
            return;
          }
          if (actionText.includes('upload document')) {
            event.preventDefault();
            setUploadDocumentOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setEditCrewProfileOpen(false);
            setUploadDocumentOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-onboard') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('plan relief')) {
            event.preventDefault();
            setPlanReliefOpen(true);
            return;
          }
          if (actionText.includes('welfare report')) {
            event.preventDefault();
            setWelfareConcernOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setPlanReliefOpen(false);
            setWelfareConcernOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-fleet') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('add gap resolution')) {
            event.preventDefault();
            setGapResolutionOpen(true);
            return;
          }
        }
      }

      if (screenId === 's-contracts') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new contract')) {
            event.preventDefault();
            setNewContractOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewContractOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-wages') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new allotment')) {
            event.preventDefault();
            setNewAllotmentOpen(true);
            return;
          }
          if (actionText.includes('new adjustment')) {
            event.preventDefault();
            setNewAdjustmentOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            if (newAdjustmentOpen) setNewAdjustmentOpen(false);
            if (newAllotmentOpen) setNewAllotmentOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-mlc') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('log deficiency')) {
            event.preventDefault();
            setLogDeficiencyOpen(true);
            return;
          }
          if (actionText.includes('new corrective action')) {
            event.preventDefault();
            setNewCorrectiveActionOpen(true);
            return;
          }
          if (actionText.includes('schedule inspection')) {
            event.preventDefault();
            setScheduleInspectionOpen(true);
            return;
          }
          if (actionText.includes('add dmlc item')) {
            event.preventDefault();
            setDmlcReviewOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setDmlcReviewOpen(false);
            setScheduleInspectionOpen(false);
            setNewCorrectiveActionOpen(false);
            setLogDeficiencyOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-flagpsc') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('log deficiency')) {
            event.preventDefault();
            setLogDeficiencyOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setLogDeficiencyOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-safety') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new campaign')) {
            event.preventDefault();
            setNewCampaignOpen(true);
            return;
          }
          if (actionText.includes('report incident')) {
            event.preventDefault();
            setReportIncidentOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setReportIncidentOpen(false);
            setNewCampaignOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-dpa') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('schedule audit')) {
            event.preventDefault();
            setDpaAuditOpen(true);
            return;
          }
          if (actionText.includes('new message')) {
            event.preventDefault();
            setDpaMessageOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setDpaAuditOpen(false);
            setDpaMessageOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-perf') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new appraisal')) {
            event.preventDefault();
            setNewAppraisalOpen(true);
            return;
          }
          if (actionText.includes('new record')) {
            event.preventDefault();
            setNewDisciplinaryRecordOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewAppraisalOpen(false);
            setNewDisciplinaryRecordOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-retention') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new program')) {
            event.preventDefault();
            setNewRetentionProgramOpen(true);
            return;
          }
          if (actionText.includes('new exit interview')) {
            event.preventDefault();
            setNewExitInterviewOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewRetentionProgramOpen(false);
            setNewExitInterviewOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-recruit') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new requisition')) {
            event.preventDefault();
            setNewRequisitionOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewRequisitionOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-training') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('add course')) {
            event.preventDefault();
            setAddCourseOpen(true);
            return;
          }
          if (actionText.includes('new dev plan')) {
            event.preventDefault();
            setNewDevPlanOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setAddCourseOpen(false);
            setNewDevPlanOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-competency') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new assessment')) {
            event.preventDefault();
            setNewCompetencyAssessmentOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewCompetencyAssessmentOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-travel') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new visa application')) {
            event.preventDefault();
            setNewVisaApplicationOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewVisaApplicationOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-travel-approvals') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('request additional budget')) {
            event.preventDefault();
            setTravelBudgetAdjustmentOpen(true);
            return;
          }
          if (actionText.includes('reject') && !actionText.includes('booking')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const travelRef = row?.querySelector('td')?.textContent?.trim() || '';
            setSelectedTravelRef(travelRef);
            setTravelRejectionFormOpen(true);
            return;
          }
          if (actionText.includes('reject booking') || actionText.includes('cancel')) {
            event.preventDefault();
            setTravelRejectionFormOpen(false);
            setTravelBudgetAdjustmentOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-skynav') {
        const actionBtn = event.target.closest('button, a, [role="button"]');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('open skynav portal')) {
            event.preventDefault();
            window.open('https://sky-nav.net/', '_blank', 'noopener,noreferrer');
            return;
          }
        }
      }

      if (screenId === 's-expenses') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('submit expense')) {
            event.preventDefault();
            setSubmitExpenseClaimOpen(true);
            return;
          }
          if (actionText.includes('approve') && !actionText.includes('approve all') && !actionText.includes('batch approve')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const invoiceRef = row?.querySelector('td')?.textContent?.trim() || '';
            setSelectedInvoiceRef(invoiceRef);
            setInvoiceApprovalFormOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setInvoiceApprovalFormOpen(false);
            setSubmitExpenseClaimOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-comms') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new circular')) {
            event.preventDefault();
            setNewCircularOpen(true);
            return;
          }
          if (actionText.includes('new announcement')) {
            event.preventDefault();
            setNewAnnouncementOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewCircularOpen(false);
            setNewAnnouncementOpen(false);
            return;
          }
        }
      }

      const navEl = event.target.closest('[data-nav-screen]');
      if (!navEl || !root.contains(navEl)) return;
      event.preventDefault();
      const target = navEl.getAttribute('data-nav-screen');
      if (target) onNavigate(target);
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [screenId, activeTabIndex, onNavigate, newAllotmentOpen, newAdjustmentOpen, dmlcReviewOpen, scheduleInspectionOpen, newCorrectiveActionOpen, logDeficiencyOpen, reportIncidentOpen, newCampaignOpen]);

  useEffect(() => {
    if (screenId !== 's-mlc') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const dmlcHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('dmlc review form')
    );
    const dmlcCard = dmlcHeading?.closest('.card');
    const dmlcDivider =
      dmlcCard?.previousElementSibling?.classList?.contains('section-divider')
        ? dmlcCard.previousElementSibling
        : null;

    if (!dmlcCard) return;
    if (!dmlcReviewFormHtml) setDmlcReviewFormHtml(dmlcCard.innerHTML);
    dmlcCard.style.display = 'none';
    if (dmlcDivider) dmlcDivider.style.display = 'none';
  }, [screenId, activeTabIndex, dmlcReviewFormHtml]);

  useEffect(() => {
    if (screenId !== 's-mlc') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const scheduleHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('schedule new inspection')
    );
    const scheduleCard = scheduleHeading?.closest('.card');
    const scheduleDivider =
      scheduleCard?.previousElementSibling?.classList?.contains('section-divider')
        ? scheduleCard.previousElementSibling
        : null;

    if (!scheduleCard) return;
    if (!scheduleInspectionFormHtml) setScheduleInspectionFormHtml(scheduleCard.innerHTML);
    scheduleCard.style.display = 'none';
    if (scheduleDivider) scheduleDivider.style.display = 'none';
  }, [screenId, activeTabIndex, scheduleInspectionFormHtml]);

  useEffect(() => {
    if (screenId !== 's-mlc') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const correctiveActionHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('new corrective action')
    );
    const correctiveActionCard = correctiveActionHeading?.closest('.card');
    const correctiveActionDivider =
      correctiveActionCard?.previousElementSibling?.classList?.contains('section-divider')
        ? correctiveActionCard.previousElementSibling
        : null;

    if (!correctiveActionCard) return;
    if (!newCorrectiveActionFormHtml) setNewCorrectiveActionFormHtml(correctiveActionCard.innerHTML);
    correctiveActionCard.style.display = 'none';
    if (correctiveActionDivider) correctiveActionDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newCorrectiveActionFormHtml]);

  useEffect(() => {
    if (!['s-mlc', 's-flagpsc'].includes(screenId)) return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const logDefHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('log new crew deficiency')
    );
    const logDefCard = logDefHeading?.closest('.card');
    const logDefDivider =
      logDefCard?.previousElementSibling?.classList?.contains('section-divider')
        ? logDefCard.previousElementSibling
        : null;

    if (!logDefCard) return;
    if (!logDeficiencyFormHtml) setLogDeficiencyFormHtml(logDefCard.innerHTML);
    logDefCard.style.display = 'none';
    if (logDefDivider) logDefDivider.style.display = 'none';
  }, [screenId, activeTabIndex, logDeficiencyFormHtml]);

  useEffect(() => {
    if (screenId !== 's-safety') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const reportIncidentHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('report new incident')
    );
    const reportIncidentCard = reportIncidentHeading?.closest('.card');
    const reportIncidentDivider =
      reportIncidentCard?.previousElementSibling?.classList?.contains('section-divider')
        ? reportIncidentCard.previousElementSibling
        : null;

    if (!reportIncidentCard) return;
    if (!reportIncidentFormHtml) setReportIncidentFormHtml(reportIncidentCard.innerHTML);
    reportIncidentCard.style.display = 'none';
    if (reportIncidentDivider) reportIncidentDivider.style.display = 'none';
  }, [screenId, activeTabIndex, reportIncidentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-safety') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const campaignHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('launch new safety campaign')
    );
    const campaignCard = campaignHeading?.closest('.card');
    const campaignDivider =
      campaignCard?.previousElementSibling?.classList?.contains('section-divider')
        ? campaignCard.previousElementSibling
        : null;

    if (!campaignCard) return;
    if (!newCampaignFormHtml) setNewCampaignFormHtml(campaignCard.innerHTML);
    campaignCard.style.display = 'none';
    if (campaignDivider) campaignDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newCampaignFormHtml]);

  useEffect(() => {
    if (screenId !== 's-dpa') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const dpaAuditHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('schedule dpa audit')
    );
    const dpaAuditCard = dpaAuditHeading?.closest('.card');
    const dpaAuditDivider =
      dpaAuditCard?.previousElementSibling?.classList?.contains('section-divider')
        ? dpaAuditCard.previousElementSibling
        : null;

    if (!dpaAuditCard) return;
    if (!dpaAuditFormHtml) setDpaAuditFormHtml(dpaAuditCard.innerHTML);
    dpaAuditCard.style.display = 'none';
    if (dpaAuditDivider) dpaAuditDivider.style.display = 'none';
  }, [screenId, activeTabIndex, dpaAuditFormHtml]);

  useEffect(() => {
    if (screenId !== 's-dpa') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const dpaMessageHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('compose message to dpa')
    );
    const dpaMessageCard = dpaMessageHeading?.closest('.card');
    const dpaMessageDivider =
      dpaMessageCard?.previousElementSibling?.classList?.contains('section-divider')
        ? dpaMessageCard.previousElementSibling
        : null;

    if (!dpaMessageCard) return;
    if (!dpaMessageFormHtml) setDpaMessageFormHtml(dpaMessageCard.innerHTML);
    dpaMessageCard.style.display = 'none';
    if (dpaMessageDivider) dpaMessageDivider.style.display = 'none';
  }, [screenId, activeTabIndex, dpaMessageFormHtml]);

  useEffect(() => {
    if (screenId !== 's-perf') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const appraisalHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('submit performance appraisal')
    );
    const appraisalCard = appraisalHeading?.closest('.card');
    const appraisalDivider =
      appraisalCard?.previousElementSibling?.classList?.contains('section-divider')
        ? appraisalCard.previousElementSibling
        : null;

    if (!appraisalCard) return;
    if (!newAppraisalFormHtml) setNewAppraisalFormHtml(appraisalCard.innerHTML);
    appraisalCard.style.display = 'none';
    if (appraisalDivider) appraisalDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newAppraisalFormHtml]);

  useEffect(() => {
    if (screenId !== 's-perf') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const disciplinaryHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('log disciplinary action')
    );
    const disciplinaryCard = disciplinaryHeading?.closest('.card');
    const disciplinaryDivider =
      disciplinaryCard?.previousElementSibling?.classList?.contains('section-divider')
        ? disciplinaryCard.previousElementSibling
        : null;

    if (!disciplinaryCard) return;
    if (!newDisciplinaryRecordFormHtml) setNewDisciplinaryRecordFormHtml(disciplinaryCard.innerHTML);
    disciplinaryCard.style.display = 'none';
    if (disciplinaryDivider) disciplinaryDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newDisciplinaryRecordFormHtml]);

  useEffect(() => {
    if (screenId !== 's-retention') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const retentionHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('create retention program')
    );
    const retentionCard = retentionHeading?.closest('.card');
    const retentionDivider =
      retentionCard?.previousElementSibling?.classList?.contains('section-divider')
        ? retentionCard.previousElementSibling
        : null;

    if (!retentionCard) return;
    if (!newRetentionProgramFormHtml) setNewRetentionProgramFormHtml(retentionCard.innerHTML);
    retentionCard.style.display = 'none';
    if (retentionDivider) retentionDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newRetentionProgramFormHtml]);

  useEffect(() => {
    if (screenId !== 's-retention') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const exitInterviewHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('conduct exit interview')
    );
    const exitInterviewCard = exitInterviewHeading?.closest('.card');
    const exitInterviewDivider =
      exitInterviewCard?.previousElementSibling?.classList?.contains('section-divider')
        ? exitInterviewCard.previousElementSibling
        : null;

    if (!exitInterviewCard) return;
    if (!newExitInterviewFormHtml) setNewExitInterviewFormHtml(exitInterviewCard.innerHTML);
    exitInterviewCard.style.display = 'none';
    if (exitInterviewDivider) exitInterviewDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newExitInterviewFormHtml]);

  useEffect(() => {
    if (screenId !== 's-recruit') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const requisitionHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('create recruitment requisition')
    );
    const requisitionCard = requisitionHeading?.closest('.card');
    const requisitionDivider =
      requisitionCard?.previousElementSibling?.classList?.contains('section-divider')
        ? requisitionCard.previousElementSibling
        : null;

    if (!requisitionCard) return;
    if (!newRequisitionFormHtml) setNewRequisitionFormHtml(requisitionCard.innerHTML);
    requisitionCard.style.display = 'none';
    if (requisitionDivider) requisitionDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newRequisitionFormHtml]);

  useEffect(() => {
    if (screenId !== 's-training') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const addCourseHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('schedule training enrollment')
    );
    const addCourseCard = addCourseHeading?.closest('.card');
    const addCourseDivider =
      addCourseCard?.previousElementSibling?.classList?.contains('section-divider')
        ? addCourseCard.previousElementSibling
        : null;

    if (!addCourseCard) return;
    if (!addCourseFormHtml) setAddCourseFormHtml(addCourseCard.innerHTML);
    addCourseCard.style.display = 'none';
    if (addCourseDivider) addCourseDivider.style.display = 'none';
  }, [screenId, activeTabIndex, addCourseFormHtml]);

  useEffect(() => {
    if (screenId !== 's-training') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const devPlanHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('create development plan')
    );
    const devPlanCard = devPlanHeading?.closest('.card');
    const devPlanDivider =
      devPlanCard?.previousElementSibling?.classList?.contains('section-divider')
        ? devPlanCard.previousElementSibling
        : null;

    if (!devPlanCard) return;
    if (!newDevPlanFormHtml) setNewDevPlanFormHtml(devPlanCard.innerHTML);
    devPlanCard.style.display = 'none';
    if (devPlanDivider) devPlanDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newDevPlanFormHtml]);

  useEffect(() => {
    if (screenId !== 's-competency') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const competencyHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('conduct competency assessment')
    );
    const competencyCard = competencyHeading?.closest('.card');
    const competencyDivider =
      competencyCard?.previousElementSibling?.classList?.contains('section-divider')
        ? competencyCard.previousElementSibling
        : null;

    if (!competencyCard) return;
    if (!newCompetencyAssessmentFormHtml) setNewCompetencyAssessmentFormHtml(competencyCard.innerHTML);
    competencyCard.style.display = 'none';
    if (competencyDivider) competencyDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newCompetencyAssessmentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-travel') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const visaAppHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('visa application form')
    );
    const visaAppCard = visaAppHeading?.closest('.card');
    const visaAppDivider =
      visaAppCard?.previousElementSibling?.classList?.contains('section-divider')
        ? visaAppCard.previousElementSibling
        : null;

    if (!visaAppCard) return;
    if (!newVisaApplicationFormHtml) setNewVisaApplicationFormHtml(visaAppCard.innerHTML);
    visaAppCard.style.display = 'none';
    if (visaAppDivider) visaAppDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newVisaApplicationFormHtml]);

  useEffect(() => {
    if (screenId !== 's-travel-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const rejectionHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('travel rejection form')
    );
    const rejectionCard = rejectionHeading?.closest('.card');
    const rejectionDivider =
      rejectionCard?.previousElementSibling?.classList?.contains('section-divider')
        ? rejectionCard.previousElementSibling
        : null;

    if (!rejectionCard) return;
    if (!travelRejectionFormHtml) setTravelRejectionFormHtml(rejectionCard.innerHTML);
    rejectionCard.style.display = 'none';
    if (rejectionDivider) rejectionDivider.style.display = 'none';
  }, [screenId, activeTabIndex, travelRejectionFormHtml]);

  useEffect(() => {
    if (screenId !== 's-travel-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const budgetAdjustmentHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('adjust vessel travel budget')
    );
    const budgetAdjustmentCard = budgetAdjustmentHeading?.closest('.card');
    const budgetAdjustmentDivider =
      budgetAdjustmentCard?.previousElementSibling?.classList?.contains('section-divider')
        ? budgetAdjustmentCard.previousElementSibling
        : null;

    if (!budgetAdjustmentCard) return;
    if (!travelBudgetAdjustmentFormHtml) setTravelBudgetAdjustmentFormHtml(budgetAdjustmentCard.innerHTML);
    budgetAdjustmentCard.style.display = 'none';
    if (budgetAdjustmentDivider) budgetAdjustmentDivider.style.display = 'none';
  }, [screenId, activeTabIndex, travelBudgetAdjustmentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-expenses') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const invoiceApprovalHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('invoice approval action')
    );
    const invoiceApprovalCard = invoiceApprovalHeading?.closest('.card');
    const invoiceApprovalDivider =
      invoiceApprovalCard?.previousElementSibling?.classList?.contains('section-divider')
        ? invoiceApprovalCard.previousElementSibling
        : null;

    if (!invoiceApprovalCard) return;
    if (!invoiceApprovalFormHtml) setInvoiceApprovalFormHtml(invoiceApprovalCard.innerHTML);
    invoiceApprovalCard.style.display = 'none';
    if (invoiceApprovalDivider) invoiceApprovalDivider.style.display = 'none';
  }, [screenId, activeTabIndex, invoiceApprovalFormHtml]);

  useEffect(() => {
    if (screenId !== 's-expenses') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const submitExpenseHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('submit expense claim')
    );
    const submitExpenseCard = submitExpenseHeading?.closest('.card');
    const submitExpenseDivider =
      submitExpenseCard?.previousElementSibling?.classList?.contains('section-divider')
        ? submitExpenseCard.previousElementSibling
        : null;

    if (!submitExpenseCard) return;
    if (!submitExpenseClaimFormHtml) setSubmitExpenseClaimFormHtml(submitExpenseCard.innerHTML);
    submitExpenseCard.style.display = 'none';
    if (submitExpenseDivider) submitExpenseDivider.style.display = 'none';
  }, [screenId, activeTabIndex, submitExpenseClaimFormHtml]);

  useEffect(() => {
    if (screenId !== 's-rejection-reports') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const aiPatternHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('ai rejection pattern analysis')
    );
    const aiPatternCard = aiPatternHeading?.closest('.card');
    const aiPatternDivider =
      aiPatternCard?.previousElementSibling?.classList?.contains('section-divider')
        ? aiPatternCard.previousElementSibling
        : null;

    if (!aiPatternCard) return;
    aiPatternCard.style.display = 'none';
    if (aiPatternDivider) aiPatternDivider.style.display = 'none';
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-mlc') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      let iconClass = '';
      let label = '';

      if (lowerText.includes('new corrective action')) {
        iconClass = 'fa-screwdriver-wrench';
        label = 'New Corrective Action';
      } else if (lowerText.includes('schedule inspection')) {
        iconClass = 'fa-calendar-plus';
        label = 'Schedule Inspection';
      } else if (lowerText.includes('add dmlc item')) {
        iconClass = 'fa-clipboard-check';
        label = 'Add DMLC Item';
      } else if (lowerText.includes('log deficiency')) {
        iconClass = 'fa-clipboard-list';
        label = 'Log Deficiency';
      }

      if (!iconClass || !label) return;
      btn.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${label}`;
    });
  }, [screenId, activeTabIndex, newCorrectiveActionOpen, scheduleInspectionOpen]);

  useEffect(() => {
    if (screenId !== 's-safety') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      let iconClass = '';
      let label = '';

      if (lowerText.includes('new campaign')) {
        iconClass = 'fa-bullhorn';
        label = 'New Campaign';
      } else if (lowerText.includes('report incident')) {
        iconClass = 'fa-triangle-exclamation';
        label = 'Report Incident';
      }

      if (!iconClass || !label) return;
      btn.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${label}`;
    });
  }, [screenId, activeTabIndex, newCampaignOpen, reportIncidentOpen]);

  useEffect(() => {
    if (screenId !== 's-perf') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (lowerText.includes('new appraisal')) {
        btn.textContent = '+ New Appraisal';
      } else if (lowerText.includes('new record')) {
        btn.textContent = '+ New Record';
      }
    });
  }, [screenId, activeTabIndex, newAppraisalOpen, newDisciplinaryRecordOpen]);

  useEffect(() => {
    if (screenId !== 's-retention') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (lowerText.includes('new program')) {
        btn.textContent = '+ New Program';
      } else if (lowerText.includes('new exit interview')) {
        btn.textContent = '+ New Exit Interview';
      }
    });
  }, [screenId, activeTabIndex, newRetentionProgramOpen, newExitInterviewOpen]);

  useEffect(() => {
    if (screenId !== 's-recruit') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (lowerText.includes('new requisition')) {
        btn.textContent = '+ New Requisition';
      }
    });
  }, [screenId, activeTabIndex, newRequisitionOpen]);

  useEffect(() => {
    if (screenId !== 's-training') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (lowerText.includes('add course')) {
        btn.textContent = '+ Add Course';
      } else if (lowerText.includes('new dev plan')) {
        btn.textContent = '+ New Dev Plan';
      }
    });
  }, [screenId, activeTabIndex, addCourseOpen, newDevPlanOpen]);

  useEffect(() => {
    if (screenId !== 's-competency') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (lowerText.includes('new assessment')) {
        btn.textContent = '+ New Assessment';
      }
    });
  }, [screenId, activeTabIndex, newCompetencyAssessmentOpen]);

  useEffect(() => {
    if (!['s-expenses', 's-tasks'].includes(screenId)) return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const plusIcon = btn.querySelector('i[class*="fa-plus"]');
      if (!plusIcon) return;

      const rawLabel = String(btn.textContent || '');
      const normalizedLabel = rawLabel.replace(/^\s*\+\s*/, '').replace(/\s{2,}/g, ' ').trim();
      if (!normalizedLabel || normalizedLabel === rawLabel.trim()) return;

      const iconClass = plusIcon.getAttribute('class') || 'fa-solid fa-plus';
      btn.innerHTML = `<i class="${iconClass}"></i> ${normalizedLabel}`;
    });
  }, [screenId, activeTabIndex, submitExpenseClaimOpen]);

  useEffect(() => {
    if (screenId !== 's-travel') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (lowerText.includes('new visa application')) {
        btn.textContent = '+ New Visa Application';
      }
    });
  }, [screenId, activeTabIndex, newVisaApplicationOpen]);

  useEffect(() => {
    if (screenId !== 's-flagpsc') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      if (!lowerText.includes('log deficiency')) return;
      btn.innerHTML = '<i class="fa-solid fa-clipboard-list"></i> Log Deficiency';
    });
  }, [screenId, activeTabIndex, logDeficiencyOpen]);

  useEffect(() => {
    if (screenId !== 's-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const formHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('approval action form')
    );
    const formCard = formHeading?.closest('.card');
    const formDivider =
      formCard?.previousElementSibling?.classList?.contains('section-divider')
        ? formCard.previousElementSibling
        : null;

    if (!formCard) return;

    // Keep source form hidden in panel and render it inside modal popup.
    if (!approvalFormHtml) setApprovalFormHtml(formCard.innerHTML);
    formCard.style.display = 'none';
    if (formDivider) formDivider.style.display = 'none';
  }, [screenId, activeTabIndex, approvalFormHtml]);

  useEffect(() => {
    if (screenId !== 's-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const crewChangeHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('new crew change request')
    );
    const crewChangeCard = crewChangeHeading?.closest('.card');
    const crewChangeDivider =
      crewChangeCard?.previousElementSibling?.classList?.contains('section-divider')
        ? crewChangeCard.previousElementSibling
        : null;

    if (!crewChangeCard) return;

    if (!crewChangeFormHtml) setCrewChangeFormHtml(crewChangeCard.innerHTML);
    crewChangeCard.style.display = 'none';
    if (crewChangeDivider) crewChangeDivider.style.display = 'none';
  }, [screenId, activeTabIndex, crewChangeFormHtml]);

  useEffect(() => {
    if (screenId !== 's-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    const newCrewChangeBtn = actionButtons.find((btn) =>
      String(btn.textContent || '').toLowerCase().includes('new crew change')
    );
    if (!newCrewChangeBtn) return;

    const label = String(newCrewChangeBtn.textContent || '');
    const normalizedLabel = label.replace(/^\s*\+\s*/, '').replace(/\s{2,}/g, ' ').trim();
    if (normalizedLabel && normalizedLabel !== label.trim()) {
      newCrewChangeBtn.innerHTML = `<i class="fa-solid fa-right-left"></i> ${normalizedLabel}`;
    }
  }, [screenId, activeTabIndex, crewChangeFormOpen]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const gapResolutionHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('gap resolution planning')
    );
    const gapResolutionCard = gapResolutionHeading?.closest('.card');
    const gapResolutionDivider =
      gapResolutionCard?.previousElementSibling?.classList?.contains('section-divider')
        ? gapResolutionCard.previousElementSibling
        : null;

    if (!gapResolutionCard) return;

    if (!gapResolutionFormHtml) setGapResolutionFormHtml(gapResolutionCard.innerHTML);
    gapResolutionCard.style.display = 'none';
    if (gapResolutionDivider) gapResolutionDivider.style.display = 'none';
  }, [screenId, activeTabIndex, gapResolutionFormHtml]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    const aiGapAnalysisBtn = actionButtons.find((btn) =>
      String(btn.textContent || '').toLowerCase().includes('ai gap analysis')
    );
    if (!aiGapAnalysisBtn) return;
    const actionsContainer = aiGapAnalysisBtn.parentElement;
    if (!actionsContainer) return;

    const existingTriggerBtn = actionsContainer.querySelector('button[data-gap-resolution-trigger="true"]');
    if (existingTriggerBtn) return;

    const triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.className = 'tbtn pri';
    triggerBtn.setAttribute('data-gap-resolution-trigger', 'true');
    triggerBtn.innerHTML = '<i class="fa-solid fa-clipboard-check"></i> Add Gap Resolution';
    actionsContainer.insertBefore(triggerBtn, aiGapAnalysisBtn);
  }, [screenId, activeTabIndex, gapResolutionOpen]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const filterHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('crew search')
    );
    const filterCard = filterHeading?.closest('.card');
    const filterDivider =
      filterCard?.nextElementSibling?.classList?.contains('section-divider')
        ? filterCard.nextElementSibling
        : null;

    if (!filterCard) return;
    filterCard.style.display = 'none';
    if (filterDivider) filterDivider.style.display = 'none';
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-contracts') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const contractHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('new manning agency contract')
    );
    const contractCard = contractHeading?.closest('.card');
    const contractDivider =
      contractCard?.previousElementSibling?.classList?.contains('section-divider')
        ? contractCard.previousElementSibling
        : null;

    if (!contractCard) return;
    if (!newContractFormHtml) setNewContractFormHtml(contractCard.innerHTML);
    contractCard.style.display = 'none';
    if (contractDivider) contractDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newContractFormHtml]);

  useEffect(() => {
    if (screenId !== 's-contracts') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      let iconClass = '';
      let label = '';

      if (lowerText.includes('new contract')) {
        iconClass = 'fa-file-signature';
        label = 'New Contract';
      } else if (lowerText.includes('new cba')) {
        iconClass = 'fa-scale-balanced';
        label = 'New CBA';
      } else if (lowerText.includes('new template')) {
        iconClass = 'fa-file-lines';
        label = 'New Template';
      }

      if (!iconClass || !label) return;
      btn.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${label}`;
    });
  }, [screenId, activeTabIndex, newContractOpen]);

  useEffect(() => {
    if (screenId !== 's-wages') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const allotmentHeading = headingEls.find((el) => {
      const text = String(el.textContent || '').toLowerCase();
      return text.includes('new / edit allotment') || text.includes('new/edit allotment');
    });
    const allotmentCard = allotmentHeading?.closest('.card');
    const allotmentDivider =
      allotmentCard?.previousElementSibling?.classList?.contains('section-divider')
        ? allotmentCard.previousElementSibling
        : null;

    if (!allotmentCard) return;
    if (!newAllotmentFormHtml) setNewAllotmentFormHtml(allotmentCard.innerHTML);
    allotmentCard.style.display = 'none';
    if (allotmentDivider) allotmentDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newAllotmentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-wages') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const adjustmentHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('submit wage adjustment')
    );
    const adjustmentCard = adjustmentHeading?.closest('.card');
    const adjustmentDivider =
      adjustmentCard?.previousElementSibling?.classList?.contains('section-divider')
        ? adjustmentCard.previousElementSibling
        : null;

    if (!adjustmentCard) return;
    if (!newAdjustmentFormHtml) setNewAdjustmentFormHtml(adjustmentCard.innerHTML);
    adjustmentCard.style.display = 'none';
    if (adjustmentDivider) adjustmentDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newAdjustmentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const editHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('edit crew profile')
    );
    const editCard = editHeading?.closest('.card');
    const editDivider =
      editCard?.previousElementSibling?.classList?.contains('section-divider')
        ? editCard.previousElementSibling
        : null;

    if (!editCard) return;

    if (!editCrewProfileFormHtml) setEditCrewProfileFormHtml(editCard.innerHTML);
    editCard.style.display = 'none';
    if (editDivider) editDivider.style.display = 'none';
  }, [screenId, activeTabIndex, editCrewProfileFormHtml]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const uploadHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('upload new document')
    );
    const uploadCard = uploadHeading?.closest('.card');
    const uploadDivider =
      uploadCard?.previousElementSibling?.classList?.contains('section-divider')
        ? uploadCard.previousElementSibling
        : null;

    if (!uploadCard) return;

    if (!uploadDocumentFormHtml) setUploadDocumentFormHtml(uploadCard.innerHTML);
    uploadCard.style.display = 'none';
    if (uploadDivider) uploadDivider.style.display = 'none';
  }, [screenId, activeTabIndex, uploadDocumentFormHtml]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;

    const roleStripLabels = ['md director', 'fleet director', 'hr director', 'dpa', 'safety/qhse', 'technical', 'crewing manager', 'co / sr co', 'manning agents', 'port agents'];
    const candidateContainers = Array.from(root.querySelectorAll('div'));

    candidateContainers.forEach((container) => {
      const badges = Array.from(container.querySelectorAll(':scope > span.b'));
      if (badges.length < 4) return;
      const badgeTexts = badges.map((badge) => String(badge.textContent || '').toLowerCase().trim());
      const matchedCount = badgeTexts.filter((text) =>
        roleStripLabels.some((label) => text.includes(label))
      ).length;
      if (matchedCount >= 4) {
        container.style.display = 'none';
      }
    });
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-onboard') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const reliefHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('plan crew relief')
    );
    const reliefCard = reliefHeading?.closest('.card');
    const reliefDivider =
      reliefCard?.previousElementSibling?.classList?.contains('section-divider')
        ? reliefCard.previousElementSibling
        : null;

    if (!reliefCard) return;

    if (!planReliefFormHtml) setPlanReliefFormHtml(reliefCard.innerHTML);
    reliefCard.style.display = 'none';
    if (reliefDivider) reliefDivider.style.display = 'none';
  }, [screenId, activeTabIndex, planReliefFormHtml]);

  useEffect(() => {
    if (screenId !== 's-onboard') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const welfareHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('submit welfare concern')
    );
    const welfareCard = welfareHeading?.closest('.card');
    const welfareDivider =
      welfareCard?.previousElementSibling?.classList?.contains('section-divider')
        ? welfareCard.previousElementSibling
        : null;

    if (!welfareCard) return;

    if (!welfareConcernFormHtml) setWelfareConcernFormHtml(welfareCard.innerHTML);
    welfareCard.style.display = 'none';
    if (welfareDivider) welfareDivider.style.display = 'none';
  }, [screenId, activeTabIndex, welfareConcernFormHtml]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const actionText = String(btn.textContent || '').toLowerCase().trim();
      if (actionText.includes('add vessel')) {
        btn.style.display = 'none';
      }
    });

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const addVesselHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('add vessel to fleet')
    );
    const addVesselCard = addVesselHeading?.closest('.card');
    const addVesselDivider =
      addVesselCard?.previousElementSibling?.classList?.contains('section-divider')
        ? addVesselCard.previousElementSibling
        : null;

    if (!addVesselCard) return;
    addVesselCard.style.display = 'none';
    if (addVesselDivider) addVesselDivider.style.display = 'none';
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (!approvalFormOpen || screenId !== 's-approvals') return;
    const modalBody = modalBodyRef.current;
    if (!modalBody) return;

    const selectApprovalField = modalBody.querySelector('select.fi');
    if (selectApprovalField && selectedApprovalId) {
      const matchingOption = Array.from(selectApprovalField.options || []).find((opt) =>
        String(opt.textContent || '').includes(selectedApprovalId)
      );
      if (matchingOption) selectApprovalField.value = matchingOption.value;
    }
  }, [approvalFormOpen, screenId, selectedApprovalId, approvalFormHtml]);

  useEffect(() => {
    if (!travelRejectionFormOpen || screenId !== 's-travel-approvals') return;
    const modalBody = modalBodyRef.current;
    if (!modalBody) return;

    const selectRefField = modalBody.querySelector('select.fi');
    if (selectRefField && selectedTravelRef) {
      const matchingOption = Array.from(selectRefField.options || []).find((opt) =>
        String(opt.textContent || '').includes(selectedTravelRef)
      );
      if (matchingOption) selectRefField.value = matchingOption.value;
    }
  }, [travelRejectionFormOpen, screenId, selectedTravelRef, travelRejectionFormHtml]);

  useEffect(() => {
    if (!invoiceApprovalFormOpen || screenId !== 's-expenses') return;
    const modalBody = modalBodyRef.current;
    if (!modalBody) return;

    const selectInvoiceField = modalBody.querySelector('select.fi');
    if (selectInvoiceField && selectedInvoiceRef) {
      const matchingOption = Array.from(selectInvoiceField.options || []).find((opt) =>
        String(opt.textContent || '').includes(selectedInvoiceRef)
      );
      if (matchingOption) selectInvoiceField.value = matchingOption.value;
    }
  }, [invoiceApprovalFormOpen, screenId, selectedInvoiceRef, invoiceApprovalFormHtml]);

  useEffect(() => {
    if (screenId !== 's-comms') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const circularHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('issue fleet circular')
    );
    const circularCard = circularHeading?.closest('.card');
    const circularDivider =
      circularCard?.previousElementSibling?.classList?.contains('section-divider')
        ? circularCard.previousElementSibling
        : null;

    if (!circularCard) return;
    if (!newCircularFormHtml) setNewCircularFormHtml(circularCard.innerHTML);
    circularCard.style.display = 'none';
    if (circularDivider) circularDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newCircularFormHtml]);

  useEffect(() => {
    if (screenId !== 's-comms') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const announcementHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('post announcement')
    );
    const announcementCard = announcementHeading?.closest('.card');
    const announcementDivider =
      announcementCard?.previousElementSibling?.classList?.contains('section-divider')
        ? announcementCard.previousElementSibling
        : null;

    if (!announcementCard) return;
    if (!newAnnouncementFormHtml) setNewAnnouncementFormHtml(announcementCard.innerHTML);
    announcementCard.style.display = 'none';
    if (announcementDivider) announcementDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newAnnouncementFormHtml]);

  const anyFormModalOpen = approvalFormOpen || crewFormOpen || crewChangeFormOpen
    || editCrewProfileOpen || uploadDocumentOpen || planReliefOpen || welfareConcernOpen
    || gapResolutionOpen || newContractOpen || newAllotmentOpen || newAdjustmentOpen
    || dmlcReviewOpen || scheduleInspectionOpen || newCorrectiveActionOpen || logDeficiencyOpen
    || reportIncidentOpen || newCampaignOpen || dpaAuditOpen || dpaMessageOpen
    || newAppraisalOpen || newDisciplinaryRecordOpen || newRetentionProgramOpen
    || newExitInterviewOpen || newRequisitionOpen || addCourseOpen || newDevPlanOpen
    || newCompetencyAssessmentOpen || newVisaApplicationOpen || travelRejectionFormOpen
    || travelBudgetAdjustmentOpen || invoiceApprovalFormOpen || submitExpenseClaimOpen
    || newCircularOpen || newAnnouncementOpen;

  useEffect(() => {
    const portalRoot = document.querySelector('.crewing-supt-portal');
    if (!anyFormModalOpen) {
      document.body.classList.remove('supt-form-modal-open');
      portalRoot?.classList.remove('supt-form-modal-open');
      return undefined;
    }
    document.body.classList.add('supt-form-modal-open');
    portalRoot?.classList.add('supt-form-modal-open');
    return () => {
      document.body.classList.remove('supt-form-modal-open');
      portalRoot?.classList.remove('supt-form-modal-open');
    };
  }, [anyFormModalOpen]);

  useEffect(() => {
    const normalizePlusButtonLabels = (container) => {
      if (!container) return;
      const buttons = container.querySelectorAll('button.tbtn');
      buttons.forEach((button) => {
        if (!button.querySelector('i.fa-plus')) return;
        button.childNodes.forEach((node) => {
          if (node.nodeType !== Node.TEXT_NODE) return;
          const original = node.textContent || '';
          const normalized = original.replace(/^(\s*)\+\s+/, '$1');
          if (normalized !== original) {
            node.textContent = normalized;
          }
        });
      });
    };

    normalizePlusButtonLabels(panelRef.current);
    normalizePlusButtonLabels(modalBodyRef.current);
  }, [screenId, activeTabIndex, anyFormModalOpen]);

  /** Match HR Director Portal: custom dropdown UI for single-select fields */
  useEffect(() => {
    const root = document.querySelector('.crewing-supt-portal');
    if (!root) return undefined;

    const nativeSelects = Array.from(root.querySelectorAll('select.fi, select.fc, select.fsel')).filter((el) => !el.multiple);
    const createdShells = [];

    const closeAllSelectMenus = () => {
      root.querySelectorAll('.portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
      });
    };

    nativeSelects.forEach((select) => {
      select.classList.add('native-select-hidden');

      const existingShell = select.nextElementSibling;
      if (existingShell && existingShell.classList.contains('portal-select-shell')) {
        existingShell.remove();
      }

      const shell = document.createElement('div');
      shell.className = `portal-select-shell ${select.classList.contains('fsel') ? 'compact' : 'field'}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'portal-select-trigger-label';
      triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'portal-select-trigger-icon';
      triggerIcon.textContent = '▾';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'portal-select-menu';
      bindCustomSelectMenuScroll(menu);

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `portal-select-option ${option.selected ? 'selected' : ''}`;
        optionButton.textContent = option.text;

        optionButton.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((nativeOption) => {
            nativeOption.selected = nativeOption.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionButton.classList.add('selected');
          shell.classList.remove('open');
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionButton);
      });

      shell.appendChild(menu);
      trigger.addEventListener('click', () => {
        const isOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!isOpen) {
          shell.classList.add('open');
        }
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    });

    const handleDocumentClick = (event) => {
      if (!event.target.closest('.portal-select-shell')) {
        closeAllSelectMenus();
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
      createdShells.forEach((shell) => shell.remove());
      nativeSelects.forEach((select) => select.classList.remove('native-select-hidden'));
    };
  }, [
    screenId,
    activeTabIndex,
    anyFormModalOpen,
    approvalFormHtml,
    crewChangeFormHtml,
    editCrewProfileFormHtml,
    uploadDocumentFormHtml,
    planReliefFormHtml,
    welfareConcernFormHtml,
    gapResolutionFormHtml,
    newContractFormHtml,
    newAllotmentFormHtml,
    newAdjustmentFormHtml,
    dmlcReviewFormHtml,
    scheduleInspectionFormHtml,
    newCorrectiveActionFormHtml,
    logDeficiencyFormHtml,
    reportIncidentFormHtml,
    newCampaignFormHtml,
    newCircularFormHtml,
    newAnnouncementFormHtml,
    selectedApprovalId,
  ]);

  if (!structure) return null;

  if (screenId === 's-gantt') {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div className="tabs">
          <button type="button" className={`tb ${ganttView === 'vessel' ? 'active' : ''}`} onClick={() => setGanttView('vessel')}>Vessel-Wise View</button>
          <button type="button" className={`tb ${ganttView === 'officer' ? 'active' : ''}`} onClick={() => setGanttView('officer')}>Operations Desk View</button>
          <button type="button" className={`tb ${ganttView === 'timeline' ? 'active' : ''}`} onClick={() => setGanttView('timeline')}>Rotation Timeline</button>
          <button type="button" className={`tb ${ganttView === 'gap' ? 'active' : ''}`} onClick={() => setGanttView('gap')}>Gap Analysis</button>
          <button type="button" className={`tb ${ganttView === 'intervention' ? 'active' : ''}`} onClick={() => setGanttView('intervention')}>Intervention Log</button>
        </div>

        {ganttView === 'vessel' ? (
          <div className="card">
            <div className="ch">
              <h3>Fleet Rotation Gantt — Vessel Wise</h3>
              <div className="ca">
                <button type="button" className="tbtn"><i className="fa-solid fa-filter" /> Filter Vessel</button>
                <button type="button" className="tbtn brand"><i className="fa-solid fa-robot" /> AI Optimize</button>
                <button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 900 }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ width: 180, fontSize: 11, fontWeight: 700, color: 'var(--text2)' }}>VESSEL / RANK</div>
                  <div style={{ flex: 1, display: 'flex' }}>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>MAY</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>JUN</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>JUL</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>AUG</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>SEP</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>OCT</div>
                  </div>
                </div>

                <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Meridian Star</div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. R. D'Souza</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '33%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>R. D'Souza (→Jul)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. L. Costa</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '50%', marginLeft: '33%', background: 'linear-gradient(90deg,#1a8fe3,#1565c0)' }}>L. Costa (Jul→Oct)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/O — M. Rahman</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '55%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>M. Rahman (→Aug)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — V. Novik</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '25%', background: 'linear-gradient(90deg,#f39c12,#e67e22)' }}>V. Novik (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: 8 }} /></div></div></div>

                <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Coral Pioneer</div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — A. Fjord</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '66%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>A. Fjord (→Sep)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — VACANT</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}><i className="fa-solid fa-exclamation-circle" /> GAP — No reliever assigned</div></div></div>

                <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Northern Crest</div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — EMERGENCY</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}><i className="fa-solid fa-triangle-exclamation" /> Emergency repatriation — needs immediate replacement</div></div></div>
              </div>
            </div>
            <hr className="section-divider" />
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#2ecc71' }} /> On Board</span>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#1a8fe3' }} /> Reliever Assigned</span>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#f39c12' }} /> Approaching End</span>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#e84545' }} /> Gap / Emergency</span>
            </div>
          </div>
        ) : null}

        {ganttView === 'officer' ? (
          <div className="card">
            <h3>Operations Desk View</h3>
            <div className="tw">
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                <tbody>
                  <tr style={{ background: 'var(--navy3)' }}>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Desk Lead</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Vessels</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>CCs (30d)</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Pending</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Overdue</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Workload</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th>
                  </tr>
                  <tr>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Nadia Verma</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Meridian Star, Coral Pioneer, Northern Crest</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>1</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-orange">High</span></td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Managing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {ganttView === 'timeline' ? (
          <div className="card">
            <h3>Rotation Timeline</h3>
            <div className="tw">
              <table style={{ width: '100%', marginTop: 10 }}>
                <thead>
                  <tr><th>Vessel</th><th>Rank</th><th>Current</th><th>Sign-On</th><th>Contract End</th><th>Reliever</th><th>Status</th><th>Days</th></tr>
                </thead>
                <tbody>
                  <tr><td>MV Meridian Star</td><td>Master</td><td>Capt. R. D'Souza</td><td>01-Jan-26</td><td>01-Jul-26</td><td>Capt. L. Costa</td><td><span className="b b-green">Available</span></td><td>54</td></tr>
                  <tr><td>MV Meridian Star</td><td>C/E</td><td>V. Novik</td><td>15-Feb-26</td><td>15-Aug-26</td><td>—</td><td><span className="b b-red">Not Assigned</span></td><td>99</td></tr>
                  <tr><td>MV Coral Pioneer</td><td>C/E</td><td>—</td><td>—</td><td>—</td><td>D. Han</td><td><span className="b b-gold">In Process</span></td><td>Vacant</td></tr>
                  <tr><td>MV Northern Crest</td><td>2/O</td><td>K. Ito</td><td>01-Oct-25</td><td>01-Apr-26</td><td>S. Karim</td><td><span className="b b-green">Confirmed</span></td><td><span className="b b-red">Overdue</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {ganttView === 'gap' ? (
          <div className="card">
            <h3>Gap Analysis</h3>
            <div className="tw">
              <table style={{ width: '100%', marginTop: 10 }}>
                <thead>
                  <tr><th>Vessel</th><th>Rank</th><th>Gap Type</th><th>Severity</th><th>Days</th><th>Impact</th><th>Recommendation</th><th>Action</th></tr>
                </thead>
                <tbody>
                  <tr><td>MV Northern Crest</td><td>Master</td><td>Unplanned</td><td>Critical</td><td>3</td><td>Ops halted</td><td>Capt. L. Costa available — assign now</td><td><button type="button" className="tbtn danger"><i className="fa-solid fa-triangle-exclamation" /> URGENT</button></td></tr>
                  <tr><td>MV Coral Pioneer</td><td>C/E</td><td>Contract End</td><td>High</td><td>0</td><td>Engine risk</td><td>D. Han 94% match</td><td><button type="button" className="tbtn green"><i className="fa-solid fa-check" /> Approve CC</button></td></tr>
                  <tr><td>MV Meridian Star</td><td>2/O</td><td>Overdue</td><td>Medium</td><td>37</td><td>Fatigue risk</td><td>S. Karim confirmed, flights booked</td><td><button type="button" className="tbtn green"><i className="fa-solid fa-check-double" /> Complete</button></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {ganttView === 'intervention' ? (
          <div className="card">
            <h3>Intervention Log</h3>
            <p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Log of superintendent-level interventions — plan changes, overrides, and emergency actions.</p>
          </div>
        ) : null}
      </div>
    );
  }

  if (!structure.hasTabs) {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div dangerouslySetInnerHTML={{ __html: stripInfoRows(structure.content || '') }} />
      </div>
    );
  }

  const { tabs = [], panels = [] } = structure;
  const hiddenTabIndexes = new Set();
  if (screenId === 's-fleet') {
    tabs
      .filter((tab) => decodeHtml(tab.label).toLowerCase().includes('vessel manning'))
      .forEach((tab) => hiddenTabIndexes.add(tab.index));
  }
  if (screenId === 's-crew-profiles') {
    const blockedCrewProfileTabs = new Set(['profile view', 'documents', 'service history']);
    tabs
      .filter((tab) => blockedCrewProfileTabs.has(decodeHtml(tab.label).toLowerCase().trim()))
      .forEach((tab) => hiddenTabIndexes.add(tab.index));
  }
  const visibleTabs = tabs.filter((tab) => !hiddenTabIndexes.has(tab.index));
  const visiblePanels = panels.filter((panel) => !hiddenTabIndexes.has(panel.index));

  return (
    <div className="screen active" id={screenId} ref={panelRef}>
      {structure.header ? (
        <div dangerouslySetInnerHTML={{ __html: stripInfoRows(structure.header) }} />
      ) : null}

      {screenId !== 's-crew-profiles' ? (
        <div className="tabs">
          {visibleTabs.map((tab) => (
            <button
              key={`${tab.group}-${tab.index}`}
              type="button"
              className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
              onClick={() => setActiveTabIndex(tab.index)}
            >
              {decodeHtml(tab.label)}
            </button>
          ))}
        </div>
      ) : null}

      {visiblePanels.map((panel) => (
        <div
          key={panel.id}
          className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
          data-tg={panel.group}
          id={panel.id}
          dangerouslySetInnerHTML={{ __html: stripInfoRows(panel.html) }}
        />
      ))}

      <SuptFormModal
        open={screenId === 's-approvals' && approvalFormOpen && !!approvalFormHtml}
        onClose={() => setApprovalFormOpen(false)}
        title="Approval Action Form"
        iconClass="fa-solid fa-clipboard-check"
        closeLabel="Close approval form"
        bodyRef={modalBodyRef}
      >
        <div dangerouslySetInnerHTML={{ __html: approvalFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-crew-profiles' && crewFormOpen}
        onClose={() => setCrewFormOpen(false)}
        title="Add New Crew"
        iconClass="fa-solid fa-user-plus"
        closeLabel="Close add new crew form"
      >
        <div>
              <div className="form-row">
                <div className="fg">
                  <label className="fl">Name / ID</label>
                  <input type="text" className="fi" placeholder="Search by name, ID or CDC number" />
                </div>
                <div className="fg">
                  <label className="fl">Rank</label>
                  <select className="fi">
                    <option>All Ranks</option>
                    <option>Master</option>
                    <option>C/O</option>
                    <option>2/O</option>
                    <option>3/O</option>
                    <option>C/E</option>
                    <option>2/E</option>
                    <option>3/E</option>
                    <option>ETO</option>
                    <option>AB</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Vessel</label>
                  <select className="fi">
                    <option>All Vessels</option>
                    <option>MV Pacific Star</option>
                    <option>MT Horizon</option>
                    <option>MV Atlas</option>
                    <option>MT Voyager</option>
                    <option>In Pool</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="fg">
                  <label className="fl">Nationality</label>
                  <select className="fi">
                    <option>All</option>
                    <option>Filipino</option>
                    <option>Indian</option>
                    <option>Ukrainian</option>
                    <option>Russian</option>
                    <option>Indonesian</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Status</label>
                  <select className="fi">
                    <option>All</option>
                    <option>On Board</option>
                    <option>In Pool</option>
                    <option>On Leave</option>
                    <option>Pre-Deployment</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Department</label>
                  <select className="fi">
                    <option>All</option>
                    <option>Deck</option>
                    <option>Engine</option>
                    <option>Catering</option>
                    <option>Navigation</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="fg">
                  <label className="fl">Contract Expiry</label>
                  <select className="fi">
                    <option>All</option>
                    <option>Expiring 30 days</option>
                    <option>Expiring 60 days</option>
                    <option>Expiring 90 days</option>
                    <option>Expired</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Certificate Status</label>
                  <select className="fi">
                    <option>All</option>
                    <option>All Valid</option>
                    <option>Expiring Soon</option>
                    <option>Expired Certs</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Performance Rating</label>
                  <select className="fi">
                    <option>All</option>
                    <option>4.5+ Excellent</option>
                    <option>4.0+ Good</option>
                    <option>3.0+ Satisfactory</option>
                    <option>Below 3.0</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button type="button" className="tbtn pri">
                  <i className="fa-solid fa-floppy-disk" /> Save Crew
                </button>
                <button type="button" className="tbtn blue">
                  <i className="fa-solid fa-file-import" /> Bulk Import
                </button>
                <button type="button" className="tbtn" onClick={() => setCrewFormOpen(false)}>
                  <i className="fa-solid fa-xmark" /> Cancel
                </button>
              </div>
        </div>
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-approvals' && crewChangeFormOpen && !!crewChangeFormHtml}
        onClose={() => setCrewChangeFormOpen(false)}
        title="New Crew Change Request"
        iconClass="fa-solid fa-right-left"
        closeLabel="Close crew change form"
      >
        <div dangerouslySetInnerHTML={{ __html: crewChangeFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-crew-profiles' && editCrewProfileOpen && !!editCrewProfileFormHtml}
        onClose={() => setEditCrewProfileOpen(false)}
        title="Edit Crew Profile"
        iconClass="fa-solid fa-user-pen"
        closeLabel="Close edit crew profile form"
      >
        <div dangerouslySetInnerHTML={{ __html: editCrewProfileFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-crew-profiles' && uploadDocumentOpen && !!uploadDocumentFormHtml}
        onClose={() => setUploadDocumentOpen(false)}
        title="Upload New Document"
        iconClass="fa-solid fa-cloud-arrow-up"
        closeLabel="Close upload document form"
      >
        <div dangerouslySetInnerHTML={{ __html: uploadDocumentFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-onboard' && planReliefOpen && !!planReliefFormHtml}
        onClose={() => setPlanReliefOpen(false)}
        title="Plan Crew Relief"
        iconClass="fa-solid fa-right-left"
        closeLabel="Close plan crew relief form"
      >
        <div dangerouslySetInnerHTML={{ __html: planReliefFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-onboard' && welfareConcernOpen && !!welfareConcernFormHtml}
        onClose={() => setWelfareConcernOpen(false)}
        title="Submit Welfare Concern"
        iconClass="fa-solid fa-heart-circle-exclamation"
        closeLabel="Close welfare concern form"
      >
        <div dangerouslySetInnerHTML={{ __html: welfareConcernFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-fleet' && gapResolutionOpen && !!gapResolutionFormHtml}
        onClose={() => setGapResolutionOpen(false)}
        title="Add Gap Resolution"
        iconClass="fa-solid fa-clipboard-check"
        closeLabel="Close gap resolution form"
      >
        <div dangerouslySetInnerHTML={{ __html: gapResolutionFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-contracts' && newContractOpen && !!newContractFormHtml}
        onClose={() => setNewContractOpen(false)}
        title="New Manning Agency Contract"
        iconClass="fa-solid fa-file-signature"
        closeLabel="Close new contract form"
      >
        <div dangerouslySetInnerHTML={{ __html: newContractFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-wages' && newAllotmentOpen && !!newAllotmentFormHtml}
        onClose={() => setNewAllotmentOpen(false)}
        title="New / Edit Allotment"
        iconClass="fa-solid fa-wallet"
        closeLabel="Close allotment form"
      >
        <div dangerouslySetInnerHTML={{ __html: newAllotmentFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-wages' && newAdjustmentOpen && !!newAdjustmentFormHtml}
        onClose={() => setNewAdjustmentOpen(false)}
        title="Submit Wage Adjustment"
        iconClass="fa-solid fa-file-invoice-dollar"
        closeLabel="Close wage adjustment form"
      >
        <div dangerouslySetInnerHTML={{ __html: newAdjustmentFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-mlc' && dmlcReviewOpen && !!dmlcReviewFormHtml}
        onClose={() => setDmlcReviewOpen(false)}
        title="DMLC Review Form"
        iconClass="fa-solid fa-clipboard-check"
        closeLabel="Close DMLC review form"
      >
        <div dangerouslySetInnerHTML={{ __html: dmlcReviewFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-mlc' && scheduleInspectionOpen && !!scheduleInspectionFormHtml}
        onClose={() => setScheduleInspectionOpen(false)}
        title="Schedule New Inspection"
        iconClass="fa-solid fa-calendar-plus"
        closeLabel="Close schedule new inspection form"
      >
        <div dangerouslySetInnerHTML={{ __html: scheduleInspectionFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-mlc' && newCorrectiveActionOpen && !!newCorrectiveActionFormHtml}
        onClose={() => setNewCorrectiveActionOpen(false)}
        title="New Corrective Action"
        iconClass="fa-solid fa-screwdriver-wrench"
        closeLabel="Close new corrective action form"
      >
        <div dangerouslySetInnerHTML={{ __html: newCorrectiveActionFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={['s-mlc', 's-flagpsc'].includes(screenId) && logDeficiencyOpen && !!logDeficiencyFormHtml}
        onClose={() => setLogDeficiencyOpen(false)}
        title="Log New Crew Deficiency"
        iconClass="fa-solid fa-clipboard-list"
        closeLabel="Close log new crew deficiency form"
      >
        <div dangerouslySetInnerHTML={{ __html: logDeficiencyFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-safety' && reportIncidentOpen && !!reportIncidentFormHtml}
        onClose={() => setReportIncidentOpen(false)}
        title="Report New Incident"
        iconClass="fa-solid fa-triangle-exclamation"
        closeLabel="Close report new incident form"
      >
        <div dangerouslySetInnerHTML={{ __html: reportIncidentFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-safety' && newCampaignOpen && !!newCampaignFormHtml}
        onClose={() => setNewCampaignOpen(false)}
        title="Launch New Safety Campaign"
        iconClass="fa-solid fa-bullhorn"
        closeLabel="Close launch new safety campaign form"
      >
        <div dangerouslySetInnerHTML={{ __html: newCampaignFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-dpa' && dpaAuditOpen && !!dpaAuditFormHtml}
        onClose={() => setDpaAuditOpen(false)}
        title="Schedule DPA Audit"
        iconClass="fa-solid fa-calendar-days"
        closeLabel="Close schedule DPA audit form"
      >
        <div dangerouslySetInnerHTML={{ __html: dpaAuditFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-dpa' && dpaMessageOpen && !!dpaMessageFormHtml}
        onClose={() => setDpaMessageOpen(false)}
        title="Compose Message to DPA"
        iconClass="fa-solid fa-paper-plane"
        closeLabel="Close compose message to DPA form"
      >
        <div dangerouslySetInnerHTML={{ __html: dpaMessageFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-perf' && newAppraisalOpen && !!newAppraisalFormHtml}
        onClose={() => setNewAppraisalOpen(false)}
        title="Submit Performance Appraisal"
        iconClass="fa-solid fa-star-half-stroke"
        closeLabel="Close submit performance appraisal form"
      >
        <div dangerouslySetInnerHTML={{ __html: newAppraisalFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-perf' && newDisciplinaryRecordOpen && !!newDisciplinaryRecordFormHtml}
        onClose={() => setNewDisciplinaryRecordOpen(false)}
        title="Log Disciplinary Action"
        iconClass="fa-solid fa-triangle-exclamation"
        closeLabel="Close log disciplinary action form"
      >
        <div dangerouslySetInnerHTML={{ __html: newDisciplinaryRecordFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-retention' && newRetentionProgramOpen && !!newRetentionProgramFormHtml}
        onClose={() => setNewRetentionProgramOpen(false)}
        title="Create Retention Program"
        iconClass="fa-solid fa-hand-holding-heart"
        closeLabel="Close create retention program form"
      >
        <div dangerouslySetInnerHTML={{ __html: newRetentionProgramFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-retention' && newExitInterviewOpen && !!newExitInterviewFormHtml}
        onClose={() => setNewExitInterviewOpen(false)}
        title="Conduct Exit Interview"
        iconClass="fa-solid fa-user-pen"
        closeLabel="Close conduct exit interview form"
      >
        <div dangerouslySetInnerHTML={{ __html: newExitInterviewFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-recruit' && newRequisitionOpen && !!newRequisitionFormHtml}
        onClose={() => setNewRequisitionOpen(false)}
        title="Create Recruitment Requisition"
        iconClass="fa-solid fa-user-plus"
        closeLabel="Close create recruitment requisition form"
      >
        <div dangerouslySetInnerHTML={{ __html: newRequisitionFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-training' && addCourseOpen && !!addCourseFormHtml}
        onClose={() => setAddCourseOpen(false)}
        title="Schedule Training Enrollment"
        iconClass="fa-solid fa-graduation-cap"
        closeLabel="Close schedule training enrollment form"
      >
        <div dangerouslySetInnerHTML={{ __html: addCourseFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-training' && newDevPlanOpen && !!newDevPlanFormHtml}
        onClose={() => setNewDevPlanOpen(false)}
        title="Create Development Plan"
        iconClass="fa-solid fa-route"
        closeLabel="Close create development plan form"
      >
        <div dangerouslySetInnerHTML={{ __html: newDevPlanFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-competency' && newCompetencyAssessmentOpen && !!newCompetencyAssessmentFormHtml}
        onClose={() => setNewCompetencyAssessmentOpen(false)}
        title="Conduct Competency Assessment"
        iconClass="fa-solid fa-clipboard-check"
        closeLabel="Close conduct competency assessment form"
      >
        <div dangerouslySetInnerHTML={{ __html: newCompetencyAssessmentFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-travel' && newVisaApplicationOpen && !!newVisaApplicationFormHtml}
        onClose={() => setNewVisaApplicationOpen(false)}
        title="Visa Application Form"
        iconClass="fa-solid fa-passport"
        closeLabel="Close visa application form"
      >
        <div dangerouslySetInnerHTML={{ __html: newVisaApplicationFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-travel-approvals' && travelRejectionFormOpen && !!travelRejectionFormHtml}
        onClose={() => setTravelRejectionFormOpen(false)}
        title="Travel Rejection Form"
        iconClass="fa-solid fa-circle-xmark"
        closeLabel="Close travel rejection form"
        bodyRef={modalBodyRef}
      >
        <div dangerouslySetInnerHTML={{ __html: travelRejectionFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-travel-approvals' && travelBudgetAdjustmentOpen && !!travelBudgetAdjustmentFormHtml}
        onClose={() => setTravelBudgetAdjustmentOpen(false)}
        title="Adjust Vessel Travel Budget"
        iconClass="fa-solid fa-wallet"
        closeLabel="Close adjust vessel travel budget form"
      >
        <div dangerouslySetInnerHTML={{ __html: travelBudgetAdjustmentFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-expenses' && invoiceApprovalFormOpen && !!invoiceApprovalFormHtml}
        onClose={() => setInvoiceApprovalFormOpen(false)}
        title="Invoice Approval Action"
        iconClass="fa-solid fa-file-invoice-dollar"
        closeLabel="Close invoice approval action form"
        bodyRef={modalBodyRef}
      >
        <div dangerouslySetInnerHTML={{ __html: invoiceApprovalFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-expenses' && submitExpenseClaimOpen && !!submitExpenseClaimFormHtml}
        onClose={() => setSubmitExpenseClaimOpen(false)}
        title="Submit Expense Claim"
        iconClass="fa-solid fa-receipt"
        closeLabel="Close submit expense claim form"
      >
        <div dangerouslySetInnerHTML={{ __html: submitExpenseClaimFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-comms' && newCircularOpen && !!newCircularFormHtml}
        onClose={() => setNewCircularOpen(false)}
        title="Issue Fleet Circular"
        iconClass="fa-solid fa-bullhorn"
        closeLabel="Close issue fleet circular form"
      >
        <div dangerouslySetInnerHTML={{ __html: newCircularFormHtml }} />
      </SuptFormModal>

      <SuptFormModal
        open={screenId === 's-comms' && newAnnouncementOpen && !!newAnnouncementFormHtml}
        onClose={() => setNewAnnouncementOpen(false)}
        title="Post Announcement"
        iconClass="fa-solid fa-bullhorn"
        closeLabel="Close post announcement form"
      >
        <div dangerouslySetInnerHTML={{ __html: newAnnouncementFormHtml }} />
      </SuptFormModal>

      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="superintendent"
        onClose={() => setDetailCcId('')}
        onChanged={() => setCcRefreshTick((n) => n + 1)}
      />
    </div>
  );
};

export default PortalScreen;
