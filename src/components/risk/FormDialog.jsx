/**
 * Draws and submits any form of the department (see department.js).
 *
 * Rules that hold for every form, as agreed for the whole department:
 *  - completing a workflow step always needs a note, kept in the history, unless the
 *    form already asks what was done (`ownNotes`), as the forms on board do;
 *  - returning, rejecting or escalating needs a reason instead, and does not ask
 *    for the other required fields, because the work is not being completed;
 *  - the first problem is shown next to its field and gets the focus.
 */
import React, { useId, useRef, useState } from 'react';
import { printRiskReport } from './riskReport';
import { stepLabel, workflowOf } from './rules';
import { Button, Dialog, Note, Notice, Stack } from './parts';
import { useWorkspace } from './workspaceContext';

const ACTIONS_WITH_REASON = ['return', 'reject', 'escalate', 'withdraw', 'cancel'];
const DEFAULT_ACTIONS = [{ id: 'submit', label: 'Submit', primary: true }];
const STEP_NOTE = {
  name: 'stepNote',
  label: 'Notes — what you did / checked (kept in the history, signed with your name)',
  type: 'textarea',
  required: true,
  hint: 'Required for every decision. For Return / Reject / Escalate, the reason field above is used instead.',
};
const REASON_WORDS = { return: 'Return', reject: 'Reject / Cancel', escalate: 'Escalate', withdraw: 'Withdraw', cancel: 'Cancel' };

/** Shown, not asked. `content` is a table or a calculation that follows what is typed. */
const LISTS = ['checks', 'files', 'lines'];
const isShownOnly = (field) => field.type === 'readonly' || field.type === 'content';
const isEmpty = (value) => (Array.isArray(value) ? value.length === 0 : !String(value ?? '').trim());
const optionsOf = (field, context) =>
  (typeof field.options === 'function' ? field.options(context) : field.options || []).map((option) =>
    typeof option === 'object' ? option : { value: option, label: option }
  );

function startingValues(sections, start) {
  const values = {};
  sections.forEach((section) =>
    section.fields.forEach((field) => {
      if (isShownOnly(field)) return;
      const given = start[field.name];
      values[field.name] = given ?? (LISTS.includes(field.type) ? [] : '');
    })
  );
  // Keeps answers that have no field of their own, such as what a note is about.
  return { ...start, ...values };
}

/**
 * Documents cannot be uploaded yet. A step keeps the name of the document instead;
 * a new record has no place for it, so there the field is left out.
 */
function withoutUpload(field, keepsReference) {
  if (field.type !== 'files') return field;
  return (
    keepsReference && {
      ...field,
      type: 'text',
      hint: 'Uploading files is not connected yet. Give the name of the document and where it is kept.',
    }
  );
}

/** The fields that apply here: some depend on what is connected or on the buttons that are offered. */
function fieldsToShow({ fields }, form, context, hiddenButtons) {
  const { model, record } = context;
  const keepsReference = Boolean(record) || Boolean(form.keepsReference);
  return fields
    .filter((field) => !field.when || field.when(context))
    .filter((field) => !field.requiredFor?.every((action) => hiddenButtons.includes(action)))
    .map((field) => (model.has('files') ? field : withoutUpload(field, keepsReference)))
    .filter(Boolean);
}

