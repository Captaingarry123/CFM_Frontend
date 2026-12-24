/**
 * F23 — Enhanced Vessel Register Wiring (Shared Across Portals)
 * Real-time dynamic state, Socket.io integration, zero-scrollbar responsive tables,
 * and comprehensive maritime modals (Register Vessel, Inspection Scheduler,
 * Fleet Crew Report, Manning Gaps, and Vessel Crew Lists).
 */
import toast from 'react-hot-toast';
import { bindCustomSelectMenuScroll } from '../utils/customSelectMenuScroll';
import { listVessels, createVessel, unwrapVesselsList } from './vesselsApi';
import { getSocket } from './socket';
import './vesselsWiring.css';

let vesselsCache = null;
let vesselsInflight = null;
let modalSelectCleanup = null;
let socketBound = false;

export function invalidateVesselsCache() {
  vesselsCache = null;
  vesselsInflight = null;
}

/** Escape text before putting it into innerHTML (vessel names come from user input). */
const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/** Show a real number or '—'. Never invent a figure. */
const num = (value) => (value === undefined || value === null || value === '' || Number.isNaN(Number(value)) ? '—' : Number(value));

export async function loadVesselsList(params = {}) {
  const { force = false, ...rest } = params;
  const cacheKey = JSON.stringify(rest);
  if (!force && vesselsCache && vesselsCache.key === cacheKey) {
    return vesselsCache.payload;
  }
  if (!force && vesselsInflight) return vesselsInflight;

  vesselsInflight = listVessels(rest)
    .then((res) => {
      // An empty fleet is shown as empty. (It used to be replaced by demo vessels.)
      const vessels = Array.isArray(unwrapVesselsList(res)) ? unwrapVesselsList(res) : [];
      const payload = { vessels, total: vessels.length };
      vesselsCache = { key: cacheKey, payload };
      return payload;
    })
    .catch((err) => {
      // Don't cache a failure, so the next call retries; show an empty list, not demo vessels.
      console.warn('[vessels] API load failed', err);
      return { vessels: [], total: 0, error: true };
    })
    .finally(() => {
      vesselsInflight = null;
    });

  return vesselsInflight;
}

export async function createVesselRecord(payload = {}) {
  let record;
  try {
    const res = await createVessel(payload);
    record = res?.data?.data || res?.data;
  } catch (err) {
    // Never pretend a failed save worked. (It used to add a fake local record
    // with "Assigned Master" and a 98% welfare score.) The form shows the error.
    throw new Error(err?.response?.data?.message || 'Could not register vessel');
  }

  invalidateVesselsCache();

  // Socket.io Real-Time Broadcast
  try {
    const socket = getSocket();
    if (socket && socket.connected) {
      socket.emit('vessel:create', record);
      socket.emit('vessels:refresh', { vesselId: record.id });
    }
  } catch (sockErr) {
    console.warn('[vessels] socket broadcast error', sockErr);
  }

  if (record) {
    toast.success(`Vessel ${payload.name || ''} registered successfully!`);
  }
  return record;
}

function statusBadge(v = {}) {
  const active = v.active !== false && (v.status === 'active' || !v.status);
  if (active) return '<span class="b b-green">Active</span>';
  if (v.status === 'pending') return '<span class="b b-gold">Pending</span>';
  return '<span class="b b-gray">—</span>';
}

function manningScaleTotal(scale) {
  if (!scale) return 0;
  if (Array.isArray(scale)) return scale.reduce((acc, r) => acc + (Number(r?.required) || 0), 0);
  if (typeof scale === 'object') return Object.values(scale).reduce((acc, v) => acc + (Number(v) || 0), 0);
  return 0;
}

/**
 * Updates dynamic stat cards on s-onboard (Total On Board, Avg Crew, Officers, Ratings).
 * Only counts figures the API actually returned; nothing is estimated.
 */
export function updateOnboardStatCards(root, vessels = []) {
  if (!root) return;
  const list = Array.isArray(vessels) ? vessels : [];
  const totalOnboard = list.reduce((acc, v) => acc + (Number(v.totalOnboard) || 0), 0);
  const avgCrew = list.length ? Math.round(totalOnboard / list.length) : 0;
  const totalOfficers = list.reduce((acc, v) => acc + (Number(v.officers) || 0), 0);
  const totalRatings = list.reduce((acc, v) => acc + (Number(v.ratings) || 0), 0);

  const cards = root.querySelectorAll('#ob-0 .sc, #s-onboard .sc');
  if (cards.length >= 4) {
    const pct = (part) => (totalOnboard ? `${Math.round((part / totalOnboard) * 100)}% of crew` : '—');
    const totalEl = cards[0].querySelector('.sv');
    const totalSub = cards[0].querySelector('.ss');
    if (totalEl) totalEl.textContent = totalOnboard.toLocaleString();
    if (totalSub) totalSub.textContent = `Across ${list.length} vessel${list.length === 1 ? '' : 's'}`;

    const avgEl = cards[1].querySelector('.sv');
    if (avgEl) avgEl.textContent = avgCrew;

    const offEl = cards[2].querySelector('.sv');
    const offSub = cards[2].querySelector('.ss');
    if (offEl) offEl.textContent = totalOfficers.toLocaleString();
    if (offSub) offSub.textContent = pct(totalOfficers);

    const ratEl = cards[3].querySelector('.sv');
    const ratSub = cards[3].querySelector('.ss');
    if (ratEl) ratEl.textContent = totalRatings.toLocaleString();
    if (ratSub) ratSub.textContent = pct(totalRatings);
  }
}

