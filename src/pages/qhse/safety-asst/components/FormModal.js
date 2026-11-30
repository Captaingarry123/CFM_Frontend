import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { DataService } from '../shared/services/DataService';
import { WF, RL } from '../shared/constants/data';

const EMPTY_VALUES = {};

/**
 * FormModal — declarative form engine with React Hook Form (Doc 00 §8).
 */
export function FormModal({ formConfig, recordId, initialValues = EMPTY_VALUES, onClose, onToast }) {
  const targetRecord = recordId ? DataService.getRecord(recordId) : null;
  const attachments = useRef({});
  const submitting = useRef(false);
  const wf = formConfig?.wf && WF[formConfig.wf];
  const bulletinTargets = targetRecord?.wf === 'WF-BUL'
    ? DataService.getBulletinAcknowledgements(targetRecord).targets
    : null;

  const defaultValues = React.useMemo(() => {
    const base = Object.assign({}, initialValues);
    if (targetRecord) {
      Object.assign(base, targetRecord.data, {
        ref: `${targetRecord.id} — ${targetRecord.vessel}`,
        vessel: targetRecord.vessel,
        desc: targetRecord.data?.desc || targetRecord.title,
        title: targetRecord.data?.title || targetRecord.title,
        task: targetRecord.data?.task || targetRecord.title,
        act: targetRecord.data?.act || targetRecord.title,
        item: targetRecord.data?.item || targetRecord.title,
        subj: targetRecord.data?.subj || targetRecord.title,
        raiser: RL[targetRecord.data?.raiser_role] || targetRecord.by,
        drill: targetRecord.data?.drill,
        shore_rating: targetRecord.data?.shore_rating,
        topic: targetRecord.data?.topic,
        pri: targetRecord.data?.pri,
        due: targetRecord.data?.due,
        rel: targetRecord.data?.rel,
        instr: targetRecord.data?.instr,
        why: targetRecord.data?.why,
        details: targetRecord.data?.details,
        to: targetRecord.data?.to || RL[targetRecord.data?.esc_to_role],
        decision: targetRecord.data?.decision,
        resolution: targetRecord.data?.resolution,
        follow_ref: targetRecord.data?.follow_ref,
      });
    }
    if (targetRecord?.wf === 'WF-BUL' && (targetRecord.idx === 4 || targetRecord.idx === 5)) {
      const acknowledgement = DataService.getBulletinAcknowledgements(targetRecord);
      base.acknowledgements = acknowledgement.acknowledged;
      base.missing = acknowledgement.missing;
    }
    if (targetRecord && formConfig?.genericStep) {
      base.step = DataService.stepAt(targetRecord)[1];
      base.prev = targetRecord.hist?.at(-1)?.[1] || '—';
    }
    if (targetRecord?.wf === 'WF-ESC') base.reason = '';
    if (targetRecord?.wf === 'WF-TSK') {
      base.ref = targetRecord.id;
      base.req = RL[targetRecord.by] || targetRecord.by;
      base.assignee = RL[targetRecord.data?.assignee_role] || targetRecord.data?.assignee_role;
      base.reason = '';
    }
    return base;
  }, [recordId, initialValues, targetRecord, formConfig?.genericStep]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    trigger,
  } = useForm({ defaultValues, mode: 'onSubmit' });

  const formData = watch();

  useEffect(() => {
    Object.entries(defaultValues).forEach(([k, v]) => {
      if (v !== undefined) setValue(k, v);
    });
  }, [recordId, defaultValues, setValue]);

  if (!formConfig) return null;

  const handleCheckboxToggle = (key, option) => {
    const current = formData[key] || [];
    const updated = current.includes(option)
      ? current.filter((x) => x !== option)
      : [...current, option];
    setValue(key, updated);
  };

  const observationRows = (value) => Array.isArray(value) ? value
    : value ? [[value], []] : [[], []];

  const runAction = async (btn) => {
    if (submitting.current) return;
    submitting.current = true;
    try {
      await submitAction(btn);
    } finally {
      submitting.current = false;
    }
  };

  const submitAction = async (btn) => {
    const actionCode = btn.a;
    const isValidationRequired = [
      'submit',
      'approve',
      'close',
      'sign',
      'issue',
      'assign',
      'send',
      'audit',
      'eval',
      'verify',
      'acknowledge',
      'closeout',
    ].includes(actionCode);

    if (isValidationRequired) {
      const ok = await trigger();
      // also check declarative req flags
      let valid = ok;
      const values = watch();
      formConfig.sections?.forEach((section) => {
        section.f?.forEach((field) => {
          const k = field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_');
          if (field.req) {
            const val = values[k];
            if (!val || (typeof val === 'string' && val.trim() === '')) valid = false;
          }
        });
      });
      if (!valid) {
        onToast('Please complete the required fields (*)', 'err');
        return;
      }
    }

    const values = watch();
    if (targetRecord?.wf === 'WF-TSK' && actionCode === 'return' &&
      !(targetRecord.idx === 1 ? values.comment_question_to_assigner : values.reason)?.trim()) {
      onToast(targetRecord.idx === 1 ? 'Enter a question for the assigner.' : 'Enter a reason to reopen the task.');
      return;
    }
    if (targetRecord?.wf === 'WF-ESC' && ['return', 'escalate', 'reject'].includes(actionCode) && !values.reason?.trim()) {
      onToast(`Enter a reason to ${btn.l.toLowerCase()}.`);
      return;
    }
    const scheduleId = formConfig.linkSchedule && !targetRecord && values.link !== 'Unscheduled' && values.link;
    const linkedRecord = scheduleId && DataService.getRecord(scheduleId);
    if (scheduleId && (
      !linkedRecord || linkedRecord.wf !== formConfig.wf || !DataService.isOpen(linkedRecord)
      || DataService.roleAt(linkedRecord) !== 'MASTER' || linkedRecord.vessel !== values.vessel
    )) {
      onToast('Choose an open schedule for the selected vessel.');
      return;
    }
    const activeRecord = targetRecord || linkedRecord;
    const savingTaskProgress = activeRecord?.wf === 'WF-TSK' && actionCode === 'draft';
    const fields = formConfig.sections?.flatMap((section) => section.f || []) || [];
    const submission = {
      title: formConfig.title,
      action: btn.l,
      role: formConfig.role || 'SA',
      date: new Date().toISOString(),
      fields: fields.map((field) => [field.l, values[field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_')]]),
      attachments: [],
    };
    try {
      const files = Object.values(attachments.current).flat();
      if (savingTaskProgress || (actionCode !== 'draft' && (activeRecord || (formConfig.prefix && formConfig.prefix !== 'RPT')))) {
        submission.attachments = await Promise.all(files.map((file) => DataService.saveAttachment(file)));
      }
    } catch {
      onToast('Attachments could not be saved. Please try again.');
      return;
    }

    if (activeRecord && (actionCode !== 'draft' || savingTaskProgress)) {
      const updates = formConfig.genericStep ? { remarks: values.remarks, attachment: values.attachment } : values;
      const result = DataService.act(activeRecord.id, actionCode, btn.l, updates, formConfig.role || 'SA', submission, linkedRecord ? formConfig.step : undefined);
      if (!result) {
        const message = activeRecord.wf === 'WF-BUL' && actionCode === 'close'
          ? 'Confirm acknowledgement from all target vessels before closing.'
          : 'This action is unavailable for the current record. Check its status and acknowledgement selections.';
        onToast(message);
        return;
      }
      const next = savingTaskProgress ? 'Progress saved'
        : result.data?.escalation_ref && actionCode === 'escalate'
        ? `DPA escalation ${result.data.escalation_ref} raised`
        : result.status === 'Closed' ? 'Closed'
          : result.wf === 'WF-ESC' && result.data?.withdrawn ? 'Withdrawn'
            : result.wf === 'WF-ESC' ? `With ${RL[DataService.roleAt(result)] || DataService.roleAt(result)}`
              : formConfig.next || 'Recorded';
      onToast(
        `${activeRecord.id} — ${btn.l} → ${next}`,
        actionCode === 'reject' ? 'err' : 'ok'
      );
    } else if (formConfig.prefix === 'RPT') {
      DataService.generateReport(values);
      onToast('Report downloaded');
    } else if (formConfig.prefix && actionCode !== 'draft') {
      const newRec = DataService.createRecord(formConfig, values, formConfig.role || 'SA', submission);
      onToast(`Created ${newRec.id} — ${btn.l} → ${formConfig.next || 'Recorded'}`);
    } else {
      onToast(
        formConfig.toast ? formConfig.toast(values) : `${formConfig.title} processed successfully`
      );
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1000] flex animate-[fadeIn_0.15s_ease-out] items-center justify-center bg-black/65 pointer-events-auto" onClick={onClose}>
      <div
        className={`flex max-h-[85vh] w-[90%] flex-col rounded-[14px] border border-border bg-navy2 shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${formConfig.wide ? 'max-w-[960px]' : 'max-w-[680px]'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-text-strong">
            <i
              className={`fa-solid ${formConfig.icon || 'fa-file-pen'}`}
              style={{ color: 'var(--brand)' }}
            ></i>{' '}
            {formConfig.title}
          </h3>
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose} aria-label="Close modal">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <form
          className="flex-1 overflow-y-auto p-5"
          onSubmit={handleSubmit(() => runAction({ l: formConfig.submit || 'Submit', a: 'submit' }))}
        >
          {wf && (
            <div className="mb-3 text-xs text-text2">
              <i className="fa-solid fa-diagram-project"></i> Workflow: <strong>{wf.name}</strong>
              {formConfig.step ? ` · Step ${formConfig.step} of ${wf.steps.length}` : ''}
            </div>
          )}

          {formConfig.lead && (
            <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-[#7cc0f5]">
              <i className="fa-solid fa-circle-info"></i>
              <div>{formConfig.lead}</div>
            </div>
          )}

          {formConfig.sections?.map((section, sIdx) => (
            <div className="mb-[18px]" key={sIdx}>
              {section.h && <h4 className="mb-3 border-b border-border pb-1.5 text-[11px] uppercase tracking-[0.6px] text-brand-light">{section.h}</h4>}
              <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3.5">
                {section.f?.map((field, fIdx) => {
                  if (field.t === 'info') {
                    return (
                      <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-[#7cc0f5]" style={{ gridColumn: '1/-1', margin: 0 }} key={fIdx}>
                        <i className="fa-solid fa-circle-info"></i>
                        <div>{field.l}</div>
                      </div>
                    );
                  }

                  const k = field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_');
                  const isWide =
                    field.full || ['textarea', 'checklist', 'rows', 'check', 'rotext', 'table-ro'].includes(field.t);
                  const hasErr = !!errors[k];
                  const val = formData[k] !== undefined ? formData[k] : '';

                  return (
                    <div className={`flex flex-col gap-[5px]${isWide ? ' col-span-full' : ''}`} key={fIdx}>
                      <label className="text-[10.5px] font-bold uppercase tracking-[0.4px] text-text2">
                        {field.l}
                        {field.req && <span className="text-danger"> *</span>}
                      </label>

                      {field.t === 'select' && (
                        <select
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          {...register(k, {
                            required: !!field.req,
                            onChange: k === 'link' ? (event) => {
                              const schedule = DataService.getRecord(event.target.value);
                              if (!schedule) return;
                              setValue('vessel', schedule.vessel);
                              if (schedule.data.drill) setValue('drill', schedule.data.drill);
                              if (schedule.data.topic) setValue('topic', schedule.data.topic);
                            } : undefined,
                          })}
                        >
                          <option value="">— Select —</option>
                          {field.o?.map((opt, oIdx) => (
                            <option key={oIdx} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      {field.t === 'textarea' && (
                        <textarea
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          placeholder={field.p || ''}
                          {...register(k, { required: !!field.req })}
                        />
                      )}

                      {field.t === 'table-ro' && (
                        Array.isArray(val) && val.length > 0 ? (
                          <div className="overflow-x-auto rounded-lg border border-border">
                            <table aria-label={field.l} className="w-full border-collapse text-left text-xs">
                              <thead className="bg-card2 text-text2">
                                <tr>{field.columns.map((column) => <th key={column} scope="col" className="px-3 py-2">{column}</th>)}</tr>
                              </thead>
                              <tbody>
                                {val.map((row, index) => (
                                  <tr key={index} className="border-t border-border">
                                    {field.columns.map((column, cellIndex) => <td key={column} className="px-3 py-2">{row?.[cellIndex] || '—'}</td>)}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : <span className="text-xs text-text2">No rows submitted</span>
                      )}

                      {(field.t === 'ro' || field.t === 'rotext') && (
                        <input
                          className="w-full rounded-[7px] border border-border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand"
                          value={val}
                          readOnly
                          style={{ opacity: 0.75, cursor: 'not-allowed' }}
                          {...register(k)}
                        />
                      )}

                      {field.t === 'date' && (
                        <input
                          type="date"
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          {...register(k, { required: !!field.req })}
                        />
                      )}

                      {field.t === 'number' && (
                        <input
                          type="number"
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          placeholder={field.p || ''}
                          {...register(k, { required: !!field.req })}
                        />
                      )}

                      {field.t === 'file' && (
                        <input
                          type="file"
                          multiple={field.multiple}
                          accept={field.accept}
                          className="w-full rounded-[7px] border border-border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand"
                          onChange={(e) => {
                            const files = Array.from(e.target.files);
                            attachments.current[k] = files;
                            setValue(k, files.map((file) => file.name).join(', '));
                          }}
                        />
                      )}

                      {field.t === 'rows' && (
                        <div className="space-y-2">
                          {observationRows(val).map((row, rowIndex) => (
                            <fieldset key={rowIndex} className="grid gap-2 rounded-lg border border-border p-2 sm:grid-cols-2">
                              <legend className="px-1 text-xs text-text2">Observation {rowIndex + 1}</legend>
                              {field.columns.map(({ label, options }, colIndex) => {
                                const change = (event) => {
                                  const rows = observationRows(val).map((entry) => [...entry]);
                                  rows[rowIndex][colIndex] = event.target.value;
                                  setValue(k, rows);
                                };
                                const props = {
                                  className: 'w-full rounded border border-border bg-card2 px-2 py-1 text-xs text-text',
                                  value: row[colIndex] ?? '',
                                  onChange: change,
                                };
                                return (
                                  <label key={label} className="text-xs text-text2">
                                    {label}
                                    {options ? (
                                      <select {...props}>
                                        <option value="">Select</option>
                                        {options.map((option) => <option key={option}>{option}</option>)}
                                      </select>
                                    ) : <input {...props} />}
                                  </label>
                                );
                              })}
                            </fieldset>
                          ))}
                          <button type="button" className="text-xs text-brand-light underline" onClick={() => setValue(k, [...observationRows(val), []])}>
                            Add observation
                          </button>
                        </div>
                      )}

                      {field.t === 'check' && (
                        <div className="flex flex-wrap gap-[7px]">
                          {(bulletinTargets && ['acknowledgements', 'missing'].includes(k) ? bulletinTargets : field.o)?.map((opt, optIdx) => (
                            <label key={optIdx} className="flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card2 px-2.5 py-1 text-[11.5px] font-medium normal-case tracking-normal text-text">
                              <input
                                type="checkbox"
                                checked={(formData[k] || []).includes(opt)}
                                onChange={() => handleCheckboxToggle(k, opt)}
                              />{' '}
                              {opt}
                            </label>
                          ))}
                        </div>
                      )}

                      {(!field.t || field.t === 'text') && (
                        <input
                          type="text"
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          placeholder={field.p || ''}
                          {...register(k, { required: !!field.req })}
                        />
                      )}

                      {field.h && <div className="text-[10px] text-text2">{field.h}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </form>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3.5">
          {formConfig.route && (
            <div className="mr-auto flex max-w-[400px] items-start gap-1.5 text-[10.5px] leading-snug text-text2">
              <i className="fa-solid fa-route"></i> {formConfig.route}
            </div>
          )}
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose}>
            Cancel
          </button>
          {formConfig.btns ? (
            formConfig.btns.map((btn, bIdx) => (
              <button key={bIdx} className={({
                pri: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white',
                orange: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(230,81,0,0.4)] bg-[rgba(230,81,0,0.15)] px-3 py-1.5 text-[11px] text-[#EF6C00] cursor-pointer transition-all',
                green: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(46,204,113,0.4)] bg-[rgba(46,204,113,0.15)] px-3 py-1.5 text-[11px] text-success cursor-pointer transition-all',
                success: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(46,204,113,0.4)] bg-[rgba(46,204,113,0.15)] px-3 py-1.5 text-[11px] text-success cursor-pointer transition-all',
                danger: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(232,69,69,0.4)] bg-[rgba(232,69,69,0.15)] px-3 py-1.5 text-[11px] text-danger cursor-pointer transition-all',
                gold: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(244,185,66,0.4)] bg-[rgba(244,185,66,0.15)] px-3 py-1.5 text-[11px] text-gold cursor-pointer transition-all',
                blue: 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(26,143,227,0.4)] bg-[rgba(26,143,227,0.15)] px-3 py-1.5 text-[11px] text-[#1a8fe3] cursor-pointer transition-all',
              })[btn.c] || 'inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light'} onClick={() => runAction(btn)}>
                {btn.i && <i className={`fa-solid ${btn.i}`} style={{ marginRight: 4 }}></i>}
                {btn.l}
              </button>
            ))
          ) : (
            <>
              <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => runAction({ l: 'Save Draft', a: 'draft' })}>
                Save Draft
              </button>
              <button
                className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white"
                onClick={() => runAction({ l: formConfig.submit || 'Submit', a: 'submit' })}
              >
                <i className="fa-solid fa-paper-plane" style={{ marginRight: 4 }}></i>
                {formConfig.submit || 'Submit'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
