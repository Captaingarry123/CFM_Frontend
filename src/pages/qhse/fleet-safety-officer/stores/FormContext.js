import React, { useRef } from 'react';
import { create } from 'zustand';
import FormModal from '../components/FormModal/FormModal';
import Toast from '../components/Toast/Toast';

export const useFormsStore = create((set) => ({
  formId: null,
  toast: null,
  openForm: (id) => set({ formId: id }),
  closeForm: () => set({ formId: null }),
  setToast: (toast) => set({ toast }),
}));

export function FormProvider({ children }) {
  const formId = useFormsStore((s) => s.formId);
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
      {formId && <FormModal key={formId} formId={formId} onClose={closeForm} onResult={showToast} />}
      {toast && <Toast message={toast.message} kind={toast.kind} />}
    </>
  );
}

export const useForms = () => ({
  openForm: useFormsStore((s) => s.openForm),
});
