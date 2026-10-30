import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import FormModal from "../components/common/FormModal";

const FormModalContext = createContext(null);


export function FormModalProvider({ children }) {
  const [formId, setFormId] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setFormId(null);
  }, [pathname]);

  const openForm = useCallback((id) => setFormId(id), []);
  const closeForm = useCallback(() => setFormId(null), []);
  const value = useMemo(() => ({ openForm, closeForm }), [openForm, closeForm]);

  return (
    <FormModalContext.Provider value={value}>
      {children}
      {formId && <FormModal formId={formId} onClose={closeForm} />}
    </FormModalContext.Provider>
  );
}

export function useFormModal() {
  const ctx = useContext(FormModalContext);
  if (!ctx)
    throw new Error("useFormModal must be used inside <FormModalProvider>");
  return ctx;
}
