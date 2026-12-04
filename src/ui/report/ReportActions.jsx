/**
 * ReportActions — the standard Print / PDF / Excel buttons.
 *
 * WHY: one place for the buttons so every report offers the same three
 * actions, in the same order, producing the same A4 layout (see reportExport.js).
 *
 * Props: title, subtitle?, columns, rows (ALL rows to export, not just the visible page).
 */
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { downloadReportExcel, downloadReportPdf, printReport } from './reportExport';

const btn =
  'inline-flex h-8 items-center gap-1.5 rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-3 !text-xs font-medium text-dx-text hover:bg-dx-surface-2 disabled:opacity-40 disabled:cursor-not-allowed';

export default function ReportActions({ title, subtitle, columns, rows = [], className = '' }) {
  const { user } = useAuth() || {};
  const opts = {
    title,
    subtitle,
    columns,
    rows,
    generatedBy: user?.staffName || user?.fullName || user?.contactPerson || '',
  };
  const empty = rows.length === 0;
  return (
    <div className={`flex items-center gap-2 print:hidden ${className}`} role="group" aria-label="Print and download">
      <button type="button" className={btn} onClick={() => printReport(opts)} disabled={empty}>
        <i className="fa-solid fa-print" aria-hidden="true" /> Print
      </button>
      <button type="button" className={btn} onClick={() => downloadReportPdf(opts)} disabled={empty}>
        <i className="fa-solid fa-file-pdf" aria-hidden="true" /> PDF
      </button>
      <button type="button" className={btn} onClick={() => downloadReportExcel(opts)} disabled={empty}>
        <i className="fa-solid fa-file-excel" aria-hidden="true" /> Excel
      </button>
    </div>
  );
}
