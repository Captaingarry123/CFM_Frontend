/**
 * The monthly risk report for the Managing Director, as an A4 PDF.
 *
 * WHY it is built from the current data and not from the draft: the analyst
 * writes the messages, but the figures must be the ones that are true on the day
 * the report is published.
 */
import { printSectionedReport } from '../../ui';
import { formatIndicator, formatMoney, formatMonth, riskLevel } from './rules';

const TOP_RISKS = 8;
const text = (key, label, exportValue) => ({ key, label, exportValue });

export function riskReportSections(model, { keyMessages }) {
  /** A section says so when its data is not connected: an empty table would read as "nothing red, nothing lost". */
  const whenKnown = (name, section) =>
    model.has(name) ? section : { heading: section.heading, text: 'Not connected yet, so not part of this report.' };
  const isLive = (source) => source.status.startsWith('Live');
  const names = (sources) => sources.map((source) => source.name).join(', ') || 'none';

  return [
    { heading: 'Key messages', text: keyMessages },
    {
      heading: 'Top risks',
      columns: [
        text('risk', 'Risk', (risk) => `${risk.id} ${risk.title}`),
        text('owner', 'Owner', (risk) => model.ownerOfRisk(risk.ownerKey).name),
        text('score', 'Live score', (risk) => `${risk.score} ${riskLevel(risk.score).label}`),
        text('redCount', 'Red indicators', (risk) => model.figure('indicatorValues', risk.redCount)),
        text('openActions', 'Open actions', (risk) => risk.openActions),
      ],
      rows: model.risks.slice(0, TOP_RISKS),
    },
    whenKnown('indicatorValues', {
      heading: 'Indicators in red',
      columns: [
        text('name', 'Indicator', (item) => item.name),
        text('source', 'Source', (item) => item.source),
        text('value', 'Value', formatIndicator),
        text('riskId', 'Risk', (item) => item.riskId),
      ],
      rows: model.indicators.filter((item) => item.level === 'red'),
    }),
    whenKnown('money', {
      heading: 'Money: cost of failure vs savings',
      columns: [
        text('label', 'Item', (line) => line.label),
        text('amount', 'USD', (line) => formatMoney(line.amount)),
      ],
      rows: model.money.lines,
    }),
    whenKnown('dataSources', {
      heading: 'Data coverage',
      text: `Live: ${names(model.dataSources.filter(isLive))}. Not connected: ${names(model.dataSources.filter((s) => !isLive(s)))}.`,
    }),
  ];
}

export function printRiskReport(model, { period, keyMessages }) {
  printSectionedReport({
    title: 'Risk & Compliance report',
    subtitle: `${formatMonth(period)} · CONFIDENTIAL`,
    generatedBy: model.me.name,
    sections: riskReportSections(model, { keyMessages }),
  });
}
