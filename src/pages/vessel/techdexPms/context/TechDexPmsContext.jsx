import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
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
import { generateJobsFromPlans } from '../utils/planUtils';

const TechDexPmsContext = createContext(null);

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

export function TechDexPmsProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [jobs, setJobs] = useState(initJobs);
  const [defects, setDefects] = useState([...DEFECTS_SEED]);
  const [dd, setDd] = useState({ ...DD_SEED });
  const [ddItems, setDdItems] = useState([...DDITEMS_SEED]);
  const [sfiData, setSfiData] = useState([...SFI_DATA]);
  const [treeSearch, setTreeSearch] = useState('');
  const [expandedNodes, setExpandedNodes] = useState({});
  const [selectedTreeCode, setSelectedTreeCode] = useState(null);
  const [ehTab, setEhTab] = useState('jobs');
  const [activeJobUid, setActiveJobUid] = useState(null);
  const [raiseModalOpen, setRaiseModalOpen] = useState(false);
  const [addEquipModalOpen, setAddEquipModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const sfiIndexes = useMemo(() => buildSfiIndexes(sfiData), [sfiData]);

  const filteredJobs = useMemo(() => sortJobs(jobs.filter((j) => jobPasses(j, filters))), [jobs, filters]);

  const notificationCount = useMemo(() => {
    let count = jobs.filter((j) => j.status === 'overdue').length;
    count += jobs.filter((j) => j.status === 'partial').length;
    count += notifications.filter((n) => !n.read).length;
    VESSEL_CERTS.forEach((c) => {
      if (certStatusClass(c.expiry, TODAY).cls !== 'green') count += 1;
    });
    return count;
  }, [jobs, notifications]);

  const setView = useCallback((view) => {
    setFilters((prev) => ({ ...prev, view }));
  }, []);

  const setDept = useCallback((dept) => {
    setFilters((prev) => ({ ...prev, dept }));
  }, []);

  const setStatus = useCallback((status) => {
    setFilters((prev) => ({ ...prev, status }));
  }, []);

  const setSearch = useCallback((q) => {
    setFilters((prev) => ({ ...prev, q }));
  }, []);

  const toggleComp = useCallback(() => {
    setFilters((prev) => ({ ...prev, compOnly: !prev.compOnly }));
  }, []);

  const setPreset = useCallback((preset) => {
    setFilters((prev) => {
      if (preset === 'all') return { ...prev, preset, from: null, to: null };
      if (preset === 'today') return { ...prev, preset, from: TODAY, to: TODAY };
      const days = preset === '7d' ? 7 : preset === '30d' ? 30 : 90;
      return { ...prev, preset, from: TODAY, to: addDays(TODAY, days) };
    });
  }, []);

  const setDateRange = useCallback((from, to) => {
    setFilters((prev) => ({ ...prev, from: from || null, to: to || null, preset: null }));
  }, []);

  const selectEquip = useCallback((code, name, uid, level) => {
    setSelectedTreeCode(code);
    setEhTab('jobs');
    setFilters((prev) => ({
      ...prev,
      view: 'v-jobs',
      equipFilter: { code, name, uid, level }
    }));
  }, []);

  const clearEquip = useCallback(() => {
    setSelectedTreeCode(null);
    setEhTab('jobs');
    setFilters((prev) => ({ ...prev, equipFilter: null }));
  }, []);

  const toggleTreeNode = useCallback((key) => {
    setExpandedNodes((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const openJob = useCallback((uid) => setActiveJobUid(uid), []);
  const closeJobModal = useCallback(() => setActiveJobUid(null), []);

  const activeJob = useMemo(
    () => jobs.find((j) => j.uid === activeJobUid) || null,
    [jobs, activeJobUid]
  );

  const closeOutJob = useCallback(
    (uid, form) => {
      setJobs((prev) =>
        prev.map((j) => {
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
        })
      );
      closeJobModal();
      toast.success('Job closed successfully');
    },
    [closeJobModal]
  );

  const openRaise = useCallback(() => setRaiseModalOpen(true), []);
  const closeRaise = useCallback(() => setRaiseModalOpen(false), []);

  const openAddEquip = useCallback(() => setAddEquipModalOpen(true), []);
  const closeAddEquip = useCallback(() => setAddEquipModalOpen(false), []);

  const value = {
    TODAY,
    NAV,
    DEPTS,
    DEPTLABEL,
    TYPES,
    TYPEMETA,
    STATUSES,
    filters,
    jobs,
    setJobs,
    defects,
    setDefects,
    dd,
    setDd,
    ddItems,
    setDdItems,
    sfiData,
    setSfiData,
    sfiIndexes,
    treeSearch,
    setTreeSearch,
    expandedNodes,
    toggleTreeNode,
    selectedTreeCode,
    ehTab,
    setEhTab,
    maintPlans: MAINT_PLANS,
    dailyRecords: DAILY_RECORDS,
    equipHours: EQUIP_HOURS,
    filteredJobs,
    notificationCount,
    notifications,
    notificationsOpen,
    setNotificationsOpen,
    activeJob,
    raiseModalOpen,
    addEquipModalOpen,
    setView,
    setDept,
    setStatus,
    setSearch,
    toggleComp,
    setPreset,
    setDateRange,
    selectEquip,
    clearEquip,
    openJob,
    closeJobModal,
    closeOutJob,
    openRaise,
    closeRaise,
    openAddEquip,
    closeAddEquip,
    setFilters
  };

  return <TechDexPmsContext.Provider value={value}>{children}</TechDexPmsContext.Provider>;
}

export function useTechDexPms() {
  const ctx = useContext(TechDexPmsContext);
  if (!ctx) throw new Error('useTechDexPms must be used within TechDexPmsProvider');
  return ctx;
}
