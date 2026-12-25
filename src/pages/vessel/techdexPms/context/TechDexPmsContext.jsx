import React, { useMemo } from 'react';
import { create } from 'zustand';
import toast from 'react-hot-toast';
import {
  DD as DD_SEED,
  DDITEMS as DDITEMS_SEED,
  DEFECTS as DEFECTS_SEED,
  DEPTS,
  DEPTLABEL,
  JOBS as JOBS_SEED,
  NAV,
  SFI_DATA,
  STATUSES,
  TODAY,
  TYPES,
  VESSEL_CERTS,
  MAINT_PLANS,
  DAILY_RECORDS,
  EQUIP_HOURS
} from '../data';
import { addDays } from '../utils/dateUtils';
import { enrichJobs, jobPasses, sortJobs, certStatusClass } from '../utils/jobUtils';
import { buildSfiIndexes } from '../utils/sfiUtils';

const TYPEMETA = Object.fromEntries(TYPES.map((t) => [t.id, t]));

const DEFAULT_FILTERS = {
  defDept: 'all',
  defSev: 'all',
  view: 'v-jobs',
  dept: 'all',
  compOnly: false,
  status: 'all',
  q: '',
  from: null,
  to: null,
  preset: 'all',
  equipFilter: null,
  histSel: 'M/E #1 Cyl Unit'
};

function initJobs() {
  const enriched = enrichJobs([...JOBS_SEED]);
  const order = { overdue: 0, due: 1, scheduled: 2, deferred: 3, done: 4 };
  enriched.sort((a, b) => (order[a.status] || 9) - (order[b.status] || 9));
  return enriched;
}

export const useTechDexPmsStore = create((set, get) => ({
  filters: { ...DEFAULT_FILTERS },
  jobs: initJobs(),
  defects: [...DEFECTS_SEED],
  dd: { ...DD_SEED },
  ddItems: [...DDITEMS_SEED],
  sfiData: SFI_DATA,
  /** Units by item code, from the ship's own equipment. null: the demo, which makes them up. */
  unitsOf: null,
  treeSearch: '',
  expandedNodes: {},
  selectedTreeCode: null,
  ehTab: 'jobs',
  activeJobUid: null,
  raiseModalOpen: false,
  addEquipModalOpen: false,
  notificationsOpen: false,
  notifications: [],

  setJobs: (jobs) => set({ jobs: typeof jobs === 'function' ? jobs(get().jobs) : jobs }),
  setDefects: (defects) => set({ defects: typeof defects === 'function' ? defects(get().defects) : defects }),
  setDd: (dd) => set({ dd: typeof dd === 'function' ? dd(get().dd) : dd }),
  setDdItems: (ddItems) => set({ ddItems: typeof ddItems === 'function' ? ddItems(get().ddItems) : ddItems }),
  setSfiData: (sfiData) => set({ sfiData: typeof sfiData === 'function' ? sfiData(get().sfiData) : sfiData }),
  /** The tree of a real ship: the catalogue with its own equipment in it. */
  showEquipment: ({ rows, unitsOf }) => set({ sfiData: [...SFI_DATA, ...rows], unitsOf }),
  setTreeSearch: (treeSearch) => set({ treeSearch }),
  setEhTab: (ehTab) => set({ ehTab }),
  setNotificationsOpen: (notificationsOpen) => set({ notificationsOpen }),
  setFilters: (filters) => set({
    filters: typeof filters === 'function' ? filters(get().filters) : filters,
  }),

  setView: (view) => set((s) => ({ filters: { ...s.filters, view } })),
  setDept: (dept) => set((s) => ({ filters: { ...s.filters, dept } })),
  setStatus: (status) => set((s) => ({ filters: { ...s.filters, status } })),
  setSearch: (q) => set((s) => ({ filters: { ...s.filters, q } })),
  toggleComp: () => set((s) => ({ filters: { ...s.filters, compOnly: !s.filters.compOnly } })),
  setPreset: (preset) => set((s) => {
    if (preset === 'all') return { filters: { ...s.filters, preset, from: null, to: null } };
    if (preset === 'today') return { filters: { ...s.filters, preset, from: TODAY, to: TODAY } };
    const days = preset === '7d' ? 7 : preset === '30d' ? 30 : 90;
    return { filters: { ...s.filters, preset, from: TODAY, to: addDays(TODAY, days) } };
  }),
  setDateRange: (from, to) => set((s) => ({
    filters: { ...s.filters, from: from || null, to: to || null, preset: null },
  })),
  selectEquip: (code, name, uid, level) => {
    set((s) => ({
      selectedTreeCode: code,
      ehTab: 'jobs',
      filters: { ...s.filters, view: 'v-jobs', equipFilter: { code, name, uid, level } },
    }));
  },
  clearEquip: () => set((s) => ({
    selectedTreeCode: null,
    ehTab: 'jobs',
    filters: { ...s.filters, equipFilter: null },
  })),
  toggleTreeNode: (key) => set((s) => ({
    expandedNodes: { ...s.expandedNodes, [key]: !s.expandedNodes[key] },
  })),
  openJob: (uid) => set({ activeJobUid: uid }),
  closeJobModal: () => set({ activeJobUid: null }),
  closeOutJob: (uid, form) => {
    set((s) => ({
      jobs: s.jobs.map((j) => {
        if (j.uid !== uid) return j;
        return {
          ...j,
          status: form.disposition === 'defer' ? 'deferred' : form.disposition === 'partial' ? 'partial' : 'done',
          closeout: {
            crew: form.crew,
            crewUid: form.crewUid,
            notes: form.notes,
            parts: form.parts,
            req: form.req,
            result: form.result,
            evidenceCount: form.evidenceCount,
            verified: form.verified,
            date: TODAY,
            disposition: form.disposition
          }
        };
      }),
      activeJobUid: null,
    }));
    toast.success('Job closed successfully');
  },
  openRaise: () => set({ raiseModalOpen: true }),
  closeRaise: () => set({ raiseModalOpen: false }),
  openAddEquip: () => set({ addEquipModalOpen: true }),
  closeAddEquip: () => set({ addEquipModalOpen: false }),
}));

