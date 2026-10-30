import UnifiedProfileCard from '../../../../components/UnifiedProfileCard'
import { useAuth } from '../../../../contexts/AuthContext'
import { api } from '../../../../utils/api'
import { useNavigate } from 'react-router-dom'

const dash = (value) => String(value ?? '').trim() || '—'

const formatDate = (value, withTime = false) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return withTime ? date.toLocaleString() : date.toLocaleDateString()
}

export default function QhseRankProfilePage({
  portalName,
  loginRole,
  accessLevel,
  chips,
  stats,
  settingsPath,
  onSettings,
}) {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const displayName = user?.staffName || user?.fullName || user?.contactPerson || user?.email || portalName
  const displayRole = user?.staffDesignation || user?.designation || portalName

  const upload = async (path, field, file, nextKey) => {
    const formData = new FormData()
    formData.append(field, file)
    const { data } = await api.post(path, formData)
    if (data?.[nextKey]) setUser((prev) => ({ ...(prev || {}), [nextKey]: data[nextKey] }))
  }

  const extraActions =
    settingsPath || onSettings
      ? [{
          label: 'Access',
          icon: 'fa-solid fa-gear',
          primary: true,
          onClick: () => (onSettings ? onSettings() : navigate(settingsPath)),
        }]
      : []

  return (
    <UnifiedProfileCard
      displayName={displayName}
      roleLabel={displayRole}
      subtitle={`Your account on the ${portalName} portal · QHSE · Safety Division`}
      statusActive={user?.isActive !== false}
      chips={chips}
      profileImageUrl={user?.profileImageUrl || user?.photoUrl || ''}
      profileBannerUrl={user?.profileBannerUrl || ''}
      stats={stats}
      infoCards={[
        { icon: 'fa-solid fa-user', label: 'Full name', value: displayName },
        { icon: 'fa-solid fa-id-badge', label: 'Staff ID', value: dash(user?.staffId || user?.employeeId || user?.username) },
        { icon: 'fa-solid fa-envelope', label: 'Email', value: dash(user?.email) },
        { icon: 'fa-solid fa-phone', label: 'Phone', value: dash(user?.phone || user?.phoneNumber || user?.mobile) },
        { icon: 'fa-solid fa-building', label: 'Company', value: dash(user?.companyName || user?.company?.name) },
        { icon: 'fa-solid fa-sitemap', label: 'Department', value: dash(user?.departmentCategory || user?.department || 'QHSE') },
        { icon: 'fa-solid fa-user-shield', label: 'Designation', value: displayRole },
        { icon: 'fa-solid fa-right-to-bracket', label: 'Login role', value: dash(user?.loginRole || loginRole) },
        { icon: 'fa-solid fa-layer-group', label: 'Access level', value: accessLevel },
        { icon: 'fa-solid fa-shield-halved', label: 'Portal', value: portalName },
        { icon: 'fa-solid fa-calendar-plus', label: 'Member since', value: formatDate(user?.createdAt) },
        { icon: 'fa-solid fa-clock', label: 'Last login', value: formatDate(user?.lastLogin, true) },
      ]}
      onAvatarFileSelect={(file) => upload('/client/profile/avatar', 'avatar', file, 'profileImageUrl')}
      onBannerFileSelect={(file) => upload('/client/profile/banner', 'banner', file, 'profileBannerUrl')}
      onPredefinedBannerSelect={async (bannerUrl) => {
        await api.post('/client/profile/banner-predefined', { bannerUrl })
        setUser((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }))
      }}
      secondaryActionLabel="Password"
      onSecondaryAction={() => navigate('/client/change-password')}
      extraActions={extraActions}
    />
  )
}
