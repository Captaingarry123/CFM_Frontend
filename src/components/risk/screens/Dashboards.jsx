/** First screen of each position: what needs attention today, with shortcuts to where it is handled. */
import React from 'react';
import { Button, Card, Figures, LinkButton, Paragraph, RecordTable, Screen, TwoColumns } from '../parts';
import { scoreColumn, dueColumn } from '../columns';
import { buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { DATA_SOURCES } from '../forms/options';
import { changeSince, formatDate, formatIndicator, formatMoney, isBreach, isCheckRecent, isOpen, isPast, riskLevel } from '../rules';
import { useWorkspace } from '../RiskWorkspace';
import { AssignActionButton } from './RiskButtons';
import { changeColumn } from './Indicators';
import { HeatMap } from './RiskHeatMap';
import { totalOf } from './Money';

/* ---------- R1 Risk & Compliance Manager ---------- */

export function CompanyRiskPictureScreen({ goTo }) {
  const { model, openForm, openItem, focusOn } = useWorkspace();
  const { risks, indicators, money, redWithoutAction } = model;
  const openActions = model.actions.filter(isOpen);
  const overdueActions = openActions.filter((action) => isPast(action.data.dueDate));
  const risksAt = (label) => risks.filter((risk) => riskLevel(risk.score).label === label).length;

  return (
    <Screen
      title="Risk & Compliance — Company Risk Picture"
      subtitle={`${model.me.name} · independent of the departments · reports to the Managing Director`}
      actions={
        <>
          <Button icon="fa-file-lines" onClick={() => openForm('report-build')}>Monthly report</Button>
          <AssignActionButton />
        </>
      }
    >
      <Figures
        items={[
          { label: 'High risks', value: risksAt('High'), detail: 'Live score 15 or more', tone: 'danger', onOpen: () => goTo('risk-register') },
          { label: 'Medium risks', value: risksAt('Medium'), onOpen: () => goTo('risk-register') },
          {
            label: 'Red indicators',
            value: indicators.filter((item) => item.level === 'red').length,
            detail: `${redWithoutAction.length} without an action`,
            tone: redWithoutAction.length ? 'danger' : undefined,
            onOpen: () => goTo('indicators'),
          },
          { label: 'Actions open', value: openActions.length, detail: `${overdueActions.length} overdue`, onOpen: () => goTo('treatment-actions') },
          { label: 'Cost of failure', value: formatMoney(money.lost), detail: 'Write-offs, overpayment, freight, disputes', tone: 'warning', onOpen: () => goTo('losses-savings') },
          { label: 'Saved', value: formatMoney(money.saved), detail: 'Negotiation, contracts, surplus, credits', onOpen: () => goTo('losses-savings') },
        ]}
      />
      <TwoColumns>
        <Card title="Heat map (live)">
          <HeatMap caption="Heat map (live)" positionOf={(risk) => risk.live} goTo={goTo} />
        </Card>
        <Card title="Top risks">
          <RecordTable
            title="Top risks"
            rows={risks.slice(0, 8)}
            columns={[
              textColumn('risk', 'Risk', (risk) => `${risk.id} ${risk.title}`),
              textColumn('owner', 'Owner', (risk) => model.ownerOfRisk(risk.ownerKey).name),
              scoreColumn('Score'),
              buttonsColumn((risk) => (
                <>
                  <Button small icon="fa-eye" onClick={() => openItem('risk', { id: risk.id })}>View</Button>
                  <Button
                    small
                    onClick={() => {
                      focusOn('risk', risk.id);
                      goTo('risk-register');
                    }}
                  >
                    Open
                  </Button>
                </>
              )),
            ]}
          />
        </Card>
      </TwoColumns>
      <Card title={`Red indicators without an action (${redWithoutAction.length})`}>
        <RecordTable
          title="Red indicators without an action"
          rows={redWithoutAction}
          emptyMessage="Every red indicator has an action"
          columns={[
            { key: 'name', label: 'Indicator' },
            { key: 'source', label: 'Source' },
            textColumn('value', 'Value', formatIndicator),
            { key: 'riskId', label: 'Risk' },
            buttonsColumn((item) => (
              <>
                <Button small icon="fa-eye" onClick={() => openItem('indicator', { id: item.id })}>View</Button>
                <Button
                  small
                  primary
                  onClick={() => openForm('treatment-action', { preset: { riskId: item.riskId, indicatorId: item.id } })}
                >
                  Assign action
                </Button>
              </>
            )),
          ]}
        />
      </Card>
      <DataCoverage goTo={goTo} />
    </Screen>
  );
}

function DataCoverage({ goTo }) {
  const { model } = useWorkspace();
  const isLive = (source) => source.status.startsWith('Live');
  const names = (wanted) =>
    model.dataSources.filter((source) => isLive(source) === wanted).map((source) => source.name).join(' · ') || 'none';
  return (
    <Card title="Data coverage">
      <Paragraph>
        Live: {names(true)}. Not connected: {names(false)}.{' '}
        <LinkButton onClick={() => goTo('data-sources')}>Details</LinkButton>
      </Paragraph>
    </Card>
  );
}

/* ---------- R2 Risk Analyst ---------- */

export function RiskAnalystDashboard({ goTo }) {
  const { model, openForm, openItem } = useWorkspace();
  const { reference } = useRecordColumns();
  const { indicators, actionsWithOwners, lossEvents, lastSnapshot } = model;
  const overdue = actionsWithOwners.filter((action) => isPast(action.data.dueDate));
  const unchecked = DATA_SOURCES.filter((source) => !isCheckRecent(model.lastCheckOf(source)));
  const count = (level) => indicators.filter((item) => item.level === level).length;

  return (
    <Screen
      title="Risk Analyst"
      subtitle={`${model.me.name} · indicators, data quality, follow-up, loss events and the monthly report`}
      actions={
        <>
          <Button icon="fa-sack-xmark" onClick={() => openForm('loss-event')}>Record loss event</Button>
          <Button primary icon="fa-file-lines" onClick={() => openForm('report-draft')}>Prepare monthly report</Button>
        </>
      }
    >
      <Figures
        items={[
          { label: 'Waiting on me', value: model.waitingOnMe.length, tone: 'brand', onOpen: () => goTo('inbox') },
          { label: 'Red indicators', value: count('red'), detail: `Amber ${count('amber')}`, tone: 'danger', onOpen: () => goTo('indicator-trends') },
          { label: 'Actions overdue', value: overdue.length, detail: `${actionsWithOwners.length} with owners`, tone: 'warning', onOpen: () => goTo('action-follow-up') },
          { label: 'Sources not checked in 30 days', value: unchecked.length, tone: 'warning', onOpen: () => goTo('data-quality') },
          { label: 'Loss events', value: lossEvents.length, detail: formatMoney(totalOf(lossEvents, 'amount')), onOpen: () => goTo('loss-events') },
          { label: 'Last snapshot', value: lastSnapshot ? formatDate(lastSnapshot.at) : 'None', detail: 'For trends', onOpen: () => goTo('indicator-trends') },
        ]}
      />
      <TwoColumns>
        <Card title="Indicators getting worse">
          <RecordTable
            title="Indicators getting worse"
            rows={indicators.filter((item) => changeSince(item, lastSnapshot)?.worse)}
            emptyMessage="None worse than last snapshot"
            columns={[
              { key: 'name', label: 'Indicator' },
              textColumn('now', 'Now', formatIndicator),
              changeColumn(lastSnapshot),
              buttonsColumn((item) => (
                <Button small icon="fa-eye" onClick={() => openItem('indicator', { id: item.id })}>View</Button>
              )),
            ]}
          />
        </Card>
        <Card title="Overdue actions to chase">
          <RecordTable
            title="Overdue actions to chase"
            rows={overdue}
            emptyMessage="Nothing overdue"
            columns={[
              reference,
              textColumn('owner', 'Owner', (action) => model.ownerOfRisk(action.data.ownerKey).name),
              dueColumn('due', 'Due', (action) => action.data.dueDate),
              buttonsColumn(() => <Button small primary onClick={() => goTo('action-follow-up')}>Chase</Button>),
            ]}
          />
        </Card>
      </TwoColumns>
    </Screen>
  );
}

/* ---------- R3 Compliance Officer ---------- */

export function ComplianceDashboard({ goTo }) {
  const { model, openForm } = useWorkspace();
  const { reference, workflow, title, step, timeLeft, buttons } = useRecordColumns();
  const declarations = model.ofWorkflow('WF-GFT');
  const openCases = model.ofWorkflow('WF-DPR').filter(isOpen);

  return (
    <Screen
      title="Compliance Officer"
      subtitle={`${model.me.name} · sanctions & KYC, bank changes, anti-bribery, data protection, regulatory change`}
      actions={
        <>
          <Button icon="fa-scale-balanced" onClick={() => openForm('regulatory-change')}>Log regulatory change</Button>
          <Button primary icon="fa-user-shield" onClick={() => openForm('vendor-screening')}>Screen a vendor</Button>
        </>
      }
    >
      <Figures
        items={[
          { label: 'Waiting on me', value: model.waitingOnMe.length, tone: 'brand', onOpen: () => goTo('inbox') },
          { label: 'Vendors due for screening', value: model.vendorsDue.length, detail: 'Next 30 days / overdue', tone: 'warning', onOpen: () => goTo('vendor-screening') },
          { label: 'Bank changes to verify', value: model.bankChanges.filter(model.isMine).length, detail: 'Call-back required', tone: 'danger', onOpen: () => goTo('bank-changes') },
          { label: 'Declarations to review', value: declarations.filter(model.isMine).length, detail: `${declarations.length} this year`, onOpen: () => goTo('gifts-interests') },
          {
            label: 'Data protection open',
            value: openCases.length,
            detail: `${openCases.filter((record) => isBreach(record.data.caseType)).length} breach`,
            tone: 'danger',
            onOpen: () => goTo('data-protection'),
          },
          { label: 'Regulatory changes open', value: model.regulatoryChanges.filter(isOpen).length, onOpen: () => goTo('regulatory-changes') },
        ]}
      />
      <Card title="Waiting on me">
        <RecordTable
          title="Waiting on me"
          rows={model.waitingOnMe}
          emptyMessage="Nothing waiting"
          columns={[reference, workflow, { ...title, label: 'Detail' }, step, timeLeft, buttons]}
        />
      </Card>
    </Screen>
  );
}
