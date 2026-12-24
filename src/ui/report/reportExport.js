/**
 * Report export — ONE way to print and download any list or report.
 *
 * WHY: Ganesh's rule: every report must print and download the same way, on
 * A4, with a clear format, because office staff print them. Before this, each
 * screen printed the browser page as-is (sidebar, cut-off tables, random page
 * breaks) and the few PDF exports each had their own layout.
 *
 * HOW: Print and "Download PDF" produce the SAME document, built with jsPDF:
 *   - A4 paper, portrait; landscape automatically when there are more than
 *     6 columns so tables don't get squeezed.
 *   - Header on every page: DexCentral, report title, subtitle/filters.
 *   - Footer on every page: who generated it, when, "Page X of Y".
 *   - Table header row repeats on every page; a row is never split across pages.
 *   - Exports ALL rows passed in (the full filtered list), not just the page
 *     currently shown on screen.
 * "Download Excel" gives the same columns and rows as an .xlsx file.
 *
 * Columns use the same shape as <DataTable>: { key, label, render?, exportValue? }.
 * `render` may return JSX, which can't go in a PDF, so give `exportValue(row)`
 * when a column renders something other than plain text.
 */
import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import * as XLSX from 'xlsx';

const NAVY = [15, 44, 90];       // --dx-text
const MUTED = [71, 85, 105];     // --dx-text-muted
const HEAD_BG = [241, 245, 249]; // --dx-surface-2
const BORDER = [203, 213, 225];  // --dx-border-strong
const MARGIN_MM = 12;
const HEADER_H_MM = 22;
const FOOTER_H_MM = 12;

/** Plain-text value of one cell for PDF/Excel. */
export function cellText(column, row) {
  if (typeof column.exportValue === 'function') return String(column.exportValue(row) ?? '');
  if (typeof column.render === 'function') {
    const out = column.render(row);
    if (out === null || out === undefined) return '';
    if (typeof out === 'string' || typeof out === 'number') return String(out);
  }
  const raw = row?.[column.key];
  if (raw === null || raw === undefined || raw === '') return '—';
  if (raw instanceof Date) return formatDateTime(raw);
  return String(raw);
}

/** 04 Dec 2026, 14:05 — unambiguous for international crews (no 04/12 vs 12/04 confusion). */
export function formatDateTime(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
  });
}

/** Safe file name: "Crew List 2026-12-04.pdf" */
export function reportFileName(title, ext) {
  const day = new Date().toISOString().slice(0, 10);
  const safe = String(title || 'Report').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
  return `${safe} ${day}.${ext}`;
}

/**
 * The built-in PDF font has no minus sign, arrows or comparison signs, and one
 * such character garbles the whole line, so they are written in plain characters.
 */
const PDF_CHARACTERS = { '−': '-', '→': '->', '⇄': '<->', '▲': '+', '▼': '-', '≥': '>=', '≤': '<=' };
const pdfText = (text) => String(text ?? '').replace(/[−→⇄▲▼≥≤]/g, (character) => PDF_CHARACTERS[character]);

/** One table style for every report: grid, repeated header row, rows never split across pages. */
const tableOptions = (columns, rows) => ({
  head: [columns.map((c) => pdfText(c.label))],
  body: rows.map((row) => columns.map((c) => pdfText(cellText(c, row)))),
  margin: { top: MARGIN_MM + HEADER_H_MM, bottom: MARGIN_MM + FOOTER_H_MM, left: MARGIN_MM, right: MARGIN_MM },
  showHead: 'everyPage',
  rowPageBreak: 'avoid',
  theme: 'grid',
  styles: { font: 'helvetica', fontSize: 8, cellPadding: 1.6, textColor: NAVY, lineColor: BORDER, lineWidth: 0.1, overflow: 'linebreak' },
  headStyles: { fillColor: HEAD_BG, textColor: MUTED, fontStyle: 'bold', fontSize: 7.5 },
  alternateRowStyles: { fillColor: [252, 253, 254] },
});

/**
 * Builds the A4 PDF. Returns the jsPDF document.
 * @param {object} opts
 * @param {string} opts.title         e.g. 'Crew List'
 * @param {string} [opts.subtitle]    e.g. 'Status: On board · Vessel: MV Ocean Star'
 * @param {Array}  opts.columns       DataTable-style columns
 * @param {Array}  opts.rows          all rows to include
 * @param {string} [opts.generatedBy] user name shown in the footer
 * @param {'portrait'|'landscape'} [opts.orientation] default: auto
 */
