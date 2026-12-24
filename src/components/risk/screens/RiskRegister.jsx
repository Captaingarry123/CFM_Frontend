/** Risk Register: all company risks, highest live score first, with one opened above the list. */
import React from 'react';
import { Button, ButtonRow, Card, FieldList, Note, RecordTable, Screen, Stack } from '../parts';
import { indicatorSummaryColumn, scoreColumn, useIndicatorColumns, dueColumn } from '../columns';
import { buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { RiskDecisionButtons, riskFields } from '../items/riskItems';
import { formatDate, isOpen, scoreOf } from '../rules';
import { useWorkspace } from '../workspaceContext';
import { AssignActionButton, RiskButtons } from './RiskButtons';

export default function RiskRegisterScreen() {
  const { model, focus, focusOn } = useWorkspace();
  const openRisk = focus.risk ? model.findRisk(focus.risk) : null;
  const open = (id) => {
    focusOn('risk', id);
    document.getElementById('content')?.scrollTo?.(0, 0); // the opened risk is above the list
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'title', label: 'Risk' },
    { key: 'category', label: 'Category' },
    textColumn('owner', 'Owner', (risk) => model.ownerOfRisk(risk.ownerKey).name),
    textColumn('inherent', 'Inherent', (risk) => scoreOf(risk.inherent), { align: 'right' }),
    scoreColumn('Live score'),
    indicatorSummaryColumn,
    { key: 'openActions', label: 'Actions open', align: 'right' },
    textColumn('accepted', 'Accepted', (risk) => (risk.acceptance ? `Until ${formatDate(risk.acceptance.validUntil)}` : '—')),
    buttonsColumn((risk) => <Button small onClick={() => open(risk.id)} aria-label={`Open ${risk.id}`}>Open</Button>),
  ];

  return (
    <Screen
      title="Risk Register"
      subtitle="Company risks with owners, controls and live scoring. Click a risk for indicators and actions."
      actions={<RiskButtons />}
    >
      {openRisk ? <OpenRisk risk={openRisk} onClose={() => focusOn('risk', null)} /> : null}
      <Card title="Risks">
        <RecordTable title="Risk register" rows={model.risks} columns={columns} searchable />
      </Card>
    </Screen>
  );
}

function OpenRisk({ risk, onClose }) {
  const { model } = useWorkspace();
  const indicatorColumns = useIndicatorColumns();
  const { reference, step, status, buttons } = useRecordColumns();
  return (
    <Card title={`${risk.id} — ${risk.title}`}>
      <Stack>
        <FieldList fields={riskFields(risk, model)} />
        {risk.indicators.length ? (
          <RecordTable title={`Indicators of ${risk.id}`} rows={risk.indicators} columns={indicatorColumns} />
        ) : (
          <Note>No indicators linked.</Note>
        )}
        <Card title={`Treatment actions (${risk.actions.length})`}>
          <RecordTable
            title={`Treatment actions ${risk.id}`}
            rows={risk.actions}
            emptyMessage="No actions yet"
            columns={[
              reference,
              textColumn('action', 'Action', (record) => record.data.action),
              textColumn('owner', 'Owner', (record) => model.ownerOfRisk(record.data.ownerKey).name),
              dueColumn('due', 'Due', (record) => record.data.dueDate, (record) => !isOpen(record)),
              step,
              status,
              buttons,
            ]}
          />
        </Card>
        <ButtonRow>
          <AssignActionButton preset={{ riskId: risk.id }} />
          <RiskDecisionButtons riskId={risk.id} />
          <Button icon="fa-xmark" onClick={onClose}>Close</Button>
        </ButtonRow>
      </Stack>
    </Card>
  );
}
