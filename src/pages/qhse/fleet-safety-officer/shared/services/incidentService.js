import { create } from 'zustand'
import { demoData } from '../mocks/demoData'
import { roleLabels, workflows } from '../constants/workflows'

const key = 'dexcentral-fso-incidents-v1'
const rows = demoData.tables['s-incidents'][0]
const workflow = workflows['WF-INC']
export const historicalIncidents = rows.filter(({ id }) => ['INC-2026-042', 'INC-2026-041'].includes(id))
const seeds = [
  {
    id: 'INC-2026-044', vessel: 'MV Pacific Voyager', step: 0, created: 'Apr 28', by: 'CCK',
    title: 'Burn to hand from steam kettle in galley', status: 'In Progress',
    values: {
      type: 'Injury', sev: '2 Minor', loc: 'Galley',
      desc: 'Steam kettle lid lifted while the pressure was still up; scald to the back of the right hand. First aid given, cold water 20 min.',
    },
    history: [{ role: 'CCK', action: 'Reported from the vessel (MV Pacific Voyager) — waiting for the Master on board: Report incident', date: '28 Apr, 05:50' }],
  },
  ...rows.filter(({ id }) => ['INC-2026-043', 'INC-2026-039'].includes(id)).map((row) => ({
    id: row.id, vessel: row.vessel, title: row.description, created: row.date,
    by: 'MASTER', status: 'In Progress', step: row.id === 'INC-2026-039' ? 3 : 1,
    investigatorRole: row.id === 'INC-2026-039' ? 'SUPT' : undefined,
    values: { type: row.type[0].text, sev: '2 Minor', desc: row.description },
    history: [{ role: 'MASTER', action: 'Created & submitted', date: '28 Apr, 08:10' }],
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

export function incidentRole(record, step = record.step) {
  const role = workflow.steps[step]?.[0]
  return role === 'INVESTIGATOR' ? record.investigatorRole : role
}

export function canClassifyIncident(record) {
  return Boolean(record && (record.step === 1 || (record.id === 'INC-2026-039' && !record.classification)))
}

const validSeverity = (value) => /^[1-5] /.test(value || '')
export const useIncidentStore = create((set) => ({
  records: load(),
  classify: (id, action, values) => {
    const records = load()
    const record = records.find((entry) => entry.id === id)
    if (!canClassifyIncident(record) || !['send', 'return'].includes(action)) {
      throw new Error('This incident is no longer available for classification.')
    }
    const supplemental = record.step === 3
    const returned = action === 'return'
    const reason = values.reason?.trim()
    if (returned && !reason) throw new Error('Enter a reason for returning the incident.')
    if (!returned && (!values.confirmed_type?.trim() || !validSeverity(values.actual_severity) || !validSeverity(values.potential_severity))) {
      throw new Error('Confirm the incident type, actual severity, and potential severity.')
    }
    const dpaFlag = !returned && Number.parseInt(values.actual_severity, 10) >= 4
    const classification = {
      ...values, dpaFlag, action,
    }
    const updated = {
      ...record, classification,
      step: supplemental ? record.step : returned ? 0 : 2,
      status: !supplemental && returned ? 'Returned' : 'In Progress',
      history: [...record.history, {
        role: 'FSO',
        action: returned ? `${supplemental ? 'More information requested from Master' : 'Returned to Master'} — ${reason}`
          : `Classified — ${values.confirmed_type}, ${values.actual_severity} actual severity. ${supplemental
            ? `Classification added during investigation with ${roleLabels[incidentRole(record)]}.` : 'Sent to Safety Manager.'}${dpaFlag ? ' Flagged for DPA attention.' : ''}`,
        date: new Date().toLocaleString('en-GB'),
      }],
    }
    const next = records.map((entry) => entry.id === id ? updated : entry)
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return updated
  },
}))
