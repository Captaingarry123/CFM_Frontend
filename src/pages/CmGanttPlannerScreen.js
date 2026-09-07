import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { getClientVessels } from '../constants/clientFleet';
import {
  getLocalSignOnOff,
  formatDateShort,
  fetchCrewChangesForTab,
} from '../services/crewChangeWiring';
import SignOnOffFormModal from '../components/SignOnOffFormModal';
import OtbLetterFormModal from '../components/OtbLetterFormModal';
import {
  subscribeToGanttUpdates,
  subscribeToCrewChanges,
  emitGanttUpdate,
} from '../services/socket';

function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.crewing-co-portal') ||
    document.querySelector('.crewing-supt-portal') ||
    document.querySelector('.ca-co-embedded-host') ||
    document.body
  );
}

function hostIsLight(host) {
  if (!host) return false;
  if (host.classList?.contains('co-theme-light')) return true;
  return Boolean(
    document.querySelector(
      '.crewing-co-portal.co-theme-light, .crewing-supt-portal.co-theme-light, .ca-co-embedded-host.co-theme-light'
    )
  );
}

// Initial rich rotation schedule data (staggered realistic rotation intervals)
const INITIAL_GANTT_DATA = [
  {
    id: 'gantt-1',
    vessel: 'MV Meridian Star',
    crewMember: "Capt. R. D'Souza",
    rank: 'Master',
    signOnDate: '2026-05-01',
    signOffDate: '2026-05-16',
    portSignOn: 'Singapore',
    portSignOff: 'Fujairah',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: 'Capt. L. Costa',
  },
  {
    id: 'gantt-2',
    vessel: 'MV Meridian Star',
    crewMember: 'Capt. L. Costa',
    rank: 'Master',
    signOnDate: '2026-05-16',
    signOffDate: '2026-05-31',
    portSignOn: 'Fujairah',
    portSignOff: 'Rotterdam',
    status: 'reliever_assigned',
    contractDuration: '6 months',
    relieverName: '',
  },
  {
    id: 'gantt-3',
    vessel: 'MV Meridian Star',
    crewMember: 'M. Rahman',
    rank: 'C/O',
    signOnDate: '2026-05-05',
    signOffDate: '2026-05-24',
    portSignOn: 'Dubai',
    portSignOff: 'Singapore',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: 'Viktor Petrov',
  },
  {
    id: 'gantt-4',
    vessel: 'MV Meridian Star',
    crewMember: 'V. Novik',
    rank: 'C/E',
    signOnDate: '2026-05-09',
    signOffDate: '2026-05-27',
    portSignOn: 'Rotterdam',
    portSignOff: 'Port Said',
    status: 'approaching_end',
    contractDuration: '5 months',
    relieverName: 'Pedro Garcia',
  },
  {
    id: 'gantt-5',
    vessel: 'MV Nordic Spirit',
    crewMember: 'Capt. John Smith',
    rank: 'Master',
    signOnDate: '2026-05-02',
    signOffDate: '2026-05-18',
    portSignOn: 'Singapore',
    portSignOff: 'Fujairah',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: 'Capt. Hans Becker',
  },
  {
    id: 'gantt-6',
    vessel: 'MV Nordic Spirit',
    crewMember: 'Andrei Kozlov',
    rank: 'C/O',
    signOnDate: '2026-05-15',
    signOffDate: '2026-05-30',
    portSignOn: 'Fujairah',
    portSignOff: 'Singapore',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: 'Fernando Lopez',
  },
  {
    id: 'gantt-7',
    vessel: 'MV Nordic Spirit',
    crewMember: 'Viktor Petrov',
    rank: 'C/O',
    signOnDate: '2026-05-04',
    signOffDate: '2026-05-20',
    portSignOn: 'Singapore',
    portSignOff: 'India',
    status: 'approaching_end',
    contractDuration: '6 months',
    relieverName: 'Andrei Kozlov',
  },
  {
    id: 'gantt-8',
    vessel: 'MV Nordic Spirit',
    crewMember: 'Carlos Mendez',
    rank: 'Bosun',
    signOnDate: '2026-05-08',
    signOffDate: '2026-05-24',
    portSignOn: 'Colombo',
    portSignOff: 'Dubai',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: 'Michael Torres',
  },
  {
    id: 'gantt-9',
    vessel: 'MV Gulf Pioneer',
    crewMember: 'Paulo Garcia',
    rank: 'AB',
    signOnDate: '2026-05-03',
    signOffDate: '2026-05-19',
    portSignOn: 'Fujairah',
    portSignOff: 'Singapore',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: 'Ahmed Hassan',
  },
  {
    id: 'gantt-10',
    vessel: 'MV Gulf Pioneer',
    crewMember: 'Wei Chen',
    rank: '3/E',
    signOnDate: '2026-05-11',
    signOffDate: '2026-05-28',
    portSignOn: 'Singapore',
    portSignOff: 'Fujairah',
    status: 'approaching_end',
    contractDuration: '5 months',
    relieverName: 'VACANT',
  },
  {
    id: 'gantt-11',
    vessel: 'MV Coral Pioneer',
    crewMember: 'A. Fjord',
    rank: 'Master',
    signOnDate: '2026-05-06',
    signOffDate: '2026-05-23',
    portSignOn: 'Oslo',
    portSignOff: 'Rotterdam',
    status: 'on_board',
    contractDuration: '6 months',
    relieverName: '',
  },
  {
    id: 'gantt-12',
    vessel: 'MV Coral Pioneer',
    crewMember: 'GAP — No Reliever Assigned',
    rank: 'C/E',
    signOnDate: '2026-05-18',
    signOffDate: '2026-05-31',
    portSignOn: 'Rotterdam',
    portSignOff: 'Singapore',
    status: 'gap_emergency',
    contractDuration: 'Urgent',
    relieverName: '',
  },
  {
    id: 'gantt-13',
    vessel: 'MV Northern Crest',
    crewMember: 'Emergency Repatriation',
    rank: 'Master',
    signOnDate: '2026-05-04',
    signOffDate: '2026-05-16',
    portSignOn: 'Houston',
    portSignOff: 'Rotterdam',
    status: 'gap_emergency',
    contractDuration: 'Urgent Relief',
    relieverName: '',
  },
];

