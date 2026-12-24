/**
 * Everything known about one workflow record: where it is, its details, its
 * documents and its full history, with the button for the step if it is mine.
 */
import React from 'react';
import { Badge, Button, Card, Dialog, FieldList, FileNames, Note, Notice, RecordTable, Stack, Timeline } from './parts';
import { badgeColumn, textColumn } from './recordColumns';
import { recordFields } from './recordFields';
import { roleLabel } from './roles';
import { stepFormOf } from './forms';
import { formatDate, formatMoney, formatTime, isOpen, statusOf, stepLabel, timeLeft, workflowOf } from './rules';
import { useWorkspace } from './workspaceContext';

const ITEM_COLUMNS = [
  { key: 'code', label: 'Code' },
  { key: 'description', label: 'Description' },
  { key: 'makerPart', label: 'Maker / part no' },
  { key: 'quantity', label: 'Qty', align: 'right' },
  { key: 'unit', label: 'Unit' },
  { key: 'onBoard', label: 'ROB', align: 'right' },
];

/** Cheapest first, with the chosen vendor marked, because that is the question an auditor asks. */
function quoteColumns(selectedVendor, lowestReference) {
  const mark = (quote) => {
    if (quote.vendor === selectedVendor) return { label: 'Selected', tone: 'success' };
    return quote.reference === lowestReference ? { label: 'Lowest', tone: 'brand' } : { label: '—' };
  };
  return [
    { key: 'vendor', label: 'Vendor' },
    badgeColumn('mark', 'Choice', mark),
    { key: 'reference', label: 'Quote ref' },
    { key: 'currency', label: 'Currency' },
    { key: 'amount', label: 'Amount', align: 'right' },
    textColumn('totalUsd', 'Total USD', (quote) => formatMoney(quote.totalUsd), { align: 'right' }),
    { key: 'leadDays', label: 'Lead (d)', align: 'right' },
    textColumn('validUntil', 'Valid until', (quote) => formatDate(quote.validUntil)),
    { key: 'terms', label: 'Terms' },
    { key: 'genuine', label: 'Genuine' },
  ];
}

const DOCUMENT_COLUMNS = [
  { key: 'files', label: 'Files', render: (d) => <FileNames names={d.files} />, exportValue: (d) => d.files.join(', ') },
  { key: 'step', label: 'Step' },
  textColumn('by', 'By', (d) => `${d.by} · ${roleLabel(d.role)}`),
  textColumn('at', 'When', (d) => formatTime(d.at)),
];

export default function RecordDialog({ record, onClose }) {
  const { model, openForm } = useWorkspace();
  const workflow = workflowOf(record);
  const status = statusOf(record, model.me);
  const time = timeLeft(record);
  const open = isOpen(record);
  const form = model.isMine(record) && !record.blockedReason ? stepFormOf(record) : null;
  const quotes = [...(record.quotes || [])].sort((a, b) => a.totalUsd - b.totalUsd);

  return (
    <Dialog
      title={`${record.id} · ${record.title}`}
      icon={workflow.icon}
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Close</Button>
          {form ? (
            <Button primary icon="fa-bolt" onClick={() => openForm(form, { record })}>
              {stepLabel(record)}
            </Button>
          ) : null}
        </>
      }
    >
      <Stack>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={status.tone}>{status.label}</Badge>
          {open ? <Badge tone={time.tone}>{time.label}</Badge> : null}
          {open ? <Note>{`Step ${record.step + 1}: ${stepLabel(record)} — ${record.owner?.name || '—'}`}</Note> : null}
        </div>
        {record.status === 'Returned' && record.returnReason ? <Notice tone="warning">{record.returnReason}</Notice> : null}
        {record.blockedReason ? <Notice tone="warning">{record.blockedReason}</Notice> : null}
        <Card title={`Workflow — ${workflow.name}`}>
          <WorkflowTrail record={record} workflow={workflow} />
        </Card>
        <FieldList fields={recordFields(record, model)} />
        {record.items?.length ? (
          <Card title="Items">
            <RecordTable title={`Items ${record.id}`} columns={ITEM_COLUMNS} rows={record.items} rowKey={(item) => item.code} />
          </Card>
        ) : null}
        {quotes.length ? (
          <Card title="Quotes">
            <RecordTable
              title={`Quotes ${record.id}`}
              columns={quoteColumns(record.data.vendorName, quotes[0].reference)}
              rows={quotes}
              rowKey={(quote) => quote.reference}
            />
          </Card>
        ) : null}
        {record.documents?.length ? (
          <Card title={model.has('files') ? 'Uploaded documents' : 'Documents (by name)'}>
            <RecordTable title={`Documents ${record.id}`} columns={DOCUMENT_COLUMNS} rows={record.documents} />
          </Card>
        ) : null}
        <Card title="History">
          <Timeline
            entries={record.history.map((entry) => ({
              who: `${roleLabel(entry.role)} · ${entry.name}`,
              when: formatTime(entry.at),
              text: entry.text,
            }))}
          />
        </Card>
      </Stack>
    </Dialog>
  );
}

function WorkflowTrail({ record, workflow }) {
  const isBehind = (index) => index < record.step || record.status === 'Closed';
  // The server lists the steps that were taken; the sample writes a history line for a skipped one.
  const wasSkipped = (step, index) =>
    record.stepsTaken
      ? isBehind(index) && !record.stepsTaken.includes(index)
      : record.history.some((entry) => entry.role === 'SYS' && entry.text.startsWith(`Skipped: ${step.action}`));
  const stateOf = (step, index) => {
    if (wasSkipped(step, index)) return { label: 'Skipped' };
    if (isBehind(index)) return { label: 'Done', tone: 'success' };
    if (index === record.step && isOpen(record)) return { label: 'Now', tone: 'brand' };
    return { label: 'Next' };
  };
  return (
    <ol className="!space-y-1 !text-[13px]">
      {workflow.steps.map((step, index) => {
        const state = stateOf(step, index);
        return (
          <li key={step.action} className="flex flex-wrap items-center gap-2" aria-current={state.label === 'Now' ? 'step' : undefined}>
            <span className="w-5 text-right text-dx-muted">{index + 1}.</span>
            <Badge tone={state.tone}>{state.label}</Badge>
            <strong>{roleLabel(step.role)}</strong>
            <span>{step.action}</span>
          </li>
        );
      })}
    </ol>
  );
}
