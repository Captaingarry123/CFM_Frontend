import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import './CrewingManagerPortalDashboard.css';
import { CollapsibleNotice } from './DPAPortalModals';
import { renderAiScreen } from './CrewingManagerAIScreens';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import PortalCrewProfileDetail from '../components/portal/PortalCrewProfileDetail';
import PortalCrewProfileDirectory from '../components/portal/PortalCrewProfileDirectory';
import { CM_CREW_DIRECTORY_ROWS, PORTAL_CREW_DIRECTORY_STATS, getPortalCrewProfile } from '../components/portal/portalCrewProfiles';
import { setClientVessels, populateVesselSelects, ensureClientVessels, getClientVessels } from '../constants/clientFleet';
import {
  createFromForm,
  decideApproval,
  fetchApprovalInbox,
  fetchCrewChangesForTab,
  fetchCrewChangeHistory,
  fetchAllCrewChanges,
  formatDateShort,
  formatStatusLabel,
  rankDisplay,
  signerDisplay,
  statusBadgeClass,
  vesselNameOf,
} from '../services/crewChangeWiring';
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
} from '../services/assignmentsWiring';
import { createAgent, listAgents } from '../services/agentsApi';
import CrewChangeActionModal from '../components/CrewChangeActionModal';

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
import { CmFleetVesselsDatabaseScreen, CM_TOPBAR_VESSELS } from './CmFleetVesselsDatabaseScreen';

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
  { label: 'AI Features', items: [{ id: 's-ai-match', icon: 'brain', text: 'AI Crew Match' }, { id: 's-ai-schedule', icon: 'calendar-check', text: 'AI Crew Scheduler' }, { id: 's-ai-chat', icon: 'comments', text: 'AI Chat' }, { id: 's-ai-compliance', icon: 'shield-halved', text: 'AI Compliance' }] },
  { label: 'System', items: [{ id: 's-escalation', icon: 'arrows-up-down', text: 'Inter-Portal Escalations', badge: '5' }, { id: 's-audit', icon: 'list-check', text: 'Audit Trail & Logs' }, { id: 's-settings', icon: 'sliders', text: 'Settings & Config' }] },
];

