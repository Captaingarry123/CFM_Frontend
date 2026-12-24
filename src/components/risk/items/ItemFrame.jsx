/**
 * The window every item opens in: details, notes and the buttons that fit the
 * position of the reader.
 *
 * WHY: whatever a person looks at (an indicator, a vendor, a stock line), the
 * next step is the same. The Risk & Compliance Manager assigns an action; the
 * Risk Analyst and the Compliance Officer recommend one to the manager; everyone
 * can leave a note. Putting that here means no item can miss it.
 */
import React from 'react';
import { Badge, Button, Card, Dialog, FieldList, Note, Stack, Timeline } from '../parts';
import { RISK_MANAGER, roleLabel } from '../roles';
import { formatTime } from '../rules';
import { useWorkspace } from '../workspaceContext';

/**
 * Props:
 *   noteKey      where notes on this item are kept
 *   about        the item in words, used on notes and recommendations
 *   riskId, suggestion   starting values for the action or recommendation
 *   indicatorId  the indicator that triggered it, when there is one
 *   buttons      extra buttons, shown first
 *   canAct       false for items that only take notes (log entries, reports, people)
 */
export default function ItemFrame({
  title, icon, badge, fields = [], children, onClose,
  noteKey, about, riskId, suggestion, indicatorId, buttons, canAct = true,
}) {
  const { model, openForm, can } = useWorkspace();
  const notes = model.notesOn(noteKey);
  const isManager = model.me.role === RISK_MANAGER;

  return (
    <Dialog
      title={title}
      icon={icon}
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Close</Button>
          {buttons}
          {canAct && isManager && can('treatment-action') ? (
            <Button
              primary
              icon="fa-shield-halved"
              onClick={() => openForm('treatment-action', { preset: { riskId, action: suggestion, indicatorId } })}
            >
              Assign treatment action
            </Button>
          ) : null}
          {canAct && !isManager && can('recommendation') ? (
            <Button
              primary
              icon="fa-lightbulb"
              onClick={() => openForm('recommendation', { preset: { about, riskId, recommendation: suggestion } })}
            >
              Recommend to Risk Manager
            </Button>
          ) : null}
          {can('note') ? (
            <Button icon="fa-note-sticky" onClick={() => openForm('note', { item: { id: noteKey, about } })}>
              Add note
            </Button>
          ) : null}
        </>
      }
    >
      <Stack>
        {badge ? <Badge tone={badge.tone}>{badge.label}</Badge> : null}
        <FieldList fields={fields} />
        {children}
        {model.has('notes') ? (
          <Card title={`Notes (${notes.length})`}>
            {notes.length ? (
              <Timeline
                entries={notes.map((note) => ({
                  who: `${note.by} · ${roleLabel(note.role)}`,
                  when: formatTime(note.at),
                  text: note.text,
                  files: note.files,
                }))}
              />
            ) : (
              <Note>No notes yet.</Note>
            )}
          </Card>
        ) : null}
      </Stack>
    </Dialog>
  );
}