/** `record` is given when the form completes a step, and missing when it starts something. */
export default function FormDialog({ form: formId, record = null, item, preset, onClose }) {
  const { department, model, submit, openForm } = useWorkspace();
  const form = department.forms[formId];
  const context = { model, me: model.me, record, item, preset };
  const isStep = Boolean(record);
  const hiddenButtons = record?.hiddenButtons || [];
  const sections = [...form.sections, ...(isStep && !form.ownNotes ? [{ title: 'Your notes', fields: [STEP_NOTE] }] : [])]
    .map((section) => ({ ...section, fields: fieldsToShow(section, form, context, hiddenButtons) }))
    .filter((section) => section.fields.length > 0);

  const [values, setValues] = useState(() =>
    // A returned record shows the earlier answers again, except files: a browser cannot refill a file field.
    startingValues(sections, { ...form.initial?.(context), ...record?.data, evidence: undefined, ...preset })
  );
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const body = useRef(null);

  const setValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFormError('');
  };

  const findProblems = (action) => {
    const needsReason = ACTIONS_WITH_REASON.includes(action.id);
    const problems = {};
    sections.forEach((section) =>
      section.fields.forEach((field) => {
        if (isShownOnly(field)) return;
        if (field.allRequired && !needsReason && values[field.name].length < optionsOf(field, context).length) {
          problems[field.name] = 'All checks are required';
          return;
        }
        if (!isEmpty(values[field.name])) return;
        if (field.requiredFor?.includes(action.id)) {
          if (!needsReason || field.type === 'password') problems[field.name] = 'Please complete this field';
          else problems[field.name] =
            field.type === 'select' ? 'Please choose a person' : `A reason is required to ${action.label} — it is kept in the history`;
        } else if (field.required && !needsReason) problems[field.name] = 'Please complete this field';
      })
    );
    return problems;
  };

  const run = async (action) => {
    const problems = findProblems(action);
    setErrors(problems);
    const [firstProblem] = Object.keys(problems);
    if (firstProblem) {
      body.current.querySelector(`[data-field="${firstProblem}"]`)?.focus();
      return;
    }
    const completesWork = !ACTIONS_WITH_REASON.includes(action.id);
    const message = completesWork ? form.validate?.(values, context) : '';
    if (message) {
      setFormError(message);
      return;
    }

    const { stepNote, ...answers } = values;
    setSaving(true);
    const saved = await submit(formId, {
      record,
      itemId: item?.id,
      action: action.id,
      note: completesWork ? stepNote : undefined,
      values: answers,
    });
    setSaving(false);
    if (!saved) return;
    if (completesWork && form.printsReport) printRiskReport(model, form.printsReport(values, context));
    const following = completesWork ? form.next?.(values, context) : null;
    if (following) openForm(following.form, { preset: following.preset });
    else onClose();
  };

  const workflow = record ? workflowOf(record) : workflowOf({ workflow: form.workflow });
  const actions = (form.actions || DEFAULT_ACTIONS).filter((action) => !hiddenButtons.includes(action.id));
  const lead = typeof form.lead === 'function' ? form.lead(context) : form.lead;

  return (
    <Dialog
      title={record ? `${form.title} · ${record.id}` : form.title}
      icon={form.icon}
      onClose={onClose}
      footer={
        <>
          {form.route ? <Note>{form.route}</Note> : null}
          <Button onClick={onClose}>Cancel</Button>
          {actions.map((action) => (
            <Button key={action.id} primary={action.primary} disabled={saving || Boolean(record?.blockedReason)} onClick={() => run(action)}>
              {action.label}
            </Button>
          ))}
        </>
      }
    >
      <div ref={body}>
        <Stack>
          {record || form.workflow ? (
            <Note>
              Workflow: <strong>{workflow.name}</strong>
              {record ? ` · Step ${record.step + 1} of ${workflow.steps.length} — ${stepLabel(record)}` : ''}
            </Note>
          ) : null}
          {lead ? <Notice>{lead}</Notice> : null}
          {record?.blockedReason ? <Notice tone="warning">{record.blockedReason}</Notice> : null}
          {record?.status === 'Returned' ? <Notice tone="warning">Returned to you: {record.returnReason}</Notice> : null}
          {sections.map((section, index) => (
            <fieldset key={section.title || index}>
              {section.title ? <legend className="!mb-2 !text-[13px] font-semibold">{section.title}</legend> : null}
              <div className="grid gap-3 sm:grid-cols-2">
                {section.fields.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    context={context}
                    values={values}
                    value={values[field.name]}
                    error={errors[field.name]}
                    onChange={(value) => setValue(field.name, value)}
                  />
                ))}
              </div>
            </fieldset>
          ))}
          {formError ? <p role="alert" className="!text-xs font-semibold text-dx-danger">{formError}</p> : null}
        </Stack>
      </div>
    </Dialog>
  );
}

const CONTROL = 'w-full rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-3 !py-1.5 !text-[13px]';

