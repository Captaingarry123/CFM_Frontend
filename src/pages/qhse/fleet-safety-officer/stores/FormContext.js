import { createContext, useCallback, useContext, useRef, useState } from 'react'
import FormModal from '../components/FormModal/FormModal'
import Toast from '../components/Toast/Toast'

const FormContext = createContext(null)

// Why: any page, tile or header button can open a form by id without passing
// props down: const { openForm } = useForms(); openForm('f-inc').
// The provider owns the open form and the toast message.
export function FormProvider({ children }) {
  const [formId, setFormId] = useState(null)
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const openForm = useCallback((id) => setFormId(id), [])
  const closeForm = useCallback(() => setFormId(null), [])

  const showToast = useCallback((message, kind) => {
    setToast({ message, kind })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 4500)
  }, [])

  return (
    <FormContext.Provider value={{ openForm }}>
      {children}
      {formId && <FormModal key={formId} formId={formId} onClose={closeForm} onResult={showToast} />}
      {toast && <Toast message={toast.message} kind={toast.kind} />}
    </FormContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useForms = () => useContext(FormContext)
