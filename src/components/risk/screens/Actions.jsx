/** Treatment actions and everything around them: follow-up, monthly reports, the team and the log. */
import React from 'react';
import { Button, Card, Figures, RecordTable, Screen } from '../parts';
import { dueColumn } from '../columns';
import { badgeColumn, buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { printRiskReport } from '../riskReport';
import { RISK_ANALYST, RISK_MANAGER, roleLabel } from '../roles';
import { formatMonth, formatTime, isOpen, isOverdue, isPast, isWaitingOn, isWithinDays } from '../rules';
import { useWorkspace } from '../workspaceContext';
import { AssignActionButton } from './RiskButtons';

export function TreatmentActionsScreen() {
  const { model } = useWorkspace();
  const { reference, step, status, timeLeft, buttons } = useRecordColumns();
  const open = model.actions.filter(isOpen);
  const closed = model.actions.filter((record) => !isOpen(record));
  const ownerText = (record) => {
    const owner = model.ownerOfRisk(record.data.ownerKey);
    if (owner.hasInbox) return owner.name;
    return `${owner.name} (${model.isLive ? 'no login yet' : 'recorded here'})`;
  };
  const columns = [
    reference,
    textColumn('riskId', 'Risk', (record) => record.data.riskId),
    textColumn('action', 'Action', (record) => record.data.action),
    textColumn('owner', 'Owner', ownerText),
    dueColumn('due', 'Due', (record) => record.data.dueDate, (record) => !isOpen(record)),
    step,
    status,
    timeLeft,
    buttons,
  ];
  return (
    <Screen
      title="Treatment Actions"
      subtitle="Actions assigned to risk owners. Owners in Purchasing and the Warehouse receive them in their Live Inbox."
      actions={<AssignActionButton />}
    >
      <Figures
        items={[
          { label: 'Open', value: open.length },
          { label: 'With owners', value: model.actionsWithOwners.length },
          { label: 'To verify', value: open.filter((record) => record.step === 2).length, tone: 'warning' },
          { label: 'Overdue', value: open.filter((record) => isPast(record.data.dueDate)).length, tone: 'danger' },
          { label: 'Closed', value: closed.length },
        ]}
      />
      <Card title="Open"><RecordTable title="Open treatment actions" rows={open} columns={columns} /></Card>
      <Card title="Closed"><RecordTable title="Closed treatment actions" rows={closed} columns={columns} searchable /></Card>
    </Screen>
  );
}

export function ActionFollowUpScreen() {
  const { model, openForm, openRecord, can } = useWorkspace();
  const { reference } = useRecordColumns();
  const canChase = can('chase-owner');
  const list = model.actionsWithOwners;
  const isLate = (record) => isPast(record.data.dueDate);
  return (
    <Screen
      title="Action Follow-up"
      subtitle="Treatment actions with owners. Chase overdue ones; escalate to the Risk & Compliance Manager if an owner does not respond."
      actions={
        canChase ? <Button primary icon="fa-bell" onClick={() => openForm('chase-owner')}>Chase an owner</Button> : null
      }
    >
      <Figures
        items={[
          { label: 'With owners', value: list.length },
          { label: 'Overdue', value: list.filter(isLate).length, tone: 'danger' },
          { label: 'Due in 7 days', value: list.filter((record) => !isLate(record) && isWithinDays(record.data.dueDate, 7)).length, tone: 'warning' },
          { label: 'Chased this month', value: canChase ? list.filter((record) => record.data.timesChased).length : '—' },
        ]}
      />
      <Card title="Actions with owners">
        <RecordTable
          title="Actions with owners"
          rows={list}
          emptyMessage="No actions with owners"
          columns={[
            reference,
            textColumn('riskId', 'Risk', (record) => record.data.riskId),
            textColumn('owner', 'Owner', (record) => model.ownerOfRisk(record.data.ownerKey).name),
            textColumn('action', 'Action', (record) => record.data.action),
            dueColumn('due', 'Due', (record) => record.data.dueDate),
            textColumn('chased', 'Chased', (record) => (canChase ? record.data.timesChased || 0 : '—'), { align: 'right' }),
            textColumn('updated', 'Last update', (record) => formatTime(record.updatedAt)),
            buttonsColumn((record) => (
              <>
                {canChase ? (
                  <Button small primary onClick={() => openForm('chase-owner', { preset: { actionId: record.id } })}>Chase</Button>
                ) : null}
                <Button small icon="fa-eye" onClick={() => openRecord(record.id)}>View</Button>
              </>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function RiskReportsScreen() {
  const { model, openForm, openItem } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const isAnalyst = model.me.role === RISK_ANALYST;
  return (
    <Screen
      title="Monthly Risk Reports"
      subtitle="Drafted by the Risk Analyst, published by the Risk & Compliance Manager."
      actions={
        isAnalyst ? (
          <Button primary icon="fa-file-lines" onClick={() => openForm('report-draft')}>Prepare draft</Button>
        ) : (
          <Button icon="fa-file-lines" onClick={() => openForm('report-build')}>Build report now</Button>
        )
      }
    >
      <Card title="Reports">
        <RecordTable
          title="Risk reports in progress"
          rows={model.ofWorkflow('WF-RRP')}
          emptyMessage="None yet"
          columns={[
            reference,
            textColumn('period', 'Period', (record) => formatMonth(record.data.period)),
            textColumn('preparedBy', 'Prepared by', (record) => record.raisedBy?.name),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
      <Card title="Published">
        <RecordTable
          title="Published risk reports"
          rows={model.publishedReports}
          emptyMessage="None yet"
          columns={[
            textColumn('at', 'When', (report) => formatTime(report.at)),
            textColumn('period', 'Period', (report) => formatMonth(report.period)),
            { key: 'keyMessages', label: 'Key messages' },
            { key: 'by', label: 'Published by' },
            buttonsColumn((report) => (
              <>
                <Button small icon="fa-eye" onClick={() => openItem('published-report', { id: report.id })}>View</Button>
                <Button small icon="fa-print" onClick={() => printRiskReport(model, report)}>Open</Button>
              </>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function RiskTeamScreen() {
  const { model, openForm, openItem } = useWorkspace();
  const waitingOn = (person) => model.records.filter((record) => isWaitingOn(record, person));
  const overdueOf = (person) => waitingOn(person).filter(isOverdue).length;
  const canAssignTo = (person) => model.me.role === RISK_MANAGER && person.role !== RISK_MANAGER;
  return (
    <Screen title="Risk & Compliance Team" subtitle="Who is doing what in the department.">
      <Card title="Team">
        <RecordTable
          title="Risk & Compliance team"
          rows={model.people}
          rowKey={(person) => person.id}
          columns={[
            { key: 'name', label: 'Name' },
            textColumn('position', 'Position', (person) => roleLabel(person.role)),
            textColumn('waiting', 'Waiting on them', (person) => waitingOn(person).length, { align: 'right' }),
            badgeColumn('overdue', 'Past SLA', (person) => {
              const overdue = overdueOf(person);
              return { label: String(overdue), tone: overdue ? 'danger' : undefined };
            }),
            buttonsColumn((person) => (
              <>
                <Button small icon="fa-eye" onClick={() => openItem('team-member', { id: person.id })}>View</Button>
                {canAssignTo(person) ? (
                  <Button small primary icon="fa-user-plus" onClick={() => openForm('task', { preset: { assignee: person.id } })}>
                    Assign task
                  </Button>
                ) : null}
              </>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function RiskLogScreen() {
  const { model, openItem } = useWorkspace();
  return (
    <Screen title="Risk Log" subtitle="Reviews, acceptances, actions and reports.">
      <Card title="Log">
        <RecordTable
          title="Risk log"
          rows={model.riskLog}
          searchable
          emptyMessage="Nothing yet"
          columns={[
            textColumn('at', 'When', (entry) => formatTime(entry.at)),
            { key: 'by', label: 'By' },
            { key: 'riskId', label: 'Risk' },
            { key: 'text', label: 'What' },
            buttonsColumn((entry) => <Button small icon="fa-eye" onClick={() => openItem('log', { id: entry.id })}>View</Button>),
          ]}
        />
      </Card>
    </Screen>
  );
}
