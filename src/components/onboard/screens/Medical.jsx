/** The Medic's screens. Only the Medic's portal has them, and the server sends the data to nobody else. */
import React from 'react';
import { Button, Card, Figures, RecordTable, Screen } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn, useRecordColumns } from '../../risk/recordColumns';
import { formatDate, formatTime, isOpen } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { expiryState, firstExpiry, medicineProblems, medicineState, stockOf, usableStock } from '../rules';
import { isLong, onboardButtons } from './recordActions';

const REFERENCE = { key: 'id', label: 'Ref' };
const WHEN = textColumn('at', 'When', ({ at }) => formatTime(at));
const BY = { key: 'by', label: 'By' };

export function ConsultationsScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, status } = useRecordColumns();
  return (
    <Screen
      title="Consultations"
      subtitle="Confidential to the Ship's Medic. Other portals receive fitness for duty only."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('consultation')}>New consultation</Button>}
    >
      <Card title="Medical records">
        <RecordTable
          title="Consultations (confidential)"
          rows={model.ofWorkflow('WF-MED')}
          searchable
          columns={[
            reference,
            textColumn('patient', 'Patient', ({ data }) => data.patientName),
            textColumn('complaint', 'Complaint', ({ data }) => data.complaint),
            textColumn('fitness', 'Fitness', ({ data }) => data.fitness),
            textColumn('work', 'Work-related', ({ data }) => data.workRelated),
            textColumn('followUp', 'Follow-up', ({ data }) => formatDate(data.followUpOn)),
            status,
            onboardButtons,
          ]}
        />
      </Card>
    </Screen>
  );
}

export function RadioAdviceScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen
      title="Radio Medical Advice"
      subtitle="Log of calls to a telemedical centre (TMAS)."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('radio-advice')}>Log a call</Button>}
    >
      <Card title="Calls">
        <RecordTable
          title="Radio medical advice (confidential)"
          rows={model.radioAdvice}
          searchable={isLong(model.radioAdvice)}
          emptyMessage="No calls logged"
          columns={[
            REFERENCE,
            WHEN,
            { key: 'patient', label: 'Patient' },
            { key: 'centre', label: 'Centre' },
            { key: 'advice', label: 'Advice' },
            badgeColumn('medevac', 'MEDEVAC', ({ medevac }) => (medevac === 'Yes' ? { label: 'Recommended', tone: 'danger' } : { label: 'No' })),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function MedicineChestScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, status, buttons } = useRecordColumns();
  const { medicines } = model;
  const having = (problem) => medicines.filter((item) => medicineProblems(item).includes(problem)).length;
  return (
    <Screen
      title="Medicine Chest"
      subtitle="Expired stock counts as zero until you dispose of it."
      actions={<Button primary icon="fa-cart-plus" onClick={() => openForm('medicine-restock')}>Restock request</Button>}
    >
      <Figures
        items={[
          { label: 'Medicines', value: medicines.length },
          { label: 'Below minimum', value: having('Below minimum') },
          { label: 'With expired stock', value: having('Expired stock') },
          { label: 'Expiring within 60 days', value: having('Expires soon') },
        ]}
      />
      <Card title="Medicines">
        <RecordTable
          title="Medicine chest"
          rows={medicines}
          searchable
          columns={[
            { key: 'id', label: 'Code' },
            { key: 'name', label: 'Medicine' },
            textColumn('stock', 'In chest', (item) => `${stockOf(item)} ${item.unit}`),
            textColumn('usable', 'Usable', usableStock),
            { key: 'minimum', label: 'Minimum' },
            textColumn('expiry', 'First expiry', (item) => formatDate(firstExpiry(item))),
            textColumn('controlled', 'Controlled', ({ isControlled }) => (isControlled ? 'Yes' : 'No')),
            badgeColumn('state', 'Status', medicineState),
            buttonsColumn((item) => (
              <>
                <Button small primary icon="fa-box" onClick={() => openForm('medicine-receive', { item })}>Receive</Button>
                {item.batches.length ? (
                  <Button small icon="fa-trash" onClick={() => openForm('medicine-remove', { item })}>Dispose / adjust</Button>
                ) : null}
              </>
            )),
          ]}
        />
      </Card>
      <Card title="Controlled drugs register">
        <RecordTable
          title="Controlled drugs register"
          rows={model.drugMovements}
          searchable={isLong(model.drugMovements)}
          emptyMessage="No movements"
          columns={[
            REFERENCE,
            WHEN,
            { key: 'medicine', label: 'Drug' },
            textColumn('change', 'In / out', ({ change }) => (change > 0 ? `+${change}` : change)),
            { key: 'reason', label: 'Patient / reason' },
            BY,
            textColumn('witness', 'Witness', ({ witness }) => witness),
            { key: 'balance', label: 'Balance' },
          ]}
        />
      </Card>
      <Card title="Restock requests">
        <RecordTable
          title="Medicine restock requests"
          rows={model.ofWorkflow('WF-RST')}
          searchable={isLong(model.ofWorkflow('WF-RST'))}
          columns={[
            reference,
            textColumn('items', 'Items', ({ data }) => data.items),
            status,
            {
              ...buttons,
              render: (record) => (
                <span className="flex flex-wrap items-center gap-2">
                  {buttons.render(record)}
                  {isOpen(record) ? (
                    <Button small icon="fa-box" onClick={() => openForm('medicine-restock-received', { record })}>Received</Button>
                  ) : null}
                </span>
              ),
            },
          ]}
        />
      </Card>
    </Screen>
  );
}

const medicalState = ({ medicalExpiresOn, medicalRenewal }) => expiryState({ expiresOn: medicalExpiresOn, renewal: medicalRenewal });

export function MedicalFitnessScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen title="Crew Medical Fitness" subtitle="Medical certificates (MLC / STCW), issued ashore by an approved doctor.">
      <Card title="Certificates">
        <RecordTable
          title="Crew medical certificates"
          rows={model.crew}
          searchable
          columns={[
            { key: 'name', label: 'Crew member' },
            { key: 'rank', label: 'Rank' },
            textColumn('expiry', 'Expires', ({ medicalExpiresOn }) => formatDate(medicalExpiresOn)),
            textColumn('renewal', 'New expiry (to verify)', ({ medicalRenewal }) => formatDate(medicalRenewal?.expiresOn)),
            badgeColumn('state', 'Status', medicalState),
            buttonsColumn((item) => (
              <Button small icon="fa-pen" onClick={() => openForm('medical-certificate', { item })}>New certificate</Button>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function HygieneScreen() {
  const { model, openForm } = useWorkspace();
  return (
    <Screen
      title="Hygiene Inspections"
      subtitle="Weekly with the Chief Cook (MLC Reg. 3.2 / 4.1)."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('hygiene-inspection')}>New inspection</Button>}
    >
      <Card title="Inspections">
        <RecordTable
          title="Hygiene and sanitation inspections"
          rows={model.hygieneInspections}
          searchable={isLong(model.hygieneInspections)}
          emptyMessage="No inspections yet"
          columns={[
            REFERENCE,
            { key: 'area', label: 'Area' },
            badgeColumn('result', 'Result', ({ result }) => ({ label: result, tone: result === 'Pass' ? 'success' : 'danger' })),
            textColumn('chlorine', 'Free chlorine', ({ chlorine }) => (chlorine ? `${chlorine} mg/l` : '—')),
            textColumn('findings', 'Findings', ({ findings }) => findings || '—'),
            BY,
            WHEN,
          ]}
        />
      </Card>
    </Screen>
  );
}
