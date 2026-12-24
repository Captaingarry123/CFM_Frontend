/** The two buttons at the top of the risk screens. */
import React from 'react';
import { Button } from '../parts';
import { useWorkspace } from '../RiskWorkspace';

export function AssignActionButton({ preset }) {
  const { openForm } = useWorkspace();
  return (
    <Button primary icon="fa-shield-halved" onClick={() => openForm('treatment-action', { preset })}>Assign action</Button>
  );
}

export function RiskButtons() {
  const { openForm } = useWorkspace();
  return (
    <>
      <Button icon="fa-scale-balanced" onClick={() => openForm('risk-review')}>Review a risk</Button>
      <AssignActionButton />
    </>
  );
}
