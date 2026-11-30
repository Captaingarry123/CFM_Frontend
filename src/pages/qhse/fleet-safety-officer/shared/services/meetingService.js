import { create } from 'zustand'

const key = 'dexcentral-fso-meetings-v1'
const seed = [
  {
    id: 'MTG-2026-020', vessel: 'MV Crystal Bay', step: 1,
    values: {
      date_done: '2026-04-25', chair: 'Master', n: '14',
      items: [
        ['Galley extinguishers', 'Two past service date', 'Order replacements', 'Chief Officer', '2026-04-30'],
        ['Pre-PSC readiness', 'Singapore 01 May', 'Readiness check with PSC Coordinator', 'Master', '2026-04-29'],
      ],
      photos: ['meeting_mess_room.jpg'], notes: 'All departments present; previous actions reviewed.',
      concerns: 'Crew asked for more rest after cargo ops.',
    },
  },
  {
    id: 'MTG-2026-019', vessel: 'MV Oceanic Pride', step: 2,
    values: {
      date_done: '2026-04-20', chair: 'Master', n: '12', capa_need: 'None',
      items: [['MOB drill result', 'Rated Fair', 'Monthly rescue-boat practice', 'Chief Officer', '2026-05-20']],
      photos: ['meeting.jpg'], notes: '4 actions raised; 2 still open.',
    },
  },
].map((record) => ({
  title: 'Safety committee — April', status: 'In Progress', created: '28 Apr',
  history: [
    { role: 'MASTER', action: 'Hold meeting & submit minutes', date: '21 Apr, 09:00' },
    ...(record.step === 2 ? [{ role: 'FSO', action: 'Review minutes; raise CAPA for safety actions', date: '22 Apr, 09:00' }] : []),
  ],
  ...record,
}))

function loadMeetings() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]')
    return seed.map((record) => Array.isArray(stored) ? stored.find((item) => item?.id === record.id && item.values && Array.isArray(item.history)) || record : record)
  } catch {
    return seed
  }
}

export const useMeetingStore = create((set) => ({
  records: loadMeetings(),
  review: (id, action, values) => {
    const records = loadMeetings()
    const record = records.find((item) => item.id === id)
    if (record?.step !== 1 || !['approve', 'return'].includes(action)) throw new Error('This meeting is no longer waiting for your review.')
    const returned = action === 'return'
    const note = String((returned ? values.reason : values.capa_need) || '').trim()
    if (!note) throw new Error(returned ? 'Enter a reason for returning the minutes.' : 'Select an office follow-up option.')
    const updated = {
      ...record, step: returned ? 0 : 2, status: returned ? 'Returned' : 'In Progress',
      values: { ...record.values, ...(returned ? { last_reason: note } : { capa_need: note }), feedback: values.feedback },
      history: [...record.history, {
        role: 'FSO', action: `${returned ? 'Returned to Master' : 'Approved and sent to Safety Assistant'} — ${note}`,
        date: new Date().toLocaleString('en-GB'),
      }],
    }
    const next = records.map((item) => item.id === id ? updated : item)
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return updated
  },
}))
