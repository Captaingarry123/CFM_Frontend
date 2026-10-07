import { bucketCrewChangesByDueDate } from '../../services/crewChangeWiring';

function vesselKey(v) {
  return String(v?._id || v?.id || '').trim();
}

function vesselName(v) {
  return String(v?.name || '').trim();
}

/** Vessels linked to a superintendent — user.vesselIds (responsibilityVessel) is authoritative. */
export function resolveStaffVessels(user = {}, fleetVessels = []) {
  const staffId = String(user.userId || user.id || '').trim();
  const byId = new Map(fleetVessels.map((v) => [vesselKey(v), v]).filter(([k]) => k));
  const merged = new Map();

  (user.vesselIds || []).forEach((id) => {
    const v = byId.get(String(id));
    if (v) merged.set(vesselKey(v), v);
  });

  (user.vessels || []).forEach((v) => {
    if (typeof v === 'object' && (v._id || v.id)) {
      const key = vesselKey(v);
      merged.set(key, byId.get(key) || v);
    } else if (typeof v === 'object' && v?.name) {
      const match = fleetVessels.find((fv) => vesselName(fv) === String(v.name).trim());
      if (match) merged.set(vesselKey(match), match);
    }
  });

  if (!merged.size) {
    fleetVessels.forEach((v) => {
      const assigned = Array.isArray(v.assignedStaff) ? v.assignedStaff : [];
      if (assigned.some((s) => String(s.staffId || '') === staffId)) {
        merged.set(vesselKey(v), v);
      }
    });
  }

  return [...merged.values()];
}

export function computeManningPct(vessel = {}) {
  const onBoard = Number(vessel.stats?.onBoardCount || 0);
  const required = Number(vessel.crewMatrix?.totalRequired || 0);
  if (!required) return null;
  return Math.min(100, Math.round((onBoard / required) * 100));
}

