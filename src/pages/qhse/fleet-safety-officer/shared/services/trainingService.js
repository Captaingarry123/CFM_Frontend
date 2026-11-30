import { create } from 'zustand'
import { workflows } from '../constants/workflows'

const key = 'dexcentral-fso-training-v1'
const seeds = [
  {
    id: 'TBT-2026-065', vessel: 'MT Global Horizon', by: 'FSO', step: 2,
    values: { type: 'Campaign briefing', topic: 'Enclosed space — atmosphere testing', rel: 'SB-2026-014', plan_date: '2026-04-30',
      points: 'Test before entry and every 30 min; record in gas log; never enter on a single reading.' },
  },
  {
    id: 'TBT-2026-064', vessel: 'MV Crystal Bay', by: 'SUPT', step: 4,
    values: { type: 'Toolbox talk', topic: 'Galley fire extinguishers — use & checks', rel: 'PSC-2026-057', plan_date: '2026-04-26',
      date_done: '2026-04-26', cond_by: 'Chief Officer', dur: '20',
      att: [['A. Dela Cruz', 'Cook', 'Yes'], ['R. Mendoza', 'Bosun', 'Yes'], ['K. Singh', 'AB', 'Yes'], ['L. Tan', 'OS', 'Yes']],
      photos: ['galley_tbt.jpg', 'extinguisher_demo.jpg', 'sign_sheet.jpg'],
      notes: 'Demonstrated wet-chemical extinguisher; checked service tags.', obs: [['Two extinguishers past service date found', 'Concern']],
      lessons: 'Monthly tag check added to the galley checklist.' },
  },
  {
    id: 'TBT-2026-063', vessel: 'MV Sea Venture', by: 'FSO', step: 5,
    values: { type: 'Toolbox talk', topic: 'Mooring snap-back zones', rel: 'CAPA-2026-019', plan_date: '2026-04-22',
      date_done: '2026-04-22', cond_by: 'Chief Officer', dur: '15',
      att: [['J. Ramos', 'Bosun', 'Yes'], ['P. Garcia', 'AB', 'Yes'], ['E. Cruz', 'AB', 'Yes']],
      photos: ['snapback_zone_paint.jpg'],
      notes: 'Walked the mooring stations; showed new painted zones.', obs: [['Paint faded at roller', 'Good practice']],
      lessons: 'Crew want zones repainted after every dry-dock.', follow: 'None' },
  },
].map((record) => ({
  ...record, title: record.values.topic, status: 'In Progress', created: '28 Apr',
  history: workflows['WF-TBT'].steps.slice(0, record.step).map(([role, action], index) => ({
    role: role === 'SCHED' ? record.by : role,
    action: action.split(' — ')[0],
    date: `2${index + 1} Apr, 09:00`,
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
export const useTrainingStore = create((set) => {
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
      if (id && previous?.status !== 'Draft') throw new Error('Only schedules saved as drafts can be edited.')
      if (!['draft', 'issue'].includes(action)) throw new Error('Choose Save Draft or Issue to vessel.')
      const draft = action === 'draft'
      if (!draft && !['vessel', 'type', 'topic', 'plan_date', 'points'].every((field) => values[field]?.trim())) {
        throw new Error('Please complete the required fields.')
      }
      const sequence = Math.max(65, ...records.map((record) => Number(record.id.split('-').pop()) || 0))
      const date = timestamp()
      return save(records, {
        id: id || `TBT-2026-${String(sequence + 1).padStart(3, '0')}`,
        vessel: values.vessel, title: values.topic, by: 'FSO', values,
        step: draft ? 0 : 2, status: draft ? 'Draft' : 'In Progress',
        created: previous?.created || date,
        history: [...(previous?.history || []), { role: 'FSO', action: draft ? 'Draft saved' : 'Issued to vessel — Master acknowledges', date }],
      })
    },
    review: (id, action, values) => {
      const records = load()
      const record = records.find((item) => item.id === id)
      if (record?.step !== 4 || !['approve', 'return'].includes(action)) throw new Error('This report is no longer waiting for your review.')
      const returned = action === 'return'
      const note = String((returned ? values.reason : values.follow) || '').trim()
      if (!note) throw new Error(returned ? 'Enter a reason for returning the report.' : 'Choose a follow-up option.')
      return save(records, {
        ...record, step: returned ? 3 : 5, status: returned ? 'Returned' : 'In Progress',
        values: { ...record.values, ...(returned ? { last_reason: note } : { follow: note }), feedback: values.feedback, checks: values.checks },
        history: [...record.history, { role: 'FSO', action: `${returned ? 'Returned to Master' : 'Approved and sent to Safety Assistant'} — ${note}`, date: timestamp() }],
      })
    },
  }
})
