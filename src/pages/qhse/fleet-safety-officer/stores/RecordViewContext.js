import { createContext, useContext, useMemo, useState } from 'react'

const PAGE_SIZES = [5, 10, 25]

const RecordViewContext = createContext({
  pageSize: 5,
  pageSizes: PAGE_SIZES,
  setPageSize: () => {},
})

// Shared "records per page" choice for every portal screen.
export function RecordViewProvider({ children }) {
  const [pageSize, setPageSize] = useState(5)
  const value = useMemo(() => ({ pageSize, pageSizes: PAGE_SIZES, setPageSize }), [pageSize])
  return <RecordViewContext.Provider value={value}>{children}</RecordViewContext.Provider>
}

export function useRecordView() {
  return useContext(RecordViewContext)
}