export function buildReportPdf({ title, subtitle, columns, rows, generatedBy, orientation }) {
  const exportCols = columns.filter((c) => c.export !== false);
  const orient = orientation || (exportCols.length > 6 ? 'landscape' : 'portrait');
  const doc = new jsPDF({ orientation: orient, unit: 'mm', format: 'a4' });

  autoTable(doc, tableOptions(exportCols, rows));

  drawPageFrame(doc, {
    title,
    subtitle,
    generatedBy,
    count: `${rows.length} record${rows.length === 1 ? '' : 's'}`,
  });
  return doc;
}

/**
 * Header and footer of every page. "Page X of Y" needs the final page count, so
 * this runs once, after all content is in place.
 */
function drawPageFrame(doc, { title, subtitle, generatedBy, count }) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const generatedAt = formatDateTime(new Date());
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i += 1) {
    doc.setPage(i);
    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text('DexCentral', MARGIN_MM, MARGIN_MM + 3);
    doc.setFontSize(14);
    doc.setTextColor(...NAVY);
    doc.text(pdfText(title || 'Report'), MARGIN_MM, MARGIN_MM + 10);
    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...MUTED);
      doc.text(pdfText(subtitle), MARGIN_MM, MARGIN_MM + 15.5, { maxWidth: pageW - MARGIN_MM * 2 });
    }
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_MM, MARGIN_MM + HEADER_H_MM - 3, pageW - MARGIN_MM, MARGIN_MM + HEADER_H_MM - 3);

    // Footer
    const y = pageH - MARGIN_MM;
    doc.line(MARGIN_MM, y - 5, pageW - MARGIN_MM, y - 5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    const left = [`Generated ${generatedAt}${generatedBy ? ` by ${generatedBy}` : ''}`, count].filter(Boolean).join(' · ');
    doc.text(left, MARGIN_MM, y);
    doc.text(`Page ${i} of ${pages}`, pageW - MARGIN_MM, y, { align: 'right' });
  }
}

/**
 * A report made of several parts, e.g. a monthly report for management: each
 * part has a heading and a paragraph, a table, or both. Same A4 page frame as
 * buildReportPdf.
 * @param {Array} opts.sections  [{ heading, text?, columns?, rows? }]
 */
export function buildSectionedReportPdf({ title, subtitle, sections, generatedBy }) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const top = MARGIN_MM + HEADER_H_MM;
  const bottom = doc.internal.pageSize.getHeight() - MARGIN_MM - FOOTER_H_MM;
  let y = top;

  const makeRoomFor = (height) => {
    if (y + height <= bottom) return;
    doc.addPage();
    y = top;
  };

  sections.forEach(({ heading, text, columns, rows }) => {
    makeRoomFor(20); // a heading must not be left alone at the foot of a page
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...NAVY);
    doc.text(heading, MARGIN_MM, y + 4);
    y += 8;

    if (text) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.splitTextToSize(pdfText(text), pageW - MARGIN_MM * 2).forEach((line) => {
        makeRoomFor(5);
        doc.text(line, MARGIN_MM, y + 2);
        y += 4.5;
      });
      y += 3;
    }

    if (columns) {
      autoTable(doc, { ...tableOptions(columns, rows), startY: y });
      y = doc.lastAutoTable.finalY + 7;
    }
  });

  drawPageFrame(doc, { title, subtitle, generatedBy });
  return doc;
}

export function downloadReportPdf(opts) {
  buildReportPdf(opts).save(reportFileName(opts.title, 'pdf'));
}

/**
 * Opens the same A4 PDF in a new tab with the print dialog, so the paper copy
 * matches the downloaded PDF exactly. Falls back to downloading if a popup
 * blocker stops the new tab.
 */
export function printReport(opts) {
  openForPrinting(buildReportPdf(opts), opts.title);
}

export function printSectionedReport(opts) {
  openForPrinting(buildSectionedReportPdf(opts), opts.title);
}

function openForPrinting(doc, title) {
  doc.autoPrint();
  const win = window.open(doc.output('bloburl'), '_blank');
  if (!win) doc.save(reportFileName(title, 'pdf'));
}

export function downloadReportExcel({ title, subtitle, columns, rows, generatedBy }) {
  const exportCols = columns.filter((c) => c.export !== false);
  const meta = [
    [String(title || 'Report')],
    ...(subtitle ? [[String(subtitle)]] : []),
    [`Generated ${formatDateTime(new Date())}${generatedBy ? ` by ${generatedBy}` : ''}`],
    [],
  ];
  const sheet = XLSX.utils.aoa_to_sheet([
    ...meta,
    exportCols.map((c) => c.label),
    ...rows.map((row) => exportCols.map((c) => cellText(c, row))),
  ]);
  sheet['!cols'] = exportCols.map((c) => ({ wch: Math.max(10, String(c.label).length + 4) }));
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, 'Report');
  XLSX.writeFile(book, reportFileName(title, 'xlsx'));
}