const GANTT_STORAGE_KEY = 'co-gantt-planner-items-v2';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

/**
 * Strict deduplication helper: eliminates duplicates by ID and by unique seafarer vessel assignment key
 */
function deduplicateGanttItems(list = []) {
  if (!Array.isArray(list)) return [];
  const seenIds = new Set();
  const seenKeys = new Set();
  const result = [];

  for (const item of list) {
    if (!item) continue;
    const id = String(item.id || item._id || '').trim();
    const vessel = String(item.vessel || '').toLowerCase().trim();
    const crew = String(item.crewMember || '').toLowerCase().trim();
    const rank = String(item.rank || '').toLowerCase().trim();
    const signOn = String(item.signOnDate || '').slice(0, 10);
    const signOff = String(item.signOffDate || '').slice(0, 10);

    // Business keys for seafarer assignment on a vessel
    const key1 = `${vessel}::${crew}::${rank}::${signOn}`;
    const key2 = `${vessel}::${crew}::${signOn}`;
    const key3 = `${vessel}::${crew}::${signOff}`;

    if (id && seenIds.has(id)) continue;
    if (crew && crew !== 'seafarer') {
      if (seenKeys.has(key1) || seenKeys.has(key2) || seenKeys.has(key3)) {
        continue;
      }
      seenKeys.add(key1);
      seenKeys.add(key2);
      seenKeys.add(key3);
    }

    if (id) seenIds.add(id);
    result.push(item);
  }
  return result;
}

