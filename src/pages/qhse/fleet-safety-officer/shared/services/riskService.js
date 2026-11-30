import { create } from 'zustand'

const key = 'dexcentral-fso-risk-checks-v1'
const seeds = [
  { id: 'RA-010', step: 2, vessel: 'MV Sea Venture', title: 'Anchor windlass overhaul' },
  { id: 'RA-006', step: 4, vessel: 'MV Crystal Bay', title: 'Working at height — painting' },
].map((record) => ({
  ...record, by: 'VSO', status: 'In Progress', created: '28 Apr',
  values: { task: record.title, score: 'High (12–19)', initialScore: 'High 12', likelihoodSeverity: '3 × 4' },
  history: [{ role: 'VSO', action: 'Created & submitted', date: '28 Apr, 08:10' }],
}))

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    if (!Array.isArray(saved)) return seeds
    return seeds.map((seed) => saved.find((entry) => entry?.id === seed.id && entry.values && Array.isArray(entry.history)) || seed)
  } catch {
    return seeds
  }
}

export const useRiskStore = create((set) => ({
  records: load(),
  checkAssessment: (id, action, values) => {
    const records = load()
    const record = records.find((entry) => entry.id === id)
    if (record?.step !== 2 || !['send', 'return'].includes(action)) {
      throw new Error('This risk assessment is no longer waiting for your check.')
    }
    const returned = action === 'return'
    const reason = values.reason?.trim()
    if (returned && !reason) throw new Error('Enter a reason for returning the assessment.')
    const updated = {
      ...record, step: returned ? 1 : 3, status: returned ? 'Returned' : 'In Progress',
      values: { ...record.values, checks: values.checks, comments_to_vessel: values.comments_to_vessel, last_reason: returned ? reason : undefined },
      history: [...record.history, {
        role: 'FSO', action: returned ? `Returned to vessel — ${reason}` : 'Completeness check passed — sent to Safety Superintendent',
        date: new Date().toLocaleString('en-GB'),
      }],
    }
    const next = records.map((entry) => entry.id === id ? updated : entry)
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return updated
  },
}))
