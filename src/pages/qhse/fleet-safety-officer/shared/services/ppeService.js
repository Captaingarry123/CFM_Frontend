import { create } from 'zustand'
import { demoData } from '../mocks/demoData'

const storageKey = 'dexcentral-fso-ppe-issues-v1'
export const ppeSeedRows = demoData.tables['s-ppe'][0]

function readRecords() {
  try {
    const records = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(records) ? records.filter((record) => record?.id && record.values) : []
  } catch {
    return []
  }
}

export const usePpeStore = create((set) => ({
  records: readRecords(),
  saveIssue: (values, action, recordId) => {
    const records = readRecords()
    const existing = records.find(({ id }) => id === recordId)
    if (recordId && existing?.status !== 'Draft') throw new Error('Only PPE drafts can be edited.')

    const isDraft = action === 'draft'
    const quantity = Number(values.qty || 1)
    if (!isDraft && (!Number.isInteger(quantity) || quantity < 1)) {
      throw new Error('Enter a whole quantity of at least 1.')
    }
    if (!isDraft && !['vessel', 'crew', 'rank', 'item', 'date'].every((key) => values[key]?.trim())) {
      throw new Error('Please complete the required fields.')
    }

    const sequence = Math.max(...[...ppeSeedRows, ...records].map(({ id }) => Number(id.split('-').pop()) || 0))
    const record = {
      id: existing?.id || `PPE-2026-${String(sequence + 1).padStart(3, '0')}`,
      values: { ...values, crew: values.crew.trim(), qty: isDraft ? values.qty : quantity },
      created: existing?.created || new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date()),
      status: isDraft ? 'Draft' : 'Submitted',
    }
    const updated = [record, ...records.filter(({ id }) => id !== record.id)]
    localStorage.setItem(storageKey, JSON.stringify(updated))
    set({ records: updated })
    return record
  },
}))
