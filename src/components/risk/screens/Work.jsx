/** Daily work: inbox, recommendations, tasks, escalations and the Create screen. */
import React from 'react';
import { Button, Card, Figures, Note, RecordTable, Screen } from '../parts';
import { textColumn, useRecordColumns } from '../recordColumns';
import { assigneeOptions } from '../forms';
import { isOtherDepartment, RISK_MANAGER } from '../roles';
import { beforeDash, formatDate, isOpen, isOverdue, isSamePerson } from '../rules';
import { useWorkspace } from '../workspaceContext';

/** Laid out like the shared Live Inbox (features/inbox), with the figures and lists of this workspace. */
export function InboxScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, workflow, title, step, lastAction, timeLeft, status, buttons } = useRecordColumns();
  const about = [
    reference,
    { ...title, label: 'Record', render: subjectOf },
    { ...workflow, label: 'Workflow' },
    textColumn('priority', 'Priority', (record) => record.data.priority || 'Normal'),
  ];
  const columns = [...about, { ...step, label: 'Step' }, lastAction, { ...timeLeft, label: 'Due' }, status, buttons];
  const others = model.records.filter((record) => isOpen(record) && !model.isMine(record));
  const submitted = others.filter((record) => isSamePerson(record.raisedBy, model.me));
  const elsewhere = others.filter((record) => isOtherDepartment(record.owner?.role));
  const completed = model.records.filter((record) => !isOpen(record) && isSamePerson(record.raisedBy, model.me));
  const overdue = model.waitingOnMe.filter((record) => isOverdue(record));

  return (
    <Screen
      title="Live Inbox"
      subtitle="Everything waiting on you, earliest due first. Updates live from the other portals."
      actions={<Button icon="fa-arrow-up" onClick={() => openForm('escalation')}>Escalate</Button>}
    >
      <Figures
        columns={4}
        items={[
          { label: 'Waiting on me', value: model.waitingOnMe.length, tone: 'brand' },
          { label: 'Overdue', value: overdue.length, detail: 'Of those waiting on me' },
          { label: 'In progress', value: submitted.length, detail: 'Submitted by me' },
          { label: 'Completed', value: completed.length, detail: 'Submitted by me' },
        ]}
      />
      <Card title="Waiting on me" icon="fa-inbox">
        <RecordTable title="Live inbox" rows={model.waitingOnMe} columns={columns} searchable emptyMessage="Nothing is waiting on you" />
      </Card>
      <Card title={`Submitted by me, in progress (${submitted.length})`} icon="fa-paper-plane">
        <RecordTable title="In progress" rows={submitted} columns={columns} searchable emptyMessage="Nothing submitted by you is in progress" />
      </Card>
      <Card title={`With other departments: vessel (PMS), Technical, Finance, or held by another record (${elsewhere.length})`}>
        <RecordTable title="With other departments" rows={elsewhere} columns={columns} />
      </Card>
      <Card title={`Completed, submitted by me (${completed.length})`} icon="fa-box-archive">
        <RecordTable title="Completed" rows={completed} columns={[...about, lastAction, status, buttons]} searchable emptyMessage="None yet" />
      </Card>
    </Screen>
  );
}

const subjectOf = ({ vessel, title }) => (vessel && !title.includes(vessel) ? `${vessel} — ${title}` : title);

/* ---------- recommendations ---------- */

export function RecommendationsScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, status, buttons } = useRecordColumns();
  const list = model.ofWorkflow('WF-RREC');
  const isManager = model.me.role === RISK_MANAGER;
  const decided = (word) => list.filter((record) => record.data.decision?.startsWith(word)).length;

  return (
    <Screen
      title="Recommendations"
      subtitle={
        isManager
          ? 'From the Risk Analyst and Compliance Officer. Agree (and assign the treatment action), handle directly, or keep monitoring.'
          : 'Your recommendations to the Risk & Compliance Manager and their decisions.'
      }
      actions={
        isManager ? null : (
          <Button primary icon="fa-lightbulb" onClick={() => openForm('recommendation')}>New recommendation</Button>
        )
      }
    >
      <Figures
        items={[
          { label: 'Waiting on me', value: list.filter(model.isMine).length, tone: 'brand' },
          { label: 'Open', value: list.filter(isOpen).length },
          { label: 'Agreed', value: decided('Agree') },
          { label: 'Not needed', value: decided('Not needed') },
        ]}
      />
      <Card title="Recommendations">
        <RecordTable
          title="Recommendations"
          rows={list}
          searchable
          emptyMessage="None yet"
          columns={[
            reference,
            textColumn('from', 'From', (record) => record.raisedBy?.name),
            textColumn('about', 'Item', (record) => record.data.about),
            textColumn('riskId', 'Risk', (record) => record.data.riskId),
            textColumn('urgency', 'Urgency', (record) => beforeDash(record.data.urgency)),
            textColumn('decision', 'Decision', (record) => record.data.decision),
            status,
            buttons,
          ]}
        />
      </Card>
    </Screen>
  );
}

