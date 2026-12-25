/**
 * Table columns that show a workflow record the same way on every screen:
 * reference, step, status, time left and the buttons for the row.
 *
 * WHY a hook: status and buttons depend on who is signed in and open windows of
 * the workspace. Screens pick the columns they need and add their own.
 *
 * Every column that draws a badge or a button also gives `exportValue`, so that
 * search, print, PDF and Excel see the same words as the reader.
 */
import React from 'react';
import { Badge, Button, ButtonRow, LinkButton } from './parts';
import { roleLabel } from './roles';
import { formatTime, lastAction, statusOf, stepLabel, timeLeft, workflowOf } from './rules';
import { useWorkspace } from './workspaceContext';

export const badgeColumn = (key, label, describe) => ({
  key,
  label,
  render: (row) => {
    const { label: text, tone } = describe(row);
    return tone ? <Badge tone={tone}>{text}</Badge> : <Badge>{text}</Badge>;
  },
  exportValue: (row) => describe(row).label,
});

/** Column whose cell is plain text worked out from the row. */
export const textColumn = (key, label, read, extra = {}) => ({ key, label, render: (row) => read(row) ?? '—', ...extra });

export const buttonsColumn = (render) => ({
  key: 'actions',
  label: 'Actions',
  export: false,
  render: (row) => <ButtonRow>{render(row)}</ButtonRow>,
});

export function useRecordColumns() {
  const { model, openRecord } = useWorkspace();

  return {
    reference: {
      key: 'id',
      label: 'Ref',
      render: (record) => <LinkButton onClick={() => openRecord(record.id)}>{record.id}</LinkButton>,
      exportValue: (record) => record.id,
    },
    workflow: badgeColumn('workflow', 'Type', (record) => ({ label: workflowOf(record).short, tone: 'brand' })),
    title: textColumn('title', 'Title', (record) => record.title),
    step: textColumn('step', 'Step', stepLabel),
    status: badgeColumn('status', 'Status', (record) => statusOf(record, model.me)),
    timeLeft: badgeColumn('timeLeft', 'SLA', (record) => timeLeft(record)),
    lastAction: textColumn('lastAction', 'Last action', (record) => {
      const entry = lastAction(record);
      // Lists from the server come without history; the time of the last change is still known.
      return entry ? `${roleLabel(entry.role)} · ${formatTime(entry.at)}` : formatTime(record.updatedAt);
    }),
    buttons: buttonsColumn((record) => <RecordButtons record={record} />),
  };
}

/** `actLabel` names the step on the button, for departments where people do not read the Step column first. */
export function RecordButtons({ record, actLabel = 'Act' }) {
  const { department, model, openForm, openRecord } = useWorkspace();
  const form = department.stepFormOf(record);
  return (
    <>
      {form && model.isMine(record) ? (
        <Button small primary icon="fa-bolt" onClick={() => openForm(form, { record })}>
          {actLabel}
        </Button>
      ) : null}
      <Button small icon="fa-eye" onClick={() => openRecord(record.id)} aria-label={`View ${record.id}`}>
        View
      </Button>
    </>
  );
}
