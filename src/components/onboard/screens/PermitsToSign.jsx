/** What the Chief Engineer and the Master see of the permits: those that wait for their signature, and those they signed. */
import React from 'react';
import { Card, RecordTable, Screen } from '../../risk/parts';
import { useRecordColumns } from '../../risk/recordColumns';
import { useWorkspace } from '../../risk/workspaceContext';
import { PERMIT_COLUMNS } from './recordActions';

export default function PermitsToSignScreen() {
  const { model } = useWorkspace();
  const { reference, timeLeft, buttons } = useRecordColumns();
  const { type, job, location, by, valid, gas, state } = PERMIT_COLUMNS;
  const signed = model.ofWorkflow('WF-PTW').filter(({ data }) => data.signature);
  return (
    <Screen title="Permits to sign" subtitle="Checked by the Vessel Safety Officer. No work starts before you have signed.">
      <Card title={`Waiting for my signature (${model.waitingOnMe.length})`}>
        <RecordTable
          title="Permits to sign"
          rows={model.waitingOnMe}
          emptyMessage="No permit waits for your signature"
          columns={[reference, type, job, location, by, valid, gas, { ...timeLeft, label: 'Starts' }, buttons]}
        />
      </Card>
      <Card title="Signed by me">
        <RecordTable title="Permits I signed" rows={signed} emptyMessage="None" columns={[reference, type, location, by, valid, state, buttons]} />
      </Card>
    </Screen>
  );
}
