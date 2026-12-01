import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, createContext, useContext } from 'react';
import { bindCustomSelectMenuScroll } from '../../../utils/customSelectMenuScroll';
import { useNavigate } from 'react-router-dom';
import { RankScreenRoutes, useRankScreenNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID, SCREEN_IDS } from './portals/routes';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthContext';
import { isSectionPermitted } from '../../../utils/portalConfigHelper';
import { api } from '../../../utils/api';
import UnifiedProfileCard from '../../../components/UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../../../components/buildRankProfileInfoCards';
import './CrewingManagerPortalDashboard.css';
import '../../../components/shared/hrPortalSpacing.css';
import { CollapsibleNotice } from '../../qhse/dpa/components/DPAPortalModals';
import EscalationNotificationsScreen from '../../../components/notifications/EscalationNotificationsScreen';
import { renderAiScreen } from './pages/CrewingManagerAIScreens';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalGlobalSearch from '../../../components/shared/PortalGlobalSearch';
import PortalCrewProfileDetail from '../../../components/portal/PortalCrewProfileDetail';
import PortalCrewProfileDirectory from '../../../components/portal/PortalCrewProfileDirectory';
import { getPortalCrewProfile } from '../../../components/portal/portalCrewProfiles';
import LiveCrewProfileDirectory from '../../../components/portal/LiveCrewProfileDirectory';
import { setClientVessels, populateVesselSelects, ensureClientVessels, getClientVessels } from '../../../constants/clientFleet';
import { formatPct } from '../../../utils/formatters';
import {
  createFromForm,
  decideApproval,
  fetchApprovalInbox,
  fetchApprovalHistory,
  fetchCrewChangesForTab,
  fetchCrewChangeHistory,
  fetchAllCrewChanges,
  fetchLiveCrewChangesForPlanning,
  formatDateShort,
  formatStatusLabel,
  rankDisplay,
  signerDisplay,
  statusBadgeClass,
  vesselNameOf,
} from '../../../services/crewChangeWiring';
import RecruitmentTalentScreen from '../../../components/recruitment/RecruitmentTalentScreen';
import ComplianceReadinessScreen from '../../../components/compliance/ComplianceReadinessScreen';
import ManningPlanScreen, { POOL_SECTIONS } from '../../../components/manning/ManningPlanScreen';
import ReportsAnalyticsScreen from '../../../components/reports/ReportsAnalyticsScreen';
import TravelLogisticsScreen from '../../../components/travel/TravelLogisticsScreen';
import TrainingCompetencyScreen from '../../../components/training/TrainingCompetencyScreen';
import CertificatesExpiryScreen from '../../../components/certificates/CertificatesExpiryScreen';
import CommunicationsInboxScreen from '../../../components/messages/CommunicationsInboxScreen';
import AssignmentsContractsScreen from '../../../components/assignments/AssignmentsContractsScreen';
import WagePayrollScreen from '../../../components/payroll/WagePayrollScreen';
import BudgetCostExpensesScreen from '../../../components/budget/BudgetCostExpensesScreen';
import MedicalProvisionsScreen from '../../../components/medical/MedicalProvisionsScreen';
import GrievancesHubScreen from '../../../components/grievances/GrievancesHubScreen';
import MeetingsHubScreen from '../../../components/meetings/MeetingsHubScreen';
import AuditActivityHistoryScreen from '../../../components/audit/AuditActivityHistoryScreen';
import { CmGanttPlannerScreen } from '../../CmGanttPlannerScreen';
import SignOnOffRecordsScreen from '../../../components/SignOnOffRecordsScreen';
import KpiDashboardScreen from '../crewing-officer/pages/KpiDashboardScreen';
import { fetchCrewingKpis } from '../../../services/crewingPhase1Api';
import {
  loadExpiringAssignments,
  loadRotationAssignments,
  loadAllAssignments,
  loadCertificates,
  loadCriticalCertificates,
  loadExpiringCertificates,
  filterCertificates,
  filterContractsOnly,
  computeCertificateStats,
  contractStatusBadge,
  certStatusBadge,
  daysUntil,
} from '../../../services/assignmentsWiring';
import { createAgent, listAgents } from '../../../services/agentsApi';
import CrewChangeActionModal from '../../../components/CrewChangeActionModal';
import { LIVE_EVENTS, subscribeToAgentUpdates, subscribeToLiveEvents, subscribeToPortalLiveRefresh } from '../../../services/socket';
import {
  computeApprovalStats,
  filterApprovalsByType,
  formatApprovalItemReference,
  findApprovalInCollections,
} from '../../../services/approvalWiring';
import LiveUsersHierarchySync from '../../../components/users/LiveUsersHierarchySync';
import ShoreAccommodationScreen from '../../../components/accommodation/ShoreAccommodationScreen';
import PortalLiveApprovalRows from '../../../components/shared/PortalLiveApprovalRows';
import { canActorActOnApproval, resolveActorRoleKey } from '../../../services/crewChangeWiring';
import {
  listLeave,
  unwrapLeaveList,
  unwrapLeaveSummary,
  formatLeaveDate,
  leaveStatusLabel,
  leaveStatusClass,
} from '../../../services/leaveApi';
import { CmFleetVesselsDatabaseScreen } from '../../CmFleetVesselsDatabaseScreen';
import { resolvePortalVesselCount } from '../../../utils/staffVesselAccess';
import { fetchFleetVesselsStats } from '../../../services/fleetVesselsApi';
import { useStaffVesselLiveSync } from '../../../hooks/useStaffVesselLiveSync';
import { appConfirm } from '../../../utils/appDialog';

const CM_APPROVAL_TABLE_HEAD = (
  <tr>
    <th>#</th>
    <th>Type</th>
    <th>Subject</th>
    <th>Amount</th>
    <th>Submitted By</th>
    <th>Vessel</th>
    <th>Date</th>
    <th>Priority</th>
    <th>Status</th>
    <th>Actions</th>
  </tr>
);
const CM_APPROVAL_COL_SPAN = 10;

const EMPTY_MANNING_FORM = {
  name: '',
  country: '',
  licenseNumber: '',
  licenseExpiry: '',
  contactPerson: '',
  phone: '',
  email: '',
  website: '',
  services: '',
  feeStructure: '',
  contractValue: '',
  contractStart: '',
  contractEnd: '',
  exclusivity: '',
  portalAccess: '',
  kpiTargets: '',
  notes: '',
};

const EMPTY_PORT_FORM = {
  name: '',
  port: '',
  country: '',
  fee: '',
  phone: '',
  email: '',
  contractRef: '',
  contractEnd: '',
  services: '',
};

const EMPTY_CREW_MATRIX_FORM = {
  vesselId: '',
  vesselType: '',
  shipowner: '',
  flagState: '',
  officersRequired: '',
  ratingsRequired: '',
  monthlyBudget: '',
  matrixVersion: '',
  positionBreakdown: '',
  specialRequirements: '',
  agreementFileName: '',
  agreedWithShipowner: '',
  notify: '',
};

const CREW_MATRIX_VESSEL_TYPES = ['Bulk Carrier', 'Tanker', 'Container', 'LNG', 'LPG', 'Offshore'];

function matrixStatusBadge(status, defined) {
  const s = String(status || '').toLowerCase();
  if (!defined && !s) return 'b b-blue';
  if (s === 'active') return 'b b-green';
  if (s.includes('pending') || s.includes('review')) return 'b b-gold';
  if (s.includes('revision')) return 'b b-orange';
  return 'b b-green';
}

function formatMatrixBudget(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return '—';
  return `$${n.toLocaleString()}`;
}

function crewMatrixFromVessel(vessel) {
  const m = vessel?.crewMatrix && typeof vessel.crewMatrix === 'object' ? vessel.crewMatrix : {};
  return {
    vesselId: String(vessel?._id || vessel?.id || ''),
    vesselType: String(m.vesselType || vessel?.vesselType || ''),
    shipowner: String(m.shipowner || vessel?.registeredOwner || ''),
    flagState: String(m.flagState || vessel?.flagState || ''),
    officersRequired: m.defined ? String(Number(m.officersRequired) || 0) : '',
    ratingsRequired: m.defined ? String(Number(m.ratingsRequired) || 0) : '',
    monthlyBudget: m.defined && Number(m.monthlyBudget) > 0 ? String(m.monthlyBudget) : '',
    matrixVersion: String(m.matrixVersion || ''),
    positionBreakdown: String(m.positionBreakdown || ''),
    specialRequirements: String(m.specialRequirements || ''),
    agreementFileName: String(m.agreementFileName || ''),
    agreedWithShipowner: String(m.agreedWithShipowner || ''),
    notify: String(m.notify || ''),
  };
}

function agentStatusBadge(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'active') return 'b b-green';
  if (s === 'renewing') return 'b b-gold';
  if (s === 'pending') return 'b b-blue';
  if (s === 'inactive') return 'b b-red';
  return 'b b-blue';
}

export const CM_TABLE_PAGE_SIZE = 5;
export const CmPagerContext = createContext('');

function buildPageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  let prev = 0;
  sorted.forEach((p) => {
    if (prev && p - prev > 1) out.push('…');
    out.push(p);
    prev = p;
  });
  return out;
}