function Field({ field, context, values, value, error, onChange }) {
  const id = useId();
  const wide = ['textarea', 'checks', 'lines'].includes(field.type);
  const isGroup = field.type === 'checks' || field.type === 'lines';
  const hint =
    field.hint ||
    (field.requiredFor?.some((action) => REASON_WORDS[action])
      ? `Required to ${field.requiredFor.map((action) => REASON_WORDS[action]).join(', ')} — kept in the history`
      : '');

  if (field.type === 'content') {
    return (
      <div className="sm:col-span-2">
        <div className="!mb-1 !text-xs text-dx-muted">{field.label}</div>
        {field.render(context, values)}
      </div>
    );
  }

  if (field.type === 'readonly') {
    const shown = field.value(context);
    return (
      <div className={String(shown ?? '').length > 60 ? 'sm:col-span-2' : ''}>
        <div className="!text-xs text-dx-muted">{field.label}</div>
        <div className="!text-[13px] font-medium">{isEmpty(shown) ? '—' : shown}</div>
      </div>
    );
  }

  const control = {
    id,
    'data-field': field.name,
    'aria-invalid': Boolean(error),
    'aria-describedby': error || hint ? `${id}-help` : undefined,
  };

  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={isGroup ? undefined : id} id={`${id}-label`} className="!mb-1 block !text-xs font-medium text-dx-muted">
        {field.label}
        {field.required ? <span className="text-dx-danger"> *</span> : null}
      </label>
      {field.type === 'lines' ? (
        <Lines field={field} context={context} values={values} labelId={`${id}-label`} lines={value} onChange={onChange} />
      ) : (
        <Control field={field} control={control} labelId={`${id}-label`} options={optionsOf(field, context)} value={value} onChange={onChange} />
      )}
      {error || hint ? (
        <p id={`${id}-help`} className={`!mt-1 !text-[11px] ${error ? 'text-dx-danger' : 'text-dx-muted'}`}>
          {error || hint}
        </p>
      ) : null}
    </div>
  );
}

function Control({ field, control, labelId, options, value, onChange }) {
  switch (field.type) {
    case 'select':
      return (
        <select {...control} className="w-full" value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">— Select —</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    case 'textarea':
      return (
        <textarea {...control} rows={3} className={CONTROL} placeholder={field.placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
      );
    case 'checks':
      return (
        <div role="group" aria-labelledby={labelId} data-field={field.name} tabIndex={-1} className="grid gap-1 sm:grid-cols-2">
          {options.map((option) => (
            <label key={option.value} className="flex items-center gap-2 !text-[13px]">
              <input
                type="checkbox"
                checked={value.includes(option.value)}
                onChange={(event) =>
                  onChange(event.target.checked ? [...value, option.value] : value.filter((item) => item !== option.value))
                }
              />
              {option.label}
            </label>
          ))}
        </div>
      );
    case 'files':
      return <input {...control} type="file" multiple className={CONTROL} onChange={(event) => onChange([...event.target.files])} />;
    default:
      return (
        <input
          {...control}
          type={field.type}
          min={field.type === 'number' ? 0 : undefined}
          step={field.type === 'number' ? 'any' : undefined}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          autoComplete={field.type === 'password' ? 'new-password' : undefined} // a shared computer must not offer to keep a PIN
          className={CONTROL}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      );
  }
}

/**
 * A list the person adds rows to. `field.columns` says what each row asks:
 * { name, label, type, options(context, values), when(context), start }.
 */
function Lines({ field, context, values, labelId, lines, onChange }) {
  const columns = field.columns.filter((column) => !column.when || column.when(context));
  const change = (index, name, value) =>
    onChange(lines.map((line, position) => (position === index ? { ...line, [name]: value } : line)));
  const emptyLine = Object.fromEntries(columns.map(({ name, start = '' }) => [name, start]));

  return (
    <div role="group" aria-labelledby={labelId} data-field={field.name} tabIndex={-1} className="!space-y-2">
      {lines.map((line, index) => (
        // eslint-disable-next-line react/no-array-index-key -- a row has no id until it is saved
        <div key={index} className="flex items-end gap-2 rounded-[var(--dx-radius-sm)] border border-dx-border !p-2">
          <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
            {columns.map((column) => (
              <LineInput
                key={column.name}
                column={column}
                row={index + 1}
                options={column.options?.(context, values)}
                value={line[column.name] ?? ''}
                onChange={(value) => change(index, column.name, value)}
              />
            ))}
          </div>
          <Button
            icon="fa-xmark"
            aria-label={`Remove row ${index + 1}`}
            onClick={() => onChange(lines.filter((_, position) => position !== index))}
          />
        </div>
      ))}
      <Button icon="fa-plus" onClick={() => onChange([...lines, emptyLine])}>{field.addLabel}</Button>
    </div>
  );
}

function LineInput({ column, row, options, value, onChange }) {
  const { label, type } = column;
  const control = { 'aria-label': `${label}, row ${row}`, value, onChange: (event) => onChange(event.target.value) };
  return (
    <div>
      <div className="!text-[11px] text-dx-muted" aria-hidden="true">{label}</div>
      {options ? (
        <select {...control} className="w-full">
          <option value="">— Select —</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : (
        <input
          {...control}
          type={type}
          min={type === 'number' ? 0 : undefined}
          step={type === 'number' ? 'any' : undefined}
          className={CONTROL}
        />
      )}
    </div>
  );
}
