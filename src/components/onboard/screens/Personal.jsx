/** What every crew member keeps for themselves: hours of rest, certificates, emergency duties and settings. */
import React from 'react';
import { BulletList, Button, Card, FieldList, Figures, Note, RecordTable, Screen, TwoColumns } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../../risk/recordColumns';
import { roleLabel } from '../../risk/roles';
import { formatDate, formatTime } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { expiryState, WEEKLY_REST_HOURS, weeklyRest } from '../rules';
import { isLong } from './recordActions';

const period = (from, to) => (from ? `${from}–${to}` : '—');

export function RestHoursScreen() {
  const { model, openForm } = useWorkspace();
  const { restHours } = model.personal;
  const week = weeklyRest(restHours);
  return (
    <Screen
      title="Hours of Rest"
      subtitle="MLC 2006 / STCW: at least 10 hours in any 24 hours and 77 hours in any 7 days."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('rest-hours')}>Record hours</Button>}
    >
      <Figures
        items={[
          { label: 'Last 7 days', value: `${week.hours.toFixed(1)} h`, detail: `${week.days} of 7 days recorded, minimum ${WEEKLY_REST_HOURS} h`, tone: week.isShort ? 'danger' : undefined },
          { label: 'Not compliant', value: restHours.filter(({ isCompliant }) => !isCompliant).length, detail: 'Days, all records' },
        ]}
      />
      <Card title="Records">
        <RecordTable
          title={`Hours of rest: ${model.me.name}`}
          rows={restHours}
          searchable={isLong(restHours)}
          emptyMessage="No records yet"
          columns={[
            textColumn('date', 'Date', ({ date }) => formatDate(date)),
            textColumn('first', 'Period 1', ({ from1, to1 }) => period(from1, to1)),
            textColumn('second', 'Period 2', ({ from2, to2 }) => period(from2, to2)),
            textColumn('hours', 'Total', ({ hours }) => `${hours.toFixed(1)} h`),
            badgeColumn('result', 'Result', ({ isCompliant }) => (isCompliant ? { label: 'Compliant', tone: 'success' } : { label: 'Not compliant', tone: 'danger' })),
            textColumn('why', 'Reason', ({ why }) => why || '—'),
            textColumn('saved', 'Recorded', ({ savedAt, isCorrected }) => `${formatTime(savedAt)}${isCorrected ? ' (corrected)' : ''}`),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function CertificatesScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen title="My Certificates" subtitle="Crewing verifies the original of every renewal.">
      <Card title="Certificates">
        <RecordTable
          title={`Certificates: ${model.me.name}`}
          rows={model.personal.certificates}
          searchable={isLong(model.personal.certificates)}
          columns={[
            { key: 'name', label: 'Certificate' },
            textColumn('expiry', 'Expires', ({ expiresOn }) => formatDate(expiresOn)),
            textColumn('renewal', 'New expiry (to verify)', ({ renewal }) => formatDate(renewal?.expiresOn)),
            badgeColumn('state', 'Status', expiryState),
            buttonsColumn((item) => (
              <Button small icon="fa-upload" onClick={() => openForm('certificate-renewal', { item })}>Send renewal</Button>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function EmergencyDutiesScreen() {
  const { model, openForm } = useWorkspace();
  const { emergencyDuties, dutiesReadAt } = model.personal;
  return (
    <Screen
      title="Emergency Duties"
      subtitle="Your duties on the muster list."
      actions={<Button primary icon="fa-check" onClick={() => openForm('duties-read')}>I have read my duties</Button>}
    >
      <Card title="Muster list">
        <RecordTable
          title={`Emergency duties: ${model.me.name}`}
          rows={emergencyDuties}
          columns={[{ key: 'emergency', label: 'Emergency' }, { key: 'duty', label: 'My duty' }]}
        />
        <Note>{`Last read: ${dutiesReadAt ? formatTime(dutiesReadAt) : 'never'}`}</Note>
      </Card>
    </Screen>
  );
}

export function OnboardSettingsScreen() {
  const { department, model, openForm } = useWorkspace();
  const { me, vessel, personal } = model;
  return (
    <Screen
      title="Settings"
      subtitle="Your position and how you are alerted."
      actions={<Button primary icon="fa-pen" onClick={() => openForm('settings')}>Edit</Button>}
    >
      <TwoColumns>
        <Card title="Signed in as">
          <FieldList
            fields={[
              ['Name', me.name],
              ['Position', roleLabel(me.role)],
              ['Vessel', vessel.name],
              ['Alerts', personal.preferences.alerts],
              ['Language', personal.preferences.language],
            ]}
          />
        </Card>
        <Card title="What this position does">
          <BulletList items={department.duties[me.role]} />
        </Card>
      </TwoColumns>
    </Screen>
  );
}
