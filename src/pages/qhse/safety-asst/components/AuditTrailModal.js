import React from 'react';
import { WF, RL, SUP } from '../shared/constants/data';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';
import { RecordDetails } from './RecordDetails';
import { useUiStore } from '../stores/uiStore';

/**
 * AuditTrailModal - Shared Component
 * Displays the complete immutable audit trail of a record, including:
 * 1. Visual workflow stepper with completed steps checked and active step highlighted.
 * 2. Reverse-chronological history list with user/system action details and timestamps.
 */
export function AuditTrailModal({ recordId, onClose }) {
  useSafetyAssistantDataStore((state) => state.revision);
  const openForm = useUiStore((state) => state.openForm);
  if (!recordId) return null;
  const rec = DataService.getRecord(recordId);
  if (!rec) return null;

  const wf = WF[rec.wf];
  const isOpen = DataService.isOpen(rec);
  const currentRole = DataService.roleAt(rec);

  return (
    <div className="fixed inset-0 z-[1000] flex animate-[fadeIn_0.15s_ease-out] items-center justify-center bg-black/65" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={`${rec.id} Audit Trail`} className="flex max-h-[85vh] w-[90%] max-w-[960px] flex-col rounded-[14px] border border-border bg-navy2 shadow-[0_20px_50px_rgba(0,0,0,0.4)]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-text-strong">
            <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--brand)' }}></i>{' '}
            {rec.id} — {rec.historical ? 'Record Details' : 'Audit Trail'}
          </h3>
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={onClose} aria-label="Close modal">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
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
                const isPast = rec.status !== 'Draft' && (idx < rec.idx || rec.status === 'Closed');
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

          <RecordDetails record={rec} />
          {rec.historical && <p className="mt-4 text-xs text-text2">Historical register entry — no workflow history is stored for this record.</p>}

          {/* History Event Feed */}
          <div style={{ marginTop: 16 }}>
            <h4 className="mb-2 mt-3.5 text-[10.5px] uppercase tracking-[0.6px] text-text2">Event History (Newest First)</h4>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {(rec.hist || [])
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
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3.5">
          <div className="mr-auto flex max-w-[400px] items-start gap-1.5 text-[10.5px] leading-snug text-text2">
            <i className="fa-solid fa-circle-info"></i> Status: {DataService.recordStatus(rec)}
            {isOpen && currentRole ? ` · now with ${RL[currentRole] || currentRole}` : ''}
          </div>
          {isOpen && rec.status !== 'Draft' && rec.wf !== 'WF-ESC' && (
            <button type="button" className="inline-flex cursor-pointer items-center gap-[5px] rounded-[7px] border border-[rgba(230,81,0,0.4)] bg-[rgba(230,81,0,0.15)] px-3 py-1.5 text-[11px] text-[#EF6C00]" onClick={() => {
              onClose();
              openForm('m-escalate', null, { rel: rec.id, vessel: rec.vessel, subj: `${rec.id}: ${rec.title}`, to: RL[SUP.SA] });
            }}>
              <i className="fa-solid fa-arrow-up" aria-hidden="true" /> Escalate
            </button>
          )}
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
