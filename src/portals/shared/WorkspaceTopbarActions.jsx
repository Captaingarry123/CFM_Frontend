/** Top bar shortcuts of the prototype: escalations, what is waiting on me, and help. */
import React from 'react';
import { useWorkspace } from '../../components/risk/workspaceContext';

export default function WorkspaceTopbarActions({ goTo }) {
  const { model } = useWorkspace();
  const waiting = model?.waitingOnMe || [];
  const escalations = waiting.filter((record) => record.workflow === 'WF-ESC').length;
  return (
    <>
      <button type="button" className="tbtn" onClick={() => goTo('escalations')} title="Escalations">
        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
        <span className="tbtn-label">Escalations{escalations ? ` ${escalations}` : ''}</span>
      </button>
      <button type="button" className="tbtn" onClick={() => goTo('inbox')} title="Waiting on me">
        <i className="fa-solid fa-inbox" aria-hidden="true" />
        <span className="tbtn-label">Waiting on me {waiting.length}</span>
      </button>
      <button type="button" className="tbtn" onClick={() => goTo('workflows')} title="Workflows" aria-label="Help: workflows">
        <i className="fa-solid fa-circle-question" aria-hidden="true" />
      </button>
    </>
  );
}
