import { create } from 'zustand'
import { demoData } from '../mocks/demoData'

const key = 'dexcentral-fso-near-miss-v1'
const steps = { 'NM-2026-090': 2, 'NM-2026-087': 2, 'NM-2026-089': 3 }
const seeds = [
  {
    id: 'NM-2026-091', vessel: 'MV Pacific Voyager', step: 1, created: 'Apr 28',
    title: 'Crew member stood in the bight of a mooring line', by: 'ABOS', status: 'In Progress',
    values: {
      pot: '4 Major', loc: 'Poop deck', reportedBy: 'Anonymous',
      desc: 'During let-go aft an OS stepped into the bight of the spring line as it came under tension. Bosun stopped the winch.',
    },
    history: [{ role: 'ABOS', action: 'Report near miss — submitted from the vessel (MV Pacific Voyager)', date: '28 Apr, 06:40' }],
  },
  ...demoData.tables['s-near-miss'][0].map((row) => ({
    id: row.id, vessel: row.vessel, step: steps[row.id], created: row.date,
    title: row.description, by: row.id === 'NM-2026-087' ? 'BSN' : 'CREW', status: 'In Progress',
    values: { cat: row.category, pot: row.id === 'NM-2026-089' ? '4 Major' : '3 Moderate', reportedBy: row.reportedBy, desc: row.description },
    history: row.id === 'NM-2026-087' ? [] : [{ role: 'CREW', action: 'Created & submitted', date: '28 Apr, 08:10' }],
  })),
]

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    if (!Array.isArray(saved)) return seeds
    return seeds.map((seed) => saved.find((entry) => entry?.id === seed.id && entry.values && Array.isArray(entry.history)) || seed)
  } catch {
    return seeds
  }
}

export const useNearMissStore = create((set) => ({
  records: load(),
  classify: (id, action, values) => {
    const records = load()
    const record = records.find((entry) => entry.id === id)
    if (record?.step !== 2 || !['close', 'send'].includes(action)) throw new Error('This near miss is no longer waiting for classification.')
    const severity = Number.parseInt(values.confirmed_potential_severity, 10)
    if (!(severity >= 1 && severity <= 5) || !values.trend_category?.trim()) {
      throw new Error('Confirm the potential severity and choose a trend category.')
    }
    const closed = action === 'close'
    if (closed && severity >= 4) throw new Error('Submit a high-potential near miss to the Safety Manager.')
    const updated = {
      ...record, step: 3, status: closed ? 'Closed' : 'In Progress',
      classification: {
        severity: values.confirmed_potential_severity, category: values.trend_category,
        recurring: values.recurring, recommendation: values.recommendation, notes: values.notes,
      },
      history: [...record.history, {
        role: 'FSO', action: `Classified — ${values.confirmed_potential_severity}, ${values.trend_category}. ${closed ? 'Closed.' : 'Sent to Safety Manager.'}`,
        date: new Date().toLocaleString('en-GB'),
      }],
    }
    const next = records.map((entry) => entry.id === id ? updated : entry)
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return updated
  },
}))