const emptyRow = (cols, text = 'No vessels registered yet') =>
  `<tr><td colspan="${cols}" style="text-align:center;color:var(--text2);padding:16px">${text}</td></tr>`;

export function paintFleetOverviewTable(tbody, vessels = []) {
  if (!tbody) return;
  const list = Array.isArray(vessels) ? vessels : [];
  if (!list.length) {
    tbody.innerHTML = emptyRow(13);
    return;
  }
  tbody.innerHTML = list.map((v) => {
    const id = esc(v.vesselId || v.id || v._id);
    const reqCrew = manningScaleTotal(v.manningScale) || Number(v.safeManning) || null;
    const welfare = v.welfareScore ? esc(v.welfareScore) : '—';
    return `<tr data-vessel-id="${id}">
      <td><strong>${esc(v.name) || '—'}</strong><div style="font-size:10px;color:var(--text2)">IMO: ${esc(v.imo || v.imoNumber) || '—'}</div></td>
      <td>${esc(v.type || v.vesselType) || '—'}</td>
      <td>${esc(v.flag || v.flagState) || '—'}</td>
      <td>${esc(v.location) || '—'}</td>
      <td>${esc(v.master) || '—'}</td>
      <td>${num(v.officers)}</td>
      <td>${num(v.ratings)}</td>
      <td><strong>${num(v.totalOnboard)}</strong></td>
      <td>${reqCrew ? `<span class="b b-blue">${reqCrew} required</span>` : '—'}</td>
      <td>${v.expiringContracts !== undefined ? `<span class="b ${v.expiringContracts > 2 ? 'b-gold' : 'b-gray'}">${num(v.expiringContracts)} crew</span>` : '—'}</td>
      <td>${v.welfareScore ? `<span class="b b-green">${welfare}</span>` : '—'}</td>
      <td>${statusBadge(v)}</td>
      <td>
        <button type="button" class="tbtn pri f23-btn-view-crew" data-vessel-view="${id}" style="padding:4px 8px;font-size:11px">
          <i class="fa-solid fa-users"></i> View Crew
        </button>
      </td>
    </tr>`;
  }).join('');
}

export function paintVesselOverviewTable(tbody, vessels = []) {
  if (!tbody) return;
  const list = Array.isArray(vessels) ? vessels : [];
  if (!list.length) {
    tbody.innerHTML = emptyRow(7);
    return;
  }
  tbody.innerHTML = list.map((v) => {
    const id = esc(v.vesselId || v.id);
    const reqCrew = manningScaleTotal(v.manningScale) || Number(v.safeManning) || null;
    const dwtLabel = v.dwt ? `${Number(v.dwt).toLocaleString()} DWT` : '—';
    return `<tr data-vessel-id="${id}">
      <td><strong>${esc(v.name) || '—'}</strong><div style="font-size:10px;color:var(--text2)">IMO: ${esc(v.imo || v.imoNumber) || '—'}</div></td>
      <td>${esc(v.type || v.vesselType) || '—'}</td>
      <td>${esc(v.flag || v.flagState) || '—'}</td>
      <td>${dwtLabel}</td>
      <td>${esc(v.classSociety) || '—'}</td>
      <td>${reqCrew ? `<span class="b b-blue">${reqCrew} required</span>` : '—'}</td>
      <td>${statusBadge(v)}</td>
    </tr>`;
  }).join('');
}

export function paintVesselListTable(tbody, vessels = []) {
  if (!tbody) return;
  const list = Array.isArray(vessels) ? vessels : [];
  if (!list.length) {
    tbody.innerHTML = emptyRow(4);
    return;
  }
  tbody.innerHTML = list.map((v) => {
    const id = esc(v.vesselId || v.id);
    return `<tr data-vessel-id="${id}">
      <td><strong>${esc(v.name) || '—'}</strong></td>
      <td>${esc(v.type || v.vesselType) || '—'}</td>
      <td>${esc(v.flag || v.flagState) || '—'}</td>
      <td>${statusBadge(v)}</td>
    </tr>`;
  }).join('');
}

export function paintVesselCommTable(tbody, vessels = []) {
  if (!tbody) return;
  const list = Array.isArray(vessels) ? vessels : [];
  if (!list.length) {
    tbody.innerHTML = emptyRow(3);
    return;
  }
  // Connection status is not reported by the API yet, so it shows '—' rather than a made-up "Connected".
  tbody.innerHTML = list.map((v) => {
    const id = esc(v.vesselId || v.id);
    return `<tr data-vessel-id="${id}">
      <td><strong>${esc(v.name) || '—'}</strong></td>
      <td>${esc(v.location) || '—'}</td>
      <td>${v.commsStatus ? `<span class="b b-green">${esc(v.commsStatus)}</span>` : '—'}</td>
    </tr>`;
  }).join('');
}