export function TechDexPmsProvider({ children }) {
  return children;
}

export function useTechDexPms() {
  const store = useTechDexPmsStore();
  const sfiIndexes = useMemo(() => {
    const indexes = buildSfiIndexes(store.sfiData);
    if (!store.unitsOf) return indexes;
    const units = Object.values(store.unitsOf).flat().map((e) => ({ code: e.code, uid: '', name: e.name, iso: '' }));
    return { ...indexes, sfiIndex: [...units, ...indexes.sfiIndex], unitsOf: store.unitsOf };
  }, [store.sfiData, store.unitsOf]);
  const filteredJobs = useMemo(
    () => sortJobs(store.jobs.filter((j) => jobPasses(j, store.filters))),
    [store.jobs, store.filters]
  );
  const notificationCount = useMemo(() => {
    let count = store.jobs.filter((j) => j.status === 'overdue').length;
    count += store.jobs.filter((j) => j.status === 'partial').length;
    count += store.notifications.filter((n) => !n.read).length;
    VESSEL_CERTS.forEach((c) => {
      if (certStatusClass(c.expiry, TODAY).cls !== 'green') count += 1;
    });
    return count;
  }, [store.jobs, store.notifications]);
  const activeJob = useMemo(
    () => store.jobs.find((j) => j.uid === store.activeJobUid) || null,
    [store.jobs, store.activeJobUid]
  );

  return {
    TODAY,
    NAV,
    DEPTS,
    DEPTLABEL,
    TYPES,
    TYPEMETA,
    STATUSES,
    ...store,
    sfiIndexes,
    maintPlans: MAINT_PLANS,
    dailyRecords: DAILY_RECORDS,
    equipHours: EQUIP_HOURS,
    filteredJobs,
    notificationCount,
    activeJob,
  };
}
