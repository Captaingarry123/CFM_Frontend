import React, { useEffect, useState } from 'react';
import { create } from 'zustand';
import { useLocation } from 'react-router-dom';
import FormModal from '../components/common/FormModal';

export const useFormModalStore = create((set) => ({
  formId: null,
  recordId: null,
  source: null,
  openForm: (id, recordId = null, source = null) => set({ formId: id, recordId, source }),
  closeForm: () => set({ formId: null, recordId: null, source: null }),
}));

export function FormModalProvider({ children }) {
  const { pathname } = useLocation();
  const formId = useFormModalStore((s) => s.formId);
  const recordId = useFormModalStore((s) => s.recordId);
  const source = useFormModalStore((s) => s.source);
  const closeForm = useFormModalStore((s) => s.closeForm);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    closeForm();
  }, [pathname, closeForm]);

  useEffect(() => {
    if (!confirmation) return undefined;
    const timer = window.setTimeout(() => setConfirmation(null), 3500);
    return () => window.clearTimeout(timer);
  }, [confirmation]);

  return (
    <>
      {children}
      {formId && <FormModal key={`${formId}:${recordId || ""}`} formId={formId} recordId={recordId} source={source} onClose={closeForm} onConfirm={(message) => {
        closeForm();
        setConfirmation({ message });
      }} />}
      {confirmation && <div id="toast" className="show ok" role="status">
        <i className="fa-solid fa-circle-check" aria-hidden="true" />{confirmation.message}
      </div>}
    </>
  );
}

export function useFormModal() {
  const openForm = useFormModalStore((s) => s.openForm);
  const closeForm = useFormModalStore((s) => s.closeForm);
  return { openForm, closeForm };
}
