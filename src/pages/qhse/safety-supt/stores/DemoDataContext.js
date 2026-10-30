import { createContext, useCallback, useContext, useState } from "react";
import { getDemoRows, getWorkflowDemoRows } from "../shared/mocks/db";

const DemoDataContext = createContext(null);
const STORAGE_KEY = "dexcentral-portal-demo-ui-v1";
const TABLE_IDS = [
  "tbl-inc", "tbl-capa", "tbl-eq", "tbl-insp", "tbl-inv", "tbl-ra", "tbl-psc", "tbl-activities",
  "tbl-esc", "tbl-esc-raised", "tbl-bud", "tbl-bud-lines", "tbl-reports", "tbl-inbox-me",
  "tbl-inbox-progress", "tbl-inbox-external", "tbl-inbox-no-portal", "tbl-inbox-completed",
  "tbl-tasks-assigned", "tbl-tasks-assigned-by-me", "matrix-0", "matrix-1", "matrix-2", "matrix-3", "matrix-4",
];
const initialRecords = () => Object.fromEntries(TABLE_IDS.map((id) => [id, getDemoRows(id)]));

export function DemoDataProvider({ children }) {
  const [records, setRecords] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved && typeof saved === "object" ? { ...initialRecords(), ...saved } : initialRecords();
    } catch {
      return initialRecords();
    }
  });
  const saveNext = (next) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* UI still works for this session. */ } };
  const rowsFor = useCallback((id) => records[id] ?? (id?.startsWith("workflow-") ? getWorkflowDemoRows(id.slice(9)) : getDemoRows(id)), [records]);
  const updateRow = useCallback((id, index, updates) => {
    setRecords((previous) => {
      const base = previous[id] ?? (id?.startsWith("workflow-") ? getWorkflowDemoRows(id.slice(9)) : getDemoRows(id));
      const list = [...base];
      if (!list[index]) return previous;
      list[index] = { ...list[index], ...updates };
      const next = { ...previous, [id]: list }; saveNext(next); return next;
    });
  }, []);
  const addRow = useCallback((id, row) => {
    setRecords((previous) => {
      const base = previous[id] ?? getDemoRows(id);
      const next = { ...previous, [id]: [row, ...base] }; saveNext(next); return next;
    });
  }, []);  const value = { rowsFor, updateRow, addRow };
  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>;
}

export function useDemoData() {
  const value = useContext(DemoDataContext);
  if (!value) throw new Error("useDemoData must be used inside <DemoDataProvider>");
  return value;
}