export function CmTableWrap({ children, pageSize = CM_TABLE_PAGE_SIZE }) {
  const resetKey = useContext(CmPagerContext);
  const wrapRef = useRef(null);
  const [page, setPage] = useState(1);
  const [rowCount, setRowCount] = useState(0);
  const [sortConfig, setSortConfig] = useState(null);

  useLayoutEffect(() => {
    setPage(1);
  }, [resetKey, sortConfig]);

  useLayoutEffect(() => {
    const unit = wrapRef.current;
    if (!unit) return undefined;
    const table = unit.querySelector(':scope > table');
    if (!table) { setRowCount(0); return undefined; }

    const thead = table.querySelector('thead');
    if (thead) {
      const ths = Array.from(thead.querySelectorAll('th'));
      ths.forEach((th, i) => {
        if (!th.dataset.sortable) {
          th.dataset.sortable = 'true';
          th.style.cursor = 'pointer';
          th.style.userSelect = 'none';
          th.addEventListener('click', () => {
            setSortConfig((prev) => {
              if (prev && prev.colIdx === i) {
                return { colIdx: i, asc: !prev.asc };
              }
              return { colIdx: i, asc: true };
            });
          });
        }

        const oldArrow = th.querySelector('.sort-arrow');
        if (oldArrow) oldArrow.remove();

        const arrow = document.createElement('span');
        arrow.className = 'sort-arrow';
        arrow.style.marginLeft = '6px';
        arrow.style.fontSize = '11px';
        if (sortConfig && sortConfig.colIdx === i) {
          arrow.innerHTML = sortConfig.asc ? '▲' : '▼';
          arrow.style.opacity = '1';
          arrow.style.color = 'var(--brand-light)';
        } else {
          arrow.innerHTML = '↕';
          arrow.style.opacity = '0.3';
          arrow.style.color = 'inherit';
        }
        th.appendChild(arrow);
      });
    }

    const tbody = table.querySelector('tbody');
    if (!tbody) { setRowCount(0); return undefined; }

    const rows = Array.from(tbody.querySelectorAll(':scope > tr')).filter((tr) =>
      Array.from(tr.children).some((cell) => cell.tagName === 'TD')
    );

    if (sortConfig) {
      rows.sort((a, b) => {
        const aCell = a.children[sortConfig.colIdx];
        const bCell = b.children[sortConfig.colIdx];
        if (!aCell || !bCell) return 0;
        const aVal = aCell.textContent.trim();
        const bVal = bCell.textContent.trim();

        const aNum = parseFloat(aVal.replace(/[^0-9.-]+/g, ""));
        const bNum = parseFloat(bVal.replace(/[^0-9.-]+/g, ""));

        if (!isNaN(aNum) && !isNaN(bNum) && String(aNum) === aVal.replace(/[^0-9.-]+/g, "")) {
          return sortConfig.asc ? aNum - bNum : bNum - aNum;
        }

        const aDate = new Date(aVal);
        const bDate = new Date(bVal);
        if (!isNaN(aDate.getTime()) && !isNaN(bDate.getTime()) && (aVal.match(/^[0-9]{1,2}-[a-zA-Z]{3}-[0-9]{2,4}$/) || aVal.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/))) {
          return sortConfig.asc ? aDate.getTime() - bDate.getTime() : bDate.getTime() - aDate.getTime();
        }

        return sortConfig.asc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      });

      rows.forEach(tr => tbody.appendChild(tr));
    }

    const n = rows.length;
    setRowCount(n);
    const pages = Math.max(1, Math.ceil(n / pageSize) || 1);
    const clamped = Math.min(Math.max(1, page), pages);
    if (clamped !== page) {
      setPage(clamped);
      return undefined;
    }
    const start = (clamped - 1) * pageSize;
    const end = start + pageSize;
    rows.forEach((tr, i) => {
      tr.style.display = i >= start && i < end ? '' : 'none';
    });
    return () => {
      rows.forEach((tr) => {
        tr.style.display = '';
      });
    };
  }, [resetKey, page, pageSize, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(rowCount / pageSize) || 1);
  const startIdx = rowCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = rowCount === 0 ? 0 : Math.min(page * pageSize, rowCount);
  const pageButtons = useMemo(() => buildPageList(page, totalPages), [page, totalPages]);

  const pbBaseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '28px',
    minWidth: '28px',
    padding: '0 8px',
    borderRadius: '6px',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text2)',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.15s ease'
  };
  const pbActiveStyle = { ...pbBaseStyle, background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff' };

  return (
    <div className="cm-table-pager-unit" ref={wrapRef}>
      {children}
      {rowCount > 0 && (
        <div className="cm-table-pagination" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--card2)', borderTop: '1px solid var(--border)', borderRadius: '0 0 11px 11px', marginTop: '-1px' }}>
          <span className="cm-tp-meta" style={{ fontSize: '12px', color: 'var(--text2)', fontWeight: '500' }}>
            Showing {startIdx}–{endIdx} of {rowCount}
          </span>
          <div className="cm-tp-btns" style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              style={{ ...pbBaseStyle, padding: '0 12px', ...(page <= 1 ? { opacity: 0.5, cursor: 'not-allowed' } : {}) }}
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              onMouseEnter={(e) => { if (page > 1) { e.currentTarget.style.background = 'var(--navy3)'; e.currentTarget.style.color = 'var(--text)'; } }}
              onMouseLeave={(e) => { if (page > 1) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; } }}
            >
              <i className="fa-solid fa-angle-left" style={{ marginRight: '6px', fontSize: '11px' }}></i> Prev
            </button>
            {pageButtons.map((p, i) =>
              p === '…' ? (
                <span key={`cm-tp-gap-${i}`} className="cm-tp-ellipsis" style={{ display: 'flex', alignItems: 'center', padding: '0 4px', color: 'var(--text2)' }}>
                  …
                </span>
              ) : (
                <button
                  type="button"
                  key={p}
                  style={p === page ? pbActiveStyle : pbBaseStyle}
                  onClick={() => setPage(p)}
                  onMouseEnter={(e) => { if (p !== page) { e.currentTarget.style.background = 'var(--navy3)'; e.currentTarget.style.color = 'var(--text)'; } }}
                  onMouseLeave={(e) => { if (p !== page) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; } }}
                >
                  {p}
                </button>
              )
            )}
            <button
              type="button"
              style={{ ...pbBaseStyle, padding: '0 12px', ...(page >= totalPages ? { opacity: 0.5, cursor: 'not-allowed' } : {}) }}
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              onMouseEnter={(e) => { if (page < totalPages) { e.currentTarget.style.background = 'var(--navy3)'; e.currentTarget.style.color = 'var(--text)'; } }}
              onMouseLeave={(e) => { if (page < totalPages) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; } }}
            >
              Next <i className="fa-solid fa-angle-right" style={{ marginLeft: '6px', fontSize: '11px' }}></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const portalStyles = `
*{margin:0;padding:0;box-sizing:border-box}
:root{--navy:#0d1b2a;--navy2:#112236;--navy3:#162d47;--accent:#303F9F;--accent2:#3949AB;--gold:#f4b942;--danger:#e84545;--success:#2ecc71;--warn:#f39c12;--purple:#8e44ad;--text:#e2eaf4;--text2:#98afc7;--border:#1e3a58;--card:#13253d;--card2:#182f4a;--sw:260px;--th:58px;--brand:#303F9F;--brand-light:#3949AB;--brand-glow:rgba(48,63,159,.15);--brand-dark:#1A237E}
.cm-portal-app{font-family:'Segoe UI',system-ui,sans-serif;background:var(--navy);color:var(--text);display:flex;height:100vh;overflow:hidden;font-size:13px}
.sb-logo{border-bottom:1px solid var(--border);position:relative}
.sb-profile{display:flex;align-items:center;gap:10px;padding:14px 18px;margin-top:auto;border-top:1px solid var(--border);flex-shrink:0;transition:padding .25s ease}
.sb-profile-ident{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.user-profile-trigger{background:none;border:none;padding:8px 10px;margin:-8px -10px;cursor:pointer;text-align:left;font:inherit;color:inherit;border-radius:8px;flex:1;min-width:0;display:flex;align-items:center;gap:10px}
.user-profile-trigger:hover{background:rgba(22,45,71,.55)}
.user-profile-trigger:focus-visible{outline:2px solid var(--brand-light);outline-offset:2px}
#sb.collapsed .sb-profile{flex-direction:column;gap:12px}
#sb.collapsed .sb-profile-ident{justify-content:center;width:100%}
#sb.collapsed .user-profile-trigger{margin:0;padding:4px;justify-content:center;width:100%}
#sb.collapsed .portal-logout-btn{width:28px;height:28px;margin-left:0}
#sb.collapsed .portal-logout-btn svg{width:13px;height:13px}
.sb-content{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden}
.sb-content::-webkit-scrollbar{width:3px}
.sb-content::-webkit-scrollbar-thumb{background:var(--border)}
.sb-logo .li{border-radius:10px}
.ni-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;transition:opacity .2s ease}
.sb-logo .lt{font-size:16px;font-weight:800;color:#fff}.sb-logo .lt span{color:var(--brand-light)}
.sb-logo .lt small{display:block;font-size:10px;color:var(--text2);font-weight:500;letter-spacing:.5px}
.sbl{font-size:10px;font-weight:700;text-transform:uppercase;color:var(--text2);letter-spacing:1px;padding:14px 18px 4px}
.ni{display:flex;align-items:center;gap:9px;padding:9px 18px;cursor:pointer;font-size:12.5px;color:var(--text2);border-left:3px solid transparent;transition:border-left-color .12s ease;white-space:nowrap}
.ni:hover{background:var(--navy3);color:var(--text);border-left-color:var(--brand)}
.ni.active{background:var(--navy3);color:var(--brand);border-left-color:var(--brand);font-weight:600}
.ni.disabled{opacity:.55;cursor:default}
.ni.disabled:hover{background:transparent;color:var(--text2);border-left-color:transparent}
.ni i{width:16px;text-align:center;font-size:12px}
.nb{margin-left:auto;background:var(--danger);color:#fff;font-size:9px;padding:1px 5px;border-radius:8px;font-weight:700}
.nb.bl{background:var(--brand)}.nb.w{background:var(--warn)}
.user-ava{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-dark));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;overflow:hidden;flex-shrink:0}
.user-info .un{font-size:12px;font-weight:600;color:#fff}.user-info .ur{font-size:10px;color:var(--brand-light)}
#main{flex:1;display:flex;flex-direction:column;overflow:hidden}
#topbar{height:var(--th);background:var(--navy2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 20px;gap:12px;flex-shrink:0}
#pg-title{font-size:15px;font-weight:700;color:#fff;flex:1;display:flex;align-items:center;gap:8px}
#pg-title .ic{color:var(--brand-light);font-size:16px}
.tbtn{background:var(--card2);border:1px solid var(--border);color:var(--text2);padding:6px 12px;border-radius:7px;font-size:11px;cursor:pointer;display:flex;align-items:center;gap:5px;transition:transform .12s ease,box-shadow .12s ease;white-space:nowrap}
.tbtn.pri{background:var(--accent);border-color:var(--accent);color:#fff}.tbtn.brand{background:var(--brand-glow);border-color:rgba(48,63,159,.5);color:var(--brand-light)}
.tbtn.green{background:rgba(46,204,113,.15);border-color:rgba(46,204,113,.4);color:var(--success)}.tbtn.danger{background:rgba(232,69,69,.15);border-color:rgba(232,69,69,.4);color:var(--danger)}
.tbtn.orange{background:rgba(230,81,0,.15);border-color:rgba(230,81,0,.4);color:#EF6C00}.tbtn.purple{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}.tbtn.emergency{background:rgba(232,69,69,.2);border:2px solid rgba(232,69,69,.6);color:#e84545;font-weight:700}
#content{flex:1;overflow-y:auto;padding:20px}
.row{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:14px}.col{flex:1;min-width:0}
.c2{flex:0 0 calc(50% - 7px)}.c3{flex:0 0 calc(33.33% - 10px)}.c4{flex:0 0 calc(25% - 11px)}
.card{background:var(--card);border:1px solid var(--border);border-radius:11px;padding:18px}
.ch{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px}
.sc{background:var(--card);border:1px solid var(--border);border-radius:11px;padding:16px 18px}
.sc .sl{font-size:10px;color:var(--text2);text-transform:uppercase}.sc .sv{font-size:26px;font-weight:800;color:#fff;margin:4px 0}.sc .ss{font-size:10px;color:var(--text2)}
.sc .si{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;margin-bottom:6px}
.tw{overflow-x:auto;border:none;outline:none}.cm-portal-dom-root table{width:100%;border-collapse:collapse;border:none;outline:none;box-shadow:none}.cm-portal-dom-root table td,.cm-portal-dom-root table th{border-left:none!important;border-right:none!important;border-top:none!important}.cm-portal-dom-root table tbody tr:last-child{border-bottom:none!important}
.cm-portal-dom-root thead th{background:var(--card2);color:var(--text2);font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;padding:9px 12px;text-align:left;white-space:nowrap;border-bottom:1px solid var(--border)}
.cm-portal-dom-root tbody tr{border-bottom:1px solid rgba(30,58,88,.45)}.cm-portal-dom-root tbody tr:hover{background:var(--card2)}
.cm-portal-dom-root tbody td{padding:10px 12px;vertical-align:middle;color:var(--text)}
/* All tables inside cards: same density as Vessel Manning / .tw tables (override legacy inline padding + .cm-table-dense) */
.card table{font-size:13px!important}
.card table thead th,.card table tbody th{
  padding:9px 12px!important;
  background:var(--card2)!important;
  color:var(--text2)!important;
  font-size:10.5px!important;
  font-weight:700!important;
  text-transform:uppercase!important;
  letter-spacing:.4px!important;
  text-align:left!important;
  white-space:nowrap!important;
  border-bottom:1px solid var(--border)!important;
}
.card table tbody td{padding:10px 12px!important;vertical-align:middle!important;font-size:inherit!important;color:var(--text)!important}
.b{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:20px;font-size:10.5px;font-weight:600}.b-green{background:rgba(46,204,113,.14);color:#2ecc71}.b-red{background:rgba(232,69,69,.14);color:#e84545}.b-gold{background:rgba(244,185,66,.14);color:var(--gold)}.b-blue{background:rgba(26,143,227,.14);color:#1a8fe3}.b-brand{background:var(--brand-glow);color:var(--brand-light)}.b-teal{background:rgba(15,196,181,.14);color:#0fc4b5}.b-gray{background:rgba(152,175,199,.1);color:var(--text2)}.b-purple{background:rgba(142,68,173,.14);color:#a855f7}.b-orange{background:rgba(230,81,0,.14);color:#EF6C00}
.tbtn.blue{background:rgba(26,143,227,.15);border-color:rgba(26,143,227,.4);color:#1a8fe3}
.tabs{display:flex;gap:2px;background:var(--card2);border-radius:8px;padding:3px;margin-bottom:16px;width:fit-content;flex-wrap:wrap}
.tb{padding:6px 14px;border-radius:6px;font-size:11.5px;font-weight:600;cursor:pointer;color:var(--text2);border:none;background:transparent}.tb.active{background:var(--brand);color:#fff}
.tp{display:none}.tp.active{display:block}
.info-bar{background:rgba(48,63,159,.12);border:1px solid rgba(48,63,159,.3);border-radius:8px;padding:10px 14px;font-size:11px;color:var(--brand-light);display:flex;align-items:center;gap:8px;margin-bottom:14px}
.fg{margin-bottom:12px}
.fl{display:block;font-size:11px;font-weight:600;color:var(--text2);margin-bottom:4px;text-transform:uppercase;letter-spacing:.4px}
.cm-portal-dom-root input.fi,.cm-portal-dom-root select.fi,.cm-portal-dom-root textarea.fi{width:100%;background:var(--field-bg,var(--navy3));border:1px solid var(--border);border-radius:7px;padding:8px 12px;color:var(--text);font-size:12px;outline:none}
.cm-portal-dom-root input.fi::placeholder,.cm-portal-dom-root textarea.fi::placeholder{color:var(--text2);opacity:.55}
.cm-portal-dom-root select.fi{cursor:pointer}
.cm-portal-dom-root textarea.fi{resize:vertical;min-height:72px}
.cm-portal-dom-root .form-row{display:flex;gap:16px 18px;flex-wrap:wrap;margin-bottom:20px;align-items:flex-start}
.cm-portal-dom-root .form-row > .fi,.cm-portal-dom-root .form-row .fg{flex:1 1 180px;min-width:160px;display:flex;flex-direction:column;gap:8px;background:transparent!important;border:none!important;padding:0!important;box-shadow:none!important}
.cm-portal-dom-root .form-row > .fi label,.cm-portal-dom-root .form-row .fg .fl{display:block;font-size:10.5px;font-weight:600;color:var(--text2);margin-bottom:0;text-transform:uppercase;letter-spacing:.3px;line-height:1.3}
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
  { label: 'Strategic Overview', items: [{ id: 's-dash', icon: 'gauge-high', text: 'Dashboard', badge: 'Live', badgeClass: 'bl' }, { id: 's-kpi', icon: 'chart-line', text: 'KPI Dashboard' }, { id: 's-approvals', icon: 'clipboard-check', text: 'Approval Queue' }, { id: 's-staff', icon: 'users-gear', text: 'Staff Activity Monitor' }] },
  { label: 'Fleet & Manning', items: [{ id: 's-gantt', icon: 'bars-staggered', text: 'Gantt Planner' }, { id: 's-crewmatrix', icon: 'table-cells', text: 'Crew Matrix & Budget' }, { id: 's-manning', icon: 'ship', text: 'Vessel Manning Status' }, { id: 's-manning-detail', icon: 'users-rectangle', text: 'Vessel Manning Detail' }, { id: 's-pool', icon: 'database', text: 'Crew Pool (View)' }, { id: 's-profile', icon: 'id-card', text: 'Crew Profile (View)' }] },
  { label: 'Operations Oversight', items: [{ id: 's-crewchange', icon: 'right-left', text: 'Crew Changes', badge: '12' }, { id: 's-rotation', icon: 'rotate', text: 'Crew Rotation Planning' }, { id: 's-signon', icon: 'arrow-right-to-bracket', text: 'Sign-On / Sign-Off' }, { id: 's-contract', icon: 'file-signature', text: 'Contracts (Review)' }] },
  { label: 'Documents & Compliance', items: [{ id: 's-certdoc', icon: 'certificate', text: 'Certificates & Docs' }, { id: 's-certexpiry', icon: 'clock-rotate-left', text: 'Certificate Expiry', badge: '28', badgeClass: 'w' }, { id: 's-training', icon: 'graduation-cap', text: 'Training & Competency' }, { id: 's-psc', icon: 'passport', text: 'STCW / MLC / Flag / PSC' }, { id: 's-flag', icon: 'flag', text: 'Flag State Compliance' }] },
  { label: 'Budget & Finance', items: [{ id: 's-budget', icon: 'wallet', text: 'Budget / Cost & Expenses' }, { id: 's-wage', icon: 'money-bill-wave', text: 'Wage & Payroll' }, { id: 's-travel', icon: 'plane', text: 'Travel & Logistics' }] },
  { label: 'Agencies & Agents', items: [{ id: 's-manningagent', icon: 'building', text: 'Manning Agencies' }, { id: 's-portagent', icon: 'anchor', text: 'Port Agents' }] },
  { label: 'HR & Welfare', items: [{ id: 's-leave', icon: 'calendar-check', text: 'Leave & Vacation' }, { id: 's-medical', icon: 'heart-pulse', text: 'Medical & Fitness' }, { id: 's-provisions', icon: 'utensils', text: 'Provisions & Accommodation' }, { id: 's-complaints', icon: 'comment-dots', text: 'Complaints & Grievances' }, { id: 's-meetings', icon: 'video', text: 'Meetings & Reviews' }, { id: 's-discipline', icon: 'gavel', text: 'Disciplinary Actions' }, { id: 's-recruit', icon: 'user-plus', text: 'Recruitment & Talent' }, { id: 's-appraisal', icon: 'star-half-stroke', text: 'Crew Appraisals' }, { id: 's-insurance', icon: 'shield-heart', text: 'Insurance & P&I' }] },
  { label: 'Policy & Strategy', items: [{ id: 's-policy', icon: 'book', text: 'Policy & SOP' }, { id: 's-comms', icon: 'tower-broadcast', text: 'Communication Hub' }, { id: 's-reports', icon: 'chart-pie', text: 'Reports & Analytics' }] },
  { label: 'AI Features', items: [{ id: 's-ai-match', icon: 'brain', text: 'AI Crew Match' }, { id: 's-ai-schedule', icon: 'calendar-check', text: 'AI Crew Scheduler' }, { id: 's-ai-chat', icon: 'comments', text: 'AI Chat' }, { id: 's-ai-compliance', icon: 'shield-halved', text: 'AI Compliance' }] },
  { label: 'System', items: [{ id: 's-escalation', icon: 'arrows-up-down', text: 'Inter-Portal Escalations', badge: '5' }, { id: 's-audit', icon: 'list-check', text: 'Audit Trail & Logs' }, { id: 's-settings', icon: 'sliders', text: 'Settings & Config' }] },
];

const titles = {
  's-dash': 'Dashboard',
  's-kpi': 'KPI Dashboard',
  's-fleet-vessels': 'Fleet Vessels Database',
  's-approvals': 'Approval Queue',
  's-staff': 'Staff Activity Monitor',
  's-gantt': 'Gantt Planner',
  's-crewmatrix': 'Crew Matrix & Budget',
  's-manning': 'Vessel Manning Status',
  's-manning-detail': 'Vessel Manning Detail',
  's-pool': 'Crew Pool (View)',
  's-account': 'My Profile',
  's-profile': 'Crew Profile (View)',
  's-profile-detail': 'Crew Profile Details',
  's-crewchange': 'Crew Change Management',
  's-rotation': 'Crew Rotation Planning',
  's-signon': 'Sign-On / Sign-Off',
  's-contract': 'Contracts (Review)',
  's-certdoc': 'Certificates & Docs',
  's-certexpiry': 'Certificate Expiry',
  's-training': 'Training & Competency',
  's-psc': 'STCW / MLC / Flag / PSC',
  's-flag': 'Flag State Compliance',
  's-budget': 'Budget / Cost & Expenses',
  's-wage': 'Wage & Payroll',
  's-travel': 'Travel & Logistics',
  's-manningagent': 'Manning Agencies',
  's-portagent': 'Port Agents',
  's-leave': 'Leave & Vacation',
  's-medical': 'Medical & Fitness',
  's-provisions': 'Provisions & Accommodation',
  's-complaints': 'Complaints & Grievances',
  's-meetings': 'Meetings & Reviews',
  's-discipline': 'Disciplinary Actions',
  's-recruit': 'Recruitment & Talent',
  's-appraisal': 'Crew Appraisals',
  's-insurance': 'Insurance & P&I',
  's-policy': 'Policy & SOP',
  's-comms': 'Communication Hub',
  's-reports': 'Reports & Analytics',
  's-ai-match': 'AI Crew Match',
  's-ai-schedule': 'AI Crew Scheduler',
  's-ai-chat': 'AI Chat',
  's-ai-compliance': 'AI Compliance',
  's-escalation': 'Inter-Portal Escalations',
  's-audit': 'Audit Trail & Logs',
  's-settings': 'Settings & Configuration',
};

const icons = {
  's-dash': 'gauge-high',
  's-kpi': 'chart-line',
  's-fleet-vessels': 'ship',
  's-approvals': 'clipboard-check',
  's-staff': 'users-gear',
  's-gantt': 'bars-staggered',
  's-crewmatrix': 'table-cells',
  's-manning': 'ship',
  's-manning-detail': 'users-rectangle',
  's-pool': 'database',
  's-account': 'user',
  's-profile': 'id-card',
  's-profile-detail': 'id-card',
  's-crewchange': 'right-left',
  's-rotation': 'rotate',
  's-signon': 'arrow-right-to-bracket',
  's-contract': 'file-signature',
  's-certdoc': 'certificate',
  's-certexpiry': 'clock-rotate-left',
  's-training': 'graduation-cap',
  's-psc': 'passport',
  's-flag': 'flag',
  's-budget': 'wallet',
  's-wage': 'money-bill-wave',
  's-travel': 'plane',
  's-manningagent': 'building',
  's-portagent': 'anchor',
  's-leave': 'calendar-check',
  's-medical': 'heart-pulse',
  's-provisions': 'utensils',
  's-complaints': 'comment-dots',
  's-meetings': 'video',
  's-discipline': 'gavel',
  's-recruit': 'user-plus',
  's-appraisal': 'star-half-stroke',
  's-insurance': 'shield-heart',
  's-policy': 'book',
  's-comms': 'tower-broadcast',
  's-reports': 'chart-pie',
  's-ai-match': 'brain',
  's-ai-schedule': 'calendar-check',
  's-ai-chat': 'comments',
  's-ai-compliance': 'shield-halved',
  's-escalation': 'arrows-up-down',
  's-audit': 'list-check',
  's-settings': 'sliders',
};

/** Sidebar items not yet opened for navigation. */
const disabledMenuIds = new Set([]);

/** Topbar notifications (same pattern as HR Director portal — timeline list in modal). */
const CM_NOTIFICATIONS_LIST = [
  { title: 'Approval Pending — Emergency CC', desc: 'Master repatriation — MV Horizon Trader ($8,200)', time: '30 min ago', icon: 'fa-triangle-exclamation', color: 'var(--danger)', bg: 'rgba(232,69,69,.12)' },
  { title: 'Escalation from Superintendent', desc: 'Manning shortage MV Horizon — 3 days open', time: '1 hour ago', icon: 'fa-arrow-up-right-from-square', color: 'var(--danger)', bg: 'rgba(232,69,69,.12)' },
  { title: 'Certificate Expiry Cluster', desc: '28 crew certs due within 45 days — fleet rollup', time: '2 hours ago', icon: 'fa-certificate', color: 'var(--warn)', bg: 'rgba(230,81,0,.14)' },
  { title: 'Budget Line Near Cap', desc: 'Travel Q2 at 92% — MD visibility recommended', time: '3 hours ago', icon: 'fa-sack-dollar', color: 'var(--gold)', bg: 'rgba(244,185,66,.12)' },
  { title: 'Contract Extension Queue', desc: '3 officer extensions awaiting CM sign-off', time: '5 hours ago', icon: 'fa-file-signature', color: 'var(--brand-light)', bg: 'rgba(48,63,159,.12)' },
  { title: 'Port Agent SLA Breach Risk', desc: 'Mumbai Marine Agency — response time 4.5h (Med)', time: '6 hours ago', icon: 'fa-anchor', color: 'var(--warn)', bg: 'rgba(230,81,0,.14)' },
  { title: 'Training Batch — Approval', desc: 'ECDIS Generic (8) — MSTC Manila — $24K', time: '1 day ago', icon: 'fa-graduation-cap', color: 'var(--success)', bg: 'rgba(46,204,113,.12)' },
  { title: 'Inter-Portal: HR → CM', desc: 'MLC rest-hour summary Q1 — review by 12-May', time: '1 day ago', icon: 'fa-arrows-left-right', color: 'var(--accent)', bg: 'rgba(48,63,159,.1)' },
];

const resolveDisplayName = (u) => {
  const raw =
    u?.staffName ??
    u?.contactPerson ??
    u?.fullName ??
    u?.loginName ??
    u?.username ??
    (u?.firstName || u?.lastName ? `${u?.firstName || ''} ${u?.lastName || ''}` : '') ??
    u?.email ??
    '';
  const name = String(raw || '').trim();
  return name || 'User';
};

const resolveInitials = (u, displayName) => {
  const first = String(u?.firstName || '').trim();
  const last = String(u?.lastName || '').trim();
  if (first || last) {
    return `${first.charAt(0) || ''}${last.charAt(0) || ''}`.toUpperCase() || 'U';
  }
  const parts = String(displayName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const initials = `${parts[0]?.charAt(0) || ''}${parts[1]?.charAt(0) || ''}`.toUpperCase();
  return initials || 'U';
};

const resolveDisplayRole = (u) => {
  const raw = u?.staffDesignation ?? u?.designation ?? u?.role ?? '';
  const role = String(raw || '').trim();
  if (role) return role;
  if (u?.isStaff) return 'Staff';
  return 'User';
};

const CM_PROFILE_PREDEFINED_BANNERS = [
  { id: 1, name: 'Deep Sea', url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80' },
  { id: 2, name: 'Sunset Marine', url: 'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?auto=format&fit=crop&q=80' },
  { id: 3, name: 'Ocean Blueprint', url: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80' },
  { id: 4, name: 'Vessel Night', url: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80' },
];

const EMPTY_POLICY_FORM = {
  policyId: '',
  title: '',
  category: 'Operations',
  version: 'v1.0',
  effectiveDate: '',
  reviewDate: '',
  content: '',
  distribution: 'All Staff + Vessels',
};

const EMPTY_INSURANCE_FORM = {
  policyNo: '',
  provider: '',
  coverType: 'Crew P&I',
  validFrom: '',
  validTo: '',
  premiumUSD: '',
  coverage: '',
  vesselName: '',
};

const DEFAULT_ACTIVE_TABS = {
  appr: 'all',
  payrollSub: 'wage',
  fleetVessels: 'All Fleet',
  staff: 'all',
  gantt: 'vessel',
  matrix: 'matrices',
  manning: 'all',
  manningDetail: 'manifest',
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
};

const CM_SESSION_STORAGE_KEY = 'crewing-manager-nav-session';
const THEME_STORAGE_KEY = 'crewing-manager-theme';

function loadCmNavigationSession() {
  try {
    const raw = sessionStorage.getItem(CM_SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveCmNavigationSession(payload) {
  try {
    sessionStorage.setItem(CM_SESSION_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

function clearCmNavigationSession() {
  try {
    sessionStorage.removeItem(CM_SESSION_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

function resolveInitialActiveScreen() {
  const saved = loadCmNavigationSession();
  const screen = saved?.activeScreen;
  if (screen && (titles[screen] || screen === 's-profile-detail')) return screen;
  return 's-dash';
}

function resolveInitialActiveTabs() {
  const saved = loadCmNavigationSession();
  if (saved?.activeTabs && typeof saved.activeTabs === 'object') {
    return { ...DEFAULT_ACTIVE_TABS, ...saved.activeTabs };
  }
  return DEFAULT_ACTIVE_TABS;
}

function resolveInitialSidebarCollapsed() {
  const saved = loadCmNavigationSession();
  return Boolean(saved?.sidebarCollapsed);
}

function CrewingManagerPortalDashboardShell() {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const { activeScreen, nav } = useRankScreenNav({
    screens: SCREEN_IDS,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
  });
  const setActiveScreen = nav;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(resolveInitialSidebarCollapsed);
  const [colorMode, setColorMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [localAvatarUrl, setLocalAvatarUrl] = useState('');
  const [localBannerUrl, setLocalBannerUrl] = useState('');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);
  const [selectedCrewId, setSelectedCrewId] = useState('');
  const [selectedCrewRow, setSelectedCrewRow] = useState(null);
  const [portalConfigVersion, setPortalConfigVersion] = useState(0);

  useEffect(() => {
    const handleConfigUpdate = () => {
      setPortalConfigVersion((v) => v + 1);
    };
    window.addEventListener('portal_config_updated', handleConfigUpdate);
    return () => window.removeEventListener('portal_config_updated', handleConfigUpdate);
  }, []);

  const visibleMenu = useMemo(() => {
    return (menu || [])
      .map((section) => ({
        ...section,
        items: (section.items || []).filter((item) =>
          isSectionPermitted('crewing-manager', item.id, user)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [user, portalConfigVersion]);

  useEffect(() => {
    if (activeScreen && !isSectionPermitted('crewing-manager', activeScreen, user)) {
      setActiveScreen(DEFAULT_PAGE_ID);
    }
  }, [activeScreen, user, portalConfigVersion, setActiveScreen]);

  const displayName = useMemo(() => resolveDisplayName(user), [user]);
  const displayRole = useMemo(() => resolveDisplayRole(user), [user]);
  const displayInitials = useMemo(() => resolveInitials(user, displayName), [user, displayName]);
  const profileImageUrl = localAvatarUrl || user?.profileImageUrl || user?.photoUrl || '';
  const profileEmail = user?.email || '—';
  const profilePhone = user?.phone || user?.phoneNumber || user?.mobile || user?.contactNumber || '—';
  const profileCompany = user?.companyName || user?.company?.name || user?.department || '—';
  const profileUsername = user?.username || user?.loginName || user?.staffId || user?.employeeId || '—';
  const profileStatusLabel = user?.isActive !== false ? 'Active' : 'Inactive';
  const profileMemberSinceDisplay = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : '—';
  const profileLastLoginDisplay = user?.lastLogin
    ? new Date(user.lastLogin).toLocaleString()
    : '—';
  const assignedVesselCount = Array.isArray(user?.assignedVessels) ? user.assignedVessels.length : 0;

  useEffect(() => {
    setLocalAvatarUrl(user?.profileImageUrl || user?.photoUrl || '');
    setLocalBannerUrl(user?.profileBannerUrl || '');
  }, [user?.profileImageUrl, user?.photoUrl, user?.profileBannerUrl, user?._id]);

  const validateProfileImage = (file) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return false;
    }
    return true;
  };

  const handleCmAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !validateProfileImage(file)) return;
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const resp = await api.post('/client/profile/avatar', formData);
      const data = resp.data;
      if (data.profileImageUrl) {
        setLocalAvatarUrl(data.profileImageUrl);
        setUser((prev) => ({ ...(prev || {}), profileImageUrl: data.profileImageUrl }));
        toast.success('Profile photo updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading image');
    }
  };

  const handleCmBannerUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !validateProfileImage(file)) return;
    const formData = new FormData();
    formData.append('banner', file);
    try {
      const resp = await api.post('/client/profile/banner', formData);
      const data = resp.data;
      if (data.profileBannerUrl) {
        setLocalBannerUrl(data.profileBannerUrl);
        setUser((prev) => ({ ...(prev || {}), profileBannerUrl: data.profileBannerUrl }));
        setIsBannerPickerOpen(false);
        toast.success('Profile banner updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading banner');
    }
  };

  const selectCmPredefinedBanner = async (url) => {
    try {
      await api.post('/client/profile/banner-predefined', { bannerUrl: url });
      setLocalBannerUrl(url);
      setUser((prev) => ({ ...(prev || {}), profileBannerUrl: url }));
      setIsBannerPickerOpen(false);
      toast.success('Profile banner updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update banner');
    }
  };

  const openSidebarProfile = () => {
    setActiveScreen('s-account');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    clearCmNavigationSession();
    logout();
    navigate('/login');
  };
  const [openModal, setOpenModal] = useState('');
  const [selectedApprovalId, setSelectedApprovalId] = useState('');
  const [selectedApprovalItem, setSelectedApprovalItem] = useState(null);
  const [detailCcId, setDetailCcId] = useState('');
  const [approvalInbox, setApprovalInbox] = useState([]);
  const [cmLeaveRows, setCmLeaveRows] = useState([]);
  const [cmLeaveHistory, setCmLeaveHistory] = useState([]);
  const [cmLeaveSummary, setCmLeaveSummary] = useState(null);
  const [approvalHistory, setApprovalHistory] = useState([]);
  const [approvalStats, setApprovalStats] = useState({
    urgent: 0,
    pending: 0,
    approvedMtd: 0,
    rejectedMtd: 0,
  });
  const [crewChangeRows, setCrewChangeRows] = useState([]);
  const [crewChangeStats, setCrewChangeStats] = useState({
    totalPending: 0,
    needApproval: 0,
    completedMtd: 0,
    travelBooked: 0,
  });
  const [contractRows, setContractRows] = useState([]);
  const [expiringContractRows, setExpiringContractRows] = useState([]);
  const [pendingContractRows, setPendingContractRows] = useState([]);
  const [terminatedContractRows, setTerminatedContractRows] = useState([]);
  const [rotationRows, setRotationRows] = useState([]);
  const [certificateRows, setCertificateRows] = useState([]);
  const [criticalCertRows, setCriticalCertRows] = useState([]);
  const [expiring90CertRows, setExpiring90CertRows] = useState([]);
  const [certStats, setCertStats] = useState({
    total: 0, valid: 0, expired: 0, expiring90: 0, expiring30: 0, flagged: 0,
  });
  const approveModalRef = useRef(null);
  const emergencyModalRef = useRef(null);
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedVesselId, setExpandedVesselId] = useState(null);
  const [activeTabs, setActiveTabs] = useState(resolveInitialActiveTabs);
  const [manningAgents, setManningAgents] = useState([]);
  const [portAgents, setPortAgents] = useState([]);
  const [manningForm, setManningForm] = useState(EMPTY_MANNING_FORM);
  const [portForm, setPortForm] = useState(EMPTY_PORT_FORM);
  const [agentSaving, setAgentSaving] = useState(false);
  const [crewMatrixForm, setCrewMatrixForm] = useState(EMPTY_CREW_MATRIX_FORM);
  const [matrixSaving, setMatrixSaving] = useState(false);
  const [kpiSidebarBadges, setKpiSidebarBadges] = useState({});
  const [kpiOverview, setKpiOverview] = useState(null);
  const [policyRows, setPolicyRows] = useState([]);
  const [policyLoading, setPolicyLoading] = useState(false);
  const [policyForm, setPolicyForm] = useState(EMPTY_POLICY_FORM);
  const [policySaving, setPolicySaving] = useState(false);
  const [policyChangeLogs, setPolicyChangeLogs] = useState([]);
  const [policySearchTerm, setPolicySearchTerm] = useState('');

  const refreshPolicies = useCallback(async () => {
    try {
      setPolicyLoading(true);
      const [resList, resLogs] = await Promise.all([
        api.get('/policies?status=all'),
        api.get('/policies/changes'),
      ]);
      if (resList.data?.data) {
        setPolicyRows(resList.data.data);
      }
      if (resLogs.data?.data) {
        setPolicyChangeLogs(resLogs.data.data);
      }
    } catch (err) {
      console.error('Failed to load policies:', err);
    } finally {
      setPolicyLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeScreen === 's-policy') {
      refreshPolicies();
    }
  }, [activeScreen, refreshPolicies]);

  const [insurancePolicies, setInsurancePolicies] = useState([]);
  const [insuranceLoading, setInsuranceLoading] = useState(false);
  const [insuranceSearch, setInsuranceSearch] = useState('');
  const [insuranceForm, setInsuranceForm] = useState(EMPTY_INSURANCE_FORM);
  const [insuranceSaving, setInsuranceSaving] = useState(false);

  const refreshInsurancePolicies = useCallback(async () => {
    try {
      setInsuranceLoading(true);
      const res = await api.get('/insurance');
      if (res.data?.ok && Array.isArray(res.data.data)) {
        setInsurancePolicies(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load insurance policies:', err);
    } finally {
      setInsuranceLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeScreen === 's-insurance') {
      refreshInsurancePolicies();
    }
  }, [activeScreen, refreshInsurancePolicies]);

  const handleInsuranceSave = async (e) => {
    if (e) e.preventDefault();
    if (!String(insuranceForm.policyNo || '').trim()) {
      toast.error('Policy number is required');
      return;
    }
    if (!String(insuranceForm.provider || '').trim()) {
      toast.error('Provider is required');
      return;
    }
    try {
      setInsuranceSaving(true);
      const res = await api.post('/insurance', insuranceForm);
      if (res.data?.ok) {
        toast.success(res.data.message || 'Insurance policy created successfully');
        setOpenModal('');
        setInsuranceForm(EMPTY_INSURANCE_FORM);
        refreshInsurancePolicies();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to save insurance policy');
    } finally {
      setInsuranceSaving(false);
    }
  };

  const handleVerifyPolicy = async (policyId) => {
    try {
      const res = await api.post(`/insurance/${policyId}/verify`, { remarks: 'Verified by Crewing Manager' });
      if (res.data?.ok) {
        toast.success('Insurance policy verified successfully');
        refreshInsurancePolicies();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to verify policy');
    }
  };

  const handleExpirePolicy = async (policyId) => {
    try {
      const res = await api.post(`/insurance/${policyId}/expire`, { remarks: 'Marked as expired' });
      if (res.data?.ok) {
        toast.success('Insurance policy expired successfully');
        refreshInsurancePolicies();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to expire policy');
    }
  };

  const handlePolicySave = async (e) => {
    if (e) e.preventDefault();
    if (!policyForm.title.trim()) {
      toast.error('Policy Title is required');
      return;
    }
    if (!policyForm.content.trim()) {
      toast.error('Policy Content is required');
      return;
    }
    try {
      setPolicySaving(true);
      const res = await api.post('/policies', policyForm);
      if (res.data?.ok) {
        if (res.data.duplicate) {
          toast.error('Policy already exists');
        } else {
          toast.success('Policy saved successfully as Draft');
          setOpenModal('');
          setPolicyForm(EMPTY_POLICY_FORM);
        }
        refreshPolicies();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to save policy');
    } finally {
      setPolicySaving(false);
    }
  };

  const refreshKpiData = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      if (kpis?.sidebar) setKpiSidebarBadges(kpis.sidebar);
      if (kpis?.overview) setKpiOverview(kpis.overview);
    } catch {
      setKpiSidebarBadges({});
      setKpiOverview(null);
    }
  }, []);

  const handleKpisLoaded = useCallback((sidebar) => {
    if (sidebar) setKpiSidebarBadges(sidebar);
  }, []);

  const cmPagerResetKey = useMemo(
    () => `${activeScreen}|${openModal}|${JSON.stringify(activeTabs)}`,
    [activeScreen, openModal, activeTabs]
  );

  const fetchVesselStats = useCallback(async (options = {}) => {
    const silent = Boolean(options?.silent);
    try {
      if (!silent) setVesselStatsLoading(true);
      const list = await fetchFleetVesselsStats(user);
      setVesselStats(list);
      setClientVessels(list);
    } catch {
      if (!silent) {
        toast.error('Failed to load fleet vessels stats.');
        setClientVessels([]);
      }
    } finally {
      if (!silent) setVesselStatsLoading(false);
    }
  }, [user]);

  useStaffVesselLiveSync(fetchVesselStats);

  const refreshLeave = useCallback(async () => {
    try {
      const [allRes, historyRes] = await Promise.all([
        listLeave(),
        listLeave({ status: 'completed', includeHistory: true }),
      ]);
      setCmLeaveRows(unwrapLeaveList(allRes));
      setCmLeaveHistory(unwrapLeaveList(historyRes));
      setCmLeaveSummary(unwrapLeaveSummary(allRes));
    } catch (err) {
      console.error('[CM] leave load failed', err);
      setCmLeaveRows([]);
      setCmLeaveHistory([]);
    }
  }, []);

  const openLeaveApproval = (row, preferReject = false) => {
    const approvalId = row?.approvalId;
    if (!approvalId || row.status !== 'pending_approval') {
      toast.error('This leave request is not in the approval queue.');
      return;
    }
    openApproveModal(approvalId, {
      _id: approvalId,
      id: approvalId,
      referenceCode: row.referenceCode || row.leaveId,
      title: `${row.crewName || 'Crew'} — ${row.leaveType || 'Leave'}`,
      type: 'leave_request',
      typeLabel: 'Leave Request',
      vessel: row.vesselName ? { name: row.vesselName } : null,
    });
    if (preferReject) {
      window.setTimeout(() => {
        const select = approveModalRef.current?.querySelector('select.fi');
        if (select) select.value = 'Reject';
      }, 0);
    }
  };

  const refreshApprovals = useCallback(async () => {
    try {
      const [inbox, history] = await Promise.all([
        fetchApprovalInbox(),
        fetchApprovalHistory(),
      ]);
      setApprovalInbox(inbox);
      setApprovalHistory(history);
      setApprovalStats(computeApprovalStats(inbox, history));
    } catch (err) {
      console.error('[CM] approval inbox failed', err);
    }
  }, []);

  const handleQuickApproval = useCallback(async (approvalId, action) => {
    if (action === 'rejected' && !await appConfirm('Reject this approval request?')) return;
    let remarks = '';
    if (action === 'rejected' || action === 'request_changes') {
      remarks = window.prompt(action === 'rejected' ? 'Rejection remarks (required):' : 'Change request comments (required):') || '';
      if (!remarks.trim()) {
        toast.error(action === 'rejected' ? 'Rejection remarks are required.' : 'Comments are required.');
        return;
      }
    }
    await decideApproval(approvalId, action, remarks);
    await refreshApprovals();
    await refreshLeave();
  }, [refreshApprovals, refreshLeave]);

  const refreshCrewChangeStats = useCallback(async () => {
    try {
      const { upcoming, history } = await fetchLiveCrewChangesForPlanning();
      const now = new Date();
      const completedMtd = history.filter((item) => {
        if (String(item.status || '').toLowerCase() !== 'completed') return false;
        const d = new Date(item.completedAt || item.updatedAt || item.createdAt);
        if (Number.isNaN(d.getTime())) return false;
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }).length;
      setCrewChangeStats({
        totalPending: upcoming.length,
        needApproval: upcoming.filter((item) => item.status === 'pending_approval').length,
        completedMtd,
        travelBooked: upcoming.filter((item) => {
          const travel = String(item.travelStatus || item.travel?.status || '').toLowerCase();
          return travel === 'booked' || travel === 'confirmed';
        }).length,
      });
    } catch (err) {
      console.error('[CM] crew change stats failed', err);
      setCrewChangeStats({ totalPending: 0, needApproval: 0, completedMtd: 0, travelBooked: 0 });
    }
  }, []);

  const refreshCrewChanges = useCallback(async () => {
    try {
      const tabKey = activeTabs.crewchange;
      let items = [];
      if (tabKey === 'all') {
        items = await fetchAllCrewChanges();
      } else if (tabKey === 'cancelled') {
        const [rejected, cancelled] = await Promise.all([
          fetchCrewChangesForTab('rejected'),
          fetchCrewChangesForTab('cancelled'),
        ]);
        items = [...rejected, ...cancelled];
      } else if (tabKey === 'pending') {
        const upcoming = await fetchCrewChangesForTab('upcoming');
        items = upcoming.filter((i) => i.status === 'pending_approval');
      } else {
        const map = {
          progress: 'in_progress',
          completed: 'completed',
        };
        items = await fetchCrewChangesForTab(map[tabKey] || 'upcoming');
      }
      setCrewChangeRows(items);
    } catch (err) {
      console.error('[CM] crew changes failed', err);
    }
  }, [activeTabs.crewchange]);

  const refreshContracts = useCallback(async () => {
    try {
      const [allRaw, expiringRaw, rotation] = await Promise.all([
        loadAllAssignments(),
        loadExpiringAssignments(90),
        loadRotationAssignments(),
      ]);
      const all = filterContractsOnly(allRaw);
      const expiring = filterContractsOnly(expiringRaw);
      const isActive = (c) => {
        const s = String(c.status || '').toLowerCase();
        return s === 'active' || s === 'upcoming' || s === 'expiring';
      };
      setContractRows(all.filter(isActive));
      setExpiringContractRows(expiring);
      setPendingContractRows(all.filter((c) => String(c.status || '').toLowerCase() === 'pending signature'));
      setTerminatedContractRows(all.filter((c) => String(c.status || '').toLowerCase() === 'expired'));
      setRotationRows(rotation);
    } catch (err) {
      console.error('[CM] contracts failed', err);
    }
  }, []);

  const refreshCertificates = useCallback(async () => {
    try {
      const [all, critical, expiring90] = await Promise.all([
        loadCertificates(),
        loadCriticalCertificates(),
        loadExpiringCertificates(90),
      ]);
      setCertificateRows(all);
      setCriticalCertRows(critical);
      setExpiring90CertRows(expiring90);
      setCertStats(computeCertificateStats(all));
    } catch (err) {
      console.error('[CM] certificates failed', err);
    }
  }, []);

  const refreshAgents = useCallback(async () => {
    try {
      const [manningRes, portRes] = await Promise.all([
        listAgents({ type: 'manning', limit: 100 }),
        listAgents({ type: 'port', limit: 100 }),
      ]);
      setManningAgents(manningRes.data?.agents || []);
      setPortAgents(portRes.data?.agents || []);
    } catch (err) {
      console.error('[CM] agents failed', err);
    }
  }, []);

  const openManningAgencyModal = () => {
    setManningForm(EMPTY_MANNING_FORM);
    setOpenModal('m-manningagency');
  };

  const openPortAgentModal = () => {
    setPortForm(EMPTY_PORT_FORM);
    setOpenModal('m-portagent');
  };

  const handleManningAgencySave = async () => {
    if (!String(manningForm.name || '').trim()) {
      toast.error('Agency name is required');
      return;
    }
    setAgentSaving(true);
    try {
      await createAgent({
        type: 'manning',
        name: manningForm.name.trim(),
        company: manningForm.name.trim(),
        country: manningForm.country,
        licenseNumber: manningForm.licenseNumber,
        licenseExpiry: manningForm.licenseExpiry || undefined,
        contactPerson: manningForm.contactPerson,
        phone: manningForm.phone,
        email: manningForm.email,
        website: manningForm.website,
        services: manningForm.services,
        feeStructure: manningForm.feeStructure,
        contractValue: manningForm.contractValue,
        contractStart: manningForm.contractStart || undefined,
        contractEnd: manningForm.contractEnd || undefined,
        exclusivity: manningForm.exclusivity,
        portalAccess: manningForm.portalAccess,
        kpiTargets: manningForm.kpiTargets,
        notes: manningForm.notes,
        status: 'active',
      });
      toast.success('Manning agency saved');
      setOpenModal('');
      setManningForm(EMPTY_MANNING_FORM);
      await refreshAgents();
    } catch (err) {
      console.error('[CM] manning agency save failed', err);
      toast.error(err.response?.data?.message || 'Failed to save manning agency');
    } finally {
      setAgentSaving(false);
    }
  };

  const openCrewMatrixModal = (vessel = null) => {
    setCrewMatrixForm(vessel ? crewMatrixFromVessel(vessel) : EMPTY_CREW_MATRIX_FORM);
    setOpenModal('m-crewmatrix');
  };

  const handleCrewMatrixVesselChange = (vesselId) => {
    const vessel = vesselStats.find((v) => String(v._id || v.id) === String(vesselId));
    if (!vessel) {
      setCrewMatrixForm((p) => ({ ...p, vesselId }));
      return;
    }
    setCrewMatrixForm({
      ...crewMatrixFromVessel(vessel),
      vesselId: String(vessel._id || vessel.id),
    });
  };

  const handleCrewMatrixSave = async () => {
    if (!String(crewMatrixForm.vesselId || '').trim()) {
      toast.error('Select a vessel');
      return;
    }
    setMatrixSaving(true);
    try {
      await api.put('/client/crewing/crew-matrix', {
        vesselId: crewMatrixForm.vesselId,
        vesselType: crewMatrixForm.vesselType,
        shipowner: crewMatrixForm.shipowner,
        flagState: crewMatrixForm.flagState,
        officersRequired: crewMatrixForm.officersRequired === '' ? 0 : Number(crewMatrixForm.officersRequired),
        ratingsRequired: crewMatrixForm.ratingsRequired === '' ? 0 : Number(crewMatrixForm.ratingsRequired),
        monthlyBudget: crewMatrixForm.monthlyBudget === '' ? 0 : Number(crewMatrixForm.monthlyBudget),
        matrixVersion: crewMatrixForm.matrixVersion,
        positionBreakdown: crewMatrixForm.positionBreakdown,
        specialRequirements: crewMatrixForm.specialRequirements,
        agreementFileName: crewMatrixForm.agreementFileName,
        agreedWithShipowner: crewMatrixForm.agreedWithShipowner,
        notify: crewMatrixForm.notify,
      });
      toast.success('Crew matrix saved');
      setOpenModal('');
      setCrewMatrixForm(EMPTY_CREW_MATRIX_FORM);
      await fetchVesselStats();
    } catch (err) {
      console.error('[CM] crew matrix save failed', err);
      toast.error(err.response?.data?.message || 'Failed to save crew matrix');
    } finally {
      setMatrixSaving(false);
    }
  };

  const handlePortAgentSave = async () => {
    if (!String(portForm.name || '').trim()) {
      toast.error('Agent / company name is required');
      return;
    }
    setAgentSaving(true);
    try {
      await createAgent({
        type: 'port',
        name: portForm.name.trim(),
        company: portForm.name.trim(),
        port: portForm.port,
        country: portForm.country,
        fee: portForm.fee,
        phone: portForm.phone,
        email: portForm.email,
        contractRef: portForm.contractRef,
        contractEnd: portForm.contractEnd || undefined,
        services: portForm.services,
        status: 'active',
      });
      toast.success('Port agent saved');
      setOpenModal('');
      setPortForm(EMPTY_PORT_FORM);
      await refreshAgents();
    } catch (err) {
      console.error('[CM] port agent save failed', err);
      toast.error(err.response?.data?.message || 'Failed to save port agent');
    } finally {
      setAgentSaving(false);
    }
  };

  const cmActorRoleKey = resolveActorRoleKey(user, user?.type || 'client');

  const openApproveModal = (approvalId, fallbackItem = null) => {
    const id = approvalId || '';
    setSelectedApprovalId(id);
    const fromLists = findApprovalInCollections(id, [approvalInbox, approvalHistory]);
    const fromCrewChange = crewChangeRows.find(
      (row) => String(row.approval?._id || row.approval || '') === String(id)
    );
    const resolved = fromLists
      || fallbackItem
      || (fromCrewChange
        ? {
          referenceCode: fromCrewChange.referenceCode,
          title: `Crew Change ${fromCrewChange.referenceCode || ''}`.trim(),
          type: 'crew_change',
          typeLabel: 'Crew Change',
          vessel: fromCrewChange.vessel,
        }
        : null);
    setSelectedApprovalItem(resolved);
    setOpenModal('m-approve');
  };

  const handleApprovalSave = async () => {
    const root = approveModalRef.current;
    if (!root || !selectedApprovalId) {
      toast.error('Select an approval item first.');
      return;
    }
    const decision = root.querySelector('.fg:nth-of-type(2) select, select.fi')?.value || '';
    const fields = [...root.querySelectorAll('.fg')];
    const fieldText = (pattern) => fields
      .find((fg) => pattern.test(fg.querySelector('.fl, label')?.textContent || ''))
      ?.querySelector('textarea')?.value
      ?.trim() || '';
    const remarks = [fieldText(/remarks/i), fieldText(/conditions/i)].filter(Boolean).join('\n');
    const d = String(decision).toLowerCase();
    const action = d.includes('return') || d.includes('revision')
      ? 'request_changes'
      : d.includes('reject') ? 'rejected' : d.includes('approve') ? 'approved' : '';
    if (!action) {
      toast.error('Select Approve, Reject, or Return for Revision.');
      return;
    }
    if ((action === 'rejected' || action === 'request_changes') && !remarks) {
      toast.error(action === 'rejected' ? 'Rejection remarks are required.' : 'Comments are required to request changes.');
      return;
    }
    try {
      await decideApproval(selectedApprovalId, action, remarks);
      setOpenModal('');
      setSelectedApprovalId('');
      setSelectedApprovalItem(null);
      await refreshApprovals();
      await refreshCrewChanges();
      await refreshLeave();
    } catch (err) {
      console.error('[CM] approve failed', err);
    }
  };

  const handleEmergencySave = async () => {
    const root = emergencyModalRef.current;
    if (!root) return;
    try {
      await createFromForm(root, { submit: true });
      setOpenModal('');
      await refreshCrewChanges();
    } catch (err) {
      console.error('[CM] emergency CC failed', err);
    }
  };

  useEffect(() => {
    saveCmNavigationSession({ activeScreen, activeTabs, sidebarCollapsed });
  }, [activeScreen, activeTabs, sidebarCollapsed]);

  useEffect(() => {
    fetchVesselStats();
    refreshKpiData();
  }, [fetchVesselStats, refreshKpiData]);

  useEffect(() => {
    if (activeScreen === 's-dash' || activeScreen === 's-fleet-vessels' || activeScreen === 's-crewmatrix') {
      fetchVesselStats();
    }
    if (activeScreen === 's-dash' || activeScreen === 's-kpi') {
      refreshKpiData();
    }
  }, [activeScreen, fetchVesselStats, refreshKpiData]);

  useEffect(() => {
    const unsub = subscribeToPortalLiveRefresh(() => {
      refreshApprovals();
      refreshLeave();
      refreshCrewChanges();
      refreshCrewChangeStats();
      refreshCertificates();
      refreshContracts();
      refreshKpiData();
    }, 200);
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [refreshApprovals, refreshLeave, refreshCrewChanges, refreshCrewChangeStats, refreshCertificates, refreshContracts, refreshKpiData]);

  useEffect(() => {
    return subscribeToLiveEvents([LIVE_EVENTS.APPROVAL], (payload) => {
      const approval = payload?.approval;
      if (!approval) return;
      const id = String(approval._id || approval.id || payload.approvalId || '');
      if (!id) return;
      const approver = String(approval.currentApprover || '');
      const pending = String(approval.status || payload.status || '').toLowerCase() === 'pending';
      const mine = approver === (cmActorRoleKey || 'crewing_manager');
      const row = { ...approval };
      if (!row.vessel?.name && row.payrollView?.vesselName) {
        row.vessel = { ...(typeof row.vessel === 'object' ? row.vessel : {}), name: row.payrollView.vesselName };
      }
      setApprovalInbox((prev) => {
        const without = prev.filter((item) => String(item._id || item.id) !== id);
        if (!pending || !mine) return without;
        return [row, ...without];
      });
      if (!pending) {
        setApprovalHistory((prev) => [row, ...prev.filter((item) => String(item._id || item.id) !== id)]);
      }
    });
  }, [cmActorRoleKey]);

  useEffect(() => {
    if (activeScreen === 's-approvals') refreshApprovals();
    if (activeScreen === 's-leave') refreshLeave();
    if (activeScreen === 's-crewchange') {
      refreshCrewChanges();
      refreshCrewChangeStats();
    }
    if (activeScreen === 's-contract' || activeScreen === 's-rotation') refreshContracts();
    if (activeScreen === 's-certdoc' || activeScreen === 's-certexpiry') refreshCertificates();
    if (activeScreen === 's-manningagent' || activeScreen === 's-portagent') refreshAgents();
  }, [activeScreen, activeTabs.appr, activeTabs.leave, activeTabs.crewchange, activeTabs.certdoc, activeTabs.certexpiry, activeTabs.rotation, refreshApprovals, refreshLeave, refreshCrewChanges, refreshCrewChangeStats, refreshContracts, refreshCertificates, refreshAgents]);

  useEffect(() => {
    if (activeScreen !== 's-manningagent' && activeScreen !== 's-portagent') return undefined;
    return subscribeToAgentUpdates(() => refreshAgents());
  }, [activeScreen, refreshAgents]);

  useEffect(() => {
    if (openModal !== 'm-emergency') return undefined;
    let cancelled = false;
    const run = async () => {
      try {
        if (getClientVessels().length === 0) {
          await ensureClientVessels(fetchVesselStats);
        }
        if (cancelled) return;
        if (emergencyModalRef.current) {
          populateVesselSelects(emergencyModalRef.current, { force: true });
        }
      } catch (err) {
        console.error('[CM] emergency vessel hydrate failed', err);
      }
    };
    const frame = window.requestAnimationFrame(run);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [openModal, fetchVesselStats]);

  useEffect(() => {
    if (activeScreen !== 's-fleet-vessels') setExpandedVesselId(null);
  }, [activeScreen]);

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
      if (e.key !== 'Escape') return;
      const openSel = document.querySelector('.cm-portal-dom-root .cm-portal-select-shell.open');
      if (openSel) {
        openSel.classList.remove('open');
        const mu = openSel.querySelector('.cm-portal-select-menu');
        if (mu) {
          mu.style.position = '';
          mu.style.left = '';
          mu.style.top = '';
          mu.style.width = '';
          mu.style.maxHeight = '';
          mu.style.zIndex = '';
        }
        return;
      }
      setOpenModal('');
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  /** DPA-style custom dropdown (floating list + rounded menu). Single `select.fi` only. useLayoutEffect avoids native-select flash on paint. */
  useLayoutEffect(() => {
    const root = document.querySelector('.cm-portal-dom-root');
    if (!root) return undefined;

    const nativeSelects = Array.from(root.querySelectorAll('select.fi:not([multiple])'));
    const createdShells = [];

    const clearMenuFixed = (menuEl) => {
      if (!menuEl) return;
      menuEl.style.position = '';
      menuEl.style.left = '';
      menuEl.style.top = '';
      menuEl.style.width = '';
      menuEl.style.minWidth = '';
      menuEl.style.maxWidth = '';
      menuEl.style.maxHeight = '';
      menuEl.style.zIndex = '';
      menuEl.style.right = '';
      menuEl.style.bottom = '';
    };

    /** Nearest ancestor that makes `position:fixed` relative to it (not the viewport). */
    const getFixedContainingBlockRect = (el) => {
      let node = el.parentElement;
      while (node && node !== document.documentElement) {
        const s = window.getComputedStyle(node);
        if (
          (s.transform && s.transform !== 'none') ||
          (s.perspective && s.perspective !== 'none') ||
          (s.filter && s.filter !== 'none') ||
          (s.backdropFilter && s.backdropFilter !== 'none')
        ) {
          return node.getBoundingClientRect();
        }
        node = node.parentElement;
      }
      return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    };

    const positionOpenMenu = () => {
      const openShell = root.querySelector('.cm-portal-select-shell.open');
      if (!openShell) return;
      const tr = openShell.querySelector('.cm-portal-select-trigger');
      const mu = openShell.querySelector('.cm-portal-select-menu');
      if (!tr || !mu) return;
      const rect = tr.getBoundingClientRect();
      const cb = getFixedContainingBlockRect(mu);
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const w = rect.width;
      mu.style.position = 'fixed';
      mu.style.left = `${rect.left - cb.left}px`;
      mu.style.top = `${rect.bottom - cb.top + 4}px`;
      /* `min-width: 100%` on fixed resolves vs. viewport — force exact trigger width */
      mu.style.width = `${w}px`;
      mu.style.minWidth = `${w}px`;
      mu.style.maxWidth = `${w}px`;
      mu.style.right = 'auto';
      mu.style.bottom = 'auto';
      mu.style.zIndex = '12000';
      mu.style.maxHeight = `${Math.min(260, Math.max(100, spaceBelow))}px`;
    };

    const closeAllSelectMenus = () => {
      root.querySelectorAll('.cm-portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
        clearMenuFixed(shell.querySelector('.cm-portal-select-menu'));
      });
    };

    nativeSelects.forEach((select) => {
      select.classList.add('native-select-hidden');

      const existingShell = select.nextElementSibling;
      if (existingShell?.classList?.contains('cm-portal-select-shell')) {
        existingShell.remove();
      }

      const shell = document.createElement('div');
      shell.className = 'cm-portal-select-shell field';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'cm-portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'cm-portal-select-trigger-label';
      const si = select.selectedIndex >= 0 ? select.selectedIndex : 0;
      triggerLabel.textContent = select.options[si]?.text ?? 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'cm-portal-select-trigger-icon';
      triggerIcon.textContent = '▾';
      triggerIcon.setAttribute('aria-hidden', 'true');

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'cm-portal-select-menu';
      menu.setAttribute('role', 'listbox');
      bindCustomSelectMenuScroll(menu);

      Array.from(select.options).forEach((option) => {
        const optionBtn = document.createElement('button');
        optionBtn.type = 'button';
        optionBtn.className = `cm-portal-select-option${option.selected ? ' selected' : ''}`;
        optionBtn.textContent = option.text;
        optionBtn.setAttribute('role', 'option');

        optionBtn.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((o) => {
            o.selected = o.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.cm-portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionBtn.classList.add('selected');
          shell.classList.remove('open');
          clearMenuFixed(menu);
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionBtn);
      });

      shell.appendChild(menu);

      trigger.addEventListener('click', () => {
        const wasOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!wasOpen) {
          shell.classList.add('open');
          requestAnimationFrame(positionOpenMenu);
        }
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    });

    const onDocMouseDown = (event) => {
      if (!event.target.closest('.cm-portal-select-shell')) closeAllSelectMenus();
    };
    const onScrollResize = () => positionOpenMenu();
    document.addEventListener('mousedown', onDocMouseDown);
    window.addEventListener('scroll', onScrollResize, true);
    window.addEventListener('resize', onScrollResize);

    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      window.removeEventListener('scroll', onScrollResize, true);
      window.removeEventListener('resize', onScrollResize);
      createdShells.forEach((shell) => shell.remove());
      nativeSelects.forEach((sel) => sel.classList.remove('native-select-hidden'));
    };
  }, [activeScreen, activeTabs, openModal, colorMode, crewMatrixForm.vesselId, crewMatrixForm.vesselType, crewMatrixForm.agreedWithShipowner, crewMatrixForm.notify]);

  useEffect(() => {
    if (disabledMenuIds.has(activeScreen)) setActiveScreen('s-dash');
  }, [activeScreen]);

  const pageTitle = useMemo(() => {
    if (activeScreen === 's-profile-detail' && selectedCrewId) {
      return `Crew Profile — ${getPortalCrewProfile(selectedCrewId, selectedCrewRow).displayName}`;
    }
    return titles[activeScreen] || 'Dashboard';
  }, [activeScreen, selectedCrewId, selectedCrewRow]);
  const pageIcon = useMemo(() => icons[activeScreen] || 'gauge-high', [activeScreen]);

  const openCrewProfileDetail = useCallback((crewId, row) => {
    setSelectedCrewId(crewId);
    setSelectedCrewRow(row || null);
    setActiveScreen('s-profile-detail');
  }, []);

  const openCrewProfileList = useCallback(() => {
    setSelectedCrewId('');
    setSelectedCrewRow(null);
    setActiveScreen('s-profile');
  }, []);

  const toggleColorMode = () => {
    setColorMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return (
    <div className={`cm-portal-dom-root portal-shell${colorMode === 'light' ? ' cm-theme-light' : ''}`}>
      <style>{portalStyles}</style>
      <div className="cm-portal-app">
        <CmPagerContext.Provider value={cmPagerResetKey}>
          <nav id="sb" className={sidebarCollapsed ? 'collapsed' : ''} aria-label="Crewing Manager navigation">
            <button
              type="button"
              className="sb-toggle"
              onClick={() => setSidebarCollapsed((c) => !c)}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!sidebarCollapsed}
            >
              <i className={`fa-solid ${sidebarCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`} />
            </button>

            <PortalSidebarLogo
              isLightMode={colorMode === 'light'}
              portalTitle="Crewing Manager Portal"
              collapsed={sidebarCollapsed}
            />

            <div className="sb-content">
              {visibleMenu.map((section) => (
                <div key={section.label}>
                  <div className="sbl">{section.label}</div>
                  {section.items.map((item) => (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      title={sidebarCollapsed ? item.text : undefined}
                      className={`ni ${activeScreen === item.id || (item.id === 's-profile' && activeScreen === 's-profile-detail') ? 'active' : ''} ${disabledMenuIds.has(item.id) ? 'disabled' : ''}`}
                      onClick={() => {
                        if (disabledMenuIds.has(item.id)) return;
                        if (item.id === 's-profile') {
                          setSelectedCrewId('');
                          setSelectedCrewRow(null);
                        }
                        setActiveScreen(item.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter' && e.key !== ' ') return;
                        e.preventDefault();
                        if (disabledMenuIds.has(item.id)) return;
                        if (item.id === 's-profile') {
                          setSelectedCrewId('');
                          setSelectedCrewRow(null);
                        }
                        setActiveScreen(item.id);
                      }}
                    >
                      <i className={`fa-solid fa-${item.icon}`} />
                      <span className="ni-text">{item.text}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="sb-profile">
              <button
                type="button"
                className="sb-profile-ident user-profile-trigger"
                onClick={openSidebarProfile}
                title={sidebarCollapsed ? `${displayName} — ${displayRole}` : 'Open profile'}
              >
                <div className="user-ava">
                  {profileImageUrl ? (
                    <img src={profileImageUrl} alt={displayName} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    displayInitials
                  )}
                </div>
                {!sidebarCollapsed && (
                  <div className="user-info">
                    <div className="un">{displayName}</div>
                    <div className="ur">{displayRole}</div>
                  </div>
                )}
              </button>
              <PortalLogoutButton onClick={handleLogout} />
            </div>
          </nav>

          <div id="main">
            <div id="topbar">
              <div id="pg-title"><i className={`fa-solid fa-${pageIcon} ic`} /> {pageTitle}</div>
              <div className="cm-topbar-actions">
                <PortalGlobalSearch
                  className="cm-topbar-search"
                  placeholder="Search fleet, crew, approvals..."
                  ariaLabel="Search fleet, crew, approvals"
                  screens={Object.entries(titles).map(([id, label]) => ({ id, label }))}
                  onSelectResult={(item) => {
                    if (item.screenTarget === 'approvals') {
                      const apId = item.raw?._id || item.raw?.id;
                      if (apId) {
                        openApproveModal(apId, item.raw);
                      } else {
                        setActiveScreen('s-approvals');
                      }
                      return;
                    }
                    if (item.screenTarget === 'vessels') {
                      setActiveScreen('s-fleet-vessels');
                      return;
                    }
                    if (item.screenTarget === 'crew') {
                      const crewKey = item.raw?.crewCode || item.raw?._id || item.raw?.id;
                      if (crewKey && typeof openCrewProfileDetail === 'function') {
                        openCrewProfileDetail(crewKey, item.raw);
                      } else {
                        setActiveScreen('s-profile');
                      }
                      return;
                    }
                    if (item.screenTarget === 'tasks') {
                      setActiveScreen('s-dash');
                      return;
                    }
                    if (item.screenId) setActiveScreen(item.screenId);
                  }}
                />
                <button
                  type="button"
                  className={`tbtn fleet-vessels-btn ${activeScreen === 's-fleet-vessels' ? 'active' : ''}`}
                  onClick={() => setActiveScreen('s-fleet-vessels')}
                  title="Fleet Vessels Database"
                >
                  <i className="fa-solid fa-ship" />
                  Vessels
                  <span className="fleet-vessels-count">
                    {resolvePortalVesselCount(user, vesselStats.length)}
                  </span>
                </button>
                <button type="button" className="tbtn" onClick={() => setOpenModal('notifications')} title="Notifications" aria-label="Notifications">
                  <i className="fa-solid fa-bell" /> <span className="nb">{CM_NOTIFICATIONS_LIST.length}</span>
                </button>
                <button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Assistant</button>
                <button className="tbtn" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-clipboard-check" /> Approvals <span className="nb">{approvalInbox.length}</span></button>
                <button className="tbtn emergency" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Emergency</button>
                <button
                  type="button"
                  className="tbtn cm-topbar-theme-toggle"
                  onClick={toggleColorMode}
                  title={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  aria-label={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  <i className={`fa-solid ${colorMode === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden />
                </button>
              </div>
            </div>

            <div id="content">
              <div key={activeScreen} className="cm-content-pane">
                {activeScreen === 's-account' && (
                  <UnifiedProfileCard
                    displayName={displayName}
                    roleLabel={user?.staffDesignation || user?.designation || displayRole}
                    subtitle={rankProfileSubtitle('Crewing Manager', 'HR / Crewing')}
                    statusActive={user?.isActive !== false}
                    chips={['HR / Crewing', 'Crewing Manager']}
                    profileImageUrl={profileImageUrl}
                    profileBannerUrl={localBannerUrl}
                    stats={[
                      { value: assignedVesselCount, label: 'Assigned Vessels', icon: 'fa-solid fa-ship' },
                      { value: approvalInbox.length, label: 'Pending Approvals', icon: 'fa-solid fa-clipboard-check' },
                      { value: kpiOverview?.managedCrew ?? '—', label: 'Crew Pool (view)', icon: 'fa-solid fa-users' },
                      { value: kpiOverview?.tasksOverdue ?? 0, label: 'Overdue Tasks', icon: 'fa-solid fa-triangle-exclamation' },
                    ]}
                    infoCards={buildRankProfileInfoCards({
                      user,
                      displayName,
                      displayRole: user?.staffDesignation || user?.designation || displayRole,
                      portalName: 'Crewing Manager',
                      loginRole: 'crewing-manager',
                      accessLevel: 'HR / Crewing',
                      departmentDefault: 'HR / Crewing',
                      companyFallback: profileCompany,
                    })}
                    onAvatarFileSelect={(file) => handleCmAvatarUpload({ target: { files: [file], value: '' } })}
                    onBannerFileSelect={(file) => handleCmBannerUpload({ target: { files: [file], value: '' } })}
                    onPredefinedBannerSelect={selectCmPredefinedBanner}
                    extraActions={[{ label: 'Settings', icon: 'fa-solid fa-gear', primary: true, onClick: () => setActiveScreen('s-settings') }]}
                  />
                )}

                {activeScreen === 's-dash' && (

                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-crown" /> <strong>Crewing Manager — Strategic Lead.</strong> Manage department budgets, crew matrices, manning agency relationships, and approve/escalate operational decisions. Monitor all junior staff activities.</CollapsibleNotice>

                    <div className="row" style={{ marginTop: 14 }}>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-users" /></div><div className="sl">Total Crew Pool</div><div className="sv">{kpiOverview ? kpiOverview.managedCrew.toLocaleString() : '—'}</div><div className="ss">Live from crew database</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-ship" /></div><div className="sl">Active Vessels</div><div className="sv">{kpiOverview ? kpiOverview.vesselCount : '—'}</div><div className="ss">{kpiOverview ? `Cert compliance: ${formatPct(kpiOverview.certCompliancePct)}` : 'Loading fleet stats…'}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Pending Approvals</div><div className="sv">{kpiOverview ? (kpiOverview.myPendingApprovals ?? approvalInbox.length) : approvalInbox.length}</div><div className="ss">{kpiOverview ? `Awaiting your decision · ${kpiOverview.departmentPendingApprovals ?? kpiOverview.pendingApprovals ?? 0} dept pending` : 'Awaiting your decision'}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-chart-line" /></div><div className="sl">Task Completion</div><div className="sv">{kpiOverview ? formatPct(kpiOverview.taskCompletionPct) : '—'}</div><div className="ss">{kpiOverview ? (kpiOverview.taskCompletionPct == null ? 'No tasks in window' : `${kpiOverview.tasksOverdue ?? 0} overdue tasks`) : 'Live KPI'}</div></div></div>
                    </div>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-right-left" /></div><div className="sl">Open Crew Changes</div><div className="sv">{kpiOverview ? kpiOverview.openCrewChanges : '—'}</div><div className="ss">{kpiOverview ? `${kpiOverview.crewChangesDue30} due in 30 days` : 'Live from crew changes'}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#0fc4b5,#00897b)', color: '#fff' }}><i className="fa-solid fa-plane" /></div><div className="sl">Travel Pending</div><div className="sv">{kpiOverview ? kpiOverview.travelBookingsPending : '—'}</div><div className="ss">Bookings awaiting confirmation</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#8e44ad,#6c3483)', color: '#fff' }}><i className="fa-solid fa-certificate" /></div><div className="sl">Certs Expiring (30d)</div><div className="sv">{kpiOverview ? kpiOverview.certsExpiringSoon : '—'}</div><div className="ss">{kpiOverview ? `${kpiOverview.certsExpired} already expired` : 'Live certificate tracker'}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,var(--brand),var(--brand-dark))', color: '#fff' }}><i className="fa-solid fa-list-check" /></div><div className="sl">Active Tasks</div><div className="sv">{kpiOverview ? kpiOverview.tasksActive : '—'}</div><div className="ss">{kpiOverview ? `${kpiOverview.tasksDueToday} due today` : 'Department workload'}</div></div></div>
                    </div>

                    <div className="row">
                      <div className="c2">
                        <div className="card">
                          <div className="ch"><h3>Approval Queue (Top Priority)</h3><div className="ca"><button className="tbtn pri" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-arrow-right" /> View All ({approvalInbox.length})</button></div></div>
                          {approvalInbox.length === 0 ? (
                            <div style={{ padding: '18px 14px', textAlign: 'center', color: 'var(--text2)', fontSize: 13 }}>
                              No approvals awaiting your decision.
                            </div>
                          ) : (
                            approvalInbox.slice(0, 3).map((item) => {
                              const id = item._id || item.id;
                              const vesselName = item.vessel?.name || item.vesselName || '';
                              const refLabel = item.referenceCode || item.typeLabel || 'Approval';
                              const title = item.title || item.description || refLabel;
                              const canAct = canActorActOnApproval(item, cmActorRoleKey);
                              return (
                                <div className="approval-queue-item" key={id}>
                                  <div className="aq-icon" style={{ background: 'rgba(26,143,227,.15)', color: '#1a8fe3' }}>
                                    <i className="fa-solid fa-clipboard-check" />
                                  </div>
                                  <div className="aq-content">
                                    <div className="aq-title">{refLabel}{title && title !== refLabel ? ` — ${title}` : ''}</div>
                                    <div className="aq-sub">
                                      {[vesselName, item.requestedByName ? `Submitted by ${item.requestedByName}` : '', item.currentApproverLabel ? `Awaiting ${item.currentApproverLabel}` : ''].filter(Boolean).join(' · ') || 'Pending review'}
                                    </div>
                                  </div>
                                  <div className="aq-actions">
                                    <button
                                      type="button"
                                      className="tbtn"
                                      title="View details"
                                      onClick={() => openApproveModal(id, item)}
                                    >
                                      <i className="fa-solid fa-eye" />
                                    </button>
                                    {canAct ? (
                                      <>
                                        <button
                                          type="button"
                                          className="tbtn green"
                                          title="Approve"
                                          onClick={() => openApproveModal(id, item)}
                                        >
                                          <i className="fa-solid fa-check" />
                                        </button>
                                        <button
                                          type="button"
                                          className="tbtn danger"
                                          title="Reject"
                                          onClick={() => handleQuickApproval(id, 'rejected')}
                                        >
                                          <i className="fa-solid fa-xmark" />
                                        </button>
                                      </>
                                    ) : null}
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                      <div className="c2">
                        <div className="card">
                          <div className="ch"><h3>AI Insights & Recommendations</h3><div className="ca"><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div></div>
                          <div className="timeline-item"><div className="timeline-dot" style={{ background: '#a855f7' }} /><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-brain" /> AI: 5 optimal Master candidates for MV Horizon Trader</div><div className="tc-sub">Matching score 94% — ready for your review</div><div className="tc-time">2 min ago</div></div></div>
                          <div className="timeline-item"><div className="timeline-dot" style={{ background: '#e84545' }} /><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-triangle-exclamation" /> AI: 12 STCW certs at risk before renewal</div><div className="tc-sub">Budget impact: $18K if external courses needed</div><div className="tc-time">15 min ago</div></div></div>
                          <div className="timeline-item"><div className="timeline-dot" style={{ background: '#2ecc71' }} /><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-route" /> AI: Alternative routing saves $4,200 on 3 travel bookings</div><div className="tc-sub">Fujairah crew change — approve savings?</div><div className="tc-time">1 hour ago</div></div></div>
                          <div className="timeline-item"><div className="timeline-dot" style={{ background: '#f39c12' }} /><div className="timeline-content"><div className="tc-title"><i className="fa-solid fa-utensils" /> Provision delay alert: MV Dragon Bulk (3 days overdue)</div><div className="tc-sub">Escalation recommended to Fleet Director</div><div className="tc-time">2 hours ago</div></div></div>
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="c3"><div className="card"><div className="ch"><h3>Junior Staff Activity</h3><div className="ca"><button className="tbtn" onClick={() => setActiveScreen('s-staff')}><i className="fa-solid fa-arrow-right" /> Full View</button></div></div>
                        <div className="timeline-item"><div className="timeline-dot" style={{ background: '#2ecc71' }} /><div className="timeline-content"><div className="tc-title">Sarah Lee (Crewing Supt) processed 3 crew changes</div><div className="tc-time">Last active: 10 min ago</div></div></div>
                        <div className="timeline-item"><div className="timeline-dot" style={{ background: '#1a8fe3' }} /><div className="timeline-content"><div className="tc-title">Anna Kim (Crewing Officer) added 2 new crew profiles</div><div className="tc-time">Last active: 25 min ago</div></div></div>
                        <div className="timeline-item"><div className="timeline-dot" style={{ background: '#f39c12' }} /><div className="timeline-content"><div className="tc-title">Mark Chen (Crew Coordinator) booked 4 travel itineraries</div><div className="tc-time">Last active: 45 min ago</div></div></div>
                      </div></div>
                      <div className="c3"><div className="card"><div className="ch"><h3>Inter-Portal Notifications</h3><div className="ca" /></div>
                        <div className="timeline-item"><div className="timeline-dot" style={{ background: '#f4b942' }} /><div className="timeline-content"><div className="tc-title"><span className="b b-gold">MD</span> Budget approval needed for Q3 training</div><div className="tc-sub">ESC-CM→MD-0042 — $68K</div><div className="tc-time">30 min ago</div></div></div>
                        <div className="timeline-item"><div className="timeline-dot" style={{ background: '#2E7D32' }} /><div className="timeline-content"><div className="tc-title"><span className="b b-green">HR</span> New CBA wage rates approved</div><div className="tc-sub">Effective 01-Jun-2026</div><div className="tc-time">1 hour ago</div></div></div>
                        <div className="timeline-item"><div className="timeline-dot" style={{ background: '#E65100' }} /><div className="timeline-content"><div className="tc-title"><span className="b b-orange">DPA</span> ISM audit crew docs needed</div><div className="tc-sub">MV Atlantic Glory — 15-May-2026</div><div className="tc-time">3 hours ago</div></div></div>
                      </div></div>
                      <div className="c3"><div className="card"><div className="ch"><h3>Budget Overview</h3><div className="ca"><button className="tbtn" onClick={() => setActiveScreen('s-crewmatrix')}><i className="fa-solid fa-arrow-right" /> Detail</button></div></div>
                        <div style={{ marginBottom: 10 }}><span style={{ fontSize: 11, color: 'var(--text2)' }}>Crew Wages (87%)</span><div className="progress-bar"><div className="progress-fill" style={{ width: '87%', background: 'var(--brand-light)' }} /></div><span style={{ fontSize: 10, color: 'var(--brand-light)' }}>$1.24M / $1.42M</span></div>
                        <div style={{ marginBottom: 10 }}><span style={{ fontSize: 11, color: 'var(--text2)' }}>Travel & Logistics (72%)</span><div className="progress-bar"><div className="progress-fill" style={{ width: '72%', background: 'var(--success)' }} /></div><span style={{ fontSize: 10, color: 'var(--success)' }}>$42.5K / $59K</span></div>
                        <div style={{ marginBottom: 10 }}><span style={{ fontSize: 11, color: 'var(--text2)' }}>Training Budget (45%)</span><div className="progress-bar"><div className="progress-fill" style={{ width: '45%', background: 'var(--warn)' }} /></div><span style={{ fontSize: 10, color: 'var(--warn)' }}>$68K / $150K</span></div>
                        <div><span style={{ fontSize: 11, color: 'var(--text2)' }}>Manning Agency Fees (91%)</span><div className="progress-bar"><div className="progress-fill" style={{ width: '91%', background: 'var(--danger)' }} /></div><span style={{ fontSize: 10, color: 'var(--danger)' }}>$182K / $200K — review needed</span></div>
                      </div></div>
                    </div>

                    <div className="row"><div className="col">
                      <div className="card" id="cm-dash-hierarchy"><div className="ch"><h3>Hierarchy & Portal Connections</h3><div className="ca" /></div>
                        <div className="conn-grid">
                          <div className="conn-card" style={{ borderColor: 'rgba(244,185,66,.3)' }}><i className="fa-solid fa-crown" style={{ color: '#f4b942' }} /><div className="cc-name">MD Director</div><div className="cc-role">Budget Approvals · Strategy</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(26,143,227,.3)' }}><i className="fa-solid fa-ship" style={{ color: '#1a8fe3' }} /><div className="cc-name">Fleet Director</div><div className="cc-role">Fleet Manning · Vessel Ops</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(46,125,50,.3)' }}><i className="fa-solid fa-users" style={{ color: '#2E7D32' }} /><div className="cc-name">HR Director</div><div className="cc-role">HR Policies · Contracts · CBA</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(230,81,0,.3)' }}><i className="fa-solid fa-shield-halved" style={{ color: '#E65100' }} /><div className="cc-name">DPA</div><div className="cc-role">ISM · Crew Compliance</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(211,47,47,.3)' }}><i className="fa-solid fa-fire-extinguisher" style={{ color: '#D32F2F' }} /><div className="cc-name">Safety</div><div className="cc-role">Safety Training · Drills</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(123,31,162,.3)' }}><i className="fa-solid fa-clipboard-check" style={{ color: '#7B1FA2' }} /><div className="cc-name">QHSE</div><div className="cc-role">Quality Audits · Standards</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(0,131,143,.3)' }}><i className="fa-solid fa-gear" style={{ color: '#00838F' }} /><div className="cc-name">Technical</div><div className="cc-role">Tech Manning · Quals</div></div>
                          <div className="conn-card" style={{ borderColor: 'rgba(48,63,159,.3)' }}><i className="fa-solid fa-anchor" style={{ color: 'var(--brand-light)' }} /><div className="cc-name">Vessels</div><div className="cc-role">Onboard Crew · Reports</div></div>
                        </div>
                        <CollapsibleNotice className="info-bar" style={{ background: 'var(--brand-glow)', borderColor: 'rgba(48,63,159,.3)' }}><i className="fa-solid fa-sitemap" /> <strong>Direct Reports:</strong> Crewing Superintendent → Sr Crewing Officer → Crewing Officer → Crewing Coordinator → Document Controller &nbsp;|&nbsp; <strong>External:</strong> Manning Agencies · Port Agents</CollapsibleNotice>
                      </div>
                    </div></div>
                  </>
                )}

                {activeScreen === 's-kpi' && (
                  <KpiDashboardScreen screenRootId="s-kpi" onKpisLoaded={handleKpisLoaded} />
                )}

                {activeScreen === 's-fleet-vessels' && (
                  <CmFleetVesselsDatabaseScreen
                    activeTabs={activeTabs}
                    setActiveTabs={setActiveTabs}
                    vesselStats={vesselStats}
                    vesselStatsLoading={vesselStatsLoading}
                    fetchVesselStats={fetchVesselStats}
                    expandedVesselId={expandedVesselId}
                    setExpandedVesselId={setExpandedVesselId}
                  />
                )}

                {activeScreen === 's-approvals' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Items requiring Crewing Manager approval — crew changes, budget overrides, contract extensions, emergency actions, escalations from junior staff.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.appr === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'all' }))}>All Pending</button>
                      <button className={`tb ${activeTabs.appr === 'crew' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'crew' }))}>Crew Changes</button>
                      <button className={`tb ${activeTabs.appr === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'budget' }))}>Budget/Finance</button>
                      <button className={`tb ${activeTabs.appr === 'payroll' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'payroll' }))}>Payroll</button>
                      <button className={`tb ${activeTabs.appr === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'contracts' }))}>Contracts</button>
                      <button className={`tb ${activeTabs.appr === 'training' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'training' }))}>Training</button>
                      <button className={`tb ${activeTabs.appr === 'esc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'esc' }))}>Escalations</button>
                      <button className={`tb ${activeTabs.appr === 'resolved' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'resolved' }))}>Resolved</button>
                    </div>
                    {activeTabs.appr === 'all' && (
                      <>
                        <div className="row">
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Urgent</div><div className="sv">{approvalStats.urgent}</div><div className="ss">Immediate action</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">Pending</div><div className="sv">{approvalStats.pending}</div><div className="ss">Awaiting review</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Approved (MTD)</div><div className="sv">{approvalStats.approvedMtd}</div><div className="ss">This month</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-xmark-circle" /></div><div className="sl">Rejected (MTD)</div><div className="sv">{approvalStats.rejectedMtd}</div><div className="ss">With reasons</div></div></div>
                        </div>
                        <div className="card"><div className="ch"><h3>Pending Approvals</h3></div>
                          <div className="tw"><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                            <PortalLiveApprovalRows
                              items={approvalInbox}
                              colSpan={CM_APPROVAL_COL_SPAN}
                              showAmountColumn
                              canActOnItem={(item) => canActorActOnApproval(item, cmActorRoleKey)}
                              onView={(item) => openApproveModal(item._id || item.id, item)}
                              onApprove={(id) => openApproveModal(id)}
                              onReject={(id) => handleQuickApproval(id, 'rejected')}
                              onRequestChanges={(id) => openApproveModal(id)}
                            />
                          </tbody></table></CmTableWrap></div>
                        </div>
                      </>
                    )}
                    {activeTabs.appr === 'crew' && (
                      <div className="card"><h3>Crew Change Approvals</h3><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                        <PortalLiveApprovalRows
                          items={filterApprovalsByType(approvalInbox, 'crew_change')}
                          colSpan={CM_APPROVAL_COL_SPAN}
                          showAmountColumn
                          canActOnItem={(item) => canActorActOnApproval(item, cmActorRoleKey)}
                          onView={(item) => openApproveModal(item._id || item.id, item)}
                          onApprove={(id) => openApproveModal(id)}
                          onReject={(id) => handleQuickApproval(id, 'rejected')}
                        />
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'payroll' && (
                      <>
                        <div className="tabs" style={{ marginTop: 4 }}>
                          <button
                            type="button"
                            className={`tb ${activeTabs.payrollSub !== 'overtime' ? 'active' : ''}`}
                            onClick={() => setActiveTabs((p) => ({ ...p, payrollSub: 'wage' }))}
                          >
                            Payroll
                          </button>
                          <button
                            type="button"
                            className={`tb ${activeTabs.payrollSub === 'overtime' ? 'active' : ''}`}
                            onClick={() => setActiveTabs((p) => ({ ...p, payrollSub: 'overtime' }))}
                          >
                            Overtime
                          </button>
                        </div>
                        <div className="card">
                          <h3>{activeTabs.payrollSub === 'overtime' ? 'Overtime Approvals' : 'Payroll Approvals'}</h3>
                          <CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                            <PortalLiveApprovalRows
                              items={filterApprovalsByType(approvalInbox, 'payroll').filter((item) => {
                                const kind = String(item?.payrollView?.kind || '').toLowerCase();
                                const code = String(item?.payrollView?.payrollCode || item?.referenceCode || item?.title || '');
                                const isOt = kind === 'overtime' || /^OT-/i.test(code);
                                return activeTabs.payrollSub === 'overtime' ? isOt : !isOt;
                              })}
                              colSpan={CM_APPROVAL_COL_SPAN}
                              showAmountColumn
                              canActOnItem={(item) => canActorActOnApproval(item, cmActorRoleKey)}
                              onView={(item) => openApproveModal(item._id || item.id, item)}
                              onApprove={(id) => openApproveModal(id)}
                              onReject={(id) => handleQuickApproval(id, 'rejected')}
                              onRequestChanges={(id) => openApproveModal(id)}
                            />
                          </tbody></table></CmTableWrap>
                        </div>
                      </>
                    )}
                    {activeTabs.appr === 'budget' && (
                      <div className="card"><h3>Budget & Finance Approvals</h3><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                        <PortalLiveApprovalRows
                          items={filterApprovalsByType(approvalInbox, 'budget')}
                          colSpan={CM_APPROVAL_COL_SPAN}
                          showAmountColumn
                          canActOnItem={(item) => canActorActOnApproval(item, cmActorRoleKey)}
                          onView={(item) => openApproveModal(item._id || item.id, item)}
                          onApprove={(id) => openApproveModal(id)}
                          onReject={(id) => handleQuickApproval(id, 'rejected')}
                        />
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'contracts' && (
                      <div className="card"><h3>Contract Approvals</h3><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                        <PortalLiveApprovalRows
                          items={filterApprovalsByType(approvalInbox, 'contract')}
                          colSpan={CM_APPROVAL_COL_SPAN}
                          showAmountColumn
                          canActOnItem={(item) => canActorActOnApproval(item, cmActorRoleKey)}
                          onView={(item) => openApproveModal(item._id || item.id, item)}
                          onApprove={(id) => openApproveModal(id)}
                          onReject={(id) => handleQuickApproval(id, 'rejected')}
                        />
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'training' && (
                      <div className="card"><h3>Training Approvals</h3><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                        <PortalLiveApprovalRows
                          items={filterApprovalsByType(approvalInbox, 'other')}
                          colSpan={CM_APPROVAL_COL_SPAN}
                          showAmountColumn
                          canActOnItem={(item) => canActorActOnApproval(item, cmActorRoleKey)}
                          onView={(item) => openApproveModal(item._id || item.id, item)}
                          onApprove={(id) => openApproveModal(id)}
                          onReject={(id) => handleQuickApproval(id, 'rejected')}
                        />
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'esc' && (
                      <div className="card"><h3>Escalation Approvals</h3><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                        <PortalLiveApprovalRows items={[]} colSpan={CM_APPROVAL_COL_SPAN} showAmountColumn onApprove={() => {}} onReject={() => {}} />
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'resolved' && (
                      <div className="card"><h3>Resolved Items</h3><CmTableWrap><table><thead>{CM_APPROVAL_TABLE_HEAD}</thead><tbody>
                        <PortalLiveApprovalRows
                          items={approvalHistory}
                          colSpan={CM_APPROVAL_COL_SPAN}
                          showAmountColumn
                          viewOnly
                          onView={(item) => openApproveModal(item._id || item.id, item)}
                          onApprove={() => {}}
                          onReject={() => {}}
                        />
                      </tbody></table></CmTableWrap></div>
                    )}
                  </>
                )}

                {activeScreen === 's-staff' && (
                  <div id="sc-staff">
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Monitor all junior staff activities in real-time. View what Crewing Superintendents, Officers, Coordinators, and Document Controllers are doing. Intervene or reassign as needed.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,var(--brand),var(--brand-dark))', color: '#fff' }}><i className="fa-solid fa-users-gear" /></div><div className="sl">Staff Online</div><div className="sv">8/12</div><div className="ss">Active now</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-list-check" /></div><div className="sl">Tasks Completed (Today)</div><div className="sv">34</div><div className="ss">By all staff</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">Tasks Pending</div><div className="sv">18</div><div className="ss">Across team</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-triangle-exclamation" /></div><div className="sl">Overdue Items</div><div className="sv">3</div><div className="ss">Needs attention</div></div></div>
                    </div>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.staff === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'all' }))}>All Staff</button>
                      <button className={`tb ${activeTabs.staff === 'roles' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'roles' }))}>By Role</button>
                      <button className={`tb ${activeTabs.staff === 'activity' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'activity' }))}>Activity Log</button>
                      <button className={`tb ${activeTabs.staff === 'workload' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'workload' }))}>Workload</button>
                      <button className={`tb ${activeTabs.staff === 'performance' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, staff: 'performance' }))}>Performance</button>
                    </div>
                    {activeTabs.staff === 'all' && (
                      <div className="card">
                        <div className="ch">
                          <h3>All Staff</h3>
                          <div className="ca">
                            <span className="b b-brand" style={{ fontSize: 10 }}>6 team members</span>
                          </div>
                        </div>
                        <div className="tw">
                          <CmTableWrap><table>
                            <thead>
                              <tr>
                                <th>Staff</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Tasks today</th>
                                <th>Pending</th>
                                <th>Activity</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody id="cm-staff-all-tbody" data-users-staff-tbody>
                              <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>Loading live staff directory…</td></tr>
                            </tbody>
                          </table></CmTableWrap>
                        </div>
                      </div>
                    )}
                    {activeTabs.staff === 'roles' && (
                      <div className="card"><h3>Staff by Role</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Vessels</th><th>Active Tasks</th><th>Avg Response</th><th>Workload</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Sarah Lee</td><td>Crewing Superintendent</td><td>Deck</td><td>8</td><td>14</td><td>1.2h</td><td><span className="b b-orange">High</span></td><td>Online</td></tr>
                        <tr><td>Anna Kim</td><td>Sr Crewing Officer</td><td>Engine</td><td>6</td><td>11</td><td>1.5h</td><td><span className="b b-green">Normal</span></td><td>Online</td></tr>
                        <tr><td>Mark Chen</td><td>Crewing Officer</td><td>Deck</td><td>4</td><td>9</td><td>2.1h</td><td><span className="b b-green">Normal</span></td><td>Online</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.staff === 'activity' && (
                      <AuditActivityHistoryScreen
                        embedded
                        showTabs={false}
                        title="Staff Activity Monitor"
                        subtitle="Activity updates sync automatically across portals."
                        tableTitle="Activity Log"
                      />
                    )}
                    {activeTabs.staff === 'workload' && (
                      <div className="card"><h3>Workload Distribution</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Staff</th><th>Role</th><th>CCs</th><th>Contracts</th><th>Certs</th><th>Escalations</th><th>Total</th><th>Capacity</th><th>Action</th></tr></thead><tbody>
                        <tr><td>Sarah Lee</td><td>Superintendent</td><td>5</td><td>8</td><td>12</td><td>3</td><td>28</td><td><span className="b b-red">Over 120%</span></td><td><button type="button" className="tbtn gold" onClick={() => setOpenModal('m-intervene')}><i className="fa-solid fa-people-arrows" /> Reassign</button></td></tr>
                        <tr><td>Anna Kim</td><td>Sr Crewing Officer</td><td>4</td><td>6</td><td>9</td><td>1</td><td>20</td><td><span className="b b-gold">85%</span></td><td>—</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.staff === 'performance' && (
                      <div className="card"><h3>Staff Performance</h3><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Staff KPIs — tasks completed, response times, escalation rates</p></div>
                    )}
                  </div>
                )}

                {activeScreen === 's-gantt' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Same Sign-On/Sign-Off records as Crewing Officer — live Gantt timeline across all portals.</CollapsibleNotice>
                    <CmGanttPlannerScreen
                      activeTabs={activeTabs}
                      setActiveTabs={setActiveTabs}
                      screenRootId="s-gantt"
                    />
                  </>
                )}

                {activeScreen === 's-crewmatrix' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-table-cells" /> <strong>Crewing Manager Responsibility:</strong> Define crew matrices with shipowners, manage total crew budget, and establish manning standards. Connected to: <span className="b b-gold">MD</span> <span className="b b-green">HR</span> <span className="b b-blue">Fleet Dir</span></CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.matrix === 'matrices' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'matrices' }))}>Crew Matrices</button>
                      <button className={`tb ${activeTabs.matrix === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'budget' }))}>Budget Dashboard</button>
                      <button className={`tb ${activeTabs.matrix === 'salary' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'salary' }))}>Salary Disbursement</button>
                      <button className={`tb ${activeTabs.matrix === 'cost' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'cost' }))}>Cost per Vessel</button>
                      <button className={`tb ${activeTabs.matrix === 'standards' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'standards' }))}>Manning Standards</button>
                      <button className={`tb ${activeTabs.matrix === 'agreements' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, matrix: 'agreements' }))}>Shipowner Agreements</button>
                    </div>
                    {activeTabs.matrix === 'matrices' && (
                      <div className="card">
                        <div className="ch"><h3>Crew Matrices by Vessel</h3><div className="ca"><button type="button" className="tbtn pri" onClick={() => openCrewMatrixModal()}><i className="fa-solid fa-plus" /> Define New Matrix</button><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Shipowner</th><th>Matrix Version</th><th>Officers</th><th>Ratings</th><th>Total</th><th>Budget/Month</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          {vesselStatsLoading && vesselStats.length === 0 ? (
                            <tr><td colSpan={11} style={{ color: 'var(--text2)' }}>Loading fleet vessels…</td></tr>
                          ) : vesselStats.length === 0 ? (
                            <tr><td colSpan={11} style={{ color: 'var(--text2)' }}>No vessels in fleet. Add a vessel first, then define its crew matrix.</td></tr>
                          ) : vesselStats.map((v) => {
                            const m = v.crewMatrix || {};
                            const defined = Boolean(m.defined);
                            const officers = Number(m.officersRequired) || 0;
                            const ratings = Number(m.ratingsRequired) || 0;
                            const statusLabel = defined ? (m.status || 'Active') : 'Not defined';
                            return (
                              <tr key={String(v._id || v.id)}>
                                <td><strong>{v.name}</strong></td>
                                <td>{m.vesselType || v.vesselType || '—'}</td>
                                <td>{m.flagState || v.flagState || '—'}</td>
                                <td>{m.shipowner || v.registeredOwner || '—'}</td>
                                <td>{m.matrixVersion || '—'}</td>
                                <td>{defined ? officers : '—'}</td>
                                <td>{defined ? ratings : '—'}</td>
                                <td>{defined ? officers + ratings : '—'}</td>
                                <td>{formatMatrixBudget(m.monthlyBudget)}</td>
                                <td><span className={matrixStatusBadge(m.status, defined)}>{statusLabel}</span></td>
                                <td><button type="button" className="tbtn" onClick={() => openCrewMatrixModal(v)} title="Edit crew matrix"><i className="fa-solid fa-pen" /></button></td>
                              </tr>
                            );
                          })}
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.matrix === 'budget' && (
                      <div className="card">
                        <h3>Budget Dashboard</h3>
                        <CmTableWrap>
                          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                            <thead>
                              <tr>
                                <th>Category</th>
                                <th>Annual Budget</th>
                                <th>YTD Spent</th>
                                <th>Remaining</th>
                                <th>Utilization</th>
                                <th>Variance</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr><td>Crew Wages</td><td>$4,200,000</td><td>$1,680,000</td><td>$2,520,000</td><td>40.0%</td><td>-</td><td><span className="b b-green">On Track</span></td></tr>
                              <tr><td>Travel</td><td>$800,000</td><td>$380,000</td><td>$420,000</td><td>47.5%</td><td><span className="b b-gold">+7.5%</span></td><td><span className="b b-gold">Warning</span></td></tr>
                              <tr><td>Training</td><td>$550,000</td><td>$225,000</td><td>$325,000</td><td>40.9%</td><td><span className="b b-green">+0.9%</span></td><td><span className="b b-green">On Track</span></td></tr>
                              <tr><td>Agency Fees</td><td>$600,000</td><td>$275,000</td><td>$325,000</td><td>45.8%</td><td><span className="b b-gold">+5.8%</span></td><td><span className="b b-gold">Warning</span></td></tr>
                              <tr><td>Insurance</td><td>$450,000</td><td>$165,000</td><td>$285,000</td><td>36.7%</td><td><span className="b b-green">-3.3%</span></td><td><span className="b b-green">On Track</span></td></tr>
                              <tr><td><strong>Total</strong></td><td><strong>$6,600,000</strong></td><td><strong>$2,725,000</strong></td><td><strong>$3,875,000</strong></td><td><strong>41.3%</strong></td><td><span className="b b-gold">+1.3%</span></td><td><span className="b b-green">On Track</span></td></tr>
                            </tbody>
                          </table>
                        </CmTableWrap>
                      </div>
                    )}
                    {activeTabs.matrix === 'salary' && (
                      <div className="card"><h3>Salary Disbursement Overview</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Vessel</th><th>Officers</th><th>Ratings</th><th>Total</th><th>Monthly Wages</th><th>OT</th><th>Allotments</th><th>Net</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>8</td><td>14</td><td>22</td><td>$114,800</td><td>$12,400</td><td>$42,000</td><td>$169,200</td><td><span className="b b-green">Paid</span></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.matrix === 'cost' && (
                      <div className="card"><h3>Cost per Vessel Analysis</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Vessel</th><th>Type</th><th>Crew/Month</th><th>Budget</th><th>Variance</th><th>Travel YTD</th><th>Training</th><th>Total</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Bulk</td><td>$169,200</td><td>$165,000</td><td>+$4,200</td><td>$18,400</td><td>$6,200</td><td>$205,800</td><td><span className="b b-gold">+2.5%</span></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.matrix === 'standards' && (
                      <div className="card"><h3>Manning Standards</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Vessel Type</th><th>Trade</th><th>Min (Flag)</th><th>Standard</th><th>Optimal</th><th>Current Avg</th><th>Compliance</th><th>Status</th></tr></thead><tbody><tr><td>Bulk Carrier</td><td>International</td><td>18</td><td>20</td><td>22</td><td>21.5</td><td><span className="b b-green">100%</span></td><td>Meets standard</td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.matrix === 'agreements' && (
                      <div className="card"><h3>Shipowner Agreements</h3><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Shipowner agreements on crew matrices, budget caps, and manning specifications</p></div>
                    )}
                  </>
                )}

                {activeScreen === 's-manning' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Manning status is shared with Fleet Director, HR, Crewing Officer, and DPA. You can update manning scale from this screen.</CollapsibleNotice>
                    <ManningPlanScreen embedded canWrite initialSection="status" title="Vessel Manning Status" />
                  </>
                )}

                {activeScreen === 's-manning-detail' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew manifest, manning scale, position matrix, crew change plan, and compliance in one view.</CollapsibleNotice>
                    <ManningPlanScreen embedded canWrite initialSection="vessel" title="Vessel Manning Detail" />
                  </>
                )}

                {activeScreen === 's-pool' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Read-only:</strong> Crew pool grouped by officers, ratings, and available crew across the fleet.</CollapsibleNotice>
                    <ManningPlanScreen embedded canWrite={false} sections={POOL_SECTIONS} initialSection="pool" title="Crew Pool (View)" />
                  </>
                )}

                {activeScreen === 's-profile' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew profile managed by Crewing Officers. Crewing Manager views full profile, reviews flagged items, and approves special requests.</CollapsibleNotice>
                    <LiveCrewProfileDirectory
                      screenId="s-profile"
                      title="Crew Profile (View)"
                      subtitle="Browse crew directory and open full profiles — live CRW IDs"
                      detailScreenId="s-profile-detail"
                      onViewProfile={openCrewProfileDetail}
                    />
                  </>
                )}

                {activeScreen === 's-profile-detail' && (
                  <PortalCrewProfileDetail
                    crewId={selectedCrewId}
                    profileRow={selectedCrewRow}
                    backScreenId="s-profile"
                    screenId="s-profile-detail"
                    tabStorageKey="cm-portal-tab-state"
                    viewOnly
                    onNavigate={(screen) => {
                      if (screen === 's-profile') openCrewProfileList();
                      else setActiveScreen(screen);
                    }}
                  />
                )}

                {activeScreen === 's-crewchange' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew changes initiated by Crewing Officers/Superintendents. Crewing Manager approves, monitors progress, and can initiate emergency crew changes only.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-right-left" /></div><div className="sl">Total Pending</div><div className="sv">{crewChangeStats.totalPending}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Need Approval</div><div className="sv">{crewChangeStats.needApproval}</div><div className="ss">From junior staff</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Completed (MTD)</div><div className="sv">{crewChangeStats.completedMtd}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#0fc4b5,#00897b)', color: '#fff' }}><i className="fa-solid fa-plane" /></div><div className="sl">Travel Booked</div><div className="sv">{crewChangeStats.travelBooked}</div></div></div>
                    </div>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.crewchange === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'all' }))}>All Changes</button>
                      <button className={`tb ${activeTabs.crewchange === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'pending' }))}>Pending My Approval</button>
                      <button className={`tb ${activeTabs.crewchange === 'progress' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'progress' }))}>In Progress</button>
                      <button className={`tb ${activeTabs.crewchange === 'completed' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'completed' }))}>Completed</button>
                      <button className={`tb ${activeTabs.crewchange === 'cancelled' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, crewchange: 'cancelled' }))}>Cancelled</button>
                    </div>
                    {activeTabs.crewchange === 'all' && <div className="card"><div className="ch"><h3>All Changes</h3><div className="ca"><button className="tbtn emergency" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Emergency Crew Change</button><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Date</th><th>Rank</th><th>Submitted By</th><th>Off</th><th>On</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      {crewChangeRows.length === 0 ? (
                        <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16 }}>No crew changes found.</td></tr>
                      ) : crewChangeRows.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{vesselNameOf(item)}</td>
                          <td>{item.port || '—'}</td>
                          <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                          <td>{rankDisplay(item)}</td>
                          <td>{item.createdByName || '—'}</td>
                          <td>{signerDisplay(item.offSigners)}</td>
                          <td>{signerDisplay(item.onSigners)}</td>
                          <td><span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span></td>
                          <td>
                            <div style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                              <button
                                className="tbtn"
                                type="button"
                                onClick={() => setDetailCcId(item._id)}
                              >
                                <i className="fa-solid fa-eye" /> View
                              </button>
                              {item.status === 'pending_approval' && item.approval ? (
                                <button
                                  className="tbtn green"
                                  type="button"
                                  onClick={() => openApproveModal(item.approval?._id || item.approval)}
                                >
                                  <i className="fa-solid fa-check" /> Approve
                                </button>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.crewchange === 'pending' && <div className="card"><h3>Pending My Approval</h3><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Subject</th><th>Submitted By</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      {approvalInbox.length === 0 ? (
                        <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16 }}>No pending approvals.</td></tr>
                      ) : approvalInbox.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{item.vessel?.name || '—'}</td>
                          <td>{item.title || 'Crew Change'}</td>
                          <td>{item.requestedByName || '—'}</td>
                          <td>{formatDateShort(item.createdAt)}</td>
                          <td><span className="b b-gold">Pending CM</span></td>
                          <td>
                            <button className="tbtn" type="button" onClick={() => setDetailCcId(item.relatedId?._id || item.relatedId || '')}>
                              <i className="fa-solid fa-eye" /> View
                            </button>{' '}
                            <button className="tbtn green" type="button" onClick={() => openApproveModal(item._id)}>
                              <i className="fa-solid fa-check" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.crewchange === 'progress' && <div className="card"><h3>In Progress</h3><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Off</th><th>On</th><th>Status</th></tr></thead><tbody>
                      {crewChangeRows.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>No in-progress crew changes.</td></tr>
                      ) : crewChangeRows.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{vesselNameOf(item)}</td>
                          <td>{item.port || '—'}</td>
                          <td>{rankDisplay(item)}</td>
                          <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                          <td>{signerDisplay(item.offSigners)}</td>
                          <td>{signerDisplay(item.onSigners)}</td>
                          <td>
                            <span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span>{' '}
                            <button className="tbtn" type="button" onClick={() => setDetailCcId(item._id)}>
                              <i className="fa-solid fa-eye" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.crewchange === 'completed' && <div className="card"><h3>Completed</h3><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Managed By</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      {crewChangeRows.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>No completed crew changes.</td></tr>
                      ) : crewChangeRows.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{vesselNameOf(item)}</td>
                          <td>{item.port || '—'}</td>
                          <td>{rankDisplay(item)}</td>
                          <td>{formatDateShort(item.completedAt || item.targetDate)}</td>
                          <td>{item.completedByName || item.createdByName || '—'}</td>
                          <td><span className="b b-green">Completed</span></td>
                          <td>
                            <button className="tbtn" type="button" onClick={() => setDetailCcId(item._id)}>
                              <i className="fa-solid fa-eye" /> View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.crewchange === 'cancelled' && <div className="card"><h3>Cancelled</h3><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      {crewChangeRows.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>No cancelled or rejected crew changes.</td></tr>
                      ) : crewChangeRows.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{vesselNameOf(item)}</td>
                          <td>{item.port || '—'}</td>
                          <td>{rankDisplay(item)}</td>
                          <td>{formatDateShort(item.updatedAt || item.createdAt)}</td>
                          <td>{item.rejectionReason || item.reason || '—'}</td>
                          <td><span className="b b-red">Cancelled</span></td>
                          <td>
                            <button className="tbtn" type="button" onClick={() => setDetailCcId(item._id)}>
                              <i className="fa-solid fa-eye" /> View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-rotation' && (
                  <AssignmentsContractsScreen
                    preset="rotation"
                    canWrite
                    defaultSection="rotation"
                  />
                )}

                {activeScreen === 's-signon' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Same Sign-On/Sign-Off records as Crewing Officer. New records appear in Gantt Planner automatically.</CollapsibleNotice>
                    <SignOnOffRecordsScreen
                      readOnly
                      showCreateButtons={false}
                      title="Sign-On / Sign-Off Oversight"
                      subtitle="Live records from Crewing Officer — synced with Gantt Planner."
                    />
                  </>
                )}

                {activeScreen === 's-contract' && (
                  <AssignmentsContractsScreen
                    preset="rotation"
                    canWrite
                    defaultSection="contracts"
                  />
                )}

                {activeScreen === 's-certdoc' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Certificate management handled by Document Controllers and Crewing Officers. Crewing Manager monitors compliance status and reviews flagged items.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-certificate" /></div><div className="sl">Total Certs</div><div className="sv">{certStats.total}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Valid</div><div className="sv">{certStats.valid}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">Expiring 90d</div><div className="sv">{certStats.expiring90}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-flag" /></div><div className="sl">Flagged</div><div className="sv">{certStats.flagged}</div></div></div>
                    </div>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.certdoc === 'overview' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'overview' }))}>Overview</button>
                      <button className={`tb ${activeTabs.certdoc === 'stcw' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'stcw' }))}>STCW</button>
                      <button className={`tb ${activeTabs.certdoc === 'endorse' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'endorse' }))}>Flag Endorsements</button>
                      <button className={`tb ${activeTabs.certdoc === 'medical' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'medical' }))}>Medical</button>
                      <button className={`tb ${activeTabs.certdoc === 'flagged' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certdoc: 'flagged' }))}>Flagged Items</button>
                    </div>
                    {activeTabs.certdoc === 'overview' && <div className="card"><div className="ch"><h3>Overview</h3></div><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Status</th><th>Managed By</th><th>Verified</th><th>Actions</th></tr></thead><tbody>
                      {certificateRows.length === 0 ? (
                        <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No certificates found.</td></tr>
                      ) : certificateRows.map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                          <td>{c.createdByName || c.createdByRole || '—'}</td>
                          <td><span className={c.verified ? 'b b-green' : 'b b-gold'}>{c.verified ? 'Yes' : 'Pending'}</span></td>
                          <td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certdoc === 'stcw' && <div className="card"><h3>STCW</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
                      {filterCertificates(certificateRows, 'stcw').length === 0 ? (
                        <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No STCW certificates.</td></tr>
                      ) : filterCertificates(certificateRows, 'stcw').map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{c.certificateNumber || '—'}</td>
                          <td>{formatDateShort(c.issueDate)}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certdoc === 'endorse' && <div className="card"><h3>Flag Endorsements</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
                      {filterCertificates(certificateRows, 'endorse').length === 0 ? (
                        <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No flag endorsements.</td></tr>
                      ) : filterCertificates(certificateRows, 'endorse').map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{c.certificateNumber || '—'}</td>
                          <td>{formatDateShort(c.issueDate)}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certdoc === 'medical' && <div className="card"><h3>Medical</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Medical Cert</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
                      {filterCertificates(certificateRows, 'medical').length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No medical certificates.</td></tr>
                      ) : filterCertificates(certificateRows, 'medical').map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.certificateNumber || c.certificateTypeLabel}</td>
                          <td>{formatDateShort(c.issueDate)}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certdoc === 'flagged' && <div className="card"><h3>Flagged Items</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Reason</th><th>Priority</th><th>Actions</th></tr></thead><tbody>
                      {filterCertificates(certificateRows, 'flagged').length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No flagged certificates.</td></tr>
                      ) : filterCertificates(certificateRows, 'flagged').map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td>{c.status === 'Expired' ? 'Certificate expired' : 'Expiring soon'}</td>
                          <td><span className={c.status === 'Expired' ? 'b b-red' : 'b b-gold'}>{c.status === 'Expired' ? 'Critical' : 'High'}</span></td>
                          <td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-certexpiry' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-certificate" /> <strong>Certificate Expiry:</strong> Upload and track fleet certificates. Submitted records go to the Coordinator verification queue.</CollapsibleNotice>
                    <CertificatesExpiryScreen
                      embedded
                      canWrite
                      preset="writer"
                      title="Certificate Expiry"
                    />
                  </>
                )}

                {activeScreen === 's-training' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Training is scheduled by Crewing Officers. This view is read-only for Crewing Manager.</CollapsibleNotice>
                    <TrainingCompetencyScreen
                      embedded
                      canWrite={false}
                      preset="manager"
                      title="Training and Competency"
                      subtitle="View training records and schedules (read-only)."
                    />
                  </>
                )}

                {activeScreen === 's-psc' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Read-only:</strong> STCW, MLC, flag state, and PSC readiness from certificates, assignments, and rest hours.</CollapsibleNotice>
                    <ComplianceReadinessScreen embedded />
                  </>
                )}

                {activeScreen === 's-flag' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Flag state requirements monitored by Crewing Manager. Endorsement tracking by Document Controllers. CM acts as regulatory liaison for audits.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.flag === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'dashboard' }))}>Compliance Dashboard</button>
                      <button className={`tb ${activeTabs.flag === 'req' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'req' }))}>Flag Requirements</button>
                      <button className={`tb ${activeTabs.flag === 'endorse' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'endorse' }))}>Endorsements</button>
                      <button className={`tb ${activeTabs.flag === 'docs' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'docs' }))}>Manning Documents</button>
                      <button className={`tb ${activeTabs.flag === 'audit' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, flag: 'audit' }))}>Audit Schedule</button>
                    </div>
                    {activeTabs.flag === 'dashboard' && <ComplianceReadinessScreen embedded area="flag" title="Flag State Compliance" />}
                    {activeTabs.flag === 'req' && <div className="card"><h3>Flag Requirements</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Flag</th><th>Manning Doc</th><th>Officers Min</th><th>Ratings Min</th><th>Special Req</th><th>Endorsements</th><th>Update</th></tr></thead><tbody><tr><td>Panama</td><td>MSC-2024</td><td>7</td><td>11</td><td>ECDIS for OOW</td><td>Required</td><td>01-Jan-26</td></tr><tr><td>Liberia</td><td>MI-207</td><td>7</td><td>10</td><td>HV for Engineers</td><td>Required</td><td>15-Feb-26</td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'endorse' && <div className="card"><h3>Endorsements</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Flag</th><th>Endorsement</th><th>Issue</th><th>Expiry</th><th>Renewal By</th><th>Status</th></tr></thead><tbody><tr><td>Kim Sung-Ho</td><td>2/O</td><td>Bahamas</td><td>BAH-22841</td><td>01-Aug-23</td><td>01-Aug-26</td><td>Anna Kim</td><td><span className="b b-gold">Expiring</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>Singapore</td><td>SG-44182</td><td>15-Sep-23</td><td>15-Sep-26</td><td>Sarah Lee</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'docs' && <div className="card"><h3>Manning Documents</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Flag</th><th>Doc Type</th><th>Doc Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Panama</td><td>Safe Manning Cert</td><td>SMC-2024-042</td><td>01-Jan-24</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td></tr><tr><td>MV Dragon Bulk</td><td>Liberia</td><td>Safe Manning Cert</td><td>SMC-2024-088</td><td>15-Mar-24</td><td>15-Mar-29</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'audit' && <div className="card"><h3>Audit Schedule</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Flag</th><th>Type</th><th>Date</th><th>Vessels</th><th>Auditor</th><th>Coordinator</th><th>Status</th></tr></thead><tbody><tr><td>Panama</td><td>Annual</td><td>15-Jun-26</td><td>18 vessels</td><td>PMA Surveyor</td><td>Rita Lopez</td><td><span className="b b-blue">Scheduled</span></td></tr><tr><td>Marshall Is.</td><td>Renewal</td><td>01-Aug-26</td><td>8 vessels</td><td>MI Registry</td><td>Sarah Lee</td><td><span className="b b-blue">Scheduled</span></td></tr></tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-budget' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-wallet" /> <strong>Budget / Cost &amp; Expenses:</strong> Budget and expenses shared with HR Director and MD. Only approved expenses count toward spent totals.</CollapsibleNotice>
                    <BudgetCostExpensesScreen
                      embedded
                      canWrite={false}
                      title="Budget / Cost & Expenses"
                      subtitle="Track budget, expenses, and variance. Pending items are not counted as spent."
                    />
                  </>
                )}

                {activeScreen === 's-wage' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Payroll is processed by Crewing Officers and HR. This view is read-only for Crewing Manager.</CollapsibleNotice>
                    <WagePayrollScreen
                      embedded
                      canWrite={false}
                      preset="manager"
                      title="Wage & Payroll"
                      subtitle="View payroll records and wage overview (read-only)."
                    />
                  </>
                )}

                {activeScreen === 's-travel' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Travel is booked by Crewing Coordinators. Crewing Manager can review budget and approve high-cost bookings (read-only).</CollapsibleNotice>
                    <TravelLogisticsScreen
                      embedded
                      canWrite={false}
                      initialSection="overview"
                      title="Travel & Logistics"
                      subtitle="View travel bookings and logistics (read-only)."
                    />
                  </>
                )}
                {activeScreen === 's-manningagent' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-building" /> <strong>Crewing Manager Responsibility:</strong> Establish contracts with manning agencies, manage access, monitor performance, and define recruitment parameters. Connected to: <span className="b b-green">HR</span> <span className="b b-gold">MD</span></CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.manningagent === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'active' }))}>Active Agencies</button>
                      <button type="button" className={`tb ${activeTabs.manningagent === 'perf' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'perf' }))}>Agency Performance</button>
                      <button type="button" className={`tb ${activeTabs.manningagent === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'contracts' }))}>Contracts</button>
                      <button type="button" className={`tb ${activeTabs.manningagent === 'access' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'access' }))}>Access Management</button>
                      <button type="button" className={`tb ${activeTabs.manningagent === 'setup' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningagent: 'setup' }))}>New Agency Setup</button>
                    </div>
                    {activeTabs.manningagent === 'active' && (
                      <div className="card">
                        <div className="ch"><h3>Manning Agency Register</h3><div className="ca"><button type="button" className="tbtn pri" onClick={openManningAgencyModal}><i className="fa-solid fa-plus" /> Add New Agency</button><button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Agency</th><th>Country</th><th>License</th><th>Crew Supplied</th><th>Active Crew</th><th>Contract End</th><th>Performance</th><th>Portal Access</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          {manningAgents.length === 0 ? (
                            <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No manning agencies yet. Click Add New Agency to create one.</td></tr>
                          ) : manningAgents.map((a) => (
                            <tr key={a._id || a.id}>
                              <td><strong>{a.name || a.company || '—'}</strong></td>
                              <td>{a.country || '—'}</td>
                              <td>{a.licenseNumber || '—'}</td>
                              <td>—</td>
                              <td>—</td>
                              <td>{formatDateShort(a.contractEnd)}</td>
                              <td>{a.rating || '—'}</td>
                              <td>{a.portalAccess ? <span className="b b-green">{a.portalAccess}</span> : '—'}</td>
                              <td><span className={agentStatusBadge(a.status)}>{a.status || 'pending'}</span></td>
                              <td><button type="button" className="tbtn" onClick={openManningAgencyModal}><i className="fa-solid fa-pen" /></button></td>
                            </tr>
                          ))}
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.manningagent === 'perf' && (
                      <div className="card"><h3>Agency Performance Dashboard</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Agency</th><th>Crew Supplied</th><th>Retention</th><th>Doc Accuracy</th><th>Response Time</th><th>Quality</th><th>Rating</th></tr></thead><tbody>
                        <tr><td>ABC Manning Corp</td><td>312</td><td>92%</td><td>98%</td><td>24 hrs</td><td>9.2/10</td><td><span className="b b-green">A+ (94%)</span></td></tr>
                        <tr><td>XYZ Crew Services</td><td>245</td><td>85%</td><td>91%</td><td>36 hrs</td><td>7.8/10</td><td><span className="b b-gold">B (82%)</span></td></tr>
                        <tr><td>Global Maritime HR</td><td>128</td><td>89%</td><td>95%</td><td>28 hrs</td><td>8.4/10</td><td><span className="b b-green">A (89%)</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.manningagent === 'contracts' && (
                      <div className="card"><h3>Agency Contracts</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Agency</th><th>Contract ID</th><th>Start</th><th>End</th><th>Value</th><th>Fee Structure</th><th>Exclusivity</th><th>Status</th></tr></thead><tbody>
                        <tr><td>ABC Manning Corp</td><td>AGC-2024-001</td><td>01-Jan-24</td><td>31-Dec-26</td><td>$240K/yr</td><td>$500/crew</td><td>Non-exclusive</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>XYZ Crew Services</td><td>AGC-2024-002</td><td>01-Jul-24</td><td>30-Jun-26</td><td>$180K/yr</td><td>$450/crew</td><td>Exclusive-India</td><td><span className="b b-gold">Renewing</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.manningagent === 'access' && (
                      <div className="card"><h3>Agency Portal Access Management</h3><div className="ca" style={{ marginTop: 8 }}><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-agentaccess')}><i className="fa-solid fa-key" /> Manage Access</button></div><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Create/manage portal access for manning agency users — view-only or submit candidates</p></div>
                    )}
                    {activeTabs.manningagent === 'setup' && (
                      <div className="card"><h3>New Agency Setup Wizard</h3><div className="ca" style={{ marginTop: 8 }}><button type="button" className="tbtn pri" onClick={openManningAgencyModal}><i className="fa-solid fa-plus" /> Setup New Agency</button></div><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Step-by-step new agency onboarding — due diligence, contract negotiation, access setup</p></div>
                    )}
                  </>
                )}

                {activeScreen === 's-portagent' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-anchor" /> Port agent management — coordinate crew changes at ports worldwide. Crewing Manager maintains port agent relationships.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-anchor" /></div><div className="sl">Active Agents</div><div className="sv">12</div><div className="ss">Across 9 ports</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-ship" /></div><div className="sl">CCs (YTD)</div><div className="sv">186</div><div className="ss">Fleet-wide</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-dollar-sign" /></div><div className="sl">Avg Cost / CC</div><div className="sv">$780</div><div className="ss">Rolling 90d</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-file-contract" /></div><div className="sl">Contracts</div><div className="sv">2</div><div className="ss">Due within 90d</div></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.portagent === 'directory' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'directory' }))}>Agent Directory</button>
                      <button type="button" className={`tb ${activeTabs.portagent === 'perf' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'perf' }))}>Performance</button>
                      <button type="button" className={`tb ${activeTabs.portagent === 'assignments' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'assignments' }))}>Active Assignments</button>
                      <button type="button" className={`tb ${activeTabs.portagent === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, portagent: 'contracts' }))}>Contracts</button>
                    </div>
                    {activeTabs.portagent === 'directory' && (
                      <div className="card">
                        <div className="ch"><h3>Port Agent Directory</h3><div className="ca"><button type="button" className="tbtn pri" onClick={openPortAgentModal}><i className="fa-solid fa-plus" /> Add Port Agent</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Agent</th><th>Port</th><th>Country</th><th>Contact</th><th>Crew Changes (YTD)</th><th>Avg Cost</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          {portAgents.length === 0 ? (
                            <tr><td colSpan={9} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No port agents yet. Click Add Port Agent to create one.</td></tr>
                          ) : portAgents.map((a) => (
                            <tr key={a._id || a.id}>
                              <td><strong>{a.name || a.company || '—'}</strong></td>
                              <td>{a.port || '—'}</td>
                              <td>{a.country || '—'}</td>
                              <td>{a.phone || a.email || '—'}</td>
                              <td>—</td>
                              <td>{a.fee || '—'}</td>
                              <td>{a.rating ? <span className="b b-green">{a.rating}</span> : '—'}</td>
                              <td><span className={agentStatusBadge(a.status)}>{a.status || 'pending'}</span></td>
                              <td><button type="button" className="tbtn" onClick={openPortAgentModal}><i className="fa-solid fa-pen" /></button></td>
                            </tr>
                          ))}
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.portagent === 'perf' && (
                      <div className="card"><h3>Agent Performance</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><tbody>
                        <tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Agent</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Port</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Response</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Cost</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Crew Score</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>On-Time %</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Issues</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Grade</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Contract</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Singapore Marine Svc</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Singapore</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>1.2h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">Low</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4.8/5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>98%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>0</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">A+</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>31-Dec-26</td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Rotterdam Port Agency</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Rotterdam</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2.4h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Med</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4.2/5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>92%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">A</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>30-Jun-26</td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Fujairah Crew Svc</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Fujairah</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3.1h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Med</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3.9/5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>88%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">B+</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>31-Mar-27</td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Mumbai Marine Agency</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Mumbai</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4.5h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-red">High</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3.5/5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>82%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">B</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>30-Sep-26</td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Durban Port Agents</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Durban</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2.8h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">Low</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4.4/5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>94%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>1</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">A</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>31-Dec-26</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.portagent === 'assignments' && (
                      <div className="card"><h3>Active Assignments</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Port Agent</th><th>Port</th><th>Vessel</th><th>CC ID</th><th>Date</th><th>Crew Count</th><th>Stage</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Singapore Maritime</td><td>Singapore</td><td>MV Pacific Star</td><td>CC-0034</td><td>05-May-26</td><td>2</td><td>Immigration</td><td><span className="b b-blue">In Progress</span></td></tr>
                        <tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>MV Dragon Bulk</td><td>CC-0033</td><td>08-May-26</td><td>1</td><td>Travel Pending</td><td><span className="b b-gold">Pending</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.portagent === 'contracts' && (
                      <div className="card"><h3>Agent Contracts</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Agent</th><th>Port</th><th>Contract</th><th>Start</th><th>End</th><th>Standard Fee</th><th>Terms</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Singapore Maritime</td><td>Singapore</td><td>PA-2024-001</td><td>01-Jan-24</td><td>31-Dec-26</td><td>$850/CC</td><td>All-inclusive</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>PA-2024-002</td><td>01-Mar-24</td><td>28-Feb-26</td><td>$680/CC</td><td>Excl. hotel</td><td><span className="b b-gold">Expiring</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-leave' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-calendar-days" /> <strong>Strategic Oversight:</strong> Leave planning by Crewing Officers; Crewing Manager approves extended leave, monitors MLC rest compliance, and resolves shore-leave conflicts.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-hourglass-half" /></div><div className="sl">Pending CM</div><div className="sv">{cmLeaveSummary?.pendingApproval ?? 0}</div><div className="ss">Approvals</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-umbrella-beach" /></div><div className="sl">On Leave</div><div className="sv">{cmLeaveSummary?.onLeaveNow ?? 0}</div><div className="ss">Active now</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-scale-balanced" /></div><div className="sl">MLC Alerts</div><div className="sv">{cmLeaveSummary?.mlcAlerts ?? 0}</div><div className="ss">Rest / records</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-chart-pie" /></div><div className="sl">Annual Used</div><div className="sv">{cmLeaveSummary?.annualDays ?? 0}</div><div className="ss">Approved days</div></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.leave === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'dashboard' }))}>Leave Dashboard</button>
                      <button type="button" className={`tb ${activeTabs.leave === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'pending' }))}>Pending Approval</button>
                      <button type="button" className={`tb ${activeTabs.leave === 'mlc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'mlc' }))}>MLC Compliance</button>
                      <button type="button" className={`tb ${activeTabs.leave === 'balances' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'balances' }))}>Leave Balances</button>
                      <button type="button" className={`tb ${activeTabs.leave === 'history' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, leave: 'history' }))}>History</button>
                    </div>
                    {activeTabs.leave === 'dashboard' && (
                      <div className="card">
                        <div className="ch"><h3>Leave Dashboard</h3><div className="ca"><button type="button" className="tbtn" onClick={() => setOpenModal('m-intervene')}><i className="fa-solid fa-hand" /> CM Override</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Managed By</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          {cmLeaveRows.length === 0 && <tr><td colSpan={10}>No leave records</td></tr>}
                          {cmLeaveRows.map((row) => (
                            <tr key={row._id}>
                              <td>{row.crewName}</td>
                              <td>{row.rank}</td>
                              <td>{row.vesselName || '—'}</td>
                              <td>{row.leaveType}</td>
                              <td>{formatLeaveDate(row.fromDate)}</td>
                              <td>{formatLeaveDate(row.toDate)}</td>
                              <td>{row.days}</td>
                              <td>{row.createdByName || '—'}</td>
                              <td><span className={`b ${leaveStatusClass(row.status)}`}>{leaveStatusLabel(row.status)}</span></td>
                              <td>
                                <button type="button" className="tbtn green" onClick={() => openLeaveApproval(row)}><i className="fa-solid fa-check" /> Accept</button>
                                {' '}
                                <button type="button" className="tbtn danger" onClick={() => openLeaveApproval(row, true)}><i className="fa-solid fa-xmark" /> Reject</button>
                              </td>
                            </tr>
                          ))}
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.leave === 'pending' && (
                      <div className="card">
                        <div className="ch"><h3>Pending Crewing Manager Approval</h3><div className="ca"><button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Request ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Dates</th><th>Reason</th><th>Submitted By</th><th>Actions</th></tr></thead><tbody>
                          {cmLeaveRows.filter((row) => row.status === 'pending' || row.status === 'pending_approval').length === 0 && <tr><td colSpan={9}>No leave requests awaiting approval</td></tr>}
                          {cmLeaveRows.filter((row) => row.status === 'pending' || row.status === 'pending_approval').map((row) => (
                            <tr key={row._id}>
                              <td>{row.referenceCode || row.leaveId}</td>
                              <td>{row.crewName}</td>
                              <td>{row.rank}</td>
                              <td>{row.vesselName || '—'}</td>
                              <td>{row.leaveType}</td>
                              <td>{formatLeaveDate(row.fromDate)} → {formatLeaveDate(row.toDate)}</td>
                              <td>{row.reason || '—'}</td>
                              <td>{row.createdByName || '—'}</td>
                              <td>
                                <button type="button" className="tbtn green" onClick={() => openLeaveApproval(row)}><i className="fa-solid fa-check" /> Approve</button>
                                <button type="button" className="tbtn" onClick={() => openLeaveApproval(row)}><i className="fa-solid fa-eye" /> Review</button>
                              </td>
                            </tr>
                          ))}
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.leave === 'mlc' && (
                      <div className="card">
                        <div className="ch"><h3>MLC Compliance</h3><div className="ca"><button type="button" className="tbtn orange" onClick={() => setOpenModal('m-escalateup')}><i className="fa-solid fa-arrow-up" /> Escalate</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>VESSEL</th><th>CREW</th><th>MIN LEAVE (MLC)</th><th>AVG LEAVE GIVEN</th><th>OVERDUE</th><th>COMPLIANCE</th><th>STATUS</th></tr></thead><tbody>
                          <tr><td>MV Pacific Star</td><td>22</td><td>2.5 d/m</td><td>3.0 d/m</td><td>0</td><td>100%</td><td><span className="b b-green">Compliant</span></td></tr>
                          <tr><td>MV Dragon Bulk</td><td>21</td><td>2.5 d/m</td><td>2.8 d/m</td><td>0</td><td>100%</td><td><span className="b b-green">Compliant</span></td></tr>
                          <tr><td>MV Horizon</td><td>22</td><td>2.5 d/m</td><td>2.3 d/m</td><td>2</td><td>91%</td><td><span className="b b-gold">Review</span></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.leave === 'balances' && (
                      <div className="card"><h3>Leave Balances by Crew</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Annual Entitled</th><th>Taken</th><th>Remaining</th><th>Next Rotation</th><th>Notes</th></tr></thead><tbody>
                        <tr><td colSpan={8}>No leave balance records</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.leave === 'history' && (
                      <div className="card"><h3>Leave History</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Type</th><th>From</th><th>To</th><th>Approved By</th><th>Date Approved</th></tr></thead><tbody>
                        {cmLeaveHistory.length === 0 && <tr><td colSpan={6}>No completed leave requests</td></tr>}
                        {cmLeaveHistory.map((row) => (
                          <tr key={row._id}>
                            <td>{row.crewName}</td>
                            <td>{row.leaveType}</td>
                            <td>{formatLeaveDate(row.fromDate)}</td>
                            <td>{formatLeaveDate(row.toDate)}</td>
                            <td>{row.approvedByName || '—'}</td>
                            <td>{formatLeaveDate(row.approvedAt)}</td>
                          </tr>
                        ))}
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-medical' && (
                  <MedicalProvisionsScreen
                    portalRole="crewing-manager"
                    canWrite={false}
                    title="Medical & Fitness"
                    subtitle="Medical records & fitness overview (View Only) — Shared live collection"
                    defaultTab="overview"
                  />
                )}

                {activeScreen === 's-provisions' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crewing Manager monitors vessel provision requests and crew accommodation during transit. Can escalate delays to Fleet Director.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-cart-shopping" /></div><div className="sl">Open Requests</div><div className="sv">34</div><div className="ss">Fleet</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clock-rotate-left" /></div><div className="sl">Overdue</div><div className="sv">4</div><div className="ss">Action needed</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-chart-line" /></div><div className="sl">Budget YTD</div><div className="sv">62%</div><div className="ss">Utilization</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-hotel" /></div><div className="sl">Hotel Nights</div><div className="sv">1,240</div><div className="ss">Transit YTD</div></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.provisions === 'requests' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'requests' }))}>Provision Requests</button>
                      <button type="button" className={`tb ${activeTabs.provisions === 'accommodation' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'accommodation' }))}>Accommodation</button>
                      <button type="button" className={`tb ${activeTabs.provisions === 'delays' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'delays' }))}>Delays &amp; Escalations</button>
                      <button type="button" className={`tb ${activeTabs.provisions === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, provisions: 'budget' }))}>Budget</button>
                    </div>
                    {activeTabs.provisions === 'requests' && (
                      <div className="card">
                        <div className="ch"><h3>Provision Requests</h3><div className="ca"><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-escalateup')}><i className="fa-solid fa-arrow-up" /> Escalate Delay</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Type</th><th>Request Date</th><th>Required By</th><th>Supplier</th><th>Status</th><th>Days Overdue</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>MV Dragon Bulk</td><td>Fresh Provisions</td><td>25-Apr-26</td><td>28-Apr-26</td><td>Gulf Supplies LLC</td><td><span className="b b-red">Overdue</span></td><td><span style={{ color: '#e84545', fontWeight: 700 }}>3 days</span></td><td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-escalateup')}><i className="fa-solid fa-arrow-up" /> Escalate</button></td></tr>
                          <tr><td>MV Pacific Star</td><td>Cabin Stores</td><td>28-Apr-26</td><td>05-May-26</td><td>S&amp;P Marine</td><td><span className="b b-green">On Track</span></td><td>—</td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td>MV Atlantic Glory</td><td>Crew Accommodation (Transit)</td><td>27-Apr-26</td><td>10-May-26</td><td>Rotterdam Inn</td><td><span className="b b-blue">Booked</span></td><td>—</td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.provisions === 'accommodation' && (
                      <ShoreAccommodationScreen title="Shore Accommodation (Fleet)" />
                    )}
                    {activeTabs.provisions === 'delays' && (
                      <div className="card"><h3>Delays &amp; Escalations</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Item</th><th>Required By</th><th>Supplier</th><th>Days Overdue</th><th>Impact</th><th>Escalated To</th><th>Action</th><th>Status</th></tr></thead><tbody>
                        <tr><td>MV Dragon Bulk</td><td>Fresh provisions</td><td>05-May-26</td><td>Local supplier</td><td>3</td><td>Crew welfare</td><td><span className="b b-gold">Superintendent</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-intervene')} title="Alt supplier contacted"><i className="fa-solid fa-pen" /> Update</button></td><td><span className="b b-red">Overdue</span></td></tr>
                        <tr><td>MV Horizon Trader</td><td>Safety equipment</td><td>01-May-26</td><td>Marine Safety Co</td><td>7</td><td>Compliance risk</td><td><span className="b b-red">CM / DPA</span></td><td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-emergency')} title="Emergency order placed"><i className="fa-solid fa-bolt" /> Escalate</button></td><td><span className="b b-red">Critical</span></td></tr>
                        <tr><td>MV Nordic Wave</td><td>Medical supplies</td><td>28-Apr-26</td><td>PharmaMarine</td><td>10</td><td>Medical readiness</td><td><span className="b b-gold">Superintendent</span></td><td><button type="button" className="tbtn gold" onClick={() => setOpenModal('m-intervene')} title="Shipment tracking"><i className="fa-solid fa-truck" /> Track</button></td><td><span className="b b-gold">In Transit</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.provisions === 'budget' && (
                      <div className="card"><h3>Budget</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Monthly Budget</th><th>YTD Spent</th><th>Current Month</th><th>Variance</th><th>Per Crew/Day</th><th>Industry Avg</th><th>Status</th></tr></thead><tbody>
                        <tr><td>MV Pacific Star</td><td>$18,000</td><td>$72,400</td><td>$17,200</td><td>-$800</td><td>$8.20</td><td>$8.50</td><td><span className="b b-green">Under</span></td></tr>
                        <tr><td>MV Dragon Bulk</td><td>$17,500</td><td>$74,800</td><td>$19,100</td><td>+$1,600</td><td>$8.80</td><td>$8.50</td><td><span className="b b-gold">Over</span></td></tr>
                        <tr><td>MV Atlantic</td><td>$18,000</td><td>$71,000</td><td>$17,800</td><td>-$200</td><td>$8.40</td><td>$8.50</td><td><span className="b b-green">On Track</span></td></tr>
                        <tr><td>MV Nordic Wave</td><td>$17,000</td><td>$68,200</td><td>$16,800</td><td>-$200</td><td>$8.10</td><td>$8.50</td><td><span className="b b-green">Under</span></td></tr>
                        <tr><td>MV Horizon Trader</td><td>$17,500</td><td>$73,600</td><td>$18,400</td><td>+$900</td><td>$8.60</td><td>$8.50</td><td><span className="b b-gold">Slight Over</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-complaints' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Live shared cases — confidential anonymous details are hidden per policy.</CollapsibleNotice>
                    <GrievancesHubScreen
                      preset="cm-complaints"
                      title="Complaints & Grievances"
                      subtitle="Authorized oversight — same grievanceId across portals."
                    />
                  </>
                )}

                {activeScreen === 's-discipline' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Disciplinary:</strong> Pending CM decisions on live disciplinary cases.</CollapsibleNotice>
                    <GrievancesHubScreen
                      preset="cm-discipline"
                      title="Disciplinary Actions"
                      subtitle="Approve / decide / review evidence on shared records."
                    />
                  </>
                )}

                {activeScreen === 's-meetings' && (
                  <MeetingsHubScreen
                    preset="cm"
                    title="Meetings & Reviews"
                    subtitle="Schedule and manage meetings — same records as DPA Management Review and Superintendent view."
                  />
                )}

                {activeScreen === 's-recruit' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Read-only oversight:</strong> View the shared candidate pipeline (read-only for Crewing Manager).</CollapsibleNotice>
                    <RecruitmentTalentScreen
                      embedded
                      canWrite={false}
                      preset="reader"
                      title="Recruitment & Talent"
                      subtitle="View candidate pipeline and open positions (read-only)."
                    />
                  </>
                )}

                {activeScreen === 's-appraisal' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Appraisals conducted by vessel Masters and Crewing Superintendents. Crewing Manager reviews results and approves promotion recommendations.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.appraisal === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'pending' }))}>Pending Review</button>
                      <button type="button" className={`tb ${activeTabs.appraisal === 'completed' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'completed' }))}>Completed</button>
                      <button type="button" className={`tb ${activeTabs.appraisal === 'reports' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'reports' }))}>Performance Reports</button>
                      <button type="button" className={`tb ${activeTabs.appraisal === 'promotions' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appraisal: 'promotions' }))}>Promotions</button>
                    </div>
                    {activeTabs.appraisal === 'pending' && (
                      <div className="card">
                        <div className="ch"><h3>Pending Review</h3><div className="ca" /></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Period</th><th>Score</th><th>Appraiser</th><th>Recommendation</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>Carlos Rivera</td><td>2/O</td><td>MV Pacific Star</td><td>Jan-Apr 26</td><td>8.2/10</td><td>Capt. Smith</td><td><span className="b b-green">Re-employ</span></td><td><span className="b b-blue">Reviewed</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.appraisal === 'completed' && (
                      <div className="card"><h3>Completed</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Period</th><th>Technical</th><th>Leadership</th><th>Safety</th><th>Overall</th><th>Outcome</th></tr></thead><tbody>
                        <tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>Jul-Dec 25</td><td>9.0</td><td>8.8</td><td>9.2</td><td>9.0</td><td>Extended + bonus</td></tr>
                        <tr><td>Peter Jensen</td><td>C/O</td><td>MV Pacific Star</td><td>Jul-Dec 25</td><td>8.5</td><td>8.0</td><td>8.8</td><td>8.4</td><td>Contract renewed</td></tr>
                        <tr><td>Maria Lopez</td><td>C/E</td><td>MV Nordic Wave</td><td>Jul-Dec 25</td><td>9.2</td><td>8.5</td><td>9.0</td><td>8.9</td><td>Promotion recommended</td></tr>
                        <tr><td>Carlos Rivera</td><td>Bosun</td><td>MV Dragon Bulk</td><td>Jul-Dec 25</td><td>8.0</td><td>7.5</td><td>8.5</td><td>8.0</td><td>Satisfactory</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.appraisal === 'reports' && (
                      <div className="card"><h3>Performance Reports</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Avg Score</th><th>Top Performer</th><th>Lowest</th><th>Trend</th><th>Review By</th></tr></thead><tbody>
                        <tr><td>MV Pacific Star</td><td>8.4/10</td><td>John Smith (9.0)</td><td>OS Kim (7.2)</td><td><span style={{ color: '#2ecc71' }}>▲ +0.3</span></td><td>Fleet Director</td></tr>
                        <tr><td>MV Dragon Bulk</td><td>7.8/10</td><td>C/E Petrov (8.6)</td><td>AB Silva (6.8)</td><td><span style={{ color: '#f39c12' }}>— 0.0</span></td><td>Fleet Director</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.appraisal === 'promotions' && (
                      <div className="card"><h3>Promotions</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Current Rank</th><th>Proposed Rank</th><th>Vessel</th><th>Appraisal Score</th><th>Experience</th><th>Recommended By</th><th>Cert Status</th><th>CM Decision</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>Carlos Rivera</td><td>2/O</td><td>C/O</td><td>MV Dragon Bulk</td><td>8.8/10</td><td>12 yrs</td><td>Fleet Director</td><td><span className="b b-green">All valid</span></td><td>—</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td>Maria Lopez</td><td>2/E</td><td>C/E</td><td>Pool</td><td>9.1/10</td><td>15 yrs</td><td>Superintendent</td><td><span className="b b-green">All valid</span></td><td>—</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td>Kim Jong</td><td>3/O</td><td>2/O</td><td>Pool</td><td>8.2/10</td><td>6 yrs</td><td>Sr Crewing Officer</td><td><span className="b b-gold">1 expiring</span></td><td>—</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-insurance' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Insurance policies and claims managed in coordination with HR and MD. Crewing Manager monitors crew insurance status.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.insurance === 'policies' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'policies' }))}>Active Policies</button>
                      <button type="button" className={`tb ${activeTabs.insurance === 'claims' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'claims' }))}>Claims</button>
                      <button type="button" className={`tb ${activeTabs.insurance === 'pi' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'pi' }))}>P&amp;I Cases</button>
                      <button type="button" className={`tb ${activeTabs.insurance === 'premiums' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, insurance: 'premiums' }))}>Premiums</button>
                    </div>
                    {activeTabs.insurance === 'policies' && (
                      <div className="card">
                        <div className="ch" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                          <h3>Active Policies</h3>
                          <div className="ca" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <input
                              type="text"
                              className="fi"
                              placeholder="Search policies..."
                              value={insuranceSearch}
                              onChange={(e) => setInsuranceSearch(e.target.value)}
                              style={{ width: 200, padding: '6px 12px', fontSize: '0.85rem' }}
                            />
                            <button
                              type="button"
                              className="tbtn pri"
                              onClick={() => {
                                setInsuranceForm(EMPTY_INSURANCE_FORM);
                                setOpenModal('m-insurance-policy');
                              }}
                            >
                              <i className="fa-solid fa-plus" /> Add / New
                            </button>
                          </div>
                        </div>
                        <div className="tw">
                          <CmTableWrap>
                            <table>
                              <thead>
                                <tr>
                                  <th>Policy No</th>
                                  <th>Type</th>
                                  <th>Provider</th>
                                  <th>Coverage</th>
                                  <th>Premium</th>
                                  <th>Valid From</th>
                                  <th>Valid To</th>
                                  <th>Status</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {(insurancePolicies.length > 0 ? insurancePolicies : [
                                  {
                                    policyNo: 'INS-2026-001',
                                    policyId: 'INS-2026-001',
                                    coverType: 'Crew P&I',
                                    provider: 'Gard P&I',
                                    coverage: '$5M/crew',
                                    premiumUSD: 248000,
                                    validFrom: '2026-01-01',
                                    validTo: '2026-12-31',
                                    status: 'active',
                                  }
                                ])
                                  .filter((p) => {
                                    if (!insuranceSearch.trim()) return true;
                                    const q = insuranceSearch.toLowerCase();
                                    return (
                                      String(p.policyNo || '').toLowerCase().includes(q) ||
                                      String(p.policyId || '').toLowerCase().includes(q) ||
                                      String(p.provider || '').toLowerCase().includes(q) ||
                                      String(p.coverType || '').toLowerCase().includes(q) ||
                                      String(p.vesselName || '').toLowerCase().includes(q)
                                    );
                                  })
                                  .map((policy) => (
                                    <tr key={policy._id || policy.policyId || policy.policyNo}>
                                      <td><strong>{policy.policyNo || policy.policyId}</strong></td>
                                      <td>{policy.coverType || 'Crew P&I'}</td>
                                      <td>{policy.provider}</td>
                                      <td>{policy.coverage || '$5M/crew'}</td>
                                      <td>{policy.premiumUSD ? `$${Number(policy.premiumUSD).toLocaleString()}` : '$248,000'}</td>
                                      <td>{policy.validFrom ? new Date(policy.validFrom).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }) : '01-Jan-26'}</td>
                                      <td>{policy.validTo ? new Date(policy.validTo).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }) : '31-Dec-26'}</td>
                                      <td>
                                        <span className={`b ${policy.status === 'active' ? 'b-green' : policy.status === 'pending' ? 'b-gold' : 'b-red'}`}>
                                          {policy.status ? policy.status.charAt(0).toUpperCase() + policy.status.slice(1) : 'Active'}
                                        </span>
                                        {policy.verified && (
                                          <span className="b b-blue" style={{ marginLeft: 4 }} title="Verified by Crewing Manager">
                                            <i className="fa-solid fa-check" /> Verified
                                          </span>
                                        )}
                                      </td>
                                      <td>
                                        <div style={{ display: 'flex', gap: 6 }}>
                                          {!policy.verified && policy._id && (
                                            <button
                                              type="button"
                                              className="tbtn"
                                              title="Verify Policy"
                                              onClick={() => handleVerifyPolicy(policy.policyId || policy._id)}
                                            >
                                              <i className="fa-solid fa-check-double" />
                                            </button>
                                          )}
                                          {policy.status === 'active' && policy._id && (
                                            <button
                                              type="button"
                                              className="tbtn"
                                              title="Expire Policy"
                                              onClick={() => handleExpirePolicy(policy.policyId || policy._id)}
                                            >
                                              <i className="fa-solid fa-ban" />
                                            </button>
                                          )}
                                          <button type="button" className="tbtn" title="View details">
                                            <i className="fa-solid fa-eye" />
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                              </tbody>
                            </table>
                          </CmTableWrap>
                        </div>
                      </div>
                    )}
                    {activeTabs.insurance === 'claims' && (
                      <div className="card"><h3>Claims</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Claim ID</th><th>Crew</th><th>Type</th><th>Vessel</th><th>Incident Date</th><th>Amount</th><th>Provider</th><th>Filed</th><th>Paid</th><th>Status</th></tr></thead><tbody>
                        <tr><td>CLM-0028</td><td>Carlos Rivera</td><td>Injury</td><td>MV Dragon Bulk</td><td>15-Apr-26</td><td>$2,400</td><td>Gard P&amp;I</td><td>18-Apr-26</td><td>—</td><td><span className="b b-gold">Processing</span></td></tr>
                        <tr><td>CLM-0027</td><td>Horizon Master</td><td>Repatriation</td><td>MV Horizon Trader</td><td>01-May-26</td><td>$8,200</td><td>Gard P&amp;I</td><td>02-May-26</td><td>—</td><td><span className="b b-gold">Under Review</span></td></tr>
                        <tr><td>CLM-0026</td><td>K. Ngata</td><td>Medical</td><td>MV Atlantic</td><td>10-Mar-26</td><td>$3,200</td><td>West of England</td><td>12-Mar-26</td><td>$3,200</td><td><span className="b b-green">Paid</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.insurance === 'pi' && (
                      <div className="card"><h3>P&amp;I Cases</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case ID</th><th>Vessel</th><th>Type</th><th>Incident</th><th>Amount</th><th>P&amp;I Club</th><th>Deductible</th><th>Filed</th><th>Handler</th><th>Status</th></tr></thead><tbody>
                        <tr><td>PI-2026-004</td><td>MV Horizon Trader</td><td>Medical Repatriation</td><td>Master emergency medevac</td><td>$8,200</td><td>Gard</td><td>$1,000</td><td>02-May-26</td><td>J. Harris</td><td><span className="b b-gold">Open</span></td></tr>
                        <tr><td>PI-2026-003</td><td>MV Dragon Bulk</td><td>Crew Injury</td><td>Back injury during mooring</td><td>$2,400</td><td>Gard</td><td>$500</td><td>18-Apr-26</td><td>M. Santos</td><td><span className="b b-gold">Open</span></td></tr>
                        <tr><td>PI-2026-002</td><td>MV Atlantic</td><td>Personal Effects</td><td>Lost baggage during crew change</td><td>$1,800</td><td>Gard</td><td>$250</td><td>15-Mar-26</td><td>J. Harris</td><td><span className="b b-green">Settled</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.insurance === 'premiums' && (
                      <div className="card"><h3>Premiums</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Policy</th><th>Provider</th><th>Annual Premium</th><th>Paid</th><th>Next Payment</th><th>Coverage</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Crew P&amp;I</td><td>Gard P&amp;I</td><td>$248,000</td><td>$124,000</td><td>01-Jul-26</td><td>$5M/crew</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Crew H&amp;M</td><td>Skuld</td><td>$86,000</td><td>$43,000</td><td>01-Jul-26</td><td>$1M/incident</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-policy' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-book" /> <strong>Crewing Manager Responsibility:</strong> Develop, implement, and update crewing policies and standard operating procedures. MLC 2006 compliance management.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.policy === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'active' }))}>Active Policies</button>
                      <button type="button" className={`tb ${activeTabs.policy === 'sop' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'sop' }))}>SOP Library</button>
                      <button type="button" className={`tb ${activeTabs.policy === 'mlc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'mlc' }))}>MLC Compliance</button>
                      <button type="button" className={`tb ${activeTabs.policy === 'changes' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'changes' }))}>Policy Changes</button>
                      <button type="button" className={`tb ${activeTabs.policy === 'regulatory' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, policy: 'regulatory' }))}>Regulatory Updates</button>
                    </div>
                    {activeTabs.policy === 'active' && (() => {
                      const filtered = (policyRows || []).filter((p) => {
                        if (!policySearchTerm.trim()) return true;
                        const term = policySearchTerm.toLowerCase();
                        return (
                          (p.title && p.title.toLowerCase().includes(term)) ||
                          (p.policyId && p.policyId.toLowerCase().includes(term)) ||
                          (p.category && p.category.toLowerCase().includes(term))
                        );
                      });
                      return (
                      <div className="card">
                        <div className="ch">
                          <h3>Active Crewing Policies</h3>
                          <div className="ca" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <input
                              type="text"
                              className="fi"
                              placeholder="Search policies..."
                              value={policySearchTerm}
                              onChange={(e) => setPolicySearchTerm(e.target.value)}
                              style={{ width: 220, padding: '4px 10px', fontSize: 12, height: 32 }}
                            />
                            <button type="button" className="tbtn pri" onClick={() => setOpenModal('m-policy')}><i className="fa-solid fa-plus" /> New Policy</button>
                            <button type="button" className="tbtn" onClick={refreshPolicies}><i className="fa-solid fa-arrows-rotate" /> Refresh</button>
                          </div>
                        </div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Policy ID</th><th>Title</th><th>Category</th><th>Version</th><th>Effective</th><th>Review Due</th><th>Owner</th><th>Status</th><th>Acknowledgements</th><th>Actions</th></tr></thead><tbody>
                          {filtered && filtered.length > 0 ? (
                            filtered.map((p) => (
                              <tr key={p._id || p.policyId}>
                                <td style={{ fontWeight: 600 }}>{p.policyId}</td>
                                <td>{p.title}</td>
                                <td>{p.category}</td>
                                <td>{p.version || 'v1.0'}</td>
                                <td>{p.effectiveDate ? new Date(p.effectiveDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }) : '—'}</td>
                                <td>{p.reviewDate ? new Date(p.reviewDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }) : '—'}</td>
                                <td>{p.owner || p.createdByName || 'Crewing Manager'}</td>
                                <td>
                                  <span className={`b ${p.status === 'published' || p.status === 'active' ? 'b-green' : p.status === 'draft' ? 'b-blue' : 'b-gold'}`}>
                                    {p.status === 'published' ? 'Active' : p.status === 'draft' ? 'Draft' : p.status}
                                  </span>
                                </td>
                                <td>
                                  <span
                                    className={`b ${(p.acknowledgements || []).length > 0 ? 'b-green' : 'b-gold'}`}
                                    title={(p.acknowledgements || []).map((a) => `${a.role} — ${a.userName}${a.vesselName ? ` (${a.vesselName})` : ''}`).join(', ')}
                                  >
                                    {(p.acknowledgements || []).length} Acknowledged
                                  </span>
                                </td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => {
                                    setPolicyForm({
                                      policyId: p.policyId,
                                      title: p.title,
                                      category: p.category,
                                      version: p.version || 'v1.0',
                                      effectiveDate: p.effectiveDate ? p.effectiveDate.slice(0, 10) : '',
                                      reviewDate: p.reviewDate ? p.reviewDate.slice(0, 10) : '',
                                      content: p.content || '',
                                      distribution: p.distribution || 'All Staff + Vessels',
                                    });
                                    setOpenModal('m-policy');
                                  }}>
                                    <i className="fa-solid fa-pen" />
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No policies found.</td></tr>
                          )}
                        </tbody></table></CmTableWrap></div>
                      </div>
                      );
                    })()}
                    {activeTabs.policy === 'sop' && (
                      <div className="card"><h3>SOP Library</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>SOP ID</th><th>Title</th><th>Category</th><th>Version</th><th>Effective</th><th>Owner</th><th>Status</th></tr></thead><tbody>
                        <tr><td>SOP-001</td><td>Crew Change Procedure</td><td>Operations</td><td>v4.0</td><td>01-Mar-26</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>SOP-002</td><td>Pre-Joining Checklist</td><td>Operations</td><td>v3.1</td><td>15-Feb-26</td><td>Crewing Supt</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>SOP-003</td><td>Document Verification</td><td>Compliance</td><td>v2.5</td><td>01-Jan-26</td><td>Doc Controller</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.policy === 'mlc' && (
                      <div className="card"><h3>MLC 2006 Compliance Dashboard</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Title</th><th>Requirement</th><th>Implementation</th><th>Last Audit</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Title 1</td><td>Min age, medical, training</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>Title 2</td><td>Employment agreements</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>Title 3</td><td>Accommodation, food, catering</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>Title 4</td><td>Health, medical, welfare</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr>
                        <tr><td>Title 5</td><td>Compliance &amp; enforcement</td><td>Full</td><td>15-Mar-26</td><td><span className="b b-green">Compliant</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.policy === 'changes' && (
                      <div className="card"><h3>Policy Change Log</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Date</th><th>Policy</th><th>Change</th><th>Version</th><th>Approved By</th><th>Status</th></tr></thead><tbody>
                        {policyChangeLogs && policyChangeLogs.length > 0 ? (
                          policyChangeLogs.map((c, idx) => (
                            <tr key={idx}>
                              <td>{new Date(c.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })}</td>
                              <td>{c.policyTitle || c.policyId}</td>
                              <td>{c.change}</td>
                              <td>{c.version || 'v1.0'}</td>
                              <td>{c.approvedBy || 'Crewing Manager'}</td>
                              <td><span className="b b-green">{c.status || 'Approved'}</span></td>
                            </tr>
                          ))
                        ) : (
                          <>
                            <tr><td>01-Apr-26</td><td>Manning Agency Policy</td><td>Updated fee structure</td><td>v1.5</td><td>Crewing Manager</td><td><span className="b b-green">Approved</span></td></tr>
                            <tr><td>01-Mar-26</td><td>Crew Change Procedure</td><td>Added COVID protocol update</td><td>v4.0</td><td>Crewing Manager</td><td><span className="b b-green">Approved</span></td></tr>
                          </>
                        )}
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.policy === 'regulatory' && (
                      <div className="card"><h3>Regulatory Updates</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Date</th><th>Source</th><th>Subject</th><th>Impact</th><th>Action Required</th><th>Status</th></tr></thead><tbody>
                        <tr><td>15-Apr-26</td><td>IMO</td><td>STCW Manila Amendments 2026</td><td><span className="b b-gold">Medium</span></td><td>Update training matrix</td><td><span className="b b-blue">Reviewing</span></td></tr>
                        <tr><td>01-Apr-26</td><td>ILO</td><td>MLC 2006 Amendment — rest hours</td><td><span className="b b-red">High</span></td><td>Update rest hour monitoring</td><td><span className="b b-gold">In Progress</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-comms' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew communication managed by Crewing Officers. Crewing Manager issues company-wide notices, directives, and policy circulars.</CollapsibleNotice>
                    <CommunicationsInboxScreen
                      preset="manager"
                      embedded
                      canWrite
                      title="Communication Hub"
                      subtitle="Notices, directives, messages, and templates from the shared inbox."
                    />
                  </>
                )}

                {activeScreen === 's-reports' && (
                  <ReportsAnalyticsScreen embedded title="Reports & Analytics" />
                )}

                {activeScreen === 's-escalation' && (
                  <EscalationNotificationsScreen
                    title="Inter-Portal Escalations"
                    canCreate
                    subtitle="Incoming and outgoing escalations from the shared notification record."
                  />
                )}

                {activeScreen === 's-audit' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Complete audit trail — all actions by Crewing Manager and junior staff logged with timestamps.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.audit === 'activity' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'activity' }))}>Activity Log</button>
                      <button type="button" className={`tb ${activeTabs.audit === 'changes' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'changes' }))}>Change History</button>
                      <button type="button" className={`tb ${activeTabs.audit === 'login' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'login' }))}>Login History</button>
                      <button type="button" className={`tb ${activeTabs.audit === 'export' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, audit: 'export' }))}>Export</button>
                    </div>
                    {activeTabs.audit === 'activity' && (
                      <AuditActivityHistoryScreen
                        embedded
                        title="Audit Trail & Logs"
                        subtitle="Shared audit trail across management portals."
                      />
                    )}
                    {activeTabs.audit === 'changes' && (
                      <AuditActivityHistoryScreen
                        embedded
                        showTabs={false}
                        title="Audit Trail & Logs"
                        subtitle="Record updates from the live audit trail."
                        tableTitle="Change History"
                        rowFilter={{ methods: ['PUT', 'PATCH'] }}
                        emptyMessage="No PUT/PATCH changes recorded yet."
                      />
                    )}
                    {activeTabs.audit === 'login' && (
                      <AuditActivityHistoryScreen
                        embedded
                        showTabs={false}
                        title="Audit Trail & Logs"
                        subtitle="Authentication-related writes from live audit trail"
                        tableTitle="Login History"
                        rowFilter={{ pathIncludes: ['/auth', '/login'] }}
                        emptyMessage="No login-related audit entries yet."
                      />
                    )}
                    {activeTabs.audit === 'export' && (
                      <AuditActivityHistoryScreen
                        embedded
                        showTabs={false}
                        title="Audit Trail & Logs"
                        subtitle="Export / report generation actions from live audit trail"
                        tableTitle="Export Logs"
                        rowFilter={{ pathIncludes: ['export', 'report', 'download'] }}
                        emptyMessage="No export actions recorded yet."
                      />
                    )}
                  </>
                )}

                {activeScreen === 's-settings' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-sliders" /> Portal settings — system configuration, user management, portal connections, and AI settings.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.settings === 'general' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'general' }))}>General</button>
                      <button type="button" className={`tb ${activeTabs.settings === 'users' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'users' }))}>User Management</button>
                      <button type="button" className={`tb ${activeTabs.settings === 'connections' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'connections' }))}>Portal Connections</button>
                      <button type="button" className={`tb ${activeTabs.settings === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'notifications' }))}>Notifications</button>
                      <button type="button" className={`tb ${activeTabs.settings === 'ai' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'ai' }))}>AI Config</button>
                      <button type="button" className={`tb ${activeTabs.settings === 'backup' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, settings: 'backup' }))}>Backup</button>
                    </div>
                    {activeTabs.settings === 'general' && (
                      <div className="card">
                        <div className="ch"><h3>General Settings</h3><div className="ca"><button type="button" className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div>
                        <div className="row">
                          <div className="c2">
                            <div className="fg"><label className="fl">Company Name</label><input type="text" className="fi" placeholder="DexCentral Maritime Corp" /></div>
                            <div className="fg"><label className="fl">Default Currency</label><select className="fi"><option value="">— Select —</option><option>USD</option><option>EUR</option><option>GBP</option><option>SGD</option></select></div>
                            <div className="fg"><label className="fl">Default Contract Duration</label><select className="fi"><option value="">— Select —</option><option>4 months</option><option>5 months</option><option>6 months</option><option>8 months</option><option>9 months</option></select></div>
                            <div className="fg"><label className="fl">Certificate Alert Days</label><select className="fi"><option value="">— Select —</option><option>30</option><option>60</option><option>90</option><option>120</option><option>180</option></select></div>
                          </div>
                          <div className="c2">
                            <div className="fg"><label className="fl">Approval Threshold (USD)</label><input type="number" className="fi" placeholder="2000" /></div>
                            <div className="fg"><label className="fl">Leave Accrual Rate</label><select className="fi"><option value="">— Select —</option><option>2.5 days/month</option><option>3 days/month</option><option>4 days/month</option><option>As per CBA</option></select></div>
                            <div className="fg"><label className="fl">Budget Alert Threshold (%)</label><input type="number" className="fi" placeholder="90" /></div>
                            <div className="fg"><label className="fl">Timezone</label><select className="fi"><option value="">— Select —</option><option>UTC</option><option>UTC+8 Singapore</option><option>UTC+4 Dubai</option><option>UTC+0 London</option></select></div>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTabs.settings === 'users' && (
                      <div className="card">
                        <div className="ch"><h3>User &amp; Role Management</h3><div className="ca"><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-adduser')}><i className="fa-solid fa-plus" /> Add User</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>User</th><th>Role</th><th>Department</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>James Carter</td><td><span className="b b-brand">Crewing Manager</span></td><td>Crewing</td><td>30-Apr-26</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>Sarah Lee</td><td><span className="b b-blue">Crewing Supt</span></td><td>Crewing</td><td>30-Apr-26</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>Anna Kim</td><td><span className="b b-teal">Crewing Officer</span></td><td>Crewing</td><td>30-Apr-26</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>Mark Chen</td><td><span className="b b-gold">Crew Coordinator</span></td><td>Crewing</td><td>29-Apr-26</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>Rita Lopez</td><td><span className="b b-purple">Doc Controller</span></td><td>Crewing</td><td>29-Apr-26</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.settings === 'connections' && (
                      <div className="card"><h3>Portal Connections</h3><div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 10 }}>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(244,185,66,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-crown" style={{ fontSize: 20, color: '#f4b942', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>MD Director</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Budget · Strategy</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(26,143,227,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-ship" style={{ fontSize: 20, color: '#1a8fe3', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Fleet Director</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Fleet Manning</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(46,125,50,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-users" style={{ fontSize: 20, color: '#2E7D32', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>HR Director</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>HR · Contracts</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(230,81,0,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-shield-halved" style={{ fontSize: 20, color: '#E65100', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>DPA</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>ISM · Compliance</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(0,137,123,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-building" style={{ fontSize: 20, color: '#00897B', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Manning Agents</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Crew Sourcing</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(239,108,0,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-anchor" style={{ fontSize: 20, color: '#EF6C00', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Port Agents</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Crew Change Logistics</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(211,47,47,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-fire-extinguisher" style={{ fontSize: 20, color: '#D32F2F', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Safety</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Safety Training</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(123,31,162,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-clipboard-check" style={{ fontSize: 20, color: '#7B1FA2', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>QHSE</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Quality Audits</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                        <div style={{ background: 'var(--card2)', border: '1px solid rgba(0,131,143,.3)', borderRadius: 9, padding: 14, textAlign: 'center' }}><i className="fa-solid fa-gear" style={{ fontSize: 20, color: '#00838F', display: 'block', marginBottom: 6 }} /><div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Technical</div><div style={{ fontSize: 10, color: 'var(--text2)', margin: '4px 0' }}>Tech Manning</div><span className="b b-green">Connected</span><div style={{ marginTop: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'center' }}><i className="fa-solid fa-cog" /> Config</button></div></div>
                      </div></div>
                    )}
                    {activeTabs.settings === 'notifications' && (
                      <div className="card"><h3>Notification Rules</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Event</th><th>Channel</th><th>Recipients</th><th>Threshold</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Cert Expiry Alert</td><td>Email + Push</td><td>CM + Assigned CO</td><td>90/60/30 days</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Budget Threshold</td><td>Email</td><td>CM</td><td>90% utilization</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Crew Change Update</td><td>Push</td><td>CM + Assigned CO</td><td>Status change</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Escalation Received</td><td>Email + Push + SMS</td><td>CM</td><td>Immediate</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.settings === 'ai' && (
                      <div className="card"><h3>AI Configuration</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>AI Module</th><th>Model</th><th>Confidence</th><th>Last Trained</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Crew Matching</td><td>DexCentral ML v2.1</td><td>85%+</td><td>15-Apr-26</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Cert Expiry Predictor</td><td>Time Series v1.4</td><td>80%+</td><td>01-Apr-26</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Rotation Optimizer</td><td>Constraint Solver v3.0</td><td>90%+</td><td>15-Apr-26</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.settings === 'backup' && (
                      <div className="card"><h3>Data &amp; Backup</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Backup Type</th><th>Last Run</th><th>Size</th><th>Location</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Full Database</td><td>30-Apr-26 02:00</td><td>4.2 GB</td><td>AWS S3</td><td><span className="b b-green">Success</span></td></tr>
                        <tr><td>Incremental</td><td>30-Apr-26 14:00</td><td>120 MB</td><td>AWS S3</td><td><span className="b b-green">Success</span></td></tr>
                        <tr><td>Document Archive</td><td>28-Apr-26</td><td>8.4 GB</td><td>Azure Blob</td><td><span className="b b-green">Success</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {renderAiScreen({ activeScreen, setOpenModal })}

                {!['s-dash', 's-kpi', 's-account', 's-fleet-vessels', 's-approvals', 's-staff', 's-gantt', 's-crewmatrix', 's-manning', 's-manning-detail', 's-pool', 's-profile', 's-profile-detail', 's-crewchange', 's-rotation', 's-signon', 's-contract', 's-certdoc', 's-certexpiry', 's-training', 's-psc', 's-flag', 's-budget', 's-wage', 's-travel', 's-manningagent', 's-portagent', 's-leave', 's-medical', 's-provisions', 's-complaints', 's-meetings', 's-discipline', 's-recruit', 's-appraisal', 's-insurance', 's-policy', 's-comms', 's-reports', 's-escalation', 's-audit', 's-settings', 's-ai-match'].includes(activeScreen) && (
                  <div className="card">
                    <div className="ch"><h3>{pageTitle}</h3></div>
                    <div className="placeholder">This screen is wired with full navigation and will be rendered in the same layout block-by-block next. AI screens are split into a separate file as requested.</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {openModal === 'notifications' && (
            <div
              className="modal-overlay notif-overlay open"
              onClick={() => setOpenModal('')}
              role="presentation"
            >
              <div className="modal cm-notif-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 600 }}>
                <div className="mh">
                  <h2>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--brand-light)' }} /> Notifications
                  </h2>
                  <button type="button" className="mx" onClick={() => setOpenModal('')} aria-label="Close notifications">
                    <i className="fa-solid fa-xmark" />
                  </button>
                </div>
                <div className="mb cm-notif-body">
                  <div className="tl">
                    {CM_NOTIFICATIONS_LIST.map((n, i) => (
                      <div className="tl-item" key={i}>
                        <div className="tl-dot" style={{ background: n.bg, borderColor: n.color, color: n.color }}>
                          <i className={`fa-solid ${n.icon}`} style={{ fontSize: 12 }} aria-hidden />
                        </div>
                        <div className="tl-body">
                          <div className="tt">{n.title}</div>
                          <div className="tm">{n.desc}</div>
                          <div className="tm" style={{ marginTop: 4, opacity: 0.65 }}>
                            {n.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mf">
                  <button type="button" className="tbtn" onClick={() => setOpenModal('')}>
                    Mark all as read
                  </button>
                  <button type="button" className="tbtn pri" onClick={() => setOpenModal('')}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {openModal === 'm-emergency' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-triangle-exclamation" /> Emergency Crew Change (CM Override)</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb" ref={emergencyModalRef}>
              <div className="form-row"><div className="fg"><label className="fl">Vessel</label><select className="fi" data-vessel-source="all"><option value="">- Select -</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div><div className="fg"><label className="fl">Emergency Type</label><select className="fi"><option value="">- Select -</option><option>Medical Repatriation</option><option>Disciplinary Removal</option><option>Death</option><option>Desertion</option><option>Emergency Relief</option><option>Vessel Emergency</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Rank Affected</label><select className="fi"><option value="">- Select -</option><option>Master</option><option>C/O</option><option>2/O</option><option>3/O</option><option>C/E</option><option>2/E</option><option>3/E</option><option>4/E</option><option>Bosun</option><option>AB</option><option>OS</option><option>Cook</option></select></div><div className="fg"><label className="fl">Current Crew</label><input type="text" className="fi" placeholder="Name of crew being replaced" /></div></div>
              <div className="fg"><label className="fl">Emergency Description</label><textarea className="fi" rows="3" placeholder="Describe the emergency situation..." /></div>
              <div className="form-row"><div className="fg"><label className="fl">Replacement Needed By</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Port</label><input type="text" className="fi" placeholder="Crew change port" /></div></div>
              <div className="fg"><label className="fl">Use AI to Find Replacement</label><select className="fi"><option value="">- Select -</option><option>Yes - Run AI Matching</option><option>No - Manual Selection</option></select></div>
              <div className="fg"><label className="fl">Budget Override Required</label><select className="fi"><option value="">- Select -</option><option>No - Within Budget</option><option>Yes - Over Budget (needs MD approval)</option></select></div>
              <div className="fg"><label className="fl">Notify Portals</label><select className="fi"><option value="">- Select -</option><option>Fleet Director + DPA</option><option>All Connected Portals</option><option>Fleet Director Only</option></select></div>
              <div className="fg"><label className="fl">Assign To (Junior Staff)</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option></select></div>
              <div className="fg"><label className="fl">Attach Evidence</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
              <div className="fg"><label className="fl">CM Notes</label><textarea className="fi" rows="3" placeholder="Crewing Manager instructions..." /></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri" type="button" onClick={handleEmergencySave}><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-approve' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-clipboard-check" /> Approval Decision</h2><button className="mx" onClick={() => { setOpenModal(''); setSelectedApprovalItem(null); setSelectedApprovalId(''); }}><i className="fa-solid fa-xmark" /></button></div><div className="mb" ref={approveModalRef}>
              <div className="fg">
                <label className="fl">Item Reference</label>
                <input
                  type="text"
                  className="fi"
                  readOnly
                  value={formatApprovalItemReference(selectedApprovalItem) || '—'}
                  placeholder="Reference code (e.g. CC-2026-0012)"
                />
              </div>
              {selectedApprovalItem?.title ? (
                <div className="fg">
                  <label className="fl">Subject</label>
                  <input type="text" className="fi" readOnly value={selectedApprovalItem.title} />
                </div>
              ) : null}
              {selectedApprovalItem?.type === 'payroll' && selectedApprovalItem?.payrollView ? (
                <div className="fg">
                  <label className="fl">Payroll details</label>
                  <textarea className="fi" rows="5" readOnly value={[
                    `Payroll ID: ${selectedApprovalItem.payrollView.payrollId || '—'}`,
                    `Code: ${selectedApprovalItem.payrollView.payrollCode || '—'}`,
                    `Crew: ${selectedApprovalItem.payrollView.crewMember || '—'} (${selectedApprovalItem.payrollView.crewRank || '—'})`,
                    `Vessel: ${selectedApprovalItem.payrollView.vesselName || '—'}`,
                    `Period: ${selectedApprovalItem.payrollView.period || '—'}`,
                    `Gross: ${selectedApprovalItem.payrollView.gross}  Deductions: ${selectedApprovalItem.payrollView.deductions}  Allotments: ${selectedApprovalItem.payrollView.allotmentAmount}  Net: ${selectedApprovalItem.payrollView.net}`,
                    `Submitted by: ${selectedApprovalItem.payrollView.submittedBy || '—'}`,
                  ].join('\n')} />
                </div>
              ) : null}
              <div className="fg"><label className="fl">Decision</label><select className="fi" defaultValue="Approve"><option value="">- Select -</option><option>Approve</option><option>Approve with Conditions</option><option>Reject</option><option>Return for Revision</option><option>Escalate to MD</option></select></div>
              <div className="fg"><label className="fl">Conditions (if any)</label><textarea className="fi" rows="3" placeholder="Specify conditions for approval..." /></div>
              <div className="fg"><label className="fl">Budget Impact Acknowledged</label><select className="fi"><option value="">- Select -</option><option>Yes - Within Budget</option><option>Yes - Over Budget (Approved)</option><option>No - Escalate to MD for Budget Override</option></select></div>
              <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>Submitter Only</option><option>Submitter + Team</option><option>All Connected Portals</option></select></div>
              <div className="fg"><label className="fl">CM Remarks</label><textarea className="fi" rows="3" placeholder="Crewing Manager remarks..." /></div>
            </div><div className="mf"><button className="tbtn" onClick={() => { setOpenModal(''); setSelectedApprovalItem(null); setSelectedApprovalId(''); }}>Cancel</button><button className="tbtn pri" type="button" onClick={handleApprovalSave}><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          <CrewChangeActionModal
            open={Boolean(detailCcId)}
            crewChangeId={detailCcId}
            mode="manager"
            onClose={() => setDetailCcId('')}
            onChanged={() => {
              refreshApprovals();
              refreshCrewChanges();
            }}
          />

          {openModal === 'm-escalateup' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-arrow-up" /> Escalate to Senior Management</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Escalate To</label><select className="fi"><option value="">- Select -</option><option>MD Director</option><option>Fleet Director</option><option>HR Director</option><option>DPA</option><option>All</option></select></div><div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">- Select -</option><option>Normal</option><option>High</option><option>Urgent</option><option>Critical</option></select></div></div>
              <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">- Select -</option><option>Budget Override</option><option>Policy Decision</option><option>Emergency</option><option>Compliance Issue</option><option>Strategic Decision</option></select></div>
              <div className="fg"><label className="fl">Subject</label><input type="text" className="fi" placeholder="Brief subject" /></div>
              <div className="fg"><label className="fl">Description</label><textarea className="fi" rows="3" placeholder="Detailed description..." /></div>
              <div className="fg"><label className="fl">Budget Impact</label><input type="text" className="fi" placeholder="$ amount if applicable" /></div>
              <div className="fg"><label className="fl">SLA Required</label><select className="fi"><option value="">- Select -</option><option>24 hours</option><option>48 hours</option><option>72 hours</option><option>1 week</option></select></div>
              <div className="fg"><label className="fl">Attach Documents</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-intervene' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-hand" /> Crewing Manager Intervention</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="fg"><label className="fl">Intervention Type</label><select className="fi"><option value="">- Select -</option><option>Change Rotation Plan</option><option>Override Assignment</option><option>Emergency Decision</option><option>Budget Override</option><option>Policy Exception</option><option>Reassign Staff</option></select></div>
              <div className="fg"><label className="fl">Affected Vessel/Crew</label><input type="text" className="fi" placeholder="Vessel or crew member affected" /></div>
              <div className="fg"><label className="fl">Current Plan/Status</label><textarea className="fi" rows="3" placeholder="What is the current situation..." /></div>
              <div className="fg"><label className="fl">Intervention Action</label><textarea className="fi" rows="3" placeholder="What action are you taking and why..." /></div>
              <div className="fg"><label className="fl">Assign To</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee (Supt)</option><option>Anna Kim (CO)</option><option>James Park (Sr CO)</option><option>Mark Chen (Coordinator)</option></select></div>
              <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>Assigned Staff Only</option><option>All Junior Staff</option><option>Fleet Director</option><option>All</option></select></div>
              <div className="fg"><label className="fl">Follow-up Required</label><select className="fi"><option value="">- Select -</option><option>No</option><option>Yes - 24 hours</option><option>Yes - 48 hours</option><option>Yes - 1 week</option></select></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-crewmatrix' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-table-cells" /> Define / Edit Crew Matrix</h2><button type="button" className="mx" onClick={() => { setOpenModal(''); setCrewMatrixForm(EMPTY_CREW_MATRIX_FORM); }}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Vessel</label><select className="fi" value={crewMatrixForm.vesselId} onChange={(e) => handleCrewMatrixVesselChange(e.target.value)}><option value="">- Select -</option>{vesselStats.map((v) => <option key={String(v._id || v.id)} value={String(v._id || v.id)}>{v.name}</option>)}</select></div><div className="fg"><label className="fl">Vessel Type</label><select className="fi" value={crewMatrixForm.vesselType} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, vesselType: e.target.value }))}><option value="">- Select -</option>{Array.from(new Set([...CREW_MATRIX_VESSEL_TYPES, crewMatrixForm.vesselType].filter(Boolean))).map((t) => <option key={t} value={t}>{t}</option>)}</select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Shipowner</label><input type="text" className="fi" placeholder="Shipowner name" value={crewMatrixForm.shipowner} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, shipowner: e.target.value }))} /></div><div className="fg"><label className="fl">Flag State</label><input type="text" className="fi" placeholder="Flag state" value={crewMatrixForm.flagState} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, flagState: e.target.value }))} /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Officers Required</label><input type="number" min="0" className="fi" placeholder="Count" value={crewMatrixForm.officersRequired} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, officersRequired: e.target.value }))} /></div><div className="fg"><label className="fl">Ratings Required</label><input type="number" min="0" className="fi" placeholder="Count" value={crewMatrixForm.ratingsRequired} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, ratingsRequired: e.target.value }))} /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Monthly Budget (USD)</label><input type="number" min="0" className="fi" placeholder="Total crew budget" value={crewMatrixForm.monthlyBudget} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, monthlyBudget: e.target.value }))} /></div><div className="fg"><label className="fl">Matrix Version</label><input type="text" className="fi" placeholder="e.g. v3.2" value={crewMatrixForm.matrixVersion} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, matrixVersion: e.target.value }))} /></div></div>
              <div className="fg"><label className="fl">Position Breakdown</label><textarea className="fi" rows="3" placeholder="Master x1, C/O x1, 2/O x1..." value={crewMatrixForm.positionBreakdown} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, positionBreakdown: e.target.value }))} /></div>
              <div className="fg"><label className="fl">Special Requirements</label><textarea className="fi" rows="3" placeholder="DP certification, flag endorsements..." value={crewMatrixForm.specialRequirements} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, specialRequirements: e.target.value }))} /></div>
              <div className="fg"><label className="fl">Upload Agreement</label><input type="file" className="fi" style={{ padding: 8 }} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, agreementFileName: e.target.files?.[0]?.name || '' }))} />{crewMatrixForm.agreementFileName ? <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6 }}>{crewMatrixForm.agreementFileName}</div> : null}</div>
              <div className="fg"><label className="fl">Agreed with Shipowner</label><select className="fi" value={crewMatrixForm.agreedWithShipowner} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, agreedWithShipowner: e.target.value }))}><option value="">- Select -</option><option>Yes - Agreed</option><option>No - Pending Agreement</option><option>Sent for Review</option><option>Requires Revision</option></select></div>
              <div className="fg"><label className="fl">Notify</label><select className="fi" value={crewMatrixForm.notify} onChange={(e) => setCrewMatrixForm((p) => ({ ...p, notify: e.target.value }))}><option value="">- Select -</option><option>Shipowner Only</option><option>Shipowner + Fleet Director</option><option>Shipowner + HR</option><option>All Connected Portals</option></select></div>
            </div><div className="mf"><button type="button" className="tbtn" onClick={() => { setOpenModal(''); setCrewMatrixForm(EMPTY_CREW_MATRIX_FORM); }} disabled={matrixSaving}>Cancel</button><button type="button" className="tbtn pri" onClick={handleCrewMatrixSave} disabled={matrixSaving}><i className="fa-solid fa-save" /> {matrixSaving ? 'Saving…' : 'Save'}</button></div></div></div>
          )}

          {openModal === 'm-policy' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-book" /> Create / Edit Policy</h2><button className="mx" onClick={() => { setOpenModal(''); setPolicyForm(EMPTY_POLICY_FORM); }}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row">
                <div className="fg"><label className="fl">Policy Title *</label><input type="text" className="fi" placeholder="Policy title" value={policyForm.title} onChange={(e) => setPolicyForm((p) => ({ ...p, title: e.target.value }))} /></div>
                <div className="fg"><label className="fl">Policy ID</label><input type="text" className="fi" placeholder="POL-XXX" value={policyForm.policyId} onChange={(e) => setPolicyForm((p) => ({ ...p, policyId: e.target.value }))} /></div>
              </div>
              <div className="fg"><label className="fl">Category</label><select className="fi" value={policyForm.category} onChange={(e) => setPolicyForm((p) => ({ ...p, category: e.target.value }))}><option value="">- Select -</option><option>Recruitment</option><option>Operations</option><option>Compliance</option><option>Safety</option><option>Training</option><option>Agencies</option><option>General</option></select></div>
              <div className="form-row">
                <div className="fg"><label className="fl">Version</label><input type="text" className="fi" placeholder="e.g. v3.2" value={policyForm.version} onChange={(e) => setPolicyForm((p) => ({ ...p, version: e.target.value }))} /></div>
                <div className="fg"><label className="fl">Effective Date</label><input type="date" className="fi" value={policyForm.effectiveDate} onChange={(e) => setPolicyForm((p) => ({ ...p, effectiveDate: e.target.value }))} /></div>
              </div>
              <div className="fg"><label className="fl">Review Date</label><input type="date" className="fi" value={policyForm.reviewDate} onChange={(e) => setPolicyForm((p) => ({ ...p, reviewDate: e.target.value }))} /></div>
              <div className="fg"><label className="fl">Policy Content *</label><textarea className="fi" rows="3" placeholder="Policy content / summary..." value={policyForm.content} onChange={(e) => setPolicyForm((p) => ({ ...p, content: e.target.value }))} /></div>
              <div className="fg"><label className="fl">Upload Document</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
              <div className="fg"><label className="fl">Distribution</label><select className="fi" value={policyForm.distribution} onChange={(e) => setPolicyForm((p) => ({ ...p, distribution: e.target.value }))}><option value="">- Select -</option><option>All Junior Staff</option><option>Crewing Superintendents Only</option><option>All Staff + Vessels</option><option>All Staff + Connected Portals</option></select></div>
            </div><div className="mf"><button className="tbtn" onClick={() => { setOpenModal(''); setPolicyForm(EMPTY_POLICY_FORM); }}>Cancel</button><button className="tbtn pri" onClick={handlePolicySave} disabled={policySaving}><i className="fa-solid fa-save" /> {policySaving ? 'Saving…' : 'Save'}</button></div></div></div>
          )}

          {openModal === 'm-insurance-policy' && (
            <div className="modal-overlay open">
              <div className="modal">
                <div className="mh">
                  <h2><i className="fa-solid fa-shield-heart" /> Add New Insurance Policy</h2>
                  <button
                    type="button"
                    className="mx"
                    onClick={() => {
                      setOpenModal('');
                      setInsuranceForm(EMPTY_INSURANCE_FORM);
                    }}
                  >
                    <i className="fa-solid fa-xmark" />
                  </button>
                </div>
                <div className="mb">
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">POLICY NO *</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="e.g. POL-2026-088"
                        value={insuranceForm.policyNo}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, policyNo: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">PROVIDER *</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="e.g. Gard P&I Club"
                        value={insuranceForm.provider}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, provider: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">COVER TYPE</label>
                      <select
                        className="fi"
                        value={insuranceForm.coverType}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, coverType: e.target.value }))}
                      >
                        <option value="Crew P&I">Crew P&I</option>
                        <option value="Hull & Machinery (H&M)">Hull & Machinery (H&M)</option>
                        <option value="Medical & Personal Accident">Medical & Personal Accident</option>
                        <option value="War Risks">War Risks</option>
                        <option value="Freight Liability">Freight Liability</option>
                      </select>
                    </div>
                    <div className="fg">
                      <label className="fl">PREMIUM (USD)</label>
                      <input
                        type="number"
                        className="fi"
                        placeholder="e.g. 248000"
                        value={insuranceForm.premiumUSD}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, premiumUSD: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">VALID FROM</label>
                      <input
                        type="date"
                        className="fi"
                        value={insuranceForm.validFrom}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, validFrom: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">VALID TO</label>
                      <input
                        type="date"
                        className="fi"
                        value={insuranceForm.validTo}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, validTo: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">COVERAGE SUMMARY</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="e.g. $5M/crew member"
                        value={insuranceForm.coverage}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, coverage: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">VESSEL NAME (OPTIONAL)</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="e.g. MV Oceanic Pride"
                        value={insuranceForm.vesselName}
                        onChange={(e) => setInsuranceForm((p) => ({ ...p, vesselName: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
                <div className="mf">
                  <button
                    type="button"
                    className="tbtn"
                    onClick={() => {
                      setOpenModal('');
                      setInsuranceForm(EMPTY_INSURANCE_FORM);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="tbtn pri"
                    onClick={handleInsuranceSave}
                    disabled={insuranceSaving}
                  >
                    <i className="fa-solid fa-save" /> {insuranceSaving ? 'Saving…' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {openModal === 'm-notice' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-tower-broadcast" /> Issue Notice / Directive</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Subject</label><input type="text" className="fi" placeholder="Notice subject" /></div><div className="fg"><label className="fl">Type</label><select className="fi"><option value="">- Select -</option><option>Notice</option><option>Circular</option><option>Directive</option><option>Policy Update</option><option>Alert</option></select></div></div>
              <div className="fg"><label className="fl">Target</label><select className="fi"><option value="">- Select -</option><option>All Vessels</option><option>All Junior Staff</option><option>Specific Vessel</option><option>Manning Agencies</option><option>All</option></select></div>
              <div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">- Select -</option><option>Normal</option><option>Important</option><option>Urgent</option><option>Critical</option></select></div>
              <div className="fg"><label className="fl">Message</label><textarea className="fi" rows="3" placeholder="Write your notice..." /></div>
              <div className="fg"><label className="fl">Attachments</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-staffdetail' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-users-gear" /> Staff Activity Detail</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="fg"><label className="fl">Staff Member</label><input type="text" className="fi" placeholder="Auto-populated" /></div>
              <div className="fg"><label className="fl">Filter Period</label><select className="fi"><option value="">- Select -</option><option>Today</option><option>Last 7 Days</option><option>Last 30 Days</option><option>Custom</option></select></div>
              <div className="fg"><label className="fl">Reassign Task</label><select className="fi"><option value="">- Select -</option><option>No</option><option>Yes - Reassign to Another Staff Member</option></select></div>
              <div className="fg"><label className="fl">Reassign To</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee</option><option>Anna Kim</option><option>James Park</option><option>Mark Chen</option><option>Tom Wilson</option><option>Rita Lopez</option></select></div>
              <div className="fg"><label className="fl">CM Instructions</label><textarea className="fi" rows="3" placeholder="Instructions for staff member..." /></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-manningagency' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-building" /> Manning Agency Management</h2><button type="button" className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row">
                <div className="fg"><label className="fl">AGENCY NAME</label><input type="text" className="fi" placeholder="Manning agency name" value={manningForm.name} onChange={(e) => setManningForm((p) => ({ ...p, name: e.target.value }))} /></div>
                <div className="fg"><label className="fl">COUNTRY</label><input type="text" className="fi" placeholder="Country" value={manningForm.country} onChange={(e) => setManningForm((p) => ({ ...p, country: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className="fg"><label className="fl">LICENSE NUMBER</label><input type="text" className="fi" placeholder="POEA, DGS, etc." value={manningForm.licenseNumber} onChange={(e) => setManningForm((p) => ({ ...p, licenseNumber: e.target.value }))} /></div>
                <div className="fg"><label className="fl">LICENSE EXPIRY</label><input type="date" className="fi" value={manningForm.licenseExpiry} onChange={(e) => setManningForm((p) => ({ ...p, licenseExpiry: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className="fg"><label className="fl">CONTACT PERSON</label><input type="text" className="fi" placeholder="Primary contact" value={manningForm.contactPerson} onChange={(e) => setManningForm((p) => ({ ...p, contactPerson: e.target.value }))} /></div>
                <div className="fg"><label className="fl">PHONE</label><input type="text" className="fi" placeholder="Phone number" value={manningForm.phone} onChange={(e) => setManningForm((p) => ({ ...p, phone: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className="fg"><label className="fl">EMAIL</label><input type="email" className="fi" placeholder="Email address" value={manningForm.email} onChange={(e) => setManningForm((p) => ({ ...p, email: e.target.value }))} /></div>
                <div className="fg"><label className="fl">WEBSITE</label><input type="text" className="fi" placeholder="Website URL" value={manningForm.website} onChange={(e) => setManningForm((p) => ({ ...p, website: e.target.value }))} /></div>
              </div>
              <div className="fg">
                <label className="fl">SERVICES PROVIDED</label>
                <select className="fi" value={manningForm.services} onChange={(e) => setManningForm((p) => ({ ...p, services: e.target.value }))}>
                  <option value="">— Select —</option>
                  <option>Officers Only</option>
                  <option>Ratings Only</option>
                  <option>All Ranks</option>
                  <option>Specialized (DP, LNG, etc.)</option>
                </select>
              </div>
              <div className="form-row">
                <div className="fg"><label className="fl">FEE STRUCTURE</label><input type="text" className="fi" placeholder="e.g. $500 per crew" value={manningForm.feeStructure} onChange={(e) => setManningForm((p) => ({ ...p, feeStructure: e.target.value }))} /></div>
                <div className="fg"><label className="fl">CONTRACT VALUE</label><input type="text" className="fi" placeholder="Annual contract value" value={manningForm.contractValue} onChange={(e) => setManningForm((p) => ({ ...p, contractValue: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className="fg"><label className="fl">CONTRACT START</label><input type="date" className="fi" value={manningForm.contractStart} onChange={(e) => setManningForm((p) => ({ ...p, contractStart: e.target.value }))} /></div>
                <div className="fg"><label className="fl">CONTRACT END</label><input type="date" className="fi" value={manningForm.contractEnd} onChange={(e) => setManningForm((p) => ({ ...p, contractEnd: e.target.value }))} /></div>
              </div>
              <div className="fg">
                <label className="fl">EXCLUSIVITY</label>
                <select className="fi" value={manningForm.exclusivity} onChange={(e) => setManningForm((p) => ({ ...p, exclusivity: e.target.value }))}>
                  <option value="">— Select —</option>
                  <option>Non-Exclusive</option>
                  <option>Exclusive — All Ranks</option>
                  <option>Exclusive — Specific Ranks</option>
                  <option>Exclusive — Specific Region</option>
                </select>
              </div>
              <div className="fg">
                <label className="fl">PORTAL ACCESS LEVEL</label>
                <select className="fi" value={manningForm.portalAccess} onChange={(e) => setManningForm((p) => ({ ...p, portalAccess: e.target.value }))}>
                  <option value="">— Select —</option>
                  <option>No Access</option>
                  <option>View Only</option>
                  <option>Submit Candidates</option>
                  <option>Full Access</option>
                </select>
              </div>
              <div className="fg"><label className="fl">UPLOAD CONTRACT</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
              <div className="fg"><label className="fl">KPI TARGETS</label><textarea className="fi" rows="3" placeholder="Response time, document accuracy, crew quality..." value={manningForm.kpiTargets} onChange={(e) => setManningForm((p) => ({ ...p, kpiTargets: e.target.value }))} /></div>
              <div className="fg"><label className="fl">CM NOTES</label><textarea className="fi" rows="3" placeholder="Crewing Manager notes..." value={manningForm.notes} onChange={(e) => setManningForm((p) => ({ ...p, notes: e.target.value }))} /></div>
            </div><div className="mf"><button type="button" className="tbtn" onClick={() => setOpenModal('')} disabled={agentSaving}>Cancel</button><button type="button" className="tbtn pri" onClick={handleManningAgencySave} disabled={agentSaving}><i className="fa-solid fa-save" /> {agentSaving ? 'Saving…' : 'Save'}</button></div></div></div>
          )}

          {openModal === 'm-agentaccess' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-key" /> Manage Agency Portal Access</h2><button type="button" className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="fg">
                <label className="fl">MANNING AGENCY</label>
                <select className="fi">
                  <option value="">— Select —</option>
                  <option>ABC Manning Corp</option>
                  <option>XYZ Crew Services</option>
                  <option>Global Maritime HR</option>
                  <option>Pacific Crew</option>
                  <option>All Agencies</option>
                </select>
              </div>
              <div className="fg">
                <label className="fl">ACCESS LEVEL</label>
                <select className="fi">
                  <option value="">— Select —</option>
                  <option>No Access</option>
                  <option>View Open Positions Only</option>
                  <option>Submit Candidates</option>
                  <option>View + Submit</option>
                  <option>Full Access (with reports)</option>
                </select>
              </div>
              <div className="fg">
                <label className="fl">MODULES ACCESSIBLE</label>
                <select className="fi">
                  <option value="">— Select —</option>
                  <option>Recruitment Only</option>
                  <option>Recruitment + Documents</option>
                  <option>Recruitment + Training</option>
                  <option>Custom</option>
                </select>
              </div>
              <div className="fg"><label className="fl">ACCESS EXPIRY</label><input type="date" className="fi" /></div>
              <div className="fg"><label className="fl">NOTES</label><textarea className="fi" rows="3" placeholder="Access management notes..." /></div>
            </div><div className="mf"><button type="button" className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button type="button" className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-portagent' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-anchor" /> Port Agent</h2><button type="button" className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Agent / Company</label><input type="text" className="fi" placeholder="Legal name" value={portForm.name} onChange={(e) => setPortForm((p) => ({ ...p, name: e.target.value }))} /></div><div className="fg"><label className="fl">Port</label><input type="text" className="fi" placeholder="Port name" value={portForm.port} onChange={(e) => setPortForm((p) => ({ ...p, port: e.target.value }))} /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Country</label><input type="text" className="fi" value={portForm.country} onChange={(e) => setPortForm((p) => ({ ...p, country: e.target.value }))} /></div><div className="fg"><label className="fl">Standard Fee (per CC)</label><input type="text" className="fi" placeholder="e.g. $850" value={portForm.fee} onChange={(e) => setPortForm((p) => ({ ...p, fee: e.target.value }))} /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Phone</label><input type="text" className="fi" value={portForm.phone} onChange={(e) => setPortForm((p) => ({ ...p, phone: e.target.value }))} /></div><div className="fg"><label className="fl">Email</label><input type="email" className="fi" value={portForm.email} onChange={(e) => setPortForm((p) => ({ ...p, email: e.target.value }))} /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Contract Ref</label><input type="text" className="fi" placeholder="PA-YYYY-NNN" value={portForm.contractRef} onChange={(e) => setPortForm((p) => ({ ...p, contractRef: e.target.value }))} /></div><div className="fg"><label className="fl">Contract End</label><input type="date" className="fi" value={portForm.contractEnd} onChange={(e) => setPortForm((p) => ({ ...p, contractEnd: e.target.value }))} /></div></div>
              <div className="fg"><label className="fl">Services / Terms</label><textarea className="fi" rows="2" placeholder="Immigration, transport, hotel, etc." value={portForm.services} onChange={(e) => setPortForm((p) => ({ ...p, services: e.target.value }))} /></div>
            </div><div className="mf"><button type="button" className="tbtn" onClick={() => setOpenModal('')} disabled={agentSaving}>Cancel</button><button type="button" className="tbtn pri" onClick={handlePortAgentSave} disabled={agentSaving}><i className="fa-solid fa-save" /> {agentSaving ? 'Saving…' : 'Save'}</button></div></div></div>
          )}

          {openModal === 'm-flagaudit' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-calendar-days" /> Schedule DPA Audit</h2><button type="button" className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Flag State</label><select className="fi"><option value="">- Select -</option><option>Panama</option><option>Liberia</option><option>Marshall Islands</option><option>Singapore</option></select></div><div className="fg"><label className="fl">Audit Type</label><select className="fi"><option value="">- Select -</option><option>Annual</option><option>Renewal</option><option>Follow-up</option><option>Extraordinary</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Proposed Date</label><input type="date" className="fi" /></div><div className="fg"><label className="fl">Vessels in Scope</label><input type="text" className="fi" placeholder="e.g. All Panama-flag or list" /></div></div>
              <div className="fg"><label className="fl">Auditor / DPA Contact</label><input type="text" className="fi" placeholder="DPA office or assigned auditor" /></div>
              <div className="fg"><label className="fl">Internal Coordinator</label><select className="fi"><option value="">- Select -</option><option>Sarah Lee</option><option>Anna Kim</option><option>Rita Lopez</option></select></div>
              <div className="fg"><label className="fl">Notes</label><textarea className="fi" rows="2" placeholder="Documentation requirements, vessel prep..." /></div>
            </div><div className="mf"><button type="button" className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button type="button" className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-cmreview' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-flag" /> Flag for Crewing Manager Review</h2><button type="button" className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Crew / Pool Ref</label><input type="text" className="fi" placeholder="Name or candidate ID" /></div><div className="fg"><label className="fl">Vessel (if any)</label><select className="fi"><option value="">- Select -</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div></div>
              <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">- Select -</option><option>Documentation</option><option>Performance</option><option>Compliance</option><option>Medical</option><option>Disciplinary</option><option>Other</option></select></div>
              <div className="fg"><label className="fl">Priority</label><select className="fi"><option value="">- Select -</option><option>Normal</option><option>High</option><option>Urgent</option></select></div>
              <div className="fg"><label className="fl">Reason</label><textarea className="fi" rows="3" placeholder="Why this crew or record needs CM attention..." /></div>
              <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>CM only</option><option>CM + submitting officer</option><option>CM + HR</option></select></div>
            </div><div className="mf"><button type="button" className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button type="button" className="tbtn pri"><i className="fa-solid fa-save" /> Submit</button></div></div></div>
          )}
          <LiveUsersHierarchySync
            active={activeScreen === 's-dash'}
            screenRootId="cm-dash-hierarchy"
            preset="hierarchy"
            actorRoleKey="crewing_manager"
            canWrite={false}
          />
          <LiveUsersHierarchySync
            active={activeScreen === 's-staff'}
            screenRootId="sc-staff"
            preset="staff"
            actorRoleKey="crewing_manager"
            canWrite={false}
          />
        </CmPagerContext.Provider>
      </div>
    </div>
  );
}

export default function CrewingManagerPortalDashboard() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={CrewingManagerPortalDashboardShell} />;
}
