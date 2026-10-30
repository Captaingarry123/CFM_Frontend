import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import FormField from './FormField'
import { fieldKey, initialValue } from './formUtils'
import { forms } from '../../shared/config/forms'
import { workflows } from '../../shared/config/workflows'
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

// Why: one generic form window driven by the definitions in config/forms/index.js.
// Layout (sections, fields, buttons) comes from the config, so adding a form
// means adding data, not another component.
// One page per section. A section that is still taller than the window is
// split into further pages (same heading) so the body never has to scroll.
const sectionPages = (sections) => sections.map((s, si) => ({ si, from: 0, to: s.f.length }))

function FormModal({ formId, onClose, onResult }) {
  const form = forms[formId]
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
    return start
  })
  const [errors, setErrors] = useState([])
  const bodyRef = useRef(null)
  const stepIndex = Math.min(step, pages.length - 1)
  const page = pages[stepIndex]
  const section = form.sections[page.si]
  const fields = section.f.slice(page.from, page.to)

  // A shorter window gets a fresh split. The step the user is on is kept.
  useEffect(() => {
    const onResize = () => setPages(sectionPages(form.sections))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [form.sections])

  // If this step is taller than the window, move its last field onto the next
  // page. Repeats until the step fits, or only one field is left.
  useLayoutEffect(() => {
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
  }, [step, pages])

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
  const buttons = form.btns || [
    { l: 'Save Draft', a: 'draft' },
    { l: 'Submit', a: 'submit', c: 'pri', i: 'fa-paper-plane' },
  ]

  const handleAction = (btn) => {
    if (VALIDATED.includes(btn.a) || form.sections.some((s) => s.f.some((f) => (f.reqOn || []).includes(btn.a)))) {
      const missing = []
      form.sections.forEach((s) =>
        s.f.forEach((f) => {
          if (f.t === 'info' || !isRequired(f, btn.a)) return
          const key = fieldKey(f)
          if (isEmpty(values[key] ?? '')) missing.push(key)
        }),
      )
      if (missing.length) {
        setErrors(missing)
        const first = pages.findIndex((p) =>
          form.sections[p.si].f.slice(p.from, p.to).some((f) => f.t !== 'info' && missing.includes(fieldKey(f))),
        )
        if (first >= 0) setStep(first)
        onResult('Please complete the required fields (*)', 'err')
        return
      }
    }
    onClose()
    // No data layer yet: nothing is stored. The message says so.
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
        className={`modal${form.wide ? ' modal--wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={form.title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <h3>
            <i className={`fa-solid ${form.icon || 'fa-file-pen'}`} /> {form.title}
          </h3>
          <button type="button" className="btn modal__close" onClick={onClose} aria-label="Close">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="modal__body" ref={bodyRef}>
          {wf && (
            <div className="modal__wf">
              <i className="fa-solid fa-diagram-project" /> Workflow: <strong>{wf.name}</strong>
              {form.step ? ` · Step ${form.step} of ${wf.steps.length}` : ''}
            </div>
          )}

          {pages.length > 1 && (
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

          <div className="form-section">
            {section.h && <h4>{section.h}</h4>}
            <div className="form-grid">
              {fields.map((f, j) => {
                const key = fieldKey(f)
                return (
                  <FormField
                    key={`${key}-${j}`}
                    field={f}
                    value={values[key] ?? initialValue(f)}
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
          </div>
        </div>

        <div className="modal__foot">
          <div className="modal__route">
            <i className="fa-solid fa-route" /> {form.route}
          </div>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          {stepIndex > 0 && (
            <button type="button" className="btn" onClick={() => setStep((n) => Math.min(n, pages.length - 1) - 1)}>
              Back
            </button>
          )}
          {stepIndex < pages.length - 1 && (
            <button type="button" className="btn btn--primary" onClick={() => setStep(stepIndex + 1)}>
              Next
            </button>
          )}
          {stepIndex === pages.length - 1 && buttons.map((btn) => (
            <button
              key={btn.l}
              type="button"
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