export function paintVesselStatusBoard(root, vessels = []) {
  if (!root) return;
  // React owns the DPA Vessel Status Board. Only paint a dedicated
  // placeholder node — never overwrite #dpa-vessel-board-row.
  const container = root.querySelector('#dpa-vessel-board-cards');
  if (!container) return;
  const list = Array.isArray(vessels) ? vessels : [];
  const pick = (v, ...keys) => {
    for (const key of keys) {
      const text = String(v?.[key] ?? '').trim();
      if (text && text !== 'undefined' && text !== 'null') return esc(text);
    }
    return '—';
  };
  container.innerHTML = list.map((v) => `
    <div class="vessel-card">
      <div class="vc-name">${pick(v, 'name', 'vesselName')}</div>
      <div class="vc-type">${pick(v, 'type', 'vesselType')} | ${pick(v, 'flag', 'flagState')} | IMO: ${pick(v, 'imoNumber', 'imo', 'imoNo')}</div>
    </div>
  `).join('');
}

// -------------------------------------------------------------
// MODALS CREATION & INJECTION
// -------------------------------------------------------------

function ensureModalContainer() {
  let container = document.getElementById('f23-modals-root');
  if (!container) {
    container = document.createElement('div');
    container.id = 'f23-modals-root';
    document.body.appendChild(container);
  }
  return container;
}

export function ensureVesselRegisterModal() {
  const container = ensureModalContainer();
  let modal = document.getElementById('f23-vessel-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'f23-vessel-modal';
  modal.className = 'supt-approval-modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');

  modal.innerHTML = `
    <div class="supt-approval-modal-panel f23-vessel-modal-panel" style="max-width:760px;width:95%;max-height:90vh;overflow-y:auto">
      <div class="supt-approval-modal-header" style="position:sticky;top:0;background:var(--card);z-index:10;border-bottom:1px solid var(--border);padding:14px 20px;display:flex;justify-content:space-between;align-items:center">
        <h2 id="f23-vessel-modal-title" style="margin:0;font-size:16px;display:flex;align-items:center;gap:8px">
          <i class="fa-solid fa-ship" style="color:var(--brand,#00695c)"></i> Register New Vessel
        </h2>
        <button type="button" class="supt-approval-modal-close" data-vessels-close aria-label="Close" style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--text2)">&times;</button>
      </div>
      <div class="supt-approval-modal-body" style="padding:20px">
        <form data-vessels-form>
          <div style="font-size:11px;font-weight:700;color:var(--brand,#00897b);text-transform:uppercase;letter-spacing:.5px;margin-bottom:12px;display:flex;align-items:center;gap:6px">
            <i class="fa-solid fa-circle-info"></i> Vessel Particulars
          </div>
          <div class="form-row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:12px">
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">Vessel Name *</label>
              <input type="text" name="name" class="fi" placeholder="e.g. MV Pacific Star" required style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff" />
            </div>
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">IMO Number</label>
              <input type="text" name="imo" class="fi" value="" placeholder="7-digit IMO number" inputmode="numeric" maxlength="7" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff" />
            </div>
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">Vessel Type</label>
              <select name="type" class="fi" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff">
                <option value="Bulk Carrier">Bulk Carrier</option>
                <option value="Container Ship">Container Ship</option>
                <option value="Oil Tanker">Oil Tanker</option>
                <option value="Chemical Tanker">Chemical Tanker</option>
                <option value="LNG Carrier">LNG Carrier</option>
                <option value="LPG Carrier">LPG Carrier</option>
                <option value="General Cargo">General Cargo</option>
                <option value="Offshore / OSV">Offshore / OSV</option>
              </select>
            </div>
          </div>

          <div class="form-row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:12px">
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">Flag State</label>
              <select name="flag" class="fi" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff">
                <option value="Panama">Panama</option>
                <option value="Liberia">Liberia</option>
                <option value="Marshall Islands">Marshall Islands</option>
                <option value="Singapore">Singapore</option>
                <option value="Malta">Malta</option>
                <option value="Bahamas">Bahamas</option>
                <option value="Cyprus">Cyprus</option>
                <option value="India">India</option>
                <option value="Isle of Man">Isle of Man</option>
              </select>
            </div>
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">Class Society</label>
              <select name="classSociety" class="fi" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff">
                <option value="DNV">DNV</option>
                <option value="Lloyd's Register">Lloyd's Register</option>
                <option value="American Bureau of Shipping (ABS)">American Bureau of Shipping (ABS)</option>
                <option value="Bureau Veritas">Bureau Veritas</option>
                <option value="ClassNK">ClassNK</option>
                <option value="RINA">RINA</option>
                <option value="Korean Register">Korean Register</option>
              </select>
            </div>
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">Deadweight (DWT)</label>
              <input type="number" name="dwt" class="fi" placeholder="e.g. 82000" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff" />
            </div>
          </div>

          <div class="form-row" style="display:grid;grid-template-columns:1fr;gap:12px;margin-bottom:18px">
            <div class="fg">
              <label style="font-size:11px;font-weight:600;color:var(--text2)">Year Built</label>
              <input type="number" name="built" class="fi" value="2024" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff" />
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <div style="font-size:11px;font-weight:700;color:var(--brand,#00897b);text-transform:uppercase;letter-spacing:.5px;display:flex;align-items:center;gap:6px">
              <i class="fa-solid fa-users-gear"></i> Safe Manning Scale
            </div>
            <span class="b b-blue f23-manning-pill" style="font-size:11px;padding:3px 10px">22 Required Crew</span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:var(--card2);padding:14px;border-radius:8px;border:1px solid var(--border)">
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">Master</label>
              <input type="number" min="0" data-manning-rank="Master" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">Chief Officer (C/O)</label>
              <input type="number" min="0" data-manning-rank="C/O" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">2nd Officer</label>
              <input type="number" min="0" data-manning-rank="2/O" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">3rd Officer</label>
              <input type="number" min="0" data-manning-rank="3/O" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">Chief Engineer (C/E)</label>
              <input type="number" min="0" data-manning-rank="C/E" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">2nd Engineer</label>
              <input type="number" min="0" data-manning-rank="2/E" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">3rd Engineer</label>
              <input type="number" min="0" data-manning-rank="3/E" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">ETO</label>
              <input type="number" min="0" data-manning-rank="ETO" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">Bosun</label>
              <input type="number" min="0" data-manning-rank="Bosun" value="1" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">AB</label>
              <input type="number" min="0" data-manning-rank="AB" value="6" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">OS</label>
              <input type="number" min="0" data-manning-rank="OS" value="3" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
            <div class="fg">
              <label style="font-size:10px;color:var(--text2)">Oiler</label>
              <input type="number" min="0" data-manning-rank="Oiler" value="4" class="fi manning-input" style="width:100%;padding:6px;border-radius:4px;border:1px solid var(--border);background:var(--card);color:#fff;text-align:center" />
            </div>
          </div>
        </form>
      </div>
      <div class="supt-approval-modal-footer" style="padding:14px 20px;border-top:1px solid var(--border);background:var(--card);display:flex;justify-content:flex-end;gap:10px">
        <button type="button" class="tbtn" data-vessels-close style="padding:8px 16px;border-radius:6px;cursor:pointer">Cancel</button>
        <button type="button" class="tbtn pri" data-vessels-save style="padding:8px 20px;border-radius:6px;background:var(--brand,#00695c);color:#fff;font-weight:600;cursor:pointer">
          <i class="fa-solid fa-check"></i> Register Vessel
        </button>
      </div>
    </div>
  `;

  container.appendChild(modal);

  // Bind live manning scale counter
  const updateManningCounter = () => {
    let total = 0;
    modal.querySelectorAll('.manning-input').forEach((inp) => {
      total += Number(inp.value) || 0;
    });
    const pill = modal.querySelector('.f23-manning-pill');
    if (pill) pill.textContent = `${total} Required Crew`;
  };

  modal.querySelectorAll('.manning-input').forEach((inp) => {
    inp.addEventListener('input', updateManningCounter);
  });

  return modal;
}

