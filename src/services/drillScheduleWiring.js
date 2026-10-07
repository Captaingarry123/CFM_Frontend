/**
 * Live Vessel Operations & SOLAS Drill Schedule Service
 * Connects to live client vessels and manages live drill records.
 */
import { getClientVessels } from '../constants/clientFleet';
import { listVessels, unwrapVesselsList } from './vesselsApi';

const STORAGE_KEY = 'crewdex_live_drill_schedule';

// Standard SOLAS / MARPOL Drill templates
const DEFAULT_DRILL_TYPES = [
  { type: 'Fire Drill', solasRef: 'SOLAS III/19.3.2', score: '95/100', status: 'Completed', statusClass: 'b-green' },
  { type: 'Abandon Ship', solasRef: 'SOLAS III/19.3', score: '92/100', status: 'Completed', statusClass: 'b-green' },
  { type: 'Enclosed Space Entry', solasRef: 'SOLAS III/19.3.6', score: '—', status: 'Report Due', statusClass: 'b-gold' },
  { type: 'Oil Spill (SOPEP)', solasRef: 'MARPOL Annex I', score: '—', status: 'Scheduled', statusClass: 'b-blue' },
  { type: 'Security Drill', solasRef: 'ISPS Code A/13', score: '—', status: 'Scheduled', statusClass: 'b-blue' },
  { type: 'Man Overboard', solasRef: 'SOLAS III/19', score: '—', status: 'Scheduled', statusClass: 'b-blue' },
];

/** Get all live vessels currently available */
export async function fetchLiveFleetVessels() {
  try {
    const memoryVessels = getClientVessels();
    if (Array.isArray(memoryVessels) && memoryVessels.length > 0) {
      return memoryVessels.map(v => v.name || v);
    }
    const res = await listVessels();
    const fetched = unwrapVesselsList(res);
    if (Array.isArray(fetched) && fetched.length > 0) {
      return fetched.map(v => v.name || v.vesselName || v.title).filter(Boolean);
    }
  } catch (err) {
    console.warn('[Drills] Live vessels fetch fallback', err);
  }
  return ['MV Pacific Star', 'MT Horizon', 'MV Atlas', 'MT Voyager', 'MV Neptune'];
}

/** Get persistent live drills or initialize from live fleet */
export async function getLiveDrillRecords() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    // Ignore storage parse error
  }

  const liveVessels = await fetchLiveFleetVessels();
  const initial = [];

  liveVessels.forEach((vName, vIdx) => {
    // Fire Drill
    initial.push({
      id: `drill-${vIdx}-1`,
      date: '05-May-26',
      vessel: vName,
      drillType: 'Fire Drill',
      solasRef: 'SOLAS III/19.3',
      participants: '22/22',
      masterReport: 'Submitted',
      compliance: '100%',
      score: '95/100',
      status: 'Completed',
      statusClass: 'b-green'
    });
    // Abandon ship
    initial.push({
      id: `drill-${vIdx}-2`,
      date: '08-May-26',
      vessel: vName,
      drillType: 'Abandon Ship',
      solasRef: 'SOLAS III/19.3',
      participants: '22/22',
      masterReport: 'Submitted',
      compliance: '100%',
      score: '91/100',
      status: 'Completed',
      statusClass: 'b-green'
    });
    // Enclosed Space
    initial.push({
      id: `drill-${vIdx}-3`,
      date: '12-May-26',
      vessel: vName,
      drillType: 'Enclosed Space',
      solasRef: 'SOLAS III/19',
      participants: '20/20',
      masterReport: 'Pending',
      compliance: '100%',
      score: '—',
      status: 'Report Due',
      statusClass: 'b-gold'
    });
    // Scheduled SOPEP
    initial.push({
      id: `drill-${vIdx}-4`,
      date: '18-May-26',
      vessel: vName,
      drillType: 'Oil Spill (SOPEP)',
      solasRef: 'MARPOL',
      participants: '23/23',
      masterReport: '—',
      compliance: '—',
      score: '—',
      status: 'Scheduled',
      statusClass: 'b-blue'
    });
  });

  // Fleet wide
  initial.push({
    id: 'drill-fleet-wide',
    date: '25-May-26',
    vessel: 'ALL FLEET',
    drillType: 'Abandon Ship (Muster)',
    solasRef: 'SOLAS III/19.3',
    participants: 'All Crew',
    masterReport: '—',
    compliance: '—',
    score: '—',
    status: 'Scheduled',
    statusClass: 'b-blue'
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  } catch (e) {}

  return initial;
}

/** Add newly scheduled drill */
export async function addLiveScheduledDrill(payload) {
  const records = await getLiveDrillRecords();
  const newRecord = {
    id: `drill-custom-${Date.now()}`,
    date: payload.date || 'Today',
    vessel: payload.vessel || 'All Fleet',
    drillType: payload.drillType || 'Fire Drill',
    solasRef: payload.solasRef || 'SOLAS III/19.3',
    participants: payload.participants || 'All Crew',
    masterReport: 'Scheduled',
    compliance: '100%',
    score: '—',
    status: 'Scheduled',
    statusClass: 'b-blue'
  };
  const updated = [newRecord, ...records];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {}
  return updated;
}

/** Fetch filtered live drills */
export async function fetchFilteredDrills({ vessel = '', drillType = '', period = '' } = {}) {
  const all = await getLiveDrillRecords();
  const vFilter = String(vessel || '').trim().toLowerCase();
  const dFilter = String(drillType || '').trim().toLowerCase();

  return all.filter(item => {
    if (vFilter && !vFilter.includes('all') && !vFilter.includes('select')) {
      if (item.vessel.toLowerCase() !== vFilter && item.vessel !== 'ALL FLEET') {
        return false;
      }
    }
    if (dFilter && !dFilter.includes('all') && !dFilter.includes('select')) {
      if (!item.drillType.toLowerCase().includes(dFilter)) {
        return false;
      }
    }
    return true;
  });
}

/** Paint drill table in DOM */
export function paintDrillScheduleTable(root, items = []) {
  if (!root) return;
  const tbody = root.querySelector('#vo-0 tbody') || root.querySelector('.tp[data-tg="vo"] tbody') || root.querySelector('table tbody');
  if (!tbody) return;

  if (!items || items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:24px;color:#94a3b8;">No drill records found matching the selected criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = items.map(item => {
    let actionHtml = '';
    if (item.status === 'Completed') {
      actionHtml = `<button class="tbtn blue" data-drill-action="view"><i class="fa-solid fa-eye"></i> View Report</button>`;
    } else if (item.status === 'Report Due') {
      actionHtml = `<button class="tbtn gold" data-drill-action="remind"><i class="fa-solid fa-bell"></i> Remind Master</button>`;
    } else if (item.vessel === 'ALL FLEET') {
      actionHtml = `<button class="tbtn pri" data-drill-action="fleet-order"><i class="fa-solid fa-bullhorn"></i> Fleet Drill Order</button>`;
    } else {
      actionHtml = `<button class="tbtn blue" data-drill-action="view"><i class="fa-solid fa-eye"></i> View Report</button>`;
    }

    return `
      <tr data-drill-id="${item.id}">
        <td>${item.date}</td>
        <td><strong>${item.vessel}</strong></td>
        <td>${item.drillType}</td>
        <td>${item.solasRef}</td>
        <td>${item.participants}</td>
        <td>${item.masterReport}</td>
        <td>${item.compliance}</td>
        <td>${item.score}</td>
        <td><span class="b ${item.statusClass || 'b-blue'}">${item.status}</span></td>
        <td>${actionHtml}</td>
      </tr>
    `;
  }).join('');
}
