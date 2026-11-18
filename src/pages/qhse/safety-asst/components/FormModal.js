import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { DataService } from '../shared/services/DataService';
import { WF, RL } from '../shared/constants/data';

const EMPTY_VALUES = {};
const DOC_MAX = 350 * 1024;

/**
 * FormModal — declarative form engine with React Hook Form (Doc 00 §8).
 */
export function FormModal({ formConfig, recordId, initialValues = EMPTY_VALUES, onClose, onToast }) {
  const targetRecord = recordId ? DataService.getRecord(recordId) : null;
  const wf = formConfig?.wf && WF[formConfig.wf];
  const [busy, setBusy] = useState(false);
  const pendingFiles = useRef({});
  const fileVersions = useRef({});

  const defaultValues = React.useMemo(() => {
    const base = Object.assign({}, initialValues);
    formConfig?.sections?.forEach((section) => section.f?.forEach((field) => {
      const key = field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      if (field.v !== undefined && base[key] === undefined) base[key] = field.v;
    }));
    if (targetRecord) {
      Object.assign(base, targetRecord.data, {
        ref: `${targetRecord.id} — ${targetRecord.vessel}`,
        vessel: targetRecord.vessel,
        desc: targetRecord.data?.desc || targetRecord.title,
        title: targetRecord.title,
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
    formConfig?.sections?.forEach((section) => section.f?.forEach((field) => {
      if (field.t !== 'checklist') return;
      const key = field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      const existing = Array.isArray(base[key]) ? base[key] : [];
      const distribution = targetRecord?.wf === 'WF-BUL' && key === 'acknowledgements' ? DataService.bulletinSummary(targetRecord).vessels : [];
      base[key] = (distribution.length ? distribution : field.o || []).map((option) => {
        const previous = existing.find((entry) => Array.isArray(entry) && entry[0] === option);
        return previous || [option, existing.includes(option) ? 'Yes' : 'No', ''];
      });
    }));
    return base;
  }, [recordId, initialValues, targetRecord, formConfig]);

  const {
    register,
    setValue,
    watch,
    formState: { errors },
    setError,
    clearErrors,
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

  const handleFiles = (key, field, files) => {
    const version = (fileVersions.current[key] || 0) + 1;
    fileVersions.current[key] = version;
    const selected = Array.from(files || []);
    setValue(key, selected.map((file) => file.name));
    clearErrors(key);
    pendingFiles.current[key] = Promise.all(selected.map((file) => new Promise((resolve, reject) => {
      const doc = { name: file.name, type: file.type, size: file.size, url: null };
      if (file.size > DOC_MAX) { resolve(doc); return; }
      const reader = new FileReader();
      reader.onload = () => resolve({ ...doc, url: reader.result });
      reader.onerror = () => reject(new Error('Could not read ' + file.name));
      reader.readAsDataURL(file);
    }))).then((files) => {
      if (fileVersions.current[key] !== version) return;
      setValue('_attachments', { ...(watch('_attachments') || {}), [key]: { label: field.l, files } });
    });
    // Keep read failures available to the save handler without an unhandled rejection.
    pendingFiles.current[key].catch(() => {});
  };

  const runAction = async (btn) => {
    if (busy) return;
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

    clearErrors();
    const values = watch();
    let firstMissing = null;
    formConfig.sections?.forEach((section) => section.f?.forEach((field) => {
      const key = field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      const required = (isValidationRequired && field.req) || field.reqOn?.includes(actionCode);
      const value = values[key];
      const missing = value == null || (typeof value === 'string' && !value.trim())
        || (Array.isArray(value) && value.length === 0);
      if (actionCode !== 'draft' && required && missing) {
        setError(key, { type: 'required', message: field.l + ' is required for ' + btn.l + '.' });
        firstMissing = firstMissing || key;
      }
    }));
    const needsReason = ['return', 'reject', 'escalate'].includes(actionCode);
    if (needsReason && !String(values.reason || '').trim()) {
      setError('reason', { type: 'required', message: 'Enter a reason for ' + btn.l + '.' });
      firstMissing = firstMissing || 'reason';
    }
    if (firstMissing) {
      document.getElementById(firstMissing === 'reason' ? 'action-reason' : firstMissing)?.focus();
      onToast('Please complete the required fields for ' + btn.l + '.', 'err');
      return;
    }
    setBusy(true);
    try {
      await Promise.all(Object.values(pendingFiles.current));
      Object.assign(values, watch());
      if (actionCode === 'draft') {
        const draft = DataService.saveDraft(formConfig, values, formConfig.role || 'SA', recordId);
        onToast(`${draft.id} — Draft saved`);
      } else if (targetRecord) {
        DataService.act(targetRecord.id, actionCode, btn.l, values, formConfig.role || 'SA', formConfig);
        onToast(
          `${targetRecord.id} — ${btn.l} → ${DataService.isOpen(targetRecord) ? RL[DataService.roleAt(targetRecord)] || targetRecord.status : targetRecord.status}`,
          actionCode === 'reject' ? 'err' : 'ok'
        );
      } else if (formConfig.prefix && actionCode !== 'draft') {
        const newRec = DataService.createRecord(formConfig, values, formConfig.role || 'SA');
        onToast(`Created ${newRec.id} — ${btn.l} → ${formConfig.next || 'Recorded'}`);
      } else {
        onToast(
          formConfig.toast ? formConfig.toast(values) : `${formConfig.title} processed successfully`
        );
      }

      onClose();
    } catch (error) {
      onToast(error.message || 'Unable to save this record.', 'err');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex animate-[fadeIn_0.15s_ease-out] items-center justify-center bg-black/65 pointer-events-auto" onClick={() => { if (!busy) onClose(); }}>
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
          <button disabled={busy} className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose} aria-label="Close modal">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <form
          className="flex-1 overflow-y-auto p-5"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            runAction(formConfig.btns?.find((button) => !['draft', 'return', 'reject', 'escalate'].includes(button.a)) || { l: formConfig.submit || 'Submit', a: 'submit' });
          }}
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
                    field.full || ['textarea', 'checklist', 'rows', 'check', 'rotext', 'chips'].includes(field.t);
                  const hasErr = !!errors[k];
                  const val = formData[k] !== undefined ? formData[k] : '';

                  return (
                    <div className={`flex flex-col gap-[5px]${isWide ? ' col-span-full' : ''}`} key={fIdx}>
                      <label htmlFor={k} className="text-[10.5px] font-bold uppercase tracking-[0.4px] text-text2">
                        {field.l}
                        {(field.req || field.reqOn?.length) && <span className="text-danger"> *</span>}
                      </label>

                      {field.t === 'select' && (
                        <select
                          id={k}
                          aria-invalid={hasErr}
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          {...register(k)}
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
                          id={k}
                          aria-invalid={hasErr}
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          placeholder={field.p || ''}
                          {...register(k)}
                        />
                      )}

                      {(field.t === 'ro' || field.t === 'rotext') && (
                        <input
                          id={k}
                          aria-invalid={hasErr}
                          className="w-full rounded-[7px] border border-border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand"
                          value={val}
                          readOnly
                          style={{ opacity: 0.75, cursor: 'not-allowed' }}
                          {...register(k)}
                        />
                      )}

                      {field.t === 'date' && (
                        <input
                          id={k}
                          aria-invalid={hasErr}
                          type="date"
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          {...register(k)}
                        />
                      )}

                      {field.t === 'number' && (
                        <input
                          id={k}
                          aria-invalid={hasErr}
                          type="number"
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          placeholder={field.p || ''}
                          {...register(k)}
                        />
                      )}

                      {field.t === 'chips' && (
                        <div className="flex flex-wrap gap-2">
                          {(Array.isArray(val) ? val : val ? [val] : []).map((name, index) => <span key={index} className="inline-flex items-center gap-1 rounded-full border border-border bg-card2 px-2 py-1 text-[11px] text-text2"><i className="fa-solid fa-image" aria-hidden="true" />{name}</span>)}
                          {(!val || !val.length) && <span className="text-xs text-danger">None received</span>}
                        </div>
                      )}

                      {field.t === 'file' && (
                        <>
                          <input
                            id={k}
                            type="file"
                            disabled={busy}
                            multiple={field.multiple !== false}
                            accept={field.accept}
                            aria-invalid={hasErr}
                            className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 text-xs text-text ${hasErr ? 'border-danger' : 'border-border'}`}
                            onChange={(event) => handleFiles(k, field, event.target.files)}
                          />
                          <div className="flex flex-wrap gap-2">
                            {(formData._attachments?.[k]?.files || []).map((file, index) => (
                              <div key={index} className="rounded border border-border p-2 text-[11px] text-text2">
                                {file.type?.startsWith('image/') && file.url && <img src={file.url} alt={file.name} className="mb-1 h-20 w-28 object-contain" />}
                                <div>{file.name} - {Math.max(1, Math.round(file.size / 1024))} KB</div>
                                {file.url ? (
                                  <a className="text-brand-light underline" href={file.url} download={file.name}>Download</a>
                                ) : <span>Filename only (over 350 KB demo limit)</span>}
                              </div>
                            ))}
                          </div>
                          {!formData._attachments?.[k] && val && <div className="text-[11px] text-text2">Previously attached: {Array.isArray(val) ? val.join(', ') : val}</div>}
                        </>
                      )}

                      {field.t === 'checklist' && (
                        <div className="overflow-x-auto rounded border border-border">
                          <table className="w-full border-collapse text-xs"><thead><tr>{['Check item', 'Result', 'Remarks'].map((heading) => <th key={heading} className="border-b border-border bg-card2 px-3 py-2 text-left text-text2">{heading}</th>)}</tr></thead>
                            <tbody>{(Array.isArray(val) ? val : []).map((entry, index) => <tr key={entry[0]}>
                              <td className="border-b border-border px-3 py-2">{entry[0]}</td>
                              <td className="border-b border-border px-3 py-2"><select aria-label={`${entry[0]} result`} className="rounded border border-border bg-card2 p-1 text-text" {...register(`${k}.${index}.1`)}>{['Yes', 'No', 'N/A'].map((result) => <option key={result}>{result}</option>)}</select></td>
                              <td className="border-b border-border px-3 py-2"><input aria-label={`${entry[0]} remarks`} className="w-full rounded border border-border bg-card2 p-1 text-text" {...register(`${k}.${index}.2`)} /></td>
                            </tr>)}</tbody>
                          </table>
                        </div>
                      )}

                      {field.t === 'check' && (
                        <div className="flex flex-wrap gap-[7px]">
                          {field.o?.map((opt, optIdx) => (
                            <label key={optIdx} className="flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card2 px-2.5 py-1 text-[11.5px] font-medium normal-case tracking-normal text-text">
                              <input
                                id={`${k}-${optIdx}`}
                                aria-invalid={hasErr}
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
                          id={k}
                          aria-invalid={hasErr}
                          type="text"
                          className={`w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand ${hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border'}`}
                          placeholder={field.p || ''}
                          {...register(k)}
                        />
                      )}

                      {errors[k] && <div role="alert" className="text-[11px] text-danger">{errors[k].message}</div>}
                      {field.reqOn?.length > 0 && <div className="text-[10px] text-text2">Required for: {field.reqOn.map((action) => formConfig.btns?.find((button) => button.a === action)?.l || action).join(', ')}</div>}
                      {field.h && <div className="text-[10px] text-text2">{field.h}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {formConfig.btns?.some((button) => ['return', 'reject', 'escalate'].includes(button.a)) && (
            <div className="mt-4 flex flex-col gap-1">
              <label htmlFor="action-reason" className="text-xs font-bold text-text2">Reason for Return / Reopen, Reject / Withdraw, or Escalate further *</label>
              <textarea id="action-reason" aria-invalid={!!errors.reason} {...register('reason')} className={`rounded border bg-card2 p-2 text-xs text-text ${errors.reason ? 'border-danger' : 'border-border'}`} />
              {errors.reason && <div role="alert" className="text-[11px] text-danger">{errors.reason.message}</div>}
            </div>
          )}
        </form>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3.5">
          {formConfig.route && (
            <div className="mr-auto flex max-w-[400px] items-start gap-1.5 text-[10.5px] leading-snug text-text2">
              <i className="fa-solid fa-route"></i> {formConfig.route}
            </div>
          )}
          <button disabled={busy} className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose}>
            Cancel
          </button>
          {formConfig.btns ? (
            formConfig.btns.map((btn, bIdx) => (
              <button disabled={busy} key={bIdx} className={({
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
              <button disabled={busy} className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => runAction({ l: 'Save Draft', a: 'draft' })}>
                Save Draft
              </button>
              <button
                disabled={busy}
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
