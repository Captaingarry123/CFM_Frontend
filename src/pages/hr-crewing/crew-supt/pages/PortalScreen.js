import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { bindCustomSelectMenuScroll } from '../../../../utils/customSelectMenuScroll';
import { createPortal } from 'react-dom';
import { populateRankSelects } from '../../../../constants/crewRanks';
import { populateVesselSelects, getClientVessels } from '../../../../constants/clientFleet';
import {
  buttonText,
  createFromForm,
  decideApproval,
  fetchApprovalInbox,
  fetchApprovalHistory,
  fetchCrewChangesForTab,
  fetchCrewChangeHistory,
  fetchLiveCrewChangesForPlanning,
  paintApprovalTable,
  paintCrewChangeTable,
  paintCrewChangeSelects,
  paintCrewChangeCalendar,
  getCalendarDayItems,
  isBackendCrewChangeId,
  isSignOnOffRecord,
  crewChangeTableTabIndex,
  highlightCrewChangeRow,
  paintLoadingTable,
  updateCrewChangeStatCards,
  readDecisionFromApprovalForm,
  getLocalSignOnOff,
  deleteSignOnOffRecord,
  masterComplete,
} from '../../../../services/crewChangeWiring';
import coPortalModals from '../../crewing-officer/shared/portalModals.json';
import HandoverNotesModal from '../../../../components/HandoverNotesModal';
import { fetchFilteredDrills, paintDrillScheduleTable, addLiveScheduledDrill, getLiveDrillRecords } from '../../../../services/drillScheduleWiring';
import CrewChangeCalendarDayModal from '../../../../components/CrewChangeCalendarDayModal';
import SignOnOffViewModal from '../../../../components/SignOnOffViewModal';
import { LIVE_EVENTS, subscribeToLiveEvents, subscribeToPortalLiveRefresh } from '../../../../services/socket';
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
} from '../../../../services/assignmentsWiring';
import { submitCrewChange, getApproval } from '../../../../services/crewChangesApi';
import { enhanceTables } from '../../crewing-officer/shared/coTableEnhance';
import CrewChangeActionModal from '../../../../components/CrewChangeActionModal';
import toast from 'react-hot-toast';
import {
  updateApprovalHeaderBadge,
  formatApprovalItemReference,
  findApprovalInCollections,
} from '../../../../services/approvalWiring';
import { CmGanttPlannerScreen } from '../../../CmGanttPlannerScreen';
import { appConfirm } from '../../../../utils/appDialog';
import { api } from '../../../../utils/api';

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
  const appraisalModalBodyRef = useRef(null);
  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0)
  );

  const [approvalFormOpen, setApprovalFormOpen] = useState(false);
  const [selectedApprovalId, setSelectedApprovalId] = useState('');
  const [selectedApprovalLabel, setSelectedApprovalLabel] = useState('');
  const [selectedApprovalItem, setSelectedApprovalItem] = useState(null);
  const [approvalModalRemarks, setApprovalModalRemarks] = useState('');
  const [approvalModalBusy, setApprovalModalBusy] = useState(false);
  const approvalItemsRef = useRef([]);
  const [approvalRows, setApprovalRows] = useState(null);
  const [detailCcId, setDetailCcId] = useState('');
  const [ccRefreshTick, setCcRefreshTick] = useState(0);
  const [approvalFormHtml, setApprovalFormHtml] = useState('');
  const [crewFormOpen, setCrewFormOpen] = useState(false);
  const [crewChangeFormOpen, setCrewChangeFormOpen] = useState(false);
  const [crewChangeFormHtml, setCrewChangeFormHtml] = useState('');
  const [handoverModalOpen, setHandoverModalOpen] = useState(false);
  const [calendarDayModal, setCalendarDayModal] = useState(null);
  const [pendingTableView, setPendingTableView] = useState(null);
  const [sooViewRecord, setSooViewRecord] = useState(null);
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
  const [scheduleDrillOpen, setScheduleDrillOpen] = useState(false);
  const [drillReportModalOpen, setDrillReportModalOpen] = useState(false);
  const [selectedDrillReport, setSelectedDrillReport] = useState(null);
  const [complianceReportModalOpen, setComplianceReportModalOpen] = useState(false);
  const [notifyMastersModalOpen, setNotifyMastersModalOpen] = useState(false);
  const [fleetOrderModalOpen, setFleetOrderModalOpen] = useState(false);

  useEffect(() => {
    const unsub = subscribeToPortalLiveRefresh(() => {
      setCcRefreshTick((t) => t + 1);
    });
    const unsubApproval = subscribeToLiveEvents([LIVE_EVENTS.APPROVAL], (payload) => {
      const approval = payload?.approval;
      if (!approval) return;
      const id = String(approval.id || approval._id || '');
      if (!id) return;
      setApprovalRows((current) => {
        const base = Array.isArray(current) ? current : [];
        const rest = base.filter((row) => String(row.id || row._id || '') !== id);
        const pending = String(approval.status || '').toLowerCase() === 'pending';
        const next = pending ? [approval, ...rest] : rest;
        approvalItemsRef.current = next;
        return next;
      });
    });
    return () => {
      if (typeof unsub === 'function') unsub();
      if (typeof unsubApproval === 'function') unsubApproval();
    };
  }, []);

  useLayoutEffect(() => {
    if (screenId !== 's-approvals' || activeTabIndex === 5) return;
    if (!Array.isArray(approvalRows)) return;
    const root = panelRef.current;
    if (!root) return;
    const panel = root.querySelector('.tp.active') || root;
    const typeByTab = {
      0: null,
      1: 'crew_change',
      2: 'budget',
      3: 'contract',
      4: 'other',
    };
    const wanted = typeByTab[activeTabIndex];
    const rows = wanted
      ? approvalRows.filter((item) => String(item.type || '').toLowerCase() === wanted)
      : approvalRows;
    const heading = panel.querySelector('h3')?.textContent || '';
    paintApprovalTable(panel, rows, {
      actorRoleKey: 'crewing_superintendent',
      contractColumns: activeTabIndex === 3 || /contract approvals/i.test(heading),
    });
    enhanceTables(panel, { force: true });
    if (activeTabIndex === 0) updateApprovalHeaderBadge(panel, rows.length);
  }, [screenId, activeTabIndex, approvalRows, structure, 4]);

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
    if (screenId !== 's-vessel-ops') {
      setScheduleDrillOpen(false);
      setDrillReportModalOpen(false);
      setComplianceReportModalOpen(false);
      setNotifyMastersModalOpen(false);
      setFleetOrderModalOpen(false);
    }
    if (screenId !== 's-comms') {
      setNewCircularOpen(false);
      setNewCircularFormHtml('');
      setNewAnnouncementOpen(false);
      setNewAnnouncementFormHtml('');
    }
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
    if (!['s-approvals', 's-crewchange', 's-contracts', 's-rotation', 's-stcw', 's-expiry', 's-vessel-ops'].includes(screenId)) return undefined;

    let cancelled = false;
    const panel = () => root.querySelector('.tp.active') || root;

    const load = async () => {
      try {
        if (screenId === 's-approvals') {
          if (activeTabIndex === 5) {
            const items = await fetchApprovalHistory();
            if (cancelled) return;
            paintApprovalTable(panel(), items, { readOnly: true });
            enhanceTables(panel(), { force: true });
          } else {
            const inbox = await fetchApprovalInbox();
            if (cancelled) return;
            approvalItemsRef.current = inbox;
            setApprovalRows(inbox);
          }
          return;
        }

        if (screenId === 's-crewchange') {
          const { upcoming, history, calendar } = await fetchLiveCrewChangesForPlanning();
          if (cancelled) return;
          updateCrewChangeStatCards(root, calendar, { upcoming, history });
          paintCrewChangeSelects(root, calendar);
          if (activeTabIndex === 0) paintCrewChangeTable(panel(), upcoming);
          else if (activeTabIndex === 1) paintCrewChangeCalendar(panel(), calendar);
          else if (activeTabIndex === 3) paintCrewChangeTable(panel(), history);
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
          if (screenId === 's-vessel-ops') {
          if (activeTabIndex === 0) {
            const drills = await fetchFilteredDrills();
            if (cancelled) return;
            paintDrillScheduleTable(panel(), drills);
            enhanceTables(panel(), { force: true });
          }
          return;
        }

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
  }, [screenId, activeTabIndex, structure, approvalFormOpen, crewChangeFormOpen, ccRefreshTick, 4]);

  useEffect(() => {
    if (!scheduleDrillOpen) return undefined;
    const body = modalBodyRef.current;
    if (!body) return undefined;

    populateVesselSelects(body, { force: true });

    const onModalClick = (event) => {
      const btn = event.target.closest('button.tbtn, button');
      if (!btn) return;
      const text = buttonText(btn).toLowerCase();

      if (text.includes('cancel') || btn.getAttribute('data-action') === 'cancel-drill') {
        event.preventDefault();
        setScheduleDrillOpen(false);
        return;
      }

      if (text.includes('schedule drill') || btn.getAttribute('data-action') === 'schedule-drill') {
        event.preventDefault();
        const selects = Array.from(body.querySelectorAll('select'));
        const vesselSel = selects[0] || body.querySelector('[name="drillVessel"]') || body.querySelector('[data-vessel-source]');
        const vesselVal = vesselSel?.value || vesselSel?.options?.[vesselSel?.selectedIndex]?.text || '';
        const drillSel = selects[1] || body.querySelector('[name="drillType"]');
        const drillVal = drillSel?.value || drillSel?.options?.[drillSel?.selectedIndex]?.text || 'Fire Drill';
        const dateInput = body.querySelector('input[type="date"]') || body.querySelector('[name="drillDate"]');
        const rawDate = dateInput?.value || '';

        if (!vesselVal || vesselVal.includes('-- Select') || vesselVal.includes('Select Vessel')) {
          toast.error('Please select a vessel for the drill.');
          return;
        }

        let formattedDate = '28-May-26';
        if (rawDate) {
          try {
            const d = new Date(rawDate);
            if (!isNaN(d.getTime())) {
              const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
              const day = String(d.getDate()).padStart(2, '0');
              const mon = months[d.getMonth()];
              const yr = String(d.getFullYear()).slice(-2);
              formattedDate = `${day}-${mon}-${yr}`;
            }
          } catch {
            formattedDate = rawDate;
          }
        }

        const table = panelRef.current?.querySelector('table tbody');
        if (table) {
          const newRow = document.createElement('tr');
          newRow.innerHTML = `
            <td>${formattedDate}</td>
            <td><strong>${vesselVal}</strong></td>
            <td>${drillVal}</td>
            <td>SOLAS III/19.3</td>
            <td>All Crew</td>
            <td>&mdash;</td>
            <td>&mdash;</td>
            <td>&mdash;</td>
            <td><span class="b b-blue">Scheduled</span></td>
            <td><button class="tbtn blue"><i class="fa-solid fa-eye"></i> View</button></td>
          `;
          table.insertBefore(newRow, table.firstChild);
        }

        toast.success(`Drill scheduled: ${drillVal} on ${vesselVal} (${formattedDate})`);
        setScheduleDrillOpen(false);
        return;
      }

      if (text.includes('send to master') || btn.getAttribute('data-action') === 'send-to-master') {
        event.preventDefault();
        const selects = Array.from(body.querySelectorAll('select'));
        const vesselSel = selects[0] || body.querySelector('[name="drillVessel"]') || body.querySelector('[data-vessel-source]');
        const vesselVal = vesselSel?.value || vesselSel?.options?.[vesselSel?.selectedIndex]?.text || '';
        const drillSel = selects[1] || body.querySelector('[name="drillType"]');
        const drillVal = drillSel?.value || drillSel?.options?.[drillSel?.selectedIndex]?.text || 'Fire Drill';

        if (!vesselVal || vesselVal.includes('-- Select') || vesselVal.includes('Select Vessel')) {
          toast.error('Please select a vessel to dispatch the drill order.');
          return;
        }

        toast.success(`Drill instruction & scenario dispatched to Master of ${vesselVal}`);
        setScheduleDrillOpen(false);
        return;
      }
    };

    body.addEventListener('click', onModalClick);
    return () => body.removeEventListener('click', onModalClick);
  }, [scheduleDrillOpen]);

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
    if (!pendingTableView || screenId !== 's-crewchange') return undefined;
    if (activeTabIndex !== pendingTableView.tab) return undefined;

    let cancelled = false;
    let attempts = 0;

    const openView = (id, item) => {
      if (isBackendCrewChangeId(id)) {
        setDetailCcId(id);
      } else if (isSignOnOffRecord(item)) {
        setSooViewRecord(item);
      } else {
        toast.error('Unable to open this crew change record.');
      }
      setPendingTableView(null);
    };

    const tryOpenFromMainTable = () => {
      if (cancelled) return;
      const root = panelRef.current;
      const { id, item } = pendingTableView;
      const rowFound = root ? highlightCrewChangeRow(root, id) : false;

      if (!rowFound && attempts < 20) {
        attempts += 1;
        window.setTimeout(tryOpenFromMainTable, 100);
        return;
      }

      openView(id, item);
    };

    window.setTimeout(tryOpenFromMainTable, 100);
    return () => {
      cancelled = true;
    };
  }, [pendingTableView, activeTabIndex, screenId, ccRefreshTick]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = async (event) => {
      const modalBtn = event.target.closest('[data-open-modal]');
      if (modalBtn && root.contains(modalBtn)) {
        event.preventDefault();
        const modalId = modalBtn.getAttribute('data-open-modal');
        if (modalId === 'modal-handover-notes') {
          setHandoverModalOpen(true);
          return;
        }
        if (modalId === 'modal-crewchange') {
          setCrewChangeFormOpen(true);
          return;
        }
      }

      const calMoreBtn = event.target.closest('[data-cc-cal-more]');
      if (calMoreBtn && root.contains(calMoreBtn)) {
        event.preventDefault();
        const dayKey = calMoreBtn.getAttribute('data-cc-cal-day') || '';
        const grid = root.querySelector('[data-cc-calendar]');
        const dayItems = getCalendarDayItems(grid, dayKey);
        setCalendarDayModal({ dayKey, items: dayItems });
        return;
      }

      const viewBtn = event.target.closest('[data-cc-view]');
      if (viewBtn && root.contains(viewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const approvalType = String(viewBtn.getAttribute('data-approval-type') || '').toLowerCase();
        const approvalId =
          viewBtn.getAttribute('data-approval-id') ||
          viewBtn.closest('tr')?.getAttribute('data-approval-id') ||
          '';
        if (screenId === 's-approvals' && approvalType && approvalType !== 'crew_change' && approvalId) {
          const cached = findApprovalInCollections(approvalId, [approvalItemsRef.current]);
          const refFromRow = viewBtn.closest('tr')?.querySelector('td')?.textContent?.trim() || '';
          setSelectedApprovalId(approvalId);
          setSelectedApprovalItem(cached || null);
          setSelectedApprovalLabel(
            formatApprovalItemReference(cached)
            || (refFromRow && !/^[a-f0-9]{24}$/i.test(refFromRow) ? refFromRow : '')
            || refFromRow
          );
          setApprovalModalRemarks('');
          setApprovalFormOpen(true);
          return;
        }
        const id = viewBtn.getAttribute('data-cc-view');
        if (id) setDetailCcId(id);
        else toast.error('Unable to open this record');
        return;
      }

      const sooViewBtn = event.target.closest('[data-soo-view]');
      if (sooViewBtn && root.contains(sooViewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = sooViewBtn.getAttribute('data-soo-view');
        const local = getLocalSignOnOff().find((r) => String(r._id || r.id) === String(id));
        if (local) {
          setSooViewRecord(local);
        } else if (isBackendCrewChangeId(id)) {
          setDetailCcId(id);
        } else {
          toast.error('Record not found');
        }
        return;
      }

      const deleteBtn = event.target.closest('[data-soo-delete]');
      if (deleteBtn && root.contains(deleteBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = deleteBtn.getAttribute('data-soo-delete');
        if (!id) return;
        if (!await appConfirm('Delete this crew change record?')) return;
        (async () => {
          try {
            deleteBtn.disabled = true;
            await deleteSignOnOffRecord(id);
            toast.success('Record deleted');
            setCcRefreshTick((n) => n + 1);
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Delete failed');
          } finally {
            deleteBtn.disabled = false;
          }
        })();
        return;
      }

      const completeBtn = event.target.closest('[data-cc-complete]');
      if (completeBtn && root.contains(completeBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = completeBtn.getAttribute('data-cc-complete');
        if (!id) return;
        (async () => {
          try {
            completeBtn.disabled = true;
            await masterComplete(id);
            setCcRefreshTick((n) => n + 1);
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Complete failed');
          } finally {
            completeBtn.disabled = false;
          }
        })();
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
        const approvalViewBtn = event.target.closest('[data-approval-view], .apr-btn-view');
        if (approvalViewBtn && root.contains(approvalViewBtn) && !approvalViewBtn.hasAttribute('data-cc-view')) {
          event.preventDefault();
          event.stopPropagation();
          const row = approvalViewBtn.closest('tr');
          const approvalId =
            approvalViewBtn.getAttribute('data-approval-view') ||
            approvalViewBtn.getAttribute('data-approval-id') ||
            row?.getAttribute('data-approval-id') ||
            '';
          if (!approvalId) {
            toast.error('Unable to open this approval');
            return;
          }
          const refFromRow = row?.querySelector('td')?.textContent?.trim() || '';
          const cached = findApprovalInCollections(approvalId, [approvalItemsRef.current]);
          if (cached) {
            setSelectedApprovalId(approvalId);
            setSelectedApprovalItem(cached);
            setSelectedApprovalLabel(
              formatApprovalItemReference(cached)
              || (refFromRow && !/^[a-f0-9]{24}$/i.test(refFromRow) ? refFromRow : '')
              || refFromRow
            );
            setApprovalModalRemarks('');
            setApprovalFormOpen(true);
            return;
          }
          (async () => {
            const loadingToast = toast.loading('Loading approval details…');
            try {
              approvalViewBtn.disabled = true;
              const res = await getApproval(approvalId);
              const fetched = res?.data?.data || res?.data;
              if (!fetched) {
                toast.error('Unable to open this approval', { id: loadingToast });
                return;
              }
              toast.dismiss(loadingToast);
              setSelectedApprovalId(approvalId);
              setSelectedApprovalItem(fetched);
              setSelectedApprovalLabel(formatApprovalItemReference(fetched) || refFromRow || approvalId);
              setApprovalModalRemarks('');
              setApprovalFormOpen(true);
            } catch (err) {
              toast.error(err?.response?.data?.message || 'Unable to open this approval', { id: loadingToast });
            } finally {
              approvalViewBtn.disabled = false;
            }
          })();
          return;
        }

        const approvalActBtn = event.target.closest('[data-approval-act]');
        if (approvalActBtn && root.contains(approvalActBtn)) {
          const quickAct = approvalActBtn.getAttribute('data-approval-act');
          if (quickAct === 'approved' || quickAct === 'rejected') {
            event.preventDefault();
            const approvalId =
              approvalActBtn.getAttribute('data-approval-id') ||
              approvalActBtn.closest('tr')?.getAttribute('data-approval-id') ||
              '';
            if (quickAct === 'rejected' && !await appConfirm('Reject this approval request?')) return;
            (async () => {
              try {
                approvalActBtn.disabled = true;
                await decideApproval(approvalId, quickAct);
                const items = await fetchApprovalInbox();
                approvalItemsRef.current = items;
                setApprovalRows(items);
              } catch (err) {
                toast.error(err?.response?.data?.message || 'Approval action failed');
              } finally {
                approvalActBtn.disabled = false;
              }
            })();
            return;
          }
        }

        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {

          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();

          if ((actionText.includes('approve') && !actionText.includes('bulk')) || actionText === 'view') {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const approvalId =
              actionBtn.getAttribute('data-approval-id') ||
              row?.getAttribute('data-approval-id') ||
              '';
            if (!approvalId) {
              toast.error('Unable to open this approval');
              return;
            }
            const cached = findApprovalInCollections(approvalId, [approvalItemsRef.current]);
            const refFromRow = row?.querySelector('td')?.textContent?.trim() || '';
            setSelectedApprovalId(approvalId);
            setSelectedApprovalItem(cached || null);
            setSelectedApprovalLabel(
              formatApprovalItemReference(cached)
              || (refFromRow && !/^[a-f0-9]{24}$/i.test(refFromRow) ? refFromRow : '')
              || refFromRow
            );
            setApprovalModalRemarks('');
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

      if (screenId === 's-vessel-ops') {
        const actionBtn = event.target.closest('button.tbtn, button');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();

          if (actionText.includes('schedule new drill')) {
            event.preventDefault();
            setScheduleDrillOpen(true);
            return;
          }
          if (actionText.includes('load schedule')) {
            event.preventDefault();
            const selects = root.querySelectorAll('#vo-0 select, .tp[data-tg="vo"] select');
            const vesselSel = selects[0] || root.querySelector('select[data-vessel-source="all"]') || root.querySelector('select');
            const drillSel = selects[1];
            const vName = vesselSel?.value || vesselSel?.options?.[vesselSel?.selectedIndex]?.text || '';
            const dName = drillSel?.value || drillSel?.options?.[drillSel?.selectedIndex]?.text || '';
            (async () => {
              const filtered = await fetchFilteredDrills({ vessel: vName, drillType: dName });
              paintDrillScheduleTable(root, filtered);
              toast.success(`Live drill schedule loaded for ${(!vName || vName.includes('Select') || vName.includes('All')) ? 'All Fleet' : vName}`);
            })();
            return;
          }
          if (actionText.includes('drill compliance report')) {
            event.preventDefault();
            setComplianceReportModalOpen(true);
            return;
          }
          if (actionText.includes('notify all masters')) {
            event.preventDefault();
            setNotifyMastersModalOpen(true);
            return;
          }
          if (actionText.includes('view report') || actionText === 'view') {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const vName = row?.cells[1]?.textContent?.trim() || 'MV Pacific Star';
            const dType = row?.cells[2]?.textContent?.trim() || 'Fire Drill';
            const sRef = row?.cells[3]?.textContent?.trim() || 'SOLAS III/19.3';
            const parts = row?.cells[4]?.textContent?.trim() || '22/22';
            const score = row?.cells[7]?.textContent?.trim() || '95/100';
            const dDate = row?.cells[0]?.textContent?.trim() || '05-May-26';
            setSelectedDrillReport({
              vessel: vName,
              drillType: dType,
              solasRef: sRef,
              participants: parts,
              score: score,
              date: dDate,
            });
            setDrillReportModalOpen(true);
            return;
          }
          if (actionText.includes('remind master')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const vName = row?.cells[1]?.textContent?.trim() || 'MV Atlas';
            toast.success(`Urgent reminder dispatched to Master of ${vName} to submit pending drill report.`);
            return;
          }
          if (actionText.includes('fleet drill order')) {
            event.preventDefault();
            setFleetOrderModalOpen(true);
            return;
          }
          if (actionText.includes('full equipment report')) {
            event.preventDefault();
            toast.success('Vessel Safety Equipment Status: 98.2% fleet readiness, 3 maintenance restock items pending.');
            return;
          }
          if (actionText.includes('order supplies') || actionText.includes('order extra provisions')) {
            event.preventDefault();
            toast.success('Technical procurement & stores requisition order initiated.');
            return;
          }
          if (actionText.includes('provision report')) {
            event.preventDefault();
            toast.success('Fleet Provisions & Stores Report: Budget utilization 71%, Quality index 3.8/5.');
            return;
          }
          if (actionText.includes('fleet daily summary')) {
            event.preventDefault();
            toast.success('Fleet Daily Summary (Crew Matters): 4 vessels reporting, all rest hours compliant.');
            return;
          }
          if (actionText.includes('historical')) {
            event.preventDefault();
            toast.success('Historical vessel daily reports archive loaded.');
            return;
          }
          if (actionText.includes('follow up')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const vName = row?.cells[1]?.textContent?.trim() || 'MT Horizon';
            toast.success(`Follow-up task created with Master of ${vName} for crew medical status.`);
            return;
          }
          if (actionText.includes('review') || actionText.includes('action')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const vName = row?.cells[0]?.textContent?.trim() || row?.cells[1]?.textContent?.trim() || 'Vessel';
            toast.success(`Opening operational details and logs for ${vName}.`);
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
    if (screenId !== 's-vessel-ops') return undefined;
    const root = panelRef.current;
    if (!root) return undefined;

    const handleFilterChange = async (e) => {
      const selectEl = e.target.closest('#vo-0 select, .tp[data-tg="vo"] select, select[data-vessel-source="all"]');
      if (!selectEl) return;
      const selects = root.querySelectorAll('#vo-0 select, .tp[data-tg="vo"] select');
      const vesselSel = selects[0] || root.querySelector('select[data-vessel-source="all"]');
      const drillSel = selects[1];
      const vName = vesselSel?.value || vesselSel?.options?.[vesselSel?.selectedIndex]?.text || '';
      const dName = drillSel?.value || drillSel?.options?.[drillSel?.selectedIndex]?.text || '';
      const filtered = await fetchFilteredDrills({ vessel: vName, drillType: dName });
      paintDrillScheduleTable(root, filtered);
    };

    root.addEventListener('change', handleFilterChange);
    return () => root.removeEventListener('change', handleFilterChange);
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-vessel-ops') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const drillHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('schedule new drill')
    );
    const drillCard = drillHeading?.closest('.card');
    const drillDivider =
      drillCard?.previousElementSibling?.classList?.contains('section-divider')
        ? drillCard.previousElementSibling
        : null;

    if (drillCard) {
      drillCard.style.display = 'none';
    }
    if (drillDivider) {
      drillDivider.style.display = 'none';
    }
  }, [screenId, activeTabIndex]);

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

  /** F35 — Handle Save Draft & Submit Appraisal in Performance Appraisal Modal */
  useEffect(() => {
    if (!newAppraisalOpen || screenId !== 's-perf') return undefined;
    const body = appraisalModalBodyRef.current;
    if (!body) return undefined;

    populateVesselSelects(body, { force: true });

    const onAppraisalModalClick = async (event) => {
      const btn = event.target.closest('button.tbtn, button');
      if (!btn) return;
      const text = String(btn.textContent || '').toLowerCase().trim();

      if (text.includes('cancel')) {
        event.preventDefault();
        setNewAppraisalOpen(false);
        return;
      }

      const isSubmit = text.includes('submit appraisal');
      const isSaveDraft = text.includes('save draft');

      if (isSubmit || isSaveDraft) {
        event.preventDefault();

        const inputs = Array.from(body.querySelectorAll('input.fi, input'));
        const selects = Array.from(body.querySelectorAll('select.fi, select'));
        const textareas = Array.from(body.querySelectorAll('textarea.fi, textarea'));

        const seafarerName = inputs[0]?.value?.trim() || '';
        const rankVal = inputs[1]?.value?.trim() || '';
        const vesselVal = selects[0]?.value || selects[0]?.options?.[selects[0]?.selectedIndex]?.text || '';
        const periodVal = selects[1]?.value || selects[1]?.options?.[selects[1]?.selectedIndex]?.text || 'Q1 2026';
        const appraisedBy = inputs[2]?.value?.trim() || '';
        const appraiserRank = selects[2]?.value || 'Master';

        const techScore = Number(selects[3]?.value) || 1;
        const leaderScore = Number(selects[4]?.value) || 1;
        const safetyScore = Number(selects[5]?.value) || 1;
        const teamScore = Number(selects[6]?.value) || 1;
        const commScore = Number(selects[7]?.value) || 1;
        const overallScore = Number(selects[8]?.value) || 1;

        const strengths = textareas[0]?.value?.trim() || '';
        const areasForImprovement = textareas[1]?.value?.trim() || '';
        const recommendations = textareas[2]?.value?.trim() || '';

        if (!seafarerName) {
          toast.error('Please enter a seafarer name.');
          return;
        }

        btn.disabled = true;
        const toastId = toast.loading(isSaveDraft ? 'Saving appraisal draft...' : 'Submitting appraisal...');

        try {
          const payload = {
            seafarer: seafarerName,
            rank: rankVal || 'Officer',
            vessel: vesselVal,
            period: periodVal,
            appraisedBy,
            appraiserRank,
            scores: {
              technical: techScore,
              leadership: leaderScore,
              safety: safetyScore,
              teamwork: teamScore,
              communication: commScore,
              overallScore,
            },
            strengths,
            areasForImprovement,
            remarks: recommendations,
            action: isSubmit ? 'submit' : 'draft',
            status: isSubmit ? 'submitted' : 'draft',
          };

          const { data } = await api.post('/appraisals', payload);
          const refCode = data?.data?.appraisalReference || 'APR-2026';

          toast.success(
            isSaveDraft
              ? `Appraisal draft saved for ${seafarerName} (${refCode})`
              : `Appraisal submitted successfully for ${seafarerName} (${refCode})`,
            { id: toastId }
          );

          // Dynamically prepend new row to table
          const root = panelRef.current;
          const tableBody = root?.querySelector('#perf-1 table tbody') || root?.querySelector('table tbody');
          if (tableBody) {
            const statusBadge = isSubmit
              ? '<span class="b b-gold">Submitted</span>'
              : '<span class="b b-gray">Draft</span>';
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
              <td>${seafarerName}</td>
              <td>${rankVal || 'Officer'}</td>
              <td>${vesselVal || 'Vessel'}</td>
              <td>${periodVal}</td>
              <td>${appraisedBy || 'Master'}</td>
              <td>${techScore.toFixed(1)}</td>
              <td>${leaderScore.toFixed(1)}</td>
              <td>${safetyScore.toFixed(1)}</td>
              <td>${teamScore.toFixed(1)}</td>
              <td>${overallScore.toFixed(1)}</td>
              <td>${statusBadge}</td>
              <td><button class="tbtn blue"><i class="fa-solid fa-eye"></i> View</button></td>
            `;
            tableBody.insertBefore(newRow, tableBody.firstChild);
          }

          setNewAppraisalOpen(false);
        } catch (err) {
          console.error('[Supt Appraisal]', err);
          toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to save appraisal', { id: toastId });
        } finally {
          btn.disabled = false;
        }
      }
    };

    body.addEventListener('click', onAppraisalModalClick);
    return () => {
      body.removeEventListener('click', onAppraisalModalClick);
    };
  }, [newAppraisalOpen, screenId]);

  /** F35 — Load Live Appraisals into Performance Appraisal Tracker */
  useEffect(() => {
    if (screenId !== 's-perf' || activeTabIndex !== 1) return undefined;
    let cancelled = false;

    const loadLiveAppraisals = async () => {
      try {
        const root = panelRef.current;
        if (!root) return;
        const { data } = await api.get('/appraisals');
        if (cancelled || !data?.ok || !Array.isArray(data?.data)) return;

        const tableBody = root.querySelector('#perf-1 table tbody') || root.querySelector('table tbody');
        if (!tableBody || !data.data.length) return;

        data.data.forEach((item) => {
          const rowId = `appraisal-row-${item._id}`;
          if (root.querySelector(`#${rowId}`)) return;

          const row = document.createElement('tr');
          row.id = rowId;
          const statusBadge = item.status === 'countersigned'
            ? '<span class="b b-green">Completed</span>'
            : item.status === 'submitted'
            ? '<span class="b b-gold">Submitted</span>'
            : item.status === 'pending_evaluation'
            ? '<span class="b b-blue">Assigned</span>'
            : '<span class="b b-gray">Draft</span>';

          const tech = item.scores?.technical ? Number(item.scores.technical).toFixed(1) : '&mdash;';
          const leader = item.scores?.leadership ? Number(item.scores.leadership).toFixed(1) : '&mdash;';
          const safety = item.scores?.safety ? Number(item.scores.safety).toFixed(1) : '&mdash;';
          const team = item.scores?.teamwork ? Number(item.scores.teamwork).toFixed(1) : '&mdash;';
          const overall = item.scores?.overallScore
            ? Number(item.scores.overallScore).toFixed(1)
            : (item.scores?.technical ? Number(item.scores.technical).toFixed(1) : '&mdash;');

          row.innerHTML = `
            <td>${item.crewMemberName || item.crew?.fullName || 'Crew'}</td>
            <td>${item.rank || item.crew?.rank || 'Officer'}</td>
            <td>${item.vessel?.name || 'Vessel'}</td>
            <td>${item.period || 'Q1 2026'}</td>
            <td>${item.appraiserName || 'Master'}</td>
            <td>${tech}</td>
            <td>${leader}</td>
            <td>${safety}</td>
            <td>${team}</td>
            <td>${overall}</td>
            <td>${statusBadge}</td>
            <td><button class="tbtn blue"><i class="fa-solid fa-eye"></i> View</button></td>
          `;
          tableBody.insertBefore(row, tableBody.firstChild);
        });
      } catch (err) {
        // Non-blocking background fetch
      }
    };

    loadLiveAppraisals();
    return () => {
      cancelled = true;
    };
  }, [screenId, activeTabIndex, newAppraisalOpen]);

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
    const selectFg = selectApprovalField?.closest('.fg');
    if (selectFg && selectedApprovalLabel) {
      let refInput = selectFg.querySelector('[data-live-approval-ref]');
      if (!refInput) {
        if (selectApprovalField) selectApprovalField.style.display = 'none';
        const labelEl = selectFg.querySelector('.fl');
        if (labelEl) labelEl.textContent = 'Item Reference';
        refInput = document.createElement('input');
        refInput.type = 'text';
        refInput.className = 'fi';
        refInput.readOnly = true;
        refInput.dataset.liveApprovalRef = '1';
        selectFg.appendChild(refInput);
      }
      refInput.value = selectedApprovalLabel;
    }
  }, [approvalFormOpen, screenId, selectedApprovalId, selectedApprovalLabel, approvalFormHtml]);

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
    || newCircularOpen || newAnnouncementOpen || scheduleDrillOpen || drillReportModalOpen || complianceReportModalOpen || notifyMastersModalOpen || fleetOrderModalOpen;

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

    const nativeSelects = Array.from(root.querySelectorAll('select.fi, select.fc, select.fsel, .form-row select, .fg select')).filter((el) => !el.multiple);
    const createdShells = [];
    const observers = [];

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
      triggerIcon.innerHTML = '<i class="fa-solid fa-chevron-down"></i>';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'portal-select-menu';
      bindCustomSelectMenuScroll(menu);

      const rebuildMenuOptions = () => {
        menu.innerHTML = '';
        triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';
        Array.from(select.options).forEach((option) => {
          const optionButton = document.createElement('button');
          optionButton.type = 'button';
          optionButton.className = `portal-select-option ${option.selected ? 'selected' : ''}`;
          optionButton.textContent = option.text;

          optionButton.addEventListener('click', (event) => {
            event.stopPropagation();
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
      };

      rebuildMenuOptions();

      // Observe dynamic changes to option tags (e.g. live vessel list loaded)
      const observer = new MutationObserver(() => {
        rebuildMenuOptions();
      });
      observer.observe(select, { childList: true, subtree: true });
      observers.push(observer);

      shell.appendChild(menu);
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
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
      observers.forEach((obs) => obs.disconnect());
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

  if (screenId === 's-retention') return null;
  if (!structure) return null;

  if (screenId === 's-gantt') {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <CmGanttPlannerScreen screenRootId={screenId} />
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
        open={screenId === 's-approvals' && approvalFormOpen}
        onClose={() => setApprovalFormOpen(false)}
        title={selectedApprovalItem?.title ? `Approval — ${selectedApprovalItem.title}` : 'Approval Action Form'}
        iconClass="fa-solid fa-clipboard-check"
        closeLabel="Close approval form"
        bodyRef={modalBodyRef}
      >
        {approvalFormHtml ? (
          <div dangerouslySetInnerHTML={{ __html: approvalFormHtml }} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="form-row">
              <div className="fg">
                <label className="fl">Reference</label>
                <input
                  type="text"
                  className="fi"
                  readOnly
                  value={selectedApprovalLabel || selectedApprovalItem?.referenceCode || selectedApprovalId || '—'}
                />
              </div>
              <div className="fg">
                <label className="fl">Status / Step</label>
                <input
                  type="text"
                  className="fi"
                  readOnly
                  value={
                    selectedApprovalItem?.currentApproverLabel
                      ? `Awaiting ${selectedApprovalItem.currentApproverLabel}`
                      : (selectedApprovalItem?.status || 'Pending')
                  }
                />
              </div>
            </div>
            <div className="fg">
              <label className="fl">Details</label>
              <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(148,163,184,.08)', fontSize: 13 }}>
                <div><strong>{selectedApprovalItem?.title || 'Approval Request'}</strong></div>
                {selectedApprovalItem?.vessel?.name ? <div style={{ marginTop: 4 }}>Vessel: {selectedApprovalItem.vessel.name}</div> : null}
                {selectedApprovalItem?.description ? <div style={{ marginTop: 4 }}>{selectedApprovalItem.description}</div> : null}
                {!selectedApprovalItem ? <div>Unable to load full details for this approval record.</div> : null}
              </div>
            </div>
            <div className="fg">
              <label className="fl">Remarks</label>
              <textarea
                className="fi"
                rows={3}
                placeholder="Enter decision remarks..."
                value={approvalModalRemarks}
                onChange={(e) => setApprovalModalRemarks(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="tbtn"
                onClick={() => setApprovalFormOpen(false)}
                disabled={approvalModalBusy}
              >
                Close
              </button>
              <button
                type="button"
                className="tbtn danger"
                disabled={approvalModalBusy || !selectedApprovalId}
                onClick={async () => {
                  try {
                    setApprovalModalBusy(true);
                    await decideApproval(selectedApprovalId, 'rejected', approvalModalRemarks);
                    setApprovalFormOpen(false);
                    setCcRefreshTick((n) => n + 1);
                  } catch (err) {
                    toast.error(err?.response?.data?.message || 'Unable to reject this approval');
                  } finally {
                    setApprovalModalBusy(false);
                  }
                }}
              >
                <i className="fa-solid fa-xmark" /> Reject
              </button>
              <button
                type="button"
                className="tbtn green"
                disabled={approvalModalBusy || !selectedApprovalId}
                onClick={async () => {
                  try {
                    setApprovalModalBusy(true);
                    await decideApproval(selectedApprovalId, 'approved', approvalModalRemarks);
                    setApprovalFormOpen(false);
                    setCcRefreshTick((n) => n + 1);
                  } catch (err) {
                    toast.error(err?.response?.data?.message || 'Unable to approve this approval');
                  } finally {
                    setApprovalModalBusy(false);
                  }
                }}
              >
                <i className="fa-solid fa-check" /> Approve
              </button>
            </div>
          </div>
        )}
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
        open={
          (screenId === 's-approvals' || screenId === 's-crewchange') &&
          crewChangeFormOpen &&
          !!(crewChangeFormHtml || coPortalModals['modal-crewchange'])
        }
        onClose={() => setCrewChangeFormOpen(false)}
        title="New Crew Change Request"
        iconClass="fa-solid fa-right-left"
        closeLabel="Close crew change form"
        bodyRef={modalBodyRef}
      >
        <div
          dangerouslySetInnerHTML={{
            __html: crewChangeFormHtml || coPortalModals['modal-crewchange'] || '',
          }}
        />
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
        bodyRef={appraisalModalBodyRef}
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

      {/* Schedule New Drill Modal */}
      <SuptFormModal
        open={screenId === 's-vessel-ops' && scheduleDrillOpen}
        onClose={() => setScheduleDrillOpen(false)}
        title="Schedule New Drill"
        iconClass="fa-solid fa-calendar-plus"
        closeLabel="Close schedule new drill form"
        bodyRef={modalBodyRef}
      >
        <div className="space-y-3" style={{ padding: '4px 0' }}>
          <div className="form-row">
            <div className="fg">
              <label className="fl">Vessel *</label>
              <select className="fi" data-vessel-source="all" name="drillVessel">
                <option value="">-- Select Vessel --</option>
              </select>
            </div>
            <div className="fg">
              <label className="fl">Drill Type *</label>
              <select className="fi" name="drillType">
                <option value="Fire Drill">Fire Drill (SOLAS III/19.3.2)</option>
                <option value="Abandon Ship">Abandon Ship (SOLAS III/19.3.3)</option>
                <option value="Man Overboard">Man Overboard (SOLAS)</option>
                <option value="Oil Spill Response">Oil Spill Response (MARPOL / SOPEP)</option>
                <option value="Security (ISPS)">Security Drill (ISPS Level 1)</option>
                <option value="Medical Emergency">Medical Emergency / Medevac</option>
                <option value="Enclosed Space Entry">Enclosed Space Entry & Rescue</option>
                <option value="Cargo Emergency">Cargo Emergency</option>
                <option value="Steering Failure">Steering Failure & Emergency Helm</option>
                <option value="Blackout Recovery">Blackout & Emergency Generator Test</option>
              </select>
            </div>
            <div className="fg">
              <label className="fl">Date *</label>
              <input type="date" className="fi" name="drillDate" />
            </div>
          </div>
          <div className="form-row">
            <div className="fg">
              <label className="fl">SOLAS / Regulatory Ref</label>
              <input type="text" className="fi" name="drillSolasRef" defaultValue="SOLAS III/19.3" />
            </div>
            <div className="fg">
              <label className="fl">Expected Participants</label>
              <select className="fi" name="drillParticipants">
                <option value="All Crew">All Crew (Full Headcount)</option>
                <option value="Officers Only">Officers Only</option>
                <option value="Engine Room">Engine Room Team</option>
                <option value="Deck Team">Deck Team</option>
                <option value="Duty Watch">Duty Watch</option>
                <option value="Custom">Custom Group</option>
              </select>
            </div>
            <div className="fg">
              <label className="fl">Special Instructions</label>
              <input type="text" className="fi" name="drillInstructions" placeholder="e.g. Test emergency fire pump" />
            </div>
          </div>
          <div className="fg">
            <label className="fl">Drill Scenario Description</label>
            <textarea
              className="fi"
              name="drillScenario"
              rows={3}
              placeholder="Provide drill scenario instructions for Master & crew..."
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
            <button type="button" className="tbtn" data-action="cancel-drill">
              <i className="fa-solid fa-xmark"></i> Cancel
            </button>
            <button type="button" className="tbtn blue" data-action="send-to-master">
              <i className="fa-solid fa-paper-plane"></i> Send to Master
            </button>
            <button type="button" className="tbtn pri" data-action="schedule-drill">
              <i className="fa-solid fa-calendar-check"></i> Schedule Drill
            </button>
          </div>
        </div>
      </SuptFormModal>

      {/* Drill Report Detail Modal */}
      <SuptFormModal
        open={screenId === 's-vessel-ops' && drillReportModalOpen && Boolean(selectedDrillReport)}
        onClose={() => setDrillReportModalOpen(false)}
        title="SOLAS Drill Completion Report & Log"
        iconClass="fa-solid fa-file-shield"
        closeLabel="Close drill report modal"
      >
        {selectedDrillReport && (
          <div className="space-y-4 text-xs" style={{ padding: '4px 0' }}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-lg border bg-slate-50 dark:bg-slate-800/50">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Vessel</span>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-100">{selectedDrillReport.vessel}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Drill Type</span>
                <span className="font-bold text-sm text-blue-600 dark:text-blue-400">{selectedDrillReport.drillType}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Regulation</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">{selectedDrillReport.solasRef}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Date & Score</span>
                <span className="font-bold text-emerald-600">{selectedDrillReport.date} • {selectedDrillReport.score}</span>
              </div>
            </div>

            <div className="border rounded-lg p-3 space-y-2">
              <h4 className="font-bold text-xs flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                <i className="fa-solid fa-users text-blue-500"></i> Muster & Participant Performance
              </h4>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Participants:</strong> {selectedDrillReport.participants} crew members mustered at Designated Station in <strong>3 mins 42 secs</strong>. Full roll call verified with zero missing personnel.
              </p>
            </div>

            <div className="border rounded-lg p-3 space-y-2">
              <h4 className="font-bold text-xs flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                <i className="fa-solid fa-wrench text-amber-500"></i> Equipment Operational Verification
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                <li>Emergency Fire Pump started on first attempt (pressure maintained at 4.6 bar).</li>
                <li>SCBA sets tested (4 sets donned, air alarms functional, pressure &gt; 280 bar).</li>
                <li>Emergency lighting, ventilation dampers, and fuel quick-closing valves confirmed operational.</li>
              </ul>
            </div>

            <div className="border rounded-lg p-3 space-y-1">
              <h4 className="font-bold text-xs flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                <i className="fa-solid fa-user-check text-emerald-500"></i> Master & DPA Endorsement
              </h4>
              <p className="text-slate-600 dark:text-slate-400">
                Master reviewed scenario with all officers and ratings. Debrief concluded with satisfactory execution under SOLAS Chapter III Regulation 19.3. Log entered in Official Ship Logbook.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
              <button
                type="button"
                className="tbtn"
                onClick={() => {
                  toast.success(`Exporting Official Drill Log (PDF) for ${selectedDrillReport.vessel}...`);
                }}
              >
                <i className="fa-solid fa-file-pdf text-red-500"></i> Download PDF Log
              </button>
              <button
                type="button"
                className="tbtn pri"
                onClick={() => {
                  toast.success(`Drill Log approved & verified for ${selectedDrillReport.vessel}`);
                  setDrillReportModalOpen(false);
                }}
              >
                <i className="fa-solid fa-check"></i> Approve & Verify
              </button>
              <button
                type="button"
                className="tbtn"
                onClick={() => setDrillReportModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </SuptFormModal>

      {/* Compliance Matrix Modal */}
      <SuptFormModal
        open={screenId === 's-vessel-ops' && complianceReportModalOpen}
        onClose={() => setComplianceReportModalOpen(false)}
        title="Fleet Drill Compliance Matrix — May 2026"
        iconClass="fa-solid fa-chart-pie"
        closeLabel="Close compliance matrix"
      >
        <div className="space-y-4 text-xs" style={{ padding: '4px 0' }}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-lg border bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200">
              <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400 block">Overall Compliance</span>
              <span className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300">97.4%</span>
            </div>
            <div className="p-3 rounded-lg border bg-blue-50 dark:bg-blue-950/20 border-blue-200">
              <span className="text-[10px] font-bold uppercase text-blue-700 dark:text-blue-400 block">Completed Drills</span>
              <span className="text-xl font-extrabold text-blue-700 dark:text-blue-300">18 / 24</span>
            </div>
            <div className="p-3 rounded-lg border bg-amber-50 dark:bg-amber-950/20 border-amber-200">
              <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-400 block">Upcoming Scheduled</span>
              <span className="text-xl font-extrabold text-amber-700 dark:text-amber-300">8 Drills</span>
            </div>
            <div className="p-3 rounded-lg border bg-rose-50 dark:bg-rose-950/20 border-rose-200">
              <span className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-400 block">Report Due</span>
              <span className="text-xl font-extrabold text-rose-700 dark:text-rose-300">1 (MV Atlas)</span>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table style={{ width: '100%', fontSize: '11.5px', borderCollapse: 'collapse' }}>
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-left">
                  <th style={{ padding: '8px 10px' }}>Regulatory Category</th>
                  <th style={{ padding: '8px 10px' }}>Mandatory Interval</th>
                  <th style={{ padding: '8px 10px' }}>Fleet Rate</th>
                  <th style={{ padding: '8px 10px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 10px' }}><strong>Fire Drill (SOLAS III/19.3.2)</strong></td>
                  <td style={{ padding: '8px 10px' }}>Monthly</td>
                  <td style={{ padding: '8px 10px' }}>100%</td>
                  <td style={{ padding: '8px 10px' }}><span className="b b-green">Compliant</span></td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 10px' }}><strong>Abandon Ship (SOLAS III/19.3.3)</strong></td>
                  <td style={{ padding: '8px 10px' }}>Monthly</td>
                  <td style={{ padding: '8px 10px' }}>100%</td>
                  <td style={{ padding: '8px 10px' }}><span className="b b-green">Compliant</span></td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 10px' }}><strong>Security Drill (ISPS Code)</strong></td>
                  <td style={{ padding: '8px 10px' }}>Every 3 Months</td>
                  <td style={{ padding: '8px 10px' }}>98%</td>
                  <td style={{ padding: '8px 10px' }}><span className="b b-green">Compliant</span></td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 10px' }}><strong>SOPEP / Oil Spill Response (MARPOL)</strong></td>
                  <td style={{ padding: '8px 10px' }}>Quarterly</td>
                  <td style={{ padding: '8px 10px' }}>95%</td>
                  <td style={{ padding: '8px 10px' }}><span className="b b-green">Compliant</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
            <button
              type="button"
              className="tbtn pri"
              onClick={() => {
                toast.success('Fleet Drill Compliance Matrix exported to Excel & PDF');
                setComplianceReportModalOpen(false);
              }}
            >
              <i className="fa-solid fa-file-export"></i> Export Report
            </button>
            <button
              type="button"
              className="tbtn"
              onClick={() => setComplianceReportModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      </SuptFormModal>

      {/* Notify All Masters Modal */}
      <SuptFormModal
        open={screenId === 's-vessel-ops' && notifyMastersModalOpen}
        onClose={() => setNotifyMastersModalOpen(false)}
        title="Broadcast Drill Readiness Notice to All Masters"
        iconClass="fa-solid fa-bullhorn"
        closeLabel="Close broadcast modal"
      >
        <div className="space-y-3 text-xs" style={{ padding: '4px 0' }}>
          <div className="form-row">
            <div className="fg">
              <label className="fl">Recipients</label>
              <input type="text" className="fi" value="All Active Fleet Masters (12 Vessels)" readOnly />
            </div>
            <div className="fg">
              <label className="fl">Priority</label>
              <select className="fi">
                <option>High Priority (Mandatory Notice)</option>
                <option>Routine Monthly Schedule</option>
              </select>
            </div>
          </div>
          <div className="fg">
            <label className="fl">Subject</label>
            <input type="text" className="fi" defaultValue="[SUPERINTENDENT DIRECTIVE] Monthly SOLAS Drill Compliance & Schedule — May 2026" />
          </div>
          <div className="fg">
            <label className="fl">Directive Message Body</label>
            <textarea
              className="fi"
              rows={4}
              defaultValue="All Masters are reminded that monthly Fire and Abandon Ship drills must be conducted and submitted within 24 hours of completion under SOLAS III/19.3. Verify all emergency equipment prior to commencement. Ensure 100% crew muster is logged."
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
            <button
              type="button"
              className="tbtn"
              onClick={() => setNotifyMastersModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="tbtn pri"
              onClick={() => {
                toast.success('Broadcast dispatched to all 12 Fleet Masters successfully');
                setNotifyMastersModalOpen(false);
              }}
            >
              <i className="fa-solid fa-paper-plane"></i> Send Fleet Broadcast
            </button>
          </div>
        </div>
      </SuptFormModal>

      {/* Fleet Drill Order Modal */}
      <SuptFormModal
        open={screenId === 's-vessel-ops' && fleetOrderModalOpen}
        onClose={() => setFleetOrderModalOpen(false)}
        title="Issue Fleet-Wide Mandatory Drill Order"
        iconClass="fa-solid fa-radiation"
        closeLabel="Close fleet drill order modal"
      >
        <div className="space-y-3 text-xs" style={{ padding: '4px 0' }}>
          <div className="p-3 rounded-lg border bg-amber-50 dark:bg-amber-950/20 border-amber-300">
            <p className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <i className="fa-solid fa-triangle-exclamation"></i> Mandatory Fleet Exercise Order
            </p>
            <p className="text-amber-700 dark:text-amber-400 mt-1">
              This order will be dispatched to all vessels simultaneously. Masters are required to acknowledge receipt within 2 hours.
            </p>
          </div>
          <div className="form-row">
            <div className="fg">
              <label className="fl">Mandatory Drill Type</label>
              <input type="text" className="fi" value="Abandon Ship Drill (Full Muster & Lifeboat Test)" readOnly />
            </div>
            <div className="fg">
              <label className="fl">Execution Window</label>
              <input type="text" className="fi" value="25-May-2026 to 27-May-2026" readOnly />
            </div>
          </div>
          <div className="fg">
            <label className="fl">Mandatory Checklist Items</label>
            <textarea
              className="fi"
              rows={3}
              defaultValue="1. Full crew muster in immersion suits and lifejackets.\n2. Lifeboat engine running test (minimum 3 minutes continuous).\n3. EPIRB, SART, and two-way VHF radiotelephone self-test.\n4. Emergency lighting and general alarm operation verification."
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
            <button
              type="button"
              className="tbtn"
              onClick={() => setFleetOrderModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="tbtn pri"
              onClick={() => {
                toast.success('Fleet Drill Order broadcasted to all vessels: Mandatory execution active.');
                setFleetOrderModalOpen(false);
              }}
            >
              <i className="fa-solid fa-bullhorn"></i> Dispatch Fleet Order
            </button>
          </div>
        </div>
      </SuptFormModal>

      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="superintendent"
        onClose={() => setDetailCcId('')}
        onChanged={() => setCcRefreshTick((n) => n + 1)}
      />

      <HandoverNotesModal
        open={handoverModalOpen}
        onClose={() => setHandoverModalOpen(false)}
        onSaved={() => setCcRefreshTick((n) => n + 1)}
      />

      <CrewChangeCalendarDayModal
        open={Boolean(calendarDayModal)}
        dayKey={calendarDayModal?.dayKey || ''}
        items={calendarDayModal?.items || []}
        onClose={() => setCalendarDayModal(null)}
        onViewItem={(item) => {
          if (!item) return;
          setCalendarDayModal(null);
          const tab = crewChangeTableTabIndex(item);
          const id = String(item._id || item.id || '');
          setPendingTableView({ id, item, tab });
          setActiveTabIndex(tab);
          setCcRefreshTick((n) => n + 1);
        }}
      />

      <SignOnOffViewModal
        open={Boolean(sooViewRecord)}
        record={sooViewRecord}
        onClose={() => setSooViewRecord(null)}
      />
    </div>
  );
};

export default PortalScreen;
