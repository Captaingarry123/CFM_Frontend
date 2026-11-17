import React, { useEffect, useState, useCallback } from 'react'
import { Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom'
import { L1AssistantPortal } from './portals/l1_assistant/L1AssistantPortal'
import { FormModal } from './components/FormModal'
import { AuditTrailModal } from './components/AuditTrailModal'
import { L1_FORMS } from './portals/l1_assistant/forms'
import { DataService } from './shared/services/DataService'
import { useUiStore } from './stores/uiStore'
import { useAuth } from '../../../contexts/AuthContext'
import { useLockViewport } from '../shared/hooks/useLockViewport'
import { isSectionPermitted } from '../../../utils/portalConfigHelper'
import './SafetyAssistantPortal.css'

const SCREENS = [
  'dash', 'inbox', 'create', 'workflows', 'escmatrix', 'hierarchy',
  'acks', 'dreg', 'certs', 'escalations', 'tasks', 'training', 'ppe',
  'budget', 'reports', 'settings', 'profile',
]

function PortalShell() {
  const navigate = useNavigate()
  const { screenId } = useParams()
  const { user, logout } = useAuth()
  const activeScreen = SCREENS.includes(screenId) ? screenId : 'dash'
  const toast = useUiStore((s) => s.toast)
  const setToast = useUiStore((s) => s.setToast)
  const formId = useUiStore((s) => s.formId)
  const formRecordId = useUiStore((s) => s.formRecordId)
  const formInitialValues = useUiStore((s) => s.formInitialValues)
  const openForm = useUiStore((s) => s.openForm)
  const closeForm = useUiStore((s) => s.closeForm)
  const trailId = useUiStore((s) => s.trailId)
  const openTrail = useUiStore((s) => s.openTrail)
  const closeTrail = useUiStore((s) => s.closeTrail)
  const theme = useUiStore((s) => s.theme)
  useLockViewport()

  const [, setConfigVersion] = useState(0)

  useEffect(() => {
    const handleUpdate = () => setConfigVersion((v) => v + 1)
    window.addEventListener('portal_config_updated', handleUpdate)
    return () => window.removeEventListener('portal_config_updated', handleUpdate)
  }, [])

  const isPermitted = useCallback(
    (id) => isSectionPermitted('safety-assistant', id, user),
    [user]
  )

  useEffect(() => {
    if (activeScreen && !isPermitted(activeScreen)) {
      const fallback = SCREENS.find((id) => isPermitted(id)) || 'dash'
      navigate(`/client/safety-assistant/${fallback}`, { replace: true })
    }
  }, [activeScreen, isPermitted, navigate])

  useEffect(() => {
    document.title = 'DexCentral — Safety Assistant Portal'
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast, setToast])

  const onOpenForm = (id, recordId) => {
    const form = L1_FORMS[id]
    if (!form) {
      setToast(`Form not available: ${id}`)
      return
    }
    if (recordId) {
      const record = DataService.getRecord(recordId)
      if (!record) {
        setToast(`Record not available: ${recordId}`)
        return
      }
      if (!DataService.isOpen(record) || DataService.roleAt(record) !== 'SA') {
        openTrail(recordId)
        return
      }
      const assignedFormId = DataService.formForRecord(record)
      if (!assignedFormId || L1_FORMS[assignedFormId] !== form) {
        setToast('Open the assigned action for this record from Live Inbox.')
        return
      }
    } else if (form.blocked) {
      setToast(`${form.title} is submitted from the vessel by the responsible rank. Review assigned records in Live Inbox.`)
      return
    }
    openForm(id, recordId || null)
  }

  const handleLogout = () => {
    logout()
    navigate('/client/login', { replace: true })
  }

  return (
    <div className="sa-portal h-full w-full overflow-hidden" data-portal="L1" data-theme={theme}>
      <L1AssistantPortal
        activeScreen={activeScreen}
        onNavigate={(id) => navigate(`/client/safety-assistant/${id}`)}
        onOpenForm={onOpenForm}
        onShowTrail={(id) => openTrail(id)}
        onLogout={handleLogout}
      />

      {formId && L1_FORMS[formId] && (
        <FormModal
          formConfig={L1_FORMS[formId]}
          recordId={formRecordId}
          initialValues={formInitialValues}
          onClose={closeForm}
          onToast={(msg) => setToast(msg)}
        />
      )}

      {trailId && <AuditTrailModal recordId={trailId} onClose={closeTrail} />}

      {toast && (
        <div
          className="fixed bottom-6 right-6 z-[9999] max-w-[360px] rounded-lg border border-border bg-card px-4 py-2.5 text-[13px] text-text shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          role="status"
        >
          {toast}
        </div>
      )}
    </div>
  )
}

function SafetyAssistantPortal() {
  return (
    <Routes>
      <Route index element={<Navigate to="dash" replace />} />
      <Route path=":screenId" element={<PortalShell />} />
      <Route path="*" element={<Navigate to="dash" replace />} />
    </Routes>
  )
}

export default SafetyAssistantPortal;
