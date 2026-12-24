/**
 * Shared state of the Risk & Compliance portals.
 *
 * WHY: a step done in one dialog changes the inbox, the badges, the register and
 * the dashboard at once. All of them read from this one place, and after every
 * saved form it is loaded again, so nothing on screen can be out of date or
 * differ from what the server stored.
 *
 * It also owns the windows (form, record, item), because any screen can open any
 * of them and only one is shown at a time.
 */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import riskApi from '../../services/riskApi';
import { buildModel } from './model';
import FormDialog from './FormDialog';
import RecordDialog from './RecordDialog';
import ItemDialog from './items/ItemDialog';

const WorkspaceContext = createContext(null);

export function useWorkspace() {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw new Error('useWorkspace must be used inside RiskWorkspaceProvider');
  return workspace;
}

const messageOf = (error, fallback) => error?.response?.data?.message || fallback;

export function RiskWorkspaceProvider({ api = riskApi, isSample = false, children }) {
  const [model, setModel] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [openWindow, setOpenWindow] = useState(null);
  const [focus, setFocus] = useState({});
  const latestLoad = useRef(0);

  const reload = useCallback(async () => {
    latestLoad.current += 1;
    const thisLoad = latestLoad.current;
    try {
      const workspace = await api.loadWorkspace();
      // A slower, older answer must not overwrite a newer one.
      if (thisLoad !== latestLoad.current) return;
      setModel(buildModel(workspace));
      setLoadError('');
    } catch (error) {
      if (thisLoad === latestLoad.current) setLoadError(messageOf(error, 'Could not load the risk and compliance data.'));
    }
  }, [api]);

  useEffect(() => {
    reload();
    return () => {
      latestLoad.current += 1;
    };
  }, [reload]);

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
        toast.error(messageOf(error, isSample ? error.message : 'Could not save. Please try again.'));
        return false;
      }
      await reload();
      return true;
    },
    [api, isSample, reload]
  );

  const value = useMemo(
    () => ({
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
      loadDepartment: api.loadDepartment,
    }),
    [model, loadError, isSample, focus, reload, focusOn, openForm, openRecord, openItem, submit, api]
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
      {model && openWindow ? <OpenWindow window={openWindow} onClose={closeWindow} /> : null}
    </WorkspaceContext.Provider>
  );
}

function OpenWindow({ window: { kind, form, recordId, item, preset, id, type, details }, onClose }) {
  if (kind === 'form') {
    // The key gives each form a clean start when one form leads to the next.
    return <FormDialog key={`${form}-${recordId || ''}`} form={form} recordId={recordId} item={item} preset={preset} onClose={onClose} />;
  }
  if (kind === 'record') return <RecordDialog key={id} id={id} onClose={onClose} />;
  return <ItemDialog key={`${type}-${details.id}`} type={type} details={details} onClose={onClose} />;
}
