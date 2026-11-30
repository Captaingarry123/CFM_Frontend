import { create } from 'zustand'
import { workflows } from '../constants/workflows'

const storageKey = 'dexcentral-fso-inspections-v1'
const seed = [
  {
    id: 'INSP-090', title: 'Enclosed space focus inspection — Jebel Ali', step: 1,
    values: { type: 'Enclosed Space Focus', date: '2026-05-28', port: 'Jebel Ali' },
  },
  {
    id: 'INSP-086', title: 'Quarterly safety inspection — Fujairah', step: 4,
    values: { type: 'Quarterly Safety', date: '2026-03-30', port: 'Fujairah', rating: 'Satisfactory' },
  },
].map((record) => ({
  ...record, vessel: 'MT Global Horizon', by: 'SM', inspectorRole: 'FSO', status: 'In Progress', created: '28 Apr',
  values: { ...record.values, vessel: 'MT Global Horizon', insp: 'Ahmad Hassan' },
  history: [{ role: 'SM', action: 'Created & submitted', date: '28 Apr, 08:10' }],
}))

function loadInspections() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    if (!Array.isArray(saved)) return seed
    return seed.map((record) => saved.find((item) => item?.id === record.id && item.values && Array.isArray(item.history)) || record)
  } catch {
    return seed
  }
}

export function inspectionOwner(record) {
  const role = workflows['WF-INSP'].steps[record.step]?.[0]
  return role === 'INSPECTOR' ? record.inspectorRole : role
}

export function canReportInspection(record) {
  return Boolean(record && [1, 2].includes(record.step) && inspectionOwner(record) === 'FSO')
}

export const useInspectionStore = create((set) => ({
  records: loadInspections(),
  saveReport: (id, action, values) => {
    const records = loadInspections()
    const record = records.find((item) => item.id === id)
    if (!canReportInspection(record)) throw new Error('This inspection is no longer waiting for your report.')
    if (!['draft', 'submit'].includes(action)) throw new Error('Choose Save Draft or Submit.')
    const draft = action === 'draft'
    if (!draft && !['vessel', 'type', 'date', 'port', 'rating'].every((field) => values[field]?.trim())) {
      throw new Error('Please complete the required fields.')
    }
    const { draftValues, ...original } = record
    const date = new Date().toLocaleString('en-GB')
    const updated = draft ? { ...record, draftValues: values } : {
      ...original, vessel: values.vessel, step: 3, status: 'In Progress',
      values: { ...record.values, ...values, findings: (values.findings || []).filter(([finding]) => finding.trim()) },
      history: [...record.history, { role: 'FSO', action: 'Submitted inspection report and findings to Master', date }],
    }
    const next = records.map((item) => item.id === id ? updated : item)
    localStorage.setItem(storageKey, JSON.stringify(next))
    set({ records: next })
    return updated
  },
}))
