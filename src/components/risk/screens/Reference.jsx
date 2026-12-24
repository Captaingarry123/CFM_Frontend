/** Reference screens: data quality, data sources, hierarchy, workflows and the user's own access. */
import React from 'react';
import { Badge, BulletList, Button, Card, FieldList, Note, Notice, Paragraph, RecordTable, Screen, TwoColumns } from '../parts';
import { badgeColumn, buttonsColumn, textColumn } from '../recordColumns';
import { DATA_SOURCES } from '../forms/options';
import { connectionStatus } from '../items/riskItems';
import { CONNECTIONS, ORGANISATION } from '../companyStructure';
import { roleLabel } from '../roles';
import { beforeDash, formatLimit, formatTime, positionOfStep } from '../rules';
import workflowCatalogue from '../workflowCatalogue.json';
import { useWorkspace } from '../workspaceContext';

/* ---------- data quality ---------- */

function checkStatus(check) {
  if (!check) return { label: '—' };
  if (check.result.startsWith('OK')) return { label: 'OK', tone: 'success' };
  return { label: beforeDash(check.result), tone: check.result === 'Not connected' ? undefined : 'warning' };
}

export function DataQualityScreen() {
  const { model, openForm, openItem } = useWorkspace();
  const sources = DATA_SOURCES.map((source) => ({ id: source, check: model.lastCheckOf(source) }));
  const viewSource = (id) => <Button small icon="fa-eye" onClick={() => openItem('data-source', { id })}>View</Button>;
  return (
    <Screen
      title="Data Quality"
      subtitle="Checks that each data source is complete and current before indicators are relied on."
      actions={<Button primary icon="fa-clipboard-check" onClick={() => openForm('data-check')}>Record a check</Button>}
    >
      <Card title="Last check per source">
        <RecordTable
          title="Last data check per source"
          rows={sources}
          columns={[
            { key: 'id', label: 'Source' },
            textColumn('at', 'Last check', ({ check }) => (check ? formatTime(check.at) : 'Never')),
            badgeColumn('result', 'Result', ({ check }) => checkStatus(check)),
            textColumn('records', 'Records', ({ check }) => check?.recordsChecked, { align: 'right' }),
            textColumn('issues', 'Issues', ({ check }) => check?.issues),
            buttonsColumn(({ id }) => (
              <>
                {viewSource(id)}
                <Button small icon="fa-clipboard-check" onClick={() => openForm('data-check', { preset: { source: id } })}>Check</Button>
              </>
            )),
          ]}
        />
      </Card>
      <Card title="All checks">
        <RecordTable
          title="Data quality checks"
          rows={model.dataChecks}
          searchable
          columns={[
            textColumn('at', 'When', (check) => formatTime(check.at)),
            { key: 'by', label: 'By' },
            { key: 'source', label: 'Source' },
            { key: 'result', label: 'Result' },
            { key: 'issues', label: 'Issues' },
            { key: 'fixFrom', label: 'Fix from' },
            buttonsColumn((check) => viewSource(check.source)),
          ]}
        />
      </Card>
    </Screen>
  );
}

/* ---------- data sources ---------- */