function primarySegment(vessels = []) {
  if (!vessels.length) return 'Fleet';
  const types = vessels.map((v) => String(v.vesselType || v.crewMatrix?.vesselType || v.fleet || '').trim()).filter(Boolean);
  if (!types.length) return 'Fleet';
  const counts = types.reduce((acc, t) => {
    acc[t] = (acc[t] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function taskMatchesSuperintendent(task, staffId, vesselIds, vesselNames) {
  const assignee = String(task.assignedToUserId || task.assigneeId || '').trim();
  if (assignee && assignee === staffId) return true;
  const taskVesselId = String(task.vessel?._id || task.vessel || task.vesselId || '').trim();
  if (taskVesselId && vesselIds.has(taskVesselId)) return true;
  const taskVesselName = String(task.vesselName || task.vessel?.name || '').trim();
  if (taskVesselName && vesselNames.has(taskVesselName.toLowerCase())) return true;
  return false;
}

function isSafetyNcrTask(task) {
  const hay = `${task.category || ''} ${task.title || ''} ${task.entityType || ''}`.toLowerCase();
  return /ncr|non-conformance|non conformance|safety incident|hazard/.test(hay);
}

function isPscTask(task) {
  const hay = `${task.category || ''} ${task.title || ''} ${task.entityType || ''}`.toLowerCase();
  return /psc|port state|inspection|deficienc|detention/.test(hay);
}

export function buildSuperintendentRows(superintendents = [], fleetVessels = [], crewChanges = [], tasks = []) {
  const { overdue } = bucketCrewChangesByDueDate(crewChanges);
  const overdueByVessel = new Map();
  overdue.forEach((cc) => {
    const name = String(cc.vesselName || cc.vessel || '').trim().toLowerCase();
    if (!name) return;
    overdueByVessel.set(name, (overdueByVessel.get(name) || 0) + 1);
  });

  const activeTasks = (tasks || []).filter((t) => {
    const status = String(t.status || '').toLowerCase();
    return status && !['completed', 'cancelled', 'closed'].includes(status);
  });

  const uniqueSuperintendents = [];
  const seenIds = new Set();
  (superintendents || []).forEach((user) => {
    const id = String(user?.userId || user?.id || user?._id || '').trim();
    if (!id || seenIds.has(id)) return;
    seenIds.add(id);
    uniqueSuperintendents.push(user);
  });

  return uniqueSuperintendents.map((user) => {
    const staffId = String(user.userId || user.id || '');
    const vessels = resolveStaffVessels(user, fleetVessels);
    const vesselIds = new Set(vessels.map(vesselKey).filter(Boolean));
    const vesselNames = new Set(vessels.map((v) => vesselName(v).toLowerCase()).filter(Boolean));

    const vesselCount = vessels.length;
    const totalCrew = vessels.reduce((sum, v) => sum + Number(v.stats?.onBoardCount || 0), 0);
    const manningValues = vessels.map(computeManningPct).filter((v) => v != null);
    const avgManning = manningValues.length
      ? Math.round(manningValues.reduce((a, b) => a + b, 0) / manningValues.length)
      : null;

    let overdueChanges = 0;
    vesselNames.forEach((name) => {
      overdueChanges += overdueByVessel.get(name) || 0;
    });

    const relatedTasks = activeTasks.filter((t) => taskMatchesSuperintendent(t, staffId, vesselIds, vesselNames));
    const openNcrs = relatedTasks.filter(isSafetyNcrTask).length;
    const pscDeficiencies = relatedTasks.filter(isPscTask).length;

    const workload =
      vesselCount >= 15 || openNcrs >= 4 ? 'Overloaded' : vesselCount >= 10 || openNcrs >= 2 ? 'High' : 'Normal';
    const workloadCls =
      workload === 'Overloaded' ? 'b-red' : workload === 'High' ? 'b-gold' : 'b-green';

    return {
      id: staffId,
      user,
      name: user.name || user.fullName || '—',
      segment: primarySegment(vessels),
      vesselCount,
      totalCrew,
      avgManning,
      openNcrs,
      pscDeficiencies,
      overdueChanges,
      workload,
      workloadCls,
      kpiStatus: user.active ? 'Active' : 'Pending',
      kpiCls: user.active ? 'b-green' : 'b-gray',
      vessels,
    };
  }).sort((a, b) => {
    const byName = a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
    if (byName !== 0) return byName;
    return String(a.id).localeCompare(String(b.id));
  });
}

function rowOwnsVessel(row, key) {
  if (!key || !row) return false;
  if ((row.vessels || []).some((v) => vesselKey(v) === key)) return true;
  const ids = row.user?.vesselIds || [];
  if (ids.some((id) => String(id) === key)) return true;
  const legacyId = row.user?.vesselId;
  if (legacyId && String(legacyId) === key) return true;
  return (row.user?.vessels || []).some((v) => {
    if (typeof v === 'object') return vesselKey(v) === key;
    return String(v) === key;
  });
}

function superintendentStaffOnVessel(vessel = {}, rows = []) {
  const assigned = Array.isArray(vessel.assignedStaff) ? vessel.assignedStaff : [];
  if (!assigned.length) return null;

  const rowById = new Map(rows.map((row) => [String(row.id), row]));
  const superintendentAssignees = assigned.filter((s) =>
    /superintendent/i.test(String(s.designation || ''))
  );

  const candidates = superintendentAssignees.length ? superintendentAssignees : assigned;
  for (const staff of candidates) {
    const row = rowById.get(String(staff.staffId || ''));
    if (row) return row;
  }

  const fallback = candidates[0] || assigned[0];
  if (!fallback?.fullName) return null;
  return {
    id: String(fallback.staffId || ''),
    name: fallback.fullName,
    user: null,
    fromAssignment: true,
  };
}

/** Resolve the superintendent currently responsible for a vessel. */
export function findSuperintendentForVessel(vesselId, rows = [], fleetVessels = []) {
  const key = String(vesselId || '').trim();
  if (!key) return null;

  const fromRows = rows.find((row) => rowOwnsVessel(row, key));
  if (fromRows) return fromRows;

  const vessel = (fleetVessels || []).find((v) => vesselKey(v) === key);
  if (vessel) {
    const fromStaff = superintendentStaffOnVessel(vessel, rows);
    if (fromStaff) return fromStaff;
  }

  return null;
}
