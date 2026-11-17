import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { DataService } from '../shared/services/DataService';
import { WF, RL } from '../shared/constants/data';

const slug = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const fieldKey = (field) => field.k || slug(field.l);
const WIDE_TYPES = ['textarea', 'checklist', 'rows', 'check', 'rotext', 'chips', 'table-ro', 'photo'];
const FIELD_CLS =
  'w-full rounded-[7px] border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none transition-[border-color] focus:border-brand';
const SM_CLS =
  'w-full rounded-md border border-border bg-card2 px-2 py-1 font-[inherit] text-[11.5px] text-text outline-none focus:border-brand';
const ACTION_LABEL = {
  return: 'Return / Reopen',
  reject: 'Reject / Withdraw',
  escalate: 'Escalate',
  approve: 'Resolve',
  send: 'Resubmit',
  close: 'Close',
};
const toArray = (v) => (Array.isArray(v) ? v : v ? String(v).split(/,\s*/) : []);
const riskLabel = (n) => (n >= 12 ? ['High', 'text-danger'] : n >= 6 ? ['Medium', 'text-gold'] : ['Low', 'text-success']);

/**
 * FormModal — declarative form engine with React Hook Form (Doc 00 §8).
 */
export function FormModal({ formConfig, recordId, initialValues = {}, onClose, onToast }) {
  const targetRecord = recordId ? DataService.getRecord(recordId) : null;
  const wf = formConfig?.wf && WF[formConfig.wf];

  const defaultValues = React.useMemo(() => {
    const base = Object.assign({}, initialValues);
    if (targetRecord) {
      Object.assign(base, targetRecord.data, {
        ref: `${targetRecord.id} — ${targetRecord.vessel}`,
        vessel: targetRecord.vessel,
        desc: targetRecord.data?.desc || targetRecord.title,
        title: targetRecord.data?.title || targetRecord.title,
        req: RL[targetRecord.by] || targetRecord.by,
        step: DataService.stepAt(targetRecord)[1],
        prev: (() => {
          const h = (targetRecord.hist || []).filter((x) => x[0] !== 'SYS').pop() || targetRecord.hist?.[0];
          return h ? `${h[1]} — ${RL[h[0]] || h[0]}, ${h[2]}` : '';
        })(),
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
    // Fields carrying a preset value (reference: field.v) and selects with no blank option
    formConfig?.sections?.forEach((section) =>
      section.f?.forEach((field) => {
        const k = fieldKey(field);
        if (field.t === 'info') return;
        if (base[k] === undefined && field.v !== undefined) base[k] = field.v;
        if (base[k] === undefined && field.t === 'select' && !field.req && !field.reqOn && field.o?.length) {
          base[k] = field.o[0];
        }
      })
    );
    return base;
  }, [recordId, initialValues, targetRecord, formConfig]);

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

  const runAction = async (btn) => {
    const actionCode = btn.a;
    const needsValidation = [
      'submit', 'approve', 'close', 'sign', 'issue', 'assign', 'send',
      'audit', 'eval', 'verify', 'acknowledge', 'closeout',
    ].includes(actionCode);
    const values = watch();

    if (needsValidation) {
      let valid = true;
      formConfig.sections?.forEach((section) => {
        section.f?.forEach((field) => {
          if (!field.req || field.t === 'info') return;
          const val = values[fieldKey(field)];
          if (!val || (typeof val === 'string' && val.trim() === '') || (Array.isArray(val) && !val.length)) {
            valid = false;
          }
        });
      });
      if (!valid) {
        await trigger();
        onToast('Please complete the required fields (*)', 'err');
        return;
      }
    }

    // reqOn — a note / reason is required for some actions only (audit trail)
    let missing = false;
    formConfig.sections?.forEach((section) =>
      section.f?.forEach((field) => {
        if (field.reqOn?.includes(actionCode)) {
          const val = values[fieldKey(field)];
          if (!val || (typeof val === 'string' && val.trim() === '')) missing = true;
        }
      })
    );
    if (missing) {
      onToast(`A reason / note is required to ${btn.l} — it is kept in the audit trail`, 'err');
      return;
    }

    // Escalation raised from the top bar / workflow: route to the chosen role
    if (formConfig.wf && targetRecord) {
      const rec = DataService.act(targetRecord.id, actionCode, btn.l, values, formConfig.role || 'SA', formConfig);
      const nxt = actionCode === 'draft'
        ? 'saved as draft'
        : DataService.isOpen(rec)
          ? `now with ${RL[DataService.roleAt(rec)] || DataService.roleAt(rec)}`
          : rec.status;
      onToast(
        actionCode === 'draft'
          ? `${rec.id} saved as draft`
          : `${rec.id} — ${actionCode === 'submit' ? 'Submitted' : btn.l} → ${nxt}`,
        actionCode === 'reject' ? 'err' : 'ok'
      );
    } else if (targetRecord) {
      // generic step form (Complete Step) on a live record
      const rec = DataService.act(targetRecord.id, actionCode, btn.l, values, formConfig.role || 'SA', formConfig);
      const nxt = DataService.isOpen(rec) ? `now with ${RL[DataService.roleAt(rec)] || DataService.roleAt(rec)}` : rec.status;
      onToast(`${rec.id} — ${actionCode === 'submit' ? 'Submitted' : btn.l} → ${nxt}`, actionCode === 'reject' ? 'err' : 'ok');
    } else if (formConfig.id === 'f-cert' && actionCode !== 'draft') {
      const row = DataService.addCert(values);
      onToast(`${row.id} — Certificate / service recorded → ${formConfig.next || 'Certificate tracker updated'}`);
    } else if (formConfig.prefix && formConfig.wf && actionCode !== 'draft') {
      const newRec = DataService.createRecord(formConfig, values, formConfig.role || 'SA');
      onToast(
        formConfig.id === 'm-escalate'
          ? `${newRec.id} escalated to ${values.to} — waiting for Acknowledge`
          : `Created ${newRec.id} — ${btn.l} → ${formConfig.next || 'Recorded'}`
      );
    } else if (actionCode === 'draft') {
      onToast('Draft saved');
    } else {
      onToast(`${formConfig.title} — ${btn.l} → ${formConfig.next || 'recorded'}`);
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
            {formConfig.id === 'f-act' && targetRecord ? DataService.stepAt(targetRecord)[1] : formConfig.title}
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

                  const k = fieldKey(field);
                  const isWide = field.full || WIDE_TYPES.includes(field.t);
                  const hasErr = !!errors[k];
                  const val = formData[k] !== undefined ? formData[k] : '';
                  const errCls = hasErr ? 'border-danger shadow-[0_0_0_2px_rgba(232,69,69,0.2)]' : 'border-border';
                  const hint =
                    field.h ||
                    (field.reqOn
                      ? `Required to ${field.reqOn.map((a) => ACTION_LABEL[a] || a).join(', ')} — kept in the audit trail`
                      : '');

                  return (
                    <div className={`flex flex-col gap-[5px]${isWide ? ' col-span-full' : ''}`} key={fIdx}>
                      <label className="text-[10.5px] font-bold uppercase tracking-[0.4px] text-text2">
                        {field.l}
                        {field.req && <span className="text-danger"> *</span>}
                        {field.reqOn && <span className="text-danger" title="Required for some actions"> †</span>}
                      </label>

                      {field.t === 'select' && (
                        <select className={`${FIELD_CLS} ${errCls}`} {...register(k, { required: !!field.req })}>
                          {(field.req || field.reqOn) && !val && <option value="">— Select —</option>}
                          {field.o?.map((opt, oIdx) => (
                            <option key={oIdx} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      {field.t === 'textarea' && (
                        <textarea className={`${FIELD_CLS} ${errCls}`} placeholder={field.p || ''} {...register(k, { required: !!field.req })} />
                      )}

                      {field.t === 'ro' && (
                        <input
                          className="w-full rounded-[7px] border border-border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none"
                          readOnly
                          style={{ opacity: 0.75, cursor: 'not-allowed' }}
                          {...register(k)}
                        />
                      )}

                      {field.t === 'rotext' && (
                        <textarea
                          className="w-full rounded-[7px] border border-border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none"
                          readOnly
                          style={{ opacity: 0.8, minHeight: 54, cursor: 'not-allowed' }}
                          {...register(k)}
                        />
                      )}

                      {['date', 'number', 'datetime-local', 'month'].includes(field.t) && (
                        <input type={field.t} className={`${FIELD_CLS} ${errCls}`} placeholder={field.p || ''} {...register(k, { required: !!field.req })} />
                      )}

                      {(!field.t || field.t === 'text') && (
                        <input type="text" className={`${FIELD_CLS} ${errCls}`} placeholder={field.p || ''} {...register(k, { required: !!field.req })} />
                      )}

                      {(field.t === 'file' || field.t === 'photo') && (
                        <input
                          type="file"
                          multiple
                          accept={field.t === 'photo' ? 'image/*' : undefined}
                          className={`${FIELD_CLS} ${errCls}`}
                          onChange={(e) => {
                            const files = Array.from(e.target.files).map((f) => f.name);
                            setValue(k, files.join(', '));
                          }}
                        />
                      )}

                      {field.t === 'check' && (
                        <div className="flex flex-wrap gap-[7px]">
                          {field.o?.map((opt, optIdx) => (
                            <label key={optIdx} className="flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card2 px-2.5 py-1 text-[11.5px] font-medium normal-case tracking-normal text-text">
                              <input type="checkbox" checked={(formData[k] || []).includes(opt)} onChange={() => handleCheckboxToggle(k, opt)} /> {opt}
                            </label>
                          ))}
                        </div>
                      )}

                      {field.t === 'checklist' && (
                        <div className="overflow-x-auto rounded-lg border border-border">
                          <table className="w-full border-collapse text-[11.5px]">
                            <thead>
                              <tr>
                                <th className="border-b border-border bg-card2 px-2.5 py-1.5 text-left text-[10px] uppercase tracking-[0.4px] text-text2">Check item</th>
                                <th className="border-b border-border bg-card2 px-2.5 py-1.5 text-left text-[10px] uppercase tracking-[0.4px] text-text2" style={{ width: 96 }}>Result</th>
                                <th className="border-b border-border bg-card2 px-2.5 py-1.5 text-left text-[10px] uppercase tracking-[0.4px] text-text2">Remarks</th>
                              </tr>
                            </thead>
                            <tbody>
                              {field.o?.map((item, i) => {
                                const stored = Array.isArray(formData[k]) && Array.isArray(formData[k][0]) ? formData[k] : null;
                                const row = stored?.[i] || [item, 'Yes', ''];
                                const setRow = (idx, v) => {
                                  const all = field.o.map((it, n) => stored?.[n] || [it, 'Yes', '']);
                                  all[i] = [item, idx === 1 ? v : row[1], idx === 2 ? v : row[2]];
                                  setValue(k, all);
                                };
                                return (
                                  <tr key={item} className="border-b border-[rgba(30,58,88,0.45)] last:border-b-0">
                                    <td className="px-2.5 py-1.5 text-text">{item}</td>
                                    <td className="px-2 py-1">
                                      <select className={SM_CLS} value={row[1]} onChange={(e) => setRow(1, e.target.value)}>
                                        <option>Yes</option>
                                        <option>No</option>
                                        <option>N/A</option>
                                      </select>
                                    </td>
                                    <td className="px-2 py-1">
                                      <input className={SM_CLS} value={row[2]} onChange={(e) => setRow(2, e.target.value)} />
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {field.t === 'rows' && (
                        <RowsField
                          field={field}
                          value={Array.isArray(formData[k]) && Array.isArray(formData[k][0]) ? formData[k] : null}
                          onChange={(rows) => setValue(k, rows)}
                        />
                      )}

                      {field.t === 'chips' && (
                        <div className="flex flex-wrap gap-1.5">
                          {toArray(val).length ? (
                            toArray(val).map((x, i) => (
                              <span key={i} className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] px-2 py-0.5 text-[10.5px] font-semibold text-text2">
                                <i className="fa-solid fa-image"></i> {x}
                              </span>
                            ))
                          ) : (
                            <span className="inline-flex items-center gap-[3px] rounded-[20px] border border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] px-2 py-0.5 text-[10.5px] font-semibold text-[#e84545]">None received</span>
                          )}
                        </div>
                      )}

                      {field.t === 'table-ro' && (
                        <div className="overflow-x-auto rounded-lg border border-border">
                          <table className="w-full border-collapse text-[11.5px]">
                            <thead>
                              <tr>
                                {(field.cols || []).map((c) => (
                                  <th key={c} className="border-b border-border bg-card2 px-2.5 py-1.5 text-left text-[10px] uppercase tracking-[0.4px] text-text2">{c}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {(Array.isArray(val) ? val.filter((r) => r && r.some((c) => c)) : []).length ? (
                                val.filter((r) => r && r.some((c) => c)).map((r, i) => (
                                  <tr key={i} className="border-b border-[rgba(30,58,88,0.45)] last:border-b-0">
                                    {(field.cols || []).map((c, ci) => (
                                      <td key={c} className="px-2.5 py-1.5 text-text">{r[ci] || ''}</td>
                                    ))}
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={(field.cols || []).length} className="px-2.5 py-2 text-text2">None reported</td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {hint && <div className="text-[10px] text-text2">{hint}</div>}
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


/** Editable table rows (reference type "rows") with optional risk-score calc columns. */
function RowsField({ field, value, onChange }) {
  const cols = field.cols || [];
  const blank = () => cols.map((c) => (c.t === 'select' ? c.o?.[0] || '' : ''));
  const rows = value || Array.from({ length: field.n || 1 }, blank);
  const set = (ri, ci, v) => onChange(rows.map((r, i) => (i === ri ? r.map((x, j) => (j === ci ? v : x)) : r)));
  const calcCell = (r, ci) => {
    const calc = (field.calc || []).find((c) => c[2] === ci);
    if (!calc) return '—';
    const n = (parseInt(r[calc[0]], 10) || 0) * (parseInt(r[calc[1]], 10) || 0);
    if (!n) return '—';
    const [lab, cls] = riskLabel(n);
    return <span className={`font-semibold ${cls}`}>{`${lab} ${n}`}</span>;
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11.5px]">
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.l} className="border-b border-border bg-card2 px-2 py-1.5 text-left text-[10px] uppercase tracking-[0.4px] text-text2">{c.l}</th>
            ))}
            <th className="border-b border-border bg-card2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {cols.map((c, ci) => (
                <td key={ci} className="px-1.5 py-1">
                  {c.t === 'calc' ? (
                    calcCell(r, ci)
                  ) : c.t === 'select' ? (
                    <select className={SM_CLS} value={r[ci]} onChange={(e) => set(ri, ci, e.target.value)}>
                      {c.o?.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input type={c.t || 'text'} className={SM_CLS} style={c.w ? { minWidth: c.w } : undefined} value={r[ci]} onChange={(e) => set(ri, ci, e.target.value)} />
                  )}
                </td>
              ))}
              <td className="px-1 py-1">
                <button type="button" className="cursor-pointer rounded-md border border-border bg-card2 px-2 py-1 text-[10px] text-text2" onClick={() => rows.length > 1 && onChange(rows.filter((_, i) => i !== ri))} title="Remove">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="mt-1.5 inline-flex cursor-pointer items-center gap-[5px] rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2" onClick={() => onChange([...rows, blank()])}>
        <i className="fa-solid fa-plus"></i> Add row
      </button>
    </div>
  );
}