export function CmGanttPlannerScreen({
  activeTabs,
  setActiveTabs,
  screenRootId = 's-gantt',
  wrapClassName = '',
  extraTabs = [],
}) {
  // State with strict deduplication
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(GANTT_STORAGE_KEY);
      if (saved) return deduplicateGanttItems(JSON.parse(saved));
    } catch {
      // ignore
    }
    return deduplicateGanttItems(INITIAL_GANTT_DATA);
  });

  // Filter states
  const [viewMode, setViewMode] = useState('month'); // 'date' | 'month' | 'year'
  const [selectedYear, setSelectedYear] = useState(() => new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().getMonth());
  const [vesselFilter, setVesselFilter] = useState('All');
  const [rankFilter, setRankFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected item modal / detail
  const [selectedBar, setSelectedBar] = useState(null);
  const [quickSignOnOpen, setQuickSignOnOpen] = useState(false);
  const [quickSignOffOpen, setQuickSignOffOpen] = useState(false);
  const [quickOtbOpen, setQuickOtbOpen] = useState(false);
  const [portalHost, setPortalHost] = useState(null);

  useEffect(() => {
    setPortalHost(findPortalHost());
  }, []);

  const light = hostIsLight(portalHost);

  // Dragging state
  const [dragging, setDragging] = useState(null); // { id, handle: 'bar'|'left'|'right', startX, originalStart, originalEnd }
  const trackRef = useRef(null);

  // Helper to convert any CrewChange / Sign-On / Sign-Off record to a Gantt bar
  const convertRecordToGanttBar = useCallback((data) => {
    if (!data) return null;
    const id = String(data.id || data._id || 'gantt-' + Date.now());

    // Crew member name extraction
    let crewMember =
      data.crewMember ||
      data.seafarerName ||
      data.onSigners?.[0]?.name ||
      data.offSigners?.[0]?.name ||
      (data.onSigners?.[0]?.crew?.personalInfo
        ? `${data.onSigners[0].crew.personalInfo.firstName || ''} ${data.onSigners[0].crew.personalInfo.lastName || ''}`.trim()
        : '') ||
      (data.offSigners?.[0]?.crew?.personalInfo
        ? `${data.offSigners[0].crew.personalInfo.firstName || ''} ${data.offSigners[0].crew.personalInfo.lastName || ''}`.trim()
        : '') ||
      'Seafarer';

    // Rank extraction
    let rank =
      data.rank ||
      data.onSigners?.[0]?.rank ||
      data.offSigners?.[0]?.rank ||
      data.onSigners?.[0]?.crew?.rank ||
      data.offSigners?.[0]?.crew?.rank ||
      'C/O';

    // Vessel extraction
    let vessel =
      typeof data.vessel === 'object' && data.vessel?.name
        ? data.vessel.name
        : (data.vesselName || data.vessel || 'MV Nordic Spirit');

    const isSignOn =
      String(data.changeType || data.type || '').toLowerCase().includes('sign on') ||
      Boolean(data.onSigners?.length && !data.offSigners?.length);

    const targetDate = data.targetDate || data.createdAt || new Date().toISOString().slice(0, 10);
    const d = new Date(targetDate);
    const validDate = !Number.isNaN(d.getTime()) ? d : new Date();

    const signOn = isSignOn
      ? validDate.toISOString().slice(0, 10)
      : new Date(validDate.getTime() - 16 * 86400000).toISOString().slice(0, 10);

    const signOff = isSignOn
      ? new Date(validDate.getTime() + 16 * 86400000).toISOString().slice(0, 10)
      : validDate.toISOString().slice(0, 10);

    const port =
      data.port ||
      data.embarkationPort ||
      data.disembarkationPort ||
      (isSignOn ? 'Fujairah' : 'Singapore');

    return {
      id,
      vessel,
      crewMember,
      rank,
      signOnDate: signOn,
      signOffDate: signOff,
      portSignOn: isSignOn ? port : 'Singapore',
      portSignOff: !isSignOn ? port : 'Fujairah',
      status: isSignOn ? 'on_board' : 'approaching_end',
      contractDuration: data.contractDuration || '6 months',
      relieverName: data.replacementCrew || data.relieverName || '',
    };
  }, []);

  // Load and merge live Sign-On / Sign-Off and Crew Change records from API & LocalStorage
  useEffect(() => {
    let cancelled = false;

    const loadLiveRecords = async () => {
      try {
        const [remoteChanges, localSoo] = await Promise.all([
          fetchCrewChangesForTab('all').catch(() => []),
          Promise.resolve(getLocalSignOnOff() || []),
        ]);

        if (cancelled) return;

        const allRecords = [...localSoo, ...(Array.isArray(remoteChanges) ? remoteChanges : [])];
        const convertedBars = allRecords
          .map(convertRecordToGanttBar)
          .filter(Boolean);

        setItems((prev) => {
          const merged = deduplicateGanttItems([...convertedBars, ...prev, ...INITIAL_GANTT_DATA]);
          try {
            localStorage.setItem(GANTT_STORAGE_KEY, JSON.stringify(merged));
          } catch {}
          return merged;
        });
      } catch (err) {
        console.warn('Gantt planner sync error:', err);
      }
    };

    loadLiveRecords();

    return () => {
      cancelled = true;
    };
  }, [convertRecordToGanttBar]);

  // Realtime Socket.IO Sync + in-window custom events for Gantt & Sign-On/Off
  useEffect(() => {
    const handleUpsert = (data) => {
      if (!data) return;
      const bar = convertRecordToGanttBar(data);
      if (!bar) return;
      console.log('⚡ [Socket.IO / Event] Live Gantt upsert:', bar);
      setItems((prev) => {
        const next = deduplicateGanttItems([bar, ...prev]);
        try {
          localStorage.setItem(GANTT_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    };

    const handleDelete = (id) => {
      if (!id) return;
      console.log('⚡ [Socket.IO / Event] Live Gantt delete:', id);
      setItems((prev) => {
        const next = prev.filter((i) => String(i.id || i._id) !== String(id));
        try {
          localStorage.setItem(GANTT_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    };

    // 1. Socket.IO Gantt Drag Updates
    const unsubGantt = subscribeToGanttUpdates((updatedList) => {
      if (Array.isArray(updatedList) && updatedList.length > 0) {
        console.log('⚡ [Socket.IO] Realtime Gantt rotation update received');
        setItems(updatedList);
        try {
          localStorage.setItem(GANTT_STORAGE_KEY, JSON.stringify(updatedList));
        } catch {}
      }
    });

    // 2. Socket.IO Crew Change / Sign-On / Sign-Off Events
    const unsubCrew = subscribeToCrewChanges(({ type, data }) => {
      console.log('⚡ [Socket.IO] Crew change event on Gantt:', type, data);
      if ((type === 'created' || type === 'updated') && data) {
        handleUpsert(data);
      } else if (type === 'deleted' && (data?.id || data?._id)) {
        handleDelete(data.id || data._id);
      }
    });

    // 3. Same-window instant CustomEvents (0ms latency without refresh)
    const onLocalSignOnOffChange = (e) => {
      if (e.detail) handleUpsert(e.detail);
    };
    const onLocalCrewChangeDelete = (e) => {
      if (e.detail?.id) handleDelete(e.detail.id);
    };

    window.addEventListener('signonoff:change', onLocalSignOnOffChange);
    window.addEventListener('crew_change:deleted', onLocalCrewChangeDelete);

    return () => {
      if (typeof unsubGantt === 'function') unsubGantt();
      if (typeof unsubCrew === 'function') unsubCrew();
      window.removeEventListener('signonoff:change', onLocalSignOnOffChange);
      window.removeEventListener('crew_change:deleted', onLocalCrewChangeDelete);
    };
  }, [convertRecordToGanttBar]);

  // Save to local storage and broadcast over Socket.IO on change
  const persistItems = (newItems) => {
    setItems(newItems);
    emitGanttUpdate(newItems);
    try {
      localStorage.setItem(GANTT_STORAGE_KEY, JSON.stringify(newItems));
    } catch {
      // ignore
    }
  };

  // Timeline boundaries calculation
  const timelineRange = useMemo(() => {
    if (viewMode === 'date') {
      // 30-31 days of selected month and year
      const start = new Date(selectedYear, selectedMonth, 1);
      const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
      const end = new Date(selectedYear, selectedMonth, daysInMonth, 23, 59, 59);
      return { start, end, totalDays: daysInMonth, type: 'date' };
    }
    if (viewMode === 'year') {
      // 2 Years (selectedYear and next year)
      const start = new Date(selectedYear - 1, 0, 1);
      const end = new Date(selectedYear + 1, 11, 31, 23, 59, 59);
      const totalDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
      return { start, end, totalDays, type: 'year' };
    }
    // Default: 'month' (Full 12 months of selectedYear)
    const start = new Date(selectedYear, 0, 1);
    const end = new Date(selectedYear, 11, 31, 23, 59, 59);
    const totalDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return { start, end, totalDays, type: 'month' };
  }, [viewMode, selectedYear, selectedMonth]);

  // Timeline columns header
  const timelineColumns = useMemo(() => {
    if (viewMode === 'date') {
      const days = [];
      const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
      for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(selectedYear, selectedMonth, d);
        const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
        days.push({
          label: `${d}`,
          sub: dateObj.toLocaleDateString('en-US', { weekday: 'narrow' }),
          isWeekend,
          dateObj,
        });
      }
      return days;
    }
    if (viewMode === 'year') {
      const quarters = [];
      for (let y = selectedYear - 1; y <= selectedYear + 1; y++) {
        quarters.push({ label: `Q1 ${y}`, sub: `Jan-Mar` });
        quarters.push({ label: `Q2 ${y}`, sub: `Apr-Jun` });
        quarters.push({ label: `Q3 ${y}`, sub: `Jul-Sep` });
        quarters.push({ label: `Q4 ${y}`, sub: `Oct-Dec` });
      }
      return quarters;
    }
    // Month View (12 months)
    return MONTH_NAMES.map((m, idx) => ({
      label: m.toUpperCase(),
      sub: `${selectedYear}`,
      monthIdx: idx,
    }));
  }, [viewMode, selectedYear, selectedMonth]);

  // Filtered items with strict deduplication
  const filteredItems = useMemo(() => {
    const cleanItems = deduplicateGanttItems(items);
    return cleanItems.filter((item) => {
      if (vesselFilter !== 'All' && item.vessel !== vesselFilter) return false;
      if (rankFilter !== 'All' && item.rank !== rankFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const text = `${item.crewMember} ${item.vessel} ${item.rank} ${item.portSignOn} ${item.portSignOff}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [items, vesselFilter, rankFilter, statusFilter, searchQuery]);

  // Group by vessel
  const vesselGroups = useMemo(() => {
    const groups = {};
    filteredItems.forEach((item) => {
      if (!groups[item.vessel]) groups[item.vessel] = [];
      groups[item.vessel].push(item);
    });
    return groups;
  }, [filteredItems]);

  // Position calculation helper: converts Date string to percentage [0, 100]
  const getBarPosition = useCallback((signOnStr, signOffStr, contractDuration) => {
    const { start, end } = timelineRange;
    let itemStart = new Date(signOnStr).getTime();
    let itemEnd = new Date(signOffStr).getTime();

    if (viewMode === 'month' || viewMode === 'year') {
      // In Month (12M) and Year (Multi-Year) view, seafarer assignments represent full 4-6 months contract tenure
      let durationMonths = 6;
      if (contractDuration) {
        const match = String(contractDuration).match(/(\d+)/);
        if (match) durationMonths = parseInt(match[1], 10);
      }

      const s = new Date(signOnStr);
      const e = new Date(signOffStr);
      const daysDiff = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);

      // If the dates are short rotation stints (< 45 days),
      // expand to full contract tenure (e.g. 5-6 months) for Month and Year view!
      if (daysDiff < 45) {
        const expandedEnd = new Date(s.getFullYear(), s.getMonth() + durationMonths, s.getDate());
        itemEnd = expandedEnd.getTime();
      }
    }

    const totalDuration = end.getTime() - start.getTime();

    const leftPercent = Math.max(0, Math.min(100, ((itemStart - start.getTime()) / totalDuration) * 100));
    const rightPercent = Math.max(0, Math.min(100, ((itemEnd - start.getTime()) / totalDuration) * 100));
    const widthPercent = Math.max(2.5, rightPercent - leftPercent);

    return {
      left: `${leftPercent.toFixed(2)}%`,
      width: `${widthPercent.toFixed(2)}%`,
      isVisible: itemEnd >= start.getTime() && itemStart <= end.getTime(),
    };
  }, [timelineRange, viewMode]);

  // Get status badge & color gradient
  const getStatusStyle = (status) => {
    switch (status) {
      case 'on_board':
        return {
          background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
          border: '1px solid #34d399',
          color: '#ffffff',
          label: 'On Board',
        };
      case 'reliever_assigned':
        return {
          background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)',
          border: '1px solid #60a5fa',
          color: '#ffffff',
          label: 'Reliever Assigned',
        };
      case 'approaching_end':
        return {
          background: 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)',
          border: '1px solid #fbbf24',
          color: '#ffffff',
          label: 'Approaching Sign-Off',
        };
      case 'gap_emergency':
        return {
          background: 'linear-gradient(90deg, #ef4444 0%, #b91c1c 100%)',
          border: '1px solid #f87171',
          color: '#ffffff',
          label: 'Gap / Urgent Relief',
        };
      default:
        return {
          background: 'linear-gradient(90deg, #0284c7 0%, #0369a1 100%)',
          border: '1px solid #38bdf8',
          color: '#ffffff',
          label: 'Scheduled',
        };
    }
  };

  // Drag & Drop handlers
  const handleMouseDown = (e, item, handle = 'bar') => {
    e.preventDefault();
    e.stopPropagation();

    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();

    setDragging({
      id: item.id,
      handle,
      startX: e.clientX,
      trackWidth: rect.width,
      origSignOn: new Date(item.signOnDate),
      origSignOff: new Date(item.signOffDate),
      crewMember: item.crewMember,
      vessel: item.vessel,
    });
  };

  const handleMouseMove = useCallback((e) => {
    if (!dragging) return;
    const dx = e.clientX - dragging.startX;
    const { start, end } = timelineRange;
    const totalMs = end.getTime() - start.getTime();
    const msDelta = (dx / dragging.trackWidth) * totalMs;

    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== dragging.id) return it;

        let newSignOn = it.signOnDate;
        let newSignOff = it.signOffDate;

        if (dragging.handle === 'bar') {
          const s = new Date(dragging.origSignOn.getTime() + msDelta);
          const f = new Date(dragging.origSignOff.getTime() + msDelta);
          newSignOn = s.toISOString().slice(0, 10);
          newSignOff = f.toISOString().slice(0, 10);
        } else if (dragging.handle === 'left') {
          const s = new Date(dragging.origSignOn.getTime() + msDelta);
          if (s < new Date(it.signOffDate)) {
            newSignOn = s.toISOString().slice(0, 10);
          }
        } else if (dragging.handle === 'right') {
          const f = new Date(dragging.origSignOff.getTime() + msDelta);
          if (f > new Date(it.signOnDate)) {
            newSignOff = f.toISOString().slice(0, 10);
          }
        }

        return { ...it, signOnDate: newSignOn, signOffDate: newSignOff };
      })
    );
  }, [dragging, timelineRange]);

  const handleMouseUp = useCallback(() => {
    if (dragging) {
      setItems((latestItems) => {
        const updated = latestItems.find((i) => i.id === dragging.id);
        if (updated) {
          toast.success(
            `Schedule updated for ${updated.crewMember} (${formatDateShort(updated.signOnDate)} → ${formatDateShort(updated.signOffDate)})`,
            { duration: 3000 }
          );
        }
        emitGanttUpdate(latestItems);
        try {
          localStorage.setItem(GANTT_STORAGE_KEY, JSON.stringify(latestItems));
        } catch {}
        return latestItems;
      });
      setDragging(null);
    }
  }, [dragging]);

  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragging, handleMouseMove, handleMouseUp]);

  // Unique vessels list for filter
  const allFleetVessels = useMemo(() => {
    const list = getClientVessels() || [];
    const names = new Set(['MV Meridian Star', 'MV Nordic Spirit', 'MV Gulf Pioneer', 'MV Coral Pioneer', 'MV Northern Crest', ...list.map((v) => v.name || v.id)]);
    return Array.from(names);
  }, []);

  const rootClass = ['screen', 'active', wrapClassName].filter(Boolean).join(' ');

  return (
    <div className={rootClass} id={screenRootId} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Header Card */}
      <div className="card" style={{ marginBottom: 0 }}>
        <div className="ch" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <i className="fa-solid fa-chart-gantt" style={{ color: 'var(--brand)', fontSize: 20 }} />
            <div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
                Fleet Rotation Gantt Planner — Sign-On / Sign-Off
              </h3>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                Visual rotation planning with Sign-On/Sign-Off dates &amp; interactive Drag-and-Drop scheduling
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="ca" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span
              className="b green"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                padding: '4px 10px',
                borderRadius: 20,
              }}
              title="Real-time Socket.IO synchronization active"
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#22c55e',
                  boxShadow: '0 0 8px #22c55e',
                  display: 'inline-block',
                }}
              />
              Live Sync Active
            </span>
            <button
              type="button"
              className="tbtn pri"
              onClick={() => setQuickSignOnOpen(true)}
              style={{ fontWeight: 600 }}
            >
              <i className="fa-solid fa-plane-arrival" /> + Process Sign-On
            </button>
            <button
              type="button"
              className="tbtn orange"
              onClick={() => setQuickSignOffOpen(true)}
              style={{ fontWeight: 600 }}
            >
              <i className="fa-solid fa-plane-departure" /> + Process Sign-Off
            </button>
            <button
              type="button"
              className="tbtn brand"
              onClick={() => setQuickOtbOpen(true)}
              style={{ fontWeight: 600 }}
            >
              <i className="fa-solid fa-file-contract" /> + OTB Letter
            </button>
          </div>
        </div>

        {/* Filter Toolbar: Date / Month / Year View Mode + Filters */}
        <div
          style={{
            marginTop: 16,
            paddingTop: 14,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {/* Left: View Mode Toggle (Date-wise, Month-wise, Year-wise) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text2)', marginRight: 4, textTransform: 'uppercase' }}>
              Time Scale:
            </span>
            <div className="tabs" style={{ margin: 0, display: 'inline-flex', padding: 2, background: 'rgba(0,0,0,0.15)', borderRadius: 8 }}>
              <button
                type="button"
                className={`tb ${viewMode === 'date' ? 'active' : ''}`}
                onClick={() => setViewMode('date')}
                style={{ padding: '5px 12px', fontSize: 11, fontWeight: 600, borderRadius: 6 }}
              >
                <i className="fa-regular fa-calendar-day" /> Date Wise (Days)
              </button>
              <button
                type="button"
                className={`tb ${viewMode === 'month' ? 'active' : ''}`}
                onClick={() => setViewMode('month')}
                style={{ padding: '5px 12px', fontSize: 11, fontWeight: 600, borderRadius: 6 }}
              >
                <i className="fa-regular fa-calendar" /> Month Wise (12M)
              </button>
              <button
                type="button"
                className={`tb ${viewMode === 'year' ? 'active' : ''}`}
                onClick={() => setViewMode('year')}
                style={{ padding: '5px 12px', fontSize: 11, fontWeight: 600, borderRadius: 6 }}
              >
                <i className="fa-regular fa-calendar-days" /> Year Wise (Multi-Year)
              </button>
            </div>
          </div>

          {/* Middle: Year and Month Pickers */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {viewMode === 'date' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600 }}>Month:</span>
                <button
                  type="button"
                  style={{
                    padding: '4px 7px',
                    fontSize: 11,
                    borderRadius: 4,
                    background: 'var(--navy3)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedMonth((prev) => (prev > 0 ? prev - 1 : 11))}
                  title="Previous Month"
                >
                  <i className="fa-solid fa-chevron-left" />
                </button>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  style={{
                    padding: '5px 10px',
                    fontSize: 12,
                    borderRadius: 6,
                    background: 'var(--navy3)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {MONTH_NAMES.map((name, idx) => (
                    <option key={name} value={idx}>
                      {name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  style={{
                    padding: '4px 7px',
                    fontSize: 11,
                    borderRadius: 4,
                    background: 'var(--navy3)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedMonth((prev) => (prev < 11 ? prev + 1 : 0))}
                  title="Next Month"
                >
                  <i className="fa-solid fa-chevron-right" />
                </button>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600 }}>Year:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                style={{
                  padding: '5px 10px',
                  fontSize: 12,
                  borderRadius: 6,
                  background: 'var(--navy3)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              >
                {[2024, 2025, 2026, 2027, 2028].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right: Filters & Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <select
              value={vesselFilter}
              onChange={(e) => setVesselFilter(e.target.value)}
              style={{
                padding: '5px 10px',
                fontSize: 12,
                borderRadius: 6,
                background: 'var(--navy3)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
            >
              <option value="All">All Vessels</option>
              {allFleetVessels.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '5px 10px',
                fontSize: 12,
                borderRadius: 6,
                background: 'var(--navy3)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
            >
              <option value="All">All Statuses</option>
              <option value="on_board">On Board</option>
              <option value="reliever_assigned">Reliever Assigned</option>
              <option value="approaching_end">Approaching Sign-Off</option>
              <option value="gap_emergency">Gap / Emergency</option>
            </select>

            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search crew or vessel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  padding: '5px 10px 5px 26px',
                  fontSize: 12,
                  borderRadius: 6,
                  background: 'var(--navy3)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  width: 160,
                }}
              />
              <i
                className="fa-solid fa-magnifying-glass"
                style={{
                  position: 'absolute',
                  left: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: 11,
                  color: 'var(--text2)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Gantt Visual Board Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Timeline Header Row */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--border)',
            background: 'rgba(0, 0, 0, 0.12)',
            position: 'sticky',
            top: 0,
            zIndex: 10,
            width: '100%',
          }}
        >
          {/* Fixed Left Column Header */}
          <div
            style={{
              width: 220,
              minWidth: 220,
              padding: '10px 14px',
              fontWeight: 700,
              fontSize: 11,
              color: 'var(--text2)',
              borderRight: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              background: 'inherit',
            }}
          >
            <span>Vessel / Rank / Crew</span>
            <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--brand)' }}>
              {filteredItems.length}
            </span>
          </div>

          {/* Dynamic Timeline Header */}
          <div
            ref={trackRef}
            style={{
              flex: 1,
              width: '100%',
              display: 'flex',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {timelineColumns.map((col, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  padding: '8px 2px',
                  textAlign: 'center',
                  borderRight: idx < timelineColumns.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  background: col.isWeekend ? 'rgba(0,0,0,0.08)' : 'transparent',
                }}
              >
                <div style={{ fontSize: viewMode === 'date' ? 11 : 10, fontWeight: 700, color: 'var(--text)' }}>
                  {col.label}
                </div>
                {col.sub && (
                  <div style={{ fontSize: 9, color: 'var(--text2)', marginTop: 1 }}>
                    {col.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Gantt Body: Grouped by Vessel */}
        <div style={{ width: '100%' }}>
          <div style={{ width: '100%' }}>
            {Object.keys(vesselGroups).length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text2)' }}>
                <i className="fa-solid fa-ship" style={{ fontSize: 32, marginBottom: 12, opacity: 0.4 }} />
                <div>No assignments match the selected filters.</div>
              </div>
            ) : (
              Object.entries(vesselGroups).map(([vesselName, groupItems]) => (
                <div key={vesselName} style={{ borderBottom: '1px solid var(--border)' }}>
                  {/* Vessel Banner Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      background: 'rgba(0, 105, 92, 0.08)',
                      padding: '8px 16px',
                      borderLeft: '4px solid var(--brand)',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: 8, fontSize: 13 }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>
                      {vesselName}
                    </span>
                    <span
                      style={{
                        marginLeft: 10,
                        fontSize: 10,
                        padding: '1px 8px',
                        borderRadius: 10,
                        background: 'rgba(0,105,92,0.18)',
                        color: 'var(--brand-light, #2ecc71)',
                        fontWeight: 600,
                      }}
                    >
                      {groupItems.length} crew onboard
                    </span>
                  </div>

                  {/* Vessel Rows */}
                  {groupItems.map((item) => {
                    const pos = getBarPosition(item.signOnDate, item.signOffDate, item.contractDuration);
                    const statusConfig = getStatusStyle(item.status);
                    const isDraggingThis = dragging?.id === item.id;

                    return (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          borderBottom: '1px solid rgba(255,255,255,0.04)',
                          minHeight: 46,
                          transition: 'background 0.15s',
                        }}
                        className="gantt-item-row"
                      >
                        {/* Left Info Column */}
                        <div
                          style={{
                            width: 220,
                            minWidth: 220,
                            padding: '6px 14px',
                            borderRight: '1px solid var(--border)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          onClick={() => setSelectedBar(item)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>
                              {item.crewMember}
                            </span>
                            <span
                              style={{
                                fontSize: 10,
                                fontWeight: 700,
                                color: 'var(--brand)',
                                background: 'rgba(0,0,0,0.2)',
                                padding: '1px 6px',
                                borderRadius: 4,
                              }}
                            >
                              {item.rank}
                            </span>
                          </div>
                          <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 2, display: 'flex', gap: 8 }}>
                            <span>🛫 {formatDateShort(item.signOnDate)}</span>
                            <span>→</span>
                            <span>🛬 {formatDateShort(item.signOffDate)}</span>
                          </div>
                        </div>

                        {/* Right Gantt Track Column */}
                        <div
                          style={{
                            flex: 1,
                            height: 38,
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 4px',
                            background: 'rgba(0,0,0,0.03)',
                          }}
                        >
                          {/* Background Grid Lines */}
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              pointerEvents: 'none',
                            }}
                          >
                            {timelineColumns.map((col, cIdx) => (
                              <div
                                key={cIdx}
                                style={{
                                  flex: 1,
                                  borderRight: '1px dashed rgba(255,255,255,0.04)',
                                  background: col.isWeekend ? 'rgba(0,0,0,0.04)' : 'transparent',
                                }}
                              />
                            ))}
                          </div>

                          {/* Gantt Bar */}
                          {pos.isVisible && (
                            <div
                              className="gantt-bar"
                              style={{
                                position: 'absolute',
                                left: pos.left,
                                width: pos.width,
                                height: 28,
                                borderRadius: 6,
                                background: statusConfig.background,
                                border: statusConfig.border,
                                color: statusConfig.color,
                                boxShadow: isDraggingThis
                                  ? '0 8px 24px rgba(0,0,0,0.5), 0 0 0 2px #fff'
                                  : '0 2px 6px rgba(0,0,0,0.25)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0 8px',
                                cursor: 'grab',
                                userSelect: 'none',
                                zIndex: isDraggingThis ? 20 : 5,
                                opacity: isDraggingThis ? 0.95 : 1,
                                transform: isDraggingThis ? 'scale(1.02)' : 'none',
                                transition: isDraggingThis ? 'none' : 'transform 0.15s, box-shadow 0.15s',
                              }}
                              onMouseDown={(e) => handleMouseDown(e, item, 'bar')}
                              onClick={() => setSelectedBar(item)}
                              title="Click to view details or Drag horizontally to change Sign-On / Sign-Off dates"
                            >
                              {/* Left Resize / Sign-On Handle */}
                              <div
                                style={{
                                  position: 'absolute',
                                  left: 0,
                                  top: 0,
                                  bottom: 0,
                                  width: 8,
                                  cursor: 'ew-resize',
                                  borderRadius: '6px 0 0 6px',
                                  background: 'rgba(255,255,255,0.25)',
                                }}
                                onMouseDown={(e) => handleMouseDown(e, item, 'left')}
                                title="Drag to adjust Sign-On Date"
                              />

                              {/* Bar Content: Sign-On Badge, Name & Sign-Off Badge */}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  overflow: 'hidden',
                                  whiteSpace: 'nowrap',
                                  fontSize: 10.5,
                                  fontWeight: 600,
                                  width: '100%',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: 9,
                                    background: 'rgba(0,0,0,0.35)',
                                    padding: '1px 5px',
                                    borderRadius: 3,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 3,
                                    flexShrink: 0,
                                  }}
                                  title={`Sign-On: ${formatDateShort(item.signOnDate)} at ${item.portSignOn}`}
                                >
                                  <i className="fa-solid fa-plane-arrival" /> {formatDateShort(item.signOnDate)}
                                </span>

                                <span
                                  style={{
                                    flex: 1,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    textAlign: 'center',
                                  }}
                                >
                                  {item.crewMember} ({item.rank})
                                </span>

                                <span
                                  style={{
                                    fontSize: 9,
                                    background: 'rgba(0,0,0,0.35)',
                                    padding: '1px 5px',
                                    borderRadius: 3,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 3,
                                    flexShrink: 0,
                                  }}
                                  title={`Sign-Off: ${formatDateShort(item.signOffDate)} at ${item.portSignOff}`}
                                >
                                  <i className="fa-solid fa-plane-departure" /> {formatDateShort(item.signOffDate)}
                                </span>
                              </div>

                              {/* Right Resize / Sign-Off Handle */}
                              <div
                                style={{
                                  position: 'absolute',
                                  right: 0,
                                  top: 0,
                                  bottom: 0,
                                  width: 8,
                                  cursor: 'ew-resize',
                                  borderRadius: '0 6px 6px 0',
                                  background: 'rgba(255,255,255,0.25)',
                                }}
                                onMouseDown={(e) => handleMouseDown(e, item, 'right')}
                                title="Drag to adjust Sign-Off Date"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Status Legend */}
        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--border)',
            background: 'rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase' }}>
              Legend:
            </span>
            <span style={{ fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: 'linear-gradient(90deg,#10b981,#059669)' }} />
              On Board (Active)
            </span>
            <span style={{ fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: 'linear-gradient(90deg,#3b82f6,#1d4ed8)' }} />
              Reliever Assigned
            </span>
            <span style={{ fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: 'linear-gradient(90deg,#f59e0b,#d97706)' }} />
              Approaching Sign-Off (&lt;30d)
            </span>
            <span style={{ fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: 'linear-gradient(90deg,#ef4444,#b91c1c)' }} />
              Gap / Emergency Relief
            </span>
          </div>

          <div style={{ fontSize: 11, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <i className="fa-solid fa-hand" /> Click &amp; Drag any bar to adjust Sign-On &amp; Sign-Off timeline
          </div>
        </div>
      </div>

      {/* Assignment Detail Modal / Drawer */}
      {selectedBar && portalHost && createPortal(
        <div
          className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedBar(null);
          }}
          role="presentation"
        >
          <div
            className="co-modal-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 760,
              maxHeight: 'min(90vh, 840px)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
            }}
          >
            <div
              className="co-modal-content"
              role="dialog"
              aria-modal="true"
              aria-label={`Assignment & Rotation Details — ${selectedBar.crewMember}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                minHeight: 0,
                maxHeight: 'min(90vh, 840px)',
                overflow: 'hidden',
              }}
            >
              {/* Header */}
              <div className="co-modal-header" style={{ flexShrink: 0 }}>
                <h3>
                  <i className="fa-solid fa-clipboard-user" style={{ color: 'var(--brand)' }} />
                  Assignment &amp; Rotation Details — {selectedBar.crewMember}
                </h3>
                <button
                  type="button"
                  className="co-modal-close"
                  aria-label="Close"
                  onClick={() => setSelectedBar(null)}
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>

              {/* Body */}
              <div
                className="co-modal-body"
                style={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: 'auto',
                  padding: '20px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div className="form-row">
                  <div className="fi">
                    <label>CREW MEMBER</label>
                    <input type="text" value={selectedBar.crewMember} readOnly disabled />
                  </div>
                  <div className="fi">
                    <label>RANK</label>
                    <input type="text" value={selectedBar.rank} readOnly disabled />
                  </div>
                  <div className="fi">
                    <label>VESSEL</label>
                    <input type="text" value={selectedBar.vessel} readOnly disabled />
                  </div>
                </div>

                <div className="form-row">
                  <div className="fi">
                    <label>SIGN-ON DATE (EMBARKATION)</label>
                    <input
                      type="date"
                      value={selectedBar.signOnDate}
                      onChange={(e) => {
                        const newDate = e.target.value;
                        setSelectedBar((prev) => ({ ...prev, signOnDate: newDate }));
                        setItems((prev) =>
                          prev.map((i) => (i.id === selectedBar.id ? { ...i, signOnDate: newDate } : i))
                        );
                      }}
                    />
                  </div>
                  <div className="fi">
                    <label>PORT OF EMBARKATION</label>
                    <input
                      type="text"
                      placeholder="e.g. Singapore, Fujairah"
                      value={selectedBar.portSignOn || 'Fujairah'}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedBar((prev) => ({ ...prev, portSignOn: val }));
                        setItems((prev) =>
                          prev.map((i) => (i.id === selectedBar.id ? { ...i, portSignOn: val } : i))
                        );
                      }}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="fi">
                    <label>SIGN-OFF DATE (DISEMBARKATION)</label>
                    <input
                      type="date"
                      value={selectedBar.signOffDate}
                      onChange={(e) => {
                        const newDate = e.target.value;
                        setSelectedBar((prev) => ({ ...prev, signOffDate: newDate }));
                        setItems((prev) =>
                          prev.map((i) => (i.id === selectedBar.id ? { ...i, signOffDate: newDate } : i))
                        );
                      }}
                    />
                  </div>
                  <div className="fi">
                    <label>PORT OF DISEMBARKATION</label>
                    <input
                      type="text"
                      placeholder="e.g. Rotterdam, India"
                      value={selectedBar.portSignOff || 'Singapore'}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedBar((prev) => ({ ...prev, portSignOff: val }));
                        setItems((prev) =>
                          prev.map((i) => (i.id === selectedBar.id ? { ...i, portSignOff: val } : i))
                        );
                      }}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="fi">
                    <label>CONTRACT DURATION</label>
                    <input type="text" value={selectedBar.contractDuration || '6 months'} readOnly disabled />
                  </div>
                  <div className="fi">
                    <label>RELIEVER / HANDOVER</label>
                    <input type="text" value={selectedBar.relieverName || 'Not Assigned'} readOnly disabled />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div
                className="co-modal-footer"
                style={{
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 24px',
                }}
              >
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="tbtn tbtn-primary"
                    onClick={() => {
                      setSelectedBar(null);
                      setQuickSignOnOpen(true);
                    }}
                  >
                    <i className="fa-solid fa-plane-arrival" /> Process Sign-On
                  </button>
                  <button
                    type="button"
                    className="tbtn orange"
                    onClick={() => {
                      setSelectedBar(null);
                      setQuickSignOffOpen(true);
                    }}
                  >
                    <i className="fa-solid fa-plane-departure" /> Process Sign-Off
                  </button>
                </div>
                <button
                  type="button"
                  className="tbtn co-modal-cancel"
                  onClick={() => {
                    persistItems(items);
                    setSelectedBar(null);
                    toast.success('Assignment details saved!');
                  }}
                >
                  Save &amp; Close
                </button>
              </div>
            </div>
          </div>
        </div>,
        portalHost
      )}

      {/* Popups for Process Sign-On, Sign-Off, OTB */}
      <SignOnOffFormModal
        open={quickSignOnOpen}
        type="Sign On"
        onClose={() => setQuickSignOnOpen(false)}
        onCreated={(rec) => {
          setQuickSignOnOpen(false);
          const targetDate = rec.targetDate || new Date().toISOString().slice(0, 10);
          const d = new Date(targetDate);
          const signOff = new Date(d.getTime() + 16 * 86400000).toISOString().slice(0, 10);
          const newGantt = {
            id: rec.id || rec._id || 'gantt-' + Date.now(),
            vessel: rec.vesselName || rec.vessel || 'MV Meridian Star',
            crewMember: rec.crewMember || rec.seafarerName || 'Seafarer',
            rank: rec.rank || 'C/O',
            signOnDate: targetDate,
            signOffDate: signOff,
            portSignOn: rec.port || 'Fujairah',
            portSignOff: 'Singapore',
            status: 'on_board',
            contractDuration: rec.contractDuration || '6 months',
            relieverName: rec.replacementCrew || '',
          };
          persistItems([newGantt, ...items]);
        }}
      />

      <SignOnOffFormModal
        open={quickSignOffOpen}
        type="Sign Off"
        onClose={() => setQuickSignOffOpen(false)}
        onCreated={(rec) => {
          setQuickSignOffOpen(false);
          const targetDate = rec.targetDate || new Date().toISOString().slice(0, 10);
          const d = new Date(targetDate);
          const signOn = new Date(d.getTime() - 16 * 86400000).toISOString().slice(0, 10);
          const newGantt = {
            id: rec.id || rec._id || 'gantt-' + Date.now(),
            vessel: rec.vesselName || rec.vessel || 'MV Meridian Star',
            crewMember: rec.crewMember || rec.seafarerName || 'Seafarer',
            rank: rec.rank || 'C/O',
            signOnDate: signOn,
            signOffDate: targetDate,
            portSignOn: 'Fujairah',
            portSignOff: rec.port || 'Singapore',
            status: 'approaching_end',
            contractDuration: rec.contractDuration || '6 months',
            relieverName: rec.replacementCrew || '',
          };
          persistItems([newGantt, ...items]);
        }}
      />

      <OtbLetterFormModal
        open={quickOtbOpen}
        onClose={() => setQuickOtbOpen(false)}
      />
    </div>
  );
}
