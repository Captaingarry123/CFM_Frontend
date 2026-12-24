/**
 * Gives a window the complete record.
 *
 * WHY: lists come without the history, the reason a record was returned and the
 * buttons the server allows. A window needs all three before it is drawn, because
 * a form takes its starting values only once.
 */
import React, { useEffect, useState } from 'react';
import { Button, Dialog, Note } from './parts';
import { useWorkspace } from './workspaceContext';

/** `children` is (record) => window. Without `loadRecord` the list already has everything. */
export default function FullRecord({ id, onClose, children }) {
  const { model, loadRecord } = useWorkspace();
  const listed = model.findRecord(id);
  const [state, setState] = useState({ record: loadRecord ? null : listed, error: '' });

  useEffect(() => {
    if (!loadRecord || !listed) return undefined;
    let left = false; // the window may be closed before the answer arrives
    loadRecord(listed)
      .then((record) => !left && setState({ record, error: '' }))
      .catch((error) => !left && setState({ record: null, error: error.message }));
    return () => {
      left = true;
    };
    // Loaded once per window: a reload behind it must not change what is being filled in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state.record) return children(state.record);
  return (
    <Dialog title={id} onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <Note>{listed ? state.error || 'Loading…' : 'This record is not available to you.'}</Note>
    </Dialog>
  );
}
