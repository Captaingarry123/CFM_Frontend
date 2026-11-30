import { create } from 'zustand'
import { demoData } from '../mocks/demoData'
import { roleLabels, workflows } from '../constants/workflows'

const key = 'dexcentral-fso-capa-v1'
const initialRows = demoData.tables['s-capa'][0]
const stages = { 'CAPA-2026-017': 4, 'CAPA-2026-019': 3, 'CAPA-2026-022': 3 }
export const historicalCapas = initialRows.filter(({ id }) => stages[id] === undefined)
const seeds = initialRows.filter(({ id }) => stages[id] !== undefined).map((row) => ({
  id: row.id, step: stages[row.id], status: 'In Progress', by: 'FSO', vessel: row.vessel,
  title: row.id === 'CAPA-2026-017' ? 'Gas detector calibration routine' : row.action,
  values: {
    vessel: row.vessel, src: row.source === 'undefined' ? '' : row.source,
    rc: row.rootCause, act: row.id === 'CAPA-2026-017' ? 'Monthly gas detector calibration check' : row.action,
    owner: row.owner, due: { 'CAPA-2026-019': '2026-04-30', 'CAPA-2026-022': '2026-05-25' }[row.id],
    severity: { 'CAPA-2026-017': 'Major', 'CAPA-2026-019': 'Minor' }[row.id],
  },
  created: '28 Apr',
  history: row.id === 'CAPA-2026-022' ? [] : [{ role: 'FSO', action: 'Created & submitted', date: '28 Apr, 08:10' }],
}))

function load() {
  try {
    const records = JSON.parse(localStorage.getItem(key) || '[]')
    const saved = Array.isArray(records) ? records.filter((record) => record?.id && record.values && Array.isArray(record.history)) : []
    return [...saved, ...seeds.filter(({ id }) => !saved.some((record) => record.id === id))]
  } catch {
    return seeds
  }
}

export function capaOwnerLabel(record) {
  const role = workflows['WF-CAPA'].steps[record.step]?.[0]
  return role === 'OWNER' ? record.values.owner : roleLabels[role]
}

const timestamp = () => new Date().toLocaleString('en-GB')
export const useCapaStore = create((set) => {
  const save = (records, record) => {
    const next = [record, ...records.filter(({ id }) => id !== record.id)]
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return record
  }

  return {
    records: load(),
    createCapa: (action, values, id) => {
      const records = load()
      const previous = records.find((record) => record.id === id)
      if (id && previous?.status !== 'Draft') throw new Error('Only CAPA drafts can be edited.')
      if (!['draft', 'submit'].includes(action)) throw new Error('Choose Save Draft or Submit.')
      const draft = action === 'draft'
      if (!draft && !['src', 'vessel', 'owner', 'due', 'rc', 'act'].every((field) => values[field]?.trim())) {
        throw new Error('Please complete the required fields.')
      }
      const sequence = Math.max(22, ...records.map((record) => Number(record.id.split('-').pop()) || 0))
      const date = timestamp()
      return save(records, {
        id: id || `CAPA-2026-${String(sequence + 1).padStart(3, '0')}`,
        by: 'FSO', createdLocally: true, vessel: values.vessel, title: values.act, values,
        step: draft ? 0 : 1, status: draft ? 'Draft' : 'In Progress', created: previous?.created || date,
        history: [...(previous?.history || []), { role: 'FSO', action: draft ? 'Draft saved' : `Assigned to ${values.owner}`, date }],
      })
    },
    verifyCapa: (id, action, values) => {
      const records = load()
      const record = records.find((item) => item.id === id)
      if (record?.step !== 3 || !['verify', 'return'].includes(action)) throw new Error('This CAPA is no longer waiting for verification.')
      const returned = action === 'return'
      const reason = values.reason?.trim()
      if (returned && (!reason || !values.new_due || values.new_due === record.values.due)) {
        throw new Error('Enter a reason and a different due date before returning the evidence.')
      }
      if (!returned && !['Yes', 'Partly', 'No'].includes(values.effective)) throw new Error('Select an effectiveness decision.')
      const verification = {
        evidence: values.evidence, method: values.verification_method, effective: values.effective,
        remarks: values.remarks, ...(returned ? { reason, new_due: values.new_due } : {}),
      }
      return save(records, {
        ...record, step: returned ? 2 : 4, status: returned ? 'Returned' : 'In Progress', verification,
        values: returned ? { ...record.values, due: values.new_due } : record.values,
        history: [...record.history, {
          role: 'FSO',
          action: returned ? `Returned to ${record.values.owner} — ${reason} (new due date ${values.new_due})`
            : `Evidence verified — effectiveness: ${values.effective}. Sent to Safety Manager for closure.`,
          date: timestamp(),
        }],
      })
    },
  }
})
