import React, { useState } from 'react';
import { WF, RL } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';

/**
 * AuditTrailModal - Shared Component
 * Displays the complete immutable audit trail of a record, including:
 * 1. Visual workflow stepper with completed steps checked and active step highlighted.
 * 2. Reverse-chronological history list with user/system action details and timestamps.
 */
export function AuditTrailModal({ recordId, onClose }) {
  const [attachmentError, setAttachmentError] = useState('');
  if (!recordId) return null;
  const rec = DataService.getRecord(recordId);
  const certificate = recordId.startsWith('CERT-') ? DataService.getCerts().find(({ id }) => id === recordId) : null;
  const ppe = !rec && recordId.startsWith('PPE-') ? DataService.getPpe().find(({ id }) => id === recordId) : null;
  const details = certificate || ppe;
  if (!rec && !details) return null;
  const detailRows = certificate ? [
    ['Certificate', certificate.cert],
    ['Item', certificate.item],
    ['Done', certificate.done],
    ['Expires', certificate.exp || certificate.expires],
  ] : ppe ? [
    ['Crew', ppe.crew],
    ['Rank', ppe.rank],
    ['Item', ppe.item],
    ['Qty', ppe.qty],
    ['Date', ppe.date],
  ] : [];

  const wf = WF[rec?.wf];
  const isOpen = rec && DataService.isOpen(rec);
  const currentRole = rec && DataService.roleAt(rec);

  return (
    <div className="fixed inset-0 z-[1000] flex animate-[fadeIn_0.15s_ease-out] items-center justify-center bg-black/65" onClick={onClose}>
      <div className={`flex max-h-[85vh] w-[90%] flex-col rounded-[14px] border border-border bg-navy2 shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${details ? 'max-w-[680px]' : 'max-w-[960px]'}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-text-strong">
            <i className={`fa-solid ${details ? 'fa-file-lines' : 'fa-clock-rotate-left'}`} style={{ color: 'var(--brand)' }}></i>{' '}
            {recordId} — {details ? 'Record Details' : 'Audit Trail'}
          </h3>
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose} aria-label="Close modal">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {details && (
            <>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <tbody className="[&_tr]:border-b [&_tr]:border-border [&_td]:px-3 [&_td]:py-2.5 [&_th]:px-3 [&_th]:py-2.5">
                    {[
                      ['Ref', <strong>{details.id}</strong>],
                      ['Vessel', details.vessel],
                      ...detailRows,
                      ['Status', <span className="sa-record-status" data-status={details.status}>{details.status}</span>],
                    ].map(([label, value]) => (
                      <tr key={label}>
                        <th scope="row" className="w-[170px] text-left font-normal text-text2">{label}</th>
                        <td>{value || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!rec && (
                <div className="sa-record-info mt-3 flex items-start gap-2.5 rounded-[9px] border px-3.5 py-2.5 text-xs leading-normal">
                  <i className="fa-solid fa-circle-info mt-0.5" aria-hidden="true"></i>
                  <span>Historical record — it is not in a live workflow, so there is no audit trail to show. In production this opens the full record.</span>
                </div>
              )}
            </>
          )}
          {wf && (
            <div className="mb-3 text-xs text-text2">
              <i className="fa-solid fa-diagram-project"></i> {wf.name} · {rec.vessel} ·{' '}
              {rec.title}
            </div>
          )}

          {/* Stepper Display */}
          {wf && (
            <div className="flex items-stretch gap-0 overflow-x-auto py-1 pb-1.5" style={{ marginBottom: 16 }}>
              {wf.steps.map((s, idx) => {
                const isCurrent = idx === rec.idx && isOpen;
                const isPast = idx < rec.idx || !isOpen;
                const roleDisplay = RL[DataService.resolveRole(rec, s[0])] || s[0];

                return (
                  <React.Fragment key={idx}>
                    <div
                      className={isCurrent ? 'relative flex-[1_0_128px] rounded-[9px] border border-brand bg-brand-glow px-2.5 py-2.5' : 'relative flex-[1_0_128px] rounded-[9px] border border-border bg-card2 px-2.5 py-2.5'}
                      style={{ opacity: isPast && !isCurrent ? 0.6 : 1 }}
                    >
                      <div className={isCurrent ? 'mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-brand bg-brand text-[10px] font-extrabold text-white' : 'mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-navy3 text-[10px] font-extrabold'}>{isPast && !isCurrent ? '✓' : idx + 1}</div>
                      <div className="text-[10.5px] font-bold text-text-strong">{roleDisplay}</div>
                      <div className="mt-[3px] text-[10.5px] leading-[1.35] text-text2">{s[1]}</div>
                    </div>
                    {idx < wf.steps.length - 1 && (
                      <div className="flex items-center px-1 text-[10px] text-text2">
                        <i className="fa-solid fa-chevron-right"></i>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {rec?.submissions?.length > 0 && (
            <section className="mb-4">
              <h4 className="mb-2 font-bold text-text-strong">Step submissions</h4>
              {rec.submissions.map((submission, index) => (
                <details key={index} className="mb-2 rounded-lg border border-border p-3 text-xs">
                  <summary className="cursor-pointer font-semibold">
                    {submission.title} · {submission.action} · {RL[submission.role] || submission.role} · {new Date(submission.date).toLocaleString()}
                  </summary>
                  <dl className="mt-2 space-y-1">
                    {submission.fields.filter(([, value]) => value != null && String(value).trim()).map(([label, value], fieldIndex) => (
                      <div key={fieldIndex} className="flex gap-2">
                        <dt className="font-semibold">{label}</dt>
                        <dd className="whitespace-pre-wrap break-words">{String(value)}</dd>
                      </div>
                    ))}
                  </dl>
                  {submission.attachments.map((attachment) => (
                    <button key={attachment.id} type="button" className="mt-2 block text-brand-light underline" onClick={() => {
                      setAttachmentError('');
                      DataService.downloadAttachment(attachment).catch(() => setAttachmentError('Attachment could not be downloaded.'));
                    }}>
                      Download {attachment.name}
                    </button>
                  ))}
                </details>
              ))}
              {attachmentError && <p role="alert" className="text-danger">{attachmentError}</p>}
            </section>
          )}

          {/* History Event Feed */}
          {rec?.hist?.length > 0 && <div style={{ marginTop: 16 }}>
            <h4 className="mb-2 mt-3.5 text-[10.5px] uppercase tracking-[0.6px] text-text2">Event History (Newest First)</h4>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {rec.hist
                .slice()
                .reverse()
                .map((entry, idx) => {
                  const isSys = entry[0] === 'SYS';
                  return (
                    <div className="flex gap-3 border-b border-[rgba(30,58,88,0.3)] py-2.5 last:border-b-0" key={idx}>
                      <div
                        className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border border-border text-[13px]"
                        style={{
                          borderColor: 'var(--border)',
                          color: isSys ? 'var(--text2)' : 'var(--brand-light)'
                        }}
                      >
                        <i className={`fa-solid ${isSys ? 'fa-robot' : 'fa-user'}`}></i>
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-text">{entry[1]}</div>
                        <div className="mt-px text-[10.5px] text-text2">
                          {RL[entry[0]] || entry[0]} · {entry[2]}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3.5">
          <div className="mr-auto flex max-w-[400px] items-start gap-1.5 text-[10.5px] leading-snug text-text2">
            {details ? (
              <><i className="fa-solid fa-eye mt-0.5 text-brand" aria-hidden="true"></i> Read only</>
            ) : (
              <><i className="fa-solid fa-circle-info"></i> Status: {rec.status}{isOpen && currentRole ? ` · now with ${RL[currentRole] || currentRole}` : ''}</>
            )}
          </div>
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * ToastNotification - Displays toast popups after form completion or error
 */
export function ToastNotification({ toast }) {
  if (!toast) return null;

  return (
    <div id="toast" className={toast.kind === 'err' ? 'fixed bottom-[22px] right-[22px] z-[2000] flex max-w-[440px] items-center gap-[9px] rounded-[9px] border border-border border-l-4 border-l-danger bg-navy2 px-4 py-3 text-[12.5px] text-text shadow-[0_10px_30px_rgba(0,0,0,0.4)] animate-[slideIn_0.25s_ease-out]' : 'fixed bottom-[22px] right-[22px] z-[2000] flex max-w-[440px] items-center gap-[9px] rounded-[9px] border border-border border-l-4 border-l-success bg-navy2 px-4 py-3 text-[12.5px] text-text shadow-[0_10px_30px_rgba(0,0,0,0.4)] animate-[slideIn_0.25s_ease-out]'}>
      <i
        className={`fa-solid ${
          toast.kind === 'err' ? 'fa-circle-exclamation' : 'fa-circle-check'
        }`}
        style={{ color: toast.kind === 'err' ? 'var(--danger)' : 'var(--success)' }}
      ></i>
      <span>{toast.msg}</span>
    </div>
  );
}
