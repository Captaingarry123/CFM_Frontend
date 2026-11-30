import { create } from 'zustand'
import { demoData } from '../mocks/demoData'

const key = 'dexcentral-fso-permit-audits-v1'
export const permitRows = demoData.tables['s-ptw'][0]
export const auditablePermits = permitRows.filter((row) =>
  row.action.some(({ text, action }) => text === 'Audit' && action),
)

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(saved) ? saved.filter((entry) => entry?.id && entry.permitId && entry.values) : []
  } catch {
    return []
  }
}

export const usePermitAuditStore = create((set) => ({
  records: load(),
  saveAudit: (permitId, action, values) => {
    const permit = auditablePermits.find(({ id }) => id === permitId)
    const records = load()
    const existing = records.find((entry) => entry.permitId === permitId)
    if (!permit || existing?.status === 'Submitted') throw new Error('This permit is no longer available for audit.')
    if (!['draft', 'audit'].includes(action)) throw new Error('Choose Save Draft or Submit.')
    const draft = action === 'draft'
    if (!draft && !['Compliant', 'Minor non-compliance', 'Major non-compliance'].includes(values.result)) {
      throw new Error('Choose an audit result.')
    }
    const requiresReview = !draft && (
      values.permit_controls?.some(({ result }) => result === 'No') ||
      values.result !== 'Compliant' || values.follow_up === 'Report to Safety Manager now'
    )
    const sequence = Math.max(31, ...records.map(({ id }) => Number(id.split('-').pop()) || 0))
    const entry = {
      id: existing?.id || `PTWA-2026-${String(sequence + 1).padStart(3, '0')}`,
      permitId, values: { ...values, ref: permitId, vessel: permit.vessel, type: permit.type },
      status: draft ? 'Draft' : 'Submitted', requiresReview,
      updated: new Date().toLocaleString('en-GB'),
    }
    const next = [entry, ...records.filter((record) => record.permitId !== permitId)]
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return entry
  },
}))