/** Connections and data checks name a source slightly differently; the first word is what they share. */
const checkedAs = ({ name }) => {
  const [firstWord] = name.split(/[ ,(]/);
  return DATA_SOURCES.find((source) => source.startsWith(firstWord)) || name;
};

export function DataSourcesScreen() {
  const { model, openItem } = useWorkspace();
  return (
    <Screen title="Data Sources" subtitle="Where the risk picture comes from, and what is still missing.">
      <Card title="Coverage">
        <RecordTable
          title="Data sources"
          rows={model.dataSources}
          rowKey={(source) => source.name}
          columns={[
            { key: 'name', label: 'Source' },
            badgeColumn('status', 'Status', connectionStatus),
            { key: 'detail', label: 'Data' },
            buttonsColumn((source) => (
              <Button small icon="fa-eye" onClick={() => openItem('data-source', { id: checkedAs(source), connection: source })}>View</Button>
            )),
          ]}
        />
      </Card>
      <Card title="Why this matters">
        <Paragraph>
          Risks R16 (crew competency) and parts of R01 and R13 depend on Crewing, PMS and Technical data that is not shared yet, so their
          indicators show &quot;No data&quot;. Connecting those portals to a shared store (as Purchasing and QHSE already are) completes the
          picture.
        </Paragraph>
      </Card>
    </Screen>
  );
}

/* ---------- hierarchy ---------- */

/** Boxes per level, most senior first. `mark` points out the reader's own position. */
export function OrganisationCard({ name, levels, mark }) {
  return (
    <Card title={name}>
      <ol className="!space-y-2">
        {levels.map((level, index) => (
          <li key={level[0].title} className="flex flex-col items-center gap-2">
            {index > 0 ? <i className="fa-solid fa-arrow-down text-dx-muted" aria-hidden="true" /> : null}
            <ul className="flex flex-wrap justify-center gap-2">
              {level.map((position) => (
                <li key={position.title} className="rounded-[var(--dx-radius-sm)] border border-dx-border !px-3 !py-2 text-center">
                  <Note>{position.reference}</Note>
                  <strong className="!text-[13px]">{position.title}</strong>
                  {mark && position.code === mark ? <div><Badge tone="brand">You</Badge></div> : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function ConnectionsCard({ title, connections }) {
  const { openItem } = useWorkspace();
  const view = (connection) =>
    openItem('row', {
      id: connection.id,
      title: connection.department,
      screen: 'Hierarchy & Connections',
      fields: [['What flows', connection.flow], ['Direction', connection.direction]],
    });
  return (
    <Card title={title}>
      <RecordTable
        title={title}
        rows={connections}
        columns={[
          { key: 'department', label: 'Department / portal' },
          { key: 'flow', label: 'What flows' },
          { key: 'direction', label: 'Direction' },
          buttonsColumn((connection) => <Button small icon="fa-eye" onClick={() => view(connection)}>View</Button>),
        ]}
      />
    </Card>
  );
}

/** `children` are the cards of the reader's own department, shown first. */
export function HierarchyScreen({ children }) {
  return (
    <Screen title="Hierarchy & Connections" subtitle="Procurement & Warehouse — who reports to whom, and what flows between departments.">
      {children}
      {ORGANISATION.map((department) => <OrganisationCard key={department.name} {...department} />)}
      <ConnectionsCard title="Connections to other departments" connections={CONNECTIONS} />
    </Screen>
  );
}

/* ---------- workflows ---------- */

export function WorkflowsScreen() {
  const { model } = useWorkspace();
  return (
    <Screen title="Workflows" subtitle="Who does what, in order. Your steps are marked.">
      {workflowCatalogue.map((workflow) => (
        <Card key={workflow.id} title={`${workflow.name} · ${workflow.id}`} icon={workflow.icon}>
          <div className="!space-y-3">
            <Note>Trigger: {workflow.trigger}</Note>
            <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
              {workflow.steps.map((step, index) => {
                const position = positionOfStep(workflow, index, model.approvalRules);
                return (
                  <li key={step.action} className="rounded-[var(--dx-radius-sm)] border border-dx-border !p-2 !text-xs">
                    <strong className="block">{index + 1}. {roleLabel(position)}</strong>
                    <span className="block">{step.action}</span>
                    <Note>{step.sla}</Note>
                    {position === model.me.role ? <Badge tone="brand">Your step</Badge> : null}
                  </li>
                );
              })}
            </ol>
            <Notice>{workflow.note}</Notice>
          </div>
        </Card>
      ))}
    </Screen>
  );
}

/* ---------- settings ---------- */

export function SettingsScreen() {
  const { department, model } = useWorkspace();
  const me = model.people.find((person) => person.id === model.me.id);
  return (
    <Screen title="Settings & Access" subtitle="Your position and your access.">
      <TwoColumns>
        <Card title="Signed in as">
          <FieldList
            fields={[
              ['Name', model.me.name],
              ['Position', roleLabel(model.me.role)],
              ['Fleet groups', me?.fleetGroups?.join(', ')],
              ['Reports to', me?.reportsTo],
            ]}
          />
        </Card>
        <Card title="What this position can do">
          <BulletList items={department.duties[model.me.role]} />
        </Card>
      </TwoColumns>
      <ApprovalLimits />
    </Screen>
  );
}

/** Read-only on purpose: people who approve must not be able to change their own limit. */
function ApprovalLimits() {
  const { gifts, amounts } = useWorkspace().model.approvalRules;
  const rows = [
    {
      id: 'gifts',
      what: 'Gifts, hospitality & conflicts of interest',
      limit: gifts.limit,
      currency: gifts.currency,
      within: roleLabel(gifts.reviewer),
      above: `${roleLabel(gifts.approver)} (own declaration: ${roleLabel(gifts.approverForOwn)})`,
    },
    ...amounts.map((rule) => ({ ...rule, within: roleLabel(rule.within), above: roleLabel(rule.above) })),
  ];
  return (
    <Card title="Approval limits of your company">
      <div className="!space-y-3">
        <Note>Set per company by its administrator, not by the people who approve.</Note>
        <RecordTable
          title="Approval limits"
          rows={rows}
          columns={[
            { key: 'what', label: 'What' },
            textColumn('limit', 'Limit', formatLimit, { align: 'right' }),
            { key: 'within', label: 'Within the limit' },
            { key: 'above', label: 'Above the limit' },
          ]}
        />
      </div>
    </Card>
  );
}
