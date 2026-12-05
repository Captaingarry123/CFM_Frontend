import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable, Pagination } from '..';
import { pageList } from '../Pagination';

test('pageList keeps first, last and neighbours with ellipses', () => {
  expect(pageList(1, 5)).toEqual([1, 2, 3, 4, 5]);
  expect(pageList(10, 20)).toEqual([1, '…', 9, 10, 11, '…', 20]);
  expect(pageList(1, 20)).toEqual([1, 2, '…', 20]);
});

test('Pagination reports the visible range and moves pages', () => {
  const onPageChange = jest.fn();
  render(<Pagination page={2} pageSize={10} total={35} onPageChange={onPageChange} />);
  expect(screen.getByLabelText('Pagination')).toHaveTextContent('Showing 11–20 of 35');
  fireEvent.click(screen.getByLabelText('Next page'));
  expect(onPageChange).toHaveBeenCalledWith(3);
});

test('DataTable pages rows client-side', () => {
  const rows = Array.from({ length: 23 }, (_, i) => ({ id: i, name: `Crew ${i + 1}` }));
  render(<DataTable columns={[{ key: 'name', label: 'Name' }]} rows={rows} />);
  expect(screen.getByText('Crew 10')).toBeInTheDocument();
  expect(screen.queryByText('Crew 11')).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('3'));
  expect(screen.getByText('Crew 23')).toBeInTheDocument();
});

test('DataTable shows the empty message', () => {
  render(<DataTable columns={[{ key: 'name', label: 'Name' }]} rows={[]} emptyMessage="Nothing here" />);
  expect(screen.getByText('Nothing here')).toBeInTheDocument();
});

describe('report export', () => {
  const { buildReportPdf, cellText, reportFileName } = require('../report/reportExport');
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'rank', label: 'Rank' },
    { key: 'badge', label: 'Status', render: () => <b>x</b>, exportValue: (r) => r.status },
  ];
  const rows = Array.from({ length: 120 }, (_, i) => ({ name: `Crew ${i}`, rank: 'AB', status: 'onboard' }));

  test('builds a multi-page A4 portrait PDF with all rows', () => {
    const doc = buildReportPdf({ title: 'Crew List', columns, rows, generatedBy: 'Asha' });
    expect(doc.getNumberOfPages()).toBeGreaterThan(1);
    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();
    expect(Math.round(w)).toBe(210);
    expect(Math.round(h)).toBe(297);
  });

  test('switches to landscape for wide tables', () => {
    const wide = Array.from({ length: 8 }, (_, i) => ({ key: `c${i}`, label: `C${i}` }));
    const doc = buildReportPdf({ title: 'Wide', columns: wide, rows: [{}] });
    expect(Math.round(doc.internal.pageSize.getWidth())).toBe(297);
  });

  test('uses exportValue for JSX columns and a dash for empty cells', () => {
    expect(cellText(columns[2], rows[0])).toBe('onboard');
    expect(cellText({ key: 'missing' }, {})).toBe('—');
  });

  test('file names are safe and dated', () => {
    expect(reportFileName('Crew/List: Dec', 'pdf')).toMatch(/^Crew List Dec \d{4}-\d{2}-\d{2}\.pdf$/);
  });
});
