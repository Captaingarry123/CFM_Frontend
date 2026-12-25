/** Regular checks (workshop, LSA / FFA, gas detectors) and the Welder's stores. */
import React from 'react';
import { Button, Card, RecordTable, Screen } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../../risk/recordColumns';
import { formatDate, formatTime } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { checkState, isOvenInRange, nextDueOf } from '../rules';
import { isLong } from './recordActions';

const DUE_COLUMNS = [
  { key: 'frequency', label: 'Frequency' },
  textColumn('last', 'Last', ({ lastDone }) => formatDate(lastDone)),
  textColumn('next', 'Next due', (item) => formatDate(nextDueOf(item))),
  badgeColumn('state', 'Status', checkState),
];
const RESULT = badgeColumn('result', 'Result', ({ result }) => ({ label: result, tone: result === 'Pass' ? 'success' : 'danger' }));
const WHEN = textColumn('at', 'When', ({ at }) => formatTime(at));
const BY = { key: 'by', label: 'By' };

/* ---------- regular checks ---------- */

function CheckScreen({ title, subtitle, equipment }) {
  const { model, openForm } = useWorkspace();
  const reportDefect = (item) =>
    openForm('qhse-report', { preset: { reportType: 'Equipment / safety defect', about: item.id, description: `${item.name} failed its check` } });
  return (
    <Screen title={title} subtitle={subtitle}>
      <Card title="Equipment">
        <RecordTable
          title={title}
          rows={equipment}
          searchable={isLong(equipment)}
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Equipment' },
            ...DUE_COLUMNS,
            buttonsColumn((item) => (
              <>
                <Button small primary icon="fa-clipboard-check" onClick={() => openForm('equipment-check', { item })}>Check</Button>
                {item.lastResult === 'Fail' ? (
                  <Button small icon="fa-shield-halved" onClick={() => reportDefect(item)}>Report defect</Button>
                ) : null}
              </>
            )),
          ]}
        />
      </Card>
      <Card title="History">
        <RecordTable
          title={`${title}: history`}
          rows={model.equipmentChecks}
          searchable={isLong(model.equipmentChecks)}
          emptyMessage="No checks yet"
          columns={[
            { key: 'id', label: 'Ref' },
            { key: 'item', label: 'Equipment' },
            RESULT,
            { key: 'ticked', label: 'Points ticked' },
            textColumn('findings', 'Findings', ({ findings }) => findings || '—'),
            BY,
            WHEN,
          ]}
        />
      </Card>
    </Screen>
  );
}

export const WorkshopScreen = () => (
  <CheckScreen
    title="Workshop Equipment"
    subtitle="A failed check goes to the Safety Officer as an unsafe condition. Tag the equipment out."
    equipment={useWorkspace().model.workshopEquipment}
  />
);

export const SafetyEquipmentScreen = () => (
  <CheckScreen
    title="LSA / FFA Inspections"
    subtitle="Life-saving and fire-fighting equipment. Report a defect under QHSE."
    equipment={useWorkspace().model.safetyEquipment}
  />
);

export function DetectorsScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen title="Gas Detectors" subtitle="A detector that failed or is out of calibration cannot be used for a permit.">
      <Card title="Detectors">
        <RecordTable
          title="Gas detectors"
          rows={model.detectors}
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Detector' },
            ...DUE_COLUMNS,
            buttonsColumn((item) => (
              <Button small primary icon="fa-gauge" onClick={() => openForm('detector-calibration', { item })}>Calibrate</Button>
            )),
          ]}
        />
      </Card>
      <Card title="Calibration history">
        <RecordTable
          title="Calibration history"
          rows={model.calibrations}
          emptyMessage="No calibrations yet"
          columns={[
            { key: 'id', label: 'Ref' },
            { key: 'detector', label: 'Detector' },
            { key: 'gasCertificate', label: 'Gas certificate' },
            textColumn('readings', 'O2 / LEL / H2S / CO', (r) => `${r.oxygen}% / ${r.flammable}% / ${r.h2s} / ${r.co} ppm`),
            RESULT,
            BY,
            WHEN,
          ]}
        />
      </Card>
    </Screen>
  );
}

/* ---------- the Welder's stores ---------- */

const CYLINDER_TONE = { Full: 'success', 'In use': 'brand', 'Part full': 'brand' };

export function CylindersScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen
      title="Gas Cylinders"
      subtitle="Gas is only issued to work with an issued hot work permit. Store oxygen and acetylene apart; flashback arrestors on every set."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('cylinder-receive')}>Receive cylinder</Button>}
    >
      <Card title="Register">
        <RecordTable
          title="Gas cylinder register"
          rows={model.cylinders}
          columns={[
            { key: 'id', label: 'Cylinder' },
            { key: 'gas', label: 'Gas' },
            badgeColumn('state', 'Status', ({ state }) => ({ label: state, tone: CYLINDER_TONE[state] })),
            { key: 'place', label: 'Location / permit' },
            buttonsColumn((item) => (
              <>
                {['Full', 'Part full'].includes(item.state) ? (
                  <Button small primary icon="fa-arrow-right" onClick={() => openForm('cylinder-issue', { item })}>Issue</Button>
                ) : null}
                {item.state === 'In use' ? (
                  <Button small icon="fa-rotate-left" onClick={() => openForm('cylinder-return', { item })}>Return</Button>
                ) : null}
              </>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

const stockState = ({ quantity, minimum }) =>
  quantity < minimum ? { label: 'Below minimum', tone: 'danger' } : { label: 'OK', tone: 'success' };
const ovenState = ({ temperature, result }) => ({ label: result, tone: isOvenInRange(temperature) ? 'success' : 'danger' });

export function ConsumablesScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen title="Consumables & Oven Log" subtitle="Below the minimum, ask the 2nd Engineer to requisition in TechDex PMS.">
      <Card title="Welding consumables">
        <RecordTable
          title="Welding consumables"
          rows={model.consumables}
          columns={[
            { key: 'id', label: 'Code' },
            { key: 'name', label: 'Type' },
            textColumn('stock', 'Stock', ({ quantity, unit }) => `${quantity} ${unit}`),
            textColumn('minimum', 'Minimum', ({ minimum, unit }) => `${minimum} ${unit}`),
            badgeColumn('state', 'Status', stockState),
            buttonsColumn((item) => (
              <>
                <Button small primary icon="fa-arrow-right" onClick={() => openForm('consumable-issue', { item })}>Issue</Button>
                <Button small icon="fa-box" onClick={() => openForm('consumable-receive', { item })}>Receive</Button>
              </>
            )),
          ]}
        />
      </Card>
      <Card
        title="Electrode oven log (low-hydrogen)"
        actions={<Button primary icon="fa-plus" onClick={() => openForm('oven-reading')}>Record temperature</Button>}
      >
        <RecordTable
          title="Electrode oven log"
          rows={model.ovenReadings}
          emptyMessage="No readings yet"
          columns={[
            WHEN,
            { key: 'oven', label: 'Oven' },
            { key: 'temperature', label: 'Temp °C' },
            badgeColumn('result', 'Result', ovenState),
            textColumn('action', 'Action', ({ action }) => action || '—'),
            BY,
          ]}
        />
      </Card>
    </Screen>
  );
}
