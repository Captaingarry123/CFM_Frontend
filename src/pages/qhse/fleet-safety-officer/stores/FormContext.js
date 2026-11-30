import React, { useRef } from 'react';
import { create } from 'zustand';
import FormModal from '../components/FormModal/FormModal';
import Toast from '../components/Toast/Toast';
import RequestAuditModal from '../components/RequestAuditModal';

export const useFormsStore = create((set) => ({
  formId: null,
  formRecordId: null,
  toast: null,
  openForm: (id, recordId = null) => set({ formId: id, formRecordId: recordId }),
  closeForm: () => set({ formId: null, formRecordId: null }),
  setToast: (toast) => set({ toast }),
}));

export function FormProvider({ children }) {
  const formId = useFormsStore((s) => s.formId);
  const formRecordId = useFormsStore((s) => s.formRecordId);
  const openForm = useFormsStore((s) => s.openForm);
  const toast = useFormsStore((s) => s.toast);
  const closeForm = useFormsStore((s) => s.closeForm);
  const setToast = useFormsStore((s) => s.setToast);
  const timer = useRef(null);

  const showToast = (message, kind) => {
    setToast({ message, kind });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4500);
  };

  return (
    <>
      {children}
      {formId && <FormModal key={`${formId}:${formRecordId || ''}`} formId={formId} recordId={formRecordId} onClose={closeForm} onResult={showToast} />}
      <RequestAuditModal onEdit={openForm} />
      {toast && <Toast message={toast.message} kind={toast.kind} />}
    </>
  );
}

export const useForms = () => ({
  openForm: useFormsStore((s) => s.openForm),
});
