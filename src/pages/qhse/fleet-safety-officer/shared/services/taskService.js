import { create } from 'zustand'
import { roleLabels } from '../constants/workflows'

const key = 'dexcentral-fso-tasks-v1'
const assigneeName = 'Maria Santos — Safety Assistant (L1)'
export const taskForms = ['m-assign', 'f-task-ack', 'f-task-close', 'f-task-verify']
export const taskActions = ['Clarify & Re-issue', 'Acknowledge', 'Close Out', 'Verify Close-Out']
const seeds = [
  { id: 'TSK-2026-085', by: 'SUPT', assignee: 'FSO', vessel: 'MT Global Horizon',
    task: 'Enclosed space focus inspection — MT Global Horizon', rel: 'INSP-090', due: '2026-05-28', pri: 'High' },
  { id: 'TSK-2026-088', by: 'FSO', assignee: 'SA', vessel: 'MT Pacific Star',
    task: 'File April PPE issue logs from MT Pacific Star', rel: 'PPE log', due: '2026-05-05', pri: 'Normal' },
].map(({ id, by, assignee, vessel, ...values }) => ({
  id, by, assignee, vessel, title: values.task, step: 1, status: 'In Progress', created: '28 Apr',
  values: { ...values, vessel, who: assignee === 'SA' ? assigneeName : roleLabels[assignee], instr: `See related record ${values.rel}` },
  history: [{ role: by, action: 'Assign task with due date — Assigned', date: '28 Apr, 08:30' }],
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

export const taskOpen = (record) => record.status !== 'Closed'
export function taskOwner(record, step = record.step) {
  return step === 0 || step === 3 ? record.by : record.assignee
}

export function taskDisplayStatus(record) {
  if (!taskOpen(record)) return ['Closed', 'green']
  if (record.step === 2 && record.status === 'Returned') return ['Reopened', 'gold']
  return [
    ['Clarification Requested', 'gold'], ['Assigned', 'blue'], ['Acknowledged', 'teal'],
    ['Closed Out · Pending Verification', 'purple'],
  ][record.step]
}

const timestamp = () => new Date().toLocaleString('en-GB')
export const useTaskStore = create((set) => {
  const save = (records, record) => {
    const next = [record, ...records.filter(({ id }) => id !== record.id)]
    localStorage.setItem(key, JSON.stringify(next))
    set({ records: next })
    return record
  }
  return {
    records: load(),
    assign: (values, id) => {
      const records = load()
      const existing = records.find((record) => record.id === id)
      if (id && (!existing || !taskOpen(existing) || existing.step !== 0 || existing.by !== 'FSO')) {
        throw new Error('This task is no longer waiting for clarification.')
      }
      if (values.who !== assigneeName || !['task', 'due', 'instr'].every((field) => values[field]?.trim())) {
        throw new Error('Select the Safety Assistant and complete the task, due date, and instructions.')
      }
      const sequence = Math.max(88, ...records.map((record) => Number(record.id.split('-').pop()) || 0))
      const date = timestamp()
      return save(records, {
        id: id || `TSK-2026-${String(sequence + 1).padStart(3, '0')}`,
        by: 'FSO', assignee: 'SA', vessel: values.vessel || 'All', title: values.task, step: 1, status: 'In Progress',
        created: existing?.created || date, values: { ...existing?.values, ...values },
        history: [...(existing?.history || []), { role: 'FSO', action: existing ? 'Clarified and re-issued to Safety Assistant' : 'Assigned to Safety Assistant', date }],
      })
    },
    act: (id, formId, action, values) => {
      const records = load()
      const record = records.find((item) => item.id === id)
      if (!record || !taskOpen(record) || taskOwner(record) !== 'FSO' || taskForms[record.step] !== formId || record.step === 0) {
        throw new Error('This task is no longer waiting for this action.')
      }
      const reason = values.reason?.trim()
      const date = timestamp()
      let change
      let note
      if (record.step === 1 && ['return', 'acknowledge'].includes(action)) {
        if (action === 'return' && !reason) throw new Error('Enter a reason for requesting clarification.')
        const clarification = action === 'return'
        change = {
          step: clarification ? 0 : 2, status: clarification ? 'Returned' : 'In Progress',
          acknowledgement: { plan: values.plan, comment: values.comment_question_to_assigner, reason },
        }
        note = clarification ? `Clarification requested — ${reason}` : 'Task acknowledged'
      }
      if (record.step === 2 && ['draft', 'closeout'].includes(action)) {
        const draft = action === 'draft'
        if (!draft && (!values.closeout?.trim() || !values.done)) throw new Error('Enter what was done and the completion date.')
        const progress = {
          closeout: values.closeout, recs: values.recs, done: values.done, hours_spent: values.hours_spent,
          open_issues_left: values.open_issues_left, evidence: values.evidence,
        }
        change = draft ? { progress } : { step: 3, status: 'In Progress', closeout: progress, progress: undefined }
        note = draft ? 'Close-out progress saved' : 'Closed out — sent to assigner for verification'
      }
      if (record.step === 3 && ['return', 'close'].includes(action)) {
        const reopen = action === 'return'
        if (reopen && !reason) throw new Error('Enter a reason for reopening the task.')
        change = { step: reopen ? 2 : 3, status: reopen ? 'Returned' : 'Closed', verification: { checks: values.checks, reason } }
        note = reopen ? `Reopened — ${reason}` : 'Verified & closed'
      }
      if (!change) throw new Error('This action is unavailable for the current task step.')
      return save(records, { ...record, ...change, history: [...record.history, { role: 'FSO', action: note, date }] })
    },
  }
})