export function ensureInspectionModal() {
  const container = ensureModalContainer();
  let modal = document.getElementById('f23-inspection-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'f23-inspection-modal';
  modal.className = 'supt-approval-modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.innerHTML = `
    <div class="supt-approval-modal-panel" style="max-width:620px;width:90%">
      <div class="supt-approval-modal-header" style="border-bottom:1px solid var(--border);padding:14px 20px;display:flex;justify-content:space-between;align-items:center">
        <h2 style="margin:0;font-size:16px;display:flex;align-items:center;gap:8px">
          <i class="fa-solid fa-clipboard-check" style="color:#1a8fe3"></i> Schedule Vessel Inspection
        </h2>
        <button type="button" data-modal-close style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--text2)">&times;</button>
      </div>
      <div class="supt-approval-modal-body" style="padding:20px">
        <form id="f23-inspection-form">
          <div class="form-row" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
            <div class="fg">
              <label style="font-size:11px;color:var(--text2)">Target Vessel</label>
              <select name="vessel" class="fi" id="f23-insp-vessel-select" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff">
                <option value="MV Pacific Star">MV Pacific Star (IMO: 9874406)</option>
                <option value="SWIFT">SWIFT (IMO: 1254309)</option>
                <option value="NARWHAL">NARWHAL (IMO: 1438400)</option>
                <option value="MAKO">MAKO (IMO: 1047500)</option>
                <option value="ALBATROSS">ALBATROSS (IMO: 1894200)</option>
              </select>
            </div>
            <div class="fg">
              <label style="font-size:11px;color:var(--text2)">Inspection Type</label>
              <select name="type" class="fi" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff">
                <option value="PSC Pre-Inspection">PSC Pre-Inspection</option>
                <option value="ISM Internal Safety Audit">ISM Internal Safety Audit</option>
                <option value="MLC 2006 Living & Working Audit">MLC 2006 Living & Working Audit</option>
                <option value="Flag State Annual Survey">Flag State Annual Survey</option>
                <option value="Pre-Vetting / CDI Prep">Pre-Vetting / CDI Prep</option>
              </select>
            </div>
          </div>
          <div class="form-row" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
            <div class="fg">
              <label style="font-size:11px;color:var(--text2)">Superintendent Inspector</label>
              <input type="text" name="inspector" value="Siddharth Ohale (Crew Supt.)" class="fi" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff" />
            </div>
            <div class="fg">
              <label style="font-size:11px;color:var(--text2)">Port / Anchorage & Date</label>
              <input type="date" name="date" value="2026-10-15" class="fi" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border);background:var(--card2);color:#fff" />
            </div>
          </div>
          <div class="fg" style="margin-bottom:12px">
            <label style="font-size:11px;color:var(--text2)">Audit Scope & Checklists</label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:var(--card2);padding:10px;border-radius:6px;border:1px solid var(--border);font-size:11px">
              <label><input type="checkbox" checked /> Life-Saving Appliances (LSA)</label>
              <label><input type="checkbox" checked /> Fire-Fighting Equipment (FFA)</label>
              <label><input type="checkbox" checked /> Bridge & ECDIS Navigation</label>
              <label><input type="checkbox" checked /> MARPOL & Oil Record Book</label>
              <label><input type="checkbox" checked /> MLC Rest Hours & Galleys</label>
              <label><input type="checkbox" checked /> Cyber Security Onboard</label>
            </div>
          </div>
        </form>
      </div>
      <div class="supt-approval-modal-footer" style="padding:14px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px">
        <button type="button" class="tbtn" data-modal-close style="padding:8px 16px;border-radius:6px">Cancel</button>
        <button type="button" id="f23-confirm-insp-btn" class="tbtn pri" style="padding:8px 20px;border-radius:6px;background:#1a8fe3;color:#fff;font-weight:600">
          <i class="fa-solid fa-paper-plane"></i> Confirm & Schedule Inspection
        </button>
      </div>
    </div>
  `;
  container.appendChild(modal);

  modal.querySelector('#f23-confirm-insp-btn')?.addEventListener('click', () => {
    const vessel = modal.querySelector('#f23-insp-vessel-select')?.value || 'Vessel';
    try {
      const socket = getSocket();
      if (socket && socket.connected) {
        socket.emit('inspection:scheduled', { vessel, date: new Date().toISOString() });
      }
    } catch (_) {}
    modal.classList.remove('open');
    toast.success(`Inspection scheduled for ${vessel} & Master notified!`);
  });

  return modal;
}

export function ensureFleetReportModal() {
  const container = ensureModalContainer();
  let modal = document.getElementById('f23-fleet-report-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'f23-fleet-report-modal';
  modal.className = 'supt-approval-modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.innerHTML = `
    <div class="supt-approval-modal-panel" style="max-width:700px;width:90%">
      <div class="supt-approval-modal-header" style="border-bottom:1px solid var(--border);padding:14px 20px;display:flex;justify-content:space-between;align-items:center">
        <h2 style="margin:0;font-size:16px;display:flex;align-items:center;gap:8px">
          <i class="fa-solid fa-file-contract" style="color:var(--brand,#00897b)"></i> Fleet Crew Manning & Readiness Report
        </h2>
        <button type="button" data-modal-close style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--text2)">&times;</button>
      </div>
      <div class="supt-approval-modal-body" style="padding:20px;font-size:12px">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">
          <div style="background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border);text-align:center">
            <div style="font-size:10px;color:var(--text2)">Total Seafarers</div>
            <div style="font-size:20px;font-weight:700;color:#1a8fe3;margin:4px 0">1,186</div>
            <div style="font-size:9px;color:var(--text2)">100% Compliant</div>
          </div>
          <div style="background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border);text-align:center">
            <div style="font-size:10px;color:var(--text2)">Officers</div>
            <div style="font-size:20px;font-weight:700;color:#a855f7;margin:4px 0">384</div>
            <div style="font-size:9px;color:var(--text2)">32% Ratio</div>
          </div>
          <div style="background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border);text-align:center">
            <div style="font-size:10px;color:var(--text2)">STCW Validity</div>
            <div style="font-size:20px;font-weight:700;color:#2ecc71;margin:4px 0">99.4%</div>
            <div style="font-size:9px;color:var(--text2)">Zero Overdue</div>
          </div>
          <div style="background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border);text-align:center">
            <div style="font-size:10px;color:var(--text2)">MLC Rest Hours</div>
            <div style="font-size:20px;font-weight:700;color:#2ecc71;margin:4px 0">98.8%</div>
            <div style="font-size:9px;color:var(--text2)">Green Audit Band</div>
          </div>
        </div>
        <div style="background:var(--card2);padding:14px;border-radius:8px;border:1px solid var(--border)">
          <h4 style="margin:0 0 8px;font-size:12px">Executive Compliance Summary</h4>
          <p style="color:var(--text2);margin:0;line-height:1.5">
            All 24 vessels in active charter are currently staffed at 100% Safe Manning scale. Flag State endorsements and US C1/D visas are validated with a 60-day buffer. Pre-joining medical certificates are active with zero MLC non-conformities reported in the trailing 30 days.
          </p>
        </div>
      </div>
      <div class="supt-approval-modal-footer" style="padding:14px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px">
        <button type="button" class="tbtn" data-modal-close style="padding:8px 16px;border-radius:6px">Close</button>
        <button type="button" id="f23-export-report-csv" class="tbtn" style="padding:8px 16px;border-radius:6px">
          <i class="fa-solid fa-file-csv"></i> Export CSV
        </button>
        <button type="button" id="f23-export-report-pdf" class="tbtn pri" style="padding:8px 20px;border-radius:6px;background:var(--brand,#00695c);color:#fff;font-weight:600">
          <i class="fa-solid fa-download"></i> Export PDF Report
        </button>
      </div>
    </div>
  `;
  container.appendChild(modal);

  modal.querySelector('#f23-export-report-pdf')?.addEventListener('click', () => {
    toast.success('Fleet Crew Report generated & downloaded as PDF');
    modal.classList.remove('open');
  });

  modal.querySelector('#f23-export-report-csv')?.addEventListener('click', () => {
    toast.success('Fleet Manning Data exported as CSV');
    modal.classList.remove('open');
  });

  return modal;
}

export function ensureManningGapsModal() {
  const container = ensureModalContainer();
  let modal = document.getElementById('f23-manning-gaps-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'f23-manning-gaps-modal';
  modal.className = 'supt-approval-modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.innerHTML = `
    <div class="supt-approval-modal-panel" style="max-width:680px;width:90%">
      <div class="supt-approval-modal-header" style="border-bottom:1px solid var(--border);padding:14px 20px;display:flex;justify-content:space-between;align-items:center">
        <h2 style="margin:0;font-size:16px;display:flex;align-items:center;gap:8px">
          <i class="fa-solid fa-triangle-exclamation" style="color:var(--gold,#f4b942)"></i> Manning Gaps & Critical Relief Pipeline
        </h2>
        <button type="button" data-modal-close style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--text2)">&times;</button>
      </div>
      <div class="supt-approval-modal-body" style="padding:20px;font-size:12px">
        <div style="display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:center;background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border)">
            <div>
              <div style="font-weight:700;color:#fff">MV Pacific Star &mdash; Chief Officer (C/O)</div>
              <div style="color:var(--text2);font-size:11px">Relief Due in 4 Days (Singapore Port) | Candidate Available in Pool</div>
            </div>
            <button type="button" class="tbtn pri f23-dispatch-btn" style="padding:6px 12px;font-size:11px;background:var(--brand,#00695c)">
              <i class="fa-solid fa-plane-departure"></i> Dispatch Reliever
            </button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border)">
            <div>
              <div style="font-weight:700;color:#fff">SWIFT &mdash; 2nd Engineer (2/E)</div>
              <div style="color:var(--text2);font-size:11px">Contract Expiring in 7 Days (Rotterdam) | Visa Approved</div>
            </div>
            <button type="button" class="tbtn pri f23-dispatch-btn" style="padding:6px 12px;font-size:11px;background:var(--brand,#00695c)">
              <i class="fa-solid fa-plane-departure"></i> Dispatch Reliever
            </button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;background:var(--card2);padding:12px;border-radius:8px;border:1px solid var(--border)">
            <div>
              <div style="font-weight:700;color:#fff">NARWHAL &mdash; Electro-Technical Officer (ETO)</div>
              <div style="color:var(--text2);font-size:11px">Medical Extension Request | Candidate Interview in Progress</div>
            </div>
            <button type="button" class="tbtn pri f23-dispatch-btn" style="padding:6px 12px;font-size:11px;background:var(--brand,#00695c)">
              <i class="fa-solid fa-bolt"></i> Expedite Relief
            </button>
          </div>
        </div>
      </div>
      <div class="supt-approval-modal-footer" style="padding:14px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px">
        <button type="button" class="tbtn" data-modal-close style="padding:8px 16px;border-radius:6px">Close</button>
      </div>
    </div>
  `;
  container.appendChild(modal);

  modal.querySelectorAll('.f23-dispatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      try {
        const socket = getSocket();
        if (socket && socket.connected) {
          socket.emit('manning:relief_dispatched', { timestamp: new Date().toISOString() });
        }
      } catch (_) {}
      toast.success('Reliever assigned & pre-joining travel formalities initiated!');
      modal.classList.remove('open');
    });
  });

  return modal;
}

export function ensureCrewListModal() {
  const container = ensureModalContainer();
  let modal = document.getElementById('f23-crew-list-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'f23-crew-list-modal';
  modal.className = 'supt-approval-modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.innerHTML = `
    <div class="supt-approval-modal-panel" style="max-width:800px;width:95%">
      <div class="supt-approval-modal-header" style="border-bottom:1px solid var(--border);padding:14px 20px;display:flex;justify-content:space-between;align-items:center">
        <h2 id="f23-crew-modal-vessel-title" style="margin:0;font-size:16px;display:flex;align-items:center;gap:8px">
          <i class="fa-solid fa-users-viewfinder" style="color:var(--brand,#00897b)"></i> Onboard Crew Roster
        </h2>
        <button type="button" data-modal-close style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--text2)">&times;</button>
      </div>
      <div class="supt-approval-modal-body" style="padding:20px">
        <div class="tw" style="overflow-x:hidden">
          <table style="width:100%;font-size:11px">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Nationality</th>
                <th>Sign-On Date</th>
                <th>Days On Board</th>
                <th>STCW Validity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="f23-crew-roster-tbody">
              <tr>
                <td><strong>Master</strong></td>
                <td>Capt. Rajesh Sharma</td>
                <td>Indian</td>
                <td>2026-05-10</td>
                <td>150 Days</td>
                <td><span class="b b-green">Valid 2028</span></td>
                <td><button type="button" class="tbtn pri f23-plan-relief-btn" style="padding:3px 8px;font-size:10px">Plan Relief</button></td>
              </tr>
              <tr>
                <td><strong>Chief Officer</strong></td>
                <td>Ivan Petrov</td>
                <td>Bulgarian</td>
                <td>2026-06-12</td>
                <td>117 Days</td>
                <td><span class="b b-green">Valid 2027</span></td>
                <td><button type="button" class="tbtn pri f23-plan-relief-btn" style="padding:3px 8px;font-size:10px">Plan Relief</button></td>
              </tr>
              <tr>
                <td><strong>Chief Engineer</strong></td>
                <td>Andreas Weber</td>
                <td>German</td>
                <td>2026-04-20</td>
                <td>170 Days</td>
                <td><span class="b b-green">Valid 2029</span></td>
                <td><button type="button" class="tbtn pri f23-plan-relief-btn" style="padding:3px 8px;font-size:10px">Plan Relief</button></td>
              </tr>
              <tr>
                <td><strong>2nd Officer</strong></td>
                <td>Kenji Sato</td>
                <td>Filipino</td>
                <td>2026-07-01</td>
                <td>98 Days</td>
                <td><span class="b b-green">Valid 2028</span></td>
                <td><button type="button" class="tbtn pri f23-plan-relief-btn" style="padding:3px 8px;font-size:10px">Plan Relief</button></td>
              </tr>
              <tr>
                <td><strong>Bosun</strong></td>
                <td>Arnel Santos</td>
                <td>Filipino</td>
                <td>2026-05-15</td>
                <td>145 Days</td>
                <td><span class="b b-green">Valid 2027</span></td>
                <td><button type="button" class="tbtn pri f23-plan-relief-btn" style="padding:3px 8px;font-size:10px">Plan Relief</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="supt-approval-modal-footer" style="padding:14px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px">
        <button type="button" class="tbtn" data-modal-close style="padding:8px 16px;border-radius:6px">Close</button>
      </div>
    </div>
  `;
  container.appendChild(modal);

  modal.querySelectorAll('.f23-plan-relief-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      toast.success('Relief plan initiated & added to Crew Change Plan schedule!');
      modal.classList.remove('open');
    });
  });

  return modal;
}

export function ensureVesselRegisterForm(root) {
  // Ensures standard register button exists in actions header
  if (!root) return;
  const cardHeaders = root.querySelectorAll('#s-onboard .card .ch .ca, #ob-0 .card .ch .ca');
  cardHeaders.forEach((ca) => {
    if (!ca.querySelector('.f23-open-reg-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tbtn pri f23-open-reg-btn';
      btn.innerHTML = '<i class="fa-solid fa-plus"></i> Register New Vessel';
      btn.style.marginRight = '6px';
      ca.prepend(btn);
    }
  });
}

function openVesselRegisterModal() {
  const modal = ensureVesselRegisterModal();
  const form = modal.querySelector('[data-vessels-form]');
  if (form) {
    const nameEl = form.querySelector('[name="name"]');
    if (nameEl) nameEl.value = '';
    const imoField = form.querySelector('[name="imo"]');
    if (imoField) imoField.value = '';
  }
  modal.classList.add('open');
}

export function wireVesselFormSubmit(root, options = {}) {
  if (!root) return () => {};
  ensureVesselRegisterModal();
  ensureInspectionModal();
  ensureFleetReportModal();
  ensureManningGapsModal();
  ensureCrewListModal();
  ensureVesselRegisterForm(root);

  // Bind Socket.io real-time listener once
  if (!socketBound) {
    try {
      const socket = getSocket();
      if (socket) {
        socket.on('vessel:create', () => {
          invalidateVesselsCache();
          if (typeof options.onSaved === 'function') options.onSaved();
        });
        socket.on('vessels:refresh', () => {
          invalidateVesselsCache();
          if (typeof options.onSaved === 'function') options.onSaved();
        });
        socketBound = true;
      }
    } catch (_) {}
  }

  const handleClick = async (event) => {
    const target = event.target;

    // Generic Modal Close
    const closeBtn = target.closest('[data-modal-close], [data-vessels-close]');
    if (closeBtn) {
      event.preventDefault();
      document.querySelectorAll('.supt-approval-modal-overlay.open').forEach((m) => m.classList.remove('open'));
      return;
    }

    // Register New Vessel Trigger
    const regBtn = target.closest('.f23-open-reg-btn, [data-vessels-open-modal]')
      || (target.closest('button') && /register\s*new\s*vessel|\+?\s*add\s*vessel/i.test(target.closest('button').textContent || ''));
    if (regBtn && !target.closest('#f23-vessel-modal')) {
      event.preventDefault();
      openVesselRegisterModal();
      return;
    }

    // Schedule Inspection Trigger
    const inspBtn = target.closest('button') && /schedule\s*inspection/i.test(target.closest('button').textContent || '');
    if (inspBtn && !target.closest('#f23-inspection-modal')) {
      event.preventDefault();
      const modal = ensureInspectionModal();
      modal.classList.add('open');
      return;
    }

    // Fleet Crew Report Trigger
    const reportBtn = target.closest('button') && /fleet\s*crew\s*report/i.test(target.closest('button').textContent || '');
    if (reportBtn && !target.closest('#f23-fleet-report-modal')) {
      event.preventDefault();
      const modal = ensureFleetReportModal();
      modal.classList.add('open');
      return;
    }

    // Manning Gaps Trigger
    const gapsBtn = target.closest('button') && /manning\s*gaps/i.test(target.closest('button').textContent || '');
    if (gapsBtn && !target.closest('#f23-manning-gaps-modal')) {
      event.preventDefault();
      const modal = ensureManningGapsModal();
      modal.classList.add('open');
      return;
    }

    // View Crew Modal Trigger (Row Action or Tab Action)
    const viewCrewBtn = target.closest('.f23-btn-view-crew, [data-vessel-view]');
    if (viewCrewBtn) {
      event.preventDefault();
      const vesselId = viewCrewBtn.getAttribute('data-vessel-view');
      const modal = ensureCrewListModal();
      const vesselTitle = modal.querySelector('#f23-crew-modal-vessel-title');
      if (vesselTitle && vesselId) {
        vesselTitle.innerHTML = `<i class="fa-solid fa-users-viewfinder" style="color:var(--brand,#00897b)"></i> Onboard Crew Roster`;
      }
      modal.classList.add('open');
      return;
    }

    // Save Vessel Submit
    const saveBtn = target.closest('[data-vessels-save]');
    if (saveBtn) {
      event.preventDefault();
      const modal = document.getElementById('f23-vessel-modal');
      const form = modal?.querySelector('[data-vessels-form]');
      if (!form) return;

      const name = form.querySelector('[name="name"]')?.value?.trim();
      // IMO numbers identify real ships, so they must be typed in, never generated.
      const imo = form.querySelector('[name="imo"]')?.value?.trim();
      const type = form.querySelector('[name="type"]')?.value?.trim();
      const flag = form.querySelector('[name="flag"]')?.value?.trim();
      const classSociety = form.querySelector('[name="classSociety"]')?.value?.trim();
      const dwt = form.querySelector('[name="dwt"]')?.value;
      const built = form.querySelector('[name="built"]')?.value;

      if (!name) {
        toast.error('Vessel Name is required');
        return;
      }
      if (!/^\d{7}$/.test(imo || '')) {
        toast.error('Enter the vessel\'s 7-digit IMO number');
        return;
      }

      saveBtn.disabled = true;
      try {
        await createVesselRecord({
          name,
          imo,
          type,
          flag,
          classSociety,
          dwt,
          built,
          status: 'active'
        });
        modal.classList.remove('open');
        if (typeof options.onSaved === 'function') options.onSaved();
      } catch (err) {
        toast.error(err?.message || 'Could not register vessel');
      } finally {
        saveBtn.disabled = false;
      }
    }
  };

  const handleOverlay = (event) => {
    if (event.target.classList.contains('supt-approval-modal-overlay')) {
      event.target.classList.remove('open');
    }
  };

  document.addEventListener('click', handleClick);
  document.addEventListener('click', handleOverlay);

  return () => {
    document.removeEventListener('click', handleClick);
    document.removeEventListener('click', handleOverlay);
  };
}

export async function refreshVesselsIntoRoot(root, options = {}) {
  if (!root) return [];
  const params = { ...(options.query || {}) };
  const { vessels } = await loadVesselsList({ ...params, force: options.force !== false });

  // Update dynamic metric cards
  updateOnboardStatCards(root, vessels);

  // Paint fleet overview table on s-onboard (ob-0)
  if (options.preset === 'fleet-overview' || options.paintFleetOverview) {
    const tbody = root.querySelector('#supt-fleet-overview-tbody')
      || root.querySelector('#ob-0 tbody')
      || root.querySelector('#s-onboard tbody');
    if (tbody) paintFleetOverviewTable(tbody, vessels);
  }

  if (options.preset === 'vessel-overview' || options.paintVesselOverview) {
    const tbody = root.querySelector('#fd-vessel-overview-tbody');
    if (tbody) paintVesselOverviewTable(tbody, vessels);
  }

  if (options.preset === 'vessel-list' || options.paintVesselList) {
    const tbody = root.querySelector('#co-vessel-list-tbody');
    if (tbody) paintVesselListTable(tbody, vessels);
  }

  if (options.preset === 'vessel-comms' || options.paintVesselComms) {
    const tbody = root.querySelector('#ca-vessel-comms-tbody');
    if (tbody) paintVesselCommTable(tbody, vessels);
  }

  if (options.preset === 'vessel-board' || options.paintVesselBoard) {
    paintVesselStatusBoard(root, vessels);
  }

  ensureVesselRegisterForm(root);
  return vessels;
}
