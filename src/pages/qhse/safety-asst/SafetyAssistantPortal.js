import React, { useEffect, useState, useCallback } from 'react'
import { Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom'
import { L1AssistantPortal } from './portals/l1_assistant/L1AssistantPortal'
import { FormModal } from './components/FormModal'
import { AuditTrailModal } from './components/AuditTrailModal'
import { L1_FORMS } from './portals/l1_assistant/forms'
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
const VESSEL_REPORT_FORMS = new Set(['f-drill-report', 'f-tbt-report', 'f-mtg-report', 'f-ppe'])

function PortalShell() {
  const navigate = useNavigate()
  const { screenId } = useParams()
  const { user, logout } = useAuth()
  const activeScreen = SCREENS.includes(screenId) ? screenId : 'dash'
  const toast = useUiStore((s) => s.toast)
  const setToast = useUiStore((s) => s.setToast)
  const formId = useUiStore((s) => s.formId)
  const formRecordId = useUiStore((s) => s.formRecordId)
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
    if (VESSEL_REPORT_FORMS.has(id) && !recordId) {
      setToast('Vessel reports are submitted from the vessel and reach you in Live Inbox for filing.')
      return
    }
    if (!L1_FORMS[id]) {
      setToast(`Form not available: ${id}`)
      return
    }
    openForm(id, recordId || null)
  }

  const handleLogout = () => {
    logout()
    navigate('/client/login', { replace: true })
  }

  const selectedForm = L1_FORMS[formId]
  const formConfig = selectedForm?.linkSchedule && !formRecordId
    ? {
        ...selectedForm,
        sections: selectedForm.sections.map((section, index) => index === 0 ? {
          ...section,
          f: [{
            l: 'Answers schedule',
            k: 'link',
            t: 'select',
            o: ['Unscheduled', ...DataService.listRecords({ wf: selectedForm.wf, withRole: 'MASTER' }).map((record) => record.id)],
            req: 1,
          }, ...section.f],
        } : section),
      }
    : selectedForm

  return (
    <div className="sa-portal h-full w-full overflow-hidden" data-portal="L1" data-theme={theme}>
      <L1AssistantPortal
        activeScreen={activeScreen}
        onNavigate={(id) => navigate(`/client/safety-assistant/${id}`)}
        onOpenForm={onOpenForm}
        onShowTrail={(id) => openTrail(id)}
        onLogout={handleLogout}
      />

      {formConfig && (
        <FormModal
          key={`${formId}:${formRecordId || ''}`}
          formConfig={formConfig}
          recordId={formRecordId}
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
