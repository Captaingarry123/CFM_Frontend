import { create } from 'zustand';

const PAGE_SIZES = [5, 10, 25];

export const useRecordViewStore = create((set) => ({
  pageSize: 5,
  pageSizes: PAGE_SIZES,
  query: '',
  setPageSize: (pageSize) => set({ pageSize }),
  setQuery: (query) => set({ query }),
}));

export function RecordViewProvider({ children }) {
  return children;
}

export function useRecordView() {
  return useRecordViewStore();
}