/* ---------- tasks and escalations ---------- */

export function TasksScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, title, step, status, buttons } = useRecordColumns();
  const tasks = model.ofWorkflow('WF-TSK');
  const canAssign = assigneeOptions({ model }).length > 0;
  const columns = [
    reference,
    { ...title, label: 'Task' },
    textColumn('from', 'From', (record) => record.raisedBy?.name),
    textColumn('to', 'To', (record) => record.assignedTo?.name),
    textColumn('due', 'Due', (record) => formatDate(record.data.dueDate)),
    textColumn('priority', 'Priority', (record) => record.data.priority || 'Normal'),
    step,
    status,
    buttons,
  ];
  return (
    <Screen
      title="Tasks"
      subtitle="Assign → acknowledge → close out → verify."
      actions={canAssign ? <Button primary icon="fa-user-plus" onClick={() => openForm('task')}>Assign task</Button> : null}
    >
      <Card title="Assigned to me">
        <RecordTable title="Tasks assigned to me" rows={tasks.filter((record) => isSamePerson(record.assignedTo, model.me))} columns={columns} />
      </Card>
      <Card title="Assigned by me">
        <RecordTable title="Tasks assigned by me" rows={tasks.filter((record) => isSamePerson(record.raisedBy, model.me))} columns={columns} />
      </Card>
    </Screen>
  );
}

/** `path` says who an escalation goes to in this department. */
export function EscalationsScreen({ path = 'Buyer → Procurement Manager → Head of Procurement → CEO' }) {
  const { model, openForm } = useWorkspace();
  const { reference, title, step, status, buttons } = useRecordColumns();
  const list = model.ofWorkflow('WF-ESC');
  const toMe = list.filter((record) => isSamePerson(record.assignedTo, model.me));
  const byMe = list.filter((record) => isSamePerson(record.raisedBy, model.me));
  const columns = [
    reference,
    { ...title, label: 'Subject' },
    textColumn('why', 'Why', (record) => record.data.why),
    textColumn('from', 'From', (record) => record.raisedBy?.name),
    textColumn('to', 'To', (record) => record.assignedTo?.name),
    textColumn('priority', 'Priority', (record) => record.data.priority),
    step,
    status,
    buttons,
  ];
  return (
    <Screen
      title="Escalations"
      subtitle={`${path}. Every escalation needs a reason.`}
      actions={<Button icon="fa-arrow-up" onClick={() => openForm('escalation')}>Raise escalation</Button>}
    >
      <Card title="To me">
        <RecordTable title="Escalations to me" rows={toMe} columns={columns} />
      </Card>
      <Card title="Raised by me">
        <RecordTable title="Escalations raised by me" rows={byMe} columns={columns} />
      </Card>
    </Screen>
  );
}

/* ---------- create ---------- */

export function CreateScreen() {
  const { department, model, openForm, can } = useWorkspace();
  return (
    <Screen title="Create" subtitle="Start a new record.">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {(department.createTiles[model.me.role] || []).map((tile) => (
          <button
            key={tile.form}
            type="button"
            disabled={!can(tile.form)}
            onClick={() => openForm(tile.form)}
            className="flex items-center gap-3 rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4 text-left hover:bg-dx-surface-2 disabled:opacity-60"
          >
            <i className={`fa-solid ${tile.icon} text-dx-brand`} aria-hidden="true" />
            <span>
              <strong className="block !text-[13px]">{tile.label}</strong>
              {can(tile.form) ? null : <Note>Not connected yet</Note>}
              {can(tile.form) && tile.detail ? <Note>{tile.detail}</Note> : null}
            </span>
          </button>
        ))}
      </div>
    </Screen>
  );
}
