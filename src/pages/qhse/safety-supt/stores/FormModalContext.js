import React, { useEffect } from 'react';
import { create } from 'zustand';
import { useLocation } from 'react-router-dom';
import FormModal from '../components/common/FormModal';

export const useFormModalStore = create((set) => ({
  formId: null,
  openForm: (id) => set({ formId: id }),
  closeForm: () => set({ formId: null }),
}));

export function FormModalProvider({ children }) {
  const { pathname } = useLocation();
  const formId = useFormModalStore((s) => s.formId);
  const closeForm = useFormModalStore((s) => s.closeForm);

  useEffect(() => {
    closeForm();
  }, [pathname, closeForm]);

  return (
    <>
      {children}
      {formId && <FormModal formId={formId} onClose={closeForm} />}
    </>
  );
}

export function useFormModal() {
  const openForm = useFormModalStore((s) => s.openForm);
  const closeForm = useFormModalStore((s) => s.closeForm);
  return { openForm, closeForm };
}
