import UnifiedProfileCard from '../../../../components/UnifiedProfileCard'
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../../../../components/buildRankProfileInfoCards'
import { useAuth } from '../../../../contexts/AuthContext'
import { api } from '../../../../utils/api'
import { useNavigate } from 'react-router-dom'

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
      subtitle={rankProfileSubtitle(portalName, 'QHSE · Safety Division')}
      statusActive={user?.isActive !== false}
      chips={chips}
      profileImageUrl={user?.profileImageUrl || user?.photoUrl || ''}
      profileBannerUrl={user?.profileBannerUrl || ''}
      stats={stats}
      infoCards={buildRankProfileInfoCards({
        user,
        displayName,
        displayRole,
        portalName,
        loginRole,
        accessLevel,
        departmentDefault: 'QHSE',
      })}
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
