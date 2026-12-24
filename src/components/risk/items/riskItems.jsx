/**
 * Windows for the items of the risk department itself: indicators, risks, loss
 * events, money lines, regulatory changes, data sources, log entries, published
 * reports and team members.
 */
import React from 'react';
import ItemFrame from './ItemFrame';
import { Button, Card, Note, RecordTable } from '../parts';
import { badgeColumn, buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { printRiskReport } from '../riskReport';
import { COMPLIANCE_OFFICER, DUTIES, RISK_ANALYST, RISK_MANAGER, roleLabel } from '../roles';
import {
  describeLimits,
  formatDate,
  formatIndicator,
  formatMoney,
  formatMonth,
  formatReading,
  formatScore,
  formatTime,
  isOpen,
  isOverdue,
  isPast,
  isWaitingOn,
  LEVEL_LABEL,
  LEVEL_TONE,
  riskLevel,
} from '../rules';
import { useWorkspace } from '../workspaceContext';

const riskName = (model, id) => (id ? `${id} — ${model.findRisk(id)?.title || ''}` : '—');
const levelOf = (item) => ({ label: LEVEL_LABEL[item.level], tone: LEVEL_TONE[item.level] });

const updateColumns = [
  textColumn('at', 'When', (row) => formatTime(row.at)),
  { key: 'by', label: 'By' },
  { key: 'text', label: 'Update' },
];

function ActionsCard({ actions, title }) {
  const { model } = useWorkspace();
  const { reference, status, buttons } = useRecordColumns();
  return (
    <Card title={`${title} (${actions.length})`}>
      <RecordTable
        title={title}
        rows={actions}
        columns={[
          reference,
          textColumn('action', 'Action', (record) => record.data.action),
          textColumn('owner', 'Owner', (record) => model.ownerOfRisk(record.data.ownerKey).name),
          status,
          buttons,
        ]}
      />
    </Card>
  );
}

function RecordsCard({ title, records }) {
  const { reference, title: titleColumn, status, buttons } = useRecordColumns();
  return (
    <Card title={`${title} (${records.length})`}>
      <RecordTable title={title} rows={records} columns={[reference, titleColumn, status, buttons]} />
    </Card>
  );
}

/* ---------- indicator ---------- */

export function IndicatorItem({ id, onClose }) {
  const { model, openForm, openItem } = useWorkspace();
  const { reference, status, buttons } = useRecordColumns();
  const item = model.findIndicator(id);
  const { role } = model.me;
  const trend = [
    ...[...model.snapshots].reverse().map((snapshot) => ({
      id: snapshot.at,
      date: formatDate(snapshot.at),
      label: snapshot.label,
      value: formatReading(snapshot.values[id], item.unit),
    })),
    { id: 'today', date: 'Today', label: 'Live', value: formatIndicator(item) },
  ];
  const records = item.recordIds.map(model.findRecord).filter(Boolean);
  const limitChanges = model.ofWorkflow('WF-KCH').filter((record) => record.data.indicatorId === id);

  return (
    <ItemFrame
      title={`${item.id} — ${item.name}`}
      icon="fa-gauge-high"
      onClose={onClose}
      badge={levelOf(item)}
      noteKey={`indicator|${id}`}
      about={`${item.id} ${item.name} = ${formatIndicator(item)} (${LEVEL_LABEL[item.level]})`}
      riskId={item.riskId}
      indicatorId={item.level === 'green' ? undefined : item.id}
      fields={[
        ['Value now', formatIndicator(item)],
        ['Limits', `${describeLimits(item)}${item.limitsChanged ? ' · limits changed' : ''}`],
        ['Source', item.source],
        ['Linked risk', riskName(model, item.riskId)],
        ['Risk owner', model.ownerOfRisk(model.findRisk(item.riskId)?.ownerKey).label],
        ['Detail', item.note],
      ]}
      buttons={
        <>
          {role === RISK_MANAGER ? (
            <Button icon="fa-triangle-exclamation" onClick={() => openItem('risk', { id: item.riskId })}>
              Open risk {item.riskId}
            </Button>
          ) : null}
          {role === RISK_ANALYST && model.canProposeLimit(item) ? (
            <Button icon="fa-sliders" onClick={() => openForm('limit-change', { preset: { indicatorId: id } })}>
              Propose limit change
            </Button>
          ) : null}
        </>
      }
    >
      {model.has('snapshots') ? (
        <Card title="Trend (snapshots)">
          <RecordTable
            title={`Trend ${id}`}
            rows={trend}
            columns={[
              { key: 'date', label: 'Date' },
              { key: 'label', label: 'Snapshot' },
              { key: 'value', label: 'Value' },
            ]}
          />
        </Card>
      ) : null}
      {records.length ? <RecordsCard title="Records behind the number" records={records} /> : null}
      <ActionsCard title="Treatment actions" actions={model.actions.filter((record) => record.data.indicatorId === id)} />
      {limitChanges.length ? (
        <Card title="Limit change requests">
          <RecordTable
            title={`Limit changes ${id}`}
            rows={limitChanges}
            columns={[
              reference,
              textColumn('proposed', 'Proposed', (record) => `amber ${record.data.amber ?? '—'} / red ${record.data.red}`),
              status,
              buttons,
            ]}
          />
        </Card>
      ) : null}
    </ItemFrame>
  );
}

/* ---------- risk ---------- */

/** Facts of a risk; also used by the register. */
export const riskFields = (risk, model) => [
  ['Register status', risk.isProposed ? 'Proposed — waiting for approval' : null],
  ['Category', risk.category],
  ['Cause', risk.cause],
  ['Consequence', risk.consequence],
  ['Owner', model.ownerOfRisk(risk.ownerKey).label],
  ['Controls', risk.controls],
  ['Inherent', formatScore(risk.inherent)],
  ['Residual (reviewed)', formatScore(risk.residual)],
  ['Live (with indicators)', `${formatScore(risk.live)} ${riskLevel(risk.score).label}`],
  [
    'Last review',
    risk.review
      ? `${formatDate(risk.review.at)} by ${risk.review.by}, next ${formatDate(risk.review.nextReview)}`
      : risk.nextReview
        ? `Next review ${formatDate(risk.nextReview)}`
        : 'Not reviewed yet',
  ],
  [
    'Accepted',
    risk.acceptance
      ? `Until ${formatDate(risk.acceptance.validUntil)}${risk.acceptance.approvalReference ? ` · MD ref ${risk.acceptance.approvalReference}` : ''}`
      : 'No',
  ],
];

export function RiskDecisionButtons({ riskId }) {
  const { model, openForm, can } = useWorkspace();
  const isProposed = model.findRisk(riskId).isProposed && can('risk-approval');
  return (
    <>
      {isProposed ? (
        <Button icon="fa-stamp" onClick={() => openForm('risk-approval', { preset: { riskId } })}>
          Approve
        </Button>
      ) : null}
      {can('risk-review') ? (
        <Button icon="fa-scale-balanced" onClick={() => openForm('risk-review', { preset: { riskId } })}>
          Review
        </Button>
      ) : null}
      {can('risk-acceptance') ? (
        <Button icon="fa-handshake" onClick={() => openForm('risk-acceptance', { preset: { riskId } })}>
          Accept risk
        </Button>
      ) : null}
    </>
  );
}

export function RiskItem({ id, onClose }) {
  const { model } = useWorkspace();
  const risk = model.findRisk(id);
  const level = riskLevel(risk.score);
  return (
    <ItemFrame
      title={`${risk.id} — ${risk.title}`}
      icon="fa-triangle-exclamation"
      onClose={onClose}
      badge={{ label: `${risk.score} ${level.label}${risk.acceptance ? ' · Accepted' : ''}`, tone: level.tone }}
      noteKey={`risk|${id}`}
      about={`${id} ${risk.title}`}
      riskId={id}
      fields={riskFields(risk, model)}
      buttons={model.me.role === RISK_MANAGER ? <RiskDecisionButtons riskId={id} /> : null}
    >
      <Card title="Indicators">
        <RecordTable
          title={`Indicators of ${id}`}
          rows={risk.indicators}
          emptyMessage="None linked"
          columns={[
            { key: 'name', label: 'Indicator' },
            textColumn('value', 'Value', formatIndicator),
            badgeColumn('level', 'Status', levelOf),
          ]}
        />
      </Card>
      <ActionsCard title="Treatment actions" actions={risk.actions} />
    </ItemFrame>
  );
}

/* ---------- loss event ---------- */

export function LossEventItem({ id, onClose }) {
  const { model, openForm } = useWorkspace();
  const event = model.lossEvents.find((item) => item.id === id);
  return (
    <ItemFrame
      title={`Loss event — ${event.type}`}
      icon="fa-sack-xmark"
      onClose={onClose}
      badge={{ label: event.status, tone: event.status.startsWith('Closed') ? 'success' : 'warning' }}
      noteKey={`loss|${id}`}
      about={`Loss event ${formatDate(event.date)} ${event.type} ${formatMoney(event.amount)}`}
      riskId={event.riskId}
      suggestion={`Prevent repeat: ${event.description}`}
      fields={[
        ['Date', formatDate(event.date)],
        ['Type', event.type],
        ['Vessel', event.vessel || '—'],
        ['Risk', riskName(model, event.riskId)],
        ['Loss', formatMoney(event.amount)],
        ['Recovered', formatMoney(event.recovered)],
        ['Net loss', formatMoney(event.amount - event.recovered)],
        ['What happened', event.description],
        ['Recorded by', `${event.recordedBy} · ${formatTime(event.recordedAt)}`],
      ]}
      buttons={
        <Button icon="fa-pen" onClick={() => openForm('loss-update', { item: event })}>
          Update recovery / status
        </Button>
      }
    >
      <Card title="Updates">
        <RecordTable title={`Updates ${id}`} rows={event.updates} columns={updateColumns} emptyMessage="No updates yet" />
      </Card>
    </ItemFrame>
  );
}

/* ---------- money line ---------- */

export function MoneyItem({ id, onClose }) {
  const { model, openItem } = useWorkspace();
  const line = model.money.lines.find((item) => item.id === id);
  const isCost = line.amount < 0;
  const shortLabel = line.label.replace(/^.* — /, '');
  return (
    <ItemFrame
      title={line.label}
      icon="fa-scale-unbalanced"
      onClose={onClose}
      noteKey={`money|${id}`}
      about={`${line.label} ${formatMoney(line.amount)}`}
      riskId={line.riskId}
      suggestion={isCost ? `Reduce: ${shortLabel}` : undefined}
      fields={[
        ['Amount', formatMoney(line.amount)],
        ['Linked risk', riskName(model, line.riskId)],
      ]}
    >
      <MoneyDetail line={line} openItem={openItem} model={model} />
    </ItemFrame>
  );
}

function MoneyDetail({ line, model, openItem }) {
  if (line.id === 'loss-events') {
    return (
      <Card title="Loss events">
        <RecordTable
          title="Loss events"
          rows={model.lossEvents}
          columns={[
            textColumn('date', 'Date', (event) => formatDate(event.date)),
            { key: 'type', label: 'Type' },
            textColumn('amount', 'Loss', (event) => formatMoney(event.amount), { align: 'right' }),
            textColumn('recovered', 'Recovered', (event) => formatMoney(event.recovered), { align: 'right' }),
            buttonsColumn((event) => (
              <Button small icon="fa-eye" onClick={() => openItem('loss-event', { id: event.id })}>
                View
              </Button>
            )),
          ]}
        />
      </Card>
    );
  }
  if (!line.recordIds) {
    return <Note>Calculated from contract and surplus savings in the Procurement Analyst portal.</Note>;
  }
  return <RecordsCard title="Records behind the amount" records={line.recordIds.map(model.findRecord).filter(Boolean)} />;
}

/* ---------- regulatory change ---------- */

/** The risk a rule belongs to when nobody has said otherwise. */
function riskOfRegulation(source) {
  if (/sanction/i.test(source)) return 'R06';
  if (/ETS|IMO|MARPOL/i.test(source)) return 'R15';
  return /MLC/.test(source) ? 'R16' : 'R12';
}

export const regulationStatus = ({ status }) => ({
  label: status,
  tone: { Closed: 'success', Open: 'warning' }[status] || 'brand',
});

export function RegulationItem({ id, onClose }) {
  const { model, openForm } = useWorkspace();
  const change = model.regulatoryChanges.find((item) => item.id === id);
  const canUpdate = isOpen(change) && [COMPLIANCE_OFFICER, RISK_MANAGER].includes(model.me.role);
  const update = (status) => openForm('regulatory-update', { preset: { changeId: id, status } });
  const late = isPast(change.effectiveFrom) && isOpen(change);
  return (
    <ItemFrame
      title={`${change.id} — ${change.title}`}
      icon="fa-scale-balanced"
      onClose={onClose}
      badge={regulationStatus(change)}
      noteKey={`regulation|${id}`}
      about={`${change.id} ${change.title}`}
      riskId={riskOfRegulation(change.source)}
      suggestion={change.requirement}
      fields={[
        ['Source', change.source],
        ['Effective from', `${formatDate(change.effectiveFrom)}${late ? ' — in force, not ready' : ''}`],
        ['Departments', change.departments.join(', ')],
        ['Lead owner', change.leadOwner],
        ['What we must do', change.requirement],
        ['Logged by', `${change.loggedBy} · ${formatTime(change.loggedAt)}`],
      ]}
      buttons={
        canUpdate ? (
          <>
            <Button icon="fa-pen" onClick={() => update(change.status)}>Update progress</Button>
            <Button icon="fa-check" onClick={() => update('Ready — closed')}>Mark ready / close</Button>
          </>
        ) : null
      }
    >
      <Card title="Progress">
        <RecordTable title={`Progress ${id}`} rows={change.updates} columns={updateColumns} emptyMessage="No updates yet" />
      </Card>
    </ItemFrame>
  );
}

/* ---------- data source ---------- */

const CHECK_COLUMNS = [
  textColumn('at', 'When', (check) => formatTime(check.at)),
  { key: 'by', label: 'By' },
  { key: 'result', label: 'Result' },
  { key: 'recordsChecked', label: 'Records', align: 'right' },
  { key: 'issues', label: 'Issues' },
  { key: 'fixFrom', label: 'Fix from' },
];

/** `details.connection` is given when opened from Data Sources, which also knows the connection status. */
export function DataSourceItem({ id, connection, onClose }) {
  const { model, openForm } = useWorkspace();
  const checks = model.dataChecks.filter((check) => check.source === id);
  const last = checks[0];
  const isLive = connection?.status.startsWith('Live');
  let suggestion;
  if (connection && !isLive) {
    suggestion = `Connect ${connection.name} to the shared data store so its indicators can be measured`;
  } else if (last && !last.result.startsWith('OK')) {
    suggestion = `Fix data source: ${last.issues}`;
  }
  return (
    <ItemFrame
      title={connection?.name || id}
      icon={connection ? 'fa-plug' : 'fa-database'}
      onClose={onClose}
      badge={connection ? connectionStatus(connection) : undefined}
      noteKey={`source|${id}`}
      about={`Data source: ${connection?.name || id}`}
      riskId="R09"
      suggestion={suggestion}
      fields={[
        ['Data', connection?.detail],
        ['Used for', connection ? indicatorsFedBy(connection, model.indicators) : null],
        ['Last check', last ? `${formatTime(last.at)} by ${last.by}` : 'Never'],
        ['Last result', last?.result],
        ['Open issues', last?.issues],
      ]}
      buttons={
        model.me.role === COMPLIANCE_OFFICER ? null : (
          <Button icon="fa-clipboard-check" onClick={() => openForm('data-check', { preset: { source: id } })}>
            Record a check
          </Button>
        )
      }
    >
      <Card title={`Check history (${checks.length})`}>
        <RecordTable title={`Data checks ${id}`} rows={checks} columns={CHECK_COLUMNS} emptyMessage="No checks yet" />
      </Card>
    </ItemFrame>
  );
}

export function connectionStatus({ status }) {
  if (status.startsWith('Live')) return { label: status, tone: 'success' };
  return { label: status, tone: status.startsWith('Partly') ? 'warning' : undefined };
}

function indicatorsFedBy({ name, status }, indicators) {
  const fed = indicators.filter(
    ({ source }) =>
      name.toLowerCase().includes(source.toLowerCase().split(' ')[0]) || (source === 'All' && status.startsWith('Live'))
  );
  return fed.map((item) => item.id).join(', ') || '—';
}

/* ---------- log entry, published report, team member ---------- */

export function LogItem({ id, onClose }) {
  const { model, openItem } = useWorkspace();
  const entry = model.riskLog.find((item) => item.id === id);
  return (
    <ItemFrame
      title="Risk Log entry"
      icon="fa-clock-rotate-left"
      onClose={onClose}
      canAct={false}
      noteKey={`log|${id}`}
      about={`Log ${formatTime(entry.at)}`}
      fields={[
        ['When', formatTime(entry.at)],
        ['By', entry.by],
        ['Risk', riskName(model, entry.riskId)],
        ['What', entry.text],
      ]}
      buttons={
        entry.riskId ? (
          <Button icon="fa-triangle-exclamation" onClick={() => openItem('risk', { id: entry.riskId })}>
            Open risk {entry.riskId}
          </Button>
        ) : null
      }
    />
  );
}

export function PublishedReportItem({ id, onClose }) {
  const { model, openRecord } = useWorkspace();
  const report = model.publishedReports.find((item) => item.id === id);
  return (
    <ItemFrame
      title={`Published risk report — ${formatMonth(report.period)}`}
      icon="fa-file-lines"
      onClose={onClose}
      canAct={false}
      noteKey={`report|${id}`}
      about={`Report ${report.period} ${formatDate(report.at)}`}
      fields={[
        ['Published', `${formatTime(report.at)} by ${report.by}`],
        ['Drafted by', report.draftedBy],
        ['Period', formatMonth(report.period)],
        ['Key messages', report.keyMessages],
        ['Workflow ref', report.recordId],
      ]}
      buttons={
        <>
          <Button primary icon="fa-print" onClick={() => printRiskReport(model, report)}>
            Open report (print / PDF)
          </Button>
          {model.findRecord(report.recordId) ? (
            <Button icon="fa-diagram-project" onClick={() => openRecord(report.recordId)}>
              Workflow record
            </Button>
          ) : null}
        </>
      }
    />
  );
}

export function TeamMemberItem({ id, onClose }) {
  const { model, openForm } = useWorkspace();
  const { reference, workflow, title, step, timeLeft, buttons } = useRecordColumns();
  const person = model.people.find((item) => item.id === id);
  const waiting = model.records.filter((record) => isWaitingOn(record, person));
  const recent = model.riskLog.filter((entry) => entry.by === person.name).slice(0, 15);
  const iAmManager = model.me.role === RISK_MANAGER;
  const isManager = person.role === RISK_MANAGER;
  return (
    <ItemFrame
      title={`${person.name} — ${roleLabel(person.role)}`}
      icon="fa-user"
      onClose={onClose}
      canAct={false}
      noteKey={`person|${id}`}
      about={person.name}
      fields={[
        ['Position', roleLabel(person.role)],
        ['Waiting on them', waiting.length],
        ['Past SLA', waiting.filter(isOverdue).length],
        ['Does', DUTIES[person.role]?.join(' · ')],
      ]}
      buttons={
        <>
          {iAmManager && !isManager ? (
            <Button primary icon="fa-user-plus" onClick={() => openForm('task', { preset: { assignee: person.id } })}>
              Assign task
            </Button>
          ) : null}
          {!iAmManager && isManager ? (
            <Button icon="fa-arrow-up-right-from-square" onClick={() => openForm('escalation')}>
              Escalate to {person.name.split(' ')[0]}
            </Button>
          ) : null}
        </>
      }
    >
      <Card title="Waiting on them">
        <RecordTable
          title={`Waiting on ${person.name}`}
          rows={waiting}
          columns={[reference, workflow, title, step, timeLeft, buttons]}
          emptyMessage="Nothing waiting"
        />
      </Card>
      {model.has('riskLog') ? (
        <Card title="Recent activity">
          <RecordTable
            title={`Recent activity ${person.name}`}
            rows={recent}
            columns={[textColumn('at', 'When', (entry) => formatTime(entry.at)), { key: 'text', label: 'What' }]}
          />
        </Card>
      ) : null}
    </ItemFrame>
  );
}
