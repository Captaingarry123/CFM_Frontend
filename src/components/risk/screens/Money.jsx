/** Losses vs Savings, and the register of loss events that feeds it. */
import React from 'react';
import { Bars, Button, Card, Emphasis, Figures, RecordTable, Screen, TwoColumns } from '../parts';
import { badgeColumn, buttonsColumn, textColumn } from '../recordColumns';
import { formatDate, formatMoney } from '../rules';
import { useWorkspace } from '../workspaceContext';

const withoutPrefix = (label) => label.replace(/^(Cost of failure|At risk|Saved) — /, '');

export function LossesSavingsScreen() {
  const { model, openItem } = useWorkspace();
  const { lines, costs, savings, lost, saved, net } = model.money;
  const bars = (list) => list.map((line) => ({ label: withoutPrefix(line.label), value: Math.abs(line.amount) }));
  return (
    <Screen
      title="Where the company loses and saves"
      subtitle="Cost of failure against savings achieved, from the Purchasing, Logistics and Warehouse records."
    >
      <Figures
        items={[
          { label: 'Cost of failure / at risk', value: formatMoney(lost), tone: lost ? 'danger' : undefined },
          { label: 'Saved', value: formatMoney(saved), tone: 'brand' },
          {
            label: 'Net',
            value: formatMoney(net),
            detail: net >= 0 ? 'Savings exceed losses' : 'Losses exceed savings',
            tone: net >= 0 ? undefined : 'danger',
          },
        ]}
      />
      <TwoColumns>
        <Card title="Cost of failure"><Bars items={bars(costs)} format={formatMoney} /></Card>
        <Card title="Savings"><Bars items={bars(savings)} format={formatMoney} /></Card>
      </TwoColumns>
      <Card title="Breakdown — open any line to see the records behind it">
        <RecordTable
          title="Losses vs savings"
          rows={lines}
          searchable
          columns={[
            { key: 'label', label: 'Item' },
            {
              key: 'amount',
              label: 'USD',
              align: 'right',
              render: (line) => <Emphasis tone={line.amount < 0 ? 'danger' : 'success'}>{formatMoney(line.amount)}</Emphasis>,
              exportValue: (line) => formatMoney(line.amount),
            },
            badgeColumn('kind', 'Type', (line) =>
              line.kind === 'saved' ? { label: 'Saved', tone: 'success' } : { label: 'Cost / at risk', tone: 'danger' }
            ),
            buttonsColumn((line) => (
              <Button small icon="fa-eye" onClick={() => openItem('money', { id: line.id })}>View</Button>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export const totalOf = (events, field) => events.reduce((total, event) => total + (event[field] || 0), 0);

export function LossEventsScreen() {
  const { model, openForm, openItem } = useWorkspace();
  const events = model.lossEvents;
  return (
    <Screen
      title="Loss Events"
      subtitle="What actually went wrong and what it cost — feeds the losses-vs-savings picture."
      actions={<Button primary icon="fa-sack-xmark" onClick={() => openForm('loss-event')}>Record loss event</Button>}
    >
      <Figures
        items={[
          { label: 'Events', value: events.length },
          { label: 'Loss', value: formatMoney(totalOf(events, 'amount')) },
          { label: 'Recovered', value: formatMoney(totalOf(events, 'recovered')) },
          { label: 'Fraud attempts stopped', value: events.filter((event) => /attempt/.test(event.type)).length },
        ]}
      />
      <Card title="Register">
        <RecordTable
          title="Loss events"
          rows={events}
          searchable
          columns={[
            textColumn('date', 'Date', (event) => formatDate(event.date)),
            { key: 'type', label: 'Type' },
            textColumn('vessel', 'Vessel', (event) => event.vessel || '—'),
            { key: 'riskId', label: 'Risk' },
            textColumn('amount', 'Loss', (event) => formatMoney(event.amount), { align: 'right' }),
            textColumn('recovered', 'Recovered', (event) => formatMoney(event.recovered), { align: 'right' }),
            { key: 'description', label: 'What happened' },
            { key: 'recordedBy', label: 'By' },
            buttonsColumn((event) => (
              <>
                <Button small icon="fa-eye" onClick={() => openItem('loss-event', { id: event.id })}>View</Button>
                <Button small icon="fa-pen" onClick={() => openForm('loss-update', { item: event })}>Update</Button>
              </>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}
