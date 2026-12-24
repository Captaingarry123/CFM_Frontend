import { buildSectionedReportPdf } from '../report/reportExport';

test('a report with text and tables becomes one PDF, also with characters the PDF font lacks', () => {
  const rows = Array.from({ length: 80 }, (_, index) => ({ name: `Risk ${index}`, change: '▲ −2 → 5' }));
  const doc = buildSectionedReportPdf({
    title: 'Monthly Risk Report',
    subtitle: 'December',
    generatedBy: 'Asha Rao',
    sections: [
      { heading: 'Key messages', text: 'One red indicator ≥ limit' },
      { heading: 'Risks', columns: [{ key: 'name', label: 'Risk' }, { key: 'change', label: 'Change' }], rows },
    ],
  });
  expect(doc.getNumberOfPages()).toBeGreaterThan(1);
  expect(doc.output()).not.toMatch(/[▲−→≥]/);
});
