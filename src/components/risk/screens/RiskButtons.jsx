/** The two buttons at the top of the risk screens. */
import React from 'react';
import { Button } from '../parts';
import { useWorkspace } from '../workspaceContext';

export function AssignActionButton({ preset }) {
  const { openForm, can } = useWorkspace();
  if (!can('treatment-action')) return null;
  return (
    <Button primary icon="fa-shield-halved" onClick={() => openForm('treatment-action', { preset })}>Assign action</Button>
  );
}

export function RiskButtons() {
  const { openForm, can } = useWorkspace();
  return (
    <>
      {can('risk-review') ? (
        <Button icon="fa-scale-balanced" onClick={() => openForm('risk-review')}>Review a risk</Button>
      ) : null}
      <AssignActionButton />
    </>
  );
}