const titles = {
  's-dash': 'Dashboard',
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

const THEME_STORAGE_KEY = 'cm-portal-theme';
const CM_SESSION_STORAGE_KEY = 'cm-portal-navigation';

const DEFAULT_ACTIVE_TABS = {
  appr: 'all',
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

const CrewingManagerPortalDashboard = () => {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState(resolveInitialActiveScreen);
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
  const [detailCcId, setDetailCcId] = useState('');
  const [approvalInbox, setApprovalInbox] = useState([]);
  const [crewChangeRows, setCrewChangeRows] = useState([]);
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

  const cmPagerResetKey = useMemo(
    () => `${activeScreen}|${openModal}|${JSON.stringify(activeTabs)}`,
    [activeScreen, openModal, activeTabs]
  );

  const fetchVesselStats = useCallback(async () => {
    try {
      setVesselStatsLoading(true);
      const res = await api.get('/client/crewing/fleet-vessels-stats');
      const list = res.data?.vessels || [];
      setVesselStats(list);
      setClientVessels(list);
    } catch {
      toast.error('Failed to load fleet vessels stats.');
      setClientVessels([]);
    } finally {
      setVesselStatsLoading(false);
    }
  }, []);

  const refreshApprovals = useCallback(async () => {
    try {
      const items = await fetchApprovalInbox();
      setApprovalInbox(items);
    } catch (err) {
      console.error('[CM] approval inbox failed', err);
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

  const openApproveModal = (approvalId) => {
    setSelectedApprovalId(approvalId || '');
    setOpenModal('m-approve');
  };

  const handleApprovalSave = async () => {
    const root = approveModalRef.current;
    if (!root || !selectedApprovalId) {
      toast.error('Select an approval item first.');
      return;
    }
    const decision = root.querySelector('.fg:nth-of-type(2) select, select.fi')?.value || '';
    const remarks =
      [...root.querySelectorAll('.fg')].find((fg) =>
        /remarks|conditions/i.test(fg.querySelector('.fl, label')?.textContent || '')
      )?.querySelector('textarea')?.value || '';
    const d = String(decision).toLowerCase();
    const action = d.includes('reject') ? 'rejected' : d.includes('approve') ? 'approved' : '';
    if (!action) {
      toast.error('Select Approve or Reject.');
      return;
    }
    try {
      await decideApproval(selectedApprovalId, action, remarks);
      setOpenModal('');
      setSelectedApprovalId('');
      await refreshApprovals();
      await refreshCrewChanges();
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
  }, [fetchVesselStats]);

  useEffect(() => {
    if (activeScreen === 's-dash' || activeScreen === 's-fleet-vessels') {
      fetchVesselStats();
    }
  }, [activeScreen, fetchVesselStats]);

  useEffect(() => {
    if (activeScreen === 's-approvals') refreshApprovals();
    if (activeScreen === 's-crewchange') refreshCrewChanges();
    if (activeScreen === 's-contract' || activeScreen === 's-rotation') refreshContracts();
    if (activeScreen === 's-certdoc' || activeScreen === 's-certexpiry') refreshCertificates();
    if (activeScreen === 's-manningagent' || activeScreen === 's-portagent') refreshAgents();
  }, [activeScreen, activeTabs.appr, activeTabs.crewchange, activeTabs.certdoc, activeTabs.certexpiry, activeTabs.rotation, refreshApprovals, refreshCrewChanges, refreshContracts, refreshCertificates, refreshAgents]);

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
  }, [activeScreen, activeTabs, openModal, colorMode]);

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
    setSelectedCrewRow(row || CM_CREW_DIRECTORY_ROWS.find((item) => item.id === crewId) || null);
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
              {menu.map((section) => (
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
                      {item.badge ? <span className={`nb ${item.badgeClass || ''}`}>{item.badge}</span> : null}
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
                <div className="cm-topbar-search">
                  <i className="fa-solid fa-search" aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search fleet, crew, approvals..."
                    aria-label="Search fleet, crew, approvals"
                  />
                </div>
                <button
                  type="button"
                  className={`tbtn fleet-vessels-btn ${activeScreen === 's-fleet-vessels' ? 'active' : ''}`}
                  onClick={() => setActiveScreen('s-fleet-vessels')}
                  title="Fleet Vessels Database"
                >
                  <i className="fa-solid fa-ship" />
                  Vessels
                  <span className="fleet-vessels-count">
                    {vesselStats.length || CM_TOPBAR_VESSELS.filter((v) => v.isLive).length}
                  </span>
                </button>
                <button type="button" className="tbtn" onClick={() => setOpenModal('notifications')} title="Notifications" aria-label="Notifications">
                  <i className="fa-solid fa-bell" /> <span className="nb">{CM_NOTIFICATIONS_LIST.length}</span>
                </button>
                <button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Assistant</button>
                <button className="tbtn" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-clipboard-check" /> Approvals <span className="nb">14</span></button>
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
                  <>
                    <div className="sh">
                      <div>
                        <h2>My Profile</h2>
                        <div className="sub">Manage your account details and profile settings</div>
                      </div>
                    </div>
                    <div className="card profile-card">
                      <div
                        className="profile-banner"
                        style={{
                          backgroundImage: localBannerUrl ? `url(${localBannerUrl})` : 'none',
                          backgroundColor: 'var(--navy2)',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      >
                        <div className="banner-actions">
                          <button type="button" className="banner-edit-btn" onClick={() => setIsBannerPickerOpen((o) => !o)}>
                            <i className="fa-solid fa-pen" /> Select Background
                          </button>
                          <button type="button" className="banner-edit-btn cm-upload-btn" onClick={() => bannerInputRef.current?.click()}>
                            <i className="fa-solid fa-camera" /> Upload
                          </button>
                          <input type="file" ref={bannerInputRef} hidden accept="image/*" onChange={handleCmBannerUpload} />
                        </div>

                        {isBannerPickerOpen && (
                          <div className="banner-picker-popover">
                            <div className="picker-header">
                              <span>Maritime Themes</span>
                              <button type="button" onClick={() => setIsBannerPickerOpen(false)}>
                                <i className="fa-solid fa-times" />
                              </button>
                            </div>
                            <div className="picker-grid">
                              {CM_PROFILE_PREDEFINED_BANNERS.map((b) => (
                                <div key={b.id} className="picker-item" onClick={() => selectCmPredefinedBanner(b.url)}>
                                  <img src={b.url.includes('unsplash.com') ? `${b.url}&w=400` : b.url} alt={b.name} />
                                  <div className="picker-item-label">{b.name}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="profile-hero">
                        <div className="profile-avatar-container" onClick={() => avatarInputRef.current?.click()} role="presentation">
                          <div className="profile-avatar-button">
                            {profileImageUrl ? (
                              <img src={profileImageUrl} alt={displayName} className="profile-img-preview" />
                            ) : (
                              <span className="profile-avatar-fallback">{displayInitials}</span>
                            )}
                            <div className="avatar-overlay">
                              <i className="fa-solid fa-camera" />
                            </div>
                          </div>
                          <input type="file" ref={avatarInputRef} hidden accept="image/*" onChange={handleCmAvatarUpload} />
                        </div>

                        <div className="profile-summary">
                          <div className="profile-summary-head">
                            <div>
                              <h3>{displayName}</h3>
                              <div className="profile-role-tag">{user?.staffDesignation || user?.designation || displayRole}</div>
                            </div>
                            <span className={`profile-status-chip ${user?.isActive !== false ? 'active' : 'inactive'}`}>
                              <i className="fa-solid fa-circle-check" /> {profileStatusLabel}
                            </span>
                          </div>
                          <div className="profile-action-row">
                            <button type="button" className="tbtn purple" onClick={() => avatarInputRef.current?.click()}>
                              <i className="fa-solid fa-camera" /> Change Photo
                            </button>
                            <button type="button" className="tbtn" onClick={() => setActiveScreen('s-settings')}>
                              <i className="fa-solid fa-gear" /> Settings
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="profile-stats-row">
                        <div className="profile-stat-tile">
                          <div className="st-val">{assignedVesselCount}</div>
                          <div className="st-lbl">
                            <i className="fa-solid fa-ship" /> Assigned Vessels
                          </div>
                        </div>
                        <div className="profile-stat-tile">
                          <div className="st-val">14</div>
                          <div className="st-lbl">
                            <i className="fa-solid fa-clipboard-check" /> Pending Approvals
                          </div>
                        </div>
                        <div className="profile-stat-tile">
                          <div className="st-val">247</div>
                          <div className="st-lbl">
                            <i className="fa-solid fa-users" /> Crew Pool (view)
                          </div>
                        </div>
                        <div className="profile-stat-tile">
                          <div className="st-val">5</div>
                          <div className="st-lbl">
                            <i className="fa-solid fa-triangle-exclamation" /> Active Escalations
                          </div>
                        </div>
                      </div>

                      <div className="profile-grid">
                        <div className="profile-info-card">
                          <i className="fa-solid fa-user" />
                          <div>
                            <span>Full Name</span>
                            <strong>{displayName}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-at" />
                          <div>
                            <span>Username / Staff ID</span>
                            <strong>{profileUsername}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-envelope" />
                          <div>
                            <span>Email</span>
                            <strong>{profileEmail}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-phone" />
                          <div>
                            <span>Phone</span>
                            <strong>{profilePhone}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-building" />
                          <div>
                            <span>Company / Department</span>
                            <strong>{profileCompany}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-crown" />
                          <div>
                            <span>Designation</span>
                            <strong>{user?.staffDesignation || user?.designation || displayRole}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-calendar" />
                          <div>
                            <span>Member Since</span>
                            <strong>{profileMemberSinceDisplay}</strong>
                          </div>
                        </div>
                        <div className="profile-info-card">
                          <i className="fa-solid fa-clock-rotate-left" />
                          <div>
                            <span>Last Login</span>
                            <strong>{profileLastLoginDisplay}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeScreen === 's-dash' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-crown" /> <strong>Crewing Manager — Strategic Lead.</strong> Manage department budgets, crew matrices, manning agency relationships, and approve/escalate operational decisions. Monitor all junior staff activities.</CollapsibleNotice>

                    <div className="row" style={{ marginTop: 14 }}>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-users" /></div><div className="sl">Total Crew Pool</div><div className="sv">2,847</div><div className="ss">+42 this month</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-ship" /></div><div className="sl">Active Vessels</div><div className="sv">48</div><div className="ss">Manning: 96.2%</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Pending Approvals</div><div className="sv">14</div><div className="ss">3 urgent</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-money-bill-wave" /></div><div className="sl">Monthly Budget</div><div className="sv">$1.8M</div><div className="ss">87% utilized</div></div></div>
                    </div>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-right-left" /></div><div className="sl">Pending Crew Changes</div><div className="sv">34</div><div className="ss">12 need approval</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#0fc4b5,#00897b)', color: '#fff' }}><i className="fa-solid fa-building" /></div><div className="sl">Manning Agencies</div><div className="sv">12</div><div className="ss">3 contracts expiring</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#8e44ad,#6c3483)', color: '#fff' }}><i className="fa-solid fa-certificate" /></div><div className="sl">Certs Expiring (90d)</div><div className="sv">67</div><div className="ss">28 critical</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,var(--brand),var(--brand-dark))', color: '#fff' }}><i className="fa-solid fa-users-gear" /></div><div className="sl">Junior Staff Online</div><div className="sv">8/12</div><div className="ss">Active now</div></div></div>
                    </div>

                    <div className="row">
                      <div className="c2">
                        <div className="card">
                          <div className="ch"><h3>Approval Queue (Top Priority)</h3><div className="ca"><button className="tbtn pri" onClick={() => setActiveScreen('s-approvals')}><i className="fa-solid fa-arrow-right" /> View All (14)</button></div></div>
                          <div className="approval-queue-item"><div className="aq-icon" style={{ background: 'rgba(232,69,69,.15)', color: '#e84545' }}><i className="fa-solid fa-right-left" /></div><div className="aq-content"><div className="aq-title">Emergency Crew Change — MV Horizon Trader (Master repatriation)</div><div className="aq-sub">Submitted by Crewing Supt. Sarah Lee · 30 min ago</div></div><div className="aq-actions"><button className="tbtn green"><i className="fa-solid fa-check" /></button><button className="tbtn danger"><i className="fa-solid fa-xmark" /></button></div></div>
                          <div className="approval-queue-item"><div className="aq-icon" style={{ background: 'rgba(244,185,66,.15)', color: '#f4b942' }}><i className="fa-solid fa-money-bill-wave" /></div><div className="aq-content"><div className="aq-title">Training Budget Override — ECDIS courses for 8 officers ($24K)</div><div className="aq-sub">Submitted by Crewing Officer Anna Kim · 2 hours ago</div></div><div className="aq-actions"><button className="tbtn green"><i className="fa-solid fa-check" /></button><button className="tbtn danger"><i className="fa-solid fa-xmark" /></button></div></div>
                          <div className="approval-queue-item"><div className="aq-icon" style={{ background: 'rgba(48,63,159,.15)', color: 'var(--brand-light)' }}><i className="fa-solid fa-file-signature" /></div><div className="aq-content"><div className="aq-title">Contract Extension — 3 officers on MV Nordic Wave (+2 months each)</div><div className="aq-sub">Submitted by Crewing Supt. Sarah Lee · 5 hours ago</div></div><div className="aq-actions"><button className="tbtn green"><i className="fa-solid fa-check" /></button><button className="tbtn danger"><i className="fa-solid fa-xmark" /></button></div></div>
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
                      <div className="card"><div className="ch"><h3>Hierarchy & Portal Connections</h3><div className="ca" /></div>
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
                      <button className={`tb ${activeTabs.appr === 'contracts' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'contracts' }))}>Contracts</button>
                      <button className={`tb ${activeTabs.appr === 'training' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'training' }))}>Training</button>
                      <button className={`tb ${activeTabs.appr === 'esc' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'esc' }))}>Escalations</button>
                      <button className={`tb ${activeTabs.appr === 'resolved' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, appr: 'resolved' }))}>Resolved</button>
                    </div>
                    {activeTabs.appr === 'all' && (
                      <>
                        <div className="row">
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Urgent</div><div className="sv">3</div><div className="ss">Immediate action</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">Pending</div><div className="sv">14</div><div className="ss">Awaiting review</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Approved (MTD)</div><div className="sv">42</div><div className="ss">This month</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-xmark-circle" /></div><div className="sl">Rejected (MTD)</div><div className="sv">3</div><div className="ss">With reasons</div></div></div>
                        </div>
                        <div className="card"><div className="ch"><h3>Pending Approvals</h3><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter" /> Filter</button></div></div>
                          <div className="tw"><CmTableWrap><table><thead><tr><th>#</th><th>Type</th><th>Subject</th><th>Submitted By</th><th>Vessel</th><th>Date</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                            {approvalInbox.length === 0 ? (
                              <tr><td colSpan={9} style={{ textAlign: 'center', padding: 16 }}>No pending approvals in your inbox.</td></tr>
                            ) : (
                              approvalInbox.map((item) => (
                                <tr key={item._id}>
                                  <td>{item.referenceCode || item._id}</td>
                                  <td><span className="b b-teal">Crew Change</span></td>
                                  <td>{item.title || item.description || 'Crew Change'}</td>
                                  <td>{item.requestedByName || '—'}</td>
                                  <td>{item.vessel?.name || '—'}</td>
                                  <td>{formatDateShort(item.createdAt)}</td>
                                  <td><span className="b b-gold">Normal</span></td>
                                  <td><span className="b b-gold">Pending</span></td>
                                  <td>
                                    <button className="tbtn green" type="button" onClick={() => openApproveModal(item._id)}><i className="fa-solid fa-check" /> Approve</button>
                                    {' '}
                                    <button className="tbtn danger" type="button" onClick={async () => { await decideApproval(item._id, 'rejected'); refreshApprovals(); }}><i className="fa-solid fa-xmark" /></button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody></table></CmTableWrap></div>
                        </div>
                      </>
                    )}
                    {activeTabs.appr === 'crew' && (
                      <div className="card"><h3>Crew Change Approvals</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>CC ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Vessel</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Subject</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Submitted</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Date</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        {approvalInbox.length === 0 ? (
                          <tr><td colSpan={7} style={{ padding: 12 }}>No crew change approvals pending.</td></tr>
                        ) : (
                          approvalInbox.map((item) => (
                            <tr key={item._id}>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>{item.referenceCode || item._id}</td>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>{item.vessel?.name || '—'}</td>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>{item.title || 'Crew Change'}</td>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>{item.requestedByName || '—'}</td>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>{formatDateShort(item.createdAt)}</td>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td>
                              <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn" onClick={() => openApproveModal(item._id)}><i className="fa-solid fa-eye" /> Review</button></td>
                            </tr>
                          ))
                        )}
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'budget' && (
                      <div className="card"><h3>Budget & Finance Approvals</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Req ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Category</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Amount</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Requestor</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Justification</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Date</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>BUD-041</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Training Q3</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$24,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Anna Kim</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ECDIS upgrade 8 officers</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>02-May-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>BUD-042</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Travel Overspend</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$8,200</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Sarah Lee</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Emergency repatriation Master</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>30-Apr-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-red">Urgent</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'contracts' && (
                      <div className="card"><h3>Contract Approvals</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Contract</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Crew</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Rank</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Vessel</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Duration</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Wage</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Submitted</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Type</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>CON-0901</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Kim Sung-Ho</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3/E</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>MV Dragon Bulk</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>6m</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$5,800/m</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Sarah Lee</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>New Hire</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>CON-0902</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Michael Brown</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Master</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>MV Pacific Star</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>9m</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$13,000/m</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Anna Kim</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Extension</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'training' && (
                      <div className="card"><h3>Training Approvals</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Req ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Course</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Crew Count</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Provider</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Cost</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Requested By</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Start</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>TRN-081</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ECDIS Generic</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>8</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>MSTC Manila</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$24,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Anna Kim</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>15-Jun-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>TRN-082</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>BRM/BTM Refresher</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>12</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Warsash Maritime</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$18,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Sarah Lee</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>01-Jul-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'esc' && (
                      <div className="card"><h3>Escalation Approvals</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>ESC ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>From</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Subject</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Priority</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Days Open</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>SLA</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-DPA→CM-0033</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>DPA</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ISM audit crew doc gaps</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Critical</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-red">Breach Risk</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-red">Urgent</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-gavel" /> Decide</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-SUPT→CM-0018</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Superintendent</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Manning shortage MV Horizon</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>High</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-orange">Warning</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.appr === 'resolved' && (
                      <div className="card"><h3>Resolved Items</h3><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Filtered view of resolved items.</p></div>
                    )}
                  </>
                )}

                {activeScreen === 's-staff' && (
                  <>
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
                            <tbody>
                              <tr>
                                <td>
                                  <div className="cm-staff-cell">
                                    <div className="staff-ava cm-staff-ava" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}>SL</div>
                                    <strong>Sarah Lee</strong>
                                  </div>
                                </td>
                                <td>Crewing Superintendent</td>
                                <td><span className="b b-green">Online</span></td>
                                <td>8</td>
                                <td>3</td>
                                <td><span style={{ color: 'var(--text2)', fontSize: 12 }}>Active — deck fleet</span></td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div className="cm-staff-cell">
                                    <div className="staff-ava cm-staff-ava" style={{ background: 'linear-gradient(135deg,#0fc4b5,#00897b)', color: '#fff' }}>AK</div>
                                    <strong>Anna Kim</strong>
                                  </div>
                                </td>
                                <td>Crewing Officer</td>
                                <td><span className="b b-green">Online</span></td>
                                <td>12</td>
                                <td>2</td>
                                <td><span style={{ color: 'var(--text2)', fontSize: 12 }}>CC queue clearing</span></td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div className="cm-staff-cell">
                                    <div className="staff-ava cm-staff-ava" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}>MC</div>
                                    <strong>Mark Chen</strong>
                                  </div>
                                </td>
                                <td>Crewing Coordinator</td>
                                <td><span className="b b-green">Online</span></td>
                                <td>6</td>
                                <td>4</td>
                                <td><span style={{ color: 'var(--text2)', fontSize: 12 }}>Travel &amp; joinings</span></td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div className="cm-staff-cell">
                                    <div className="staff-ava cm-staff-ava" style={{ background: 'linear-gradient(135deg,#8e44ad,#6c3483)', color: '#fff' }}>JP</div>
                                    <strong>James Park</strong>
                                  </div>
                                </td>
                                <td>Sr Crewing Officer</td>
                                <td><span className="b b-gold">Away</span></td>
                                <td>5</td>
                                <td>1</td>
                                <td><span style={{ color: 'var(--text2)', fontSize: 12 }}>OOO — returns Mon</span></td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div className="cm-staff-cell">
                                    <div className="staff-ava cm-staff-ava" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}>RL</div>
                                    <strong>Rita Lopez</strong>
                                  </div>
                                </td>
                                <td>Document Controller</td>
                                <td><span className="b b-green">Online</span></td>
                                <td>14</td>
                                <td>6</td>
                                <td><span style={{ color: 'var(--text2)', fontSize: 12 }}>Cert uploads peak</span></td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <div className="cm-staff-cell">
                                    <div className="staff-ava cm-staff-ava" style={{ background: 'rgba(152,175,199,.25)', color: 'var(--text2)' }}>TW</div>
                                    <strong>Tom Wilson</strong>
                                  </div>
                                </td>
                                <td>Crewing Officer</td>
                                <td><span className="b b-gray">Offline</span></td>
                                <td>—</td>
                                <td>—</td>
                                <td><span style={{ color: 'var(--text2)', fontSize: 12 }}>Last seen: Yesterday 17:30</span></td>
                                <td>
                                  <button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-eye" /> View Activity</button>
                                </td>
                              </tr>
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
                      <div className="card"><h3>Activity Log</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Target</th><th>Vessel</th><th>Details</th><th>Action</th><th>Status</th></tr></thead><tbody>
                        <tr><td>08-May 09:42</td><td>Anna Kim</td><td>Sr Crewing Officer</td><td>CC-0034</td><td>MV Pacific Star</td><td>Master crew change</td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approved</button></td><td><span className="b b-green">Done</span></td></tr>
                        <tr><td>08-May 09:15</td><td>Rita Lopez</td><td>Doc Controller</td><td>STCW CoC</td><td>MV Dragon Bulk</td><td>3/E cert renewal</td><td><button type="button" className="tbtn purple" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-upload" /> Uploaded</button></td><td><span className="b b-green">Done</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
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
                  </>
                )}

                {activeScreen === 's-gantt' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Fleet Gantt planner — vessel-wise crew rotation overview. Monitor all rotations, identify gaps, and intervene when plans need adjustment. Crewing Officers manage day-to-day scheduling.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.gantt === 'vessel' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'vessel' }))}>Vessel-Wise View</button>
                      <button className={`tb ${activeTabs.gantt === 'officer' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'officer' }))}>Crewing Officer View</button>
                      <button className={`tb ${activeTabs.gantt === 'timeline' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'timeline' }))}>Rotation Timeline</button>
                      <button className={`tb ${activeTabs.gantt === 'gap' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'gap' }))}>Gap Analysis</button>
                      <button className={`tb ${activeTabs.gantt === 'intervention' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, gantt: 'intervention' }))}>Intervention Log</button>
                    </div>
                    {activeTabs.gantt === 'vessel' && (
                      <div className="card"><div className="ch"><h3>Fleet Rotation Gantt — Vessel Wise</h3><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter" /> Filter Vessel</button><button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Optimize</button><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div style={{ overflowX: 'auto' }}>
                          <div style={{ minWidth: 900 }}>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                              <div style={{ width: 180, fontSize: 11, fontWeight: 700, color: 'var(--text2)' }}>VESSEL / RANK</div>
                              <div style={{ flex: 1, display: 'flex' }}><div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>MAY</div><div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>JUN</div><div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>JUL</div><div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>AUG</div><div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>SEP</div><div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>OCT</div></div>
                            </div>
                            <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Pacific Star</div>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — J. Smith</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '33%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>J. Smith (→Jul)</div></div></div>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — M. Brown</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '50%', marginLeft: '33%', background: 'linear-gradient(90deg,#1a8fe3,#1565c0)' }}>M. Brown (Jul→Oct)</div></div></div>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/O — P. Jensen</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '55%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>P. Jensen (→Aug)</div></div></div>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — I. Petrov</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '25%', background: 'linear-gradient(90deg,#f39c12,#e67e22)' }}>I. Petrov (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: 8 }} /></div></div></div>
                            <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Dragon Bulk</div>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — K. Andersen</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '66%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>K. Andersen (→Sep)</div></div></div>
                            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — VACANT</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}><i className="fa-solid fa-exclamation-circle" /> GAP — No reliever assigned</div></div></div>
                            <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Horizon Trader</div>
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
                    )}
                    {activeTabs.gantt === 'officer' && (
                      <div className="card"><h3>Crewing Officer View</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Crewing Officer</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Vessels</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>CCs (30d)</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Pending</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Overdue</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Workload</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Anna Kim</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Pacific Star, Dragon Bulk, Nordic Wave</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>1</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-orange">High</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Managing</td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.gantt === 'timeline' && (
                      <div className="card"><h3>Rotation Timeline</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Vessel</th><th>Rank</th><th>Current</th><th>Sign-On</th><th>Contract End</th><th>Reliever</th><th>Status</th><th>Days</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Master</td><td>John Smith</td><td>01-Jan-26</td><td>01-Jul-26</td><td>Michael Brown</td><td><span className="b b-green">Available</span></td><td>54</td></tr><tr><td>MV Pacific Star</td><td>C/E</td><td>Hans Mueller</td><td>15-Feb-26</td><td>15-Aug-26</td><td>—</td><td><span className="b b-red">Not Assigned</span></td><td>99</td></tr><tr><td>MV Dragon Bulk</td><td>C/E</td><td>—</td><td>—</td><td>—</td><td>Kim Sung-Ho</td><td><span className="b b-gold">In Process</span></td><td>Vacant</td></tr><tr><td>MV Atlantic</td><td>2/O</td><td>Li Wei</td><td>01-Oct-25</td><td>01-Apr-26</td><td>Kim Jong</td><td><span className="b b-green">Confirmed</span></td><td><span className="b b-red">Overdue</span></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.gantt === 'gap' && (
                      <div className="card"><h3>Gap Analysis</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Vessel</th><th>Rank</th><th>Gap Type</th><th>Severity</th><th>Days</th><th>Impact</th><th>Recommendation</th><th>Action</th></tr></thead><tbody><tr><td>MV Horizon</td><td>Master</td><td>Unplanned</td><td>Critical</td><td>3</td><td>Ops halted</td><td>Michael Brown avail — assign now</td><td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> URGENT</button></td></tr><tr><td>MV Dragon</td><td>C/E</td><td>Contract End</td><td>High</td><td>0</td><td>Engine risk</td><td>Kim Sung-Ho 94% match</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve CC</button></td></tr><tr><td>MV Atlantic</td><td>2/O</td><td>Overdue</td><td>Medium</td><td>37</td><td>Fatigue risk</td><td>Kim Jong confirmed, flights booked</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check-double" /> Complete</button></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.gantt === 'intervention' && <div className="card"><h3>Intervention Log</h3><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Log of all Crewing Manager interventions — plan changes, overrides, and emergency decisions</p></div>}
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
                        <div className="ch"><h3>Crew Matrices by Vessel</h3><div className="ca"><button className="tbtn pri" onClick={() => setOpenModal('m-crewmatrix')}><i className="fa-solid fa-plus" /> Define New Matrix</button><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Shipowner</th><th>Matrix Version</th><th>Officers</th><th>Ratings</th><th>Total</th><th>Budget/Month</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td><strong>MV Pacific Star</strong></td><td>Bulk Carrier</td><td>Panama</td><td>Pacific Shipping Ltd</td><td>v3.2</td><td>8</td><td>14</td><td>22</td><td>$114,800</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => setOpenModal('m-crewmatrix')}><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk Carrier</td><td>Liberia</td><td>Dragon Maritime</td><td>v2.1</td><td>7</td><td>15</td><td>22</td><td>$106,700</td><td><span className="b b-green">Active</span></td><td><button className="tbtn" onClick={() => setOpenModal('m-crewmatrix')}><i className="fa-solid fa-pen" /></button></td></tr>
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
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> View fleet-wide manning status. Data maintained by Crewing Officers. Crewing Manager monitors, approves manning changes, and escalates gaps.</CollapsibleNotice>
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
                      <button className={`tb ${activeTabs.manning === 'compliance' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manning: 'compliance' }))}>Compliance</button>
                    </div>
                    {activeTabs.manning === 'all' && (
                      <div className="card">
                        <div className="ch"><h3>All Vessels</h3><div className="ca"><button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Forecast</button><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Required</th><th>On Board</th><th>Gap</th><th>Compliance</th><th>Managed By</th><th>Next Change</th><th>Actions</th></tr></thead><tbody>
                          <tr><td><strong>MV Pacific Star</strong></td><td>Bulk</td><td>Panama</td><td>22</td><td>22</td><td><span className="b b-green">0</span></td><td><span className="b b-green">100%</span></td><td>Anna Kim</td><td>05-May-26</td><td><button className="tbtn" onClick={() => setActiveScreen('s-manning-detail')}><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td><strong>MV Dragon Bulk</strong></td><td>Bulk</td><td>Liberia</td><td>22</td><td>21</td><td><span className="b b-gold">1</span></td><td><span className="b b-gold">95.5%</span></td><td>Sarah Lee</td><td>08-May-26</td><td><button className="tbtn" onClick={() => setActiveScreen('s-manning-detail')}><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td><strong>MV Horizon Trader</strong></td><td>Container</td><td>Singapore</td><td>24</td><td>22</td><td><span className="b b-red">2</span></td><td><span className="b b-red">91.7%</span></td><td>Anna Kim</td><td>ASAP</td><td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Intervene</button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.manning === 'under' && (
                      <div className="card"><h3>Undermanned</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Type</th><th>Required</th><th>On Board</th><th>Gap</th><th>Managed By</th><th>Status</th></tr></thead><tbody><tr><td>MV Dragon Bulk</td><td>Bulk</td><td>22</td><td>21</td><td><span className="b b-gold">1</span></td><td>Sarah Lee</td><td><span className="b b-gold">Undermanned</span></td></tr></tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.manning === 'critical' && (
                      <div className="card"><h3>Critical</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Gap Rank</th><th>Days Vacant</th><th>Impact</th><th>Managed By</th><th>Action</th></tr></thead><tbody><tr><td>MV Horizon Trader</td><td>Master</td><td>3</td><td><span className="b b-red">Vessel Detained</span></td><td>Anna Kim</td><td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-triangle-exclamation" /> Emergency</button></td></tr><tr><td>MV Dragon Bulk</td><td>C/E</td><td>0 (upcoming)</td><td><span className="b b-gold">High Risk</span></td><td>Sarah Lee</td><td><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-match')}><i className="fa-solid fa-robot" /> AI Match</button></td></tr></tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.manning === 'compliance' && (
                      <div className="card"><h3>Compliance</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Flag</th><th>Min Manning</th><th>Actual</th><th>STCW</th><th>MLC</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Panama</td><td>18</td><td>22</td><td><span className="b b-green">Met</span></td><td><span className="b b-green">Met</span></td><td><span className="b b-green">Compliant</span></td></tr></tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-manning-detail' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Vessel crew manifest managed by Crewing Officers. Crewing Manager reviews, approves assignments, and handles escalations.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.manningDetail === 'manifest' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningDetail: 'manifest' }))}>Crew Manifest</button>
                      <button className={`tb ${activeTabs.manningDetail === 'scale' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningDetail: 'scale' }))}>Manning Scale</button>
                      <button className={`tb ${activeTabs.manningDetail === 'position' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningDetail: 'position' }))}>Position Matrix</button>
                      <button className={`tb ${activeTabs.manningDetail === 'plan' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningDetail: 'plan' }))}>Crew Change Plan</button>
                      <button className={`tb ${activeTabs.manningDetail === 'compliance' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, manningDetail: 'compliance' }))}>Compliance</button>
                    </div>
                    {activeTabs.manningDetail === 'manifest' && (
                      <div className="card"><div className="ch"><h3>Crew Manifest</h3><div className="ca"><button className="tbtn blue"><i className="fa-solid fa-arrow-up" /> Send to DPA</button><button className="tbtn"><i className="fa-solid fa-print" /> Print</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Rank</th><th>Name</th><th>Nationality</th><th>Sign-On</th><th>Contract End</th><th>Certs</th><th>Managed By</th><th>Rotation Due</th><th>Actions</th></tr></thead><tbody><tr><td><strong>Master</strong></td><td>John Smith</td><td>British</td><td>01-Jan-26</td><td>01-Jul-26</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td><td>01-Jul-26</td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr><tr><td><strong>C/O</strong></td><td>Peter Jensen</td><td>Danish</td><td>15-Feb-26</td><td>15-Aug-26</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td><td>15-Aug-26</td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr><tr><td><strong>C/E</strong></td><td>Igor Petrov</td><td>Russian</td><td>15-Dec-25</td><td>15-Jun-26</td><td><span className="b b-green">Valid</span></td><td>Sarah Lee</td><td>15-Jun-26</td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr></tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.manningDetail === 'scale' && (
                      <div className="card"><h3>Manning Scale</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Rank</th><th>Required</th><th>On Board</th><th>Variance</th><th>Min Flag Req</th><th>Status</th></tr></thead><tbody><tr><td>Master</td><td>1</td><td>1</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr><tr><td>C/O</td><td>1</td><td>1</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr><tr><td>C/E</td><td>1</td><td>1</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr><tr><td>AB</td><td>4</td><td>4</td><td>0</td><td>3</td><td><span className="b b-green">Met</span></td></tr><tr><td>OS</td><td>2</td><td>2</td><td>0</td><td>1</td><td><span className="b b-green">Met</span></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.manningDetail === 'position' && (
                      <div className="card"><h3>Position Matrix</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Position</th><th>Current</th><th>Reliever</th><th>Next Change</th><th>Contract End</th><th>Status</th></tr></thead><tbody><tr><td>Master</td><td>John Smith</td><td>Michael Brown</td><td>01-Jul-26</td><td>01-Jul-26</td><td><span className="b b-green">Planned</span></td></tr><tr><td>C/O</td><td>Peter Jensen</td><td>TBD</td><td>15-Aug-26</td><td>15-Aug-26</td><td><span className="b b-gold">No Reliever</span></td></tr><tr><td>C/E</td><td>Igor Petrov</td><td>TBD</td><td>15-Jun-26</td><td>15-Jun-26</td><td><span className="b b-red">Urgent</span></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.manningDetail === 'plan' && (
                      <div className="card"><h3>Crew Change Plan</h3><CmTableWrap><table style={{ width: '100%', marginTop: 10 }}><thead><tr><th>Date</th><th>Port</th><th>Sign-Off</th><th>Sign-On</th><th>Rank</th><th>Booked By</th><th>Travel</th><th>Status</th></tr></thead><tbody><tr><td>01-Jul-26</td><td>Singapore</td><td>John Smith</td><td>Michael Brown</td><td>Master</td><td>Mark Chen</td><td><span className="b b-green">Booked</span></td><td><span className="b b-green">Confirmed</span></td></tr><tr><td>15-Jun-26</td><td>Fujairah</td><td>Igor Petrov</td><td>TBD</td><td>C/E</td><td>—</td><td><span className="b b-red">Not Booked</span></td><td><span className="b b-red">No Reliever</span></td></tr></tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.manningDetail === 'compliance' && (
                      <div className="card"><h3>Compliance</h3><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Compliance view with oversight controls.</p></div>
                    )}
                  </>
                )}

                {activeScreen === 's-pool' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew database managed by Crewing Officers &amp; HR. Crewing Manager views records, monitors pool health, and reviews flagged profiles. Cannot add new crew — that is done by Crewing Officers.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.pool === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'all' }))}>All Crew</button>
                      <button className={`tb ${activeTabs.pool === 'officers' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'officers' }))}>Officers</button>
                      <button className={`tb ${activeTabs.pool === 'ratings' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'ratings' }))}>Ratings</button>
                      <button className={`tb ${activeTabs.pool === 'available' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'available' }))}>Available</button>
                      <button className={`tb ${activeTabs.pool === 'onboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'onboard' }))}>On Board</button>
                      <button className={`tb ${activeTabs.pool === 'leave' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'leave' }))}>On Leave</button>
                      <button className={`tb ${activeTabs.pool === 'blacklist' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'blacklist' }))}>Blacklisted</button>
                      <button className={`tb ${activeTabs.pool === 'flagged' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, pool: 'flagged' }))}>Flagged for Review</button>
                    </div>
                    {activeTabs.pool === 'all' && (
                      <>
                        <div className="row">
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-users" /></div><div className="sl">Total Crew</div><div className="sv">2,847</div><div className="ss">Active records</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-ship" /></div><div className="sl">On Board</div><div className="sv">1,892</div><div className="ss">66.4%</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-house" /></div><div className="sl">Available</div><div className="sv">614</div><div className="ss">Ready</div></div></div>
                          <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-flag" /></div><div className="sl">Flagged</div><div className="sv">7</div><div className="ss">Review needed</div></div></div>
                        </div>
                        <div className="card"><div className="ch"><h3>Crew Pool Register (View Only)</h3><div className="ca"><button className="tbtn"><i className="fa-solid fa-filter" /> Advanced Filter</button><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                          <div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Status</th><th>Vessel</th><th>Managed By</th><th>Certs</th><th>Actions</th></tr></thead><tbody>
                            <tr><td>CRW-0001</td><td><strong>John Smith</strong></td><td>Master</td><td>British</td><td><span className="b b-green">On Board</span></td><td>MV Pacific Star</td><td>Anna Kim</td><td><span className="b b-green">Valid</span></td><td><button className="tbtn" onClick={() => openCrewProfileDetail('CRW-0001')}><i className="fa-solid fa-eye" /> View</button></td></tr>
                            <tr><td>CRW-0002</td><td><strong>Maria Lopez</strong></td><td>C/E</td><td>Filipino</td><td><span className="b b-blue">Available</span></td><td>—</td><td>Sarah Lee</td><td><span className="b b-gold">Expiring</span></td><td><button className="tbtn" onClick={() => openCrewProfileDetail('CRW-0002')}><i className="fa-solid fa-eye" /> View</button></td></tr>
                            <tr><td>CRW-0005</td><td><strong>David Wong</strong></td><td>3/E</td><td>Malaysian</td><td><span className="b b-red">Blacklisted</span></td><td>—</td><td>Sarah Lee</td><td><span className="b b-gray">N/A</span></td><td><button className="tbtn" onClick={() => openCrewProfileDetail('CRW-0005')}><i className="fa-solid fa-eye" /> View</button></td></tr>
                          </tbody></table></CmTableWrap></div>
                        </div>
                      </>
                    )}
                    {activeTabs.pool === 'officers' && <div className="card"><h3>Officers</h3><div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Experience</th><th>Status</th><th>Vessel</th><th>Certs</th></tr></thead><tbody><tr><td>CRW-0001</td><td>John Smith</td><td>Master</td><td>British</td><td>22 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Pacific Star</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CRW-0002</td><td>Maria Lopez</td><td>C/E</td><td>Filipino</td><td>18 yrs</td><td><span className="b b-blue">Available</span></td><td>—</td><td><span className="b b-gold">Expiring</span></td></tr><tr><td>CRW-0015</td><td>Kim Sung-Ho</td><td>2/O</td><td>Korean</td><td>12 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Nordic Wave</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.pool === 'ratings' && <div className="card"><h3>Ratings</h3><div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Experience</th><th>Status</th><th>Vessel</th><th>Certs</th></tr></thead><tbody><tr><td>CRW-0050</td><td>Pedro Garcia</td><td>AB</td><td>Filipino</td><td>8 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Dragon Bulk</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CRW-0055</td><td>Ahmed Hassan</td><td>Oiler</td><td>Egyptian</td><td>5 yrs</td><td><span className="b b-blue">Available</span></td><td>—</td><td><span className="b b-green">Valid</span></td></tr><tr><td>CRW-0062</td><td>Ravi Kumar</td><td>Cook</td><td>Indian</td><td>10 yrs</td><td><span className="b b-green">On Board</span></td><td>MV Atlantic Glory</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.pool === 'available' && <div className="card"><h3>Available</h3><div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Available From</th><th>Last Vessel</th><th>Certs</th><th>Managed By</th></tr></thead><tbody><tr><td>CRW-0002</td><td>Maria Lopez</td><td>C/E</td><td>Filipino</td><td>Now</td><td>MV Nordic Wave</td><td><span className="b b-gold">Expiring</span></td><td>Sarah Lee</td></tr><tr><td>CRW-0018</td><td>James Wilson</td><td>Master</td><td>Australian</td><td>Now</td><td>MV Dragon Bulk</td><td><span className="b b-green">Valid</span></td><td>Anna Kim</td></tr><tr><td>CRW-0055</td><td>Ahmed Hassan</td><td>Oiler</td><td>Egyptian</td><td>15-May-26</td><td>MV Atlantic</td><td><span className="b b-green">Valid</span></td><td>Mark Chen</td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.pool === 'onboard' && <div className="card"><h3>On Board</h3><div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Vessel</th><th>Sign-On</th><th>Contract End</th><th>Rotation Due</th><th>Status</th></tr></thead><tbody><tr><td>CRW-0001</td><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>01-Jan-26</td><td>01-Jul-26</td><td>01-Jul-26</td><td><span className="b b-green">Active</span></td></tr><tr><td>CRW-0050</td><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>15-Feb-26</td><td>15-Aug-26</td><td>15-Aug-26</td><td><span className="b b-green">Active</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.pool === 'leave' && <div className="card"><h3>On Leave</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Last Vessel</th><th>Status</th></tr></thead><tbody><tr><td>Li Wei</td><td>2/O</td><td>Annual</td><td>01-Apr-26</td><td>30-May-26</td><td>60</td><td>MV Atlantic</td><td><span className="b b-blue">On Leave</span></td></tr><tr><td>Carlos Rivera</td><td>Bosun</td><td>Medical</td><td>15-Apr-26</td><td>15-Jun-26</td><td>61</td><td>MV Dragon</td><td><span className="b b-gold">Medical Leave</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.pool === 'blacklist' && <div className="card"><h3>Blacklisted</h3><div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Blacklisted Date</th><th>Reason</th><th>Decision By</th><th>Status</th></tr></thead><tbody><tr><td>CRW-0005</td><td>David Wong</td><td>3/E</td><td>Malaysian</td><td>15-Mar-26</td><td>D&amp;A Violation</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr><tr><td>CRW-0089</td><td>Ivan Kozlov</td><td>AB</td><td>Russian</td><td>01-Feb-26</td><td>Desertion</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.pool === 'flagged' && <div className="card"><h3>Flagged for Review</h3><div className="tw"><CmTableWrap><table><thead><tr><th>ID</th><th>Name</th><th>Rank</th><th>Flagged By</th><th>Date</th><th>Reason</th><th>Priority</th><th>Actions</th></tr></thead><tbody><tr><td>CRW-0044</td><td>Raj Patel</td><td>2/O</td><td>Anna Kim</td><td>28-Apr-26</td><td>Multiple cert expirations</td><td><span className="b b-gold">Medium</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /> Review</button></td></tr><tr><td>CRW-0067</td><td>Marco Silva</td><td>OS</td><td>Sarah Lee</td><td>25-Apr-26</td><td>Poor appraisal + complaint</td><td><span className="b b-red">High</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /> Review</button></td></tr></tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-profile' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew profile managed by Crewing Officers. Crewing Manager views full profile, reviews flagged items, and approves special requests.</CollapsibleNotice>
                    <PortalCrewProfileDirectory
                      screenId="s-profile"
                      title="Crew Profile (View)"
                      subtitle="Browse crew directory and open full profiles"
                      stats={PORTAL_CREW_DIRECTORY_STATS}
                      rows={CM_CREW_DIRECTORY_ROWS}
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
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-right-left" /></div><div className="sl">Total Pending</div><div className="sv">34</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Need Approval</div><div className="sv">12</div><div className="ss">From junior staff</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Completed (MTD)</div><div className="sv">28</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#0fc4b5,#00897b)', color: '#fff' }}><i className="fa-solid fa-plane" /></div><div className="sl">Travel Booked</div><div className="sv">19</div><div className="ss">$38.4K</div></div></div>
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
                    {activeTabs.crewchange === 'completed' && <div className="card"><h3>Completed</h3><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Managed By</th><th>Status</th></tr></thead><tbody>
                      {crewChangeRows.length === 0 ? (
                        <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16 }}>No completed crew changes.</td></tr>
                      ) : crewChangeRows.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{vesselNameOf(item)}</td>
                          <td>{item.port || '—'}</td>
                          <td>{rankDisplay(item)}</td>
                          <td>{formatDateShort(item.completedAt || item.targetDate)}</td>
                          <td>{item.completedByName || item.createdByName || '—'}</td>
                          <td><span className="b b-green">Completed</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.crewchange === 'cancelled' && <div className="card"><h3>Cancelled</h3><div className="tw"><CmTableWrap><table><thead><tr><th>CC ID</th><th>Vessel</th><th>Port</th><th>Rank</th><th>Date</th><th>Reason</th><th>Status</th></tr></thead><tbody>
                      {crewChangeRows.length === 0 ? (
                        <tr><td colSpan={7} style={{ textAlign: 'center', padding: 16 }}>No cancelled or rejected crew changes.</td></tr>
                      ) : crewChangeRows.map((item) => (
                        <tr key={item._id}>
                          <td>{item.referenceCode || item._id}</td>
                          <td>{vesselNameOf(item)}</td>
                          <td>{item.port || '—'}</td>
                          <td>{rankDisplay(item)}</td>
                          <td>{formatDateShort(item.updatedAt || item.createdAt)}</td>
                          <td>{item.rejectionReason || item.reason || '—'}</td>
                          <td><span className="b b-red">Cancelled</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-rotation' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Crew rotations planned by Crewing Officers. Crewing Manager oversees vessel-wise and Crewing Officer-wise rotation schedules. Can intervene to adjust plans.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.rotation === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'schedule' }))}>Rotation Schedule</button>
                      <button className={`tb ${activeTabs.rotation === 'vessel' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'vessel' }))}>By Vessel</button>
                      <button className={`tb ${activeTabs.rotation === 'officer' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'officer' }))}>By Crewing Officer</button>
                      <button className={`tb ${activeTabs.rotation === 'overdue' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'overdue' }))}>Overdue Rotations</button>
                      <button className={`tb ${activeTabs.rotation === 'accommodation' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, rotation: 'accommodation' }))}>Accommodation</button>
                    </div>
                    {activeTabs.rotation === 'schedule' && <div className="card"><div className="ch"><h3>Rotation Schedule</h3><div className="ca"><button className="tbtn brand"><i className="fa-solid fa-robot" /> AI Optimize</button><button className="tbtn" onClick={() => setActiveScreen('s-gantt')}><i className="fa-solid fa-bars-staggered" /> Gantt View</button></div></div><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Rank</th><th>Current Crew</th><th>Sign-Off Due</th><th>Reliever</th><th>Managed By</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      {rotationRows.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No rotation records.</td></tr>
                      ) : rotationRows.map((r) => (
                        <tr key={r.id || `${r.vessel}-${r.crewMember}`}>
                          <td>{r.vessel}</td>
                          <td>{r.rank}</td>
                          <td>{r.crewMember}</td>
                          <td>{formatDateShort(r.endDate)}</td>
                          <td>—</td>
                          <td>—</td>
                          <td><span className={contractStatusBadge(r.status)}>{r.status || '—'}</span></td>
                          <td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.rotation === 'vessel' && <div className="card"><h3>By Vessel</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Total Crew</th><th>Due This Month</th><th>Due Next Month</th><th>Gaps</th><th>Status</th></tr></thead><tbody>
                      {rotationRows.length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No rotation records.</td></tr>
                      ) : Object.entries(rotationRows.reduce((acc, r) => {
                        const v = r.vessel || '—';
                        if (!acc[v]) acc[v] = [];
                        acc[v].push(r);
                        return acc;
                      }, {})).map(([vessel, rows]) => (
                        <tr key={vessel}>
                          <td>{vessel}</td>
                          <td>{rows.length}</td>
                          <td>{rows.filter((r) => { const d = daysUntil(r.endDate); return d != null && d >= 0 && d <= 30; }).length}</td>
                          <td>{rows.filter((r) => { const d = daysUntil(r.endDate); return d != null && d > 30 && d <= 60; }).length}</td>
                          <td><span className="b b-green">0</span></td>
                          <td><span className="b b-green">On Track</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.rotation === 'officer' && <div className="card"><h3>By Crewing Officer</h3><p className="placeholder" style={{ padding: 16, color: 'var(--text2)' }}>Officer-wise rotation breakdown is not available from shared assignment data.</p></div>}
                    {activeTabs.rotation === 'overdue' && <div className="card"><h3>Overdue Rotations</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Contract End</th><th>Days Over</th><th>Reason</th><th>Impact</th><th>Managed By</th><th>Action</th></tr></thead><tbody>
                      {expiringContractRows.filter((r) => (daysUntil(r.endDate) ?? 1) < 0).length === 0 ? (
                        <tr><td colSpan={9} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No overdue rotations.</td></tr>
                      ) : expiringContractRows.filter((r) => (daysUntil(r.endDate) ?? 1) < 0).map((r) => {
                        const over = Math.abs(daysUntil(r.endDate) || 0);
                        return (
                          <tr key={r.id || r.contractId}>
                            <td>{r.crewMember}</td>
                            <td>{r.rank}</td>
                            <td>{r.vessel}</td>
                            <td>{formatDateShort(r.endDate)}</td>
                            <td>{over}</td>
                            <td>Contract ended</td>
                            <td>Rotation overdue</td>
                            <td>—</td>
                            <td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-emergency')}><i className="fa-solid fa-user-plus" /> Assign reliever</button></td>
                          </tr>
                        );
                      })}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.rotation === 'accommodation' && <div className="card"><h3>Accommodation</h3><p className="placeholder" style={{ padding: 16, color: 'var(--text2)' }}>No accommodation records in shared assignment data.</p></div>}
                  </>
                )}

                {activeScreen === 's-signon' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Sign-on/off processed by Crewing Officers. Crewing Manager monitors queue and approves special cases (early sign-off, emergency, etc.).</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.signon === 'on' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'on' }))}>Sign-On Queue</button>
                      <button className={`tb ${activeTabs.signon === 'off' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'off' }))}>Sign-Off Queue</button>
                      <button className={`tb ${activeTabs.signon === 'pre' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'pre' }))}>Pre-Joining Status</button>
                      <button className={`tb ${activeTabs.signon === 'history' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, signon: 'history' }))}>History</button>
                    </div>
                    {activeTabs.signon === 'on' && <div className="card"><div className="ch"><h3>Sign-On Queue</h3><div className="ca"><button className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Date</th><th>Pre-Join</th><th>Processed By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td>Singapore</td><td>05-May-26</td><td><span className="b b-green">Complete</span></td><td>Anna Kim</td><td><span className="b b-green">Ready</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr><tr><td>Li Wei</td><td>2/O</td><td>MV Atlantic Glory</td><td>Rotterdam</td><td>10-May-26</td><td><span className="b b-gold">2 Missing</span></td><td>Mark Chen</td><td><span className="b b-gold">Pending</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.signon === 'off' && <div className="card"><h3>Sign-Off Queue</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Date</th><th>Reason</th><th>Processed By</th><th>Status</th></tr></thead><tbody><tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>Singapore</td><td>01-Jul-26</td><td>End of Contract</td><td>Anna Kim</td><td><span className="b b-blue">Scheduled</span></td></tr><tr><td>Igor Petrov</td><td>C/E</td><td>MV Dragon Bulk</td><td>Fujairah</td><td>15-Jun-26</td><td>End of Contract</td><td>Sarah Lee</td><td><span className="b b-gold">No Reliever</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.signon === 'pre' && <div className="card"><h3>Pre-Joining Status</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>PEME</th><th>Certs</th><th>Training</th><th>Visa</th><th>Travel</th><th>Overall</th></tr></thead><tbody><tr><td>Michael Brown</td><td>Master</td><td>MV Pacific Star</td><td><span className="b b-green">Done</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Done</span></td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Booked</span></td><td><span className="b b-green">Ready</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>MV Atlantic</td><td><span className="b b-green">Done</span></td><td><span className="b b-gold">1 Missing</span></td><td><span className="b b-green">Done</span></td><td><span className="b b-gold">Processing</span></td><td><span className="b b-red">Not Booked</span></td><td><span className="b b-gold">Incomplete</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.signon === 'history' && <div className="card"><h3>History</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Date</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Port</th><th>Type</th><th>Processed By</th></tr></thead><tbody><tr><td>22-Apr-26</td><td>Carlos Rivera</td><td>Bosun</td><td>MV Dragon Bulk</td><td>Singapore</td><td><span className="b b-green">Sign-On</span></td><td>Anna Kim</td></tr><tr><td>22-Apr-26</td><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>Singapore</td><td><span className="b b-blue">Sign-Off</span></td><td>Anna Kim</td></tr><tr><td>18-Apr-26</td><td>Tom Anderson</td><td>C/O</td><td>MV Atlantic</td><td>Houston</td><td><span className="b b-green">Sign-On</span></td><td>Sarah Lee</td></tr></tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-contract' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Employment contracts created by HR Director. Crewing Manager reviews, approves extensions/modifications, and ensures MLC compliance. Cannot create contracts.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-file-signature" /></div><div className="sl">Active</div><div className="sv">{contractRows.length}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">Expiring (60d)</div><div className="sv">{expiringContractRows.filter((c) => (daysUntil(c.endDate) ?? 999) <= 60).length}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Pending Approval</div><div className="sv">{pendingContractRows.length}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check" /></div><div className="sl">Total Contracts</div><div className="sv">{contractRows.length + terminatedContractRows.length}</div></div></div>
                    </div>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.contract === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'pending' }))}>Pending Approval</button>
                      <button className={`tb ${activeTabs.contract === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'active' }))}>Active Contracts</button>
                      <button className={`tb ${activeTabs.contract === 'expiring' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'expiring' }))}>Expiring</button>
                      <button className={`tb ${activeTabs.contract === 'terminated' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'terminated' }))}>Terminated</button>
                      <button className={`tb ${activeTabs.contract === 'templates' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, contract: 'templates' }))}>Templates</button>
                    </div>
                    {activeTabs.contract === 'pending' && <div className="card"><div className="ch"><h3>Pending Approval</h3></div><div className="tw"><CmTableWrap><table><thead><tr><th>Contract ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Duration</th><th>Wage</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                      {pendingContractRows.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No pending contracts.</td></tr>
                      ) : pendingContractRows.map((c) => (
                        <tr key={c.id || c.contractId}>
                          <td>{c.contractId || c.id}</td>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.vessel}</td>
                          <td>{c.durationLabel || '—'}</td>
                          <td>{c.basicWage ? `$${Number(c.basicWage).toLocaleString()}/m` : '—'}</td>
                          <td><span className={contractStatusBadge(c.status)}>{c.status}</span></td>
                          <td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.contract === 'active' && <div className="card"><h3>Active Contracts</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Contract</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Start</th><th>End</th><th>Wage</th><th>MLC</th><th>Status</th></tr></thead><tbody>
                      {contractRows.length === 0 ? (
                        <tr><td colSpan={9} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No active contracts.</td></tr>
                      ) : contractRows.map((c) => (
                        <tr key={c.id || c.contractId}>
                          <td>{c.contractId || c.id}</td>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.vessel}</td>
                          <td>{formatDateShort(c.startDate)}</td>
                          <td>{formatDateShort(c.endDate)}</td>
                          <td>{c.basicWage ? `$${Number(c.basicWage).toLocaleString()}` : '—'}</td>
                          <td><span className="b b-green">Yes</span></td>
                          <td><span className={contractStatusBadge(c.status)}>{c.status || 'Active'}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.contract === 'expiring' && <div className="card"><h3>Expiring</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Contract</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>End Date</th><th>Days Left</th><th>Extension</th><th>Status</th></tr></thead><tbody>
                      {expiringContractRows.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No expiring contracts in the next 90 days.</td></tr>
                      ) : expiringContractRows.map((c) => {
                        const days = daysUntil(c.endDate);
                        return (
                          <tr key={c.id || c.contractId}>
                            <td>{c.contractId || c.id}</td>
                            <td>{c.crewMember}</td>
                            <td>{c.rank}</td>
                            <td>{c.vessel}</td>
                            <td>{formatDateShort(c.endDate)}</td>
                            <td><span className={days != null && days <= 30 ? 'b b-gold' : 'b b-blue'}>{days == null ? '—' : `${days} days`}</span></td>
                            <td>—</td>
                            <td><span className={contractStatusBadge(c.status)}>{c.status || 'Expiring'}</span></td>
                          </tr>
                        );
                      })}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.contract === 'terminated' && <div className="card"><h3>Terminated</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Contract</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>End Date</th><th>Status</th></tr></thead><tbody>
                      {terminatedContractRows.length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No terminated contracts.</td></tr>
                      ) : terminatedContractRows.map((c) => (
                        <tr key={c.id || c.contractId}>
                          <td>{c.contractId || c.id}</td>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.vessel}</td>
                          <td>{formatDateShort(c.endDate)}</td>
                          <td><span className="b b-red">{c.status || 'Expired'}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.contract === 'templates' && <div className="card"><h3>Templates</h3><p className="placeholder" style={{ padding: 16, color: 'var(--text2)' }}>Contract templates are not stored in the shared assignment API.</p></div>}
                  </>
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
                          <td>—</td>
                          <td><span className="b b-green">Yes</span></td>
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
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Expiry tracking automated. Crewing Manager monitors critical expirations and approves renewal budgets. Renewals coordinated by Crewing Officers.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-triangle-exclamation" /></div><div className="sl">Expired</div><div className="sv">{certStats.expired}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">30 Days</div><div className="sv">{certStats.expiring30}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-hourglass-half" /></div><div className="sl">90 Days</div><div className="sv">{certStats.expiring90}</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Valid</div><div className="sv">{certStats.valid}</div></div></div>
                    </div>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.certexpiry === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: 'dashboard' }))}>Dashboard</button>
                      <button className={`tb ${activeTabs.certexpiry === 'critical' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: 'critical' }))}>Critical</button>
                      <button className={`tb ${activeTabs.certexpiry === '30d' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: '30d' }))}>Expiring 30d</button>
                      <button className={`tb ${activeTabs.certexpiry === '90d' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: '90d' }))}>Expiring 90d</button>
                      <button className={`tb ${activeTabs.certexpiry === 'progress' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, certexpiry: 'progress' }))}>Renewal Progress</button>
                    </div>
                    {activeTabs.certexpiry === 'dashboard' && <div className="card"><div className="ch"><h3>Dashboard</h3></div><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead><tbody>
                      {certificateRows.length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No certificates.</td></tr>
                      ) : certificateRows.map((c) => {
                        const d = daysUntil(c.expiryDate);
                        return (
                          <tr key={c.id}>
                            <td>{c.crewMember}</td>
                            <td>{c.rank}</td>
                            <td>{c.certificateTypeLabel || c.certificateType}</td>
                            <td>{formatDateShort(c.expiryDate)}</td>
                            <td><span className={certStatusBadge(c.status)}>{d == null ? '—' : d < 0 ? 'EXPIRED' : `${d} days`}</span></td>
                            <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                          </tr>
                        );
                      })}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certexpiry === 'critical' && <div className="card"><h3>Critical</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead><tbody>
                      {criticalCertRows.length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No critical certificates.</td></tr>
                      ) : criticalCertRows.map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td>{daysUntil(c.expiryDate) ?? '—'}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certexpiry === '30d' && <div className="card"><h3>Expiring 30d</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead><tbody>
                      {filterCertificates(certificateRows, '30d').length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No certificates expiring in 30 days.</td></tr>
                      ) : filterCertificates(certificateRows, '30d').map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td>{daysUntil(c.expiryDate) ?? '—'}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certexpiry === '90d' && <div className="card"><h3>Expiring 90d</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead><tbody>
                      {expiring90CertRows.length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No certificates expiring in 90 days.</td></tr>
                      ) : expiring90CertRows.map((c) => (
                        <tr key={c.id}>
                          <td>{c.crewMember}</td>
                          <td>{c.rank}</td>
                          <td>{c.certificateTypeLabel || c.certificateType}</td>
                          <td>{formatDateShort(c.expiryDate)}</td>
                          <td>{daysUntil(c.expiryDate) ?? '—'}</td>
                          <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                    </tbody></table></CmTableWrap></div></div>}
                    {activeTabs.certexpiry === 'progress' && (
                      <div className="card">
                        <h3>Renewal Progress</h3>
                        <p style={{ padding: '0 16px 8px', color: 'var(--text2)', fontSize: 13 }}>
                          Certificates due for renewal. Officers / Coordinators upload a new certificate via POST /api/certificates — no separate approval chain.
                        </p>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead><tbody>
                          {expiring90CertRows.length === 0 ? (
                            <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>No certificates in renewal window.</td></tr>
                          ) : expiring90CertRows.map((c) => (
                            <tr key={`ren-${c.id}`}>
                              <td>{c.crewMember}</td>
                              <td>{c.rank}</td>
                              <td>{c.certificateTypeLabel || c.certificateType}</td>
                              <td>{formatDateShort(c.expiryDate)}</td>
                              <td>{daysUntil(c.expiryDate) ?? '—'}</td>
                              <td><span className={certStatusBadge(c.status)}>{c.status}</span></td>
                            </tr>
                          ))}
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                  </>
                )}

                {activeScreen === 's-training' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Training scheduled by Crewing Officers. Crewing Manager approves training budgets, reviews competency gaps, and defines training policy.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-graduation-cap" /></div><div className="sl">Training Due</div><div className="sv">41</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Budget Pending</div><div className="sv">$24K</div><div className="ss">Needs CM approval</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-calendar" /></div><div className="sl">Scheduled</div><div className="sv">12</div><div className="ss">Courses</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check" /></div><div className="sl">Completed (YTD)</div><div className="sv">89</div></div></div>
                    </div>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.training === 'matrix' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'matrix' }))}>Training Matrix</button>
                      <button className={`tb ${activeTabs.training === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'pending' }))}>Pending Approval</button>
                      <button className={`tb ${activeTabs.training === 'scheduled' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'scheduled' }))}>Scheduled</button>
                      <button className={`tb ${activeTabs.training === 'records' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'records' }))}>Records</button>
                      <button className={`tb ${activeTabs.training === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'budget' }))}>Budget</button>
                      <button className={`tb ${activeTabs.training === 'competency' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, training: 'competency' }))}>Competency Map</button>
                    </div>
                    {activeTabs.training === 'matrix' && <div className="card"><div className="ch"><h3>Training Matrix</h3><div className="ca"><button className="tbtn brand" onClick={() => setActiveScreen('s-ai-chat')}><i className="fa-solid fa-robot" /> AI Gap Analysis</button></div></div><div className="tw"><CmTableWrap><table><thead><tr><th>Course</th><th>Crew Count</th><th>Provider</th><th>Cost</th><th>Submitted By</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>ECDIS Type-Specific</td><td>8</td><td>MSTC Manila</td><td>$24,000</td><td>Anna Kim</td><td>15-May-26</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr><tr><td>Advanced Fire Fighting</td><td>4</td><td>STC Rotterdam</td><td>$8,400</td><td>Sarah Lee</td><td>01-Jun-26</td><td><span className="b b-green">Approved</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.training === 'pending' && <div className="card"><h3>Pending Approval</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Course</th><th>Crew Count</th><th>Provider</th><th>Cost</th><th>Date</th><th>Submitted By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>ECDIS Type-Specific</td><td>8</td><td>MSTC Manila</td><td>$24,000</td><td>15-May-26</td><td>Anna Kim</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green"><i className="fa-solid fa-check" /></button></td></tr><tr><td>BRM/BTM Refresher</td><td>6</td><td>STC Rotterdam</td><td>$9,600</td><td>01-Jun-26</td><td>Sarah Lee</td><td><span className="b b-gold">Pending CM</span></td><td><button className="tbtn green"><i className="fa-solid fa-check" /></button></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.training === 'scheduled' && <div className="card"><h3>Scheduled</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Course</th><th>Crew</th><th>Provider</th><th>Date</th><th>Location</th><th>Cost</th><th>Status</th></tr></thead><tbody><tr><td>Advanced Fire Fighting</td><td>4 crew</td><td>STC Rotterdam</td><td>01-Jun-26</td><td>Rotterdam</td><td>$8,400</td><td><span className="b b-green">Confirmed</span></td></tr><tr><td>Tanker Familiarization</td><td>6 crew</td><td>MSTC Manila</td><td>15-Jun-26</td><td>Manila</td><td>$5,400</td><td><span className="b b-blue">Scheduled</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.training === 'records' && <div className="card"><h3>Records</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Course</th><th>Provider</th><th>Date</th><th>Result</th><th>Certificate</th><th>Expiry</th></tr></thead><tbody><tr><td>John Smith</td><td>ECDIS Generic</td><td>MSTC Manila</td><td>15-Jun-24</td><td><span className="b b-green">Pass</span></td><td>EC-4421</td><td>15-Jun-29</td></tr><tr><td>Peter Jensen</td><td>BRM/BTM</td><td>STC Rotterdam</td><td>10-Mar-24</td><td><span className="b b-green">Pass</span></td><td>BRM-882</td><td>10-Mar-29</td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.training === 'budget' && <div className="card"><h3>Budget</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Category</th><th>Allocated</th><th>Spent</th><th>Remaining</th><th>Utilization</th><th>Status</th></tr></thead><tbody><tr><td>STCW Courses</td><td>$80,000</td><td>$32,000</td><td>$48,000</td><td>40%</td><td><span className="b b-green">On Track</span></td></tr><tr><td>Specialized Training</td><td>$45,000</td><td>$28,000</td><td>$17,000</td><td>62%</td><td><span className="b b-green">On Track</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.training === 'competency' && <div className="card"><h3>Competency Map</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Competency Area</th><th>Total Crew</th><th>Qualified</th><th>Gap</th><th>Training Needed</th><th>Budget Impact</th></tr></thead><tbody><tr><td>ECDIS</td><td>48</td><td>36</td><td><span className="b b-red">12</span></td><td>12 crew</td><td>$18,000</td></tr><tr><td>High Voltage</td><td>24</td><td>16</td><td><span className="b b-gold">8</span></td><td>8 crew</td><td>$12,000</td></tr></tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-psc' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> PSC findings logged by vessels and Crewing Officers. Crewing Manager monitors fleet PSC status, approves corrective actions, and escalates to DPA.</CollapsibleNotice>
                    <div className="tabs">
                      <button className={`tb ${activeTabs.psc === 'inspections' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'inspections' }))}>PSC Inspections</button>
                      <button className={`tb ${activeTabs.psc === 'def' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'def' }))}>Crew Deficiencies</button>
                      <button className={`tb ${activeTabs.psc === 'readiness' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'readiness' }))}>Readiness</button>
                      <button className={`tb ${activeTabs.psc === 'stats' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, psc: 'stats' }))}>Statistics</button>
                    </div>
                    {activeTabs.psc === 'inspections' && <div className="card"><div className="ch"><h3>PSC Inspections</h3><div className="ca"><button className="tbtn orange" onClick={() => setOpenModal('m-escalateup')}><i className="fa-solid fa-arrow-up" /> Escalate to DPA</button></div></div><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Crew Deficiencies</th><th>Detention</th><th>Handled By</th><th>Status</th><th>Actions</th></tr></thead><tbody><tr><td>MV Horizon Trader</td><td>Busan</td><td>22-Apr-26</td><td>2</td><td><span className="b b-red">Yes</span></td><td>Anna Kim</td><td><span className="b b-red">Open</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr><tr><td>MV Pacific Star</td><td>Singapore</td><td>15-Apr-26</td><td>0</td><td><span className="b b-green">No</span></td><td>Sarah Lee</td><td><span className="b b-green">Clear</span></td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.psc === 'def' && <div className="card"><h3>Crew Deficiencies</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Deficiency</th><th>Code</th><th>Corrective Action</th><th>Status</th></tr></thead><tbody><tr><td>MV Horizon</td><td>Busan</td><td>22-Apr-26</td><td>Crew rest hours non-compliance</td><td>ISM 10</td><td>Schedule review + manning increase</td><td><span className="b b-gold">In Progress</span></td></tr><tr><td>MV Horizon</td><td>Busan</td><td>22-Apr-26</td><td>STCW cert expired for 1 AB</td><td>STCW I/2</td><td>Immediate renewal arranged</td><td><span className="b b-green">Closed</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.psc === 'readiness' && <div className="card"><h3>Readiness</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Last PSC</th><th>Crew Docs</th><th>Rest Hours</th><th>Training</th><th>STCW</th><th>Overall</th><th>Risk</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>15-Apr-26</td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-green">Ready</span></td><td><span className="b b-green">Low</span></td></tr><tr><td>MV Horizon</td><td>22-Apr-26</td><td><span className="b b-red">Issue</span></td><td><span className="b b-red">Issue</span></td><td><span className="b b-green">OK</span></td><td><span className="b b-red">Issue</span></td><td><span className="b b-red">Fail</span></td><td><span className="b b-red">High</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.psc === 'stats' && <div className="card"><h3>Statistics</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Year</th><th>Inspections</th><th>Deficiencies</th><th>Detentions</th><th>Avg Score</th><th>Trend</th></tr></thead><tbody><tr><td>2026 (YTD)</td><td>12</td><td>4</td><td>1</td><td>2.8</td><td style={{ color: '#e84545' }}>Worse</td></tr><tr><td>2025</td><td>38</td><td>8</td><td>0</td><td>1.2</td><td style={{ color: '#2ecc71' }}>Better</td></tr></tbody></table></CmTableWrap></div></div>}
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
                    {activeTabs.flag === 'dashboard' && <div className="card"><div className="ch"><h3>Compliance Dashboard</h3><div className="ca"><button className="tbtn pri" onClick={() => setOpenModal('m-flagaudit')}><i className="fa-solid fa-calendar" /> Schedule Audit</button></div></div><div className="tw"><CmTableWrap><table><thead><tr><th>Flag State</th><th>Vessels</th><th>Endorsements Due</th><th>Compliance</th><th>Last Audit</th><th>Actions</th></tr></thead><tbody><tr><td><strong>Panama</strong></td><td>18</td><td>4</td><td><span className="b b-green">98%</span></td><td>15-Mar-26</td><td><button className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr><tr><td><strong>Marshall Is.</strong></td><td>8</td><td>6</td><td><span className="b b-gold">88%</span></td><td>20-Feb-26</td><td><button className="tbtn gold"><i className="fa-solid fa-triangle-exclamation" /> Review</button></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'req' && <div className="card"><h3>Flag Requirements</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Flag</th><th>Manning Doc</th><th>Officers Min</th><th>Ratings Min</th><th>Special Req</th><th>Endorsements</th><th>Update</th></tr></thead><tbody><tr><td>Panama</td><td>MSC-2024</td><td>7</td><td>11</td><td>ECDIS for OOW</td><td>Required</td><td>01-Jan-26</td></tr><tr><td>Liberia</td><td>MI-207</td><td>7</td><td>10</td><td>HV for Engineers</td><td>Required</td><td>15-Feb-26</td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'endorse' && <div className="card"><h3>Endorsements</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Flag</th><th>Endorsement</th><th>Issue</th><th>Expiry</th><th>Renewal By</th><th>Status</th></tr></thead><tbody><tr><td>Kim Sung-Ho</td><td>2/O</td><td>Bahamas</td><td>BAH-22841</td><td>01-Aug-23</td><td>01-Aug-26</td><td>Anna Kim</td><td><span className="b b-gold">Expiring</span></td></tr><tr><td>Li Wei</td><td>2/O</td><td>Singapore</td><td>SG-44182</td><td>15-Sep-23</td><td>15-Sep-26</td><td>Sarah Lee</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'docs' && <div className="card"><h3>Manning Documents</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Flag</th><th>Doc Type</th><th>Doc Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody><tr><td>MV Pacific Star</td><td>Panama</td><td>Safe Manning Cert</td><td>SMC-2024-042</td><td>01-Jan-24</td><td>01-Jan-29</td><td><span className="b b-green">Valid</span></td></tr><tr><td>MV Dragon Bulk</td><td>Liberia</td><td>Safe Manning Cert</td><td>SMC-2024-088</td><td>15-Mar-24</td><td>15-Mar-29</td><td><span className="b b-green">Valid</span></td></tr></tbody></table></CmTableWrap></div></div>}
                    {activeTabs.flag === 'audit' && <div className="card"><h3>Audit Schedule</h3><div className="tw"><CmTableWrap><table><thead><tr><th>Flag</th><th>Type</th><th>Date</th><th>Vessels</th><th>Auditor</th><th>Coordinator</th><th>Status</th></tr></thead><tbody><tr><td>Panama</td><td>Annual</td><td>15-Jun-26</td><td>18 vessels</td><td>PMA Surveyor</td><td>Rita Lopez</td><td><span className="b b-blue">Scheduled</span></td></tr><tr><td>Marshall Is.</td><td>Renewal</td><td>01-Aug-26</td><td>8 vessels</td><td>MI Registry</td><td>Sarah Lee</td><td><span className="b b-blue">Scheduled</span></td></tr></tbody></table></CmTableWrap></div></div>}
                  </>
                )}

                {activeScreen === 's-wage' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Payroll processed by Crewing Officers / HR. Crewing Manager oversees total wage budget, approves salary disbursements, and monitors cost variances.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-money-bill-wave" /></div><div className="sl">Monthly Payroll</div><div className="sv">$1.24M</div><div className="ss">48 vessels</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Pending Approval</div><div className="sv">$142K</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-scale-balanced" /></div><div className="sl">Budget Variance</div><div className="sv">+3.2%</div><div className="ss">Above target</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-hand-holding-dollar" /></div><div className="sl">Allotments</div><div className="sv">$380K</div><div className="ss">This month</div></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.wage === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'budget' }))}>Budget Overview</button>
                      <button type="button" className={`tb ${activeTabs.wage === 'payroll' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'payroll' }))}>Payroll Summary</button>
                      <button type="button" className={`tb ${activeTabs.wage === 'allotments' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'allotments' }))}>Allotments</button>
                      <button type="button" className={`tb ${activeTabs.wage === 'overtime' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'overtime' }))}>Overtime</button>
                      <button type="button" className={`tb ${activeTabs.wage === 'variance' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'variance' }))}>Cost Variance</button>
                      <button type="button" className={`tb ${activeTabs.wage === 'history' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, wage: 'history' }))}>History</button>
                    </div>
                    {activeTabs.wage === 'budget' && (
                      <div className="card">
                        <div className="ch"><h3>Budget Overview</h3><div className="ca"><button type="button" className="tbtn brand" onClick={() => setActiveScreen('s-ai-chat')}><i className="fa-solid fa-robot" /> AI Benchmark</button><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve Disbursement</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Vessel</th><th>Total Crew</th><th>Net Payroll</th><th>Processed By</th><th>Budget</th><th>Variance</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>MV Pacific Star</td><td>22</td><td>$114,800</td><td>Mark Chen</td><td>$112,000</td><td><span style={{ color: '#e84545' }}>+2.5%</span></td><td><span className="b b-green">Processed</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td>MV Dragon Bulk</td><td>21</td><td>$106,700</td><td>Mark Chen</td><td>$105,000</td><td><span style={{ color: '#e84545' }}>+1.6%</span></td><td><span className="b b-gold">Pending CM</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.wage === 'payroll' && (
                      <div className="card"><h3>Payroll Summary</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Crew</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Currency</th><th>Processed By</th><th>Status</th></tr></thead><tbody>
                        <tr><td>MV Pacific Star</td><td>22</td><td>$128,400</td><td>$13,600</td><td>$114,800</td><td>USD</td><td>Mark Chen</td><td><span className="b b-green">Processed</span></td></tr>
                        <tr><td>MV Dragon Bulk</td><td>21</td><td>$118,900</td><td>$12,200</td><td>$106,700</td><td>USD</td><td>Mark Chen</td><td><span className="b b-gold">Pending CM</span></td></tr>
                        <tr><td>MV Nordic Wave</td><td>28</td><td>$186,400</td><td>$18,200</td><td>$168,200</td><td>USD</td><td>Mark Chen</td><td><span className="b b-green">Processed</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.wage === 'allotments' && (
                      <div className="card"><h3>Allotments</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Monthly</th><th>Allottee</th><th>Bank</th><th>Currency</th><th>Status</th></tr></thead><tbody>
                        <tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>$8,500</td><td>Jane Smith (Wife)</td><td>HSBC UK</td><td>GBP</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>$1,200</td><td>Maria Garcia</td><td>BDO Manila</td><td>PHP</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.wage === 'overtime' && (
                      <div className="card"><h3>Overtime</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Month</th><th>Total OT Hours</th><th>Officers</th><th>Ratings</th><th>Cost</th><th>Budget</th><th>Variance</th></tr></thead><tbody>
                        <tr><td>MV Pacific Star</td><td>Apr-26</td><td>482</td><td>124</td><td>358</td><td>$14,200</td><td>$13,000</td><td><span style={{ color: '#e84545' }}>+9.2%</span></td></tr>
                        <tr><td>MV Dragon Bulk</td><td>Apr-26</td><td>398</td><td>108</td><td>290</td><td>$11,800</td><td>$12,000</td><td><span style={{ color: '#2ecc71' }}>-1.7%</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.wage === 'variance' && (
                      <div className="card"><h3>Cost Variance</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Vessel</th><th>Budgeted</th><th>Actual</th><th>Variance</th><th>%</th><th>Trend</th><th>Action</th></tr></thead><tbody>
                        <tr><td>MV Pacific Star</td><td>$120,000</td><td>$124,000</td><td><span style={{ color: '#e84545' }}>+$4,000</span></td><td>+3.3%</td><td><span style={{ color: '#e84545' }}>▲</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')} title="Review overtime"><i className="fa-solid fa-magnifying-glass" /> Review OT</button></td></tr>
                        <tr><td>MV Dragon Bulk</td><td>$115,000</td><td>$114,500</td><td><span style={{ color: '#2ecc71' }}>-$500</span></td><td>-0.4%</td><td><span style={{ color: '#2ecc71' }}>▼</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')} title="On track — variance within tolerance"><i className="fa-solid fa-check" /> On track</button></td></tr>
                        <tr><td>MV Nordic Wave</td><td>$180,000</td><td>$182,900</td><td><span style={{ color: '#e84545' }}>+$2,900</span></td><td>+1.6%</td><td><span style={{ color: '#f39c12' }}>—</span></td><td><button type="button" className="tbtn gold" onClick={() => setOpenModal('m-escalateup')} title="Monitor variance"><i className="fa-solid fa-chart-line" /> Monitor</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.wage === 'history' && (
                      <div className="card"><h3>History</h3></div>
                    )}
                  </>
                )}

                {activeScreen === 's-travel' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Travel bookings handled by Crewing Coordinators. Crewing Manager oversees travel budget and approves high-cost bookings.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-plane" /></div><div className="sl">Active Bookings</div><div className="sv">23</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-dollar-sign" /></div><div className="sl">Monthly Spend</div><div className="sv">$42.5K</div><div className="ss">72% of budget</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Need Approval</div><div className="sv">4</div><div className="ss">Over $2K</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-passport" /></div><div className="sl">Visa Processing</div><div className="sv">14</div><div className="ss" /></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.travel === 'overview' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'overview' }))}>Bookings Overview</button>
                      <button type="button" className={`tb ${activeTabs.travel === 'budget' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'budget' }))}>Budget</button>
                      <button type="button" className={`tb ${activeTabs.travel === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'pending' }))}>Pending Approval</button>
                      <button type="button" className={`tb ${activeTabs.travel === 'visa' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'visa' }))}>Visa Processing</button>
                      <button type="button" className={`tb ${activeTabs.travel === 'portagents' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, travel: 'portagents' }))}>Port Agents</button>
                    </div>
                    {activeTabs.travel === 'overview' && (
                      <div className="card">
                        <div className="ch"><h3>Bookings Overview</h3><div className="ca"><button type="button" className="tbtn brand" onClick={() => setActiveScreen('s-ai-chat')}><i className="fa-solid fa-robot" /> AI Optimize</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Booking ID</th><th>Crew</th><th>Route</th><th>Cost</th><th>Booked By</th><th>Budget Status</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>TRV-0234</td><td>Michael Brown</td><td>London→Singapore</td><td>$1,850</td><td>Mark Chen</td><td><span className="b b-green">Within</span></td><td><span className="b b-green">Confirmed</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td>TRV-0237</td><td>Group (4 crew)</td><td>Manila→Fujairah</td><td>$4,200</td><td>Mark Chen</td><td><span className="b b-gold">Over $2K</span></td><td><span className="b b-gold">Pending CM</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.travel === 'budget' && (
                      <div className="card"><h3>Budget</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><tbody>
                        <tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Category</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Annual Budget</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>YTD Spent</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Committed</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Available</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Utilization</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Forecast</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Crew Flights</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$500,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$248,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$42,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$210,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>58%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>On track</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">OK</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Hotels/Transit</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$120,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$52,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$8,400</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$59,600</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>50.3%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Slight over</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Watch</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Visa/Immigration</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$80,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$28,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$6,200</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$45,800</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>42.8%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Under</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">OK</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Ground Transport</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$60,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$22,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$4,800</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$33,200</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>44.7%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>On track</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">OK</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Contingency</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$40,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$30,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$0</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$10,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>75%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>High usage</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-red">Over</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Total</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$800,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$380,000</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$61,400</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$358,600</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>55.2%</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>On track</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Monitor</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.travel === 'pending' && (
                      <div className="card"><h3>Pending Approval</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><tbody>
                        <tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Booking ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Crew</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Rank</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Route</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Date</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Class</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Cost</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Submitted By</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>TRV-0118</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Kim Sung-Ho</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3/E</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Manila → Fujairah</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>06-May-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Economy</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$1,200</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Sarah Lee</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>TRV-0119</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Michael Brown</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Master</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>London → Singapore</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>08-May-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Business</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$3,800</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Anna Kim</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>TRV-0120</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Kim Jong</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2/O</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Seoul → Durban</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>10-May-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Economy</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>$1,600</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Mark Chen</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.travel === 'visa' && (
                      <div className="card"><h3>Visa Processing</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Nationality</th><th>Destination</th><th>Type</th><th>Applied</th><th>Expected</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Li Wei</td><td>Chinese</td><td>Netherlands</td><td>Transit C</td><td>20-Apr-26</td><td>05-May-26</td><td><span className="b b-gold">Processing</span></td></tr>
                        <tr><td>Raj Patel</td><td>Indian</td><td>Singapore</td><td>LCVP</td><td>22-Apr-26</td><td>30-Apr-26</td><td><span className="b b-green">Approved</span></td></tr>
                        <tr><td>Ahmed Hassan</td><td>Egyptian</td><td>UAE</td><td>Mission</td><td>25-Apr-26</td><td>02-May-26</td><td><span className="b b-gold">Processing</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.travel === 'portagents' && (
                      <div className="card"><h3>Port Agents</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Port Agent</th><th>Port</th><th>Active CCs</th><th>Avg Cost</th><th>Rating</th><th>Contact</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Singapore Maritime Svcs</td><td>Singapore</td><td>3</td><td>$850</td><td><span className="b b-green">A</span></td><td>+65 6789 1234</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Gulf Crew Agency</td><td>Fujairah</td><td>2</td><td>$680</td><td><span className="b b-green">A</span></td><td>+971 9 222 3456</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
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
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-hourglass-half" /></div><div className="sl">Pending CM</div><div className="sv">14</div><div className="ss">Approvals</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-umbrella-beach" /></div><div className="sl">On Leave</div><div className="sv">62</div><div className="ss">Active now</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-scale-balanced" /></div><div className="sl">MLC Alerts</div><div className="sv">3</div><div className="ss">Rest / records</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-chart-pie" /></div><div className="sl">Annual Used</div><div className="sv">38%</div><div className="ss">Fleet avg</div></div></div>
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
                          <tr><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>Annual</td><td>01-May-26</td><td>30-Jun-26</td><td>61</td><td>Anna Kim</td><td><span className="b b-gold">Pending CM</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Accept</button> <button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                          <tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>Annual</td><td>01-Jul-26</td><td>30-Aug-26</td><td>61</td><td>Sarah Lee</td><td><span className="b b-blue">Planned</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Accept</button> <button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                          <tr><td>Maria Lopez</td><td>C/E</td><td>Pool</td><td>Compassionate</td><td>10-May-26</td><td>24-May-26</td><td>15</td><td>Mark Chen</td><td><span className="b b-green">Approved</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Accept</button> <button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.leave === 'pending' && (
                      <div className="card">
                        <div className="ch"><h3>Pending Crewing Manager Approval</h3><div className="ca"><button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Request ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Dates</th><th>Reason</th><th>Submitted By</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>LV-1042</td><td>Pedro Garcia</td><td>AB</td><td>MV Dragon Bulk</td><td>Annual</td><td>01-May-26 → 30-Jun-26</td><td>Family</td><td>Anna Kim</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                          <tr><td>LV-1043</td><td>Kim Jong</td><td>2/O</td><td>MV Atlantic Glory</td><td>Extension</td><td>+14 days</td><td>Relief delayed</td><td>Sarah Lee</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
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
                        <tr><td>John Smith</td><td>Master</td><td>MV Pacific Star</td><td>60</td><td>22</td><td>38</td><td>01-Jul-26</td><td><span className="b b-green">OK</span></td></tr>
                        <tr><td>Igor Petrov</td><td>C/E</td><td>MV Dragon Bulk</td><td>60</td><td>58</td><td>2</td><td>15-Jun-26</td><td><span className="b b-red">Low balance</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.leave === 'history' && (
                      <div className="card"><h3>Leave History</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Type</th><th>From</th><th>To</th><th>Approved By</th><th>Date Approved</th></tr></thead><tbody>
                        <tr><td>Maria Lopez</td><td>Compassionate</td><td>10-May-26</td><td>24-May-26</td><td>CM Portal</td><td>28-Apr-26</td></tr>
                        <tr><td>Raj Patel</td><td>Annual</td><td>01-Feb-26</td><td>15-Mar-26</td><td>CM Portal</td><td>15-Jan-26</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-medical' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Medical records managed by Crewing Officers/HR. Crewing Manager monitors fitness status and approves medical repatriation decisions.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Fit</div><div className="sv">2,684</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clock" /></div><div className="sl">PEME Due</div><div className="sv">34</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#e84545,#c0392b)', color: '#fff' }}><i className="fa-solid fa-triangle-exclamation" /></div><div className="sl">Expired</div><div className="sv">19</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-stethoscope" /></div><div className="sl">Active Cases</div><div className="sv">5</div><div className="ss" /></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.medical === 'overview' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'overview' }))}>Overview</button>
                      <button type="button" className={`tb ${activeTabs.medical === 'peme' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'peme' }))}>PEME</button>
                      <button type="button" className={`tb ${activeTabs.medical === 'certs' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'certs' }))}>Medical Certs</button>
                      <button type="button" className={`tb ${activeTabs.medical === 'vaccinations' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'vaccinations' }))}>Vaccinations</button>
                      <button type="button" className={`tb ${activeTabs.medical === 'cases' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'cases' }))}>Active Cases</button>
                      <button type="button" className={`tb ${activeTabs.medical === 'repat' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, medical: 'repat' }))}>Repatriation</button>
                    </div>
                    {activeTabs.medical === 'overview' && (
                      <div className="card">
                        <div className="ch"><h3>Overview</h3><div className="ca" /></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>PEME</th><th>Medical Cert</th><th>Fitness</th><th>Managed By</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>John Smith</td><td>Master</td><td>01-Jun-25</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Fit</span></td><td>Anna Kim</td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.medical === 'peme' && (
                      <div className="card"><h3>PEME</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>PEME Date</th><th>Provider</th><th>Result</th><th>Valid Until</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Michael Brown</td><td>Master</td><td>15-Apr-26</td><td>Manila Medical</td><td><span className="b b-green">Fit</span></td><td>15-Apr-28</td><td><span className="b b-green">Valid</span></td></tr>
                        <tr><td>Li Wei</td><td>2/O</td><td>01-Mar-26</td><td>Shanghai Medical</td><td><span className="b b-green">Fit</span></td><td>01-Mar-28</td><td><span className="b b-green">Valid</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.medical === 'certs' && (
                      <div className="card"><h3>Medical Certs</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Cert Type</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
                        <tr><td>John Smith</td><td>Master</td><td>ENG1</td><td>MED-88231</td><td>01-Dec-25</td><td>01-Jun-27</td><td><span className="b b-green">Valid</span></td></tr>
                        <tr><td>Pedro Garcia</td><td>AB</td><td>PEME</td><td>MED-91442</td><td>01-Oct-25</td><td>01-Oct-27</td><td><span className="b b-green">Valid</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.medical === 'vaccinations' && (
                      <div className="card"><h3>Vaccinations</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Vaccine</th><th>Date</th><th>Expiry</th><th>Required For</th><th>Status</th></tr></thead><tbody>
                        <tr><td>John Smith</td><td>Master</td><td>Yellow Fever</td><td>01-Jun-22</td><td>Life</td><td>West Africa</td><td><span className="b b-green">Valid</span></td></tr>
                        <tr><td>Raj Patel</td><td>2/O</td><td>Yellow Fever</td><td>15-Aug-23</td><td>Life</td><td>West Africa</td><td><span className="b b-green">Valid</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.medical === 'cases' && (
                      <div className="card"><h3>Active Cases</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Condition</th><th>Reported</th><th>Treatment</th><th>Cost Est</th><th>Doctor</th><th>Status</th></tr></thead><tbody>
                        <tr><td>MED-0042</td><td>Carlos Rivera</td><td>Bosun</td><td>MV Dragon Bulk</td><td>Lower back injury</td><td>15-Apr-26</td><td>Physiotherapy + rest</td><td>$2,400</td><td>Dr. Santos</td><td><span className="b b-gold">Under Treatment</span></td></tr>
                        <tr><td>MED-0041</td><td>Hans Mueller</td><td>C/E</td><td>MV Pacific Star</td><td>Hypertension monitoring</td><td>01-Apr-26</td><td>Medication adjustment</td><td>$800</td><td>Dr. Petersen</td><td><span className="b b-blue">Monitoring</span></td></tr>
                        <tr><td>MED-0040</td><td>Ahmed Hassan</td><td>Oiler</td><td>MV Dragon Bulk</td><td>Dental emergency</td><td>28-Apr-26</td><td>Root canal scheduled</td><td>$1,200</td><td>Port dentist</td><td><span className="b b-gold">Scheduled</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.medical === 'repat' && (
                      <div className="card"><h3>Repatriation</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Reason</th><th>Repatriation Date</th><th>Route</th><th>Cost</th><th>Insurance</th><th>Status</th></tr></thead><tbody>
                        <tr><td>REP-0018</td><td>Horizon Master</td><td>Master</td><td>MV Horizon Trader</td><td>Medical emergency</td><td>01-May-26</td><td>Singapore → London</td><td>$8,200</td><td>P&amp;I covered</td><td><span className="b b-red">In Transit</span></td></tr>
                        <tr><td>REP-0017</td><td>R. Santos</td><td>Bosun</td><td>MV Dragon Bulk</td><td>Contract end (medical)</td><td>22-Apr-26</td><td>Singapore → Manila</td><td>$1,200</td><td>Company</td><td><span className="b b-green">Completed</span></td></tr>
                        <tr><td>REP-0016</td><td>K. Ngata</td><td>AB</td><td>MV Atlantic</td><td>Compassionate</td><td>18-Apr-26</td><td>Durban → Auckland</td><td>$3,800</td><td>Company</td><td><span className="b b-green">Completed</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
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
                      <div className="card"><h3>Accommodation</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Port</th><th>Hotel</th><th>Crew</th><th>Check-In</th><th>Check-Out</th><th>Nights</th><th>Room Type</th><th>Cost/Night</th><th>Total</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Singapore</td><td>Marina Bay Inn</td><td>John Smith + 3</td><td>10-May-26</td><td>12-May-26</td><td>2</td><td>Twin</td><td>$120</td><td>$480</td><td><span className="b b-green">Booked</span></td></tr>
                        <tr><td>Rotterdam</td><td>Port Hotel</td><td>Li Wei + 1</td><td>15-May-26</td><td>16-May-26</td><td>1</td><td>Single</td><td>$110</td><td>$220</td><td><span className="b b-gold">Pending</span></td></tr>
                        <tr><td>Mumbai</td><td>Harbour View</td><td>Carlos Rivera</td><td>01-Jun-26</td><td>03-Jun-26</td><td>2</td><td>Single</td><td>$65</td><td>$130</td><td><span className="b b-blue">Requested</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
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
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Complaints received from crew/vessels. Crewing Manager reviews serious cases and decides escalation path.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.complaints === 'open' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'open' }))}>Open Cases</button>
                      <button type="button" className={`tb ${activeTabs.complaints === 'investigation' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'investigation' }))}>Under Investigation</button>
                      <button type="button" className={`tb ${activeTabs.complaints === 'resolved' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'resolved' }))}>Resolved</button>
                      <button type="button" className={`tb ${activeTabs.complaints === 'stats' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, complaints: 'stats' }))}>Statistics</button>
                    </div>
                    {activeTabs.complaints === 'open' && (
                      <div className="card">
                        <div className="ch"><h3>Open Cases</h3><div className="ca" /></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Category</th><th>Priority</th><th>Handled By</th><th>Escalated</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>GRV-0028</td><td>Pedro Garcia</td><td>MV Dragon Bulk</td><td>Working Hours</td><td><span className="b b-gold">Medium</span></td><td>Sarah Lee</td><td>—</td><td><span className="b b-blue">Open</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td>GRV-0027</td><td>Anonymous</td><td>MV Horizon</td><td>Bullying</td><td><span className="b b-red">High</span></td><td>Sarah Lee</td><td><span className="b b-green">HR</span></td><td><span className="b b-gold">Investigating</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-cmreview')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.complaints === 'investigation' && (
                      <div className="card"><h3>Under Investigation</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Category</th><th>Priority</th><th>Investigator</th><th>Filed</th><th>Days Open</th><th>Findings</th><th>Status</th></tr></thead><tbody>
                        <tr><td>GRV-0027</td><td>Anonymous</td><td>MV Pacific Star</td><td>Bullying</td><td>High</td><td>Sarah Lee</td><td>20-Apr-26</td><td>18</td><td>Witness statements collected</td><td><span className="b b-gold">In Progress</span></td></tr>
                        <tr><td>GRV-0025</td><td>Li Wei</td><td>MV Atlantic</td><td>Discrimination</td><td>Medium</td><td>Anna Kim</td><td>15-Apr-26</td><td>23</td><td>HR Director consulted</td><td><span className="b b-gold">In Progress</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.complaints === 'resolved' && (
                      <div className="card"><h3>Resolved</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case</th><th>Crew</th><th>Vessel</th><th>Category</th><th>Resolution</th><th>Closed</th><th>Days to Resolve</th></tr></thead><tbody>
                        <tr><td>GRV-0024</td><td>Li Wei</td><td>MV Atlantic</td><td>Food Quality</td><td>Catering improved</td><td>15-Apr-26</td><td>8</td></tr>
                        <tr><td>GRV-0022</td><td>Pedro Garcia</td><td>MV Dragon</td><td>Rest Hours</td><td>Watch schedule adjusted</td><td>01-Apr-26</td><td>5</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.complaints === 'stats' && (
                      <div className="card"><h3>Statistics</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Metric</th><th>Current Quarter</th><th>Previous Quarter</th><th>Change</th><th>YTD Total</th><th>Target</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Total Grievances Filed</td><td>12</td><td>18</td><td><span className="b b-green">-33%</span></td><td>30</td><td>&lt;40/yr</td><td><span className="b b-green">On Track</span></td></tr>
                        <tr><td>Avg Resolution Time</td><td>8.2 days</td><td>12.5 days</td><td><span className="b b-green">-34%</span></td><td>—</td><td>&lt;10 days</td><td><span className="b b-green">Meeting</span></td></tr>
                        <tr><td>Open Cases</td><td>3</td><td>5</td><td><span className="b b-green">-40%</span></td><td>—</td><td>&lt;5</td><td><span className="b b-green">Good</span></td></tr>
                        <tr><td>Escalated to CM</td><td>2</td><td>4</td><td><span className="b b-green">-50%</span></td><td>6</td><td>&lt;8/yr</td><td><span className="b b-green">On Track</span></td></tr>
                        <tr><td>Crew Satisfaction</td><td>4.1/5</td><td>3.8/5</td><td><span className="b b-green">+7.9%</span></td><td>—</td><td>&gt;4.0</td><td><span className="b b-green">Meeting</span></td></tr>
                        <tr><td>Repeat Complaints</td><td>1</td><td>3</td><td><span className="b b-green">-67%</span></td><td>4</td><td>0</td><td><span className="b b-gold">Monitor</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-discipline' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Disciplinary cases initiated by Crewing Officers/Superintendents. Crewing Manager approves severe actions (dismissal, blacklisting).</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.discipline === 'active' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'active' }))}>Active Cases</button>
                      <button type="button" className={`tb ${activeTabs.discipline === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'pending' }))}>Pending CM Decision</button>
                      <button type="button" className={`tb ${activeTabs.discipline === 'warnings' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'warnings' }))}>Warnings</button>
                      <button type="button" className={`tb ${activeTabs.discipline === 'blacklist' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'blacklist' }))}>Blacklist</button>
                      <button type="button" className={`tb ${activeTabs.discipline === 'history' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, discipline: 'history' }))}>History</button>
                    </div>
                    {activeTabs.discipline === 'active' && (
                      <div className="card">
                        <div className="ch"><h3>Active Cases</h3><div className="ca" /></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Vessel</th><th>Offence</th><th>Severity</th><th>Handled By</th><th>Proposed Action</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>DIS-0015</td><td>David Wong</td><td>MV Nordic</td><td>D&amp;A Violation</td><td><span className="b b-red">Severe</span></td><td>Sarah Lee</td><td>Dismissal + Blacklist</td><td><span className="b b-gold">Pending CM</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button> <button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.discipline === 'pending' && (
                      <div className="card"><h3>Pending CM Decision</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Offence</th><th>Severity</th><th>Investigation</th><th>Proposed Action</th><th>Submitted By</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>DIS-0015</td><td>David Wong</td><td>3/E</td><td>MV Nordic Wave</td><td>D&amp;A Test Positive</td><td>Major</td><td>Complete</td><td>Dismissal + blacklist</td><td>Sarah Lee</td><td><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-gavel" /> Decide</button></td></tr>
                        <tr><td>DIS-0014</td><td>Marco Silva</td><td>Wiper</td><td>MV Atlantic</td><td>Insubordination</td><td>Moderate</td><td>Complete</td><td>Final written warning</td><td>Anna Kim</td><td><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-gavel" /> Decide</button></td></tr>
                        <tr><td>DIS-0013</td><td>Anonymous crew</td><td>—</td><td>MV Dragon Bulk</td><td>Theft from stores</td><td>Major</td><td>Pending evidence</td><td>TBD</td><td>Mark Chen</td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-staffdetail')}><i className="fa-solid fa-folder-open" /> Review evidence</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.discipline === 'warnings' && (
                      <div className="card"><h3>Warnings</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Issue Date</th><th>Expiry</th><th>Issued By</th></tr></thead><tbody>
                        <tr><td>DIS-0012</td><td>Marco Silva</td><td>OS</td><td>MV Atlantic</td><td>Written Warning</td><td>15-Mar-26</td><td>15-Mar-27</td><td>James Park</td></tr>
                        <tr><td>DIS-0010</td><td>Ahmed Hassan</td><td>Oiler</td><td>MV Dragon</td><td>Verbal Warning</td><td>01-Mar-26</td><td>01-Jun-26</td><td>Sarah Lee</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.discipline === 'blacklist' && (
                      <div className="card"><h3>Blacklist</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Rank</th><th>Nationality</th><th>Date</th><th>Reason</th><th>Decision By</th><th>Type</th></tr></thead><tbody>
                        <tr><td>David Wong</td><td>3/E</td><td>Malaysian</td><td>15-Mar-26</td><td>D&amp;A Violation</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr>
                        <tr><td>Ivan Kozlov</td><td>AB</td><td>Russian</td><td>01-Feb-26</td><td>Desertion</td><td>Crewing Manager</td><td><span className="b b-red">Permanent</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.discipline === 'history' && (
                      <div className="card"><h3>History</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Case ID</th><th>Crew</th><th>Rank</th><th>Vessel</th><th>Offence</th><th>Date</th><th>Action Taken</th><th>Decided By</th><th>Appeal</th><th>Outcome</th></tr></thead><tbody>
                        <tr><td>DIS-0012</td><td>Ivan Kozlov</td><td>AB</td><td>MV Dragon Bulk</td><td>Desertion</td><td>01-Feb-26</td><td>Dismissed + blacklisted</td><td>Crewing Manager</td><td>None</td><td><span className="b b-red">Blacklisted</span></td></tr>
                        <tr><td>DIS-0011</td><td>R. Santos</td><td>Bosun</td><td>MV Dragon Bulk</td><td>Fighting</td><td>15-Jan-26</td><td>Written warning</td><td>Superintendent</td><td>None</td><td><span className="b b-green">Resolved</span></td></tr>
                        <tr><td>DIS-0010</td><td>K. Ngata</td><td>AB</td><td>MV Atlantic</td><td>Late for watch x3</td><td>10-Dec-25</td><td>Verbal warning</td><td>Crewing Officer</td><td>None</td><td><span className="b b-green">Resolved</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-recruit' && (
                  <>
                    <CollapsibleNotice className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)' }}><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Recruitment handled by Crewing Officers &amp; Manning Agencies. Crewing Manager defines recruitment strategy, approves hiring, and sets crew matrices.</CollapsibleNotice>
                    <div className="row">
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#303F9F,#1A237E)', color: '#fff' }}><i className="fa-solid fa-user-plus" /></div><div className="sl">Open Positions</div><div className="sv">18</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#1a8fe3,#1565c0)', color: '#fff' }}><i className="fa-solid fa-users" /></div><div className="sl">Applicants</div><div className="sv">124</div><div className="ss" /></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#f39c12,#e67e22)', color: '#fff' }}><i className="fa-solid fa-clipboard-check" /></div><div className="sl">Pending Approval</div><div className="sv">4</div><div className="ss">Hiring decisions</div></div></div>
                      <div className="c4"><div className="sc"><div className="si" style={{ background: 'linear-gradient(135deg,#2ecc71,#27ae60)', color: '#fff' }}><i className="fa-solid fa-check-circle" /></div><div className="sl">Hired (MTD)</div><div className="sv">8</div><div className="ss" /></div></div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.recruit === 'pipeline' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'pipeline' }))}>Pipeline Overview</button>
                      <button type="button" className={`tb ${activeTabs.recruit === 'positions' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'positions' }))}>Open Positions</button>
                      <button type="button" className={`tb ${activeTabs.recruit === 'agency' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'agency' }))}>Agency Performance</button>
                      <button type="button" className={`tb ${activeTabs.recruit === 'approvals' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'approvals' }))}>Hiring Approvals</button>
                      <button type="button" className={`tb ${activeTabs.recruit === 'strategy' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, recruit: 'strategy' }))}>Strategy</button>
                    </div>
                    {activeTabs.recruit === 'pipeline' && (
                      <div className="card">
                        <div className="ch"><h3>Pipeline Overview</h3><div className="ca"><button type="button" className="tbtn brand" onClick={() => setActiveScreen('s-ai-match')}><i className="fa-solid fa-robot" /> AI Match</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Req ID</th><th>Vessel</th><th>Rank</th><th>Manning Agent</th><th>Candidates</th><th>Submitted By</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>REQ-0042</td><td>MV Horizon</td><td>3/O</td><td>ABC Manning</td><td>8</td><td>Anna Kim</td><td><span className="b b-gold">Pending CM</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.recruit === 'positions' && (
                      <div className="card"><h3>Open Positions</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Req ID</th><th>Vessel</th><th>Rank</th><th>Source</th><th>Posted</th><th>Candidates</th><th>Priority</th><th>Status</th></tr></thead><tbody>
                        <tr><td>REQ-0042</td><td>MV Horizon</td><td>3/O</td><td>ABC Manning</td><td>20-Apr-26</td><td>8</td><td><span className="b b-gold">High</span></td><td><span className="b b-gold">Sourcing</span></td></tr>
                        <tr><td>REQ-0043</td><td>MV Dragon</td><td>C/E</td><td>All Agencies</td><td>25-Apr-26</td><td>3</td><td><span className="b b-red">Urgent</span></td><td><span className="b b-red">Critical</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.recruit === 'agency' && (
                      <div className="card"><h3>Agency Performance</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Agency</th><th>Positions Filled</th><th>Avg Time</th><th>Rejection Rate</th><th>Quality</th><th>Cost/Hire</th></tr></thead><tbody>
                        <tr><td>ABC Manning</td><td>42</td><td>14 days</td><td>8%</td><td><span className="b b-green">9.2/10</span></td><td>$520</td></tr>
                        <tr><td>XYZ Crew Services</td><td>28</td><td>21 days</td><td>15%</td><td><span className="b b-gold">7.8/10</span></td><td>$480</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.recruit === 'approvals' && (
                      <div className="card"><h3>Hiring Approvals</h3><div className="tw cm-table-dense" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Req ID</th><th>Candidate</th><th>Rank</th><th>Vessel</th><th>Agency</th><th>Match Score</th><th>Experience</th><th>Submitted By</th><th>Cost</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>REQ-0042</td><td>Kim Sung-Ho</td><td>3/E</td><td>MV Dragon Bulk</td><td>Manila Crew Inc</td><td>94%</td><td>8 yrs</td><td>Sarah Lee</td><td>$5,800/m</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td>REQ-0043</td><td>Andrei Volkov</td><td>AB</td><td>MV Nordic Wave</td><td>Odessa Maritime</td><td>88%</td><td>5 yrs</td><td>Mark Chen</td><td>$2,000/m</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                        <tr><td>REQ-0044</td><td>Jose Reyes</td><td>Wiper</td><td>MV Atlantic</td><td>Cebu Shipping</td><td>91%</td><td>3 yrs</td><td>Anna Kim</td><td>$1,400/m</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-xmark" /> Reject</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.recruit === 'strategy' && (
                      <div className="card"><h3>Strategy</h3><div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 10 }}><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Strategy Area</th><th>Current</th><th>Target</th><th>Action Plan</th><th>Owner</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Filipino Officers</td><td>35%</td><td>40%</td><td>Increase ABC Manning allocation</td><td>Crewing Manager</td><td><span className="b b-blue">Active</span></td></tr>
                        <tr><td>Internal Promotions</td><td>20%</td><td>30%</td><td>Fast-track cadets program</td><td>Crewing Supt</td><td><span className="b b-gold">Planning</span></td></tr>
                        <tr><td>LNG Specialists</td><td>28</td><td>36</td><td>Partner with LNG training centers</td><td>Crewing Manager</td><td><span className="b b-blue">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div></div>
                    )}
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
                        <div className="ch"><h3>Active Policies</h3><div className="ca" /></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Policy No</th><th>Type</th><th>Provider</th><th>Coverage</th><th>Premium</th><th>End</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>INS-2026-001</td><td>Crew P&amp;I</td><td>Gard P&amp;I</td><td>$5M/crew</td><td>$248K/yr</td><td>31-Dec-26</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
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
                    {activeTabs.policy === 'active' && (
                      <div className="card">
                        <div className="ch"><h3>Active Crewing Policies</h3><div className="ca"><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-policy')}><i className="fa-solid fa-plus" /> New Policy</button><button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Policy ID</th><th>Title</th><th>Category</th><th>Version</th><th>Effective</th><th>Review Due</th><th>Owner</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>POL-001</td><td>Crew Selection &amp; Recruitment Policy</td><td>Recruitment</td><td>v3.2</td><td>01-Jan-26</td><td>01-Jan-27</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-policy')}><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>POL-002</td><td>Crew Change Procedure</td><td>Operations</td><td>v4.0</td><td>01-Mar-26</td><td>01-Mar-27</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-policy')}><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>POL-003</td><td>MLC 2006 Compliance Framework</td><td>Regulatory</td><td>v2.1</td><td>15-Feb-26</td><td>15-Aug-26</td><td>Crewing Manager</td><td><span className="b b-gold">Review Due</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-policy')}><i className="fa-solid fa-pen" /></button></td></tr>
                          <tr><td>POL-004</td><td>Manning Agency Engagement Policy</td><td>Agencies</td><td>v1.5</td><td>01-Apr-26</td><td>01-Apr-27</td><td>Crewing Manager</td><td><span className="b b-green">Active</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-policy')}><i className="fa-solid fa-pen" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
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
                        <tr><td>01-Apr-26</td><td>Manning Agency Policy</td><td>Updated fee structure</td><td>v1.5</td><td>Crewing Manager</td><td><span className="b b-green">Approved</span></td></tr>
                        <tr><td>01-Mar-26</td><td>Crew Change Procedure</td><td>Added COVID protocol update</td><td>v4.0</td><td>Crewing Manager</td><td><span className="b b-green">Approved</span></td></tr>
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
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.comms === 'notices' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'notices' }))}>Notices &amp; Circulars</button>
                      <button type="button" className={`tb ${activeTabs.comms === 'directives' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'directives' }))}>Directives</button>
                      <button type="button" className={`tb ${activeTabs.comms === 'messages' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'messages' }))}>Messages</button>
                      <button type="button" className={`tb ${activeTabs.comms === 'templates' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, comms: 'templates' }))}>Templates</button>
                    </div>
                    {activeTabs.comms === 'notices' && (
                      <div className="card">
                        <div className="ch"><h3>Notices &amp; Circulars</h3><div className="ca"><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-notice')}><i className="fa-solid fa-plus" /> Issue Notice</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Notice ID</th><th>Subject</th><th>Type</th><th>Target</th><th>Issued</th><th>Read</th><th>Priority</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>NTC-0089</td><td>Updated COVID protocols</td><td>Circular</td><td>All Vessels</td><td>28-Apr-26</td><td>38/48</td><td><span className="b b-gold">Important</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td>NTC-0088</td><td>New CBA wage rates</td><td>Notice</td><td>All Crew</td><td>25-Apr-26</td><td>1,204/2,847</td><td><span className="b b-blue">Normal</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.comms === 'directives' && (
                      <div className="card"><h3>Crewing Manager Directives</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Directive</th><th>Subject</th><th>Target</th><th>Issued</th><th>Acknowledged</th><th>Status</th></tr></thead><tbody>
                        <tr><td>DIR-0015</td><td>Updated CBA wage implementation</td><td>All Staff</td><td>25-Apr-26</td><td>8/12</td><td><span className="b b-blue">Active</span></td></tr>
                        <tr><td>DIR-0014</td><td>PSC readiness — all vessels review</td><td>Crewing Officers</td><td>20-Apr-26</td><td>4/4</td><td><span className="b b-green">Completed</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.comms === 'messages' && (
                      <div className="card"><h3>Direct Messages</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>From/To</th><th>Subject</th><th>Date</th><th>Read</th><th>Priority</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>→ Fleet Director</td><td>Q3 manning budget review</td><td>28-Apr-26</td><td><span className="b b-green">Read</span></td><td><span className="b b-blue">Normal</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                        <tr><td>← DPA</td><td>ISM audit crew documentation</td><td>27-Apr-26</td><td><span className="b b-green">Read</span></td><td><span className="b b-red">High</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-reply" /> Reply</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.comms === 'templates' && (
                      <div className="card"><h3>Message Templates</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Template</th><th>Category</th><th>Used</th><th>Last Updated</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>Crew Change Notification</td><td>Operations</td><td>142 times</td><td>01-Mar-26</td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                        <tr><td>Contract Extension Offer</td><td>HR</td><td>68 times</td><td>15-Feb-26</td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                        <tr><td>Training Enrollment</td><td>Training</td><td>89 times</td><td>01-Jan-26</td><td><button type="button" className="tbtn"><i className="fa-solid fa-pen" /></button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-reports' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-chart-pie" /> Comprehensive reporting and analytics for strategic decision-making.</CollapsibleNotice>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.reports === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'dashboard' }))}>Dashboard</button>
                      <button type="button" className={`tb ${activeTabs.reports === 'standard' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'standard' }))}>Standard Reports</button>
                      <button type="button" className={`tb ${activeTabs.reports === 'custom' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'custom' }))}>Custom Reports</button>
                      <button type="button" className={`tb ${activeTabs.reports === 'scheduled' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'scheduled' }))}>Scheduled</button>
                      <button type="button" className={`tb ${activeTabs.reports === 'kpi' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, reports: 'kpi' }))}>KPI</button>
                    </div>
                    {activeTabs.reports === 'dashboard' && (
                      <div className="row">
                        <div className="c3"><div className="card"><div className="ch"><h3>Manning Reports</h3><div className="ca" /></div><div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Fleet Manning Status</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Manning Gap Analysis</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Crew Change Summary</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Agency Performance</button></div></div></div>
                        <div className="c3"><div className="card"><div className="ch"><h3>Compliance Reports</h3><div className="ca" /></div><div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Certificate Expiry</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Flag State Compliance</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> MLC Compliance</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> PSC Deficiencies</button></div></div></div>
                        <div className="c3"><div className="card"><div className="ch"><h3>Financial Reports</h3><div className="ca" /></div><div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Crew Cost per Vessel</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Travel Budget</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Training Budget</button><button type="button" className="tbtn" style={{ width: '100%', justifyContent: 'flex-start' }}><i className="fa-solid fa-file-lines" /> Agency Fees</button></div></div></div>
                      </div>
                    )}
                    {activeTabs.reports === 'standard' && (
                      <div className="card"><h3>Standard Reports</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Report</th><th>Category</th><th>Frequency</th><th>Last Run</th><th>Format</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>Fleet Manning Status</td><td>Manning</td><td>Weekly</td><td>28-Apr-26</td><td>PDF/Excel</td><td><button type="button" className="tbtn"><i className="fa-solid fa-play" /> Run</button></td></tr>
                        <tr><td>Certificate Expiry Report</td><td>Compliance</td><td>Monthly</td><td>01-Apr-26</td><td>PDF/Excel</td><td><button type="button" className="tbtn"><i className="fa-solid fa-play" /> Run</button></td></tr>
                        <tr><td>Crew Cost per Vessel</td><td>Finance</td><td>Monthly</td><td>01-Apr-26</td><td>Excel</td><td><button type="button" className="tbtn"><i className="fa-solid fa-play" /> Run</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.reports === 'custom' && (
                      <div className="card"><h3>Custom Report Builder</h3><div style={{ fontSize: 12, marginTop: 10 }}><p style={{ color: 'var(--text2)' }}>Build custom reports with drag-and-drop fields:</p><div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}><button type="button" className="tbtn"><i className="fa-solid fa-user" /> Crew Fields</button><button type="button" className="tbtn"><i className="fa-solid fa-ship" /> Vessel Fields</button><button type="button" className="tbtn"><i className="fa-solid fa-certificate" /> Cert Fields</button><button type="button" className="tbtn"><i className="fa-solid fa-money-bill" /> Financial Fields</button></div><button type="button" className="tbtn pri" style={{ marginTop: 12 }}><i className="fa-solid fa-plus" /> Create Report</button></div></div>
                    )}
                    {activeTabs.reports === 'scheduled' && (
                      <div className="card"><h3>Scheduled Reports</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Report</th><th>Frequency</th><th>Recipients</th><th>Next Run</th><th>Format</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Weekly Manning Summary</td><td>Weekly (Mon)</td><td>CM, Fleet Dir</td><td>05-May-26</td><td>PDF</td><td><span className="b b-green">Active</span></td></tr>
                        <tr><td>Monthly Crew Cost</td><td>Monthly (1st)</td><td>CM, MD, Finance</td><td>01-Jun-26</td><td>Excel</td><td><span className="b b-green">Active</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.reports === 'kpi' && (
                      <div className="card"><h3>KPI Dashboard</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>KPI</th><th>Target</th><th>Actual</th><th>Trend</th><th>Status</th></tr></thead><tbody>
                        <tr><td>Manning Coverage</td><td>98%</td><td>96.2%</td><td><span style={{ color: '#f39c12' }}>— flat</span></td><td><span className="b b-gold">Below</span></td></tr>
                        <tr><td>Crew Change on Time</td><td>95%</td><td>92%</td><td><span style={{ color: '#2ecc71' }}>▲ improving</span></td><td><span className="b b-gold">Below</span></td></tr>
                        <tr><td>Cert Compliance</td><td>100%</td><td>99.8%</td><td><span style={{ color: '#2ecc71' }}>▲ improving</span></td><td><span className="b b-green">On Target</span></td></tr>
                        <tr><td>Budget Variance</td><td>±5%</td><td>+3.2%</td><td><span style={{ color: '#f39c12' }}>— flat</span></td><td><span className="b b-green">Within</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                  </>
                )}

                {activeScreen === 's-escalation' && (
                  <>
                    <CollapsibleNotice className="info-bar"><i className="fa-solid fa-eye" /> <strong>Strategic Oversight:</strong> Inter-portal escalation management — Crewing Manager is final escalation authority for crew-related decisions. Escalates to MD for budget overrides.</CollapsibleNotice>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                      <span className="b b-gold"><i className="fa-solid fa-crown" /> MD Director</span>
                      <span className="b b-blue"><i className="fa-solid fa-ship" /> Fleet Director</span>
                      <span className="b b-green"><i className="fa-solid fa-users" /> HR Director</span>
                      <span className="b b-orange"><i className="fa-solid fa-shield-halved" /> DPA</span>
                      <span className="b b-red"><i className="fa-solid fa-fire-extinguisher" /> Safety</span>
                      <span className="b b-purple"><i className="fa-solid fa-clipboard-check" /> QHSE</span>
                      <span className="b b-teal"><i className="fa-solid fa-gear" /> Technical</span>
                      <span className="b b-gray"><i className="fa-solid fa-anchor" /> Vessels</span>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb ${activeTabs.escalation === 'all' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'all' }))}>All</button>
                      <button type="button" className={`tb ${activeTabs.escalation === 'outgoing' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'outgoing' }))}>Outgoing</button>
                      <button type="button" className={`tb ${activeTabs.escalation === 'incoming' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'incoming' }))}>Incoming</button>
                      <button type="button" className={`tb ${activeTabs.escalation === 'pending' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'pending' }))}>Pending Action</button>
                      <button type="button" className={`tb ${activeTabs.escalation === 'resolved' ? 'active' : ''}`} onClick={() => setActiveTabs((p) => ({ ...p, escalation: 'resolved' }))}>Resolved</button>
                    </div>
                    {activeTabs.escalation === 'all' && (
                      <div className="card">
                        <div className="ch"><h3>Escalation Register</h3><div className="ca"><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-escalateup')}><i className="fa-solid fa-plus" /> New Escalation</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>ESC ID</th><th>Direction</th><th>Portal</th><th>Subject</th><th>Priority</th><th>Category</th><th>SLA</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                          <tr><td>ESC-CM→MD-0042</td><td><span className="escalation-badge esc-up"><i className="fa-solid fa-arrow-up" /> Up</span></td><td><span className="b b-gold">MD</span></td><td>Q3 Training Budget ($68K)</td><td><span className="b b-gold">Medium</span></td><td>Budget</td><td><span className="b b-green">Within</span></td><td><span className="b b-gold">Pending</span></td><td><button type="button" className="tbtn"><i className="fa-solid fa-eye" /></button></td></tr>
                          <tr><td>ESC-DPA→CM-0033</td><td><span className="escalation-badge esc-down"><i className="fa-solid fa-arrow-down" /> In</span></td><td><span className="b b-orange">DPA</span></td><td>ISM audit crew docs</td><td><span className="b b-red">High</span></td><td>Compliance</td><td><span className="b b-gold">Nearing</span></td><td><span className="b b-gold">Pending</span></td><td><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-reply" /> Respond</button></td></tr>
                          <tr><td>ESC-SAF→CM-0012</td><td><span className="escalation-badge esc-down"><i className="fa-solid fa-arrow-down" /> In</span></td><td><span className="b b-red">Safety</span></td><td>Safety training overdue</td><td><span className="b b-red">High</span></td><td>Training</td><td><span className="b b-red">Overdue</span></td><td><span className="b b-red">Overdue</span></td><td><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-reply" /> Respond</button></td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.escalation === 'outgoing' && (
                      <div className="card"><h3>Outgoing</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, marginTop: 10 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>ESC ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>To</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Subject</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Priority</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Date Sent</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>SLA</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Response</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-CM→MD-0042</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>MD Director</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Q3 Training Budget ($66K) exceeds allocation</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>High</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>05-May-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>48h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Awaiting</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-gold">Pending</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-CM→HR-0039</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>HR Director</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>CBA wage dispute — Philippine crew MV Dragon</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Medium</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>01-May-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>72h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Under review</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-blue">In Progress</span></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-CM→FD-0038</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Fleet Director</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>MV Horizon Trader Master vacancy — 3 days</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Critical</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>28-Apr-26</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>24h</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Approved temp Master</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">Resolved</span></td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.escalation === 'incoming' && (
                      <div className="card"><h3>Incoming</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>ESC ID</th><th>From</th><th>Subject</th><th>Priority</th><th>Date</th><th>SLA</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                        <tr><td>ESC-DPA→CM-0033</td><td><span className="b b-orange">DPA</span></td><td>ISM audit crew docs needed</td><td><span className="b b-red">High</span></td><td>27-Apr-26</td><td><span className="b b-gold">Nearing</span></td><td><span className="b b-gold">Pending</span></td><td><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-reply" /> Respond</button></td></tr>
                        <tr><td>ESC-SAF→CM-0012</td><td><span className="b b-red">Safety</span></td><td>Safety training overdue — 3 vessels</td><td><span className="b b-red">High</span></td><td>25-Apr-26</td><td><span className="b b-red">Overdue</span></td><td><span className="b b-red">Overdue</span></td><td><button type="button" className="tbtn pri" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-reply" /> Respond</button></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.escalation === 'pending' && (
                      <div className="card"><h3>Pending Action</h3><CmTableWrap><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, marginTop: 10 }}><tbody><tr style={{ background: 'var(--navy3)' }}><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>ESC ID</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>From</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Subject</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Days Open</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>SLA</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Priority</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Impact</th><th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Actions</th></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-DPA→CM-0033</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>DPA</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ISM audit crew documentation gaps — 4 vessels</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-red">Breach Risk</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Critical</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Fleet compliance</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-bolt" /> Act now</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-SUPT→CM-0018</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Superintendent</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Manning shortage MV Horizon — no Master candidate</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>3</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-orange">Warning</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>High</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Vessel operations</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                        <tr><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>ESC-HR→CM-0012</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>HR Director</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>MLC rest hour violations Q1 — 3 vessels</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>5</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-green">Within</span></td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Medium</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Regulatory</td><td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-eye" /> Review</button></td></tr>
                      </tbody></table></CmTableWrap></div>
                    )}
                    {activeTabs.escalation === 'resolved' && (
                      <div className="card"><h3>Resolved</h3><p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Filtered escalation view.</p></div>
                    )}
                  </>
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
                      <div className="card">
                        <div className="ch"><h3>Recent Activity</h3><div className="ca"><button type="button" className="tbtn"><i className="fa-solid fa-filter" /> Filter</button><button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button></div></div>
                        <div className="tw"><CmTableWrap><table><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Action</th><th>Module</th><th>Details</th></tr></thead><tbody>
                          <tr><td>30-Apr-26 10:42</td><td>Crewing Manager</td><td><span className="b b-brand">CM</span></td><td><span className="b b-green">Approved</span></td><td>Crew Change</td><td>CC-0034 approved for MV Pacific Star</td></tr>
                          <tr><td>30-Apr-26 10:38</td><td>Anna Kim</td><td><span className="b b-teal">CO</span></td><td><span className="b b-blue">Created</span></td><td>Crew Pool</td><td>New crew CRW-0042 added</td></tr>
                          <tr><td>30-Apr-26 10:35</td><td>Sarah Lee</td><td><span className="b b-blue">Supt</span></td><td><span className="b b-gold">Submitted</span></td><td>Crew Change</td><td>CC-0033 submitted for approval</td></tr>
                          <tr><td>30-Apr-26 10:30</td><td>System</td><td><span className="b b-purple">AI</span></td><td><span className="b b-purple">AI Match</span></td><td>AI</td><td>5 candidates matched for REQ-0042</td></tr>
                        </tbody></table></CmTableWrap></div>
                      </div>
                    )}
                    {activeTabs.audit === 'changes' && (
                      <div className="card"><h3>Change History</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Timestamp</th><th>User</th><th>Module</th><th>Field</th><th>Old Value</th><th>New Value</th></tr></thead><tbody>
                        <tr><td>30-Apr-26 10:42</td><td>Crewing Manager</td><td>Crew Change</td><td>CC-0034 Status</td><td>Pending</td><td>Approved</td></tr>
                        <tr><td>30-Apr-26 10:38</td><td>Anna Kim</td><td>Crew Pool</td><td>New Record</td><td>—</td><td>CRW-0042 created</td></tr>
                        <tr><td>30-Apr-26 10:30</td><td>Sarah Lee</td><td>Rotation</td><td>MV Dragon C/E</td><td>Extended</td><td>Find replacement</td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.audit === 'login' && (
                      <div className="card"><h3>Login History</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>IP Address</th><th>Location</th><th>Status</th></tr></thead><tbody>
                        <tr><td>30-Apr-26 08:15</td><td>Crewing Manager</td><td>CM</td><td>203.45.xx.xx</td><td>Singapore</td><td><span className="b b-green">Success</span></td></tr>
                        <tr><td>30-Apr-26 08:22</td><td>Sarah Lee</td><td>Supt</td><td>203.45.xx.xx</td><td>Singapore</td><td><span className="b b-green">Success</span></td></tr>
                        <tr><td>30-Apr-26 08:30</td><td>Anna Kim</td><td>CO</td><td>203.45.xx.xx</td><td>Singapore</td><td><span className="b b-green">Success</span></td></tr>
                      </tbody></table></CmTableWrap></div></div>
                    )}
                    {activeTabs.audit === 'export' && (
                      <div className="card"><h3>Export Logs</h3><div className="tw" style={{ marginTop: 10 }}><CmTableWrap><table><thead><tr><th>Date</th><th>User</th><th>Type</th><th>Records</th><th>Format</th><th>Size</th></tr></thead><tbody>
                        <tr><td>28-Apr-26</td><td>Crewing Manager</td><td>Crew Pool Export</td><td>2,847</td><td>Excel</td><td>1.2 MB</td></tr>
                        <tr><td>25-Apr-26</td><td>Sarah Lee</td><td>Cert Expiry Report</td><td>67</td><td>PDF</td><td>420 KB</td></tr>
                      </tbody></table></CmTableWrap></div></div>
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

                {!['s-dash', 's-account', 's-fleet-vessels', 's-approvals', 's-staff', 's-gantt', 's-crewmatrix', 's-manning', 's-manning-detail', 's-pool', 's-profile', 's-profile-detail', 's-crewchange', 's-rotation', 's-signon', 's-contract', 's-certdoc', 's-certexpiry', 's-training', 's-psc', 's-flag', 's-wage', 's-travel', 's-manningagent', 's-portagent', 's-leave', 's-medical', 's-provisions', 's-complaints', 's-discipline', 's-recruit', 's-appraisal', 's-insurance', 's-policy', 's-comms', 's-reports', 's-escalation', 's-audit', 's-settings', 's-ai-match'].includes(activeScreen) && (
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
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-clipboard-check" /> Approval Decision</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb" ref={approveModalRef}>
              <div className="fg"><label className="fl">Item Reference</label><input type="text" className="fi" readOnly value={selectedApprovalId} placeholder="Auto-filled reference ID" /></div>
              <div className="fg"><label className="fl">Decision</label><select className="fi" defaultValue="Approve"><option value="">- Select -</option><option>Approve</option><option>Approve with Conditions</option><option>Reject</option><option>Return for Revision</option><option>Escalate to MD</option></select></div>
              <div className="fg"><label className="fl">Conditions (if any)</label><textarea className="fi" rows="3" placeholder="Specify conditions for approval..." /></div>
              <div className="fg"><label className="fl">Budget Impact Acknowledged</label><select className="fi"><option value="">- Select -</option><option>Yes - Within Budget</option><option>Yes - Over Budget (Approved)</option><option>No - Escalate to MD for Budget Override</option></select></div>
              <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>Submitter Only</option><option>Submitter + Team</option><option>All Connected Portals</option></select></div>
              <div className="fg"><label className="fl">CM Remarks</label><textarea className="fi" rows="3" placeholder="Crewing Manager remarks..." /></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri" type="button" onClick={handleApprovalSave}><i className="fa-solid fa-save" /> Save</button></div></div></div>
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
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-table-cells" /> Define / Edit Crew Matrix</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Vessel</label><select className="fi"><option value="">- Select -</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option><option>New Vessel</option></select></div><div className="fg"><label className="fl">Vessel Type</label><select className="fi"><option value="">- Select -</option><option>Bulk Carrier</option><option>Tanker</option><option>Container</option><option>LNG</option><option>LPG</option><option>Offshore</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Shipowner</label><input type="text" className="fi" placeholder="Shipowner name" /></div><div className="fg"><label className="fl">Flag State</label><input type="text" className="fi" placeholder="Flag state" /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Officers Required</label><input type="number" className="fi" placeholder="Count" /></div><div className="fg"><label className="fl">Ratings Required</label><input type="number" className="fi" placeholder="Count" /></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Monthly Budget (USD)</label><input type="number" className="fi" placeholder="Total crew budget" /></div><div className="fg"><label className="fl">Matrix Version</label><input type="text" className="fi" placeholder="e.g. v3.2" /></div></div>
              <div className="fg"><label className="fl">Position Breakdown</label><textarea className="fi" rows="3" placeholder="Master x1, C/O x1, 2/O x1..." /></div>
              <div className="fg"><label className="fl">Special Requirements</label><textarea className="fi" rows="3" placeholder="DP certification, flag endorsements..." /></div>
              <div className="fg"><label className="fl">Upload Agreement</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
              <div className="fg"><label className="fl">Agreed with Shipowner</label><select className="fi"><option value="">- Select -</option><option>Yes - Agreed</option><option>No - Pending Agreement</option><option>Sent for Review</option><option>Requires Revision</option></select></div>
              <div className="fg"><label className="fl">Notify</label><select className="fi"><option value="">- Select -</option><option>Shipowner Only</option><option>Shipowner + Fleet Director</option><option>Shipowner + HR</option><option>All Connected Portals</option></select></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
          )}

          {openModal === 'm-policy' && (
            <div className="modal-overlay open"><div className="modal"><div className="mh"><h2><i className="fa-solid fa-book" /> Create / Edit Policy</h2><button className="mx" onClick={() => setOpenModal('')}><i className="fa-solid fa-xmark" /></button></div><div className="mb">
              <div className="form-row"><div className="fg"><label className="fl">Policy Title</label><input type="text" className="fi" placeholder="Policy title" /></div><div className="fg"><label className="fl">Policy ID</label><input type="text" className="fi" placeholder="POL-XXX" /></div></div>
              <div className="fg"><label className="fl">Category</label><select className="fi"><option value="">- Select -</option><option>Recruitment</option><option>Operations</option><option>Compliance</option><option>Safety</option><option>Training</option><option>Agencies</option><option>General</option></select></div>
              <div className="form-row"><div className="fg"><label className="fl">Version</label><input type="text" className="fi" placeholder="e.g. v3.2" /></div><div className="fg"><label className="fl">Effective Date</label><input type="date" className="fi" /></div></div>
              <div className="fg"><label className="fl">Review Date</label><input type="date" className="fi" /></div>
              <div className="fg"><label className="fl">Policy Content</label><textarea className="fi" rows="3" placeholder="Policy content / summary..." /></div>
              <div className="fg"><label className="fl">Upload Document</label><input type="file" className="fi" style={{ padding: 8 }} /></div>
              <div className="fg"><label className="fl">Distribution</label><select className="fi"><option value="">- Select -</option><option>All Junior Staff</option><option>Crewing Superintendents Only</option><option>All Staff + Vessels</option><option>All Staff + Connected Portals</option></select></div>
            </div><div className="mf"><button className="tbtn" onClick={() => setOpenModal('')}>Cancel</button><button className="tbtn pri"><i className="fa-solid fa-save" /> Save</button></div></div></div>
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
        </CmPagerContext.Provider>
      </div>
    </div>
  );
};

export default CrewingManagerPortalDashboard;
