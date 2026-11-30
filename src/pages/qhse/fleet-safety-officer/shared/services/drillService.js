import { create } from 'zustand'
import { workflows } from '../constants/workflows'
import { drillSeed } from '../mocks/drillSeed'

const key = 'dexcentral-fso-drills-v1'
const seeds = drillSeed.map((record) => ({
  ...record, status: 'In Progress', created: '28 Apr',
  history: workflows['WF-DRILL'].steps.slice(0, record.step)
    .filter((_, index) => index !== 5 || record.values.shore_rating === 'Fair' || record.values.shore_rating === 'Poor')
    .map(([role, action], index) => ({
      role: role === 'SCHED' ? record.by : role,
      action: action.split(' — ')[0], date: `2${index + 1} Apr, 09:00`,
    })),
}))

function load() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]')
    const saved = Array.isArray(stored) ? stored.filter((record) => record?.id && record.values && Array.isArray(record.history)) : []
    return [...saved, ...seeds.filter(({ id }) => !saved.some((record) => record.id === id))]
  } catch {
    return seeds
  }
}

const timestamp = () => new Date().toLocaleString('en-GB')
export const useDrillStore = create((set) => {
  const save = (records, record) => {
    const next = [record, ...records.filter(({ id }) => id !== record.id)]
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return record
  }
  return {
    records: load(),
    schedule: (action, values, id) => {
      const records = load()
      const previous = records.find((record) => record.id === id)
      if (id && previous?.status !== 'Draft') throw new Error('Only drill drafts can be edited.')
      if (!['draft', 'issue'].includes(action)) throw new Error('Choose Save Draft or Issue to vessel.')
      const draft = action === 'draft'
      if (!draft && !['vessel', 'drill', 'plan_date', 'drill_reason', 'scenario'].every((field) => values[field]?.trim())) {
        throw new Error('Please complete the required fields.')
      }
      const sequence = Math.max(...records.map((record) => Number(record.id.split('-').pop()) || 0))
      const date = timestamp()
      return save(records, {
        id: id || `DRL-2026-${String(sequence + 1).padStart(3, '0')}`,
        vessel: values.vessel, title: values.drill ? `${values.drill} drill` : 'Drill schedule',
        by: 'FSO', values, step: draft ? 0 : 2, status: draft ? 'Draft' : 'In Progress',
        created: previous?.created || date,
        history: [...(previous?.history || []), { role: 'FSO', action: draft ? 'Draft saved' : 'Issued to vessel — Master acknowledges', date }],
      })
    },
    evaluate: (id, action, values) => {
      const records = load()
      const record = records.find((item) => item.id === id)
      if (record?.step !== 4 || !['eval', 'return'].includes(action)) throw new Error('This drill is no longer waiting for your evaluation.')
      const returned = action === 'return'
      const rating = values.shore_rating
      const reason = values.reason?.trim()
      const feedback = values.feedback?.trim()
      if (returned && !reason) throw new Error('Enter a reason for returning the report.')
      if (!returned && (!['Good', 'Satisfactory', 'Fair', 'Poor'].includes(rating) || !feedback)) {
        throw new Error('Enter a shore rating and feedback.')
      }
      const repeatReview = ['Fair', 'Poor'].includes(rating)
      const note = returned ? `Returned to Master — ${reason}`
        : `Evaluated — ${rating}: ${feedback}. ${repeatReview ? 'Sent to Safety Manager for repeat decision.' : 'Sent to Safety Assistant for the drill register.'}`
      return save(records, {
        ...record, step: returned ? 3 : repeatReview ? 5 : 6, status: returned ? 'Returned' : 'In Progress',
        values: { ...record.values, ...(returned ? { last_reason: reason } : { shore_rating: rating, feedback, criteria: values.criteria, share: values.share }) },
        history: [...record.history, { role: 'FSO', action: note, date: timestamp() }],
      })
    },
  }
})
