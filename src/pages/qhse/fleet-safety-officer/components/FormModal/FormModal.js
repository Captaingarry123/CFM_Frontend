import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import FormField from './FormField'
import { fieldKey, initialValue } from './formUtils'
import { forms } from '../../portals/l2_fleet_safety_officer/forms'
import { roleLabels, workflows } from '../../shared/constants/workflows'
import { getEscalation, getEscalationSource, getRequestRecord, useRequestStore } from '../../shared/services/requestService'
import { escalationForms } from '../../shared/services/escalationWorkflow'
import { usePpeStore } from '../../shared/services/ppeService'
import { useMeetingStore } from '../../shared/services/meetingService'
import { useTrainingStore } from '../../shared/services/trainingService'
import { useInspectionStore } from '../../shared/services/inspectionService'
import { useCapaStore } from '../../shared/services/capaService'
import { useDrillStore } from '../../shared/services/drillService'
import { auditablePermits, usePermitAuditStore } from '../../shared/services/permitAuditService'
import { useRiskStore } from '../../shared/services/riskService'
import { useNearMissStore } from '../../shared/services/nearMissService'
import { useIncidentStore } from '../../shared/services/incidentService'
import { taskForms, useTaskStore } from '../../shared/services/taskService'
import { budgetLineOptions, captureSpendDocuments, getSpendRecord, receiptFormValues, spendHandoff, useSpendStore } from '../../shared/services/spendService'
import './FormModal.css'

// Actions that must pass validation. "draft" and "return"-type actions may skip it.
const VALIDATED = [
  'submit', 'approve', 'close', 'sign', 'issue', 'assign', 'send',
  'audit', 'eval', 'verify', 'acknowledge', 'closeout',
]

const BTN_CLASS = {
  pri: 'btn--primary',
  gold: 'btn--gold',
  orange: 'btn--orange',
  danger: 'btn--danger',
  success: 'btn--success',
}

// A field is required for an action when it is always required (req) or
// required only for certain actions (reqOn).
const isRequired = (f, action) => !!f.req || (f.reqOn || []).includes(action)

const isEmpty = (v) => (Array.isArray(v) ? v.length === 0 : !String(v).trim())

// The L2 form definitions supply each form's sections, fields, and actions.
// Layout (sections, fields, buttons) comes from the config, so adding a form
// means adding data, not another component.
// One page per section. A section that is still taller than the window is
// split into further pages (same heading) so the body never has to scroll.
const sectionPages = (sections) => sections.map((s, si) => ({ si, from: 0, to: s.f.length }))

