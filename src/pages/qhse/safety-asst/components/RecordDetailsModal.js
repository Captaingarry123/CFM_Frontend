import React, { useEffect } from 'react';

/**
 * RecordDetailsModal — read-only "Record Details" popup (V3 ref `viewRow`).
 * Used for historical rows that are not in a live workflow (e.g. Certificate Tracker),
 * so there is no audit trail to show.
 */
export function RecordDetailsModal({ id, rows = [], onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[1000] flex animate-[fadeIn_0.15s_ease-out] items-center justify-center bg-black/65" onClick={onClose}>
      <div className="flex max-h-[85vh] w-[90%] max-w-[560px] flex-col rounded-[14px] border border-border bg-navy2 shadow-[0_20px_50px_rgba(0,0,0,0.4)]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-text-strong">
            <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i> {id} — Record Details
          </h3>
          <button
            type="button"
            className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light"
            onClick={onClose}
            aria-label="Close"
          >
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <div className="rounded-lg border border-border bg-card px-3">
            {rows.map(([label, value]) => (
              <div key={label} className="flex gap-3 border-b border-border py-2.5 text-xs last:border-b-0">
                <div className="w-[150px] shrink-0 text-text2">{label}</div>
                <div className="min-w-0 text-text">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.1)] px-3 py-2.5 text-[11.5px] leading-[1.45] text-text">
            <i className="fa-solid fa-circle-info mt-0.5 text-[#1a8fe3]"></i>
            <div>Historical record — it is not in a live workflow, so there is no audit trail to show. In production this opens the full record.</div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3.5">
          <div className="flex items-center gap-1.5 text-[11px] text-text2">
            <i className="fa-solid fa-eye"></i> Read only
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
