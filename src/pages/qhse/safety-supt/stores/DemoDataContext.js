import { create } from 'zustand';
import { getDemoRows, getWorkflowDemoRows } from '../shared/mocks/db';

const STORAGE_KEY = 'dexcentral-portal-demo-ui-v1';
const TABLE_IDS = [
  'tbl-inc', 'tbl-capa', 'tbl-eq', 'tbl-insp', 'tbl-inv', 'tbl-ra', 'tbl-psc', 'tbl-activities',
  'tbl-esc', 'tbl-esc-raised', 'tbl-bud', 'tbl-bud-lines', 'tbl-reports', 'tbl-inbox-me',
  'tbl-inbox-progress', 'tbl-inbox-external', 'tbl-inbox-no-portal', 'tbl-inbox-completed',
  'tbl-tasks-assigned', 'tbl-tasks-assigned-by-me', 'matrix-0', 'matrix-1', 'matrix-2', 'matrix-3', 'matrix-4',
];

const initialRecords = () => Object.fromEntries(TABLE_IDS.map((id) => [id, getDemoRows(id)]));

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== 'object') return initialRecords();
    const initial = initialRecords();
    const merged = { ...initial, ...saved };
    if (Array.isArray(saved['tbl-insp'])) {
      const savedById = new Map(saved['tbl-insp'].filter((row) => row?.ID).map((row) => [row.ID, row]));
      merged['tbl-insp'] = initial['tbl-insp'].map((row) => ({ ...row, ...(savedById.get(row.ID) || {}) }));
    }
    return merged;
  } catch {
    return initialRecords();
  }
}

function saveNext(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* UI still works for this session. */
  }
}

function rowsFrom(records, id) {
  if (id?.startsWith('workflow-')) {
    const seed = getWorkflowDemoRows(id.slice(9));
    const saved = records[id];
    if (!saved) return seed;
    return seed.map((row, index) => saved[index] ? { ...row, ...saved[index] } : row).concat(saved.slice(seed.length));
  }
  return records[id] ?? getDemoRows(id);
}

export const useDemoDataStore = create((set, get) => ({
  records: loadRecords(),
  rowsFor: (id) => rowsFrom(get().records, id),
  updateRow: (id, index, updates) => {
    const previous = get().records;
    const base = rowsFrom(previous, id);
    const list = [...base];
    if (!list[index]) return;
    list[index] = { ...list[index], ...updates };
    const next = { ...previous, [id]: list };
    saveNext(next);
    set({ records: next });
  },
  addRow: (id, row) => {
    const previous = get().records;
    const base = rowsFrom(previous, id);
    const next = { ...previous, [id]: [row, ...base] };
    saveNext(next);
    set({ records: next });
  },
}));

export function DemoDataProvider({ children }) {
  return children;
}

export function useDemoData() {
  const records = useDemoDataStore((s) => s.records);
  const updateRow = useDemoDataStore((s) => s.updateRow);
  const addRow = useDemoDataStore((s) => s.addRow);
  return {
    rowsFor: (id) => rowsFrom(records, id),
    updateRow,
    addRow,
  };
}
