/**
 * Columns for risks and indicators, shared by the dashboards, the register, the
 * heat map and the trend screen.
 */
import React from 'react';
import { Badge, Button, Emphasis, Note } from './parts';
import { badgeColumn, buttonsColumn, textColumn } from './recordColumns';
import { RISK_ANALYST, RISK_MANAGER } from './roles';
import { formatDate, formatIndicator, formatLimits, isPast, LEVEL_LABEL, LEVEL_TONE, riskLevel } from './rules';
import { useWorkspace } from './workspaceContext';

export const scoreColumn = (label) =>
  badgeColumn('score', label, ({ score }) => {
    const level = riskLevel(score);
    return { label: `${score} ${level.label}`, tone: level.tone };
  });

export const levelColumn = badgeColumn('level', 'Status', ({ level }) => ({
  label: LEVEL_LABEL[level],
  tone: LEVEL_TONE[level],
}));

/** Date that turns red once it has passed, unless the work is finished. */
export const dueColumn = (key, label, read, isDone = () => false) => ({
  key,
  label,
  render: (row) => {
    const day = read(row);
    return isPast(day) && !isDone(row) ? <Emphasis tone="danger">{formatDate(day)}</Emphasis> : formatDate(day);
  },
  exportValue: (row) => formatDate(read(row)),
});

/** How a risk's indicators stand, e.g. "1 red, 2 amber". */
export const indicatorSummary = (risk) => {
  if (risk.hasNoData) return 'No data';
  const parts = [];
  if (risk.redCount) parts.push(`${risk.redCount} red`);
  if (risk.amberCount) parts.push(`${risk.amberCount} amber`);
  return parts.join(', ') || 'OK';
};

export const indicatorSummaryColumn = {
  key: 'indicators',
  label: 'Indicators',
  render: (risk) => {
    if (risk.redCount) return <Badge tone="danger">{indicatorSummary(risk)}</Badge>;
    if (risk.amberCount) return <Badge tone="warning">{indicatorSummary(risk)}</Badge>;
    return <Badge tone={risk.hasNoData ? undefined : 'success'}>{indicatorSummary(risk)}</Badge>;
  },
  exportValue: indicatorSummary,
};

const nameColumn = {
  key: 'name',
  label: 'Indicator',
  render: (item) => (
    <>
      <strong>{item.name}</strong>
      {item.note ? <Note>{item.note}</Note> : null}
    </>
  ),
  exportValue: (item) => item.name,
};

/** `onShowRecords` lists the records behind the number on the indicator screen. */
export function useIndicatorColumns({ onShowRecords } = {}) {
  return [
    nameColumn,
    { key: 'source', label: 'Source' },
    textColumn('value', 'Value', formatIndicator),
    textColumn('limits', 'Amber / Red at', formatLimits),
    levelColumn,
    { key: 'riskId', label: 'Risk' },
    buttonsColumn((item) => (
      <>
        <IndicatorButtons item={item} />
        {onShowRecords && item.recordIds.length ? (
          <Button small onClick={() => onShowRecords(item.id)}>{item.recordIds.length} record(s)</Button>
        ) : null}
      </>
    )),
  ];
}

export function IndicatorButtons({ item, withShortcuts = false }) {
  const { model, openForm, openItem } = useWorkspace();
  const { role } = model.me;
  return (
    <>
      <Button small icon="fa-eye" onClick={() => openItem('indicator', { id: item.id })}>View</Button>
      {withShortcuts && role === RISK_ANALYST && model.canProposeLimit(item) ? (
        <Button small icon="fa-sliders" onClick={() => openForm('limit-change', { preset: { indicatorId: item.id } })}>Limit</Button>
      ) : null}
      {withShortcuts && role === RISK_MANAGER && item.level !== 'green' ? (
        <Button
          small
          primary
          icon="fa-shield-halved"
          onClick={() => openForm('treatment-action', { preset: { riskId: item.riskId, indicatorId: item.id } })}
        >
          Action
        </Button>
      ) : null}
    </>
  );
}