function FormModal({ formId, recordId, onClose, onResult }) {
  const raiseEscalation = formId === 'm-escalate'
  const escalationAction = escalationForms.includes(formId)
  const escalationForm = raiseEscalation || escalationAction
  const newSpendForm = ['f-bud-req', 'f-claim'].includes(formId)
  const ppeForm = formId === 'f-ppe'
  const ppeRecord = usePpeStore((state) => ppeForm && state.records.find((record) => record.id === recordId))
  const ppeReadOnly = ppeRecord?.status === 'Submitted'
  const modalTitle = ppeReadOnly ? `${recordId} — PPE Issue Record` : forms[formId].title
  const meetingReview = formId === 'f-mtg-review'
  const trainingSchedule = formId === 'f-tbt-sched'
  const trainingReview = formId === 'f-tbt-review'
  const inspectionReport = formId === 'f-insp'
  const capaCreate = formId === 'm-capa'
  const capaVerify = formId === 'f-capa-verify'
  const drillSchedule = formId === 'f-drill-sched'
  const drillEvaluation = formId === 'f-drill-eval'
  const permitAudit = formId === 'f-ptw-audit'
  const riskCheck = formId === 'f-ra-check'
  const nearMissClassify = formId === 'f-nm-classify'
  const incidentClassify = formId === 'f-inc-classify'
  const taskForm = taskForms.includes(formId)
  const showAllSections = escalationForm || newSpendForm || ppeForm || meetingReview || trainingSchedule || trainingReview ||
    inspectionReport || capaCreate || capaVerify || drillSchedule || drillEvaluation || permitAudit || riskCheck || nearMissClassify || incidentClassify || taskForm
  const spendForm = newSpendForm || formId === 'f-bud-receipt'
  const form = useMemo(() => {
    const definition = forms[formId]
    if (formId === 'm-assign' && recordId) return {
      ...definition, title: 'Clarify & Re-issue Task',
      btns: definition.btns.map((button) => ({ ...button, l: 'Re-issue' })),
    }
    if (incidentClassify && recordId === 'INC-2026-039') return {
      ...definition,
      route: 'Save the classification to the existing investigation or record a request for more information from the Master.',
      btns: definition.btns.map((button) => ({
        ...button, l: button.a === 'send' ? 'Save classification' : 'Request more information',
      })),
    }
    if (capaVerify) return {
      ...definition,
      sections: definition.sections.map((section) => section.f.some((field) => field.k === 'reason') ? {
        ...section, f: [...section.f, { l: 'New due date', k: 'new_due', t: 'date', reqOn: ['return'] }],
      } : section),
    }
    const sourceVessel = raiseEscalation && recordId && getEscalationSource(recordId)?.vessel
    if (sourceVessel) return {
      ...definition,
      sections: definition.sections.map((section) => ({
        ...section,
        f: section.f.map((field) => field.k === 'vessel'
          ? { ...field, o: [...new Set([...field.o, sourceVessel])] } : field),
      })),
    }
    if (escalationAction) {
      const reasonActions = definition.btns.map(({ a }) => a).filter((a) => ['return', 'escalate', 'reject'].includes(a))
      return {
        ...definition,
        sections: [...definition.sections, { h: 'Reason', f: [{
          l: 'Reason for returning, escalating further, reopening or withdrawing',
          k: 'action_reason', t: 'textarea', reqOn: reasonActions,
        }] }],
      }
    }
    if (!newSpendForm) return definition
    return {
      ...definition,
      sections: definition.sections.map((section) => ({
        ...section,
        f: section.f.map((field) => {
          if (field.k === 'line') return { ...field, o: budgetLineOptions() }
          if (field.k === 'vessel') return { ...field, o: [...new Set(['MV Pacific Voyager', ...(field.o || [])])] }
          return field
        }),
      })),
    }
  }, [formId, newSpendForm, escalationAction, raiseEscalation, recordId, capaVerify, incidentClassify])
  const linkedEscalation = raiseEscalation && Boolean(recordId)
  const ncrRequest = formId === 'f-ncr-req'
  const documentChange = formId === 'f-doc-cr'
  const recordForm = formId === 'f-bul-draft' || ncrRequest || documentChange
  const scrollForm = recordForm || showAllSections
  const [pages, setPages] = useState(() => sectionPages(form.sections))
  const [step, setStep] = useState(0)
  // Every field starts with its default value. FormContext gives each form its
  // own key, so this runs once per opened form.
  const [values, setValues] = useState(() => {
    const start = {}
    form.sections.forEach((s) =>
      s.f.forEach((f) => {
        if (f.t !== 'info') start[fieldKey(f)] = initialValue(f)
      }),
    )
    const record = recordId && (linkedEscalation ? getEscalationSource(recordId) : getRequestRecord(recordId))
    if (taskForm) {
      const task = useTaskStore.getState().records.find(({ id }) => id === recordId)
      if (task) return {
        ...start, ...task.values,
        ...(formId === 'f-task-close' ? task.progress || task.closeout : {}),
        ...(formId === 'f-task-verify' ? task.closeout : {}),
        ref: task.id, req: roleLabels[task.by], assignee: roleLabels[task.assignee],
      }
    }
    if (incidentClassify) {
      const incident = useIncidentStore.getState().records.find(({ id }) => id === recordId)
      if (incident) return { ...start, ref: `${incident.id} — ${incident.vessel}`, type: incident.values.type, desc: incident.values.desc }
    }
    if (nearMissClassify) {
      const nearMiss = useNearMissStore.getState().records.find(({ id }) => id === recordId)
      if (nearMiss) return {
        ...start, ref: `${nearMiss.id} — ${nearMiss.vessel}`, pot: nearMiss.values.pot, desc: nearMiss.values.desc,
      }
    }
    if (riskCheck) {
      const assessment = useRiskStore.getState().records.find(({ id }) => id === recordId)
      if (assessment) return {
        ...start, ...assessment.values, ref: `${assessment.id} — ${assessment.vessel}`, score: assessment.values.initialScore,
      }
    }
    if (permitAudit) {
      const permit = auditablePermits.find(({ id }) => id === recordId)
      const audit = usePermitAuditStore.getState().records.find(({ permitId }) => permitId === recordId)
      return { ...start, ...audit?.values, ref: recordId || '', vessel: permit?.vessel || '', type: permit?.type || '' }
    }
    if (drillSchedule || drillEvaluation) {
      const drill = useDrillStore.getState().records.find(({ id }) => id === recordId)
      return { ...start, ...drill?.values, ref: recordId }
    }
    if (capaCreate || capaVerify) {
      const capa = useCapaStore.getState().records.find(({ id }) => id === recordId)
      if (capa && capaVerify) return { ...start, owner: capa.values.owner, act: capa.values.act, ref: `${capa.id} — ${capa.vessel}` }
      if (capa) return { ...start, ...capa.values }
    }
    if (inspectionReport) {
      const inspection = useInspectionStore.getState().records.find(({ id }) => id === recordId)
      return { ...start, ...inspection?.values, ...inspection?.draftValues }
    }
    if (meetingReview) {
      const meeting = useMeetingStore.getState().records.find(({ id }) => id === recordId)
      return { ...start, ...meeting?.values, ref: recordId }
    }
    if (trainingSchedule || trainingReview) {
      const training = useTrainingStore.getState().records.find(({ id }) => id === recordId)
      return { ...start, ...training?.values, ref: recordId }
    }
    if (ppeRecord) return { ...start, ...ppeRecord.values }
    const spend = spendForm && recordId && getSpendRecord(recordId)
    if (spend) return { ...start, ...(newSpendForm ? spend.data : receiptFormValues(spend)) }
    if (recordForm && record) return { ...start, ...record.values }
    if (linkedEscalation && record) return {
      ...start,
      to: 'Safety Superintendent',
      subj: `${record.id}: ${record.title || record.values.title || record.values.desc}`,
      vessel: record.vessel || record.values.vessel || record.values.ves || 'All',
      ...useRequestStore.getState().escalationDrafts[recordId],
      rel: record.id,
    }
    if (raiseEscalation) return { ...start, ...useRequestStore.getState().escalationDrafts.standalone }
    const escalation = escalationAction && getEscalation(recordId)
    if (escalation) return {
      ...start, ...escalation.values, ref: escalation.id,
      raiser: roleLabels[escalation.raiser], action_reason: '',
    }
    return start
  })
  const [errors, setErrors] = useState([])
  const [saving, setSaving] = useState(false)
  const savingRef = useRef(false)
  const fileSelections = useRef({})
  const bodyRef = useRef(null)
  const stepIndex = Math.min(step, pages.length - 1)
  const page = pages[stepIndex]
  const section = form.sections[page.si]
  const fields = section.f.slice(page.from, page.to)
  const visibleSections = showAllSections ? form.sections : [{ h: section.h, f: fields }]

  // A shorter window gets a fresh split. The step the user is on is kept.
  useEffect(() => {
    const onResize = () => setPages(sectionPages(form.sections))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [form.sections])

  // If this step is taller than the window, move its last field onto the next
  // page. Repeats until the step fits, or only one field is left.
  useLayoutEffect(() => {
    if (scrollForm) return
    const body = bodyRef.current
    if (!body || body.scrollHeight <= body.clientHeight + 1) return
    setPages((prev) => {
      const index = Math.min(step, prev.length - 1)
      const current = prev[index]
      if (!current || current.to - current.from <= 1) return prev
      const cut = current.to - 1
      const next = prev.slice()
      next[index] = { ...current, to: cut }
      const following = next[index + 1]
      if (!following || following.si !== current.si || following.from !== cut) {
        next.splice(index + 1, 0, { si: current.si, from: cut, to: current.to })
      }
      return next
    })
  }, [step, pages, scrollForm])

  // Esc closes the window. Lock page scroll while the overlay is open.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    const html = document.documentElement
    const { body } = document
    const prevHtml = html.style.overflow
    const prevBody = body.style.overflow
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      html.style.overflow = prevHtml
      body.style.overflow = prevBody
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const wf = form.wf && workflows[form.wf]
  const buttons = ppeReadOnly ? [] : form.btns || [
    { l: 'Save Draft', a: 'draft' },
    { l: 'Submit', a: 'submit', c: 'pri', i: 'fa-paper-plane' },
  ]

  const handleAction = async (btn) => {
    if (savingRef.current) return
    if (VALIDATED.includes(btn.a) || form.sections.some((s) => s.f.some((f) => (f.reqOn || []).includes(btn.a)))) {
      const missing = []
      form.sections.forEach((s) =>
        s.f.forEach((f) => {
          if (f.t === 'info' || (btn.a === 'return' && ((incidentClassify && f.req) || (meetingReview && f.k === 'capa_need') ||
            (trainingReview && f.k === 'follow') || (capaVerify && fieldKey(f) === 'effective') ||
            (drillEvaluation && ['shore_rating', 'feedback'].includes(f.k)))) || !isRequired(f, btn.a)) return
          const key = fieldKey(f)
          if (isEmpty(values[key] ?? '')) missing.push(key)
        }),
      )
      if (missing.length) {
        setErrors(missing)
        const first = pages.findIndex((p) =>
          form.sections[p.si].f.slice(p.from, p.to).some((f) => f.t !== 'info' && missing.includes(fieldKey(f))),
        )
        if (!showAllSections && first >= 0) setStep(first)
        if (showAllSections) requestAnimationFrame(() => bodyRef.current?.querySelector('.form-input--err')?.focus())
        onResult('Please complete the required fields (*)', 'err')
        return
      }
    }
    if (recordForm) {
      try {
        const { saveBulletin, saveNcrRequest, saveDocumentChange } = useRequestStore.getState()
        const record = (documentChange ? saveDocumentChange : ncrRequest ? saveNcrRequest : saveBulletin)(values, btn.a, recordId)
        onClose()
        const handoff = ncrRequest || documentChange ? 'QHSE Manager review' : 'Safety Manager approval'
        onResult(btn.a === 'draft' ? `${record.id} — Draft saved` : `${record.id} — Submitted for ${handoff}`, 'ok')
      } catch {
        onResult('The record could not be saved in this browser. Please try again.', 'err')
      }
      return
    }
    if (taskForm) {
      try {
        const store = useTaskStore.getState()
        const task = formId === 'm-assign' ? store.assign(values, recordId) : store.act(recordId, formId, btn.a, values)
        onClose()
        onResult(`${task.id} — ${task.history[task.history.length - 1].action}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The task could not be saved.', 'err')
      }
      return
    }
    if (incidentClassify) {
      try {
        const incident = useIncidentStore.getState().classify(recordId, btn.a, values)
        const message = incident.step === 3
          ? (btn.a === 'return' ? 'Information request saved' : 'Classification saved to investigation')
          : (btn.a === 'return' ? 'Returned to Master' : 'Sent to Safety Manager')
        onClose()
        onResult(`${incident.id} — ${message}${incident.classification.dpaFlag ? ' · Flagged for DPA attention' : ''}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The incident classification could not be saved.', 'err')
      }
      return
    }
    if (nearMissClassify) {
      try {
        const record = useNearMissStore.getState().classify(recordId, btn.a, values)
        onClose()
        onResult(`${record.id} — ${btn.a === 'close' ? 'Closed' : 'Sent to Safety Manager'}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The classification could not be saved.', 'err')
      }
      return
    }
    if (riskCheck) {
      try {
        const assessment = useRiskStore.getState().checkAssessment(recordId, btn.a, values)
        onClose()
        onResult(`${assessment.id} — ${btn.a === 'return' ? 'Returned to vessel' : 'Sent to Safety Superintendent'}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The completeness check could not be saved.', 'err')
      }
      return
    }
    if (permitAudit) {
      try {
        const audit = usePermitAuditStore.getState().saveAudit(recordId, btn.a, values)
        const result = btn.a === 'draft' ? 'Draft saved' : audit.requiresReview ? 'Submitted · Flagged for Safety Manager review' : 'Audit submitted'
        onClose()
        onResult(`${audit.id} — ${result}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The permit audit could not be saved.', 'err')
      }
      return
    }
    if (drillSchedule || drillEvaluation) {
      try {
        const store = useDrillStore.getState()
        const drill = drillSchedule ? store.schedule(btn.a, values, recordId) : store.evaluate(recordId, btn.a, values)
        const result = { draft: 'Draft saved', issue: 'Issued to vessel', return: 'Returned to Master',
          eval: drill.step === 5 ? 'Sent to Safety Manager for repeat decision' : 'Sent to Safety Assistant for the drill register' }[btn.a]
        onClose()
        onResult(`${drill.id} — ${result}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The drill could not be saved.', 'err')
      }
      return
    }
    if (capaCreate || capaVerify) {
      try {
        const store = useCapaStore.getState()
        const record = capaCreate ? store.createCapa(btn.a, values, recordId) : store.verifyCapa(recordId, btn.a, values)
        const result = { draft: 'Draft saved', submit: 'Assigned to owner', verify: 'Sent to Safety Manager for closure', return: 'Returned to owner' }[btn.a]
        onClose()
        onResult(`${record.id} — ${result}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The CAPA could not be saved.', 'err')
      }
      return
    }
    if (inspectionReport) {
      try {
        const record = useInspectionStore.getState().saveReport(recordId, btn.a, values)
        onClose()
        onResult(`${record.id} — ${btn.a === 'draft' ? 'Draft saved' : 'Sent to Master for response'}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The inspection report could not be saved.', 'err')
      }
      return
    }
    if (trainingSchedule || trainingReview) {
      try {
        const store = useTrainingStore.getState()
        const training = trainingSchedule ? store.schedule(btn.a, values, recordId) : store.review(recordId, btn.a, values)
        const result = { draft: 'Draft saved', issue: 'Issued to vessel', approve: 'Sent to Safety Assistant', return: 'Returned to Master' }[btn.a]
        onClose()
        onResult(`${training.id} — ${result}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The training record could not be saved.', 'err')
      }
      return
    }
    if (meetingReview) {
      try {
        const meeting = useMeetingStore.getState().review(recordId, btn.a, values)
        onClose()
        onResult(`${meeting.id} — ${btn.a === 'return' ? 'Returned to Master' : 'Sent to Safety Assistant'}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The meeting review could not be saved.', 'err')
      }
      return
    }
    if (ppeForm) {
      try {
        const record = usePpeStore.getState().saveIssue(values, btn.a, recordId)
        onClose()
        onResult(`${record.id} — ${btn.a === 'draft' ? 'Draft saved' : 'PPE register updated'}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The PPE issue could not be saved.', 'err')
      }
      return
    }
    if (escalationForm) {
      try {
        const store = useRequestStore.getState()
        const escalation = escalationAction
          ? store.actOnEscalation(recordId, formId, btn.a, { ...values, last_reason: values.action_reason })
          : linkedEscalation ? store.saveLinkedEscalation(recordId, values, btn.a) : store.saveEscalation(values, btn.a)
        onClose()
        if (escalationAction) {
          onResult(`${escalation.id} — ${escalation.status}`, 'ok')
          return
        }
        onResult(escalation ? `${escalation.id} — Escalated to ${escalation.values.to}` : 'Escalation draft saved', 'ok')
      } catch (error) {
        onResult(error.message || 'The escalation could not be saved in this browser.', 'err')
      }
      return
    }
    if (spendForm) {
      savingRef.current = true
      setSaving(true)
      try {
        const documents = await captureSpendDocuments(values.documents || [], fileSelections.current)
        const record = useSpendStore.getState().save(formId, btn.a, { ...values, documents }, recordId)
        onClose()
        const result = btn.a === 'draft' ? 'Progress saved' : `With ${spendHandoff(record)}`
        onResult(`${record.id} — ${result}`, 'ok')
      } catch (error) {
        onResult(error.message || 'The request could not be saved.', 'err')
      } finally {
        savingRef.current = false
        setSaving(false)
      }
      return
    }
    onClose()
    onResult(
      btn.a === 'draft'
        ? `${form.title}: draft not saved — data layer not connected yet`
        : `${form.title}: "${btn.l}" validated — not stored, data layer not connected yet`,
      'ok',
    )
  }

  const overlay = (
    <div className="modal-overlay open" onClick={onClose}>
      <div
        className={`modal${form.wide ? ' modal--wide' : ''}${newSpendForm ? ' modal--spend-entry' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={modalTitle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <h3>
            <i className={`fa-solid ${form.icon || 'fa-file-pen'}`} /> {modalTitle}
          </h3>
          <button type="button" className="btn modal__close" onClick={onClose} aria-label="Close">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className={`modal__body${scrollForm ? ' modal__body--scroll' : ''}`} ref={bodyRef}>
          {wf && (
            <div className="modal__wf">
              <i className="fa-solid fa-diagram-project" /> Workflow: <strong>{wf.name}</strong>
              {form.step ? ` · Step ${form.step} of ${wf.steps.length}` : ''}
            </div>
          )}

          {!showAllSections && pages.length > 1 && (
            <div className="form-pager">
              <div className="form-pager__label">
                Section {page.si + 1} of {form.sections.length}
                {pages.filter((p) => p.si === page.si).length > 1 &&
                  ` · ${pages.slice(0, stepIndex + 1).filter((p) => p.si === page.si).length} of ${pages.filter((p) => p.si === page.si).length}`}
              </div>
              <div className="form-pager__dots" role="tablist" aria-label="Form sections">
                {pages.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`form-pager__dot${i === stepIndex ? ' form-pager__dot--on' : ''}`}
                    aria-label={form.sections[p.si].h || `Section ${p.si + 1}`}
                    aria-current={i === stepIndex ? 'step' : undefined}
                    onClick={() => setStep(i)}
                  />
                ))}
              </div>
            </div>
          )}

          {visibleSections.map((visible, sectionIndex) => <div className="form-section" key={sectionIndex}>
            {visible.h && <h4>{visible.h}</h4>}
            <div className="form-grid">
              {visible.f.map((f, j) => {
                const key = fieldKey(f)
                return (
                  <FormField
                    key={`${key}-${j}`}
                    field={ppeReadOnly || (linkedEscalation && key === 'rel') ? { ...f, t: 'ro' } : f}
                  value={ppeReadOnly ? String(values[key] ?? '') || '—' : values[key] ?? initialValue(f)}
                    onFiles={newSpendForm && ['file', 'photo'].includes(f.t)
                      ? (files) => { fileSelections.current[key] = files } : undefined}
                    onChange={(v) => {
                      setValues((prev) => ({ ...prev, [key]: v }))
                      setErrors((prev) => prev.filter((k) => k !== key))
                    }}
                    invalid={errors.includes(key)}
                    required={!!f.req}
                  />
                )
              })}
            </div>
          </div>)}
        </div>

        <div className="modal__foot">
          <div className="modal__route">
            {ppeReadOnly ? 'Status: Issued' : <><i className="fa-solid fa-route" /> {form.route}</>}
          </div>
          <button type="button" className="btn" onClick={onClose} disabled={saving}>
            {ppeReadOnly ? 'Close' : 'Cancel'}
          </button>
          {!showAllSections && stepIndex > 0 && (
            <button type="button" className="btn" onClick={() => setStep((n) => Math.min(n, pages.length - 1) - 1)}>
              Back
            </button>
          )}
          {!showAllSections && stepIndex < pages.length - 1 && (
            <button type="button" className="btn btn--primary" onClick={() => setStep(stepIndex + 1)}>
              Next
            </button>
          )}
          {(showAllSections || stepIndex === pages.length - 1) && buttons.map((btn) => (
            <button
              key={btn.l}
              type="button"
              disabled={saving}
              className={`btn ${BTN_CLASS[btn.c] || ''}`}
              onClick={() => handleAction(btn)}
            >
              {btn.i && <i className={`fa-solid ${btn.i}`} />} {btn.l}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  const host = document.querySelector('.fso-portal') || document.body
  return createPortal(overlay, host)
}

export default FormModal
