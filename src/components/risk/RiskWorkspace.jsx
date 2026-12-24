/**
 * Shared state of a department's portals. Risk & Compliance was the first to use it.
 *
 * WHY: a step done in one dialog changes the inbox, the badges, the register and
 * the dashboard at once. All of them read from this one place, and after every
 * saved form it is loaded again, so nothing on screen can be out of date or
 * differ from what the server stored.
 *
 * It also owns the windows (form, record, item), because any screen can open any
 * of them and only one is shown at a time.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useWorkspace, WorkspaceContext } from './workspaceContext';
import FormDialog from './FormDialog';
import RecordDialog from './RecordDialog';
import ItemDialog from './items/ItemDialog';
import FullRecord from './FullRecord';
import { Button, Dialog, Note } from './parts';

/** Colleagues work on the same records, so an open screen asks for news once a minute. */
const REFRESH_EVERY = 60 * 1000;

export function RiskWorkspaceProvider({ department, api, isSample = false, children }) {
  const [workspace, setWorkspace] = useState(null);
  const model = useMemo(() => workspace && department.buildModel(workspace), [workspace, department]);
  const [loadError, setLoadError] = useState('');
  const [openWindow, setOpenWindow] = useState(null);
  const [focus, setFocus] = useState({});
  const latestLoad = useRef(0);

  const load = useCallback(async (request) => {
    latestLoad.current += 1;
    const thisLoad = latestLoad.current;
    try {
      const answer = await request();
      // A slower, older answer must not overwrite a newer one.
      if (thisLoad !== latestLoad.current) return;
      setWorkspace(answer);
      setLoadError('');
    } catch (error) {
      if (thisLoad === latestLoad.current) setLoadError(error.message);
    }
  }, []);
  const reload = useCallback(() => load(api.loadWorkspace), [api, load]);

  useEffect(() => {
    reload();
    return () => {
      latestLoad.current += 1;
    };
  }, [reload]);

  // Not while a window is open: the record under a half-filled form must not change.
  const refreshes = Boolean(api.refreshWorkspace && workspace) && !openWindow;
  useEffect(() => {
    if (!refreshes) return undefined;
    const timer = setInterval(() => !document.hidden && load(() => api.refreshWorkspace(workspace)), REFRESH_EVERY);
    return () => clearInterval(timer);
  }, [refreshes, api, load, workspace]);

  /** Whether this position can use a form with the connected backend. */
  const role = model?.me.role;
  const can = useCallback((form) => !api.supportsForm || api.supportsForm(form, role), [api, role]);

  const closeWindow = useCallback(() => setOpenWindow(null), []);
  const openForm = useCallback(
    (form, { record, item, preset } = {}) => setOpenWindow({ kind: 'form', form, recordId: record?.id, item, preset }),
    []
  );
  const openRecord = useCallback((id) => setOpenWindow({ kind: 'record', id }), []);
  const openItem = useCallback((type, details) => setOpenWindow({ kind: 'item', type, details }), []);

  /** Remembers what the next screen should show, e.g. which risk to open in the register. */
  const focusOn = useCallback((name, id) => setFocus((current) => ({ ...current, [name]: id })), []);

  /** Returns true when saved. On failure the form stays open so that nothing typed is lost. */
  const submit = useCallback(
    async (form, request) => {
      try {
        const { message } = await api.submitForm(form, request);
        toast.success(message);
      } catch (error) {
        toast.error(error.message);
        // Partly saved work must not be sent a second time; it continues from the inbox.
        if (!error.isPartlySaved) return false;
      }
      await reload();
      return true;
    },
    [api, reload]
  );

  const value = useMemo(
    () => ({
      department,
      model,
      loadError,
      isSample,
      focus,
      reload,
      focusOn,
      openForm,
      openRecord,
      openItem,
      submit,
      can,
      loadDepartment: api.loadDepartment,
      loadRecord: api.loadRecord,
    }),
    [department, model, loadError, isSample, focus, reload, focusOn, openForm, openRecord, openItem, submit, can, api]
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
      {model && openWindow ? <OpenWindow window={openWindow} onClose={closeWindow} /> : null}
    </WorkspaceContext.Provider>
  );
}

function OpenWindow({ window: { kind, form, recordId, item, preset, id, type, details }, onClose }) {
  const { can } = useWorkspace();
  if (kind === 'form' && !can(form)) return <NotAvailable onClose={onClose} />;
  if (kind === 'form' && recordId) {
    return (
      <FullRecord key={`${form}-${recordId}`} id={recordId} onClose={onClose}>
        {(record) => <FormDialog form={form} record={record} preset={preset} onClose={onClose} />}
      </FullRecord>
    );
  }
  // The key gives each form a clean start when one form leads to the next.
  if (kind === 'form') return <FormDialog key={form} form={form} item={item} preset={preset} onClose={onClose} />;
  if (kind === 'record') {
    return (
      <FullRecord key={id} id={id} onClose={onClose}>
        {(record) => <RecordDialog record={record} onClose={onClose} />}
      </FullRecord>
    );
  }
  return <ItemDialog key={`${type}-${details.id}`} type={type} details={details} onClose={onClose} />;
}

function NotAvailable({ onClose }) {
  return (
    <Dialog title="Not available" onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <Note>This is not connected to the server yet, or belongs to another position. Nothing was saved.</Note>
    </Dialog>
  );
}
