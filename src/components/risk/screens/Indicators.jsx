/** Key Risk Indicators grouped by the department they come from, and their trend since the last snapshot. */
import React from 'react';
import { Button, Card, Emphasis, Figures, RecordTable, Screen } from '../parts';
import { IndicatorButtons, levelColumn, useIndicatorColumns } from '../columns';
import { buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { changeSince, formatChange, formatDate, formatIndicator, formatReading } from '../rules';
import { useWorkspace } from '../workspaceContext';
import { AssignActionButton } from './RiskButtons';

const SOURCE_ORDER = [
  'Purchasing', 'Logistics', 'Invoicing', 'Vendors', 'Supplier Portal', 'Analysis', 'Warehouse', 'All', 'QHSE', 'Crewing',
];

/** Known sources in reading order; a source added later still gets its own card at the end. */
function groupBySource(indicators) {
  const sources = [...new Set([...SOURCE_ORDER, ...indicators.map((item) => item.source)])];
  return sources
    .map((source) => ({ source, items: indicators.filter((item) => item.source === source) }))
    .filter((group) => group.items.length > 0);
}

export function IndicatorsScreen() {
  const { model, focus, focusOn } = useWorkspace();
  const columns = useIndicatorColumns({ onShowRecords: (id) => focusOn('indicator', id) });
  const selected = focus.indicator ? model.findIndicator(focus.indicator) : null;
  const count = (level) => model.figure('indicatorValues', model.indicators.filter((item) => item.level === level).length);

  return (
    <Screen
      title="Key Risk Indicators"
      subtitle="Calculated live from the portals each time you open this screen. Red and amber indicators should have a treatment action."
      actions={<AssignActionButton />}
    >
      <Figures
        items={[
          { label: 'Red', value: count('red'), detail: 'Indicators', tone: 'danger' },
          { label: 'Amber', value: count('amber'), detail: 'Indicators', tone: 'warning' },
          { label: 'Green', value: count('green'), detail: 'Indicators' },
          { label: 'No data', value: model.indicators.filter((item) => item.level === 'none').length, detail: 'Department not connected' },
        ]}
      />
      {selected ? <RecordsBehind indicator={selected} onClose={() => focusOn('indicator', null)} /> : null}
      {groupBySource(model.indicators).map(({ source, items }) => (
        <Card key={source} title={source}>
          <RecordTable title={`Risk indicators — ${source}`} rows={items} columns={columns} searchable />
        </Card>
      ))}
    </Screen>
  );
}

function RecordsBehind({ indicator, onClose }) {
  const { model } = useWorkspace();
  const { reference, workflow, title, status, buttons } = useRecordColumns();
  return (
    <Card title={`${indicator.id} — ${indicator.name}: records behind it`} actions={<Button small onClick={onClose}>Close</Button>}>
      <RecordTable
        title={`Records behind ${indicator.id}`}
        rows={indicator.recordIds.map(model.findRecord).filter(Boolean)}
        columns={[reference, workflow, title, status, buttons]}
      />
    </Card>
  );
}

export const changeColumn = (snapshot) => ({
  key: 'change',
  label: 'Change',
  render: (item) => {
    const change = changeSince(item, snapshot);
    if (!change?.difference) return formatChange(change);
    return <Emphasis tone={change.worse ? 'danger' : 'success'}>{formatChange(change)}</Emphasis>;
  },
  exportValue: (item) => formatChange(changeSince(item, snapshot)),
});

export function IndicatorTrendsScreen() {
  const { model, openForm, can } = useWorkspace();
  const { lastSnapshot } = model;
  const since = lastSnapshot ? ` (${lastSnapshot.label}, ${formatDate(lastSnapshot.at)})` : '';
  return (
    <Screen
      title="Indicator Trends"
      subtitle={`Today against the last snapshot${since}.`}
      actions={
        <>
          {can('snapshot') ? <Button icon="fa-camera" onClick={() => openForm('snapshot')}>Take snapshot</Button> : null}
          {can('limit-change') ? (
            <Button primary icon="fa-sliders" onClick={() => openForm('limit-change')}>Propose limit change</Button>
          ) : null}
        </>
      }
    >
      <Card title="Indicators">
        <RecordTable
          title="Indicator trends"
          rows={model.indicators}
          searchable
          columns={[
            { key: 'name', label: 'Indicator' },
            { key: 'source', label: 'Source' },
            textColumn('before', 'Last snapshot', (item) => formatReading(lastSnapshot?.values[item.id], item.unit)),
            textColumn('now', 'Now', formatIndicator),
            changeColumn(lastSnapshot),
            levelColumn,
            textColumn('limits', 'Limits', (item) => `${item.amber ?? '—'} / ${item.red}${item.limitsChanged ? ' (changed)' : ''}`),
            buttonsColumn((item) => <IndicatorButtons item={item} withShortcuts />),
          ]}
        />
      </Card>
    </Screen>
  );
}
